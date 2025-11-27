ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:4326").setExtent([141.428600, -4.496813, 144.301362, -2.724258]);
var wms_layers = [];


        var lyr_GoogleTerrain_0 = new ol.layer.Tile({
            'title': 'Google Terrain',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=p&x={x}&y={y}&z={z}'
            })
        });

        var lyr_BingSatellite_1 = new ol.layer.Tile({
            'title': 'Bing Satellite',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://ecn.t3.tiles.virtualearth.net/tiles/a{q}.jpeg?g=0&dir=dir_n''
            })
        });

        var lyr_ESRITopo_2 = new ol.layer.Tile({
            'title': 'ESRI Topo',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://services.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}'
            })
        });

        var lyr_GoogleHybrid_3 = new ol.layer.Tile({
            'title': 'Google Hybrid',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });

        var lyr_OpenStreetMap_4 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_ESPProvince_5 = new ol.format.GeoJSON();
var features_ESPProvince_5 = format_ESPProvince_5.readFeatures(json_ESPProvince_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_ESPProvince_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ESPProvince_5.addFeatures(features_ESPProvince_5);
var lyr_ESPProvince_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ESPProvince_5, 
                style: style_ESPProvince_5,
                popuplayertitle: 'ESP Province',
                interactive: true,
                title: '<img src="styles/legend/ESPProvince_5.png" /> ESP Province'
            });
var format_WSPProvince_6 = new ol.format.GeoJSON();
var features_WSPProvince_6 = format_WSPProvince_6.readFeatures(json_WSPProvince_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_WSPProvince_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_WSPProvince_6.addFeatures(features_WSPProvince_6);
var lyr_WSPProvince_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_WSPProvince_6, 
                style: style_WSPProvince_6,
                popuplayertitle: 'WSP Province',
                interactive: true,
                title: '<img src="styles/legend/WSPProvince_6.png" /> WSP Province'
            });
var format_ESPDistrict_7 = new ol.format.GeoJSON();
var features_ESPDistrict_7 = format_ESPDistrict_7.readFeatures(json_ESPDistrict_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_ESPDistrict_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ESPDistrict_7.addFeatures(features_ESPDistrict_7);
var lyr_ESPDistrict_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ESPDistrict_7, 
                style: style_ESPDistrict_7,
                popuplayertitle: 'ESP District',
                interactive: true,
                title: '<img src="styles/legend/ESPDistrict_7.png" /> ESP District'
            });
var format_WSPDistrict_8 = new ol.format.GeoJSON();
var features_WSPDistrict_8 = format_WSPDistrict_8.readFeatures(json_WSPDistrict_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_WSPDistrict_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_WSPDistrict_8.addFeatures(features_WSPDistrict_8);
var lyr_WSPDistrict_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_WSPDistrict_8, 
                style: style_WSPDistrict_8,
                popuplayertitle: 'WSP District',
                interactive: true,
                title: '<img src="styles/legend/WSPDistrict_8.png" /> WSP District'
            });
var format_ESP_LLG_9 = new ol.format.GeoJSON();
var features_ESP_LLG_9 = format_ESP_LLG_9.readFeatures(json_ESP_LLG_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_ESP_LLG_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ESP_LLG_9.addFeatures(features_ESP_LLG_9);
var lyr_ESP_LLG_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ESP_LLG_9, 
                style: style_ESP_LLG_9,
                popuplayertitle: 'ESP_LLG',
                interactive: true,
                title: '<img src="styles/legend/ESP_LLG_9.png" /> ESP_LLG'
            });
var format_WSP_LLG_10 = new ol.format.GeoJSON();
var features_WSP_LLG_10 = format_WSP_LLG_10.readFeatures(json_WSP_LLG_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_WSP_LLG_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_WSP_LLG_10.addFeatures(features_WSP_LLG_10);
var lyr_WSP_LLG_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_WSP_LLG_10, 
                style: style_WSP_LLG_10,
                popuplayertitle: 'WSP_LLG',
                interactive: true,
                title: '<img src="styles/legend/WSP_LLG_10.png" /> WSP_LLG'
            });
var format_CurrentProtectedArea_CEPA_11 = new ol.format.GeoJSON();
var features_CurrentProtectedArea_CEPA_11 = format_CurrentProtectedArea_CEPA_11.readFeatures(json_CurrentProtectedArea_CEPA_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_CurrentProtectedArea_CEPA_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CurrentProtectedArea_CEPA_11.addFeatures(features_CurrentProtectedArea_CEPA_11);
var lyr_CurrentProtectedArea_CEPA_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CurrentProtectedArea_CEPA_11, 
                style: style_CurrentProtectedArea_CEPA_11,
                popuplayertitle: 'Current Protected Area_CEPA',
                interactive: true,
                title: '<img src="styles/legend/CurrentProtectedArea_CEPA_11.png" /> Current Protected Area_CEPA'
            });
var format_ProposedProtectedArea_CEPA_12 = new ol.format.GeoJSON();
var features_ProposedProtectedArea_CEPA_12 = format_ProposedProtectedArea_CEPA_12.readFeatures(json_ProposedProtectedArea_CEPA_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_ProposedProtectedArea_CEPA_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ProposedProtectedArea_CEPA_12.addFeatures(features_ProposedProtectedArea_CEPA_12);
var lyr_ProposedProtectedArea_CEPA_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ProposedProtectedArea_CEPA_12, 
                style: style_ProposedProtectedArea_CEPA_12,
                popuplayertitle: 'Proposed Protected Area_CEPA',
                interactive: true,
                title: '<img src="styles/legend/ProposedProtectedArea_CEPA_12.png" /> Proposed Protected Area_CEPA'
            });
var format_Major_Rivers_13 = new ol.format.GeoJSON();
var features_Major_Rivers_13 = format_Major_Rivers_13.readFeatures(json_Major_Rivers_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Major_Rivers_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Major_Rivers_13.addFeatures(features_Major_Rivers_13);
var lyr_Major_Rivers_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Major_Rivers_13, 
                style: style_Major_Rivers_13,
                popuplayertitle: 'Major_Rivers',
                interactive: true,
                title: '<img src="styles/legend/Major_Rivers_13.png" /> Major_Rivers'
            });
var format_River_14 = new ol.format.GeoJSON();
var features_River_14 = format_River_14.readFeatures(json_River_14, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_River_14 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_River_14.addFeatures(features_River_14);
var lyr_River_14 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_River_14, 
                style: style_River_14,
                popuplayertitle: 'River',
                interactive: true,
                title: '<img src="styles/legend/River_14.png" /> River'
            });
var format_Waterways_STREIT_15 = new ol.format.GeoJSON();
var features_Waterways_STREIT_15 = format_Waterways_STREIT_15.readFeatures(json_Waterways_STREIT_15, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Waterways_STREIT_15 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Waterways_STREIT_15.addFeatures(features_Waterways_STREIT_15);
var lyr_Waterways_STREIT_15 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Waterways_STREIT_15, 
                style: style_Waterways_STREIT_15,
                popuplayertitle: 'Waterways_STREIT',
                interactive: true,
                title: '<img src="styles/legend/Waterways_STREIT_15.png" /> Waterways_STREIT'
            });
var format_SiteVisits_Evaluation_16 = new ol.format.GeoJSON();
var features_SiteVisits_Evaluation_16 = format_SiteVisits_Evaluation_16.readFeatures(json_SiteVisits_Evaluation_16, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_SiteVisits_Evaluation_16 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SiteVisits_Evaluation_16.addFeatures(features_SiteVisits_Evaluation_16);
cluster_SiteVisits_Evaluation_16 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_SiteVisits_Evaluation_16
});
var lyr_SiteVisits_Evaluation_16 = new ol.layer.Vector({
                declutter: false,
                source:cluster_SiteVisits_Evaluation_16, 
                style: style_SiteVisits_Evaluation_16,
                popuplayertitle: 'Site Visits_Evaluation',
                interactive: true,
                title: '<img src="styles/legend/SiteVisits_Evaluation_16.png" /> Site Visits_Evaluation'
            });
var format_Roads_STREIT_17 = new ol.format.GeoJSON();
var features_Roads_STREIT_17 = format_Roads_STREIT_17.readFeatures(json_Roads_STREIT_17, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Roads_STREIT_17 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Roads_STREIT_17.addFeatures(features_Roads_STREIT_17);
var lyr_Roads_STREIT_17 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Roads_STREIT_17, 
                style: style_Roads_STREIT_17,
                popuplayertitle: 'Roads_STREIT',
                interactive: true,
                title: '<img src="styles/legend/Roads_STREIT_17.png" /> Roads_STREIT'
            });
var format_chain_Roads_STREIT_18 = new ol.format.GeoJSON();
var features_chain_Roads_STREIT_18 = format_chain_Roads_STREIT_18.readFeatures(json_chain_Roads_STREIT_18, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_chain_Roads_STREIT_18 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_chain_Roads_STREIT_18.addFeatures(features_chain_Roads_STREIT_18);
var lyr_chain_Roads_STREIT_18 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_chain_Roads_STREIT_18, 
                style: style_chain_Roads_STREIT_18,
                popuplayertitle: 'chain_Roads_STREIT',
                interactive: true,
                title: '<img src="styles/legend/chain_Roads_STREIT_18.png" /> chain_Roads_STREIT'
            });
var format_Road_PNG_19 = new ol.format.GeoJSON();
var features_Road_PNG_19 = format_Road_PNG_19.readFeatures(json_Road_PNG_19, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Road_PNG_19 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Road_PNG_19.addFeatures(features_Road_PNG_19);
var lyr_Road_PNG_19 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Road_PNG_19, 
                style: style_Road_PNG_19,
                popuplayertitle: 'Road_PNG',
                interactive: true,
                title: '<img src="styles/legend/Road_PNG_19.png" /> Road_PNG'
            });
