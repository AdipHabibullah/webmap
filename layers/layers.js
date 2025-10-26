var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_Titik_1 = new ol.format.GeoJSON();
var features_Titik_1 = format_Titik_1.readFeatures(json_Titik_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Titik_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Titik_1.addFeatures(features_Titik_1);
var lyr_Titik_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Titik_1, 
                style: style_Titik_1,
                popuplayertitle: 'Titik',
                interactive: true,
                title: '<img src="styles/legend/Titik_1.png" /> Titik'
            });
var format_Garis_2 = new ol.format.GeoJSON();
var features_Garis_2 = format_Garis_2.readFeatures(json_Garis_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Garis_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Garis_2.addFeatures(features_Garis_2);
var lyr_Garis_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Garis_2, 
                style: style_Garis_2,
                popuplayertitle: 'Garis',
                interactive: true,
                title: '<img src="styles/legend/Garis_2.png" /> Garis'
            });
var format_Luasan_3 = new ol.format.GeoJSON();
var features_Luasan_3 = format_Luasan_3.readFeatures(json_Luasan_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Luasan_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Luasan_3.addFeatures(features_Luasan_3);
var lyr_Luasan_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Luasan_3, 
                style: style_Luasan_3,
                popuplayertitle: 'Luasan',
                interactive: true,
                title: '<img src="styles/legend/Luasan_3.png" /> Luasan'
            });
var format_Garis2_4 = new ol.format.GeoJSON();
var features_Garis2_4 = format_Garis2_4.readFeatures(json_Garis2_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Garis2_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Garis2_4.addFeatures(features_Garis2_4);
var lyr_Garis2_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Garis2_4, 
                style: style_Garis2_4,
                popuplayertitle: 'Garis 2',
                interactive: true,
                title: '<img src="styles/legend/Garis2_4.png" /> Garis 2'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_Titik_1.setVisible(true);lyr_Garis_2.setVisible(true);lyr_Luasan_3.setVisible(true);lyr_Garis2_4.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_Titik_1,lyr_Garis_2,lyr_Luasan_3,lyr_Garis2_4];
lyr_Titik_1.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', 'KoordinatX': 'KoordinatX', 'KoordinatY': 'KoordinatY', });
lyr_Garis_2.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', 'Panjang': 'Panjang', });
lyr_Luasan_3.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', 'Luas': 'Luas', });
lyr_Garis2_4.set('fieldAliases', {'id': 'id', 'Panjang': 'Panjang', });
lyr_Titik_1.set('fieldImages', {'id': 'TextEdit', 'Nama': 'TextEdit', 'KoordinatX': '', 'KoordinatY': '', });
lyr_Garis_2.set('fieldImages', {'id': 'TextEdit', 'Nama': '', 'Panjang': '', });
lyr_Luasan_3.set('fieldImages', {'id': 'TextEdit', 'Nama': '', 'Luas': '', });
lyr_Garis2_4.set('fieldImages', {'id': 'TextEdit', 'Panjang': '', });
lyr_Titik_1.set('fieldLabels', {'id': 'no label', 'Nama': 'no label', 'KoordinatX': 'no label', 'KoordinatY': 'no label', });
lyr_Garis_2.set('fieldLabels', {'id': 'no label', 'Nama': 'no label', 'Panjang': 'no label', });
lyr_Luasan_3.set('fieldLabels', {'id': 'no label', 'Nama': 'no label', 'Luas': 'no label', });
lyr_Garis2_4.set('fieldLabels', {'id': 'no label', 'Panjang': 'no label', });
lyr_Garis2_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});