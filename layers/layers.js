var wms_layers = [];

/* ==========================================================================
   1. MAPAS BASE (GOOGLE HÍBRIDO PADRÃO + PLANEJAMENTO URBANO + ORTOFOTOS GEOMAIS)
   ========================================================================== */
var GEOMAIS_WMS_URL = 'https://geomais.camacari.ba.gov.br/geoserver/gm_camacari/wms';

var lyr_GoogleHybrid = new ol.layer.Tile({
  title: 'Google Híbrido',
  type: 'base',
  baseCat: 'Satélite e Ortofotos',
  visible: true,
  opacity: 1.0,
  source: new ol.source.XYZ({
    attributions: 'Map data © Google',
    url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}',
    maxZoom: 21,
    crossOrigin: 'anonymous'
  })
});

var lyr_GoogleSatellite_3 = new ol.layer.Tile({
  title: 'Google Satélite',
  type: 'base',
  baseCat: 'Satélite e Ortofotos',
  visible: false,
  opacity: 1.0,
  source: new ol.source.XYZ({
    attributions: 'Map data © Google',
    url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}',
    maxZoom: 21,
    crossOrigin: 'anonymous'
  })
});

var lyr_EsriImagery = new ol.layer.Tile({
  title: 'Esri World Imagery (Satélite)',
  type: 'base',
  baseCat: 'Satélite e Ortofotos',
  visible: false,
  opacity: 1.0,
  source: new ol.source.XYZ({
    attributions: 'Tiles © Esri — World Imagery',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    maxZoom: 19,
    crossOrigin: 'anonymous'
  })
});

var lyr_Ortofoto2017_GeoMais = new ol.layer.Tile({
  title: 'Ortofoto 1 (2017) — GeoMais WMS',
  type: 'base',
  baseCat: 'Satélite e Ortofotos',
  ortofotoTag: '2017',
  visible: false,
  opacity: 1.0,
  source: new ol.source.TileWMS({
    url: GEOMAIS_WMS_URL,
    params: {
      'LAYERS': 'gm_camacari:ortofoto_2017',
      'TILED': true,
      'FORMAT': 'image/jpeg',
      'VERSION': '1.1.1'
    },
    serverType: 'geoserver',
    crossOrigin: 'anonymous'
  })
});

var lyr_Ortofoto2022_GeoMais = new ol.layer.Tile({
  title: 'Ortofoto 2 (2022) — GeoMais WMS',
  type: 'base',
  baseCat: 'Satélite e Ortofotos',
  ortofotoTag: '2022',
  visible: false,
  opacity: 1.0,
  source: new ol.source.TileWMS({
    url: GEOMAIS_WMS_URL,
    params: {
      'LAYERS': 'gm_camacari:ortofoto_2022',
      'TILED': true,
      'FORMAT': 'image/jpeg',
      'VERSION': '1.1.1'
    },
    serverType: 'geoserver',
    crossOrigin: 'anonymous'
  })
});

var lyr_OSMStandard_2 = new ol.layer.Tile({
  title: 'OpenStreetMap (Urbano)',
  type: 'base',
  baseCat: 'Planejamento Urbano e Viário',
  visible: false,
  opacity: 1.0,
  source: new ol.source.XYZ({
    attributions: '© OpenStreetMap contributors',
    url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
    maxZoom: 19,
    crossOrigin: 'anonymous'
  })
});

var lyr_EsriStreetMap = new ol.layer.Tile({
  title: 'Esri World Street Map',
  type: 'base',
  baseCat: 'Planejamento Urbano e Viário',
  visible: false,
  opacity: 1.0,
  source: new ol.source.XYZ({
    attributions: 'Tiles © Esri',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
    maxZoom: 19,
    crossOrigin: 'anonymous'
  })
});

var lyr_GoogleTraffic = new ol.layer.Tile({
  title: 'Google Trânsito (Traffic)',
  type: 'base',
  baseCat: 'Planejamento Urbano e Viário',
  visible: false,
  opacity: 1.0,
  source: new ol.source.XYZ({
    attributions: 'Map data © Google',
    url: 'https://mt1.google.com/vt/lyrs=m,traffic&x={x}&y={y}&z={z}',
    maxZoom: 20,
    crossOrigin: 'anonymous'
  })
});

var lyr_WazeWorld_1 = new ol.layer.Tile({
  title: 'Waze (Sistema Viário)',
  type: 'base',
  baseCat: 'Planejamento Urbano e Viário',
  visible: false,
  opacity: 1.0,
  source: new ol.source.XYZ({
    attributions: 'Waze',
    url: 'https://worldtiles3.waze.com/tiles/{z}/{x}/{y}.png',
    maxZoom: 19,
    crossOrigin: 'anonymous'
  })
});

var lyr_GoogleTerrain = new ol.layer.Tile({
  title: 'Google Terreno (Relevo)',
  type: 'base',
  baseCat: 'Topografia e Relevo',
  visible: false,
  opacity: 1.0,
  source: new ol.source.XYZ({
    attributions: 'Map data © Google',
    url: 'https://mt1.google.com/vt/lyrs=p&x={x}&y={y}&z={z}',
    maxZoom: 20,
    crossOrigin: 'anonymous'
  })
});

var lyr_OpenTopoMap_0 = new ol.layer.Tile({
  title: 'OpenTopoMap (Curvas de Nível)',
  type: 'base',
  baseCat: 'Topografia e Relevo',
  visible: false,
  opacity: 1.0,
  source: new ol.source.XYZ({
    attributions: '© OpenStreetMap, SRTM | © OpenTopoMap (CC-BY-SA)',
    url: 'https://a.tile.opentopomap.org/{z}/{x}/{y}.png',
    maxZoom: 17,
    crossOrigin: 'anonymous'
  })
});

var lyr_EsriTopoMap = new ol.layer.Tile({
  title: 'Esri World Topographic Map',
  type: 'base',
  baseCat: 'Topografia e Relevo',
  visible: false,
  opacity: 1.0,
  source: new ol.source.XYZ({
    attributions: 'Tiles © Esri',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}',
    maxZoom: 19,
    crossOrigin: 'anonymous'
  })
});

/* Rótulos sobrepostos opcionais (para combinar com satélite/ortofotos) */
var lyr_EsriBoundariesandPlaces_4 = new ol.layer.Tile({
  title: 'Esri Boundaries and Places (Rótulos)',
  isLabelOverlay: true,
  visible: false,
  opacity: 1.0,
  source: new ol.source.XYZ({
    attributions: 'Esri',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}',
    maxZoom: 19,
    crossOrigin: 'anonymous'
  })
});

var lyr_GoogleLabels_5 = new ol.layer.Tile({
  title: 'Google Labels (Rótulos de Vias)',
  isLabelOverlay: true,
  visible: false,
  opacity: 1.0,
  source: new ol.source.XYZ({
    attributions: 'Google',
    url: 'https://mt1.google.com/vt/lyrs=h&x={x}&y={y}&z={z}',
    maxZoom: 21,
    crossOrigin: 'anonymous'
  })
});

/* ==========================================================================
   2. FUNÇÃO AUXILIAR PARA MONTAR AS CAMADAS VETORIAIS
   ========================================================================== */
