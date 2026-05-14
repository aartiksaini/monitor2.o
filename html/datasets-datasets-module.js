(window["webpackJsonp"] = window["webpackJsonp"] || []).push([["datasets-datasets-module"],{

/***/ "./node_modules/raw-loader/dist/cjs.js!./src/app/home/datasets/blocks/device/device.component.html":
/*!*********************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/home/datasets/blocks/device/device.component.html ***!
  \*********************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("<div class=\"col-lg-4 padding-bottom device-wrapper\">\n  <a [routerLink]=\"[cameraKey]\">\n    <div class=\"card\" [ngClass]=\"{'inactive': !active}\">\n      <div class=\"card-block\">\n        <div class=\"device-wrapper\">\n          <div class=\"device\">\n\n            <div class=\"type {{deviceType}}\"></div>\n\n            <div class=\"camera-name\">{{cameraName}}</div>\n\n            <div class=\"uptime\">\n              Device is online for {{uptime}}\n            </div>\n\n            <div [ngClass]=\"(active)?'status ok':'status not-ok'\">\n              <div class=\"last-updated\">Last updated {{secondsAgo}} seconds ago.</div>\n            </div>\n\n            <!--<div class=\"charts\">\n              <div class=\"chart temp-chart\">\n                <div #tempChart></div>\n                <div class=\"icon\"><i class=\"fa fa-thermometer-empty\" aria-hidden=\"true\"></i></div>\n                <div class=\"temperature\">{{lastTemperature}}°C</div>\n              </div>\n\n              <div class=\"chart wifi-chart\">\n                <div #wifiChart></div>\n                <div class=\"icon\"><i class=\"fa fa-wifi\" aria-hidden=\"true\"></i></div>\n                <div class=\"wifi\">{{lastWifiStrength}}%</div>\n              </div>\n            </div>-->\n          </div>\n        </div>\n      </div>\n      <div class=\"properties\">\n        <div class=\"col-md-4 number-of-images\" matTooltip=\"Number of images stored on this device\" matTooltipPosition=\"above\">\n          {{numberOfFiles}}\n          <span><i class=\"fa fa-file-video-o\" aria-hidden=\"true\"></i></span>\n        </div>\n        <div class=\"col-md-4 disk-size\" matTooltip=\"Percentage disk occupied\" matTooltipPosition=\"above\">\n          {{diskSize}}%\n          <span><i class=\"fa fa-database\" aria-hidden=\"true\"></i></span>\n        </div>\n        <div class=\"col-md-4 version\" matTooltip=\"Version of machinery running\" matTooltipPosition=\"above\">\n          v{{version}}\n        </div>\n      </div>\n    </div>\n  </a>\n  <div *ngIf=\"!active\" class=\"remove-device\" matTooltip=\"Remove device\" matTooltipPosition=\"above\">\n    <a (click)=\"removeDevice(event)\"><i class=\"fa fa-trash\"></i></a>\n  </div>\n</div>\n");

/***/ }),

/***/ "./node_modules/raw-loader/dist/cjs.js!./src/app/home/datasets/blocks/new/new.component.html":
/*!***************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/home/datasets/blocks/new/new.component.html ***!
  \***************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("<div class=\"add-device\">\n  <p class=\"lead\">\n    A dataset is a collection of images and videos that you can use to train your AI models. By labeling your dataset, you can train your AI models to recognize objects and events in your images and videos.\n  </p>\n  <div class=\"body\">\n    <div class=\"container\">\n      <div class=\"left\">\n        <h2>Information</h2>\n        <p class=\"description\">Provide some information about the dataset you are creating</p>\n        <label>\n          Title\n          <input placeholder=\"Title / Name\"/>\n        </label>\n        <label>\n          Description\n          <input placeholder=\"A short description\"/>\n        </label>\n      </div>\n      <div class=\"right\">\n        <h2>Metadata</h2>\n        <p class=\"description\">Specify the metadata that you want to collect for each image or video in this dataset</p>\n        <SelectInputField label=\"dataset type\" icon=\"datasets\" [default]=\"datasetType\" controlName=\"datasetType\" placeholder=\"Select a dataset type\" [items]=\"datasetTypes\"></SelectInputField>\n      </div>\n    </div>\n  </div>\n</div>");

/***/ }),

/***/ "./node_modules/raw-loader/dist/cjs.js!./src/app/home/datasets/datasets.component.html":
/*!*********************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/home/datasets/datasets.component.html ***!
  \*********************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("<Modal [open]=\"addDevice\" [closeEvent]=\"closeAllModals\" [draggable]=\"true\">\n  <ModalHeader [close]=\"this.closeAddDevice\">\n    <ng-container title>\n      Add a Dataset\n    </ng-container>\n  </ModalHeader>\n  <ModalBody>\n    <ng-container content>\n      <NewComponent></NewComponent>\n    </ng-container>\n  </ModalBody>\n  <ModalActions>\n    <ng-container left>\n      <ButtonField (click)=\"this.closeAddDevice()\" text=\"Cancel & Close\" type=\"outlined\" action=\"cross-circle\"></ButtonField>\n    </ng-container>\n    <ng-container right>\n      <ButtonField (click)=\"this.closeAddDevice()\" [text]=\"mode === 'edit' ? 'Save changes' : 'Add dataset'\" action=\"{{mode === 'edit' ? 'pen' : 'plus-circle'}}\"></ButtonField>\n    </ng-container>\n  </ModalActions>\n</Modal>\n\n<Modal [open]=\"openRemove\" [closeEvent]=\"closeAllModals\" [draggable]=\"true\">\n  <ModalHeader [close]=\"this.closeAddDevice\">\n    <ng-container title>\n      Remove device \"{{this.deviceToBeRemoved.name}}\"?\n    </ng-container>\n  </ModalHeader>\n  <ModalBody>\n    <ng-container content>\n      <p>Are you sure you want to remove device <strong>{{this.deviceToBeRemoved.name}}</strong>?</p>\n    </ng-container>\n  </ModalBody>\n  <ModalActions>\n    <ng-container left>\n      <ButtonField (click)=\"this.closeRemoveDevice()\" text=\"Cancel\" type=\"outlined\" action=\"cross-circle\"></ButtonField>\n    </ng-container>\n    <ng-container right>\n      <ButtonField (click)=\"this.removeDevice()\" text=\"Yes, remove\" type=\"alert\" action=\"trash\"></ButtonField>\n    </ng-container>\n  </ModalActions>\n</Modal>\n\n<div class=\"devices\">\n\n  <Breadcrumb\n    icon=\"assignment\"\n    level1=\"Dataset\"\n    level1link=\"\"\n    level2=\"Manage your datasets\"\n    activeLevel=\"1\">\n    <ButtonField  *ngIf=\"config.hideAddAgent === false\"\n      (click)=\"this.openAddDevice()\"\n      action=\"plus-circle\"\n      type=\"active\"\n      text=\"Add a dataset\"></ButtonField>\n  </Breadcrumb>\n\n  <InfoBox *ngIf=\"plan && plan.name === ''\"\n           type=\"info\"\n           text=\"Before you create datasets, you need to subscribe to a plan\"\n           [link]=\"['/subscription']\"></InfoBox>\n\n  <div class=\"control-bar\">\n    <div class=\"filtering\">\n      <SearchField [change]=\"searching\" placeholder=\"Search dataset..\"></SearchField>\n    </div>\n    <div class=\"sorting\">\n    </div>\n  </div><!-- .control-bar -->\n\n  <DatasetList [removeDevice]=\"this.openRemoveDevice\"\n               [devices]=\"this.camerasFiltered\"\n               [datasets]=\"this.datasets\"\n               [cloudKey]=\"cloudKey\"\n               [user]=\"user\"\n               [layout]=\"viewStyle\"\n               [plan]=\"plan\"></DatasetList>\n\n  <!--div class=\"device-grid\">\n  </div>-->\n  <div class=\"placeholder\">\n    <Placeholder *ngIf=\"plan && plan.name !== '' && camerasFiltered.length === 0 && config.hideAddAgent === false\"\n                 title=\"Set up your first CCTV Agent\"\n                 description=\"To use Droptocloud EdgeVision, first you need to configure your CCTV Agent. We support a wide range of USB, IP and RPi devices\"\n                 icon=\"plus-circle\"\n                 button=\"Add a CCTV Agent\"\n                 (click)=\"this.openAddDevice()\"></Placeholder>\n\n    <Placeholder *ngIf=\"plan && plan.name !== '' && camerasFiltered.length === 0 && config.hideAddAgent == true\"\n                 title=\"No devices are available\"\n                 description=\"Contact your administrator to assign you one or more devices.\"></Placeholder>\n\n    <Placeholder *ngIf=\"(!plan || plan.name === '')  && config.hideAddAgent === false\"\n                 title=\"Subscribe to a plan\"\n                 description=\"Before you can connect CCTV Agents, you will need to subscribe to a plan, to receive your Droptocloud EdgeVision credentials.\"\n                 icon=\"subscription\"\n                 button=\"Subscribe\"\n                 (click)=\"this.goToSubscriptions()\"></Placeholder>\n</div>\n");

/***/ }),

/***/ "./node_modules/raw-loader/dist/cjs.js!./src/app/home/datasets/pages/dataset-detail/blocks/camerainformation/camerainformation.component.html":
/*!****************************************************************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/home/datasets/pages/dataset-detail/blocks/camerainformation/camerainformation.component.html ***!
  \****************************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("<div class=\"new-camera\">\n  <h2>Device Information</h2>\n    <form *ngIf=\"cameraForm\" novalidate [formGroup]=\"cameraForm\">\n      <div class=\"grid-container --two-columns\">\n        <div class=\"column\">\n          <label [className]=\"this.cameraUpdated && this.cameraFormInvalidControls.indexOf('description') >= 0 ? 'error' : ''\">\n            Description\n            <input type=\"text\" placeholder=\"Briefly describe your device\" formControlName=\"description\">\n          </label>\n          <SelectInputField [error]=\"this.cameraFormInvalidControls.indexOf('cameraBrand') >= 0\" label=\"device brand\" icon=\"camera\"  controlName=\"cameraBrand\" [parentForm]=\"cameraForm\" [default]=\"cameraBrand\" [value]=\"cameraBrand\" [onChange]=\"changeBrand\" placeholder=\"Search a brand\" [items]=\"brands\"></SelectInputField>\n          <label [className]=\"this.cameraUpdated && this.cameraFormInvalidControls.indexOf('cameraModel') >= 0 ? 'error' : ''\">\n            Device model\n            <input type=\"text\" placeholder=\"Specify your model\" formControlName=\"cameraModel\">\n          </label>\n        </div>\n\n        <div class=\"column\">\n          <div class=\"camera-color\">\n            <label [className]=\"this.cameraUpdated && this.cameraFormInvalidControls.indexOf('color') >= 0 ? 'error' : ''\">\n              badge color (HEX)\n              <input type=\"text\" formControlName=\"color\" cpOutputFormat=\"hex\" cpAlphaChannel=\"disabled\" [(colorPicker)]=\"color\" [value]=\"color\" (colorPickerChange)=\"this.colorPickerChange(color)\" placeholder=\"e.g. #CCC\" >\n            </label>\n            <CameraBadge *ngIf=\"color !== ''\" [color]=\"color\"></CameraBadge>\n          </div>\n          <DateInputField [error]=\"this.cameraUpdated && this.cameraFormInvalidControls.indexOf('installationDate') >= 0\" [onChange]=\"changeInstallationDate\" [value]=\"installationDate\" label=\"installation date\" controlName=\"installationDate\" [parentForm]=\"cameraForm\" placeholder=\"Choose a date\"></DateInputField>\n          <DateInputField [error]=\"this.cameraUpdated && this.cameraFormInvalidControls.indexOf('lastMaintenance') >= 0\" [onChange]=\"changeMaintenanceDate\" [value]=\"lastMaintenance\" label=\"last maintenance\" controlName=\"lastMaintenance\" [parentForm]=\"cameraForm\" placeholder=\"Choose a date\"></DateInputField>\n        </div>\n      </div><!-- .grid-container -->\n    </form>\n</div>\n");

/***/ }),

/***/ "./node_modules/raw-loader/dist/cjs.js!./src/app/home/datasets/pages/dataset-detail/dataset-detail.component.html":
/*!************************************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/home/datasets/pages/dataset-detail/dataset-detail.component.html ***!
  \************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("<Modal class=\"modal\" [fullWidth]=\"true\" [open]=\"editDevice\" [closeEvent]=\"closeAllModals\" [draggable]=\"true\">\n  <ModalHeader [close]=\"this.closeEditDevice\">\n    <ng-container title>\n      Labeling\n    </ng-container>\n    <ng-container subtitle></ng-container>\n  </ModalHeader>\n  <ModalBody>\n    <ng-container content>\n      <div *ngIf=\"editDevice\">\n        <Labeler id=\"labeler\" [videosrc]=\"videoSrc\" type=\"labeler\"></Labeler>\n      </div>\n    </ng-container>\n  </ModalBody>\n  <ModalActions>\n  </ModalActions>\n</Modal>\n\n<div class=\"device-detail\">\n  <Breadcrumb\n    icon=\"photo\"\n    level1=\"Dataset Store1\"\n    level1link=\"\"\n    level2=\"All datasets\"\n    [level2link]=\"['/datasets']\"\n    level3link=\"\"\n    level4=\"\"\n    level4link=\"\"\n    activeLevel=\"3\">\n    <ButtonField\n      action=\"cog\"\n      type=\"active\"\n      text=\"Export dataset\"></ButtonField>\n  </Breadcrumb>\n\n  <div class=\"control-bar\">\n    <div (click)=\"changeToggle('overview')\" class=\"tab\" [ngClass]=\"{'active': true}\">\n      <SvgIcon icon=\"search\"></SvgIcon>\n      <span>Details</span>\n    </div>\n  </div><!-- .control-bar -->\n\n  <Labeler id=\"labeler\" [videosrc]=\"videoSrc\" type=\"labeler\"></Labeler>\n  \n  <SampleList [removeDevice]=\"this.openRemoveDevice\"\n               [devices]=\"this.camerasFiltered\"\n               [datasets]=\"this.datasets\"\n               [cloudKey]=\"cloudKey\"\n               [user]=\"user\"\n               [layout]=\"'grid'\"\n               [openSample]=\"showEditDevice\"\n               [plan]=\"plan\"></SampleList>\n\n</div>\n");

/***/ }),

/***/ "./src/app/home/datasets/blocks/device/device.component.scss":
/*!*******************************************************************!*\
  !*** ./src/app/home/datasets/blocks/device/device.component.scss ***!
  \*******************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("/*\n  Override SASS' handling of HSL(a) color functions, don't touch it and let CSS handle it itself.\n  This will enable the trick with variable alpha channels for CSS color variables (see below).\n*/\n/*\n  Function for defining (not only) vertical rhythm by multiplies of 12px\n    Examples:\n    width: size(2); (equals to \"width: 24px;\")\n    line-height: size(3); (equals to \"line-height: 36px;\")\n*/\n/*\n  Responsivity mixin for custom min-width styles\n    Examples:\n    @include break-from(450px) { ... }\n*/\n/*\n  Shared loading shimmer.\n  Keep size/radius/background-color in components so they can override per-use.\n*/\n:root {\n  /*\n    Usage:\n    - regular colors: \"color: var(--hub);\"\n    - transparent colors: \"color: hsla(var(--hub-hsl), 0.3);\" (mind the \"-hsl\" suffix in variable)\n  */\n  --hub: #84569f;\n  --hub-hsl: 278, 30%, 48%;\n  --hub-darker: hsl(278, 34%, 31%);\n  --hub-darker-hsl: 278, 34%, 31%;\n  --hub-transparent: hsla(278, 30%, 48%, 0.5);\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --enterprise: hsl(162, 24%, 38%);\n  --enterprise-hsl: 162, 24%, 38%;\n  --enterprise-darker: hsl(162, 26%, 26%);\n  --enterprise-darker-hsl: 162, 26%, 26%;\n  --vault: hsl(229, 25%, 45%);\n  --vault-hsl: 229, 25%, 45%;\n  --vault-darker: hsl(230, 28%, 31%);\n  --vault-darker-hsl: 230, 28%, 31%;\n  --secondary: hsl(0, 3%, 41%);\n  --secondary-hsl: 0, 3%, 41%;\n  --secondary-darker: hsl(0, 3%, 48%);\n  --secondary-darker-hsl: 0, 3%, 48%;\n  --text: hsl(0, 3%, 15%);\n  --text-hsl: 0, 3%, 15%;\n  --text-muted: hsl(0, 3%, 41%);\n  --text-muted-hsl: 0, 3%, 41%;\n  --text-light: hsl(0, 5%, 63%);\n  --text-light-hsl: 0, 5%, 63%;\n  --text-darker: hsl(0, 3%, 0%);\n  --card: hsl(0, 0%, 100%);\n  --card-hsl: 0, 0%, 100%;\n  --card-muted: hsl(0, 0%, 98%);\n  --card-muted-hsl: 0, 0%, 98%;\n  --card-transparent: hsla(0, 0%, 100%, 0.91);\n  --info: hsl(205, 74%, 53%);\n  --info-hsl: 205, 74%, 53%;\n  --info-darker: hsl(205, 71%, 41%);\n  --info-darker-hsl: 205, 71%, 41%;\n  --success: hsl(131, 31%, 52%);\n  --success-light: hsl(131, 100%, 90%);\n  --success-hsl: 131, 31%, 52%;\n  --success-darker: hsl(130, 35%, 39%);\n  --success-darker-hsl: 130, 35%, 39%;\n  --warning: hsl(47, 86%, 47%);\n  --warning-hsl: 47, 86%, 47%;\n  --alert: hsl(2, 58%, 48%);\n  --alert-darker: hsl(2, 63%, 36%);\n  --alert-darker-hsl: 2, 63%, 36%;\n  --alert-hsl: 2, 58%, 48%;\n  --gold: hsl(51, 100%, 48%);\n  --gold-darker: hsl(51, 100%, 36%);\n  --gold-darker-hsl: 51, 100%, 36%;\n  --gold-hsl: 51, 100%, 48%;\n  --bg: hsl(0, 5%, 93%);\n  --bg-hsl: 0, 5%, 93%;\n  --bg-muted: hsl(0, 4%, 89%);\n  --bg-muted-hsl: 0, 4%, 89%;\n  --bg-white: hsl(0, 0%, 100%);\n  --bg-white-hsl: 0, 0%, 100%;\n  --bg-active: hsla(0, 0%, 0%, 0.1);\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, #b255b4 58.33%, var(--oss) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, #b255b4 100%);\n  --border-gradient: linear-gradient(90deg, hsla(278, 30%, 48%, 1) 0%, rgb(241, 48, 41) 100%);\n  --device-active: hsla(131, 31%, 52%, 1);\n  --device-inactive: hsla(0, 3%, 41%, 1);\n  --device-idle: hsla(47, 86%, 47%, 1);\n  --device-motion: hsla(2, 58%, 48%, 1);\n  --marker: hsla(47, 86%, 47%, 1);\n  --link: var(--hub);\n  --media-controls: hsla(0, 0%, 100%, 1);\n  --media-controls-bg: hsla(0, 0%, 0%, 1);\n  --media-controls-bg-light: hsla(0, 0%, 0%, 0.7);\n  --media-bar-progress: hsla(0, 0%, 100%, 0.5);\n  --media-bar-hover: hsla(0, 0%, 100%, 0.8);\n  --media-bar-detection: hsla(278, 30%, 48%, 1);\n  --media-bar-detection-highlight: hsla(47, 86%, 47%, 1);\n  --radius: 4px;\n  --main-content-gutter: 24px;\n  --grid-columns: 1fr;\n}\n:root .game2reel {\n  --hub: hsl(49 100% 50%);\n  --hub-hsl: 49 100% 50%;\n  --hub-darker: hsl(49, 100%, 40%);\n  --hub-darker-hsl: 49, 100%, 40%;\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n}\n:root .wdc {\n  --hub: hsl(0 0% 50%);\n  --hub-hsl: 0 0% 50%;\n  --hub-darker: hsl(0, 0%, 0%);\n  --hub-darker-hsl: 0, 0%, 0%;\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n}\n@media only screen and (min-width: 769px) {\n  :root {\n    --main-content-gutter: 36px;\n  }\n}\n@media only screen and (min-width: 1216px) {\n  :root {\n    --main-content-gutter: 48px;\n  }\n}\nbody.dark-theme {\n  --text: hsl(0, 0%, 90%);\n  --text-hsl: 0, 0%, 90%;\n  --text-muted: hsl(0, 0%, 70%);\n  --text-muted-hsl: 0, 0%, 70%;\n  --text-light: hsl(0, 0%, 55%);\n  --text-light-hsl: 0, 0%, 55%;\n  --text-darker: hsl(0, 0%, 100%);\n  --card: hsl(0, 0%, 18%);\n  --card-hsl: 0, 0%, 18%;\n  --card-muted: hsl(0, 0%, 15%);\n  --card-muted-hsl: 0, 0%, 15%;\n  --card-transparent: hsla(0, 0%, 18%, 0.91);\n  --bg: hsl(0, 0%, 10%);\n  --bg-hsl: 0, 0%, 10%;\n  --bg-muted: hsl(0, 0%, 20%);\n  --bg-muted-hsl: 0, 0%, 20%;\n  --bg-white: hsl(0, 0%, 15%);\n  --bg-white-hsl: 0, 0%, 15%;\n  --bg-active: hsla(0, 0%, 100%, 0.1);\n  --link: hsl(0, 0%, 100%);\n}\nbody, .sidebar-panel, .block, .card, nav, header, .mat-card, .mat-dialog-container {\n  transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease;\n}\n/*\n  Usage:\n  @extend %box-shadow;\n*/\n.device-wrapper {\n  cursor: pointer;\n  padding-top: 20px;\n}\n.device-wrapper:hover > .card {\n  box-shadow: 0 0 17px 3px rgba(147, 55, 51, 0.4), 0 1px 1px rgba(147, 55, 51, 0.2);\n}\n.padding-bottom {\n  padding-bottom: 30px;\n}\ndiv.inactive {\n  opacity: 0.25;\n}\ndiv.charts {\n  position: relative;\n}\ndiv.charts:after {\n  content: \"\";\n  position: absolute;\n  top: 0;\n  left: 0;\n  width: 100%;\n  height: 100%;\n  background: #fff;\n  opacity: 0;\n}\n.remove-device {\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  transform: translate(-50%, -100%);\n  font-size: 25px;\n  font-family: \"Lato\", sans-serif;\n  color: var(--hub);\n  background: #fff;\n  width: 50px;\n  height: 50px;\n  display: table;\n  border-radius: 50%;\n  border: 2px solid #933735;\n}\n.remove-device a {\n  display: table-cell;\n  vertical-align: middle;\n  text-align: center;\n}\n.remove-device:hover {\n  color: #333;\n  border: 2px solid #333;\n}\ndiv.device {\n  background: var(--bg-white);\n  border-radius: 7px;\n  border-bottom-left-radius: 0;\n  border-bottom-right-radius: 0;\n  text-align: center;\n  position: relative;\n  padding: 10px;\n  padding-top: 50px;\n}\ndiv.device .uptime {\n  font-size: 13px;\n  font-family: \"Lato\", sans-serif;\n  color: #333;\n}\ndiv.device .status {\n  padding-bottom: 35px;\n  font-size: 13px;\n  font-family: \"Lato\", sans-serif;\n  color: var(--hub);\n}\ndiv.device .status .last-updated {\n  padding-top: 7px;\n  color: #9a9a9a;\n}\ndiv.device .camera-name {\n  font-size: 13px;\n  text-transform: uppercase;\n  letter-spacing: 3px;\n  padding-bottom: 12px;\n  margin-bottom: 12px;\n  color: var(--hub);\n  position: relative;\n}\ndiv.device .camera-name:after {\n  content: \"\";\n  background: var(--hub);\n  height: 1px;\n  width: 30px;\n  display: table;\n  position: absolute;\n  left: 50%;\n  bottom: 0;\n  transform: translateX(-50%);\n}\ndiv.device .type {\n  width: 75px;\n  height: 75px;\n  margin: 0 auto;\n  margin-bottom: 20px;\n  position: absolute;\n  top: -40px;\n  left: 50%;\n  transform: translateX(-50%);\n  border-radius: 50%;\n  padding: 10px;\n}\ndiv.device .type.docker {\n  background: url(/assets/images/docker.svg);\n  background-size: 60%;\n  background-position: center;\n  background-repeat: no-repeat;\n  background-color: var(--hub);\n}\ndiv.device .type.kerberos {\n  background: url(/assets/images/kerberos.svg);\n  background-size: 60%;\n  background-position: center;\n  background-repeat: no-repeat;\n  background-color: var(--hub);\n}\ndiv.device .type.rasp {\n  background: url(/assets/images/raspbian.svg);\n  background-size: 50%;\n  background-position: center;\n  background-repeat: no-repeat;\n  background-color: var(--hub);\n}\ndiv.device .type.docker.online, div.device .type.kerberos.online, div.device .type.rasp.online {\n  background-color: green;\n}\ndiv.device .chart {\n  position: relative;\n}\ndiv.device .icon {\n  color: var(--hub);\n  position: absolute;\n  top: 50%;\n  left: 0;\n  transform: translateY(-50%);\n  width: 30px;\n}\ndiv.device .icon i {\n  font-size: 18px;\n}\ndiv.device .temperature, div.device .wifi {\n  position: absolute;\n  top: 50%;\n  right: 0;\n  transform: translateY(-50%);\n  padding: 7px 5px;\n  border-radius: 50%;\n  color: var(--hub);\n  width: 50px;\n  text-align: center;\n}\ndiv.device .wifi {\n  color: #567182;\n}\ndiv.device .wifi-chart .icon {\n  color: #567182;\n}\n.properties {\n  display: table;\n  width: 100%;\n  padding-top: 20px;\n  background: #fff;\n}\n.properties > div {\n  background: var(--bg-white);\n  text-align: center;\n  padding: 15px 0;\n}\n.properties > div.number-of-images {\n  color: #333;\n  background: #f5f5f5;\n  border-top: 1px solid #ccc;\n  font-weight: bold;\n}\n.properties > div.number-of-images span {\n  margin-left: 7px;\n}\n.properties > div.disk-size {\n  color: #333;\n  background: #f5f5f5;\n  border-top: 1px solid #ccc;\n  font-weight: bold;\n}\n.properties > div.disk-size span {\n  margin-left: 7px;\n}\n.properties > div.version {\n  color: #333;\n  background: #f5f5f5;\n  border-top: 1px solid #ccc;\n}\n/* mobile */\n@media only screen and (max-width: 600px) {\n  div.properties .number-of-images,\ndiv.properties .disk-size {\n    display: none;\n  }\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi9hcHAva2VyYmVyb3Mubmcvc3JjL3Njc3MvX2FwcC52YXJpYWJsZXMuc2NzcyIsInNyYy9hcHAvaG9tZS9kYXRhc2V0cy9ibG9ja3MvZGV2aWNlL2RldmljZS5jb21wb25lbnQuc2NzcyIsIi9hcHAva2VyYmVyb3Mubmcvc3JjL2FwcC9ob21lL2RhdGFzZXRzL2Jsb2Nrcy9kZXZpY2UvZGV2aWNlLmNvbXBvbmVudC5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUdBOzs7Q0FBQTtBQU1BOzs7OztDQUFBO0FBNkNBOzs7O0NBQUE7QUFTQTs7O0NBQUE7QUEyQkE7RUFHRTs7OztHQUFBO0VBT0EsY0FBQTtFQUNBLHdCQUFBO0VBQ0EsZ0NBQUE7RUFDQSwrQkFBQTtFQUNBLDJDQUFBO0VBQ0EsdUJBQUE7RUFDQSxzQkFBQTtFQUNBLDhCQUFBO0VBQ0EsNkJBQUE7RUFFQSxnQ0FBQTtFQUNBLCtCQUFBO0VBQ0EsdUNBQUE7RUFDQSxzQ0FBQTtFQUNBLDJCQUFBO0VBQ0EsMEJBQUE7RUFDQSxrQ0FBQTtFQUNBLGlDQUFBO0VBRUEsNEJBQUE7RUFDQSwyQkFBQTtFQUNBLG1DQUFBO0VBQ0Esa0NBQUE7RUFFQSx1QkFBQTtFQUNBLHNCQUFBO0VBQ0EsNkJBQUE7RUFDQSw0QkFBQTtFQUNBLDZCQUFBO0VBQ0EsNEJBQUE7RUFDQSw2QkFBQTtFQUVBLHdCQUFBO0VBQ0EsdUJBQUE7RUFDQSw2QkFBQTtFQUNBLDRCQUFBO0VBQ0EsMkNBQUE7RUFFQSwwQkFBQTtFQUNBLHlCQUFBO0VBQ0EsaUNBQUE7RUFDQSxnQ0FBQTtFQUNBLDZCQUFBO0VBQ0Esb0NBQUE7RUFDQSw0QkFBQTtFQUNBLG9DQUFBO0VBQ0EsbUNBQUE7RUFDQSw0QkFBQTtFQUNBLDJCQUFBO0VBQ0EseUJBQUE7RUFDQSxnQ0FBQTtFQUNBLCtCQUFBO0VBQ0Esd0JBQUE7RUFDQSwwQkFBQTtFQUNBLGlDQUFBO0VBQ0EsZ0NBQUE7RUFDQSx5QkFBQTtFQUVBLHFCQUFBO0VBQ0Esb0JBQUE7RUFDQSwyQkFBQTtFQUNBLDBCQUFBO0VBQ0EsNEJBQUE7RUFDQSwyQkFBQTtFQUNBLGlDQUFBO0VBRUEsd0ZBQUE7RUFDQSw0RUFBQTtFQUVBLDJGQUFBO0VBRUEsdUNBQUE7RUFDQSxzQ0FBQTtFQUNBLG9DQUFBO0VBQ0EscUNBQUE7RUFFQSwrQkFBQTtFQUVBLGtCQUFBO0VBRUEsc0NBQUE7RUFDQSx1Q0FBQTtFQUNBLCtDQUFBO0VBQ0EsNENBQUE7RUFDQSx5Q0FBQTtFQUNBLDZDQUFBO0VBQ0Esc0RBQUE7RUFtQ0EsYUFBQTtFQUVBLDJCQUFBO0VBUUEsbUJBQUE7QUNoSUY7QURzRkU7RUFDRSx1QkFBQTtFQUNBLHNCQUFBO0VBQ0EsZ0NBQUE7RUFDQSwrQkFBQTtFQUNBLHVCQUFBO0VBQ0Esc0JBQUE7RUFDQSw4QkFBQTtFQUNBLDZCQUFBO0VBRUEsK0VBQUE7RUFDQSxzRkFBQTtBQ3JGSjtBRHdGRTtFQUNFLG9CQUFBO0VBQ0EsbUJBQUE7RUFDQSw0QkFBQTtFQUNBLDJCQUFBO0VBQ0EsdUJBQUE7RUFDQSxzQkFBQTtFQUNBLDhCQUFBO0VBQ0EsNkJBQUE7RUFFQSwrRUFBQTtFQUNBLHNGQUFBO0FDdkZKO0FENUZJO0VBdURKO0lBdUlJLDJCQUFBO0VDOUZGO0FBQ0Y7QUQzRkk7RUFpREo7SUEwSUksMkJBQUE7RUM1RkY7QUFDRjtBRG9HQTtFQUNFLHVCQUFBO0VBQ0Esc0JBQUE7RUFDQSw2QkFBQTtFQUNBLDRCQUFBO0VBQ0EsNkJBQUE7RUFDQSw0QkFBQTtFQUNBLCtCQUFBO0VBRUEsdUJBQUE7RUFDQSxzQkFBQTtFQUNBLDZCQUFBO0VBQ0EsNEJBQUE7RUFDQSwwQ0FBQTtFQUVBLHFCQUFBO0VBQ0Esb0JBQUE7RUFDQSwyQkFBQTtFQUNBLDBCQUFBO0VBQ0EsMkJBQUE7RUFDQSwwQkFBQTtFQUNBLG1DQUFBO0VBRUEsd0JBQUE7QUNwR0Y7QUR3R0E7RUFDRSwrRUFBQTtBQ3JHRjtBRDBHQTs7O0NBQUE7QUU1UUE7RUFDRSxlQUFBO0VBQ0EsaUJBQUE7QUR5S0Y7QUN2S0k7RUFDRSxpRkFBQTtBRHlLTjtBQ3BLQTtFQUNFLG9CQUFBO0FEdUtGO0FDcEtBO0VBQ0UsYUFBQTtBRHVLRjtBQ3BLQTtFQUNFLGtCQUFBO0FEdUtGO0FDdEtFO0VBQ0UsV0FBQTtFQUNBLGtCQUFBO0VBQ0EsTUFBQTtFQUNBLE9BQUE7RUFDQSxXQUFBO0VBQ0EsWUFBQTtFQUNBLGdCQUFBO0VBQ0EsVUFBQTtBRHdLSjtBQ3BLQTtFQUNFLGtCQUFBO0VBQ0EsUUFBQTtFQUNBLFNBQUE7RUFFQSxpQ0FBQTtFQUNBLGVBQUE7RUFDQSwrQkFBQTtFQUNBLGlCQUFBO0VBQ0EsZ0JBQUE7RUFDQSxXQUFBO0VBQ0EsWUFBQTtFQUNBLGNBQUE7RUFDQSxrQkFBQTtFQUNBLHlCQUFBO0FEdUtGO0FDcktFO0VBQ0UsbUJBQUE7RUFDQSxzQkFBQTtFQUNBLGtCQUFBO0FEdUtKO0FDbktBO0VBQ0UsV0FBQTtFQUNBLHNCQUFBO0FEc0tGO0FDbktBO0VBQ0UsMkJBQUE7RUFDQSxrQkFBQTtFQUNBLDRCQUFBO0VBQ0EsNkJBQUE7RUFDQSxrQkFBQTtFQUNBLGtCQUFBO0VBQ0EsYUFBQTtFQUNBLGlCQUFBO0FEc0tGO0FDcEtFO0VBQ0UsZUFBQTtFQUNBLCtCQUFBO0VBQ0EsV0FBQTtBRHNLSjtBQ25LRTtFQUNFLG9CQUFBO0VBQ0EsZUFBQTtFQUNBLCtCQUFBO0VBQ0EsaUJBQUE7QURxS0o7QUNuS0k7RUFDRSxnQkFBQTtFQUNBLGNBQUE7QURxS047QUNqS0U7RUFDRSxlQUFBO0VBQ0EseUJBQUE7RUFDQSxtQkFBQTtFQUNBLG9CQUFBO0VBQ0EsbUJBQUE7RUFDQSxpQkFBQTtFQUNBLGtCQUFBO0FEbUtKO0FDaktJO0VBQ0UsV0FBQTtFQUNBLHNCQUFBO0VBQ0EsV0FBQTtFQUNBLFdBQUE7RUFDQSxjQUFBO0VBQ0Esa0JBQUE7RUFDQSxTQUFBO0VBQ0EsU0FBQTtFQUNBLDJCQUFBO0FEbUtOO0FDL0pFO0VBQ0UsV0FBQTtFQUNBLFlBQUE7RUFDQSxjQUFBO0VBQ0EsbUJBQUE7RUFDQSxrQkFBQTtFQUNBLFVBQUE7RUFDQSxTQUFBO0VBQ0EsMkJBQUE7RUFDQSxrQkFBQTtFQUNBLGFBQUE7QURpS0o7QUMvSkk7RUFDRSwwQ0FBQTtFQUNBLG9CQUFBO0VBQ0EsMkJBQUE7RUFDQSw0QkFBQTtFQUNBLDRCQUFBO0FEaUtOO0FDOUpJO0VBQ0UsNENBQUE7RUFDQSxvQkFBQTtFQUNBLDJCQUFBO0VBQ0EsNEJBQUE7RUFDQSw0QkFBQTtBRGdLTjtBQzdKSTtFQUNFLDRDQUFBO0VBQ0Esb0JBQUE7RUFDQSwyQkFBQTtFQUNBLDRCQUFBO0VBQ0EsNEJBQUE7QUQrSk47QUM1Skk7RUFHRSx1QkFBQTtBRDRKTjtBQ3hKRTtFQUNFLGtCQUFBO0FEMEpKO0FDdkpFO0VBQ0UsaUJBQUE7RUFDQSxrQkFBQTtFQUNBLFFBQUE7RUFDQSxPQUFBO0VBQ0EsMkJBQUE7RUFDQSxXQUFBO0FEeUpKO0FDdkpJO0VBQ0UsZUFBQTtBRHlKTjtBQ3JKRTtFQUNFLGtCQUFBO0VBQ0EsUUFBQTtFQUNBLFFBQUE7RUFDQSwyQkFBQTtFQUNBLGdCQUFBO0VBQ0Esa0JBQUE7RUFDQSxpQkFBQTtFQUNBLFdBQUE7RUFDQSxrQkFBQTtBRHVKSjtBQ3BKRTtFQUNFLGNBQUE7QURzSko7QUNsSkk7RUFDRSxjQUFBO0FEb0pOO0FDMUlBO0VBQ0UsY0FBQTtFQUNBLFdBQUE7RUFDQSxpQkFBQTtFQUNBLGdCQUFBO0FENElGO0FDMUlFO0VBQ0UsMkJBQUE7RUFDQSxrQkFBQTtFQUNBLGVBQUE7QUQ0SUo7QUMxSUk7RUFDRSxXQUFBO0VBQ0EsbUJBQUE7RUFDQSwwQkFBQTtFQUNBLGlCQUFBO0FENElOO0FDMUlNO0VBQ0UsZ0JBQUE7QUQ0SVI7QUN4SUk7RUFDRSxXQUFBO0VBQ0EsbUJBQUE7RUFDQSwwQkFBQTtFQUNBLGlCQUFBO0FEMElOO0FDeElNO0VBQ0UsZ0JBQUE7QUQwSVI7QUN0SUk7RUFDRSxXQUFBO0VBQ0EsbUJBQUE7RUFDQSwwQkFBQTtBRHdJTjtBQ2xJQSxXQUFBO0FBQ0E7RUFDRTs7SUFFRSxhQUFBO0VEcUlGO0FBQ0YiLCJmaWxlIjoic3JjL2FwcC9ob21lL2RhdGFzZXRzL2Jsb2Nrcy9kZXZpY2UvZGV2aWNlLmNvbXBvbmVudC5zY3NzIiwic291cmNlc0NvbnRlbnQiOlsiXG4vLyA9PT09PT09PT09IEZVTkNUSU9OUyAmIE1JWElOUyA9PT09PT09PT09IC8vXG5cbi8qXG4gIE92ZXJyaWRlIFNBU1MnIGhhbmRsaW5nIG9mIEhTTChhKSBjb2xvciBmdW5jdGlvbnMsIGRvbid0IHRvdWNoIGl0IGFuZCBsZXQgQ1NTIGhhbmRsZSBpdCBpdHNlbGYuXG4gIFRoaXMgd2lsbCBlbmFibGUgdGhlIHRyaWNrIHdpdGggdmFyaWFibGUgYWxwaGEgY2hhbm5lbHMgZm9yIENTUyBjb2xvciB2YXJpYWJsZXMgKHNlZSBiZWxvdykuXG4qL1xuQGZ1bmN0aW9uIGhzbGEoJGFyZ3MuLi4pIHsgQHJldHVybiAjeydoc2xhKCN7JGFyZ3N9KSd9OyB9XG5cbi8qXG4gIEZ1bmN0aW9uIGZvciBkZWZpbmluZyAobm90IG9ubHkpIHZlcnRpY2FsIHJoeXRobSBieSBtdWx0aXBsaWVzIG9mIDEycHhcbiAgICBFeGFtcGxlczpcbiAgICB3aWR0aDogc2l6ZSgyKTsgKGVxdWFscyB0byBcIndpZHRoOiAyNHB4O1wiKVxuICAgIGxpbmUtaGVpZ2h0OiBzaXplKDMpOyAoZXF1YWxzIHRvIFwibGluZS1oZWlnaHQ6IDM2cHg7XCIpXG4qL1xuQGZ1bmN0aW9uIHNpemUoJG11bHRpcGxpZXIpIHtcbiAgQHJldHVybiAkbXVsdGlwbGllciAqIDEycHg7XG59XG5cbi8vIEJ1bG1hIGJyZWFrcG9pbnRzXG4kZ2FwOiAzMnB4O1xuJG1vYmlsZTogNDgwcHg7XG4kdGFibGV0OiA3NjlweDtcbiRkZXNrdG9wOlx0OTYwcHggKyAoMiAqICRnYXApO1xuJHdpZGVzY3JlZW46XHQxMTUycHggKyAoMiAqICRnYXApO1xuJGZ1bGxoZDogMTM0NHB4ICsgKDIgKiAkZ2FwKTtcbiRzdXBlcndpZGU6IDE5MjBweCArICgyICogJGdhcCk7XG4kdWx0cmF3aWRlOiAyNDAwcHggKyAoMiAqICRnYXApO1xuXG4vLyBSZXNwb25zaXZlIG1peGluIChCdWxtYSdzKVxuQG1peGluIGJyZWFrKCRtZWRpYSkge1xuICBAaWYgJG1lZGlhID09IG0ge1xuICAgIEBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogJG1vYmlsZSkgeyBAY29udGVudDsgfVxuICB9XG4gIEBlbHNlIGlmICRtZWRpYSA9PSB0IHtcbiAgICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICR0YWJsZXQpIHsgQGNvbnRlbnQ7IH1cbiAgfVxuICBAZWxzZSBpZiAkbWVkaWEgPT0gZCB7XG4gICAgQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAkZGVza3RvcCkgeyBAY29udGVudDsgfVxuICB9XG4gIEBlbHNlIGlmICRtZWRpYSA9PSB3IHtcbiAgICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICR3aWRlc2NyZWVuKSB7IEBjb250ZW50OyB9XG4gIH1cbiAgQGVsc2UgaWYgJG1lZGlhID09IGYge1xuICAgIEBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogJGZ1bGxoZCkgeyBAY29udGVudDsgfVxuICB9XG4gIEBlbHNlIGlmICRtZWRpYSA9PSBzIHtcbiAgICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICRzdXBlcndpZGUpIHsgQGNvbnRlbnQ7IH1cbiAgfVxuICBAZWxzZSBpZiAkbWVkaWEgPT0gdSB7XG4gICAgQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAkdWx0cmF3aWRlKSB7IEBjb250ZW50OyB9XG4gIH1cbn1cblxuLypcbiAgUmVzcG9uc2l2aXR5IG1peGluIGZvciBjdXN0b20gbWluLXdpZHRoIHN0eWxlc1xuICAgIEV4YW1wbGVzOlxuICAgIEBpbmNsdWRlIGJyZWFrLWZyb20oNDUwcHgpIHsgLi4uIH1cbiovXG5AbWl4aW4gYnJlYWstZnJvbSgkc2l6ZSkge1xuICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICRzaXplKSB7IEBjb250ZW50OyB9XG59XG5cbi8qXG4gIFNoYXJlZCBsb2FkaW5nIHNoaW1tZXIuXG4gIEtlZXAgc2l6ZS9yYWRpdXMvYmFja2dyb3VuZC1jb2xvciBpbiBjb21wb25lbnRzIHNvIHRoZXkgY2FuIG92ZXJyaWRlIHBlci11c2UuXG4qL1xuQG1peGluIGxvYWRpbmctc2hpbW1lcihcbiAgJGR1cmF0aW9uOiAycyxcbiAgJHRpbWluZzogZWFzZS1pbi1vdXQsXG4gICRhbmdsZTogOTBkZWcsXG4gICRzdGFydDogaHNsYSh2YXIoLS1jYXJkLWhzbCksIDAuODIpLFxuICAkbWlkZGxlOiBoc2xhKHZhcigtLXRleHQtbGlnaHQtaHNsKSwgMC4xMiksXG4gICRlbmQ6IGhzbGEodmFyKC0tY2FyZC1oc2wpLCAwLjgyKSxcbiAgJGJhY2tncm91bmQtc2l6ZTogMjAwJSAxMDAlXG4pIHtcbiAgYmFja2dyb3VuZC1pbWFnZTogbGluZWFyLWdyYWRpZW50KFxuICAgICRhbmdsZSxcbiAgICAkc3RhcnQgMCUsXG4gICAgJG1pZGRsZSA1MCUsXG4gICAgJGVuZCAxMDAlXG4gICk7XG4gIGJhY2tncm91bmQtc2l6ZTogJGJhY2tncm91bmQtc2l6ZTtcbiAgYW5pbWF0aW9uOiBsb2FkaW5nLWFuaW1hdGlvbiAkZHVyYXRpb24gJHRpbWluZyBpbmZpbml0ZTtcbiAgd2lsbC1jaGFuZ2U6IGJhY2tncm91bmQtcG9zaXRpb247XG59XG5cblxuLy8gPT09PT09PT09PSBWQVJJQUJMRVMgPT09PT09PT09PSAvL1xuXG46cm9vdCB7XG5cbiAgLy8gLS0tLS0tLS0tLSBDT0xPUlMgLS0tLS0tLS0tLSAvL1xuICAvKlxuICAgIFVzYWdlOlxuICAgIC0gcmVndWxhciBjb2xvcnM6IFwiY29sb3I6IHZhcigtLWh1Yik7XCJcbiAgICAtIHRyYW5zcGFyZW50IGNvbG9yczogXCJjb2xvcjogaHNsYSh2YXIoLS1odWItaHNsKSwgMC4zKTtcIiAobWluZCB0aGUgXCItaHNsXCIgc3VmZml4IGluIHZhcmlhYmxlKVxuICAqL1xuXG4gIC8vIEhVQlxuICAtLWh1YjogIzg0NTY5ZjtcbiAgLS1odWItaHNsOiAyNzgsIDMwJSwgNDglO1xuICAtLWh1Yi1kYXJrZXI6IGhzbCgyNzgsIDM0JSwgMzElKTtcbiAgLS1odWItZGFya2VyLWhzbDogMjc4LCAzNCUsIDMxJTtcbiAgLS1odWItdHJhbnNwYXJlbnQ6IGhzbGEoMjc4LCAzMCUsIDQ4JSwgMC41KTtcbiAgLS1vc3M6IGhzbCgyLCA0OCUsIDM5JSk7XG4gIC0tb3NzLWhzbDogMiwgNDglLCAzOSU7XG4gIC0tb3NzLWRhcmtlcjogaHNsKDIsIDUyJSwgMjUlKTtcbiAgLS1vc3MtZGFya2VyLWhzbDogMiwgNTIlLCAyNSU7XG5cbiAgLS1lbnRlcnByaXNlOiBoc2woMTYyLCAyNCUsIDM4JSk7XG4gIC0tZW50ZXJwcmlzZS1oc2w6IDE2MiwgMjQlLCAzOCU7XG4gIC0tZW50ZXJwcmlzZS1kYXJrZXI6IGhzbCgxNjIsIDI2JSwgMjYlKTtcbiAgLS1lbnRlcnByaXNlLWRhcmtlci1oc2w6IDE2MiwgMjYlLCAyNiU7XG4gIC0tdmF1bHQ6IGhzbCgyMjksIDI1JSwgNDUlKTtcbiAgLS12YXVsdC1oc2w6IDIyOSwgMjUlLCA0NSU7XG4gIC0tdmF1bHQtZGFya2VyOiBoc2woMjMwLCAyOCUsIDMxJSk7XG4gIC0tdmF1bHQtZGFya2VyLWhzbDogMjMwLCAyOCUsIDMxJTtcblxuICAtLXNlY29uZGFyeTogaHNsKDAsIDMlLCA0MSUpO1xuICAtLXNlY29uZGFyeS1oc2w6IDAsIDMlLCA0MSU7XG4gIC0tc2Vjb25kYXJ5LWRhcmtlcjogaHNsKDAsIDMlLCA0OCUpO1xuICAtLXNlY29uZGFyeS1kYXJrZXItaHNsOiAwLCAzJSwgNDglO1xuXG4gIC0tdGV4dDogaHNsKDAsIDMlLCAxNSUpO1xuICAtLXRleHQtaHNsOiAwLCAzJSwgMTUlO1xuICAtLXRleHQtbXV0ZWQ6IGhzbCgwLCAzJSwgNDElKTtcbiAgLS10ZXh0LW11dGVkLWhzbDogMCwgMyUsIDQxJTtcbiAgLS10ZXh0LWxpZ2h0OiBoc2woMCwgNSUsIDYzJSk7XG4gIC0tdGV4dC1saWdodC1oc2w6IDAsIDUlLCA2MyU7XG4gIC0tdGV4dC1kYXJrZXI6IGhzbCgwLCAzJSwgMCUpO1xuXG4gIC0tY2FyZDogaHNsKDAsIDAlLCAxMDAlKTtcbiAgLS1jYXJkLWhzbDogMCwgMCUsIDEwMCU7XG4gIC0tY2FyZC1tdXRlZDogaHNsKDAsIDAlLCA5OCUpO1xuICAtLWNhcmQtbXV0ZWQtaHNsOiAwLCAwJSwgOTglO1xuICAtLWNhcmQtdHJhbnNwYXJlbnQ6IGhzbGEoMCwgMCUsIDEwMCUsIDAuOTEpO1xuXG4gIC0taW5mbzogaHNsKDIwNSwgNzQlLCA1MyUpO1xuICAtLWluZm8taHNsOiAyMDUsIDc0JSwgNTMlO1xuICAtLWluZm8tZGFya2VyOiBoc2woMjA1LCA3MSUsIDQxJSk7XG4gIC0taW5mby1kYXJrZXItaHNsOiAyMDUsIDcxJSwgNDElO1xuICAtLXN1Y2Nlc3M6IGhzbCgxMzEsIDMxJSwgNTIlKTtcbiAgLS1zdWNjZXNzLWxpZ2h0OiBoc2woMTMxLCAxMDAlLCA5MCUpO1xuICAtLXN1Y2Nlc3MtaHNsOiAxMzEsIDMxJSwgNTIlO1xuICAtLXN1Y2Nlc3MtZGFya2VyOiBoc2woMTMwLCAzNSUsIDM5JSk7XG4gIC0tc3VjY2Vzcy1kYXJrZXItaHNsOiAxMzAsIDM1JSwgMzklO1xuICAtLXdhcm5pbmc6IGhzbCg0NywgODYlLCA0NyUpO1xuICAtLXdhcm5pbmctaHNsOiA0NywgODYlLCA0NyU7XG4gIC0tYWxlcnQ6IGhzbCgyLCA1OCUsIDQ4JSk7XG4gIC0tYWxlcnQtZGFya2VyOiBoc2woMiwgNjMlLCAzNiUpO1xuICAtLWFsZXJ0LWRhcmtlci1oc2w6IDIsIDYzJSwgMzYlO1xuICAtLWFsZXJ0LWhzbDogMiwgNTglLCA0OCU7XG4gIC0tZ29sZDogaHNsKDUxLCAxMDAlLCA0OCUpO1xuICAtLWdvbGQtZGFya2VyOiBoc2woNTEsIDEwMCUsIDM2JSk7XG4gIC0tZ29sZC1kYXJrZXItaHNsOiA1MSwgMTAwJSwgMzYlO1xuICAtLWdvbGQtaHNsOiA1MSwgMTAwJSwgNDglO1xuXG4gIC0tYmc6IGhzbCgwLCA1JSwgOTMlKTtcbiAgLS1iZy1oc2w6IDAsIDUlLCA5MyU7XG4gIC0tYmctbXV0ZWQ6IGhzbCgwLCA0JSwgODklKTtcbiAgLS1iZy1tdXRlZC1oc2w6IDAsIDQlLCA4OSU7XG4gIC0tYmctd2hpdGU6IGhzbCgwLCAwJSwgMTAwJSk7XG4gIC0tYmctd2hpdGUtaHNsOiAwLCAwJSwgMTAwJTtcbiAgLS1iZy1hY3RpdmU6IGhzbGEoMCwgMCUsIDAlLCAwLjEpO1xuXG4gIC0tdXBwZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgI2IyNTViNCA1OC4zMyUsIHZhcigtLW9zcykgMTAwJSk7XG4gIC0tdXBwZXItZ3JhZGllbnQtbW9iaWxlOiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsICNiMjU1YjQgMTAwJSk7XG5cbiAgLS1ib3JkZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgaHNsYSgyNzgsIDMwJSwgNDglLCAxKSAwJSwgcmdiKDI0MSwgNDgsIDQxKSAxMDAlKTtcblxuICAtLWRldmljZS1hY3RpdmU6IGhzbGEoMTMxLCAzMSUsIDUyJSwgMSk7XG4gIC0tZGV2aWNlLWluYWN0aXZlOiBoc2xhKDAsIDMlLCA0MSUsIDEpO1xuICAtLWRldmljZS1pZGxlOiBoc2xhKDQ3LCA4NiUsIDQ3JSwgMSk7XG4gIC0tZGV2aWNlLW1vdGlvbjogaHNsYSgyLCA1OCUsIDQ4JSwgMSk7XG5cbiAgLS1tYXJrZXI6IGhzbGEoNDcsIDg2JSwgNDclLCAxKTtcblxuICAtLWxpbms6IHZhcigtLWh1Yik7XG5cbiAgLS1tZWRpYS1jb250cm9sczogaHNsYSgwLCAwJSwgMTAwJSwgMSk7XG4gIC0tbWVkaWEtY29udHJvbHMtYmc6IGhzbGEoMCwgMCUsIDAlLCAxKTtcbiAgLS1tZWRpYS1jb250cm9scy1iZy1saWdodDogaHNsYSgwLCAwJSwgMCUsIDAuNyk7XG4gIC0tbWVkaWEtYmFyLXByb2dyZXNzOiBoc2xhKDAsIDAlLCAxMDAlLCAwLjUpO1xuICAtLW1lZGlhLWJhci1ob3ZlcjogaHNsYSgwLCAwJSwgMTAwJSwgMC44KTtcbiAgLS1tZWRpYS1iYXItZGV0ZWN0aW9uOiBoc2xhKDI3OCwgMzAlLCA0OCUsIDEpO1xuICAtLW1lZGlhLWJhci1kZXRlY3Rpb24taGlnaGxpZ2h0OiBoc2xhKDQ3LCA4NiUsIDQ3JSwgMSk7XG5cbiAgLy8gR0FNRTJSRUVMXG4gIC5nYW1lMnJlZWwge1xuICAgIC0taHViOiBoc2woNDkgMTAwJSA1MCUpO1xuICAgIC0taHViLWhzbDogNDkgMTAwJSA1MCU7XG4gICAgLS1odWItZGFya2VyOiBoc2woNDksIDEwMCUsIDQwJSk7XG4gICAgLS1odWItZGFya2VyLWhzbDogNDksIDEwMCUsIDQwJTtcbiAgICAtLW9zczogaHNsKDIsIDQ4JSwgMzklKTtcbiAgICAtLW9zcy1oc2w6IDIsIDQ4JSwgMzklO1xuICAgIC0tb3NzLWRhcmtlcjogaHNsKDIsIDUyJSwgMjUlKTtcbiAgICAtLW9zcy1kYXJrZXItaHNsOiAyLCA1MiUsIDI1JTtcblxuICAgIC0tdXBwZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG4gICAgLS11cHBlci1ncmFkaWVudC1tb2JpbGU6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG4gIH1cblxuICAud2RjIHtcbiAgICAtLWh1YjogaHNsKDAgMCUgNTAlKTtcbiAgICAtLWh1Yi1oc2w6IDAgMCUgNTAlO1xuICAgIC0taHViLWRhcmtlcjogaHNsKDAsIDAlLCAwJSk7XG4gICAgLS1odWItZGFya2VyLWhzbDogMCwgMCUsIDAlO1xuICAgIC0tb3NzOiBoc2woMiwgNDglLCAzOSUpO1xuICAgIC0tb3NzLWhzbDogMiwgNDglLCAzOSU7XG4gICAgLS1vc3MtZGFya2VyOiBoc2woMiwgNTIlLCAyNSUpO1xuICAgIC0tb3NzLWRhcmtlci1oc2w6IDIsIDUyJSwgMjUlO1xuXG4gICAgLS11cHBlci1ncmFkaWVudDogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCB2YXIoLS1odWItZGFya2VyKSAxMDAlKTtcbiAgICAtLXVwcGVyLWdyYWRpZW50LW1vYmlsZTogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCB2YXIoLS1odWItZGFya2VyKSAxMDAlKTtcbiAgfVxuXG5cblxuICAvLyAtLS0tLS0tLS0tIFVJIC0tLS0tLS0tLS0gLy9cblxuICAtLXJhZGl1czogNHB4O1xuXG4gIC0tbWFpbi1jb250ZW50LWd1dHRlcjogMjRweDsgLy8gbWFyZ2lucyBiZXR3ZWVuIG1haW4gY29udGVudCBhbmQgc2lkZWJhci92aWV3cG9ydFxuICBAaW5jbHVkZSBicmVhayh0KSB7XG4gICAgLS1tYWluLWNvbnRlbnQtZ3V0dGVyOiAzNnB4O1xuICB9XG4gIEBpbmNsdWRlIGJyZWFrKHcpIHtcbiAgICAtLW1haW4tY29udGVudC1ndXR0ZXI6IDQ4cHg7XG4gIH1cblxuICAtLWdyaWQtY29sdW1uczogMWZyO1xuXG59XG5cbi8vID09PT09PT09PT0gREFSSyBUSEVNRSA9PT09PT09PT09IC8vXG5cbmJvZHkuZGFyay10aGVtZSB7XG4gIC0tdGV4dDogaHNsKDAsIDAlLCA5MCUpO1xuICAtLXRleHQtaHNsOiAwLCAwJSwgOTAlO1xuICAtLXRleHQtbXV0ZWQ6IGhzbCgwLCAwJSwgNzAlKTtcbiAgLS10ZXh0LW11dGVkLWhzbDogMCwgMCUsIDcwJTtcbiAgLS10ZXh0LWxpZ2h0OiBoc2woMCwgMCUsIDU1JSk7XG4gIC0tdGV4dC1saWdodC1oc2w6IDAsIDAlLCA1NSU7XG4gIC0tdGV4dC1kYXJrZXI6IGhzbCgwLCAwJSwgMTAwJSk7XG5cbiAgLS1jYXJkOiBoc2woMCwgMCUsIDE4JSk7XG4gIC0tY2FyZC1oc2w6IDAsIDAlLCAxOCU7XG4gIC0tY2FyZC1tdXRlZDogaHNsKDAsIDAlLCAxNSUpO1xuICAtLWNhcmQtbXV0ZWQtaHNsOiAwLCAwJSwgMTUlO1xuICAtLWNhcmQtdHJhbnNwYXJlbnQ6IGhzbGEoMCwgMCUsIDE4JSwgMC45MSk7XG5cbiAgLS1iZzogaHNsKDAsIDAlLCAxMCUpO1xuICAtLWJnLWhzbDogMCwgMCUsIDEwJTtcbiAgLS1iZy1tdXRlZDogaHNsKDAsIDAlLCAyMCUpO1xuICAtLWJnLW11dGVkLWhzbDogMCwgMCUsIDIwJTtcbiAgLS1iZy13aGl0ZTogaHNsKDAsIDAlLCAxNSUpO1xuICAtLWJnLXdoaXRlLWhzbDogMCwgMCUsIDE1JTtcbiAgLS1iZy1hY3RpdmU6IGhzbGEoMCwgMCUsIDEwMCUsIDAuMSk7XG5cbiAgLS1saW5rOiBoc2woMCwgMCUsIDEwMCUpO1xufVxuXG4vLyBUaGVtZSB0cmFuc2l0aW9uIGZvciBzbW9vdGggZGFyayBtb2RlIHN3aXRjaGluZ1xuYm9keSwgLnNpZGViYXItcGFuZWwsIC5ibG9jaywgLmNhcmQsIG5hdiwgaGVhZGVyLCAubWF0LWNhcmQsIC5tYXQtZGlhbG9nLWNvbnRhaW5lciB7XG4gIHRyYW5zaXRpb246IGJhY2tncm91bmQtY29sb3IgMC4zcyBlYXNlLCBjb2xvciAwLjNzIGVhc2UsIGJvcmRlci1jb2xvciAwLjNzIGVhc2U7XG59XG5cblxuLy8gPT09PT09PT09PSBQTEFDRUhPTERFUlMgPT09PT09PT09PSAvL1xuLypcbiAgVXNhZ2U6XG4gIEBleHRlbmQgJWJveC1zaGFkb3c7XG4qL1xuXG4lY2FyZC1oZWFkZXItc2hhZG93IHtcbiAgYm94LXNoYWRvdzogMCAxcHggMXB4IHJnYmEoMCwgMCwgMCwgMC4wNyk7XG59XG5cbiVjYXJkLWZvb3Rlci1zaGFkb3cge1xuICBib3gtc2hhZG93OiAwIC0xcHggMXB4IHJnYmEoMCwgMCwgMCwgMC4wNyk7XG59XG5cbiVib3gtc2hhZG93IHtcbiAgYm94LXNoYWRvdzogMHB4IDRweCA0cHggcmdiYSgwLCAwLCAwLCAwLjAzKTtcbn1cblxuJWJveC1zaGFkb3ctYmlnZ2VyIHtcbiAgYm94LXNoYWRvdzogMHB4IDRweCAzNHB4IHJnYmEoMCwgMCwgMCwgMC4wNCksIDBweCAzcHggNHB4IHJnYmEoMCwgMCwgMCwgMC4xKTtcbn1cblxuJW1vZGFsLXNoYWRvdyB7XG4gIGJveC1zaGFkb3c6IDBweCA0cHggMzRweCByZ2JhKDAsIDAsIDAsIDAuMjQpLCAwcHggM3B4IDRweCByZ2JhKDAsIDAsIDAsIDAuMik7XG59XG5cbiV0Zngge1xuICB0cmFuc2l0aW9uOiBhbGwgMC4xcztcbn1cblxuJXRleHQtZWxsaXBzaXMge1xuICBvdmVyZmxvdzogaGlkZGVuO1xuICB0ZXh0LW92ZXJmbG93OiBlbGxpcHNpcztcbiAgd2hpdGUtc3BhY2U6IG5vd3JhcDtcbn1cblxuLy8gTWl4aW4gZm9yIGNvbW1vbiBmbGV4IHN0eWxlc1xuQG1peGluIGZsZXgtc3BhY2Uge1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWJldHdlZW47XG59XG5cbkBtaXhpbiBmbGV4LWNlbnRlciB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGp1c3RpZnktY29udGVudDogY2VudGVyO1xufVxuXG4vLyBNaXhpbiBmb3IgYnV0dG9uIHN0eWxlc1xuQG1peGluIGJ1dHRvbi1zdHlsZXMoJGJnLWNvbG9yLCAkYm9yZGVyLWNvbG9yKSB7XG4gIHBhZGRpbmc6IHNpemUoMC4yNSkgc2l6ZSgxKTtcbiAgYm94LXNpemluZzogYm9yZGVyLWJveDtcbiAgYmFja2dyb3VuZC1jb2xvcjogJGJnLWNvbG9yO1xuICBjb2xvcjogdmFyKC0tY2FyZCk7XG4gIGJvcmRlci1yYWRpdXM6IHZhcigtLXJhZGl1cyk7XG4gIGJvcmRlci1ib3R0b206IDJweCBzb2xpZCAkYm9yZGVyLWNvbG9yO1xuICB0cmFuc2l0aW9uOiBiYWNrZ3JvdW5kLWNvbG9yIDAuM3M7XG4gIGN1cnNvcjogcG9pbnRlcjtcbn1cblxuLy8gTWl4aW4gZm9yIGljb24gc3R5bGVzXG5AbWl4aW4gaWNvbi1zdHlsZXMge1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgaGVpZ2h0OiBzaXplKDEpO1xuICB3aWR0aDogc2l6ZSgxKTtcbn1cblxuLy8gTWl4aW4gZm9yIGhvdmVyIHN0eWxlc1xuQG1peGluIGhvdmVyLXN0eWxlcygkYmctY29sb3IpIHtcbiAgJjpob3ZlciB7XG4gICAgYm9yZGVyOiAwO1xuICAgIGJhY2tncm91bmQtY29sb3I6ICRiZy1jb2xvcjtcbiAgfVxufVxuXG5AbWl4aW4gZWRpdC1idXR0b257XG4gIGNvbG9yOiB2YXIoLS1odWIpO1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgU3ZnSWNvbntcbiAgICBjdXJzb3I6IHBvaW50ZXI7XG4gICAgaGVpZ2h0OiBzaXplKDEuMjUpO1xuICAgIHdpZHRoOiBzaXplKDEuMjUpO1xuICAgICY6aG92ZXIsICYuLS1hY3RpdmV7XG4gICAgICBjb2xvcjogdmFyKC0taHViLWRhcmtlcik7XG4gICAgfVxuICB9XG59XG4iLCIvKlxuICBPdmVycmlkZSBTQVNTJyBoYW5kbGluZyBvZiBIU0woYSkgY29sb3IgZnVuY3Rpb25zLCBkb24ndCB0b3VjaCBpdCBhbmQgbGV0IENTUyBoYW5kbGUgaXQgaXRzZWxmLlxuICBUaGlzIHdpbGwgZW5hYmxlIHRoZSB0cmljayB3aXRoIHZhcmlhYmxlIGFscGhhIGNoYW5uZWxzIGZvciBDU1MgY29sb3IgdmFyaWFibGVzIChzZWUgYmVsb3cpLlxuKi9cbi8qXG4gIEZ1bmN0aW9uIGZvciBkZWZpbmluZyAobm90IG9ubHkpIHZlcnRpY2FsIHJoeXRobSBieSBtdWx0aXBsaWVzIG9mIDEycHhcbiAgICBFeGFtcGxlczpcbiAgICB3aWR0aDogc2l6ZSgyKTsgKGVxdWFscyB0byBcIndpZHRoOiAyNHB4O1wiKVxuICAgIGxpbmUtaGVpZ2h0OiBzaXplKDMpOyAoZXF1YWxzIHRvIFwibGluZS1oZWlnaHQ6IDM2cHg7XCIpXG4qL1xuLypcbiAgUmVzcG9uc2l2aXR5IG1peGluIGZvciBjdXN0b20gbWluLXdpZHRoIHN0eWxlc1xuICAgIEV4YW1wbGVzOlxuICAgIEBpbmNsdWRlIGJyZWFrLWZyb20oNDUwcHgpIHsgLi4uIH1cbiovXG4vKlxuICBTaGFyZWQgbG9hZGluZyBzaGltbWVyLlxuICBLZWVwIHNpemUvcmFkaXVzL2JhY2tncm91bmQtY29sb3IgaW4gY29tcG9uZW50cyBzbyB0aGV5IGNhbiBvdmVycmlkZSBwZXItdXNlLlxuKi9cbjpyb290IHtcbiAgLypcbiAgICBVc2FnZTpcbiAgICAtIHJlZ3VsYXIgY29sb3JzOiBcImNvbG9yOiB2YXIoLS1odWIpO1wiXG4gICAgLSB0cmFuc3BhcmVudCBjb2xvcnM6IFwiY29sb3I6IGhzbGEodmFyKC0taHViLWhzbCksIDAuMyk7XCIgKG1pbmQgdGhlIFwiLWhzbFwiIHN1ZmZpeCBpbiB2YXJpYWJsZSlcbiAgKi9cbiAgLS1odWI6ICM4NDU2OWY7XG4gIC0taHViLWhzbDogMjc4LCAzMCUsIDQ4JTtcbiAgLS1odWItZGFya2VyOiBoc2woMjc4LCAzNCUsIDMxJSk7XG4gIC0taHViLWRhcmtlci1oc2w6IDI3OCwgMzQlLCAzMSU7XG4gIC0taHViLXRyYW5zcGFyZW50OiBoc2xhKDI3OCwgMzAlLCA0OCUsIDAuNSk7XG4gIC0tb3NzOiBoc2woMiwgNDglLCAzOSUpO1xuICAtLW9zcy1oc2w6IDIsIDQ4JSwgMzklO1xuICAtLW9zcy1kYXJrZXI6IGhzbCgyLCA1MiUsIDI1JSk7XG4gIC0tb3NzLWRhcmtlci1oc2w6IDIsIDUyJSwgMjUlO1xuICAtLWVudGVycHJpc2U6IGhzbCgxNjIsIDI0JSwgMzglKTtcbiAgLS1lbnRlcnByaXNlLWhzbDogMTYyLCAyNCUsIDM4JTtcbiAgLS1lbnRlcnByaXNlLWRhcmtlcjogaHNsKDE2MiwgMjYlLCAyNiUpO1xuICAtLWVudGVycHJpc2UtZGFya2VyLWhzbDogMTYyLCAyNiUsIDI2JTtcbiAgLS12YXVsdDogaHNsKDIyOSwgMjUlLCA0NSUpO1xuICAtLXZhdWx0LWhzbDogMjI5LCAyNSUsIDQ1JTtcbiAgLS12YXVsdC1kYXJrZXI6IGhzbCgyMzAsIDI4JSwgMzElKTtcbiAgLS12YXVsdC1kYXJrZXItaHNsOiAyMzAsIDI4JSwgMzElO1xuICAtLXNlY29uZGFyeTogaHNsKDAsIDMlLCA0MSUpO1xuICAtLXNlY29uZGFyeS1oc2w6IDAsIDMlLCA0MSU7XG4gIC0tc2Vjb25kYXJ5LWRhcmtlcjogaHNsKDAsIDMlLCA0OCUpO1xuICAtLXNlY29uZGFyeS1kYXJrZXItaHNsOiAwLCAzJSwgNDglO1xuICAtLXRleHQ6IGhzbCgwLCAzJSwgMTUlKTtcbiAgLS10ZXh0LWhzbDogMCwgMyUsIDE1JTtcbiAgLS10ZXh0LW11dGVkOiBoc2woMCwgMyUsIDQxJSk7XG4gIC0tdGV4dC1tdXRlZC1oc2w6IDAsIDMlLCA0MSU7XG4gIC0tdGV4dC1saWdodDogaHNsKDAsIDUlLCA2MyUpO1xuICAtLXRleHQtbGlnaHQtaHNsOiAwLCA1JSwgNjMlO1xuICAtLXRleHQtZGFya2VyOiBoc2woMCwgMyUsIDAlKTtcbiAgLS1jYXJkOiBoc2woMCwgMCUsIDEwMCUpO1xuICAtLWNhcmQtaHNsOiAwLCAwJSwgMTAwJTtcbiAgLS1jYXJkLW11dGVkOiBoc2woMCwgMCUsIDk4JSk7XG4gIC0tY2FyZC1tdXRlZC1oc2w6IDAsIDAlLCA5OCU7XG4gIC0tY2FyZC10cmFuc3BhcmVudDogaHNsYSgwLCAwJSwgMTAwJSwgMC45MSk7XG4gIC0taW5mbzogaHNsKDIwNSwgNzQlLCA1MyUpO1xuICAtLWluZm8taHNsOiAyMDUsIDc0JSwgNTMlO1xuICAtLWluZm8tZGFya2VyOiBoc2woMjA1LCA3MSUsIDQxJSk7XG4gIC0taW5mby1kYXJrZXItaHNsOiAyMDUsIDcxJSwgNDElO1xuICAtLXN1Y2Nlc3M6IGhzbCgxMzEsIDMxJSwgNTIlKTtcbiAgLS1zdWNjZXNzLWxpZ2h0OiBoc2woMTMxLCAxMDAlLCA5MCUpO1xuICAtLXN1Y2Nlc3MtaHNsOiAxMzEsIDMxJSwgNTIlO1xuICAtLXN1Y2Nlc3MtZGFya2VyOiBoc2woMTMwLCAzNSUsIDM5JSk7XG4gIC0tc3VjY2Vzcy1kYXJrZXItaHNsOiAxMzAsIDM1JSwgMzklO1xuICAtLXdhcm5pbmc6IGhzbCg0NywgODYlLCA0NyUpO1xuICAtLXdhcm5pbmctaHNsOiA0NywgODYlLCA0NyU7XG4gIC0tYWxlcnQ6IGhzbCgyLCA1OCUsIDQ4JSk7XG4gIC0tYWxlcnQtZGFya2VyOiBoc2woMiwgNjMlLCAzNiUpO1xuICAtLWFsZXJ0LWRhcmtlci1oc2w6IDIsIDYzJSwgMzYlO1xuICAtLWFsZXJ0LWhzbDogMiwgNTglLCA0OCU7XG4gIC0tZ29sZDogaHNsKDUxLCAxMDAlLCA0OCUpO1xuICAtLWdvbGQtZGFya2VyOiBoc2woNTEsIDEwMCUsIDM2JSk7XG4gIC0tZ29sZC1kYXJrZXItaHNsOiA1MSwgMTAwJSwgMzYlO1xuICAtLWdvbGQtaHNsOiA1MSwgMTAwJSwgNDglO1xuICAtLWJnOiBoc2woMCwgNSUsIDkzJSk7XG4gIC0tYmctaHNsOiAwLCA1JSwgOTMlO1xuICAtLWJnLW11dGVkOiBoc2woMCwgNCUsIDg5JSk7XG4gIC0tYmctbXV0ZWQtaHNsOiAwLCA0JSwgODklO1xuICAtLWJnLXdoaXRlOiBoc2woMCwgMCUsIDEwMCUpO1xuICAtLWJnLXdoaXRlLWhzbDogMCwgMCUsIDEwMCU7XG4gIC0tYmctYWN0aXZlOiBoc2xhKDAsIDAlLCAwJSwgMC4xKTtcbiAgLS11cHBlci1ncmFkaWVudDogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCAjYjI1NWI0IDU4LjMzJSwgdmFyKC0tb3NzKSAxMDAlKTtcbiAgLS11cHBlci1ncmFkaWVudC1tb2JpbGU6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgI2IyNTViNCAxMDAlKTtcbiAgLS1ib3JkZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgaHNsYSgyNzgsIDMwJSwgNDglLCAxKSAwJSwgcmdiKDI0MSwgNDgsIDQxKSAxMDAlKTtcbiAgLS1kZXZpY2UtYWN0aXZlOiBoc2xhKDEzMSwgMzElLCA1MiUsIDEpO1xuICAtLWRldmljZS1pbmFjdGl2ZTogaHNsYSgwLCAzJSwgNDElLCAxKTtcbiAgLS1kZXZpY2UtaWRsZTogaHNsYSg0NywgODYlLCA0NyUsIDEpO1xuICAtLWRldmljZS1tb3Rpb246IGhzbGEoMiwgNTglLCA0OCUsIDEpO1xuICAtLW1hcmtlcjogaHNsYSg0NywgODYlLCA0NyUsIDEpO1xuICAtLWxpbms6IHZhcigtLWh1Yik7XG4gIC0tbWVkaWEtY29udHJvbHM6IGhzbGEoMCwgMCUsIDEwMCUsIDEpO1xuICAtLW1lZGlhLWNvbnRyb2xzLWJnOiBoc2xhKDAsIDAlLCAwJSwgMSk7XG4gIC0tbWVkaWEtY29udHJvbHMtYmctbGlnaHQ6IGhzbGEoMCwgMCUsIDAlLCAwLjcpO1xuICAtLW1lZGlhLWJhci1wcm9ncmVzczogaHNsYSgwLCAwJSwgMTAwJSwgMC41KTtcbiAgLS1tZWRpYS1iYXItaG92ZXI6IGhzbGEoMCwgMCUsIDEwMCUsIDAuOCk7XG4gIC0tbWVkaWEtYmFyLWRldGVjdGlvbjogaHNsYSgyNzgsIDMwJSwgNDglLCAxKTtcbiAgLS1tZWRpYS1iYXItZGV0ZWN0aW9uLWhpZ2hsaWdodDogaHNsYSg0NywgODYlLCA0NyUsIDEpO1xuICAtLXJhZGl1czogNHB4O1xuICAtLW1haW4tY29udGVudC1ndXR0ZXI6IDI0cHg7XG4gIC0tZ3JpZC1jb2x1bW5zOiAxZnI7XG59XG46cm9vdCAuZ2FtZTJyZWVsIHtcbiAgLS1odWI6IGhzbCg0OSAxMDAlIDUwJSk7XG4gIC0taHViLWhzbDogNDkgMTAwJSA1MCU7XG4gIC0taHViLWRhcmtlcjogaHNsKDQ5LCAxMDAlLCA0MCUpO1xuICAtLWh1Yi1kYXJrZXItaHNsOiA0OSwgMTAwJSwgNDAlO1xuICAtLW9zczogaHNsKDIsIDQ4JSwgMzklKTtcbiAgLS1vc3MtaHNsOiAyLCA0OCUsIDM5JTtcbiAgLS1vc3MtZGFya2VyOiBoc2woMiwgNTIlLCAyNSUpO1xuICAtLW9zcy1kYXJrZXItaHNsOiAyLCA1MiUsIDI1JTtcbiAgLS11cHBlci1ncmFkaWVudDogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCB2YXIoLS1odWItZGFya2VyKSAxMDAlKTtcbiAgLS11cHBlci1ncmFkaWVudC1tb2JpbGU6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG59XG46cm9vdCAud2RjIHtcbiAgLS1odWI6IGhzbCgwIDAlIDUwJSk7XG4gIC0taHViLWhzbDogMCAwJSA1MCU7XG4gIC0taHViLWRhcmtlcjogaHNsKDAsIDAlLCAwJSk7XG4gIC0taHViLWRhcmtlci1oc2w6IDAsIDAlLCAwJTtcbiAgLS1vc3M6IGhzbCgyLCA0OCUsIDM5JSk7XG4gIC0tb3NzLWhzbDogMiwgNDglLCAzOSU7XG4gIC0tb3NzLWRhcmtlcjogaHNsKDIsIDUyJSwgMjUlKTtcbiAgLS1vc3MtZGFya2VyLWhzbDogMiwgNTIlLCAyNSU7XG4gIC0tdXBwZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG4gIC0tdXBwZXItZ3JhZGllbnQtbW9iaWxlOiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsIHZhcigtLWh1Yi1kYXJrZXIpIDEwMCUpO1xufVxuQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiA3NjlweCkge1xuICA6cm9vdCB7XG4gICAgLS1tYWluLWNvbnRlbnQtZ3V0dGVyOiAzNnB4O1xuICB9XG59XG5AbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6IDEyMTZweCkge1xuICA6cm9vdCB7XG4gICAgLS1tYWluLWNvbnRlbnQtZ3V0dGVyOiA0OHB4O1xuICB9XG59XG5cbmJvZHkuZGFyay10aGVtZSB7XG4gIC0tdGV4dDogaHNsKDAsIDAlLCA5MCUpO1xuICAtLXRleHQtaHNsOiAwLCAwJSwgOTAlO1xuICAtLXRleHQtbXV0ZWQ6IGhzbCgwLCAwJSwgNzAlKTtcbiAgLS10ZXh0LW11dGVkLWhzbDogMCwgMCUsIDcwJTtcbiAgLS10ZXh0LWxpZ2h0OiBoc2woMCwgMCUsIDU1JSk7XG4gIC0tdGV4dC1saWdodC1oc2w6IDAsIDAlLCA1NSU7XG4gIC0tdGV4dC1kYXJrZXI6IGhzbCgwLCAwJSwgMTAwJSk7XG4gIC0tY2FyZDogaHNsKDAsIDAlLCAxOCUpO1xuICAtLWNhcmQtaHNsOiAwLCAwJSwgMTglO1xuICAtLWNhcmQtbXV0ZWQ6IGhzbCgwLCAwJSwgMTUlKTtcbiAgLS1jYXJkLW11dGVkLWhzbDogMCwgMCUsIDE1JTtcbiAgLS1jYXJkLXRyYW5zcGFyZW50OiBoc2xhKDAsIDAlLCAxOCUsIDAuOTEpO1xuICAtLWJnOiBoc2woMCwgMCUsIDEwJSk7XG4gIC0tYmctaHNsOiAwLCAwJSwgMTAlO1xuICAtLWJnLW11dGVkOiBoc2woMCwgMCUsIDIwJSk7XG4gIC0tYmctbXV0ZWQtaHNsOiAwLCAwJSwgMjAlO1xuICAtLWJnLXdoaXRlOiBoc2woMCwgMCUsIDE1JSk7XG4gIC0tYmctd2hpdGUtaHNsOiAwLCAwJSwgMTUlO1xuICAtLWJnLWFjdGl2ZTogaHNsYSgwLCAwJSwgMTAwJSwgMC4xKTtcbiAgLS1saW5rOiBoc2woMCwgMCUsIDEwMCUpO1xufVxuXG5ib2R5LCAuc2lkZWJhci1wYW5lbCwgLmJsb2NrLCAuY2FyZCwgbmF2LCBoZWFkZXIsIC5tYXQtY2FyZCwgLm1hdC1kaWFsb2ctY29udGFpbmVyIHtcbiAgdHJhbnNpdGlvbjogYmFja2dyb3VuZC1jb2xvciAwLjNzIGVhc2UsIGNvbG9yIDAuM3MgZWFzZSwgYm9yZGVyLWNvbG9yIDAuM3MgZWFzZTtcbn1cblxuLypcbiAgVXNhZ2U6XG4gIEBleHRlbmQgJWJveC1zaGFkb3c7XG4qL1xuLmRldmljZS13cmFwcGVyIHtcbiAgY3Vyc29yOiBwb2ludGVyO1xuICBwYWRkaW5nLXRvcDogMjBweDtcbn1cbi5kZXZpY2Utd3JhcHBlcjpob3ZlciA+IC5jYXJkIHtcbiAgYm94LXNoYWRvdzogMCAwIDE3cHggM3B4IHJnYmEoMTQ3LCA1NSwgNTEsIDAuNCksIDAgMXB4IDFweCByZ2JhKDE0NywgNTUsIDUxLCAwLjIpO1xufVxuXG4ucGFkZGluZy1ib3R0b20ge1xuICBwYWRkaW5nLWJvdHRvbTogMzBweDtcbn1cblxuZGl2LmluYWN0aXZlIHtcbiAgb3BhY2l0eTogMC4yNTtcbn1cblxuZGl2LmNoYXJ0cyB7XG4gIHBvc2l0aW9uOiByZWxhdGl2ZTtcbn1cbmRpdi5jaGFydHM6YWZ0ZXIge1xuICBjb250ZW50OiBcIlwiO1xuICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gIHRvcDogMDtcbiAgbGVmdDogMDtcbiAgd2lkdGg6IDEwMCU7XG4gIGhlaWdodDogMTAwJTtcbiAgYmFja2dyb3VuZDogI2ZmZjtcbiAgb3BhY2l0eTogMDtcbn1cblxuLnJlbW92ZS1kZXZpY2Uge1xuICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gIHRvcDogNTAlO1xuICBsZWZ0OiA1MCU7XG4gIC13ZWJraXQtdHJhbnNmb3JtOiB0cmFuc2xhdGUoLTUwJSwgLTgwJSk7XG4gIHRyYW5zZm9ybTogdHJhbnNsYXRlKC01MCUsIC0xMDAlKTtcbiAgZm9udC1zaXplOiAyNXB4O1xuICBmb250LWZhbWlseTogXCJMYXRvXCIsIHNhbnMtc2VyaWY7XG4gIGNvbG9yOiB2YXIoLS1odWIpO1xuICBiYWNrZ3JvdW5kOiAjZmZmO1xuICB3aWR0aDogNTBweDtcbiAgaGVpZ2h0OiA1MHB4O1xuICBkaXNwbGF5OiB0YWJsZTtcbiAgYm9yZGVyLXJhZGl1czogNTAlO1xuICBib3JkZXI6IDJweCBzb2xpZCAjOTMzNzM1O1xufVxuLnJlbW92ZS1kZXZpY2UgYSB7XG4gIGRpc3BsYXk6IHRhYmxlLWNlbGw7XG4gIHZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XG4gIHRleHQtYWxpZ246IGNlbnRlcjtcbn1cblxuLnJlbW92ZS1kZXZpY2U6aG92ZXIge1xuICBjb2xvcjogIzMzMztcbiAgYm9yZGVyOiAycHggc29saWQgIzMzMztcbn1cblxuZGl2LmRldmljZSB7XG4gIGJhY2tncm91bmQ6IHZhcigtLWJnLXdoaXRlKTtcbiAgYm9yZGVyLXJhZGl1czogN3B4O1xuICBib3JkZXItYm90dG9tLWxlZnQtcmFkaXVzOiAwO1xuICBib3JkZXItYm90dG9tLXJpZ2h0LXJhZGl1czogMDtcbiAgdGV4dC1hbGlnbjogY2VudGVyO1xuICBwb3NpdGlvbjogcmVsYXRpdmU7XG4gIHBhZGRpbmc6IDEwcHg7XG4gIHBhZGRpbmctdG9wOiA1MHB4O1xufVxuZGl2LmRldmljZSAudXB0aW1lIHtcbiAgZm9udC1zaXplOiAxM3B4O1xuICBmb250LWZhbWlseTogXCJMYXRvXCIsIHNhbnMtc2VyaWY7XG4gIGNvbG9yOiAjMzMzO1xufVxuZGl2LmRldmljZSAuc3RhdHVzIHtcbiAgcGFkZGluZy1ib3R0b206IDM1cHg7XG4gIGZvbnQtc2l6ZTogMTNweDtcbiAgZm9udC1mYW1pbHk6IFwiTGF0b1wiLCBzYW5zLXNlcmlmO1xuICBjb2xvcjogdmFyKC0taHViKTtcbn1cbmRpdi5kZXZpY2UgLnN0YXR1cyAubGFzdC11cGRhdGVkIHtcbiAgcGFkZGluZy10b3A6IDdweDtcbiAgY29sb3I6ICM5YTlhOWE7XG59XG5kaXYuZGV2aWNlIC5jYW1lcmEtbmFtZSB7XG4gIGZvbnQtc2l6ZTogMTNweDtcbiAgdGV4dC10cmFuc2Zvcm06IHVwcGVyY2FzZTtcbiAgbGV0dGVyLXNwYWNpbmc6IDNweDtcbiAgcGFkZGluZy1ib3R0b206IDEycHg7XG4gIG1hcmdpbi1ib3R0b206IDEycHg7XG4gIGNvbG9yOiB2YXIoLS1odWIpO1xuICBwb3NpdGlvbjogcmVsYXRpdmU7XG59XG5kaXYuZGV2aWNlIC5jYW1lcmEtbmFtZTphZnRlciB7XG4gIGNvbnRlbnQ6IFwiXCI7XG4gIGJhY2tncm91bmQ6IHZhcigtLWh1Yik7XG4gIGhlaWdodDogMXB4O1xuICB3aWR0aDogMzBweDtcbiAgZGlzcGxheTogdGFibGU7XG4gIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgbGVmdDogNTAlO1xuICBib3R0b206IDA7XG4gIHRyYW5zZm9ybTogdHJhbnNsYXRlWCgtNTAlKTtcbn1cbmRpdi5kZXZpY2UgLnR5cGUge1xuICB3aWR0aDogNzVweDtcbiAgaGVpZ2h0OiA3NXB4O1xuICBtYXJnaW46IDAgYXV0bztcbiAgbWFyZ2luLWJvdHRvbTogMjBweDtcbiAgcG9zaXRpb246IGFic29sdXRlO1xuICB0b3A6IC00MHB4O1xuICBsZWZ0OiA1MCU7XG4gIHRyYW5zZm9ybTogdHJhbnNsYXRlWCgtNTAlKTtcbiAgYm9yZGVyLXJhZGl1czogNTAlO1xuICBwYWRkaW5nOiAxMHB4O1xufVxuZGl2LmRldmljZSAudHlwZS5kb2NrZXIge1xuICBiYWNrZ3JvdW5kOiB1cmwoL2Fzc2V0cy9pbWFnZXMvZG9ja2VyLnN2Zyk7XG4gIGJhY2tncm91bmQtc2l6ZTogNjAlO1xuICBiYWNrZ3JvdW5kLXBvc2l0aW9uOiBjZW50ZXI7XG4gIGJhY2tncm91bmQtcmVwZWF0OiBuby1yZXBlYXQ7XG4gIGJhY2tncm91bmQtY29sb3I6IHZhcigtLWh1Yik7XG59XG5kaXYuZGV2aWNlIC50eXBlLmtlcmJlcm9zIHtcbiAgYmFja2dyb3VuZDogdXJsKC9hc3NldHMvaW1hZ2VzL2tlcmJlcm9zLnN2Zyk7XG4gIGJhY2tncm91bmQtc2l6ZTogNjAlO1xuICBiYWNrZ3JvdW5kLXBvc2l0aW9uOiBjZW50ZXI7XG4gIGJhY2tncm91bmQtcmVwZWF0OiBuby1yZXBlYXQ7XG4gIGJhY2tncm91bmQtY29sb3I6IHZhcigtLWh1Yik7XG59XG5kaXYuZGV2aWNlIC50eXBlLnJhc3Age1xuICBiYWNrZ3JvdW5kOiB1cmwoL2Fzc2V0cy9pbWFnZXMvcmFzcGJpYW4uc3ZnKTtcbiAgYmFja2dyb3VuZC1zaXplOiA1MCU7XG4gIGJhY2tncm91bmQtcG9zaXRpb246IGNlbnRlcjtcbiAgYmFja2dyb3VuZC1yZXBlYXQ6IG5vLXJlcGVhdDtcbiAgYmFja2dyb3VuZC1jb2xvcjogdmFyKC0taHViKTtcbn1cbmRpdi5kZXZpY2UgLnR5cGUuZG9ja2VyLm9ubGluZSwgZGl2LmRldmljZSAudHlwZS5rZXJiZXJvcy5vbmxpbmUsIGRpdi5kZXZpY2UgLnR5cGUucmFzcC5vbmxpbmUge1xuICBiYWNrZ3JvdW5kLWNvbG9yOiBncmVlbjtcbn1cbmRpdi5kZXZpY2UgLmNoYXJ0IHtcbiAgcG9zaXRpb246IHJlbGF0aXZlO1xufVxuZGl2LmRldmljZSAuaWNvbiB7XG4gIGNvbG9yOiB2YXIoLS1odWIpO1xuICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gIHRvcDogNTAlO1xuICBsZWZ0OiAwO1xuICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoLTUwJSk7XG4gIHdpZHRoOiAzMHB4O1xufVxuZGl2LmRldmljZSAuaWNvbiBpIHtcbiAgZm9udC1zaXplOiAxOHB4O1xufVxuZGl2LmRldmljZSAudGVtcGVyYXR1cmUsIGRpdi5kZXZpY2UgLndpZmkge1xuICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gIHRvcDogNTAlO1xuICByaWdodDogMDtcbiAgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKC01MCUpO1xuICBwYWRkaW5nOiA3cHggNXB4O1xuICBib3JkZXItcmFkaXVzOiA1MCU7XG4gIGNvbG9yOiB2YXIoLS1odWIpO1xuICB3aWR0aDogNTBweDtcbiAgdGV4dC1hbGlnbjogY2VudGVyO1xufVxuZGl2LmRldmljZSAud2lmaSB7XG4gIGNvbG9yOiAjNTY3MTgyO1xufVxuZGl2LmRldmljZSAud2lmaS1jaGFydCAuaWNvbiB7XG4gIGNvbG9yOiAjNTY3MTgyO1xufVxuLnByb3BlcnRpZXMge1xuICBkaXNwbGF5OiB0YWJsZTtcbiAgd2lkdGg6IDEwMCU7XG4gIHBhZGRpbmctdG9wOiAyMHB4O1xuICBiYWNrZ3JvdW5kOiAjZmZmO1xufVxuLnByb3BlcnRpZXMgPiBkaXYge1xuICBiYWNrZ3JvdW5kOiB2YXIoLS1iZy13aGl0ZSk7XG4gIHRleHQtYWxpZ246IGNlbnRlcjtcbiAgcGFkZGluZzogMTVweCAwO1xufVxuLnByb3BlcnRpZXMgPiBkaXYubnVtYmVyLW9mLWltYWdlcyB7XG4gIGNvbG9yOiAjMzMzO1xuICBiYWNrZ3JvdW5kOiAjZjVmNWY1O1xuICBib3JkZXItdG9wOiAxcHggc29saWQgI2NjYztcbiAgZm9udC13ZWlnaHQ6IGJvbGQ7XG59XG4ucHJvcGVydGllcyA+IGRpdi5udW1iZXItb2YtaW1hZ2VzIHNwYW4ge1xuICBtYXJnaW4tbGVmdDogN3B4O1xufVxuLnByb3BlcnRpZXMgPiBkaXYuZGlzay1zaXplIHtcbiAgY29sb3I6ICMzMzM7XG4gIGJhY2tncm91bmQ6ICNmNWY1ZjU7XG4gIGJvcmRlci10b3A6IDFweCBzb2xpZCAjY2NjO1xuICBmb250LXdlaWdodDogYm9sZDtcbn1cbi5wcm9wZXJ0aWVzID4gZGl2LmRpc2stc2l6ZSBzcGFuIHtcbiAgbWFyZ2luLWxlZnQ6IDdweDtcbn1cbi5wcm9wZXJ0aWVzID4gZGl2LnZlcnNpb24ge1xuICBjb2xvcjogIzMzMztcbiAgYmFja2dyb3VuZDogI2Y1ZjVmNTtcbiAgYm9yZGVyLXRvcDogMXB4IHNvbGlkICNjY2M7XG59XG5cbi8qIG1vYmlsZSAqL1xuQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWF4LXdpZHRoOiA2MDBweCkge1xuICBkaXYucHJvcGVydGllcyAubnVtYmVyLW9mLWltYWdlcyxcbmRpdi5wcm9wZXJ0aWVzIC5kaXNrLXNpemUge1xuICAgIGRpc3BsYXk6IG5vbmU7XG4gIH1cbn0iLCJAaW1wb3J0IFwiLi4vLi4vLi4vLi4vLi4vc2Nzcy9fYXBwLnZhcmlhYmxlcy5zY3NzXCI7XG5cbi5kZXZpY2Utd3JhcHBlciB7XG4gIGN1cnNvcjogcG9pbnRlcjtcbiAgcGFkZGluZy10b3A6IDIwcHg7XG4gICY6aG92ZXJ7XG4gICAgPiAuY2FyZCB7XG4gICAgICBib3gtc2hhZG93OiAwIDAgMTdweCAzcHggcmdiYSgxNDcsIDU1LCA1MSwgMC40KSwgMCAxcHggMXB4IHJnYmEoMTQ3LCA1NSwgNTEsIDAuMik7XG4gICAgfVxuICB9XG59XG5cbi5wYWRkaW5nLWJvdHRvbSB7XG4gIHBhZGRpbmctYm90dG9tOiAzMHB4O1xufVxuXG5kaXYuaW5hY3RpdmUge1xuICBvcGFjaXR5OiAwLjI1O1xufVxuXG5kaXYuY2hhcnRzIHtcbiAgcG9zaXRpb246IHJlbGF0aXZlO1xuICAmOmFmdGVye1xuICAgIGNvbnRlbnQ6IFwiXCI7XG4gICAgcG9zaXRpb246IGFic29sdXRlO1xuICAgIHRvcDogMDtcbiAgICBsZWZ0OiAwO1xuICAgIHdpZHRoOiAxMDAlO1xuICAgIGhlaWdodDogMTAwJTtcbiAgICBiYWNrZ3JvdW5kOiAjZmZmO1xuICAgIG9wYWNpdHk6IDA7XG4gIH1cbn1cblxuLnJlbW92ZS1kZXZpY2Uge1xuICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gIHRvcDogNTAlO1xuICBsZWZ0OiA1MCU7XG4gIC13ZWJraXQtdHJhbnNmb3JtOiB0cmFuc2xhdGUoLTUwJSwgLTgwJSk7XG4gIHRyYW5zZm9ybTogdHJhbnNsYXRlKC01MCUsIC0xMDAlKTtcbiAgZm9udC1zaXplOiAyNXB4O1xuICBmb250LWZhbWlseTogJ0xhdG8nLCBzYW5zLXNlcmlmO1xuICBjb2xvcjogdmFyKC0taHViKTtcbiAgYmFja2dyb3VuZDogI2ZmZjtcbiAgd2lkdGg6IDUwcHg7XG4gIGhlaWdodDogNTBweDtcbiAgZGlzcGxheTogdGFibGU7XG4gIGJvcmRlci1yYWRpdXM6IDUwJTtcbiAgYm9yZGVyOiAycHggc29saWQgIzkzMzczNTtcblxuICBhIHtcbiAgICBkaXNwbGF5OiB0YWJsZS1jZWxsO1xuICAgIHZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XG4gICAgdGV4dC1hbGlnbjogY2VudGVyO1xuICB9XG59XG5cbi5yZW1vdmUtZGV2aWNlOmhvdmVyIHtcbiAgY29sb3I6ICMzMzM7XG4gIGJvcmRlcjogMnB4IHNvbGlkICMzMzM7XG59XG5cbmRpdi5kZXZpY2Uge1xuICBiYWNrZ3JvdW5kOiB2YXIoLS1iZy13aGl0ZSk7XG4gIGJvcmRlci1yYWRpdXM6IDdweDtcbiAgYm9yZGVyLWJvdHRvbS1sZWZ0LXJhZGl1czogMDtcbiAgYm9yZGVyLWJvdHRvbS1yaWdodC1yYWRpdXM6IDA7XG4gIHRleHQtYWxpZ246IGNlbnRlcjtcbiAgcG9zaXRpb246IHJlbGF0aXZlO1xuICBwYWRkaW5nOiAxMHB4O1xuICBwYWRkaW5nLXRvcDogNTBweDtcblxuICAudXB0aW1lIHtcbiAgICBmb250LXNpemU6IDEzcHg7XG4gICAgZm9udC1mYW1pbHk6ICdMYXRvJywgc2Fucy1zZXJpZjtcbiAgICBjb2xvcjogIzMzMztcbiAgfVxuXG4gIC5zdGF0dXMge1xuICAgIHBhZGRpbmctYm90dG9tOiAzNXB4O1xuICAgIGZvbnQtc2l6ZTogMTNweDtcbiAgICBmb250LWZhbWlseTogJ0xhdG8nLCBzYW5zLXNlcmlmO1xuICAgIGNvbG9yOiB2YXIoLS1odWIpO1xuXG4gICAgLmxhc3QtdXBkYXRlZCB7XG4gICAgICBwYWRkaW5nLXRvcDogN3B4O1xuICAgICAgY29sb3I6ICM5YTlhOWE7XG4gICAgfVxuICB9XG5cbiAgLmNhbWVyYS1uYW1lIHtcbiAgICBmb250LXNpemU6IDEzcHg7XG4gICAgdGV4dC10cmFuc2Zvcm06IHVwcGVyY2FzZTtcbiAgICBsZXR0ZXItc3BhY2luZzogM3B4O1xuICAgIHBhZGRpbmctYm90dG9tOiAxMnB4O1xuICAgIG1hcmdpbi1ib3R0b206IDEycHg7XG4gICAgY29sb3I6IHZhcigtLWh1Yik7XG4gICAgcG9zaXRpb246IHJlbGF0aXZlO1xuXG4gICAgJjphZnRlciB7XG4gICAgICBjb250ZW50OiBcIlwiO1xuICAgICAgYmFja2dyb3VuZDogdmFyKC0taHViKTtcbiAgICAgIGhlaWdodDogMXB4O1xuICAgICAgd2lkdGg6IDMwcHg7XG4gICAgICBkaXNwbGF5OiB0YWJsZTtcbiAgICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgICAgIGxlZnQ6IDUwJTtcbiAgICAgIGJvdHRvbTogMDtcbiAgICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlWCgtNTAlKTtcbiAgICB9XG4gIH1cblxuICAudHlwZSB7XG4gICAgd2lkdGg6IDc1cHg7XG4gICAgaGVpZ2h0OiA3NXB4O1xuICAgIG1hcmdpbjogMCBhdXRvO1xuICAgIG1hcmdpbi1ib3R0b206IDIwcHg7XG4gICAgcG9zaXRpb246IGFic29sdXRlO1xuICAgIHRvcDogLTQwcHg7XG4gICAgbGVmdDogNTAlO1xuICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlWCgtNTAlKTtcbiAgICBib3JkZXItcmFkaXVzOiA1MCU7XG4gICAgcGFkZGluZzogMTBweDtcblxuICAgICYuZG9ja2VyIHtcbiAgICAgIGJhY2tncm91bmQ6IHVybCgvYXNzZXRzL2ltYWdlcy9kb2NrZXIuc3ZnKTtcbiAgICAgIGJhY2tncm91bmQtc2l6ZTogNjAlO1xuICAgICAgYmFja2dyb3VuZC1wb3NpdGlvbjogY2VudGVyO1xuICAgICAgYmFja2dyb3VuZC1yZXBlYXQ6IG5vLXJlcGVhdDtcbiAgICAgIGJhY2tncm91bmQtY29sb3I6IHZhcigtLWh1Yik7XG4gICAgfVxuXG4gICAgJi5rZXJiZXJvcyB7XG4gICAgICBiYWNrZ3JvdW5kOiB1cmwoL2Fzc2V0cy9pbWFnZXMva2VyYmVyb3Muc3ZnKTtcbiAgICAgIGJhY2tncm91bmQtc2l6ZTogNjAlO1xuICAgICAgYmFja2dyb3VuZC1wb3NpdGlvbjogY2VudGVyO1xuICAgICAgYmFja2dyb3VuZC1yZXBlYXQ6IG5vLXJlcGVhdDtcbiAgICAgIGJhY2tncm91bmQtY29sb3I6IHZhcigtLWh1Yik7XG4gICAgfVxuXG4gICAgJi5yYXNwIHtcbiAgICAgIGJhY2tncm91bmQ6IHVybCgvYXNzZXRzL2ltYWdlcy9yYXNwYmlhbi5zdmcpO1xuICAgICAgYmFja2dyb3VuZC1zaXplOiA1MCU7XG4gICAgICBiYWNrZ3JvdW5kLXBvc2l0aW9uOiBjZW50ZXI7XG4gICAgICBiYWNrZ3JvdW5kLXJlcGVhdDogbm8tcmVwZWF0O1xuICAgICAgYmFja2dyb3VuZC1jb2xvcjogdmFyKC0taHViKTtcbiAgICB9XG5cbiAgICAmLmRvY2tlci5vbmxpbmUsXG4gICAgJi5rZXJiZXJvcy5vbmxpbmUsXG4gICAgJi5yYXNwLm9ubGluZSB7XG4gICAgICBiYWNrZ3JvdW5kLWNvbG9yOiBncmVlbjtcbiAgICB9XG4gIH1cblxuICAuY2hhcnQge1xuICAgIHBvc2l0aW9uOiByZWxhdGl2ZTtcbiAgfVxuXG4gIC5pY29uIHtcbiAgICBjb2xvcjogdmFyKC0taHViKTtcbiAgICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gICAgdG9wOiA1MCU7XG4gICAgbGVmdDogMDtcbiAgICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoLTUwJSk7XG4gICAgd2lkdGg6IDMwcHg7XG5cbiAgICBpIHtcbiAgICAgIGZvbnQtc2l6ZTogMThweDtcbiAgICB9XG4gIH1cblxuICAudGVtcGVyYXR1cmUsIC53aWZpIHtcbiAgICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gICAgdG9wOiA1MCU7XG4gICAgcmlnaHQ6IDA7XG4gICAgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKC01MCUpO1xuICAgIHBhZGRpbmc6IDdweCA1cHg7XG4gICAgYm9yZGVyLXJhZGl1czogNTAlO1xuICAgIGNvbG9yOiB2YXIoLS1odWIpO1xuICAgIHdpZHRoOiA1MHB4O1xuICAgIHRleHQtYWxpZ246IGNlbnRlcjtcbiAgfVxuXG4gIC53aWZpIHtcbiAgICBjb2xvcjogIzU2NzE4MjtcbiAgfVxuXG4gIC53aWZpLWNoYXJ0IHtcbiAgICAuaWNvbiB7XG4gICAgICBjb2xvcjogIzU2NzE4MjtcbiAgICB9XG4gIH1cblxuICAudGVtcC1jaGFydCB7XG4gICAgLmljb24ge1xuICAgIH1cbiAgfVxufVxuXG4ucHJvcGVydGllcyB7XG4gIGRpc3BsYXk6IHRhYmxlO1xuICB3aWR0aDogMTAwJTtcbiAgcGFkZGluZy10b3A6IDIwcHg7XG4gIGJhY2tncm91bmQ6ICNmZmY7XG5cbiAgPiBkaXYge1xuICAgIGJhY2tncm91bmQ6IHZhcigtLWJnLXdoaXRlKTtcbiAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XG4gICAgcGFkZGluZzogMTVweCAwO1xuXG4gICAgJi5udW1iZXItb2YtaW1hZ2VzIHtcbiAgICAgIGNvbG9yOiAjMzMzO1xuICAgICAgYmFja2dyb3VuZDogI2Y1ZjVmNTtcbiAgICAgIGJvcmRlci10b3A6IDFweCBzb2xpZCAjY2NjO1xuICAgICAgZm9udC13ZWlnaHQ6IGJvbGQ7XG5cbiAgICAgIHNwYW4ge1xuICAgICAgICBtYXJnaW4tbGVmdDogN3B4O1xuICAgICAgfVxuICAgIH1cblxuICAgICYuZGlzay1zaXplIHtcbiAgICAgIGNvbG9yOiAjMzMzO1xuICAgICAgYmFja2dyb3VuZDogI2Y1ZjVmNTtcbiAgICAgIGJvcmRlci10b3A6IDFweCBzb2xpZCAjY2NjO1xuICAgICAgZm9udC13ZWlnaHQ6IGJvbGQ7XG5cbiAgICAgIHNwYW4ge1xuICAgICAgICBtYXJnaW4tbGVmdDogN3B4O1xuICAgICAgfVxuICAgIH1cblxuICAgICYudmVyc2lvbiB7XG4gICAgICBjb2xvcjogIzMzMztcbiAgICAgIGJhY2tncm91bmQ6ICNmNWY1ZjU7XG4gICAgICBib3JkZXItdG9wOiAxcHggc29saWQgI2NjYztcbiAgICB9XG4gIH1cbn1cblxuXG4vKiBtb2JpbGUgKi9cbkBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1heC13aWR0aDogNjAwcHgpICB7XG4gIGRpdi5wcm9wZXJ0aWVzIC5udW1iZXItb2YtaW1hZ2VzLFxuICBkaXYucHJvcGVydGllcyAuZGlzay1zaXplIHtcbiAgICBkaXNwbGF5OiBub25lO1xuICB9XG59XG4iXX0= */");

/***/ }),

/***/ "./src/app/home/datasets/blocks/device/device.component.ts":
/*!*****************************************************************!*\
  !*** ./src/app/home/datasets/blocks/device/device.component.ts ***!
  \*****************************************************************/
/*! exports provided: DeviceComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "DeviceComponent", function() { return DeviceComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs */ "./node_modules/rxjs/_esm5/index.js");
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs/operators */ "./node_modules/rxjs/_esm5/operators/index.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _ngrx_store__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ngrx/store */ "./node_modules/@ngrx/store/fesm5/store.js");
/* harmony import */ var _store__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../store */ "./src/app/home/datasets/store/index.ts");
/* harmony import */ var _store_actions__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../store/actions */ "./src/app/home/datasets/store/actions.ts");







var DeviceComponent = /** @class */ (function () {
    function DeviceComponent(store) {
        this.store = store;
        this.alive = true;
        this.active = false;
        this.visible = false;
        this.interval = 1000;
        this.timer = Object(rxjs__WEBPACK_IMPORTED_MODULE_1__["timer"])(0, this.interval);
        this.resizePlotFunctionArray = [];
    }
    DeviceComponent.prototype.ngOnInit = function () {
        //let tempElement = this.tempChart.nativeElement;
        //this.temperatures = [];
        //const tempColor = '#943633';
        var _this = this;
        //let wifiElement = this.wifiChart.nativeElement;
        //this.wifiStrength = [];
        //const wifiColor = '#567182';
        this.timeSubscription = this.timer.pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_2__["takeWhile"])(function () { return _this.alive; })).subscribe(function () {
            if (_this.lastUpdated) {
                _this.secondsAgo = Math.floor(Date.now() / 1000) - _this.lastUpdated;
                _this.activePrevState = _this.active;
                _this.active = (_this.secondsAgo < 180);
                // If state
                if (_this.activePrevState != _this.active) {
                    _this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_6__["UpdateDeviceActivity"]({
                        key: _this.cameraKey,
                        active: _this.active
                    }));
                }
            }
        });
        this.subscription = this.store.select(_store__WEBPACK_IMPORTED_MODULE_5__["getAnalyticsFromCamera"](this.cameraKey)).subscribe(function (value) {
            var data = value;
            _this.uptime = "";
            _this.cameraName = "";
            _this.numberOfFiles = "0";
            if (data && data.length) {
                _this.mostRecent = data[data.length - 1];
                if (_this.mostRecent) {
                    _this.visible = true;
                    _this.version = _this.mostRecent.version;
                    _this.lastUpdated = _this.mostRecent.timestamp;
                    var getUpTime = /up (.*?),/g;
                    var match = getUpTime.exec(_this.mostRecent.uptime);
                    _this.cameraName = _this.mostRecent.cameraname;
                    _this.numberOfFiles = _this.mostRecent.numberoffiles;
                    if (match) {
                        _this.uptime = match[1];
                    }
                    // Calculate the device type
                    // and take the correct storage partition.
                    if (_this.mostRecent.kios) {
                        _this.deviceType = "kerberos";
                        _this.diskSize = _this.mostRecent.disk3size;
                    }
                    else if (_this.mostRecent.docker) {
                        _this.deviceType = "docker";
                        _this.diskSize = _this.mostRecent.diskvdasize;
                    }
                    else if (_this.mostRecent.raspberry) {
                        _this.deviceType = "raspberry";
                        _this.diskSize = _this.mostRecent.disk3size;
                    }
                    else {
                        _this.deviceType = "generic";
                        _this.diskSize = null;
                    }
                    // temp=48.7'C
                    var temperatures = data.map(function (analytics) {
                        var temp = analytics.temperature;
                        temp = temp.replace("temp=", "").replace("'C", "");
                        return temp;
                    });
                    _this.lastTemperature = temperatures[temperatures.length - 1];
                }
            }
        });
    };
    DeviceComponent.prototype.ngOnDestroy = function () {
        this.subscription.unsubscribe();
        this.timeSubscription.unsubscribe();
        for (var i = 0; i < this.resizePlotFunctionArray.length; i++) {
            var func = this.resizePlotFunctionArray[i];
            window.removeEventListener('resize', func);
        }
    };
    DeviceComponent.prototype.removeDevice = function (event) {
        this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_6__["RemoveDevice"](this.cameraKey));
        event.preventDefault();
        return false;
    };
    DeviceComponent.ctorParameters = function () { return [
        { type: _ngrx_store__WEBPACK_IMPORTED_MODULE_4__["Store"] }
    ]; };
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_3__["Input"])('cameraKey'),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", Object)
    ], DeviceComponent.prototype, "cameraKey", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_3__["Input"])('active'),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", Boolean)
    ], DeviceComponent.prototype, "active", void 0);
    DeviceComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_3__["Component"])({
            selector: 'Device',
            template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! raw-loader!./device.component.html */ "./node_modules/raw-loader/dist/cjs.js!./src/app/home/datasets/blocks/device/device.component.html")).default,
            styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! ./device.component.scss */ "./src/app/home/datasets/blocks/device/device.component.scss")).default]
        }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:paramtypes", [_ngrx_store__WEBPACK_IMPORTED_MODULE_4__["Store"]])
    ], DeviceComponent);
    return DeviceComponent;
}());



/***/ }),

/***/ "./src/app/home/datasets/blocks/new/new.component.scss":
/*!*************************************************************!*\
  !*** ./src/app/home/datasets/blocks/new/new.component.scss ***!
  \*************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("/*\n  Override SASS' handling of HSL(a) color functions, don't touch it and let CSS handle it itself.\n  This will enable the trick with variable alpha channels for CSS color variables (see below).\n*/\n/*\n  Function for defining (not only) vertical rhythm by multiplies of 12px\n    Examples:\n    width: size(2); (equals to \"width: 24px;\")\n    line-height: size(3); (equals to \"line-height: 36px;\")\n*/\n/*\n  Responsivity mixin for custom min-width styles\n    Examples:\n    @include break-from(450px) { ... }\n*/\n/*\n  Shared loading shimmer.\n  Keep size/radius/background-color in components so they can override per-use.\n*/\n:root {\n  /*\n    Usage:\n    - regular colors: \"color: var(--hub);\"\n    - transparent colors: \"color: hsla(var(--hub-hsl), 0.3);\" (mind the \"-hsl\" suffix in variable)\n  */\n  --hub: #84569f;\n  --hub-hsl: 278, 30%, 48%;\n  --hub-darker: hsl(278, 34%, 31%);\n  --hub-darker-hsl: 278, 34%, 31%;\n  --hub-transparent: hsla(278, 30%, 48%, 0.5);\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --enterprise: hsl(162, 24%, 38%);\n  --enterprise-hsl: 162, 24%, 38%;\n  --enterprise-darker: hsl(162, 26%, 26%);\n  --enterprise-darker-hsl: 162, 26%, 26%;\n  --vault: hsl(229, 25%, 45%);\n  --vault-hsl: 229, 25%, 45%;\n  --vault-darker: hsl(230, 28%, 31%);\n  --vault-darker-hsl: 230, 28%, 31%;\n  --secondary: hsl(0, 3%, 41%);\n  --secondary-hsl: 0, 3%, 41%;\n  --secondary-darker: hsl(0, 3%, 48%);\n  --secondary-darker-hsl: 0, 3%, 48%;\n  --text: hsl(0, 3%, 15%);\n  --text-hsl: 0, 3%, 15%;\n  --text-muted: hsl(0, 3%, 41%);\n  --text-muted-hsl: 0, 3%, 41%;\n  --text-light: hsl(0, 5%, 63%);\n  --text-light-hsl: 0, 5%, 63%;\n  --text-darker: hsl(0, 3%, 0%);\n  --card: hsl(0, 0%, 100%);\n  --card-hsl: 0, 0%, 100%;\n  --card-muted: hsl(0, 0%, 98%);\n  --card-muted-hsl: 0, 0%, 98%;\n  --card-transparent: hsla(0, 0%, 100%, 0.91);\n  --info: hsl(205, 74%, 53%);\n  --info-hsl: 205, 74%, 53%;\n  --info-darker: hsl(205, 71%, 41%);\n  --info-darker-hsl: 205, 71%, 41%;\n  --success: hsl(131, 31%, 52%);\n  --success-light: hsl(131, 100%, 90%);\n  --success-hsl: 131, 31%, 52%;\n  --success-darker: hsl(130, 35%, 39%);\n  --success-darker-hsl: 130, 35%, 39%;\n  --warning: hsl(47, 86%, 47%);\n  --warning-hsl: 47, 86%, 47%;\n  --alert: hsl(2, 58%, 48%);\n  --alert-darker: hsl(2, 63%, 36%);\n  --alert-darker-hsl: 2, 63%, 36%;\n  --alert-hsl: 2, 58%, 48%;\n  --gold: hsl(51, 100%, 48%);\n  --gold-darker: hsl(51, 100%, 36%);\n  --gold-darker-hsl: 51, 100%, 36%;\n  --gold-hsl: 51, 100%, 48%;\n  --bg: hsl(0, 5%, 93%);\n  --bg-hsl: 0, 5%, 93%;\n  --bg-muted: hsl(0, 4%, 89%);\n  --bg-muted-hsl: 0, 4%, 89%;\n  --bg-white: hsl(0, 0%, 100%);\n  --bg-white-hsl: 0, 0%, 100%;\n  --bg-active: hsla(0, 0%, 0%, 0.1);\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, #b255b4 58.33%, var(--oss) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, #b255b4 100%);\n  --border-gradient: linear-gradient(90deg, hsla(278, 30%, 48%, 1) 0%, rgb(241, 48, 41) 100%);\n  --device-active: hsla(131, 31%, 52%, 1);\n  --device-inactive: hsla(0, 3%, 41%, 1);\n  --device-idle: hsla(47, 86%, 47%, 1);\n  --device-motion: hsla(2, 58%, 48%, 1);\n  --marker: hsla(47, 86%, 47%, 1);\n  --link: var(--hub);\n  --media-controls: hsla(0, 0%, 100%, 1);\n  --media-controls-bg: hsla(0, 0%, 0%, 1);\n  --media-controls-bg-light: hsla(0, 0%, 0%, 0.7);\n  --media-bar-progress: hsla(0, 0%, 100%, 0.5);\n  --media-bar-hover: hsla(0, 0%, 100%, 0.8);\n  --media-bar-detection: hsla(278, 30%, 48%, 1);\n  --media-bar-detection-highlight: hsla(47, 86%, 47%, 1);\n  --radius: 4px;\n  --main-content-gutter: 24px;\n  --grid-columns: 1fr;\n}\n:root .game2reel {\n  --hub: hsl(49 100% 50%);\n  --hub-hsl: 49 100% 50%;\n  --hub-darker: hsl(49, 100%, 40%);\n  --hub-darker-hsl: 49, 100%, 40%;\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n}\n:root .wdc {\n  --hub: hsl(0 0% 50%);\n  --hub-hsl: 0 0% 50%;\n  --hub-darker: hsl(0, 0%, 0%);\n  --hub-darker-hsl: 0, 0%, 0%;\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n}\n@media only screen and (min-width: 769px) {\n  :root {\n    --main-content-gutter: 36px;\n  }\n}\n@media only screen and (min-width: 1216px) {\n  :root {\n    --main-content-gutter: 48px;\n  }\n}\nbody.dark-theme {\n  --text: hsl(0, 0%, 90%);\n  --text-hsl: 0, 0%, 90%;\n  --text-muted: hsl(0, 0%, 70%);\n  --text-muted-hsl: 0, 0%, 70%;\n  --text-light: hsl(0, 0%, 55%);\n  --text-light-hsl: 0, 0%, 55%;\n  --text-darker: hsl(0, 0%, 100%);\n  --card: hsl(0, 0%, 18%);\n  --card-hsl: 0, 0%, 18%;\n  --card-muted: hsl(0, 0%, 15%);\n  --card-muted-hsl: 0, 0%, 15%;\n  --card-transparent: hsla(0, 0%, 18%, 0.91);\n  --bg: hsl(0, 0%, 10%);\n  --bg-hsl: 0, 0%, 10%;\n  --bg-muted: hsl(0, 0%, 20%);\n  --bg-muted-hsl: 0, 0%, 20%;\n  --bg-white: hsl(0, 0%, 15%);\n  --bg-white-hsl: 0, 0%, 15%;\n  --bg-active: hsla(0, 0%, 100%, 0.1);\n  --link: hsl(0, 0%, 100%);\n}\nbody, .sidebar-panel, .block, .card, nav, header, .mat-card, .mat-dialog-container {\n  transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease;\n}\n/*\n  Usage:\n  @extend %box-shadow;\n*/\n.add-device .body .container {\n  display: flex;\n  flex-direction: column;\n}\n@media only screen and (min-width: 1024px) {\n  .add-device .body .container {\n    flex-direction: row;\n  }\n}\n.add-device .body .container h2 {\n  font-size: 17px;\n  line-height: 24px;\n  margin: 24px 0 12px;\n}\n.add-device .body .container .left {\n  display: flex;\n  flex: 0.5;\n  flex-direction: column;\n  box-sizing: border-box;\n  border-radius: 4px;\n}\n.add-device .body .container .left video {\n  width: 100%;\n  border-top-left-radius: 4px;\n  border-top-right-radius: 4px;\n}\n.add-device .body .container .left .row {\n  display: flex;\n  flex: 1;\n  padding: 15px 20px;\n  font-size: 15px;\n  color: var(--text);\n  border-top: 1px solid var(--bg-muted);\n}\n.add-device .body .container .left .row > div {\n  display: flex;\n  flex: 0.5;\n}\n.add-device .body .container .left .row .title {\n  color: var(--text-muted);\n}\n.add-device .body .container .right {\n  flex: 0.5;\n}\n@media only screen and (min-width: 1024px) {\n  .add-device .body .container .right {\n    padding: 0 0 0 36px;\n  }\n}\n.add-device .body .container .right div.box {\n  background: #fff;\n  border: 1px solid var(--bg-muted);\n  color: var(--text-muted);\n  box-sizing: border-box;\n  font-size: 15px;\n  border-radius: 4px;\n}\n.add-device .body .container .right div.box .description, .add-device .body .container .right div.box .row {\n  padding: 15px 20px;\n}\n.add-device .body .container .right div.box .row {\n  display: flex;\n  flex: 1;\n  color: var(--text);\n  border-top: 1px solid var(--bg-muted);\n}\n.add-device .body .container .right div.box .row > div {\n  display: flex;\n  flex: 0.5;\n}\n.add-device .body .container .right div.box .row .title {\n  color: var(--text-muted);\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi9hcHAva2VyYmVyb3Mubmcvc3JjL3Njc3MvX2FwcC52YXJpYWJsZXMuc2NzcyIsInNyYy9hcHAvaG9tZS9kYXRhc2V0cy9ibG9ja3MvbmV3L25ldy5jb21wb25lbnQuc2NzcyIsIi9hcHAva2VyYmVyb3Mubmcvc3JjL2FwcC9ob21lL2RhdGFzZXRzL2Jsb2Nrcy9uZXcvbmV3LmNvbXBvbmVudC5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUdBOzs7Q0FBQTtBQU1BOzs7OztDQUFBO0FBNkNBOzs7O0NBQUE7QUFTQTs7O0NBQUE7QUEyQkE7RUFHRTs7OztHQUFBO0VBT0EsY0FBQTtFQUNBLHdCQUFBO0VBQ0EsZ0NBQUE7RUFDQSwrQkFBQTtFQUNBLDJDQUFBO0VBQ0EsdUJBQUE7RUFDQSxzQkFBQTtFQUNBLDhCQUFBO0VBQ0EsNkJBQUE7RUFFQSxnQ0FBQTtFQUNBLCtCQUFBO0VBQ0EsdUNBQUE7RUFDQSxzQ0FBQTtFQUNBLDJCQUFBO0VBQ0EsMEJBQUE7RUFDQSxrQ0FBQTtFQUNBLGlDQUFBO0VBRUEsNEJBQUE7RUFDQSwyQkFBQTtFQUNBLG1DQUFBO0VBQ0Esa0NBQUE7RUFFQSx1QkFBQTtFQUNBLHNCQUFBO0VBQ0EsNkJBQUE7RUFDQSw0QkFBQTtFQUNBLDZCQUFBO0VBQ0EsNEJBQUE7RUFDQSw2QkFBQTtFQUVBLHdCQUFBO0VBQ0EsdUJBQUE7RUFDQSw2QkFBQTtFQUNBLDRCQUFBO0VBQ0EsMkNBQUE7RUFFQSwwQkFBQTtFQUNBLHlCQUFBO0VBQ0EsaUNBQUE7RUFDQSxnQ0FBQTtFQUNBLDZCQUFBO0VBQ0Esb0NBQUE7RUFDQSw0QkFBQTtFQUNBLG9DQUFBO0VBQ0EsbUNBQUE7RUFDQSw0QkFBQTtFQUNBLDJCQUFBO0VBQ0EseUJBQUE7RUFDQSxnQ0FBQTtFQUNBLCtCQUFBO0VBQ0Esd0JBQUE7RUFDQSwwQkFBQTtFQUNBLGlDQUFBO0VBQ0EsZ0NBQUE7RUFDQSx5QkFBQTtFQUVBLHFCQUFBO0VBQ0Esb0JBQUE7RUFDQSwyQkFBQTtFQUNBLDBCQUFBO0VBQ0EsNEJBQUE7RUFDQSwyQkFBQTtFQUNBLGlDQUFBO0VBRUEsd0ZBQUE7RUFDQSw0RUFBQTtFQUVBLDJGQUFBO0VBRUEsdUNBQUE7RUFDQSxzQ0FBQTtFQUNBLG9DQUFBO0VBQ0EscUNBQUE7RUFFQSwrQkFBQTtFQUVBLGtCQUFBO0VBRUEsc0NBQUE7RUFDQSx1Q0FBQTtFQUNBLCtDQUFBO0VBQ0EsNENBQUE7RUFDQSx5Q0FBQTtFQUNBLDZDQUFBO0VBQ0Esc0RBQUE7RUFtQ0EsYUFBQTtFQUVBLDJCQUFBO0VBUUEsbUJBQUE7QUNoSUY7QURzRkU7RUFDRSx1QkFBQTtFQUNBLHNCQUFBO0VBQ0EsZ0NBQUE7RUFDQSwrQkFBQTtFQUNBLHVCQUFBO0VBQ0Esc0JBQUE7RUFDQSw4QkFBQTtFQUNBLDZCQUFBO0VBRUEsK0VBQUE7RUFDQSxzRkFBQTtBQ3JGSjtBRHdGRTtFQUNFLG9CQUFBO0VBQ0EsbUJBQUE7RUFDQSw0QkFBQTtFQUNBLDJCQUFBO0VBQ0EsdUJBQUE7RUFDQSxzQkFBQTtFQUNBLDhCQUFBO0VBQ0EsNkJBQUE7RUFFQSwrRUFBQTtFQUNBLHNGQUFBO0FDdkZKO0FENUZJO0VBdURKO0lBdUlJLDJCQUFBO0VDOUZGO0FBQ0Y7QUQzRkk7RUFpREo7SUEwSUksMkJBQUE7RUM1RkY7QUFDRjtBRG9HQTtFQUNFLHVCQUFBO0VBQ0Esc0JBQUE7RUFDQSw2QkFBQTtFQUNBLDRCQUFBO0VBQ0EsNkJBQUE7RUFDQSw0QkFBQTtFQUNBLCtCQUFBO0VBRUEsdUJBQUE7RUFDQSxzQkFBQTtFQUNBLDZCQUFBO0VBQ0EsNEJBQUE7RUFDQSwwQ0FBQTtFQUVBLHFCQUFBO0VBQ0Esb0JBQUE7RUFDQSwyQkFBQTtFQUNBLDBCQUFBO0VBQ0EsMkJBQUE7RUFDQSwwQkFBQTtFQUNBLG1DQUFBO0VBRUEsd0JBQUE7QUNwR0Y7QUR3R0E7RUFDRSwrRUFBQTtBQ3JHRjtBRDBHQTs7O0NBQUE7QUUzUUU7RUFDRSxhQUFBO0VBQ0Esc0JBQUE7QUR3S0o7QUR2SUk7RUVuQ0Y7SUFHc0IsbUJBQUE7RUQyS3RCO0FBQ0Y7QUMxS0k7RUFDRSxlQUFBO0VBQ0EsaUJBQUE7RUFDQSxtQkFBQTtBRDRLTjtBQ3pLSTtFQUNFLGFBQUE7RUFDQSxTQUFBO0VBQ0Esc0JBQUE7RUFDQSxzQkFBQTtFQUNBLGtCQUFBO0FEMktOO0FDektNO0VBQ0UsV0FBQTtFQUNBLDJCQUFBO0VBQ0EsNEJBQUE7QUQyS1I7QUN4S007RUFDRSxhQUFBO0VBQ0EsT0FBQTtFQUNBLGtCQUFBO0VBQ0EsZUFBQTtFQUNBLGtCQUFBO0VBQ0EscUNBQUE7QUQwS1I7QUN4S1E7RUFDRSxhQUFBO0VBQ0EsU0FBQTtBRDBLVjtBQ3ZLUTtFQUNFLHdCQUFBO0FEeUtWO0FDcktJO0VBQ0UsU0FBQTtBRHVLTjtBRC9LSTtFRU9BO0lBRXNCLG1CQUFBO0VEMEt4QjtBQUNGO0FDektNO0VBQ0UsZ0JBQUE7RUFDQSxpQ0FBQTtFQUNBLHdCQUFBO0VBQ0Esc0JBQUE7RUFDQSxlQUFBO0VBQ0Esa0JBQUE7QUQyS1I7QUN6S1E7RUFDRSxrQkFBQTtBRDJLVjtBQ3hLUTtFQUNFLGFBQUE7RUFDQSxPQUFBO0VBQ0Esa0JBQUE7RUFDQSxxQ0FBQTtBRDBLVjtBQ3hLVTtFQUNFLGFBQUE7RUFDQSxTQUFBO0FEMEtaO0FDdktVO0VBQ0Usd0JBQUE7QUR5S1oiLCJmaWxlIjoic3JjL2FwcC9ob21lL2RhdGFzZXRzL2Jsb2Nrcy9uZXcvbmV3LmNvbXBvbmVudC5zY3NzIiwic291cmNlc0NvbnRlbnQiOlsiXG4vLyA9PT09PT09PT09IEZVTkNUSU9OUyAmIE1JWElOUyA9PT09PT09PT09IC8vXG5cbi8qXG4gIE92ZXJyaWRlIFNBU1MnIGhhbmRsaW5nIG9mIEhTTChhKSBjb2xvciBmdW5jdGlvbnMsIGRvbid0IHRvdWNoIGl0IGFuZCBsZXQgQ1NTIGhhbmRsZSBpdCBpdHNlbGYuXG4gIFRoaXMgd2lsbCBlbmFibGUgdGhlIHRyaWNrIHdpdGggdmFyaWFibGUgYWxwaGEgY2hhbm5lbHMgZm9yIENTUyBjb2xvciB2YXJpYWJsZXMgKHNlZSBiZWxvdykuXG4qL1xuQGZ1bmN0aW9uIGhzbGEoJGFyZ3MuLi4pIHsgQHJldHVybiAjeydoc2xhKCN7JGFyZ3N9KSd9OyB9XG5cbi8qXG4gIEZ1bmN0aW9uIGZvciBkZWZpbmluZyAobm90IG9ubHkpIHZlcnRpY2FsIHJoeXRobSBieSBtdWx0aXBsaWVzIG9mIDEycHhcbiAgICBFeGFtcGxlczpcbiAgICB3aWR0aDogc2l6ZSgyKTsgKGVxdWFscyB0byBcIndpZHRoOiAyNHB4O1wiKVxuICAgIGxpbmUtaGVpZ2h0OiBzaXplKDMpOyAoZXF1YWxzIHRvIFwibGluZS1oZWlnaHQ6IDM2cHg7XCIpXG4qL1xuQGZ1bmN0aW9uIHNpemUoJG11bHRpcGxpZXIpIHtcbiAgQHJldHVybiAkbXVsdGlwbGllciAqIDEycHg7XG59XG5cbi8vIEJ1bG1hIGJyZWFrcG9pbnRzXG4kZ2FwOiAzMnB4O1xuJG1vYmlsZTogNDgwcHg7XG4kdGFibGV0OiA3NjlweDtcbiRkZXNrdG9wOlx0OTYwcHggKyAoMiAqICRnYXApO1xuJHdpZGVzY3JlZW46XHQxMTUycHggKyAoMiAqICRnYXApO1xuJGZ1bGxoZDogMTM0NHB4ICsgKDIgKiAkZ2FwKTtcbiRzdXBlcndpZGU6IDE5MjBweCArICgyICogJGdhcCk7XG4kdWx0cmF3aWRlOiAyNDAwcHggKyAoMiAqICRnYXApO1xuXG4vLyBSZXNwb25zaXZlIG1peGluIChCdWxtYSdzKVxuQG1peGluIGJyZWFrKCRtZWRpYSkge1xuICBAaWYgJG1lZGlhID09IG0ge1xuICAgIEBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogJG1vYmlsZSkgeyBAY29udGVudDsgfVxuICB9XG4gIEBlbHNlIGlmICRtZWRpYSA9PSB0IHtcbiAgICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICR0YWJsZXQpIHsgQGNvbnRlbnQ7IH1cbiAgfVxuICBAZWxzZSBpZiAkbWVkaWEgPT0gZCB7XG4gICAgQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAkZGVza3RvcCkgeyBAY29udGVudDsgfVxuICB9XG4gIEBlbHNlIGlmICRtZWRpYSA9PSB3IHtcbiAgICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICR3aWRlc2NyZWVuKSB7IEBjb250ZW50OyB9XG4gIH1cbiAgQGVsc2UgaWYgJG1lZGlhID09IGYge1xuICAgIEBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogJGZ1bGxoZCkgeyBAY29udGVudDsgfVxuICB9XG4gIEBlbHNlIGlmICRtZWRpYSA9PSBzIHtcbiAgICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICRzdXBlcndpZGUpIHsgQGNvbnRlbnQ7IH1cbiAgfVxuICBAZWxzZSBpZiAkbWVkaWEgPT0gdSB7XG4gICAgQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAkdWx0cmF3aWRlKSB7IEBjb250ZW50OyB9XG4gIH1cbn1cblxuLypcbiAgUmVzcG9uc2l2aXR5IG1peGluIGZvciBjdXN0b20gbWluLXdpZHRoIHN0eWxlc1xuICAgIEV4YW1wbGVzOlxuICAgIEBpbmNsdWRlIGJyZWFrLWZyb20oNDUwcHgpIHsgLi4uIH1cbiovXG5AbWl4aW4gYnJlYWstZnJvbSgkc2l6ZSkge1xuICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICRzaXplKSB7IEBjb250ZW50OyB9XG59XG5cbi8qXG4gIFNoYXJlZCBsb2FkaW5nIHNoaW1tZXIuXG4gIEtlZXAgc2l6ZS9yYWRpdXMvYmFja2dyb3VuZC1jb2xvciBpbiBjb21wb25lbnRzIHNvIHRoZXkgY2FuIG92ZXJyaWRlIHBlci11c2UuXG4qL1xuQG1peGluIGxvYWRpbmctc2hpbW1lcihcbiAgJGR1cmF0aW9uOiAycyxcbiAgJHRpbWluZzogZWFzZS1pbi1vdXQsXG4gICRhbmdsZTogOTBkZWcsXG4gICRzdGFydDogaHNsYSh2YXIoLS1jYXJkLWhzbCksIDAuODIpLFxuICAkbWlkZGxlOiBoc2xhKHZhcigtLXRleHQtbGlnaHQtaHNsKSwgMC4xMiksXG4gICRlbmQ6IGhzbGEodmFyKC0tY2FyZC1oc2wpLCAwLjgyKSxcbiAgJGJhY2tncm91bmQtc2l6ZTogMjAwJSAxMDAlXG4pIHtcbiAgYmFja2dyb3VuZC1pbWFnZTogbGluZWFyLWdyYWRpZW50KFxuICAgICRhbmdsZSxcbiAgICAkc3RhcnQgMCUsXG4gICAgJG1pZGRsZSA1MCUsXG4gICAgJGVuZCAxMDAlXG4gICk7XG4gIGJhY2tncm91bmQtc2l6ZTogJGJhY2tncm91bmQtc2l6ZTtcbiAgYW5pbWF0aW9uOiBsb2FkaW5nLWFuaW1hdGlvbiAkZHVyYXRpb24gJHRpbWluZyBpbmZpbml0ZTtcbiAgd2lsbC1jaGFuZ2U6IGJhY2tncm91bmQtcG9zaXRpb247XG59XG5cblxuLy8gPT09PT09PT09PSBWQVJJQUJMRVMgPT09PT09PT09PSAvL1xuXG46cm9vdCB7XG5cbiAgLy8gLS0tLS0tLS0tLSBDT0xPUlMgLS0tLS0tLS0tLSAvL1xuICAvKlxuICAgIFVzYWdlOlxuICAgIC0gcmVndWxhciBjb2xvcnM6IFwiY29sb3I6IHZhcigtLWh1Yik7XCJcbiAgICAtIHRyYW5zcGFyZW50IGNvbG9yczogXCJjb2xvcjogaHNsYSh2YXIoLS1odWItaHNsKSwgMC4zKTtcIiAobWluZCB0aGUgXCItaHNsXCIgc3VmZml4IGluIHZhcmlhYmxlKVxuICAqL1xuXG4gIC8vIEhVQlxuICAtLWh1YjogIzg0NTY5ZjtcbiAgLS1odWItaHNsOiAyNzgsIDMwJSwgNDglO1xuICAtLWh1Yi1kYXJrZXI6IGhzbCgyNzgsIDM0JSwgMzElKTtcbiAgLS1odWItZGFya2VyLWhzbDogMjc4LCAzNCUsIDMxJTtcbiAgLS1odWItdHJhbnNwYXJlbnQ6IGhzbGEoMjc4LCAzMCUsIDQ4JSwgMC41KTtcbiAgLS1vc3M6IGhzbCgyLCA0OCUsIDM5JSk7XG4gIC0tb3NzLWhzbDogMiwgNDglLCAzOSU7XG4gIC0tb3NzLWRhcmtlcjogaHNsKDIsIDUyJSwgMjUlKTtcbiAgLS1vc3MtZGFya2VyLWhzbDogMiwgNTIlLCAyNSU7XG5cbiAgLS1lbnRlcnByaXNlOiBoc2woMTYyLCAyNCUsIDM4JSk7XG4gIC0tZW50ZXJwcmlzZS1oc2w6IDE2MiwgMjQlLCAzOCU7XG4gIC0tZW50ZXJwcmlzZS1kYXJrZXI6IGhzbCgxNjIsIDI2JSwgMjYlKTtcbiAgLS1lbnRlcnByaXNlLWRhcmtlci1oc2w6IDE2MiwgMjYlLCAyNiU7XG4gIC0tdmF1bHQ6IGhzbCgyMjksIDI1JSwgNDUlKTtcbiAgLS12YXVsdC1oc2w6IDIyOSwgMjUlLCA0NSU7XG4gIC0tdmF1bHQtZGFya2VyOiBoc2woMjMwLCAyOCUsIDMxJSk7XG4gIC0tdmF1bHQtZGFya2VyLWhzbDogMjMwLCAyOCUsIDMxJTtcblxuICAtLXNlY29uZGFyeTogaHNsKDAsIDMlLCA0MSUpO1xuICAtLXNlY29uZGFyeS1oc2w6IDAsIDMlLCA0MSU7XG4gIC0tc2Vjb25kYXJ5LWRhcmtlcjogaHNsKDAsIDMlLCA0OCUpO1xuICAtLXNlY29uZGFyeS1kYXJrZXItaHNsOiAwLCAzJSwgNDglO1xuXG4gIC0tdGV4dDogaHNsKDAsIDMlLCAxNSUpO1xuICAtLXRleHQtaHNsOiAwLCAzJSwgMTUlO1xuICAtLXRleHQtbXV0ZWQ6IGhzbCgwLCAzJSwgNDElKTtcbiAgLS10ZXh0LW11dGVkLWhzbDogMCwgMyUsIDQxJTtcbiAgLS10ZXh0LWxpZ2h0OiBoc2woMCwgNSUsIDYzJSk7XG4gIC0tdGV4dC1saWdodC1oc2w6IDAsIDUlLCA2MyU7XG4gIC0tdGV4dC1kYXJrZXI6IGhzbCgwLCAzJSwgMCUpO1xuXG4gIC0tY2FyZDogaHNsKDAsIDAlLCAxMDAlKTtcbiAgLS1jYXJkLWhzbDogMCwgMCUsIDEwMCU7XG4gIC0tY2FyZC1tdXRlZDogaHNsKDAsIDAlLCA5OCUpO1xuICAtLWNhcmQtbXV0ZWQtaHNsOiAwLCAwJSwgOTglO1xuICAtLWNhcmQtdHJhbnNwYXJlbnQ6IGhzbGEoMCwgMCUsIDEwMCUsIDAuOTEpO1xuXG4gIC0taW5mbzogaHNsKDIwNSwgNzQlLCA1MyUpO1xuICAtLWluZm8taHNsOiAyMDUsIDc0JSwgNTMlO1xuICAtLWluZm8tZGFya2VyOiBoc2woMjA1LCA3MSUsIDQxJSk7XG4gIC0taW5mby1kYXJrZXItaHNsOiAyMDUsIDcxJSwgNDElO1xuICAtLXN1Y2Nlc3M6IGhzbCgxMzEsIDMxJSwgNTIlKTtcbiAgLS1zdWNjZXNzLWxpZ2h0OiBoc2woMTMxLCAxMDAlLCA5MCUpO1xuICAtLXN1Y2Nlc3MtaHNsOiAxMzEsIDMxJSwgNTIlO1xuICAtLXN1Y2Nlc3MtZGFya2VyOiBoc2woMTMwLCAzNSUsIDM5JSk7XG4gIC0tc3VjY2Vzcy1kYXJrZXItaHNsOiAxMzAsIDM1JSwgMzklO1xuICAtLXdhcm5pbmc6IGhzbCg0NywgODYlLCA0NyUpO1xuICAtLXdhcm5pbmctaHNsOiA0NywgODYlLCA0NyU7XG4gIC0tYWxlcnQ6IGhzbCgyLCA1OCUsIDQ4JSk7XG4gIC0tYWxlcnQtZGFya2VyOiBoc2woMiwgNjMlLCAzNiUpO1xuICAtLWFsZXJ0LWRhcmtlci1oc2w6IDIsIDYzJSwgMzYlO1xuICAtLWFsZXJ0LWhzbDogMiwgNTglLCA0OCU7XG4gIC0tZ29sZDogaHNsKDUxLCAxMDAlLCA0OCUpO1xuICAtLWdvbGQtZGFya2VyOiBoc2woNTEsIDEwMCUsIDM2JSk7XG4gIC0tZ29sZC1kYXJrZXItaHNsOiA1MSwgMTAwJSwgMzYlO1xuICAtLWdvbGQtaHNsOiA1MSwgMTAwJSwgNDglO1xuXG4gIC0tYmc6IGhzbCgwLCA1JSwgOTMlKTtcbiAgLS1iZy1oc2w6IDAsIDUlLCA5MyU7XG4gIC0tYmctbXV0ZWQ6IGhzbCgwLCA0JSwgODklKTtcbiAgLS1iZy1tdXRlZC1oc2w6IDAsIDQlLCA4OSU7XG4gIC0tYmctd2hpdGU6IGhzbCgwLCAwJSwgMTAwJSk7XG4gIC0tYmctd2hpdGUtaHNsOiAwLCAwJSwgMTAwJTtcbiAgLS1iZy1hY3RpdmU6IGhzbGEoMCwgMCUsIDAlLCAwLjEpO1xuXG4gIC0tdXBwZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgI2IyNTViNCA1OC4zMyUsIHZhcigtLW9zcykgMTAwJSk7XG4gIC0tdXBwZXItZ3JhZGllbnQtbW9iaWxlOiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsICNiMjU1YjQgMTAwJSk7XG5cbiAgLS1ib3JkZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgaHNsYSgyNzgsIDMwJSwgNDglLCAxKSAwJSwgcmdiKDI0MSwgNDgsIDQxKSAxMDAlKTtcblxuICAtLWRldmljZS1hY3RpdmU6IGhzbGEoMTMxLCAzMSUsIDUyJSwgMSk7XG4gIC0tZGV2aWNlLWluYWN0aXZlOiBoc2xhKDAsIDMlLCA0MSUsIDEpO1xuICAtLWRldmljZS1pZGxlOiBoc2xhKDQ3LCA4NiUsIDQ3JSwgMSk7XG4gIC0tZGV2aWNlLW1vdGlvbjogaHNsYSgyLCA1OCUsIDQ4JSwgMSk7XG5cbiAgLS1tYXJrZXI6IGhzbGEoNDcsIDg2JSwgNDclLCAxKTtcblxuICAtLWxpbms6IHZhcigtLWh1Yik7XG5cbiAgLS1tZWRpYS1jb250cm9sczogaHNsYSgwLCAwJSwgMTAwJSwgMSk7XG4gIC0tbWVkaWEtY29udHJvbHMtYmc6IGhzbGEoMCwgMCUsIDAlLCAxKTtcbiAgLS1tZWRpYS1jb250cm9scy1iZy1saWdodDogaHNsYSgwLCAwJSwgMCUsIDAuNyk7XG4gIC0tbWVkaWEtYmFyLXByb2dyZXNzOiBoc2xhKDAsIDAlLCAxMDAlLCAwLjUpO1xuICAtLW1lZGlhLWJhci1ob3ZlcjogaHNsYSgwLCAwJSwgMTAwJSwgMC44KTtcbiAgLS1tZWRpYS1iYXItZGV0ZWN0aW9uOiBoc2xhKDI3OCwgMzAlLCA0OCUsIDEpO1xuICAtLW1lZGlhLWJhci1kZXRlY3Rpb24taGlnaGxpZ2h0OiBoc2xhKDQ3LCA4NiUsIDQ3JSwgMSk7XG5cbiAgLy8gR0FNRTJSRUVMXG4gIC5nYW1lMnJlZWwge1xuICAgIC0taHViOiBoc2woNDkgMTAwJSA1MCUpO1xuICAgIC0taHViLWhzbDogNDkgMTAwJSA1MCU7XG4gICAgLS1odWItZGFya2VyOiBoc2woNDksIDEwMCUsIDQwJSk7XG4gICAgLS1odWItZGFya2VyLWhzbDogNDksIDEwMCUsIDQwJTtcbiAgICAtLW9zczogaHNsKDIsIDQ4JSwgMzklKTtcbiAgICAtLW9zcy1oc2w6IDIsIDQ4JSwgMzklO1xuICAgIC0tb3NzLWRhcmtlcjogaHNsKDIsIDUyJSwgMjUlKTtcbiAgICAtLW9zcy1kYXJrZXItaHNsOiAyLCA1MiUsIDI1JTtcblxuICAgIC0tdXBwZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG4gICAgLS11cHBlci1ncmFkaWVudC1tb2JpbGU6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG4gIH1cblxuICAud2RjIHtcbiAgICAtLWh1YjogaHNsKDAgMCUgNTAlKTtcbiAgICAtLWh1Yi1oc2w6IDAgMCUgNTAlO1xuICAgIC0taHViLWRhcmtlcjogaHNsKDAsIDAlLCAwJSk7XG4gICAgLS1odWItZGFya2VyLWhzbDogMCwgMCUsIDAlO1xuICAgIC0tb3NzOiBoc2woMiwgNDglLCAzOSUpO1xuICAgIC0tb3NzLWhzbDogMiwgNDglLCAzOSU7XG4gICAgLS1vc3MtZGFya2VyOiBoc2woMiwgNTIlLCAyNSUpO1xuICAgIC0tb3NzLWRhcmtlci1oc2w6IDIsIDUyJSwgMjUlO1xuXG4gICAgLS11cHBlci1ncmFkaWVudDogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCB2YXIoLS1odWItZGFya2VyKSAxMDAlKTtcbiAgICAtLXVwcGVyLWdyYWRpZW50LW1vYmlsZTogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCB2YXIoLS1odWItZGFya2VyKSAxMDAlKTtcbiAgfVxuXG5cblxuICAvLyAtLS0tLS0tLS0tIFVJIC0tLS0tLS0tLS0gLy9cblxuICAtLXJhZGl1czogNHB4O1xuXG4gIC0tbWFpbi1jb250ZW50LWd1dHRlcjogMjRweDsgLy8gbWFyZ2lucyBiZXR3ZWVuIG1haW4gY29udGVudCBhbmQgc2lkZWJhci92aWV3cG9ydFxuICBAaW5jbHVkZSBicmVhayh0KSB7XG4gICAgLS1tYWluLWNvbnRlbnQtZ3V0dGVyOiAzNnB4O1xuICB9XG4gIEBpbmNsdWRlIGJyZWFrKHcpIHtcbiAgICAtLW1haW4tY29udGVudC1ndXR0ZXI6IDQ4cHg7XG4gIH1cblxuICAtLWdyaWQtY29sdW1uczogMWZyO1xuXG59XG5cbi8vID09PT09PT09PT0gREFSSyBUSEVNRSA9PT09PT09PT09IC8vXG5cbmJvZHkuZGFyay10aGVtZSB7XG4gIC0tdGV4dDogaHNsKDAsIDAlLCA5MCUpO1xuICAtLXRleHQtaHNsOiAwLCAwJSwgOTAlO1xuICAtLXRleHQtbXV0ZWQ6IGhzbCgwLCAwJSwgNzAlKTtcbiAgLS10ZXh0LW11dGVkLWhzbDogMCwgMCUsIDcwJTtcbiAgLS10ZXh0LWxpZ2h0OiBoc2woMCwgMCUsIDU1JSk7XG4gIC0tdGV4dC1saWdodC1oc2w6IDAsIDAlLCA1NSU7XG4gIC0tdGV4dC1kYXJrZXI6IGhzbCgwLCAwJSwgMTAwJSk7XG5cbiAgLS1jYXJkOiBoc2woMCwgMCUsIDE4JSk7XG4gIC0tY2FyZC1oc2w6IDAsIDAlLCAxOCU7XG4gIC0tY2FyZC1tdXRlZDogaHNsKDAsIDAlLCAxNSUpO1xuICAtLWNhcmQtbXV0ZWQtaHNsOiAwLCAwJSwgMTUlO1xuICAtLWNhcmQtdHJhbnNwYXJlbnQ6IGhzbGEoMCwgMCUsIDE4JSwgMC45MSk7XG5cbiAgLS1iZzogaHNsKDAsIDAlLCAxMCUpO1xuICAtLWJnLWhzbDogMCwgMCUsIDEwJTtcbiAgLS1iZy1tdXRlZDogaHNsKDAsIDAlLCAyMCUpO1xuICAtLWJnLW11dGVkLWhzbDogMCwgMCUsIDIwJTtcbiAgLS1iZy13aGl0ZTogaHNsKDAsIDAlLCAxNSUpO1xuICAtLWJnLXdoaXRlLWhzbDogMCwgMCUsIDE1JTtcbiAgLS1iZy1hY3RpdmU6IGhzbGEoMCwgMCUsIDEwMCUsIDAuMSk7XG5cbiAgLS1saW5rOiBoc2woMCwgMCUsIDEwMCUpO1xufVxuXG4vLyBUaGVtZSB0cmFuc2l0aW9uIGZvciBzbW9vdGggZGFyayBtb2RlIHN3aXRjaGluZ1xuYm9keSwgLnNpZGViYXItcGFuZWwsIC5ibG9jaywgLmNhcmQsIG5hdiwgaGVhZGVyLCAubWF0LWNhcmQsIC5tYXQtZGlhbG9nLWNvbnRhaW5lciB7XG4gIHRyYW5zaXRpb246IGJhY2tncm91bmQtY29sb3IgMC4zcyBlYXNlLCBjb2xvciAwLjNzIGVhc2UsIGJvcmRlci1jb2xvciAwLjNzIGVhc2U7XG59XG5cblxuLy8gPT09PT09PT09PSBQTEFDRUhPTERFUlMgPT09PT09PT09PSAvL1xuLypcbiAgVXNhZ2U6XG4gIEBleHRlbmQgJWJveC1zaGFkb3c7XG4qL1xuXG4lY2FyZC1oZWFkZXItc2hhZG93IHtcbiAgYm94LXNoYWRvdzogMCAxcHggMXB4IHJnYmEoMCwgMCwgMCwgMC4wNyk7XG59XG5cbiVjYXJkLWZvb3Rlci1zaGFkb3cge1xuICBib3gtc2hhZG93OiAwIC0xcHggMXB4IHJnYmEoMCwgMCwgMCwgMC4wNyk7XG59XG5cbiVib3gtc2hhZG93IHtcbiAgYm94LXNoYWRvdzogMHB4IDRweCA0cHggcmdiYSgwLCAwLCAwLCAwLjAzKTtcbn1cblxuJWJveC1zaGFkb3ctYmlnZ2VyIHtcbiAgYm94LXNoYWRvdzogMHB4IDRweCAzNHB4IHJnYmEoMCwgMCwgMCwgMC4wNCksIDBweCAzcHggNHB4IHJnYmEoMCwgMCwgMCwgMC4xKTtcbn1cblxuJW1vZGFsLXNoYWRvdyB7XG4gIGJveC1zaGFkb3c6IDBweCA0cHggMzRweCByZ2JhKDAsIDAsIDAsIDAuMjQpLCAwcHggM3B4IDRweCByZ2JhKDAsIDAsIDAsIDAuMik7XG59XG5cbiV0Zngge1xuICB0cmFuc2l0aW9uOiBhbGwgMC4xcztcbn1cblxuJXRleHQtZWxsaXBzaXMge1xuICBvdmVyZmxvdzogaGlkZGVuO1xuICB0ZXh0LW92ZXJmbG93OiBlbGxpcHNpcztcbiAgd2hpdGUtc3BhY2U6IG5vd3JhcDtcbn1cblxuLy8gTWl4aW4gZm9yIGNvbW1vbiBmbGV4IHN0eWxlc1xuQG1peGluIGZsZXgtc3BhY2Uge1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWJldHdlZW47XG59XG5cbkBtaXhpbiBmbGV4LWNlbnRlciB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGp1c3RpZnktY29udGVudDogY2VudGVyO1xufVxuXG4vLyBNaXhpbiBmb3IgYnV0dG9uIHN0eWxlc1xuQG1peGluIGJ1dHRvbi1zdHlsZXMoJGJnLWNvbG9yLCAkYm9yZGVyLWNvbG9yKSB7XG4gIHBhZGRpbmc6IHNpemUoMC4yNSkgc2l6ZSgxKTtcbiAgYm94LXNpemluZzogYm9yZGVyLWJveDtcbiAgYmFja2dyb3VuZC1jb2xvcjogJGJnLWNvbG9yO1xuICBjb2xvcjogdmFyKC0tY2FyZCk7XG4gIGJvcmRlci1yYWRpdXM6IHZhcigtLXJhZGl1cyk7XG4gIGJvcmRlci1ib3R0b206IDJweCBzb2xpZCAkYm9yZGVyLWNvbG9yO1xuICB0cmFuc2l0aW9uOiBiYWNrZ3JvdW5kLWNvbG9yIDAuM3M7XG4gIGN1cnNvcjogcG9pbnRlcjtcbn1cblxuLy8gTWl4aW4gZm9yIGljb24gc3R5bGVzXG5AbWl4aW4gaWNvbi1zdHlsZXMge1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgaGVpZ2h0OiBzaXplKDEpO1xuICB3aWR0aDogc2l6ZSgxKTtcbn1cblxuLy8gTWl4aW4gZm9yIGhvdmVyIHN0eWxlc1xuQG1peGluIGhvdmVyLXN0eWxlcygkYmctY29sb3IpIHtcbiAgJjpob3ZlciB7XG4gICAgYm9yZGVyOiAwO1xuICAgIGJhY2tncm91bmQtY29sb3I6ICRiZy1jb2xvcjtcbiAgfVxufVxuXG5AbWl4aW4gZWRpdC1idXR0b257XG4gIGNvbG9yOiB2YXIoLS1odWIpO1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgU3ZnSWNvbntcbiAgICBjdXJzb3I6IHBvaW50ZXI7XG4gICAgaGVpZ2h0OiBzaXplKDEuMjUpO1xuICAgIHdpZHRoOiBzaXplKDEuMjUpO1xuICAgICY6aG92ZXIsICYuLS1hY3RpdmV7XG4gICAgICBjb2xvcjogdmFyKC0taHViLWRhcmtlcik7XG4gICAgfVxuICB9XG59XG4iLCIvKlxuICBPdmVycmlkZSBTQVNTJyBoYW5kbGluZyBvZiBIU0woYSkgY29sb3IgZnVuY3Rpb25zLCBkb24ndCB0b3VjaCBpdCBhbmQgbGV0IENTUyBoYW5kbGUgaXQgaXRzZWxmLlxuICBUaGlzIHdpbGwgZW5hYmxlIHRoZSB0cmljayB3aXRoIHZhcmlhYmxlIGFscGhhIGNoYW5uZWxzIGZvciBDU1MgY29sb3IgdmFyaWFibGVzIChzZWUgYmVsb3cpLlxuKi9cbi8qXG4gIEZ1bmN0aW9uIGZvciBkZWZpbmluZyAobm90IG9ubHkpIHZlcnRpY2FsIHJoeXRobSBieSBtdWx0aXBsaWVzIG9mIDEycHhcbiAgICBFeGFtcGxlczpcbiAgICB3aWR0aDogc2l6ZSgyKTsgKGVxdWFscyB0byBcIndpZHRoOiAyNHB4O1wiKVxuICAgIGxpbmUtaGVpZ2h0OiBzaXplKDMpOyAoZXF1YWxzIHRvIFwibGluZS1oZWlnaHQ6IDM2cHg7XCIpXG4qL1xuLypcbiAgUmVzcG9uc2l2aXR5IG1peGluIGZvciBjdXN0b20gbWluLXdpZHRoIHN0eWxlc1xuICAgIEV4YW1wbGVzOlxuICAgIEBpbmNsdWRlIGJyZWFrLWZyb20oNDUwcHgpIHsgLi4uIH1cbiovXG4vKlxuICBTaGFyZWQgbG9hZGluZyBzaGltbWVyLlxuICBLZWVwIHNpemUvcmFkaXVzL2JhY2tncm91bmQtY29sb3IgaW4gY29tcG9uZW50cyBzbyB0aGV5IGNhbiBvdmVycmlkZSBwZXItdXNlLlxuKi9cbjpyb290IHtcbiAgLypcbiAgICBVc2FnZTpcbiAgICAtIHJlZ3VsYXIgY29sb3JzOiBcImNvbG9yOiB2YXIoLS1odWIpO1wiXG4gICAgLSB0cmFuc3BhcmVudCBjb2xvcnM6IFwiY29sb3I6IGhzbGEodmFyKC0taHViLWhzbCksIDAuMyk7XCIgKG1pbmQgdGhlIFwiLWhzbFwiIHN1ZmZpeCBpbiB2YXJpYWJsZSlcbiAgKi9cbiAgLS1odWI6ICM4NDU2OWY7XG4gIC0taHViLWhzbDogMjc4LCAzMCUsIDQ4JTtcbiAgLS1odWItZGFya2VyOiBoc2woMjc4LCAzNCUsIDMxJSk7XG4gIC0taHViLWRhcmtlci1oc2w6IDI3OCwgMzQlLCAzMSU7XG4gIC0taHViLXRyYW5zcGFyZW50OiBoc2xhKDI3OCwgMzAlLCA0OCUsIDAuNSk7XG4gIC0tb3NzOiBoc2woMiwgNDglLCAzOSUpO1xuICAtLW9zcy1oc2w6IDIsIDQ4JSwgMzklO1xuICAtLW9zcy1kYXJrZXI6IGhzbCgyLCA1MiUsIDI1JSk7XG4gIC0tb3NzLWRhcmtlci1oc2w6IDIsIDUyJSwgMjUlO1xuICAtLWVudGVycHJpc2U6IGhzbCgxNjIsIDI0JSwgMzglKTtcbiAgLS1lbnRlcnByaXNlLWhzbDogMTYyLCAyNCUsIDM4JTtcbiAgLS1lbnRlcnByaXNlLWRhcmtlcjogaHNsKDE2MiwgMjYlLCAyNiUpO1xuICAtLWVudGVycHJpc2UtZGFya2VyLWhzbDogMTYyLCAyNiUsIDI2JTtcbiAgLS12YXVsdDogaHNsKDIyOSwgMjUlLCA0NSUpO1xuICAtLXZhdWx0LWhzbDogMjI5LCAyNSUsIDQ1JTtcbiAgLS12YXVsdC1kYXJrZXI6IGhzbCgyMzAsIDI4JSwgMzElKTtcbiAgLS12YXVsdC1kYXJrZXItaHNsOiAyMzAsIDI4JSwgMzElO1xuICAtLXNlY29uZGFyeTogaHNsKDAsIDMlLCA0MSUpO1xuICAtLXNlY29uZGFyeS1oc2w6IDAsIDMlLCA0MSU7XG4gIC0tc2Vjb25kYXJ5LWRhcmtlcjogaHNsKDAsIDMlLCA0OCUpO1xuICAtLXNlY29uZGFyeS1kYXJrZXItaHNsOiAwLCAzJSwgNDglO1xuICAtLXRleHQ6IGhzbCgwLCAzJSwgMTUlKTtcbiAgLS10ZXh0LWhzbDogMCwgMyUsIDE1JTtcbiAgLS10ZXh0LW11dGVkOiBoc2woMCwgMyUsIDQxJSk7XG4gIC0tdGV4dC1tdXRlZC1oc2w6IDAsIDMlLCA0MSU7XG4gIC0tdGV4dC1saWdodDogaHNsKDAsIDUlLCA2MyUpO1xuICAtLXRleHQtbGlnaHQtaHNsOiAwLCA1JSwgNjMlO1xuICAtLXRleHQtZGFya2VyOiBoc2woMCwgMyUsIDAlKTtcbiAgLS1jYXJkOiBoc2woMCwgMCUsIDEwMCUpO1xuICAtLWNhcmQtaHNsOiAwLCAwJSwgMTAwJTtcbiAgLS1jYXJkLW11dGVkOiBoc2woMCwgMCUsIDk4JSk7XG4gIC0tY2FyZC1tdXRlZC1oc2w6IDAsIDAlLCA5OCU7XG4gIC0tY2FyZC10cmFuc3BhcmVudDogaHNsYSgwLCAwJSwgMTAwJSwgMC45MSk7XG4gIC0taW5mbzogaHNsKDIwNSwgNzQlLCA1MyUpO1xuICAtLWluZm8taHNsOiAyMDUsIDc0JSwgNTMlO1xuICAtLWluZm8tZGFya2VyOiBoc2woMjA1LCA3MSUsIDQxJSk7XG4gIC0taW5mby1kYXJrZXItaHNsOiAyMDUsIDcxJSwgNDElO1xuICAtLXN1Y2Nlc3M6IGhzbCgxMzEsIDMxJSwgNTIlKTtcbiAgLS1zdWNjZXNzLWxpZ2h0OiBoc2woMTMxLCAxMDAlLCA5MCUpO1xuICAtLXN1Y2Nlc3MtaHNsOiAxMzEsIDMxJSwgNTIlO1xuICAtLXN1Y2Nlc3MtZGFya2VyOiBoc2woMTMwLCAzNSUsIDM5JSk7XG4gIC0tc3VjY2Vzcy1kYXJrZXItaHNsOiAxMzAsIDM1JSwgMzklO1xuICAtLXdhcm5pbmc6IGhzbCg0NywgODYlLCA0NyUpO1xuICAtLXdhcm5pbmctaHNsOiA0NywgODYlLCA0NyU7XG4gIC0tYWxlcnQ6IGhzbCgyLCA1OCUsIDQ4JSk7XG4gIC0tYWxlcnQtZGFya2VyOiBoc2woMiwgNjMlLCAzNiUpO1xuICAtLWFsZXJ0LWRhcmtlci1oc2w6IDIsIDYzJSwgMzYlO1xuICAtLWFsZXJ0LWhzbDogMiwgNTglLCA0OCU7XG4gIC0tZ29sZDogaHNsKDUxLCAxMDAlLCA0OCUpO1xuICAtLWdvbGQtZGFya2VyOiBoc2woNTEsIDEwMCUsIDM2JSk7XG4gIC0tZ29sZC1kYXJrZXItaHNsOiA1MSwgMTAwJSwgMzYlO1xuICAtLWdvbGQtaHNsOiA1MSwgMTAwJSwgNDglO1xuICAtLWJnOiBoc2woMCwgNSUsIDkzJSk7XG4gIC0tYmctaHNsOiAwLCA1JSwgOTMlO1xuICAtLWJnLW11dGVkOiBoc2woMCwgNCUsIDg5JSk7XG4gIC0tYmctbXV0ZWQtaHNsOiAwLCA0JSwgODklO1xuICAtLWJnLXdoaXRlOiBoc2woMCwgMCUsIDEwMCUpO1xuICAtLWJnLXdoaXRlLWhzbDogMCwgMCUsIDEwMCU7XG4gIC0tYmctYWN0aXZlOiBoc2xhKDAsIDAlLCAwJSwgMC4xKTtcbiAgLS11cHBlci1ncmFkaWVudDogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCAjYjI1NWI0IDU4LjMzJSwgdmFyKC0tb3NzKSAxMDAlKTtcbiAgLS11cHBlci1ncmFkaWVudC1tb2JpbGU6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgI2IyNTViNCAxMDAlKTtcbiAgLS1ib3JkZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgaHNsYSgyNzgsIDMwJSwgNDglLCAxKSAwJSwgcmdiKDI0MSwgNDgsIDQxKSAxMDAlKTtcbiAgLS1kZXZpY2UtYWN0aXZlOiBoc2xhKDEzMSwgMzElLCA1MiUsIDEpO1xuICAtLWRldmljZS1pbmFjdGl2ZTogaHNsYSgwLCAzJSwgNDElLCAxKTtcbiAgLS1kZXZpY2UtaWRsZTogaHNsYSg0NywgODYlLCA0NyUsIDEpO1xuICAtLWRldmljZS1tb3Rpb246IGhzbGEoMiwgNTglLCA0OCUsIDEpO1xuICAtLW1hcmtlcjogaHNsYSg0NywgODYlLCA0NyUsIDEpO1xuICAtLWxpbms6IHZhcigtLWh1Yik7XG4gIC0tbWVkaWEtY29udHJvbHM6IGhzbGEoMCwgMCUsIDEwMCUsIDEpO1xuICAtLW1lZGlhLWNvbnRyb2xzLWJnOiBoc2xhKDAsIDAlLCAwJSwgMSk7XG4gIC0tbWVkaWEtY29udHJvbHMtYmctbGlnaHQ6IGhzbGEoMCwgMCUsIDAlLCAwLjcpO1xuICAtLW1lZGlhLWJhci1wcm9ncmVzczogaHNsYSgwLCAwJSwgMTAwJSwgMC41KTtcbiAgLS1tZWRpYS1iYXItaG92ZXI6IGhzbGEoMCwgMCUsIDEwMCUsIDAuOCk7XG4gIC0tbWVkaWEtYmFyLWRldGVjdGlvbjogaHNsYSgyNzgsIDMwJSwgNDglLCAxKTtcbiAgLS1tZWRpYS1iYXItZGV0ZWN0aW9uLWhpZ2hsaWdodDogaHNsYSg0NywgODYlLCA0NyUsIDEpO1xuICAtLXJhZGl1czogNHB4O1xuICAtLW1haW4tY29udGVudC1ndXR0ZXI6IDI0cHg7XG4gIC0tZ3JpZC1jb2x1bW5zOiAxZnI7XG59XG46cm9vdCAuZ2FtZTJyZWVsIHtcbiAgLS1odWI6IGhzbCg0OSAxMDAlIDUwJSk7XG4gIC0taHViLWhzbDogNDkgMTAwJSA1MCU7XG4gIC0taHViLWRhcmtlcjogaHNsKDQ5LCAxMDAlLCA0MCUpO1xuICAtLWh1Yi1kYXJrZXItaHNsOiA0OSwgMTAwJSwgNDAlO1xuICAtLW9zczogaHNsKDIsIDQ4JSwgMzklKTtcbiAgLS1vc3MtaHNsOiAyLCA0OCUsIDM5JTtcbiAgLS1vc3MtZGFya2VyOiBoc2woMiwgNTIlLCAyNSUpO1xuICAtLW9zcy1kYXJrZXItaHNsOiAyLCA1MiUsIDI1JTtcbiAgLS11cHBlci1ncmFkaWVudDogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCB2YXIoLS1odWItZGFya2VyKSAxMDAlKTtcbiAgLS11cHBlci1ncmFkaWVudC1tb2JpbGU6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG59XG46cm9vdCAud2RjIHtcbiAgLS1odWI6IGhzbCgwIDAlIDUwJSk7XG4gIC0taHViLWhzbDogMCAwJSA1MCU7XG4gIC0taHViLWRhcmtlcjogaHNsKDAsIDAlLCAwJSk7XG4gIC0taHViLWRhcmtlci1oc2w6IDAsIDAlLCAwJTtcbiAgLS1vc3M6IGhzbCgyLCA0OCUsIDM5JSk7XG4gIC0tb3NzLWhzbDogMiwgNDglLCAzOSU7XG4gIC0tb3NzLWRhcmtlcjogaHNsKDIsIDUyJSwgMjUlKTtcbiAgLS1vc3MtZGFya2VyLWhzbDogMiwgNTIlLCAyNSU7XG4gIC0tdXBwZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG4gIC0tdXBwZXItZ3JhZGllbnQtbW9iaWxlOiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsIHZhcigtLWh1Yi1kYXJrZXIpIDEwMCUpO1xufVxuQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiA3NjlweCkge1xuICA6cm9vdCB7XG4gICAgLS1tYWluLWNvbnRlbnQtZ3V0dGVyOiAzNnB4O1xuICB9XG59XG5AbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6IDEyMTZweCkge1xuICA6cm9vdCB7XG4gICAgLS1tYWluLWNvbnRlbnQtZ3V0dGVyOiA0OHB4O1xuICB9XG59XG5cbmJvZHkuZGFyay10aGVtZSB7XG4gIC0tdGV4dDogaHNsKDAsIDAlLCA5MCUpO1xuICAtLXRleHQtaHNsOiAwLCAwJSwgOTAlO1xuICAtLXRleHQtbXV0ZWQ6IGhzbCgwLCAwJSwgNzAlKTtcbiAgLS10ZXh0LW11dGVkLWhzbDogMCwgMCUsIDcwJTtcbiAgLS10ZXh0LWxpZ2h0OiBoc2woMCwgMCUsIDU1JSk7XG4gIC0tdGV4dC1saWdodC1oc2w6IDAsIDAlLCA1NSU7XG4gIC0tdGV4dC1kYXJrZXI6IGhzbCgwLCAwJSwgMTAwJSk7XG4gIC0tY2FyZDogaHNsKDAsIDAlLCAxOCUpO1xuICAtLWNhcmQtaHNsOiAwLCAwJSwgMTglO1xuICAtLWNhcmQtbXV0ZWQ6IGhzbCgwLCAwJSwgMTUlKTtcbiAgLS1jYXJkLW11dGVkLWhzbDogMCwgMCUsIDE1JTtcbiAgLS1jYXJkLXRyYW5zcGFyZW50OiBoc2xhKDAsIDAlLCAxOCUsIDAuOTEpO1xuICAtLWJnOiBoc2woMCwgMCUsIDEwJSk7XG4gIC0tYmctaHNsOiAwLCAwJSwgMTAlO1xuICAtLWJnLW11dGVkOiBoc2woMCwgMCUsIDIwJSk7XG4gIC0tYmctbXV0ZWQtaHNsOiAwLCAwJSwgMjAlO1xuICAtLWJnLXdoaXRlOiBoc2woMCwgMCUsIDE1JSk7XG4gIC0tYmctd2hpdGUtaHNsOiAwLCAwJSwgMTUlO1xuICAtLWJnLWFjdGl2ZTogaHNsYSgwLCAwJSwgMTAwJSwgMC4xKTtcbiAgLS1saW5rOiBoc2woMCwgMCUsIDEwMCUpO1xufVxuXG5ib2R5LCAuc2lkZWJhci1wYW5lbCwgLmJsb2NrLCAuY2FyZCwgbmF2LCBoZWFkZXIsIC5tYXQtY2FyZCwgLm1hdC1kaWFsb2ctY29udGFpbmVyIHtcbiAgdHJhbnNpdGlvbjogYmFja2dyb3VuZC1jb2xvciAwLjNzIGVhc2UsIGNvbG9yIDAuM3MgZWFzZSwgYm9yZGVyLWNvbG9yIDAuM3MgZWFzZTtcbn1cblxuLypcbiAgVXNhZ2U6XG4gIEBleHRlbmQgJWJveC1zaGFkb3c7XG4qL1xuLmFkZC1kZXZpY2UgLmJvZHkgLmNvbnRhaW5lciB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG59XG5AbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6IDEwMjRweCkge1xuICAuYWRkLWRldmljZSAuYm9keSAuY29udGFpbmVyIHtcbiAgICBmbGV4LWRpcmVjdGlvbjogcm93O1xuICB9XG59XG4uYWRkLWRldmljZSAuYm9keSAuY29udGFpbmVyIGgyIHtcbiAgZm9udC1zaXplOiAxN3B4O1xuICBsaW5lLWhlaWdodDogMjRweDtcbiAgbWFyZ2luOiAyNHB4IDAgMTJweDtcbn1cbi5hZGQtZGV2aWNlIC5ib2R5IC5jb250YWluZXIgLmxlZnQge1xuICBkaXNwbGF5OiBmbGV4O1xuICBmbGV4OiAwLjU7XG4gIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gIGJveC1zaXppbmc6IGJvcmRlci1ib3g7XG4gIGJvcmRlci1yYWRpdXM6IDRweDtcbn1cbi5hZGQtZGV2aWNlIC5ib2R5IC5jb250YWluZXIgLmxlZnQgdmlkZW8ge1xuICB3aWR0aDogMTAwJTtcbiAgYm9yZGVyLXRvcC1sZWZ0LXJhZGl1czogNHB4O1xuICBib3JkZXItdG9wLXJpZ2h0LXJhZGl1czogNHB4O1xufVxuLmFkZC1kZXZpY2UgLmJvZHkgLmNvbnRhaW5lciAubGVmdCAucm93IHtcbiAgZGlzcGxheTogZmxleDtcbiAgZmxleDogMTtcbiAgcGFkZGluZzogMTVweCAyMHB4O1xuICBmb250LXNpemU6IDE1cHg7XG4gIGNvbG9yOiB2YXIoLS10ZXh0KTtcbiAgYm9yZGVyLXRvcDogMXB4IHNvbGlkIHZhcigtLWJnLW11dGVkKTtcbn1cbi5hZGQtZGV2aWNlIC5ib2R5IC5jb250YWluZXIgLmxlZnQgLnJvdyA+IGRpdiB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGZsZXg6IDAuNTtcbn1cbi5hZGQtZGV2aWNlIC5ib2R5IC5jb250YWluZXIgLmxlZnQgLnJvdyAudGl0bGUge1xuICBjb2xvcjogdmFyKC0tdGV4dC1tdXRlZCk7XG59XG4uYWRkLWRldmljZSAuYm9keSAuY29udGFpbmVyIC5yaWdodCB7XG4gIGZsZXg6IDAuNTtcbn1cbkBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogMTAyNHB4KSB7XG4gIC5hZGQtZGV2aWNlIC5ib2R5IC5jb250YWluZXIgLnJpZ2h0IHtcbiAgICBwYWRkaW5nOiAwIDAgMCAzNnB4O1xuICB9XG59XG4uYWRkLWRldmljZSAuYm9keSAuY29udGFpbmVyIC5yaWdodCBkaXYuYm94IHtcbiAgYmFja2dyb3VuZDogI2ZmZjtcbiAgYm9yZGVyOiAxcHggc29saWQgdmFyKC0tYmctbXV0ZWQpO1xuICBjb2xvcjogdmFyKC0tdGV4dC1tdXRlZCk7XG4gIGJveC1zaXppbmc6IGJvcmRlci1ib3g7XG4gIGZvbnQtc2l6ZTogMTVweDtcbiAgYm9yZGVyLXJhZGl1czogNHB4O1xufVxuLmFkZC1kZXZpY2UgLmJvZHkgLmNvbnRhaW5lciAucmlnaHQgZGl2LmJveCAuZGVzY3JpcHRpb24sIC5hZGQtZGV2aWNlIC5ib2R5IC5jb250YWluZXIgLnJpZ2h0IGRpdi5ib3ggLnJvdyB7XG4gIHBhZGRpbmc6IDE1cHggMjBweDtcbn1cbi5hZGQtZGV2aWNlIC5ib2R5IC5jb250YWluZXIgLnJpZ2h0IGRpdi5ib3ggLnJvdyB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGZsZXg6IDE7XG4gIGNvbG9yOiB2YXIoLS10ZXh0KTtcbiAgYm9yZGVyLXRvcDogMXB4IHNvbGlkIHZhcigtLWJnLW11dGVkKTtcbn1cbi5hZGQtZGV2aWNlIC5ib2R5IC5jb250YWluZXIgLnJpZ2h0IGRpdi5ib3ggLnJvdyA+IGRpdiB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGZsZXg6IDAuNTtcbn1cbi5hZGQtZGV2aWNlIC5ib2R5IC5jb250YWluZXIgLnJpZ2h0IGRpdi5ib3ggLnJvdyAudGl0bGUge1xuICBjb2xvcjogdmFyKC0tdGV4dC1tdXRlZCk7XG59IiwiQGltcG9ydCBcIi4uLy4uLy4uLy4uLy4uL3Njc3MvX2FwcC52YXJpYWJsZXMuc2Nzc1wiO1xuXG4uYWRkLWRldmljZSB7XG4gIC5ib2R5IC5jb250YWluZXIgeyAvLyBpbm5lciBjb250ZW50IGNvbnRhaW5lclxuICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgICBAaW5jbHVkZSBicmVhayhkKSB7IGZsZXgtZGlyZWN0aW9uOiByb3c7IH1cblxuICAgIGgyIHtcbiAgICAgIGZvbnQtc2l6ZTogMTdweDtcbiAgICAgIGxpbmUtaGVpZ2h0OiBzaXplKDIpO1xuICAgICAgbWFyZ2luOiBzaXplKDIpIDAgc2l6ZSgxKTtcbiAgICB9XG5cbiAgICAubGVmdCB7XG4gICAgICBkaXNwbGF5OiBmbGV4O1xuICAgICAgZmxleDogMC41O1xuICAgICAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgICAgIGJveC1zaXppbmc6IGJvcmRlci1ib3g7XG4gICAgICBib3JkZXItcmFkaXVzOiA0cHg7XG5cbiAgICAgIHZpZGVvIHtcbiAgICAgICAgd2lkdGg6IDEwMCU7XG4gICAgICAgIGJvcmRlci10b3AtbGVmdC1yYWRpdXM6IDRweDtcbiAgICAgICAgYm9yZGVyLXRvcC1yaWdodC1yYWRpdXM6IDRweDtcbiAgICAgIH1cblxuICAgICAgLnJvdyB7XG4gICAgICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgICAgIGZsZXg6IDE7XG4gICAgICAgIHBhZGRpbmc6IDE1cHggMjBweDtcbiAgICAgICAgZm9udC1zaXplOiAxNXB4O1xuICAgICAgICBjb2xvcjogdmFyKC0tdGV4dCk7XG4gICAgICAgIGJvcmRlci10b3A6IDFweCBzb2xpZCB2YXIoLS1iZy1tdXRlZCk7XG5cbiAgICAgICAgPiBkaXYge1xuICAgICAgICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgICAgICAgZmxleDogMC41O1xuICAgICAgICB9XG5cbiAgICAgICAgLnRpdGxlIHtcbiAgICAgICAgICBjb2xvcjogdmFyKC0tdGV4dC1tdXRlZCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gICAgLnJpZ2h0IHtcbiAgICAgIGZsZXg6IDAuNTtcbiAgICAgIEBpbmNsdWRlIGJyZWFrKGQpIHsgcGFkZGluZzogMCAwIDAgc2l6ZSgzKTsgfVxuXG4gICAgICBkaXYuYm94e1xuICAgICAgICBiYWNrZ3JvdW5kOiAjZmZmO1xuICAgICAgICBib3JkZXI6IDFweCBzb2xpZCB2YXIoLS1iZy1tdXRlZCk7XG4gICAgICAgIGNvbG9yOiB2YXIoLS10ZXh0LW11dGVkKTtcbiAgICAgICAgYm94LXNpemluZzogYm9yZGVyLWJveDtcbiAgICAgICAgZm9udC1zaXplOiAxNXB4O1xuICAgICAgICBib3JkZXItcmFkaXVzOiA0cHg7XG5cbiAgICAgICAgLmRlc2NyaXB0aW9uLCAucm93IHtcbiAgICAgICAgICBwYWRkaW5nOiAxNXB4IDIwcHg7XG4gICAgICAgIH1cblxuICAgICAgICAucm93IHtcbiAgICAgICAgICBkaXNwbGF5OiBmbGV4O1xuICAgICAgICAgIGZsZXg6IDE7XG4gICAgICAgICAgY29sb3I6IHZhcigtLXRleHQpO1xuICAgICAgICAgIGJvcmRlci10b3A6IDFweCBzb2xpZCB2YXIoLS1iZy1tdXRlZCk7XG5cbiAgICAgICAgICA+IGRpdiB7XG4gICAgICAgICAgICBkaXNwbGF5OiBmbGV4O1xuICAgICAgICAgICAgZmxleDogMC41O1xuICAgICAgICAgIH1cblxuICAgICAgICAgIC50aXRsZSB7XG4gICAgICAgICAgICBjb2xvcjogdmFyKC0tdGV4dC1tdXRlZCk7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICB9XG59XG4iXX0= */");

/***/ }),

/***/ "./src/app/home/datasets/blocks/new/new.component.ts":
/*!***********************************************************!*\
  !*** ./src/app/home/datasets/blocks/new/new.component.ts ***!
  \***********************************************************/
/*! exports provided: NewComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "NewComponent", function() { return NewComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");


var NewComponent = /** @class */ (function () {
    function NewComponent() {
        this.datasetTypes = [
            { text: "Automotive", value: "automotive" },
            { text: "Education", value: "education" },
            { text: "Retail", value: "retail" },
            { text: "Sports", value: "sports" },
            { text: "Technology", value: "technology" },
            { text: "Manufacturing", value: "manufacturing" },
            { text: "Supply Chain", value: "supply_chain" },
            { text: "Travel", value: "travel" },
            { text: "Parking", value: "parking" },
        ];
        this.datasetType = this.datasetTypes[0].value;
    }
    NewComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
            selector: 'NewComponent',
            template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! raw-loader!./new.component.html */ "./node_modules/raw-loader/dist/cjs.js!./src/app/home/datasets/blocks/new/new.component.html")).default,
            styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! ./new.component.scss */ "./src/app/home/datasets/blocks/new/new.component.scss")).default]
        }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:paramtypes", [])
    ], NewComponent);
    return NewComponent;
}());



/***/ }),

/***/ "./src/app/home/datasets/datasets.component.scss":
/*!*******************************************************!*\
  !*** ./src/app/home/datasets/datasets.component.scss ***!
  \*******************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("/*\n  Override SASS' handling of HSL(a) color functions, don't touch it and let CSS handle it itself.\n  This will enable the trick with variable alpha channels for CSS color variables (see below).\n*/\n/*\n  Function for defining (not only) vertical rhythm by multiplies of 12px\n    Examples:\n    width: size(2); (equals to \"width: 24px;\")\n    line-height: size(3); (equals to \"line-height: 36px;\")\n*/\n/*\n  Responsivity mixin for custom min-width styles\n    Examples:\n    @include break-from(450px) { ... }\n*/\n/*\n  Shared loading shimmer.\n  Keep size/radius/background-color in components so they can override per-use.\n*/\n:root {\n  /*\n    Usage:\n    - regular colors: \"color: var(--hub);\"\n    - transparent colors: \"color: hsla(var(--hub-hsl), 0.3);\" (mind the \"-hsl\" suffix in variable)\n  */\n  --hub: #84569f;\n  --hub-hsl: 278, 30%, 48%;\n  --hub-darker: hsl(278, 34%, 31%);\n  --hub-darker-hsl: 278, 34%, 31%;\n  --hub-transparent: hsla(278, 30%, 48%, 0.5);\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --enterprise: hsl(162, 24%, 38%);\n  --enterprise-hsl: 162, 24%, 38%;\n  --enterprise-darker: hsl(162, 26%, 26%);\n  --enterprise-darker-hsl: 162, 26%, 26%;\n  --vault: hsl(229, 25%, 45%);\n  --vault-hsl: 229, 25%, 45%;\n  --vault-darker: hsl(230, 28%, 31%);\n  --vault-darker-hsl: 230, 28%, 31%;\n  --secondary: hsl(0, 3%, 41%);\n  --secondary-hsl: 0, 3%, 41%;\n  --secondary-darker: hsl(0, 3%, 48%);\n  --secondary-darker-hsl: 0, 3%, 48%;\n  --text: hsl(0, 3%, 15%);\n  --text-hsl: 0, 3%, 15%;\n  --text-muted: hsl(0, 3%, 41%);\n  --text-muted-hsl: 0, 3%, 41%;\n  --text-light: hsl(0, 5%, 63%);\n  --text-light-hsl: 0, 5%, 63%;\n  --text-darker: hsl(0, 3%, 0%);\n  --card: hsl(0, 0%, 100%);\n  --card-hsl: 0, 0%, 100%;\n  --card-muted: hsl(0, 0%, 98%);\n  --card-muted-hsl: 0, 0%, 98%;\n  --card-transparent: hsla(0, 0%, 100%, 0.91);\n  --info: hsl(205, 74%, 53%);\n  --info-hsl: 205, 74%, 53%;\n  --info-darker: hsl(205, 71%, 41%);\n  --info-darker-hsl: 205, 71%, 41%;\n  --success: hsl(131, 31%, 52%);\n  --success-light: hsl(131, 100%, 90%);\n  --success-hsl: 131, 31%, 52%;\n  --success-darker: hsl(130, 35%, 39%);\n  --success-darker-hsl: 130, 35%, 39%;\n  --warning: hsl(47, 86%, 47%);\n  --warning-hsl: 47, 86%, 47%;\n  --alert: hsl(2, 58%, 48%);\n  --alert-darker: hsl(2, 63%, 36%);\n  --alert-darker-hsl: 2, 63%, 36%;\n  --alert-hsl: 2, 58%, 48%;\n  --gold: hsl(51, 100%, 48%);\n  --gold-darker: hsl(51, 100%, 36%);\n  --gold-darker-hsl: 51, 100%, 36%;\n  --gold-hsl: 51, 100%, 48%;\n  --bg: hsl(0, 5%, 93%);\n  --bg-hsl: 0, 5%, 93%;\n  --bg-muted: hsl(0, 4%, 89%);\n  --bg-muted-hsl: 0, 4%, 89%;\n  --bg-white: hsl(0, 0%, 100%);\n  --bg-white-hsl: 0, 0%, 100%;\n  --bg-active: hsla(0, 0%, 0%, 0.1);\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, #b255b4 58.33%, var(--oss) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, #b255b4 100%);\n  --border-gradient: linear-gradient(90deg, hsla(278, 30%, 48%, 1) 0%, rgb(241, 48, 41) 100%);\n  --device-active: hsla(131, 31%, 52%, 1);\n  --device-inactive: hsla(0, 3%, 41%, 1);\n  --device-idle: hsla(47, 86%, 47%, 1);\n  --device-motion: hsla(2, 58%, 48%, 1);\n  --marker: hsla(47, 86%, 47%, 1);\n  --link: var(--hub);\n  --media-controls: hsla(0, 0%, 100%, 1);\n  --media-controls-bg: hsla(0, 0%, 0%, 1);\n  --media-controls-bg-light: hsla(0, 0%, 0%, 0.7);\n  --media-bar-progress: hsla(0, 0%, 100%, 0.5);\n  --media-bar-hover: hsla(0, 0%, 100%, 0.8);\n  --media-bar-detection: hsla(278, 30%, 48%, 1);\n  --media-bar-detection-highlight: hsla(47, 86%, 47%, 1);\n  --radius: 4px;\n  --main-content-gutter: 24px;\n  --grid-columns: 1fr;\n}\n:root .game2reel {\n  --hub: hsl(49 100% 50%);\n  --hub-hsl: 49 100% 50%;\n  --hub-darker: hsl(49, 100%, 40%);\n  --hub-darker-hsl: 49, 100%, 40%;\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n}\n:root .wdc {\n  --hub: hsl(0 0% 50%);\n  --hub-hsl: 0 0% 50%;\n  --hub-darker: hsl(0, 0%, 0%);\n  --hub-darker-hsl: 0, 0%, 0%;\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n}\n@media only screen and (min-width: 769px) {\n  :root {\n    --main-content-gutter: 36px;\n  }\n}\n@media only screen and (min-width: 1216px) {\n  :root {\n    --main-content-gutter: 48px;\n  }\n}\nbody.dark-theme {\n  --text: hsl(0, 0%, 90%);\n  --text-hsl: 0, 0%, 90%;\n  --text-muted: hsl(0, 0%, 70%);\n  --text-muted-hsl: 0, 0%, 70%;\n  --text-light: hsl(0, 0%, 55%);\n  --text-light-hsl: 0, 0%, 55%;\n  --text-darker: hsl(0, 0%, 100%);\n  --card: hsl(0, 0%, 18%);\n  --card-hsl: 0, 0%, 18%;\n  --card-muted: hsl(0, 0%, 15%);\n  --card-muted-hsl: 0, 0%, 15%;\n  --card-transparent: hsla(0, 0%, 18%, 0.91);\n  --bg: hsl(0, 0%, 10%);\n  --bg-hsl: 0, 0%, 10%;\n  --bg-muted: hsl(0, 0%, 20%);\n  --bg-muted-hsl: 0, 0%, 20%;\n  --bg-white: hsl(0, 0%, 15%);\n  --bg-white-hsl: 0, 0%, 15%;\n  --bg-active: hsla(0, 0%, 100%, 0.1);\n  --link: hsl(0, 0%, 100%);\n}\nbody, .sidebar-panel, .block, .card, nav, header, .mat-card, .mat-dialog-container {\n  transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease;\n}\n/*\n  Usage:\n  @extend %box-shadow;\n*/\n/*\n.modal {\n  p {\n    font-size: 15px;\n    color: var(--text-muted);\n  }\n}\n*/\n.devices InfoBox {\n  display: grid;\n  margin: 0 0 25px 0;\n}\n.devices .placeholder {\n  margin: 24px 0 0 0;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi9hcHAva2VyYmVyb3Mubmcvc3JjL3Njc3MvX2FwcC52YXJpYWJsZXMuc2NzcyIsInNyYy9hcHAvaG9tZS9kYXRhc2V0cy9kYXRhc2V0cy5jb21wb25lbnQuc2NzcyIsIi9hcHAva2VyYmVyb3Mubmcvc3JjL2FwcC9ob21lL2RhdGFzZXRzL2RhdGFzZXRzLmNvbXBvbmVudC5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUdBOzs7Q0FBQTtBQU1BOzs7OztDQUFBO0FBNkNBOzs7O0NBQUE7QUFTQTs7O0NBQUE7QUEyQkE7RUFHRTs7OztHQUFBO0VBT0EsY0FBQTtFQUNBLHdCQUFBO0VBQ0EsZ0NBQUE7RUFDQSwrQkFBQTtFQUNBLDJDQUFBO0VBQ0EsdUJBQUE7RUFDQSxzQkFBQTtFQUNBLDhCQUFBO0VBQ0EsNkJBQUE7RUFFQSxnQ0FBQTtFQUNBLCtCQUFBO0VBQ0EsdUNBQUE7RUFDQSxzQ0FBQTtFQUNBLDJCQUFBO0VBQ0EsMEJBQUE7RUFDQSxrQ0FBQTtFQUNBLGlDQUFBO0VBRUEsNEJBQUE7RUFDQSwyQkFBQTtFQUNBLG1DQUFBO0VBQ0Esa0NBQUE7RUFFQSx1QkFBQTtFQUNBLHNCQUFBO0VBQ0EsNkJBQUE7RUFDQSw0QkFBQTtFQUNBLDZCQUFBO0VBQ0EsNEJBQUE7RUFDQSw2QkFBQTtFQUVBLHdCQUFBO0VBQ0EsdUJBQUE7RUFDQSw2QkFBQTtFQUNBLDRCQUFBO0VBQ0EsMkNBQUE7RUFFQSwwQkFBQTtFQUNBLHlCQUFBO0VBQ0EsaUNBQUE7RUFDQSxnQ0FBQTtFQUNBLDZCQUFBO0VBQ0Esb0NBQUE7RUFDQSw0QkFBQTtFQUNBLG9DQUFBO0VBQ0EsbUNBQUE7RUFDQSw0QkFBQTtFQUNBLDJCQUFBO0VBQ0EseUJBQUE7RUFDQSxnQ0FBQTtFQUNBLCtCQUFBO0VBQ0Esd0JBQUE7RUFDQSwwQkFBQTtFQUNBLGlDQUFBO0VBQ0EsZ0NBQUE7RUFDQSx5QkFBQTtFQUVBLHFCQUFBO0VBQ0Esb0JBQUE7RUFDQSwyQkFBQTtFQUNBLDBCQUFBO0VBQ0EsNEJBQUE7RUFDQSwyQkFBQTtFQUNBLGlDQUFBO0VBRUEsd0ZBQUE7RUFDQSw0RUFBQTtFQUVBLDJGQUFBO0VBRUEsdUNBQUE7RUFDQSxzQ0FBQTtFQUNBLG9DQUFBO0VBQ0EscUNBQUE7RUFFQSwrQkFBQTtFQUVBLGtCQUFBO0VBRUEsc0NBQUE7RUFDQSx1Q0FBQTtFQUNBLCtDQUFBO0VBQ0EsNENBQUE7RUFDQSx5Q0FBQTtFQUNBLDZDQUFBO0VBQ0Esc0RBQUE7RUFtQ0EsYUFBQTtFQUVBLDJCQUFBO0VBUUEsbUJBQUE7QUNoSUY7QURzRkU7RUFDRSx1QkFBQTtFQUNBLHNCQUFBO0VBQ0EsZ0NBQUE7RUFDQSwrQkFBQTtFQUNBLHVCQUFBO0VBQ0Esc0JBQUE7RUFDQSw4QkFBQTtFQUNBLDZCQUFBO0VBRUEsK0VBQUE7RUFDQSxzRkFBQTtBQ3JGSjtBRHdGRTtFQUNFLG9CQUFBO0VBQ0EsbUJBQUE7RUFDQSw0QkFBQTtFQUNBLDJCQUFBO0VBQ0EsdUJBQUE7RUFDQSxzQkFBQTtFQUNBLDhCQUFBO0VBQ0EsNkJBQUE7RUFFQSwrRUFBQTtFQUNBLHNGQUFBO0FDdkZKO0FENUZJO0VBdURKO0lBdUlJLDJCQUFBO0VDOUZGO0FBQ0Y7QUQzRkk7RUFpREo7SUEwSUksMkJBQUE7RUM1RkY7QUFDRjtBRG9HQTtFQUNFLHVCQUFBO0VBQ0Esc0JBQUE7RUFDQSw2QkFBQTtFQUNBLDRCQUFBO0VBQ0EsNkJBQUE7RUFDQSw0QkFBQTtFQUNBLCtCQUFBO0VBRUEsdUJBQUE7RUFDQSxzQkFBQTtFQUNBLDZCQUFBO0VBQ0EsNEJBQUE7RUFDQSwwQ0FBQTtFQUVBLHFCQUFBO0VBQ0Esb0JBQUE7RUFDQSwyQkFBQTtFQUNBLDBCQUFBO0VBQ0EsMkJBQUE7RUFDQSwwQkFBQTtFQUNBLG1DQUFBO0VBRUEsd0JBQUE7QUNwR0Y7QUR3R0E7RUFDRSwrRUFBQTtBQ3JHRjtBRDBHQTs7O0NBQUE7QUU3UUE7Ozs7Ozs7Q0FBQTtBQVVFO0VBQ0UsYUFBQTtFQUNBLGtCQUFBO0FEd0tKO0FDcktFO0VBQ0Usa0JBQUE7QUR1S0oiLCJmaWxlIjoic3JjL2FwcC9ob21lL2RhdGFzZXRzL2RhdGFzZXRzLmNvbXBvbmVudC5zY3NzIiwic291cmNlc0NvbnRlbnQiOlsiXG4vLyA9PT09PT09PT09IEZVTkNUSU9OUyAmIE1JWElOUyA9PT09PT09PT09IC8vXG5cbi8qXG4gIE92ZXJyaWRlIFNBU1MnIGhhbmRsaW5nIG9mIEhTTChhKSBjb2xvciBmdW5jdGlvbnMsIGRvbid0IHRvdWNoIGl0IGFuZCBsZXQgQ1NTIGhhbmRsZSBpdCBpdHNlbGYuXG4gIFRoaXMgd2lsbCBlbmFibGUgdGhlIHRyaWNrIHdpdGggdmFyaWFibGUgYWxwaGEgY2hhbm5lbHMgZm9yIENTUyBjb2xvciB2YXJpYWJsZXMgKHNlZSBiZWxvdykuXG4qL1xuQGZ1bmN0aW9uIGhzbGEoJGFyZ3MuLi4pIHsgQHJldHVybiAjeydoc2xhKCN7JGFyZ3N9KSd9OyB9XG5cbi8qXG4gIEZ1bmN0aW9uIGZvciBkZWZpbmluZyAobm90IG9ubHkpIHZlcnRpY2FsIHJoeXRobSBieSBtdWx0aXBsaWVzIG9mIDEycHhcbiAgICBFeGFtcGxlczpcbiAgICB3aWR0aDogc2l6ZSgyKTsgKGVxdWFscyB0byBcIndpZHRoOiAyNHB4O1wiKVxuICAgIGxpbmUtaGVpZ2h0OiBzaXplKDMpOyAoZXF1YWxzIHRvIFwibGluZS1oZWlnaHQ6IDM2cHg7XCIpXG4qL1xuQGZ1bmN0aW9uIHNpemUoJG11bHRpcGxpZXIpIHtcbiAgQHJldHVybiAkbXVsdGlwbGllciAqIDEycHg7XG59XG5cbi8vIEJ1bG1hIGJyZWFrcG9pbnRzXG4kZ2FwOiAzMnB4O1xuJG1vYmlsZTogNDgwcHg7XG4kdGFibGV0OiA3NjlweDtcbiRkZXNrdG9wOlx0OTYwcHggKyAoMiAqICRnYXApO1xuJHdpZGVzY3JlZW46XHQxMTUycHggKyAoMiAqICRnYXApO1xuJGZ1bGxoZDogMTM0NHB4ICsgKDIgKiAkZ2FwKTtcbiRzdXBlcndpZGU6IDE5MjBweCArICgyICogJGdhcCk7XG4kdWx0cmF3aWRlOiAyNDAwcHggKyAoMiAqICRnYXApO1xuXG4vLyBSZXNwb25zaXZlIG1peGluIChCdWxtYSdzKVxuQG1peGluIGJyZWFrKCRtZWRpYSkge1xuICBAaWYgJG1lZGlhID09IG0ge1xuICAgIEBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogJG1vYmlsZSkgeyBAY29udGVudDsgfVxuICB9XG4gIEBlbHNlIGlmICRtZWRpYSA9PSB0IHtcbiAgICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICR0YWJsZXQpIHsgQGNvbnRlbnQ7IH1cbiAgfVxuICBAZWxzZSBpZiAkbWVkaWEgPT0gZCB7XG4gICAgQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAkZGVza3RvcCkgeyBAY29udGVudDsgfVxuICB9XG4gIEBlbHNlIGlmICRtZWRpYSA9PSB3IHtcbiAgICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICR3aWRlc2NyZWVuKSB7IEBjb250ZW50OyB9XG4gIH1cbiAgQGVsc2UgaWYgJG1lZGlhID09IGYge1xuICAgIEBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogJGZ1bGxoZCkgeyBAY29udGVudDsgfVxuICB9XG4gIEBlbHNlIGlmICRtZWRpYSA9PSBzIHtcbiAgICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICRzdXBlcndpZGUpIHsgQGNvbnRlbnQ7IH1cbiAgfVxuICBAZWxzZSBpZiAkbWVkaWEgPT0gdSB7XG4gICAgQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAkdWx0cmF3aWRlKSB7IEBjb250ZW50OyB9XG4gIH1cbn1cblxuLypcbiAgUmVzcG9uc2l2aXR5IG1peGluIGZvciBjdXN0b20gbWluLXdpZHRoIHN0eWxlc1xuICAgIEV4YW1wbGVzOlxuICAgIEBpbmNsdWRlIGJyZWFrLWZyb20oNDUwcHgpIHsgLi4uIH1cbiovXG5AbWl4aW4gYnJlYWstZnJvbSgkc2l6ZSkge1xuICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICRzaXplKSB7IEBjb250ZW50OyB9XG59XG5cbi8qXG4gIFNoYXJlZCBsb2FkaW5nIHNoaW1tZXIuXG4gIEtlZXAgc2l6ZS9yYWRpdXMvYmFja2dyb3VuZC1jb2xvciBpbiBjb21wb25lbnRzIHNvIHRoZXkgY2FuIG92ZXJyaWRlIHBlci11c2UuXG4qL1xuQG1peGluIGxvYWRpbmctc2hpbW1lcihcbiAgJGR1cmF0aW9uOiAycyxcbiAgJHRpbWluZzogZWFzZS1pbi1vdXQsXG4gICRhbmdsZTogOTBkZWcsXG4gICRzdGFydDogaHNsYSh2YXIoLS1jYXJkLWhzbCksIDAuODIpLFxuICAkbWlkZGxlOiBoc2xhKHZhcigtLXRleHQtbGlnaHQtaHNsKSwgMC4xMiksXG4gICRlbmQ6IGhzbGEodmFyKC0tY2FyZC1oc2wpLCAwLjgyKSxcbiAgJGJhY2tncm91bmQtc2l6ZTogMjAwJSAxMDAlXG4pIHtcbiAgYmFja2dyb3VuZC1pbWFnZTogbGluZWFyLWdyYWRpZW50KFxuICAgICRhbmdsZSxcbiAgICAkc3RhcnQgMCUsXG4gICAgJG1pZGRsZSA1MCUsXG4gICAgJGVuZCAxMDAlXG4gICk7XG4gIGJhY2tncm91bmQtc2l6ZTogJGJhY2tncm91bmQtc2l6ZTtcbiAgYW5pbWF0aW9uOiBsb2FkaW5nLWFuaW1hdGlvbiAkZHVyYXRpb24gJHRpbWluZyBpbmZpbml0ZTtcbiAgd2lsbC1jaGFuZ2U6IGJhY2tncm91bmQtcG9zaXRpb247XG59XG5cblxuLy8gPT09PT09PT09PSBWQVJJQUJMRVMgPT09PT09PT09PSAvL1xuXG46cm9vdCB7XG5cbiAgLy8gLS0tLS0tLS0tLSBDT0xPUlMgLS0tLS0tLS0tLSAvL1xuICAvKlxuICAgIFVzYWdlOlxuICAgIC0gcmVndWxhciBjb2xvcnM6IFwiY29sb3I6IHZhcigtLWh1Yik7XCJcbiAgICAtIHRyYW5zcGFyZW50IGNvbG9yczogXCJjb2xvcjogaHNsYSh2YXIoLS1odWItaHNsKSwgMC4zKTtcIiAobWluZCB0aGUgXCItaHNsXCIgc3VmZml4IGluIHZhcmlhYmxlKVxuICAqL1xuXG4gIC8vIEhVQlxuICAtLWh1YjogIzg0NTY5ZjtcbiAgLS1odWItaHNsOiAyNzgsIDMwJSwgNDglO1xuICAtLWh1Yi1kYXJrZXI6IGhzbCgyNzgsIDM0JSwgMzElKTtcbiAgLS1odWItZGFya2VyLWhzbDogMjc4LCAzNCUsIDMxJTtcbiAgLS1odWItdHJhbnNwYXJlbnQ6IGhzbGEoMjc4LCAzMCUsIDQ4JSwgMC41KTtcbiAgLS1vc3M6IGhzbCgyLCA0OCUsIDM5JSk7XG4gIC0tb3NzLWhzbDogMiwgNDglLCAzOSU7XG4gIC0tb3NzLWRhcmtlcjogaHNsKDIsIDUyJSwgMjUlKTtcbiAgLS1vc3MtZGFya2VyLWhzbDogMiwgNTIlLCAyNSU7XG5cbiAgLS1lbnRlcnByaXNlOiBoc2woMTYyLCAyNCUsIDM4JSk7XG4gIC0tZW50ZXJwcmlzZS1oc2w6IDE2MiwgMjQlLCAzOCU7XG4gIC0tZW50ZXJwcmlzZS1kYXJrZXI6IGhzbCgxNjIsIDI2JSwgMjYlKTtcbiAgLS1lbnRlcnByaXNlLWRhcmtlci1oc2w6IDE2MiwgMjYlLCAyNiU7XG4gIC0tdmF1bHQ6IGhzbCgyMjksIDI1JSwgNDUlKTtcbiAgLS12YXVsdC1oc2w6IDIyOSwgMjUlLCA0NSU7XG4gIC0tdmF1bHQtZGFya2VyOiBoc2woMjMwLCAyOCUsIDMxJSk7XG4gIC0tdmF1bHQtZGFya2VyLWhzbDogMjMwLCAyOCUsIDMxJTtcblxuICAtLXNlY29uZGFyeTogaHNsKDAsIDMlLCA0MSUpO1xuICAtLXNlY29uZGFyeS1oc2w6IDAsIDMlLCA0MSU7XG4gIC0tc2Vjb25kYXJ5LWRhcmtlcjogaHNsKDAsIDMlLCA0OCUpO1xuICAtLXNlY29uZGFyeS1kYXJrZXItaHNsOiAwLCAzJSwgNDglO1xuXG4gIC0tdGV4dDogaHNsKDAsIDMlLCAxNSUpO1xuICAtLXRleHQtaHNsOiAwLCAzJSwgMTUlO1xuICAtLXRleHQtbXV0ZWQ6IGhzbCgwLCAzJSwgNDElKTtcbiAgLS10ZXh0LW11dGVkLWhzbDogMCwgMyUsIDQxJTtcbiAgLS10ZXh0LWxpZ2h0OiBoc2woMCwgNSUsIDYzJSk7XG4gIC0tdGV4dC1saWdodC1oc2w6IDAsIDUlLCA2MyU7XG4gIC0tdGV4dC1kYXJrZXI6IGhzbCgwLCAzJSwgMCUpO1xuXG4gIC0tY2FyZDogaHNsKDAsIDAlLCAxMDAlKTtcbiAgLS1jYXJkLWhzbDogMCwgMCUsIDEwMCU7XG4gIC0tY2FyZC1tdXRlZDogaHNsKDAsIDAlLCA5OCUpO1xuICAtLWNhcmQtbXV0ZWQtaHNsOiAwLCAwJSwgOTglO1xuICAtLWNhcmQtdHJhbnNwYXJlbnQ6IGhzbGEoMCwgMCUsIDEwMCUsIDAuOTEpO1xuXG4gIC0taW5mbzogaHNsKDIwNSwgNzQlLCA1MyUpO1xuICAtLWluZm8taHNsOiAyMDUsIDc0JSwgNTMlO1xuICAtLWluZm8tZGFya2VyOiBoc2woMjA1LCA3MSUsIDQxJSk7XG4gIC0taW5mby1kYXJrZXItaHNsOiAyMDUsIDcxJSwgNDElO1xuICAtLXN1Y2Nlc3M6IGhzbCgxMzEsIDMxJSwgNTIlKTtcbiAgLS1zdWNjZXNzLWxpZ2h0OiBoc2woMTMxLCAxMDAlLCA5MCUpO1xuICAtLXN1Y2Nlc3MtaHNsOiAxMzEsIDMxJSwgNTIlO1xuICAtLXN1Y2Nlc3MtZGFya2VyOiBoc2woMTMwLCAzNSUsIDM5JSk7XG4gIC0tc3VjY2Vzcy1kYXJrZXItaHNsOiAxMzAsIDM1JSwgMzklO1xuICAtLXdhcm5pbmc6IGhzbCg0NywgODYlLCA0NyUpO1xuICAtLXdhcm5pbmctaHNsOiA0NywgODYlLCA0NyU7XG4gIC0tYWxlcnQ6IGhzbCgyLCA1OCUsIDQ4JSk7XG4gIC0tYWxlcnQtZGFya2VyOiBoc2woMiwgNjMlLCAzNiUpO1xuICAtLWFsZXJ0LWRhcmtlci1oc2w6IDIsIDYzJSwgMzYlO1xuICAtLWFsZXJ0LWhzbDogMiwgNTglLCA0OCU7XG4gIC0tZ29sZDogaHNsKDUxLCAxMDAlLCA0OCUpO1xuICAtLWdvbGQtZGFya2VyOiBoc2woNTEsIDEwMCUsIDM2JSk7XG4gIC0tZ29sZC1kYXJrZXItaHNsOiA1MSwgMTAwJSwgMzYlO1xuICAtLWdvbGQtaHNsOiA1MSwgMTAwJSwgNDglO1xuXG4gIC0tYmc6IGhzbCgwLCA1JSwgOTMlKTtcbiAgLS1iZy1oc2w6IDAsIDUlLCA5MyU7XG4gIC0tYmctbXV0ZWQ6IGhzbCgwLCA0JSwgODklKTtcbiAgLS1iZy1tdXRlZC1oc2w6IDAsIDQlLCA4OSU7XG4gIC0tYmctd2hpdGU6IGhzbCgwLCAwJSwgMTAwJSk7XG4gIC0tYmctd2hpdGUtaHNsOiAwLCAwJSwgMTAwJTtcbiAgLS1iZy1hY3RpdmU6IGhzbGEoMCwgMCUsIDAlLCAwLjEpO1xuXG4gIC0tdXBwZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgI2IyNTViNCA1OC4zMyUsIHZhcigtLW9zcykgMTAwJSk7XG4gIC0tdXBwZXItZ3JhZGllbnQtbW9iaWxlOiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsICNiMjU1YjQgMTAwJSk7XG5cbiAgLS1ib3JkZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgaHNsYSgyNzgsIDMwJSwgNDglLCAxKSAwJSwgcmdiKDI0MSwgNDgsIDQxKSAxMDAlKTtcblxuICAtLWRldmljZS1hY3RpdmU6IGhzbGEoMTMxLCAzMSUsIDUyJSwgMSk7XG4gIC0tZGV2aWNlLWluYWN0aXZlOiBoc2xhKDAsIDMlLCA0MSUsIDEpO1xuICAtLWRldmljZS1pZGxlOiBoc2xhKDQ3LCA4NiUsIDQ3JSwgMSk7XG4gIC0tZGV2aWNlLW1vdGlvbjogaHNsYSgyLCA1OCUsIDQ4JSwgMSk7XG5cbiAgLS1tYXJrZXI6IGhzbGEoNDcsIDg2JSwgNDclLCAxKTtcblxuICAtLWxpbms6IHZhcigtLWh1Yik7XG5cbiAgLS1tZWRpYS1jb250cm9sczogaHNsYSgwLCAwJSwgMTAwJSwgMSk7XG4gIC0tbWVkaWEtY29udHJvbHMtYmc6IGhzbGEoMCwgMCUsIDAlLCAxKTtcbiAgLS1tZWRpYS1jb250cm9scy1iZy1saWdodDogaHNsYSgwLCAwJSwgMCUsIDAuNyk7XG4gIC0tbWVkaWEtYmFyLXByb2dyZXNzOiBoc2xhKDAsIDAlLCAxMDAlLCAwLjUpO1xuICAtLW1lZGlhLWJhci1ob3ZlcjogaHNsYSgwLCAwJSwgMTAwJSwgMC44KTtcbiAgLS1tZWRpYS1iYXItZGV0ZWN0aW9uOiBoc2xhKDI3OCwgMzAlLCA0OCUsIDEpO1xuICAtLW1lZGlhLWJhci1kZXRlY3Rpb24taGlnaGxpZ2h0OiBoc2xhKDQ3LCA4NiUsIDQ3JSwgMSk7XG5cbiAgLy8gR0FNRTJSRUVMXG4gIC5nYW1lMnJlZWwge1xuICAgIC0taHViOiBoc2woNDkgMTAwJSA1MCUpO1xuICAgIC0taHViLWhzbDogNDkgMTAwJSA1MCU7XG4gICAgLS1odWItZGFya2VyOiBoc2woNDksIDEwMCUsIDQwJSk7XG4gICAgLS1odWItZGFya2VyLWhzbDogNDksIDEwMCUsIDQwJTtcbiAgICAtLW9zczogaHNsKDIsIDQ4JSwgMzklKTtcbiAgICAtLW9zcy1oc2w6IDIsIDQ4JSwgMzklO1xuICAgIC0tb3NzLWRhcmtlcjogaHNsKDIsIDUyJSwgMjUlKTtcbiAgICAtLW9zcy1kYXJrZXItaHNsOiAyLCA1MiUsIDI1JTtcblxuICAgIC0tdXBwZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG4gICAgLS11cHBlci1ncmFkaWVudC1tb2JpbGU6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG4gIH1cblxuICAud2RjIHtcbiAgICAtLWh1YjogaHNsKDAgMCUgNTAlKTtcbiAgICAtLWh1Yi1oc2w6IDAgMCUgNTAlO1xuICAgIC0taHViLWRhcmtlcjogaHNsKDAsIDAlLCAwJSk7XG4gICAgLS1odWItZGFya2VyLWhzbDogMCwgMCUsIDAlO1xuICAgIC0tb3NzOiBoc2woMiwgNDglLCAzOSUpO1xuICAgIC0tb3NzLWhzbDogMiwgNDglLCAzOSU7XG4gICAgLS1vc3MtZGFya2VyOiBoc2woMiwgNTIlLCAyNSUpO1xuICAgIC0tb3NzLWRhcmtlci1oc2w6IDIsIDUyJSwgMjUlO1xuXG4gICAgLS11cHBlci1ncmFkaWVudDogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCB2YXIoLS1odWItZGFya2VyKSAxMDAlKTtcbiAgICAtLXVwcGVyLWdyYWRpZW50LW1vYmlsZTogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCB2YXIoLS1odWItZGFya2VyKSAxMDAlKTtcbiAgfVxuXG5cblxuICAvLyAtLS0tLS0tLS0tIFVJIC0tLS0tLS0tLS0gLy9cblxuICAtLXJhZGl1czogNHB4O1xuXG4gIC0tbWFpbi1jb250ZW50LWd1dHRlcjogMjRweDsgLy8gbWFyZ2lucyBiZXR3ZWVuIG1haW4gY29udGVudCBhbmQgc2lkZWJhci92aWV3cG9ydFxuICBAaW5jbHVkZSBicmVhayh0KSB7XG4gICAgLS1tYWluLWNvbnRlbnQtZ3V0dGVyOiAzNnB4O1xuICB9XG4gIEBpbmNsdWRlIGJyZWFrKHcpIHtcbiAgICAtLW1haW4tY29udGVudC1ndXR0ZXI6IDQ4cHg7XG4gIH1cblxuICAtLWdyaWQtY29sdW1uczogMWZyO1xuXG59XG5cbi8vID09PT09PT09PT0gREFSSyBUSEVNRSA9PT09PT09PT09IC8vXG5cbmJvZHkuZGFyay10aGVtZSB7XG4gIC0tdGV4dDogaHNsKDAsIDAlLCA5MCUpO1xuICAtLXRleHQtaHNsOiAwLCAwJSwgOTAlO1xuICAtLXRleHQtbXV0ZWQ6IGhzbCgwLCAwJSwgNzAlKTtcbiAgLS10ZXh0LW11dGVkLWhzbDogMCwgMCUsIDcwJTtcbiAgLS10ZXh0LWxpZ2h0OiBoc2woMCwgMCUsIDU1JSk7XG4gIC0tdGV4dC1saWdodC1oc2w6IDAsIDAlLCA1NSU7XG4gIC0tdGV4dC1kYXJrZXI6IGhzbCgwLCAwJSwgMTAwJSk7XG5cbiAgLS1jYXJkOiBoc2woMCwgMCUsIDE4JSk7XG4gIC0tY2FyZC1oc2w6IDAsIDAlLCAxOCU7XG4gIC0tY2FyZC1tdXRlZDogaHNsKDAsIDAlLCAxNSUpO1xuICAtLWNhcmQtbXV0ZWQtaHNsOiAwLCAwJSwgMTUlO1xuICAtLWNhcmQtdHJhbnNwYXJlbnQ6IGhzbGEoMCwgMCUsIDE4JSwgMC45MSk7XG5cbiAgLS1iZzogaHNsKDAsIDAlLCAxMCUpO1xuICAtLWJnLWhzbDogMCwgMCUsIDEwJTtcbiAgLS1iZy1tdXRlZDogaHNsKDAsIDAlLCAyMCUpO1xuICAtLWJnLW11dGVkLWhzbDogMCwgMCUsIDIwJTtcbiAgLS1iZy13aGl0ZTogaHNsKDAsIDAlLCAxNSUpO1xuICAtLWJnLXdoaXRlLWhzbDogMCwgMCUsIDE1JTtcbiAgLS1iZy1hY3RpdmU6IGhzbGEoMCwgMCUsIDEwMCUsIDAuMSk7XG5cbiAgLS1saW5rOiBoc2woMCwgMCUsIDEwMCUpO1xufVxuXG4vLyBUaGVtZSB0cmFuc2l0aW9uIGZvciBzbW9vdGggZGFyayBtb2RlIHN3aXRjaGluZ1xuYm9keSwgLnNpZGViYXItcGFuZWwsIC5ibG9jaywgLmNhcmQsIG5hdiwgaGVhZGVyLCAubWF0LWNhcmQsIC5tYXQtZGlhbG9nLWNvbnRhaW5lciB7XG4gIHRyYW5zaXRpb246IGJhY2tncm91bmQtY29sb3IgMC4zcyBlYXNlLCBjb2xvciAwLjNzIGVhc2UsIGJvcmRlci1jb2xvciAwLjNzIGVhc2U7XG59XG5cblxuLy8gPT09PT09PT09PSBQTEFDRUhPTERFUlMgPT09PT09PT09PSAvL1xuLypcbiAgVXNhZ2U6XG4gIEBleHRlbmQgJWJveC1zaGFkb3c7XG4qL1xuXG4lY2FyZC1oZWFkZXItc2hhZG93IHtcbiAgYm94LXNoYWRvdzogMCAxcHggMXB4IHJnYmEoMCwgMCwgMCwgMC4wNyk7XG59XG5cbiVjYXJkLWZvb3Rlci1zaGFkb3cge1xuICBib3gtc2hhZG93OiAwIC0xcHggMXB4IHJnYmEoMCwgMCwgMCwgMC4wNyk7XG59XG5cbiVib3gtc2hhZG93IHtcbiAgYm94LXNoYWRvdzogMHB4IDRweCA0cHggcmdiYSgwLCAwLCAwLCAwLjAzKTtcbn1cblxuJWJveC1zaGFkb3ctYmlnZ2VyIHtcbiAgYm94LXNoYWRvdzogMHB4IDRweCAzNHB4IHJnYmEoMCwgMCwgMCwgMC4wNCksIDBweCAzcHggNHB4IHJnYmEoMCwgMCwgMCwgMC4xKTtcbn1cblxuJW1vZGFsLXNoYWRvdyB7XG4gIGJveC1zaGFkb3c6IDBweCA0cHggMzRweCByZ2JhKDAsIDAsIDAsIDAuMjQpLCAwcHggM3B4IDRweCByZ2JhKDAsIDAsIDAsIDAuMik7XG59XG5cbiV0Zngge1xuICB0cmFuc2l0aW9uOiBhbGwgMC4xcztcbn1cblxuJXRleHQtZWxsaXBzaXMge1xuICBvdmVyZmxvdzogaGlkZGVuO1xuICB0ZXh0LW92ZXJmbG93OiBlbGxpcHNpcztcbiAgd2hpdGUtc3BhY2U6IG5vd3JhcDtcbn1cblxuLy8gTWl4aW4gZm9yIGNvbW1vbiBmbGV4IHN0eWxlc1xuQG1peGluIGZsZXgtc3BhY2Uge1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWJldHdlZW47XG59XG5cbkBtaXhpbiBmbGV4LWNlbnRlciB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGp1c3RpZnktY29udGVudDogY2VudGVyO1xufVxuXG4vLyBNaXhpbiBmb3IgYnV0dG9uIHN0eWxlc1xuQG1peGluIGJ1dHRvbi1zdHlsZXMoJGJnLWNvbG9yLCAkYm9yZGVyLWNvbG9yKSB7XG4gIHBhZGRpbmc6IHNpemUoMC4yNSkgc2l6ZSgxKTtcbiAgYm94LXNpemluZzogYm9yZGVyLWJveDtcbiAgYmFja2dyb3VuZC1jb2xvcjogJGJnLWNvbG9yO1xuICBjb2xvcjogdmFyKC0tY2FyZCk7XG4gIGJvcmRlci1yYWRpdXM6IHZhcigtLXJhZGl1cyk7XG4gIGJvcmRlci1ib3R0b206IDJweCBzb2xpZCAkYm9yZGVyLWNvbG9yO1xuICB0cmFuc2l0aW9uOiBiYWNrZ3JvdW5kLWNvbG9yIDAuM3M7XG4gIGN1cnNvcjogcG9pbnRlcjtcbn1cblxuLy8gTWl4aW4gZm9yIGljb24gc3R5bGVzXG5AbWl4aW4gaWNvbi1zdHlsZXMge1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgaGVpZ2h0OiBzaXplKDEpO1xuICB3aWR0aDogc2l6ZSgxKTtcbn1cblxuLy8gTWl4aW4gZm9yIGhvdmVyIHN0eWxlc1xuQG1peGluIGhvdmVyLXN0eWxlcygkYmctY29sb3IpIHtcbiAgJjpob3ZlciB7XG4gICAgYm9yZGVyOiAwO1xuICAgIGJhY2tncm91bmQtY29sb3I6ICRiZy1jb2xvcjtcbiAgfVxufVxuXG5AbWl4aW4gZWRpdC1idXR0b257XG4gIGNvbG9yOiB2YXIoLS1odWIpO1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgU3ZnSWNvbntcbiAgICBjdXJzb3I6IHBvaW50ZXI7XG4gICAgaGVpZ2h0OiBzaXplKDEuMjUpO1xuICAgIHdpZHRoOiBzaXplKDEuMjUpO1xuICAgICY6aG92ZXIsICYuLS1hY3RpdmV7XG4gICAgICBjb2xvcjogdmFyKC0taHViLWRhcmtlcik7XG4gICAgfVxuICB9XG59XG4iLCIvKlxuICBPdmVycmlkZSBTQVNTJyBoYW5kbGluZyBvZiBIU0woYSkgY29sb3IgZnVuY3Rpb25zLCBkb24ndCB0b3VjaCBpdCBhbmQgbGV0IENTUyBoYW5kbGUgaXQgaXRzZWxmLlxuICBUaGlzIHdpbGwgZW5hYmxlIHRoZSB0cmljayB3aXRoIHZhcmlhYmxlIGFscGhhIGNoYW5uZWxzIGZvciBDU1MgY29sb3IgdmFyaWFibGVzIChzZWUgYmVsb3cpLlxuKi9cbi8qXG4gIEZ1bmN0aW9uIGZvciBkZWZpbmluZyAobm90IG9ubHkpIHZlcnRpY2FsIHJoeXRobSBieSBtdWx0aXBsaWVzIG9mIDEycHhcbiAgICBFeGFtcGxlczpcbiAgICB3aWR0aDogc2l6ZSgyKTsgKGVxdWFscyB0byBcIndpZHRoOiAyNHB4O1wiKVxuICAgIGxpbmUtaGVpZ2h0OiBzaXplKDMpOyAoZXF1YWxzIHRvIFwibGluZS1oZWlnaHQ6IDM2cHg7XCIpXG4qL1xuLypcbiAgUmVzcG9uc2l2aXR5IG1peGluIGZvciBjdXN0b20gbWluLXdpZHRoIHN0eWxlc1xuICAgIEV4YW1wbGVzOlxuICAgIEBpbmNsdWRlIGJyZWFrLWZyb20oNDUwcHgpIHsgLi4uIH1cbiovXG4vKlxuICBTaGFyZWQgbG9hZGluZyBzaGltbWVyLlxuICBLZWVwIHNpemUvcmFkaXVzL2JhY2tncm91bmQtY29sb3IgaW4gY29tcG9uZW50cyBzbyB0aGV5IGNhbiBvdmVycmlkZSBwZXItdXNlLlxuKi9cbjpyb290IHtcbiAgLypcbiAgICBVc2FnZTpcbiAgICAtIHJlZ3VsYXIgY29sb3JzOiBcImNvbG9yOiB2YXIoLS1odWIpO1wiXG4gICAgLSB0cmFuc3BhcmVudCBjb2xvcnM6IFwiY29sb3I6IGhzbGEodmFyKC0taHViLWhzbCksIDAuMyk7XCIgKG1pbmQgdGhlIFwiLWhzbFwiIHN1ZmZpeCBpbiB2YXJpYWJsZSlcbiAgKi9cbiAgLS1odWI6ICM4NDU2OWY7XG4gIC0taHViLWhzbDogMjc4LCAzMCUsIDQ4JTtcbiAgLS1odWItZGFya2VyOiBoc2woMjc4LCAzNCUsIDMxJSk7XG4gIC0taHViLWRhcmtlci1oc2w6IDI3OCwgMzQlLCAzMSU7XG4gIC0taHViLXRyYW5zcGFyZW50OiBoc2xhKDI3OCwgMzAlLCA0OCUsIDAuNSk7XG4gIC0tb3NzOiBoc2woMiwgNDglLCAzOSUpO1xuICAtLW9zcy1oc2w6IDIsIDQ4JSwgMzklO1xuICAtLW9zcy1kYXJrZXI6IGhzbCgyLCA1MiUsIDI1JSk7XG4gIC0tb3NzLWRhcmtlci1oc2w6IDIsIDUyJSwgMjUlO1xuICAtLWVudGVycHJpc2U6IGhzbCgxNjIsIDI0JSwgMzglKTtcbiAgLS1lbnRlcnByaXNlLWhzbDogMTYyLCAyNCUsIDM4JTtcbiAgLS1lbnRlcnByaXNlLWRhcmtlcjogaHNsKDE2MiwgMjYlLCAyNiUpO1xuICAtLWVudGVycHJpc2UtZGFya2VyLWhzbDogMTYyLCAyNiUsIDI2JTtcbiAgLS12YXVsdDogaHNsKDIyOSwgMjUlLCA0NSUpO1xuICAtLXZhdWx0LWhzbDogMjI5LCAyNSUsIDQ1JTtcbiAgLS12YXVsdC1kYXJrZXI6IGhzbCgyMzAsIDI4JSwgMzElKTtcbiAgLS12YXVsdC1kYXJrZXItaHNsOiAyMzAsIDI4JSwgMzElO1xuICAtLXNlY29uZGFyeTogaHNsKDAsIDMlLCA0MSUpO1xuICAtLXNlY29uZGFyeS1oc2w6IDAsIDMlLCA0MSU7XG4gIC0tc2Vjb25kYXJ5LWRhcmtlcjogaHNsKDAsIDMlLCA0OCUpO1xuICAtLXNlY29uZGFyeS1kYXJrZXItaHNsOiAwLCAzJSwgNDglO1xuICAtLXRleHQ6IGhzbCgwLCAzJSwgMTUlKTtcbiAgLS10ZXh0LWhzbDogMCwgMyUsIDE1JTtcbiAgLS10ZXh0LW11dGVkOiBoc2woMCwgMyUsIDQxJSk7XG4gIC0tdGV4dC1tdXRlZC1oc2w6IDAsIDMlLCA0MSU7XG4gIC0tdGV4dC1saWdodDogaHNsKDAsIDUlLCA2MyUpO1xuICAtLXRleHQtbGlnaHQtaHNsOiAwLCA1JSwgNjMlO1xuICAtLXRleHQtZGFya2VyOiBoc2woMCwgMyUsIDAlKTtcbiAgLS1jYXJkOiBoc2woMCwgMCUsIDEwMCUpO1xuICAtLWNhcmQtaHNsOiAwLCAwJSwgMTAwJTtcbiAgLS1jYXJkLW11dGVkOiBoc2woMCwgMCUsIDk4JSk7XG4gIC0tY2FyZC1tdXRlZC1oc2w6IDAsIDAlLCA5OCU7XG4gIC0tY2FyZC10cmFuc3BhcmVudDogaHNsYSgwLCAwJSwgMTAwJSwgMC45MSk7XG4gIC0taW5mbzogaHNsKDIwNSwgNzQlLCA1MyUpO1xuICAtLWluZm8taHNsOiAyMDUsIDc0JSwgNTMlO1xuICAtLWluZm8tZGFya2VyOiBoc2woMjA1LCA3MSUsIDQxJSk7XG4gIC0taW5mby1kYXJrZXItaHNsOiAyMDUsIDcxJSwgNDElO1xuICAtLXN1Y2Nlc3M6IGhzbCgxMzEsIDMxJSwgNTIlKTtcbiAgLS1zdWNjZXNzLWxpZ2h0OiBoc2woMTMxLCAxMDAlLCA5MCUpO1xuICAtLXN1Y2Nlc3MtaHNsOiAxMzEsIDMxJSwgNTIlO1xuICAtLXN1Y2Nlc3MtZGFya2VyOiBoc2woMTMwLCAzNSUsIDM5JSk7XG4gIC0tc3VjY2Vzcy1kYXJrZXItaHNsOiAxMzAsIDM1JSwgMzklO1xuICAtLXdhcm5pbmc6IGhzbCg0NywgODYlLCA0NyUpO1xuICAtLXdhcm5pbmctaHNsOiA0NywgODYlLCA0NyU7XG4gIC0tYWxlcnQ6IGhzbCgyLCA1OCUsIDQ4JSk7XG4gIC0tYWxlcnQtZGFya2VyOiBoc2woMiwgNjMlLCAzNiUpO1xuICAtLWFsZXJ0LWRhcmtlci1oc2w6IDIsIDYzJSwgMzYlO1xuICAtLWFsZXJ0LWhzbDogMiwgNTglLCA0OCU7XG4gIC0tZ29sZDogaHNsKDUxLCAxMDAlLCA0OCUpO1xuICAtLWdvbGQtZGFya2VyOiBoc2woNTEsIDEwMCUsIDM2JSk7XG4gIC0tZ29sZC1kYXJrZXItaHNsOiA1MSwgMTAwJSwgMzYlO1xuICAtLWdvbGQtaHNsOiA1MSwgMTAwJSwgNDglO1xuICAtLWJnOiBoc2woMCwgNSUsIDkzJSk7XG4gIC0tYmctaHNsOiAwLCA1JSwgOTMlO1xuICAtLWJnLW11dGVkOiBoc2woMCwgNCUsIDg5JSk7XG4gIC0tYmctbXV0ZWQtaHNsOiAwLCA0JSwgODklO1xuICAtLWJnLXdoaXRlOiBoc2woMCwgMCUsIDEwMCUpO1xuICAtLWJnLXdoaXRlLWhzbDogMCwgMCUsIDEwMCU7XG4gIC0tYmctYWN0aXZlOiBoc2xhKDAsIDAlLCAwJSwgMC4xKTtcbiAgLS11cHBlci1ncmFkaWVudDogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCAjYjI1NWI0IDU4LjMzJSwgdmFyKC0tb3NzKSAxMDAlKTtcbiAgLS11cHBlci1ncmFkaWVudC1tb2JpbGU6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgI2IyNTViNCAxMDAlKTtcbiAgLS1ib3JkZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgaHNsYSgyNzgsIDMwJSwgNDglLCAxKSAwJSwgcmdiKDI0MSwgNDgsIDQxKSAxMDAlKTtcbiAgLS1kZXZpY2UtYWN0aXZlOiBoc2xhKDEzMSwgMzElLCA1MiUsIDEpO1xuICAtLWRldmljZS1pbmFjdGl2ZTogaHNsYSgwLCAzJSwgNDElLCAxKTtcbiAgLS1kZXZpY2UtaWRsZTogaHNsYSg0NywgODYlLCA0NyUsIDEpO1xuICAtLWRldmljZS1tb3Rpb246IGhzbGEoMiwgNTglLCA0OCUsIDEpO1xuICAtLW1hcmtlcjogaHNsYSg0NywgODYlLCA0NyUsIDEpO1xuICAtLWxpbms6IHZhcigtLWh1Yik7XG4gIC0tbWVkaWEtY29udHJvbHM6IGhzbGEoMCwgMCUsIDEwMCUsIDEpO1xuICAtLW1lZGlhLWNvbnRyb2xzLWJnOiBoc2xhKDAsIDAlLCAwJSwgMSk7XG4gIC0tbWVkaWEtY29udHJvbHMtYmctbGlnaHQ6IGhzbGEoMCwgMCUsIDAlLCAwLjcpO1xuICAtLW1lZGlhLWJhci1wcm9ncmVzczogaHNsYSgwLCAwJSwgMTAwJSwgMC41KTtcbiAgLS1tZWRpYS1iYXItaG92ZXI6IGhzbGEoMCwgMCUsIDEwMCUsIDAuOCk7XG4gIC0tbWVkaWEtYmFyLWRldGVjdGlvbjogaHNsYSgyNzgsIDMwJSwgNDglLCAxKTtcbiAgLS1tZWRpYS1iYXItZGV0ZWN0aW9uLWhpZ2hsaWdodDogaHNsYSg0NywgODYlLCA0NyUsIDEpO1xuICAtLXJhZGl1czogNHB4O1xuICAtLW1haW4tY29udGVudC1ndXR0ZXI6IDI0cHg7XG4gIC0tZ3JpZC1jb2x1bW5zOiAxZnI7XG59XG46cm9vdCAuZ2FtZTJyZWVsIHtcbiAgLS1odWI6IGhzbCg0OSAxMDAlIDUwJSk7XG4gIC0taHViLWhzbDogNDkgMTAwJSA1MCU7XG4gIC0taHViLWRhcmtlcjogaHNsKDQ5LCAxMDAlLCA0MCUpO1xuICAtLWh1Yi1kYXJrZXItaHNsOiA0OSwgMTAwJSwgNDAlO1xuICAtLW9zczogaHNsKDIsIDQ4JSwgMzklKTtcbiAgLS1vc3MtaHNsOiAyLCA0OCUsIDM5JTtcbiAgLS1vc3MtZGFya2VyOiBoc2woMiwgNTIlLCAyNSUpO1xuICAtLW9zcy1kYXJrZXItaHNsOiAyLCA1MiUsIDI1JTtcbiAgLS11cHBlci1ncmFkaWVudDogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCB2YXIoLS1odWItZGFya2VyKSAxMDAlKTtcbiAgLS11cHBlci1ncmFkaWVudC1tb2JpbGU6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG59XG46cm9vdCAud2RjIHtcbiAgLS1odWI6IGhzbCgwIDAlIDUwJSk7XG4gIC0taHViLWhzbDogMCAwJSA1MCU7XG4gIC0taHViLWRhcmtlcjogaHNsKDAsIDAlLCAwJSk7XG4gIC0taHViLWRhcmtlci1oc2w6IDAsIDAlLCAwJTtcbiAgLS1vc3M6IGhzbCgyLCA0OCUsIDM5JSk7XG4gIC0tb3NzLWhzbDogMiwgNDglLCAzOSU7XG4gIC0tb3NzLWRhcmtlcjogaHNsKDIsIDUyJSwgMjUlKTtcbiAgLS1vc3MtZGFya2VyLWhzbDogMiwgNTIlLCAyNSU7XG4gIC0tdXBwZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG4gIC0tdXBwZXItZ3JhZGllbnQtbW9iaWxlOiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsIHZhcigtLWh1Yi1kYXJrZXIpIDEwMCUpO1xufVxuQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiA3NjlweCkge1xuICA6cm9vdCB7XG4gICAgLS1tYWluLWNvbnRlbnQtZ3V0dGVyOiAzNnB4O1xuICB9XG59XG5AbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6IDEyMTZweCkge1xuICA6cm9vdCB7XG4gICAgLS1tYWluLWNvbnRlbnQtZ3V0dGVyOiA0OHB4O1xuICB9XG59XG5cbmJvZHkuZGFyay10aGVtZSB7XG4gIC0tdGV4dDogaHNsKDAsIDAlLCA5MCUpO1xuICAtLXRleHQtaHNsOiAwLCAwJSwgOTAlO1xuICAtLXRleHQtbXV0ZWQ6IGhzbCgwLCAwJSwgNzAlKTtcbiAgLS10ZXh0LW11dGVkLWhzbDogMCwgMCUsIDcwJTtcbiAgLS10ZXh0LWxpZ2h0OiBoc2woMCwgMCUsIDU1JSk7XG4gIC0tdGV4dC1saWdodC1oc2w6IDAsIDAlLCA1NSU7XG4gIC0tdGV4dC1kYXJrZXI6IGhzbCgwLCAwJSwgMTAwJSk7XG4gIC0tY2FyZDogaHNsKDAsIDAlLCAxOCUpO1xuICAtLWNhcmQtaHNsOiAwLCAwJSwgMTglO1xuICAtLWNhcmQtbXV0ZWQ6IGhzbCgwLCAwJSwgMTUlKTtcbiAgLS1jYXJkLW11dGVkLWhzbDogMCwgMCUsIDE1JTtcbiAgLS1jYXJkLXRyYW5zcGFyZW50OiBoc2xhKDAsIDAlLCAxOCUsIDAuOTEpO1xuICAtLWJnOiBoc2woMCwgMCUsIDEwJSk7XG4gIC0tYmctaHNsOiAwLCAwJSwgMTAlO1xuICAtLWJnLW11dGVkOiBoc2woMCwgMCUsIDIwJSk7XG4gIC0tYmctbXV0ZWQtaHNsOiAwLCAwJSwgMjAlO1xuICAtLWJnLXdoaXRlOiBoc2woMCwgMCUsIDE1JSk7XG4gIC0tYmctd2hpdGUtaHNsOiAwLCAwJSwgMTUlO1xuICAtLWJnLWFjdGl2ZTogaHNsYSgwLCAwJSwgMTAwJSwgMC4xKTtcbiAgLS1saW5rOiBoc2woMCwgMCUsIDEwMCUpO1xufVxuXG5ib2R5LCAuc2lkZWJhci1wYW5lbCwgLmJsb2NrLCAuY2FyZCwgbmF2LCBoZWFkZXIsIC5tYXQtY2FyZCwgLm1hdC1kaWFsb2ctY29udGFpbmVyIHtcbiAgdHJhbnNpdGlvbjogYmFja2dyb3VuZC1jb2xvciAwLjNzIGVhc2UsIGNvbG9yIDAuM3MgZWFzZSwgYm9yZGVyLWNvbG9yIDAuM3MgZWFzZTtcbn1cblxuLypcbiAgVXNhZ2U6XG4gIEBleHRlbmQgJWJveC1zaGFkb3c7XG4qL1xuLypcbi5tb2RhbCB7XG4gIHAge1xuICAgIGZvbnQtc2l6ZTogMTVweDtcbiAgICBjb2xvcjogdmFyKC0tdGV4dC1tdXRlZCk7XG4gIH1cbn1cbiovXG4uZGV2aWNlcyBJbmZvQm94IHtcbiAgZGlzcGxheTogZ3JpZDtcbiAgbWFyZ2luOiAwIDAgMjVweCAwO1xufVxuLmRldmljZXMgLnBsYWNlaG9sZGVyIHtcbiAgbWFyZ2luOiAyNHB4IDAgMCAwO1xufSIsIkBpbXBvcnQgXCIuLi8uLi8uLi9zY3NzL19hcHAudmFyaWFibGVzLnNjc3NcIjtcbi8qXG4ubW9kYWwge1xuICBwIHtcbiAgICBmb250LXNpemU6IDE1cHg7XG4gICAgY29sb3I6IHZhcigtLXRleHQtbXV0ZWQpO1xuICB9XG59XG4qL1xuLmRldmljZXMge1xuXG4gIEluZm9Cb3gge1xuICAgIGRpc3BsYXk6IGdyaWQ7XG4gICAgbWFyZ2luOiAwIDAgMjVweCAwO1xuICB9XG5cbiAgLnBsYWNlaG9sZGVyIHtcbiAgICBtYXJnaW46IHNpemUoMikgMCAwIDA7XG4gIH1cbn1cbiJdfQ== */");

/***/ }),

/***/ "./src/app/home/datasets/datasets.component.ts":
/*!*****************************************************!*\
  !*** ./src/app/home/datasets/datasets.component.ts ***!
  \*****************************************************/
/*! exports provided: DatasetsComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "DatasetsComponent", function() { return DatasetsComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs */ "./node_modules/rxjs/_esm5/index.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ "./node_modules/@angular/router/fesm5/router.js");
/* harmony import */ var _ngrx_store__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ngrx/store */ "./node_modules/@ngrx/store/fesm5/store.js");
/* harmony import */ var _store__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./store */ "./src/app/home/datasets/store/index.ts");
/* harmony import */ var _store_actions__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./store/actions */ "./src/app/home/datasets/store/actions.ts");
/* harmony import */ var _profile_store__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../profile/store */ "./src/app/home/profile/store/index.ts");
/* harmony import */ var _subscription_store__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../subscription/store */ "./src/app/home/subscription/store/index.ts");
/* harmony import */ var _shared_subscription_info__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../shared/subscription.info */ "./src/app/shared/subscription.info.ts");
/* harmony import */ var _login_store__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../login/store */ "./src/app/login/store/index.ts");
/* harmony import */ var _sites_store__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../sites/store */ "./src/app/home/sites/store/index.ts");
/* harmony import */ var _environments_environment__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../../environments/environment */ "./src/environments/environment.ts");
/* harmony import */ var _shared_logging_service__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../shared/logging.service */ "./src/app/shared/logging.service.ts");














var DatasetsComponent = /** @class */ (function () {
    function DatasetsComponent(router, store, log) {
        this.router = router;
        this.store = store;
        this.log = log;
        this.searchValue = "";
        this.showWarningCameraOutdated = false;
        this.enableNotifications = false;
        this.cameras$ = this.store.select(_store__WEBPACK_IMPORTED_MODULE_5__["getDevices"]);
        this.addDevice = false;
        this.latestVersion$ = this.store.select(_store__WEBPACK_IMPORTED_MODULE_5__["getLatestVersion"]);
        this.profile$ = this.store.select(_profile_store__WEBPACK_IMPORTED_MODULE_7__["getProfile"]);
        this.user$ = this.store.select(_login_store__WEBPACK_IMPORTED_MODULE_10__["getUser"]);
        this.sites$ = this.store.select(_sites_store__WEBPACK_IMPORTED_MODULE_11__["getSites"]);
        this.selectedSites = [];
        this.subscription$ = this.store.select(_subscription_store__WEBPACK_IMPORTED_MODULE_8__["getSubscription"]);
        this.levels = _shared_subscription_info__WEBPACK_IMPORTED_MODULE_9__["Levels"];
        this.openRemove = false;
        this.deviceToBeRemoved = {};
        this.fitBounds = true;
        this.streetViewControl = false;
        this.fitBoundsPadding = 10;
        this.lat = 1;
        this.lng = 1;
        this.clat = 1;
        this.clng = 1;
        this.datasets = [];
        this.viewStyle = "grid";
        this.labelOptions = {
            color: '#CC0000',
            fontFamily: '',
            fontSize: '14px',
            fontWeight: 'bold',
        };
        this.config = _environments_environment__WEBPACK_IMPORTED_MODULE_12__["kerberosConfig"];
        this.openAddDevice = this.openAddDevice.bind(this);
        this.closeAddDevice = this.closeAddDevice.bind(this);
        this.openRemoveDevice = this.openRemoveDevice.bind(this);
        this.closeRemoveDevice = this.closeRemoveDevice.bind(this);
        this.removeDevice = this.removeDevice.bind(this);
        this.closeAllModals = this.closeAllModals.bind(this);
        this.onUpdateView = this.onUpdateView.bind(this);
        this.log.Info("visit-dataset");
        this.datasets = [
            {
                id: "1",
                title: "Dataset Store1",
                description: "This dataset is to recognise a dirty store",
                cover_image: "store.png",
                sample_count: 631,
                annotations: 1250,
                status: "published",
            },
            {
                id: "2",
                title: "Dataset strange objects",
                description: "This dataset contains strange objects",
                cover_image: "strange.png",
                sample_count: 388,
                annotations: 947,
                status: "draft",
            },
            {
                id: "3",
                title: "Dataset Blue Lorry",
                description: "This dataset contains blue lorries",
                cover_image: "lorry.png",
                sample_count: 202,
                annotations: 780,
                status: "draft",
            },
            {
                id: "4",
                title: "Dataset Postman",
                description: "This dataset contains example of postman",
                cover_image: "postman.png",
                sample_count: 64,
                annotations: 315,
                status: "draft",
            }
        ];
    }
    DatasetsComponent.prototype.ngOnInit = function () {
        var _this = this;
        this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_6__["RequestLatestVersion"]());
        this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_6__["RequestDevices"]());
        var observableArray = [this.cameras$, this.latestVersion$];
        this.camerasSubscription = Object(rxjs__WEBPACK_IMPORTED_MODULE_1__["combineLatest"])(observableArray).subscribe(function (results) {
            _this.devices = results[0];
            _this.cameras = [];
            if (_this.devices) {
                _this.cameras = _this.devices.cameras;
            }
            _this.latestVersion = results[1];
            _this.cameraLocations = _this.cameras.filter(function (camera) { return camera.location; });
            _this.cameraLocationsFiltered = _this.cameraLocations.map(function (x) { return Object.assign({}, x); });
            _this.activeCameras = _this.cameras.filter(function (camera) { return camera.active; });
            _this.activeCamerasFiltered = _this.activeCameras.map(function (x) { return Object.assign({}, x); });
            _this.inactiveCameras = _this.cameras.filter(function (camera) { return !camera.active; });
            _this.inactiveCamerasFiltered = _this.inactiveCameras.map(function (x) { return Object.assign({}, x); });
            _this.camerasFiltered = _this.cameras;
            var outdatedCameras = _this.cameras.filter(function (camera) {
                var cameraVersion = "v" + camera.version;
                return cameraVersion != _this.latestVersion;
            });
            _this.showWarningCameraOutdated = outdatedCameras.length > 0;
        });
        this.profileSubscription = this.profile$.subscribe(function (profile) {
            _this.profile = profile;
        });
        this.userSubscription = this.user$.subscribe(function (user) {
            if (user) {
                _this.user = user;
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
            _this.plan = subscription.plan;
            if (_this.plan && _this.plan["level"] >= _this.levels.Gold) {
                _this.enableNotifications = true;
            }
            var credentials = subscription.credentials;
            if (credentials) {
                _this.cloudKey = credentials.amazon_access_key_id;
            }
        });
    };
    DatasetsComponent.prototype.openAddDevice = function () {
        this.addDevice = true;
        this.log.Action("add-device", {});
    };
    DatasetsComponent.prototype.goToSubscriptions = function () {
        this.router.navigate(["/subscription"]);
    };
    DatasetsComponent.prototype.closeAddDevice = function () {
        this.addDevice = false;
    };
    DatasetsComponent.prototype.markerClick = function (event, key) {
        this.router.navigate(['/devices', key]);
    };
    DatasetsComponent.prototype.onUpdateView = function (view) {
        this.log.Action("switch-device-view", { view: view });
        this.viewStyle = view;
    };
    DatasetsComponent.prototype.shouldRender = function (search, element) {
        return !search || search === "" || element.includes(search);
    };
    DatasetsComponent.prototype.openRemoveDevice = function (key, name) {
        this.log.Action("remove-device", { key: key, name: name });
        this.openRemove = true;
        this.deviceToBeRemoved = {
            key: key,
            name: name,
        };
    };
    DatasetsComponent.prototype.closeRemoveDevice = function () {
        this.openRemove = false;
    };
    DatasetsComponent.prototype.removeDevice = function () {
        this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_6__["RemoveDevice"](this.deviceToBeRemoved.key));
        this.openRemove = false;
    };
    DatasetsComponent.prototype.isActiveCamera = function (camera) {
        if (camera.active) {
            return "../../../assets/images/green.png";
        }
        else {
            return "../../../assets/images/red.png";
        }
    };
    DatasetsComponent.prototype.shortenString = function (text, length) {
        var trimmedString = text.length > length ? text.substring(0, length - 3) : text;
        return trimmedString;
    };
    DatasetsComponent.prototype.ngOnDestroy = function () {
        this.camerasSubscription.unsubscribe();
        this.profileSubscription.unsubscribe();
        this.subscriptionSubscription.unsubscribe();
        this.userSubscription.unsubscribe();
        this.sitesSubscription.unsubscribe();
    };
    DatasetsComponent.prototype.closeAllModals = function () {
        this.closeRemoveDevice();
        this.closeAddDevice();
    };
    DatasetsComponent.ctorParameters = function () { return [
        { type: _angular_router__WEBPACK_IMPORTED_MODULE_3__["Router"] },
        { type: _ngrx_store__WEBPACK_IMPORTED_MODULE_4__["Store"] },
        { type: _shared_logging_service__WEBPACK_IMPORTED_MODULE_13__["LoggingService"] }
    ]; };
    DatasetsComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_2__["Component"])({
            template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! raw-loader!./datasets.component.html */ "./node_modules/raw-loader/dist/cjs.js!./src/app/home/datasets/datasets.component.html")).default,
            styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! ./datasets.component.scss */ "./src/app/home/datasets/datasets.component.scss")).default]
        }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:paramtypes", [_angular_router__WEBPACK_IMPORTED_MODULE_3__["Router"],
            _ngrx_store__WEBPACK_IMPORTED_MODULE_4__["Store"],
            _shared_logging_service__WEBPACK_IMPORTED_MODULE_13__["LoggingService"]])
    ], DatasetsComponent);
    return DatasetsComponent;
}());



/***/ }),

/***/ "./src/app/home/datasets/datasets.module.ts":
/*!**************************************************!*\
  !*** ./src/app/home/datasets/datasets.module.ts ***!
  \**************************************************/
/*! exports provided: DatasetsModule */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "DatasetsModule", function() { return DatasetsModule; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common */ "./node_modules/@angular/common/fesm5/common.js");
/* harmony import */ var ngx_highlightjs__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ngx-highlightjs */ "./node_modules/ngx-highlightjs/fesm5/ngx-highlightjs.js");
/* harmony import */ var _datasets_routes__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./datasets.routes */ "./src/app/home/datasets/datasets.routes.ts");
/* harmony import */ var _angular_material_button_toggle__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/material/button-toggle */ "./node_modules/@angular/material/esm5/button-toggle.es5.js");
/* harmony import */ var _shared_pipes_pipe_module__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../shared/pipes/pipe.module */ "./src/app/shared/pipes/pipe.module.ts");
/* harmony import */ var _angular_material_card__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/material/card */ "./node_modules/@angular/material/esm5/card.es5.js");
/* harmony import */ var _angular_material_dialog__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/material/dialog */ "./node_modules/@angular/material/esm5/dialog.es5.js");
/* harmony import */ var _angular_material_grid_list__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/material/grid-list */ "./node_modules/@angular/material/esm5/grid-list.es5.js");
/* harmony import */ var _angular_material_icon__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/material/icon */ "./node_modules/@angular/material/esm5/icon.es5.js");
/* harmony import */ var _angular_material_input__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/material/input */ "./node_modules/@angular/material/esm5/input.es5.js");
/* harmony import */ var _angular_material_progress_bar__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @angular/material/progress-bar */ "./node_modules/@angular/material/esm5/progress-bar.es5.js");
/* harmony import */ var _angular_material_table__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @angular/material/table */ "./node_modules/@angular/material/esm5/table.es5.js");
/* harmony import */ var _angular_material_tabs__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @angular/material/tabs */ "./node_modules/@angular/material/esm5/tabs.es5.js");
/* harmony import */ var _angular_material_tooltip__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @angular/material/tooltip */ "./node_modules/@angular/material/esm5/tooltip.es5.js");
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @angular/forms */ "./node_modules/@angular/forms/fesm5/forms.js");
/* harmony import */ var _shared_widgets_widget_module__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../shared/widgets/widget.module */ "./src/app/shared/widgets/widget.module.ts");
/* harmony import */ var ngx_color_picker__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ngx-color-picker */ "./node_modules/ngx-color-picker/dist/ngx-color-picker.es5.js");



















var DatasetsModule = /** @class */ (function () {
    function DatasetsModule() {
    }
    DatasetsModule = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"])({
            imports: [
                _datasets_routes__WEBPACK_IMPORTED_MODULE_4__["DatasetsRoutes"].getAppRoutes(),
                _angular_forms__WEBPACK_IMPORTED_MODULE_16__["FormsModule"],
                _angular_forms__WEBPACK_IMPORTED_MODULE_16__["ReactiveFormsModule"],
                _angular_common__WEBPACK_IMPORTED_MODULE_2__["CommonModule"],
                _shared_pipes_pipe_module__WEBPACK_IMPORTED_MODULE_6__["PipeModule"],
                _angular_material_input__WEBPACK_IMPORTED_MODULE_11__["MatInputModule"],
                _angular_material_tooltip__WEBPACK_IMPORTED_MODULE_15__["MatTooltipModule"],
                _angular_material_progress_bar__WEBPACK_IMPORTED_MODULE_12__["MatProgressBarModule"],
                _angular_material_dialog__WEBPACK_IMPORTED_MODULE_8__["MatDialogModule"],
                _angular_material_tabs__WEBPACK_IMPORTED_MODULE_14__["MatTabsModule"],
                _angular_material_grid_list__WEBPACK_IMPORTED_MODULE_9__["MatGridListModule"],
                _angular_material_table__WEBPACK_IMPORTED_MODULE_13__["MatTableModule"],
                _angular_material_button_toggle__WEBPACK_IMPORTED_MODULE_5__["MatButtonToggleModule"],
                _angular_material_card__WEBPACK_IMPORTED_MODULE_7__["MatCardModule"],
                _angular_material_icon__WEBPACK_IMPORTED_MODULE_10__["MatIconModule"],
                ngx_highlightjs__WEBPACK_IMPORTED_MODULE_3__["HighlightModule"].forRoot(),
                _shared_widgets_widget_module__WEBPACK_IMPORTED_MODULE_17__["WidgetModule"],
                ngx_color_picker__WEBPACK_IMPORTED_MODULE_18__["ColorPickerModule"]
            ],
            entryComponents: _datasets_routes__WEBPACK_IMPORTED_MODULE_4__["DatasetsRoutes"].getEntryComponents(),
            declarations: _datasets_routes__WEBPACK_IMPORTED_MODULE_4__["DatasetsRoutes"].getDeclarations(),
        })
    ], DatasetsModule);
    return DatasetsModule;
}());



/***/ }),

/***/ "./src/app/home/datasets/datasets.routes.ts":
/*!**************************************************!*\
  !*** ./src/app/home/datasets/datasets.routes.ts ***!
  \**************************************************/
/*! exports provided: DatasetsRoutes */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "DatasetsRoutes", function() { return DatasetsRoutes; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/router */ "./node_modules/@angular/router/fesm5/router.js");
/* harmony import */ var _datasets_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./datasets.component */ "./src/app/home/datasets/datasets.component.ts");
/* harmony import */ var _blocks_device_device_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./blocks/device/device.component */ "./src/app/home/datasets/blocks/device/device.component.ts");
/* harmony import */ var _blocks_new_new_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./blocks/new/new.component */ "./src/app/home/datasets/blocks/new/new.component.ts");
/* harmony import */ var _pages_dataset_detail_dataset_detail_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./pages/dataset-detail/dataset-detail.component */ "./src/app/home/datasets/pages/dataset-detail/dataset-detail.component.ts");
/* harmony import */ var _pages_dataset_detail_blocks_camerainformation_camerainformation_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./pages/dataset-detail/blocks/camerainformation/camerainformation.component */ "./src/app/home/datasets/pages/dataset-detail/blocks/camerainformation/camerainformation.component.ts");







var DatasetsRoutes = /** @class */ (function () {
    function DatasetsRoutes() {
    }
    DatasetsRoutes.getEntryComponents = function () {
        return [
            _blocks_new_new_component__WEBPACK_IMPORTED_MODULE_4__["NewComponent"],
        ];
    };
    DatasetsRoutes.getDeclarations = function () {
        return [
            _datasets_component__WEBPACK_IMPORTED_MODULE_2__["DatasetsComponent"],
            _blocks_device_device_component__WEBPACK_IMPORTED_MODULE_3__["DeviceComponent"],
            _blocks_new_new_component__WEBPACK_IMPORTED_MODULE_4__["NewComponent"],
            _pages_dataset_detail_dataset_detail_component__WEBPACK_IMPORTED_MODULE_5__["DatasetDetailComponent"],
            _pages_dataset_detail_blocks_camerainformation_camerainformation_component__WEBPACK_IMPORTED_MODULE_6__["CameraInformation"]
        ];
    };
    DatasetsRoutes.getAppRoutes = function () {
        return _angular_router__WEBPACK_IMPORTED_MODULE_1__["RouterModule"].forChild([
            {
                path: '',
                component: _datasets_component__WEBPACK_IMPORTED_MODULE_2__["DatasetsComponent"]
            },
            {
                path: ':deviceId',
                component: _pages_dataset_detail_dataset_detail_component__WEBPACK_IMPORTED_MODULE_5__["DatasetDetailComponent"]
            }
        ]);
    };
    return DatasetsRoutes;
}());

;


/***/ }),

/***/ "./src/app/home/datasets/pages/dataset-detail/blocks/camerainformation/camerainformation.component.scss":
/*!**************************************************************************************************************!*\
  !*** ./src/app/home/datasets/pages/dataset-detail/blocks/camerainformation/camerainformation.component.scss ***!
  \**************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("/*\n  Override SASS' handling of HSL(a) color functions, don't touch it and let CSS handle it itself.\n  This will enable the trick with variable alpha channels for CSS color variables (see below).\n*/\n/*\n  Function for defining (not only) vertical rhythm by multiplies of 12px\n    Examples:\n    width: size(2); (equals to \"width: 24px;\")\n    line-height: size(3); (equals to \"line-height: 36px;\")\n*/\n/*\n  Responsivity mixin for custom min-width styles\n    Examples:\n    @include break-from(450px) { ... }\n*/\n/*\n  Shared loading shimmer.\n  Keep size/radius/background-color in components so they can override per-use.\n*/\n:root {\n  /*\n    Usage:\n    - regular colors: \"color: var(--hub);\"\n    - transparent colors: \"color: hsla(var(--hub-hsl), 0.3);\" (mind the \"-hsl\" suffix in variable)\n  */\n  --hub: #84569f;\n  --hub-hsl: 278, 30%, 48%;\n  --hub-darker: hsl(278, 34%, 31%);\n  --hub-darker-hsl: 278, 34%, 31%;\n  --hub-transparent: hsla(278, 30%, 48%, 0.5);\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --enterprise: hsl(162, 24%, 38%);\n  --enterprise-hsl: 162, 24%, 38%;\n  --enterprise-darker: hsl(162, 26%, 26%);\n  --enterprise-darker-hsl: 162, 26%, 26%;\n  --vault: hsl(229, 25%, 45%);\n  --vault-hsl: 229, 25%, 45%;\n  --vault-darker: hsl(230, 28%, 31%);\n  --vault-darker-hsl: 230, 28%, 31%;\n  --secondary: hsl(0, 3%, 41%);\n  --secondary-hsl: 0, 3%, 41%;\n  --secondary-darker: hsl(0, 3%, 48%);\n  --secondary-darker-hsl: 0, 3%, 48%;\n  --text: hsl(0, 3%, 15%);\n  --text-hsl: 0, 3%, 15%;\n  --text-muted: hsl(0, 3%, 41%);\n  --text-muted-hsl: 0, 3%, 41%;\n  --text-light: hsl(0, 5%, 63%);\n  --text-light-hsl: 0, 5%, 63%;\n  --text-darker: hsl(0, 3%, 0%);\n  --card: hsl(0, 0%, 100%);\n  --card-hsl: 0, 0%, 100%;\n  --card-muted: hsl(0, 0%, 98%);\n  --card-muted-hsl: 0, 0%, 98%;\n  --card-transparent: hsla(0, 0%, 100%, 0.91);\n  --info: hsl(205, 74%, 53%);\n  --info-hsl: 205, 74%, 53%;\n  --info-darker: hsl(205, 71%, 41%);\n  --info-darker-hsl: 205, 71%, 41%;\n  --success: hsl(131, 31%, 52%);\n  --success-light: hsl(131, 100%, 90%);\n  --success-hsl: 131, 31%, 52%;\n  --success-darker: hsl(130, 35%, 39%);\n  --success-darker-hsl: 130, 35%, 39%;\n  --warning: hsl(47, 86%, 47%);\n  --warning-hsl: 47, 86%, 47%;\n  --alert: hsl(2, 58%, 48%);\n  --alert-darker: hsl(2, 63%, 36%);\n  --alert-darker-hsl: 2, 63%, 36%;\n  --alert-hsl: 2, 58%, 48%;\n  --gold: hsl(51, 100%, 48%);\n  --gold-darker: hsl(51, 100%, 36%);\n  --gold-darker-hsl: 51, 100%, 36%;\n  --gold-hsl: 51, 100%, 48%;\n  --bg: hsl(0, 5%, 93%);\n  --bg-hsl: 0, 5%, 93%;\n  --bg-muted: hsl(0, 4%, 89%);\n  --bg-muted-hsl: 0, 4%, 89%;\n  --bg-white: hsl(0, 0%, 100%);\n  --bg-white-hsl: 0, 0%, 100%;\n  --bg-active: hsla(0, 0%, 0%, 0.1);\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, #b255b4 58.33%, var(--oss) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, #b255b4 100%);\n  --border-gradient: linear-gradient(90deg, hsla(278, 30%, 48%, 1) 0%, rgb(241, 48, 41) 100%);\n  --device-active: hsla(131, 31%, 52%, 1);\n  --device-inactive: hsla(0, 3%, 41%, 1);\n  --device-idle: hsla(47, 86%, 47%, 1);\n  --device-motion: hsla(2, 58%, 48%, 1);\n  --marker: hsla(47, 86%, 47%, 1);\n  --link: var(--hub);\n  --media-controls: hsla(0, 0%, 100%, 1);\n  --media-controls-bg: hsla(0, 0%, 0%, 1);\n  --media-controls-bg-light: hsla(0, 0%, 0%, 0.7);\n  --media-bar-progress: hsla(0, 0%, 100%, 0.5);\n  --media-bar-hover: hsla(0, 0%, 100%, 0.8);\n  --media-bar-detection: hsla(278, 30%, 48%, 1);\n  --media-bar-detection-highlight: hsla(47, 86%, 47%, 1);\n  --radius: 4px;\n  --main-content-gutter: 24px;\n  --grid-columns: 1fr;\n}\n:root .game2reel {\n  --hub: hsl(49 100% 50%);\n  --hub-hsl: 49 100% 50%;\n  --hub-darker: hsl(49, 100%, 40%);\n  --hub-darker-hsl: 49, 100%, 40%;\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n}\n:root .wdc {\n  --hub: hsl(0 0% 50%);\n  --hub-hsl: 0 0% 50%;\n  --hub-darker: hsl(0, 0%, 0%);\n  --hub-darker-hsl: 0, 0%, 0%;\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n}\n@media only screen and (min-width: 769px) {\n  :root {\n    --main-content-gutter: 36px;\n  }\n}\n@media only screen and (min-width: 1216px) {\n  :root {\n    --main-content-gutter: 48px;\n  }\n}\nbody.dark-theme {\n  --text: hsl(0, 0%, 90%);\n  --text-hsl: 0, 0%, 90%;\n  --text-muted: hsl(0, 0%, 70%);\n  --text-muted-hsl: 0, 0%, 70%;\n  --text-light: hsl(0, 0%, 55%);\n  --text-light-hsl: 0, 0%, 55%;\n  --text-darker: hsl(0, 0%, 100%);\n  --card: hsl(0, 0%, 18%);\n  --card-hsl: 0, 0%, 18%;\n  --card-muted: hsl(0, 0%, 15%);\n  --card-muted-hsl: 0, 0%, 15%;\n  --card-transparent: hsla(0, 0%, 18%, 0.91);\n  --bg: hsl(0, 0%, 10%);\n  --bg-hsl: 0, 0%, 10%;\n  --bg-muted: hsl(0, 0%, 20%);\n  --bg-muted-hsl: 0, 0%, 20%;\n  --bg-white: hsl(0, 0%, 15%);\n  --bg-white-hsl: 0, 0%, 15%;\n  --bg-active: hsla(0, 0%, 100%, 0.1);\n  --link: hsl(0, 0%, 100%);\n}\nbody, .sidebar-panel, .block, .card, nav, header, .mat-card, .mat-dialog-container {\n  transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease;\n}\n/*\n  Usage:\n  @extend %box-shadow;\n*/\ncolor-picker {\n  z-index: 9999;\n  position: absolute;\n}\n.new-camera {\n  margin-top: 24px;\n}\n.new-camera h2 {\n  font-size: 17px;\n}\n@media only screen and (min-width: 769px) {\n  .new-camera .grid-container {\n    --columns: 2;\n    --gapH: 36px;\n  }\n}\n.new-camera .camera-color {\n  display: flex;\n  align-items: flex-end;\n}\n.new-camera .camera-color InputField {\n  flex: 1 1 100%;\n}\n.new-camera .camera-color CameraBadge {\n  flex: 0 0 12px;\n  margin: 0 0 32px 12px;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi9hcHAva2VyYmVyb3Mubmcvc3JjL3Njc3MvX2FwcC52YXJpYWJsZXMuc2NzcyIsInNyYy9hcHAvaG9tZS9kYXRhc2V0cy9wYWdlcy9kYXRhc2V0LWRldGFpbC9ibG9ja3MvY2FtZXJhaW5mb3JtYXRpb24vY2FtZXJhaW5mb3JtYXRpb24uY29tcG9uZW50LnNjc3MiLCIvYXBwL2tlcmJlcm9zLm5nL3NyYy9hcHAvaG9tZS9kYXRhc2V0cy9wYWdlcy9kYXRhc2V0LWRldGFpbC9ibG9ja3MvY2FtZXJhaW5mb3JtYXRpb24vY2FtZXJhaW5mb3JtYXRpb24uY29tcG9uZW50LnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBR0E7OztDQUFBO0FBTUE7Ozs7O0NBQUE7QUE2Q0E7Ozs7Q0FBQTtBQVNBOzs7Q0FBQTtBQTJCQTtFQUdFOzs7O0dBQUE7RUFPQSxjQUFBO0VBQ0Esd0JBQUE7RUFDQSxnQ0FBQTtFQUNBLCtCQUFBO0VBQ0EsMkNBQUE7RUFDQSx1QkFBQTtFQUNBLHNCQUFBO0VBQ0EsOEJBQUE7RUFDQSw2QkFBQTtFQUVBLGdDQUFBO0VBQ0EsK0JBQUE7RUFDQSx1Q0FBQTtFQUNBLHNDQUFBO0VBQ0EsMkJBQUE7RUFDQSwwQkFBQTtFQUNBLGtDQUFBO0VBQ0EsaUNBQUE7RUFFQSw0QkFBQTtFQUNBLDJCQUFBO0VBQ0EsbUNBQUE7RUFDQSxrQ0FBQTtFQUVBLHVCQUFBO0VBQ0Esc0JBQUE7RUFDQSw2QkFBQTtFQUNBLDRCQUFBO0VBQ0EsNkJBQUE7RUFDQSw0QkFBQTtFQUNBLDZCQUFBO0VBRUEsd0JBQUE7RUFDQSx1QkFBQTtFQUNBLDZCQUFBO0VBQ0EsNEJBQUE7RUFDQSwyQ0FBQTtFQUVBLDBCQUFBO0VBQ0EseUJBQUE7RUFDQSxpQ0FBQTtFQUNBLGdDQUFBO0VBQ0EsNkJBQUE7RUFDQSxvQ0FBQTtFQUNBLDRCQUFBO0VBQ0Esb0NBQUE7RUFDQSxtQ0FBQTtFQUNBLDRCQUFBO0VBQ0EsMkJBQUE7RUFDQSx5QkFBQTtFQUNBLGdDQUFBO0VBQ0EsK0JBQUE7RUFDQSx3QkFBQTtFQUNBLDBCQUFBO0VBQ0EsaUNBQUE7RUFDQSxnQ0FBQTtFQUNBLHlCQUFBO0VBRUEscUJBQUE7RUFDQSxvQkFBQTtFQUNBLDJCQUFBO0VBQ0EsMEJBQUE7RUFDQSw0QkFBQTtFQUNBLDJCQUFBO0VBQ0EsaUNBQUE7RUFFQSx3RkFBQTtFQUNBLDRFQUFBO0VBRUEsMkZBQUE7RUFFQSx1Q0FBQTtFQUNBLHNDQUFBO0VBQ0Esb0NBQUE7RUFDQSxxQ0FBQTtFQUVBLCtCQUFBO0VBRUEsa0JBQUE7RUFFQSxzQ0FBQTtFQUNBLHVDQUFBO0VBQ0EsK0NBQUE7RUFDQSw0Q0FBQTtFQUNBLHlDQUFBO0VBQ0EsNkNBQUE7RUFDQSxzREFBQTtFQW1DQSxhQUFBO0VBRUEsMkJBQUE7RUFRQSxtQkFBQTtBQ2hJRjtBRHNGRTtFQUNFLHVCQUFBO0VBQ0Esc0JBQUE7RUFDQSxnQ0FBQTtFQUNBLCtCQUFBO0VBQ0EsdUJBQUE7RUFDQSxzQkFBQTtFQUNBLDhCQUFBO0VBQ0EsNkJBQUE7RUFFQSwrRUFBQTtFQUNBLHNGQUFBO0FDckZKO0FEd0ZFO0VBQ0Usb0JBQUE7RUFDQSxtQkFBQTtFQUNBLDRCQUFBO0VBQ0EsMkJBQUE7RUFDQSx1QkFBQTtFQUNBLHNCQUFBO0VBQ0EsOEJBQUE7RUFDQSw2QkFBQTtFQUVBLCtFQUFBO0VBQ0Esc0ZBQUE7QUN2Rko7QUQ1Rkk7RUF1REo7SUF1SUksMkJBQUE7RUM5RkY7QUFDRjtBRDNGSTtFQWlESjtJQTBJSSwyQkFBQTtFQzVGRjtBQUNGO0FEb0dBO0VBQ0UsdUJBQUE7RUFDQSxzQkFBQTtFQUNBLDZCQUFBO0VBQ0EsNEJBQUE7RUFDQSw2QkFBQTtFQUNBLDRCQUFBO0VBQ0EsK0JBQUE7RUFFQSx1QkFBQTtFQUNBLHNCQUFBO0VBQ0EsNkJBQUE7RUFDQSw0QkFBQTtFQUNBLDBDQUFBO0VBRUEscUJBQUE7RUFDQSxvQkFBQTtFQUNBLDJCQUFBO0VBQ0EsMEJBQUE7RUFDQSwyQkFBQTtFQUNBLDBCQUFBO0VBQ0EsbUNBQUE7RUFFQSx3QkFBQTtBQ3BHRjtBRHdHQTtFQUNFLCtFQUFBO0FDckdGO0FEMEdBOzs7Q0FBQTtBRTVRQTtFQUNFLGFBQUE7RUFDQSxrQkFBQTtBRHlLRjtBQ3RLQTtFQUNFLGdCQUFBO0FEeUtGO0FDdktFO0VBQ0UsZUFBQTtBRHlLSjtBRGpKSTtFRXJCRjtJQUNzQixZQUFBO0lBQWMsWUFBQTtFRDBLcEM7QUFDRjtBQ3hLRTtFQUNFLGFBQUE7RUFDQSxxQkFBQTtBRDBLSjtBQ3pLSTtFQUNFLGNBQUE7QUQyS047QUN6S0k7RUFDRSxjQUFBO0VBQ0EscUJBQUE7QUQyS04iLCJmaWxlIjoic3JjL2FwcC9ob21lL2RhdGFzZXRzL3BhZ2VzL2RhdGFzZXQtZGV0YWlsL2Jsb2Nrcy9jYW1lcmFpbmZvcm1hdGlvbi9jYW1lcmFpbmZvcm1hdGlvbi5jb21wb25lbnQuc2NzcyIsInNvdXJjZXNDb250ZW50IjpbIlxuLy8gPT09PT09PT09PSBGVU5DVElPTlMgJiBNSVhJTlMgPT09PT09PT09PSAvL1xuXG4vKlxuICBPdmVycmlkZSBTQVNTJyBoYW5kbGluZyBvZiBIU0woYSkgY29sb3IgZnVuY3Rpb25zLCBkb24ndCB0b3VjaCBpdCBhbmQgbGV0IENTUyBoYW5kbGUgaXQgaXRzZWxmLlxuICBUaGlzIHdpbGwgZW5hYmxlIHRoZSB0cmljayB3aXRoIHZhcmlhYmxlIGFscGhhIGNoYW5uZWxzIGZvciBDU1MgY29sb3IgdmFyaWFibGVzIChzZWUgYmVsb3cpLlxuKi9cbkBmdW5jdGlvbiBoc2xhKCRhcmdzLi4uKSB7IEByZXR1cm4gI3snaHNsYSgjeyRhcmdzfSknfTsgfVxuXG4vKlxuICBGdW5jdGlvbiBmb3IgZGVmaW5pbmcgKG5vdCBvbmx5KSB2ZXJ0aWNhbCByaHl0aG0gYnkgbXVsdGlwbGllcyBvZiAxMnB4XG4gICAgRXhhbXBsZXM6XG4gICAgd2lkdGg6IHNpemUoMik7IChlcXVhbHMgdG8gXCJ3aWR0aDogMjRweDtcIilcbiAgICBsaW5lLWhlaWdodDogc2l6ZSgzKTsgKGVxdWFscyB0byBcImxpbmUtaGVpZ2h0OiAzNnB4O1wiKVxuKi9cbkBmdW5jdGlvbiBzaXplKCRtdWx0aXBsaWVyKSB7XG4gIEByZXR1cm4gJG11bHRpcGxpZXIgKiAxMnB4O1xufVxuXG4vLyBCdWxtYSBicmVha3BvaW50c1xuJGdhcDogMzJweDtcbiRtb2JpbGU6IDQ4MHB4O1xuJHRhYmxldDogNzY5cHg7XG4kZGVza3RvcDpcdDk2MHB4ICsgKDIgKiAkZ2FwKTtcbiR3aWRlc2NyZWVuOlx0MTE1MnB4ICsgKDIgKiAkZ2FwKTtcbiRmdWxsaGQ6IDEzNDRweCArICgyICogJGdhcCk7XG4kc3VwZXJ3aWRlOiAxOTIwcHggKyAoMiAqICRnYXApO1xuJHVsdHJhd2lkZTogMjQwMHB4ICsgKDIgKiAkZ2FwKTtcblxuLy8gUmVzcG9uc2l2ZSBtaXhpbiAoQnVsbWEncylcbkBtaXhpbiBicmVhaygkbWVkaWEpIHtcbiAgQGlmICRtZWRpYSA9PSBtIHtcbiAgICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICRtb2JpbGUpIHsgQGNvbnRlbnQ7IH1cbiAgfVxuICBAZWxzZSBpZiAkbWVkaWEgPT0gdCB7XG4gICAgQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAkdGFibGV0KSB7IEBjb250ZW50OyB9XG4gIH1cbiAgQGVsc2UgaWYgJG1lZGlhID09IGQge1xuICAgIEBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogJGRlc2t0b3ApIHsgQGNvbnRlbnQ7IH1cbiAgfVxuICBAZWxzZSBpZiAkbWVkaWEgPT0gdyB7XG4gICAgQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAkd2lkZXNjcmVlbikgeyBAY29udGVudDsgfVxuICB9XG4gIEBlbHNlIGlmICRtZWRpYSA9PSBmIHtcbiAgICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICRmdWxsaGQpIHsgQGNvbnRlbnQ7IH1cbiAgfVxuICBAZWxzZSBpZiAkbWVkaWEgPT0gcyB7XG4gICAgQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAkc3VwZXJ3aWRlKSB7IEBjb250ZW50OyB9XG4gIH1cbiAgQGVsc2UgaWYgJG1lZGlhID09IHUge1xuICAgIEBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogJHVsdHJhd2lkZSkgeyBAY29udGVudDsgfVxuICB9XG59XG5cbi8qXG4gIFJlc3BvbnNpdml0eSBtaXhpbiBmb3IgY3VzdG9tIG1pbi13aWR0aCBzdHlsZXNcbiAgICBFeGFtcGxlczpcbiAgICBAaW5jbHVkZSBicmVhay1mcm9tKDQ1MHB4KSB7IC4uLiB9XG4qL1xuQG1peGluIGJyZWFrLWZyb20oJHNpemUpIHtcbiAgQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAkc2l6ZSkgeyBAY29udGVudDsgfVxufVxuXG4vKlxuICBTaGFyZWQgbG9hZGluZyBzaGltbWVyLlxuICBLZWVwIHNpemUvcmFkaXVzL2JhY2tncm91bmQtY29sb3IgaW4gY29tcG9uZW50cyBzbyB0aGV5IGNhbiBvdmVycmlkZSBwZXItdXNlLlxuKi9cbkBtaXhpbiBsb2FkaW5nLXNoaW1tZXIoXG4gICRkdXJhdGlvbjogMnMsXG4gICR0aW1pbmc6IGVhc2UtaW4tb3V0LFxuICAkYW5nbGU6IDkwZGVnLFxuICAkc3RhcnQ6IGhzbGEodmFyKC0tY2FyZC1oc2wpLCAwLjgyKSxcbiAgJG1pZGRsZTogaHNsYSh2YXIoLS10ZXh0LWxpZ2h0LWhzbCksIDAuMTIpLFxuICAkZW5kOiBoc2xhKHZhcigtLWNhcmQtaHNsKSwgMC44MiksXG4gICRiYWNrZ3JvdW5kLXNpemU6IDIwMCUgMTAwJVxuKSB7XG4gIGJhY2tncm91bmQtaW1hZ2U6IGxpbmVhci1ncmFkaWVudChcbiAgICAkYW5nbGUsXG4gICAgJHN0YXJ0IDAlLFxuICAgICRtaWRkbGUgNTAlLFxuICAgICRlbmQgMTAwJVxuICApO1xuICBiYWNrZ3JvdW5kLXNpemU6ICRiYWNrZ3JvdW5kLXNpemU7XG4gIGFuaW1hdGlvbjogbG9hZGluZy1hbmltYXRpb24gJGR1cmF0aW9uICR0aW1pbmcgaW5maW5pdGU7XG4gIHdpbGwtY2hhbmdlOiBiYWNrZ3JvdW5kLXBvc2l0aW9uO1xufVxuXG5cbi8vID09PT09PT09PT0gVkFSSUFCTEVTID09PT09PT09PT0gLy9cblxuOnJvb3Qge1xuXG4gIC8vIC0tLS0tLS0tLS0gQ09MT1JTIC0tLS0tLS0tLS0gLy9cbiAgLypcbiAgICBVc2FnZTpcbiAgICAtIHJlZ3VsYXIgY29sb3JzOiBcImNvbG9yOiB2YXIoLS1odWIpO1wiXG4gICAgLSB0cmFuc3BhcmVudCBjb2xvcnM6IFwiY29sb3I6IGhzbGEodmFyKC0taHViLWhzbCksIDAuMyk7XCIgKG1pbmQgdGhlIFwiLWhzbFwiIHN1ZmZpeCBpbiB2YXJpYWJsZSlcbiAgKi9cblxuICAvLyBIVUJcbiAgLS1odWI6ICM4NDU2OWY7XG4gIC0taHViLWhzbDogMjc4LCAzMCUsIDQ4JTtcbiAgLS1odWItZGFya2VyOiBoc2woMjc4LCAzNCUsIDMxJSk7XG4gIC0taHViLWRhcmtlci1oc2w6IDI3OCwgMzQlLCAzMSU7XG4gIC0taHViLXRyYW5zcGFyZW50OiBoc2xhKDI3OCwgMzAlLCA0OCUsIDAuNSk7XG4gIC0tb3NzOiBoc2woMiwgNDglLCAzOSUpO1xuICAtLW9zcy1oc2w6IDIsIDQ4JSwgMzklO1xuICAtLW9zcy1kYXJrZXI6IGhzbCgyLCA1MiUsIDI1JSk7XG4gIC0tb3NzLWRhcmtlci1oc2w6IDIsIDUyJSwgMjUlO1xuXG4gIC0tZW50ZXJwcmlzZTogaHNsKDE2MiwgMjQlLCAzOCUpO1xuICAtLWVudGVycHJpc2UtaHNsOiAxNjIsIDI0JSwgMzglO1xuICAtLWVudGVycHJpc2UtZGFya2VyOiBoc2woMTYyLCAyNiUsIDI2JSk7XG4gIC0tZW50ZXJwcmlzZS1kYXJrZXItaHNsOiAxNjIsIDI2JSwgMjYlO1xuICAtLXZhdWx0OiBoc2woMjI5LCAyNSUsIDQ1JSk7XG4gIC0tdmF1bHQtaHNsOiAyMjksIDI1JSwgNDUlO1xuICAtLXZhdWx0LWRhcmtlcjogaHNsKDIzMCwgMjglLCAzMSUpO1xuICAtLXZhdWx0LWRhcmtlci1oc2w6IDIzMCwgMjglLCAzMSU7XG5cbiAgLS1zZWNvbmRhcnk6IGhzbCgwLCAzJSwgNDElKTtcbiAgLS1zZWNvbmRhcnktaHNsOiAwLCAzJSwgNDElO1xuICAtLXNlY29uZGFyeS1kYXJrZXI6IGhzbCgwLCAzJSwgNDglKTtcbiAgLS1zZWNvbmRhcnktZGFya2VyLWhzbDogMCwgMyUsIDQ4JTtcblxuICAtLXRleHQ6IGhzbCgwLCAzJSwgMTUlKTtcbiAgLS10ZXh0LWhzbDogMCwgMyUsIDE1JTtcbiAgLS10ZXh0LW11dGVkOiBoc2woMCwgMyUsIDQxJSk7XG4gIC0tdGV4dC1tdXRlZC1oc2w6IDAsIDMlLCA0MSU7XG4gIC0tdGV4dC1saWdodDogaHNsKDAsIDUlLCA2MyUpO1xuICAtLXRleHQtbGlnaHQtaHNsOiAwLCA1JSwgNjMlO1xuICAtLXRleHQtZGFya2VyOiBoc2woMCwgMyUsIDAlKTtcblxuICAtLWNhcmQ6IGhzbCgwLCAwJSwgMTAwJSk7XG4gIC0tY2FyZC1oc2w6IDAsIDAlLCAxMDAlO1xuICAtLWNhcmQtbXV0ZWQ6IGhzbCgwLCAwJSwgOTglKTtcbiAgLS1jYXJkLW11dGVkLWhzbDogMCwgMCUsIDk4JTtcbiAgLS1jYXJkLXRyYW5zcGFyZW50OiBoc2xhKDAsIDAlLCAxMDAlLCAwLjkxKTtcblxuICAtLWluZm86IGhzbCgyMDUsIDc0JSwgNTMlKTtcbiAgLS1pbmZvLWhzbDogMjA1LCA3NCUsIDUzJTtcbiAgLS1pbmZvLWRhcmtlcjogaHNsKDIwNSwgNzElLCA0MSUpO1xuICAtLWluZm8tZGFya2VyLWhzbDogMjA1LCA3MSUsIDQxJTtcbiAgLS1zdWNjZXNzOiBoc2woMTMxLCAzMSUsIDUyJSk7XG4gIC0tc3VjY2Vzcy1saWdodDogaHNsKDEzMSwgMTAwJSwgOTAlKTtcbiAgLS1zdWNjZXNzLWhzbDogMTMxLCAzMSUsIDUyJTtcbiAgLS1zdWNjZXNzLWRhcmtlcjogaHNsKDEzMCwgMzUlLCAzOSUpO1xuICAtLXN1Y2Nlc3MtZGFya2VyLWhzbDogMTMwLCAzNSUsIDM5JTtcbiAgLS13YXJuaW5nOiBoc2woNDcsIDg2JSwgNDclKTtcbiAgLS13YXJuaW5nLWhzbDogNDcsIDg2JSwgNDclO1xuICAtLWFsZXJ0OiBoc2woMiwgNTglLCA0OCUpO1xuICAtLWFsZXJ0LWRhcmtlcjogaHNsKDIsIDYzJSwgMzYlKTtcbiAgLS1hbGVydC1kYXJrZXItaHNsOiAyLCA2MyUsIDM2JTtcbiAgLS1hbGVydC1oc2w6IDIsIDU4JSwgNDglO1xuICAtLWdvbGQ6IGhzbCg1MSwgMTAwJSwgNDglKTtcbiAgLS1nb2xkLWRhcmtlcjogaHNsKDUxLCAxMDAlLCAzNiUpO1xuICAtLWdvbGQtZGFya2VyLWhzbDogNTEsIDEwMCUsIDM2JTtcbiAgLS1nb2xkLWhzbDogNTEsIDEwMCUsIDQ4JTtcblxuICAtLWJnOiBoc2woMCwgNSUsIDkzJSk7XG4gIC0tYmctaHNsOiAwLCA1JSwgOTMlO1xuICAtLWJnLW11dGVkOiBoc2woMCwgNCUsIDg5JSk7XG4gIC0tYmctbXV0ZWQtaHNsOiAwLCA0JSwgODklO1xuICAtLWJnLXdoaXRlOiBoc2woMCwgMCUsIDEwMCUpO1xuICAtLWJnLXdoaXRlLWhzbDogMCwgMCUsIDEwMCU7XG4gIC0tYmctYWN0aXZlOiBoc2xhKDAsIDAlLCAwJSwgMC4xKTtcblxuICAtLXVwcGVyLWdyYWRpZW50OiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsICNiMjU1YjQgNTguMzMlLCB2YXIoLS1vc3MpIDEwMCUpO1xuICAtLXVwcGVyLWdyYWRpZW50LW1vYmlsZTogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCAjYjI1NWI0IDEwMCUpO1xuXG4gIC0tYm9yZGVyLWdyYWRpZW50OiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIGhzbGEoMjc4LCAzMCUsIDQ4JSwgMSkgMCUsIHJnYigyNDEsIDQ4LCA0MSkgMTAwJSk7XG5cbiAgLS1kZXZpY2UtYWN0aXZlOiBoc2xhKDEzMSwgMzElLCA1MiUsIDEpO1xuICAtLWRldmljZS1pbmFjdGl2ZTogaHNsYSgwLCAzJSwgNDElLCAxKTtcbiAgLS1kZXZpY2UtaWRsZTogaHNsYSg0NywgODYlLCA0NyUsIDEpO1xuICAtLWRldmljZS1tb3Rpb246IGhzbGEoMiwgNTglLCA0OCUsIDEpO1xuXG4gIC0tbWFya2VyOiBoc2xhKDQ3LCA4NiUsIDQ3JSwgMSk7XG5cbiAgLS1saW5rOiB2YXIoLS1odWIpO1xuXG4gIC0tbWVkaWEtY29udHJvbHM6IGhzbGEoMCwgMCUsIDEwMCUsIDEpO1xuICAtLW1lZGlhLWNvbnRyb2xzLWJnOiBoc2xhKDAsIDAlLCAwJSwgMSk7XG4gIC0tbWVkaWEtY29udHJvbHMtYmctbGlnaHQ6IGhzbGEoMCwgMCUsIDAlLCAwLjcpO1xuICAtLW1lZGlhLWJhci1wcm9ncmVzczogaHNsYSgwLCAwJSwgMTAwJSwgMC41KTtcbiAgLS1tZWRpYS1iYXItaG92ZXI6IGhzbGEoMCwgMCUsIDEwMCUsIDAuOCk7XG4gIC0tbWVkaWEtYmFyLWRldGVjdGlvbjogaHNsYSgyNzgsIDMwJSwgNDglLCAxKTtcbiAgLS1tZWRpYS1iYXItZGV0ZWN0aW9uLWhpZ2hsaWdodDogaHNsYSg0NywgODYlLCA0NyUsIDEpO1xuXG4gIC8vIEdBTUUyUkVFTFxuICAuZ2FtZTJyZWVsIHtcbiAgICAtLWh1YjogaHNsKDQ5IDEwMCUgNTAlKTtcbiAgICAtLWh1Yi1oc2w6IDQ5IDEwMCUgNTAlO1xuICAgIC0taHViLWRhcmtlcjogaHNsKDQ5LCAxMDAlLCA0MCUpO1xuICAgIC0taHViLWRhcmtlci1oc2w6IDQ5LCAxMDAlLCA0MCU7XG4gICAgLS1vc3M6IGhzbCgyLCA0OCUsIDM5JSk7XG4gICAgLS1vc3MtaHNsOiAyLCA0OCUsIDM5JTtcbiAgICAtLW9zcy1kYXJrZXI6IGhzbCgyLCA1MiUsIDI1JSk7XG4gICAgLS1vc3MtZGFya2VyLWhzbDogMiwgNTIlLCAyNSU7XG5cbiAgICAtLXVwcGVyLWdyYWRpZW50OiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsIHZhcigtLWh1Yi1kYXJrZXIpIDEwMCUpO1xuICAgIC0tdXBwZXItZ3JhZGllbnQtbW9iaWxlOiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsIHZhcigtLWh1Yi1kYXJrZXIpIDEwMCUpO1xuICB9XG5cbiAgLndkYyB7XG4gICAgLS1odWI6IGhzbCgwIDAlIDUwJSk7XG4gICAgLS1odWItaHNsOiAwIDAlIDUwJTtcbiAgICAtLWh1Yi1kYXJrZXI6IGhzbCgwLCAwJSwgMCUpO1xuICAgIC0taHViLWRhcmtlci1oc2w6IDAsIDAlLCAwJTtcbiAgICAtLW9zczogaHNsKDIsIDQ4JSwgMzklKTtcbiAgICAtLW9zcy1oc2w6IDIsIDQ4JSwgMzklO1xuICAgIC0tb3NzLWRhcmtlcjogaHNsKDIsIDUyJSwgMjUlKTtcbiAgICAtLW9zcy1kYXJrZXItaHNsOiAyLCA1MiUsIDI1JTtcblxuICAgIC0tdXBwZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG4gICAgLS11cHBlci1ncmFkaWVudC1tb2JpbGU6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG4gIH1cblxuXG5cbiAgLy8gLS0tLS0tLS0tLSBVSSAtLS0tLS0tLS0tIC8vXG5cbiAgLS1yYWRpdXM6IDRweDtcblxuICAtLW1haW4tY29udGVudC1ndXR0ZXI6IDI0cHg7IC8vIG1hcmdpbnMgYmV0d2VlbiBtYWluIGNvbnRlbnQgYW5kIHNpZGViYXIvdmlld3BvcnRcbiAgQGluY2x1ZGUgYnJlYWsodCkge1xuICAgIC0tbWFpbi1jb250ZW50LWd1dHRlcjogMzZweDtcbiAgfVxuICBAaW5jbHVkZSBicmVhayh3KSB7XG4gICAgLS1tYWluLWNvbnRlbnQtZ3V0dGVyOiA0OHB4O1xuICB9XG5cbiAgLS1ncmlkLWNvbHVtbnM6IDFmcjtcblxufVxuXG4vLyA9PT09PT09PT09IERBUksgVEhFTUUgPT09PT09PT09PSAvL1xuXG5ib2R5LmRhcmstdGhlbWUge1xuICAtLXRleHQ6IGhzbCgwLCAwJSwgOTAlKTtcbiAgLS10ZXh0LWhzbDogMCwgMCUsIDkwJTtcbiAgLS10ZXh0LW11dGVkOiBoc2woMCwgMCUsIDcwJSk7XG4gIC0tdGV4dC1tdXRlZC1oc2w6IDAsIDAlLCA3MCU7XG4gIC0tdGV4dC1saWdodDogaHNsKDAsIDAlLCA1NSUpO1xuICAtLXRleHQtbGlnaHQtaHNsOiAwLCAwJSwgNTUlO1xuICAtLXRleHQtZGFya2VyOiBoc2woMCwgMCUsIDEwMCUpO1xuXG4gIC0tY2FyZDogaHNsKDAsIDAlLCAxOCUpO1xuICAtLWNhcmQtaHNsOiAwLCAwJSwgMTglO1xuICAtLWNhcmQtbXV0ZWQ6IGhzbCgwLCAwJSwgMTUlKTtcbiAgLS1jYXJkLW11dGVkLWhzbDogMCwgMCUsIDE1JTtcbiAgLS1jYXJkLXRyYW5zcGFyZW50OiBoc2xhKDAsIDAlLCAxOCUsIDAuOTEpO1xuXG4gIC0tYmc6IGhzbCgwLCAwJSwgMTAlKTtcbiAgLS1iZy1oc2w6IDAsIDAlLCAxMCU7XG4gIC0tYmctbXV0ZWQ6IGhzbCgwLCAwJSwgMjAlKTtcbiAgLS1iZy1tdXRlZC1oc2w6IDAsIDAlLCAyMCU7XG4gIC0tYmctd2hpdGU6IGhzbCgwLCAwJSwgMTUlKTtcbiAgLS1iZy13aGl0ZS1oc2w6IDAsIDAlLCAxNSU7XG4gIC0tYmctYWN0aXZlOiBoc2xhKDAsIDAlLCAxMDAlLCAwLjEpO1xuXG4gIC0tbGluazogaHNsKDAsIDAlLCAxMDAlKTtcbn1cblxuLy8gVGhlbWUgdHJhbnNpdGlvbiBmb3Igc21vb3RoIGRhcmsgbW9kZSBzd2l0Y2hpbmdcbmJvZHksIC5zaWRlYmFyLXBhbmVsLCAuYmxvY2ssIC5jYXJkLCBuYXYsIGhlYWRlciwgLm1hdC1jYXJkLCAubWF0LWRpYWxvZy1jb250YWluZXIge1xuICB0cmFuc2l0aW9uOiBiYWNrZ3JvdW5kLWNvbG9yIDAuM3MgZWFzZSwgY29sb3IgMC4zcyBlYXNlLCBib3JkZXItY29sb3IgMC4zcyBlYXNlO1xufVxuXG5cbi8vID09PT09PT09PT0gUExBQ0VIT0xERVJTID09PT09PT09PT0gLy9cbi8qXG4gIFVzYWdlOlxuICBAZXh0ZW5kICVib3gtc2hhZG93O1xuKi9cblxuJWNhcmQtaGVhZGVyLXNoYWRvdyB7XG4gIGJveC1zaGFkb3c6IDAgMXB4IDFweCByZ2JhKDAsIDAsIDAsIDAuMDcpO1xufVxuXG4lY2FyZC1mb290ZXItc2hhZG93IHtcbiAgYm94LXNoYWRvdzogMCAtMXB4IDFweCByZ2JhKDAsIDAsIDAsIDAuMDcpO1xufVxuXG4lYm94LXNoYWRvdyB7XG4gIGJveC1zaGFkb3c6IDBweCA0cHggNHB4IHJnYmEoMCwgMCwgMCwgMC4wMyk7XG59XG5cbiVib3gtc2hhZG93LWJpZ2dlciB7XG4gIGJveC1zaGFkb3c6IDBweCA0cHggMzRweCByZ2JhKDAsIDAsIDAsIDAuMDQpLCAwcHggM3B4IDRweCByZ2JhKDAsIDAsIDAsIDAuMSk7XG59XG5cbiVtb2RhbC1zaGFkb3cge1xuICBib3gtc2hhZG93OiAwcHggNHB4IDM0cHggcmdiYSgwLCAwLCAwLCAwLjI0KSwgMHB4IDNweCA0cHggcmdiYSgwLCAwLCAwLCAwLjIpO1xufVxuXG4ldGZ4IHtcbiAgdHJhbnNpdGlvbjogYWxsIDAuMXM7XG59XG5cbiV0ZXh0LWVsbGlwc2lzIHtcbiAgb3ZlcmZsb3c6IGhpZGRlbjtcbiAgdGV4dC1vdmVyZmxvdzogZWxsaXBzaXM7XG4gIHdoaXRlLXNwYWNlOiBub3dyYXA7XG59XG5cbi8vIE1peGluIGZvciBjb21tb24gZmxleCBzdHlsZXNcbkBtaXhpbiBmbGV4LXNwYWNlIHtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAganVzdGlmeS1jb250ZW50OiBzcGFjZS1iZXR3ZWVuO1xufVxuXG5AbWl4aW4gZmxleC1jZW50ZXIge1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbn1cblxuLy8gTWl4aW4gZm9yIGJ1dHRvbiBzdHlsZXNcbkBtaXhpbiBidXR0b24tc3R5bGVzKCRiZy1jb2xvciwgJGJvcmRlci1jb2xvcikge1xuICBwYWRkaW5nOiBzaXplKDAuMjUpIHNpemUoMSk7XG4gIGJveC1zaXppbmc6IGJvcmRlci1ib3g7XG4gIGJhY2tncm91bmQtY29sb3I6ICRiZy1jb2xvcjtcbiAgY29sb3I6IHZhcigtLWNhcmQpO1xuICBib3JkZXItcmFkaXVzOiB2YXIoLS1yYWRpdXMpO1xuICBib3JkZXItYm90dG9tOiAycHggc29saWQgJGJvcmRlci1jb2xvcjtcbiAgdHJhbnNpdGlvbjogYmFja2dyb3VuZC1jb2xvciAwLjNzO1xuICBjdXJzb3I6IHBvaW50ZXI7XG59XG5cbi8vIE1peGluIGZvciBpY29uIHN0eWxlc1xuQG1peGluIGljb24tc3R5bGVzIHtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG4gIGhlaWdodDogc2l6ZSgxKTtcbiAgd2lkdGg6IHNpemUoMSk7XG59XG5cbi8vIE1peGluIGZvciBob3ZlciBzdHlsZXNcbkBtaXhpbiBob3Zlci1zdHlsZXMoJGJnLWNvbG9yKSB7XG4gICY6aG92ZXIge1xuICAgIGJvcmRlcjogMDtcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiAkYmctY29sb3I7XG4gIH1cbn1cblxuQG1peGluIGVkaXQtYnV0dG9ue1xuICBjb2xvcjogdmFyKC0taHViKTtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG4gIFN2Z0ljb257XG4gICAgY3Vyc29yOiBwb2ludGVyO1xuICAgIGhlaWdodDogc2l6ZSgxLjI1KTtcbiAgICB3aWR0aDogc2l6ZSgxLjI1KTtcbiAgICAmOmhvdmVyLCAmLi0tYWN0aXZle1xuICAgICAgY29sb3I6IHZhcigtLWh1Yi1kYXJrZXIpO1xuICAgIH1cbiAgfVxufVxuIiwiLypcbiAgT3ZlcnJpZGUgU0FTUycgaGFuZGxpbmcgb2YgSFNMKGEpIGNvbG9yIGZ1bmN0aW9ucywgZG9uJ3QgdG91Y2ggaXQgYW5kIGxldCBDU1MgaGFuZGxlIGl0IGl0c2VsZi5cbiAgVGhpcyB3aWxsIGVuYWJsZSB0aGUgdHJpY2sgd2l0aCB2YXJpYWJsZSBhbHBoYSBjaGFubmVscyBmb3IgQ1NTIGNvbG9yIHZhcmlhYmxlcyAoc2VlIGJlbG93KS5cbiovXG4vKlxuICBGdW5jdGlvbiBmb3IgZGVmaW5pbmcgKG5vdCBvbmx5KSB2ZXJ0aWNhbCByaHl0aG0gYnkgbXVsdGlwbGllcyBvZiAxMnB4XG4gICAgRXhhbXBsZXM6XG4gICAgd2lkdGg6IHNpemUoMik7IChlcXVhbHMgdG8gXCJ3aWR0aDogMjRweDtcIilcbiAgICBsaW5lLWhlaWdodDogc2l6ZSgzKTsgKGVxdWFscyB0byBcImxpbmUtaGVpZ2h0OiAzNnB4O1wiKVxuKi9cbi8qXG4gIFJlc3BvbnNpdml0eSBtaXhpbiBmb3IgY3VzdG9tIG1pbi13aWR0aCBzdHlsZXNcbiAgICBFeGFtcGxlczpcbiAgICBAaW5jbHVkZSBicmVhay1mcm9tKDQ1MHB4KSB7IC4uLiB9XG4qL1xuLypcbiAgU2hhcmVkIGxvYWRpbmcgc2hpbW1lci5cbiAgS2VlcCBzaXplL3JhZGl1cy9iYWNrZ3JvdW5kLWNvbG9yIGluIGNvbXBvbmVudHMgc28gdGhleSBjYW4gb3ZlcnJpZGUgcGVyLXVzZS5cbiovXG46cm9vdCB7XG4gIC8qXG4gICAgVXNhZ2U6XG4gICAgLSByZWd1bGFyIGNvbG9yczogXCJjb2xvcjogdmFyKC0taHViKTtcIlxuICAgIC0gdHJhbnNwYXJlbnQgY29sb3JzOiBcImNvbG9yOiBoc2xhKHZhcigtLWh1Yi1oc2wpLCAwLjMpO1wiIChtaW5kIHRoZSBcIi1oc2xcIiBzdWZmaXggaW4gdmFyaWFibGUpXG4gICovXG4gIC0taHViOiAjODQ1NjlmO1xuICAtLWh1Yi1oc2w6IDI3OCwgMzAlLCA0OCU7XG4gIC0taHViLWRhcmtlcjogaHNsKDI3OCwgMzQlLCAzMSUpO1xuICAtLWh1Yi1kYXJrZXItaHNsOiAyNzgsIDM0JSwgMzElO1xuICAtLWh1Yi10cmFuc3BhcmVudDogaHNsYSgyNzgsIDMwJSwgNDglLCAwLjUpO1xuICAtLW9zczogaHNsKDIsIDQ4JSwgMzklKTtcbiAgLS1vc3MtaHNsOiAyLCA0OCUsIDM5JTtcbiAgLS1vc3MtZGFya2VyOiBoc2woMiwgNTIlLCAyNSUpO1xuICAtLW9zcy1kYXJrZXItaHNsOiAyLCA1MiUsIDI1JTtcbiAgLS1lbnRlcnByaXNlOiBoc2woMTYyLCAyNCUsIDM4JSk7XG4gIC0tZW50ZXJwcmlzZS1oc2w6IDE2MiwgMjQlLCAzOCU7XG4gIC0tZW50ZXJwcmlzZS1kYXJrZXI6IGhzbCgxNjIsIDI2JSwgMjYlKTtcbiAgLS1lbnRlcnByaXNlLWRhcmtlci1oc2w6IDE2MiwgMjYlLCAyNiU7XG4gIC0tdmF1bHQ6IGhzbCgyMjksIDI1JSwgNDUlKTtcbiAgLS12YXVsdC1oc2w6IDIyOSwgMjUlLCA0NSU7XG4gIC0tdmF1bHQtZGFya2VyOiBoc2woMjMwLCAyOCUsIDMxJSk7XG4gIC0tdmF1bHQtZGFya2VyLWhzbDogMjMwLCAyOCUsIDMxJTtcbiAgLS1zZWNvbmRhcnk6IGhzbCgwLCAzJSwgNDElKTtcbiAgLS1zZWNvbmRhcnktaHNsOiAwLCAzJSwgNDElO1xuICAtLXNlY29uZGFyeS1kYXJrZXI6IGhzbCgwLCAzJSwgNDglKTtcbiAgLS1zZWNvbmRhcnktZGFya2VyLWhzbDogMCwgMyUsIDQ4JTtcbiAgLS10ZXh0OiBoc2woMCwgMyUsIDE1JSk7XG4gIC0tdGV4dC1oc2w6IDAsIDMlLCAxNSU7XG4gIC0tdGV4dC1tdXRlZDogaHNsKDAsIDMlLCA0MSUpO1xuICAtLXRleHQtbXV0ZWQtaHNsOiAwLCAzJSwgNDElO1xuICAtLXRleHQtbGlnaHQ6IGhzbCgwLCA1JSwgNjMlKTtcbiAgLS10ZXh0LWxpZ2h0LWhzbDogMCwgNSUsIDYzJTtcbiAgLS10ZXh0LWRhcmtlcjogaHNsKDAsIDMlLCAwJSk7XG4gIC0tY2FyZDogaHNsKDAsIDAlLCAxMDAlKTtcbiAgLS1jYXJkLWhzbDogMCwgMCUsIDEwMCU7XG4gIC0tY2FyZC1tdXRlZDogaHNsKDAsIDAlLCA5OCUpO1xuICAtLWNhcmQtbXV0ZWQtaHNsOiAwLCAwJSwgOTglO1xuICAtLWNhcmQtdHJhbnNwYXJlbnQ6IGhzbGEoMCwgMCUsIDEwMCUsIDAuOTEpO1xuICAtLWluZm86IGhzbCgyMDUsIDc0JSwgNTMlKTtcbiAgLS1pbmZvLWhzbDogMjA1LCA3NCUsIDUzJTtcbiAgLS1pbmZvLWRhcmtlcjogaHNsKDIwNSwgNzElLCA0MSUpO1xuICAtLWluZm8tZGFya2VyLWhzbDogMjA1LCA3MSUsIDQxJTtcbiAgLS1zdWNjZXNzOiBoc2woMTMxLCAzMSUsIDUyJSk7XG4gIC0tc3VjY2Vzcy1saWdodDogaHNsKDEzMSwgMTAwJSwgOTAlKTtcbiAgLS1zdWNjZXNzLWhzbDogMTMxLCAzMSUsIDUyJTtcbiAgLS1zdWNjZXNzLWRhcmtlcjogaHNsKDEzMCwgMzUlLCAzOSUpO1xuICAtLXN1Y2Nlc3MtZGFya2VyLWhzbDogMTMwLCAzNSUsIDM5JTtcbiAgLS13YXJuaW5nOiBoc2woNDcsIDg2JSwgNDclKTtcbiAgLS13YXJuaW5nLWhzbDogNDcsIDg2JSwgNDclO1xuICAtLWFsZXJ0OiBoc2woMiwgNTglLCA0OCUpO1xuICAtLWFsZXJ0LWRhcmtlcjogaHNsKDIsIDYzJSwgMzYlKTtcbiAgLS1hbGVydC1kYXJrZXItaHNsOiAyLCA2MyUsIDM2JTtcbiAgLS1hbGVydC1oc2w6IDIsIDU4JSwgNDglO1xuICAtLWdvbGQ6IGhzbCg1MSwgMTAwJSwgNDglKTtcbiAgLS1nb2xkLWRhcmtlcjogaHNsKDUxLCAxMDAlLCAzNiUpO1xuICAtLWdvbGQtZGFya2VyLWhzbDogNTEsIDEwMCUsIDM2JTtcbiAgLS1nb2xkLWhzbDogNTEsIDEwMCUsIDQ4JTtcbiAgLS1iZzogaHNsKDAsIDUlLCA5MyUpO1xuICAtLWJnLWhzbDogMCwgNSUsIDkzJTtcbiAgLS1iZy1tdXRlZDogaHNsKDAsIDQlLCA4OSUpO1xuICAtLWJnLW11dGVkLWhzbDogMCwgNCUsIDg5JTtcbiAgLS1iZy13aGl0ZTogaHNsKDAsIDAlLCAxMDAlKTtcbiAgLS1iZy13aGl0ZS1oc2w6IDAsIDAlLCAxMDAlO1xuICAtLWJnLWFjdGl2ZTogaHNsYSgwLCAwJSwgMCUsIDAuMSk7XG4gIC0tdXBwZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgI2IyNTViNCA1OC4zMyUsIHZhcigtLW9zcykgMTAwJSk7XG4gIC0tdXBwZXItZ3JhZGllbnQtbW9iaWxlOiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsICNiMjU1YjQgMTAwJSk7XG4gIC0tYm9yZGVyLWdyYWRpZW50OiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIGhzbGEoMjc4LCAzMCUsIDQ4JSwgMSkgMCUsIHJnYigyNDEsIDQ4LCA0MSkgMTAwJSk7XG4gIC0tZGV2aWNlLWFjdGl2ZTogaHNsYSgxMzEsIDMxJSwgNTIlLCAxKTtcbiAgLS1kZXZpY2UtaW5hY3RpdmU6IGhzbGEoMCwgMyUsIDQxJSwgMSk7XG4gIC0tZGV2aWNlLWlkbGU6IGhzbGEoNDcsIDg2JSwgNDclLCAxKTtcbiAgLS1kZXZpY2UtbW90aW9uOiBoc2xhKDIsIDU4JSwgNDglLCAxKTtcbiAgLS1tYXJrZXI6IGhzbGEoNDcsIDg2JSwgNDclLCAxKTtcbiAgLS1saW5rOiB2YXIoLS1odWIpO1xuICAtLW1lZGlhLWNvbnRyb2xzOiBoc2xhKDAsIDAlLCAxMDAlLCAxKTtcbiAgLS1tZWRpYS1jb250cm9scy1iZzogaHNsYSgwLCAwJSwgMCUsIDEpO1xuICAtLW1lZGlhLWNvbnRyb2xzLWJnLWxpZ2h0OiBoc2xhKDAsIDAlLCAwJSwgMC43KTtcbiAgLS1tZWRpYS1iYXItcHJvZ3Jlc3M6IGhzbGEoMCwgMCUsIDEwMCUsIDAuNSk7XG4gIC0tbWVkaWEtYmFyLWhvdmVyOiBoc2xhKDAsIDAlLCAxMDAlLCAwLjgpO1xuICAtLW1lZGlhLWJhci1kZXRlY3Rpb246IGhzbGEoMjc4LCAzMCUsIDQ4JSwgMSk7XG4gIC0tbWVkaWEtYmFyLWRldGVjdGlvbi1oaWdobGlnaHQ6IGhzbGEoNDcsIDg2JSwgNDclLCAxKTtcbiAgLS1yYWRpdXM6IDRweDtcbiAgLS1tYWluLWNvbnRlbnQtZ3V0dGVyOiAyNHB4O1xuICAtLWdyaWQtY29sdW1uczogMWZyO1xufVxuOnJvb3QgLmdhbWUycmVlbCB7XG4gIC0taHViOiBoc2woNDkgMTAwJSA1MCUpO1xuICAtLWh1Yi1oc2w6IDQ5IDEwMCUgNTAlO1xuICAtLWh1Yi1kYXJrZXI6IGhzbCg0OSwgMTAwJSwgNDAlKTtcbiAgLS1odWItZGFya2VyLWhzbDogNDksIDEwMCUsIDQwJTtcbiAgLS1vc3M6IGhzbCgyLCA0OCUsIDM5JSk7XG4gIC0tb3NzLWhzbDogMiwgNDglLCAzOSU7XG4gIC0tb3NzLWRhcmtlcjogaHNsKDIsIDUyJSwgMjUlKTtcbiAgLS1vc3MtZGFya2VyLWhzbDogMiwgNTIlLCAyNSU7XG4gIC0tdXBwZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG4gIC0tdXBwZXItZ3JhZGllbnQtbW9iaWxlOiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsIHZhcigtLWh1Yi1kYXJrZXIpIDEwMCUpO1xufVxuOnJvb3QgLndkYyB7XG4gIC0taHViOiBoc2woMCAwJSA1MCUpO1xuICAtLWh1Yi1oc2w6IDAgMCUgNTAlO1xuICAtLWh1Yi1kYXJrZXI6IGhzbCgwLCAwJSwgMCUpO1xuICAtLWh1Yi1kYXJrZXItaHNsOiAwLCAwJSwgMCU7XG4gIC0tb3NzOiBoc2woMiwgNDglLCAzOSUpO1xuICAtLW9zcy1oc2w6IDIsIDQ4JSwgMzklO1xuICAtLW9zcy1kYXJrZXI6IGhzbCgyLCA1MiUsIDI1JSk7XG4gIC0tb3NzLWRhcmtlci1oc2w6IDIsIDUyJSwgMjUlO1xuICAtLXVwcGVyLWdyYWRpZW50OiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsIHZhcigtLWh1Yi1kYXJrZXIpIDEwMCUpO1xuICAtLXVwcGVyLWdyYWRpZW50LW1vYmlsZTogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCB2YXIoLS1odWItZGFya2VyKSAxMDAlKTtcbn1cbkBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogNzY5cHgpIHtcbiAgOnJvb3Qge1xuICAgIC0tbWFpbi1jb250ZW50LWd1dHRlcjogMzZweDtcbiAgfVxufVxuQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAxMjE2cHgpIHtcbiAgOnJvb3Qge1xuICAgIC0tbWFpbi1jb250ZW50LWd1dHRlcjogNDhweDtcbiAgfVxufVxuXG5ib2R5LmRhcmstdGhlbWUge1xuICAtLXRleHQ6IGhzbCgwLCAwJSwgOTAlKTtcbiAgLS10ZXh0LWhzbDogMCwgMCUsIDkwJTtcbiAgLS10ZXh0LW11dGVkOiBoc2woMCwgMCUsIDcwJSk7XG4gIC0tdGV4dC1tdXRlZC1oc2w6IDAsIDAlLCA3MCU7XG4gIC0tdGV4dC1saWdodDogaHNsKDAsIDAlLCA1NSUpO1xuICAtLXRleHQtbGlnaHQtaHNsOiAwLCAwJSwgNTUlO1xuICAtLXRleHQtZGFya2VyOiBoc2woMCwgMCUsIDEwMCUpO1xuICAtLWNhcmQ6IGhzbCgwLCAwJSwgMTglKTtcbiAgLS1jYXJkLWhzbDogMCwgMCUsIDE4JTtcbiAgLS1jYXJkLW11dGVkOiBoc2woMCwgMCUsIDE1JSk7XG4gIC0tY2FyZC1tdXRlZC1oc2w6IDAsIDAlLCAxNSU7XG4gIC0tY2FyZC10cmFuc3BhcmVudDogaHNsYSgwLCAwJSwgMTglLCAwLjkxKTtcbiAgLS1iZzogaHNsKDAsIDAlLCAxMCUpO1xuICAtLWJnLWhzbDogMCwgMCUsIDEwJTtcbiAgLS1iZy1tdXRlZDogaHNsKDAsIDAlLCAyMCUpO1xuICAtLWJnLW11dGVkLWhzbDogMCwgMCUsIDIwJTtcbiAgLS1iZy13aGl0ZTogaHNsKDAsIDAlLCAxNSUpO1xuICAtLWJnLXdoaXRlLWhzbDogMCwgMCUsIDE1JTtcbiAgLS1iZy1hY3RpdmU6IGhzbGEoMCwgMCUsIDEwMCUsIDAuMSk7XG4gIC0tbGluazogaHNsKDAsIDAlLCAxMDAlKTtcbn1cblxuYm9keSwgLnNpZGViYXItcGFuZWwsIC5ibG9jaywgLmNhcmQsIG5hdiwgaGVhZGVyLCAubWF0LWNhcmQsIC5tYXQtZGlhbG9nLWNvbnRhaW5lciB7XG4gIHRyYW5zaXRpb246IGJhY2tncm91bmQtY29sb3IgMC4zcyBlYXNlLCBjb2xvciAwLjNzIGVhc2UsIGJvcmRlci1jb2xvciAwLjNzIGVhc2U7XG59XG5cbi8qXG4gIFVzYWdlOlxuICBAZXh0ZW5kICVib3gtc2hhZG93O1xuKi9cbmNvbG9yLXBpY2tlciB7XG4gIHotaW5kZXg6IDk5OTk7XG4gIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbn1cblxuLm5ldy1jYW1lcmEge1xuICBtYXJnaW4tdG9wOiAyNHB4O1xufVxuLm5ldy1jYW1lcmEgaDIge1xuICBmb250LXNpemU6IDE3cHg7XG59XG5AbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6IDc2OXB4KSB7XG4gIC5uZXctY2FtZXJhIC5ncmlkLWNvbnRhaW5lciB7XG4gICAgLS1jb2x1bW5zOiAyO1xuICAgIC0tZ2FwSDogMzZweDtcbiAgfVxufVxuLm5ldy1jYW1lcmEgLmNhbWVyYS1jb2xvciB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGFsaWduLWl0ZW1zOiBmbGV4LWVuZDtcbn1cbi5uZXctY2FtZXJhIC5jYW1lcmEtY29sb3IgSW5wdXRGaWVsZCB7XG4gIGZsZXg6IDEgMSAxMDAlO1xufVxuLm5ldy1jYW1lcmEgLmNhbWVyYS1jb2xvciBDYW1lcmFCYWRnZSB7XG4gIGZsZXg6IDAgMCAxMnB4O1xuICBtYXJnaW46IDAgMCAzMnB4IDEycHg7XG59IiwiQGltcG9ydCBcIi4uLy4uLy4uLy4uLy4uLy4uLy4uL3Njc3MvX2FwcC52YXJpYWJsZXMuc2Nzc1wiO1xuXG5jb2xvci1waWNrZXIge1xuICB6LWluZGV4OiA5OTk5O1xuICBwb3NpdGlvbjogYWJzb2x1dGU7XG59XG5cbi5uZXctY2FtZXJhIHtcbiAgbWFyZ2luLXRvcDogc2l6ZSgyKTtcblxuICBoMiB7XG4gICAgZm9udC1zaXplOiAxN3B4O1xuICB9XG5cbiAgLmdyaWQtY29udGFpbmVyIHtcbiAgICBAaW5jbHVkZSBicmVhayh0KSB7IC0tY29sdW1uczogMjsgLS1nYXBIOiAzNnB4OyB9XG4gIH1cblxuICAuY2FtZXJhLWNvbG9yIHsgLy8gY29sb3IgaW5wdXQgKyBjb2xvciBiYWRnZVxuICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgYWxpZ24taXRlbXM6IGZsZXgtZW5kO1xuICAgIElucHV0RmllbGQge1xuICAgICAgZmxleDogMSAxIDEwMCU7XG4gICAgfVxuICAgIENhbWVyYUJhZGdlIHtcbiAgICAgIGZsZXg6IDAgMCAxMnB4O1xuICAgICAgbWFyZ2luOiAwIDAgMzJweCBzaXplKDEpO1xuICAgIH1cbiAgfVxuXG59XG4iXX0= */");

/***/ }),

/***/ "./src/app/home/datasets/pages/dataset-detail/blocks/camerainformation/camerainformation.component.ts":
/*!************************************************************************************************************!*\
  !*** ./src/app/home/datasets/pages/dataset-detail/blocks/camerainformation/camerainformation.component.ts ***!
  \************************************************************************************************************/
/*! exports provided: CameraInformation */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "CameraInformation", function() { return CameraInformation; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/forms */ "./node_modules/@angular/forms/fesm5/forms.js");
/* harmony import */ var _ngrx_store__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @ngrx/store */ "./node_modules/@ngrx/store/fesm5/store.js");
/* harmony import */ var _store_actions__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../../store/actions */ "./src/app/home/datasets/store/actions.ts");





var CameraInformation = /** @class */ (function () {
    function CameraInformation(store, fb) {
        this.store = store;
        this.fb = fb;
        this.mode = "edit";
        this.cameraForm = null;
        this.cameraUpdated = false;
        this.cameraFormInvalidControls = [];
        this.color = "";
        this.cameraBrand = "";
        this.cameraModel = "";
        this.brands = [{
                text: "HIKVISION",
                value: "HIKVISION"
            }, {
                text: "Axis",
                value: "Axis"
            }, {
                text: "Dahua",
                value: "Dahua"
            }, {
                text: "Avigilon",
                value: "Avigilon"
            }];
        this.cameraForm = this.fb.group({
            description: new _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormControl"]('', _angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].required),
            color: new _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormControl"]('', _angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].required),
            cameraBrand: new _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormControl"]('', _angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].required),
            cameraModel: new _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormControl"]('', _angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].required),
            installationDate: new _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormControl"]('', _angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].required),
            lastMaintenance: new _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormControl"]('', _angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].required),
        });
        this.colorPickerChange = this.colorPickerChange.bind(this);
        this.changeBrand = this.changeBrand.bind(this);
        this.changeModel = this.changeModel.bind(this);
        this.changeInstallationDate = this.changeInstallationDate.bind(this);
        this.changeMaintenanceDate = this.changeMaintenanceDate.bind(this);
    }
    CameraInformation.prototype.ngOnChanges = function (changes) {
        if (changes && changes.camera) {
            var camera = changes.camera;
            if (camera.currentValue) {
                this.cameraForm.get('description').setValue(camera.currentValue.description);
                if (camera.currentValue.lastMaintenance && camera.currentValue.lastMaintenance != "0001-01-01T00:00:00Z") {
                    this.cameraForm.get('lastMaintenance').setValue(camera.currentValue.lastMaintenance);
                    this.lastMaintenance = new Date(camera.currentValue.lastMaintenance);
                }
                else {
                    this.cameraForm.get('lastMaintenance').setValue(new Date().toString());
                    this.lastMaintenance = new Date();
                }
                if (camera.currentValue.installationDate && camera.currentValue.installationDate != "0001-01-01T00:00:00Z") {
                    this.cameraForm.get('installationDate').setValue(camera.currentValue.installationDate);
                    this.installationDate = new Date(camera.currentValue.installationDate);
                }
                else {
                    this.cameraForm.get('installationDate').setValue(new Date().toString());
                    this.installationDate = new Date();
                }
                this.cameraForm.get('cameraBrand').setValue(camera.currentValue.brand);
                this.cameraBrand = camera.currentValue.brand;
                this.cameraForm.get('cameraModel').setValue(camera.currentValue.model);
                this.cameraModel = camera.currentValue.model;
                this.color = camera.currentValue.color;
                this.cameraForm.get('color').setValue(this.color);
            }
        }
        if (changes && changes.cameraBrands) {
            var value = changes.cameraBrands;
            var cameraBrands = value.currentValue;
            if (cameraBrands && cameraBrands.map && cameraBrands.map.brands && cameraBrands.map.brands.length) {
                this.brands = cameraBrands.map.brands;
            }
        }
    };
    CameraInformation.prototype.changeBrand = function (brand) {
        this.cameraBrand = brand;
        this.cameraForm.get('cameraBrand').setValue(brand);
    };
    CameraInformation.prototype.changeModel = function (model) {
        this.cameraModel = model;
        this.cameraForm.get('cameraModel').setValue(model);
    };
    CameraInformation.prototype.colorPickerChange = function (color) {
        this.cameraForm.get('color').setValue(color);
        this.color = color;
    };
    CameraInformation.prototype.changeInstallationDate = function (date) {
        this.cameraForm.get('installationDate').setValue(date);
    };
    CameraInformation.prototype.changeMaintenanceDate = function (date) {
        this.cameraForm.get('lastMaintenance').setValue(date);
    };
    CameraInformation.prototype.findInvalidControls = function (form) {
        var invalid = [];
        var controls = form.controls;
        for (var name_1 in controls) {
            if (controls[name_1].invalid) {
                invalid.push(name_1);
            }
        }
        return invalid;
    };
    CameraInformation.prototype.updateCamera = function () {
        this.cameraUpdated = true;
        this.cameraFormInvalidControls = this.findInvalidControls(this.cameraForm);
        if (this.cameraForm.valid /*&& this.cameras && this.cameras.length*/) {
            var cameraData = {
                'description': this.cameraForm.get('description').value,
                'color': this.cameraForm.get('color').value,
                'installationDate': this.cameraForm.get('installationDate').value,
                'lastMaintenance': this.cameraForm.get('lastMaintenance').value,
                'brand': this.cameraForm.get('cameraBrand').value,
                'model': this.cameraForm.get('cameraModel').value,
            };
            this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_4__["UpdateDevice"]({
                device: this.camera.key,
                payload: cameraData,
            }));
            return true;
        }
        return false;
    };
    CameraInformation.ctorParameters = function () { return [
        { type: _ngrx_store__WEBPACK_IMPORTED_MODULE_3__["Store"] },
        { type: _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormBuilder"] }
    ]; };
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])(),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", Object)
    ], CameraInformation.prototype, "items", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])(),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", String)
    ], CameraInformation.prototype, "mode", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])(),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", Object)
    ], CameraInformation.prototype, "camera", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])(),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", Object)
    ], CameraInformation.prototype, "cameraBrands", void 0);
    CameraInformation = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
            selector: 'CameraInformation',
            template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! raw-loader!./camerainformation.component.html */ "./node_modules/raw-loader/dist/cjs.js!./src/app/home/datasets/pages/dataset-detail/blocks/camerainformation/camerainformation.component.html")).default,
            styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! ./camerainformation.component.scss */ "./src/app/home/datasets/pages/dataset-detail/blocks/camerainformation/camerainformation.component.scss")).default]
        }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:paramtypes", [_ngrx_store__WEBPACK_IMPORTED_MODULE_3__["Store"],
            _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormBuilder"]])
    ], CameraInformation);
    return CameraInformation;
}());



/***/ }),

/***/ "./src/app/home/datasets/pages/dataset-detail/dataset-detail.component.scss":
/*!**********************************************************************************!*\
  !*** ./src/app/home/datasets/pages/dataset-detail/dataset-detail.component.scss ***!
  \**********************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("/*\n  Override SASS' handling of HSL(a) color functions, don't touch it and let CSS handle it itself.\n  This will enable the trick with variable alpha channels for CSS color variables (see below).\n*/\n/*\n  Function for defining (not only) vertical rhythm by multiplies of 12px\n    Examples:\n    width: size(2); (equals to \"width: 24px;\")\n    line-height: size(3); (equals to \"line-height: 36px;\")\n*/\n/*\n  Responsivity mixin for custom min-width styles\n    Examples:\n    @include break-from(450px) { ... }\n*/\n/*\n  Shared loading shimmer.\n  Keep size/radius/background-color in components so they can override per-use.\n*/\n:root {\n  /*\n    Usage:\n    - regular colors: \"color: var(--hub);\"\n    - transparent colors: \"color: hsla(var(--hub-hsl), 0.3);\" (mind the \"-hsl\" suffix in variable)\n  */\n  --hub: #84569f;\n  --hub-hsl: 278, 30%, 48%;\n  --hub-darker: hsl(278, 34%, 31%);\n  --hub-darker-hsl: 278, 34%, 31%;\n  --hub-transparent: hsla(278, 30%, 48%, 0.5);\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --enterprise: hsl(162, 24%, 38%);\n  --enterprise-hsl: 162, 24%, 38%;\n  --enterprise-darker: hsl(162, 26%, 26%);\n  --enterprise-darker-hsl: 162, 26%, 26%;\n  --vault: hsl(229, 25%, 45%);\n  --vault-hsl: 229, 25%, 45%;\n  --vault-darker: hsl(230, 28%, 31%);\n  --vault-darker-hsl: 230, 28%, 31%;\n  --secondary: hsl(0, 3%, 41%);\n  --secondary-hsl: 0, 3%, 41%;\n  --secondary-darker: hsl(0, 3%, 48%);\n  --secondary-darker-hsl: 0, 3%, 48%;\n  --text: hsl(0, 3%, 15%);\n  --text-hsl: 0, 3%, 15%;\n  --text-muted: hsl(0, 3%, 41%);\n  --text-muted-hsl: 0, 3%, 41%;\n  --text-light: hsl(0, 5%, 63%);\n  --text-light-hsl: 0, 5%, 63%;\n  --text-darker: hsl(0, 3%, 0%);\n  --card: hsl(0, 0%, 100%);\n  --card-hsl: 0, 0%, 100%;\n  --card-muted: hsl(0, 0%, 98%);\n  --card-muted-hsl: 0, 0%, 98%;\n  --card-transparent: hsla(0, 0%, 100%, 0.91);\n  --info: hsl(205, 74%, 53%);\n  --info-hsl: 205, 74%, 53%;\n  --info-darker: hsl(205, 71%, 41%);\n  --info-darker-hsl: 205, 71%, 41%;\n  --success: hsl(131, 31%, 52%);\n  --success-light: hsl(131, 100%, 90%);\n  --success-hsl: 131, 31%, 52%;\n  --success-darker: hsl(130, 35%, 39%);\n  --success-darker-hsl: 130, 35%, 39%;\n  --warning: hsl(47, 86%, 47%);\n  --warning-hsl: 47, 86%, 47%;\n  --alert: hsl(2, 58%, 48%);\n  --alert-darker: hsl(2, 63%, 36%);\n  --alert-darker-hsl: 2, 63%, 36%;\n  --alert-hsl: 2, 58%, 48%;\n  --gold: hsl(51, 100%, 48%);\n  --gold-darker: hsl(51, 100%, 36%);\n  --gold-darker-hsl: 51, 100%, 36%;\n  --gold-hsl: 51, 100%, 48%;\n  --bg: hsl(0, 5%, 93%);\n  --bg-hsl: 0, 5%, 93%;\n  --bg-muted: hsl(0, 4%, 89%);\n  --bg-muted-hsl: 0, 4%, 89%;\n  --bg-white: hsl(0, 0%, 100%);\n  --bg-white-hsl: 0, 0%, 100%;\n  --bg-active: hsla(0, 0%, 0%, 0.1);\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, #b255b4 58.33%, var(--oss) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, #b255b4 100%);\n  --border-gradient: linear-gradient(90deg, hsla(278, 30%, 48%, 1) 0%, rgb(241, 48, 41) 100%);\n  --device-active: hsla(131, 31%, 52%, 1);\n  --device-inactive: hsla(0, 3%, 41%, 1);\n  --device-idle: hsla(47, 86%, 47%, 1);\n  --device-motion: hsla(2, 58%, 48%, 1);\n  --marker: hsla(47, 86%, 47%, 1);\n  --link: var(--hub);\n  --media-controls: hsla(0, 0%, 100%, 1);\n  --media-controls-bg: hsla(0, 0%, 0%, 1);\n  --media-controls-bg-light: hsla(0, 0%, 0%, 0.7);\n  --media-bar-progress: hsla(0, 0%, 100%, 0.5);\n  --media-bar-hover: hsla(0, 0%, 100%, 0.8);\n  --media-bar-detection: hsla(278, 30%, 48%, 1);\n  --media-bar-detection-highlight: hsla(47, 86%, 47%, 1);\n  --radius: 4px;\n  --main-content-gutter: 24px;\n  --grid-columns: 1fr;\n}\n:root .game2reel {\n  --hub: hsl(49 100% 50%);\n  --hub-hsl: 49 100% 50%;\n  --hub-darker: hsl(49, 100%, 40%);\n  --hub-darker-hsl: 49, 100%, 40%;\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n}\n:root .wdc {\n  --hub: hsl(0 0% 50%);\n  --hub-hsl: 0 0% 50%;\n  --hub-darker: hsl(0, 0%, 0%);\n  --hub-darker-hsl: 0, 0%, 0%;\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n}\n@media only screen and (min-width: 769px) {\n  :root {\n    --main-content-gutter: 36px;\n  }\n}\n@media only screen and (min-width: 1216px) {\n  :root {\n    --main-content-gutter: 48px;\n  }\n}\nbody.dark-theme {\n  --text: hsl(0, 0%, 90%);\n  --text-hsl: 0, 0%, 90%;\n  --text-muted: hsl(0, 0%, 70%);\n  --text-muted-hsl: 0, 0%, 70%;\n  --text-light: hsl(0, 0%, 55%);\n  --text-light-hsl: 0, 0%, 55%;\n  --text-darker: hsl(0, 0%, 100%);\n  --card: hsl(0, 0%, 18%);\n  --card-hsl: 0, 0%, 18%;\n  --card-muted: hsl(0, 0%, 15%);\n  --card-muted-hsl: 0, 0%, 15%;\n  --card-transparent: hsla(0, 0%, 18%, 0.91);\n  --bg: hsl(0, 0%, 10%);\n  --bg-hsl: 0, 0%, 10%;\n  --bg-muted: hsl(0, 0%, 20%);\n  --bg-muted-hsl: 0, 0%, 20%;\n  --bg-white: hsl(0, 0%, 15%);\n  --bg-white-hsl: 0, 0%, 15%;\n  --bg-active: hsla(0, 0%, 100%, 0.1);\n  --link: hsl(0, 0%, 100%);\n}\nbody, .sidebar-panel, .block, .card, nav, header, .mat-card, .mat-dialog-container {\n  transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease;\n}\n/*\n  Usage:\n  @extend %box-shadow;\n*/\n.device-detail video {\n  width: 100%;\n}\n.device-detail .overview video {\n  display: block;\n  border-radius: 0 0 var(--radius) var(--radius);\n}\n.device-detail .latest-media-wrapper {\n  padding: 12px;\n}\n.device-detail .grid {\n  display: grid !important;\n  grid-template-columns: auto auto auto;\n}\n.device-detail .grid-2 {\n  display: grid !important;\n  grid-template-columns: 25% 75%;\n}\n.device-detail div.memory {\n  margin: 0 12px 0 0;\n  padding: 2px 5px;\n  font-size: 12px;\n  font-family: monospace;\n}\n.device-detail .list-box {\n  margin: 0 5px 5px;\n  padding: 2px 3px;\n  border-radius: var(--radius);\n  background-color: var(--bg);\n  box-shadow: var(--shadow);\n  overflow: auto;\n  font-size: 12px;\n  font-family: monospace;\n}\n.device-detail .list-box a {\n  color: var(--text-muted);\n  text-decoration: none;\n}\n.device-detail .list-box a:hover {\n  color: var(--text);\n}\n.device-detail progressbar {\n  width: 100%;\n}\n.device-detail .release span {\n  background-color: var(--bg-muted);\n  border-radius: var(--radius);\n  padding: 0 3.6px;\n  font-size: 0.9em;\n  font-family: monospace;\n}\n.device-detail .release span a {\n  color: var(--text-muted);\n  text-decoration: none;\n}\n.device-detail .release span a:hover {\n  color: var(--text);\n}\n.device-detail .site-location agm-map {\n  height: 200px;\n}\n@media only screen and (min-width: 1408px) {\n  .device-detail .site-location agm-map {\n    height: 300px;\n  }\n}\n.device-detail InfoBox {\n  display: block;\n  cursor: pointer;\n  margin: 0 0 24px;\n}\n@media only screen and (min-width: 1024px) {\n  .device-detail .details-overview .table .item .title {\n    flex: 0 0 140px;\n  }\n}\n.device-detail .details-overview .agent-version {\n  margin: 0 6px 0 12px;\n}\n.device-detail .details-overview .agent-version SvgIcon {\n  padding: 0 6px 0 0;\n  color: var(--text-muted);\n}\n.device-detail .details-overview .agent-version span {\n  color: var(--text-muted);\n}\n.device-detail .details-overview camerabullet {\n  display: inline-block;\n}\n.device-detail .details-overview .value.id {\n  word-break: break-word;\n  font-family: monospace;\n  font-size: 0.9em;\n}\n.device-detail .details-overview .badge {\n  display: flex;\n  align-items: center;\n}\n.device-detail .details-overview .badge sitebadge {\n  margin-left: 5px;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi9hcHAva2VyYmVyb3Mubmcvc3JjL3Njc3MvX2FwcC52YXJpYWJsZXMuc2NzcyIsInNyYy9hcHAvaG9tZS9kYXRhc2V0cy9wYWdlcy9kYXRhc2V0LWRldGFpbC9kYXRhc2V0LWRldGFpbC5jb21wb25lbnQuc2NzcyIsIi9hcHAva2VyYmVyb3Mubmcvc3JjL2FwcC9ob21lL2RhdGFzZXRzL3BhZ2VzL2RhdGFzZXQtZGV0YWlsL2RhdGFzZXQtZGV0YWlsLmNvbXBvbmVudC5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUdBOzs7Q0FBQTtBQU1BOzs7OztDQUFBO0FBNkNBOzs7O0NBQUE7QUFTQTs7O0NBQUE7QUEyQkE7RUFHRTs7OztHQUFBO0VBT0EsY0FBQTtFQUNBLHdCQUFBO0VBQ0EsZ0NBQUE7RUFDQSwrQkFBQTtFQUNBLDJDQUFBO0VBQ0EsdUJBQUE7RUFDQSxzQkFBQTtFQUNBLDhCQUFBO0VBQ0EsNkJBQUE7RUFFQSxnQ0FBQTtFQUNBLCtCQUFBO0VBQ0EsdUNBQUE7RUFDQSxzQ0FBQTtFQUNBLDJCQUFBO0VBQ0EsMEJBQUE7RUFDQSxrQ0FBQTtFQUNBLGlDQUFBO0VBRUEsNEJBQUE7RUFDQSwyQkFBQTtFQUNBLG1DQUFBO0VBQ0Esa0NBQUE7RUFFQSx1QkFBQTtFQUNBLHNCQUFBO0VBQ0EsNkJBQUE7RUFDQSw0QkFBQTtFQUNBLDZCQUFBO0VBQ0EsNEJBQUE7RUFDQSw2QkFBQTtFQUVBLHdCQUFBO0VBQ0EsdUJBQUE7RUFDQSw2QkFBQTtFQUNBLDRCQUFBO0VBQ0EsMkNBQUE7RUFFQSwwQkFBQTtFQUNBLHlCQUFBO0VBQ0EsaUNBQUE7RUFDQSxnQ0FBQTtFQUNBLDZCQUFBO0VBQ0Esb0NBQUE7RUFDQSw0QkFBQTtFQUNBLG9DQUFBO0VBQ0EsbUNBQUE7RUFDQSw0QkFBQTtFQUNBLDJCQUFBO0VBQ0EseUJBQUE7RUFDQSxnQ0FBQTtFQUNBLCtCQUFBO0VBQ0Esd0JBQUE7RUFDQSwwQkFBQTtFQUNBLGlDQUFBO0VBQ0EsZ0NBQUE7RUFDQSx5QkFBQTtFQUVBLHFCQUFBO0VBQ0Esb0JBQUE7RUFDQSwyQkFBQTtFQUNBLDBCQUFBO0VBQ0EsNEJBQUE7RUFDQSwyQkFBQTtFQUNBLGlDQUFBO0VBRUEsd0ZBQUE7RUFDQSw0RUFBQTtFQUVBLDJGQUFBO0VBRUEsdUNBQUE7RUFDQSxzQ0FBQTtFQUNBLG9DQUFBO0VBQ0EscUNBQUE7RUFFQSwrQkFBQTtFQUVBLGtCQUFBO0VBRUEsc0NBQUE7RUFDQSx1Q0FBQTtFQUNBLCtDQUFBO0VBQ0EsNENBQUE7RUFDQSx5Q0FBQTtFQUNBLDZDQUFBO0VBQ0Esc0RBQUE7RUFtQ0EsYUFBQTtFQUVBLDJCQUFBO0VBUUEsbUJBQUE7QUNoSUY7QURzRkU7RUFDRSx1QkFBQTtFQUNBLHNCQUFBO0VBQ0EsZ0NBQUE7RUFDQSwrQkFBQTtFQUNBLHVCQUFBO0VBQ0Esc0JBQUE7RUFDQSw4QkFBQTtFQUNBLDZCQUFBO0VBRUEsK0VBQUE7RUFDQSxzRkFBQTtBQ3JGSjtBRHdGRTtFQUNFLG9CQUFBO0VBQ0EsbUJBQUE7RUFDQSw0QkFBQTtFQUNBLDJCQUFBO0VBQ0EsdUJBQUE7RUFDQSxzQkFBQTtFQUNBLDhCQUFBO0VBQ0EsNkJBQUE7RUFFQSwrRUFBQTtFQUNBLHNGQUFBO0FDdkZKO0FENUZJO0VBdURKO0lBdUlJLDJCQUFBO0VDOUZGO0FBQ0Y7QUQzRkk7RUFpREo7SUEwSUksMkJBQUE7RUM1RkY7QUFDRjtBRG9HQTtFQUNFLHVCQUFBO0VBQ0Esc0JBQUE7RUFDQSw2QkFBQTtFQUNBLDRCQUFBO0VBQ0EsNkJBQUE7RUFDQSw0QkFBQTtFQUNBLCtCQUFBO0VBRUEsdUJBQUE7RUFDQSxzQkFBQTtFQUNBLDZCQUFBO0VBQ0EsNEJBQUE7RUFDQSwwQ0FBQTtFQUVBLHFCQUFBO0VBQ0Esb0JBQUE7RUFDQSwyQkFBQTtFQUNBLDBCQUFBO0VBQ0EsMkJBQUE7RUFDQSwwQkFBQTtFQUNBLG1DQUFBO0VBRUEsd0JBQUE7QUNwR0Y7QUR3R0E7RUFDRSwrRUFBQTtBQ3JHRjtBRDBHQTs7O0NBQUE7QUUxUUU7RUFDRSxXQUFBO0FEdUtKO0FDbEtJO0VBQ0UsY0FBQTtFQUNBLDhDQUFBO0FEb0tOO0FDaEtFO0VBQ0UsYUFBQTtBRGtLSjtBQy9KRTtFQUNFLHdCQUFBO0VBQ0EscUNBQUE7QURpS0o7QUM5SkU7RUFDRSx3QkFBQTtFQUNBLDhCQUFBO0FEZ0tKO0FDN0pFO0VBQ0Usa0JBQUE7RUFDQSxnQkFBQTtFQUNBLGVBQUE7RUFDQSxzQkFBQTtBRCtKSjtBQzVKRTtFQUNFLGlCQUFBO0VBQ0EsZ0JBQUE7RUFDQSw0QkFBQTtFQUNBLDJCQUFBO0VBQ0EseUJBQUE7RUFDQSxjQUFBO0VBQ0EsZUFBQTtFQUNBLHNCQUFBO0FEOEpKO0FDM0pJO0VBQ0Usd0JBQUE7RUFDQSxxQkFBQTtBRDZKTjtBQzVKTTtFQUFVLGtCQUFBO0FEK0poQjtBQzNKRTtFQUNFLFdBQUE7QUQ2Sko7QUMxSkU7RUFDRSxpQ0FBQTtFQUNBLDRCQUFBO0VBQ0EsZ0JBQUE7RUFDQSxnQkFBQTtFQUNBLHNCQUFBO0FENEpKO0FDMUpJO0VBQ0Usd0JBQUE7RUFDQSxxQkFBQTtBRDRKTjtBQzNKTTtFQUFVLGtCQUFBO0FEOEpoQjtBQ3hKSTtFQUNFLGFBQUE7QUQwSk47QUQxTEk7RUUrQkE7SUFFc0IsYUFBQTtFRDZKeEI7QUFDRjtBQzFKRTtFQUNFLGNBQUE7RUFDQSxlQUFBO0VBQ0EsZ0JBQUE7QUQ0Sko7QUQxTUk7RUVzREk7SUFDc0IsZUFBQTtFRHVKNUI7QUFDRjtBQ25KSTtFQUNFLG9CQUFBO0FEcUpOO0FDcEpNO0VBQ0Usa0JBQUE7RUFDQSx3QkFBQTtBRHNKUjtBQ3BKTTtFQUFPLHdCQUFBO0FEdUpiO0FDcEpJO0VBQ0UscUJBQUE7QURzSk47QUNqSk07RUFDRSxzQkFBQTtFQUNBLHNCQUFBO0VBQ0EsZ0JBQUE7QURtSlI7QUMvSUk7RUFDRSxhQUFBO0VBQ0EsbUJBQUE7QURpSk47QUMvSU07RUFDRSxnQkFBQTtBRGlKUiIsImZpbGUiOiJzcmMvYXBwL2hvbWUvZGF0YXNldHMvcGFnZXMvZGF0YXNldC1kZXRhaWwvZGF0YXNldC1kZXRhaWwuY29tcG9uZW50LnNjc3MiLCJzb3VyY2VzQ29udGVudCI6WyJcbi8vID09PT09PT09PT0gRlVOQ1RJT05TICYgTUlYSU5TID09PT09PT09PT0gLy9cblxuLypcbiAgT3ZlcnJpZGUgU0FTUycgaGFuZGxpbmcgb2YgSFNMKGEpIGNvbG9yIGZ1bmN0aW9ucywgZG9uJ3QgdG91Y2ggaXQgYW5kIGxldCBDU1MgaGFuZGxlIGl0IGl0c2VsZi5cbiAgVGhpcyB3aWxsIGVuYWJsZSB0aGUgdHJpY2sgd2l0aCB2YXJpYWJsZSBhbHBoYSBjaGFubmVscyBmb3IgQ1NTIGNvbG9yIHZhcmlhYmxlcyAoc2VlIGJlbG93KS5cbiovXG5AZnVuY3Rpb24gaHNsYSgkYXJncy4uLikgeyBAcmV0dXJuICN7J2hzbGEoI3skYXJnc30pJ307IH1cblxuLypcbiAgRnVuY3Rpb24gZm9yIGRlZmluaW5nIChub3Qgb25seSkgdmVydGljYWwgcmh5dGhtIGJ5IG11bHRpcGxpZXMgb2YgMTJweFxuICAgIEV4YW1wbGVzOlxuICAgIHdpZHRoOiBzaXplKDIpOyAoZXF1YWxzIHRvIFwid2lkdGg6IDI0cHg7XCIpXG4gICAgbGluZS1oZWlnaHQ6IHNpemUoMyk7IChlcXVhbHMgdG8gXCJsaW5lLWhlaWdodDogMzZweDtcIilcbiovXG5AZnVuY3Rpb24gc2l6ZSgkbXVsdGlwbGllcikge1xuICBAcmV0dXJuICRtdWx0aXBsaWVyICogMTJweDtcbn1cblxuLy8gQnVsbWEgYnJlYWtwb2ludHNcbiRnYXA6IDMycHg7XG4kbW9iaWxlOiA0ODBweDtcbiR0YWJsZXQ6IDc2OXB4O1xuJGRlc2t0b3A6XHQ5NjBweCArICgyICogJGdhcCk7XG4kd2lkZXNjcmVlbjpcdDExNTJweCArICgyICogJGdhcCk7XG4kZnVsbGhkOiAxMzQ0cHggKyAoMiAqICRnYXApO1xuJHN1cGVyd2lkZTogMTkyMHB4ICsgKDIgKiAkZ2FwKTtcbiR1bHRyYXdpZGU6IDI0MDBweCArICgyICogJGdhcCk7XG5cbi8vIFJlc3BvbnNpdmUgbWl4aW4gKEJ1bG1hJ3MpXG5AbWl4aW4gYnJlYWsoJG1lZGlhKSB7XG4gIEBpZiAkbWVkaWEgPT0gbSB7XG4gICAgQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAkbW9iaWxlKSB7IEBjb250ZW50OyB9XG4gIH1cbiAgQGVsc2UgaWYgJG1lZGlhID09IHQge1xuICAgIEBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogJHRhYmxldCkgeyBAY29udGVudDsgfVxuICB9XG4gIEBlbHNlIGlmICRtZWRpYSA9PSBkIHtcbiAgICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICRkZXNrdG9wKSB7IEBjb250ZW50OyB9XG4gIH1cbiAgQGVsc2UgaWYgJG1lZGlhID09IHcge1xuICAgIEBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogJHdpZGVzY3JlZW4pIHsgQGNvbnRlbnQ7IH1cbiAgfVxuICBAZWxzZSBpZiAkbWVkaWEgPT0gZiB7XG4gICAgQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAkZnVsbGhkKSB7IEBjb250ZW50OyB9XG4gIH1cbiAgQGVsc2UgaWYgJG1lZGlhID09IHMge1xuICAgIEBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogJHN1cGVyd2lkZSkgeyBAY29udGVudDsgfVxuICB9XG4gIEBlbHNlIGlmICRtZWRpYSA9PSB1IHtcbiAgICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICR1bHRyYXdpZGUpIHsgQGNvbnRlbnQ7IH1cbiAgfVxufVxuXG4vKlxuICBSZXNwb25zaXZpdHkgbWl4aW4gZm9yIGN1c3RvbSBtaW4td2lkdGggc3R5bGVzXG4gICAgRXhhbXBsZXM6XG4gICAgQGluY2x1ZGUgYnJlYWstZnJvbSg0NTBweCkgeyAuLi4gfVxuKi9cbkBtaXhpbiBicmVhay1mcm9tKCRzaXplKSB7XG4gIEBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogJHNpemUpIHsgQGNvbnRlbnQ7IH1cbn1cblxuLypcbiAgU2hhcmVkIGxvYWRpbmcgc2hpbW1lci5cbiAgS2VlcCBzaXplL3JhZGl1cy9iYWNrZ3JvdW5kLWNvbG9yIGluIGNvbXBvbmVudHMgc28gdGhleSBjYW4gb3ZlcnJpZGUgcGVyLXVzZS5cbiovXG5AbWl4aW4gbG9hZGluZy1zaGltbWVyKFxuICAkZHVyYXRpb246IDJzLFxuICAkdGltaW5nOiBlYXNlLWluLW91dCxcbiAgJGFuZ2xlOiA5MGRlZyxcbiAgJHN0YXJ0OiBoc2xhKHZhcigtLWNhcmQtaHNsKSwgMC44MiksXG4gICRtaWRkbGU6IGhzbGEodmFyKC0tdGV4dC1saWdodC1oc2wpLCAwLjEyKSxcbiAgJGVuZDogaHNsYSh2YXIoLS1jYXJkLWhzbCksIDAuODIpLFxuICAkYmFja2dyb3VuZC1zaXplOiAyMDAlIDEwMCVcbikge1xuICBiYWNrZ3JvdW5kLWltYWdlOiBsaW5lYXItZ3JhZGllbnQoXG4gICAgJGFuZ2xlLFxuICAgICRzdGFydCAwJSxcbiAgICAkbWlkZGxlIDUwJSxcbiAgICAkZW5kIDEwMCVcbiAgKTtcbiAgYmFja2dyb3VuZC1zaXplOiAkYmFja2dyb3VuZC1zaXplO1xuICBhbmltYXRpb246IGxvYWRpbmctYW5pbWF0aW9uICRkdXJhdGlvbiAkdGltaW5nIGluZmluaXRlO1xuICB3aWxsLWNoYW5nZTogYmFja2dyb3VuZC1wb3NpdGlvbjtcbn1cblxuXG4vLyA9PT09PT09PT09IFZBUklBQkxFUyA9PT09PT09PT09IC8vXG5cbjpyb290IHtcblxuICAvLyAtLS0tLS0tLS0tIENPTE9SUyAtLS0tLS0tLS0tIC8vXG4gIC8qXG4gICAgVXNhZ2U6XG4gICAgLSByZWd1bGFyIGNvbG9yczogXCJjb2xvcjogdmFyKC0taHViKTtcIlxuICAgIC0gdHJhbnNwYXJlbnQgY29sb3JzOiBcImNvbG9yOiBoc2xhKHZhcigtLWh1Yi1oc2wpLCAwLjMpO1wiIChtaW5kIHRoZSBcIi1oc2xcIiBzdWZmaXggaW4gdmFyaWFibGUpXG4gICovXG5cbiAgLy8gSFVCXG4gIC0taHViOiAjODQ1NjlmO1xuICAtLWh1Yi1oc2w6IDI3OCwgMzAlLCA0OCU7XG4gIC0taHViLWRhcmtlcjogaHNsKDI3OCwgMzQlLCAzMSUpO1xuICAtLWh1Yi1kYXJrZXItaHNsOiAyNzgsIDM0JSwgMzElO1xuICAtLWh1Yi10cmFuc3BhcmVudDogaHNsYSgyNzgsIDMwJSwgNDglLCAwLjUpO1xuICAtLW9zczogaHNsKDIsIDQ4JSwgMzklKTtcbiAgLS1vc3MtaHNsOiAyLCA0OCUsIDM5JTtcbiAgLS1vc3MtZGFya2VyOiBoc2woMiwgNTIlLCAyNSUpO1xuICAtLW9zcy1kYXJrZXItaHNsOiAyLCA1MiUsIDI1JTtcblxuICAtLWVudGVycHJpc2U6IGhzbCgxNjIsIDI0JSwgMzglKTtcbiAgLS1lbnRlcnByaXNlLWhzbDogMTYyLCAyNCUsIDM4JTtcbiAgLS1lbnRlcnByaXNlLWRhcmtlcjogaHNsKDE2MiwgMjYlLCAyNiUpO1xuICAtLWVudGVycHJpc2UtZGFya2VyLWhzbDogMTYyLCAyNiUsIDI2JTtcbiAgLS12YXVsdDogaHNsKDIyOSwgMjUlLCA0NSUpO1xuICAtLXZhdWx0LWhzbDogMjI5LCAyNSUsIDQ1JTtcbiAgLS12YXVsdC1kYXJrZXI6IGhzbCgyMzAsIDI4JSwgMzElKTtcbiAgLS12YXVsdC1kYXJrZXItaHNsOiAyMzAsIDI4JSwgMzElO1xuXG4gIC0tc2Vjb25kYXJ5OiBoc2woMCwgMyUsIDQxJSk7XG4gIC0tc2Vjb25kYXJ5LWhzbDogMCwgMyUsIDQxJTtcbiAgLS1zZWNvbmRhcnktZGFya2VyOiBoc2woMCwgMyUsIDQ4JSk7XG4gIC0tc2Vjb25kYXJ5LWRhcmtlci1oc2w6IDAsIDMlLCA0OCU7XG5cbiAgLS10ZXh0OiBoc2woMCwgMyUsIDE1JSk7XG4gIC0tdGV4dC1oc2w6IDAsIDMlLCAxNSU7XG4gIC0tdGV4dC1tdXRlZDogaHNsKDAsIDMlLCA0MSUpO1xuICAtLXRleHQtbXV0ZWQtaHNsOiAwLCAzJSwgNDElO1xuICAtLXRleHQtbGlnaHQ6IGhzbCgwLCA1JSwgNjMlKTtcbiAgLS10ZXh0LWxpZ2h0LWhzbDogMCwgNSUsIDYzJTtcbiAgLS10ZXh0LWRhcmtlcjogaHNsKDAsIDMlLCAwJSk7XG5cbiAgLS1jYXJkOiBoc2woMCwgMCUsIDEwMCUpO1xuICAtLWNhcmQtaHNsOiAwLCAwJSwgMTAwJTtcbiAgLS1jYXJkLW11dGVkOiBoc2woMCwgMCUsIDk4JSk7XG4gIC0tY2FyZC1tdXRlZC1oc2w6IDAsIDAlLCA5OCU7XG4gIC0tY2FyZC10cmFuc3BhcmVudDogaHNsYSgwLCAwJSwgMTAwJSwgMC45MSk7XG5cbiAgLS1pbmZvOiBoc2woMjA1LCA3NCUsIDUzJSk7XG4gIC0taW5mby1oc2w6IDIwNSwgNzQlLCA1MyU7XG4gIC0taW5mby1kYXJrZXI6IGhzbCgyMDUsIDcxJSwgNDElKTtcbiAgLS1pbmZvLWRhcmtlci1oc2w6IDIwNSwgNzElLCA0MSU7XG4gIC0tc3VjY2VzczogaHNsKDEzMSwgMzElLCA1MiUpO1xuICAtLXN1Y2Nlc3MtbGlnaHQ6IGhzbCgxMzEsIDEwMCUsIDkwJSk7XG4gIC0tc3VjY2Vzcy1oc2w6IDEzMSwgMzElLCA1MiU7XG4gIC0tc3VjY2Vzcy1kYXJrZXI6IGhzbCgxMzAsIDM1JSwgMzklKTtcbiAgLS1zdWNjZXNzLWRhcmtlci1oc2w6IDEzMCwgMzUlLCAzOSU7XG4gIC0td2FybmluZzogaHNsKDQ3LCA4NiUsIDQ3JSk7XG4gIC0td2FybmluZy1oc2w6IDQ3LCA4NiUsIDQ3JTtcbiAgLS1hbGVydDogaHNsKDIsIDU4JSwgNDglKTtcbiAgLS1hbGVydC1kYXJrZXI6IGhzbCgyLCA2MyUsIDM2JSk7XG4gIC0tYWxlcnQtZGFya2VyLWhzbDogMiwgNjMlLCAzNiU7XG4gIC0tYWxlcnQtaHNsOiAyLCA1OCUsIDQ4JTtcbiAgLS1nb2xkOiBoc2woNTEsIDEwMCUsIDQ4JSk7XG4gIC0tZ29sZC1kYXJrZXI6IGhzbCg1MSwgMTAwJSwgMzYlKTtcbiAgLS1nb2xkLWRhcmtlci1oc2w6IDUxLCAxMDAlLCAzNiU7XG4gIC0tZ29sZC1oc2w6IDUxLCAxMDAlLCA0OCU7XG5cbiAgLS1iZzogaHNsKDAsIDUlLCA5MyUpO1xuICAtLWJnLWhzbDogMCwgNSUsIDkzJTtcbiAgLS1iZy1tdXRlZDogaHNsKDAsIDQlLCA4OSUpO1xuICAtLWJnLW11dGVkLWhzbDogMCwgNCUsIDg5JTtcbiAgLS1iZy13aGl0ZTogaHNsKDAsIDAlLCAxMDAlKTtcbiAgLS1iZy13aGl0ZS1oc2w6IDAsIDAlLCAxMDAlO1xuICAtLWJnLWFjdGl2ZTogaHNsYSgwLCAwJSwgMCUsIDAuMSk7XG5cbiAgLS11cHBlci1ncmFkaWVudDogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCAjYjI1NWI0IDU4LjMzJSwgdmFyKC0tb3NzKSAxMDAlKTtcbiAgLS11cHBlci1ncmFkaWVudC1tb2JpbGU6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgI2IyNTViNCAxMDAlKTtcblxuICAtLWJvcmRlci1ncmFkaWVudDogbGluZWFyLWdyYWRpZW50KDkwZGVnLCBoc2xhKDI3OCwgMzAlLCA0OCUsIDEpIDAlLCByZ2IoMjQxLCA0OCwgNDEpIDEwMCUpO1xuXG4gIC0tZGV2aWNlLWFjdGl2ZTogaHNsYSgxMzEsIDMxJSwgNTIlLCAxKTtcbiAgLS1kZXZpY2UtaW5hY3RpdmU6IGhzbGEoMCwgMyUsIDQxJSwgMSk7XG4gIC0tZGV2aWNlLWlkbGU6IGhzbGEoNDcsIDg2JSwgNDclLCAxKTtcbiAgLS1kZXZpY2UtbW90aW9uOiBoc2xhKDIsIDU4JSwgNDglLCAxKTtcblxuICAtLW1hcmtlcjogaHNsYSg0NywgODYlLCA0NyUsIDEpO1xuXG4gIC0tbGluazogdmFyKC0taHViKTtcblxuICAtLW1lZGlhLWNvbnRyb2xzOiBoc2xhKDAsIDAlLCAxMDAlLCAxKTtcbiAgLS1tZWRpYS1jb250cm9scy1iZzogaHNsYSgwLCAwJSwgMCUsIDEpO1xuICAtLW1lZGlhLWNvbnRyb2xzLWJnLWxpZ2h0OiBoc2xhKDAsIDAlLCAwJSwgMC43KTtcbiAgLS1tZWRpYS1iYXItcHJvZ3Jlc3M6IGhzbGEoMCwgMCUsIDEwMCUsIDAuNSk7XG4gIC0tbWVkaWEtYmFyLWhvdmVyOiBoc2xhKDAsIDAlLCAxMDAlLCAwLjgpO1xuICAtLW1lZGlhLWJhci1kZXRlY3Rpb246IGhzbGEoMjc4LCAzMCUsIDQ4JSwgMSk7XG4gIC0tbWVkaWEtYmFyLWRldGVjdGlvbi1oaWdobGlnaHQ6IGhzbGEoNDcsIDg2JSwgNDclLCAxKTtcblxuICAvLyBHQU1FMlJFRUxcbiAgLmdhbWUycmVlbCB7XG4gICAgLS1odWI6IGhzbCg0OSAxMDAlIDUwJSk7XG4gICAgLS1odWItaHNsOiA0OSAxMDAlIDUwJTtcbiAgICAtLWh1Yi1kYXJrZXI6IGhzbCg0OSwgMTAwJSwgNDAlKTtcbiAgICAtLWh1Yi1kYXJrZXItaHNsOiA0OSwgMTAwJSwgNDAlO1xuICAgIC0tb3NzOiBoc2woMiwgNDglLCAzOSUpO1xuICAgIC0tb3NzLWhzbDogMiwgNDglLCAzOSU7XG4gICAgLS1vc3MtZGFya2VyOiBoc2woMiwgNTIlLCAyNSUpO1xuICAgIC0tb3NzLWRhcmtlci1oc2w6IDIsIDUyJSwgMjUlO1xuXG4gICAgLS11cHBlci1ncmFkaWVudDogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCB2YXIoLS1odWItZGFya2VyKSAxMDAlKTtcbiAgICAtLXVwcGVyLWdyYWRpZW50LW1vYmlsZTogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCB2YXIoLS1odWItZGFya2VyKSAxMDAlKTtcbiAgfVxuXG4gIC53ZGMge1xuICAgIC0taHViOiBoc2woMCAwJSA1MCUpO1xuICAgIC0taHViLWhzbDogMCAwJSA1MCU7XG4gICAgLS1odWItZGFya2VyOiBoc2woMCwgMCUsIDAlKTtcbiAgICAtLWh1Yi1kYXJrZXItaHNsOiAwLCAwJSwgMCU7XG4gICAgLS1vc3M6IGhzbCgyLCA0OCUsIDM5JSk7XG4gICAgLS1vc3MtaHNsOiAyLCA0OCUsIDM5JTtcbiAgICAtLW9zcy1kYXJrZXI6IGhzbCgyLCA1MiUsIDI1JSk7XG4gICAgLS1vc3MtZGFya2VyLWhzbDogMiwgNTIlLCAyNSU7XG5cbiAgICAtLXVwcGVyLWdyYWRpZW50OiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsIHZhcigtLWh1Yi1kYXJrZXIpIDEwMCUpO1xuICAgIC0tdXBwZXItZ3JhZGllbnQtbW9iaWxlOiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsIHZhcigtLWh1Yi1kYXJrZXIpIDEwMCUpO1xuICB9XG5cblxuXG4gIC8vIC0tLS0tLS0tLS0gVUkgLS0tLS0tLS0tLSAvL1xuXG4gIC0tcmFkaXVzOiA0cHg7XG5cbiAgLS1tYWluLWNvbnRlbnQtZ3V0dGVyOiAyNHB4OyAvLyBtYXJnaW5zIGJldHdlZW4gbWFpbiBjb250ZW50IGFuZCBzaWRlYmFyL3ZpZXdwb3J0XG4gIEBpbmNsdWRlIGJyZWFrKHQpIHtcbiAgICAtLW1haW4tY29udGVudC1ndXR0ZXI6IDM2cHg7XG4gIH1cbiAgQGluY2x1ZGUgYnJlYWsodykge1xuICAgIC0tbWFpbi1jb250ZW50LWd1dHRlcjogNDhweDtcbiAgfVxuXG4gIC0tZ3JpZC1jb2x1bW5zOiAxZnI7XG5cbn1cblxuLy8gPT09PT09PT09PSBEQVJLIFRIRU1FID09PT09PT09PT0gLy9cblxuYm9keS5kYXJrLXRoZW1lIHtcbiAgLS10ZXh0OiBoc2woMCwgMCUsIDkwJSk7XG4gIC0tdGV4dC1oc2w6IDAsIDAlLCA5MCU7XG4gIC0tdGV4dC1tdXRlZDogaHNsKDAsIDAlLCA3MCUpO1xuICAtLXRleHQtbXV0ZWQtaHNsOiAwLCAwJSwgNzAlO1xuICAtLXRleHQtbGlnaHQ6IGhzbCgwLCAwJSwgNTUlKTtcbiAgLS10ZXh0LWxpZ2h0LWhzbDogMCwgMCUsIDU1JTtcbiAgLS10ZXh0LWRhcmtlcjogaHNsKDAsIDAlLCAxMDAlKTtcblxuICAtLWNhcmQ6IGhzbCgwLCAwJSwgMTglKTtcbiAgLS1jYXJkLWhzbDogMCwgMCUsIDE4JTtcbiAgLS1jYXJkLW11dGVkOiBoc2woMCwgMCUsIDE1JSk7XG4gIC0tY2FyZC1tdXRlZC1oc2w6IDAsIDAlLCAxNSU7XG4gIC0tY2FyZC10cmFuc3BhcmVudDogaHNsYSgwLCAwJSwgMTglLCAwLjkxKTtcblxuICAtLWJnOiBoc2woMCwgMCUsIDEwJSk7XG4gIC0tYmctaHNsOiAwLCAwJSwgMTAlO1xuICAtLWJnLW11dGVkOiBoc2woMCwgMCUsIDIwJSk7XG4gIC0tYmctbXV0ZWQtaHNsOiAwLCAwJSwgMjAlO1xuICAtLWJnLXdoaXRlOiBoc2woMCwgMCUsIDE1JSk7XG4gIC0tYmctd2hpdGUtaHNsOiAwLCAwJSwgMTUlO1xuICAtLWJnLWFjdGl2ZTogaHNsYSgwLCAwJSwgMTAwJSwgMC4xKTtcblxuICAtLWxpbms6IGhzbCgwLCAwJSwgMTAwJSk7XG59XG5cbi8vIFRoZW1lIHRyYW5zaXRpb24gZm9yIHNtb290aCBkYXJrIG1vZGUgc3dpdGNoaW5nXG5ib2R5LCAuc2lkZWJhci1wYW5lbCwgLmJsb2NrLCAuY2FyZCwgbmF2LCBoZWFkZXIsIC5tYXQtY2FyZCwgLm1hdC1kaWFsb2ctY29udGFpbmVyIHtcbiAgdHJhbnNpdGlvbjogYmFja2dyb3VuZC1jb2xvciAwLjNzIGVhc2UsIGNvbG9yIDAuM3MgZWFzZSwgYm9yZGVyLWNvbG9yIDAuM3MgZWFzZTtcbn1cblxuXG4vLyA9PT09PT09PT09IFBMQUNFSE9MREVSUyA9PT09PT09PT09IC8vXG4vKlxuICBVc2FnZTpcbiAgQGV4dGVuZCAlYm94LXNoYWRvdztcbiovXG5cbiVjYXJkLWhlYWRlci1zaGFkb3cge1xuICBib3gtc2hhZG93OiAwIDFweCAxcHggcmdiYSgwLCAwLCAwLCAwLjA3KTtcbn1cblxuJWNhcmQtZm9vdGVyLXNoYWRvdyB7XG4gIGJveC1zaGFkb3c6IDAgLTFweCAxcHggcmdiYSgwLCAwLCAwLCAwLjA3KTtcbn1cblxuJWJveC1zaGFkb3cge1xuICBib3gtc2hhZG93OiAwcHggNHB4IDRweCByZ2JhKDAsIDAsIDAsIDAuMDMpO1xufVxuXG4lYm94LXNoYWRvdy1iaWdnZXIge1xuICBib3gtc2hhZG93OiAwcHggNHB4IDM0cHggcmdiYSgwLCAwLCAwLCAwLjA0KSwgMHB4IDNweCA0cHggcmdiYSgwLCAwLCAwLCAwLjEpO1xufVxuXG4lbW9kYWwtc2hhZG93IHtcbiAgYm94LXNoYWRvdzogMHB4IDRweCAzNHB4IHJnYmEoMCwgMCwgMCwgMC4yNCksIDBweCAzcHggNHB4IHJnYmEoMCwgMCwgMCwgMC4yKTtcbn1cblxuJXRmeCB7XG4gIHRyYW5zaXRpb246IGFsbCAwLjFzO1xufVxuXG4ldGV4dC1lbGxpcHNpcyB7XG4gIG92ZXJmbG93OiBoaWRkZW47XG4gIHRleHQtb3ZlcmZsb3c6IGVsbGlwc2lzO1xuICB3aGl0ZS1zcGFjZTogbm93cmFwO1xufVxuXG4vLyBNaXhpbiBmb3IgY29tbW9uIGZsZXggc3R5bGVzXG5AbWl4aW4gZmxleC1zcGFjZSB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGp1c3RpZnktY29udGVudDogc3BhY2UtYmV0d2Vlbjtcbn1cblxuQG1peGluIGZsZXgtY2VudGVyIHtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG59XG5cbi8vIE1peGluIGZvciBidXR0b24gc3R5bGVzXG5AbWl4aW4gYnV0dG9uLXN0eWxlcygkYmctY29sb3IsICRib3JkZXItY29sb3IpIHtcbiAgcGFkZGluZzogc2l6ZSgwLjI1KSBzaXplKDEpO1xuICBib3gtc2l6aW5nOiBib3JkZXItYm94O1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAkYmctY29sb3I7XG4gIGNvbG9yOiB2YXIoLS1jYXJkKTtcbiAgYm9yZGVyLXJhZGl1czogdmFyKC0tcmFkaXVzKTtcbiAgYm9yZGVyLWJvdHRvbTogMnB4IHNvbGlkICRib3JkZXItY29sb3I7XG4gIHRyYW5zaXRpb246IGJhY2tncm91bmQtY29sb3IgMC4zcztcbiAgY3Vyc29yOiBwb2ludGVyO1xufVxuXG4vLyBNaXhpbiBmb3IgaWNvbiBzdHlsZXNcbkBtaXhpbiBpY29uLXN0eWxlcyB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGp1c3RpZnktY29udGVudDogY2VudGVyO1xuICBoZWlnaHQ6IHNpemUoMSk7XG4gIHdpZHRoOiBzaXplKDEpO1xufVxuXG4vLyBNaXhpbiBmb3IgaG92ZXIgc3R5bGVzXG5AbWl4aW4gaG92ZXItc3R5bGVzKCRiZy1jb2xvcikge1xuICAmOmhvdmVyIHtcbiAgICBib3JkZXI6IDA7XG4gICAgYmFja2dyb3VuZC1jb2xvcjogJGJnLWNvbG9yO1xuICB9XG59XG5cbkBtaXhpbiBlZGl0LWJ1dHRvbntcbiAgY29sb3I6IHZhcigtLWh1Yik7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGp1c3RpZnktY29udGVudDogY2VudGVyO1xuICBTdmdJY29ue1xuICAgIGN1cnNvcjogcG9pbnRlcjtcbiAgICBoZWlnaHQ6IHNpemUoMS4yNSk7XG4gICAgd2lkdGg6IHNpemUoMS4yNSk7XG4gICAgJjpob3ZlciwgJi4tLWFjdGl2ZXtcbiAgICAgIGNvbG9yOiB2YXIoLS1odWItZGFya2VyKTtcbiAgICB9XG4gIH1cbn1cbiIsIi8qXG4gIE92ZXJyaWRlIFNBU1MnIGhhbmRsaW5nIG9mIEhTTChhKSBjb2xvciBmdW5jdGlvbnMsIGRvbid0IHRvdWNoIGl0IGFuZCBsZXQgQ1NTIGhhbmRsZSBpdCBpdHNlbGYuXG4gIFRoaXMgd2lsbCBlbmFibGUgdGhlIHRyaWNrIHdpdGggdmFyaWFibGUgYWxwaGEgY2hhbm5lbHMgZm9yIENTUyBjb2xvciB2YXJpYWJsZXMgKHNlZSBiZWxvdykuXG4qL1xuLypcbiAgRnVuY3Rpb24gZm9yIGRlZmluaW5nIChub3Qgb25seSkgdmVydGljYWwgcmh5dGhtIGJ5IG11bHRpcGxpZXMgb2YgMTJweFxuICAgIEV4YW1wbGVzOlxuICAgIHdpZHRoOiBzaXplKDIpOyAoZXF1YWxzIHRvIFwid2lkdGg6IDI0cHg7XCIpXG4gICAgbGluZS1oZWlnaHQ6IHNpemUoMyk7IChlcXVhbHMgdG8gXCJsaW5lLWhlaWdodDogMzZweDtcIilcbiovXG4vKlxuICBSZXNwb25zaXZpdHkgbWl4aW4gZm9yIGN1c3RvbSBtaW4td2lkdGggc3R5bGVzXG4gICAgRXhhbXBsZXM6XG4gICAgQGluY2x1ZGUgYnJlYWstZnJvbSg0NTBweCkgeyAuLi4gfVxuKi9cbi8qXG4gIFNoYXJlZCBsb2FkaW5nIHNoaW1tZXIuXG4gIEtlZXAgc2l6ZS9yYWRpdXMvYmFja2dyb3VuZC1jb2xvciBpbiBjb21wb25lbnRzIHNvIHRoZXkgY2FuIG92ZXJyaWRlIHBlci11c2UuXG4qL1xuOnJvb3Qge1xuICAvKlxuICAgIFVzYWdlOlxuICAgIC0gcmVndWxhciBjb2xvcnM6IFwiY29sb3I6IHZhcigtLWh1Yik7XCJcbiAgICAtIHRyYW5zcGFyZW50IGNvbG9yczogXCJjb2xvcjogaHNsYSh2YXIoLS1odWItaHNsKSwgMC4zKTtcIiAobWluZCB0aGUgXCItaHNsXCIgc3VmZml4IGluIHZhcmlhYmxlKVxuICAqL1xuICAtLWh1YjogIzg0NTY5ZjtcbiAgLS1odWItaHNsOiAyNzgsIDMwJSwgNDglO1xuICAtLWh1Yi1kYXJrZXI6IGhzbCgyNzgsIDM0JSwgMzElKTtcbiAgLS1odWItZGFya2VyLWhzbDogMjc4LCAzNCUsIDMxJTtcbiAgLS1odWItdHJhbnNwYXJlbnQ6IGhzbGEoMjc4LCAzMCUsIDQ4JSwgMC41KTtcbiAgLS1vc3M6IGhzbCgyLCA0OCUsIDM5JSk7XG4gIC0tb3NzLWhzbDogMiwgNDglLCAzOSU7XG4gIC0tb3NzLWRhcmtlcjogaHNsKDIsIDUyJSwgMjUlKTtcbiAgLS1vc3MtZGFya2VyLWhzbDogMiwgNTIlLCAyNSU7XG4gIC0tZW50ZXJwcmlzZTogaHNsKDE2MiwgMjQlLCAzOCUpO1xuICAtLWVudGVycHJpc2UtaHNsOiAxNjIsIDI0JSwgMzglO1xuICAtLWVudGVycHJpc2UtZGFya2VyOiBoc2woMTYyLCAyNiUsIDI2JSk7XG4gIC0tZW50ZXJwcmlzZS1kYXJrZXItaHNsOiAxNjIsIDI2JSwgMjYlO1xuICAtLXZhdWx0OiBoc2woMjI5LCAyNSUsIDQ1JSk7XG4gIC0tdmF1bHQtaHNsOiAyMjksIDI1JSwgNDUlO1xuICAtLXZhdWx0LWRhcmtlcjogaHNsKDIzMCwgMjglLCAzMSUpO1xuICAtLXZhdWx0LWRhcmtlci1oc2w6IDIzMCwgMjglLCAzMSU7XG4gIC0tc2Vjb25kYXJ5OiBoc2woMCwgMyUsIDQxJSk7XG4gIC0tc2Vjb25kYXJ5LWhzbDogMCwgMyUsIDQxJTtcbiAgLS1zZWNvbmRhcnktZGFya2VyOiBoc2woMCwgMyUsIDQ4JSk7XG4gIC0tc2Vjb25kYXJ5LWRhcmtlci1oc2w6IDAsIDMlLCA0OCU7XG4gIC0tdGV4dDogaHNsKDAsIDMlLCAxNSUpO1xuICAtLXRleHQtaHNsOiAwLCAzJSwgMTUlO1xuICAtLXRleHQtbXV0ZWQ6IGhzbCgwLCAzJSwgNDElKTtcbiAgLS10ZXh0LW11dGVkLWhzbDogMCwgMyUsIDQxJTtcbiAgLS10ZXh0LWxpZ2h0OiBoc2woMCwgNSUsIDYzJSk7XG4gIC0tdGV4dC1saWdodC1oc2w6IDAsIDUlLCA2MyU7XG4gIC0tdGV4dC1kYXJrZXI6IGhzbCgwLCAzJSwgMCUpO1xuICAtLWNhcmQ6IGhzbCgwLCAwJSwgMTAwJSk7XG4gIC0tY2FyZC1oc2w6IDAsIDAlLCAxMDAlO1xuICAtLWNhcmQtbXV0ZWQ6IGhzbCgwLCAwJSwgOTglKTtcbiAgLS1jYXJkLW11dGVkLWhzbDogMCwgMCUsIDk4JTtcbiAgLS1jYXJkLXRyYW5zcGFyZW50OiBoc2xhKDAsIDAlLCAxMDAlLCAwLjkxKTtcbiAgLS1pbmZvOiBoc2woMjA1LCA3NCUsIDUzJSk7XG4gIC0taW5mby1oc2w6IDIwNSwgNzQlLCA1MyU7XG4gIC0taW5mby1kYXJrZXI6IGhzbCgyMDUsIDcxJSwgNDElKTtcbiAgLS1pbmZvLWRhcmtlci1oc2w6IDIwNSwgNzElLCA0MSU7XG4gIC0tc3VjY2VzczogaHNsKDEzMSwgMzElLCA1MiUpO1xuICAtLXN1Y2Nlc3MtbGlnaHQ6IGhzbCgxMzEsIDEwMCUsIDkwJSk7XG4gIC0tc3VjY2Vzcy1oc2w6IDEzMSwgMzElLCA1MiU7XG4gIC0tc3VjY2Vzcy1kYXJrZXI6IGhzbCgxMzAsIDM1JSwgMzklKTtcbiAgLS1zdWNjZXNzLWRhcmtlci1oc2w6IDEzMCwgMzUlLCAzOSU7XG4gIC0td2FybmluZzogaHNsKDQ3LCA4NiUsIDQ3JSk7XG4gIC0td2FybmluZy1oc2w6IDQ3LCA4NiUsIDQ3JTtcbiAgLS1hbGVydDogaHNsKDIsIDU4JSwgNDglKTtcbiAgLS1hbGVydC1kYXJrZXI6IGhzbCgyLCA2MyUsIDM2JSk7XG4gIC0tYWxlcnQtZGFya2VyLWhzbDogMiwgNjMlLCAzNiU7XG4gIC0tYWxlcnQtaHNsOiAyLCA1OCUsIDQ4JTtcbiAgLS1nb2xkOiBoc2woNTEsIDEwMCUsIDQ4JSk7XG4gIC0tZ29sZC1kYXJrZXI6IGhzbCg1MSwgMTAwJSwgMzYlKTtcbiAgLS1nb2xkLWRhcmtlci1oc2w6IDUxLCAxMDAlLCAzNiU7XG4gIC0tZ29sZC1oc2w6IDUxLCAxMDAlLCA0OCU7XG4gIC0tYmc6IGhzbCgwLCA1JSwgOTMlKTtcbiAgLS1iZy1oc2w6IDAsIDUlLCA5MyU7XG4gIC0tYmctbXV0ZWQ6IGhzbCgwLCA0JSwgODklKTtcbiAgLS1iZy1tdXRlZC1oc2w6IDAsIDQlLCA4OSU7XG4gIC0tYmctd2hpdGU6IGhzbCgwLCAwJSwgMTAwJSk7XG4gIC0tYmctd2hpdGUtaHNsOiAwLCAwJSwgMTAwJTtcbiAgLS1iZy1hY3RpdmU6IGhzbGEoMCwgMCUsIDAlLCAwLjEpO1xuICAtLXVwcGVyLWdyYWRpZW50OiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsICNiMjU1YjQgNTguMzMlLCB2YXIoLS1vc3MpIDEwMCUpO1xuICAtLXVwcGVyLWdyYWRpZW50LW1vYmlsZTogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCAjYjI1NWI0IDEwMCUpO1xuICAtLWJvcmRlci1ncmFkaWVudDogbGluZWFyLWdyYWRpZW50KDkwZGVnLCBoc2xhKDI3OCwgMzAlLCA0OCUsIDEpIDAlLCByZ2IoMjQxLCA0OCwgNDEpIDEwMCUpO1xuICAtLWRldmljZS1hY3RpdmU6IGhzbGEoMTMxLCAzMSUsIDUyJSwgMSk7XG4gIC0tZGV2aWNlLWluYWN0aXZlOiBoc2xhKDAsIDMlLCA0MSUsIDEpO1xuICAtLWRldmljZS1pZGxlOiBoc2xhKDQ3LCA4NiUsIDQ3JSwgMSk7XG4gIC0tZGV2aWNlLW1vdGlvbjogaHNsYSgyLCA1OCUsIDQ4JSwgMSk7XG4gIC0tbWFya2VyOiBoc2xhKDQ3LCA4NiUsIDQ3JSwgMSk7XG4gIC0tbGluazogdmFyKC0taHViKTtcbiAgLS1tZWRpYS1jb250cm9sczogaHNsYSgwLCAwJSwgMTAwJSwgMSk7XG4gIC0tbWVkaWEtY29udHJvbHMtYmc6IGhzbGEoMCwgMCUsIDAlLCAxKTtcbiAgLS1tZWRpYS1jb250cm9scy1iZy1saWdodDogaHNsYSgwLCAwJSwgMCUsIDAuNyk7XG4gIC0tbWVkaWEtYmFyLXByb2dyZXNzOiBoc2xhKDAsIDAlLCAxMDAlLCAwLjUpO1xuICAtLW1lZGlhLWJhci1ob3ZlcjogaHNsYSgwLCAwJSwgMTAwJSwgMC44KTtcbiAgLS1tZWRpYS1iYXItZGV0ZWN0aW9uOiBoc2xhKDI3OCwgMzAlLCA0OCUsIDEpO1xuICAtLW1lZGlhLWJhci1kZXRlY3Rpb24taGlnaGxpZ2h0OiBoc2xhKDQ3LCA4NiUsIDQ3JSwgMSk7XG4gIC0tcmFkaXVzOiA0cHg7XG4gIC0tbWFpbi1jb250ZW50LWd1dHRlcjogMjRweDtcbiAgLS1ncmlkLWNvbHVtbnM6IDFmcjtcbn1cbjpyb290IC5nYW1lMnJlZWwge1xuICAtLWh1YjogaHNsKDQ5IDEwMCUgNTAlKTtcbiAgLS1odWItaHNsOiA0OSAxMDAlIDUwJTtcbiAgLS1odWItZGFya2VyOiBoc2woNDksIDEwMCUsIDQwJSk7XG4gIC0taHViLWRhcmtlci1oc2w6IDQ5LCAxMDAlLCA0MCU7XG4gIC0tb3NzOiBoc2woMiwgNDglLCAzOSUpO1xuICAtLW9zcy1oc2w6IDIsIDQ4JSwgMzklO1xuICAtLW9zcy1kYXJrZXI6IGhzbCgyLCA1MiUsIDI1JSk7XG4gIC0tb3NzLWRhcmtlci1oc2w6IDIsIDUyJSwgMjUlO1xuICAtLXVwcGVyLWdyYWRpZW50OiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsIHZhcigtLWh1Yi1kYXJrZXIpIDEwMCUpO1xuICAtLXVwcGVyLWdyYWRpZW50LW1vYmlsZTogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCB2YXIoLS1odWItZGFya2VyKSAxMDAlKTtcbn1cbjpyb290IC53ZGMge1xuICAtLWh1YjogaHNsKDAgMCUgNTAlKTtcbiAgLS1odWItaHNsOiAwIDAlIDUwJTtcbiAgLS1odWItZGFya2VyOiBoc2woMCwgMCUsIDAlKTtcbiAgLS1odWItZGFya2VyLWhzbDogMCwgMCUsIDAlO1xuICAtLW9zczogaHNsKDIsIDQ4JSwgMzklKTtcbiAgLS1vc3MtaHNsOiAyLCA0OCUsIDM5JTtcbiAgLS1vc3MtZGFya2VyOiBoc2woMiwgNTIlLCAyNSUpO1xuICAtLW9zcy1kYXJrZXItaHNsOiAyLCA1MiUsIDI1JTtcbiAgLS11cHBlci1ncmFkaWVudDogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCB2YXIoLS1odWItZGFya2VyKSAxMDAlKTtcbiAgLS11cHBlci1ncmFkaWVudC1tb2JpbGU6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG59XG5AbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6IDc2OXB4KSB7XG4gIDpyb290IHtcbiAgICAtLW1haW4tY29udGVudC1ndXR0ZXI6IDM2cHg7XG4gIH1cbn1cbkBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogMTIxNnB4KSB7XG4gIDpyb290IHtcbiAgICAtLW1haW4tY29udGVudC1ndXR0ZXI6IDQ4cHg7XG4gIH1cbn1cblxuYm9keS5kYXJrLXRoZW1lIHtcbiAgLS10ZXh0OiBoc2woMCwgMCUsIDkwJSk7XG4gIC0tdGV4dC1oc2w6IDAsIDAlLCA5MCU7XG4gIC0tdGV4dC1tdXRlZDogaHNsKDAsIDAlLCA3MCUpO1xuICAtLXRleHQtbXV0ZWQtaHNsOiAwLCAwJSwgNzAlO1xuICAtLXRleHQtbGlnaHQ6IGhzbCgwLCAwJSwgNTUlKTtcbiAgLS10ZXh0LWxpZ2h0LWhzbDogMCwgMCUsIDU1JTtcbiAgLS10ZXh0LWRhcmtlcjogaHNsKDAsIDAlLCAxMDAlKTtcbiAgLS1jYXJkOiBoc2woMCwgMCUsIDE4JSk7XG4gIC0tY2FyZC1oc2w6IDAsIDAlLCAxOCU7XG4gIC0tY2FyZC1tdXRlZDogaHNsKDAsIDAlLCAxNSUpO1xuICAtLWNhcmQtbXV0ZWQtaHNsOiAwLCAwJSwgMTUlO1xuICAtLWNhcmQtdHJhbnNwYXJlbnQ6IGhzbGEoMCwgMCUsIDE4JSwgMC45MSk7XG4gIC0tYmc6IGhzbCgwLCAwJSwgMTAlKTtcbiAgLS1iZy1oc2w6IDAsIDAlLCAxMCU7XG4gIC0tYmctbXV0ZWQ6IGhzbCgwLCAwJSwgMjAlKTtcbiAgLS1iZy1tdXRlZC1oc2w6IDAsIDAlLCAyMCU7XG4gIC0tYmctd2hpdGU6IGhzbCgwLCAwJSwgMTUlKTtcbiAgLS1iZy13aGl0ZS1oc2w6IDAsIDAlLCAxNSU7XG4gIC0tYmctYWN0aXZlOiBoc2xhKDAsIDAlLCAxMDAlLCAwLjEpO1xuICAtLWxpbms6IGhzbCgwLCAwJSwgMTAwJSk7XG59XG5cbmJvZHksIC5zaWRlYmFyLXBhbmVsLCAuYmxvY2ssIC5jYXJkLCBuYXYsIGhlYWRlciwgLm1hdC1jYXJkLCAubWF0LWRpYWxvZy1jb250YWluZXIge1xuICB0cmFuc2l0aW9uOiBiYWNrZ3JvdW5kLWNvbG9yIDAuM3MgZWFzZSwgY29sb3IgMC4zcyBlYXNlLCBib3JkZXItY29sb3IgMC4zcyBlYXNlO1xufVxuXG4vKlxuICBVc2FnZTpcbiAgQGV4dGVuZCAlYm94LXNoYWRvdztcbiovXG4uZGV2aWNlLWRldGFpbCB2aWRlbyB7XG4gIHdpZHRoOiAxMDAlO1xufVxuLmRldmljZS1kZXRhaWwgLm92ZXJ2aWV3IHZpZGVvIHtcbiAgZGlzcGxheTogYmxvY2s7XG4gIGJvcmRlci1yYWRpdXM6IDAgMCB2YXIoLS1yYWRpdXMpIHZhcigtLXJhZGl1cyk7XG59XG4uZGV2aWNlLWRldGFpbCAubGF0ZXN0LW1lZGlhLXdyYXBwZXIge1xuICBwYWRkaW5nOiAxMnB4O1xufVxuLmRldmljZS1kZXRhaWwgLmdyaWQge1xuICBkaXNwbGF5OiBncmlkICFpbXBvcnRhbnQ7XG4gIGdyaWQtdGVtcGxhdGUtY29sdW1uczogYXV0byBhdXRvIGF1dG87XG59XG4uZGV2aWNlLWRldGFpbCAuZ3JpZC0yIHtcbiAgZGlzcGxheTogZ3JpZCAhaW1wb3J0YW50O1xuICBncmlkLXRlbXBsYXRlLWNvbHVtbnM6IDI1JSA3NSU7XG59XG4uZGV2aWNlLWRldGFpbCBkaXYubWVtb3J5IHtcbiAgbWFyZ2luOiAwIDEycHggMCAwO1xuICBwYWRkaW5nOiAycHggNXB4O1xuICBmb250LXNpemU6IDEycHg7XG4gIGZvbnQtZmFtaWx5OiBtb25vc3BhY2U7XG59XG4uZGV2aWNlLWRldGFpbCAubGlzdC1ib3gge1xuICBtYXJnaW46IDAgNXB4IDVweDtcbiAgcGFkZGluZzogMnB4IDNweDtcbiAgYm9yZGVyLXJhZGl1czogdmFyKC0tcmFkaXVzKTtcbiAgYmFja2dyb3VuZC1jb2xvcjogdmFyKC0tYmcpO1xuICBib3gtc2hhZG93OiB2YXIoLS1zaGFkb3cpO1xuICBvdmVyZmxvdzogYXV0bztcbiAgZm9udC1zaXplOiAxMnB4O1xuICBmb250LWZhbWlseTogbW9ub3NwYWNlO1xufVxuLmRldmljZS1kZXRhaWwgLmxpc3QtYm94IGEge1xuICBjb2xvcjogdmFyKC0tdGV4dC1tdXRlZCk7XG4gIHRleHQtZGVjb3JhdGlvbjogbm9uZTtcbn1cbi5kZXZpY2UtZGV0YWlsIC5saXN0LWJveCBhOmhvdmVyIHtcbiAgY29sb3I6IHZhcigtLXRleHQpO1xufVxuLmRldmljZS1kZXRhaWwgcHJvZ3Jlc3NiYXIge1xuICB3aWR0aDogMTAwJTtcbn1cbi5kZXZpY2UtZGV0YWlsIC5yZWxlYXNlIHNwYW4ge1xuICBiYWNrZ3JvdW5kLWNvbG9yOiB2YXIoLS1iZy1tdXRlZCk7XG4gIGJvcmRlci1yYWRpdXM6IHZhcigtLXJhZGl1cyk7XG4gIHBhZGRpbmc6IDAgMy42cHg7XG4gIGZvbnQtc2l6ZTogMC45ZW07XG4gIGZvbnQtZmFtaWx5OiBtb25vc3BhY2U7XG59XG4uZGV2aWNlLWRldGFpbCAucmVsZWFzZSBzcGFuIGEge1xuICBjb2xvcjogdmFyKC0tdGV4dC1tdXRlZCk7XG4gIHRleHQtZGVjb3JhdGlvbjogbm9uZTtcbn1cbi5kZXZpY2UtZGV0YWlsIC5yZWxlYXNlIHNwYW4gYTpob3ZlciB7XG4gIGNvbG9yOiB2YXIoLS10ZXh0KTtcbn1cbi5kZXZpY2UtZGV0YWlsIC5zaXRlLWxvY2F0aW9uIGFnbS1tYXAge1xuICBoZWlnaHQ6IDIwMHB4O1xufVxuQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAxNDA4cHgpIHtcbiAgLmRldmljZS1kZXRhaWwgLnNpdGUtbG9jYXRpb24gYWdtLW1hcCB7XG4gICAgaGVpZ2h0OiAzMDBweDtcbiAgfVxufVxuLmRldmljZS1kZXRhaWwgSW5mb0JveCB7XG4gIGRpc3BsYXk6IGJsb2NrO1xuICBjdXJzb3I6IHBvaW50ZXI7XG4gIG1hcmdpbjogMCAwIDI0cHg7XG59XG5AbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6IDEwMjRweCkge1xuICAuZGV2aWNlLWRldGFpbCAuZGV0YWlscy1vdmVydmlldyAudGFibGUgLml0ZW0gLnRpdGxlIHtcbiAgICBmbGV4OiAwIDAgMTQwcHg7XG4gIH1cbn1cbi5kZXZpY2UtZGV0YWlsIC5kZXRhaWxzLW92ZXJ2aWV3IC5hZ2VudC12ZXJzaW9uIHtcbiAgbWFyZ2luOiAwIDZweCAwIDEycHg7XG59XG4uZGV2aWNlLWRldGFpbCAuZGV0YWlscy1vdmVydmlldyAuYWdlbnQtdmVyc2lvbiBTdmdJY29uIHtcbiAgcGFkZGluZzogMCA2cHggMCAwO1xuICBjb2xvcjogdmFyKC0tdGV4dC1tdXRlZCk7XG59XG4uZGV2aWNlLWRldGFpbCAuZGV0YWlscy1vdmVydmlldyAuYWdlbnQtdmVyc2lvbiBzcGFuIHtcbiAgY29sb3I6IHZhcigtLXRleHQtbXV0ZWQpO1xufVxuLmRldmljZS1kZXRhaWwgLmRldGFpbHMtb3ZlcnZpZXcgY2FtZXJhYnVsbGV0IHtcbiAgZGlzcGxheTogaW5saW5lLWJsb2NrO1xufVxuLmRldmljZS1kZXRhaWwgLmRldGFpbHMtb3ZlcnZpZXcgLnZhbHVlLmlkIHtcbiAgd29yZC1icmVhazogYnJlYWstd29yZDtcbiAgZm9udC1mYW1pbHk6IG1vbm9zcGFjZTtcbiAgZm9udC1zaXplOiAwLjllbTtcbn1cbi5kZXZpY2UtZGV0YWlsIC5kZXRhaWxzLW92ZXJ2aWV3IC5iYWRnZSB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG59XG4uZGV2aWNlLWRldGFpbCAuZGV0YWlscy1vdmVydmlldyAuYmFkZ2Ugc2l0ZWJhZGdlIHtcbiAgbWFyZ2luLWxlZnQ6IDVweDtcbn0iLCJAaW1wb3J0IFwiLi4vLi4vLi4vLi4vLi4vc2Nzcy9fYXBwLnZhcmlhYmxlcy5zY3NzXCI7XG5cblxuLmRldmljZS1kZXRhaWwge1xuICB2aWRlbyB7XG4gICAgd2lkdGg6IDEwMCU7XG4gIH1cblxuICAvLyBEZXRhaWxzID4gQ2FtZXJhIGRldGFpbHNcbiAgLm92ZXJ2aWV3IHtcbiAgICB2aWRlbyB7XG4gICAgICBkaXNwbGF5OiBibG9jaztcbiAgICAgIGJvcmRlci1yYWRpdXM6IDAgMCB2YXIoLS1yYWRpdXMpIHZhcigtLXJhZGl1cyk7XG4gICAgfVxuICB9XG5cbiAgLmxhdGVzdC1tZWRpYS13cmFwcGVyIHtcbiAgICBwYWRkaW5nOiBzaXplKDEpO1xuICB9XG5cbiAgLmdyaWQge1xuICAgIGRpc3BsYXk6IGdyaWQgIWltcG9ydGFudDsgXG4gICAgZ3JpZC10ZW1wbGF0ZS1jb2x1bW5zOiBhdXRvIGF1dG8gYXV0bztcbiAgfVxuXG4gIC5ncmlkLTIge1xuICAgIGRpc3BsYXk6IGdyaWQgIWltcG9ydGFudDsgXG4gICAgZ3JpZC10ZW1wbGF0ZS1jb2x1bW5zOiAyNSUgNzUlO1xuICB9XG5cbiAgZGl2Lm1lbW9yeSB7XG4gICAgbWFyZ2luOiAwIHNpemUoMSkgMCAwO1xuICAgIHBhZGRpbmc6IDJweCA1cHg7XG4gICAgZm9udC1zaXplOiAxMnB4O1xuICAgIGZvbnQtZmFtaWx5OiBtb25vc3BhY2U7XG4gIH1cblxuICAubGlzdC1ib3gge1xuICAgIG1hcmdpbjogMCA1cHggNXB4O1xuICAgIHBhZGRpbmc6IDJweCAzcHg7XG4gICAgYm9yZGVyLXJhZGl1czogdmFyKC0tcmFkaXVzKTtcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiB2YXIoLS1iZyk7XG4gICAgYm94LXNoYWRvdzogdmFyKC0tc2hhZG93KTtcbiAgICBvdmVyZmxvdzogYXV0bztcbiAgICBmb250LXNpemU6IDEycHg7XG4gICAgZm9udC1mYW1pbHk6IG1vbm9zcGFjZTtcblxuXG4gICAgYSB7XG4gICAgICBjb2xvcjogdmFyKC0tdGV4dC1tdXRlZCk7XG4gICAgICB0ZXh0LWRlY29yYXRpb246IG5vbmU7XG4gICAgICAmOmhvdmVyIHsgY29sb3I6IHZhcigtLXRleHQpOyB9XG4gICAgfVxuICB9XG5cbiAgcHJvZ3Jlc3NiYXIge1xuICAgIHdpZHRoOiAxMDAlO1xuICB9XG5cbiAgLnJlbGVhc2Ugc3BhbiB7XG4gICAgYmFja2dyb3VuZC1jb2xvcjogdmFyKC0tYmctbXV0ZWQpO1xuICAgIGJvcmRlci1yYWRpdXM6IHZhcigtLXJhZGl1cyk7XG4gICAgcGFkZGluZzogMCBzaXplKDAuMyk7XG4gICAgZm9udC1zaXplOiAwLjllbTtcbiAgICBmb250LWZhbWlseTogbW9ub3NwYWNlO1xuXG4gICAgYSB7XG4gICAgICBjb2xvcjogdmFyKC0tdGV4dC1tdXRlZCk7XG4gICAgICB0ZXh0LWRlY29yYXRpb246IG5vbmU7XG4gICAgICAmOmhvdmVyIHsgY29sb3I6IHZhcigtLXRleHQpOyB9XG4gICAgfVxuICB9XG5cbiAgLy8gRGV0YWlscyA+IFNpdGUgbG9jYXRpb25cbiAgLnNpdGUtbG9jYXRpb24ge1xuICAgIGFnbS1tYXAge1xuICAgICAgaGVpZ2h0OiAyMDBweDtcbiAgICAgIEBpbmNsdWRlIGJyZWFrKGYpIHsgaGVpZ2h0OiAzMDBweDsgfVxuICAgIH1cbiAgfVxuXG4gIEluZm9Cb3gge1xuICAgIGRpc3BsYXk6IGJsb2NrO1xuICAgIGN1cnNvcjogcG9pbnRlcjtcbiAgICBtYXJnaW46IDAgMCBzaXplKDIpO1xuICB9XG5cbiAgLy8gXCJDYW1lcmEgZGV0YWlsc1wiIGJveFxuICAuZGV0YWlscy1vdmVydmlldyB7XG5cbiAgICAudGFibGUge1xuICAgICAgLml0ZW0ge1xuICAgICAgICAudGl0bGUgeyAvLyBvdmVyd3JpdGUgZGVmYXVsdCB3aWR0aCBvZiBcInRoXCIgY2VsbHNcbiAgICAgICAgICBAaW5jbHVkZSBicmVhayhkKSB7IGZsZXg6IDAgMCAxNDBweDsgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgLmFnZW50LXZlcnNpb24ge1xuICAgICAgbWFyZ2luOiAwIDZweCAwIDEycHg7XG4gICAgICBTdmdJY29uIHtcbiAgICAgICAgcGFkZGluZzogMCA2cHggMCAwO1xuICAgICAgICBjb2xvcjogdmFyKC0tdGV4dC1tdXRlZCk7XG4gICAgICB9XG4gICAgICBzcGFuIHsgY29sb3I6IHZhcigtLXRleHQtbXV0ZWQpOyB9XG4gICAgfVxuXG4gICAgY2FtZXJhYnVsbGV0IHtcbiAgICAgIGRpc3BsYXk6IGlubGluZS1ibG9jaztcbiAgICB9XG5cbiAgICAudmFsdWUge1xuICAgICAgLy8gSUQgc3RyaW5nXG4gICAgICAmLmlkIHtcbiAgICAgICAgd29yZC1icmVhazogYnJlYWstd29yZDtcbiAgICAgICAgZm9udC1mYW1pbHk6IG1vbm9zcGFjZTtcbiAgICAgICAgZm9udC1zaXplOiAwLjllbTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAuYmFkZ2Uge1xuICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG5cbiAgICAgIHNpdGViYWRnZSB7XG4gICAgICAgIG1hcmdpbi1sZWZ0OiA1cHg7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbn1cbiJdfQ== */");

/***/ }),

/***/ "./src/app/home/datasets/pages/dataset-detail/dataset-detail.component.ts":
/*!********************************************************************************!*\
  !*** ./src/app/home/datasets/pages/dataset-detail/dataset-detail.component.ts ***!
  \********************************************************************************/
/*! exports provided: DatasetDetailComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "DatasetDetailComponent", function() { return DatasetDetailComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ "./node_modules/@angular/router/fesm5/router.js");
/* harmony import */ var _ngrx_store__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @ngrx/store */ "./node_modules/@ngrx/store/fesm5/store.js");
/* harmony import */ var _store__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../store */ "./src/app/home/datasets/store/index.ts");
/* harmony import */ var _store_actions__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../store/actions */ "./src/app/home/datasets/store/actions.ts");
/* harmony import */ var _counting_store_actions__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../../counting/store/actions */ "./src/app/home/counting/store/actions.ts");
/* harmony import */ var _counting_store__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../../counting/store */ "./src/app/home/counting/store/index.ts");
/* harmony import */ var _subscription_store__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../../subscription/store */ "./src/app/home/subscription/store/index.ts");
/* harmony import */ var _shared_subscription_info__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../../../shared/subscription.info */ "./src/app/shared/subscription.info.ts");
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! rxjs */ "./node_modules/rxjs/_esm5/index.js");
/* harmony import */ var ngx_mqtt__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ngx-mqtt */ "./node_modules/ngx-mqtt/src/index.js");
/* harmony import */ var _blocks_camerainformation_camerainformation_component__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./blocks/camerainformation/camerainformation.component */ "./src/app/home/datasets/pages/dataset-detail/blocks/camerainformation/camerainformation.component.ts");
/* harmony import */ var _login_store__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../../../login/store */ "./src/app/login/store/index.ts");
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @angular/common */ "./node_modules/@angular/common/fesm5/common.js");















var DatasetDetailComponent = /** @class */ (function () {
    function DatasetDetailComponent(route, _mqttService, _mqttLegacyService, store, datePipe) {
        this.route = route;
        this._mqttService = _mqttService;
        this._mqttLegacyService = _mqttLegacyService;
        this.store = store;
        this.datePipe = datePipe;
        this.showWarningCameraMuted = true;
        this.device$ = this.store.select(_store__WEBPACK_IMPORTED_MODULE_4__["getCurrentDevice"]);
        this.devices$ = this.store.select(_store__WEBPACK_IMPORTED_MODULE_4__["getDevices"]);
        this.user$ = this.store.select(_login_store__WEBPACK_IMPORTED_MODULE_13__["getUser"]);
        this.camera_brands = [];
        this.minimalVersion = "2.6.0";
        this.showWarningCameraOutdated = true;
        this.subscription$ = this.store.select(_subscription_store__WEBPACK_IMPORTED_MODULE_8__["getSubscription"]);
        this.levels = _shared_subscription_info__WEBPACK_IMPORTED_MODULE_9__["Levels"];
        this.showXAxis = true;
        this.showYAxis = false;
        this.gradient = true;
        this.showLegend = false;
        this.showLabels = false;
        this.showXAxisLabel = true;
        this.showYAxisLabel = false;
        this.tooltipDisabled = false;
        this.colorScheme = {
            domain: ['#C7B42C', '#A10A28', '#5AA454', '#AAAAAA']
        };
        this.autoScale = true;
        this.regions$ = this.store.select(_counting_store__WEBPACK_IMPORTED_MODULE_7__["getRegions"]);
        this.shadowCopyRegions = null;
        this.tabSelected = "overview";
        this.editDevice = false;
        this.videoSrc = "https://gateway.eu1.storjshare.io/kerberos-hub/cedricve/1682266300_6-967003_street2_200-200-400-400_241_769.mp4?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=jx6c2kqvkkuhq6mawhpq45wpg2ka%2F20230423%2Fnone%2Fs3%2Faws4_request&X-Amz-Date=20230423T161651Z&X-Amz-Expires=86400&X-Amz-SignedHeaders=host&X-Amz-Signature=e4b25c9f07999f53b0e8ac8bf6218f590b151f7d69f07984a1cd3810ffdc7a13";
        this.links = [];
        this.nodes = [];
        this.clusters = [];
        this.datasets = [];
        this.zoomToFit$ = new rxjs__WEBPACK_IMPORTED_MODULE_10__["Subject"]();
        this.center$ = new rxjs__WEBPACK_IMPORTED_MODULE_10__["Subject"]();
        this.showEditDevice = this.showEditDevice.bind(this);
        this.closeEditDevice = this.closeEditDevice.bind(this);
        this.datasets = [
            {
                id: "1",
                title: "Personal walking",
                cover_image: "store.png",
                sample_count: 3,
                annotations: 15,
                status: "reviewed",
                labels: [
                    { text: "person", value: 15 },
                ]
            },
            {
                id: "2",
                title: "Making purchase",
                cover_image: "store.png",
                sample_count: 9,
                annotations: 45,
                status: "reviewed",
                labels: [
                    { text: "person", value: 35 },
                    { text: "suitcase", value: 10 },
                ]
            },
            {
                id: "3",
                title: "Cashier",
                cover_image: "store2.png",
                sample_count: 7,
                annotations: 7,
                status: "reviewed",
                labels: [
                    { text: "person", value: 15 },
                ]
            },
            {
                id: "4",
                title: "Waiting in queue",
                cover_image: "store3.png",
                sample_count: 3,
                annotations: 15,
                status: "reviewed",
                labels: [
                    { text: "person", value: 15 },
                ]
            },
            {
                id: "4",
                title: "Personal walking",
                cover_image: "store3.png",
                sample_count: 3,
                annotations: 15,
                status: "reviewed",
                labels: [
                    { text: "person", value: 15 },
                ]
            },
            {
                id: "4",
                title: "Personal walking",
                cover_image: "store3.png",
                sample_count: 3,
                annotations: 15,
                status: "reviewed",
                labels: [
                    { text: "person", value: 15 },
                ]
            },
            {
                id: "4",
                title: "Personal walking",
                cover_image: "store3.png",
                sample_count: 3,
                annotations: 15,
                status: "reviewed",
                labels: [
                    { text: "person", value: 15 },
                ]
            },
            {
                id: "4",
                title: "Personal walking",
                cover_image: "store3.png",
                sample_count: 3,
                annotations: 15,
                status: "reviewed",
                labels: [
                    { text: "person", value: 15 },
                ]
            },
            {
                id: "4",
                title: "Personal walking",
                cover_image: "store3.png",
                sample_count: 3,
                annotations: 15,
                status: "reviewed",
                labels: [
                    { text: "person", value: 15 },
                ]
            }
        ];
    }
    DatasetDetailComponent.prototype.fitGraph = function () {
        this.zoomToFit$.next(true);
    };
    DatasetDetailComponent.prototype.centerGraph = function () {
        this.center$.next(true);
    };
    DatasetDetailComponent.prototype.onAddRegion = function (device, id, name, direction, level, zone, region) {
        this.store.dispatch(new _counting_store_actions__WEBPACK_IMPORTED_MODULE_6__["AddRegion"](device, id, name, direction, level, zone, region));
    };
    DatasetDetailComponent.prototype.onUpdateRegion = function (device, id, name, direction, level, zone, region) {
        this.store.dispatch(new _counting_store_actions__WEBPACK_IMPORTED_MODULE_6__["UpdateRegion"](device, id, name, direction, level, zone, region));
    };
    DatasetDetailComponent.prototype.onDeleteRegion = function (device, id, region) {
        this.store.dispatch(new _counting_store_actions__WEBPACK_IMPORTED_MODULE_6__["DeleteRegion"](device, id, region));
    };
    DatasetDetailComponent.prototype.ngAfterViewInit = function () {
        window.scrollTo(0, 0); // scroll to top
        this.graph = [];
    };
    DatasetDetailComponent.prototype.selectedTabChange = function () {
        this.shadowCopyRegions = this.regions;
    };
    DatasetDetailComponent.prototype.getRandomInt = function (max) {
        return Math.floor(Math.random() * Math.floor(max));
    };
    DatasetDetailComponent.prototype.refreshDevice = function () {
        if (this.deviceId) {
            this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_5__["FindDevice"](this.deviceId));
        }
    };
    DatasetDetailComponent.prototype.ngOnInit = function () {
    };
    DatasetDetailComponent.prototype.bytesToMegaBytes = function (bytes) {
        return Math.round(bytes / 1000000);
    };
    DatasetDetailComponent.prototype.roundToTwoDecimalPlaces = function (number) {
        return Math.round(number * 100) / 100;
    };
    DatasetDetailComponent.prototype.changeToggle = function (value) {
        this.tabSelected = value;
    };
    DatasetDetailComponent.prototype.showEditDevice = function () {
        this.editDevice = true;
        this.videoSrc = "https://gateway.eu1.storjshare.io/kerberos-hub/cedricve/1682266300_6-967003_street2_200-200-400-400_241_769.mp4?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=jx6c2kqvkkuhq6mawhpq45wpg2ka%2F20230423%2Fnone%2Fs3%2Faws4_request&X-Amz-Date=20230423T161651Z&X-Amz-Expires=86400&X-Amz-SignedHeaders=host&X-Amz-Signature=e4b25c9f07999f53b0e8ac8bf6218f590b151f7d69f07984a1cd3810ffdc7a13"; //"https://gateway.eu1.storjshare.io/kerberos-hub/cedricve/1682184050_6-967003_sidedoor_200-200-400-400_603_769.mp4?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=jx6c2kqvkkuhq6mawhpq45wpg2ka%2F20230422%2Fnone%2Fs3%2Faws4_request&X-Amz-Date=20230422T201354Z&X-Amz-Expires=86400&X-Amz-SignedHeaders=host&X-Amz-Signature=03e19d69fd0ab41b14d31c841de94cc8b4c1b0cf35754112b9732bd26ea62df6"
    };
    DatasetDetailComponent.prototype.closeEditDevice = function () {
        this.editDevice = false;
    };
    DatasetDetailComponent.prototype.updateCamera = function () {
        this.closeEditDevice();
    };
    DatasetDetailComponent.prototype.ngOnDestroy = function () {
    };
    DatasetDetailComponent.prototype.closeAllModals = function () {
        this.closeEditDevice();
    };
    DatasetDetailComponent.ctorParameters = function () { return [
        { type: _angular_router__WEBPACK_IMPORTED_MODULE_2__["ActivatedRoute"] },
        { type: ngx_mqtt__WEBPACK_IMPORTED_MODULE_11__["MqttService"], decorators: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_1__["Inject"], args: ['mqttNew',] }] },
        { type: ngx_mqtt__WEBPACK_IMPORTED_MODULE_11__["MqttService"], decorators: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_1__["Inject"], args: ['mqttLegacy',] }] },
        { type: _ngrx_store__WEBPACK_IMPORTED_MODULE_3__["Store"] },
        { type: _angular_common__WEBPACK_IMPORTED_MODULE_14__["DatePipe"] }
    ]; };
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ViewChild"])('cameraInformationChild', { static: true }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", _blocks_camerainformation_camerainformation_component__WEBPACK_IMPORTED_MODULE_12__["CameraInformation"])
    ], DatasetDetailComponent.prototype, "cameraInformationChild", void 0);
    DatasetDetailComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
            template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! raw-loader!./dataset-detail.component.html */ "./node_modules/raw-loader/dist/cjs.js!./src/app/home/datasets/pages/dataset-detail/dataset-detail.component.html")).default,
            styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! ./dataset-detail.component.scss */ "./src/app/home/datasets/pages/dataset-detail/dataset-detail.component.scss")).default]
        }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__param"](1, Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Inject"])('mqttNew')),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__param"](2, Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Inject"])('mqttLegacy')),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:paramtypes", [_angular_router__WEBPACK_IMPORTED_MODULE_2__["ActivatedRoute"],
            ngx_mqtt__WEBPACK_IMPORTED_MODULE_11__["MqttService"],
            ngx_mqtt__WEBPACK_IMPORTED_MODULE_11__["MqttService"],
            _ngrx_store__WEBPACK_IMPORTED_MODULE_3__["Store"],
            _angular_common__WEBPACK_IMPORTED_MODULE_14__["DatePipe"]])
    ], DatasetDetailComponent);
    return DatasetDetailComponent;
}());



/***/ }),

/***/ "./src/app/home/datasets/store/actions.ts":
/*!************************************************!*\
  !*** ./src/app/home/datasets/store/actions.ts ***!
  \************************************************/
/*! exports provided: UPDATE_DEVICE_ACTIVITY, RESET, REQUEST_DEVICES, REQUEST_DEVICES_SUCCESS, REQUEST_DEVICES_FAILURE, GET_DEVICES_STATISTICS, GET_DEVICES_STATISTICS_SUCCESS, GET_DEVICES_STATISTICS_FAILURE, REMOVE_DEVICE, REMOVE_DEVICE_SUCCESS, REMOVE_DEVICE_FAILURE, REQUEST_LATEST_VERSION, REQUEST_LATEST_VERSION_SUCCESS, REQUEST_LATEST_VERSION_FAILURE, FIND_DEVICE, FIND_DEVICE_SUCCESS, FIND_DEVICE_FAILURE, UPDATE_DEVICE, UPDATE_DEVICE_SUCCESS, UPDATE_DEVICE_FAILURE, MUTE_DEVICE, MUTE_DEVICE_SUCCESS, MUTE_DEVICE_FAILURE, UpdateDeviceActivity, Reset, RequestDevices, RequestDevicesSuccess, RequestDevicesFailure, GetDevicesStatistics, GetDevicesStatisticsSuccess, GetDevicesStatisticsFailure, RemoveDevice, RemoveDeviceSuccess, RemoveDeviceFailure, RequestLatestVersion, RequestLatestVersionSuccess, RequestLatestVersionFailure, FindDevice, FindDeviceSuccess, FindDeviceFailure, MuteDevice, MuteDeviceSuccess, MuteDeviceFailure, UpdateDevice, UpdateDeviceSuccess, UpdateDeviceFailure */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "UPDATE_DEVICE_ACTIVITY", function() { return UPDATE_DEVICE_ACTIVITY; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "RESET", function() { return RESET; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "REQUEST_DEVICES", function() { return REQUEST_DEVICES; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "REQUEST_DEVICES_SUCCESS", function() { return REQUEST_DEVICES_SUCCESS; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "REQUEST_DEVICES_FAILURE", function() { return REQUEST_DEVICES_FAILURE; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "GET_DEVICES_STATISTICS", function() { return GET_DEVICES_STATISTICS; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "GET_DEVICES_STATISTICS_SUCCESS", function() { return GET_DEVICES_STATISTICS_SUCCESS; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "GET_DEVICES_STATISTICS_FAILURE", function() { return GET_DEVICES_STATISTICS_FAILURE; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "REMOVE_DEVICE", function() { return REMOVE_DEVICE; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "REMOVE_DEVICE_SUCCESS", function() { return REMOVE_DEVICE_SUCCESS; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "REMOVE_DEVICE_FAILURE", function() { return REMOVE_DEVICE_FAILURE; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "REQUEST_LATEST_VERSION", function() { return REQUEST_LATEST_VERSION; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "REQUEST_LATEST_VERSION_SUCCESS", function() { return REQUEST_LATEST_VERSION_SUCCESS; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "REQUEST_LATEST_VERSION_FAILURE", function() { return REQUEST_LATEST_VERSION_FAILURE; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "FIND_DEVICE", function() { return FIND_DEVICE; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "FIND_DEVICE_SUCCESS", function() { return FIND_DEVICE_SUCCESS; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "FIND_DEVICE_FAILURE", function() { return FIND_DEVICE_FAILURE; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "UPDATE_DEVICE", function() { return UPDATE_DEVICE; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "UPDATE_DEVICE_SUCCESS", function() { return UPDATE_DEVICE_SUCCESS; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "UPDATE_DEVICE_FAILURE", function() { return UPDATE_DEVICE_FAILURE; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "MUTE_DEVICE", function() { return MUTE_DEVICE; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "MUTE_DEVICE_SUCCESS", function() { return MUTE_DEVICE_SUCCESS; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "MUTE_DEVICE_FAILURE", function() { return MUTE_DEVICE_FAILURE; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "UpdateDeviceActivity", function() { return UpdateDeviceActivity; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Reset", function() { return Reset; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "RequestDevices", function() { return RequestDevices; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "RequestDevicesSuccess", function() { return RequestDevicesSuccess; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "RequestDevicesFailure", function() { return RequestDevicesFailure; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "GetDevicesStatistics", function() { return GetDevicesStatistics; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "GetDevicesStatisticsSuccess", function() { return GetDevicesStatisticsSuccess; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "GetDevicesStatisticsFailure", function() { return GetDevicesStatisticsFailure; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "RemoveDevice", function() { return RemoveDevice; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "RemoveDeviceSuccess", function() { return RemoveDeviceSuccess; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "RemoveDeviceFailure", function() { return RemoveDeviceFailure; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "RequestLatestVersion", function() { return RequestLatestVersion; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "RequestLatestVersionSuccess", function() { return RequestLatestVersionSuccess; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "RequestLatestVersionFailure", function() { return RequestLatestVersionFailure; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "FindDevice", function() { return FindDevice; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "FindDeviceSuccess", function() { return FindDeviceSuccess; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "FindDeviceFailure", function() { return FindDeviceFailure; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "MuteDevice", function() { return MuteDevice; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "MuteDeviceSuccess", function() { return MuteDeviceSuccess; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "MuteDeviceFailure", function() { return MuteDeviceFailure; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "UpdateDevice", function() { return UpdateDevice; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "UpdateDeviceSuccess", function() { return UpdateDeviceSuccess; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "UpdateDeviceFailure", function() { return UpdateDeviceFailure; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");

var UPDATE_DEVICE_ACTIVITY = '[Devices] Update Device Activity';
var RESET = '[Devices] Reset Devices';
var REQUEST_DEVICES = '[Devices] Requesting Devices';
var REQUEST_DEVICES_SUCCESS = '[Devices] Requesting Devices Success';
var REQUEST_DEVICES_FAILURE = '[Devices] Requesting Devices Failure';
var GET_DEVICES_STATISTICS = '[Devices] Get Devices Statistics';
var GET_DEVICES_STATISTICS_SUCCESS = '[Devices] Get Devices Statistics Success';
var GET_DEVICES_STATISTICS_FAILURE = '[Devices] Get Devices Statistics Failure';
var REMOVE_DEVICE = '[Devices] Remove Device';
var REMOVE_DEVICE_SUCCESS = '[Devices] Remove Device Success';
var REMOVE_DEVICE_FAILURE = '[Devices] Remove Device Failure';
var REQUEST_LATEST_VERSION = '[Devices] Requesting latest version';
var REQUEST_LATEST_VERSION_SUCCESS = '[Devices] Requesting latest version Success';
var REQUEST_LATEST_VERSION_FAILURE = '[Devices] Requesting latest version Failure';
var FIND_DEVICE = '[Devices] Find a specific device';
var FIND_DEVICE_SUCCESS = '[Devices] Find a specific device Success';
var FIND_DEVICE_FAILURE = '[Devices] Find a specific device Failure';
var UPDATE_DEVICE = '[Devices] Update a specific device';
var UPDATE_DEVICE_SUCCESS = '[Devices] Update a specific device Success';
var UPDATE_DEVICE_FAILURE = '[Devices] Update a specific device Failure';
var MUTE_DEVICE = '[Devices] Mute a specific device';
var MUTE_DEVICE_SUCCESS = '[Devices] Mute a specific device Success';
var MUTE_DEVICE_FAILURE = '[Devices] Mute a specific device Failure';
var UpdateDeviceActivity = /** @class */ (function () {
    function UpdateDeviceActivity(payload) {
        this.payload = payload;
        this.type = UPDATE_DEVICE_ACTIVITY;
    }
    return UpdateDeviceActivity;
}());

var Reset = /** @class */ (function () {
    function Reset() {
        this.type = RESET;
    }
    return Reset;
}());

var RequestDevices = /** @class */ (function () {
    function RequestDevices() {
        this.type = REQUEST_DEVICES;
    }
    return RequestDevices;
}());

var RequestDevicesSuccess = /** @class */ (function () {
    function RequestDevicesSuccess(payload) {
        this.payload = payload;
        this.type = REQUEST_DEVICES_SUCCESS;
    }
    return RequestDevicesSuccess;
}());

var RequestDevicesFailure = /** @class */ (function () {
    function RequestDevicesFailure(payload) {
        this.payload = payload;
        this.type = REQUEST_DEVICES_FAILURE;
    }
    return RequestDevicesFailure;
}());

var GetDevicesStatistics = /** @class */ (function () {
    function GetDevicesStatistics() {
        this.type = GET_DEVICES_STATISTICS;
    }
    return GetDevicesStatistics;
}());

var GetDevicesStatisticsSuccess = /** @class */ (function () {
    function GetDevicesStatisticsSuccess(payload) {
        this.payload = payload;
        this.type = GET_DEVICES_STATISTICS_SUCCESS;
    }
    return GetDevicesStatisticsSuccess;
}());

var GetDevicesStatisticsFailure = /** @class */ (function () {
    function GetDevicesStatisticsFailure(payload) {
        this.payload = payload;
        this.type = GET_DEVICES_STATISTICS_FAILURE;
    }
    return GetDevicesStatisticsFailure;
}());

var RemoveDevice = /** @class */ (function () {
    function RemoveDevice(payload) {
        this.payload = payload;
        this.type = REMOVE_DEVICE;
    }
    return RemoveDevice;
}());

var RemoveDeviceSuccess = /** @class */ (function () {
    function RemoveDeviceSuccess(payload) {
        this.payload = payload;
        this.type = REMOVE_DEVICE_SUCCESS;
    }
    return RemoveDeviceSuccess;
}());

var RemoveDeviceFailure = /** @class */ (function () {
    function RemoveDeviceFailure(payload) {
        this.payload = payload;
        this.type = REMOVE_DEVICE_FAILURE;
    }
    return RemoveDeviceFailure;
}());

var RequestLatestVersion = /** @class */ (function () {
    function RequestLatestVersion() {
        this.type = REQUEST_LATEST_VERSION;
    }
    return RequestLatestVersion;
}());

var RequestLatestVersionSuccess = /** @class */ (function () {
    function RequestLatestVersionSuccess(payload) {
        this.payload = payload;
        this.type = REQUEST_LATEST_VERSION_SUCCESS;
    }
    return RequestLatestVersionSuccess;
}());

var RequestLatestVersionFailure = /** @class */ (function () {
    function RequestLatestVersionFailure(payload) {
        this.payload = payload;
        this.type = REQUEST_LATEST_VERSION_FAILURE;
    }
    return RequestLatestVersionFailure;
}());

var FindDevice = /** @class */ (function () {
    function FindDevice(payload) {
        this.payload = payload;
        this.type = FIND_DEVICE;
    }
    return FindDevice;
}());

var FindDeviceSuccess = /** @class */ (function () {
    function FindDeviceSuccess(payload) {
        this.payload = payload;
        this.type = FIND_DEVICE_SUCCESS;
    }
    return FindDeviceSuccess;
}());

var FindDeviceFailure = /** @class */ (function () {
    function FindDeviceFailure(payload) {
        this.payload = payload;
        this.type = FIND_DEVICE_FAILURE;
    }
    return FindDeviceFailure;
}());

var MuteDevice = /** @class */ (function () {
    function MuteDevice(payload) {
        this.payload = payload;
        this.type = MUTE_DEVICE;
    }
    return MuteDevice;
}());

var MuteDeviceSuccess = /** @class */ (function () {
    function MuteDeviceSuccess(payload) {
        this.payload = payload;
        this.type = MUTE_DEVICE_SUCCESS;
    }
    return MuteDeviceSuccess;
}());

var MuteDeviceFailure = /** @class */ (function () {
    function MuteDeviceFailure(payload) {
        this.payload = payload;
        this.type = MUTE_DEVICE_FAILURE;
    }
    return MuteDeviceFailure;
}());

var UpdateDevice = /** @class */ (function () {
    function UpdateDevice(payload) {
        this.payload = payload;
        this.type = UPDATE_DEVICE;
    }
    return UpdateDevice;
}());

var UpdateDeviceSuccess = /** @class */ (function () {
    function UpdateDeviceSuccess(payload) {
        this.payload = payload;
        this.type = UPDATE_DEVICE_SUCCESS;
    }
    return UpdateDeviceSuccess;
}());

var UpdateDeviceFailure = /** @class */ (function () {
    function UpdateDeviceFailure(payload) {
        this.payload = payload;
        this.type = UPDATE_DEVICE_FAILURE;
    }
    return UpdateDeviceFailure;
}());



/***/ }),

/***/ "./src/app/home/datasets/store/device.ts":
/*!***********************************************!*\
  !*** ./src/app/home/datasets/store/device.ts ***!
  \***********************************************/
/*! exports provided: initialState, reducer, getDevices, getCurrentDevice, getCameras, getAnalytics, getLatestVersion, getLatestMedia, getStatistics, getAnalyticsFromCamera */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "initialState", function() { return initialState; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "reducer", function() { return reducer; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getDevices", function() { return getDevices; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getCurrentDevice", function() { return getCurrentDevice; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getCameras", function() { return getCameras; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getAnalytics", function() { return getAnalytics; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getLatestVersion", function() { return getLatestVersion; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getLatestMedia", function() { return getLatestMedia; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getStatistics", function() { return getStatistics; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getAnalyticsFromCamera", function() { return getAnalyticsFromCamera; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");

var initialState = {
    cameras: [],
    currentDevice: null,
    analytics: {},
    activity: [],
    version: null,
    devicesAdded: true,
    statistics: null,
    error: null,
};
function reducer(state, action) {
    if (state === void 0) { state = initialState; }
    switch (action.type) {
        default: {
            return state;
        }
    }
}
var getDevices = function (state) { return state; };
var getCurrentDevice = function (state) { return state.currentDevice; };
var getCameras = function (state) { return state.cameras; };
var getAnalytics = function (state) { return state.analytics; };
var getLatestVersion = function (state) { return state.version; };
var getLatestMedia = function (state) { return state.activity; };
var getStatistics = function (state) { return state.statistics; };
var getAnalyticsFromCamera = function (state, key) {
    return state[key];
};


/***/ }),

/***/ "./src/app/home/datasets/store/effects.ts":
/*!************************************************!*\
  !*** ./src/app/home/datasets/store/effects.ts ***!
  \************************************************/
/*! exports provided: Effects */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Effects", function() { return Effects; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");


var Effects = /** @class */ (function () {
    function Effects() {
    }
    Effects = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Injectable"])()
    ], Effects);
    return Effects;
}());



/***/ }),

/***/ "./src/app/home/datasets/store/index.ts":
/*!**********************************************!*\
  !*** ./src/app/home/datasets/store/index.ts ***!
  \**********************************************/
/*! exports provided: Reducers, selectDeviceState, selectDeviceCameraState, getDevices, getCurrentDevice, getCameras, getAnalytics, getLatestVersion, getLatestMedia, getStatistics, getAnalyticsFromCamera, Effects */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Reducers", function() { return Reducers; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "selectDeviceState", function() { return selectDeviceState; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "selectDeviceCameraState", function() { return selectDeviceCameraState; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getDevices", function() { return getDevices; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getCurrentDevice", function() { return getCurrentDevice; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getCameras", function() { return getCameras; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getAnalytics", function() { return getAnalytics; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getLatestVersion", function() { return getLatestVersion; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getLatestMedia", function() { return getLatestMedia; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getStatistics", function() { return getStatistics; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getAnalyticsFromCamera", function() { return getAnalyticsFromCamera; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _ngrx_store__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @ngrx/store */ "./node_modules/@ngrx/store/fesm5/store.js");
/* harmony import */ var _device__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./device */ "./src/app/home/datasets/store/device.ts");
/* harmony import */ var _effects__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./effects */ "./src/app/home/datasets/store/effects.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "Effects", function() { return _effects__WEBPACK_IMPORTED_MODULE_3__["Effects"]; });





var Reducers = {
    cameras: _device__WEBPACK_IMPORTED_MODULE_2__["reducer"]
};
var selectDeviceState = Object(_ngrx_store__WEBPACK_IMPORTED_MODULE_1__["createFeatureSelector"])('devices');
var selectDeviceCameraState = Object(_ngrx_store__WEBPACK_IMPORTED_MODULE_1__["createSelector"])(selectDeviceState, function (state) { return state.cameras; });
var getDevices = Object(_ngrx_store__WEBPACK_IMPORTED_MODULE_1__["createSelector"])(selectDeviceCameraState, _device__WEBPACK_IMPORTED_MODULE_2__["getDevices"]);
var getCurrentDevice = Object(_ngrx_store__WEBPACK_IMPORTED_MODULE_1__["createSelector"])(selectDeviceCameraState, _device__WEBPACK_IMPORTED_MODULE_2__["getCurrentDevice"]);
var getCameras = Object(_ngrx_store__WEBPACK_IMPORTED_MODULE_1__["createSelector"])(selectDeviceCameraState, _device__WEBPACK_IMPORTED_MODULE_2__["getCameras"]);
var getAnalytics = Object(_ngrx_store__WEBPACK_IMPORTED_MODULE_1__["createSelector"])(selectDeviceCameraState, _device__WEBPACK_IMPORTED_MODULE_2__["getAnalytics"]);
var getLatestVersion = Object(_ngrx_store__WEBPACK_IMPORTED_MODULE_1__["createSelector"])(selectDeviceCameraState, _device__WEBPACK_IMPORTED_MODULE_2__["getLatestVersion"]);
var getLatestMedia = Object(_ngrx_store__WEBPACK_IMPORTED_MODULE_1__["createSelector"])(selectDeviceCameraState, _device__WEBPACK_IMPORTED_MODULE_2__["getLatestMedia"]);
var getStatistics = Object(_ngrx_store__WEBPACK_IMPORTED_MODULE_1__["createSelector"])(selectDeviceCameraState, _device__WEBPACK_IMPORTED_MODULE_2__["getStatistics"]);
var getAnalyticsFromCamera = function (key) {
    return Object(_ngrx_store__WEBPACK_IMPORTED_MODULE_1__["createSelector"])(getAnalytics, function (state) { return _device__WEBPACK_IMPORTED_MODULE_2__["getAnalyticsFromCamera"](state, key); });
};


/***/ })

}]);
//# sourceMappingURL=datasets-datasets-module.js.map