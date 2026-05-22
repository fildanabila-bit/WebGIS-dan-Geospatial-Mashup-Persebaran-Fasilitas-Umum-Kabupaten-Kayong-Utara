// MEMBUAT PETA
// =====================================

var map = L.map('map').setView([-1.2, 110.3], 9);

// =====================================
// BASEMAP
// =====================================

var osm = L.tileLayer(
    'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    {
        attribution: '&copy; OpenStreetMap Contributors'
    }
).addTo(map);

var satellite = L.tileLayer(
    'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    {
        attribution: 'Tiles &copy; Esri'
    }
);

// =====================================
// STYLE IKON
// =====================================

// Rumah Sakit
function styleRS(feature, latlng) {

    return L.marker(latlng, {

        icon: L.divIcon({

            className: 'custom-div-icon',

            html:
            "<div style='color:red; font-size:18px;'>✚</div>",

            iconSize: [20, 20],
            iconAnchor: [10, 10]

        })

    });

}

// Pendidikan
function stylePendidikan(feature, latlng) {

    return L.marker(latlng, {

        icon: L.divIcon({

            className: 'custom-div-icon',

            html:
            "<div style='color:blue; font-size:18px;'>🎓</div>",

            iconSize: [20, 20],
            iconAnchor: [10, 10]

        })

    });

}

// Tempat Ibadah
function styleIbadah(feature, latlng) {

    return L.marker(latlng, {

        icon: L.divIcon({

            className: 'custom-div-icon',

            html:
            "<div style='color:green; font-size:18px;'>🕌</div>",

            iconSize: [20, 20],
            iconAnchor: [10, 10]

        })

    });

}


// STYLE BATAS ADMIN

function styleAdmin(feature){

    var kecamatan =
        feature.properties.WADMKC ||
        feature.properties.KECAMATAN ||
        feature.properties.kecamatan ||
        feature.properties.KEC ||
        "";

    var warna;

    if(kecamatan == "SUKADANA"){

        warna = "#fbbf24";

    } else if(kecamatan == "SIMPANG HILIR"){

        warna = "#60a5fa";

    } else if(kecamatan == "SEPONTI"){

        warna = "#34d399";

    } else if(kecamatan == "PULAU MAYA"){

        warna = "#f87171";

    } else if(kecamatan == "TELUK BATANG"){

        warna = "#a998c3";

    } else if(kecamatan == "KEPULAUAN KARIMATA"){

        warna = "#f9a8d4";

    } else {

        warna = "#d1d5db";

    }

    return {

        color: "#555",
        weight: 1.5,

        fillColor: warna,
        fillOpacity: 0.4

    };

}

// VARIABEL LAYER
// =====================================

var rsLayer;
var pendidikanLayer;
var ibadahLayer;
var adminLayer;


// BATAS ADMINISTRASI
// =====================================

fetch('data/batas_admin.geojson')

.then(response => response.json())

.then(data => {

    adminLayer = L.geoJSON(data, {

        style: styleAdmin,

        onEachFeature: function(feature, layer){

            layer.bindPopup(

                '<div style="font-size:14px;">' +

                '<h3 style="color:#b45309;">Batas Administrasi</h3>' +

                '<b>Wilayah:</b> ' +

                (feature.properties.KECAMATAN ||
                feature.properties.nama ||
                "Kabupaten Kayong Utara") +

                '</div>'

            );

        }

    }).addTo(map);

    map.fitBounds(adminLayer.getBounds());

});


// RUMAH SAKIT
// =====================================

fetch('data/rs.geojson')

.then(response => response.json())

.then(data => {

    rsLayer = L.geoJSON(data, {

        pointToLayer: styleRS,

        onEachFeature: function(feature, layer){

            layer.bindPopup(

                '<div style="font-size:14px;">' +

                '<h3 style="margin-bottom:6px; color:#dc2626;">Rumah Sakit</h3>' +

                '<b>Nama:</b> ' +

                (
                    feature.properties.NAMOBJ ||
                    feature.properties.nama ||
                    feature.properties.Name ||
                    "Data tidak tersedia"
                ) +

                '</div>'

            );

        }

    }).addTo(map);

});

