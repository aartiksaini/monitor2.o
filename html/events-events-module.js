(window["webpackJsonp"] = window["webpackJsonp"] || []).push([["events-events-module"],{

/***/ "./node_modules/raw-loader/dist/cjs.js!./src/app/home/events/events.component.html":
/*!*****************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/home/events/events.component.html ***!
  \*****************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("<div class=\"latest-events\">\n\n  <Breadcrumb\n    icon=\"assignment\"\n    [level1]=\"config.latestEventsTitle === '' ? 'Latest events' : config.latestEventsTitle\"\n    level1link=\"\"\n    [level2]=\"config.latestEventsSubTitle === '' ? 'Overview of the latest recordings' : config.latestEventsSubTitle\"\n    activeLevel=\"1\"\n  ></Breadcrumb>\n\n  <InfoBox *ngIf=\"plan && plan.name === ''\"\n           type=\"info\"\n           text=\"Subscribe to a plan to connect one or more devices\"\n           [link]=\"['/subscription']\"></InfoBox>\n\n  <div class=\"control-bar\">\n    <div class=\"filtering\">\n      <SearchField [change]=\"searching\" placeholder=\"Search device...\"></SearchField>\n      <MultiSelect\n        [items]=\"sites\"\n        [selected]=\"selectedSites\"\n        [onChange]=\"onChangeSites\"\n        icon=\"sites\"\n        text=\"{{config.sitesName}}\"></MultiSelect>\n    </div>\n    <div class=\"sorting\">\n      <GridToggle [selected]=\"viewStyle\" [onChange]=\"onUpdateView\"></GridToggle>\n    </div>\n  </div>\n\n  <div class=\"loading-container\" *ngIf=\"(mediaLoading$ | async) && latestMediaFiltered.length === 0\">\n    <SpinnerComponent class=\"loading-spinner-large\"></SpinnerComponent>\n  </div>\n\n  <Placeholder *ngIf=\"!(mediaLoading$ | async) && latestMediaFiltered.length === 0 && !searchValue\" title=\"No latest events found\"\n               icon=\"camera\"\n               [description]=\"config.privateEdition ? 'You currently have no devices connected to your account' : 'You currently have no CCTV Agents connected to your Droptocloud EdgeVision account. Create a CCTV Agent and connect it to EdgeVision.'\"\n               [button]=\"config.privateEdition ? 'Connect a device' : 'Connect a CCTV Agent'\"\n               (click)=\"this.goToCameras()\"></Placeholder>\n\n  <Placeholder *ngIf=\"!(mediaLoading$ | async) && latestMediaFiltered.length === 0 && searchValue\" title=\"No devices found\"\n               icon=\"camera\"\n               description=\"No matches were found for '{{ searchValue }}'.\"></Placeholder>\n\n  <div class=\"grid-container {{ viewStyleClass }}\">\n    <Block *ngFor=\"let media of latestMediaFiltered\">\n\n      <BlockHeader>\n        <ButtonField action=\"camera\" [routerLink]=\"['/devices', media.deviceKey]\" type=\"outlined\"></ButtonField>\n        <h1 class=\"camera-name\">{{media.deviceName}}</h1>\n        <div *ngIf=\"media.atRuntimeMetadata?.videoUrl || media.atRuntimeMetadata?.thumbnailUrl\" class=\"activity-time\">\n          {{media.atRuntimeMetadata?.dateTime}}\n        </div>\n      </BlockHeader>\n\n      <BlockBody>\n        <div class=\"video-wrapper\" *ngIf=\"media.atRuntimeMetadata?.videoUrl || media.atRuntimeMetadata?.thumbnailUrl\">\n          <video-player\n            [media]=\"media\"\n            [playerOptions]=\"videoOptions(media)\"\n            [showDevice]=\"false\"\n            [showDuration]=\"false\"\n            [blockPlayerWhilePosterLoading]=\"true\"\n            [posterFit]=\"'contain'\"\n          ></video-player>\n        </div>\n        <div *ngIf=\"(!media.atRuntimeMetadata?.videoUrl || media.atRuntimeMetadata?.videoUrl === '') && (!media.atRuntimeMetadata?.thumbnailUrl || media.atRuntimeMetadata?.thumbnailUrl === '')\"  class=\"wrapper\">\n          <div class=\"stream offline\">\n            <section class=\"not-found\">\n              <div class=\"center\">\n                <h1>No media</h1>\n                <p>The device didn't uploaded any videos or images so far. Make sure it is properly configured.</p>\n                <ButtonField [routerLink]=\"['/devices']\" text=\"Manage Devices\" action=\"camera\"></ButtonField>\n              </div>\n            </section>\n          </div>\n        </div>\n      </BlockBody>\n\n    </Block>\n\n  </div><!-- .grid -->\n</div>\n");

/***/ }),

/***/ "./src/app/home/events/events.component.scss":
/*!***************************************************!*\
  !*** ./src/app/home/events/events.component.scss ***!
  \***************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("/*\n  Override SASS' handling of HSL(a) color functions, don't touch it and let CSS handle it itself.\n  This will enable the trick with variable alpha channels for CSS color variables (see below).\n*/\n/*\n  Function for defining (not only) vertical rhythm by multiplies of 12px\n    Examples:\n    width: size(2); (equals to \"width: 24px;\")\n    line-height: size(3); (equals to \"line-height: 36px;\")\n*/\n/*\n  Responsivity mixin for custom min-width styles\n    Examples:\n    @include break-from(450px) { ... }\n*/\n/*\n  Shared loading shimmer.\n  Keep size/radius/background-color in components so they can override per-use.\n*/\n:root {\n  /*\n    Usage:\n    - regular colors: \"color: var(--hub);\"\n    - transparent colors: \"color: hsla(var(--hub-hsl), 0.3);\" (mind the \"-hsl\" suffix in variable)\n  */\n  --hub: #84569f;\n  --hub-hsl: 278, 30%, 48%;\n  --hub-darker: hsl(278, 34%, 31%);\n  --hub-darker-hsl: 278, 34%, 31%;\n  --hub-transparent: hsla(278, 30%, 48%, 0.5);\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --enterprise: hsl(162, 24%, 38%);\n  --enterprise-hsl: 162, 24%, 38%;\n  --enterprise-darker: hsl(162, 26%, 26%);\n  --enterprise-darker-hsl: 162, 26%, 26%;\n  --vault: hsl(229, 25%, 45%);\n  --vault-hsl: 229, 25%, 45%;\n  --vault-darker: hsl(230, 28%, 31%);\n  --vault-darker-hsl: 230, 28%, 31%;\n  --secondary: hsl(0, 3%, 41%);\n  --secondary-hsl: 0, 3%, 41%;\n  --secondary-darker: hsl(0, 3%, 48%);\n  --secondary-darker-hsl: 0, 3%, 48%;\n  --text: hsl(0, 3%, 15%);\n  --text-hsl: 0, 3%, 15%;\n  --text-muted: hsl(0, 3%, 41%);\n  --text-muted-hsl: 0, 3%, 41%;\n  --text-light: hsl(0, 5%, 63%);\n  --text-light-hsl: 0, 5%, 63%;\n  --text-darker: hsl(0, 3%, 0%);\n  --card: hsl(0, 0%, 100%);\n  --card-hsl: 0, 0%, 100%;\n  --card-muted: hsl(0, 0%, 98%);\n  --card-muted-hsl: 0, 0%, 98%;\n  --card-transparent: hsla(0, 0%, 100%, 0.91);\n  --info: hsl(205, 74%, 53%);\n  --info-hsl: 205, 74%, 53%;\n  --info-darker: hsl(205, 71%, 41%);\n  --info-darker-hsl: 205, 71%, 41%;\n  --success: hsl(131, 31%, 52%);\n  --success-light: hsl(131, 100%, 90%);\n  --success-hsl: 131, 31%, 52%;\n  --success-darker: hsl(130, 35%, 39%);\n  --success-darker-hsl: 130, 35%, 39%;\n  --warning: hsl(47, 86%, 47%);\n  --warning-hsl: 47, 86%, 47%;\n  --alert: hsl(2, 58%, 48%);\n  --alert-darker: hsl(2, 63%, 36%);\n  --alert-darker-hsl: 2, 63%, 36%;\n  --alert-hsl: 2, 58%, 48%;\n  --gold: hsl(51, 100%, 48%);\n  --gold-darker: hsl(51, 100%, 36%);\n  --gold-darker-hsl: 51, 100%, 36%;\n  --gold-hsl: 51, 100%, 48%;\n  --bg: hsl(0, 5%, 93%);\n  --bg-hsl: 0, 5%, 93%;\n  --bg-muted: hsl(0, 4%, 89%);\n  --bg-muted-hsl: 0, 4%, 89%;\n  --bg-white: hsl(0, 0%, 100%);\n  --bg-white-hsl: 0, 0%, 100%;\n  --bg-active: hsla(0, 0%, 0%, 0.1);\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, #b255b4 58.33%, var(--oss) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, #b255b4 100%);\n  --border-gradient: linear-gradient(90deg, hsla(278, 30%, 48%, 1) 0%, rgb(241, 48, 41) 100%);\n  --device-active: hsla(131, 31%, 52%, 1);\n  --device-inactive: hsla(0, 3%, 41%, 1);\n  --device-idle: hsla(47, 86%, 47%, 1);\n  --device-motion: hsla(2, 58%, 48%, 1);\n  --marker: hsla(47, 86%, 47%, 1);\n  --link: var(--hub);\n  --media-controls: hsla(0, 0%, 100%, 1);\n  --media-controls-bg: hsla(0, 0%, 0%, 1);\n  --media-controls-bg-light: hsla(0, 0%, 0%, 0.7);\n  --media-bar-progress: hsla(0, 0%, 100%, 0.5);\n  --media-bar-hover: hsla(0, 0%, 100%, 0.8);\n  --media-bar-detection: hsla(278, 30%, 48%, 1);\n  --media-bar-detection-highlight: hsla(47, 86%, 47%, 1);\n  --radius: 4px;\n  --main-content-gutter: 24px;\n  --grid-columns: 1fr;\n}\n:root .game2reel {\n  --hub: hsl(49 100% 50%);\n  --hub-hsl: 49 100% 50%;\n  --hub-darker: hsl(49, 100%, 40%);\n  --hub-darker-hsl: 49, 100%, 40%;\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n}\n:root .wdc {\n  --hub: hsl(0 0% 50%);\n  --hub-hsl: 0 0% 50%;\n  --hub-darker: hsl(0, 0%, 0%);\n  --hub-darker-hsl: 0, 0%, 0%;\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n}\n@media only screen and (min-width: 769px) {\n  :root {\n    --main-content-gutter: 36px;\n  }\n}\n@media only screen and (min-width: 1216px) {\n  :root {\n    --main-content-gutter: 48px;\n  }\n}\nbody.dark-theme {\n  --text: hsl(0, 0%, 90%);\n  --text-hsl: 0, 0%, 90%;\n  --text-muted: hsl(0, 0%, 70%);\n  --text-muted-hsl: 0, 0%, 70%;\n  --text-light: hsl(0, 0%, 55%);\n  --text-light-hsl: 0, 0%, 55%;\n  --text-darker: hsl(0, 0%, 100%);\n  --card: hsl(0, 0%, 18%);\n  --card-hsl: 0, 0%, 18%;\n  --card-muted: hsl(0, 0%, 15%);\n  --card-muted-hsl: 0, 0%, 15%;\n  --card-transparent: hsla(0, 0%, 18%, 0.91);\n  --bg: hsl(0, 0%, 10%);\n  --bg-hsl: 0, 0%, 10%;\n  --bg-muted: hsl(0, 0%, 20%);\n  --bg-muted-hsl: 0, 0%, 20%;\n  --bg-white: hsl(0, 0%, 15%);\n  --bg-white-hsl: 0, 0%, 15%;\n  --bg-active: hsla(0, 0%, 100%, 0.1);\n  --link: hsl(0, 0%, 100%);\n}\nbody, .sidebar-panel, .block, .card, nav, header, .mat-card, .mat-dialog-container {\n  transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease;\n}\n/*\n  Usage:\n  @extend %box-shadow;\n*/\n.latest-events InfoBox {\n  margin-bottom: 24px;\n  display: grid;\n}\n.latest-events BlockHeader ButtonField {\n  flex: 0 0 48px;\n  margin: 0 12px 0 -12px;\n}\n.latest-events BlockHeader h1 {\n  flex: 1;\n  min-width: 0;\n  padding-right: 12px;\n  line-height: 24px;\n  margin: 0;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.latest-events BlockHeader .activity-time {\n  flex: 0 0 80px;\n  font-size: 13px;\n  text-align: right;\n  padding-right: 12px;\n}\n@media only screen and (min-width: 1216px) {\n  .latest-events BlockHeader .activity-time {\n    flex: 0 0 170px;\n    font-size: 15px;\n  }\n}\n@media only screen and (min-width: 1216px) {\n  .latest-events .--three-columns .activity-time,\n.latest-events .--four-columns .activity-time {\n    display: none;\n  }\n}\n.latest-events .stream {\n  display: flex;\n  position: relative;\n  top: 0;\n  bottom: 0;\n  left: 0;\n  right: 0;\n  z-index: 1;\n}\n.latest-events .stream.offline section.not-found {\n  margin: 36px 12px;\n  display: flex;\n  padding: 24px;\n}\n@media only screen and (min-width: 1216px) {\n  .latest-events .stream.offline section.not-found {\n    padding: 12px 12px;\n  }\n}\n@media only screen and (min-width: 1408px) {\n  .latest-events .stream.offline section.not-found {\n    padding: 36px;\n    display: table;\n    position: relative;\n  }\n}\n.latest-events .stream.offline section.not-found .center {\n  margin: auto;\n}\n.latest-events .video-wrapper {\n  position: relative;\n  width: 100%;\n  padding-bottom: 56.25%;\n  background: var(--card);\n}\n.latest-events .video-wrapper video-player {\n  position: absolute;\n  inset: 0;\n  width: 100%;\n  height: 100%;\n  border: 0;\n  outline: none;\n  box-shadow: none;\n}\n.latest-events .video-wrapper video-player video {\n  -o-object-fit: contain;\n     object-fit: contain;\n}\n.latest-events .video-wrapper ::ng-deep .video-js,\n.latest-events .video-wrapper ::ng-deep .video-js:focus,\n.latest-events .video-wrapper ::ng-deep .video-js:focus-visible,\n.latest-events .video-wrapper ::ng-deep .vjs-tech,\n.latest-events .video-wrapper ::ng-deep .vjs-tech:focus,\n.latest-events .video-wrapper ::ng-deep .vjs-tech:focus-visible {\n  border: 0 !important;\n  outline: none !important;\n  box-shadow: none !important;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi9hcHAva2VyYmVyb3Mubmcvc3JjL3Njc3MvX2FwcC52YXJpYWJsZXMuc2NzcyIsInNyYy9hcHAvaG9tZS9ldmVudHMvZXZlbnRzLmNvbXBvbmVudC5zY3NzIiwiL2FwcC9rZXJiZXJvcy5uZy9zcmMvYXBwL2hvbWUvZXZlbnRzL2V2ZW50cy5jb21wb25lbnQuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFHQTs7O0NBQUE7QUFNQTs7Ozs7Q0FBQTtBQTZDQTs7OztDQUFBO0FBU0E7OztDQUFBO0FBMkJBO0VBR0U7Ozs7R0FBQTtFQU9BLGNBQUE7RUFDQSx3QkFBQTtFQUNBLGdDQUFBO0VBQ0EsK0JBQUE7RUFDQSwyQ0FBQTtFQUNBLHVCQUFBO0VBQ0Esc0JBQUE7RUFDQSw4QkFBQTtFQUNBLDZCQUFBO0VBRUEsZ0NBQUE7RUFDQSwrQkFBQTtFQUNBLHVDQUFBO0VBQ0Esc0NBQUE7RUFDQSwyQkFBQTtFQUNBLDBCQUFBO0VBQ0Esa0NBQUE7RUFDQSxpQ0FBQTtFQUVBLDRCQUFBO0VBQ0EsMkJBQUE7RUFDQSxtQ0FBQTtFQUNBLGtDQUFBO0VBRUEsdUJBQUE7RUFDQSxzQkFBQTtFQUNBLDZCQUFBO0VBQ0EsNEJBQUE7RUFDQSw2QkFBQTtFQUNBLDRCQUFBO0VBQ0EsNkJBQUE7RUFFQSx3QkFBQTtFQUNBLHVCQUFBO0VBQ0EsNkJBQUE7RUFDQSw0QkFBQTtFQUNBLDJDQUFBO0VBRUEsMEJBQUE7RUFDQSx5QkFBQTtFQUNBLGlDQUFBO0VBQ0EsZ0NBQUE7RUFDQSw2QkFBQTtFQUNBLG9DQUFBO0VBQ0EsNEJBQUE7RUFDQSxvQ0FBQTtFQUNBLG1DQUFBO0VBQ0EsNEJBQUE7RUFDQSwyQkFBQTtFQUNBLHlCQUFBO0VBQ0EsZ0NBQUE7RUFDQSwrQkFBQTtFQUNBLHdCQUFBO0VBQ0EsMEJBQUE7RUFDQSxpQ0FBQTtFQUNBLGdDQUFBO0VBQ0EseUJBQUE7RUFFQSxxQkFBQTtFQUNBLG9CQUFBO0VBQ0EsMkJBQUE7RUFDQSwwQkFBQTtFQUNBLDRCQUFBO0VBQ0EsMkJBQUE7RUFDQSxpQ0FBQTtFQUVBLHdGQUFBO0VBQ0EsNEVBQUE7RUFFQSwyRkFBQTtFQUVBLHVDQUFBO0VBQ0Esc0NBQUE7RUFDQSxvQ0FBQTtFQUNBLHFDQUFBO0VBRUEsK0JBQUE7RUFFQSxrQkFBQTtFQUVBLHNDQUFBO0VBQ0EsdUNBQUE7RUFDQSwrQ0FBQTtFQUNBLDRDQUFBO0VBQ0EseUNBQUE7RUFDQSw2Q0FBQTtFQUNBLHNEQUFBO0VBbUNBLGFBQUE7RUFFQSwyQkFBQTtFQVFBLG1CQUFBO0FDaElGO0FEc0ZFO0VBQ0UsdUJBQUE7RUFDQSxzQkFBQTtFQUNBLGdDQUFBO0VBQ0EsK0JBQUE7RUFDQSx1QkFBQTtFQUNBLHNCQUFBO0VBQ0EsOEJBQUE7RUFDQSw2QkFBQTtFQUVBLCtFQUFBO0VBQ0Esc0ZBQUE7QUNyRko7QUR3RkU7RUFDRSxvQkFBQTtFQUNBLG1CQUFBO0VBQ0EsNEJBQUE7RUFDQSwyQkFBQTtFQUNBLHVCQUFBO0VBQ0Esc0JBQUE7RUFDQSw4QkFBQTtFQUNBLDZCQUFBO0VBRUEsK0VBQUE7RUFDQSxzRkFBQTtBQ3ZGSjtBRDVGSTtFQXVESjtJQXVJSSwyQkFBQTtFQzlGRjtBQUNGO0FEM0ZJO0VBaURKO0lBMElJLDJCQUFBO0VDNUZGO0FBQ0Y7QURvR0E7RUFDRSx1QkFBQTtFQUNBLHNCQUFBO0VBQ0EsNkJBQUE7RUFDQSw0QkFBQTtFQUNBLDZCQUFBO0VBQ0EsNEJBQUE7RUFDQSwrQkFBQTtFQUVBLHVCQUFBO0VBQ0Esc0JBQUE7RUFDQSw2QkFBQTtFQUNBLDRCQUFBO0VBQ0EsMENBQUE7RUFFQSxxQkFBQTtFQUNBLG9CQUFBO0VBQ0EsMkJBQUE7RUFDQSwwQkFBQTtFQUNBLDJCQUFBO0VBQ0EsMEJBQUE7RUFDQSxtQ0FBQTtFQUVBLHdCQUFBO0FDcEdGO0FEd0dBO0VBQ0UsK0VBQUE7QUNyR0Y7QUQwR0E7OztDQUFBO0FFMVFFO0VBQ0UsbUJBQUE7RUFDQSxhQUFBO0FEdUtKO0FDbktJO0VBQ0UsY0FBQTtFQUNBLHNCQUFBO0FEcUtOO0FDbktJO0VBQ0UsT0FBQTtFQUNBLFlBQUE7RUFDQSxtQkFBQTtFQUNBLGlCQUFBO0VBQ0EsU0FBQTtFQUNBLG1CQUFBO0VBQ0EsZ0JBQUE7RUFDQSx1QkFBQTtBRHFLTjtBQ25LSTtFQUNFLGNBQUE7RUFDQSxlQUFBO0VBQ0EsaUJBQUE7RUFDQSxtQkFBQTtBRHFLTjtBRHhKSTtFRWpCQTtJQUtzQixlQUFBO0lBQWlCLGVBQUE7RUR5S3pDO0FBQ0Y7QUQ5Skk7RUVSRjs7SUFFc0IsYUFBQTtFRHlLdEI7QUFDRjtBQ3ZLRTtFQUNFLGFBQUE7RUFDQSxrQkFBQTtFQUFvQixNQUFBO0VBQVEsU0FBQTtFQUFXLE9BQUE7RUFBUyxRQUFBO0VBQ2hELFVBQUE7QUQ2S0o7QUMxS007RUFDRSxpQkFBQTtFQUNBLGFBQUE7RUFDQSxhQUFBO0FENEtSO0FEbExJO0VFR0U7SUFJc0Isa0JBQUE7RUQrSzFCO0FBQ0Y7QURwTEk7RUVBRTtJQU1JLGFBQUE7SUFDQSxjQUFBO0lBQ0Esa0JBQUE7RURrTFI7QUFDRjtBQ2pMUTtFQUFVLFlBQUE7QURvTGxCO0FDL0tFO0VBQ0Usa0JBQUE7RUFDQSxXQUFBO0VBQ0Esc0JBQUE7RUFDQSx1QkFBQTtBRGlMSjtBQzlLRTtFQUNFLGtCQUFBO0VBQ0EsUUFBQTtFQUNBLFdBQUE7RUFDQSxZQUFBO0VBQ0EsU0FBQTtFQUNBLGFBQUE7RUFDQSxnQkFBQTtBRGdMSjtBQzlLSTtFQUNFLHNCQUFBO0tBQUEsbUJBQUE7QURnTE47QUM1S0U7Ozs7OztFQU1FLG9CQUFBO0VBQ0Esd0JBQUE7RUFDQSwyQkFBQTtBRDhLSiIsImZpbGUiOiJzcmMvYXBwL2hvbWUvZXZlbnRzL2V2ZW50cy5jb21wb25lbnQuc2NzcyIsInNvdXJjZXNDb250ZW50IjpbIlxuLy8gPT09PT09PT09PSBGVU5DVElPTlMgJiBNSVhJTlMgPT09PT09PT09PSAvL1xuXG4vKlxuICBPdmVycmlkZSBTQVNTJyBoYW5kbGluZyBvZiBIU0woYSkgY29sb3IgZnVuY3Rpb25zLCBkb24ndCB0b3VjaCBpdCBhbmQgbGV0IENTUyBoYW5kbGUgaXQgaXRzZWxmLlxuICBUaGlzIHdpbGwgZW5hYmxlIHRoZSB0cmljayB3aXRoIHZhcmlhYmxlIGFscGhhIGNoYW5uZWxzIGZvciBDU1MgY29sb3IgdmFyaWFibGVzIChzZWUgYmVsb3cpLlxuKi9cbkBmdW5jdGlvbiBoc2xhKCRhcmdzLi4uKSB7IEByZXR1cm4gI3snaHNsYSgjeyRhcmdzfSknfTsgfVxuXG4vKlxuICBGdW5jdGlvbiBmb3IgZGVmaW5pbmcgKG5vdCBvbmx5KSB2ZXJ0aWNhbCByaHl0aG0gYnkgbXVsdGlwbGllcyBvZiAxMnB4XG4gICAgRXhhbXBsZXM6XG4gICAgd2lkdGg6IHNpemUoMik7IChlcXVhbHMgdG8gXCJ3aWR0aDogMjRweDtcIilcbiAgICBsaW5lLWhlaWdodDogc2l6ZSgzKTsgKGVxdWFscyB0byBcImxpbmUtaGVpZ2h0OiAzNnB4O1wiKVxuKi9cbkBmdW5jdGlvbiBzaXplKCRtdWx0aXBsaWVyKSB7XG4gIEByZXR1cm4gJG11bHRpcGxpZXIgKiAxMnB4O1xufVxuXG4vLyBCdWxtYSBicmVha3BvaW50c1xuJGdhcDogMzJweDtcbiRtb2JpbGU6IDQ4MHB4O1xuJHRhYmxldDogNzY5cHg7XG4kZGVza3RvcDpcdDk2MHB4ICsgKDIgKiAkZ2FwKTtcbiR3aWRlc2NyZWVuOlx0MTE1MnB4ICsgKDIgKiAkZ2FwKTtcbiRmdWxsaGQ6IDEzNDRweCArICgyICogJGdhcCk7XG4kc3VwZXJ3aWRlOiAxOTIwcHggKyAoMiAqICRnYXApO1xuJHVsdHJhd2lkZTogMjQwMHB4ICsgKDIgKiAkZ2FwKTtcblxuLy8gUmVzcG9uc2l2ZSBtaXhpbiAoQnVsbWEncylcbkBtaXhpbiBicmVhaygkbWVkaWEpIHtcbiAgQGlmICRtZWRpYSA9PSBtIHtcbiAgICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICRtb2JpbGUpIHsgQGNvbnRlbnQ7IH1cbiAgfVxuICBAZWxzZSBpZiAkbWVkaWEgPT0gdCB7XG4gICAgQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAkdGFibGV0KSB7IEBjb250ZW50OyB9XG4gIH1cbiAgQGVsc2UgaWYgJG1lZGlhID09IGQge1xuICAgIEBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogJGRlc2t0b3ApIHsgQGNvbnRlbnQ7IH1cbiAgfVxuICBAZWxzZSBpZiAkbWVkaWEgPT0gdyB7XG4gICAgQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAkd2lkZXNjcmVlbikgeyBAY29udGVudDsgfVxuICB9XG4gIEBlbHNlIGlmICRtZWRpYSA9PSBmIHtcbiAgICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICRmdWxsaGQpIHsgQGNvbnRlbnQ7IH1cbiAgfVxuICBAZWxzZSBpZiAkbWVkaWEgPT0gcyB7XG4gICAgQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAkc3VwZXJ3aWRlKSB7IEBjb250ZW50OyB9XG4gIH1cbiAgQGVsc2UgaWYgJG1lZGlhID09IHUge1xuICAgIEBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogJHVsdHJhd2lkZSkgeyBAY29udGVudDsgfVxuICB9XG59XG5cbi8qXG4gIFJlc3BvbnNpdml0eSBtaXhpbiBmb3IgY3VzdG9tIG1pbi13aWR0aCBzdHlsZXNcbiAgICBFeGFtcGxlczpcbiAgICBAaW5jbHVkZSBicmVhay1mcm9tKDQ1MHB4KSB7IC4uLiB9XG4qL1xuQG1peGluIGJyZWFrLWZyb20oJHNpemUpIHtcbiAgQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAkc2l6ZSkgeyBAY29udGVudDsgfVxufVxuXG4vKlxuICBTaGFyZWQgbG9hZGluZyBzaGltbWVyLlxuICBLZWVwIHNpemUvcmFkaXVzL2JhY2tncm91bmQtY29sb3IgaW4gY29tcG9uZW50cyBzbyB0aGV5IGNhbiBvdmVycmlkZSBwZXItdXNlLlxuKi9cbkBtaXhpbiBsb2FkaW5nLXNoaW1tZXIoXG4gICRkdXJhdGlvbjogMnMsXG4gICR0aW1pbmc6IGVhc2UtaW4tb3V0LFxuICAkYW5nbGU6IDkwZGVnLFxuICAkc3RhcnQ6IGhzbGEodmFyKC0tY2FyZC1oc2wpLCAwLjgyKSxcbiAgJG1pZGRsZTogaHNsYSh2YXIoLS10ZXh0LWxpZ2h0LWhzbCksIDAuMTIpLFxuICAkZW5kOiBoc2xhKHZhcigtLWNhcmQtaHNsKSwgMC44MiksXG4gICRiYWNrZ3JvdW5kLXNpemU6IDIwMCUgMTAwJVxuKSB7XG4gIGJhY2tncm91bmQtaW1hZ2U6IGxpbmVhci1ncmFkaWVudChcbiAgICAkYW5nbGUsXG4gICAgJHN0YXJ0IDAlLFxuICAgICRtaWRkbGUgNTAlLFxuICAgICRlbmQgMTAwJVxuICApO1xuICBiYWNrZ3JvdW5kLXNpemU6ICRiYWNrZ3JvdW5kLXNpemU7XG4gIGFuaW1hdGlvbjogbG9hZGluZy1hbmltYXRpb24gJGR1cmF0aW9uICR0aW1pbmcgaW5maW5pdGU7XG4gIHdpbGwtY2hhbmdlOiBiYWNrZ3JvdW5kLXBvc2l0aW9uO1xufVxuXG5cbi8vID09PT09PT09PT0gVkFSSUFCTEVTID09PT09PT09PT0gLy9cblxuOnJvb3Qge1xuXG4gIC8vIC0tLS0tLS0tLS0gQ09MT1JTIC0tLS0tLS0tLS0gLy9cbiAgLypcbiAgICBVc2FnZTpcbiAgICAtIHJlZ3VsYXIgY29sb3JzOiBcImNvbG9yOiB2YXIoLS1odWIpO1wiXG4gICAgLSB0cmFuc3BhcmVudCBjb2xvcnM6IFwiY29sb3I6IGhzbGEodmFyKC0taHViLWhzbCksIDAuMyk7XCIgKG1pbmQgdGhlIFwiLWhzbFwiIHN1ZmZpeCBpbiB2YXJpYWJsZSlcbiAgKi9cblxuICAvLyBIVUJcbiAgLS1odWI6ICM4NDU2OWY7XG4gIC0taHViLWhzbDogMjc4LCAzMCUsIDQ4JTtcbiAgLS1odWItZGFya2VyOiBoc2woMjc4LCAzNCUsIDMxJSk7XG4gIC0taHViLWRhcmtlci1oc2w6IDI3OCwgMzQlLCAzMSU7XG4gIC0taHViLXRyYW5zcGFyZW50OiBoc2xhKDI3OCwgMzAlLCA0OCUsIDAuNSk7XG4gIC0tb3NzOiBoc2woMiwgNDglLCAzOSUpO1xuICAtLW9zcy1oc2w6IDIsIDQ4JSwgMzklO1xuICAtLW9zcy1kYXJrZXI6IGhzbCgyLCA1MiUsIDI1JSk7XG4gIC0tb3NzLWRhcmtlci1oc2w6IDIsIDUyJSwgMjUlO1xuXG4gIC0tZW50ZXJwcmlzZTogaHNsKDE2MiwgMjQlLCAzOCUpO1xuICAtLWVudGVycHJpc2UtaHNsOiAxNjIsIDI0JSwgMzglO1xuICAtLWVudGVycHJpc2UtZGFya2VyOiBoc2woMTYyLCAyNiUsIDI2JSk7XG4gIC0tZW50ZXJwcmlzZS1kYXJrZXItaHNsOiAxNjIsIDI2JSwgMjYlO1xuICAtLXZhdWx0OiBoc2woMjI5LCAyNSUsIDQ1JSk7XG4gIC0tdmF1bHQtaHNsOiAyMjksIDI1JSwgNDUlO1xuICAtLXZhdWx0LWRhcmtlcjogaHNsKDIzMCwgMjglLCAzMSUpO1xuICAtLXZhdWx0LWRhcmtlci1oc2w6IDIzMCwgMjglLCAzMSU7XG5cbiAgLS1zZWNvbmRhcnk6IGhzbCgwLCAzJSwgNDElKTtcbiAgLS1zZWNvbmRhcnktaHNsOiAwLCAzJSwgNDElO1xuICAtLXNlY29uZGFyeS1kYXJrZXI6IGhzbCgwLCAzJSwgNDglKTtcbiAgLS1zZWNvbmRhcnktZGFya2VyLWhzbDogMCwgMyUsIDQ4JTtcblxuICAtLXRleHQ6IGhzbCgwLCAzJSwgMTUlKTtcbiAgLS10ZXh0LWhzbDogMCwgMyUsIDE1JTtcbiAgLS10ZXh0LW11dGVkOiBoc2woMCwgMyUsIDQxJSk7XG4gIC0tdGV4dC1tdXRlZC1oc2w6IDAsIDMlLCA0MSU7XG4gIC0tdGV4dC1saWdodDogaHNsKDAsIDUlLCA2MyUpO1xuICAtLXRleHQtbGlnaHQtaHNsOiAwLCA1JSwgNjMlO1xuICAtLXRleHQtZGFya2VyOiBoc2woMCwgMyUsIDAlKTtcblxuICAtLWNhcmQ6IGhzbCgwLCAwJSwgMTAwJSk7XG4gIC0tY2FyZC1oc2w6IDAsIDAlLCAxMDAlO1xuICAtLWNhcmQtbXV0ZWQ6IGhzbCgwLCAwJSwgOTglKTtcbiAgLS1jYXJkLW11dGVkLWhzbDogMCwgMCUsIDk4JTtcbiAgLS1jYXJkLXRyYW5zcGFyZW50OiBoc2xhKDAsIDAlLCAxMDAlLCAwLjkxKTtcblxuICAtLWluZm86IGhzbCgyMDUsIDc0JSwgNTMlKTtcbiAgLS1pbmZvLWhzbDogMjA1LCA3NCUsIDUzJTtcbiAgLS1pbmZvLWRhcmtlcjogaHNsKDIwNSwgNzElLCA0MSUpO1xuICAtLWluZm8tZGFya2VyLWhzbDogMjA1LCA3MSUsIDQxJTtcbiAgLS1zdWNjZXNzOiBoc2woMTMxLCAzMSUsIDUyJSk7XG4gIC0tc3VjY2Vzcy1saWdodDogaHNsKDEzMSwgMTAwJSwgOTAlKTtcbiAgLS1zdWNjZXNzLWhzbDogMTMxLCAzMSUsIDUyJTtcbiAgLS1zdWNjZXNzLWRhcmtlcjogaHNsKDEzMCwgMzUlLCAzOSUpO1xuICAtLXN1Y2Nlc3MtZGFya2VyLWhzbDogMTMwLCAzNSUsIDM5JTtcbiAgLS13YXJuaW5nOiBoc2woNDcsIDg2JSwgNDclKTtcbiAgLS13YXJuaW5nLWhzbDogNDcsIDg2JSwgNDclO1xuICAtLWFsZXJ0OiBoc2woMiwgNTglLCA0OCUpO1xuICAtLWFsZXJ0LWRhcmtlcjogaHNsKDIsIDYzJSwgMzYlKTtcbiAgLS1hbGVydC1kYXJrZXItaHNsOiAyLCA2MyUsIDM2JTtcbiAgLS1hbGVydC1oc2w6IDIsIDU4JSwgNDglO1xuICAtLWdvbGQ6IGhzbCg1MSwgMTAwJSwgNDglKTtcbiAgLS1nb2xkLWRhcmtlcjogaHNsKDUxLCAxMDAlLCAzNiUpO1xuICAtLWdvbGQtZGFya2VyLWhzbDogNTEsIDEwMCUsIDM2JTtcbiAgLS1nb2xkLWhzbDogNTEsIDEwMCUsIDQ4JTtcblxuICAtLWJnOiBoc2woMCwgNSUsIDkzJSk7XG4gIC0tYmctaHNsOiAwLCA1JSwgOTMlO1xuICAtLWJnLW11dGVkOiBoc2woMCwgNCUsIDg5JSk7XG4gIC0tYmctbXV0ZWQtaHNsOiAwLCA0JSwgODklO1xuICAtLWJnLXdoaXRlOiBoc2woMCwgMCUsIDEwMCUpO1xuICAtLWJnLXdoaXRlLWhzbDogMCwgMCUsIDEwMCU7XG4gIC0tYmctYWN0aXZlOiBoc2xhKDAsIDAlLCAwJSwgMC4xKTtcblxuICAtLXVwcGVyLWdyYWRpZW50OiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsICNiMjU1YjQgNTguMzMlLCB2YXIoLS1vc3MpIDEwMCUpO1xuICAtLXVwcGVyLWdyYWRpZW50LW1vYmlsZTogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCAjYjI1NWI0IDEwMCUpO1xuXG4gIC0tYm9yZGVyLWdyYWRpZW50OiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIGhzbGEoMjc4LCAzMCUsIDQ4JSwgMSkgMCUsIHJnYigyNDEsIDQ4LCA0MSkgMTAwJSk7XG5cbiAgLS1kZXZpY2UtYWN0aXZlOiBoc2xhKDEzMSwgMzElLCA1MiUsIDEpO1xuICAtLWRldmljZS1pbmFjdGl2ZTogaHNsYSgwLCAzJSwgNDElLCAxKTtcbiAgLS1kZXZpY2UtaWRsZTogaHNsYSg0NywgODYlLCA0NyUsIDEpO1xuICAtLWRldmljZS1tb3Rpb246IGhzbGEoMiwgNTglLCA0OCUsIDEpO1xuXG4gIC0tbWFya2VyOiBoc2xhKDQ3LCA4NiUsIDQ3JSwgMSk7XG5cbiAgLS1saW5rOiB2YXIoLS1odWIpO1xuXG4gIC0tbWVkaWEtY29udHJvbHM6IGhzbGEoMCwgMCUsIDEwMCUsIDEpO1xuICAtLW1lZGlhLWNvbnRyb2xzLWJnOiBoc2xhKDAsIDAlLCAwJSwgMSk7XG4gIC0tbWVkaWEtY29udHJvbHMtYmctbGlnaHQ6IGhzbGEoMCwgMCUsIDAlLCAwLjcpO1xuICAtLW1lZGlhLWJhci1wcm9ncmVzczogaHNsYSgwLCAwJSwgMTAwJSwgMC41KTtcbiAgLS1tZWRpYS1iYXItaG92ZXI6IGhzbGEoMCwgMCUsIDEwMCUsIDAuOCk7XG4gIC0tbWVkaWEtYmFyLWRldGVjdGlvbjogaHNsYSgyNzgsIDMwJSwgNDglLCAxKTtcbiAgLS1tZWRpYS1iYXItZGV0ZWN0aW9uLWhpZ2hsaWdodDogaHNsYSg0NywgODYlLCA0NyUsIDEpO1xuXG4gIC8vIEdBTUUyUkVFTFxuICAuZ2FtZTJyZWVsIHtcbiAgICAtLWh1YjogaHNsKDQ5IDEwMCUgNTAlKTtcbiAgICAtLWh1Yi1oc2w6IDQ5IDEwMCUgNTAlO1xuICAgIC0taHViLWRhcmtlcjogaHNsKDQ5LCAxMDAlLCA0MCUpO1xuICAgIC0taHViLWRhcmtlci1oc2w6IDQ5LCAxMDAlLCA0MCU7XG4gICAgLS1vc3M6IGhzbCgyLCA0OCUsIDM5JSk7XG4gICAgLS1vc3MtaHNsOiAyLCA0OCUsIDM5JTtcbiAgICAtLW9zcy1kYXJrZXI6IGhzbCgyLCA1MiUsIDI1JSk7XG4gICAgLS1vc3MtZGFya2VyLWhzbDogMiwgNTIlLCAyNSU7XG5cbiAgICAtLXVwcGVyLWdyYWRpZW50OiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsIHZhcigtLWh1Yi1kYXJrZXIpIDEwMCUpO1xuICAgIC0tdXBwZXItZ3JhZGllbnQtbW9iaWxlOiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsIHZhcigtLWh1Yi1kYXJrZXIpIDEwMCUpO1xuICB9XG5cbiAgLndkYyB7XG4gICAgLS1odWI6IGhzbCgwIDAlIDUwJSk7XG4gICAgLS1odWItaHNsOiAwIDAlIDUwJTtcbiAgICAtLWh1Yi1kYXJrZXI6IGhzbCgwLCAwJSwgMCUpO1xuICAgIC0taHViLWRhcmtlci1oc2w6IDAsIDAlLCAwJTtcbiAgICAtLW9zczogaHNsKDIsIDQ4JSwgMzklKTtcbiAgICAtLW9zcy1oc2w6IDIsIDQ4JSwgMzklO1xuICAgIC0tb3NzLWRhcmtlcjogaHNsKDIsIDUyJSwgMjUlKTtcbiAgICAtLW9zcy1kYXJrZXItaHNsOiAyLCA1MiUsIDI1JTtcblxuICAgIC0tdXBwZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG4gICAgLS11cHBlci1ncmFkaWVudC1tb2JpbGU6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG4gIH1cblxuXG5cbiAgLy8gLS0tLS0tLS0tLSBVSSAtLS0tLS0tLS0tIC8vXG5cbiAgLS1yYWRpdXM6IDRweDtcblxuICAtLW1haW4tY29udGVudC1ndXR0ZXI6IDI0cHg7IC8vIG1hcmdpbnMgYmV0d2VlbiBtYWluIGNvbnRlbnQgYW5kIHNpZGViYXIvdmlld3BvcnRcbiAgQGluY2x1ZGUgYnJlYWsodCkge1xuICAgIC0tbWFpbi1jb250ZW50LWd1dHRlcjogMzZweDtcbiAgfVxuICBAaW5jbHVkZSBicmVhayh3KSB7XG4gICAgLS1tYWluLWNvbnRlbnQtZ3V0dGVyOiA0OHB4O1xuICB9XG5cbiAgLS1ncmlkLWNvbHVtbnM6IDFmcjtcblxufVxuXG4vLyA9PT09PT09PT09IERBUksgVEhFTUUgPT09PT09PT09PSAvL1xuXG5ib2R5LmRhcmstdGhlbWUge1xuICAtLXRleHQ6IGhzbCgwLCAwJSwgOTAlKTtcbiAgLS10ZXh0LWhzbDogMCwgMCUsIDkwJTtcbiAgLS10ZXh0LW11dGVkOiBoc2woMCwgMCUsIDcwJSk7XG4gIC0tdGV4dC1tdXRlZC1oc2w6IDAsIDAlLCA3MCU7XG4gIC0tdGV4dC1saWdodDogaHNsKDAsIDAlLCA1NSUpO1xuICAtLXRleHQtbGlnaHQtaHNsOiAwLCAwJSwgNTUlO1xuICAtLXRleHQtZGFya2VyOiBoc2woMCwgMCUsIDEwMCUpO1xuXG4gIC0tY2FyZDogaHNsKDAsIDAlLCAxOCUpO1xuICAtLWNhcmQtaHNsOiAwLCAwJSwgMTglO1xuICAtLWNhcmQtbXV0ZWQ6IGhzbCgwLCAwJSwgMTUlKTtcbiAgLS1jYXJkLW11dGVkLWhzbDogMCwgMCUsIDE1JTtcbiAgLS1jYXJkLXRyYW5zcGFyZW50OiBoc2xhKDAsIDAlLCAxOCUsIDAuOTEpO1xuXG4gIC0tYmc6IGhzbCgwLCAwJSwgMTAlKTtcbiAgLS1iZy1oc2w6IDAsIDAlLCAxMCU7XG4gIC0tYmctbXV0ZWQ6IGhzbCgwLCAwJSwgMjAlKTtcbiAgLS1iZy1tdXRlZC1oc2w6IDAsIDAlLCAyMCU7XG4gIC0tYmctd2hpdGU6IGhzbCgwLCAwJSwgMTUlKTtcbiAgLS1iZy13aGl0ZS1oc2w6IDAsIDAlLCAxNSU7XG4gIC0tYmctYWN0aXZlOiBoc2xhKDAsIDAlLCAxMDAlLCAwLjEpO1xuXG4gIC0tbGluazogaHNsKDAsIDAlLCAxMDAlKTtcbn1cblxuLy8gVGhlbWUgdHJhbnNpdGlvbiBmb3Igc21vb3RoIGRhcmsgbW9kZSBzd2l0Y2hpbmdcbmJvZHksIC5zaWRlYmFyLXBhbmVsLCAuYmxvY2ssIC5jYXJkLCBuYXYsIGhlYWRlciwgLm1hdC1jYXJkLCAubWF0LWRpYWxvZy1jb250YWluZXIge1xuICB0cmFuc2l0aW9uOiBiYWNrZ3JvdW5kLWNvbG9yIDAuM3MgZWFzZSwgY29sb3IgMC4zcyBlYXNlLCBib3JkZXItY29sb3IgMC4zcyBlYXNlO1xufVxuXG5cbi8vID09PT09PT09PT0gUExBQ0VIT0xERVJTID09PT09PT09PT0gLy9cbi8qXG4gIFVzYWdlOlxuICBAZXh0ZW5kICVib3gtc2hhZG93O1xuKi9cblxuJWNhcmQtaGVhZGVyLXNoYWRvdyB7XG4gIGJveC1zaGFkb3c6IDAgMXB4IDFweCByZ2JhKDAsIDAsIDAsIDAuMDcpO1xufVxuXG4lY2FyZC1mb290ZXItc2hhZG93IHtcbiAgYm94LXNoYWRvdzogMCAtMXB4IDFweCByZ2JhKDAsIDAsIDAsIDAuMDcpO1xufVxuXG4lYm94LXNoYWRvdyB7XG4gIGJveC1zaGFkb3c6IDBweCA0cHggNHB4IHJnYmEoMCwgMCwgMCwgMC4wMyk7XG59XG5cbiVib3gtc2hhZG93LWJpZ2dlciB7XG4gIGJveC1zaGFkb3c6IDBweCA0cHggMzRweCByZ2JhKDAsIDAsIDAsIDAuMDQpLCAwcHggM3B4IDRweCByZ2JhKDAsIDAsIDAsIDAuMSk7XG59XG5cbiVtb2RhbC1zaGFkb3cge1xuICBib3gtc2hhZG93OiAwcHggNHB4IDM0cHggcmdiYSgwLCAwLCAwLCAwLjI0KSwgMHB4IDNweCA0cHggcmdiYSgwLCAwLCAwLCAwLjIpO1xufVxuXG4ldGZ4IHtcbiAgdHJhbnNpdGlvbjogYWxsIDAuMXM7XG59XG5cbiV0ZXh0LWVsbGlwc2lzIHtcbiAgb3ZlcmZsb3c6IGhpZGRlbjtcbiAgdGV4dC1vdmVyZmxvdzogZWxsaXBzaXM7XG4gIHdoaXRlLXNwYWNlOiBub3dyYXA7XG59XG5cbi8vIE1peGluIGZvciBjb21tb24gZmxleCBzdHlsZXNcbkBtaXhpbiBmbGV4LXNwYWNlIHtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAganVzdGlmeS1jb250ZW50OiBzcGFjZS1iZXR3ZWVuO1xufVxuXG5AbWl4aW4gZmxleC1jZW50ZXIge1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbn1cblxuLy8gTWl4aW4gZm9yIGJ1dHRvbiBzdHlsZXNcbkBtaXhpbiBidXR0b24tc3R5bGVzKCRiZy1jb2xvciwgJGJvcmRlci1jb2xvcikge1xuICBwYWRkaW5nOiBzaXplKDAuMjUpIHNpemUoMSk7XG4gIGJveC1zaXppbmc6IGJvcmRlci1ib3g7XG4gIGJhY2tncm91bmQtY29sb3I6ICRiZy1jb2xvcjtcbiAgY29sb3I6IHZhcigtLWNhcmQpO1xuICBib3JkZXItcmFkaXVzOiB2YXIoLS1yYWRpdXMpO1xuICBib3JkZXItYm90dG9tOiAycHggc29saWQgJGJvcmRlci1jb2xvcjtcbiAgdHJhbnNpdGlvbjogYmFja2dyb3VuZC1jb2xvciAwLjNzO1xuICBjdXJzb3I6IHBvaW50ZXI7XG59XG5cbi8vIE1peGluIGZvciBpY29uIHN0eWxlc1xuQG1peGluIGljb24tc3R5bGVzIHtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG4gIGhlaWdodDogc2l6ZSgxKTtcbiAgd2lkdGg6IHNpemUoMSk7XG59XG5cbi8vIE1peGluIGZvciBob3ZlciBzdHlsZXNcbkBtaXhpbiBob3Zlci1zdHlsZXMoJGJnLWNvbG9yKSB7XG4gICY6aG92ZXIge1xuICAgIGJvcmRlcjogMDtcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiAkYmctY29sb3I7XG4gIH1cbn1cblxuQG1peGluIGVkaXQtYnV0dG9ue1xuICBjb2xvcjogdmFyKC0taHViKTtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG4gIFN2Z0ljb257XG4gICAgY3Vyc29yOiBwb2ludGVyO1xuICAgIGhlaWdodDogc2l6ZSgxLjI1KTtcbiAgICB3aWR0aDogc2l6ZSgxLjI1KTtcbiAgICAmOmhvdmVyLCAmLi0tYWN0aXZle1xuICAgICAgY29sb3I6IHZhcigtLWh1Yi1kYXJrZXIpO1xuICAgIH1cbiAgfVxufVxuIiwiLypcbiAgT3ZlcnJpZGUgU0FTUycgaGFuZGxpbmcgb2YgSFNMKGEpIGNvbG9yIGZ1bmN0aW9ucywgZG9uJ3QgdG91Y2ggaXQgYW5kIGxldCBDU1MgaGFuZGxlIGl0IGl0c2VsZi5cbiAgVGhpcyB3aWxsIGVuYWJsZSB0aGUgdHJpY2sgd2l0aCB2YXJpYWJsZSBhbHBoYSBjaGFubmVscyBmb3IgQ1NTIGNvbG9yIHZhcmlhYmxlcyAoc2VlIGJlbG93KS5cbiovXG4vKlxuICBGdW5jdGlvbiBmb3IgZGVmaW5pbmcgKG5vdCBvbmx5KSB2ZXJ0aWNhbCByaHl0aG0gYnkgbXVsdGlwbGllcyBvZiAxMnB4XG4gICAgRXhhbXBsZXM6XG4gICAgd2lkdGg6IHNpemUoMik7IChlcXVhbHMgdG8gXCJ3aWR0aDogMjRweDtcIilcbiAgICBsaW5lLWhlaWdodDogc2l6ZSgzKTsgKGVxdWFscyB0byBcImxpbmUtaGVpZ2h0OiAzNnB4O1wiKVxuKi9cbi8qXG4gIFJlc3BvbnNpdml0eSBtaXhpbiBmb3IgY3VzdG9tIG1pbi13aWR0aCBzdHlsZXNcbiAgICBFeGFtcGxlczpcbiAgICBAaW5jbHVkZSBicmVhay1mcm9tKDQ1MHB4KSB7IC4uLiB9XG4qL1xuLypcbiAgU2hhcmVkIGxvYWRpbmcgc2hpbW1lci5cbiAgS2VlcCBzaXplL3JhZGl1cy9iYWNrZ3JvdW5kLWNvbG9yIGluIGNvbXBvbmVudHMgc28gdGhleSBjYW4gb3ZlcnJpZGUgcGVyLXVzZS5cbiovXG46cm9vdCB7XG4gIC8qXG4gICAgVXNhZ2U6XG4gICAgLSByZWd1bGFyIGNvbG9yczogXCJjb2xvcjogdmFyKC0taHViKTtcIlxuICAgIC0gdHJhbnNwYXJlbnQgY29sb3JzOiBcImNvbG9yOiBoc2xhKHZhcigtLWh1Yi1oc2wpLCAwLjMpO1wiIChtaW5kIHRoZSBcIi1oc2xcIiBzdWZmaXggaW4gdmFyaWFibGUpXG4gICovXG4gIC0taHViOiAjODQ1NjlmO1xuICAtLWh1Yi1oc2w6IDI3OCwgMzAlLCA0OCU7XG4gIC0taHViLWRhcmtlcjogaHNsKDI3OCwgMzQlLCAzMSUpO1xuICAtLWh1Yi1kYXJrZXItaHNsOiAyNzgsIDM0JSwgMzElO1xuICAtLWh1Yi10cmFuc3BhcmVudDogaHNsYSgyNzgsIDMwJSwgNDglLCAwLjUpO1xuICAtLW9zczogaHNsKDIsIDQ4JSwgMzklKTtcbiAgLS1vc3MtaHNsOiAyLCA0OCUsIDM5JTtcbiAgLS1vc3MtZGFya2VyOiBoc2woMiwgNTIlLCAyNSUpO1xuICAtLW9zcy1kYXJrZXItaHNsOiAyLCA1MiUsIDI1JTtcbiAgLS1lbnRlcnByaXNlOiBoc2woMTYyLCAyNCUsIDM4JSk7XG4gIC0tZW50ZXJwcmlzZS1oc2w6IDE2MiwgMjQlLCAzOCU7XG4gIC0tZW50ZXJwcmlzZS1kYXJrZXI6IGhzbCgxNjIsIDI2JSwgMjYlKTtcbiAgLS1lbnRlcnByaXNlLWRhcmtlci1oc2w6IDE2MiwgMjYlLCAyNiU7XG4gIC0tdmF1bHQ6IGhzbCgyMjksIDI1JSwgNDUlKTtcbiAgLS12YXVsdC1oc2w6IDIyOSwgMjUlLCA0NSU7XG4gIC0tdmF1bHQtZGFya2VyOiBoc2woMjMwLCAyOCUsIDMxJSk7XG4gIC0tdmF1bHQtZGFya2VyLWhzbDogMjMwLCAyOCUsIDMxJTtcbiAgLS1zZWNvbmRhcnk6IGhzbCgwLCAzJSwgNDElKTtcbiAgLS1zZWNvbmRhcnktaHNsOiAwLCAzJSwgNDElO1xuICAtLXNlY29uZGFyeS1kYXJrZXI6IGhzbCgwLCAzJSwgNDglKTtcbiAgLS1zZWNvbmRhcnktZGFya2VyLWhzbDogMCwgMyUsIDQ4JTtcbiAgLS10ZXh0OiBoc2woMCwgMyUsIDE1JSk7XG4gIC0tdGV4dC1oc2w6IDAsIDMlLCAxNSU7XG4gIC0tdGV4dC1tdXRlZDogaHNsKDAsIDMlLCA0MSUpO1xuICAtLXRleHQtbXV0ZWQtaHNsOiAwLCAzJSwgNDElO1xuICAtLXRleHQtbGlnaHQ6IGhzbCgwLCA1JSwgNjMlKTtcbiAgLS10ZXh0LWxpZ2h0LWhzbDogMCwgNSUsIDYzJTtcbiAgLS10ZXh0LWRhcmtlcjogaHNsKDAsIDMlLCAwJSk7XG4gIC0tY2FyZDogaHNsKDAsIDAlLCAxMDAlKTtcbiAgLS1jYXJkLWhzbDogMCwgMCUsIDEwMCU7XG4gIC0tY2FyZC1tdXRlZDogaHNsKDAsIDAlLCA5OCUpO1xuICAtLWNhcmQtbXV0ZWQtaHNsOiAwLCAwJSwgOTglO1xuICAtLWNhcmQtdHJhbnNwYXJlbnQ6IGhzbGEoMCwgMCUsIDEwMCUsIDAuOTEpO1xuICAtLWluZm86IGhzbCgyMDUsIDc0JSwgNTMlKTtcbiAgLS1pbmZvLWhzbDogMjA1LCA3NCUsIDUzJTtcbiAgLS1pbmZvLWRhcmtlcjogaHNsKDIwNSwgNzElLCA0MSUpO1xuICAtLWluZm8tZGFya2VyLWhzbDogMjA1LCA3MSUsIDQxJTtcbiAgLS1zdWNjZXNzOiBoc2woMTMxLCAzMSUsIDUyJSk7XG4gIC0tc3VjY2Vzcy1saWdodDogaHNsKDEzMSwgMTAwJSwgOTAlKTtcbiAgLS1zdWNjZXNzLWhzbDogMTMxLCAzMSUsIDUyJTtcbiAgLS1zdWNjZXNzLWRhcmtlcjogaHNsKDEzMCwgMzUlLCAzOSUpO1xuICAtLXN1Y2Nlc3MtZGFya2VyLWhzbDogMTMwLCAzNSUsIDM5JTtcbiAgLS13YXJuaW5nOiBoc2woNDcsIDg2JSwgNDclKTtcbiAgLS13YXJuaW5nLWhzbDogNDcsIDg2JSwgNDclO1xuICAtLWFsZXJ0OiBoc2woMiwgNTglLCA0OCUpO1xuICAtLWFsZXJ0LWRhcmtlcjogaHNsKDIsIDYzJSwgMzYlKTtcbiAgLS1hbGVydC1kYXJrZXItaHNsOiAyLCA2MyUsIDM2JTtcbiAgLS1hbGVydC1oc2w6IDIsIDU4JSwgNDglO1xuICAtLWdvbGQ6IGhzbCg1MSwgMTAwJSwgNDglKTtcbiAgLS1nb2xkLWRhcmtlcjogaHNsKDUxLCAxMDAlLCAzNiUpO1xuICAtLWdvbGQtZGFya2VyLWhzbDogNTEsIDEwMCUsIDM2JTtcbiAgLS1nb2xkLWhzbDogNTEsIDEwMCUsIDQ4JTtcbiAgLS1iZzogaHNsKDAsIDUlLCA5MyUpO1xuICAtLWJnLWhzbDogMCwgNSUsIDkzJTtcbiAgLS1iZy1tdXRlZDogaHNsKDAsIDQlLCA4OSUpO1xuICAtLWJnLW11dGVkLWhzbDogMCwgNCUsIDg5JTtcbiAgLS1iZy13aGl0ZTogaHNsKDAsIDAlLCAxMDAlKTtcbiAgLS1iZy13aGl0ZS1oc2w6IDAsIDAlLCAxMDAlO1xuICAtLWJnLWFjdGl2ZTogaHNsYSgwLCAwJSwgMCUsIDAuMSk7XG4gIC0tdXBwZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgI2IyNTViNCA1OC4zMyUsIHZhcigtLW9zcykgMTAwJSk7XG4gIC0tdXBwZXItZ3JhZGllbnQtbW9iaWxlOiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsICNiMjU1YjQgMTAwJSk7XG4gIC0tYm9yZGVyLWdyYWRpZW50OiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIGhzbGEoMjc4LCAzMCUsIDQ4JSwgMSkgMCUsIHJnYigyNDEsIDQ4LCA0MSkgMTAwJSk7XG4gIC0tZGV2aWNlLWFjdGl2ZTogaHNsYSgxMzEsIDMxJSwgNTIlLCAxKTtcbiAgLS1kZXZpY2UtaW5hY3RpdmU6IGhzbGEoMCwgMyUsIDQxJSwgMSk7XG4gIC0tZGV2aWNlLWlkbGU6IGhzbGEoNDcsIDg2JSwgNDclLCAxKTtcbiAgLS1kZXZpY2UtbW90aW9uOiBoc2xhKDIsIDU4JSwgNDglLCAxKTtcbiAgLS1tYXJrZXI6IGhzbGEoNDcsIDg2JSwgNDclLCAxKTtcbiAgLS1saW5rOiB2YXIoLS1odWIpO1xuICAtLW1lZGlhLWNvbnRyb2xzOiBoc2xhKDAsIDAlLCAxMDAlLCAxKTtcbiAgLS1tZWRpYS1jb250cm9scy1iZzogaHNsYSgwLCAwJSwgMCUsIDEpO1xuICAtLW1lZGlhLWNvbnRyb2xzLWJnLWxpZ2h0OiBoc2xhKDAsIDAlLCAwJSwgMC43KTtcbiAgLS1tZWRpYS1iYXItcHJvZ3Jlc3M6IGhzbGEoMCwgMCUsIDEwMCUsIDAuNSk7XG4gIC0tbWVkaWEtYmFyLWhvdmVyOiBoc2xhKDAsIDAlLCAxMDAlLCAwLjgpO1xuICAtLW1lZGlhLWJhci1kZXRlY3Rpb246IGhzbGEoMjc4LCAzMCUsIDQ4JSwgMSk7XG4gIC0tbWVkaWEtYmFyLWRldGVjdGlvbi1oaWdobGlnaHQ6IGhzbGEoNDcsIDg2JSwgNDclLCAxKTtcbiAgLS1yYWRpdXM6IDRweDtcbiAgLS1tYWluLWNvbnRlbnQtZ3V0dGVyOiAyNHB4O1xuICAtLWdyaWQtY29sdW1uczogMWZyO1xufVxuOnJvb3QgLmdhbWUycmVlbCB7XG4gIC0taHViOiBoc2woNDkgMTAwJSA1MCUpO1xuICAtLWh1Yi1oc2w6IDQ5IDEwMCUgNTAlO1xuICAtLWh1Yi1kYXJrZXI6IGhzbCg0OSwgMTAwJSwgNDAlKTtcbiAgLS1odWItZGFya2VyLWhzbDogNDksIDEwMCUsIDQwJTtcbiAgLS1vc3M6IGhzbCgyLCA0OCUsIDM5JSk7XG4gIC0tb3NzLWhzbDogMiwgNDglLCAzOSU7XG4gIC0tb3NzLWRhcmtlcjogaHNsKDIsIDUyJSwgMjUlKTtcbiAgLS1vc3MtZGFya2VyLWhzbDogMiwgNTIlLCAyNSU7XG4gIC0tdXBwZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG4gIC0tdXBwZXItZ3JhZGllbnQtbW9iaWxlOiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsIHZhcigtLWh1Yi1kYXJrZXIpIDEwMCUpO1xufVxuOnJvb3QgLndkYyB7XG4gIC0taHViOiBoc2woMCAwJSA1MCUpO1xuICAtLWh1Yi1oc2w6IDAgMCUgNTAlO1xuICAtLWh1Yi1kYXJrZXI6IGhzbCgwLCAwJSwgMCUpO1xuICAtLWh1Yi1kYXJrZXItaHNsOiAwLCAwJSwgMCU7XG4gIC0tb3NzOiBoc2woMiwgNDglLCAzOSUpO1xuICAtLW9zcy1oc2w6IDIsIDQ4JSwgMzklO1xuICAtLW9zcy1kYXJrZXI6IGhzbCgyLCA1MiUsIDI1JSk7XG4gIC0tb3NzLWRhcmtlci1oc2w6IDIsIDUyJSwgMjUlO1xuICAtLXVwcGVyLWdyYWRpZW50OiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsIHZhcigtLWh1Yi1kYXJrZXIpIDEwMCUpO1xuICAtLXVwcGVyLWdyYWRpZW50LW1vYmlsZTogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCB2YXIoLS1odWItZGFya2VyKSAxMDAlKTtcbn1cbkBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogNzY5cHgpIHtcbiAgOnJvb3Qge1xuICAgIC0tbWFpbi1jb250ZW50LWd1dHRlcjogMzZweDtcbiAgfVxufVxuQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAxMjE2cHgpIHtcbiAgOnJvb3Qge1xuICAgIC0tbWFpbi1jb250ZW50LWd1dHRlcjogNDhweDtcbiAgfVxufVxuXG5ib2R5LmRhcmstdGhlbWUge1xuICAtLXRleHQ6IGhzbCgwLCAwJSwgOTAlKTtcbiAgLS10ZXh0LWhzbDogMCwgMCUsIDkwJTtcbiAgLS10ZXh0LW11dGVkOiBoc2woMCwgMCUsIDcwJSk7XG4gIC0tdGV4dC1tdXRlZC1oc2w6IDAsIDAlLCA3MCU7XG4gIC0tdGV4dC1saWdodDogaHNsKDAsIDAlLCA1NSUpO1xuICAtLXRleHQtbGlnaHQtaHNsOiAwLCAwJSwgNTUlO1xuICAtLXRleHQtZGFya2VyOiBoc2woMCwgMCUsIDEwMCUpO1xuICAtLWNhcmQ6IGhzbCgwLCAwJSwgMTglKTtcbiAgLS1jYXJkLWhzbDogMCwgMCUsIDE4JTtcbiAgLS1jYXJkLW11dGVkOiBoc2woMCwgMCUsIDE1JSk7XG4gIC0tY2FyZC1tdXRlZC1oc2w6IDAsIDAlLCAxNSU7XG4gIC0tY2FyZC10cmFuc3BhcmVudDogaHNsYSgwLCAwJSwgMTglLCAwLjkxKTtcbiAgLS1iZzogaHNsKDAsIDAlLCAxMCUpO1xuICAtLWJnLWhzbDogMCwgMCUsIDEwJTtcbiAgLS1iZy1tdXRlZDogaHNsKDAsIDAlLCAyMCUpO1xuICAtLWJnLW11dGVkLWhzbDogMCwgMCUsIDIwJTtcbiAgLS1iZy13aGl0ZTogaHNsKDAsIDAlLCAxNSUpO1xuICAtLWJnLXdoaXRlLWhzbDogMCwgMCUsIDE1JTtcbiAgLS1iZy1hY3RpdmU6IGhzbGEoMCwgMCUsIDEwMCUsIDAuMSk7XG4gIC0tbGluazogaHNsKDAsIDAlLCAxMDAlKTtcbn1cblxuYm9keSwgLnNpZGViYXItcGFuZWwsIC5ibG9jaywgLmNhcmQsIG5hdiwgaGVhZGVyLCAubWF0LWNhcmQsIC5tYXQtZGlhbG9nLWNvbnRhaW5lciB7XG4gIHRyYW5zaXRpb246IGJhY2tncm91bmQtY29sb3IgMC4zcyBlYXNlLCBjb2xvciAwLjNzIGVhc2UsIGJvcmRlci1jb2xvciAwLjNzIGVhc2U7XG59XG5cbi8qXG4gIFVzYWdlOlxuICBAZXh0ZW5kICVib3gtc2hhZG93O1xuKi9cbi5sYXRlc3QtZXZlbnRzIEluZm9Cb3gge1xuICBtYXJnaW4tYm90dG9tOiAyNHB4O1xuICBkaXNwbGF5OiBncmlkO1xufVxuLmxhdGVzdC1ldmVudHMgQmxvY2tIZWFkZXIgQnV0dG9uRmllbGQge1xuICBmbGV4OiAwIDAgNDhweDtcbiAgbWFyZ2luOiAwIDEycHggMCAtMTJweDtcbn1cbi5sYXRlc3QtZXZlbnRzIEJsb2NrSGVhZGVyIGgxIHtcbiAgZmxleDogMTtcbiAgbWluLXdpZHRoOiAwO1xuICBwYWRkaW5nLXJpZ2h0OiAxMnB4O1xuICBsaW5lLWhlaWdodDogMjRweDtcbiAgbWFyZ2luOiAwO1xuICB3aGl0ZS1zcGFjZTogbm93cmFwO1xuICBvdmVyZmxvdzogaGlkZGVuO1xuICB0ZXh0LW92ZXJmbG93OiBlbGxpcHNpcztcbn1cbi5sYXRlc3QtZXZlbnRzIEJsb2NrSGVhZGVyIC5hY3Rpdml0eS10aW1lIHtcbiAgZmxleDogMCAwIDgwcHg7XG4gIGZvbnQtc2l6ZTogMTNweDtcbiAgdGV4dC1hbGlnbjogcmlnaHQ7XG4gIHBhZGRpbmctcmlnaHQ6IDEycHg7XG59XG5AbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6IDEyMTZweCkge1xuICAubGF0ZXN0LWV2ZW50cyBCbG9ja0hlYWRlciAuYWN0aXZpdHktdGltZSB7XG4gICAgZmxleDogMCAwIDE3MHB4O1xuICAgIGZvbnQtc2l6ZTogMTVweDtcbiAgfVxufVxuQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAxMjE2cHgpIHtcbiAgLmxhdGVzdC1ldmVudHMgLi0tdGhyZWUtY29sdW1ucyAuYWN0aXZpdHktdGltZSxcbi5sYXRlc3QtZXZlbnRzIC4tLWZvdXItY29sdW1ucyAuYWN0aXZpdHktdGltZSB7XG4gICAgZGlzcGxheTogbm9uZTtcbiAgfVxufVxuLmxhdGVzdC1ldmVudHMgLnN0cmVhbSB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIHBvc2l0aW9uOiByZWxhdGl2ZTtcbiAgdG9wOiAwO1xuICBib3R0b206IDA7XG4gIGxlZnQ6IDA7XG4gIHJpZ2h0OiAwO1xuICB6LWluZGV4OiAxO1xufVxuLmxhdGVzdC1ldmVudHMgLnN0cmVhbS5vZmZsaW5lIHNlY3Rpb24ubm90LWZvdW5kIHtcbiAgbWFyZ2luOiAzNnB4IDEycHg7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIHBhZGRpbmc6IDI0cHg7XG59XG5AbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6IDEyMTZweCkge1xuICAubGF0ZXN0LWV2ZW50cyAuc3RyZWFtLm9mZmxpbmUgc2VjdGlvbi5ub3QtZm91bmQge1xuICAgIHBhZGRpbmc6IDEycHggMTJweDtcbiAgfVxufVxuQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAxNDA4cHgpIHtcbiAgLmxhdGVzdC1ldmVudHMgLnN0cmVhbS5vZmZsaW5lIHNlY3Rpb24ubm90LWZvdW5kIHtcbiAgICBwYWRkaW5nOiAzNnB4O1xuICAgIGRpc3BsYXk6IHRhYmxlO1xuICAgIHBvc2l0aW9uOiByZWxhdGl2ZTtcbiAgfVxufVxuLmxhdGVzdC1ldmVudHMgLnN0cmVhbS5vZmZsaW5lIHNlY3Rpb24ubm90LWZvdW5kIC5jZW50ZXIge1xuICBtYXJnaW46IGF1dG87XG59XG4ubGF0ZXN0LWV2ZW50cyAudmlkZW8td3JhcHBlciB7XG4gIHBvc2l0aW9uOiByZWxhdGl2ZTtcbiAgd2lkdGg6IDEwMCU7XG4gIHBhZGRpbmctYm90dG9tOiA1Ni4yNSU7XG4gIGJhY2tncm91bmQ6IHZhcigtLWNhcmQpO1xufVxuLmxhdGVzdC1ldmVudHMgLnZpZGVvLXdyYXBwZXIgdmlkZW8tcGxheWVyIHtcbiAgcG9zaXRpb246IGFic29sdXRlO1xuICBpbnNldDogMDtcbiAgd2lkdGg6IDEwMCU7XG4gIGhlaWdodDogMTAwJTtcbiAgYm9yZGVyOiAwO1xuICBvdXRsaW5lOiBub25lO1xuICBib3gtc2hhZG93OiBub25lO1xufVxuLmxhdGVzdC1ldmVudHMgLnZpZGVvLXdyYXBwZXIgdmlkZW8tcGxheWVyIHZpZGVvIHtcbiAgb2JqZWN0LWZpdDogY29udGFpbjtcbn1cbi5sYXRlc3QtZXZlbnRzIC52aWRlby13cmFwcGVyIDo6bmctZGVlcCAudmlkZW8tanMsXG4ubGF0ZXN0LWV2ZW50cyAudmlkZW8td3JhcHBlciA6Om5nLWRlZXAgLnZpZGVvLWpzOmZvY3VzLFxuLmxhdGVzdC1ldmVudHMgLnZpZGVvLXdyYXBwZXIgOjpuZy1kZWVwIC52aWRlby1qczpmb2N1cy12aXNpYmxlLFxuLmxhdGVzdC1ldmVudHMgLnZpZGVvLXdyYXBwZXIgOjpuZy1kZWVwIC52anMtdGVjaCxcbi5sYXRlc3QtZXZlbnRzIC52aWRlby13cmFwcGVyIDo6bmctZGVlcCAudmpzLXRlY2g6Zm9jdXMsXG4ubGF0ZXN0LWV2ZW50cyAudmlkZW8td3JhcHBlciA6Om5nLWRlZXAgLnZqcy10ZWNoOmZvY3VzLXZpc2libGUge1xuICBib3JkZXI6IDAgIWltcG9ydGFudDtcbiAgb3V0bGluZTogbm9uZSAhaW1wb3J0YW50O1xuICBib3gtc2hhZG93OiBub25lICFpbXBvcnRhbnQ7XG59IiwiQGltcG9ydCBcIi4uLy4uLy4uL3Njc3MvX2FwcC52YXJpYWJsZXMuc2Nzc1wiO1xuXG4ubGF0ZXN0LWV2ZW50cyB7XG5cbiAgSW5mb0JveCB7XG4gICAgbWFyZ2luLWJvdHRvbTogc2l6ZSgyKTtcbiAgICBkaXNwbGF5OiBncmlkO1xuICB9XG5cbiAgQmxvY2tIZWFkZXIge1xuICAgIEJ1dHRvbkZpZWxkIHtcbiAgICAgIGZsZXg6IDAgMCBzaXplKDQpO1xuICAgICAgbWFyZ2luOiAwIHNpemUoMSkgMCBzaXplKC0xKTtcbiAgICB9XG4gICAgaDEge1xuICAgICAgZmxleDogMTtcbiAgICAgIG1pbi13aWR0aDogMDtcbiAgICAgIHBhZGRpbmctcmlnaHQ6IDEycHg7XG4gICAgICBsaW5lLWhlaWdodDogMjRweDtcbiAgICAgIG1hcmdpbjogMDtcbiAgICAgIHdoaXRlLXNwYWNlOiBub3dyYXA7XG4gICAgICBvdmVyZmxvdzogaGlkZGVuO1xuICAgICAgdGV4dC1vdmVyZmxvdzogZWxsaXBzaXM7XG4gICAgfVxuICAgIC5hY3Rpdml0eS10aW1lIHsgLy8gcmlnaHQgcGFydCBvZiBCbG9ja0hlYWRlclxuICAgICAgZmxleDogMCAwIDgwcHg7XG4gICAgICBmb250LXNpemU6IDEzcHg7XG4gICAgICB0ZXh0LWFsaWduOiByaWdodDtcbiAgICAgIHBhZGRpbmctcmlnaHQ6IHNpemUoMSk7XG4gICAgICBAaW5jbHVkZSBicmVhayh3KSB7IGZsZXg6IDAgMCAxNzBweDsgZm9udC1zaXplOiAxNXB4OyB9XG4gICAgfVxuICB9XG5cbiAgLi0tdGhyZWUtY29sdW1ucyAuYWN0aXZpdHktdGltZSxcbiAgLi0tZm91ci1jb2x1bW5zIC5hY3Rpdml0eS10aW1lIHtcbiAgICBAaW5jbHVkZSBicmVhayh3KSB7IGRpc3BsYXk6IG5vbmU7IH1cbiAgfVxuXG4gIC5zdHJlYW0ge1xuICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgcG9zaXRpb246IHJlbGF0aXZlOyB0b3A6IDA7IGJvdHRvbTogMDsgbGVmdDogMDsgcmlnaHQ6IDA7IC8vIHN0cmV0Y2ggdG8gYWxsIGF2YWlsYWJsZSBwYXJlbnQncyBzcGFjZVxuICAgIHotaW5kZXg6IDE7XG4gICAgLy8gY2FtZXJhIG9mZmxpbmUgKFwibm90IGZvdW5kXCIgcGxhY2Vob2xkZXIpXG4gICAgJi5vZmZsaW5lIHtcbiAgICAgIHNlY3Rpb24ubm90LWZvdW5kIHsgLy8gaW5oZXJpdHMgZ2xvYmFsIHNlY3Rpb24ubm90LWZvdW5kXG4gICAgICAgIG1hcmdpbjogc2l6ZSgzKSBzaXplKDEpO1xuICAgICAgICBkaXNwbGF5OiBmbGV4O1xuICAgICAgICBwYWRkaW5nOiBzaXplKDIpO1xuICAgICAgICBAaW5jbHVkZSBicmVhayh3KSB7IHBhZGRpbmc6IHNpemUoMSkgc2l6ZSgxKTsgfVxuICAgICAgICBAaW5jbHVkZSBicmVhayhmKSB7IFxuICAgICAgICAgIHBhZGRpbmc6IHNpemUoMyk7IFxuICAgICAgICAgIGRpc3BsYXk6IHRhYmxlO1xuICAgICAgICAgIHBvc2l0aW9uOiByZWxhdGl2ZTtcbiAgICAgICAgfVxuICAgICAgICAuY2VudGVyIHsgbWFyZ2luOiBhdXRvOyB9XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgLnZpZGVvLXdyYXBwZXIge1xuICAgIHBvc2l0aW9uOiByZWxhdGl2ZTtcbiAgICB3aWR0aDogMTAwJTtcbiAgICBwYWRkaW5nLWJvdHRvbTogNTYuMjUlOyAvLyAxNjo5IGFzcGVjdCByYXRpb1xuICAgIGJhY2tncm91bmQ6IHZhcigtLWNhcmQpO1xuICB9XG5cbiAgLnZpZGVvLXdyYXBwZXIgdmlkZW8tcGxheWVyIHtcbiAgICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gICAgaW5zZXQ6IDA7XG4gICAgd2lkdGg6IDEwMCU7XG4gICAgaGVpZ2h0OiAxMDAlO1xuICAgIGJvcmRlcjogMDtcbiAgICBvdXRsaW5lOiBub25lO1xuICAgIGJveC1zaGFkb3c6IG5vbmU7XG5cbiAgICB2aWRlbyB7XG4gICAgICBvYmplY3QtZml0OiBjb250YWluO1xuICAgIH1cbiAgfVxuXG4gIC52aWRlby13cmFwcGVyIDo6bmctZGVlcCAudmlkZW8tanMsXG4gIC52aWRlby13cmFwcGVyIDo6bmctZGVlcCAudmlkZW8tanM6Zm9jdXMsXG4gIC52aWRlby13cmFwcGVyIDo6bmctZGVlcCAudmlkZW8tanM6Zm9jdXMtdmlzaWJsZSxcbiAgLnZpZGVvLXdyYXBwZXIgOjpuZy1kZWVwIC52anMtdGVjaCxcbiAgLnZpZGVvLXdyYXBwZXIgOjpuZy1kZWVwIC52anMtdGVjaDpmb2N1cyxcbiAgLnZpZGVvLXdyYXBwZXIgOjpuZy1kZWVwIC52anMtdGVjaDpmb2N1cy12aXNpYmxlIHtcbiAgICBib3JkZXI6IDAgIWltcG9ydGFudDtcbiAgICBvdXRsaW5lOiBub25lICFpbXBvcnRhbnQ7XG4gICAgYm94LXNoYWRvdzogbm9uZSAhaW1wb3J0YW50O1xuICB9XG5cbn1cbiJdfQ== */");

/***/ }),

