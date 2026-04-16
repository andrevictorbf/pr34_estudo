var wms_layers = [];


        var lyr_GoogleMaps_0 = new ol.layer.Tile({
            'title': 'Google Maps',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });
var format_RendaMdia_1 = new ol.format.GeoJSON();
var features_RendaMdia_1 = format_RendaMdia_1.readFeatures(json_RendaMdia_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RendaMdia_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RendaMdia_1.addFeatures(features_RendaMdia_1);
var lyr_RendaMdia_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RendaMdia_1, 
                style: style_RendaMdia_1,
                popuplayertitle: 'Renda Média',
                interactive: true,
    title: 'Renda Média<br />\
    <img src="styles/legend/RendaMdia_1_0.png" /> 0 - 0<br />\
    <img src="styles/legend/RendaMdia_1_1.png" /> 0 - 2218,62<br />\
    <img src="styles/legend/RendaMdia_1_2.png" /> 2218,62 - 3087,12<br />\
    <img src="styles/legend/RendaMdia_1_3.png" /> 3087,12 - 3881,42<br />\
    <img src="styles/legend/RendaMdia_1_4.png" /> 3881,42 - 4943,82<br />\
    <img src="styles/legend/RendaMdia_1_5.png" /> 4943,82 - 7003,05<br />\
    <img src="styles/legend/RendaMdia_1_6.png" /> 7003,05 - 11962,25<br />' });
var format_TotaldeDomiclios_2 = new ol.format.GeoJSON();
var features_TotaldeDomiclios_2 = format_TotaldeDomiclios_2.readFeatures(json_TotaldeDomiclios_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TotaldeDomiclios_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TotaldeDomiclios_2.addFeatures(features_TotaldeDomiclios_2);
var lyr_TotaldeDomiclios_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TotaldeDomiclios_2, 
                style: style_TotaldeDomiclios_2,
                popuplayertitle: 'Total de Domicílios',
                interactive: true,
    title: 'Total de Domicílios<br />\
    <img src="styles/legend/TotaldeDomiclios_2_0.png" /> 2 - 69<br />\
    <img src="styles/legend/TotaldeDomiclios_2_1.png" /> 69 - 183<br />\
    <img src="styles/legend/TotaldeDomiclios_2_2.png" /> 183 - 251<br />\
    <img src="styles/legend/TotaldeDomiclios_2_3.png" /> 251 - 412<br />\
    <img src="styles/legend/TotaldeDomiclios_2_4.png" /> 412 - 772<br />' });
var format_TotaldeApartamentos_3 = new ol.format.GeoJSON();
var features_TotaldeApartamentos_3 = format_TotaldeApartamentos_3.readFeatures(json_TotaldeApartamentos_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TotaldeApartamentos_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TotaldeApartamentos_3.addFeatures(features_TotaldeApartamentos_3);
var lyr_TotaldeApartamentos_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TotaldeApartamentos_3, 
                style: style_TotaldeApartamentos_3,
                popuplayertitle: 'Total de Apartamentos',
                interactive: true,
    title: 'Total de Apartamentos<br />\
    <img src="styles/legend/TotaldeApartamentos_3_0.png" /> 0 - 36<br />\
    <img src="styles/legend/TotaldeApartamentos_3_1.png" /> 36 - 94<br />\
    <img src="styles/legend/TotaldeApartamentos_3_2.png" /> 94 - 157<br />\
    <img src="styles/legend/TotaldeApartamentos_3_3.png" /> 157 - 262<br />\
    <img src="styles/legend/TotaldeApartamentos_3_4.png" /> 262 - 627<br />' });
var format_PopulaoTotal_4 = new ol.format.GeoJSON();
var features_PopulaoTotal_4 = format_PopulaoTotal_4.readFeatures(json_PopulaoTotal_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PopulaoTotal_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PopulaoTotal_4.addFeatures(features_PopulaoTotal_4);
var lyr_PopulaoTotal_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PopulaoTotal_4, 
                style: style_PopulaoTotal_4,
                popuplayertitle: 'População Total',
                interactive: true,
    title: 'População Total<br />\
    <img src="styles/legend/PopulaoTotal_4_0.png" /> 0 - 163<br />\
    <img src="styles/legend/PopulaoTotal_4_1.png" /> 163 - 413<br />\
    <img src="styles/legend/PopulaoTotal_4_2.png" /> 413 - 568<br />\
    <img src="styles/legend/PopulaoTotal_4_3.png" /> 568 - 838<br />\
    <img src="styles/legend/PopulaoTotal_4_4.png" /> 838 - 1404<br />' });
