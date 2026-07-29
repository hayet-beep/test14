var wms_layers = [];

var format_Travel_0 = new ol.format.GeoJSON();
var features_Travel_0 = format_Travel_0.readFeatures(json_Travel_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Travel_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Travel_0.addFeatures(features_Travel_0);
var lyr_Travel_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Travel_0, 
                style: style_Travel_0,
                popuplayertitle: 'Travel',
                interactive: false,
    title: 'Travel<br />\
    <img src="styles/legend/Travel_0_0.png" /> Pedestrian<br />\
    <img src="styles/legend/Travel_0_1.png" /> Bike<br />\
    <img src="styles/legend/Travel_0_2.png" /> Car<br />' });
var format_Gatehouse_1 = new ol.format.GeoJSON();
var features_Gatehouse_1 = format_Gatehouse_1.readFeatures(json_Gatehouse_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Gatehouse_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Gatehouse_1.addFeatures(features_Gatehouse_1);
var lyr_Gatehouse_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Gatehouse_1, 
                style: style_Gatehouse_1,
                popuplayertitle: 'Gatehouse',
                interactive: false,
                title: '<img src="styles/legend/Gatehouse_1.png" /> Gatehouse'
            });
var group_Gatehouse = new ol.layer.Group({
                                layers: [lyr_Travel_0,lyr_Gatehouse_1,],
                                fold: 'open',
                                title: 'Gatehouse'});
var group_Building = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Building'});
var group_LCSFacilities = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'LCS Facilities'});
var group_Parking = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Parking'});
var group_0Fonddecarte = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: '0- Fond de carte'});

lyr_Travel_0.setVisible(true);lyr_Gatehouse_1.setVisible(true);
var layersList = [group_Gatehouse];
lyr_Travel_0.set('fieldAliases', {'id': 'id', 'indi': 'indi', });
lyr_Gatehouse_1.set('fieldAliases', {'Indication': 'Indication', });
lyr_Travel_0.set('fieldImages', {'id': 'TextEdit', 'indi': 'TextEdit', });
lyr_Gatehouse_1.set('fieldImages', {'Indication': 'TextEdit', });
lyr_Travel_0.set('fieldLabels', {'id': 'no label', 'indi': 'no label', });
lyr_Gatehouse_1.set('fieldLabels', {'Indication': 'no label', });
lyr_Gatehouse_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});