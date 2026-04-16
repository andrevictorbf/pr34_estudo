var wms_layers = [];


        var lyr_GoogleMaps_0 = new ol.layer.Tile({
            'title': 'Google Maps',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });
var format_POIsOverpass_1 = new ol.format.GeoJSON();
var features_POIsOverpass_1 = format_POIsOverpass_1.readFeatures(json_POIsOverpass_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_POIsOverpass_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_POIsOverpass_1.addFeatures(features_POIsOverpass_1);
var lyr_POIsOverpass_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_POIsOverpass_1, 
                style: style_POIsOverpass_1,
                popuplayertitle: 'POIs Overpass',
                interactive: true,
    title: 'POIs Overpass<br />\
    <img src="styles/legend/POIsOverpass_1_0.png" /> Shopping centers<br />\
    <img src="styles/legend/POIsOverpass_1_1.png" /> Franquias<br />\
    <img src="styles/legend/POIsOverpass_1_2.png" /> Farmácias<br />\
    <img src="styles/legend/POIsOverpass_1_3.png" /> Hospitais<br />\
    <img src="styles/legend/POIsOverpass_1_4.png" /> Lavanderias<br />\
    <img src="styles/legend/POIsOverpass_1_5.png" /> Barbearias<br />\
    <img src="styles/legend/POIsOverpass_1_6.png" /> Escolas<br />\
    <img src="styles/legend/POIsOverpass_1_7.png" /> Supermercados<br />\
    <img src="styles/legend/POIsOverpass_1_8.png" /> Postos de gasolina<br />\
    <img src="styles/legend/POIsOverpass_1_9.png" /> Restaurantes<br />\
    <img src="styles/legend/POIsOverpass_1_10.png" /> Bancos/ATMs<br />\
    <img src="styles/legend/POIsOverpass_1_11.png" /> Outros<br />' });
var format_PopulaoTotal_2 = new ol.format.GeoJSON();
var features_PopulaoTotal_2 = format_PopulaoTotal_2.readFeatures(json_PopulaoTotal_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PopulaoTotal_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PopulaoTotal_2.addFeatures(features_PopulaoTotal_2);
var lyr_PopulaoTotal_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PopulaoTotal_2, 
                style: style_PopulaoTotal_2,
                popuplayertitle: 'População Total',
                interactive: true,
    title: 'População Total<br />\
    <img src="styles/legend/PopulaoTotal_2_0.png" /> 0 - 114<br />\
    <img src="styles/legend/PopulaoTotal_2_1.png" /> 114 - 385<br />\
    <img src="styles/legend/PopulaoTotal_2_2.png" /> 385 - 642<br />\
    <img src="styles/legend/PopulaoTotal_2_3.png" /> 642 - 914<br />\
    <img src="styles/legend/PopulaoTotal_2_4.png" /> 914 - 1414<br />' });
var format_BUFFER2KM_3 = new ol.format.GeoJSON();
var features_BUFFER2KM_3 = format_BUFFER2KM_3.readFeatures(json_BUFFER2KM_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BUFFER2KM_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BUFFER2KM_3.addFeatures(features_BUFFER2KM_3);
var lyr_BUFFER2KM_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BUFFER2KM_3, 
                style: style_BUFFER2KM_3,
                popuplayertitle: 'BUFFER - 2KM',
                interactive: true,
                title: '<img src="styles/legend/BUFFER2KM_3.png" /> BUFFER - 2KM'
            });
var format_PONTO_GEOCODIFICADO_4 = new ol.format.GeoJSON();
var features_PONTO_GEOCODIFICADO_4 = format_PONTO_GEOCODIFICADO_4.readFeatures(json_PONTO_GEOCODIFICADO_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PONTO_GEOCODIFICADO_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PONTO_GEOCODIFICADO_4.addFeatures(features_PONTO_GEOCODIFICADO_4);
var lyr_PONTO_GEOCODIFICADO_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PONTO_GEOCODIFICADO_4, 
                style: style_PONTO_GEOCODIFICADO_4,
                popuplayertitle: 'PONTO_GEOCODIFICADO',
                interactive: true,
                title: '<img src="styles/legend/PONTO_GEOCODIFICADO_4.png" /> PONTO_GEOCODIFICADO'
            });
var group_DadosCensitrios = new ol.layer.Group({
                                layers: [lyr_PopulaoTotal_2,],
                                fold: 'close',
                                title: 'Dados Censitários'});