var format_Airstrips_STREIT_20 = new ol.format.GeoJSON();
var features_Airstrips_STREIT_20 = format_Airstrips_STREIT_20.readFeatures(json_Airstrips_STREIT_20, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Airstrips_STREIT_20 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Airstrips_STREIT_20.addFeatures(features_Airstrips_STREIT_20);
var lyr_Airstrips_STREIT_20 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Airstrips_STREIT_20, 
                style: style_Airstrips_STREIT_20,
                popuplayertitle: 'Airstrips_STREIT',
                interactive: true,
                title: '<img src="styles/legend/Airstrips_STREIT_20.png" /> Airstrips_STREIT'
            });
var format_Resource_Centers_STREIT_21 = new ol.format.GeoJSON();
var features_Resource_Centers_STREIT_21 = format_Resource_Centers_STREIT_21.readFeatures(json_Resource_Centers_STREIT_21, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Resource_Centers_STREIT_21 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Resource_Centers_STREIT_21.addFeatures(features_Resource_Centers_STREIT_21);
var lyr_Resource_Centers_STREIT_21 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Resource_Centers_STREIT_21, 
                style: style_Resource_Centers_STREIT_21,
                popuplayertitle: 'Resource_Centers_STREIT',
                interactive: true,
                title: '<img src="styles/legend/Resource_Centers_STREIT_21.png" /> Resource_Centers_STREIT'
            });
var format_Bank_Access_Points_STREIT_22 = new ol.format.GeoJSON();
var features_Bank_Access_Points_STREIT_22 = format_Bank_Access_Points_STREIT_22.readFeatures(json_Bank_Access_Points_STREIT_22, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Bank_Access_Points_STREIT_22 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Bank_Access_Points_STREIT_22.addFeatures(features_Bank_Access_Points_STREIT_22);
var lyr_Bank_Access_Points_STREIT_22 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Bank_Access_Points_STREIT_22, 
                style: style_Bank_Access_Points_STREIT_22,
                popuplayertitle: 'Bank_Access_Points_STREIT',
                interactive: true,
                title: '<img src="styles/legend/Bank_Access_Points_STREIT_22.png" /> Bank_Access_Points_STREIT'
            });
var format_Cocoa_Nurseries_STREIT_23 = new ol.format.GeoJSON();
var features_Cocoa_Nurseries_STREIT_23 = format_Cocoa_Nurseries_STREIT_23.readFeatures(json_Cocoa_Nurseries_STREIT_23, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Cocoa_Nurseries_STREIT_23 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Cocoa_Nurseries_STREIT_23.addFeatures(features_Cocoa_Nurseries_STREIT_23);
var lyr_Cocoa_Nurseries_STREIT_23 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Cocoa_Nurseries_STREIT_23, 
                style: style_Cocoa_Nurseries_STREIT_23,
                popuplayertitle: 'Cocoa_Nurseries_STREIT',
                interactive: true,
                title: '<img src="styles/legend/Cocoa_Nurseries_STREIT_23.png" /> Cocoa_Nurseries_STREIT'
            });
var format_Fishery_Groups_STREIT_24 = new ol.format.GeoJSON();
var features_Fishery_Groups_STREIT_24 = format_Fishery_Groups_STREIT_24.readFeatures(json_Fishery_Groups_STREIT_24, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Fishery_Groups_STREIT_24 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Fishery_Groups_STREIT_24.addFeatures(features_Fishery_Groups_STREIT_24);
var lyr_Fishery_Groups_STREIT_24 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Fishery_Groups_STREIT_24, 
                style: style_Fishery_Groups_STREIT_24,
                popuplayertitle: 'Fishery_Groups_STREIT',
                interactive: true,
                title: '<img src="styles/legend/Fishery_Groups_STREIT_24.png" /> Fishery_Groups_STREIT'
            });
var format_Solar_Systems_STREIT_25 = new ol.format.GeoJSON();
var features_Solar_Systems_STREIT_25 = format_Solar_Systems_STREIT_25.readFeatures(json_Solar_Systems_STREIT_25, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Solar_Systems_STREIT_25 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Solar_Systems_STREIT_25.addFeatures(features_Solar_Systems_STREIT_25);
var lyr_Solar_Systems_STREIT_25 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Solar_Systems_STREIT_25, 
                style: style_Solar_Systems_STREIT_25,
                popuplayertitle: 'Solar_Systems_STREIT',
                interactive: true,
                title: '<img src="styles/legend/Solar_Systems_STREIT_25.png" /> Solar_Systems_STREIT'
            });
var format_Vanilla_Groups_STREIT_26 = new ol.format.GeoJSON();
var features_Vanilla_Groups_STREIT_26 = format_Vanilla_Groups_STREIT_26.readFeatures(json_Vanilla_Groups_STREIT_26, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Vanilla_Groups_STREIT_26 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Vanilla_Groups_STREIT_26.addFeatures(features_Vanilla_Groups_STREIT_26);
var lyr_Vanilla_Groups_STREIT_26 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Vanilla_Groups_STREIT_26, 
                style: style_Vanilla_Groups_STREIT_26,
                popuplayertitle: 'Vanilla_Groups_STREIT',
                interactive: true,
                title: '<img src="styles/legend/Vanilla_Groups_STREIT_26.png" /> Vanilla_Groups_STREIT'
            });