/***/ "./src/app/home/events/events.component.ts":
/*!*************************************************!*\
  !*** ./src/app/home/events/events.component.ts ***!
  \*************************************************/
/*! exports provided: EventsComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "EventsComponent", function() { return EventsComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs */ "./node_modules/rxjs/_esm5/index.js");
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs/operators */ "./node_modules/rxjs/_esm5/operators/index.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _ngrx_store__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ngrx/store */ "./node_modules/@ngrx/store/fesm5/store.js");
/* harmony import */ var _devices_store_actions__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../devices/store/actions */ "./src/app/home/devices/store/actions.ts");
/* harmony import */ var _devices_store__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../devices/store */ "./src/app/home/devices/store/index.ts");
/* harmony import */ var _subscription_store__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../subscription/store */ "./src/app/home/subscription/store/index.ts");
/* harmony import */ var _profile_store__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../profile/store */ "./src/app/home/profile/store/index.ts");
/* harmony import */ var _sites_store__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../sites/store */ "./src/app/home/sites/store/index.ts");
/* harmony import */ var ngx_mqtt__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ngx-mqtt */ "./node_modules/ngx-mqtt/src/index.js");
/* harmony import */ var _environments_environment__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../../environments/environment */ "./src/environments/environment.ts");
/* harmony import */ var _shared_logging_service__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../shared/logging.service */ "./src/app/shared/logging.service.ts");
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @angular/router */ "./node_modules/@angular/router/fesm5/router.js");
/* harmony import */ var src_app_shared_utils__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! src/app/shared/utils */ "./src/app/shared/utils.ts");















