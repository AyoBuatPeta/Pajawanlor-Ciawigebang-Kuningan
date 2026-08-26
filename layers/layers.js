var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });

        var lyr_WorldImagery_1 = new ol.layer.Tile({
            'title': 'World Imagery',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
            })
        });

        var lyr_GoogleTerrainHybrid_2 = new ol.layer.Tile({
            'title': 'Google Terrain Hybrid',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=p&x={x}&y={y}&z={z}'
            })
        });

        var lyr_GoogleSatelitHybrid_3 = new ol.layer.Tile({
            'title': 'Google Satelit Hybrid',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });

        var lyr_GoogleSatelit_4 = new ol.layer.Tile({
            'title': 'Google Satelit',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_PenggunaanLahan_5 = new ol.format.GeoJSON();
var features_PenggunaanLahan_5 = format_PenggunaanLahan_5.readFeatures(json_PenggunaanLahan_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PenggunaanLahan_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PenggunaanLahan_5.addFeatures(features_PenggunaanLahan_5);
var lyr_PenggunaanLahan_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PenggunaanLahan_5, 
                style: style_PenggunaanLahan_5,
                popuplayertitle: 'Penggunaan Lahan',
                interactive: true,
    title: 'Penggunaan Lahan<br />\
    <img src="styles/legend/PenggunaanLahan_5_0.png" /> Pemakaman<br />\
    <img src="styles/legend/PenggunaanLahan_5_1.png" /> Permukiman<br />\
    <img src="styles/legend/PenggunaanLahan_5_2.png" /> Ruang Terbuka Hijau<br />\
    <img src="styles/legend/PenggunaanLahan_5_3.png" /> Sawah<br />\
    <img src="styles/legend/PenggunaanLahan_5_4.png" /> Sungai<br />' });
var format_Sungai_6 = new ol.format.GeoJSON();
var features_Sungai_6 = format_Sungai_6.readFeatures(json_Sungai_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Sungai_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sungai_6.addFeatures(features_Sungai_6);
var lyr_Sungai_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Sungai_6, 
                style: style_Sungai_6,
                popuplayertitle: 'Sungai',
                interactive: false,
                title: '<img src="styles/legend/Sungai_6.png" /> Sungai'
            });
var format_Jalan_7 = new ol.format.GeoJSON();
var features_Jalan_7 = format_Jalan_7.readFeatures(json_Jalan_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Jalan_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Jalan_7.addFeatures(features_Jalan_7);
var lyr_Jalan_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Jalan_7, 
                style: style_Jalan_7,
                popuplayertitle: 'Jalan',
                interactive: false,
                title: '<img src="styles/legend/Jalan_7.png" /> Jalan'
            });
var format_AreaLuar_8 = new ol.format.GeoJSON();
var features_AreaLuar_8 = format_AreaLuar_8.readFeatures(json_AreaLuar_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AreaLuar_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AreaLuar_8.addFeatures(features_AreaLuar_8);
var lyr_AreaLuar_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AreaLuar_8, 
                style: style_AreaLuar_8,
                popuplayertitle: 'Area Luar',
                interactive: false,
                title: '<img src="styles/legend/AreaLuar_8.png" /> Area Luar'
            });
var format_BatasDesa_9 = new ol.format.GeoJSON();
var features_BatasDesa_9 = format_BatasDesa_9.readFeatures(json_BatasDesa_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BatasDesa_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatasDesa_9.addFeatures(features_BatasDesa_9);
var lyr_BatasDesa_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatasDesa_9, 
                style: style_BatasDesa_9,
                popuplayertitle: 'Batas Desa',
                interactive: true,
                title: '<img src="styles/legend/BatasDesa_9.png" /> Batas Desa'
            });