function criarCamadaVetorial(cfg) {
  var fmt = new ol.format.GeoJSON();
  var src = new ol.source.Vector({ attributions: ' ' });
  if (cfg.json) {
    var feats = fmt.readFeatures(cfg.json, { dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857' });
    src.addFeatures(feats);
  }

  var opts = {
    declutter: false,
    source: src,
    style: cfg.style,
    popuplayertitle: cfg.popupTitle,
    interactive: cfg.interactive !== false,
    title: cfg.title,
    visible: !!cfg.visible
  };
  if (typeof cfg.maxResolution === 'number') opts.maxResolution = cfg.maxResolution;
  if (typeof cfg.minResolution === 'number') opts.minResolution = cfg.minResolution;

  var lyr = new ol.layer.Vector(opts);
  if (cfg.aliases) lyr.set('fieldAliases', cfg.aliases);
  if (cfg.images) lyr.set('fieldImages', cfg.images);
  if (cfg.labels) lyr.set('fieldLabels', cfg.labels);
  return lyr;
}

function gerarMeta(campos, ocultos) {
  var aliases = {}, images = {}, labels = {};
  var setOcultos = ocultos || [];
  campos.forEach(function (c) {
    aliases[c] = c;
    images[c] = 'TextEdit';
    labels[c] = setOcultos.indexOf(c) !== -1 ? 'hidden field' : 'inline label - visible with data';
  });
  return { aliases: aliases, images: images, labels: labels };
}

/* Estilos nativos para as 4 novas camadas de Outros Temas de Interesse */
function style_ImveisCEFIRINEMAAgo2026_16() {
  return new ol.style.Style({
    stroke: new ol.style.Stroke({ color: '#15803d', width: 1.8 }),
    fill: new ol.style.Fill({ color: 'rgba(34, 197, 94, 0.22)' })
  });
}

function style_ImveisSICARLimitesAgo2026_17() {
  return new ol.style.Style({
    stroke: new ol.style.Stroke({ color: '#b45309', width: 1.8, lineDash: [6, 3] }),
    fill: new ol.style.Fill({ color: 'rgba(245, 158, 11, 0.20)' })
  });
}

function style_ImveisSigefParticularINCRAAgo2026_18() {
  return new ol.style.Style({
    stroke: new ol.style.Stroke({ color: '#7c3aed', width: 1.8 }),
    fill: new ol.style.Fill({ color: 'rgba(139, 92, 246, 0.20)' })
  });
}

function style_PontosdeRefernciadiversosCPP2023_32(feature, resolution) {
  var rotulo = '';
  if (resolution < 15 && feature && feature.get('nome')) {
    rotulo = String(feature.get('nome'));
  }
  return new ol.style.Style({
    image: new ol.style.Circle({
      radius: 5.5,
      fill: new ol.style.Fill({ color: '#dc2626' }),
      stroke: new ol.style.Stroke({ color: '#ffffff', width: 1.8 })
    }),
    text: rotulo ? new ol.style.Text({
      text: rotulo,
      font: '600 11px sans-serif',
      offsetY: -12,
      fill: new ol.style.Fill({ color: '#111827' }),
      stroke: new ol.style.Stroke({ color: '#ffffff', width: 3 })
    }) : undefined
  });
}

/* ==========================================================================
   3. CAMADAS VETORIAIS (SOMENTE LIMITES RMS ATIVADA POR PADRÃO)
   ========================================================================== */
var m6 = gerarMeta(['Name','descriptio','timestamp','begin','end']);
var lyr_LinhsEmissrioCETREL2021_6 = criarCamadaVetorial({
  json: json_LinhsEmissrioCETREL2021_6, style: style_LinhsEmissrioCETREL2021_6,
  maxResolution: 78.4125052263335, minResolution: 0.5600893230452393,
  popupTitle: 'Linhas Emissário CETREL (2021)',
  title: '<img src="styles/legend/LinhsEmissrioCETREL2021_6.png" /> Linhas Emissário CETREL (2021)',
  visible: false, aliases: m6.aliases, images: m6.images, labels: m6.labels
});

var m7 = gerarMeta(['id_bem','identifica','co_iphan','no_logrado','ds_naturez','ds_classif','ds_tipo_be','sintese_be','dt_cadastr']);
var lyr_StiosarqueolgicosIPHAN_7 = criarCamadaVetorial({
  json: json_StiosarqueolgicosIPHAN_7, style: style_StiosarqueolgicosIPHAN_7,
  maxResolution: 78.4125052263335, minResolution: 0.5600893230452393,
  popupTitle: 'Sítios Arqueológicos (IPHAN)',
  title: '<img src="styles/legend/StiosarqueolgicosIPHAN_7.png" /> Sítios Arqueológicos (IPHAN)',
  visible: false, aliases: m7.aliases, images: m7.images, labels: m7.labels
});

var m8 = gerarMeta(['id','nome','descriçã','observacao','link','fonte','org.']);
var lyr_AerodrmoscadastradosCOMAER2024_8 = criarCamadaVetorial({
  json: json_AerodrmoscadastradosCOMAER2024_8, style: style_AerodrmoscadastradosCOMAER2024_8,
  maxResolution: 78.4125052263335, minResolution: 0.5600893230452393,
  popupTitle: 'Aeródromos Cadastrados (COMAER/2024)',
  title: '<img src="styles/legend/AerodrmoscadastradosCOMAER2024_8.png" /> Aeródromos Cadastrados (COMAER/2024)',
  visible: false, aliases: m8.aliases, images: m8.images, labels: m8.labels
});

var m10 = gerarMeta(['Id','CODIGO','Origem','area_km2','area_Ha','perimetro','LINK_1','LINK_2','SDE_Bahia']);
var lyr_PICPoligonaldeampliacaoSDEBAHIA_10 = criarCamadaVetorial({
  json: json_PICPoligonaldeampliacaoSDEBAHIA_10, style: style_PICPoligonaldeampliacaoSDEBAHIA_10,
  maxResolution: 78.4125052263335, minResolution: 0.5600893230452393,
  popupTitle: 'PIC - Poligonal de Ampliação (SDE/BA)',
  title: '<img src="styles/legend/PICPoligonaldeampliacaoSDEBAHIA_10.png" /> PIC - Poligonal de Ampliação (SDE/BA)',
  visible: false, aliases: m10.aliases, images: m10.images, labels: m10.labels
});

var m11 = gerarMeta(['Layer','Sit_Legal','area_km2','area_Ha','perimetro','link','link2']);
var lyr_COPEC_poligonaloperacionalantigaSUDICBa_11 = criarCamadaVetorial({
  json: json_COPEC_poligonaloperacionalantigaSUDICBa_11, style: style_COPEC_poligonaloperacionalantigaSUDICBa_11,
  maxResolution: 78.4125052263335, minResolution: 0.5600893230452393,
  popupTitle: 'COPEC - Poligonal Operacional (Antiga SUDIC-BA)',
  title: '<img src="styles/legend/COPEC_poligonaloperacionalantigaSUDICBa_11.png" /> COPEC - Poligonal Operacional (Antiga SUDIC-BA)',
  visible: false, aliases: m11.aliases, images: m11.images, labels: m11.labels
});

var m12 = gerarMeta(['nome','area_Ha','perimetro','link','link_2','tipo','perfil','area_m2']);
var lyr_OutrasreasIndustriaisEstadual_12 = criarCamadaVetorial({
  json: json_OutrasreasIndustriaisEstadual_12, style: style_OutrasreasIndustriaisEstadual_12,
  maxResolution: 78.4125052263335, minResolution: 0.5600893230452393,
  popupTitle: 'Outras Áreas Industriais (Estadual)',
  title: '<img src="styles/legend/OutrasreasIndustriaisEstadual_12.png" /> Outras Áreas Industriais (Estadual)',
  visible: false, aliases: m12.aliases, images: m12.images, labels: m12.labels
});

var m13 = gerarMeta(['Id','Nome','tipo','estágio','perfil','area_m2','perimetro','link']);
var lyr_OutrasreasindustriaisIniciativaPrivada_13 = criarCamadaVetorial({
  json: json_OutrasreasindustriaisIniciativaPrivada_13, style: style_OutrasreasindustriaisIniciativaPrivada_13,
  maxResolution: 78.4125052263335, minResolution: 0.5600893230452393,
  popupTitle: 'Outras Áreas Industriais (Iniciativa Privada)',
  title: '<img src="styles/legend/OutrasreasindustriaisIniciativaPrivada_13.png" /> Outras Áreas Industriais (Iniciativa Privada)',
  visible: false, aliases: m13.aliases, images: m13.images, labels: m13.labels
});

var m14 = gerarMeta(['Id','Nome','tipo','estágio','perfil','area_m2','perimetro','link','normativa']);
var lyr_reasIndustriaisMunicipal_14 = criarCamadaVetorial({
  json: json_reasIndustriaisMunicipal_14, style: style_reasIndustriaisMunicipal_14,
  maxResolution: 78.4125052263335, minResolution: 0.5600893230452393,
  popupTitle: 'Áreas Industriais (Municipal)',
  title: '<img src="styles/legend/reasIndustriaisMunicipal_14.png" /> Áreas Industriais (Municipal)',
  visible: false, aliases: m14.aliases, images: m14.images, labels: m14.labels
});

var m16 = gerarMeta(['Id','AREA_KM2','Projeto']);
var lyr_Area_Protecao_Barragem_SHPDDUSS_16 = criarCamadaVetorial({
  json: json_Area_Protecao_Barragem_SHPDDUSS_16, style: style_Area_Protecao_Barragem_SHPDDUSS_16,
  maxResolution: 84.0133984567859, minResolution: 0.7001116538065492,
  popupTitle: 'Área Proteção Barragem SH (PDDU-S)',
  title: '<img src="styles/legend/Area_Protecao_Barragem_SHPDDUSS_16.png" /> Área Proteção Barragem SH (PDDU-S)',
  visible: false, aliases: m16.aliases, images: m16.images, labels: m16.labels
});

var m17 = gerarMeta(['Id','area','Projeto']);
var lyr_APRHJoanesJacuipeePojucaPDDUSS_17 = criarCamadaVetorial({
  json: json_APRHJoanesJacuipeePojucaPDDUSS_17, style: style_APRHJoanesJacuipeePojucaPDDUSS_17,
  maxResolution: 84.0133984567859, minResolution: 0.7001116538065492,
  popupTitle: 'APRH Joanes, Jacuípe e Pojuca (PDDU-S)',
  title: '<img src="styles/legend/APRHJoanesJacuipeePojucaPDDUSS_17.png" /> APRH Joanes, Jacuípe e Pojuca (PDDU-S)',
  visible: false, aliases: m17.aliases, images: m17.images, labels: m17.labels
});

var m18 = gerarMeta(['Id','Descricao','Coef__Defl','Categorias','AREA']);
var lyr_reasmidasVeredasPMSBCamaari_18 = criarCamadaVetorial({
  json: json_reasmidasVeredasPMSBCamaari_18, style: style_reasmidasVeredasPMSBCamaari_18,
  maxResolution: 78.4125052263335, minResolution: 0.5600893230452393,
  popupTitle: 'Áreas Úmidas / Veredas (PMSB)',
  title: '<img src="styles/legend/reasmidasVeredasPMSBCamaari_18.png" /> Áreas Úmidas / Veredas (PMSB)',
  visible: false, aliases: m18.aliases, images: m18.images, labels: m18.labels
});

var m19 = gerarMeta(['OBJECTID','Shape_Leng','Layer','Base']);
var lyr_RiosIntermitentesPMSBeConder2010_19 = criarCamadaVetorial({
  json: json_RiosIntermitentesPMSBeConder2010_19, style: style_RiosIntermitentesPMSBeConder2010_19,
  maxResolution: 78.4125052263335, minResolution: 0.5600893230452393,
  popupTitle: 'Rios Intermitentes (PMSB e Conder 2010)',
  title: '<img src="styles/legend/RiosIntermitentesPMSBeConder2010_19.png" /> Rios Intermitentes (PMSB e Conder 2010)',
  visible: false, aliases: m19.aliases, images: m19.images, labels: m19.labels
});

var m20 = gerarMeta(['OBJECTID','Shape_Leng','Layer','Base']);
var lyr_RiosPerenesPMSBeConder2010_20 = criarCamadaVetorial({
  json: json_RiosPerenesPMSBeConder2010_20, style: style_RiosPerenesPMSBeConder2010_20,
  maxResolution: 78.4125052263335, minResolution: 0.5600893230452393,
  popupTitle: 'Rios Perenes (PMSB e Conder 2010)',
  title: '<img src="styles/legend/RiosPerenesPMSBeConder2010_20.png" /> Rios Perenes (PMSB e Conder 2010)',
  visible: false, aliases: m20.aliases, images: m20.images, labels: m20.labels
});

var m21 = gerarMeta(['Id','nome','regime']);
var lyr_RiosPerenesSEIBa25k_21 = criarCamadaVetorial({
  json: json_RiosPerenesSEIBa25k_21, style: style_RiosPerenesSEIBa25k_21,
  maxResolution: 78.4125052263335, minResolution: 0.5600893230452393,
  popupTitle: 'Rios Perenes (SEI-BA, 25k)',
  title: '<img src="styles/legend/RiosPerenesSEIBa25k_21.png" /> Rios Perenes (SEI-BA, 25k)',
  visible: false, aliases: m21.aliases, images: m21.images, labels: m21.labels
});

var m22 = gerarMeta(['nome','regime','tipoTrecho','salinidade','Escala','Nome_Carta','SHAPE_Area']);
var lyr_Trecho_Massa_DaguaConder2010_22 = criarCamadaVetorial({
  json: json_Trecho_Massa_DaguaConder2010_22, style: style_Trecho_Massa_DaguaConder2010_22,
  maxResolution: 78.4125052263335, minResolution: 0.5600893230452393,
  popupTitle: 'Trecho Massa d\'Água (Conder 2010)',
  title: '<img src="styles/legend/Trecho_Massa_DaguaConder2010_22.png" /> Trecho Massa d\'Água (Conder 2010)',
  visible: false, aliases: m22.aliases, images: m22.images, labels: m22.labels
});

var m23 = gerarMeta(['nome','regime','tipoMassaD','salinidade','Escala','Nome_Carta','Shape_Area']);
var lyr_Massa_DaguaConder2010_23 = criarCamadaVetorial({
  json: json_Massa_DaguaConder2010_23, style: style_Massa_DaguaConder2010_23,
  maxResolution: 78.4125052263335, minResolution: 0.5600893230452393,
  popupTitle: 'Massa d\'Água (Conder 2010)',
  title: '<img src="styles/legend/Massa_DaguaConder2010_23.png" /> Massa d\'Água (Conder 2010)',
  visible: false, aliases: m23.aliases, images: m23.images, labels: m23.labels
});

var m24 = gerarMeta(['nome','regime','tipoMassaD','salinidade','Layer','Shape_Area']);
var lyr_CorposHdricosdiversosSEDUR2023_24 = criarCamadaVetorial({
  json: json_CorposHdricosdiversosSEDUR2023_24, style: style_CorposHdricosdiversosSEDUR2023_24,
  maxResolution: 78.4125052263335, minResolution: 0.5600893230452393,
  popupTitle: 'Corpos Hídricos Diversos (SEDUR, 2023)',
  title: '<img src="styles/legend/CorposHdricosdiversosSEDUR2023_24.png" /> Corpos Hídricos Diversos (SEDUR, 2023)',
  visible: false, aliases: m24.aliases, images: m24.images, labels: m24.labels
});

var m25 = gerarMeta(['Layer','Text']);
var lyr_Anel_FlorestaldoPoloSDEBA_25 = criarCamadaVetorial({
  json: json_Anel_FlorestaldoPoloSDEBA_25, style: style_Anel_FlorestaldoPoloSDEBA_25,
  maxResolution: 56.00893230452392, minResolution: 0.5600893230452393,
  popupTitle: 'Anel Florestal do Polo (SDE/BA)',
  title: '<img src="styles/legend/Anel_FlorestaldoPoloSDEBA_25.png" /> Anel Florestal do Polo (SDE/BA)',
  visible: false, aliases: m25.aliases, images: m25.images, labels: m25.labels
});

var m26 = gerarMeta(['NAME','Nome','LAYER','area','perimetro']);
var lyr_HortoFlorestalMunicipal_26 = criarCamadaVetorial({
  json: json_HortoFlorestalMunicipal_26, style: style_HortoFlorestalMunicipal_26,
  maxResolution: 78.4125052263335, minResolution: 0.5600893230452393,
  popupTitle: 'Horto Florestal Municipal',
  title: '<img src="styles/legend/HortoFlorestalMunicipal_26.png" /> Horto Florestal Municipal',
  visible: false, aliases: m26.aliases, images: m26.images, labels: m26.labels
});

var m27 = gerarMeta(['gid','zona','OBSERVACAO']);
var lyr_APALdeGuarajubaInema2015_27 = criarCamadaVetorial({
  json: json_APALdeGuarajubaInema2015_27, style: style_APALdeGuarajubaInema2015_27,
  maxResolution: 78.4125052263335, minResolution: 1.1201786460904786,
  popupTitle: 'APA Lagoas de Guarajuba (INEMA/2015)',
  title: '<img src="styles/legend/APALdeGuarajubaInema2015_27.png" /> APA Lagoas de Guarajuba (INEMA/2015)',
  visible: false, aliases: m27.aliases, images: m27.images, labels: m27.labels
});

var m28 = gerarMeta(['gid','zonas','zona','hectares','OBSERVACAO']);
var lyr_APARioCapivaraInema2001_28 = criarCamadaVetorial({
  json: json_APARioCapivaraInema2001_28, style: style_APARioCapivaraInema2001_28,
  maxResolution: 78.4125052263335, minResolution: 1.1201786460904786,
  popupTitle: 'APA Rio Capivara (INEMA/2001)',
  title: '<img src="styles/legend/APARioCapivaraInema2001_28.png" /> APA Rio Capivara (INEMA/2001)',
  visible: false, aliases: m28.aliases, images: m28.images, labels: m28.labels
});

var m29 = gerarMeta(['gid','id_zee','zee','area_ha','resolucao','OBSERVACAO']);
var lyr_APAJoanesIpitangaInema2020_29 = criarCamadaVetorial({
  json: json_APAJoanesIpitangaInema2020_29, style: style_APAJoanesIpitangaInema2020_29,
  maxResolution: 78.4125052263335, minResolution: 1.1201786460904786,
  popupTitle: 'APA Joanes-Ipitanga (INEMA/2020)',
  title: '<img src="styles/legend/APAJoanesIpitangaInema2020_29.png" /> APA Joanes-Ipitanga (INEMA/2020)',
  visible: false, aliases: m29.aliases, images: m29.images, labels: m29.labels
});

var m30 = gerarMeta(['Shape_Leng','Shape_Area','AREA_ha','layer']);
var lyr_APAJoanesIpitanganovaDec223632023_30 = criarCamadaVetorial({
  json: json_APAJoanesIpitanganovaDec223632023_30, style: style_APAJoanesIpitanganovaDec223632023_30,
  maxResolution: 78.4125052263335, minResolution: 0.5600893230452393,
  popupTitle: 'APA Joanes-Ipitanga - Nova (Dec. 22.363/2023)',
  title: '<img src="styles/legend/APAJoanesIpitanganovaDec223632023_30.png" /> APA Joanes-Ipitanga - Nova (Dec. 22.363/2023)',
  visible: false, aliases: m30.aliases, images: m30.images, labels: m30.labels
});

var m31 = gerarMeta(['gid','id','bioma','municipios','nome_uc','l_vigente','jurisdicao','l_criacao','r_cepram','org_gestor','categori_1','nome_ofici'], ['id']);
var lyr_APAsEstaduaisINEMAGEOBAHIA2024_31 = criarCamadaVetorial({
  json: json_APAsEstaduaisINEMAGEOBAHIA2024_31, style: style_APAsEstaduaisINEMAGEOBAHIA2024_31,
  maxResolution: 78.4125052263335, minResolution: 0.5600893230452393,
  popupTitle: 'APAs Estaduais INEMA (GEOBAHIA 2024)',
  title: '<img src="styles/legend/APAsEstaduaisINEMAGEOBAHIA2024_31.png" /> APAs Estaduais INEMA (GEOBAHIA 2024)',
  visible: false, aliases: m31.aliases, images: m31.images, labels: m31.labels
});

var m32 = gerarMeta(['id','rppn','nome','prop_area','rppn_area','comarca','municipio','bairro','logradouro']);
var lyr_RPPNdasDunasPortIBAMA172004_32 = criarCamadaVetorial({
  json: json_RPPNdasDunasPortIBAMA172004_32, style: style_RPPNdasDunasPortIBAMA172004_32,
  maxResolution: 78.4125052263335, minResolution: 0.5600893230452393,
  popupTitle: 'RPPN das Dunas (Port. IBAMA 17/2004)',
  title: '<img src="styles/legend/RPPNdasDunasPortIBAMA172004_32.png" /> RPPN das Dunas (Port. IBAMA 17/2004)',
  visible: false, aliases: m32.aliases, images: m32.images, labels: m32.labels
});

var m33 = gerarMeta(['Layer','RefName','Normativa','Fonte','area_ha','perimetro']);
var lyr_ParqueNaturaldasDunasAbranteseJau2022_33 = criarCamadaVetorial({
  json: json_ParqueNaturaldasDunasAbranteseJau2022_33, style: style_ParqueNaturaldasDunasAbranteseJau2022_33,
  maxResolution: 78.4125052263335, minResolution: 0.5600893230452393,
  popupTitle: 'Parque Natural das Dunas Abrantes e Jauá (2022)',
  title: '<img src="styles/legend/ParqueNaturaldasDunasAbranteseJau2022_33.png" /> Parque Natural das Dunas Abrantes e Jauá (2022)',
  visible: false, aliases: m33.aliases, images: m33.images, labels: m33.labels
});

var m34 = gerarMeta(['Id','BUFF_DIST','tipo','Area','perímetro_ellip_m','área_ellip_m²']);
var lyr_CorrEcolOrlaMartimaPDDUSS_34 = criarCamadaVetorial({
  json: json_CorrEcolOrlaMartimaPDDUSS_34, style: style_CorrEcolOrlaMartimaPDDUSS_34,
  maxResolution: 78.4125052263335, minResolution: 0.42006699228392946,
  popupTitle: 'Corr. Ecol. Orla Marítima (PDDU-S)',
  title: '<img src="styles/legend/CorrEcolOrlaMartimaPDDUSS_34.png" /> Corr. Ecol. Orla Marítima (PDDU-S)',
  visible: false, aliases: m34.aliases, images: m34.images, labels: m34.labels
});

var m35 = gerarMeta(['Id','BUFF_DIST','tipo','instance','offset']);
var lyr_Faixa_90m_estudosombreamentoPDDUSS_35 = criarCamadaVetorial({
  json: json_Faixa_90m_estudosombreamentoPDDUSS_35, style: style_Faixa_90m_estudosombreamentoPDDUSS_35,
  maxResolution: 78.4125052263335, minResolution: 0.42006699228392946,
  popupTitle: 'Faixa 90m Estudo Sombreamento (PDDU-S)',
  title: '<img src="styles/legend/Faixa_90m_estudosombreamentoPDDUSS_35.png" /> Faixa 90m Estudo Sombreamento (PDDU-S)',
  visible: false, aliases: m35.aliases, images: m35.images, labels: m35.labels
});

var m36 = gerarMeta(['Name','BUFF_DIST','Tipo','perímetro_ellip_m','área_ellip_m²']);
var lyr_CorrEcoBaciaparnamirimPDDUSS_36 = criarCamadaVetorial({
  json: json_CorrEcoBaciaparnamirimPDDUSS_36, style: style_CorrEcoBaciaparnamirimPDDUSS_36,
  maxResolution: 78.4125052263335, minResolution: 0.42006699228392946,
  popupTitle: 'Corr. Ecol. Bacia Parnamirim (PDDU-S)',
  title: 'Corr. Ecol. Bacia Parnamirim (PDDU-S)<br /><img src="styles/legend/CorrEcoBaciaparnamirimPDDUSS_36_0.png" /> APP<br /><img src="styles/legend/CorrEcoBaciaparnamirimPDDUSS_36_1.png" /> Linear<br />',
  visible: false, aliases: m36.aliases, images: m36.images, labels: m36.labels
});

var m37 = gerarMeta(['NM_MUN','AREA_KM2','Tipo','perímetro_ellip_m','área_ellip_m²']);
var lyr_CorrEcoldaZonadaCostaPDDUSS_37 = criarCamadaVetorial({
  json: json_CorrEcoldaZonadaCostaPDDUSS_37, style: style_CorrEcoldaZonadaCostaPDDUSS_37,
  maxResolution: 78.4125052263335, minResolution: 0.42006699228392946,
  popupTitle: 'Corr. Ecol. Zona da Costa (PDDU-S)',
  title: 'Corr. Ecol. Zona da Costa (PDDU-S)<br /><img src="styles/legend/CorrEcoldaZonadaCostaPDDUSS_37_0.png" /> Corredor Ecológico Zona Costeira<br /><img src="styles/legend/CorrEcoldaZonadaCostaPDDUSS_37_1.png" /> Área de Preservação Rios Joanes, Jacuípe e Pojuca<br />',
  visible: false, aliases: m37.aliases, images: m37.images, labels: m37.labels
});

var m38 = gerarMeta(['Id','Projeto','Tipo','perímetro','área_elli']);
var lyr_ParquesLinearesPDDUSS_38 = criarCamadaVetorial({
  json: json_ParquesLinearesPDDUSS_38, style: style_ParquesLinearesPDDUSS_38,
  maxResolution: 78.4125052263335, minResolution: 0.42006699228392946,
  popupTitle: 'Parques Lineares (PDDU-S)',
  title: '<img src="styles/legend/ParquesLinearesPDDUSS_38.png" /> Parques Lineares (PDDU-S)',
  visible: false, aliases: m38.aliases, images: m38.images, labels: m38.labels
});

var m39 = gerarMeta(['Id','Nome']);
var lyr_Parques_urbanosPDDUSS_39 = criarCamadaVetorial({
  json: json_Parques_urbanosPDDUSS_39, style: style_Parques_urbanosPDDUSS_39,
  maxResolution: 78.4125052263335, minResolution: 0.42006699228392946,
  popupTitle: 'Parques Urbanos (PDDU-S)',
  title: '<img src="styles/legend/Parques_urbanosPDDUSS_39.png" /> Parques Urbanos (PDDU-S)',
  visible: false, aliases: m39.aliases, images: m39.images, labels: m39.labels
});

var m41 = gerarMeta(['id','layer','origem','perimetro','area']);
var lyr_PqEcolgicoAldeiaHippieDec70502019_41 = criarCamadaVetorial({
  json: json_PqEcolgicoAldeiaHippieDec70502019_41, style: style_PqEcolgicoAldeiaHippieDec70502019_41,
  maxResolution: 78.4125052263335, minResolution: 0.5600893230452393,
  popupTitle: 'Pq. Ecológico Aldeia Hippie (Dec. 7.050/2019)',
  title: '<img src="styles/legend/PqEcolgicoAldeiaHippieDec70502019_41.png" /> Pq. Ecológico Aldeia Hippie (Dec. 7.050/2019)',
  visible: false, aliases: m41.aliases, images: m41.images, labels: m41.labels
});

var m42 = gerarMeta(['cd_sipra','uf','nome_proje','municipio','area_hecta','capacidade','num_famili','fase','data_de_cr','forma_obte','origem']);
var lyr_INCRAAssentRuraismaio2021_42 = criarCamadaVetorial({
  json: json_INCRAAssentRuraismaio2021_42, style: style_INCRAAssentRuraismaio2021_42,
  maxResolution: 78.4125052263335, minResolution: 0.5600893230452393,
  popupTitle: 'INCRA - Assentamentos Rurais (Maio/2021)',
  title: '<img src="styles/legend/INCRAAssentRuraismaio2021_42.png" /> INCRA - Assentamentos Rurais (Maio/2021)',
  visible: false, aliases: m42.aliases, images: m42.images, labels: m42.labels
});

/* Novas camadas - Outros Temas de Interesse (iniciam desmarcadas) */
var m_cefir = gerarMeta(['IDE_IMOVEL','DENOMINACA','AREA_REGIS','QTD_MODFIS','MUNICIPIO','STATUS','NUMERO_CAR','area_m2','area_Ha']);
m_cefir.aliases = {
  IDE_IMOVEL: 'ID Imóvel',
  DENOMINACA: 'Denominação',
  AREA_REGIS: 'Área Registrada',
  QTD_MODFIS: 'Módulos Fiscais',
  MUNICIPIO: 'Município',
  STATUS: 'Status',
  NUMERO_CAR: 'Número CAR',
  area_m2: 'Área (m²)',
  area_Ha: 'Área (ha)'
};
var lyr_ImveisCEFIRINEMAAgo2026_16 = criarCamadaVetorial({
  json: typeof json_ImveisCEFIRINEMAAgo2026_16 !== 'undefined' ? json_ImveisCEFIRINEMAAgo2026_16 : null,
  style: style_ImveisCEFIRINEMAAgo2026_16,
  popupTitle: 'Imóveis CEFIR/INEMA (Ago/2026)',
  title: '<span style="display:inline-block;width:12px;height:12px;background:rgba(34,197,94,0.35);border:2px solid #15803d;vertical-align:middle;margin-right:4px;"></span> Imóveis CEFIR/INEMA (Ago/2026)',
  visible: false,
  aliases: m_cefir.aliases, images: m_cefir.images, labels: m_cefir.labels
});

var m_sicar = gerarMeta(['cod_imovel','mod_fiscal','num_area','ind_status','ind_tipo','des_condic','municipio','dat_criaca','dat_atuali','perímetro','área_m²','area_KM2']);
m_sicar.aliases = {
  cod_imovel: 'Código do Imóvel (CAR)',
  mod_fiscal: 'Módulos Fiscais',
  num_area: 'Área Declarada (ha)',
  ind_status: 'Status',
  ind_tipo: 'Tipo',
  des_condic: 'Condição',
  municipio: 'Município',
  dat_criaca: 'Data Criação',
  dat_atuali: 'Data Atualização',
  'perímetro': 'Perímetro (m)',
  'área_m²': 'Área (m²)',
  area_KM2: 'Área (km²)'
};
var lyr_ImveisSICARLimitesAgo2026_17 = criarCamadaVetorial({
  json: typeof json_ImveisSICARLimitesAgo2026_17 !== 'undefined' ? json_ImveisSICARLimitesAgo2026_17 : null,
  style: style_ImveisSICARLimitesAgo2026_17,
  popupTitle: 'Imóveis SICAR - Limites (Ago/2026)',
  title: '<span style="display:inline-block;width:12px;height:12px;background:rgba(245,158,11,0.30);border:2px dashed #b45309;vertical-align:middle;margin-right:4px;"></span> Imóveis SICAR - Limites (Ago/2026)',
  visible: false,
  aliases: m_sicar.aliases, images: m_sicar.images, labels: m_sicar.labels
});

var m_sigef = gerarMeta(['nome_area','codigo_imo','parcela_co','situacao_i','status','registro_m','registro_d','rt','art','data_submi','data_aprov','area_KM2','area_m2']);
m_sigef.aliases = {
  nome_area: 'Nome da Área',
  codigo_imo: 'Código Imóvel (SNCR)',
  parcela_co: 'Código da Parcela',
  situacao_i: 'Situação',
  status: 'Status',
  registro_m: 'Matrícula',
  registro_d: 'Data Registro',
  rt: 'Responsável Técnico',
  art: 'ART',
  data_submi: 'Data Submissão',
  data_aprov: 'Data Aprovação',
  area_KM2: 'Área (km²)',
  area_m2: 'Área (m²)'
};
var lyr_ImveisSigefParticularINCRAAgo2026_18 = criarCamadaVetorial({
  json: typeof json_ImveisSigefParticularINCRAAgo2026_18 !== 'undefined' ? json_ImveisSigefParticularINCRAAgo2026_18 : null,
  style: style_ImveisSigefParticularINCRAAgo2026_18,
  popupTitle: 'Imóveis SIGEF Particular/INCRA (Ago/2026)',
  title: '<span style="display:inline-block;width:12px;height:12px;background:rgba(139,92,246,0.30);border:2px solid #7c3aed;vertical-align:middle;margin-right:4px;"></span> Imóveis SIGEF Particular/INCRA (Ago/2026)',
  visible: false,
  aliases: m_sigef.aliases, images: m_sigef.images, labels: m_sigef.labels
});

var m_pref = gerarMeta(['id','nome','tipo','bairro','distrito','base','fonte']);
m_pref.aliases = {
  id: 'ID',
  nome: 'Nome',
  tipo: 'Tipo',
  bairro: 'Bairro',
  distrito: 'Distrito',
  base: 'Base',
  fonte: 'Fonte'
};
var lyr_PontosdeRefernciadiversosCPP2023_32 = criarCamadaVetorial({
  json: typeof json_PontosdeRefernciadiversosCPP2023_32 !== 'undefined' ? json_PontosdeRefernciadiversosCPP2023_32 : null,
  style: style_PontosdeRefernciadiversosCPP2023_32,
  popupTitle: 'Pontos de Referência Diversos (CPP/2023)',
  title: '<span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:#dc2626;border:2px solid #ffffff;box-shadow:0 0 0 1px #991b1b;vertical-align:middle;margin-right:5px;"></span> Pontos de Referência Diversos (CPP/2023)',
  visible: false,
  aliases: m_pref.aliases, images: m_pref.images, labels: m_pref.labels
});

var m43 = gerarMeta(['LOC_Instal','NOM_LT_SAP','Nome_ANEEL','Entrada_Op','Tensao_Nom','Extenso_Km','BUFF_DIST']);
var lyr_FaixadeDomnio_230KvCHESF2023_43 = criarCamadaVetorial({
  json: json_FaixadeDomnio_230KvCHESF2023_43, style: style_FaixadeDomnio_230KvCHESF2023_43,
  maxResolution: 78.4125052263335, minResolution: 0.5600893230452393,
  popupTitle: 'Faixa de Domínio 230 kV (CHESF/2023)',
  title: '<img src="styles/legend/FaixadeDomnio_230KvCHESF2023_43.png" /> Faixa de Domínio 230 kV (CHESF/2023)',
  visible: false, aliases: m43.aliases, images: m43.images, labels: m43.labels
});

var m44 = gerarMeta(['LOC_Instal','NOM_LT_SAP','Nome_ANEEL','Entrada_Op','Tensao_Nom','Extenso_Km','BUFF_DIST']);
var lyr_FaixadeDomnio_69KvCHESF2023_44 = criarCamadaVetorial({
  json: json_FaixadeDomnio_69KvCHESF2023_44, style: style_FaixadeDomnio_69KvCHESF2023_44,
  maxResolution: 78.4125052263335, minResolution: 0.5600893230452393,
  popupTitle: 'Faixa de Domínio 69 kV (CHESF/2023)',
  title: '<img src="styles/legend/FaixadeDomnio_69KvCHESF2023_44.png" /> Faixa de Domínio 69 kV (CHESF/2023)',
  visible: false, aliases: m44.aliases, images: m44.images, labels: m44.labels
});

var m45 = gerarMeta(['Id','Name','Fonte','adaptacao','DISTRITO','fonte_nome','nome_2','categoria','LEGISLACAO','perímetro_ellip_m','área_ellip_m²'], ['adaptacao','fonte_nome']);
var lyr_ZONEAMENTOUrbanstico_45 = criarCamadaVetorial({
  json: json_ZONEAMENTOUrbanstico_45, style: style_ZONEAMENTOUrbanstico_45,
  maxResolution: 78.4125052263335, minResolution: 0.42006699228392946,
  popupTitle: 'Zoneamento Urbanístico (PDDU-S 2023)',
  title: 'Zoneamento Urbanístico<br /><img src="styles/legend/ZONEAMENTOUrbanstico_45_0.png" /> ZOUC<br /><img src="styles/legend/ZONEAMENTOUrbanstico_45_1.png" /> ZE<br /><img src="styles/legend/ZONEAMENTOUrbanstico_45_2.png" /> ZAICS<br /><img src="styles/legend/ZONEAMENTOUrbanstico_45_3.png" /> ZDC<br /><img src="styles/legend/ZONEAMENTOUrbanstico_45_4.png" /> ZOC<br /><img src="styles/legend/ZONEAMENTOUrbanstico_45_5.png" /> ZEIS<br /><img src="styles/legend/ZONEAMENTOUrbanstico_45_6.png" /> ZPIC<br /><img src="styles/legend/ZONEAMENTOUrbanstico_45_7.png" /> ZUE<br />',
  visible: false, aliases: m45.aliases, images: m45.images, labels: m45.labels
});

var m46 = gerarMeta(['Id','Name','Fonte','DISTRITO','nome_2','perímetro','área_elli','Tipo','LEGISLACAO']);
var lyr_ZEISeTIPOLOGIAS_46 = criarCamadaVetorial({
  json: json_ZEISeTIPOLOGIAS_46, style: style_ZEISeTIPOLOGIAS_46,
  maxResolution: 78.4125052263335, minResolution: 0.42006699228392946,
  popupTitle: 'ZEIS e Tipologias',
  title: 'ZEIS e Tipologias<br /><img src="styles/legend/ZEISeTIPOLOGIAS_46_0.png" /> ZEIS TIPO 1<br /><img src="styles/legend/ZEISeTIPOLOGIAS_46_1.png" /> ZEIS TIPO 2<br /><img src="styles/legend/ZEISeTIPOLOGIAS_46_2.png" /> ZEIS TIPO 3<br /><img src="styles/legend/ZEISeTIPOLOGIAS_46_3.png" /> ZEIS TIPO 4<br />',
  visible: false, aliases: m46.aliases, images: m46.images, labels: m46.labels
});

var m47 = gerarMeta(['classe','id','Extensão','obs.','org.','Largura']);
var lyr_CENTRALIDADESLinearesCeLin_47 = criarCamadaVetorial({
  json: json_CENTRALIDADESLinearesCeLin_47, style: style_CENTRALIDADESLinearesCeLin_47,
  maxResolution: 78.4125052263335, minResolution: 0.42006699228392946,
  popupTitle: 'Centralidades Lineares (CeLin)',
  title: '<img src="styles/legend/CENTRALIDADESLinearesCeLin_47.png" /> Centralidades Lineares (CeLin)',
  visible: false, aliases: m47.aliases, images: m47.images, labels: m47.labels
});

var m48 = gerarMeta(['OBJECTID','Nome','Id','Area','categoria','perímetro_ellip_m','área_ellip_m²']);
var lyr_MACROREAS_48 = criarCamadaVetorial({
  json: json_MACROREAS_48, style: style_MACROREAS_48,
  maxResolution: 78.4125052263335, minResolution: 1.4002233076130983,
  popupTitle: 'Macroáreas (PDDU-S 2023)',
  title: 'Macroáreas<br /><img src="styles/legend/MACROREAS_48_0.png" /> Costeira<br /><img src="styles/legend/MACROREAS_48_1.png" /> Estruturação Urbana<br /><img src="styles/legend/MACROREAS_48_2.png" /> Consolidação Urbana<br /><img src="styles/legend/MACROREAS_48_3.png" /> Expansão Urbana<br /><img src="styles/legend/MACROREAS_48_4.png" /> Desenvolvimento Rural Sustentável<br /><img src="styles/legend/MACROREAS_48_5.png" /> Valor Ambiental e Cultural<br /><img src="styles/legend/MACROREAS_48_6.png" /> Estruturação Metropolitana<br />',
  visible: false, aliases: m48.aliases, images: m48.images, labels: m48.labels
});

var m49 = gerarMeta(['Name','layer','perímetro_ellip_m','área_ellip_m²','perímetro_ellip_Km','área_ellip_Km²'], ['perímetro_ellip_m','perímetro_ellip_Km']);
var lyr_MACROZONAIndustrial_49 = criarCamadaVetorial({
  json: json_MACROZONAIndustrial_49, style: style_MACROZONAIndustrial_49,
  maxResolution: 78.4125052263335, minResolution: 0.5600893230452393,
  popupTitle: 'Macrozona Industrial',
  title: '<img src="styles/legend/MACROZONAIndustrial_49.png" /> Macrozona Industrial',
  visible: false, aliases: m49.aliases, images: m49.images, labels: m49.labels
});

var m50 = gerarMeta(['Id','layer']);
var lyr_MACROZONAUrbanaPermetroUrbano_50 = criarCamadaVetorial({
  json: json_MACROZONAUrbanaPermetroUrbano_50, style: style_MACROZONAUrbanaPermetroUrbano_50,
  maxResolution: 78.4125052263335, minResolution: 0.5600893230452393,
  popupTitle: 'Macrozona Urbana (Perímetro Urbano)',
  title: '<img src="styles/legend/MACROZONAUrbanaPermetroUrbano_50.png" /> Macrozona Urbana (Perímetro Urbano)',
  visible: false, aliases: m50.aliases, images: m50.images, labels: m50.labels
});

var m51 = gerarMeta(['LOCAL','TIPOLOGIA','GRAU_RISCO','GRAU_VULNE','DESCRICAO','SUG_INTERV','NUM_EDIF','NUM_PESS','NUM_SETOR','DATA_SETOR']);
var lyr_REASdeRiscosSGBCPRM2022_51 = criarCamadaVetorial({
  json: json_REASdeRiscosSGBCPRM2022_51, style: style_REASdeRiscosSGBCPRM2022_51,
  maxResolution: 78.4125052263335, minResolution: 0.5600893230452393,
  popupTitle: 'Áreas de Risco (SGB/CPRM, 2022)',
  title: 'Áreas de Risco (SGB/CPRM, 2022)<br /><img src="styles/legend/REASdeRiscosSGBCPRM2022_51_0.png" /> Deslizamento<br /><img src="styles/legend/REASdeRiscosSGBCPRM2022_51_1.png" /> Erosão<br /><img src="styles/legend/REASdeRiscosSGBCPRM2022_51_2.png" /> Inundação<br />',
  visible: false, aliases: m51.aliases, images: m51.images, labels: m51.labels
});

var m52 = gerarMeta(['LOC_Instal','NOM_LT_SAP','Nome_ANEEL','Entrada_Op','Tensao_Nom','Extenso_Km']);
var lyr_Linha_BDIT_69KVCHESF2023_52 = criarCamadaVetorial({
  json: json_Linha_BDIT_69KVCHESF2023_52, style: style_Linha_BDIT_69KVCHESF2023_52,
  maxResolution: 78.4125052263335, minResolution: 0.5600893230452393,
  popupTitle: 'Linha BDIT 69 kV (CHESF/2023)',
  title: '<img src="styles/legend/Linha_BDIT_69KVCHESF2023_52.png" /> Linha BDIT 69 kV (CHESF/2023)',
  visible: false, aliases: m52.aliases, images: m52.images, labels: m52.labels
});

var m53 = gerarMeta(['Nome','Tensao','extensao','ano','fontedata','categoria']);
var lyr_LinhasdeAltaTenso230KVMapBiomas_53 = criarCamadaVetorial({
  json: json_LinhasdeAltaTenso230KVMapBiomas_53, style: style_LinhasdeAltaTenso230KVMapBiomas_53,
  maxResolution: 78.4125052263335, minResolution: 0.5600893230452393,
  popupTitle: 'Linhas de Alta Tensão 230 kV (MapBiomas)',
  title: '<img src="styles/legend/LinhasdeAltaTenso230KVMapBiomas_53.png" /> Linhas de Alta Tensão 230 kV (MapBiomas)',
  visible: false, aliases: m53.aliases, images: m53.images, labels: m53.labels
});

var m54 = gerarMeta(['id','layer','bairro','distrito','Obs','extensao','org.']);
var lyr_AcessosPblicosspraiaslinha_54 = criarCamadaVetorial({
  json: json_AcessosPblicosspraiaslinha_54, style: style_AcessosPblicosspraiaslinha_54,
  maxResolution: 78.4125052263335, minResolution: 0.5600893230452393,
  popupTitle: 'Acessos Públicos às Praias (Linha)',
  title: '<img src="styles/legend/AcessosPblicosspraiaslinha_54.png" /> Acessos Públicos às Praias (Linha)',
  visible: false, aliases: m54.aliases, images: m54.images, labels: m54.labels
});

var m55 = gerarMeta(['Id','Local','Situação','Obs','org']);
var lyr_AcessosPblicosspraiasponto_55 = criarCamadaVetorial({
  json: json_AcessosPblicosspraiasponto_55, style: style_AcessosPblicosspraiasponto_55,
  maxResolution: 78.4125052263335, minResolution: 0.5600893230452393,
  popupTitle: 'Acessos Públicos às Praias (Ponto)',
  title: 'Acessos Públicos às Praias (Ponto)<br /><img src="styles/legend/AcessosPblicosspraiasponto_55_0.png" /> Aberto ao público<br />',
  visible: false, aliases: m55.aliases, images: m55.images, labels: m55.labels
});

var m56 = gerarMeta(['OBJECTID']);
var lyr_LigacaoCascalheiraCetrelprojetofuturo_56 = criarCamadaVetorial({
  json: json_LigacaoCascalheiraCetrelprojetofuturo_56, style: style_LigacaoCascalheiraCetrelprojetofuturo_56,
  maxResolution: 70.0111653806549, minResolution: 0.5600893230452393,
  popupTitle: 'Ligação Cascalheira–Cetrel (Projeto Futuro)',
  title: '<img src="styles/legend/LigacaoCascalheiraCetrelprojetofuturo_56.png" /> Ligação Cascalheira–Cetrel (Projeto Futuro)',
  visible: false, aliases: m56.aliases, images: m56.images, labels: m56.labels
});

var m57 = gerarMeta(['Name','Codigo_SRE','UF','Rodovia','Local_Iní','Km_Inicial','Km_Final','Extensão','Situação','Descriçã','Status']);
var lyr_VIASEXPRESSAS_57 = criarCamadaVetorial({
  json: json_VIASEXPRESSAS_57, style: style_VIASEXPRESSAS_57,
  maxResolution: 84.0133984567859, minResolution: 1.4002233076130983,
  popupTitle: 'Vias Expressas',
  title: '<img src="styles/legend/VIASEXPRESSAS_57.png" /> Vias Expressas',
  visible: false, aliases: m57.aliases, images: m57.images, labels: m57.labels
});

var m59 = gerarMeta(['id','nome','nomeabrev','codtrechof','tipotrecho','bitola','jurisdicao','concession','operaciona','situacaofi']);
var lyr_LinhaFrreaFCA_59 = criarCamadaVetorial({
  json: json_LinhaFrreaFCA_59, style: style_LinhaFrreaFCA_59,
  maxResolution: 56.00893230452392, minResolution: 0.5600893230452393,
  popupTitle: 'Linha Férrea (FCA)',
  title: '<img src="styles/legend/LinhaFrreaFCA_59.png" /> Linha Férrea (FCA)',
  visible: false, aliases: m59.aliases, images: m59.images, labels: m59.labels
});

var m60 = gerarMeta(['Name','Codigo SRE','UF','Rodovia','Local Iní','Km Inicial','Km Final','Extensão','Situação','Descriçã','Status']);
var lyr_EixosRodEstSEINFRABa2021_60 = criarCamadaVetorial({
  json: json_EixosRodEstSEINFRABa2021_60, style: style_EixosRodEstSEINFRABa2021_60,
  maxResolution: 78.4125052263335, minResolution: 0.5600893230452393,
  popupTitle: 'Eixos Rodovias Estaduais (SEINFRA-BA/2021)',
  title: '<img src="styles/legend/EixosRodEstSEINFRABa2021_60.png" /> Eixos Rodovias Estaduais (SEINFRA-BA/2021)',
  visible: false, aliases: m60.aliases, images: m60.images, labels: m60.labels
});

var m61 = gerarMeta(['id','Layer','Numero','Rodovia','Gestao','Bairro','Distrito']);
var lyr_PassarelasemRodovias_61 = criarCamadaVetorial({
  json: json_PassarelasemRodovias_61, style: style_PassarelasemRodovias_61,
  popupTitle: 'Passarelas em Rodovias',
  title: '<img src="styles/legend/PassarelasemRodovias_61.png" /> Passarelas em Rodovias',
  visible: false, aliases: m61.aliases, images: m61.images, labels: m61.labels
});

var m62 = gerarMeta(['id','nome','tipo','bairro','distrito','base','fonte']);
var lyr_Localidadesdiversas2023_62 = criarCamadaVetorial({
  json: json_Localidadesdiversas2023_62, style: style_Localidadesdiversas2023_62,
  maxResolution: 78.4125052263335, minResolution: 1.1201786460904786,
  popupTitle: 'Localidades Diversas (2023)',
  title: '<img src="styles/legend/Localidadesdiversas2023_62.png" /> Localidades Diversas (2023)',
  visible: false, aliases: m62.aliases, images: m62.images, labels: m62.labels
});

var m63 = gerarMeta(['id','nm_bairro','cod_bairro','distrito','situação','bairros','rotulos','area_km2','area_ha','perimet_km','Est_Pop22','Densidade'], ['cod_bairro','situação','perimet_km','Est_Pop22','Densidade']);
var lyr_Bairros2022Endereamentovigente_63 = criarCamadaVetorial({
  json: json_Bairros2022Endereamentovigente_63, style: style_Bairros2022Endereamentovigente_63,
  maxResolution: 70.0111653806549, minResolution: 1.1201786460904786,
  popupTitle: 'Bairros 2022 (Endereçamento Vigente)',
  title: '<img src="styles/legend/Bairros2022Endereamentovigente_63.png" /> Bairros 2022 (Endereçamento Vigente)',
  visible: false, aliases: m63.aliases, images: m63.images, labels: m63.labels
});

/* Base de Logradouros atualizada (Dez/2026) */
var m64 = gerarMeta(['id','codlog_','logradour_','parcelame_','bairro_','distrito_','cep_','obs_1','obs_2','obs_3.3','webmap','class.2','compriment','MAPA'], ['obs_3.3','class.2']);
m64.aliases = {
  id: 'ID', codlog_: 'Cód. Logradouro', logradour_: 'Logradouro', parcelame_: 'Parcelamento',
  bairro_: 'Bairro', distrito_: 'Distrito', cep_: 'CEP', obs_1: 'Situação CEP',
  obs_2: 'Normativa / Origem', webmap: 'Classe Webmap',
  compriment: 'Comprimento (m)', MAPA: 'Hierarquia Viária'
};
var lyr_LogradourosOficializadoseouCepeadosDez2026_25 = criarCamadaVetorial({
  json: json_LogradourosOficializadoseouCepeadosDez2026_25,
  style: style_Base_Logradouros_Hierarquizao_64,
  maxResolution: 78.4125052263335, minResolution: 0.5600893230452393,
  popupTitle: 'Logradouros Oficializados / Cepeados (Dez/2026)',
  title: 'Logradouros Oficializados / Cepeados (Dez/2026)<br /><img src="styles/legend/Base_Logradouros_Hierarquizao_64_0.png" /> Via expressa<br /><img src="styles/legend/Base_Logradouros_Hierarquizao_64_1.png" /> Sistema viário urbano principal<br /><img src="styles/legend/Base_Logradouros_Hierarquizao_64_2.png" /> Sistema viário urbano complementar<br /><img src="styles/legend/Base_Logradouros_Hierarquizao_64_3.png" /> Outras vias<br /><img src="styles/legend/Base_Logradouros_Hierarquizao_64_4.png" /> Estradas e vias rurais<br />',
  visible: false, aliases: m64.aliases, images: m64.images, labels: m64.labels
});

var m65 = gerarMeta(['CD_MUN','NM_MUN','SIGLA_UF','AREA_KM2','Est_P_2021','Dens_2021','Pop_2010','Dom_2010','Dens_2010','IDH-m_2010'], ['Est_P_2021','Dens_2021','Pop_2010','Dom_2010','Dens_2010','IDH-m_2010']);
var lyr_LimitesMunicipaisIBGE_65 = criarCamadaVetorial({
  json: json_LimitesMunicipaisIBGE_65, style: style_LimitesMunicipaisIBGE_65,
  maxResolution: 140.0223307613098, minResolution: 42.00669922839295,
  popupTitle: 'Limites Municipais (IBGE)',
  title: '<img src="styles/legend/LimitesMunicipaisIBGE_65.png" /> Limites Municipais (IBGE)',
  visible: false, aliases: m65.aliases, images: m65.images, labels: m65.labels
});

/* ÚNICA CAMADA TEMÁTICA ATIVADA POR PADRÃO */
var m66 = gerarMeta(['CD_MUN','NM_MUN','SIGLA_UF','AREA_KM2']);
var lyr_LimitesMunicpiosRMSIBGE_66 = criarCamadaVetorial({
  json: json_LimitesMunicpiosRMSIBGE_66, style: style_LimitesMunicpiosRMSIBGE_66,
  popupTitle: 'Limites Municípios / RMS (IBGE)',
  title: '<img src="styles/legend/LimitesMunicpiosRMSIBGE_66.png" /> Limites Municípios / RMS (IBGE)',
  visible: true, aliases: m66.aliases, images: m66.images, labels: m66.labels
});

var m67 = gerarMeta(['id','cd_mun','cd_dist','nm_dist','Perímetro','Área','percentual','cg_majorit','cb_heigh'], ['cg_majorit','cb_heigh']);
var lyr_DistritosMunicipaisIBGE_67 = criarCamadaVetorial({
  json: json_DistritosMunicipaisIBGE_67, style: style_DistritosMunicipaisIBGE_67,
  maxResolution: 84.0133984567859, minResolution: 1.4002233076130983,
  popupTitle: 'Distritos Municipais (IBGE)',
  title: '<img src="styles/legend/DistritosMunicipaisIBGE_67.png" /> Distritos Municipais (IBGE)',
  visible: false, aliases: m67.aliases, images: m67.images, labels: m67.labels
});
lyr_DistritosMunicipaisIBGE_67.on('precompose', function (evt) {
  evt.context.globalCompositeOperation = 'normal';
});

/* ==========================================================================
   4. GRUPOS TEMÁTICOS
   ========================================================================== */
var grp_BaseMaps = new ol.layer.Group({
  title: 'Mapas Base',
  layers: [
    lyr_GoogleHybrid,
    lyr_GoogleSatellite_3,
    lyr_EsriImagery,
    lyr_Ortofoto2017_GeoMais,
    lyr_Ortofoto2022_GeoMais,
    lyr_OSMStandard_2,
    lyr_EsriStreetMap,
    lyr_GoogleTraffic,
    lyr_WazeWorld_1,
    lyr_GoogleTerrain,
    lyr_OpenTopoMap_0,
    lyr_EsriTopoMap
  ]
});

var grp_Rotulos = new ol.layer.Group({
  title: 'Rótulos de Referência',
  layers: [
    lyr_EsriBoundariesandPlaces_4,
    lyr_GoogleLabels_5
  ]
});

var grp_BaseTerritorial = new ol.layer.Group({
  title: 'Base Territorial, Viária e Endereçamento',
  layers: [
    lyr_LimitesMunicpiosRMSIBGE_66,
    lyr_LimitesMunicipaisIBGE_65,
    lyr_DistritosMunicipaisIBGE_67,
    lyr_Bairros2022Endereamentovigente_63,
    lyr_Localidadesdiversas2023_62,
    lyr_LogradourosOficializadoseouCepeadosDez2026_25,
    lyr_EixosRodEstSEINFRABa2021_60,
    lyr_PassarelasemRodovias_61,
    lyr_LinhaFrreaFCA_59
  ]
});

var grp_PDDUS = new ol.layer.Group({
  title: 'Informações PDDU-S 2023 e Infraestrutura',
  layers: [
    lyr_ZONEAMENTOUrbanstico_45,
    lyr_ZEISeTIPOLOGIAS_46,
    lyr_CENTRALIDADESLinearesCeLin_47,
    lyr_MACROREAS_48,
    lyr_MACROZONAIndustrial_49,
    lyr_MACROZONAUrbanaPermetroUrbano_50,
    lyr_REASdeRiscosSGBCPRM2022_51,
    lyr_VIASEXPRESSAS_57,
    lyr_LigacaoCascalheiraCetrelprojetofuturo_56,
    lyr_AcessosPblicosspraiaslinha_54,
    lyr_AcessosPblicosspraiasponto_55,
    lyr_FaixadeDomnio_230KvCHESF2023_43,
    lyr_FaixadeDomnio_69KvCHESF2023_44,
    lyr_Linha_BDIT_69KVCHESF2023_52,
    lyr_LinhasdeAltaTenso230KVMapBiomas_53
  ]
});

var grp_Ambiental = new ol.layer.Group({
  title: 'Gestão Ambiental e Recursos Hídricos',
  layers: [
    lyr_APAsEstaduaisINEMAGEOBAHIA2024_31,
    lyr_APAJoanesIpitanganovaDec223632023_30,
    lyr_APAJoanesIpitangaInema2020_29,
    lyr_APARioCapivaraInema2001_28,
    lyr_APALdeGuarajubaInema2015_27,
    lyr_ParqueNaturaldasDunasAbranteseJau2022_33,
    lyr_RPPNdasDunasPortIBAMA172004_32,
    lyr_PqEcolgicoAldeiaHippieDec70502019_41,
    lyr_HortoFlorestalMunicipal_26,
    lyr_Anel_FlorestaldoPoloSDEBA_25,
    lyr_Parques_urbanosPDDUSS_39,
    lyr_ParquesLinearesPDDUSS_38,
    lyr_CorrEcolOrlaMartimaPDDUSS_34,
    lyr_CorrEcoldaZonadaCostaPDDUSS_37,
    lyr_CorrEcoBaciaparnamirimPDDUSS_36,
    lyr_Faixa_90m_estudosombreamentoPDDUSS_35,
    lyr_APRHJoanesJacuipeePojucaPDDUSS_17,
    lyr_Area_Protecao_Barragem_SHPDDUSS_16,
    lyr_reasmidasVeredasPMSBCamaari_18,
    lyr_CorposHdricosdiversosSEDUR2023_24,
    lyr_Massa_DaguaConder2010_23,
    lyr_Trecho_Massa_DaguaConder2010_22,
    lyr_RiosPerenesSEIBa25k_21,
    lyr_RiosPerenesPMSBeConder2010_20,
    lyr_RiosIntermitentesPMSBeConder2010_19
  ]
});

var grp_Industriais = new ol.layer.Group({
  title: 'Áreas Industriais Selecionadas',
  layers: [
    lyr_PICPoligonaldeampliacaoSDEBAHIA_10,
    lyr_COPEC_poligonaloperacionalantigaSUDICBa_11,
    lyr_OutrasreasIndustriaisEstadual_12,
    lyr_OutrasreasindustriaisIniciativaPrivada_13,
    lyr_reasIndustriaisMunicipal_14
  ]
});

var grp_Outros = new ol.layer.Group({
  title: 'Outros Temas de Interesse',
  layers: [
    lyr_ImveisCEFIRINEMAAgo2026_16,
    lyr_ImveisSICARLimitesAgo2026_17,
    lyr_ImveisSigefParticularINCRAAgo2026_18,
    lyr_INCRAAssentRuraismaio2021_42,
    lyr_AerodrmoscadastradosCOMAER2024_8,
    lyr_StiosarqueolgicosIPHAN_7,
    lyr_LinhsEmissrioCETREL2021_6,
    lyr_PontosdeRefernciadiversosCPP2023_32
  ]
});

var layersList = [
  grp_BaseMaps,
  grp_Rotulos,
  grp_Outros,
  grp_Industriais,
  grp_Ambiental,
  grp_PDDUS,
  grp_BaseTerritorial
];