var EventsComponent = /** @class */ (function () {
    function EventsComponent(store, router, _mqttService, _mqttLegacyService, log) {
        this.store = store;
        this.router = router;
        this._mqttService = _mqttService;
        this._mqttLegacyService = _mqttLegacyService;
        this.log = log;
        this.config = {};
        this.viewStyle = "2";
        this.viewStyleClass = "--two-columns";
        this.viewStyleMode = "auto";
        this.devices$ = this.store.select(_devices_store__WEBPACK_IMPORTED_MODULE_6__["getDevices"]);
        this.media$ = this.store.select(_devices_store__WEBPACK_IMPORTED_MODULE_6__["getDevicesMedia"]);
        this.mediaLoading$ = this.store.select(_devices_store__WEBPACK_IMPORTED_MODULE_6__["getDeviceMediaLoading"]);
        this.latestMediaFiltered = [];
        this.subscription$ = this.store.select(_subscription_store__WEBPACK_IMPORTED_MODULE_7__["getSubscription"]);
        this.profile$ = this.store.select(_profile_store__WEBPACK_IMPORTED_MODULE_8__["getProfile"]);
        this.profileCompleted = true;
        this.purchasedSubscription = true;
        this.devicesAdded = true;
        this.cameraAnalytics$ = this.store.select(_devices_store__WEBPACK_IMPORTED_MODULE_6__["getAnalytics"]);
        this.sites$ = this.store.select(_sites_store__WEBPACK_IMPORTED_MODULE_9__["getSites"]);
        this.selectedSites = [];
        this.searchValue = "";
        this.motion = [];
        this.config = _environments_environment__WEBPACK_IMPORTED_MODULE_11__["kerberosConfig"];
        this.alive = true;
        this.interval = 5000;
        this.timer = Object(rxjs__WEBPACK_IMPORTED_MODULE_1__["timer"])(0, this.interval);
        this.searching = this.searching.bind(this);
        this.onChangeSites = this.onChangeSites.bind(this);
        this.onUpdateView = this.onUpdateView.bind(this);
        this.log.Info("visit-latest-events");
    }
    EventsComponent.prototype.subscribeToMotion = function () {
        var _this = this;
        // Legacy
        if (_environments_environment__WEBPACK_IMPORTED_MODULE_11__["kerberosConfig"].mqttLegacyServer != "") {
            var motionLegacySubscription = this._mqttLegacyService.observe('kerberos/' + this.userId + '/device/+/motion').subscribe(function (message) {
                var topic = message.topic.split("/")[3];
                _this.motion[topic] = Math.round(Date.now() / 1000);
            });
            this.motionLegacyObservable = motionLegacySubscription;
        }
        // New MQTT
        var motionSubscription = this._mqttService.observe('kerberos/' + this.userId + '/device/+/motion').subscribe(function (message) {
            var topic = message.topic.split("/")[3];
            _this.motion[topic] = Math.round(Date.now() / 1000);
        });
        this.motionObservable = motionSubscription;
    };
    EventsComponent.prototype.onUpdateView = function (view) {
        this.log.Action("switch-view", { view: view });
        this.viewStyleMode = "manual";
        this.viewStyle = view;
        if (view === "1") {
            this.viewStyleClass = "--one-column";
        }
        else if (view === "2") {
            this.viewStyleClass = "--two-columns";
        }
        else if (view === "3") {
            this.viewStyleClass = "--three-columns";
        }
        else if (view === "4") {
            this.viewStyleClass = "--four-columns";
        }
    };
    EventsComponent.prototype.ngOnInit = function () {
        var _this = this;
        this.mediaSubscription = this.media$.subscribe(function (media) {
            _this.media = media;
            _this.filterMedia();
        });
        this.devicesSubscription = this.devices$.subscribe(function (device) {
            _this.devicesAdded = device.devicesAdded;
            if (_this.viewStyleMode === "manual") {
                return;
            }
            if (device && device.cameras && device.cameras.length > 0) {
                var numberOfCameras = device.cameras.length;
                _this.viewStyle = "1";
                _this.viewStyleClass = "--one-column";
                if (numberOfCameras > 1 && numberOfCameras <= 4) {
                    _this.viewStyle = "2";
                    _this.viewStyleClass = "--two-columns";
                }
                else if (numberOfCameras > 4 && numberOfCameras <= 9) {
                    _this.viewStyle = "3";
                    _this.viewStyleClass = "--three-columns";
                }
                else {
                    _this.viewStyle = "4";
                    _this.viewStyleClass = "--four-columns";
                }
            }
        });
        this.sitesSubscription = this.sites$.subscribe(function (sites) {
            // Setting the sites
            if (sites == null) {
                sites = [];
            }
            _this.sites = sites.map(function (s) {
                return {
                    value: s.id,
                    text: s.name,
                    details: s,
                };
            });
        });
        this.subscriptionSubscription = this.subscription$.subscribe(function (subscription) {
            _this.subscription = subscription;
            _this.purchasedSubscription = _this.subscription.planPurchased;
            var credentials = subscription.credentials;
            var plan = subscription.plan;
            if (credentials &&
                credentials.amazon_access_key_id !== "" &&
                _this.credentials != credentials &&
                plan //&&
            //plan["level"] >= this.levels.Gold
            ) {
                _this.plan = plan;
                _this.credentials = credentials;
                _this.userId = _this.credentials.amazon_access_key_id;
                _this.subscribeToMotion();
            }
        });
        this.timerSubscription = this.timer.pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_2__["takeWhile"])(function () { return _this.alive; })).subscribe(function () {
            _this.store.dispatch(new _devices_store_actions__WEBPACK_IMPORTED_MODULE_5__["RequestMediaDevices"]());
        });
        this.profileSubscription = this.profile$.subscribe(function (profile) {
            _this.profile = profile;
            _this.profileCompleted = profile.profileCompleted;
        });
    };
    EventsComponent.prototype.goToCameras = function () {
        this.router.navigate(["/devices"]);
    };
    EventsComponent.prototype.getAllDevicesFromSites = function (sites) {
        // First let us get all the devices from all selected
        // sites in a single list.
        var selectedDevices = [];
        if (sites && sites.length > 0) {
            var _loop_1 = function (i) {
                var selectedSite = sites[i];
                var site = this_1.sites.find(function (s) { return s.details.id === selectedSite; });
                if (site && site.details && site.details.all_devices) {
                    selectedDevices = selectedDevices.concat(site.details.all_devices);
                }
            };
            var this_1 = this;
            for (var i = 0; i < sites.length; i++) {
                _loop_1(i);
            }
        }
        return selectedDevices;
    };
    EventsComponent.prototype.filterMedia = function () {
        var _this = this;
        var selectedDevices = this.getAllDevicesFromSites(this.selectedSites);
        if (this.media && this.media.length > 0) {
            this.latestMediaFiltered = this.media.filter(function (media) {
                return selectedDevices.indexOf(media.deviceKey) > -1 || _this.selectedSites.length === 0;
            }).filter(function (media) {
                return !_this.searchValue || _this.searchValue === "" || media.deviceName.includes(_this.searchValue) || media.deviceName.toLowerCase().includes(_this.searchValue.toLowerCase());
            }).sort(function (a, b) {
                if (a.active && !b.active) {
                    return -1;
                }
            });
        }
        else {
            this.latestMediaFiltered = [];
        }
    };
    EventsComponent.prototype.onChangeSites = function (sites) {
        this.selectedSites = sites;
        this.filterMedia();
    };
    EventsComponent.prototype.searching = function (value) {
        this.searchValue = value;
        this.filterMedia();
    };
    EventsComponent.prototype.getThumbnailUrl = function (media) {
        return media && media.atRuntimeMetadata && media.atRuntimeMetadata.thumbnailUrl
            ? media.atRuntimeMetadata.thumbnailUrl
            : "";
    };
    EventsComponent.prototype.getVideoUrl = function (media) {
        return media && media.atRuntimeMetadata && media.atRuntimeMetadata.videoUrl
            ? media.atRuntimeMetadata.videoUrl
            : "";
    };
    EventsComponent.prototype.getSpriteUrl = function (media) {
        return media && media.atRuntimeMetadata && media.atRuntimeMetadata.spriteUrl
            ? media.atRuntimeMetadata.spriteUrl
            : "";
    };
    EventsComponent.prototype.videoOptions = function (media) {
        var spriteUrl = this.getSpriteUrl(media);
        var thumbnailUrl = this.getThumbnailUrl(media);
        return Object(src_app_shared_utils__WEBPACK_IMPORTED_MODULE_14__["buildVideoPlayerOptions"])({
            videoUrl: this.getVideoUrl(media),
            spriteUrl: spriteUrl,
            spriteInterval: (media && media.metadata && media.metadata.spriteInterval) || 1,
            posterUrl: thumbnailUrl || "",
            autoplay: false,
            controls: true,
            playbackRates: [],
            controlBar: {
                pictureInPictureToggle: false,
                playbackRateMenuButton: false
            },
        });
    };
    EventsComponent.prototype.ngOnDestroy = function () {
        this.mediaSubscription.unsubscribe();
        this.devicesSubscription.unsubscribe();
        this.subscriptionSubscription.unsubscribe();
        this.profileSubscription.unsubscribe();
        this.timerSubscription.unsubscribe();
        this.sitesSubscription.unsubscribe();
        if (this.motionObservable) {
            this.motionObservable.unsubscribe();
        }
        if (this.motionLegacyObservable) {
            this.motionLegacyObservable.unsubscribe();
        }
    };
    EventsComponent.ctorParameters = function () { return [
        { type: _ngrx_store__WEBPACK_IMPORTED_MODULE_4__["Store"] },
        { type: _angular_router__WEBPACK_IMPORTED_MODULE_13__["Router"] },
        { type: ngx_mqtt__WEBPACK_IMPORTED_MODULE_10__["MqttService"], decorators: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_3__["Inject"], args: ['mqttNew',] }] },
        { type: ngx_mqtt__WEBPACK_IMPORTED_MODULE_10__["MqttService"], decorators: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_3__["Inject"], args: ['mqttLegacy',] }] },
        { type: _shared_logging_service__WEBPACK_IMPORTED_MODULE_12__["LoggingService"] }
    ]; };
    EventsComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_3__["Component"])({
            selector: 'events',
            template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! raw-loader!./events.component.html */ "./node_modules/raw-loader/dist/cjs.js!./src/app/home/events/events.component.html")).default,
            styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! ./events.component.scss */ "./src/app/home/events/events.component.scss")).default]
        }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__param"](2, Object(_angular_core__WEBPACK_IMPORTED_MODULE_3__["Inject"])('mqttNew')),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__param"](3, Object(_angular_core__WEBPACK_IMPORTED_MODULE_3__["Inject"])('mqttLegacy')),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:paramtypes", [_ngrx_store__WEBPACK_IMPORTED_MODULE_4__["Store"],
            _angular_router__WEBPACK_IMPORTED_MODULE_13__["Router"],
            ngx_mqtt__WEBPACK_IMPORTED_MODULE_10__["MqttService"],
            ngx_mqtt__WEBPACK_IMPORTED_MODULE_10__["MqttService"],
            _shared_logging_service__WEBPACK_IMPORTED_MODULE_12__["LoggingService"]])
    ], EventsComponent);
    return EventsComponent;
}());