var format_BUFFER2KM_5 = new ol.format.GeoJSON();
var features_BUFFER2KM_5 = format_BUFFER2KM_5.readFeatures(json_BUFFER2KM_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BUFFER2KM_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BUFFER2KM_5.addFeatures(features_BUFFER2KM_5);
var lyr_BUFFER2KM_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BUFFER2KM_5, 
                style: style_BUFFER2KM_5,
                popuplayertitle: 'BUFFER - 2KM',
                interactive: true,
                title: '<img src="styles/legend/BUFFER2KM_5.png" /> BUFFER - 2KM'
            });
var format_PONTO_GEOCODIFICADO_6 = new ol.format.GeoJSON();
var features_PONTO_GEOCODIFICADO_6 = format_PONTO_GEOCODIFICADO_6.readFeatures(json_PONTO_GEOCODIFICADO_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PONTO_GEOCODIFICADO_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PONTO_GEOCODIFICADO_6.addFeatures(features_PONTO_GEOCODIFICADO_6);
var lyr_PONTO_GEOCODIFICADO_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PONTO_GEOCODIFICADO_6, 
                style: style_PONTO_GEOCODIFICADO_6,
                popuplayertitle: 'PONTO_GEOCODIFICADO',
                interactive: true,
                title: '<img src="styles/legend/PONTO_GEOCODIFICADO_6.png" /> PONTO_GEOCODIFICADO'
            });
var group_DadosCensitrios = new ol.layer.Group({
                                layers: [lyr_RendaMdia_1,lyr_TotaldeDomiclios_2,lyr_TotaldeApartamentos_3,lyr_PopulaoTotal_4,],
                                fold: 'open',
                                title: 'Dados Censitários'});

