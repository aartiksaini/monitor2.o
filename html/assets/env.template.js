(function(window) {
  window["env"] = window["env"] || {};

  // Environment variables
  window["env"]["title"] = "${TITLE}";
  window["env"]["logo"] = "${LOGO_NAME}";
  window["env"]["environment"] = "${ENVIRONMENT}";

  window["env"]["loginDescription"] = "${LOGIN_DESCRIPTION}";
  window["env"]["loginCopyright"] = "${LOGIN_COPYRIGHT}";

  window["env"]["multiTenant"] = "${MULTI_TENANT}";
  window["env"]["tenantBaseDomain"] = "${TENANT_BASE_DOMAIN}";

  window["env"]["maincolor"] = "${MAINCOLOR}";
  window["env"]["privateEdition"] = "${KERBEROS_PRIVATE_CLOUD}";
  window["env"]["apiUrl"] = "${API_URL}";
  window["env"]["newApiUrl"] = "${NEW_API_URL}";
  window["env"]["privateEdition"] = "${PRIVATE_EDITION}";
  window["env"]["production"] = "${PRODUCTION}";
  window["env"]["demo"] = "${DEMO}";
  window["env"]["turnServer"] = "${TURN_SERVER}";
  window["env"]["turnUsername"] = "${TURN_USERNAME}";
  window["env"]["turnPassword"] = "${TURN_PASSWORD}";

  window["env"]["mqttLegacyServer"] = "${MQTT_LEGACY_SERVER}";
  window["env"]["mqttLegacyPort"] = "${MQTT_LEGACY_PORT}";

  window["env"]["mqttProtocol"] = "${MQTT_PROTOCOL}";
  window["env"]["mqttServer"] = "${MQTT_SERVER}";
  window["env"]["mqttPort"] = "${MQTT_PORT}";
  window["env"]["mqttUsername"] = "${MQTT_USERNAME}";
  window["env"]["mqttPassword"] = "${MQTT_PASSWORD}";
  window["env"]["ssoDomains"] = "${SSO_DOMAINS}";
  window["env"]["ssoForceDomains"] = "${SSO_FORCE_DOMAINS}";
  window["env"]["hideAddAgent"] = "${HIDE_ADD_AGENT}";

  window["env"]["openaiEnabled"] = "${OPENAI_ENABLED}";
  window["env"]["mixpanelKey"] = "${MIXPANEL_KEY}";
  window["env"]["sentryUrl"] = "${SENTRY_URL}";
  window["env"]["stripeKey"] = "${STRIPE_KEY}";
  window["env"]["googlemapsKey"] = "${GOOGLEMAPS_KEY}";
  window["env"]["zendeskUrl"] = "${ZENDESK_URL}";
  window["env"]["posthogUrl"] = "${POSTHOG_URL}";
  window["env"]["posthogKey"] = "${POSTHOG_KEY}";

  window["env"]["dashboardTitle"] = "${PAGE_DASHBOARD_TITLE}";
  window["env"]["dashboardSubTitle"] = "${PAGE_DASHBOARD_SUB_TITLE}";
  window["env"]["latestEventsTitle"] = "${PAGE_LATESTEVENTS_TITLE}";
  window["env"]["latestEventsSubTitle"] = "${PAGE_LATESTEVENTS_SUB_TITLE}";
  window["env"]["livestreamTitle"] = "${PAGE_LIVESTREAM_TITLE}";
  window["env"]["livestreamSubTitle"] = "${PAGE_LIVESTREAM_SUB_TITLE}";
  window["env"]["mediaTitle"] = "${PAGE_MEDIA_TITLE}";
  window["env"]["mediaSubTitle"] = "${PAGE_MEDIA_SUB_TITLE}";
  window["env"]["dayTitle"] = "${PAGE_DAY_TITLE}";
  window["env"]["daySubTitle"] = "${PAGE_DAY_SUB_TITLE}";
  window["env"]["cpuUsageDescription"] = "${PAGE_DASHBOARD_CPU_USAGE}";
  window["env"]["framesPerSecondDescription"] = "${PAGE_DASHBOARD_FPS}";
  window["env"]["mlaUtilizationDescription"] = "${PAGE_DASHBOARD_MLA}";
  window["env"]["objectsDetectedDescription"] = "${PAGE_DASHBOARD_OBJECTS}";

  // Custom navigation links (could navigate to customers internal pages.)
  window["env"]["navigationLinkTitle1"] = "${NAVIGATION_LINK_TITLE_1}";
  window["env"]["navigationLinkUrl1"] = "${NAVIGATION_LINK_URL_1}";
  window["env"]["navigationLinkTitle2"] = "${NAVIGATION_LINK_TITLE_2}";
  window["env"]["navigationLinkUrl2"] = "${NAVIGATION_LINK_URL_2}";
  window["env"]["navigationLinkTitle3"] = "${NAVIGATION_LINK_TITLE_3}";
  window["env"]["navigationLinkUrl3"] = "${NAVIGATION_LINK_URL_3}";
  window["env"]["navigationLinkTitle4"] = "${NAVIGATION_LINK_TITLE_4}";
  window["env"]["navigationLinkUrl4"] = "${NAVIGATION_LINK_URL_4}";
  window["env"]["navigationLinkTitle5"] = "${NAVIGATION_LINK_TITLE_5}";
  window["env"]["navigationLinkUrl5"] = "${NAVIGATION_LINK_URL_5}";

  // Translations / Naming
  window["env"]["markersName"] = "${MARKERS_NAME}";
  window["env"]["eventsName"] = "${EVENTS_NAME}";
  window["env"]["sitesName"] = "${SITES_NAME}";
  window["env"]["sitesDescription"] = "${SITES_DESCRIPTION}";
  window["env"]["groupsName"] = "${GROUPS_NAME}";
  window["env"]["groupsDescription"] = "${GROUPS_DESCRIPTION}";
  window["env"]["siteGroupName"] = "${SITE_GROUP_NAME}";
  window["env"]["siteGroupDescription"] = "${SITE_GROUP_DESCRIPTION}";
  window["env"]["deviceGroupName"] = "${DEVICE_GROUP_NAME}";
  window["env"]["deviceGroupDescription"] = "${DEVICE_GROUP_DESCRIPTION}";

  // Face Redaction
  window["env"]["featureFaceRedaction"] = "${FEATURE_FACE_REDACTION}";
  window["env"]["defaultFps"] = "${DEFAULT_FPS}";

  // Features > Floorplan
  window["env"]["featureFloorplanEnabled"] = "${FEATURE_FLOORPLAN_ENABLED}";
  window["env"]["floorPlanName"] = "${FLOOR_PLAN_NAME}";
  window["env"]["colorDeviceActive"] = "${COLOR_DEVICE_ACTIVE}";
  window["env"]["colorDeviceInactive"] = "${COLOR_DEVICE_INACTIVE}";
  window["env"]["colorDeviceIdle"] = "${COLOR_DEVICE_IDLE}";
  window["env"]["colorDeviceMotion"] = "${COLOR_DEVICE_MOTION}";
  window["env"]["colorLiveViewControlActive"] = "${COLOR_LIVE_VIEW_CONTROL_ACTIVE}";
  window["env"]["colorLiveViewControlMotion"] = "${COLOR_LIVE_VIEW_CONTROL_MOTION}";
  window["env"]["colorFloorPlanLabelText"] = "${COLOR_FLOOR_PLAN_LABEL_TEXT}";
  window["env"]["colorFloorPlanLabelBackground"] = "${COLOR_FLOOR_PLAN_LABEL_BACKGROUND}";
  window["env"]["colorDeviceMarkerBorder"] = "${COLOR_DEVICE_MARKER_BORDER}";
  window["env"]["colorTrackBox"] = "${COLOR_TRACK_BOX}";
  window["env"]["colorTrackBoxHover"] = "${COLOR_TRACK_BOX_HOVER}";
  window["env"]["colorTrackBoxDrawing"] = "${COLOR_TRACK_BOX_DRAWING}";
  window["env"]["colorTrackBoxControlsDelete"] = "${COLOR_TRACK_BOX_CONTROLS_DELETE}";
  window["env"]["colorMapGradient1"] = "${COLOR_MAP_GRADIENT_1}";
  window["env"]["colorMapGradient2"] = "${COLOR_MAP_GRADIENT_2}";

  // Features > Face Redaction
  window["env"]["featureFaceRedactionEnabled"] = "${FEATURE_FACE_REDACTION_ENABLED}";

  // Features > Case
  window["env"]["featureCaseEnabled"] = "${FEATURE_CASE_ENABLED}";
  window["env"]["caseFilterAssigneesDefault"] = "${CASE_FILTER_ASSIGNEES_DEFAULT}";

  // Features > Media
  window["env"]["featureMediaCreateCaseEnabled"] = "${FEATURE_MEDIA_CREATE_CASE_ENABLED}";
  window["env"]["featureMediaDescriptionEnabled"] = "${FEATURE_MEDIA_DESCRIPTION_ENABLED}";
  window["env"]["featureMediaFilterDateEnabled"] = "${FEATURE_MEDIA_FILTER_DATE_ENABLED}";
  window["env"]["featureMediaFilterSitesEnabled"] = "${FEATURE_MEDIA_FILTER_SITES_ENABLED}";
  window["env"]["featureMediaFilterGroupsEnabled"] = "${FEATURE_MEDIA_FILTER_GROUPS_ENABLED}";
  window["env"]["featureMediaFilterDevicesEnabled"] = "${FEATURE_MEDIA_FILTER_DEVICES_ENABLED}";
  window["env"]["featureMediaFilterObjectDetectionEnabled"] = "${FEATURE_MEDIA_FILTER_OBJECT_DETECTION_ENABLED}";
  window["env"]["featureMediaFilterStarEnabled"] = "${FEATURE_MEDIA_FILTER_STAR_ENABLED}";
  window["env"]["featureMediaFilterRegionEnabled"] = "${FEATURE_MEDIA_FILTER_REGION_ENABLED}";
  window["env"]["featureMediaFilterSortEnabled"] = "${FEATURE_MEDIA_FILTER_SORT_ENABLED}";
  window["env"]["featureMediaFilterCategoriesEnabled"] = "${FEATURE_MEDIA_FILTER_CATEGORIES_ENABLED}";
  window["env"]["featureMediaFilterMarkersEnabled"] = "${FEATURE_MEDIA_FILTER_MARKERS_ENABLED}";
  window["env"]["featureMediaFilterEventsEnabled"] = "${FEATURE_MEDIA_FILTER_EVENTS_ENABLED}";
  window["env"]["featureMediaFilterTagsEnabled"] = "${FEATURE_MEDIA_FILTER_TAGS_ENABLED}";
  window["env"]["featureMediaFilterDefaultView"] = "${FEATURE_MEDIA_FILTER_DEFAULT_VIEW}";

  // Liveview 
  window["env"]["featureLiveviewMaxStreams"] = "${FEATURE_LIVEVIEW_MAX_STREAMS}";
  window["env"]["featureLiveviewPaginationEnabled"] = "${FEATURE_LIVEVIEW_PAGINATION_ENABLED}";
  window["env"]["featureLiveviewEmptyByDefault"] = "${FEATURE_LIVEVIEW_EMPTY_BY_DEFAULT}";
  window["env"]["featureDefaultStreamMode"] = "${FEATURE_DEFAULT_STREAM_MODE}";

  // Features > Dark Mode
  window["env"]["featureDarkModeEnabled"] = "${FEATURE_DARK_MODE_ENABLED}";

  // Devices 
  window["env"]["featureDevicesHideAgent"] = "${FEATURE_DEVICES_HIDE_AGENT}";

  // Map
  window["env"]["mapTileUrlLight"] = "${MAP_TILE_URL_LIGHT}";
  window["env"]["mapTileUrlDark"] = "${MAP_TILE_URL_DARK}";
  window["env"]["mapAttribution"] = "${MAP_ATTRIBUTION}";

  // Chart
  window["env"]["colorChartSelectionFill"] = "${COLOR_CHART_SELECTION_FILL}";
  window["env"]["colorChartSelectionStroke"] = "${COLOR_CHART_SELECTION_STROKE}";
  window["env"]["colorChartGridStroke"] = "${COLOR_CHART_GRID_STROKE}";

})(this);