var format_BatasKecamatan_10 = new ol.format.GeoJSON();
var features_BatasKecamatan_10 = format_BatasKecamatan_10.readFeatures(json_BatasKecamatan_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BatasKecamatan_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatasKecamatan_10.addFeatures(features_BatasKecamatan_10);
var lyr_BatasKecamatan_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatasKecamatan_10, 
                style: style_BatasKecamatan_10,
                popuplayertitle: 'Batas Kecamatan',
                interactive: false,
                title: '<img src="styles/legend/BatasKecamatan_10.png" /> Batas Kecamatan'
            });
var format_BatasKabupaten_11 = new ol.format.GeoJSON();
var features_BatasKabupaten_11 = format_BatasKabupaten_11.readFeatures(json_BatasKabupaten_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BatasKabupaten_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatasKabupaten_11.addFeatures(features_BatasKabupaten_11);
var lyr_BatasKabupaten_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatasKabupaten_11, 
                style: style_BatasKabupaten_11,
                popuplayertitle: 'Batas Kabupaten',
                interactive: false,
                title: '<img src="styles/legend/BatasKabupaten_11.png" /> Batas Kabupaten'
            });
var format_BatasProvinsi_12 = new ol.format.GeoJSON();
var features_BatasProvinsi_12 = format_BatasProvinsi_12.readFeatures(json_BatasProvinsi_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BatasProvinsi_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatasProvinsi_12.addFeatures(features_BatasProvinsi_12);
var lyr_BatasProvinsi_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatasProvinsi_12, 
                style: style_BatasProvinsi_12,
                popuplayertitle: 'Batas Provinsi',
                interactive: false,
                title: '<img src="styles/legend/BatasProvinsi_12.png" /> Batas Provinsi'
            });
var format_TitikPentingDesa_13 = new ol.format.GeoJSON();
var features_TitikPentingDesa_13 = format_TitikPentingDesa_13.readFeatures(json_TitikPentingDesa_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TitikPentingDesa_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TitikPentingDesa_13.addFeatures(features_TitikPentingDesa_13);
var lyr_TitikPentingDesa_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TitikPentingDesa_13, 
                style: style_TitikPentingDesa_13,
                popuplayertitle: 'Titik Penting Desa',
                interactive: true,
    title: 'Titik Penting Desa<br />\
    <img src="styles/legend/TitikPentingDesa_13_0.png" /> Bengkel Las Sinar Jaya<br />\
    <img src="styles/legend/TitikPentingDesa_13_1.png" /> Hidroponik Bumdes<br />\
    <img src="styles/legend/TitikPentingDesa_13_2.png" /> Kantor Desa Pajawanlor<br />\
    <img src="styles/legend/TitikPentingDesa_13_3.png" /> Kolam Renang Pajarwangi<br />\
    <img src="styles/legend/TitikPentingDesa_13_4.png" /> Koperasi Desa Merah Putih <br />\
    <img src="styles/legend/TitikPentingDesa_13_5.png" /> Masjid Jami Al - Falah<br />\
    <img src="styles/legend/TitikPentingDesa_13_6.png" /> Mushola Hijau<br />\
    <img src="styles/legend/TitikPentingDesa_13_7.png" /> Musholla Nurul Iman<br />\
    <img src="styles/legend/TitikPentingDesa_13_8.png" /> Pangkas Rambut Ciremai<br />\
    <img src="styles/legend/TitikPentingDesa_13_9.png" /> PAUD & DTA Nurul Iman<br />\
    <img src="styles/legend/TitikPentingDesa_13_10.png" /> Posko KKM 05 UMC 2026<br />\
    <img src="styles/legend/TitikPentingDesa_13_11.png" /> Posyandu Mawar II<br />\
    <img src="styles/legend/TitikPentingDesa_13_12.png" /> SD Negeri Pajawanlor <br />\
    <img src="styles/legend/TitikPentingDesa_13_13.png" /> Taman Tasunting<br />\
    <img src="styles/legend/TitikPentingDesa_13_14.png" /> Tempat Pembuangan Sampah<br />\
    <img src="styles/legend/TitikPentingDesa_13_15.png" /> TPU Gedong<br />\
    <img src="styles/legend/TitikPentingDesa_13_16.png" /> UMKM<br />' });