lyr_GoogleMaps_0.setVisible(true);lyr_POIsOverpass_1.setVisible(true);lyr_PopulaoTotal_2.setVisible(true);lyr_BUFFER2KM_3.setVisible(true);lyr_PONTO_GEOCODIFICADO_4.setVisible(true);
var layersList = [lyr_GoogleMaps_0,lyr_POIsOverpass_1,group_DadosCensitrios,lyr_BUFFER2KM_3,lyr_PONTO_GEOCODIFICADO_4];
lyr_POIsOverpass_1.set('fieldAliases', {'categoria': 'categoria', 'is_franq': 'is_franq', 'name': 'name', 'brand': 'brand', 'operator': 'operator', 'amenity': 'amenity', 'shop': 'shop', 'tourism': 'tourism', 'leisure': 'leisure', 'sport': 'sport', 'dist_m': 'dist_m', 'prioridade': 'prioridade', 'src_layer': 'src_layer', 'src_fid': 'src_fid', 'radius_m': 'radius_m', 'osm_type': 'osm_type', 'osm_id': 'osm_id', });
lyr_PopulaoTotal_2.set('fieldAliases', {'CD_SETOR': 'CD_SETOR', 'SITUACAO': 'SITUACAO', 'AREA_KM2': 'AREA_KM2', 'CD_REGIAO': 'CD_REGIAO', 'NM_REGIAO': 'NM_REGIAO', 'NM_UF': 'NM_UF', 'NM_MUN': 'NM_MUN', 'NM_DIST': 'NM_DIST', 'NM_SUBDIST': 'NM_SUBDIST', 'NM_BAIRRO': 'NM_BAIRRO', 'NM_NU': 'NM_NU', 'NM_FCU': 'NM_FCU', 'CD_AGLOM': 'CD_AGLOM', 'NM_AGLOM': 'NM_AGLOM', 'NM_RGINT': 'NM_RGINT', 'NM_RGI': 'NM_RGI', 'NM_CONCURB': 'NM_CONCURB', 'POP_TOTAL': 'POP_TOTAL', 'POP_MASC': 'POP_MASC', 'POP_FEMI': 'POP_FEMI', 'MORADOR_1': 'MORADOR_1', 'MORADOR_2': 'MORADOR_2', 'RENDA_RESP': 'RENDA_RESP', 'TOTAL_APTO': 'TOTAL_APTO', 'TOTAL_CASA': 'TOTAL_CASA', 'TOTAL_DOMI': 'TOTAL_DOMI', });
lyr_BUFFER2KM_3.set('fieldAliases', {'endereco': 'endereco', 'bairro': 'bairro', 'raio_m': 'raio_m', 'POP_TOTAL_sum': 'POP_TOTAL_sum', 'POP_MASC_sum': 'POP_MASC_sum', 'POP_FEMI_sum': 'POP_FEMI_sum', 'MORADOR_1_sum': 'MORADOR_1_sum', 'MORADOR_2_sum': 'MORADOR_2_sum', 'TOTAL_APTO_sum': 'TOTAL_APTO_sum', 'TOTAL_CASA_sum': 'TOTAL_CASA_sum', 'TOTAL_DOMI_sum': 'TOTAL_DOMI_sum', 'RENDA_RESP_mean': 'RENDA_RESP_mean', });
lyr_PONTO_GEOCODIFICADO_4.set('fieldAliases', {'endereco': 'endereco', 'bairro': 'bairro', 'raio_m': 'raio_m', });
lyr_POIsOverpass_1.set('fieldImages', {'categoria': '', 'is_franq': '', 'name': '', 'brand': '', 'operator': '', 'amenity': '', 'shop': '', 'tourism': '', 'leisure': '', 'sport': '', 'dist_m': '', 'prioridade': '', 'src_layer': '', 'src_fid': '', 'radius_m': '', 'osm_type': '', 'osm_id': '', });
lyr_PopulaoTotal_2.set('fieldImages', {'CD_SETOR': 'TextEdit', 'SITUACAO': 'TextEdit', 'AREA_KM2': 'TextEdit', 'CD_REGIAO': 'TextEdit', 'NM_REGIAO': 'TextEdit', 'NM_UF': 'TextEdit', 'NM_MUN': 'TextEdit', 'NM_DIST': 'TextEdit', 'NM_SUBDIST': 'TextEdit', 'NM_BAIRRO': 'TextEdit', 'NM_NU': 'TextEdit', 'NM_FCU': 'TextEdit', 'CD_AGLOM': 'TextEdit', 'NM_AGLOM': 'TextEdit', 'NM_RGINT': 'TextEdit', 'NM_RGI': 'TextEdit', 'NM_CONCURB': 'TextEdit', 'POP_TOTAL': 'TextEdit', 'POP_MASC': 'TextEdit', 'POP_FEMI': 'TextEdit', 'MORADOR_1': 'TextEdit', 'MORADOR_2': 'TextEdit', 'RENDA_RESP': 'TextEdit', 'TOTAL_APTO': 'TextEdit', 'TOTAL_CASA': 'TextEdit', 'TOTAL_DOMI': 'TextEdit', });
lyr_BUFFER2KM_3.set('fieldImages', {'endereco': 'TextEdit', 'bairro': 'TextEdit', 'raio_m': 'TextEdit', 'POP_TOTAL_sum': 'TextEdit', 'POP_MASC_sum': 'TextEdit', 'POP_FEMI_sum': 'TextEdit', 'MORADOR_1_sum': 'TextEdit', 'MORADOR_2_sum': 'TextEdit', 'TOTAL_APTO_sum': 'TextEdit', 'TOTAL_CASA_sum': 'TextEdit', 'TOTAL_DOMI_sum': 'TextEdit', 'RENDA_RESP_mean': 'TextEdit', });
lyr_PONTO_GEOCODIFICADO_4.set('fieldImages', {'endereco': 'TextEdit', 'bairro': 'TextEdit', 'raio_m': 'TextEdit', });
lyr_POIsOverpass_1.set('fieldLabels', {'categoria': 'inline label - always visible', 'is_franq': 'inline label - always visible', 'name': 'inline label - always visible', 'brand': 'inline label - always visible', 'operator': 'inline label - always visible', 'amenity': 'inline label - always visible', 'shop': 'inline label - always visible', 'tourism': 'inline label - always visible', 'leisure': 'inline label - always visible', 'sport': 'inline label - always visible', 'dist_m': 'inline label - always visible', 'prioridade': 'inline label - always visible', 'src_layer': 'inline label - always visible', 'src_fid': 'inline label - always visible', 'radius_m': 'inline label - always visible', 'osm_type': 'inline label - always visible', 'osm_id': 'inline label - always visible', });
lyr_PopulaoTotal_2.set('fieldLabels', {'CD_SETOR': 'inline label - always visible', 'SITUACAO': 'inline label - always visible', 'AREA_KM2': 'inline label - always visible', 'CD_REGIAO': 'inline label - always visible', 'NM_REGIAO': 'inline label - always visible', 'NM_UF': 'inline label - always visible', 'NM_MUN': 'inline label - always visible', 'NM_DIST': 'inline label - always visible', 'NM_SUBDIST': 'inline label - always visible', 'NM_BAIRRO': 'inline label - always visible', 'NM_NU': 'inline label - always visible', 'NM_FCU': 'inline label - always visible', 'CD_AGLOM': 'inline label - always visible', 'NM_AGLOM': 'inline label - always visible', 'NM_RGINT': 'inline label - always visible', 'NM_RGI': 'inline label - always visible', 'NM_CONCURB': 'inline label - always visible', 'POP_TOTAL': 'inline label - always visible', 'POP_MASC': 'inline label - always visible', 'POP_FEMI': 'inline label - always visible', 'MORADOR_1': 'inline label - always visible', 'MORADOR_2': 'inline label - always visible', 'RENDA_RESP': 'inline label - always visible', 'TOTAL_APTO': 'inline label - always visible', 'TOTAL_CASA': 'inline label - always visible', 'TOTAL_DOMI': 'inline label - always visible', });
lyr_BUFFER2KM_3.set('fieldLabels', {'endereco': 'inline label - always visible', 'bairro': 'inline label - always visible', 'raio_m': 'inline label - always visible', 'POP_TOTAL_sum': 'inline label - always visible', 'POP_MASC_sum': 'inline label - always visible', 'POP_FEMI_sum': 'inline label - always visible', 'MORADOR_1_sum': 'inline label - always visible', 'MORADOR_2_sum': 'inline label - always visible', 'TOTAL_APTO_sum': 'inline label - always visible', 'TOTAL_CASA_sum': 'inline label - always visible', 'TOTAL_DOMI_sum': 'inline label - always visible', 'RENDA_RESP_mean': 'inline label - always visible', });
lyr_PONTO_GEOCODIFICADO_4.set('fieldLabels', {'endereco': 'inline label - always visible', 'bairro': 'inline label - always visible', 'raio_m': 'inline label - always visible', });
lyr_PONTO_GEOCODIFICADO_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});