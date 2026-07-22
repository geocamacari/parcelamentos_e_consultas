var wms_layers = [];


        var lyr_WazeWorld_0 = new ol.layer.Tile({
            'title': 'Waze (World)',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://worldtiles3.waze.com/tiles/{z}/{x}/{y}.png'
            })
        });

        var lyr_OSMStandard_1 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });

        var lyr_GoogleSatellite_2 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 0.500000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });

        var lyr_GoogleTrafficonline_3 = new ol.layer.Tile({
            'title': 'Google Traffic online',
            'opacity': 1.000000,
            
maxResolution:140.0223307613098,

            minResolution:0.28004466152261964,

            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt?lyrs=h@159000000,traffic|seconds_into_week:-1&style=3&x={x}&y={y}&z={z}'
            })
        });

        var lyr_GoogleLabels_4 = new ol.layer.Tile({
            'title': 'Google Labels',
            'opacity': 1.000000,
            
maxResolution:140.0223307613098,

            minResolution:0.14002233076130982,

            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=h&x={x}&y={y}&z={z}'
            })
        });

        var lyr_EsriBoundariesandPlaces_5 = new ol.layer.Tile({
            'title': 'Esri Boundaries and Places',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'http://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_Bairros_EnderecamentopsPDDUS_6 = new ol.format.GeoJSON();
var features_Bairros_EnderecamentopsPDDUS_6 = format_Bairros_EnderecamentopsPDDUS_6.readFeatures(json_Bairros_EnderecamentopsPDDUS_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Bairros_EnderecamentopsPDDUS_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Bairros_EnderecamentopsPDDUS_6.addFeatures(features_Bairros_EnderecamentopsPDDUS_6);
var lyr_Bairros_EnderecamentopsPDDUS_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Bairros_EnderecamentopsPDDUS_6, 
                style: style_Bairros_EnderecamentopsPDDUS_6,
                popuplayertitle: 'Bairros_Enderecamento pós PDDU-S',
                interactive: true,
    title: 'Bairros_Enderecamento pós PDDU-S<br />\
    <img src="styles/legend/Bairros_EnderecamentopsPDDUS_6_0.png" /> A Definir<br />\
    <img src="styles/legend/Bairros_EnderecamentopsPDDUS_6_1.png" /> Vigente<br />\
    <img src="styles/legend/Bairros_EnderecamentopsPDDUS_6_2.png" /> <br />' });
var format_RiosPerenesSEIBa25k_7 = new ol.format.GeoJSON();
var features_RiosPerenesSEIBa25k_7 = format_RiosPerenesSEIBa25k_7.readFeatures(json_RiosPerenesSEIBa25k_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RiosPerenesSEIBa25k_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RiosPerenesSEIBa25k_7.addFeatures(features_RiosPerenesSEIBa25k_7);
var lyr_RiosPerenesSEIBa25k_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RiosPerenesSEIBa25k_7,
maxResolution:28.00446615226196,
 minResolution:0.28004466152261964,

                style: style_RiosPerenesSEIBa25k_7,
                popuplayertitle: 'Rios Perenes (SEI-Ba, 25k)',
                interactive: true,
                title: '<img src="styles/legend/RiosPerenesSEIBa25k_7.png" /> Rios Perenes (SEI-Ba, 25k)'
            });
var format_reasmidasVeredasConder2010_8 = new ol.format.GeoJSON();
var features_reasmidasVeredasConder2010_8 = format_reasmidasVeredasConder2010_8.readFeatures(json_reasmidasVeredasConder2010_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_reasmidasVeredasConder2010_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_reasmidasVeredasConder2010_8.addFeatures(features_reasmidasVeredasConder2010_8);
var lyr_reasmidasVeredasConder2010_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_reasmidasVeredasConder2010_8,
maxResolution:28.00446615226196,
 minResolution:0.28004466152261964,

                style: style_reasmidasVeredasConder2010_8,
                popuplayertitle: 'Áreas Úmidas/Veredas (Conder 2010)',
                interactive: false,
                title: '<img src="styles/legend/reasmidasVeredasConder2010_8.png" /> Áreas Úmidas/Veredas (Conder 2010)'
            });
var format_Trecho_Massa_DaguaConder2010_9 = new ol.format.GeoJSON();
var features_Trecho_Massa_DaguaConder2010_9 = format_Trecho_Massa_DaguaConder2010_9.readFeatures(json_Trecho_Massa_DaguaConder2010_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Trecho_Massa_DaguaConder2010_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Trecho_Massa_DaguaConder2010_9.addFeatures(features_Trecho_Massa_DaguaConder2010_9);
var lyr_Trecho_Massa_DaguaConder2010_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Trecho_Massa_DaguaConder2010_9,
maxResolution:140.0223307613098,
 minResolution:0.28004466152261964,

                style: style_Trecho_Massa_DaguaConder2010_9,
                popuplayertitle: 'Trecho_Massa_Dagua (Conder 2010)',
                interactive: true,
                title: '<img src="styles/legend/Trecho_Massa_DaguaConder2010_9.png" /> Trecho_Massa_Dagua (Conder 2010)'
            });
var format_Massa_DaguaConder2010_10 = new ol.format.GeoJSON();
var features_Massa_DaguaConder2010_10 = format_Massa_DaguaConder2010_10.readFeatures(json_Massa_DaguaConder2010_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Massa_DaguaConder2010_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Massa_DaguaConder2010_10.addFeatures(features_Massa_DaguaConder2010_10);
var lyr_Massa_DaguaConder2010_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Massa_DaguaConder2010_10,
maxResolution:140.0223307613098,
 minResolution:0.28004466152261964,

                style: style_Massa_DaguaConder2010_10,
                popuplayertitle: 'Massa_Dagua (Conder 2010)',
                interactive: true,
                title: '<img src="styles/legend/Massa_DaguaConder2010_10.png" /> Massa_Dagua (Conder 2010)'
            });
var format_LoteamentoseCondominiosJUL2026_11 = new ol.format.GeoJSON();
var features_LoteamentoseCondominiosJUL2026_11 = format_LoteamentoseCondominiosJUL2026_11.readFeatures(json_LoteamentoseCondominiosJUL2026_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LoteamentoseCondominiosJUL2026_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LoteamentoseCondominiosJUL2026_11.addFeatures(features_LoteamentoseCondominiosJUL2026_11);
var lyr_LoteamentoseCondominiosJUL2026_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LoteamentoseCondominiosJUL2026_11,
maxResolution:21.003349614196473,
 minResolution:0.28004466152261964,

                style: style_LoteamentoseCondominiosJUL2026_11,
                popuplayertitle: 'Loteamentos e Condominios (JUL./2026)',
                interactive: true,
    title: 'Loteamentos e Condominios (JUL./2026)<br />\
    <img src="styles/legend/LoteamentoseCondominiosJUL2026_11_0.png" /> loteamento<br />\
    <img src="styles/legend/LoteamentoseCondominiosJUL2026_11_1.png" /> outros<br />' });
var format_Imvel_SICAR_AreaMar2026_12 = new ol.format.GeoJSON();
var features_Imvel_SICAR_AreaMar2026_12 = format_Imvel_SICAR_AreaMar2026_12.readFeatures(json_Imvel_SICAR_AreaMar2026_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Imvel_SICAR_AreaMar2026_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Imvel_SICAR_AreaMar2026_12.addFeatures(features_Imvel_SICAR_AreaMar2026_12);
var lyr_Imvel_SICAR_AreaMar2026_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Imvel_SICAR_AreaMar2026_12,
maxResolution:28.00446615226196,
 minResolution:0.28004466152261964,

                style: style_Imvel_SICAR_AreaMar2026_12,
                popuplayertitle: 'Imóvel_SICAR_Area (Mar./2026)',
                interactive: true,
                title: '<img src="styles/legend/Imvel_SICAR_AreaMar2026_12.png" /> Imóvel_SICAR_Area (Mar./2026)'
            });
var format_Imoveis_SIGEF_particularMar2026_13 = new ol.format.GeoJSON();
var features_Imoveis_SIGEF_particularMar2026_13 = format_Imoveis_SIGEF_particularMar2026_13.readFeatures(json_Imoveis_SIGEF_particularMar2026_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Imoveis_SIGEF_particularMar2026_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Imoveis_SIGEF_particularMar2026_13.addFeatures(features_Imoveis_SIGEF_particularMar2026_13);
var lyr_Imoveis_SIGEF_particularMar2026_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Imoveis_SIGEF_particularMar2026_13,
maxResolution:28.00446615226196,
 minResolution:0.28004466152261964,

                style: style_Imoveis_SIGEF_particularMar2026_13,
                popuplayertitle: 'Imoveis_SIGEF_particular (Mar./2026)',
                interactive: true,
                title: '<img src="styles/legend/Imoveis_SIGEF_particularMar2026_13.png" /> Imoveis_SIGEF_particular (Mar./2026)'
            });