lyr_OpenStreetMap_0.setVisible(true);lyr_WorldImagery_1.setVisible(true);lyr_GoogleTerrainHybrid_2.setVisible(true);lyr_GoogleSatelitHybrid_3.setVisible(true);lyr_GoogleSatelit_4.setVisible(true);lyr_PenggunaanLahan_5.setVisible(true);lyr_Sungai_6.setVisible(true);lyr_Jalan_7.setVisible(true);lyr_AreaLuar_8.setVisible(true);lyr_BatasDesa_9.setVisible(true);lyr_BatasKecamatan_10.setVisible(true);lyr_BatasKabupaten_11.setVisible(true);lyr_BatasProvinsi_12.setVisible(true);lyr_TitikPentingDesa_13.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_WorldImagery_1,lyr_GoogleTerrainHybrid_2,lyr_GoogleSatelitHybrid_3,lyr_GoogleSatelit_4,lyr_PenggunaanLahan_5,lyr_Sungai_6,lyr_Jalan_7,lyr_AreaLuar_8,lyr_BatasDesa_9,lyr_BatasKecamatan_10,lyr_BatasKabupaten_11,lyr_BatasProvinsi_12,lyr_TitikPentingDesa_13];
lyr_PenggunaanLahan_5.set('fieldAliases', {'fid': 'fid', 'Lahan': 'Lahan', });
lyr_Sungai_6.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'tunnel': 'tunnel', 'layer': 'layer', 'bridge': 'bridge', 'motorcycle': 'motorcycle', 'waterway': 'waterway', 'highway': 'highway', });
lyr_Jalan_7.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'tunnel': 'tunnel', 'layer': 'layer', 'bridge': 'bridge', 'motorcycle': 'motorcycle', 'waterway': 'waterway', 'highway': 'highway', });
lyr_AreaLuar_8.set('fieldAliases', {'fid': 'fid', 'NAMOBJ': 'NAMOBJ', 'METADATA': 'METADATA', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'UUPP': 'UUPP', });
lyr_BatasDesa_9.set('fieldAliases', {'fid': 'fid', 'NAMOBJ': 'NAMOBJ', 'METADATA': 'METADATA', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'UUPP': 'UUPP', });
lyr_BatasKecamatan_10.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDBBPS': 'KDBBPS', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDPBPS': 'KDPBPS', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'WIADKC': 'WIADKC', 'WIADKK': 'WIADKK', 'WIADPR': 'WIADPR', 'WIADKD': 'WIADKD', 'UUPP': 'UUPP', 'LUAS': 'LUAS', 'auxiliary_storage_labeling_positionx': 'auxiliary_storage_labeling_positionx', 'auxiliary_storage_labeling_positiony': 'auxiliary_storage_labeling_positiony', 'auxiliary_storage_labeling_lineanchorpercent': 'auxiliary_storage_labeling_lineanchorpercent', 'auxiliary_storage_labeling_lineanchorclipping': 'auxiliary_storage_labeling_lineanchorclipping', 'auxiliary_storage_labeling_lineanchortype': 'auxiliary_storage_labeling_lineanchortype', 'auxiliary_storage_labeling_lineanchortextpoint': 'auxiliary_storage_labeling_lineanchortextpoint', });
lyr_BatasKabupaten_11.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDBBPS': 'KDBBPS', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDPBPS': 'KDPBPS', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'WIADKC': 'WIADKC', 'WIADKK': 'WIADKK', 'WIADPR': 'WIADPR', 'WIADKD': 'WIADKD', 'UUPP': 'UUPP', 'LUAS': 'LUAS', });
lyr_BatasProvinsi_12.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDBBPS': 'KDBBPS', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDPBPS': 'KDPBPS', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'WIADKC': 'WIADKC', 'WIADKK': 'WIADKK', 'WIADPR': 'WIADPR', 'WIADKD': 'WIADKD', 'UUPP': 'UUPP', 'LUAS': 'LUAS', });
lyr_TitikPentingDesa_13.set('fieldAliases', {'fid': 'fid', 'Nama': 'Nama', 'Kategori': 'Kategori', 'Foto': 'Foto', });
lyr_PenggunaanLahan_5.set('fieldImages', {'fid': 'TextEdit', 'Lahan': 'TextEdit', });
lyr_Sungai_6.set('fieldImages', {'fid': '', 'full_id': '', 'osm_id': '', 'osm_type': '', 'tunnel': '', 'layer': '', 'bridge': '', 'motorcycle': '', 'waterway': '', 'highway': '', });
lyr_Jalan_7.set('fieldImages', {'fid': '', 'full_id': '', 'osm_id': '', 'osm_type': '', 'tunnel': '', 'layer': '', 'bridge': '', 'motorcycle': '', 'waterway': '', 'highway': '', });
lyr_AreaLuar_8.set('fieldImages', {'fid': '', 'NAMOBJ': '', 'METADATA': '', 'WADMKC': '', 'WADMKD': '', 'WADMKK': '', 'WADMPR': '', 'UUPP': '', });
lyr_BatasDesa_9.set('fieldImages', {'fid': '', 'NAMOBJ': '', 'METADATA': '', 'WADMKC': '', 'WADMKD': '', 'WADMKK': '', 'WADMPR': '', 'UUPP': '', });
lyr_BatasKecamatan_10.set('fieldImages', {'fid': '', 'OBJECTID': '', 'NAMOBJ': '', 'FCODE': '', 'REMARK': '', 'METADATA': '', 'SRS_ID': '', 'KDBBPS': '', 'KDCBPS': '', 'KDCPUM': '', 'KDEBPS': '', 'KDEPUM': '', 'KDPBPS': '', 'KDPKAB': '', 'KDPPUM': '', 'LUASWH': '', 'TIPADM': '', 'WADMKC': '', 'WADMKD': '', 'WADMKK': '', 'WADMPR': '', 'WIADKC': '', 'WIADKK': '', 'WIADPR': '', 'WIADKD': '', 'UUPP': '', 'LUAS': '', 'auxiliary_storage_labeling_positionx': 'Hidden', 'auxiliary_storage_labeling_positiony': 'Hidden', 'auxiliary_storage_labeling_lineanchorpercent': '', 'auxiliary_storage_labeling_lineanchorclipping': '', 'auxiliary_storage_labeling_lineanchortype': '', 'auxiliary_storage_labeling_lineanchortextpoint': '', });
lyr_BatasKabupaten_11.set('fieldImages', {'fid': '', 'OBJECTID': '', 'NAMOBJ': '', 'FCODE': '', 'REMARK': '', 'METADATA': '', 'SRS_ID': '', 'KDBBPS': '', 'KDCBPS': '', 'KDCPUM': '', 'KDEBPS': '', 'KDEPUM': '', 'KDPBPS': '', 'KDPKAB': '', 'KDPPUM': '', 'LUASWH': '', 'TIPADM': '', 'WADMKC': '', 'WADMKD': '', 'WADMKK': '', 'WADMPR': '', 'WIADKC': '', 'WIADKK': '', 'WIADPR': '', 'WIADKD': '', 'UUPP': '', 'LUAS': '', });
lyr_BatasProvinsi_12.set('fieldImages', {'fid': '', 'OBJECTID': '', 'NAMOBJ': '', 'FCODE': '', 'REMARK': '', 'METADATA': '', 'SRS_ID': '', 'KDBBPS': '', 'KDCBPS': '', 'KDCPUM': '', 'KDEBPS': '', 'KDEPUM': '', 'KDPBPS': '', 'KDPKAB': '', 'KDPPUM': '', 'LUASWH': '', 'TIPADM': '', 'WADMKC': '', 'WADMKD': '', 'WADMKK': '', 'WADMPR': '', 'WIADKC': '', 'WIADKK': '', 'WIADPR': '', 'WIADKD': '', 'UUPP': '', 'LUAS': '', });
lyr_TitikPentingDesa_13.set('fieldImages', {'fid': 'TextEdit', 'Nama': 'TextEdit', 'Kategori': 'TextEdit', 'Foto': 'ExternalResource', });
lyr_PenggunaanLahan_5.set('fieldLabels', {'fid': 'hidden field', 'Lahan': 'inline label - visible with data', });
lyr_Sungai_6.set('fieldLabels', {'fid': 'no label', 'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'tunnel': 'no label', 'layer': 'no label', 'bridge': 'no label', 'motorcycle': 'no label', 'waterway': 'no label', 'highway': 'no label', });
lyr_Jalan_7.set('fieldLabels', {'fid': 'no label', 'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'tunnel': 'no label', 'layer': 'no label', 'bridge': 'no label', 'motorcycle': 'no label', 'waterway': 'no label', 'highway': 'no label', });
lyr_AreaLuar_8.set('fieldLabels', {'fid': 'no label', 'NAMOBJ': 'no label', 'METADATA': 'no label', 'WADMKC': 'no label', 'WADMKD': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'UUPP': 'no label', });
lyr_BatasDesa_9.set('fieldLabels', {'fid': 'hidden field', 'NAMOBJ': 'hidden field', 'METADATA': 'hidden field', 'WADMKC': 'inline label - visible with data', 'WADMKD': 'inline label - visible with data', 'WADMKK': 'inline label - visible with data', 'WADMPR': 'inline label - visible with data', 'UUPP': 'no label', });
lyr_BatasKecamatan_10.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', 'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'KDBBPS': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDPBPS': 'no label', 'KDPKAB': 'no label', 'KDPPUM': 'no label', 'LUASWH': 'no label', 'TIPADM': 'no label', 'WADMKC': 'no label', 'WADMKD': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'WIADKC': 'no label', 'WIADKK': 'no label', 'WIADPR': 'no label', 'WIADKD': 'no label', 'UUPP': 'no label', 'LUAS': 'no label', 'auxiliary_storage_labeling_lineanchorpercent': 'no label', 'auxiliary_storage_labeling_lineanchorclipping': 'no label', 'auxiliary_storage_labeling_lineanchortype': 'no label', 'auxiliary_storage_labeling_lineanchortextpoint': 'no label', });
lyr_BatasKabupaten_11.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', 'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'KDBBPS': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDPBPS': 'no label', 'KDPKAB': 'no label', 'KDPPUM': 'no label', 'LUASWH': 'no label', 'TIPADM': 'no label', 'WADMKC': 'no label', 'WADMKD': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'WIADKC': 'no label', 'WIADKK': 'no label', 'WIADPR': 'no label', 'WIADKD': 'no label', 'UUPP': 'no label', 'LUAS': 'no label', });
lyr_BatasProvinsi_12.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', 'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'KDBBPS': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDPBPS': 'no label', 'KDPKAB': 'no label', 'KDPPUM': 'no label', 'LUASWH': 'no label', 'TIPADM': 'no label', 'WADMKC': 'no label', 'WADMKD': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'WIADKC': 'no label', 'WIADKK': 'no label', 'WIADPR': 'no label', 'WIADKD': 'no label', 'UUPP': 'no label', 'LUAS': 'no label', });
lyr_TitikPentingDesa_13.set('fieldLabels', {'fid': 'hidden field', 'Nama': 'inline label - visible with data', 'Kategori': 'inline label - visible with data', 'Foto': 'inline label - visible with data', });
lyr_TitikPentingDesa_13.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});