lyr_GoogleTerrain_0.setVisible(true);lyr_BingSatellite_1.setVisible(true);lyr_ESRITopo_2.setVisible(true);lyr_GoogleHybrid_3.setVisible(true);lyr_OpenStreetMap_4.setVisible(true);lyr_ESPProvince_5.setVisible(true);lyr_WSPProvince_6.setVisible(true);lyr_ESPDistrict_7.setVisible(true);lyr_WSPDistrict_8.setVisible(true);lyr_ESP_LLG_9.setVisible(true);lyr_WSP_LLG_10.setVisible(true);lyr_CurrentProtectedArea_CEPA_11.setVisible(true);lyr_ProposedProtectedArea_CEPA_12.setVisible(true);lyr_Major_Rivers_13.setVisible(true);lyr_River_14.setVisible(true);lyr_Waterways_STREIT_15.setVisible(true);lyr_SiteVisits_Evaluation_16.setVisible(true);lyr_Roads_STREIT_17.setVisible(true);lyr_chain_Roads_STREIT_18.setVisible(true);lyr_Road_PNG_19.setVisible(true);lyr_Airstrips_STREIT_20.setVisible(true);lyr_Resource_Centers_STREIT_21.setVisible(true);lyr_Bank_Access_Points_STREIT_22.setVisible(true);lyr_Cocoa_Nurseries_STREIT_23.setVisible(true);lyr_Fishery_Groups_STREIT_24.setVisible(true);lyr_Solar_Systems_STREIT_25.setVisible(true);lyr_Vanilla_Groups_STREIT_26.setVisible(true);
var layersList = [lyr_GoogleTerrain_0,lyr_BingSatellite_1,lyr_ESRITopo_2,lyr_GoogleHybrid_3,lyr_OpenStreetMap_4,lyr_ESPProvince_5,lyr_WSPProvince_6,lyr_ESPDistrict_7,lyr_WSPDistrict_8,lyr_ESP_LLG_9,lyr_WSP_LLG_10,lyr_CurrentProtectedArea_CEPA_11,lyr_ProposedProtectedArea_CEPA_12,lyr_Major_Rivers_13,lyr_River_14,lyr_Waterways_STREIT_15,lyr_SiteVisits_Evaluation_16,lyr_Roads_STREIT_17,lyr_chain_Roads_STREIT_18,lyr_Road_PNG_19,lyr_Airstrips_STREIT_20,lyr_Resource_Centers_STREIT_21,lyr_Bank_Access_Points_STREIT_22,lyr_Cocoa_Nurseries_STREIT_23,lyr_Fishery_Groups_STREIT_24,lyr_Solar_Systems_STREIT_25,lyr_Vanilla_Groups_STREIT_26];
lyr_ESPProvince_5.set('fieldAliases', {'NAME': 'NAME', 'ABBREV': 'ABBREV', 'CAPITAL': 'CAPITAL', 'REGION': 'REGION', 'Wards': 'Wards', 'L_Area_Km2': 'L_Area_Km2', '2021popest': '2021popest', '2021MalPop': '2021MalPop', '2021FemPop': '2021FemPop', });
lyr_WSPProvince_6.set('fieldAliases', {'NAME': 'NAME', 'ABBREV': 'ABBREV', 'CAPITAL': 'CAPITAL', 'REGION': 'REGION', 'Wards': 'Wards', 'L_Area_Km2': 'L_Area_Km2', '2021popest': '2021popest', '2021MalPop': '2021MalPop', '2021FemPop': '2021FemPop', });
lyr_ESPDistrict_7.set('fieldAliases', {'Id': 'Id', 'Name': 'Name', 'Area': 'Area', 'Geocode': 'Geocode', 'Totpop': 'Totpop', 'Totmal': 'Totmal', 'Totfem': 'Totfem', 'Pop_0': 'Pop_0', 'Mal_0': 'Mal_0', 'Fem_0': 'Fem_0', 'Pop_0to4': 'Pop_0to4', 'Mal_0to4': 'Mal_0to4', 'Fem_0to4': 'Fem_0to4', 'Pop_5to8': 'Pop_5to8', 'Mal_5to8': 'Mal_5to8', 'Fem_5to8': 'Fem_5to8', 'Pop_9to14': 'Pop_9to14', 'Mal_9to14': 'Mal_9to14', 'Fem_9to14': 'Fem_9to14', 'Pop_10to19': 'Pop_10to19', 'Mal_10to19': 'Mal_10to19', 'Fem_10to19': 'Fem_10to19', 'Pop_15to19': 'Pop_15to19', 'Mal_15to19': 'Mal_15to19', 'Fem_15to19': 'Fem_15to19', 'Pop_15to49': 'Pop_15to49', 'Mal_15to49': 'Mal_15to49', 'Fem_15to49': 'Fem_15to49', 'Citpop': 'Citpop', 'Citmal': 'Citmal', 'Citfem': 'Citfem', 'Sratio_tot': 'Sratio_tot', 'Sratio_cit': 'Sratio_cit', 'Citpop18': 'Citpop18', 'Citmal18': 'Citmal18', 'Citfem18': 'Citfem18', 'Citpercent': 'Citpercent', 'Density': 'Density', 'Reghh': 'Reghh', 'Cithh': 'Cithh', 'Hhsize': 'Hhsize', 'Howner': 'Howner', 'Traddwel': 'Traddwel', 'Hagric': 'Hagric', 'Hfoodgrow': 'Hfoodgrow', 'Hincome': 'Hincome', 'Hfoodsell': 'Hfoodsell', 'Pop0_14': 'Pop0_14', 'Mal0_14': 'Mal0_14', 'Fem0_14': 'Fem0_14', 'Pop65ov': 'Pop65ov', 'Mal65ov': 'Mal65ov', 'Fem65ov': 'Fem65ov', 'Depratio': 'Depratio', 'Totmedian': 'Totmedian', 'Malmedian': 'Malmedian', 'Femmedian': 'Femmedian', 'Totmarried': 'Totmarried', 'Malmarried': 'Malmarried', 'Femmarried': 'Femmarried', 'Tot_smam': 'Tot_smam', 'Mal_smam': 'Mal_smam', 'Fem_smam': 'Fem_smam', 'Malhead': 'Malhead', 'Femhead': 'Femhead', 'T_migrant': 'T_migrant', 'M_migrant': 'M_migrant', 'F_migrant': 'F_migrant', 'T_provmig': 'T_provmig', 'M_provmig': 'M_provmig', 'F_provmig': 'F_provmig', 'T_attend': 'T_attend', 'M_attend': 'M_attend', 'F_attend': 'F_attend', 'T618_att': 'T618_att', 'M618_att': 'M618_att', 'F618_att': 'F618_att', 'T10_att': 'T10_att', 'M10_att': 'M10_att', 'F10_att': 'F10_att', 'T_grad6': 'T_grad6', 'M_grad6': 'M_grad6', 'F_grad6': 'F_grad6', 'T_grad10': 'T_grad10', 'M_grad10': 'M_grad10', 'F_grad10': 'F_grad10', 'T_qual': 'T_qual', 'M_qual': 'M_qual', 'F_qual': 'F_qual', 'T_literate': 'T_literate', 'M_literate': 'M_literate', 'F_literate': 'F_literate', 'Totactive': 'Totactive', 'Malactive': 'Malactive', 'Femactive': 'Femactive', 'Totemploy': 'Totemploy', 'Malemploy': 'Malemploy', 'Fememploy': 'Fememploy', 'T_educind': 'T_educind', 'M_educind': 'M_educind', 'F_educind': 'F_educind', 'T_medind': 'T_medind', 'M_medind': 'M_medind', 'F_medind': 'F_medind', '2021PopEst': '2021PopEst', 'Land_A_Km2': 'Land_A_Km2', 'Wards': 'Wards', 'LLG': 'LLG', });
lyr_WSPDistrict_8.set('fieldAliases', {'Id': 'Id', 'Name': 'Name', 'Area': 'Area', 'Geocode': 'Geocode', 'Totpop': 'Totpop', 'Totmal': 'Totmal', 'Totfem': 'Totfem', 'Pop_0': 'Pop_0', 'Mal_0': 'Mal_0', 'Fem_0': 'Fem_0', 'Pop_0to4': 'Pop_0to4', 'Mal_0to4': 'Mal_0to4', 'Fem_0to4': 'Fem_0to4', 'Pop_5to8': 'Pop_5to8', 'Mal_5to8': 'Mal_5to8', 'Fem_5to8': 'Fem_5to8', 'Pop_9to14': 'Pop_9to14', 'Mal_9to14': 'Mal_9to14', 'Fem_9to14': 'Fem_9to14', 'Pop_10to19': 'Pop_10to19', 'Mal_10to19': 'Mal_10to19', 'Fem_10to19': 'Fem_10to19', 'Pop_15to19': 'Pop_15to19', 'Mal_15to19': 'Mal_15to19', 'Fem_15to19': 'Fem_15to19', 'Pop_15to49': 'Pop_15to49', 'Mal_15to49': 'Mal_15to49', 'Fem_15to49': 'Fem_15to49', 'Citpop': 'Citpop', 'Citmal': 'Citmal', 'Citfem': 'Citfem', 'Sratio_tot': 'Sratio_tot', 'Sratio_cit': 'Sratio_cit', 'Citpop18': 'Citpop18', 'Citmal18': 'Citmal18', 'Citfem18': 'Citfem18', 'Citpercent': 'Citpercent', 'Density': 'Density', 'Reghh': 'Reghh', 'Cithh': 'Cithh', 'Hhsize': 'Hhsize', 'Howner': 'Howner', 'Traddwel': 'Traddwel', 'Hagric': 'Hagric', 'Hfoodgrow': 'Hfoodgrow', 'Hincome': 'Hincome', 'Hfoodsell': 'Hfoodsell', 'Pop0_14': 'Pop0_14', 'Mal0_14': 'Mal0_14', 'Fem0_14': 'Fem0_14', 'Pop65ov': 'Pop65ov', 'Mal65ov': 'Mal65ov', 'Fem65ov': 'Fem65ov', 'Depratio': 'Depratio', 'Totmedian': 'Totmedian', 'Malmedian': 'Malmedian', 'Femmedian': 'Femmedian', 'Totmarried': 'Totmarried', 'Malmarried': 'Malmarried', 'Femmarried': 'Femmarried', 'Tot_smam': 'Tot_smam', 'Mal_smam': 'Mal_smam', 'Fem_smam': 'Fem_smam', 'Malhead': 'Malhead', 'Femhead': 'Femhead', 'T_migrant': 'T_migrant', 'M_migrant': 'M_migrant', 'F_migrant': 'F_migrant', 'T_provmig': 'T_provmig', 'M_provmig': 'M_provmig', 'F_provmig': 'F_provmig', 'T_attend': 'T_attend', 'M_attend': 'M_attend', 'F_attend': 'F_attend', 'T618_att': 'T618_att', 'M618_att': 'M618_att', 'F618_att': 'F618_att', 'T10_att': 'T10_att', 'M10_att': 'M10_att', 'F10_att': 'F10_att', 'T_grad6': 'T_grad6', 'M_grad6': 'M_grad6', 'F_grad6': 'F_grad6', 'T_grad10': 'T_grad10', 'M_grad10': 'M_grad10', 'F_grad10': 'F_grad10', 'T_qual': 'T_qual', 'M_qual': 'M_qual', 'F_qual': 'F_qual', 'T_literate': 'T_literate', 'M_literate': 'M_literate', 'F_literate': 'F_literate', 'Totactive': 'Totactive', 'Malactive': 'Malactive', 'Femactive': 'Femactive', 'Totemploy': 'Totemploy', 'Malemploy': 'Malemploy', 'Fememploy': 'Fememploy', 'T_educind': 'T_educind', 'M_educind': 'M_educind', 'F_educind': 'F_educind', 'T_medind': 'T_medind', 'M_medind': 'M_medind', 'F_medind': 'F_medind', '2021popesr': '2021popesr', 'Land_A_Km2': 'Land_A_Km2', 'Wards': 'Wards', 'LLG': 'LLG', });
lyr_ESP_LLG_9.set('fieldAliases', {'FID': 'FID', 'GEOCODE': 'GEOCODE', 'LLGNAME': 'LLGNAME', '2021EstPop': '2021EstPop', '2025EstPop': '2025EstPop', });
lyr_WSP_LLG_10.set('fieldAliases', {'FID': 'FID', 'GEOCODE': 'GEOCODE', 'LLGNAME': 'LLGNAME', '2021PopEst': '2021PopEst', '2025PopEst': '2025PopEst', 'Wards': 'Wards', });
lyr_CurrentProtectedArea_CEPA_11.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'WDPAID': 'WDPAID', 'WDPA_PID': 'WDPA_PID', 'PA_DEF': 'PA_DEF', 'NAME': 'NAME', 'ORIG_NAME': 'ORIG_NAME', 'DESIG': 'DESIG', 'DESIG_ENG': 'DESIG_ENG', 'DESIG_TYPE': 'DESIG_TYPE', 'IUCN_CAT': 'IUCN_CAT', 'INT_CRIT': 'INT_CRIT', 'MARINE': 'MARINE', 'REP_M_AREA': 'REP_M_AREA', 'GIS_M_AREA': 'GIS_M_AREA', 'REP_AREA': 'REP_AREA', 'GIS_AREA': 'GIS_AREA', 'NO_TAKE': 'NO_TAKE', 'NO_TK_AREA': 'NO_TK_AREA', 'STATUS': 'STATUS', 'STATUS_YR': 'STATUS_YR', 'GOV_TYPE': 'GOV_TYPE', 'OWN_TYPE': 'OWN_TYPE', 'MANG_AUTH': 'MANG_AUTH', 'MANG_PLAN': 'MANG_PLAN', 'VERIF': 'VERIF', 'METADATAID': 'METADATAID', 'SUB_LOC': 'SUB_LOC', 'PARENT_ISO': 'PARENT_ISO', 'ISO3': 'ISO3', 'Shape.area': 'Shape.area', 'Shape.len': 'Shape.len', });
lyr_ProposedProtectedArea_CEPA_12.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'ID': 'ID', 'SHAPE.area': 'SHAPE.area', 'SHAPE.len': 'SHAPE.len', });
lyr_Major_Rivers_13.set('fieldAliases', {'IGDS_CLASS': 'IGDS_CLASS', 'IGDS_COLOR': 'IGDS_COLOR', 'GROUP': 'GROUP', 'IGDS_STYLE': 'IGDS_STYLE', 'WEIGHT': 'WEIGHT', });
lyr_River_14.set('fieldAliases', {'IGDS_CLASS': 'IGDS_CLASS', 'IGDS_COLOR': 'IGDS_COLOR', 'GROUP': 'GROUP', 'IGDS_STYLE': 'IGDS_STYLE', 'WEIGHT': 'WEIGHT', });
lyr_Waterways_STREIT_15.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'Length': 'Length', 'Villages': 'Villages', 'Wards': 'Wards', 'LLG': 'LLG', 'District': 'District', 'Impact Pop': 'Impact Pop', 'Tools Dis?': 'Tools Dis?', 'Ward Man': 'Ward Man', 'Contact': 'Contact', 'Time 1': 'Time 1', 'Fare 1': 'Fare 1', 'Time 2': 'Time 2', 'Fare 2': 'Fare 2', 'Time 3': 'Time 3', 'Fare 3': 'Fare 3', });
lyr_SiteVisits_Evaluation_16.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'Agency': 'Agency', 'Type': 'Type', 'Date': 'Date', 'Remarks': 'Remarks', });
lyr_Roads_STREIT_17.set('fieldAliases', {'Id': 'Id', 'Name': 'Name', 'Length': 'Length', 'Y_min': 'Y_min', 'Type': 'Type', 'RMG Member': 'RMG Member', 'Contractor': 'Contractor', 'Status': 'Status', 'Imp Wards': 'Imp Wards', 'Imp HH': 'Imp HH', 'Imp Pop': 'Imp Pop', });
lyr_chain_Roads_STREIT_18.set('fieldAliases', {'fid': 'fid', 'cngmeters': 'cngmeters', });
lyr_Road_PNG_19.set('fieldAliases', {'ROAD_NAME': 'ROAD_NAME', 'SURFACE': 'SURFACE', 'CONDITION': 'CONDITION', 'TYPE': 'TYPE', 'GPS_TIME': 'GPS_TIME', 'DATAFILE': 'DATAFILE', 'GPS_LENGTH': 'GPS_LENGTH', });
lyr_Airstrips_STREIT_20.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAME': 'NAME', 'TYPE': 'TYPE', 'CLASS': 'CLASS', 'RUNWAY_DIM': 'RUNWAY_DIM', 'STOPWY_DIM': 'STOPWY_DIM', 'CLERWY_DIM': 'CLERWY_DIM', 'STRIP_DIM': 'STRIP_DIM', 'SLOPE': 'SLOPE', 'RUN_SURF': 'RUN_SURF', 'STOP_SURF': 'STOP_SURF', 'ADMIN_AUTH': 'ADMIN_AUTH', 'STATUS': 'STATUS', 'DISTRICT': 'DISTRICT', 'NAME_1': 'NAME_1', });
lyr_Resource_Centers_STREIT_21.set('fieldAliases', {'Name': 'Name', 'X': 'X', 'Y': 'Y', });
lyr_Bank_Access_Points_STREIT_22.set('fieldAliases', {'Name': 'Name', 'Sno': 'Sno', 'Province': 'Province', 'District': 'District', 'LLG': 'LLG', 'Ward': 'Ward', 'Village': 'Village', 'GPS___X': 'GPS___X', 'GPS___Y': 'GPS___Y', 'Contact__': 'Contact__', 'Service_Pr': 'Service_Pr', 'X': 'X', 'Y': 'Y', 'Service Pr': 'Service Pr', 'Contact_Pe': 'Contact_Pe', 'Contact Pe': 'Contact Pe', });
lyr_Cocoa_Nurseries_STREIT_23.set('fieldAliases', {'Name': 'Name', 'Photo_of_N': 'Photo_of_N', 'Photo_of_1': 'Photo_of_1', 'Province': 'Province', 'District': 'District', 'LLGs': 'LLGs', 'Ward_Numbe': 'Ward_Numbe', 'Village_Na': 'Village_Na', '_GPS_readi': '_GPS_readi', '_GPS_rea_1': '_GPS_rea_1', 'cluster_gr': 'cluster_gr', 'name_Group': 'name_Group', 'seedlings_': 'seedlings_', 'Who_develo': 'Who_develo', 'If_other__': 'If_other__', 'any_fee': 'any_fee', 'supported_': 'supported_', 'If_others_': 'If_others_', 'location': 'location', 'covered': 'covered', 'water': 'water', 'before_thi': 'before_thi', 'Bud_Stick': 'Bud_Stick', 'budders': 'budders', 'Labour': 'Labour', 'polybags': 'polybags', 'budding_ta': 'budding_ta', 'Seedlings': 'Seedlings', 'types_of_s': 'types_of_s', 'age_seedli': 'age_seedli', 'size_seedl': 'size_seedl', 'condition': 'condition', 'training': 'training', 'Name_train': 'Name_train', 'received_a': 'received_a', 'index': 'index', 'Photo of N': 'Photo of N', 'Ward Numbe': 'Ward Numbe', 'Village Na': 'Village Na', 'latitude': 'latitude', 'longitude': 'longitude', 'cluster gr': 'cluster gr', 'name Group': 'name Group', 'seedling_1': 'seedling_1', 'Who develo': 'Who develo', 'any fee': 'any fee', 'supported': 'supported', 'before thi': 'before thi', 'Bud Stick': 'Bud Stick', 'budding ta': 'budding ta', 'types of s': 'types of s', 'age seedli': 'age seedli', 'size seedl': 'size seedl', 'Name train': 'Name train', 'received a': 'received a', 'seedling_2': 'seedling_2', 'seedling_3': 'seedling_3', 'If_Others': 'If_Others', 'If Others': 'If Others', 'Farmer_Ben': 'Farmer_Ben', 'Farmer_B_1': 'Farmer_B_1', 'Who_deve_1': 'Who_deve_1', 'URL': 'URL', 'Farmer Ben': 'Farmer Ben', 'Who deve_1': 'Who deve_1', });
lyr_Fishery_Groups_STREIT_24.set('fieldAliases', {'Name': 'Name', 'MSMEID': 'MSMEID', 'GPS_X': 'GPS_X', 'GPS_Y': 'GPS_Y', 'LLG': 'LLG', 'Village': 'Village', 'Ward': 'Ward', 'TypeSME': 'TypeSME', 'ContactPer': 'ContactPer', 'ContactNum': 'ContactNum', 'TotalMembe': 'TotalMembe', 'IPAReg': 'IPAReg', 'IRCReg': 'IRCReg', 'BankAccoun': 'BankAccoun', 'FAOReg': 'FAOReg', 'X': 'X', 'Y': 'Y', 'Remarks': 'Remarks', });
lyr_Solar_Systems_STREIT_25.set('fieldAliases', {'Name': 'Name', 'Site__': 'Site__', 'Province': 'Province', 'District': 'District', 'LLG': 'LLG', 'X': 'X', 'Y': 'Y', });
lyr_Vanilla_Groups_STREIT_26.set('fieldAliases', {'Name': 'Name', 'SMEID': 'SMEID', 'MSMEID': 'MSMEID', 'GPS_X': 'GPS_X', 'GPS_Y': 'GPS_Y', 'District': 'District', 'LLG': 'LLG', 'President': 'President', 'PContactNo': 'PContactNo', 'NameSME': 'NameSME', 'Category': 'Category', 'ResPerson': 'ResPerson', 'Men': 'Men', 'Women': 'Women', 'Youth': 'Youth', 'No_': 'No_', 'X': 'X', 'Y': 'Y', 'Ward_No': 'Ward_No', 'Ward No': 'Ward No', });
lyr_ESPProvince_5.set('fieldImages', {'NAME': 'TextEdit', 'ABBREV': 'TextEdit', 'CAPITAL': 'TextEdit', 'REGION': 'TextEdit', 'Wards': 'TextEdit', 'L_Area_Km2': 'TextEdit', '2021popest': 'TextEdit', '2021MalPop': 'TextEdit', '2021FemPop': 'TextEdit', });
lyr_WSPProvince_6.set('fieldImages', {'NAME': 'TextEdit', 'ABBREV': 'TextEdit', 'CAPITAL': 'TextEdit', 'REGION': 'TextEdit', 'Wards': 'TextEdit', 'L_Area_Km2': 'TextEdit', '2021popest': 'TextEdit', '2021MalPop': 'TextEdit', '2021FemPop': 'TextEdit', });
lyr_ESPDistrict_7.set('fieldImages', {'Id': 'TextEdit', 'Name': 'TextEdit', 'Area': 'TextEdit', 'Geocode': 'TextEdit', 'Totpop': 'Range', 'Totmal': 'Range', 'Totfem': 'Range', 'Pop_0': 'Range', 'Mal_0': 'Range', 'Fem_0': 'Range', 'Pop_0to4': 'Range', 'Mal_0to4': 'Range', 'Fem_0to4': 'Range', 'Pop_5to8': 'Range', 'Mal_5to8': 'Range', 'Fem_5to8': 'Range', 'Pop_9to14': 'Range', 'Mal_9to14': 'Range', 'Fem_9to14': 'Range', 'Pop_10to19': 'Range', 'Mal_10to19': 'Range', 'Fem_10to19': 'Range', 'Pop_15to19': 'Range', 'Mal_15to19': 'Range', 'Fem_15to19': 'Range', 'Pop_15to49': 'Range', 'Mal_15to49': 'Range', 'Fem_15to49': 'Range', 'Citpop': 'Range', 'Citmal': 'Range', 'Citfem': 'Range', 'Sratio_tot': 'TextEdit', 'Sratio_cit': 'TextEdit', 'Citpop18': 'Range', 'Citmal18': 'Range', 'Citfem18': 'Range', 'Citpercent': 'TextEdit', 'Density': 'TextEdit', 'Reghh': 'Range', 'Cithh': 'Range', 'Hhsize': 'TextEdit', 'Howner': 'TextEdit', 'Traddwel': 'TextEdit', 'Hagric': 'TextEdit', 'Hfoodgrow': 'TextEdit', 'Hincome': 'TextEdit', 'Hfoodsell': 'TextEdit', 'Pop0_14': 'TextEdit', 'Mal0_14': 'TextEdit', 'Fem0_14': 'TextEdit', 'Pop65ov': 'TextEdit', 'Mal65ov': 'TextEdit', 'Fem65ov': 'TextEdit', 'Depratio': 'TextEdit', 'Totmedian': 'TextEdit', 'Malmedian': 'TextEdit', 'Femmedian': 'TextEdit', 'Totmarried': 'TextEdit', 'Malmarried': 'TextEdit', 'Femmarried': 'TextEdit', 'Tot_smam': 'TextEdit', 'Mal_smam': 'TextEdit', 'Fem_smam': 'TextEdit', 'Malhead': 'TextEdit', 'Femhead': 'TextEdit', 'T_migrant': 'TextEdit', 'M_migrant': 'TextEdit', 'F_migrant': 'TextEdit', 'T_provmig': 'TextEdit', 'M_provmig': 'TextEdit', 'F_provmig': 'TextEdit', 'T_attend': 'TextEdit', 'M_attend': 'TextEdit', 'F_attend': 'TextEdit', 'T618_att': 'TextEdit', 'M618_att': 'TextEdit', 'F618_att': 'TextEdit', 'T10_att': 'TextEdit', 'M10_att': 'TextEdit', 'F10_att': 'TextEdit', 'T_grad6': 'TextEdit', 'M_grad6': 'TextEdit', 'F_grad6': 'TextEdit', 'T_grad10': 'TextEdit', 'M_grad10': 'TextEdit', 'F_grad10': 'TextEdit', 'T_qual': 'TextEdit', 'M_qual': 'TextEdit', 'F_qual': 'TextEdit', 'T_literate': 'TextEdit', 'M_literate': 'TextEdit', 'F_literate': 'TextEdit', 'Totactive': 'TextEdit', 'Malactive': 'TextEdit', 'Femactive': 'TextEdit', 'Totemploy': 'TextEdit', 'Malemploy': 'TextEdit', 'Fememploy': 'TextEdit', 'T_educind': 'TextEdit', 'M_educind': 'TextEdit', 'F_educind': 'TextEdit', 'T_medind': 'TextEdit', 'M_medind': 'TextEdit', 'F_medind': 'TextEdit', '2021PopEst': 'TextEdit', 'Land_A_Km2': 'TextEdit', 'Wards': 'TextEdit', 'LLG': 'TextEdit', });
lyr_WSPDistrict_8.set('fieldImages', {'Id': 'TextEdit', 'Name': 'TextEdit', 'Area': 'TextEdit', 'Geocode': 'TextEdit', 'Totpop': 'Range', 'Totmal': 'Range', 'Totfem': 'Range', 'Pop_0': 'Range', 'Mal_0': 'Range', 'Fem_0': 'Range', 'Pop_0to4': 'Range', 'Mal_0to4': 'Range', 'Fem_0to4': 'Range', 'Pop_5to8': 'Range', 'Mal_5to8': 'Range', 'Fem_5to8': 'Range', 'Pop_9to14': 'Range', 'Mal_9to14': 'Range', 'Fem_9to14': 'Range', 'Pop_10to19': 'Range', 'Mal_10to19': 'Range', 'Fem_10to19': 'Range', 'Pop_15to19': 'Range', 'Mal_15to19': 'Range', 'Fem_15to19': 'Range', 'Pop_15to49': 'Range', 'Mal_15to49': 'Range', 'Fem_15to49': 'Range', 'Citpop': 'Range', 'Citmal': 'Range', 'Citfem': 'Range', 'Sratio_tot': 'TextEdit', 'Sratio_cit': 'TextEdit', 'Citpop18': 'Range', 'Citmal18': 'Range', 'Citfem18': 'Range', 'Citpercent': 'TextEdit', 'Density': 'TextEdit', 'Reghh': 'Range', 'Cithh': 'Range', 'Hhsize': 'TextEdit', 'Howner': 'TextEdit', 'Traddwel': 'TextEdit', 'Hagric': 'TextEdit', 'Hfoodgrow': 'TextEdit', 'Hincome': 'TextEdit', 'Hfoodsell': 'TextEdit', 'Pop0_14': 'TextEdit', 'Mal0_14': 'TextEdit', 'Fem0_14': 'TextEdit', 'Pop65ov': 'TextEdit', 'Mal65ov': 'TextEdit', 'Fem65ov': 'TextEdit', 'Depratio': 'TextEdit', 'Totmedian': 'TextEdit', 'Malmedian': 'TextEdit', 'Femmedian': 'TextEdit', 'Totmarried': 'TextEdit', 'Malmarried': 'TextEdit', 'Femmarried': 'TextEdit', 'Tot_smam': 'TextEdit', 'Mal_smam': 'TextEdit', 'Fem_smam': 'TextEdit', 'Malhead': 'TextEdit', 'Femhead': 'TextEdit', 'T_migrant': 'TextEdit', 'M_migrant': 'TextEdit', 'F_migrant': 'TextEdit', 'T_provmig': 'TextEdit', 'M_provmig': 'TextEdit', 'F_provmig': 'TextEdit', 'T_attend': 'TextEdit', 'M_attend': 'TextEdit', 'F_attend': 'TextEdit', 'T618_att': 'TextEdit', 'M618_att': 'TextEdit', 'F618_att': 'TextEdit', 'T10_att': 'TextEdit', 'M10_att': 'TextEdit', 'F10_att': 'TextEdit', 'T_grad6': 'TextEdit', 'M_grad6': 'TextEdit', 'F_grad6': 'TextEdit', 'T_grad10': 'TextEdit', 'M_grad10': 'TextEdit', 'F_grad10': 'TextEdit', 'T_qual': 'TextEdit', 'M_qual': 'TextEdit', 'F_qual': 'TextEdit', 'T_literate': 'TextEdit', 'M_literate': 'TextEdit', 'F_literate': 'TextEdit', 'Totactive': 'TextEdit', 'Malactive': 'TextEdit', 'Femactive': 'TextEdit', 'Totemploy': 'TextEdit', 'Malemploy': 'TextEdit', 'Fememploy': 'TextEdit', 'T_educind': 'TextEdit', 'M_educind': 'TextEdit', 'F_educind': 'TextEdit', 'T_medind': 'TextEdit', 'M_medind': 'TextEdit', 'F_medind': 'TextEdit', '2021popesr': 'TextEdit', 'Land_A_Km2': 'TextEdit', 'Wards': 'TextEdit', 'LLG': 'TextEdit', });
lyr_ESP_LLG_9.set('fieldImages', {'FID': 'TextEdit', 'GEOCODE': 'TextEdit', 'LLGNAME': 'TextEdit', '2021EstPop': 'TextEdit', '2025EstPop': 'TextEdit', });
lyr_WSP_LLG_10.set('fieldImages', {'FID': 'TextEdit', 'GEOCODE': 'TextEdit', 'LLGNAME': 'TextEdit', '2021PopEst': 'TextEdit', '2025PopEst': 'TextEdit', 'Wards': 'TextEdit', });
lyr_CurrentProtectedArea_CEPA_11.set('fieldImages', {'OBJECTID': 'TextEdit', 'WDPAID': 'TextEdit', 'WDPA_PID': 'TextEdit', 'PA_DEF': 'TextEdit', 'NAME': 'TextEdit', 'ORIG_NAME': 'TextEdit', 'DESIG': 'TextEdit', 'DESIG_ENG': 'TextEdit', 'DESIG_TYPE': 'TextEdit', 'IUCN_CAT': 'TextEdit', 'INT_CRIT': 'TextEdit', 'MARINE': 'TextEdit', 'REP_M_AREA': 'TextEdit', 'GIS_M_AREA': 'TextEdit', 'REP_AREA': 'TextEdit', 'GIS_AREA': 'TextEdit', 'NO_TAKE': 'TextEdit', 'NO_TK_AREA': 'TextEdit', 'STATUS': 'TextEdit', 'STATUS_YR': 'TextEdit', 'GOV_TYPE': 'TextEdit', 'OWN_TYPE': 'TextEdit', 'MANG_AUTH': 'TextEdit', 'MANG_PLAN': 'TextEdit', 'VERIF': 'TextEdit', 'METADATAID': 'TextEdit', 'SUB_LOC': 'TextEdit', 'PARENT_ISO': 'TextEdit', 'ISO3': 'TextEdit', 'Shape.area': 'TextEdit', 'Shape.len': 'TextEdit', });
lyr_ProposedProtectedArea_CEPA_12.set('fieldImages', {'OBJECTID': 'TextEdit', 'ID': 'TextEdit', 'SHAPE.area': 'TextEdit', 'SHAPE.len': 'TextEdit', });
lyr_Major_Rivers_13.set('fieldImages', {'IGDS_CLASS': 'Range', 'IGDS_COLOR': 'Range', 'GROUP': 'Range', 'IGDS_STYLE': 'Range', 'WEIGHT': 'Range', });
lyr_River_14.set('fieldImages', {'IGDS_CLASS': 'Range', 'IGDS_COLOR': 'Range', 'GROUP': 'Range', 'IGDS_STYLE': 'Range', 'WEIGHT': 'Range', });
lyr_Waterways_STREIT_15.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', 'Length': 'TextEdit', 'Villages': 'TextEdit', 'Wards': 'TextEdit', 'LLG': 'TextEdit', 'District': 'TextEdit', 'Impact Pop': 'TextEdit', 'Tools Dis?': 'TextEdit', 'Ward Man': 'TextEdit', 'Contact': 'TextEdit', 'Time 1': '', 'Fare 1': '', 'Time 2': '', 'Fare 2': '', 'Time 3': '', 'Fare 3': '', });
lyr_SiteVisits_Evaluation_16.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', 'Agency': 'TextEdit', 'Type': 'TextEdit', 'Date': 'DateTime', 'Remarks': 'TextEdit', });
lyr_Roads_STREIT_17.set('fieldImages', {'Id': 'Range', 'Name': 'TextEdit', 'Length': 'TextEdit', 'Y_min': 'TextEdit', 'Type': 'TextEdit', 'RMG Member': 'TextEdit', 'Contractor': 'TextEdit', 'Status': 'TextEdit', 'Imp Wards': 'TextEdit', 'Imp HH': 'TextEdit', 'Imp Pop': 'TextEdit', });
lyr_chain_Roads_STREIT_18.set('fieldImages', {'fid': 'Range', 'cngmeters': 'TextEdit', });
lyr_Road_PNG_19.set('fieldImages', {'ROAD_NAME': 'TextEdit', 'SURFACE': 'TextEdit', 'CONDITION': 'TextEdit', 'TYPE': 'TextEdit', 'GPS_TIME': 'TextEdit', 'DATAFILE': 'TextEdit', 'GPS_LENGTH': 'TextEdit', });
lyr_Airstrips_STREIT_20.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAME': 'TextEdit', 'TYPE': 'TextEdit', 'CLASS': 'TextEdit', 'RUNWAY_DIM': 'TextEdit', 'STOPWY_DIM': 'TextEdit', 'CLERWY_DIM': 'TextEdit', 'STRIP_DIM': 'TextEdit', 'SLOPE': 'TextEdit', 'RUN_SURF': 'TextEdit', 'STOP_SURF': 'TextEdit', 'ADMIN_AUTH': 'TextEdit', 'STATUS': 'TextEdit', 'DISTRICT': 'TextEdit', 'NAME_1': 'TextEdit', });
lyr_Resource_Centers_STREIT_21.set('fieldImages', {'Name': 'TextEdit', 'X': 'TextEdit', 'Y': 'TextEdit', });
lyr_Bank_Access_Points_STREIT_22.set('fieldImages', {'Name': 'TextEdit', 'Sno': 'TextEdit', 'Province': 'TextEdit', 'District': 'TextEdit', 'LLG': 'TextEdit', 'Ward': 'TextEdit', 'Village': 'TextEdit', 'GPS___X': 'TextEdit', 'GPS___Y': 'TextEdit', 'Contact__': 'TextEdit', 'Service_Pr': 'TextEdit', 'X': 'TextEdit', 'Y': 'TextEdit', 'Service Pr': 'TextEdit', 'Contact_Pe': 'TextEdit', 'Contact Pe': 'TextEdit', });
lyr_Cocoa_Nurseries_STREIT_23.set('fieldImages', {'Name': 'TextEdit', 'Photo_of_N': 'TextEdit', 'Photo_of_1': 'TextEdit', 'Province': 'TextEdit', 'District': 'TextEdit', 'LLGs': 'TextEdit', 'Ward_Numbe': 'TextEdit', 'Village_Na': 'TextEdit', '_GPS_readi': 'TextEdit', '_GPS_rea_1': 'TextEdit', 'cluster_gr': 'Range', 'name_Group': 'TextEdit', 'seedlings_': 'TextEdit', 'Who_develo': 'TextEdit', 'If_other__': 'TextEdit', 'any_fee': 'Range', 'supported_': 'TextEdit', 'If_others_': 'TextEdit', 'location': 'TextEdit', 'covered': 'TextEdit', 'water': 'Range', 'before_thi': 'Range', 'Bud_Stick': 'TextEdit', 'budders': 'TextEdit', 'Labour': 'TextEdit', 'polybags': 'TextEdit', 'budding_ta': 'TextEdit', 'Seedlings': 'TextEdit', 'types_of_s': 'TextEdit', 'age_seedli': 'TextEdit', 'size_seedl': 'TextEdit', 'condition': 'TextEdit', 'training': 'Range', 'Name_train': 'TextEdit', 'received_a': 'TextEdit', 'index': 'TextEdit', 'Photo of N': 'TextEdit', 'Ward Numbe': 'Range', 'Village Na': 'TextEdit', 'latitude': 'TextEdit', 'longitude': 'TextEdit', 'cluster gr': 'Range', 'name Group': 'TextEdit', 'seedling_1': 'Range', 'Who develo': 'TextEdit', 'any fee': 'Range', 'supported': 'TextEdit', 'before thi': 'Range', 'Bud Stick': 'TextEdit', 'budding ta': 'Range', 'types of s': 'TextEdit', 'age seedli': 'TextEdit', 'size seedl': 'TextEdit', 'Name train': 'TextEdit', 'received a': 'TextEdit', 'seedling_2': 'TextEdit', 'seedling_3': 'Range', 'If_Others': 'TextEdit', 'If Others': 'TextEdit', 'Farmer_Ben': 'TextEdit', 'Farmer_B_1': 'TextEdit', 'Who_deve_1': 'TextEdit', 'URL': 'TextEdit', 'Farmer Ben': 'TextEdit', 'Who deve_1': 'TextEdit', });
lyr_Fishery_Groups_STREIT_24.set('fieldImages', {'Name': 'TextEdit', 'MSMEID': 'TextEdit', 'GPS_X': 'TextEdit', 'GPS_Y': 'TextEdit', 'LLG': 'TextEdit', 'Village': 'TextEdit', 'Ward': 'TextEdit', 'TypeSME': 'TextEdit', 'ContactPer': 'TextEdit', 'ContactNum': 'TextEdit', 'TotalMembe': 'TextEdit', 'IPAReg': 'TextEdit', 'IRCReg': 'TextEdit', 'BankAccoun': 'TextEdit', 'FAOReg': 'TextEdit', 'X': 'TextEdit', 'Y': 'TextEdit', 'Remarks': 'TextEdit', });
lyr_Solar_Systems_STREIT_25.set('fieldImages', {'Name': 'TextEdit', 'Site__': 'TextEdit', 'Province': 'TextEdit', 'District': 'TextEdit', 'LLG': 'TextEdit', 'X': 'TextEdit', 'Y': 'TextEdit', });
lyr_Vanilla_Groups_STREIT_26.set('fieldImages', {'Name': 'TextEdit', 'SMEID': 'TextEdit', 'MSMEID': 'TextEdit', 'GPS_X': 'TextEdit', 'GPS_Y': 'TextEdit', 'District': 'TextEdit', 'LLG': 'TextEdit', 'President': 'TextEdit', 'PContactNo': 'TextEdit', 'NameSME': 'TextEdit', 'Category': 'TextEdit', 'ResPerson': 'TextEdit', 'Men': 'TextEdit', 'Women': 'TextEdit', 'Youth': 'TextEdit', 'No_': 'TextEdit', 'X': 'TextEdit', 'Y': 'TextEdit', 'Ward_No': 'TextEdit', 'Ward No': 'TextEdit', });
lyr_ESPProvince_5.set('fieldLabels', {'NAME': 'header label - always visible', 'ABBREV': 'header label - always visible', 'CAPITAL': 'header label - always visible', 'REGION': 'header label - always visible', 'Wards': 'header label - always visible', 'L_Area_Km2': 'header label - always visible', '2021popest': 'header label - always visible', '2021MalPop': 'header label - always visible', '2021FemPop': 'header label - always visible', });
lyr_WSPProvince_6.set('fieldLabels', {'NAME': 'header label - always visible', 'ABBREV': 'header label - always visible', 'CAPITAL': 'header label - always visible', 'REGION': 'header label - always visible', 'Wards': 'header label - always visible', 'L_Area_Km2': 'header label - always visible', '2021popest': 'header label - always visible', '2021MalPop': 'header label - always visible', '2021FemPop': 'header label - always visible', });
lyr_ESPDistrict_7.set('fieldLabels', {'Id': 'header label - always visible', 'Name': 'header label - always visible', 'Area': 'header label - always visible', 'Geocode': 'header label - always visible', 'Totpop': 'header label - always visible', 'Totmal': 'header label - always visible', 'Totfem': 'header label - always visible', 'Pop_0': 'header label - always visible', 'Mal_0': 'header label - always visible', 'Fem_0': 'header label - always visible', 'Pop_0to4': 'header label - always visible', 'Mal_0to4': 'header label - always visible', 'Fem_0to4': 'header label - always visible', 'Pop_5to8': 'header label - always visible', 'Mal_5to8': 'header label - always visible', 'Fem_5to8': 'header label - always visible', 'Pop_9to14': 'header label - always visible', 'Mal_9to14': 'header label - always visible', 'Fem_9to14': 'header label - always visible', 'Pop_10to19': 'header label - always visible', 'Mal_10to19': 'header label - always visible', 'Fem_10to19': 'header label - always visible', 'Pop_15to19': 'header label - always visible', 'Mal_15to19': 'header label - always visible', 'Fem_15to19': 'header label - always visible', 'Pop_15to49': 'header label - always visible', 'Mal_15to49': 'header label - always visible', 'Fem_15to49': 'header label - always visible', 'Citpop': 'header label - always visible', 'Citmal': 'header label - always visible', 'Citfem': 'header label - always visible', 'Sratio_tot': 'header label - always visible', 'Sratio_cit': 'header label - always visible', 'Citpop18': 'header label - always visible', 'Citmal18': 'header label - always visible', 'Citfem18': 'header label - always visible', 'Citpercent': 'header label - always visible', 'Density': 'header label - always visible', 'Reghh': 'header label - always visible', 'Cithh': 'header label - always visible', 'Hhsize': 'header label - always visible', 'Howner': 'header label - always visible', 'Traddwel': 'header label - always visible', 'Hagric': 'header label - always visible', 'Hfoodgrow': 'header label - always visible', 'Hincome': 'header label - always visible', 'Hfoodsell': 'header label - always visible', 'Pop0_14': 'header label - always visible', 'Mal0_14': 'header label - always visible', 'Fem0_14': 'header label - always visible', 'Pop65ov': 'header label - always visible', 'Mal65ov': 'header label - always visible', 'Fem65ov': 'header label - always visible', 'Depratio': 'header label - always visible', 'Totmedian': 'header label - always visible', 'Malmedian': 'header label - always visible', 'Femmedian': 'header label - always visible', 'Totmarried': 'header label - always visible', 'Malmarried': 'header label - always visible', 'Femmarried': 'header label - always visible', 'Tot_smam': 'header label - always visible', 'Mal_smam': 'header label - always visible', 'Fem_smam': 'header label - always visible', 'Malhead': 'header label - always visible', 'Femhead': 'header label - always visible', 'T_migrant': 'header label - always visible', 'M_migrant': 'header label - always visible', 'F_migrant': 'header label - always visible', 'T_provmig': 'header label - always visible', 'M_provmig': 'header label - always visible', 'F_provmig': 'header label - always visible', 'T_attend': 'header label - always visible', 'M_attend': 'header label - always visible', 'F_attend': 'header label - always visible', 'T618_att': 'header label - always visible', 'M618_att': 'header label - always visible', 'F618_att': 'header label - always visible', 'T10_att': 'header label - always visible', 'M10_att': 'header label - always visible', 'F10_att': 'header label - always visible', 'T_grad6': 'header label - always visible', 'M_grad6': 'header label - always visible', 'F_grad6': 'header label - always visible', 'T_grad10': 'header label - always visible', 'M_grad10': 'header label - always visible', 'F_grad10': 'header label - always visible', 'T_qual': 'header label - always visible', 'M_qual': 'header label - always visible', 'F_qual': 'header label - always visible', 'T_literate': 'header label - always visible', 'M_literate': 'header label - always visible', 'F_literate': 'header label - always visible', 'Totactive': 'header label - always visible', 'Malactive': 'header label - always visible', 'Femactive': 'header label - always visible', 'Totemploy': 'header label - always visible', 'Malemploy': 'header label - always visible', 'Fememploy': 'header label - always visible', 'T_educind': 'header label - always visible', 'M_educind': 'header label - always visible', 'F_educind': 'header label - always visible', 'T_medind': 'header label - always visible', 'M_medind': 'header label - always visible', 'F_medind': 'header label - always visible', '2021PopEst': 'header label - always visible', 'Land_A_Km2': 'header label - always visible', 'Wards': 'header label - always visible', 'LLG': 'header label - always visible', });
lyr_WSPDistrict_8.set('fieldLabels', {'Id': 'header label - always visible', 'Name': 'header label - always visible', 'Area': 'header label - always visible', 'Geocode': 'header label - always visible', 'Totpop': 'header label - always visible', 'Totmal': 'header label - always visible', 'Totfem': 'header label - always visible', 'Pop_0': 'header label - always visible', 'Mal_0': 'header label - always visible', 'Fem_0': 'header label - always visible', 'Pop_0to4': 'header label - always visible', 'Mal_0to4': 'header label - always visible', 'Fem_0to4': 'header label - always visible', 'Pop_5to8': 'header label - always visible', 'Mal_5to8': 'header label - always visible', 'Fem_5to8': 'header label - always visible', 'Pop_9to14': 'header label - always visible', 'Mal_9to14': 'header label - always visible', 'Fem_9to14': 'header label - always visible', 'Pop_10to19': 'header label - always visible', 'Mal_10to19': 'header label - always visible', 'Fem_10to19': 'header label - always visible', 'Pop_15to19': 'header label - always visible', 'Mal_15to19': 'header label - always visible', 'Fem_15to19': 'header label - always visible', 'Pop_15to49': 'header label - always visible', 'Mal_15to49': 'header label - always visible', 'Fem_15to49': 'header label - always visible', 'Citpop': 'header label - always visible', 'Citmal': 'header label - always visible', 'Citfem': 'header label - always visible', 'Sratio_tot': 'header label - always visible', 'Sratio_cit': 'header label - always visible', 'Citpop18': 'header label - always visible', 'Citmal18': 'header label - always visible', 'Citfem18': 'header label - always visible', 'Citpercent': 'header label - always visible', 'Density': 'header label - always visible', 'Reghh': 'header label - always visible', 'Cithh': 'header label - always visible', 'Hhsize': 'header label - always visible', 'Howner': 'header label - always visible', 'Traddwel': 'header label - always visible', 'Hagric': 'header label - always visible', 'Hfoodgrow': 'header label - always visible', 'Hincome': 'header label - always visible', 'Hfoodsell': 'header label - always visible', 'Pop0_14': 'header label - always visible', 'Mal0_14': 'header label - always visible', 'Fem0_14': 'header label - always visible', 'Pop65ov': 'header label - always visible', 'Mal65ov': 'header label - always visible', 'Fem65ov': 'header label - always visible', 'Depratio': 'header label - always visible', 'Totmedian': 'header label - always visible', 'Malmedian': 'header label - always visible', 'Femmedian': 'header label - always visible', 'Totmarried': 'header label - always visible', 'Malmarried': 'header label - always visible', 'Femmarried': 'header label - always visible', 'Tot_smam': 'header label - always visible', 'Mal_smam': 'header label - always visible', 'Fem_smam': 'header label - always visible', 'Malhead': 'header label - always visible', 'Femhead': 'header label - always visible', 'T_migrant': 'header label - always visible', 'M_migrant': 'header label - always visible', 'F_migrant': 'header label - always visible', 'T_provmig': 'header label - always visible', 'M_provmig': 'header label - always visible', 'F_provmig': 'header label - always visible', 'T_attend': 'header label - always visible', 'M_attend': 'header label - always visible', 'F_attend': 'header label - always visible', 'T618_att': 'header label - always visible', 'M618_att': 'header label - always visible', 'F618_att': 'header label - always visible', 'T10_att': 'header label - always visible', 'M10_att': 'header label - always visible', 'F10_att': 'header label - always visible', 'T_grad6': 'header label - always visible', 'M_grad6': 'header label - always visible', 'F_grad6': 'header label - always visible', 'T_grad10': 'header label - always visible', 'M_grad10': 'header label - always visible', 'F_grad10': 'header label - always visible', 'T_qual': 'header label - always visible', 'M_qual': 'header label - always visible', 'F_qual': 'header label - always visible', 'T_literate': 'header label - always visible', 'M_literate': 'header label - always visible', 'F_literate': 'header label - always visible', 'Totactive': 'header label - always visible', 'Malactive': 'header label - always visible', 'Femactive': 'header label - always visible', 'Totemploy': 'header label - always visible', 'Malemploy': 'header label - always visible', 'Fememploy': 'header label - always visible', 'T_educind': 'header label - always visible', 'M_educind': 'header label - always visible', 'F_educind': 'header label - always visible', 'T_medind': 'header label - always visible', 'M_medind': 'header label - always visible', 'F_medind': 'header label - always visible', '2021popesr': 'header label - always visible', 'Land_A_Km2': 'header label - always visible', 'Wards': 'header label - always visible', 'LLG': 'header label - always visible', });
lyr_ESP_LLG_9.set('fieldLabels', {'FID': 'header label - always visible', 'GEOCODE': 'header label - always visible', 'LLGNAME': 'header label - always visible', '2021EstPop': 'header label - always visible', '2025EstPop': 'header label - always visible', });
lyr_WSP_LLG_10.set('fieldLabels', {'FID': 'header label - always visible', 'GEOCODE': 'header label - always visible', 'LLGNAME': 'header label - always visible', '2021PopEst': 'header label - always visible', '2025PopEst': 'header label - always visible', 'Wards': 'header label - always visible', });
lyr_CurrentProtectedArea_CEPA_11.set('fieldLabels', {'OBJECTID': 'header label - always visible', 'WDPAID': 'header label - always visible', 'WDPA_PID': 'header label - always visible', 'PA_DEF': 'header label - always visible', 'NAME': 'header label - always visible', 'ORIG_NAME': 'header label - always visible', 'DESIG': 'header label - always visible', 'DESIG_ENG': 'header label - always visible', 'DESIG_TYPE': 'header label - always visible', 'IUCN_CAT': 'header label - always visible', 'INT_CRIT': 'header label - always visible', 'MARINE': 'header label - always visible', 'REP_M_AREA': 'header label - always visible', 'GIS_M_AREA': 'header label - always visible', 'REP_AREA': 'header label - always visible', 'GIS_AREA': 'header label - always visible', 'NO_TAKE': 'header label - always visible', 'NO_TK_AREA': 'header label - always visible', 'STATUS': 'header label - always visible', 'STATUS_YR': 'header label - always visible', 'GOV_TYPE': 'header label - always visible', 'OWN_TYPE': 'header label - always visible', 'MANG_AUTH': 'header label - always visible', 'MANG_PLAN': 'header label - always visible', 'VERIF': 'header label - always visible', 'METADATAID': 'header label - always visible', 'SUB_LOC': 'header label - always visible', 'PARENT_ISO': 'header label - always visible', 'ISO3': 'header label - always visible', 'Shape.area': 'header label - always visible', 'Shape.len': 'header label - always visible', });
lyr_ProposedProtectedArea_CEPA_12.set('fieldLabels', {'OBJECTID': 'header label - always visible', 'ID': 'header label - always visible', 'SHAPE.area': 'header label - always visible', 'SHAPE.len': 'header label - always visible', });
lyr_Major_Rivers_13.set('fieldLabels', {'IGDS_CLASS': 'header label - always visible', 'IGDS_COLOR': 'header label - always visible', 'GROUP': 'header label - always visible', 'IGDS_STYLE': 'header label - always visible', 'WEIGHT': 'header label - always visible', });
lyr_River_14.set('fieldLabels', {'IGDS_CLASS': 'header label - always visible', 'IGDS_COLOR': 'header label - always visible', 'GROUP': 'header label - always visible', 'IGDS_STYLE': 'header label - always visible', 'WEIGHT': 'header label - always visible', });
lyr_Waterways_STREIT_15.set('fieldLabels', {'id': 'header label - always visible', 'Name': 'header label - always visible', 'Length': 'header label - always visible', 'Villages': 'header label - always visible', 'Wards': 'header label - always visible', 'LLG': 'header label - always visible', 'District': 'header label - always visible', 'Impact Pop': 'header label - always visible', 'Tools Dis?': 'header label - always visible', 'Ward Man': 'header label - always visible', 'Contact': 'header label - always visible', 'Time 1': 'header label - always visible', 'Fare 1': 'header label - always visible', 'Time 2': 'header label - always visible', 'Fare 2': 'header label - always visible', 'Time 3': 'header label - always visible', 'Fare 3': 'header label - always visible', });
lyr_SiteVisits_Evaluation_16.set('fieldLabels', {'id': 'header label - always visible', 'Name': 'header label - always visible', 'Agency': 'header label - always visible', 'Type': 'header label - always visible', 'Date': 'header label - always visible', 'Remarks': 'header label - always visible', });
lyr_Roads_STREIT_17.set('fieldLabels', {'Id': 'header label - always visible', 'Name': 'header label - always visible', 'Length': 'header label - always visible', 'Y_min': 'header label - always visible', 'Type': 'header label - always visible', 'RMG Member': 'header label - always visible', 'Contractor': 'header label - always visible', 'Status': 'header label - always visible', 'Imp Wards': 'header label - always visible', 'Imp HH': 'header label - always visible', 'Imp Pop': 'header label - always visible', });
lyr_chain_Roads_STREIT_18.set('fieldLabels', {'fid': 'header label - always visible', 'cngmeters': 'header label - always visible', });
lyr_Road_PNG_19.set('fieldLabels', {'ROAD_NAME': 'header label - always visible', 'SURFACE': 'header label - always visible', 'CONDITION': 'header label - always visible', 'TYPE': 'header label - always visible', 'GPS_TIME': 'header label - always visible', 'DATAFILE': 'header label - always visible', 'GPS_LENGTH': 'header label - always visible', });
lyr_Airstrips_STREIT_20.set('fieldLabels', {'OBJECTID': 'header label - always visible', 'NAME': 'header label - always visible', 'TYPE': 'header label - always visible', 'CLASS': 'header label - always visible', 'RUNWAY_DIM': 'header label - always visible', 'STOPWY_DIM': 'header label - always visible', 'CLERWY_DIM': 'header label - always visible', 'STRIP_DIM': 'header label - always visible', 'SLOPE': 'header label - always visible', 'RUN_SURF': 'header label - always visible', 'STOP_SURF': 'header label - always visible', 'ADMIN_AUTH': 'header label - always visible', 'STATUS': 'header label - always visible', 'DISTRICT': 'header label - always visible', 'NAME_1': 'header label - always visible', });
lyr_Resource_Centers_STREIT_21.set('fieldLabels', {'Name': 'header label - always visible', 'X': 'header label - always visible', 'Y': 'header label - always visible', });
lyr_Bank_Access_Points_STREIT_22.set('fieldLabels', {'Name': 'header label - always visible', 'Sno': 'header label - always visible', 'Province': 'header label - always visible', 'District': 'header label - always visible', 'LLG': 'header label - always visible', 'Ward': 'header label - always visible', 'Village': 'header label - always visible', 'GPS___X': 'header label - always visible', 'GPS___Y': 'header label - always visible', 'Contact__': 'header label - always visible', 'Service_Pr': 'header label - always visible', 'X': 'header label - always visible', 'Y': 'header label - always visible', 'Service Pr': 'header label - always visible', 'Contact_Pe': 'header label - always visible', 'Contact Pe': 'header label - always visible', });
lyr_Cocoa_Nurseries_STREIT_23.set('fieldLabels', {'Name': 'header label - always visible', 'Photo_of_N': 'header label - always visible', 'Photo_of_1': 'header label - always visible', 'Province': 'header label - always visible', 'District': 'header label - always visible', 'LLGs': 'header label - always visible', 'Ward_Numbe': 'header label - always visible', 'Village_Na': 'header label - always visible', '_GPS_readi': 'header label - always visible', '_GPS_rea_1': 'header label - always visible', 'cluster_gr': 'header label - always visible', 'name_Group': 'header label - always visible', 'seedlings_': 'header label - always visible', 'Who_develo': 'header label - always visible', 'If_other__': 'header label - always visible', 'any_fee': 'header label - always visible', 'supported_': 'header label - always visible', 'If_others_': 'header label - always visible', 'location': 'header label - always visible', 'covered': 'header label - always visible', 'water': 'header label - always visible', 'before_thi': 'header label - always visible', 'Bud_Stick': 'header label - always visible', 'budders': 'header label - always visible', 'Labour': 'header label - always visible', 'polybags': 'header label - always visible', 'budding_ta': 'header label - always visible', 'Seedlings': 'header label - always visible', 'types_of_s': 'header label - always visible', 'age_seedli': 'header label - always visible', 'size_seedl': 'header label - always visible', 'condition': 'header label - always visible', 'training': 'header label - always visible', 'Name_train': 'header label - always visible', 'received_a': 'header label - always visible', 'index': 'header label - always visible', 'Photo of N': 'header label - always visible', 'Ward Numbe': 'header label - always visible', 'Village Na': 'header label - always visible', 'latitude': 'header label - always visible', 'longitude': 'header label - always visible', 'cluster gr': 'header label - always visible', 'name Group': 'header label - always visible', 'seedling_1': 'header label - always visible', 'Who develo': 'header label - always visible', 'any fee': 'header label - always visible', 'supported': 'header label - always visible', 'before thi': 'header label - always visible', 'Bud Stick': 'header label - always visible', 'budding ta': 'header label - always visible', 'types of s': 'header label - always visible', 'age seedli': 'header label - always visible', 'size seedl': 'header label - always visible', 'Name train': 'header label - always visible', 'received a': 'header label - always visible', 'seedling_2': 'header label - always visible', 'seedling_3': 'header label - always visible', 'If_Others': 'header label - always visible', 'If Others': 'header label - always visible', 'Farmer_Ben': 'header label - always visible', 'Farmer_B_1': 'header label - always visible', 'Who_deve_1': 'header label - always visible', 'URL': 'header label - always visible', 'Farmer Ben': 'header label - always visible', 'Who deve_1': 'header label - always visible', });
lyr_Fishery_Groups_STREIT_24.set('fieldLabels', {'Name': 'header label - always visible', 'MSMEID': 'header label - always visible', 'GPS_X': 'header label - always visible', 'GPS_Y': 'header label - always visible', 'LLG': 'header label - always visible', 'Village': 'header label - always visible', 'Ward': 'header label - always visible', 'TypeSME': 'header label - always visible', 'ContactPer': 'header label - always visible', 'ContactNum': 'header label - always visible', 'TotalMembe': 'header label - always visible', 'IPAReg': 'header label - always visible', 'IRCReg': 'header label - always visible', 'BankAccoun': 'header label - always visible', 'FAOReg': 'header label - always visible', 'X': 'header label - always visible', 'Y': 'header label - always visible', 'Remarks': 'header label - always visible', });
lyr_Solar_Systems_STREIT_25.set('fieldLabels', {'Name': 'header label - always visible', 'Site__': 'header label - always visible', 'Province': 'header label - always visible', 'District': 'header label - always visible', 'LLG': 'header label - always visible', 'X': 'header label - always visible', 'Y': 'header label - always visible', });
lyr_Vanilla_Groups_STREIT_26.set('fieldLabels', {'Name': 'header label - always visible', 'SMEID': 'header label - always visible', 'MSMEID': 'header label - always visible', 'GPS_X': 'header label - always visible', 'GPS_Y': 'header label - always visible', 'District': 'header label - always visible', 'LLG': 'header label - always visible', 'President': 'header label - always visible', 'PContactNo': 'header label - always visible', 'NameSME': 'header label - always visible', 'Category': 'header label - always visible', 'ResPerson': 'header label - always visible', 'Men': 'header label - always visible', 'Women': 'header label - always visible', 'Youth': 'header label - always visible', 'No_': 'header label - always visible', 'X': 'header label - always visible', 'Y': 'header label - always visible', 'Ward_No': 'header label - always visible', 'Ward No': 'header label - always visible', });
lyr_Vanilla_Groups_STREIT_26.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});