// PENDIDIKAN
// =====================================

fetch('data/pendidikan.geojson')

.then(response => response.json())

.then(data => {

    pendidikanLayer = L.geoJSON(data, {

        pointToLayer: stylePendidikan,

        onEachFeature: function(feature, layer){

            layer.bindPopup(

                '<div style="font-size:14px;">' +

                '<h3 style="margin-bottom:6px; color:#2563eb;">Fasilitas Pendidikan</h3>' +

                '<b>Nama:</b> ' +

                (
                    feature.properties.NAMOBJ ||
                    feature.properties.nama ||
                    feature.properties.Name ||
                    "Data tidak tersedia"
                ) +

                '</div>'

            );

        }

    }).addTo(map);

});


// TEMPAT IBADAH
// =====================================

fetch('data/ibadah.geojson')

.then(response => response.json())

.then(data => {

    ibadahLayer = L.geoJSON(data, {

        pointToLayer: styleIbadah,

        onEachFeature: function(feature, layer){

            layer.bindPopup(

                '<div style="font-size:14px;">' +

                '<h3 style="margin-bottom:6px; color:#16a34a;">Tempat Ibadah</h3>' +

                '<b>Nama:</b> ' +

                (
                    feature.properties.NAMOBJ ||
                    feature.properties.nama ||
                    feature.properties.Name ||
                    "Data tidak tersedia"
                ) +

                '</div>'

            );

        }

    }).addTo(map);

});

// BASEMAP CONTROL
// =====================================

var baseMaps = {

    "OpenStreetMap": osm,
    "Satellite": satellite

};


// OVERLAY CONTROL
// =====================================

setTimeout(function(){

    var overlayMaps = {

        "Rumah Sakit": rsLayer,
        "Pendidikan": pendidikanLayer,
        "Tempat Ibadah": ibadahLayer,
        "Batas Administrasi": adminLayer

    };

    L.control.layers(baseMaps, overlayMaps).addTo(map);

}, 1500);

// =====================================
// SCALE BAR
// =====================================

L.control.scale().addTo(map);

// =====================================
// SEARCH
// =====================================

L.Control.geocoder({
    defaultMarkGeocode: true
}).addTo(map);

// =====================================
// =====================================
// LEGENDA
// =====================================

var legend = L.control({position: 'bottomright'});

legend.onAdd = function(map){

    var div = L.DomUtil.create('div', 'legend');

    div.innerHTML =

        '<h4>Legenda</h4>' +

        '<div><span style="font-size:18px;">🏥</span> Rumah Sakit</div>' +

        '<div><span style="font-size:18px;">🎓</span> Pendidikan</div>' +

        '<div><span style="font-size:18px;">🕌</span> Tempat Ibadah</div>' +

        '<div><span style="display:inline-block;width:18px;height:12px;background:#b45309;border:1px solid #555;"></span> Batas Administrasi</div>' +

        '<div><span style="display:inline-block;width:18px;height:18px;border:2px solid #dc2626;border-radius:50%;background:rgba(252,165,165,0.3);"></span> Area Konsentrasi Fasilitas</div>';

    return div;

};

legend.addTo(map);

// =====================================
// GEOSPATIAL MASHUP
// =====================================


var marker = L.marker(
    [-1.276, 110.123]
).addTo(map);

marker.bindPopup(
    "<b>Ibukota Kabupaten Kayong Utara</b>"
);

/// =====================================
// AREA KONSENTRASI FASILITAS UMUM
// =====================================

var bufferPelayanan = L.circle(
    [-0.961, 109.860], 
    {

        color: '#dc2626',
        fillColor: '#fca5a5',
        fillOpacity: 0.25,
        radius: 40000

    }

).addTo(map);

bufferPelayanan.bindPopup(

    '<div style="font-size:14px;">' +

    '<h3 style="color:#dc2626;">Area Konsentrasi Fasilitas Umum</h3>' +

    'Lingkaran ini menunjukkan area dengan konsentrasi fasilitas umum ' +

    'yang relatif lebih tinggi.' +

    '</div>'

);