var format_OutrosEquipInstitucionaiseComerciais2025_14 = new ol.format.GeoJSON();
var features_OutrosEquipInstitucionaiseComerciais2025_14 = format_OutrosEquipInstitucionaiseComerciais2025_14.readFeatures(json_OutrosEquipInstitucionaiseComerciais2025_14, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_OutrosEquipInstitucionaiseComerciais2025_14 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_OutrosEquipInstitucionaiseComerciais2025_14.addFeatures(features_OutrosEquipInstitucionaiseComerciais2025_14);
var lyr_OutrosEquipInstitucionaiseComerciais2025_14 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_OutrosEquipInstitucionaiseComerciais2025_14,
maxResolution:7.00111653806549,
 minResolution:0.28004466152261964,

                style: style_OutrosEquipInstitucionaiseComerciais2025_14,
                popuplayertitle: 'Outros Equip. Institucionais e Comerciais (2025)',
                interactive: true,
                title: '<img src="styles/legend/OutrosEquipInstitucionaiseComerciais2025_14.png" /> Outros Equip. Institucionais e Comerciais (2025)'
            });
var format_EquipPubEsportejan23_15 = new ol.format.GeoJSON();
var features_EquipPubEsportejan23_15 = format_EquipPubEsportejan23_15.readFeatures(json_EquipPubEsportejan23_15, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_EquipPubEsportejan23_15 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_EquipPubEsportejan23_15.addFeatures(features_EquipPubEsportejan23_15);
var lyr_EquipPubEsportejan23_15 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_EquipPubEsportejan23_15,
maxResolution:7.00111653806549,
 minResolution:0.28004466152261964,

                style: style_EquipPubEsportejan23_15,
                popuplayertitle: 'Equip. Pub. Esporte (jan/23)',
                interactive: true,
                title: '<img src="styles/legend/EquipPubEsportejan23_15.png" /> Equip. Pub. Esporte (jan/23)'
            });
var format_EquipPubPraasParquesoutrosjan23_16 = new ol.format.GeoJSON();
var features_EquipPubPraasParquesoutrosjan23_16 = format_EquipPubPraasParquesoutrosjan23_16.readFeatures(json_EquipPubPraasParquesoutrosjan23_16, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_EquipPubPraasParquesoutrosjan23_16 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_EquipPubPraasParquesoutrosjan23_16.addFeatures(features_EquipPubPraasParquesoutrosjan23_16);
var lyr_EquipPubPraasParquesoutrosjan23_16 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_EquipPubPraasParquesoutrosjan23_16,
maxResolution:7.00111653806549,
 minResolution:0.28004466152261964,

                style: style_EquipPubPraasParquesoutrosjan23_16,
                popuplayertitle: 'Equip. Pub. Praças/Parques/outros (jan/23)',
                interactive: true,
                title: '<img src="styles/legend/EquipPubPraasParquesoutrosjan23_16.png" /> Equip. Pub. Praças/Parques/outros (jan/23)'
            });
var format_EquipPubCulturaisout21_17 = new ol.format.GeoJSON();
var features_EquipPubCulturaisout21_17 = format_EquipPubCulturaisout21_17.readFeatures(json_EquipPubCulturaisout21_17, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_EquipPubCulturaisout21_17 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_EquipPubCulturaisout21_17.addFeatures(features_EquipPubCulturaisout21_17);
var lyr_EquipPubCulturaisout21_17 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_EquipPubCulturaisout21_17,
maxResolution:7.00111653806549,
 minResolution:0.28004466152261964,

                style: style_EquipPubCulturaisout21_17,
                popuplayertitle: 'Equip. Pub. Culturais (out/21)',
                interactive: true,
                title: '<img src="styles/legend/EquipPubCulturaisout21_17.png" /> Equip. Pub. Culturais (out/21)'
            });
var format_EquipPubAssistSocialout23_18 = new ol.format.GeoJSON();
var features_EquipPubAssistSocialout23_18 = format_EquipPubAssistSocialout23_18.readFeatures(json_EquipPubAssistSocialout23_18, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_EquipPubAssistSocialout23_18 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_EquipPubAssistSocialout23_18.addFeatures(features_EquipPubAssistSocialout23_18);
var lyr_EquipPubAssistSocialout23_18 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_EquipPubAssistSocialout23_18,
maxResolution:7.00111653806549,
 minResolution:0.28004466152261964,

                style: style_EquipPubAssistSocialout23_18,
                popuplayertitle: 'Equip. Pub. Assist Social (out/23)',
                interactive: true,
                title: '<img src="styles/legend/EquipPubAssistSocialout23_18.png" /> Equip. Pub. Assist Social (out/23)'
            });
var format_EquipEducaoout23_19 = new ol.format.GeoJSON();
var features_EquipEducaoout23_19 = format_EquipEducaoout23_19.readFeatures(json_EquipEducaoout23_19, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_EquipEducaoout23_19 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_EquipEducaoout23_19.addFeatures(features_EquipEducaoout23_19);
var lyr_EquipEducaoout23_19 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_EquipEducaoout23_19,
maxResolution:14.00223307613098,
 minResolution:0.28004466152261964,

                style: style_EquipEducaoout23_19,
                popuplayertitle: 'Equip. Educação (out/23)',
                interactive: true,
                title: '<img src="styles/legend/EquipEducaoout23_19.png" /> Equip. Educação (out/23)'
            });
var format_EquipPubSaudeSESAU25_20 = new ol.format.GeoJSON();
var features_EquipPubSaudeSESAU25_20 = format_EquipPubSaudeSESAU25_20.readFeatures(json_EquipPubSaudeSESAU25_20, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_EquipPubSaudeSESAU25_20 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_EquipPubSaudeSESAU25_20.addFeatures(features_EquipPubSaudeSESAU25_20);
var lyr_EquipPubSaudeSESAU25_20 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_EquipPubSaudeSESAU25_20,
maxResolution:14.00223307613098,
 minResolution:0.28004466152261964,

                style: style_EquipPubSaudeSESAU25_20,
                popuplayertitle: 'Equip. Pub. Saude (SESAU/25)',
                interactive: true,
                title: '<img src="styles/legend/EquipPubSaudeSESAU25_20.png" /> Equip. Pub. Saude (SESAU/25)'
            });
var format_Poligonais_ConsultasPreviasJUL2026_21 = new ol.format.GeoJSON();
var features_Poligonais_ConsultasPreviasJUL2026_21 = format_Poligonais_ConsultasPreviasJUL2026_21.readFeatures(json_Poligonais_ConsultasPreviasJUL2026_21, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Poligonais_ConsultasPreviasJUL2026_21 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Poligonais_ConsultasPreviasJUL2026_21.addFeatures(features_Poligonais_ConsultasPreviasJUL2026_21);
var lyr_Poligonais_ConsultasPreviasJUL2026_21 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Poligonais_ConsultasPreviasJUL2026_21,
maxResolution:14.00223307613098,
 minResolution:0.28004466152261964,

                style: style_Poligonais_ConsultasPreviasJUL2026_21,
                popuplayertitle: 'Poligonais_Consultas Previas (JUL./2026)',
                interactive: true,
                title: '<img src="styles/legend/Poligonais_ConsultasPreviasJUL2026_21.png" /> Poligonais_Consultas Previas (JUL./2026)'
            });
var format_PraasdePedgiorodestaduais_22 = new ol.format.GeoJSON();
var features_PraasdePedgiorodestaduais_22 = format_PraasdePedgiorodestaduais_22.readFeatures(json_PraasdePedgiorodestaduais_22, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PraasdePedgiorodestaduais_22 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PraasdePedgiorodestaduais_22.addFeatures(features_PraasdePedgiorodestaduais_22);
var lyr_PraasdePedgiorodestaduais_22 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PraasdePedgiorodestaduais_22,
maxResolution:56.00893230452392,
 minResolution:0.28004466152261964,

                style: style_PraasdePedgiorodestaduais_22,
                popuplayertitle: 'Praças de Pedágio (rod. estaduais)',
                interactive: true,
                title: '<img src="styles/legend/PraasdePedgiorodestaduais_22.png" /> Praças de Pedágio (rod. estaduais)'
            });
var format_LogradourosOficializadoseouCepeados_23 = new ol.format.GeoJSON();
var features_LogradourosOficializadoseouCepeados_23 = format_LogradourosOficializadoseouCepeados_23.readFeatures(json_LogradourosOficializadoseouCepeados_23, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LogradourosOficializadoseouCepeados_23 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LogradourosOficializadoseouCepeados_23.addFeatures(features_LogradourosOficializadoseouCepeados_23);
var lyr_LogradourosOficializadoseouCepeados_23 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LogradourosOficializadoseouCepeados_23,
maxResolution:11.201786460904787,
 minResolution:0.14002233076130982,

                style: style_LogradourosOficializadoseouCepeados_23,
                popuplayertitle: 'Logradouros Oficializados e/ou Cepeados',
                interactive: true,
                title: '<img src="styles/legend/LogradourosOficializadoseouCepeados_23.png" /> Logradouros Oficializados e/ou Cepeados'
            });