lyr_GoogleMaps_0.setVisible(true);lyr_RendaMdia_1.setVisible(true);lyr_TotaldeDomiclios_2.setVisible(true);lyr_TotaldeApartamentos_3.setVisible(true);lyr_PopulaoTotal_4.setVisible(true);lyr_BUFFER2KM_5.setVisible(true);lyr_PONTO_GEOCODIFICADO_6.setVisible(true);
var layersList = [lyr_GoogleMaps_0,group_DadosCensitrios,lyr_BUFFER2KM_5,lyr_PONTO_GEOCODIFICADO_6];
lyr_RendaMdia_1.set('fieldAliases', {'CD_SETOR': 'CD_SETOR', 'SITUACAO': 'SITUACAO', 'AREA_KM2': 'AREA_KM2', 'CD_REGIAO': 'CD_REGIAO', 'NM_REGIAO': 'NM_REGIAO', 'NM_UF': 'NM_UF', 'NM_MUN': 'NM_MUN', 'NM_DIST': 'NM_DIST', 'NM_SUBDIST': 'NM_SUBDIST', 'NM_BAIRRO': 'NM_BAIRRO', 'NM_NU': 'NM_NU', 'NM_FCU': 'NM_FCU', 'CD_AGLOM': 'CD_AGLOM', 'NM_AGLOM': 'NM_AGLOM', 'NM_RGINT': 'NM_RGINT', 'NM_RGI': 'NM_RGI', 'NM_CONCURB': 'NM_CONCURB', 'POP_TOTAL': 'POP_TOTAL', 'POP_MASC': 'POP_MASC', 'POP_FEMI': 'POP_FEMI', 'MORADOR_1': 'MORADOR_1', 'MORADOR_2': 'MORADOR_2', 'RENDA_RESP': 'RENDA_RESP', 'TOTAL_APTO': 'TOTAL_APTO', 'TOTAL_CASA': 'TOTAL_CASA', 'TOTAL_DOMI': 'TOTAL_DOMI', });
lyr_TotaldeDomiclios_2.set('fieldAliases', {'CD_SETOR': 'CD_SETOR', 'SITUACAO': 'SITUACAO', 'AREA_KM2': 'AREA_KM2', 'CD_REGIAO': 'CD_REGIAO', 'NM_REGIAO': 'NM_REGIAO', 'NM_UF': 'NM_UF', 'NM_MUN': 'NM_MUN', 'NM_DIST': 'NM_DIST', 'NM_SUBDIST': 'NM_SUBDIST', 'NM_BAIRRO': 'NM_BAIRRO', 'NM_NU': 'NM_NU', 'NM_FCU': 'NM_FCU', 'CD_AGLOM': 'CD_AGLOM', 'NM_AGLOM': 'NM_AGLOM', 'NM_RGINT': 'NM_RGINT', 'NM_RGI': 'NM_RGI', 'NM_CONCURB': 'NM_CONCURB', 'POP_TOTAL': 'POP_TOTAL', 'POP_MASC': 'POP_MASC', 'POP_FEMI': 'POP_FEMI', 'MORADOR_1': 'MORADOR_1', 'MORADOR_2': 'MORADOR_2', 'RENDA_RESP': 'RENDA_RESP', 'TOTAL_APTO': 'TOTAL_APTO', 'TOTAL_CASA': 'TOTAL_CASA', 'TOTAL_DOMI': 'TOTAL_DOMI', });
lyr_TotaldeApartamentos_3.set('fieldAliases', {'CD_SETOR': 'CD_SETOR', 'SITUACAO': 'SITUACAO', 'AREA_KM2': 'AREA_KM2', 'CD_REGIAO': 'CD_REGIAO', 'NM_REGIAO': 'NM_REGIAO', 'NM_UF': 'NM_UF', 'NM_MUN': 'NM_MUN', 'NM_DIST': 'NM_DIST', 'NM_SUBDIST': 'NM_SUBDIST', 'NM_BAIRRO': 'NM_BAIRRO', 'NM_NU': 'NM_NU', 'NM_FCU': 'NM_FCU', 'CD_AGLOM': 'CD_AGLOM', 'NM_AGLOM': 'NM_AGLOM', 'NM_RGINT': 'NM_RGINT', 'NM_RGI': 'NM_RGI', 'NM_CONCURB': 'NM_CONCURB', 'POP_TOTAL': 'POP_TOTAL', 'POP_MASC': 'POP_MASC', 'POP_FEMI': 'POP_FEMI', 'MORADOR_1': 'MORADOR_1', 'MORADOR_2': 'MORADOR_2', 'RENDA_RESP': 'RENDA_RESP', 'TOTAL_APTO': 'TOTAL_APTO', 'TOTAL_CASA': 'TOTAL_CASA', 'TOTAL_DOMI': 'TOTAL_DOMI', });
lyr_PopulaoTotal_4.set('fieldAliases', {'CD_SETOR': 'CD_SETOR', 'SITUACAO': 'SITUACAO', 'AREA_KM2': 'AREA_KM2', 'CD_REGIAO': 'CD_REGIAO', 'NM_REGIAO': 'NM_REGIAO', 'NM_UF': 'NM_UF', 'NM_MUN': 'NM_MUN', 'NM_DIST': 'NM_DIST', 'NM_SUBDIST': 'NM_SUBDIST', 'NM_BAIRRO': 'NM_BAIRRO', 'NM_NU': 'NM_NU', 'NM_FCU': 'NM_FCU', 'CD_AGLOM': 'CD_AGLOM', 'NM_AGLOM': 'NM_AGLOM', 'NM_RGINT': 'NM_RGINT', 'NM_RGI': 'NM_RGI', 'NM_CONCURB': 'NM_CONCURB', 'POP_TOTAL': 'POP_TOTAL', 'POP_MASC': 'POP_MASC', 'POP_FEMI': 'POP_FEMI', 'MORADOR_1': 'MORADOR_1', 'MORADOR_2': 'MORADOR_2', 'RENDA_RESP': 'RENDA_RESP', 'TOTAL_APTO': 'TOTAL_APTO', 'TOTAL_CASA': 'TOTAL_CASA', 'TOTAL_DOMI': 'TOTAL_DOMI', });
lyr_BUFFER2KM_5.set('fieldAliases', {'endereco': 'endereco', 'bairro': 'bairro', 'raio_m': 'raio_m', 'POP_TOTAL_sum': 'POP_TOTAL_sum', 'POP_MASC_sum': 'POP_MASC_sum', 'POP_FEMI_sum': 'POP_FEMI_sum', 'MORADOR_1_sum': 'MORADOR_1_sum', 'MORADOR_2_sum': 'MORADOR_2_sum', 'TOTAL_APTO_sum': 'TOTAL_APTO_sum', 'TOTAL_CASA_sum': 'TOTAL_CASA_sum', 'TOTAL_DOMI_sum': 'TOTAL_DOMI_sum', 'RENDA_RESP_mean': 'RENDA_RESP_mean', });
lyr_PONTO_GEOCODIFICADO_6.set('fieldAliases', {'endereco': 'endereco', 'bairro': 'bairro', 'raio_m': 'raio_m', });
lyr_RendaMdia_1.set('fieldImages', {'CD_SETOR': 'TextEdit', 'SITUACAO': 'TextEdit', 'AREA_KM2': 'TextEdit', 'CD_REGIAO': 'TextEdit', 'NM_REGIAO': 'TextEdit', 'NM_UF': 'TextEdit', 'NM_MUN': 'TextEdit', 'NM_DIST': 'TextEdit', 'NM_SUBDIST': 'TextEdit', 'NM_BAIRRO': 'TextEdit', 'NM_NU': 'TextEdit', 'NM_FCU': 'TextEdit', 'CD_AGLOM': 'TextEdit', 'NM_AGLOM': 'TextEdit', 'NM_RGINT': 'TextEdit', 'NM_RGI': 'TextEdit', 'NM_CONCURB': 'TextEdit', 'POP_TOTAL': 'TextEdit', 'POP_MASC': 'TextEdit', 'POP_FEMI': 'TextEdit', 'MORADOR_1': 'TextEdit', 'MORADOR_2': 'TextEdit', 'RENDA_RESP': 'TextEdit', 'TOTAL_APTO': 'TextEdit', 'TOTAL_CASA': 'TextEdit', 'TOTAL_DOMI': 'TextEdit', });
lyr_TotaldeDomiclios_2.set('fieldImages', {'CD_SETOR': 'TextEdit', 'SITUACAO': 'TextEdit', 'AREA_KM2': 'TextEdit', 'CD_REGIAO': 'TextEdit', 'NM_REGIAO': 'TextEdit', 'NM_UF': 'TextEdit', 'NM_MUN': 'TextEdit', 'NM_DIST': 'TextEdit', 'NM_SUBDIST': 'TextEdit', 'NM_BAIRRO': 'TextEdit', 'NM_NU': 'TextEdit', 'NM_FCU': 'TextEdit', 'CD_AGLOM': 'TextEdit', 'NM_AGLOM': 'TextEdit', 'NM_RGINT': 'TextEdit', 'NM_RGI': 'TextEdit', 'NM_CONCURB': 'TextEdit', 'POP_TOTAL': 'TextEdit', 'POP_MASC': 'TextEdit', 'POP_FEMI': 'TextEdit', 'MORADOR_1': 'TextEdit', 'MORADOR_2': 'TextEdit', 'RENDA_RESP': 'TextEdit', 'TOTAL_APTO': 'TextEdit', 'TOTAL_CASA': 'TextEdit', 'TOTAL_DOMI': 'TextEdit', });
lyr_TotaldeApartamentos_3.set('fieldImages', {'CD_SETOR': 'TextEdit', 'SITUACAO': 'TextEdit', 'AREA_KM2': 'TextEdit', 'CD_REGIAO': 'TextEdit', 'NM_REGIAO': 'TextEdit', 'NM_UF': 'TextEdit', 'NM_MUN': 'TextEdit', 'NM_DIST': 'TextEdit', 'NM_SUBDIST': 'TextEdit', 'NM_BAIRRO': 'TextEdit', 'NM_NU': 'TextEdit', 'NM_FCU': 'TextEdit', 'CD_AGLOM': 'TextEdit', 'NM_AGLOM': 'TextEdit', 'NM_RGINT': 'TextEdit', 'NM_RGI': 'TextEdit', 'NM_CONCURB': 'TextEdit', 'POP_TOTAL': 'TextEdit', 'POP_MASC': 'TextEdit', 'POP_FEMI': 'TextEdit', 'MORADOR_1': 'TextEdit', 'MORADOR_2': 'TextEdit', 'RENDA_RESP': 'TextEdit', 'TOTAL_APTO': 'TextEdit', 'TOTAL_CASA': 'TextEdit', 'TOTAL_DOMI': 'TextEdit', });
lyr_PopulaoTotal_4.set('fieldImages', {'CD_SETOR': 'TextEdit', 'SITUACAO': 'TextEdit', 'AREA_KM2': 'TextEdit', 'CD_REGIAO': 'TextEdit', 'NM_REGIAO': 'TextEdit', 'NM_UF': 'TextEdit', 'NM_MUN': 'TextEdit', 'NM_DIST': 'TextEdit', 'NM_SUBDIST': 'TextEdit', 'NM_BAIRRO': 'TextEdit', 'NM_NU': 'TextEdit', 'NM_FCU': 'TextEdit', 'CD_AGLOM': 'TextEdit', 'NM_AGLOM': 'TextEdit', 'NM_RGINT': 'TextEdit', 'NM_RGI': 'TextEdit', 'NM_CONCURB': 'TextEdit', 'POP_TOTAL': 'TextEdit', 'POP_MASC': 'TextEdit', 'POP_FEMI': 'TextEdit', 'MORADOR_1': 'TextEdit', 'MORADOR_2': 'TextEdit', 'RENDA_RESP': 'TextEdit', 'TOTAL_APTO': 'TextEdit', 'TOTAL_CASA': 'TextEdit', 'TOTAL_DOMI': 'TextEdit', });
lyr_BUFFER2KM_5.set('fieldImages', {'endereco': 'TextEdit', 'bairro': 'TextEdit', 'raio_m': 'TextEdit', 'POP_TOTAL_sum': 'TextEdit', 'POP_MASC_sum': 'TextEdit', 'POP_FEMI_sum': 'TextEdit', 'MORADOR_1_sum': 'TextEdit', 'MORADOR_2_sum': 'TextEdit', 'TOTAL_APTO_sum': 'TextEdit', 'TOTAL_CASA_sum': 'TextEdit', 'TOTAL_DOMI_sum': 'TextEdit', 'RENDA_RESP_mean': 'TextEdit', });
lyr_PONTO_GEOCODIFICADO_6.set('fieldImages', {'endereco': 'TextEdit', 'bairro': 'TextEdit', 'raio_m': 'TextEdit', });
lyr_RendaMdia_1.set('fieldLabels', {'CD_SETOR': 'inline label - always visible', 'SITUACAO': 'inline label - always visible', 'AREA_KM2': 'inline label - always visible', 'CD_REGIAO': 'inline label - always visible', 'NM_REGIAO': 'inline label - always visible', 'NM_UF': 'inline label - always visible', 'NM_MUN': 'inline label - always visible', 'NM_DIST': 'inline label - always visible', 'NM_SUBDIST': 'inline label - always visible', 'NM_BAIRRO': 'inline label - always visible', 'NM_NU': 'inline label - always visible', 'NM_FCU': 'inline label - always visible', 'CD_AGLOM': 'inline label - always visible', 'NM_AGLOM': 'inline label - always visible', 'NM_RGINT': 'inline label - always visible', 'NM_RGI': 'inline label - always visible', 'NM_CONCURB': 'inline label - always visible', 'POP_TOTAL': 'inline label - always visible', 'POP_MASC': 'inline label - always visible', 'POP_FEMI': 'inline label - always visible', 'MORADOR_1': 'inline label - always visible', 'MORADOR_2': 'inline label - always visible', 'RENDA_RESP': 'inline label - always visible', 'TOTAL_APTO': 'inline label - always visible', 'TOTAL_CASA': 'inline label - always visible', 'TOTAL_DOMI': 'inline label - always visible', });
lyr_TotaldeDomiclios_2.set('fieldLabels', {'CD_SETOR': 'inline label - always visible', 'SITUACAO': 'inline label - always visible', 'AREA_KM2': 'inline label - always visible', 'CD_REGIAO': 'inline label - always visible', 'NM_REGIAO': 'inline label - always visible', 'NM_UF': 'inline label - always visible', 'NM_MUN': 'inline label - always visible', 'NM_DIST': 'inline label - always visible', 'NM_SUBDIST': 'inline label - always visible', 'NM_BAIRRO': 'inline label - always visible', 'NM_NU': 'inline label - always visible', 'NM_FCU': 'inline label - always visible', 'CD_AGLOM': 'inline label - always visible', 'NM_AGLOM': 'inline label - always visible', 'NM_RGINT': 'inline label - always visible', 'NM_RGI': 'inline label - always visible', 'NM_CONCURB': 'inline label - always visible', 'POP_TOTAL': 'inline label - always visible', 'POP_MASC': 'inline label - always visible', 'POP_FEMI': 'inline label - always visible', 'MORADOR_1': 'inline label - always visible', 'MORADOR_2': 'inline label - always visible', 'RENDA_RESP': 'inline label - always visible', 'TOTAL_APTO': 'inline label - always visible', 'TOTAL_CASA': 'inline label - always visible', 'TOTAL_DOMI': 'inline label - always visible', });
lyr_TotaldeApartamentos_3.set('fieldLabels', {'CD_SETOR': 'inline label - always visible', 'SITUACAO': 'inline label - always visible', 'AREA_KM2': 'inline label - always visible', 'CD_REGIAO': 'inline label - always visible', 'NM_REGIAO': 'inline label - always visible', 'NM_UF': 'inline label - always visible', 'NM_MUN': 'inline label - always visible', 'NM_DIST': 'inline label - always visible', 'NM_SUBDIST': 'inline label - always visible', 'NM_BAIRRO': 'inline label - always visible', 'NM_NU': 'inline label - always visible', 'NM_FCU': 'inline label - always visible', 'CD_AGLOM': 'inline label - always visible', 'NM_AGLOM': 'inline label - always visible', 'NM_RGINT': 'inline label - always visible', 'NM_RGI': 'inline label - always visible', 'NM_CONCURB': 'inline label - always visible', 'POP_TOTAL': 'inline label - always visible', 'POP_MASC': 'inline label - always visible', 'POP_FEMI': 'inline label - always visible', 'MORADOR_1': 'inline label - always visible', 'MORADOR_2': 'inline label - always visible', 'RENDA_RESP': 'inline label - always visible', 'TOTAL_APTO': 'inline label - always visible', 'TOTAL_CASA': 'inline label - always visible', 'TOTAL_DOMI': 'inline label - always visible', });
lyr_PopulaoTotal_4.set('fieldLabels', {'CD_SETOR': 'inline label - always visible', 'SITUACAO': 'inline label - always visible', 'AREA_KM2': 'inline label - always visible', 'CD_REGIAO': 'inline label - always visible', 'NM_REGIAO': 'inline label - always visible', 'NM_UF': 'inline label - always visible', 'NM_MUN': 'inline label - always visible', 'NM_DIST': 'inline label - always visible', 'NM_SUBDIST': 'inline label - always visible', 'NM_BAIRRO': 'inline label - always visible', 'NM_NU': 'inline label - always visible', 'NM_FCU': 'inline label - always visible', 'CD_AGLOM': 'inline label - always visible', 'NM_AGLOM': 'inline label - always visible', 'NM_RGINT': 'inline label - always visible', 'NM_RGI': 'inline label - always visible', 'NM_CONCURB': 'inline label - always visible', 'POP_TOTAL': 'inline label - always visible', 'POP_MASC': 'inline label - always visible', 'POP_FEMI': 'inline label - always visible', 'MORADOR_1': 'inline label - always visible', 'MORADOR_2': 'inline label - always visible', 'RENDA_RESP': 'inline label - always visible', 'TOTAL_APTO': 'inline label - always visible', 'TOTAL_CASA': 'inline label - always visible', 'TOTAL_DOMI': 'inline label - always visible', });
lyr_BUFFER2KM_5.set('fieldLabels', {'endereco': 'inline label - always visible', 'bairro': 'inline label - always visible', 'raio_m': 'inline label - always visible', 'POP_TOTAL_sum': 'inline label - always visible', 'POP_MASC_sum': 'inline label - always visible', 'POP_FEMI_sum': 'inline label - always visible', 'MORADOR_1_sum': 'inline label - always visible', 'MORADOR_2_sum': 'inline label - always visible', 'TOTAL_APTO_sum': 'inline label - always visible', 'TOTAL_CASA_sum': 'inline label - always visible', 'TOTAL_DOMI_sum': 'inline label - always visible', 'RENDA_RESP_mean': 'inline label - always visible', });
lyr_PONTO_GEOCODIFICADO_6.set('fieldLabels', {'endereco': 'inline label - always visible', 'bairro': 'inline label - always visible', 'raio_m': 'inline label - always visible', });
lyr_PONTO_GEOCODIFICADO_6.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});