/***/ }),

/***/ "./src/app/home/events/events.module.ts":
/*!**********************************************!*\
  !*** ./src/app/home/events/events.module.ts ***!
  \**********************************************/
/*! exports provided: EventsModule */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "EventsModule", function() { return EventsModule; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/forms */ "./node_modules/@angular/forms/fesm5/forms.js");
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/common */ "./node_modules/@angular/common/fesm5/common.js");
/* harmony import */ var _events_routes__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./events.routes */ "./src/app/home/events/events.routes.ts");
/* harmony import */ var _shared_widgets_widget_module__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../shared/widgets/widget.module */ "./src/app/shared/widgets/widget.module.ts");






var EventsModule = /** @class */ (function () {
    function EventsModule() {
    }
    EventsModule = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"])({
            imports: [
                _events_routes__WEBPACK_IMPORTED_MODULE_4__["EventsRoutes"].getAppRoutes(),
                _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormsModule"],
                _angular_common__WEBPACK_IMPORTED_MODULE_3__["CommonModule"],
                _shared_widgets_widget_module__WEBPACK_IMPORTED_MODULE_5__["WidgetModule"]
            ],
            declarations: _events_routes__WEBPACK_IMPORTED_MODULE_4__["EventsRoutes"].getDeclarations()
        })
    ], EventsModule);
    return EventsModule;
}());



/***/ }),

/***/ "./src/app/home/events/events.routes.ts":
/*!**********************************************!*\
  !*** ./src/app/home/events/events.routes.ts ***!
  \**********************************************/
/*! exports provided: EventsRoutes */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "EventsRoutes", function() { return EventsRoutes; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/router */ "./node_modules/@angular/router/fesm5/router.js");
/* harmony import */ var _events_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./events.component */ "./src/app/home/events/events.component.ts");



var EventsRoutes = /** @class */ (function () {
    function EventsRoutes() {
    }
    EventsRoutes.getDeclarations = function () {
        return [
            _events_component__WEBPACK_IMPORTED_MODULE_2__["EventsComponent"],
        ];
    };
    EventsRoutes.getAppRoutes = function () {
        return _angular_router__WEBPACK_IMPORTED_MODULE_1__["RouterModule"].forChild([
            {
                path: '',
                component: _events_component__WEBPACK_IMPORTED_MODULE_2__["EventsComponent"]
            },
        ]);
    };
    return EventsRoutes;
}());

;


/***/ })

}]);
//# sourceMappingURL=events-events-module.js.map