var format_LinhaFrreaFCA_24 = new ol.format.GeoJSON();
var features_LinhaFrreaFCA_24 = format_LinhaFrreaFCA_24.readFeatures(json_LinhaFrreaFCA_24, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LinhaFrreaFCA_24 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LinhaFrreaFCA_24.addFeatures(features_LinhaFrreaFCA_24);
var lyr_LinhaFrreaFCA_24 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LinhaFrreaFCA_24,
maxResolution:70.0111653806549,
 minResolution:0.28004466152261964,

                style: style_LinhaFrreaFCA_24,
                popuplayertitle: 'Linha Férrea (FCA)',
                interactive: true,
                title: '<img src="styles/legend/LinhaFrreaFCA_24.png" /> Linha Férrea (FCA)'
            });
var format_EixosRodEstSEINFRABa2021_25 = new ol.format.GeoJSON();
var features_EixosRodEstSEINFRABa2021_25 = format_EixosRodEstSEINFRABa2021_25.readFeatures(json_EixosRodEstSEINFRABa2021_25, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_EixosRodEstSEINFRABa2021_25 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_EixosRodEstSEINFRABa2021_25.addFeatures(features_EixosRodEstSEINFRABa2021_25);
var lyr_EixosRodEstSEINFRABa2021_25 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_EixosRodEstSEINFRABa2021_25,
maxResolution:140.0223307613098,
 minResolution:0.28004466152261964,

                style: style_EixosRodEstSEINFRABa2021_25,
                popuplayertitle: 'Eixos Rod. Est. (SEINFRA-Ba/2021)',
                interactive: true,
                title: '<img src="styles/legend/EixosRodEstSEINFRABa2021_25.png" /> Eixos Rod. Est. (SEINFRA-Ba/2021)'
            });
var format_PassarelasemRodovias_26 = new ol.format.GeoJSON();
var features_PassarelasemRodovias_26 = format_PassarelasemRodovias_26.readFeatures(json_PassarelasemRodovias_26, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PassarelasemRodovias_26 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PassarelasemRodovias_26.addFeatures(features_PassarelasemRodovias_26);
var lyr_PassarelasemRodovias_26 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PassarelasemRodovias_26,
maxResolution:42.00669922839295,
 minResolution:0.28004466152261964,

                style: style_PassarelasemRodovias_26,
                popuplayertitle: 'Passarelas em Rodovias',
                interactive: true,
                title: '<img src="styles/legend/PassarelasemRodovias_26.png" /> Passarelas em Rodovias'
            });
var format_Paradasdenibusemrodovias2022_27 = new ol.format.GeoJSON();
var features_Paradasdenibusemrodovias2022_27 = format_Paradasdenibusemrodovias2022_27.readFeatures(json_Paradasdenibusemrodovias2022_27, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Paradasdenibusemrodovias2022_27 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Paradasdenibusemrodovias2022_27.addFeatures(features_Paradasdenibusemrodovias2022_27);
var lyr_Paradasdenibusemrodovias2022_27 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Paradasdenibusemrodovias2022_27,
maxResolution:21.003349614196473,
 minResolution:0.28004466152261964,

                style: style_Paradasdenibusemrodovias2022_27,
                popuplayertitle: 'Paradas de ônibus em rodovias (2022)',
                interactive: true,
                title: '<img src="styles/legend/Paradasdenibusemrodovias2022_27.png" /> Paradas de ônibus em rodovias (2022)'
            });
var format_Pontos_IdentificaodiversosSEIBa_28 = new ol.format.GeoJSON();
var features_Pontos_IdentificaodiversosSEIBa_28 = format_Pontos_IdentificaodiversosSEIBa_28.readFeatures(json_Pontos_IdentificaodiversosSEIBa_28, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Pontos_IdentificaodiversosSEIBa_28 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Pontos_IdentificaodiversosSEIBa_28.addFeatures(features_Pontos_IdentificaodiversosSEIBa_28);
cluster_Pontos_IdentificaodiversosSEIBa_28 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_Pontos_IdentificaodiversosSEIBa_28
});
var lyr_Pontos_IdentificaodiversosSEIBa_28 = new ol.layer.Vector({
                declutter: false,
                source:cluster_Pontos_IdentificaodiversosSEIBa_28,
maxResolution:8.401339845678589,
 minResolution:0.28004466152261964,

                style: style_Pontos_IdentificaodiversosSEIBa_28,
                popuplayertitle: 'Pontos_Identificação diversos (SEI/Ba)',
                interactive: true,
                title: '<img src="styles/legend/Pontos_IdentificaodiversosSEIBa_28.png" /> Pontos_Identificação diversos (SEI/Ba)'
            });
var format_PontosdeRefernciadiversosCPP2023_29 = new ol.format.GeoJSON();
var features_PontosdeRefernciadiversosCPP2023_29 = format_PontosdeRefernciadiversosCPP2023_29.readFeatures(json_PontosdeRefernciadiversosCPP2023_29, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PontosdeRefernciadiversosCPP2023_29 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PontosdeRefernciadiversosCPP2023_29.addFeatures(features_PontosdeRefernciadiversosCPP2023_29);
cluster_PontosdeRefernciadiversosCPP2023_29 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_PontosdeRefernciadiversosCPP2023_29
});
var lyr_PontosdeRefernciadiversosCPP2023_29 = new ol.layer.Vector({
                declutter: false,
                source:cluster_PontosdeRefernciadiversosCPP2023_29,
maxResolution:8.401339845678589,
 minResolution:0.28004466152261964,

                style: style_PontosdeRefernciadiversosCPP2023_29,
                popuplayertitle: 'Pontos de Referência diversos (CPP/2023)',
                interactive: true,
                title: '<img src="styles/legend/PontosdeRefernciadiversosCPP2023_29.png" /> Pontos de Referência diversos (CPP/2023)'
            });
var format_Localidadesdiversas2023_30 = new ol.format.GeoJSON();
var features_Localidadesdiversas2023_30 = format_Localidadesdiversas2023_30.readFeatures(json_Localidadesdiversas2023_30, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Localidadesdiversas2023_30 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Localidadesdiversas2023_30.addFeatures(features_Localidadesdiversas2023_30);
cluster_Localidadesdiversas2023_30 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_Localidadesdiversas2023_30
});
var lyr_Localidadesdiversas2023_30 = new ol.layer.Vector({
                declutter: false,
                source:cluster_Localidadesdiversas2023_30,
maxResolution:21.003349614196473,
 minResolution:0.5600893230452393,

                style: style_Localidadesdiversas2023_30,
                popuplayertitle: 'Localidades diversas (2023)',
                interactive: true,
                title: '<img src="styles/legend/Localidadesdiversas2023_30.png" /> Localidades diversas (2023)'
            });
var format_Bairros_Enderecamento_2022_CNEFE_31 = new ol.format.GeoJSON();
var features_Bairros_Enderecamento_2022_CNEFE_31 = format_Bairros_Enderecamento_2022_CNEFE_31.readFeatures(json_Bairros_Enderecamento_2022_CNEFE_31, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Bairros_Enderecamento_2022_CNEFE_31 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Bairros_Enderecamento_2022_CNEFE_31.addFeatures(features_Bairros_Enderecamento_2022_CNEFE_31);
var lyr_Bairros_Enderecamento_2022_CNEFE_31 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Bairros_Enderecamento_2022_CNEFE_31,
maxResolution:84.0133984567859,
 minResolution:1.4002233076130983,

                style: style_Bairros_Enderecamento_2022_CNEFE_31,
                popuplayertitle: 'Bairros_Enderecamento_2022_CNEFE',
                interactive: true,
                title: '<img src="styles/legend/Bairros_Enderecamento_2022_CNEFE_31.png" /> Bairros_Enderecamento_2022_CNEFE'
            });
var format_DistritosMunicipais2020_32 = new ol.format.GeoJSON();
var features_DistritosMunicipais2020_32 = format_DistritosMunicipais2020_32.readFeatures(json_DistritosMunicipais2020_32, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DistritosMunicipais2020_32 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DistritosMunicipais2020_32.addFeatures(features_DistritosMunicipais2020_32);
var lyr_DistritosMunicipais2020_32 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DistritosMunicipais2020_32,
maxResolution:140.0223307613098,
 minResolution:2.8004466152261966,

                style: style_DistritosMunicipais2020_32,
                popuplayertitle: 'Distritos Municipais (2020)',
                interactive: true,
                title: '<img src="styles/legend/DistritosMunicipais2020_32.png" /> Distritos Municipais (2020)'
            });
var format_LimitesMunicpiosRMS2020_33 = new ol.format.GeoJSON();
var features_LimitesMunicpiosRMS2020_33 = format_LimitesMunicpiosRMS2020_33.readFeatures(json_LimitesMunicpiosRMS2020_33, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LimitesMunicpiosRMS2020_33 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LimitesMunicpiosRMS2020_33.addFeatures(features_LimitesMunicpiosRMS2020_33);
var lyr_LimitesMunicpiosRMS2020_33 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LimitesMunicpiosRMS2020_33, 
                style: style_LimitesMunicpiosRMS2020_33,
                popuplayertitle: 'Limites Municípios/RMS (2020)',
                interactive: true,
                title: '<img src="styles/legend/LimitesMunicpiosRMS2020_33.png" /> Limites Municípios/RMS (2020)'
            });

lyr_WazeWorld_0.setVisible(false);lyr_OSMStandard_1.setVisible(true);lyr_GoogleSatellite_2.setVisible(true);lyr_GoogleTrafficonline_3.setVisible(false);lyr_GoogleLabels_4.setVisible(false);lyr_EsriBoundariesandPlaces_5.setVisible(true);lyr_Bairros_EnderecamentopsPDDUS_6.setVisible(false);lyr_RiosPerenesSEIBa25k_7.setVisible(false);lyr_reasmidasVeredasConder2010_8.setVisible(false);lyr_Trecho_Massa_DaguaConder2010_9.setVisible(true);lyr_Massa_DaguaConder2010_10.setVisible(true);lyr_LoteamentoseCondominiosJUL2026_11.setVisible(false);lyr_Imvel_SICAR_AreaMar2026_12.setVisible(false);lyr_Imoveis_SIGEF_particularMar2026_13.setVisible(false);lyr_OutrosEquipInstitucionaiseComerciais2025_14.setVisible(false);lyr_EquipPubEsportejan23_15.setVisible(false);lyr_EquipPubPraasParquesoutrosjan23_16.setVisible(false);lyr_EquipPubCulturaisout21_17.setVisible(false);lyr_EquipPubAssistSocialout23_18.setVisible(false);lyr_EquipEducaoout23_19.setVisible(false);lyr_EquipPubSaudeSESAU25_20.setVisible(false);lyr_Poligonais_ConsultasPreviasJUL2026_21.setVisible(false);lyr_PraasdePedgiorodestaduais_22.setVisible(true);lyr_LogradourosOficializadoseouCepeados_23.setVisible(true);lyr_LinhaFrreaFCA_24.setVisible(true);lyr_EixosRodEstSEINFRABa2021_25.setVisible(false);lyr_PassarelasemRodovias_26.setVisible(true);lyr_Paradasdenibusemrodovias2022_27.setVisible(true);lyr_Pontos_IdentificaodiversosSEIBa_28.setVisible(false);lyr_PontosdeRefernciadiversosCPP2023_29.setVisible(false);lyr_Localidadesdiversas2023_30.setVisible(true);lyr_Bairros_Enderecamento_2022_CNEFE_31.setVisible(false);lyr_DistritosMunicipais2020_32.setVisible(false);lyr_LimitesMunicpiosRMS2020_33.setVisible(true);
var layersList = [lyr_WazeWorld_0,lyr_OSMStandard_1,lyr_GoogleSatellite_2,lyr_GoogleTrafficonline_3,lyr_GoogleLabels_4,lyr_EsriBoundariesandPlaces_5,lyr_Bairros_EnderecamentopsPDDUS_6,lyr_RiosPerenesSEIBa25k_7,lyr_reasmidasVeredasConder2010_8,lyr_Trecho_Massa_DaguaConder2010_9,lyr_Massa_DaguaConder2010_10,lyr_LoteamentoseCondominiosJUL2026_11,lyr_Imvel_SICAR_AreaMar2026_12,lyr_Imoveis_SIGEF_particularMar2026_13,lyr_OutrosEquipInstitucionaiseComerciais2025_14,lyr_EquipPubEsportejan23_15,lyr_EquipPubPraasParquesoutrosjan23_16,lyr_EquipPubCulturaisout21_17,lyr_EquipPubAssistSocialout23_18,lyr_EquipEducaoout23_19,lyr_EquipPubSaudeSESAU25_20,lyr_Poligonais_ConsultasPreviasJUL2026_21,lyr_PraasdePedgiorodestaduais_22,lyr_LogradourosOficializadoseouCepeados_23,lyr_LinhaFrreaFCA_24,lyr_EixosRodEstSEINFRABa2021_25,lyr_PassarelasemRodovias_26,lyr_Paradasdenibusemrodovias2022_27,lyr_Pontos_IdentificaodiversosSEIBa_28,lyr_PontosdeRefernciadiversosCPP2023_29,lyr_Localidadesdiversas2023_30,lyr_Bairros_Enderecamento_2022_CNEFE_31,lyr_DistritosMunicipais2020_32,lyr_LimitesMunicpiosRMS2020_33];
lyr_Bairros_EnderecamentopsPDDUS_6.set('fieldAliases', {'id': 'id', 'nm_bairro': 'nm_bairro', 'cod_bairro': 'cod_bairro', 'distrito': 'distrito', 'situação': 'situação', 'bairros': 'bairros', 'rotulos': 'rotulos', 'CNEFE_22': 'CNEFE_22', 'Hab_Dom': 'Hab_Dom', 'Est_Pop_22': 'Est_Pop_22', 'area_Ha': 'area_Ha', 'area_Km2': 'area_Km2', 'Perim_Km': 'Perim_Km', 'Dens_Ha': 'Dens_Ha', 'Dens_Km2': 'Dens_Km2', 'STATUS': 'STATUS', });
lyr_RiosPerenesSEIBa25k_7.set('fieldAliases', {'Id': 'Id', 'nome': 'nome', 'regime': 'regime', });
lyr_reasmidasVeredasConder2010_8.set('fieldAliases', {'Id': 'Id', 'Descricao': 'Descricao', 'Coef__Defl': 'Coef__Defl', 'Categorias': 'Categorias', 'AREA': 'AREA', });
lyr_Trecho_Massa_DaguaConder2010_9.set('fieldAliases', {'FID_HID_Tr': 'FID_HID_Tr', 'nome': 'nome', 'geometriaA': 'geometriaA', 'regime': 'regime', 'nomeAbrev': 'nomeAbrev', 'ID_Trecho_': 'ID_Trecho_', 'tipoTrecho': 'tipoTrecho', 'salinidade': 'salinidade', 'FID_Articu': 'FID_Articu', 'OBJECTID_1': 'OBJECTID_1', 'MI': 'MI', 'Escala': 'Escala', 'Nome_Carta': 'Nome_Carta', 'Ano_Aquisi': 'Ano_Aquisi', 'Shape_Leng': 'Shape_Leng', 'BLOCO': 'BLOCO', 'Equidistan': 'Equidistan', 'Ano_Aqui_1': 'Ano_Aqui_1', 'Shape_Le_1': 'Shape_Le_1', 'Shape_Ar_1': 'Shape_Ar_1', 'SHAPE_Le_2': 'SHAPE_Le_2', 'SHAPE_Area': 'SHAPE_Area', });
lyr_Massa_DaguaConder2010_10.set('fieldAliases', {'FID_HID_Ma': 'FID_HID_Ma', 'nome': 'nome', 'geometriaA': 'geometriaA', 'regime': 'regime', 'nomeAbrev': 'nomeAbrev', 'tipoMassaD': 'tipoMassaD', 'salinidade': 'salinidade', 'FID_Articu': 'FID_Articu', 'OBJECTID_1': 'OBJECTID_1', 'MI': 'MI', 'Escala': 'Escala', 'Nome_Carta': 'Nome_Carta', 'Ano_Aquisi': 'Ano_Aquisi', 'Shape_Leng': 'Shape_Leng', 'BLOCO': 'BLOCO', 'Equidistan': 'Equidistan', 'Ano_Aqui_1': 'Ano_Aqui_1', 'Shape_Le_1': 'Shape_Le_1', 'Shape_Ar_1': 'Shape_Ar_1', 'Shape_Le_2': 'Shape_Le_2', 'Shape_Area': 'Shape_Area', });
lyr_LoteamentoseCondominiosJUL2026_11.set('fieldAliases', {'id': 'id', 'nome': 'nome', 'base': 'base', 'distrito': 'distrito', 'obs.': 'obs.', 'organizac_': 'organizac_', 'cep_situac': 'cep_situac', 'tipo': 'tipo', 'MAPAS': 'MAPAS', 'BAIRRO': 'BAIRRO', 'perímetro': 'perímetro', 'área_m²': 'área_m²', });
lyr_Imvel_SICAR_AreaMar2026_12.set('fieldAliases', {'cod_tema': 'cod_tema', 'nom_tema': 'nom_tema', 'cod_imovel': 'cod_imovel', 'mod_fiscal': 'mod_fiscal', 'num_area': 'num_area', 'ind_status': 'ind_status', 'ind_tipo': 'ind_tipo', 'des_condic': 'des_condic', 'municipio': 'municipio', 'cod_estado': 'cod_estado', 'dat_criaca': 'dat_criaca', 'dat_atuali': 'dat_atuali', });
lyr_Imoveis_SIGEF_particularMar2026_13.set('fieldAliases', {'id': 'id', 'parcela_co': 'parcela_co', 'rt': 'rt', 'data_submi': 'data_submi', 'data_aprov': 'data_aprov', 'status': 'status', 'registro_d': 'registro_d', 'codigo_mun': 'codigo_mun', });
lyr_OutrosEquipInstitucionaiseComerciais2025_14.set('fieldAliases', {'id': 'id', 'nome': 'nome', 'tipo': 'tipo', 'setor': 'setor', 'bairro': 'bairro', 'distrito': 'distrito', 'situação': 'situação', 'gestão': 'gestão', 'observaç�': 'observaç�', 'fonte': 'fonte', 'revisão': 'revisão', });
lyr_EquipPubEsportejan23_15.set('fieldAliases', {'id': 'id', 'name': 'name', 'layer': 'layer', 'bairro': 'bairro', 'fonte': 'fonte', 'distrito': 'distrito', 'obs': 'obs', 'revisão': 'revisão', 'org.': 'org.', 'Macrozona': 'Macrozona', });
lyr_EquipPubPraasParquesoutrosjan23_16.set('fieldAliases', {'id': 'id', 'name': 'name', 'bairro': 'bairro', 'fonte': 'fonte', 'layer_': 'layer_', 'distrito': 'distrito', 'observaç�': 'observaç�', 'revisão': 'revisão', 'estrutura': 'estrutura', 'org.': 'org.', 'Macrozona': 'Macrozona', });
lyr_EquipPubCulturaisout21_17.set('fieldAliases', {'id': 'id', 'uso': 'uso', 'tipo': 'tipo', 'fonte': 'fonte', 'origem': 'origem', 'bairro': 'bairro', 'distrito': 'distrito', 'observaç�': 'observaç�', 'turno': 'turno', 'endereço': 'endereço', 'capacidade': 'capacidade', 'gestão': 'gestão', 'equipament': 'equipament', 'org.': 'org.', });
lyr_EquipPubAssistSocialout23_18.set('fieldAliases', {'id': 'id', 'unidade': 'unidade', 'local': 'local', 'contato': 'contato', 'obs.': 'obs.', 'tipo': 'tipo', 'bairro': 'bairro', 'distrito': 'distrito', 'org.': 'org.', 'Abrangenci': 'Abrangenci', 'link': 'link', });
lyr_EquipEducaoout23_19.set('fieldAliases', {'id': 'id', 'tipo': 'tipo', 'cod_inep': 'cod_inep', 'nome_compl': 'nome_compl', 'distrito': 'distrito', 'numero': 'numero', 'bairro': 'bairro', 'nome_anter': 'nome_anter', 'salas': 'salas', 'endereco': 'endereco', 'turmas_exi': 'turmas_exi', 'gestão': 'gestão', 'org.': 'org.', 'LINK': 'LINK', 'Obs.': 'Obs.', });
lyr_EquipPubSaudeSESAU25_20.set('fieldAliases', {'Name': 'Name', 'descriptio': 'descriptio', 'Instalacao': 'Instalacao', 'fonte': 'fonte', 'bairro': 'bairro', 'distrito': 'distrito', 'gestao': 'gestao', 'Org.': 'Org.', });
lyr_Poligonais_ConsultasPreviasJUL2026_21.set('fieldAliases', {'id': 'id', 'processo': 'processo', 'interessad': 'interessad', 'area_Ha': 'area_Ha', 'area_m2': 'area_m2', 'STATUS': 'STATUS', 'BAIRRO': 'BAIRRO', 'Compatibil': 'Compatibil', 'perímetro': 'perímetro', 'área_elip': 'área_elip', 'perímetro_elip_m': 'perímetro_elip_m', 'área_elip_m²': 'área_elip_m²', });
lyr_PraasdePedgiorodestaduais_22.set('fieldAliases', {'id': 'id', 'nome': 'nome', 'tipo': 'tipo', 'bairro': 'bairro', 'distrito': 'distrito', 'base': 'base', 'fonte': 'fonte', });
lyr_LogradourosOficializadoseouCepeados_23.set('fieldAliases', {'id': 'id', 'codlog_': 'codlog_', 'logradour_': 'logradour_', 'parcelame_': 'parcelame_', 'bairro_': 'bairro_', 'distrito_': 'distrito_', 'cep_': 'cep_', 'obs_1': 'obs_1', 'obs_2': 'obs_2', 'catalogo_': 'catalogo_', 'obs_3.3': 'obs_3.3', 'webmap': 'webmap', 'class.2': 'class.2', 'compriment': 'compriment', 'MAPA': 'MAPA', });
lyr_LinhaFrreaFCA_24.set('fieldAliases', {'id': 'id', 'nome': 'nome', 'nomeabrev': 'nomeabrev', 'geometriaa': 'geometriaa', 'codtrechof': 'codtrechof', 'posicaorel': 'posicaorel', 'tipotrecho': 'tipotrecho', 'bitola': 'bitola', 'eletrifica': 'eletrifica', 'nrlinhas': 'nrlinhas', 'emarruamen': 'emarruamen', 'jurisdicao': 'jurisdicao', 'administra': 'administra', 'concession': 'concession', 'operaciona': 'operaciona', 'situacaofi': 'situacaofi', 'cargasupor': 'cargasupor', });
lyr_EixosRodEstSEINFRABa2021_25.set('fieldAliases', {'Name': 'Name', 'fid': 'fid', 'Codigo SRE': 'Codigo SRE', 'UF': 'UF', 'Rodovia': 'Rodovia', 'Local Iní': 'Local Iní', 'Km Inicial': 'Km Inicial', 'Km Final': 'Km Final', 'Extensão': 'Extensão', 'Situação': 'Situação', 'Descriçã': 'Descriçã', 'Tipo de Re': 'Tipo de Re', 'Descriç_1': 'Descriç_1', 'Coincide_3': 'Coincide_3', 'Identifica': 'Identifica', 'Extensã_1': 'Extensã_1', 'Status': 'Status', });
lyr_PassarelasemRodovias_26.set('fieldAliases', {'id': 'id', 'Layer': 'Layer', 'Numero': 'Numero', 'Rodovia': 'Rodovia', 'Gestao': 'Gestao', 'Bairro': 'Bairro', 'Distrito': 'Distrito', });
lyr_Paradasdenibusemrodovias2022_27.set('fieldAliases', {'id': 'id', 'name': 'name', 'via': 'via', 'bairro_loc': 'bairro_loc', 'distrito': 'distrito', 'bases': 'bases', 'org.': 'org.', });
lyr_Pontos_IdentificaodiversosSEIBa_28.set('fieldAliases', {'id': 'id', 'nome': 'nome', 'nomeabrev': 'nomeabrev', 'geometriaa': 'geometriaa', 'operaciona': 'operaciona', 'situacaofi': 'situacaofi', 'matconstr': 'matconstr', });
lyr_PontosdeRefernciadiversosCPP2023_29.set('fieldAliases', {'id': 'id', 'nome': 'nome', 'tipo': 'tipo', 'bairro': 'bairro', 'distrito': 'distrito', 'base': 'base', 'fonte': 'fonte', });
lyr_Localidadesdiversas2023_30.set('fieldAliases', {'id': 'id', 'nome': 'nome', 'tipo': 'tipo', 'bairro': 'bairro', 'distrito': 'distrito', 'base': 'base', 'fonte': 'fonte', });
lyr_Bairros_Enderecamento_2022_CNEFE_31.set('fieldAliases', {'id': 'id', 'nm_bairro': 'nm_bairro', 'cod_bairro': 'cod_bairro', 'distrito': 'distrito', 'situação': 'situação', 'bairros': 'bairros', 'rotulos': 'rotulos', 'CNEFE 2022': 'CNEFE 2022', 'Hab_Dom': 'Hab_Dom', 'PopEst_22': 'PopEst_22', 'area_Ha': 'area_Ha', 'Perim_km': 'Perim_km', 'Pop_est_24': 'Pop_est_24', 'area_km2': 'area_km2', 'Dens_km2': 'Dens_km2', 'Dens_Ha': 'Dens_Ha', 'hab_dom_1': 'hab_dom_1', });
lyr_DistritosMunicipais2020_32.set('fieldAliases', {'id': 'id', 'cd_mun': 'cd_mun', 'cd_dist': 'cd_dist', 'nm_dist': 'nm_dist', 'Perímetro': 'Perímetro', 'Área': 'Área', 'percentual': 'percentual', 'cg_majorit': 'cg_majorit', 'cb_heigh': 'cb_heigh', });
lyr_LimitesMunicpiosRMS2020_33.set('fieldAliases', {'CD_MUN': 'CD_MUN', 'NM_MUN': 'NM_MUN', 'SIGLA_UF': 'SIGLA_UF', 'AREA_KM2': 'AREA_KM2', });
lyr_Bairros_EnderecamentopsPDDUS_6.set('fieldImages', {'id': 'TextEdit', 'nm_bairro': 'TextEdit', 'cod_bairro': 'TextEdit', 'distrito': 'TextEdit', 'situação': 'TextEdit', 'bairros': 'TextEdit', 'rotulos': 'TextEdit', 'CNEFE_22': 'TextEdit', 'Hab_Dom': 'TextEdit', 'Est_Pop_22': 'Range', 'area_Ha': 'TextEdit', 'area_Km2': 'TextEdit', 'Perim_Km': 'TextEdit', 'Dens_Ha': 'TextEdit', 'Dens_Km2': 'TextEdit', 'STATUS': 'TextEdit', });
lyr_RiosPerenesSEIBa25k_7.set('fieldImages', {'Id': 'TextEdit', 'nome': 'TextEdit', 'regime': 'TextEdit', });
lyr_reasmidasVeredasConder2010_8.set('fieldImages', {'Id': 'Range', 'Descricao': 'TextEdit', 'Coef__Defl': 'TextEdit', 'Categorias': 'TextEdit', 'AREA': 'TextEdit', });
lyr_Trecho_Massa_DaguaConder2010_9.set('fieldImages', {'FID_HID_Tr': 'Range', 'nome': 'TextEdit', 'geometriaA': 'Range', 'regime': 'Range', 'nomeAbrev': 'TextEdit', 'ID_Trecho_': 'Range', 'tipoTrecho': 'Range', 'salinidade': 'Range', 'FID_Articu': 'Range', 'OBJECTID_1': 'Range', 'MI': 'TextEdit', 'Escala': 'Range', 'Nome_Carta': 'TextEdit', 'Ano_Aquisi': 'TextEdit', 'Shape_Leng': 'TextEdit', 'BLOCO': 'TextEdit', 'Equidistan': 'Range', 'Ano_Aqui_1': 'Range', 'Shape_Le_1': 'TextEdit', 'Shape_Ar_1': 'TextEdit', 'SHAPE_Le_2': 'TextEdit', 'SHAPE_Area': 'TextEdit', });
lyr_Massa_DaguaConder2010_10.set('fieldImages', {'FID_HID_Ma': 'Range', 'nome': 'TextEdit', 'geometriaA': 'Range', 'regime': 'Range', 'nomeAbrev': 'TextEdit', 'tipoMassaD': 'Range', 'salinidade': 'Range', 'FID_Articu': 'Range', 'OBJECTID_1': 'Range', 'MI': 'TextEdit', 'Escala': 'Range', 'Nome_Carta': 'TextEdit', 'Ano_Aquisi': 'TextEdit', 'Shape_Leng': 'TextEdit', 'BLOCO': 'TextEdit', 'Equidistan': 'Range', 'Ano_Aqui_1': 'Range', 'Shape_Le_1': 'TextEdit', 'Shape_Ar_1': 'TextEdit', 'Shape_Le_2': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_LoteamentoseCondominiosJUL2026_11.set('fieldImages', {'id': 'TextEdit', 'nome': 'TextEdit', 'base': 'TextEdit', 'distrito': 'TextEdit', 'obs.': 'TextEdit', 'organizac_': 'TextEdit', 'cep_situac': 'TextEdit', 'tipo': 'TextEdit', 'MAPAS': 'TextEdit', 'BAIRRO': 'TextEdit', 'perímetro': 'TextEdit', 'área_m²': 'TextEdit', });
lyr_Imvel_SICAR_AreaMar2026_12.set('fieldImages', {'cod_tema': 'TextEdit', 'nom_tema': 'TextEdit', 'cod_imovel': 'TextEdit', 'mod_fiscal': 'TextEdit', 'num_area': 'TextEdit', 'ind_status': 'TextEdit', 'ind_tipo': 'TextEdit', 'des_condic': 'TextEdit', 'municipio': 'TextEdit', 'cod_estado': 'TextEdit', 'dat_criaca': 'TextEdit', 'dat_atuali': 'TextEdit', });
lyr_Imoveis_SIGEF_particularMar2026_13.set('fieldImages', {'id': '', 'parcela_co': 'TextEdit', 'rt': 'TextEdit', 'data_submi': 'DateTime', 'data_aprov': 'DateTime', 'status': 'TextEdit', 'registro_d': 'DateTime', 'codigo_mun': '', });
lyr_OutrosEquipInstitucionaiseComerciais2025_14.set('fieldImages', {'id': 'TextEdit', 'nome': 'TextEdit', 'tipo': 'TextEdit', 'setor': 'TextEdit', 'bairro': 'TextEdit', 'distrito': 'TextEdit', 'situação': 'TextEdit', 'gestão': 'TextEdit', 'observaç�': 'TextEdit', 'fonte': 'TextEdit', 'revisão': 'TextEdit', });
lyr_EquipPubEsportejan23_15.set('fieldImages', {'id': 'Range', 'name': 'TextEdit', 'layer': 'TextEdit', 'bairro': 'TextEdit', 'fonte': 'TextEdit', 'distrito': 'TextEdit', 'obs': 'TextEdit', 'revisão': 'TextEdit', 'org.': 'TextEdit', 'Macrozona': 'TextEdit', });
lyr_EquipPubPraasParquesoutrosjan23_16.set('fieldImages', {'id': 'Range', 'name': 'TextEdit', 'bairro': 'TextEdit', 'fonte': 'TextEdit', 'layer_': 'TextEdit', 'distrito': 'TextEdit', 'observaç�': 'TextEdit', 'revisão': 'TextEdit', 'estrutura': 'TextEdit', 'org.': 'TextEdit', 'Macrozona': 'TextEdit', });
lyr_EquipPubCulturaisout21_17.set('fieldImages', {'id': 'TextEdit', 'uso': 'TextEdit', 'tipo': 'TextEdit', 'fonte': 'TextEdit', 'origem': 'TextEdit', 'bairro': 'TextEdit', 'distrito': 'TextEdit', 'observaç�': 'TextEdit', 'turno': 'TextEdit', 'endereço': 'TextEdit', 'capacidade': 'TextEdit', 'gestão': 'TextEdit', 'equipament': 'TextEdit', 'org.': 'TextEdit', });
lyr_EquipPubAssistSocialout23_18.set('fieldImages', {'id': 'TextEdit', 'unidade': 'TextEdit', 'local': 'TextEdit', 'contato': 'TextEdit', 'obs.': 'TextEdit', 'tipo': 'TextEdit', 'bairro': 'TextEdit', 'distrito': 'TextEdit', 'org.': 'TextEdit', 'Abrangenci': 'TextEdit', 'link': 'TextEdit', });
lyr_EquipEducaoout23_19.set('fieldImages', {'id': 'Range', 'tipo': 'TextEdit', 'cod_inep': 'TextEdit', 'nome_compl': 'TextEdit', 'distrito': 'TextEdit', 'numero': 'TextEdit', 'bairro': 'TextEdit', 'nome_anter': 'TextEdit', 'salas': 'TextEdit', 'endereco': 'TextEdit', 'turmas_exi': 'TextEdit', 'gestão': 'TextEdit', 'org.': 'TextEdit', 'LINK': 'TextEdit', 'Obs.': 'TextEdit', });
lyr_EquipPubSaudeSESAU25_20.set('fieldImages', {'Name': 'TextEdit', 'descriptio': 'TextEdit', 'Instalacao': 'TextEdit', 'fonte': 'TextEdit', 'bairro': 'TextEdit', 'distrito': 'TextEdit', 'gestao': '', 'Org.': '', });
lyr_Poligonais_ConsultasPreviasJUL2026_21.set('fieldImages', {'id': 'TextEdit', 'processo': 'TextEdit', 'interessad': 'TextEdit', 'area_Ha': 'TextEdit', 'area_m2': 'TextEdit', 'STATUS': 'TextEdit', 'BAIRRO': 'TextEdit', 'Compatibil': 'TextEdit', 'perímetro': '', 'área_elip': '', 'perímetro_elip_m': 'TextEdit', 'área_elip_m²': 'TextEdit', });
lyr_PraasdePedgiorodestaduais_22.set('fieldImages', {'id': 'TextEdit', 'nome': 'TextEdit', 'tipo': 'TextEdit', 'bairro': 'TextEdit', 'distrito': 'TextEdit', 'base': 'TextEdit', 'fonte': 'TextEdit', });
lyr_LogradourosOficializadoseouCepeados_23.set('fieldImages', {'id': 'TextEdit', 'codlog_': 'TextEdit', 'logradour_': 'TextEdit', 'parcelame_': 'TextEdit', 'bairro_': 'TextEdit', 'distrito_': 'TextEdit', 'cep_': 'TextEdit', 'obs_1': 'TextEdit', 'obs_2': 'TextEdit', 'catalogo_': '', 'obs_3.3': '', 'webmap': 'TextEdit', 'class.2': 'TextEdit', 'compriment': 'TextEdit', 'MAPA': 'TextEdit', });
lyr_LinhaFrreaFCA_24.set('fieldImages', {'id': 'TextEdit', 'nome': 'TextEdit', 'nomeabrev': 'TextEdit', 'geometriaa': 'TextEdit', 'codtrechof': 'TextEdit', 'posicaorel': 'TextEdit', 'tipotrecho': 'TextEdit', 'bitola': 'TextEdit', 'eletrifica': 'TextEdit', 'nrlinhas': 'TextEdit', 'emarruamen': 'TextEdit', 'jurisdicao': 'TextEdit', 'administra': 'TextEdit', 'concession': 'TextEdit', 'operaciona': 'TextEdit', 'situacaofi': 'TextEdit', 'cargasupor': 'TextEdit', });
lyr_EixosRodEstSEINFRABa2021_25.set('fieldImages', {'Name': 'TextEdit', 'fid': 'TextEdit', 'Codigo SRE': 'TextEdit', 'UF': 'TextEdit', 'Rodovia': 'TextEdit', 'Local Iní': 'TextEdit', 'Km Inicial': 'TextEdit', 'Km Final': 'TextEdit', 'Extensão': 'TextEdit', 'Situação': 'TextEdit', 'Descriçã': 'TextEdit', 'Tipo de Re': 'TextEdit', 'Descriç_1': 'TextEdit', 'Coincide_3': 'TextEdit', 'Identifica': 'TextEdit', 'Extensã_1': 'TextEdit', 'Status': 'TextEdit', });
lyr_PassarelasemRodovias_26.set('fieldImages', {'id': 'TextEdit', 'Layer': 'TextEdit', 'Numero': 'Range', 'Rodovia': 'TextEdit', 'Gestao': 'TextEdit', 'Bairro': 'TextEdit', 'Distrito': 'TextEdit', });
lyr_Paradasdenibusemrodovias2022_27.set('fieldImages', {'id': 'TextEdit', 'name': 'TextEdit', 'via': 'TextEdit', 'bairro_loc': 'TextEdit', 'distrito': 'TextEdit', 'bases': 'TextEdit', 'org.': 'TextEdit', });
lyr_Pontos_IdentificaodiversosSEIBa_28.set('fieldImages', {'id': 'TextEdit', 'nome': 'TextEdit', 'nomeabrev': 'TextEdit', 'geometriaa': 'TextEdit', 'operaciona': 'TextEdit', 'situacaofi': 'TextEdit', 'matconstr': 'TextEdit', });
lyr_PontosdeRefernciadiversosCPP2023_29.set('fieldImages', {'id': 'TextEdit', 'nome': 'TextEdit', 'tipo': 'TextEdit', 'bairro': 'TextEdit', 'distrito': 'TextEdit', 'base': 'TextEdit', 'fonte': 'TextEdit', });
lyr_Localidadesdiversas2023_30.set('fieldImages', {'id': 'TextEdit', 'nome': 'TextEdit', 'tipo': 'TextEdit', 'bairro': 'TextEdit', 'distrito': 'TextEdit', 'base': 'TextEdit', 'fonte': 'TextEdit', });
lyr_Bairros_Enderecamento_2022_CNEFE_31.set('fieldImages', {'id': 'TextEdit', 'nm_bairro': 'TextEdit', 'cod_bairro': 'TextEdit', 'distrito': 'TextEdit', 'situação': 'TextEdit', 'bairros': 'TextEdit', 'rotulos': 'TextEdit', 'CNEFE 2022': 'TextEdit', 'Hab_Dom': 'TextEdit', 'PopEst_22': 'TextEdit', 'area_Ha': 'TextEdit', 'Perim_km': 'TextEdit', 'Pop_est_24': 'TextEdit', 'area_km2': 'TextEdit', 'Dens_km2': 'TextEdit', 'Dens_Ha': 'TextEdit', 'hab_dom_1': 'TextEdit', });
lyr_DistritosMunicipais2020_32.set('fieldImages', {'id': 'TextEdit', 'cd_mun': 'TextEdit', 'cd_dist': 'TextEdit', 'nm_dist': 'TextEdit', 'Perímetro': 'TextEdit', 'Área': 'TextEdit', 'percentual': 'TextEdit', 'cg_majorit': 'TextEdit', 'cb_heigh': 'TextEdit', });
lyr_LimitesMunicpiosRMS2020_33.set('fieldImages', {'CD_MUN': 'TextEdit', 'NM_MUN': 'TextEdit', 'SIGLA_UF': 'TextEdit', 'AREA_KM2': 'TextEdit', });
lyr_Bairros_EnderecamentopsPDDUS_6.set('fieldLabels', {'id': 'inline label - always visible', 'nm_bairro': 'inline label - always visible', 'cod_bairro': 'inline label - always visible', 'distrito': 'inline label - always visible', 'situação': 'inline label - always visible', 'bairros': 'inline label - always visible', 'rotulos': 'inline label - always visible', 'CNEFE_22': 'inline label - always visible', 'Hab_Dom': 'hidden field', 'Est_Pop_22': 'hidden field', 'area_Ha': 'inline label - always visible', 'area_Km2': 'inline label - always visible', 'Perim_Km': 'inline label - always visible', 'Dens_Ha': 'hidden field', 'Dens_Km2': 'hidden field', 'STATUS': 'inline label - always visible', });
lyr_RiosPerenesSEIBa25k_7.set('fieldLabels', {'Id': 'inline label - always visible', 'nome': 'inline label - always visible', 'regime': 'inline label - always visible', });
lyr_reasmidasVeredasConder2010_8.set('fieldLabels', {'Id': 'no label', 'Descricao': 'no label', 'Coef__Defl': 'no label', 'Categorias': 'no label', 'AREA': 'no label', });
lyr_Trecho_Massa_DaguaConder2010_9.set('fieldLabels', {'FID_HID_Tr': 'inline label - always visible', 'nome': 'inline label - always visible', 'geometriaA': 'inline label - always visible', 'regime': 'inline label - always visible', 'nomeAbrev': 'inline label - always visible', 'ID_Trecho_': 'inline label - always visible', 'tipoTrecho': 'inline label - always visible', 'salinidade': 'inline label - always visible', 'FID_Articu': 'inline label - always visible', 'OBJECTID_1': 'inline label - always visible', 'MI': 'inline label - always visible', 'Escala': 'inline label - always visible', 'Nome_Carta': 'inline label - always visible', 'Ano_Aquisi': 'inline label - always visible', 'Shape_Leng': 'inline label - always visible', 'BLOCO': 'inline label - always visible', 'Equidistan': 'inline label - always visible', 'Ano_Aqui_1': 'inline label - always visible', 'Shape_Le_1': 'inline label - always visible', 'Shape_Ar_1': 'inline label - always visible', 'SHAPE_Le_2': 'inline label - always visible', 'SHAPE_Area': 'inline label - always visible', });
lyr_Massa_DaguaConder2010_10.set('fieldLabels', {'FID_HID_Ma': 'inline label - always visible', 'nome': 'inline label - always visible', 'geometriaA': 'inline label - always visible', 'regime': 'inline label - always visible', 'nomeAbrev': 'inline label - always visible', 'tipoMassaD': 'inline label - always visible', 'salinidade': 'inline label - always visible', 'FID_Articu': 'inline label - always visible', 'OBJECTID_1': 'inline label - always visible', 'MI': 'inline label - always visible', 'Escala': 'inline label - always visible', 'Nome_Carta': 'inline label - always visible', 'Ano_Aquisi': 'inline label - always visible', 'Shape_Leng': 'inline label - always visible', 'BLOCO': 'inline label - always visible', 'Equidistan': 'inline label - always visible', 'Ano_Aqui_1': 'inline label - always visible', 'Shape_Le_1': 'inline label - always visible', 'Shape_Ar_1': 'inline label - always visible', 'Shape_Le_2': 'inline label - always visible', 'Shape_Area': 'inline label - always visible', });
lyr_LoteamentoseCondominiosJUL2026_11.set('fieldLabels', {'id': 'inline label - always visible', 'nome': 'inline label - always visible', 'base': 'inline label - always visible', 'distrito': 'inline label - always visible', 'obs.': 'inline label - always visible', 'organizac_': 'inline label - always visible', 'cep_situac': 'hidden field', 'tipo': 'inline label - always visible', 'MAPAS': 'inline label - always visible', 'BAIRRO': 'inline label - always visible', 'perímetro': 'inline label - always visible', 'área_m²': 'inline label - always visible', });
lyr_Imvel_SICAR_AreaMar2026_12.set('fieldLabels', {'cod_tema': 'inline label - always visible', 'nom_tema': 'inline label - always visible', 'cod_imovel': 'inline label - always visible', 'mod_fiscal': 'inline label - always visible', 'num_area': 'inline label - always visible', 'ind_status': 'inline label - always visible', 'ind_tipo': 'inline label - always visible', 'des_condic': 'inline label - always visible', 'municipio': 'inline label - always visible', 'cod_estado': 'inline label - always visible', 'dat_criaca': 'inline label - always visible', 'dat_atuali': 'inline label - always visible', });
lyr_Imoveis_SIGEF_particularMar2026_13.set('fieldLabels', {'id': 'inline label - always visible', 'parcela_co': 'inline label - always visible', 'rt': 'inline label - always visible', 'data_submi': 'inline label - always visible', 'data_aprov': 'inline label - always visible', 'status': 'inline label - always visible', 'registro_d': 'inline label - always visible', 'codigo_mun': 'hidden field', });
lyr_OutrosEquipInstitucionaiseComerciais2025_14.set('fieldLabels', {'id': 'inline label - always visible', 'nome': 'hidden field', 'tipo': 'inline label - visible with data', 'setor': 'hidden field', 'bairro': 'inline label - visible with data', 'distrito': 'inline label - visible with data', 'situação': 'hidden field', 'gestão': 'inline label - visible with data', 'observaç�': 'hidden field', 'fonte': 'hidden field', 'revisão': 'hidden field', });
lyr_EquipPubEsportejan23_15.set('fieldLabels', {'id': 'inline label - always visible', 'name': 'inline label - always visible', 'layer': 'inline label - always visible', 'bairro': 'hidden field', 'fonte': 'hidden field', 'distrito': 'hidden field', 'obs': 'hidden field', 'revisão': 'hidden field', 'org.': 'hidden field', 'Macrozona': 'hidden field', });
lyr_EquipPubPraasParquesoutrosjan23_16.set('fieldLabels', {'id': 'inline label - always visible', 'name': 'inline label - always visible', 'bairro': 'hidden field', 'fonte': 'hidden field', 'layer_': 'inline label - always visible', 'distrito': 'hidden field', 'observaç�': 'hidden field', 'revisão': 'hidden field', 'estrutura': 'hidden field', 'org.': 'hidden field', 'Macrozona': 'hidden field', });
lyr_EquipPubCulturaisout21_17.set('fieldLabels', {'id': 'inline label - always visible', 'uso': 'inline label - always visible', 'tipo': 'inline label - always visible', 'fonte': 'hidden field', 'origem': 'hidden field', 'bairro': 'hidden field', 'distrito': 'hidden field', 'observaç�': 'hidden field', 'turno': 'hidden field', 'endereço': 'hidden field', 'capacidade': 'hidden field', 'gestão': 'inline label - always visible', 'equipament': 'inline label - always visible', 'org.': 'hidden field', });
lyr_EquipPubAssistSocialout23_18.set('fieldLabels', {'id': 'hidden field', 'unidade': 'inline label - always visible', 'local': 'inline label - always visible', 'contato': 'hidden field', 'obs.': 'hidden field', 'tipo': 'inline label - always visible', 'bairro': 'inline label - always visible', 'distrito': 'inline label - always visible', 'org.': 'inline label - always visible', 'Abrangenci': 'inline label - always visible', 'link': 'inline label - always visible', });
lyr_EquipEducaoout23_19.set('fieldLabels', {'id': 'inline label - always visible', 'tipo': 'inline label - always visible', 'cod_inep': 'hidden field', 'nome_compl': 'inline label - always visible', 'distrito': 'hidden field', 'numero': 'hidden field', 'bairro': 'hidden field', 'nome_anter': 'hidden field', 'salas': 'hidden field', 'endereco': 'hidden field', 'turmas_exi': 'hidden field', 'gestão': 'inline label - always visible', 'org.': 'hidden field', 'LINK': 'hidden field', 'Obs.': 'hidden field', });
lyr_EquipPubSaudeSESAU25_20.set('fieldLabels', {'Name': 'inline label - always visible', 'descriptio': 'inline label - always visible', 'Instalacao': 'hidden field', 'fonte': 'hidden field', 'bairro': 'inline label - always visible', 'distrito': 'inline label - always visible', 'gestao': 'inline label - always visible', 'Org.': 'hidden field', });
lyr_Poligonais_ConsultasPreviasJUL2026_21.set('fieldLabels', {'id': 'inline label - always visible', 'processo': 'inline label - always visible', 'interessad': 'inline label - always visible', 'area_Ha': 'inline label - always visible', 'area_m2': 'inline label - always visible', 'STATUS': 'inline label - always visible', 'BAIRRO': 'inline label - always visible', 'Compatibil': 'inline label - always visible', 'perímetro': 'inline label - always visible', 'área_elip': 'inline label - always visible', 'perímetro_elip_m': 'inline label - always visible', 'área_elip_m²': 'inline label - always visible', });
lyr_PraasdePedgiorodestaduais_22.set('fieldLabels', {'id': 'inline label - always visible', 'nome': 'inline label - always visible', 'tipo': 'inline label - always visible', 'bairro': 'inline label - always visible', 'distrito': 'inline label - always visible', 'base': 'inline label - always visible', 'fonte': 'inline label - always visible', });
lyr_LogradourosOficializadoseouCepeados_23.set('fieldLabels', {'id': 'hidden field', 'codlog_': 'inline label - always visible', 'logradour_': 'inline label - always visible', 'parcelame_': 'inline label - always visible', 'bairro_': 'inline label - always visible', 'distrito_': 'inline label - always visible', 'cep_': 'inline label - always visible', 'obs_1': 'inline label - always visible', 'obs_2': 'inline label - always visible', 'catalogo_': 'inline label - always visible', 'obs_3.3': 'hidden field', 'webmap': 'inline label - always visible', 'class.2': 'inline label - always visible', 'compriment': 'inline label - always visible', 'MAPA': 'inline label - always visible', });
lyr_LinhaFrreaFCA_24.set('fieldLabels', {'id': 'inline label - always visible', 'nome': 'inline label - always visible', 'nomeabrev': 'inline label - always visible', 'geometriaa': 'inline label - always visible', 'codtrechof': 'inline label - always visible', 'posicaorel': 'inline label - always visible', 'tipotrecho': 'inline label - always visible', 'bitola': 'inline label - always visible', 'eletrifica': 'inline label - always visible', 'nrlinhas': 'inline label - always visible', 'emarruamen': 'inline label - always visible', 'jurisdicao': 'inline label - always visible', 'administra': 'inline label - always visible', 'concession': 'inline label - always visible', 'operaciona': 'inline label - always visible', 'situacaofi': 'inline label - always visible', 'cargasupor': 'inline label - always visible', });
lyr_EixosRodEstSEINFRABa2021_25.set('fieldLabels', {'Name': 'inline label - always visible', 'fid': 'inline label - always visible', 'Codigo SRE': 'inline label - always visible', 'UF': 'inline label - always visible', 'Rodovia': 'inline label - always visible', 'Local Iní': 'inline label - always visible', 'Km Inicial': 'inline label - always visible', 'Km Final': 'inline label - always visible', 'Extensão': 'inline label - always visible', 'Situação': 'inline label - always visible', 'Descriçã': 'inline label - always visible', 'Tipo de Re': 'inline label - always visible', 'Descriç_1': 'inline label - always visible', 'Coincide_3': 'inline label - always visible', 'Identifica': 'inline label - always visible', 'Extensã_1': 'inline label - always visible', 'Status': 'inline label - always visible', });
lyr_PassarelasemRodovias_26.set('fieldLabels', {'id': 'inline label - always visible', 'Layer': 'inline label - always visible', 'Numero': 'inline label - always visible', 'Rodovia': 'inline label - always visible', 'Gestao': 'inline label - always visible', 'Bairro': 'inline label - always visible', 'Distrito': 'inline label - always visible', });
lyr_Paradasdenibusemrodovias2022_27.set('fieldLabels', {'id': 'inline label - always visible', 'name': 'inline label - always visible', 'via': 'inline label - always visible', 'bairro_loc': 'inline label - always visible', 'distrito': 'inline label - always visible', 'bases': 'inline label - always visible', 'org.': 'inline label - always visible', });
lyr_Pontos_IdentificaodiversosSEIBa_28.set('fieldLabels', {'id': 'hidden field', 'nome': 'inline label - always visible', 'nomeabrev': 'hidden field', 'geometriaa': 'hidden field', 'operaciona': 'hidden field', 'situacaofi': 'hidden field', 'matconstr': 'hidden field', });
lyr_PontosdeRefernciadiversosCPP2023_29.set('fieldLabels', {'id': 'hidden field', 'nome': 'inline label - always visible', 'tipo': 'inline label - always visible', 'bairro': 'inline label - always visible', 'distrito': 'inline label - always visible', 'base': 'inline label - always visible', 'fonte': 'inline label - always visible', });
lyr_Localidadesdiversas2023_30.set('fieldLabels', {'id': 'inline label - always visible', 'nome': 'inline label - always visible', 'tipo': 'inline label - always visible', 'bairro': 'inline label - always visible', 'distrito': 'inline label - always visible', 'base': 'inline label - always visible', 'fonte': 'inline label - always visible', });
lyr_Bairros_Enderecamento_2022_CNEFE_31.set('fieldLabels', {'id': 'hidden field', 'nm_bairro': 'inline label - always visible', 'cod_bairro': 'hidden field', 'distrito': 'inline label - always visible', 'situação': 'hidden field', 'bairros': 'hidden field', 'rotulos': 'hidden field', 'CNEFE 2022': 'inline label - always visible', 'Hab_Dom': 'hidden field', 'PopEst_22': 'inline label - always visible', 'area_Ha': 'inline label - always visible', 'Perim_km': 'inline label - always visible', 'Pop_est_24': 'inline label - always visible', 'area_km2': 'inline label - always visible', 'Dens_km2': 'inline label - always visible', 'Dens_Ha': 'inline label - always visible', 'hab_dom_1': 'hidden field', });
lyr_DistritosMunicipais2020_32.set('fieldLabels', {'id': 'inline label - always visible', 'cd_mun': 'inline label - always visible', 'cd_dist': 'inline label - always visible', 'nm_dist': 'inline label - always visible', 'Perímetro': 'inline label - always visible', 'Área': 'inline label - always visible', 'percentual': 'inline label - always visible', 'cg_majorit': 'inline label - always visible', 'cb_heigh': 'inline label - always visible', });
lyr_LimitesMunicpiosRMS2020_33.set('fieldLabels', {'CD_MUN': 'inline label - always visible', 'NM_MUN': 'inline label - always visible', 'SIGLA_UF': 'inline label - always visible', 'AREA_KM2': 'inline label - always visible', });
lyr_LimitesMunicpiosRMS2020_33.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});