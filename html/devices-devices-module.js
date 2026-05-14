(window["webpackJsonp"] = window["webpackJsonp"] || []).push([["devices-devices-module"],{

/***/ "./node_modules/raw-loader/dist/cjs.js!./src/app/home/devices/blocks/device/device.component.html":
/*!********************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/home/devices/blocks/device/device.component.html ***!
  \********************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("<div class=\"col-lg-4 padding-bottom device-wrapper\">\n  <a [routerLink]=\"['/devices', cameraKey]\">\n    <div class=\"card\" [ngClass]=\"{'inactive': !active}\">\n      <div class=\"card-block\">\n        <div class=\"device-wrapper\">\n          <div class=\"device\">\n\n            <div class=\"type {{deviceType}}\"></div>\n\n            <div class=\"camera-name\">{{cameraName}}</div>\n\n            <div class=\"uptime\">\n              Device is online for {{uptime}}\n            </div>\n\n            <div [ngClass]=\"(active)?'status ok':'status not-ok'\">\n              <div class=\"last-updated\">Last updated {{secondsAgo}} seconds ago.</div>\n            </div>\n\n            <!--<div class=\"charts\">\n              <div class=\"chart temp-chart\">\n                <div #tempChart></div>\n                <div class=\"icon\"><i class=\"fa fa-thermometer-empty\" aria-hidden=\"true\"></i></div>\n                <div class=\"temperature\">{{lastTemperature}}°C</div>\n              </div>\n\n              <div class=\"chart wifi-chart\">\n                <div #wifiChart></div>\n                <div class=\"icon\"><i class=\"fa fa-wifi\" aria-hidden=\"true\"></i></div>\n                <div class=\"wifi\">{{lastWifiStrength}}%</div>\n              </div>\n            </div>-->\n          </div>\n        </div>\n      </div>\n      <div class=\"properties\">\n        <div class=\"col-md-4 number-of-images\" matTooltip=\"Number of images stored on this device\" matTooltipPosition=\"above\">\n          {{numberOfFiles}}\n          <span><i class=\"fa fa-file-video-o\" aria-hidden=\"true\"></i></span>\n        </div>\n        <div class=\"col-md-4 disk-size\" matTooltip=\"Percentage disk occupied\" matTooltipPosition=\"above\">\n          {{diskSize}}%\n          <span><i class=\"fa fa-database\" aria-hidden=\"true\"></i></span>\n        </div>\n        <div class=\"col-md-4 version\" matTooltip=\"Version of machinery running\" matTooltipPosition=\"above\">\n          v{{version}}\n        </div>\n      </div>\n    </div>\n  </a>\n  <div *ngIf=\"!active\" class=\"remove-device\" matTooltip=\"Remove device\" matTooltipPosition=\"above\">\n    <a (click)=\"removeDevice(event)\"><i class=\"fa fa-trash\"></i></a>\n  </div>\n</div>\n");

/***/ }),

/***/ "./node_modules/raw-loader/dist/cjs.js!./src/app/home/devices/blocks/new/new.component.html":
/*!**************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/home/devices/blocks/new/new.component.html ***!
  \**************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("<div class=\"add-device\">\n  <p class=\"lead\">\n    Before you will see your recordings shown up on Droptocloud EdgeVision, you first need to install and configure a CCTV Agent.  A CCTV Agent is a piece of software that processes a device, and will make recordings when a portion of the video stream has changed. These recordings will then be send to, and processed by the Droptocloud EdgeVision application.\n  </p>\n  <p>\n    After you've properly installed one or more CCTV Agents, you can link it to the Droptocloud EdgeVision application using your <a [routerLink]=\"['/subscription']\">cloud credentials</a>.\n    When linked successfully, your device will show up on the devices page.\n  </p>\n\n  <h2>Get started</h2>\n  <p>\n    We have different ways to get your CCTV Agent up and running. You can install the CCTV Agent using a prebuilt Docker container, inside your Kubernetes Cluster, on your Raspberry Pi (or any other compatible board) or on a simple VM. Please select the most appropriate solution to get started. Visit <a target=\"_blank\" href=\"https://doc.kerberos.io\">our documentation website to learn more</a>.\n  </p>\n\n  <mat-tab-group class=\"demo-tab-group\">\n    <mat-tab label=\"Docker\">\n      <div class=\"tab-content\">\n        <p>A Docker image (amd64, armv7, arm64) is <a href=\"https://hub.docker.com/u/kerberos/kerberos\" target=\"_blank\">available on the Docker Hub</a>. Before you can run this image you will have to get Docker installed.</p>\n        <ul>\n          <li>\n            <span class=\"step\">1</span>\n            <span class=\"text\">Install Docker on your system, and <a href=\"https://doc.kerberos.io/opensource/installation/#docker\" target=\"_blank\">read through the Docker installation method</a>.</span>\n          </li>\n          <li>\n            <span class=\"step\">3</span>\n            <span class=\"text\"><a href=\"/subscription\">Go to the plan page</a> on your cloud account and copy your cloud credentials.</span>\n          </li>\n          <li>\n            <span class=\"step\">4</span>\n            <span class=\"text\">When created successfully, you can navigate to the CCTV Factory interface, and enter your cloud credentials in your deployment of global configuration.</span>\n          </li>\n          <li>\n            <span class=\"step\">5</span>\n            <span class=\"text\">Your new CCTV Agent will show up on the devices page.</span>\n          </li>\n        </ul>\n      </div>\n    </mat-tab>\n    <mat-tab label=\"Kubernetes\">\n      <div class=\"tab-content\">\n        <p>If you want to manage CCTV Agents at scale with Kubernetes, then <a target=\"_blank\" href=\"https://doc.kerberos.io/factory/first-things-first/\">CCTV Factory is what you are looking for</a>.</p>\n        <ul>\n          <li>\n            <span class=\"step\">1</span>\n            <span class=\"text\">Setup a Kubernetes cluster or use your existing Kubernetes cluster.</span>\n          </li>\n          <li>\n            <span class=\"step\">2</span>\n            <span class=\"text\">Install the different components of <a target=\"_blank\" href=\"https://doc.kerberos.io/factory/first-things-first/\">CCTV Factory</a> in your cluster (if you need help get in touch with support).</span>\n          </li>\n          <li>\n            <span class=\"step\">3</span>\n            <span class=\"text\"><a href=\"/subscription\">Go to the plans & integrations page</a> on your Droptocloud EdgeVision account and copy your credentials.</span>\n          </li>\n          <li>\n            <span class=\"step\">4</span>\n            <span class=\"text\">When configured CCTV Factory successfully, you can modify the global settings, and enter your credentials.</span>\n          </li>\n          <li>\n            <span class=\"step\">5</span>\n            <span class=\"text\">All CCTV Agent you will now add, will show up on your devices page.</span>\n          </li>\n        </ul>\n      </div>\n    </mat-tab>\n    <mat-tab label=\"Raspberry Pi\">\n      <div class=\"tab-content\">\n        <p>KiOS is a custom linux OS, created for the Raspberry Pi, which runs Kerberos.io out-of-the-box. This is the most simple and basic installation procedure.</p>\n        <ul>\n          <li>\n            <span class=\"step\">1</span>\n            <span class=\"text\">Download <a target=\"_blank\" href=\"https://doc.kerberos.io/opensource/installation/#kios\">the KiOS installer</a></span>\n          </li>\n          <li>\n            <span class=\"step\">2</span>\n            <span class=\"text\">Open the installer, insert an SD card, and follow the different steps</span>\n          </li>\n          <li>\n            <span class=\"step\">3</span>\n            <span class=\"text\">Insert the SD card in your Raspberry Pi, and power on</span>\n          </li>\n          <li>\n            <span class=\"step\">4</span>\n            <span class=\"text\"><a href=\"/subscription\">Go to the plan page</a> on your cloud account and copy your cloud credentials</span>\n          </li>\n          <li>\n            <span class=\"step\">5</span>\n            <span class=\"text\">When configured succesfully, you can navigate to the web interface, and enter your cloud credentials</span>\n          </li>\n          <li>\n            <span class=\"step\">6</span>\n            <span class=\"text\">Your new device will show up</span>\n          </li>\n        </ul>\n      </div>\n    </mat-tab>\n    <mat-tab label=\"Other Microcontrollers\">\n      <div class=\"tab-content\">\n        <p>If you use Balena as your Device Management platform, <a href=\"https://doc.kerberos.io/opensource/installation/#balena\" target=\"_blank\">you want to read following documentation</a>.</p>\n        <ul>\n          <li>\n            <span class=\"step\">1</span>\n            <span class=\"text\">Connect your device to Balena and <a href=\"https://doc.kerberos.io/opensource/installation/#balena\" target=\"_blank\">install CCTV to your fleet</a>.</span>\n          </li>\n          <li>\n            <span class=\"step\">3</span>\n            <span class=\"text\">Once succesfully installed, <a href=\"/subscription\">go to the plan page</a> on your cloud account and copy your cloud credentials.</span>\n          </li>\n          <li>\n            <span class=\"step\">4</span>\n            <span class=\"text\">Navigate to the web interface using the Balena public link, and enter your cloud credentials.</span>\n          </li>\n          <li>\n            <span class=\"step\">5</span>\n            <span class=\"text\">Your new device will show up.</span>\n          </li>\n        </ul>\n      </div>\n    </mat-tab>\n    <mat-tab label=\"From source\">\n      <div class=\"tab-content\">\n        <p>If you don't want to install CCTV using the predefined installation methods, <a href=\"\" target=\"_blank\">you can always compile from source</a>.</p>\n        <ul>\n          <li>\n            <span class=\"step\">1</span>\n            <span class=\"text\">Follow the different steps on our <a target=\"_blank\" href=\"https://doc.kerberos.io/opensource/installation-advanced/\">Documentation website</a>.</span>\n          </li>\n          <li>\n            <span class=\"step\">2</span>\n            <span class=\"text\"><a href=\"/subscription\">Go to the plan page</a> on your cloud account and copy your cloud credentials.</span>\n          </li>\n          <li>\n            <span class=\"step\">3</span>\n            <span class=\"text\">When configured succesfully, you can navigate to the web interface, and enter your cloud credentials.</span>\n          </li>\n          <li>\n            <span class=\"step\">4</span>\n            <span class=\"text\">Your new device will show up.</span>\n          </li>\n        </ul>\n      </div>\n    </mat-tab>\n  </mat-tab-group>\n</div>\n");

/***/ }),

/***/ "./node_modules/raw-loader/dist/cjs.js!./src/app/home/devices/devices.component.html":
/*!*******************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/home/devices/devices.component.html ***!
  \*******************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("<Modal [open]=\"addDevice\" [closeEvent]=\"closeAllModals\" [draggable]=\"true\">\n  <ModalHeader [close]=\"this.closeAddDevice\">\n    <ng-container title>\n      Add an Agent\n    </ng-container>\n    <ng-container subtitle>\n      (device)\n    </ng-container>\n  </ModalHeader>\n  <ModalBody>\n    <ng-container content>\n      <NewComponent></NewComponent>\n    </ng-container>\n  </ModalBody>\n  <ModalActions>\n    <ng-container left>\n      <ButtonField (click)=\"this.closeAddDevice()\" text=\"Cancel & Close\" type=\"outlined\" action=\"cross-circle\"></ButtonField>\n    </ng-container>\n  </ModalActions>\n</Modal>\n\n<Modal [open]=\"openRemove\" [closeEvent]=\"closeAllModals\" [draggable]=\"true\">\n  <ModalHeader [close]=\"this.closeRemoveDevice\">\n    <ng-container title>\n      Remove Device \"{{this.deviceToBeRemoved.name}}\"?\n    </ng-container>\n  </ModalHeader>\n  <ModalBody>\n    <ng-container content>\n      <p>Are you sure you want to remove device <strong>{{this.deviceToBeRemoved.name}}</strong>?</p>\n    </ng-container>\n  </ModalBody>\n  <ModalActions>\n    <ng-container left>\n      <ButtonField (click)=\"this.closeRemoveDevice()\" text=\"Cancel\" type=\"outlined\" action=\"cross-circle\"></ButtonField>\n    </ng-container>\n    <ng-container right>\n      <ButtonField (click)=\"this.removeDevice()\" text=\"Yes, remove\" type=\"alert\" action=\"trash\"></ButtonField>\n    </ng-container>\n  </ModalActions>\n</Modal>\n\n<div class=\"devices\">\n\n  <Breadcrumb\n    icon=\"assignment\"\n    level1=\"Devices\"\n    level1link=\"\"\n    level2=\"Setup and manage your devices\"\n    activeLevel=\"1\">\n    <ButtonField  *ngIf=\"hideAddAgent === false\"\n      (click)=\"this.openAddDevice()\"\n      action=\"plus-circle\"\n      type=\"active\"\n      text=\"Add Agent\"></ButtonField>\n  </Breadcrumb>\n\n  <InfoBox *ngIf=\"plan && plan.name === ''\"\n           type=\"info\"\n           text=\"Before you can add your devices, you need to subscribe to a plan\"\n           [link]=\"['/subscription']\"></InfoBox>\n\n  <InfoBox *ngIf=\"devices.error\"\n           type=\"error\"\n           [text]=\"devices.error\"></InfoBox>\n\n  <div class=\"control-bar\">\n    <div class=\"filtering\">\n      <!-- @TODO: search not working -->\n      <SearchField [change]=\"searching\" placeholder=\"Search device...\"></SearchField>\n      <MultiSelect\n        [items]=\"sites\"\n        [selected]=\"selectedSites\"\n        [onChange]=\"onChangeSites\"\n        icon=\"sites\"\n        text=\"Site\"></MultiSelect>\n    </div>\n    <div class=\"sorting\">\n      <MultiToggle [hideText]=\"true\" [options]=\"['list', 'grid']\" [onChange]=\"onUpdateView\"></MultiToggle>\n    </div>\n  </div><!-- .control-bar -->\n\n  <DevicesList *ngIf=\"camerasFiltered.length\"\n               [removeDevice]=\"this.openRemoveDevice\"\n               [devices]=\"this.camerasFiltered\"\n               [cloudKey]=\"cloudKey\"\n               [user]=\"user\"\n               [layout]=\"viewStyle\"\n               [plan]=\"plan\"></DevicesList>\n\n  <!--div class=\"device-grid\">\n  </div>-->\n  <div class=\"placeholder\">\n    <Placeholder *ngIf=\"plan && plan.name !== '' && camerasFiltered.length === 0 && hideAddAgent === false\"\n                 title=\"Set up your first Agent\"\n                 description=\"To use Hub, first you need to configure one or more Agent. We support a wide range of IP cameras\"\n                 icon=\"plus-circle\"\n                 button=\"Add an Agent\"\n                 (click)=\"this.openAddDevice()\"></Placeholder>\n\n    <Placeholder *ngIf=\"plan && plan.name !== '' && camerasFiltered.length === 0 && hideAddAgent === true\"\n                 title=\"No devices available\"\n                 description=\"Contact your administrator to assign you one or more devices.\"></Placeholder>\n\n    <Placeholder *ngIf=\"(!plan || plan.name === '')  && hideAddAgent === false\"\n                 title=\"Subscribe to a plan\"\n                 description=\"Before you can connect Agents, you will need to subscribe to a plan, to receive your Hub credentials.\"\n                 icon=\"subscription\"\n                 button=\"Subscribe\"\n                 (click)=\"this.goToSubscriptions()\"></Placeholder>\n</div>\n");

/***/ }),

/***/ "./node_modules/raw-loader/dist/cjs.js!./src/app/home/devices/pages/device-detail/blocks/camerainformation/camerainformation.component.html":
/*!**************************************************************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/home/devices/pages/device-detail/blocks/camerainformation/camerainformation.component.html ***!
  \**************************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("<div class=\"new-camera\">\n  <h2>Device Information</h2>\n    <form *ngIf=\"cameraForm\" novalidate [formGroup]=\"cameraForm\">\n      <div class=\"grid-container --two-columns\">\n        <div class=\"column\">\n          <label [className]=\"this.cameraUpdated && this.cameraFormInvalidControls.indexOf('description') >= 0 ? 'error' : ''\">\n            Description\n            <input type=\"text\" (keyup)=\"this.changeDescription($event)\" placeholder=\"Briefly describe your device\" formControlName=\"description\">\n          </label>\n          <select-overlay [error]=\"this.cameraFormInvalidControls.indexOf('cameraBrand') >= 0\" label=\"device brand\" icon=\"camera\"  controlName=\"cameraBrand\" [parentForm]=\"cameraForm\" [default]=\"cameraBrand\" [value]=\"cameraBrand\" [onChange]=\"changeBrand\" placeholder=\"Search a brand\" [items]=\"brands\"></select-overlay>\n          <label [className]=\"this.cameraUpdated && this.cameraFormInvalidControls.indexOf('cameraModel') >= 0 ? 'error' : ''\">\n            Device model\n            <input type=\"text\" (keyup)=\"this.changeModel($event)\" placeholder=\"Specify your model\" formControlName=\"cameraModel\">\n          </label>\n        </div>\n\n        <div class=\"column\">\n          <div class=\"camera-color\">\n            <label [className]=\"this.cameraUpdated && this.cameraFormInvalidControls.indexOf('color') >= 0 ? 'error' : ''\">\n              badge color (HEX)\n              <input type=\"text\" formControlName=\"color\" cpOutputFormat=\"hex\" cpAlphaChannel=\"disabled\" [(colorPicker)]=\"color\" [value]=\"color\" (colorPickerChange)=\"this.colorPickerChange(color)\" placeholder=\"e.g. #CCC\" >\n            </label>\n            <CameraBadge *ngIf=\"color !== ''\" [color]=\"color\"></CameraBadge>\n          </div>\n          <DateInputField [error]=\"this.cameraUpdated && this.cameraFormInvalidControls.indexOf('installationDate') >= 0\" [onChange]=\"changeInstallationDate\" [value]=\"installationDate\" label=\"installation date\" controlName=\"installationDate\" [parentForm]=\"cameraForm\" placeholder=\"Choose a date\"></DateInputField>\n          <DateInputField [error]=\"this.cameraUpdated && this.cameraFormInvalidControls.indexOf('lastMaintenance') >= 0\" [onChange]=\"changeMaintenanceDate\" [value]=\"lastMaintenance\" label=\"last maintenance\" controlName=\"lastMaintenance\" [parentForm]=\"cameraForm\" placeholder=\"Choose a date\"></DateInputField>\n        </div>\n      </div><!-- .grid-container -->\n    </form>\n</div>\n");

/***/ }),

/***/ "./node_modules/raw-loader/dist/cjs.js!./src/app/home/devices/pages/device-detail/device-detail.component.html":
/*!*********************************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/home/devices/pages/device-detail/device-detail.component.html ***!
  \*********************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("<Modal class=\"modal\" [open]=\"editDevice\" [closeEvent]=\"closeAllModals\" [draggable]=\"true\">\n  <ModalHeader [close]=\"this.closeEditDevice\">\n    <ng-container title>\n      Edit device\n    </ng-container>\n    <ng-container subtitle></ng-container>\n  </ModalHeader>\n  <ModalBody>\n    <ng-container content>\n      <p>You can assign metadata to your devices so they are easier to find.</p>\n      <CameraInformation #cameraInformationChild [camera]=\"device\" [cameraBrands]=\"this.user.camera_brands\"></CameraInformation>\n    </ng-container>\n  </ModalBody>\n  <ModalActions>\n    <ng-container left>\n      <ButtonField (click)=\"this.closeEditDevice()\" text=\"Cancel & Close\" type=\"outlined\" action=\"cross-circle\"></ButtonField>\n    </ng-container>\n    <ng-container right>\n      <ButtonField (click)=\"this.updateCamera()\" text=\"Edit Device\" action=\"pen\"></ButtonField>\n    </ng-container>\n  </ModalActions>\n</Modal>\n\n<Modal class=\"modal\" [open]=\"deletePreset\" [closeEvent]=\"closeAllModals\" [draggable]=\"true\">\n  <ModalHeader [close]=\"this.hideDeletePreset\">\n    <ng-container title>\n      Delete preset\n    </ng-container>\n    <ng-container subtitle></ng-container>\n  </ModalHeader>\n  <ModalBody>\n    <ng-container content>\n      <p>Are you use you want to delete \"{{presetName}}\"?</p>\n    </ng-container>\n  </ModalBody>\n  <ModalActions>\n    <ng-container left>\n      <ButtonField (click)=\"this.hideDeletePreset()\" text=\"Cancel & Close\" type=\"outlined\" action=\"cross-circle\"></ButtonField>\n    </ng-container>\n    <ng-container right>\n      <ButtonField (click)=\"this.doDeletePreset()\" text=\"Yes, delete\" type=\"alert\" action=\"trash\"></ButtonField>\n    </ng-container>\n  </ModalActions>\n</Modal>\n\n<ng-container *ngIf=\"deviceLoading$ | async\">\n  <SpinnerComponent></SpinnerComponent>\n</ng-container>\n\n<div *ngIf=\"device && !(deviceLoading$ | async)\" class=\"device-detail\">\n  <Breadcrumb\n    icon=\"photo\"\n    level1=\"Devices\"\n    level1link=\"\"\n    level2=\"All devices\"\n    [level2link]=\"['/devices']\"\n    [level3]=\"this.device.cameraname\"\n    level3link=\"\"\n    level4=\"\"\n    level4link=\"\"\n    activeLevel=\"3\">\n    <ButtonField *ngIf=\"this.user.role === 'owner'\"\n      action=\"pen\"\n      type=\"active\"\n      text=\"Edit device\"\n      (click)=\"showEditDevice()\"></ButtonField>\n    <ButtonField *ngIf=\"this.secondsMuted > 0\"\n      action=\"video-off\"\n      type=\"active\"\n      text=\"Unmute device\"\n      (click)=\"muteDevice(0)\"></ButtonField>\n    <ButtonField *ngIf=\"this.secondsMuted <= 0\"\n                 action=\"video-off\"\n                 type=\"neutral\"\n                 text=\"Mute device\"\n                 (click)=\"muteDevice(15*60)\"></ButtonField>\n  </Breadcrumb>\n\n  <InfoBox *ngIf=\"this.secondsMuted > 0\" (click)=\"muteDevice(0)\" type=\"info\" text=\"This device has been muted, and will be active again in {{ this.secondsMuted }} minutes. Click to unmute.\"></InfoBox>\n\n  <div class=\"control-bar\">\n    <div (click)=\"changeToggle('overview')\" class=\"tab\" [ngClass]=\"{'active': isSelected('overview')}\">\n      <SvgIcon icon=\"search\"></SvgIcon>\n      <span>Details</span>\n    </div>\n    <div  *ngIf=\"this.user.role === 'owner'\" (click)=\"changeToggle('permissions')\" class=\"tab\" [ngClass]=\"{'active': isSelected('permissions')}\">\n       <SvgIcon icon=\"lock-locked\"></SvgIcon>\n       <span>Permissions</span>\n     </div>\n    <div *ngIf=\"this.remoteConfigAllowed && (this.remoteConfig === 0 || this.remoteConfig === 2)\" (click)=\"changeToggle('config')\" class=\"tab\" [ngClass]=\"{'active': isSelected('config')}\">\n       <SvgIcon icon=\"cog\"></SvgIcon>\n       <span>Remote Configuration</span>\n     </div>\n     <div *ngIf=\"this.ptzAllowed && (this.ptz === 0 || this.ptz > 1)\" (click)=\"changeToggle('ptz')\" class=\"tab\" [ngClass]=\"{'active': isSelected('ptz')}\">\n       <SvgIcon icon=\"queue\"></SvgIcon>\n       <span>PTZ</span>\n     </div>\n     <!--<div *ngIf=\"this.ptzAllowed && (this.ptz === 0 || this.ptz > 1)\" (click)=\"changeToggle('models')\" class=\"tab\" [ngClass]=\"{'active': isSelected('models')}\">\n       <SvgIcon icon=\"share\"></SvgIcon>\n       <span>Models</span>\n     </div>-->\n  </div><!-- .control-bar -->\n\n  <!-- When we update the config, we show a message -->\n  <InfoBox *ngIf=\"configUpdated\" type=\"info\" text=\"Your device was successfully updated, and restarted remotely.\"></InfoBox>\n\n  <!-- When we update the device, we show a message -->\n  <InfoBox *ngIf=\"deviceUpdated\" type=\"info\" text=\"Your device was successfully updated.\"></InfoBox>\n\n  <div *ngIf=\"isSelected('overview')\" class=\"overview grid-container --two-columns\">\n    <div>\n\n      <Block *ngIf=\"plan\" class=\"live-feed\">\n        <BlockHeader>\n          <SvgIcon icon=\"eye\"></SvgIcon>\n          <h1>Live feed</h1>\n        </BlockHeader>\n        <BlockBody>\n          <StreamComponent [deviceKey]=\"this.device.key\"\n                           [cloudKey]=\"this.cloudKey\"\n                           [encrypted]=\"this.hub_encryption\"\n                           [onvif]=\"this.device.onvif\"\n                           [onvifZoom]=\"this.device.onvif_zoom\"\n                           [onvifPanTilt]=\"this.device.onvif_pantilt\"\n                           [presets]=\"this.device.presets\"\n                           [onboardPresets]=\"this.device.onvif_presets_list\"\n                           [onboardIOs]=\"this.device.onvif_events_list\"\n                           [active]=\"this.device.active\"\n                           [permissions]=\"this.user.permissions.featurePermissions\"\n                           [devicePermissions]=\"this.device.featurePermissions\"\n                           [cameraConnected]=\"this.device.connected\"\n                           [hasBackChannel]=\"this.device.hasBackChannel\"\n                           [hdEnabled]=\"plan['level'] >= this.levels.Gold\"></StreamComponent>\n        </BlockBody>\n      </Block><!-- .live-feed -->\n\n      <Block class=\"latest-activity\">\n        <BlockHeader>\n          <SvgIcon icon=\"media\"></SvgIcon>\n          <h1>Latest activity</h1>\n        </BlockHeader>\n        <BlockBody>\n          <video-js *ngIf=\"device.latestMedia.src !== ''\" [spriteInterval]=\"1\" [options]=\"{ autoplay: false, controls: true, sources: [{ src: device.latestMedia.src, spriteThumbnails: { url: device.latestMedia.spriteFile }, type: 'video/mp4' }]}\"></video-js>\n          <div *ngIf=\"device.latestMedia.src === ''\"  class=\"wrapper latest-media-wrapper\">\n            <div class=\"stream offline\">\n              <section class=\"not-found\">\n                <div class=\"center\">\n                  <h1>No media</h1>\n                  <p>The device didn't uploaded any videos or images so far. Make sure it is properly configured.</p>\n                </div>\n              </section>\n            </div>\n          </div>\n\n        </BlockBody>\n      </Block><!-- .latest-activity -->\n\n      <Block class=\"camera-specs\">\n        <BlockHeader>\n          <SvgIcon icon=\"info-circle\"></SvgIcon>\n          <h1>ONVIF details</h1>\n        </BlockHeader>\n        <BlockBody>\n          <div class=\"details-overview\">\n            <div class=\"table\">\n              <div class=\"item\">\n                <div class=\"title\">Version</div>\n                <div class=\"value\" *ngIf=\"device.onvif === 'true'\">2.0.1</div>\n                <div class=\"value\" *ngIf=\"device.onvif !== 'true'\">No ONVIF support</div>\n              </div>\n              <div class=\"item\" *ngIf=\"device.onvif === 'true'\">\n                <div class=\"title\">Functions</div>\n                <div class=\"value\">\n                  <span class=\"tag\" *ngIf=\"device.onvif_zoom === 'true'\">Zoom</span>\n                  <span class=\"tag\" *ngIf=\"device.onvif_pantilt === 'true'\">Pan/tilt</span>\n                  <span class=\"tag\" *ngIf=\"device.onvif_presets === 'true'\">Presets</span>\n                  <span class=\"tag\" *ngIf=\"device.onvif_ios === 'true'\">Inputs & Outputs</span>\n                  <span class=\"tag\" *ngIf=\"device.hasBackChannel === 'true'\">Audio backchannel</span>\n                </div>\n              </div>\n              <div class=\"item\" *ngIf=\"device.onvif === 'true'\">\n                <div class=\"title\">IO</div>\n                <div class=\"value\">\n                  <span class=\"tag io\" *ngFor=\"let io of device.onvif_events_list\">\n                    <a class=\"io-item output status-{{io.value}}\" *ngIf=\"io.type === 'output'\" (click)=\"trigger(io.key)\" matTooltip=\"Click to trigger output\" matTooltipPosition=\"above\">\n                      <SvgIcon icon=\"alerts\"></SvgIcon> {{io.key}}\n                    </a>\n                    <a class=\"io-item input status-{{io.value}}\" *ngIf=\"io.type === 'input'\">{{io.key}}</a>\n                  </span>\n                  <p *ngIf=\"!device.onvif_events_list || device.onvif_events_list.length === 0\">No IOs found on device</p>\n                </div>\n              </div>\n              <div class=\"item\" *ngIf=\"device.onvif === 'true' && device.onvif_presets === 'true'\">\n                <div class=\"title\">Presets</div>\n                <div class=\"value grid\">\n                  <span class=\"list-box\" *ngFor=\"let preset of device.onvif_presets_list\">\n                    <a>{{preset.name}}</a>\n                  </span>\n                </div>\n              </div>\n            </div>\n          </div>\n        </BlockBody>\n      </Block><!-- .camera-specs -->\n    </div>\n    <div>\n\n      <Block class=\"camera-details\">\n        <BlockHeader>\n          <SvgIcon icon=\"info-circle\"></SvgIcon>\n          <h1>Device details</h1>\n        </BlockHeader>\n        <BlockBody>\n          <div class=\"details-overview\">\n            <div class=\"table\">\n              <div class=\"item\">\n                <div class=\"title\">Name</div>\n                <div class=\"value\">{{device.cameraname}}</div>\n              </div>\n              <div class=\"item\" *ngIf=\"this.user.role === 'owner' || this.user.role === 'admin'\">\n                <div class=\"title\">ID</div>\n                <div class=\"value id\">{{device.key}}</div>\n              </div>\n              <div class=\"item\">\n                <div class=\"title\">Description</div>\n                <div class=\"value\">{{device.description}}</div>\n                <InlineButtonField *ngIf=\"this.user.role === 'owner' || this.user.role === 'admin'\" class=\"callback\" title=\"Edit\" icon=\"pen-small\" [callback]=\"showEditDevice\"></InlineButtonField>\n              </div>\n              <div class=\"item\">\n                <div class=\"title\">Device color</div>\n                <div class=\"value\"><CameraBullet [color]=\"device.color\"></CameraBullet> {{device.color}}</div>\n                <InlineButtonField *ngIf=\"this.user.role === 'owner' || this.user.role === 'admin'\" class=\"callback\" title=\"Edit\" icon=\"pen-small\" [callback]=\"showEditDevice\"></InlineButtonField>\n              </div>\n              <div class=\"item\">\n                <div class=\"title\">Up time</div>\n                <div class=\"value\">{{device.active  ? device.uptime : \"not online\"}}</div>\n              </div>\n              <div class=\"item\">\n                <div class=\"title\">Boot time</div>\n                <div class=\"value\">{{device.active  ? device.boot_time : \"not online\"}}</div>\n              </div>\n              <div class=\"item\">\n                <div class=\"title\">Last heartbeat</div>\n                <div class=\"value\" *ngIf=\"device.lastHeartbeat < 100000\">{{device.lastHeartbeat}}s ago</div>\n                <div class=\"value\" *ngIf=\"device.lastHeartbeat > 100000\">Offline for a long time</div>\n              </div>\n              <div class=\"item\">\n                <div class=\"title\">Last upload</div>\n                <div class=\"value\" *ngIf=\"device.lastUpload < 100000\">{{device.lastUpload}}s ago</div>\n                <div class=\"value\" *ngIf=\"device.lastUpload > 100000\">Didn't upload for some time</div>\n              </div>\n              <div class=\"item\">\n                <div class=\"title\">Hostname</div>\n                <div class=\"value\">{{device.hostname}}</div>\n              </div>\n              <div class=\"item\">\n                <div class=\"title\">Architecture</div>\n                <div class=\"value\">{{device.architecture}}</div>\n              </div>\n              <div class=\"item\">\n                <div class=\"title\">Process Memory</div>\n                <div class=\"value progressbar grid-2\" matTooltip=\"{{this.bytesToMegaBytes(device.processMemory)}}MB / {{this.bytesToMegaBytes(device.totalMemory)}}MB\" matTooltipPosition=\"above\">\n                  <div class=\"memory\">{{this.roundToTwoDecimalPlaces(100*device.processMemory/device.totalMemory)}}%</div>\n                  <div>\n                    <ProgressBar [progress]=\"100*device.processMemory/device.totalMemory\"></ProgressBar>\n                  </div>\n                </div>\n              </div>\n              <div class=\"item\">\n                <div class=\"title\">Host Memory</div>\n                <div class=\"value progressbar grid-2\" matTooltip=\"{{this.bytesToMegaBytes(device.usedMemory)}}MB / {{this.bytesToMegaBytes(device.totalMemory)}}MB\" matTooltipPosition=\"above\">\n                  <div class=\"memory\">{{this.roundToTwoDecimalPlaces(100*device.usedMemory/device.totalMemory)}}%</div>\n                  <div>\n                    <ProgressBar [progress]=\"100*device.usedMemory/device.totalMemory\"></ProgressBar>\n                  </div>\n                </div>\n              </div>\n              <div class=\"item\">\n                <div class=\"title\">IPs</div>\n                <div class=\"value grid\">\n                  <span class=\"list-box\" *ngFor=\"let ip of device.ip_list\">\n                    <a>{{ip}}</a>\n                  </span>\n                </div>\n              </div>\n              <div class=\"item\">\n                <div class=\"title\">MACs</div>\n                <div class=\"value grid\">\n                  <span class=\"list-box\" *ngFor=\"let mac of device.mac_list\">\n                    <a>{{mac}}</a>\n                  </span>\n                </div>\n              </div>\n              <div class=\"item\">\n                <div class=\"title\">Current version</div>\n                <div class=\"value\">\n                  {{device.version}}\n                  <div class=\"agent-version\">\n                    <ng-container *ngIf=\"device.enterprise\">\n                      <SvgIcon icon=\"enterprise\"></SvgIcon>\n                      <span>Factory</span>\n                    </ng-container>\n                    <ng-container *ngIf=\"!device.enterprise\">\n                      <SvgIcon icon=\"opensource\"></SvgIcon>\n                      <span>Agent</span>\n                    </ng-container>\n                  </div>\n                </div>\n              </div>\n              <div class=\"item\" *ngIf=\"(this.user && this.user.role =='owner')\">\n                <div class=\"title\">Release</div>\n                <div class=\"value release\">\n                  <span *ngIf=\"device.release\">\n                    <a href=\"https://github.com/kerberos-io/agent/tree/{{device.release}}\" target=\"_blank\">{{device.release}}</a>\n                  </span>\n                  <span *ngIf=\"!device.release\">\n                    <a href=\"https://github.com/kerberos-io/agent\" target=\"_blank\">\n                      n/a\n                    </a>\n                  </span>\n                </div>\n              </div>\n            </div>\n          </div>\n        </BlockBody>\n      </Block><!-- .camera-details -->\n\n      <Block class=\"camera-specs\">\n        <BlockHeader>\n          <SvgIcon icon=\"info-circle\"></SvgIcon>\n          <h1>Device specs</h1>\n        </BlockHeader>\n        <BlockBody>\n          <div class=\"details-overview\">\n            <div class=\"table\">\n              <div class=\"item\">\n                <div class=\"title\">Type</div>\n                <div class=\"value\">{{device.cameratype}}</div>\n              </div>\n              <div class=\"item\">\n                <div class=\"title\">Brand</div>\n                <div class=\"value\">{{device.brand}}</div>\n                <InlineButtonField *ngIf=\"this.user.role === 'owner' || this.user.role === 'admin'\" class=\"callback\" icon=\"pen-small\" [callback]=\"showEditDevice\"></InlineButtonField>\n              </div>\n              <div class=\"item\">\n                <div class=\"title\">Model (version)</div>\n                <div class=\"value\">{{device.model}}</div>\n                <InlineButtonField *ngIf=\"this.user.role === 'owner' || this.user.role === 'admin'\" class=\"callback\" icon=\"pen-small\" [callback]=\"showEditDevice\"></InlineButtonField>\n              </div>\n              <div class=\"item\">\n                <div class=\"title\">Installation date</div>\n                <div class=\"value\">{{installationDate}}</div>\n                <InlineButtonField *ngIf=\"this.user.role === 'owner' || this.user.role === 'admin'\" class=\"callback\" icon=\"pen-small\" [callback]=\"showEditDevice\"></InlineButtonField>\n              </div>\n              <div class=\"item\">\n                <div class=\"title\">Last maintenance</div>\n                <div class=\"value\">{{lastMaintenance}}</div>\n                <InlineButtonField *ngIf=\"this.user.role === 'owner' || this.user.role === 'admin'\" class=\"callback\" icon=\"pen-small\" [callback]=\"showEditDevice\"></InlineButtonField>\n              </div>\n            </div>\n          </div>\n        </BlockBody>\n      </Block><!-- .camera-specs -->\n\n    </div>\n  </div><!-- .grid-container -->\n\n\n  <div *ngIf=\"isSelected('ptz')\" class=\"overview grid-container --two-columns\">\n    <div>\n      <Block *ngIf=\"plan\" class=\"live-feed\">\n        <BlockHeader>\n          <SvgIcon icon=\"eye\"></SvgIcon>\n          <h1>Live feed</h1>\n        </BlockHeader>\n        <BlockBody>\n          <StreamComponent [deviceKey]=\"this.device.key\"\n                           [cloudKey]=\"this.cloudKey\"\n                           [encrypted]=\"this.hub_encryption\"\n                           [onvif]=\"this.device.onvif\"\n                           [onvifZoom]=\"this.device.onvif_zoom\"\n                           [onvifPanTilt]=\"this.device.onvif_pantilt\"\n                           [presets]=\"this.device.presets\"\n                           [onboardPresets]=\"this.device.onvif_presets_list\"\n                           [active]=\"this.device.active\"\n                           [cameraConnected]=\"this.device.connected\"\n                           [hasBackChannel]=\"this.device.hasBackChannel\"\n                           [permissions]=\"this.user.permissions.featurePermissions\"\n                           [devicePermissions]=\"this.device.featurePermissions\"\n                           [hdEnabled]=\"plan['level'] >= this.levels.Gold\"></StreamComponent>\n        </BlockBody>\n      </Block><!-- .live-feed -->\n\n      <Block class=\"camera-specs\">\n        <BlockHeader>\n          <SvgIcon icon=\"info-circle\"></SvgIcon>\n          <h1>Device Preset List</h1>\n        </BlockHeader>\n        <BlockBody>\n          <div class=\"details-overview\">\n            <div class=\"table\">\n              <div class=\"item\" *ngIf=\"!this.device || !this.device.onvif_presets_list || this.device.onvif_presets_list.length === 0\">\n                <div class=\"title\">No presets added</div>\n              </div>\n              <div class=\"item\" *ngFor=\"let preset of this.device.onvif_presets_list\">\n                <div class=\"title\">{{preset.name}}</div>\n                <div class=\"value\">({{preset.token}})</div>\n                <ButtonField action=\"ptz-center\" text=\"\" type=\"\" (click)=\"GoToPreset(preset.token)\"></ButtonField>\n              </div>\n            </div>\n          </div>\n        </BlockBody>\n      </Block><!-- .camera-specs -->\n    </div>\n    <div>\n      <form *ngIf=\"presetForm\" novalidate [formGroup]=\"presetForm\" (ngSubmit)=\"this.addPreset()\">\n        <Block class=\"camera-specs\">\n          <BlockHeader>\n            <SvgIcon icon=\"info-circle\"></SvgIcon>\n            <h1>Create Preset</h1>\n          </BlockHeader>\n          <BlockBody class=\"--padded\">\n            <div class=\"details-overview\">\n\n              <BlockStatus *ngIf=\"this.device.onvif_zoom === 'false'  && this.device.onvif_pantilt === 'false'\"\n                type=\"error\"\n                [text]=\"'This device doesn\\'t support PTZ, cannot create a preset.'\"></BlockStatus>\n\n              <BlockStatus *ngIf=\"this.status.addPresetFailed\"\n                type=\"error\"\n                [text]=\"'Someting went wrong while creating the preset.'\"></BlockStatus>\n\n              <BlockStatus *ngIf=\"this.status.addPresetSuccess\"\n                type=\"success\"\n                [text]=\"'Preset was successfully created.'\"></BlockStatus>\n\n              <div class=\"grid-container --two-columns\">\n                <div>\n                  <label>\n                    Preset name\n                    <input type=\"text\" placeholder=\"A name for the preset\" formControlName=\"name\"/>\n                  </label>\n                </div>\n                <div>\n                  <label>\n                    Retrieve coordinates\n                    <input type=\"text\" placeholder=\"Absolute coordinates\" [value]=\"this.device.position ? this.device.position : ''\" formControlName=\"position\"/>\n                  </label>\n                </div>\n              </div>\n            </div>\n          </BlockBody>\n\n          <BlockFooter>\n            <div>\n              <ButtonField action=\"ptz-center\" text=\"Retrieve coordinates\" type=\"outlined\" (click)=\"this.getLocationPTZ()\" [disabled]=\"this.device.onvif_zoom === 'false'  && this.device.onvif_pantilt === 'false'\"></ButtonField>\n            </div>\n            <div>\n              <ButtonField action=\"save\" text=\"Add preset\" type=\"submit\" [disabled]=\"this.device.onvif_zoom === 'false'  && this.device.onvif_pantilt === 'false'\"></ButtonField>\n            </div>\n          </BlockFooter>\n        </Block><!-- .camera-specs -->\n      </form>\n\n      <Block class=\"camera-specs\">\n        <BlockHeader>\n          <SvgIcon icon=\"info-circle\"></SvgIcon>\n          <h1>Custom Preset List</h1>\n        </BlockHeader>\n        <BlockBody>\n          <div class=\"details-overview\">\n            <div class=\"--padded\" *ngIf=\"this.status.removePresetFailed\">\n              <BlockStatus\n                type=\"error\"\n                [text]=\"'Someting went wrong while removing the preset.'\"></BlockStatus>\n            </div>\n            <div class=\"--padded\" *ngIf=\"this.status.removePresetSuccess\">\n              <BlockStatus *ngIf=\"this.status.removePresetSuccess\"\n                type=\"success\"\n                [text]=\"'Preset was successfully removed.'\"></BlockStatus>\n            </div>\n            <div class=\"table\">\n              <div class=\"item\" *ngIf=\"!this.device || !this.device.presets || this.device.presets.length === 0\">\n                <div class=\"title\">No presets added</div>\n              </div>\n              <div class=\"item\" *ngFor=\"let preset of this.device.presets\">\n                <div class=\"title\">{{preset.name}}</div>\n                <div class=\"value\">({{preset.x}}, {{preset.y}}, {{preset.z}})</div>\n                <ButtonField action=\"ptz-center\" text=\"\" type=\"\" (click)=\"UpdatePTZPosition(preset.x,preset.y,preset.z)\"></ButtonField>\n                <ButtonField action=\"cross\" text=\"\" type=\"outlined\" (click)=\"showDeletePreset(preset.name)\"></ButtonField>\n              </div>\n            </div>\n          </div>\n        </BlockBody>\n      </Block><!-- .camera-specs -->\n    </div>\n  </div>\n\n  <div *ngIf=\"isSelected('cameras')\" class=\"counting\">\n        <div *ngFor=\"let device of shadowCopyRegions\">\n          <CanvasDraw\n            [device]=\"device.key\"\n            [media]=\"device.latestMedia\"\n            [polylines]=\"device.regions\"\n            [onAddRegion]=\"onAddRegion\"\n            [onUpdateRegion]=\"onUpdateRegion\"\n            [onDeleteRegion]=\"onDeleteRegion\"\n          ></CanvasDraw>\n        </div>\n  </div>\n\n  <div *ngIf=\"isSelected('config')\" class=\"overview grid-container --two-columns\">\n    <div>\n      <form novalidate [formGroup]=\"configForm\"  (ngSubmit)=\"updateConfig()\">\n        <Block class=\"general-settings no-padding\">\n          <BlockHeader>\n            <SvgIcon icon=\"cog\"></SvgIcon>\n            <h1>General settings</h1>\n          </BlockHeader>\n          <BlockBody *ngIf=\"config === null\"  class=\"--padded\">\n            <BlockStatus type=\"info\"\n            [text]=\"'Waiting for config from remote agent'\"></BlockStatus>\n            <div class=\"loading\">\n              <div class=\"loader\">Loading...</div>\n            </div>\n          </BlockBody>\n          <BlockBody *ngIf=\"config !== null\"  class=\"--padded\">\n            <p>General settings allow you to configure your device on a higher level.</p>\n            <div class=\"grid-container --two-columns\">\n              <label>\n                KEY\n                <input type=\"text\" placeholder=\"Key\" readonly [value]=\"config.key\">\n              </label>\n              <label>\n                DEVICE NAME\n                <input type=\"text\" placeholder=\"Device Name\" readonly [value]=\"config.name\">\n              </label>\n              <label>\n                FRIENDLY NAME\n                <input type=\"text\" placeholder=\"Friendly Name\" formControlName=\"friendly_name\" [value]=\"config.friendly_name\">\n              </label>\n            </div>\n          </BlockBody>\n          <BlockFooter *ngIf=\"config !== null\">\n            <div></div>\n            <div>\n              <ButtonField *ngIf=\"configUpdating\" action=\"loading\" text=\"Updating config\" type=\"transparent\"></ButtonField>\n              <ButtonField *ngIf=\"!configUpdating\" action=\"save\" text=\"Update config\" type=\"submit\"></ButtonField>\n            </div>\n          </BlockFooter>\n        </Block><!-- .camera-specs -->\n\n        <Block class=\"region-settings no-padding\">\n          <BlockHeader>\n            <SvgIcon icon=\"group\"></SvgIcon>\n            <h1>Region Of Interest</h1>\n          </BlockHeader>\n          <BlockBody *ngIf=\"config === null\" class=\"--padded\">\n            <BlockStatus type=\"info\"\n            [text]=\"'Waiting for config from remote agent'\"></BlockStatus>\n            <div class=\"loading\">\n              <div class=\"loader\">Loading...</div>\n            </div>\n          </BlockBody>\n          <BlockBody *ngIf=\"config !== null\" class=\"--padded\">\n            <p>By defining one or more regions, motion will be tracked only in the regions you have defined.</p>\n            <div class=\"grid-container --one-column\">\n              <CanvasDraw type=\"polygon\"\n                          [device]=\"device.key\"\n                          [cloudKey]=\"cloudKey\"\n                          [polygons]=\"motionRegions\"\n                          [fallbackDimensionsByDevice]=\"regionFallbackDimensionsByDevice\"\n                          [onAddRegion]=\"onAddRegion\"\n                          [onUpdateRegion]=\"onUpdateRegion\"\n                          [onDeleteRegion]=\"onDeleteRegion\"></CanvasDraw>\n            </div>\n          </BlockBody>\n          <BlockFooter *ngIf=\"config !== null\">\n            <div></div>\n            <div>\n              <ButtonField *ngIf=\"configUpdating\" action=\"loading\" text=\"Updating region\" type=\"transparent\" ></ButtonField>\n              <ButtonField *ngIf=\"!configUpdating\" action=\"save\" text=\"Update region\" type=\"submit\"></ButtonField>\n            </div>\n          </BlockFooter>\n        </Block><!-- .camera-specs -->\n\n      </form>\n    </div>\n    <div>\n\n\n\n      <!--<Block class=\"camera-specs\">\n        <BlockHeader>\n          <SvgIcon icon=\"cog\"></SvgIcon>\n          <h1>CCTV Factory</h1>\n        </BlockHeader>\n        <BlockBody>\n          <div class=\"details-overview\">\n            <div class=\"table\">\n              <div class=\"item\">\n                <div class=\"title\">Factory Version</div>\n                <div class=\"value\">1.0.5</div>\n              </div>\n              <div class=\"item\">\n                <div class=\"title\">Agent Version</div>\n                <div class=\"value release\">\n                  <span *ngIf=\"device.release\">\n                    <a href=\"https://github.com/kerberos-io/agent/tree/{{device.release}}\" target=\"_blank\">{{device.release}}</a>\n                  </span>\n                  <span *ngIf=\"!device.release\">\n                    <a href=\"https://github.com/kerberos-io/agent\" target=\"_blank\">\n                      n/a\n                    </a>\n                  </span>\n                </div>\n              </div>\n            </div>\n          </div>\n        </BlockBody>\n        <BlockFooter>\n          <div>\n            <ButtonField action=\"refresh\" text=\"Reboot Agent\" type=\"outlined\"></ButtonField>\n          </div>\n          <div>\n            <ButtonField action=\"save\" text=\"Update Agent Version\" type=\"submit\"></ButtonField>\n          </div>\n        </BlockFooter>\n      </Block>-->\n      <!-- .camera-specs -->\n\n      <form novalidate [formGroup]=\"configForm\"  (ngSubmit)=\"updateConfig()\">\n\n        <Block class=\"camera-settings no-padding\">\n          <BlockHeader>\n            <SvgIcon icon=\"camera\"></SvgIcon>\n            <h1>Device settings</h1>\n          </BlockHeader>\n          <BlockBody *ngIf=\"config === null\" class=\"--padded\">\n            <BlockStatus type=\"info\"\n            [text]=\"'Waiting for config from remote agent'\"></BlockStatus>\n            <div class=\"loading\">\n              <div class=\"loader\">Loading...</div>\n            </div>\n          </BlockBody>\n          <BlockBody *ngIf=\"config !== null\" class=\"--padded\">\n            <p>Device settings are required to make a connection to your device of choice.</p>\n            <div class=\"grid-container --one-column\">\n              <label>\n                RTSP\n                <input type=\"text\" placeholder=\"RTSP Url\" formControlName=\"rtsp\">\n              </label>\n              <div *ngIf=\"this.config.capture.ipcamera.rtsp !== undefined && this.config.capture.ipcamera.rtsp !== ''\" class=\"grid-container --two-columns\">\n                <label>\n                  Width\n                  <input type=\"text\" placeholder=\"Width\" formControlName=\"width\" readonly />\n                </label>\n                <label>\n                  Height\n                  <input type=\"text\" placeholder=\"Height\" formControlName=\"height\" readonly />\n                </label>\n              </div>\n              <hr/>\n              <label>\n                SUB RTSP\n                <input type=\"text\" placeholder=\"Sub RTSP Url\" formControlName=\"sub_rtsp\">\n              </label>\n              <div *ngIf=\"this.config.capture.ipcamera.sub_rtsp !== undefined && this.config.capture.ipcamera.sub_rtsp !== ''\" class=\"grid-container --two-columns\">\n                <label>\n                  Width\n                  <input type=\"text\" placeholder=\"Width\" formControlName=\"sub_width\" readonly />\n                </label>\n                <label>\n                  Height\n                  <input type=\"text\" placeholder=\"Height\" formControlName=\"sub_height\" readonly />\n                </label>\n              </div>\n              <hr/>\n              <label>\n                  Base width\n                  <input type=\"text\" placeholder=\"Base Width\" formControlName=\"base_width\" readonly />\n                </label>\n                <label>\n                  Base height\n                  <input type=\"text\" placeholder=\"Base Height\" formControlName=\"base_height\" readonly />\n                </label>\n            </div>\n          </BlockBody>\n          <BlockFooter *ngIf=\"config !== null\">\n            <div></div>\n            <div>\n              <ButtonField *ngIf=\"configUpdating\" action=\"loading\" text=\"Updating config\" type=\"transparent\"></ButtonField>\n              <ButtonField *ngIf=\"!configUpdating\" action=\"save\" text=\"Update config\" type=\"submit\"></ButtonField>\n            </div>\n          </BlockFooter>\n        </Block>\n\n        <Block class=\"onvif-settings no-padding\">\n          <BlockHeader>\n            <SvgIcon icon=\"camera\"></SvgIcon>\n            <h1>ONVIF settings</h1>\n          </BlockHeader>\n          <BlockBody *ngIf=\"config === null\" class=\"--padded\">\n            <BlockStatus type=\"info\"\n            [text]=\"'Waiting for config from remote agent'\"></BlockStatus>\n            <div class=\"loading\">\n              <div class=\"loader\">Loading...</div>\n            </div>\n          </BlockBody>\n          <BlockBody *ngIf=\"config !== null\" class=\"--padded\">\n            <p>Credentials to communicate with ONVIF capabilities. These are used for PTZ or other capabilities provided by the device.\n            </p>\n            <div class=\"grid-container --one-column\">\n\n              <label>\n                XADDR\n                <input type=\"text\" placeholder=\"ONVIF xaddr\" formControlName=\"onvif_xaddr\">\n              </label>\n              <label>\n                USERNAME\n                <input type=\"text\" placeholder=\"ONVIF username\" formControlName=\"onvif_username\">\n              </label>\n              <label>\n                PASSWORD\n                <input type=\"text\" placeholder=\"ONVIF password\" formControlName=\"onvif_password\">\n              </label>\n            </div>\n          </BlockBody>\n          <BlockFooter *ngIf=\"config !== null\">\n            <div></div>\n            <div>\n              <ButtonField *ngIf=\"configUpdating\" action=\"loading\" text=\"Updating config\" type=\"transparent\"></ButtonField>\n              <ButtonField *ngIf=\"!configUpdating\" action=\"save\" text=\"Update config\" type=\"submit\"></ButtonField>\n            </div>\n          </BlockFooter>\n        </Block>\n\n\n        <!--<Block class=\"camera-settings no-padding\">\n          <BlockHeader>\n            <SvgIcon icon=\"camera\"></SvgIcon>\n            <h1>Video/Audio settings</h1>\n          </BlockHeader>\n          <BlockBody *ngIf=\"config === null\" class=\"--padded\">\n            <BlockStatus type=\"info\"\n            [text]=\"'Waiting for config from remote agent'\"></BlockStatus>\n            <div class=\"loading\">\n              <div class=\"loader\">Loading...</div>\n            </div>\n          </BlockBody>\n          <BlockBody *ngIf=\"config !== null\" class=\"--padded\">\n            <p>The  video and audio settings of the remote camera. We retrieve and update these settings through ONVIF, make sure you have ONVIF properly configured.</p>\n            <div class=\"grid-container --one-column\">\n              <h4>Main stream</h4>\n              <label>\n                Resolution\n                <input type=\"text\" placeholder=\"Resolution\" formControlName=\"main_resolution\">\n              </label>\n              <label>\n                Framerate\n                <input type=\"text\" placeholder=\"Framerate\" formControlName=\"main_framerate\">\n              </label>\n              <label>\n                Video codec\n                <input type=\"text\" placeholder=\"Codec (H264/H265)\" formControlName=\"main_video_codec\">\n              </label>\n              <label>\n                Audio codec\n                <input type=\"text\" placeholder=\"Codec (PCMU, AAC)\" formControlName=\"main_audio_codec\">\n              </label>\n              <h4>Sub stream</h4>\n              <label>\n                Resolution\n                <input type=\"text\" placeholder=\"Resolution\" formControlName=\"sub_resolution\">\n              </label>\n              <label>\n                Framerate\n                <input type=\"text\" placeholder=\"Framerate\" formControlName=\"sub_framerate\">\n              </label>\n              <label>\n                Video codec\n                <input type=\"text\" placeholder=\"Codec (H264/H265)\" formControlName=\"sub_video_codec\">\n              </label>\n              <label>\n                Audio codec\n                <input type=\"text\" placeholder=\"Codec (PCMU, AAC)\" formControlName=\"sub_audio_codec\">\n              </label>\n            </div>\n          </BlockBody>\n          <BlockFooter *ngIf=\"config !== null\">\n            <div></div>\n            <div>\n              <ButtonField *ngIf=\"configUpdating\" action=\"loading\" text=\"Updating config\" type=\"transparent\"></ButtonField>\n              <ButtonField *ngIf=\"!configUpdating\" action=\"save\" text=\"Update config\" type=\"submit\"></ButtonField>\n            </div>\n          </BlockFooter>\n        </Block>-->\n      </form>\n    </div>\n  </div>\n\n  <div *ngIf=\"isSelected('permissions')\" class=\"permissions overview grid-container --two-columns\">\n      <div>\n        <form novalidate [formGroup]=\"permissionForm\"  (ngSubmit)=\"updatePermissions()\">\n          <Block class=\"general-settings no-padding\">\n            <BlockHeader>\n              <SvgIcon icon=\"cog\"></SvgIcon>\n              <h1>Device Permissions</h1>\n            </BlockHeader>\n            <BlockBody class=\"--padded\">\n                <SelectInputField icon=\"media\" label=\"Live view\" [placeholder]=\"this.liveviewDefaultText\" controlName=\"liveview\" [parentForm]=\"permissionForm\" [items]=\"liveviewOptions\" [value]=\"liveview\" [default]=\"liveviewDefault\" [onChange]=\"changeLiveviewSelection\"></SelectInputField>\n                <!--<SelectInputField icon=\"mic\" label=\"Bi-directional audio - Talk back\" placeholder=\"Allow to talk through device\" controlName=\"talk\" [parentForm]=\"roleForm\" [items]=\"talkOptions\" [value]=\"talk\" [default]=\"talkDefault\" [onChange]=\"changeTalkSelection\"></SelectInputField>-->\n                <SelectInputField icon=\"queue\" label=\"Pan/Tilt - Zoom\" [placeholder]=\"this.ptzDefaultText\" controlName=\"ptz\" [parentForm]=\"permissionForm\" [items]=\"ptzOptions\" [value]=\"ptz\" [default]=\"ptzDefault\" [onChange]=\"changePTZSelection\"></SelectInputField>\n                <!--<SelectInputField icon=\"media\" label=\"Tasks\" placeholder=\"Allow to create tasks\" controlName=\"tasks\" [parentForm]=\"roleForm\" [items]=\"tasksOptions\" [value]=\"tasks\" [default]=\"tasksDefault\" [onChange]=\"changeTasksSelection\"></SelectInputField>-->\n                <SelectInputField icon=\"camera\" label=\"Remote configuration\" [placeholder]=\"this.remoteConfigDefaultText\"  controlName=\"remoteConfig\" [parentForm]=\"permissionForm\" [items]=\"remoteConfigOptions\" [value]=\"remoteConfig\" [default]=\"remoteConfigDefault\" [onChange]=\"changeRemoteConfigSelection\"></SelectInputField>\n                <!--<SelectInputField icon=\"share\" label=\"Models\" [placeholder]=\"this.modelsConfigDefaultText\"  controlName=\"models\" [parentForm]=\"permissionForm\" [items]=\"modelsConfigOptions\" [value]=\"modelsConfig\" [default]=\"modelsConfigDefault\" [onChange]=\"changeModelsConfigSelection\"></SelectInputField>-->\n            </BlockBody>\n            <BlockFooter>\n              <div></div>\n              <div>\n                <ButtonField *ngIf=\"deviceUpdating\" action=\"loading\" text=\"Updating permissions\" type=\"transparent\"></ButtonField>\n                <ButtonField *ngIf=\"!deviceUpdating\" action=\"save\" text=\"Update permissions\" type=\"submit\"></ButtonField>\n              </div>\n            </BlockFooter>\n          </Block><!-- .camera-specs -->\n        </form>\n      </div>\n      <div>\n          <Block class=\"permission-overview no-padding\">\n            <BlockHeader>\n              <SvgIcon icon=\"cog\"></SvgIcon>\n              <h1>Permissions overview</h1>\n            </BlockHeader>\n            <BlockBody class=\"--padded\">\n              <p>This device will have following permissions:</p>\n              <ul>\n                <li class=\"tag\">\n                  PTZ: {{this.ptz === 0 ? this.ptzDefaultText : this.ptzText}}\n                </li>\n                <li class=\"tag\">\n                  Liveview: {{this.liveview === 0 ? this.liveviewDefaultText : this.liveviewText}}\n                </li>\n                <li class=\"tag\">\n                  Remote Configuration: {{this.remoteConfig === 0 ? this.remoteConfigDefaultText : this.remoteConfigText}}\n                </li>\n              </ul>\n            </BlockBody>\n          </Block><!-- .camera-specs -->\n      </div>\n  </div>\n\n  <div *ngIf=\"isSelected('models')\" class=\"permissions overview grid-container --two-columns\">\n    <div>\n      <form novalidate [formGroup]=\"permissionForm\"  (ngSubmit)=\"updatePermissions()\">\n        <Block class=\"general-settings no-padding\">\n          <BlockHeader>\n            <SvgIcon icon=\"cog\"></SvgIcon>\n            <h1>Machine learning models</h1>\n          </BlockHeader>\n          <BlockBody class=\"--padded\">\n              <SelectInputField label=\"Yolov3\" [placeholder]=\"this.modelDefaultText\" controlName=\"liveview\" [parentForm]=\"permissionForm\" [items]=\"modelOptions\" [value]=\"liveview\" [default]=\"liveviewDefault\" [onChange]=\"changeLiveviewSelection\"></SelectInputField>\n              <SelectInputField label=\"Yolov7\" [placeholder]=\"this.modelDefaultText\" controlName=\"ptz\" [parentForm]=\"permissionForm\" [items]=\"modelOptions\" [value]=\"ptz\" [default]=\"ptzDefault\" [onChange]=\"changePTZSelection\"></SelectInputField>\n              <SelectInputField label=\"Face Redaction\" [placeholder]=\"this.modelDefaultText\"  controlName=\"remoteConfig\" [parentForm]=\"permissionForm\" [items]=\"modelOptions\" [value]=\"remoteConfig\" [default]=\"remoteConfigDefault\" [onChange]=\"changeRemoteConfigSelection\"></SelectInputField>\n              <SelectInputField label=\"License Plate Recognition\" [placeholder]=\"this.modelDefaultText\"  controlName=\"remoteConfig\" [parentForm]=\"permissionForm\" [items]=\"modelOptions\" [value]=\"remoteConfig\" [default]=\"remoteConfigDefault\" [onChange]=\"changeRemoteConfigSelection\"></SelectInputField>\n          </BlockBody>\n          <BlockFooter>\n            <div></div>\n            <div>\n              <ButtonField *ngIf=\"deviceUpdating\" action=\"loading\" text=\"Updating permissions\" type=\"transparent\"></ButtonField>\n              <ButtonField *ngIf=\"!deviceUpdating\" action=\"save\" text=\"Update permissions\" type=\"submit\"></ButtonField>\n            </div>\n          </BlockFooter>\n        </Block><!-- .camera-specs -->\n      </form>\n    </div>\n    <div>\n        <Block class=\"permission-overview no-padding\">\n          <BlockHeader>\n            <SvgIcon icon=\"cog\"></SvgIcon>\n            <h1>Models activated</h1>\n          </BlockHeader>\n          <BlockBody class=\"--padded\">\n            <p>For this device following models will be executed:</p>\n            <ul>\n              <li class=\"tag\">\n                Yolov3: {{this.ptz === 0 ? this.modelDefaultText : this.modelText}}\n              </li>\n              <li class=\"tag\">\n                Yolov7: {{this.liveview === 0 ? this.modelDefaultText : this.modelText}}\n              </li>\n              <li class=\"tag\">\n                Face redaction: {{this.remoteConfig === 0 ? this.modelDefaultText : this.modelText}}\n              </li>\n              <li class=\"tag\">\n                License plate recognition: {{this.remoteConfig === 0 ? this.modelDefaultText : this.modelText}}\n              </li>\n            </ul>\n          </BlockBody>\n        </Block><!-- .camera-specs -->\n    </div>\n  </div>\n\n</div>\n");

/***/ }),

/***/ "./src/app/home/devices/blocks/device/device.component.scss":
/*!******************************************************************!*\
  !*** ./src/app/home/devices/blocks/device/device.component.scss ***!
  \******************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("/*\n  Override SASS' handling of HSL(a) color functions, don't touch it and let CSS handle it itself.\n  This will enable the trick with variable alpha channels for CSS color variables (see below).\n*/\n/*\n  Function for defining (not only) vertical rhythm by multiplies of 12px\n    Examples:\n    width: size(2); (equals to \"width: 24px;\")\n    line-height: size(3); (equals to \"line-height: 36px;\")\n*/\n/*\n  Responsivity mixin for custom min-width styles\n    Examples:\n    @include break-from(450px) { ... }\n*/\n/*\n  Shared loading shimmer.\n  Keep size/radius/background-color in components so they can override per-use.\n*/\n:root {\n  /*\n    Usage:\n    - regular colors: \"color: var(--hub);\"\n    - transparent colors: \"color: hsla(var(--hub-hsl), 0.3);\" (mind the \"-hsl\" suffix in variable)\n  */\n  --hub: #84569f;\n  --hub-hsl: 278, 30%, 48%;\n  --hub-darker: hsl(278, 34%, 31%);\n  --hub-darker-hsl: 278, 34%, 31%;\n  --hub-transparent: hsla(278, 30%, 48%, 0.5);\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --enterprise: hsl(162, 24%, 38%);\n  --enterprise-hsl: 162, 24%, 38%;\n  --enterprise-darker: hsl(162, 26%, 26%);\n  --enterprise-darker-hsl: 162, 26%, 26%;\n  --vault: hsl(229, 25%, 45%);\n  --vault-hsl: 229, 25%, 45%;\n  --vault-darker: hsl(230, 28%, 31%);\n  --vault-darker-hsl: 230, 28%, 31%;\n  --secondary: hsl(0, 3%, 41%);\n  --secondary-hsl: 0, 3%, 41%;\n  --secondary-darker: hsl(0, 3%, 48%);\n  --secondary-darker-hsl: 0, 3%, 48%;\n  --text: hsl(0, 3%, 15%);\n  --text-hsl: 0, 3%, 15%;\n  --text-muted: hsl(0, 3%, 41%);\n  --text-muted-hsl: 0, 3%, 41%;\n  --text-light: hsl(0, 5%, 63%);\n  --text-light-hsl: 0, 5%, 63%;\n  --text-darker: hsl(0, 3%, 0%);\n  --card: hsl(0, 0%, 100%);\n  --card-hsl: 0, 0%, 100%;\n  --card-muted: hsl(0, 0%, 98%);\n  --card-muted-hsl: 0, 0%, 98%;\n  --card-transparent: hsla(0, 0%, 100%, 0.91);\n  --info: hsl(205, 74%, 53%);\n  --info-hsl: 205, 74%, 53%;\n  --info-darker: hsl(205, 71%, 41%);\n  --info-darker-hsl: 205, 71%, 41%;\n  --success: hsl(131, 31%, 52%);\n  --success-light: hsl(131, 100%, 90%);\n  --success-hsl: 131, 31%, 52%;\n  --success-darker: hsl(130, 35%, 39%);\n  --success-darker-hsl: 130, 35%, 39%;\n  --warning: hsl(47, 86%, 47%);\n  --warning-hsl: 47, 86%, 47%;\n  --alert: hsl(2, 58%, 48%);\n  --alert-darker: hsl(2, 63%, 36%);\n  --alert-darker-hsl: 2, 63%, 36%;\n  --alert-hsl: 2, 58%, 48%;\n  --gold: hsl(51, 100%, 48%);\n  --gold-darker: hsl(51, 100%, 36%);\n  --gold-darker-hsl: 51, 100%, 36%;\n  --gold-hsl: 51, 100%, 48%;\n  --bg: hsl(0, 5%, 93%);\n  --bg-hsl: 0, 5%, 93%;\n  --bg-muted: hsl(0, 4%, 89%);\n  --bg-muted-hsl: 0, 4%, 89%;\n  --bg-white: hsl(0, 0%, 100%);\n  --bg-white-hsl: 0, 0%, 100%;\n  --bg-active: hsla(0, 0%, 0%, 0.1);\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, #b255b4 58.33%, var(--oss) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, #b255b4 100%);\n  --border-gradient: linear-gradient(90deg, hsla(278, 30%, 48%, 1) 0%, rgb(241, 48, 41) 100%);\n  --device-active: hsla(131, 31%, 52%, 1);\n  --device-inactive: hsla(0, 3%, 41%, 1);\n  --device-idle: hsla(47, 86%, 47%, 1);\n  --device-motion: hsla(2, 58%, 48%, 1);\n  --marker: hsla(47, 86%, 47%, 1);\n  --link: var(--hub);\n  --media-controls: hsla(0, 0%, 100%, 1);\n  --media-controls-bg: hsla(0, 0%, 0%, 1);\n  --media-controls-bg-light: hsla(0, 0%, 0%, 0.7);\n  --media-bar-progress: hsla(0, 0%, 100%, 0.5);\n  --media-bar-hover: hsla(0, 0%, 100%, 0.8);\n  --media-bar-detection: hsla(278, 30%, 48%, 1);\n  --media-bar-detection-highlight: hsla(47, 86%, 47%, 1);\n  --radius: 4px;\n  --main-content-gutter: 24px;\n  --grid-columns: 1fr;\n}\n:root .game2reel {\n  --hub: hsl(49 100% 50%);\n  --hub-hsl: 49 100% 50%;\n  --hub-darker: hsl(49, 100%, 40%);\n  --hub-darker-hsl: 49, 100%, 40%;\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n}\n:root .wdc {\n  --hub: hsl(0 0% 50%);\n  --hub-hsl: 0 0% 50%;\n  --hub-darker: hsl(0, 0%, 0%);\n  --hub-darker-hsl: 0, 0%, 0%;\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n}\n@media only screen and (min-width: 769px) {\n  :root {\n    --main-content-gutter: 36px;\n  }\n}\n@media only screen and (min-width: 1216px) {\n  :root {\n    --main-content-gutter: 48px;\n  }\n}\nbody.dark-theme {\n  --text: hsl(0, 0%, 90%);\n  --text-hsl: 0, 0%, 90%;\n  --text-muted: hsl(0, 0%, 70%);\n  --text-muted-hsl: 0, 0%, 70%;\n  --text-light: hsl(0, 0%, 55%);\n  --text-light-hsl: 0, 0%, 55%;\n  --text-darker: hsl(0, 0%, 100%);\n  --card: hsl(0, 0%, 18%);\n  --card-hsl: 0, 0%, 18%;\n  --card-muted: hsl(0, 0%, 15%);\n  --card-muted-hsl: 0, 0%, 15%;\n  --card-transparent: hsla(0, 0%, 18%, 0.91);\n  --bg: hsl(0, 0%, 10%);\n  --bg-hsl: 0, 0%, 10%;\n  --bg-muted: hsl(0, 0%, 20%);\n  --bg-muted-hsl: 0, 0%, 20%;\n  --bg-white: hsl(0, 0%, 15%);\n  --bg-white-hsl: 0, 0%, 15%;\n  --bg-active: hsla(0, 0%, 100%, 0.1);\n  --link: hsl(0, 0%, 100%);\n}\nbody, .sidebar-panel, .block, .card, nav, header, .mat-card, .mat-dialog-container {\n  transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease;\n}\n/*\n  Usage:\n  @extend %box-shadow;\n*/\n.device-wrapper {\n  cursor: pointer;\n  padding-top: 20px;\n}\n.device-wrapper:hover > .card {\n  box-shadow: 0 0 17px 3px rgba(147, 55, 51, 0.4), 0 1px 1px rgba(147, 55, 51, 0.2);\n}\n.padding-bottom {\n  padding-bottom: 30px;\n}\ndiv.inactive {\n  opacity: 0.25;\n}\ndiv.charts {\n  position: relative;\n}\ndiv.charts:after {\n  content: \"\";\n  position: absolute;\n  top: 0;\n  left: 0;\n  width: 100%;\n  height: 100%;\n  background: #fff;\n  opacity: 0;\n}\n.remove-device {\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  transform: translate(-50%, -100%);\n  font-size: 25px;\n  font-family: \"Lato\", sans-serif;\n  color: var(--hub);\n  background: #fff;\n  width: 50px;\n  height: 50px;\n  display: table;\n  border-radius: 50%;\n  border: 2px solid #933735;\n}\n.remove-device a {\n  display: table-cell;\n  vertical-align: middle;\n  text-align: center;\n}\n.remove-device:hover {\n  color: #333;\n  border: 2px solid #333;\n}\ndiv.device {\n  background: var(--bg-white);\n  border-radius: 7px;\n  border-bottom-left-radius: 0;\n  border-bottom-right-radius: 0;\n  text-align: center;\n  position: relative;\n  padding: 10px;\n  padding-top: 50px;\n}\ndiv.device .uptime {\n  font-size: 13px;\n  font-family: \"Lato\", sans-serif;\n  color: #333;\n}\ndiv.device .status {\n  padding-bottom: 35px;\n  font-size: 13px;\n  font-family: \"Lato\", sans-serif;\n  color: var(--hub);\n}\ndiv.device .status .last-updated {\n  padding-top: 7px;\n  color: #9a9a9a;\n}\ndiv.device .camera-name {\n  font-size: 13px;\n  text-transform: uppercase;\n  letter-spacing: 3px;\n  padding-bottom: 12px;\n  margin-bottom: 12px;\n  color: var(--hub);\n  position: relative;\n}\ndiv.device .camera-name:after {\n  content: \"\";\n  background: var(--hub);\n  height: 1px;\n  width: 30px;\n  display: table;\n  position: absolute;\n  left: 50%;\n  bottom: 0;\n  transform: translateX(-50%);\n}\ndiv.device .type {\n  width: 75px;\n  height: 75px;\n  margin: 0 auto;\n  margin-bottom: 20px;\n  position: absolute;\n  top: -40px;\n  left: 50%;\n  transform: translateX(-50%);\n  border-radius: 50%;\n  padding: 10px;\n}\ndiv.device .type.docker {\n  background: url(/assets/images/docker.svg);\n  background-size: 60%;\n  background-position: center;\n  background-repeat: no-repeat;\n  background-color: var(--hub);\n}\ndiv.device .type.kerberos {\n  background: url(/assets/images/kerberos.svg);\n  background-size: 60%;\n  background-position: center;\n  background-repeat: no-repeat;\n  background-color: var(--hub);\n}\ndiv.device .type.rasp {\n  background: url(/assets/images/raspbian.svg);\n  background-size: 50%;\n  background-position: center;\n  background-repeat: no-repeat;\n  background-color: var(--hub);\n}\ndiv.device .type.docker.online, div.device .type.kerberos.online, div.device .type.rasp.online {\n  background-color: green;\n}\ndiv.device .chart {\n  position: relative;\n}\ndiv.device .icon {\n  color: var(--hub);\n  position: absolute;\n  top: 50%;\n  left: 0;\n  transform: translateY(-50%);\n  width: 30px;\n}\ndiv.device .icon i {\n  font-size: 18px;\n}\ndiv.device .temperature, div.device .wifi {\n  position: absolute;\n  top: 50%;\n  right: 0;\n  transform: translateY(-50%);\n  padding: 7px 5px;\n  border-radius: 50%;\n  color: var(--hub);\n  width: 50px;\n  text-align: center;\n}\ndiv.device .wifi {\n  color: #567182;\n}\ndiv.device .wifi-chart .icon {\n  color: #567182;\n}\n.properties {\n  display: table;\n  width: 100%;\n  padding-top: 20px;\n  background: #fff;\n}\n.properties > div {\n  background: var(--bg-white);\n  text-align: center;\n  padding: 15px 0;\n}\n.properties > div.number-of-images {\n  color: #333;\n  background: #f5f5f5;\n  border-top: 1px solid #ccc;\n  font-weight: bold;\n}\n.properties > div.number-of-images span {\n  margin-left: 7px;\n}\n.properties > div.disk-size {\n  color: #333;\n  background: #f5f5f5;\n  border-top: 1px solid #ccc;\n  font-weight: bold;\n}\n.properties > div.disk-size span {\n  margin-left: 7px;\n}\n.properties > div.version {\n  color: #333;\n  background: #f5f5f5;\n  border-top: 1px solid #ccc;\n}\n/* mobile */\n@media only screen and (max-width: 600px) {\n  div.properties .number-of-images,\ndiv.properties .disk-size {\n    display: none;\n  }\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi9hcHAva2VyYmVyb3Mubmcvc3JjL3Njc3MvX2FwcC52YXJpYWJsZXMuc2NzcyIsInNyYy9hcHAvaG9tZS9kZXZpY2VzL2Jsb2Nrcy9kZXZpY2UvZGV2aWNlLmNvbXBvbmVudC5zY3NzIiwiL2FwcC9rZXJiZXJvcy5uZy9zcmMvYXBwL2hvbWUvZGV2aWNlcy9ibG9ja3MvZGV2aWNlL2RldmljZS5jb21wb25lbnQuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFHQTs7O0NBQUE7QUFNQTs7Ozs7Q0FBQTtBQTZDQTs7OztDQUFBO0FBU0E7OztDQUFBO0FBMkJBO0VBR0U7Ozs7R0FBQTtFQU9BLGNBQUE7RUFDQSx3QkFBQTtFQUNBLGdDQUFBO0VBQ0EsK0JBQUE7RUFDQSwyQ0FBQTtFQUNBLHVCQUFBO0VBQ0Esc0JBQUE7RUFDQSw4QkFBQTtFQUNBLDZCQUFBO0VBRUEsZ0NBQUE7RUFDQSwrQkFBQTtFQUNBLHVDQUFBO0VBQ0Esc0NBQUE7RUFDQSwyQkFBQTtFQUNBLDBCQUFBO0VBQ0Esa0NBQUE7RUFDQSxpQ0FBQTtFQUVBLDRCQUFBO0VBQ0EsMkJBQUE7RUFDQSxtQ0FBQTtFQUNBLGtDQUFBO0VBRUEsdUJBQUE7RUFDQSxzQkFBQTtFQUNBLDZCQUFBO0VBQ0EsNEJBQUE7RUFDQSw2QkFBQTtFQUNBLDRCQUFBO0VBQ0EsNkJBQUE7RUFFQSx3QkFBQTtFQUNBLHVCQUFBO0VBQ0EsNkJBQUE7RUFDQSw0QkFBQTtFQUNBLDJDQUFBO0VBRUEsMEJBQUE7RUFDQSx5QkFBQTtFQUNBLGlDQUFBO0VBQ0EsZ0NBQUE7RUFDQSw2QkFBQTtFQUNBLG9DQUFBO0VBQ0EsNEJBQUE7RUFDQSxvQ0FBQTtFQUNBLG1DQUFBO0VBQ0EsNEJBQUE7RUFDQSwyQkFBQTtFQUNBLHlCQUFBO0VBQ0EsZ0NBQUE7RUFDQSwrQkFBQTtFQUNBLHdCQUFBO0VBQ0EsMEJBQUE7RUFDQSxpQ0FBQTtFQUNBLGdDQUFBO0VBQ0EseUJBQUE7RUFFQSxxQkFBQTtFQUNBLG9CQUFBO0VBQ0EsMkJBQUE7RUFDQSwwQkFBQTtFQUNBLDRCQUFBO0VBQ0EsMkJBQUE7RUFDQSxpQ0FBQTtFQUVBLHdGQUFBO0VBQ0EsNEVBQUE7RUFFQSwyRkFBQTtFQUVBLHVDQUFBO0VBQ0Esc0NBQUE7RUFDQSxvQ0FBQTtFQUNBLHFDQUFBO0VBRUEsK0JBQUE7RUFFQSxrQkFBQTtFQUVBLHNDQUFBO0VBQ0EsdUNBQUE7RUFDQSwrQ0FBQTtFQUNBLDRDQUFBO0VBQ0EseUNBQUE7RUFDQSw2Q0FBQTtFQUNBLHNEQUFBO0VBbUNBLGFBQUE7RUFFQSwyQkFBQTtFQVFBLG1CQUFBO0FDaElGO0FEc0ZFO0VBQ0UsdUJBQUE7RUFDQSxzQkFBQTtFQUNBLGdDQUFBO0VBQ0EsK0JBQUE7RUFDQSx1QkFBQTtFQUNBLHNCQUFBO0VBQ0EsOEJBQUE7RUFDQSw2QkFBQTtFQUVBLCtFQUFBO0VBQ0Esc0ZBQUE7QUNyRko7QUR3RkU7RUFDRSxvQkFBQTtFQUNBLG1CQUFBO0VBQ0EsNEJBQUE7RUFDQSwyQkFBQTtFQUNBLHVCQUFBO0VBQ0Esc0JBQUE7RUFDQSw4QkFBQTtFQUNBLDZCQUFBO0VBRUEsK0VBQUE7RUFDQSxzRkFBQTtBQ3ZGSjtBRDVGSTtFQXVESjtJQXVJSSwyQkFBQTtFQzlGRjtBQUNGO0FEM0ZJO0VBaURKO0lBMElJLDJCQUFBO0VDNUZGO0FBQ0Y7QURvR0E7RUFDRSx1QkFBQTtFQUNBLHNCQUFBO0VBQ0EsNkJBQUE7RUFDQSw0QkFBQTtFQUNBLDZCQUFBO0VBQ0EsNEJBQUE7RUFDQSwrQkFBQTtFQUVBLHVCQUFBO0VBQ0Esc0JBQUE7RUFDQSw2QkFBQTtFQUNBLDRCQUFBO0VBQ0EsMENBQUE7RUFFQSxxQkFBQTtFQUNBLG9CQUFBO0VBQ0EsMkJBQUE7RUFDQSwwQkFBQTtFQUNBLDJCQUFBO0VBQ0EsMEJBQUE7RUFDQSxtQ0FBQTtFQUVBLHdCQUFBO0FDcEdGO0FEd0dBO0VBQ0UsK0VBQUE7QUNyR0Y7QUQwR0E7OztDQUFBO0FFNVFBO0VBQ0UsZUFBQTtFQUNBLGlCQUFBO0FEeUtGO0FDdktJO0VBQ0UsaUZBQUE7QUR5S047QUNwS0E7RUFDRSxvQkFBQTtBRHVLRjtBQ3BLQTtFQUNFLGFBQUE7QUR1S0Y7QUNwS0E7RUFDRSxrQkFBQTtBRHVLRjtBQ3RLRTtFQUNFLFdBQUE7RUFDQSxrQkFBQTtFQUNBLE1BQUE7RUFDQSxPQUFBO0VBQ0EsV0FBQTtFQUNBLFlBQUE7RUFDQSxnQkFBQTtFQUNBLFVBQUE7QUR3S0o7QUNwS0E7RUFDRSxrQkFBQTtFQUNBLFFBQUE7RUFDQSxTQUFBO0VBRUEsaUNBQUE7RUFDQSxlQUFBO0VBQ0EsK0JBQUE7RUFDQSxpQkFBQTtFQUNBLGdCQUFBO0VBQ0EsV0FBQTtFQUNBLFlBQUE7RUFDQSxjQUFBO0VBQ0Esa0JBQUE7RUFDQSx5QkFBQTtBRHVLRjtBQ3JLRTtFQUNFLG1CQUFBO0VBQ0Esc0JBQUE7RUFDQSxrQkFBQTtBRHVLSjtBQ25LQTtFQUNFLFdBQUE7RUFDQSxzQkFBQTtBRHNLRjtBQ25LQTtFQUNFLDJCQUFBO0VBQ0Esa0JBQUE7RUFDQSw0QkFBQTtFQUNBLDZCQUFBO0VBQ0Esa0JBQUE7RUFDQSxrQkFBQTtFQUNBLGFBQUE7RUFDQSxpQkFBQTtBRHNLRjtBQ3BLRTtFQUNFLGVBQUE7RUFDQSwrQkFBQTtFQUNBLFdBQUE7QURzS0o7QUNuS0U7RUFDRSxvQkFBQTtFQUNBLGVBQUE7RUFDQSwrQkFBQTtFQUNBLGlCQUFBO0FEcUtKO0FDbktJO0VBQ0UsZ0JBQUE7RUFDQSxjQUFBO0FEcUtOO0FDaktFO0VBQ0UsZUFBQTtFQUNBLHlCQUFBO0VBQ0EsbUJBQUE7RUFDQSxvQkFBQTtFQUNBLG1CQUFBO0VBQ0EsaUJBQUE7RUFDQSxrQkFBQTtBRG1LSjtBQ2pLSTtFQUNFLFdBQUE7RUFDQSxzQkFBQTtFQUNBLFdBQUE7RUFDQSxXQUFBO0VBQ0EsY0FBQTtFQUNBLGtCQUFBO0VBQ0EsU0FBQTtFQUNBLFNBQUE7RUFDQSwyQkFBQTtBRG1LTjtBQy9KRTtFQUNFLFdBQUE7RUFDQSxZQUFBO0VBQ0EsY0FBQTtFQUNBLG1CQUFBO0VBQ0Esa0JBQUE7RUFDQSxVQUFBO0VBQ0EsU0FBQTtFQUNBLDJCQUFBO0VBQ0Esa0JBQUE7RUFDQSxhQUFBO0FEaUtKO0FDL0pJO0VBQ0UsMENBQUE7RUFDQSxvQkFBQTtFQUNBLDJCQUFBO0VBQ0EsNEJBQUE7RUFDQSw0QkFBQTtBRGlLTjtBQzlKSTtFQUNFLDRDQUFBO0VBQ0Esb0JBQUE7RUFDQSwyQkFBQTtFQUNBLDRCQUFBO0VBQ0EsNEJBQUE7QURnS047QUM3Skk7RUFDRSw0Q0FBQTtFQUNBLG9CQUFBO0VBQ0EsMkJBQUE7RUFDQSw0QkFBQTtFQUNBLDRCQUFBO0FEK0pOO0FDNUpJO0VBR0UsdUJBQUE7QUQ0Sk47QUN4SkU7RUFDRSxrQkFBQTtBRDBKSjtBQ3ZKRTtFQUNFLGlCQUFBO0VBQ0Esa0JBQUE7RUFDQSxRQUFBO0VBQ0EsT0FBQTtFQUNBLDJCQUFBO0VBQ0EsV0FBQTtBRHlKSjtBQ3ZKSTtFQUNFLGVBQUE7QUR5Sk47QUNySkU7RUFDRSxrQkFBQTtFQUNBLFFBQUE7RUFDQSxRQUFBO0VBQ0EsMkJBQUE7RUFDQSxnQkFBQTtFQUNBLGtCQUFBO0VBQ0EsaUJBQUE7RUFDQSxXQUFBO0VBQ0Esa0JBQUE7QUR1Sko7QUNwSkU7RUFDRSxjQUFBO0FEc0pKO0FDbEpJO0VBQ0UsY0FBQTtBRG9KTjtBQzFJQTtFQUNFLGNBQUE7RUFDQSxXQUFBO0VBQ0EsaUJBQUE7RUFDQSxnQkFBQTtBRDRJRjtBQzFJRTtFQUNFLDJCQUFBO0VBQ0Esa0JBQUE7RUFDQSxlQUFBO0FENElKO0FDMUlJO0VBQ0UsV0FBQTtFQUNBLG1CQUFBO0VBQ0EsMEJBQUE7RUFDQSxpQkFBQTtBRDRJTjtBQzFJTTtFQUNFLGdCQUFBO0FENElSO0FDeElJO0VBQ0UsV0FBQTtFQUNBLG1CQUFBO0VBQ0EsMEJBQUE7RUFDQSxpQkFBQTtBRDBJTjtBQ3hJTTtFQUNFLGdCQUFBO0FEMElSO0FDdElJO0VBQ0UsV0FBQTtFQUNBLG1CQUFBO0VBQ0EsMEJBQUE7QUR3SU47QUNsSUEsV0FBQTtBQUNBO0VBQ0U7O0lBRUUsYUFBQTtFRHFJRjtBQUNGIiwiZmlsZSI6InNyYy9hcHAvaG9tZS9kZXZpY2VzL2Jsb2Nrcy9kZXZpY2UvZGV2aWNlLmNvbXBvbmVudC5zY3NzIiwic291cmNlc0NvbnRlbnQiOlsiXG4vLyA9PT09PT09PT09IEZVTkNUSU9OUyAmIE1JWElOUyA9PT09PT09PT09IC8vXG5cbi8qXG4gIE92ZXJyaWRlIFNBU1MnIGhhbmRsaW5nIG9mIEhTTChhKSBjb2xvciBmdW5jdGlvbnMsIGRvbid0IHRvdWNoIGl0IGFuZCBsZXQgQ1NTIGhhbmRsZSBpdCBpdHNlbGYuXG4gIFRoaXMgd2lsbCBlbmFibGUgdGhlIHRyaWNrIHdpdGggdmFyaWFibGUgYWxwaGEgY2hhbm5lbHMgZm9yIENTUyBjb2xvciB2YXJpYWJsZXMgKHNlZSBiZWxvdykuXG4qL1xuQGZ1bmN0aW9uIGhzbGEoJGFyZ3MuLi4pIHsgQHJldHVybiAjeydoc2xhKCN7JGFyZ3N9KSd9OyB9XG5cbi8qXG4gIEZ1bmN0aW9uIGZvciBkZWZpbmluZyAobm90IG9ubHkpIHZlcnRpY2FsIHJoeXRobSBieSBtdWx0aXBsaWVzIG9mIDEycHhcbiAgICBFeGFtcGxlczpcbiAgICB3aWR0aDogc2l6ZSgyKTsgKGVxdWFscyB0byBcIndpZHRoOiAyNHB4O1wiKVxuICAgIGxpbmUtaGVpZ2h0OiBzaXplKDMpOyAoZXF1YWxzIHRvIFwibGluZS1oZWlnaHQ6IDM2cHg7XCIpXG4qL1xuQGZ1bmN0aW9uIHNpemUoJG11bHRpcGxpZXIpIHtcbiAgQHJldHVybiAkbXVsdGlwbGllciAqIDEycHg7XG59XG5cbi8vIEJ1bG1hIGJyZWFrcG9pbnRzXG4kZ2FwOiAzMnB4O1xuJG1vYmlsZTogNDgwcHg7XG4kdGFibGV0OiA3NjlweDtcbiRkZXNrdG9wOlx0OTYwcHggKyAoMiAqICRnYXApO1xuJHdpZGVzY3JlZW46XHQxMTUycHggKyAoMiAqICRnYXApO1xuJGZ1bGxoZDogMTM0NHB4ICsgKDIgKiAkZ2FwKTtcbiRzdXBlcndpZGU6IDE5MjBweCArICgyICogJGdhcCk7XG4kdWx0cmF3aWRlOiAyNDAwcHggKyAoMiAqICRnYXApO1xuXG4vLyBSZXNwb25zaXZlIG1peGluIChCdWxtYSdzKVxuQG1peGluIGJyZWFrKCRtZWRpYSkge1xuICBAaWYgJG1lZGlhID09IG0ge1xuICAgIEBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogJG1vYmlsZSkgeyBAY29udGVudDsgfVxuICB9XG4gIEBlbHNlIGlmICRtZWRpYSA9PSB0IHtcbiAgICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICR0YWJsZXQpIHsgQGNvbnRlbnQ7IH1cbiAgfVxuICBAZWxzZSBpZiAkbWVkaWEgPT0gZCB7XG4gICAgQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAkZGVza3RvcCkgeyBAY29udGVudDsgfVxuICB9XG4gIEBlbHNlIGlmICRtZWRpYSA9PSB3IHtcbiAgICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICR3aWRlc2NyZWVuKSB7IEBjb250ZW50OyB9XG4gIH1cbiAgQGVsc2UgaWYgJG1lZGlhID09IGYge1xuICAgIEBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogJGZ1bGxoZCkgeyBAY29udGVudDsgfVxuICB9XG4gIEBlbHNlIGlmICRtZWRpYSA9PSBzIHtcbiAgICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICRzdXBlcndpZGUpIHsgQGNvbnRlbnQ7IH1cbiAgfVxuICBAZWxzZSBpZiAkbWVkaWEgPT0gdSB7XG4gICAgQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAkdWx0cmF3aWRlKSB7IEBjb250ZW50OyB9XG4gIH1cbn1cblxuLypcbiAgUmVzcG9uc2l2aXR5IG1peGluIGZvciBjdXN0b20gbWluLXdpZHRoIHN0eWxlc1xuICAgIEV4YW1wbGVzOlxuICAgIEBpbmNsdWRlIGJyZWFrLWZyb20oNDUwcHgpIHsgLi4uIH1cbiovXG5AbWl4aW4gYnJlYWstZnJvbSgkc2l6ZSkge1xuICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICRzaXplKSB7IEBjb250ZW50OyB9XG59XG5cbi8qXG4gIFNoYXJlZCBsb2FkaW5nIHNoaW1tZXIuXG4gIEtlZXAgc2l6ZS9yYWRpdXMvYmFja2dyb3VuZC1jb2xvciBpbiBjb21wb25lbnRzIHNvIHRoZXkgY2FuIG92ZXJyaWRlIHBlci11c2UuXG4qL1xuQG1peGluIGxvYWRpbmctc2hpbW1lcihcbiAgJGR1cmF0aW9uOiAycyxcbiAgJHRpbWluZzogZWFzZS1pbi1vdXQsXG4gICRhbmdsZTogOTBkZWcsXG4gICRzdGFydDogaHNsYSh2YXIoLS1jYXJkLWhzbCksIDAuODIpLFxuICAkbWlkZGxlOiBoc2xhKHZhcigtLXRleHQtbGlnaHQtaHNsKSwgMC4xMiksXG4gICRlbmQ6IGhzbGEodmFyKC0tY2FyZC1oc2wpLCAwLjgyKSxcbiAgJGJhY2tncm91bmQtc2l6ZTogMjAwJSAxMDAlXG4pIHtcbiAgYmFja2dyb3VuZC1pbWFnZTogbGluZWFyLWdyYWRpZW50KFxuICAgICRhbmdsZSxcbiAgICAkc3RhcnQgMCUsXG4gICAgJG1pZGRsZSA1MCUsXG4gICAgJGVuZCAxMDAlXG4gICk7XG4gIGJhY2tncm91bmQtc2l6ZTogJGJhY2tncm91bmQtc2l6ZTtcbiAgYW5pbWF0aW9uOiBsb2FkaW5nLWFuaW1hdGlvbiAkZHVyYXRpb24gJHRpbWluZyBpbmZpbml0ZTtcbiAgd2lsbC1jaGFuZ2U6IGJhY2tncm91bmQtcG9zaXRpb247XG59XG5cblxuLy8gPT09PT09PT09PSBWQVJJQUJMRVMgPT09PT09PT09PSAvL1xuXG46cm9vdCB7XG5cbiAgLy8gLS0tLS0tLS0tLSBDT0xPUlMgLS0tLS0tLS0tLSAvL1xuICAvKlxuICAgIFVzYWdlOlxuICAgIC0gcmVndWxhciBjb2xvcnM6IFwiY29sb3I6IHZhcigtLWh1Yik7XCJcbiAgICAtIHRyYW5zcGFyZW50IGNvbG9yczogXCJjb2xvcjogaHNsYSh2YXIoLS1odWItaHNsKSwgMC4zKTtcIiAobWluZCB0aGUgXCItaHNsXCIgc3VmZml4IGluIHZhcmlhYmxlKVxuICAqL1xuXG4gIC8vIEhVQlxuICAtLWh1YjogIzg0NTY5ZjtcbiAgLS1odWItaHNsOiAyNzgsIDMwJSwgNDglO1xuICAtLWh1Yi1kYXJrZXI6IGhzbCgyNzgsIDM0JSwgMzElKTtcbiAgLS1odWItZGFya2VyLWhzbDogMjc4LCAzNCUsIDMxJTtcbiAgLS1odWItdHJhbnNwYXJlbnQ6IGhzbGEoMjc4LCAzMCUsIDQ4JSwgMC41KTtcbiAgLS1vc3M6IGhzbCgyLCA0OCUsIDM5JSk7XG4gIC0tb3NzLWhzbDogMiwgNDglLCAzOSU7XG4gIC0tb3NzLWRhcmtlcjogaHNsKDIsIDUyJSwgMjUlKTtcbiAgLS1vc3MtZGFya2VyLWhzbDogMiwgNTIlLCAyNSU7XG5cbiAgLS1lbnRlcnByaXNlOiBoc2woMTYyLCAyNCUsIDM4JSk7XG4gIC0tZW50ZXJwcmlzZS1oc2w6IDE2MiwgMjQlLCAzOCU7XG4gIC0tZW50ZXJwcmlzZS1kYXJrZXI6IGhzbCgxNjIsIDI2JSwgMjYlKTtcbiAgLS1lbnRlcnByaXNlLWRhcmtlci1oc2w6IDE2MiwgMjYlLCAyNiU7XG4gIC0tdmF1bHQ6IGhzbCgyMjksIDI1JSwgNDUlKTtcbiAgLS12YXVsdC1oc2w6IDIyOSwgMjUlLCA0NSU7XG4gIC0tdmF1bHQtZGFya2VyOiBoc2woMjMwLCAyOCUsIDMxJSk7XG4gIC0tdmF1bHQtZGFya2VyLWhzbDogMjMwLCAyOCUsIDMxJTtcblxuICAtLXNlY29uZGFyeTogaHNsKDAsIDMlLCA0MSUpO1xuICAtLXNlY29uZGFyeS1oc2w6IDAsIDMlLCA0MSU7XG4gIC0tc2Vjb25kYXJ5LWRhcmtlcjogaHNsKDAsIDMlLCA0OCUpO1xuICAtLXNlY29uZGFyeS1kYXJrZXItaHNsOiAwLCAzJSwgNDglO1xuXG4gIC0tdGV4dDogaHNsKDAsIDMlLCAxNSUpO1xuICAtLXRleHQtaHNsOiAwLCAzJSwgMTUlO1xuICAtLXRleHQtbXV0ZWQ6IGhzbCgwLCAzJSwgNDElKTtcbiAgLS10ZXh0LW11dGVkLWhzbDogMCwgMyUsIDQxJTtcbiAgLS10ZXh0LWxpZ2h0OiBoc2woMCwgNSUsIDYzJSk7XG4gIC0tdGV4dC1saWdodC1oc2w6IDAsIDUlLCA2MyU7XG4gIC0tdGV4dC1kYXJrZXI6IGhzbCgwLCAzJSwgMCUpO1xuXG4gIC0tY2FyZDogaHNsKDAsIDAlLCAxMDAlKTtcbiAgLS1jYXJkLWhzbDogMCwgMCUsIDEwMCU7XG4gIC0tY2FyZC1tdXRlZDogaHNsKDAsIDAlLCA5OCUpO1xuICAtLWNhcmQtbXV0ZWQtaHNsOiAwLCAwJSwgOTglO1xuICAtLWNhcmQtdHJhbnNwYXJlbnQ6IGhzbGEoMCwgMCUsIDEwMCUsIDAuOTEpO1xuXG4gIC0taW5mbzogaHNsKDIwNSwgNzQlLCA1MyUpO1xuICAtLWluZm8taHNsOiAyMDUsIDc0JSwgNTMlO1xuICAtLWluZm8tZGFya2VyOiBoc2woMjA1LCA3MSUsIDQxJSk7XG4gIC0taW5mby1kYXJrZXItaHNsOiAyMDUsIDcxJSwgNDElO1xuICAtLXN1Y2Nlc3M6IGhzbCgxMzEsIDMxJSwgNTIlKTtcbiAgLS1zdWNjZXNzLWxpZ2h0OiBoc2woMTMxLCAxMDAlLCA5MCUpO1xuICAtLXN1Y2Nlc3MtaHNsOiAxMzEsIDMxJSwgNTIlO1xuICAtLXN1Y2Nlc3MtZGFya2VyOiBoc2woMTMwLCAzNSUsIDM5JSk7XG4gIC0tc3VjY2Vzcy1kYXJrZXItaHNsOiAxMzAsIDM1JSwgMzklO1xuICAtLXdhcm5pbmc6IGhzbCg0NywgODYlLCA0NyUpO1xuICAtLXdhcm5pbmctaHNsOiA0NywgODYlLCA0NyU7XG4gIC0tYWxlcnQ6IGhzbCgyLCA1OCUsIDQ4JSk7XG4gIC0tYWxlcnQtZGFya2VyOiBoc2woMiwgNjMlLCAzNiUpO1xuICAtLWFsZXJ0LWRhcmtlci1oc2w6IDIsIDYzJSwgMzYlO1xuICAtLWFsZXJ0LWhzbDogMiwgNTglLCA0OCU7XG4gIC0tZ29sZDogaHNsKDUxLCAxMDAlLCA0OCUpO1xuICAtLWdvbGQtZGFya2VyOiBoc2woNTEsIDEwMCUsIDM2JSk7XG4gIC0tZ29sZC1kYXJrZXItaHNsOiA1MSwgMTAwJSwgMzYlO1xuICAtLWdvbGQtaHNsOiA1MSwgMTAwJSwgNDglO1xuXG4gIC0tYmc6IGhzbCgwLCA1JSwgOTMlKTtcbiAgLS1iZy1oc2w6IDAsIDUlLCA5MyU7XG4gIC0tYmctbXV0ZWQ6IGhzbCgwLCA0JSwgODklKTtcbiAgLS1iZy1tdXRlZC1oc2w6IDAsIDQlLCA4OSU7XG4gIC0tYmctd2hpdGU6IGhzbCgwLCAwJSwgMTAwJSk7XG4gIC0tYmctd2hpdGUtaHNsOiAwLCAwJSwgMTAwJTtcbiAgLS1iZy1hY3RpdmU6IGhzbGEoMCwgMCUsIDAlLCAwLjEpO1xuXG4gIC0tdXBwZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgI2IyNTViNCA1OC4zMyUsIHZhcigtLW9zcykgMTAwJSk7XG4gIC0tdXBwZXItZ3JhZGllbnQtbW9iaWxlOiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsICNiMjU1YjQgMTAwJSk7XG5cbiAgLS1ib3JkZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgaHNsYSgyNzgsIDMwJSwgNDglLCAxKSAwJSwgcmdiKDI0MSwgNDgsIDQxKSAxMDAlKTtcblxuICAtLWRldmljZS1hY3RpdmU6IGhzbGEoMTMxLCAzMSUsIDUyJSwgMSk7XG4gIC0tZGV2aWNlLWluYWN0aXZlOiBoc2xhKDAsIDMlLCA0MSUsIDEpO1xuICAtLWRldmljZS1pZGxlOiBoc2xhKDQ3LCA4NiUsIDQ3JSwgMSk7XG4gIC0tZGV2aWNlLW1vdGlvbjogaHNsYSgyLCA1OCUsIDQ4JSwgMSk7XG5cbiAgLS1tYXJrZXI6IGhzbGEoNDcsIDg2JSwgNDclLCAxKTtcblxuICAtLWxpbms6IHZhcigtLWh1Yik7XG5cbiAgLS1tZWRpYS1jb250cm9sczogaHNsYSgwLCAwJSwgMTAwJSwgMSk7XG4gIC0tbWVkaWEtY29udHJvbHMtYmc6IGhzbGEoMCwgMCUsIDAlLCAxKTtcbiAgLS1tZWRpYS1jb250cm9scy1iZy1saWdodDogaHNsYSgwLCAwJSwgMCUsIDAuNyk7XG4gIC0tbWVkaWEtYmFyLXByb2dyZXNzOiBoc2xhKDAsIDAlLCAxMDAlLCAwLjUpO1xuICAtLW1lZGlhLWJhci1ob3ZlcjogaHNsYSgwLCAwJSwgMTAwJSwgMC44KTtcbiAgLS1tZWRpYS1iYXItZGV0ZWN0aW9uOiBoc2xhKDI3OCwgMzAlLCA0OCUsIDEpO1xuICAtLW1lZGlhLWJhci1kZXRlY3Rpb24taGlnaGxpZ2h0OiBoc2xhKDQ3LCA4NiUsIDQ3JSwgMSk7XG5cbiAgLy8gR0FNRTJSRUVMXG4gIC5nYW1lMnJlZWwge1xuICAgIC0taHViOiBoc2woNDkgMTAwJSA1MCUpO1xuICAgIC0taHViLWhzbDogNDkgMTAwJSA1MCU7XG4gICAgLS1odWItZGFya2VyOiBoc2woNDksIDEwMCUsIDQwJSk7XG4gICAgLS1odWItZGFya2VyLWhzbDogNDksIDEwMCUsIDQwJTtcbiAgICAtLW9zczogaHNsKDIsIDQ4JSwgMzklKTtcbiAgICAtLW9zcy1oc2w6IDIsIDQ4JSwgMzklO1xuICAgIC0tb3NzLWRhcmtlcjogaHNsKDIsIDUyJSwgMjUlKTtcbiAgICAtLW9zcy1kYXJrZXItaHNsOiAyLCA1MiUsIDI1JTtcblxuICAgIC0tdXBwZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG4gICAgLS11cHBlci1ncmFkaWVudC1tb2JpbGU6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG4gIH1cblxuICAud2RjIHtcbiAgICAtLWh1YjogaHNsKDAgMCUgNTAlKTtcbiAgICAtLWh1Yi1oc2w6IDAgMCUgNTAlO1xuICAgIC0taHViLWRhcmtlcjogaHNsKDAsIDAlLCAwJSk7XG4gICAgLS1odWItZGFya2VyLWhzbDogMCwgMCUsIDAlO1xuICAgIC0tb3NzOiBoc2woMiwgNDglLCAzOSUpO1xuICAgIC0tb3NzLWhzbDogMiwgNDglLCAzOSU7XG4gICAgLS1vc3MtZGFya2VyOiBoc2woMiwgNTIlLCAyNSUpO1xuICAgIC0tb3NzLWRhcmtlci1oc2w6IDIsIDUyJSwgMjUlO1xuXG4gICAgLS11cHBlci1ncmFkaWVudDogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCB2YXIoLS1odWItZGFya2VyKSAxMDAlKTtcbiAgICAtLXVwcGVyLWdyYWRpZW50LW1vYmlsZTogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCB2YXIoLS1odWItZGFya2VyKSAxMDAlKTtcbiAgfVxuXG5cblxuICAvLyAtLS0tLS0tLS0tIFVJIC0tLS0tLS0tLS0gLy9cblxuICAtLXJhZGl1czogNHB4O1xuXG4gIC0tbWFpbi1jb250ZW50LWd1dHRlcjogMjRweDsgLy8gbWFyZ2lucyBiZXR3ZWVuIG1haW4gY29udGVudCBhbmQgc2lkZWJhci92aWV3cG9ydFxuICBAaW5jbHVkZSBicmVhayh0KSB7XG4gICAgLS1tYWluLWNvbnRlbnQtZ3V0dGVyOiAzNnB4O1xuICB9XG4gIEBpbmNsdWRlIGJyZWFrKHcpIHtcbiAgICAtLW1haW4tY29udGVudC1ndXR0ZXI6IDQ4cHg7XG4gIH1cblxuICAtLWdyaWQtY29sdW1uczogMWZyO1xuXG59XG5cbi8vID09PT09PT09PT0gREFSSyBUSEVNRSA9PT09PT09PT09IC8vXG5cbmJvZHkuZGFyay10aGVtZSB7XG4gIC0tdGV4dDogaHNsKDAsIDAlLCA5MCUpO1xuICAtLXRleHQtaHNsOiAwLCAwJSwgOTAlO1xuICAtLXRleHQtbXV0ZWQ6IGhzbCgwLCAwJSwgNzAlKTtcbiAgLS10ZXh0LW11dGVkLWhzbDogMCwgMCUsIDcwJTtcbiAgLS10ZXh0LWxpZ2h0OiBoc2woMCwgMCUsIDU1JSk7XG4gIC0tdGV4dC1saWdodC1oc2w6IDAsIDAlLCA1NSU7XG4gIC0tdGV4dC1kYXJrZXI6IGhzbCgwLCAwJSwgMTAwJSk7XG5cbiAgLS1jYXJkOiBoc2woMCwgMCUsIDE4JSk7XG4gIC0tY2FyZC1oc2w6IDAsIDAlLCAxOCU7XG4gIC0tY2FyZC1tdXRlZDogaHNsKDAsIDAlLCAxNSUpO1xuICAtLWNhcmQtbXV0ZWQtaHNsOiAwLCAwJSwgMTUlO1xuICAtLWNhcmQtdHJhbnNwYXJlbnQ6IGhzbGEoMCwgMCUsIDE4JSwgMC45MSk7XG5cbiAgLS1iZzogaHNsKDAsIDAlLCAxMCUpO1xuICAtLWJnLWhzbDogMCwgMCUsIDEwJTtcbiAgLS1iZy1tdXRlZDogaHNsKDAsIDAlLCAyMCUpO1xuICAtLWJnLW11dGVkLWhzbDogMCwgMCUsIDIwJTtcbiAgLS1iZy13aGl0ZTogaHNsKDAsIDAlLCAxNSUpO1xuICAtLWJnLXdoaXRlLWhzbDogMCwgMCUsIDE1JTtcbiAgLS1iZy1hY3RpdmU6IGhzbGEoMCwgMCUsIDEwMCUsIDAuMSk7XG5cbiAgLS1saW5rOiBoc2woMCwgMCUsIDEwMCUpO1xufVxuXG4vLyBUaGVtZSB0cmFuc2l0aW9uIGZvciBzbW9vdGggZGFyayBtb2RlIHN3aXRjaGluZ1xuYm9keSwgLnNpZGViYXItcGFuZWwsIC5ibG9jaywgLmNhcmQsIG5hdiwgaGVhZGVyLCAubWF0LWNhcmQsIC5tYXQtZGlhbG9nLWNvbnRhaW5lciB7XG4gIHRyYW5zaXRpb246IGJhY2tncm91bmQtY29sb3IgMC4zcyBlYXNlLCBjb2xvciAwLjNzIGVhc2UsIGJvcmRlci1jb2xvciAwLjNzIGVhc2U7XG59XG5cblxuLy8gPT09PT09PT09PSBQTEFDRUhPTERFUlMgPT09PT09PT09PSAvL1xuLypcbiAgVXNhZ2U6XG4gIEBleHRlbmQgJWJveC1zaGFkb3c7XG4qL1xuXG4lY2FyZC1oZWFkZXItc2hhZG93IHtcbiAgYm94LXNoYWRvdzogMCAxcHggMXB4IHJnYmEoMCwgMCwgMCwgMC4wNyk7XG59XG5cbiVjYXJkLWZvb3Rlci1zaGFkb3cge1xuICBib3gtc2hhZG93OiAwIC0xcHggMXB4IHJnYmEoMCwgMCwgMCwgMC4wNyk7XG59XG5cbiVib3gtc2hhZG93IHtcbiAgYm94LXNoYWRvdzogMHB4IDRweCA0cHggcmdiYSgwLCAwLCAwLCAwLjAzKTtcbn1cblxuJWJveC1zaGFkb3ctYmlnZ2VyIHtcbiAgYm94LXNoYWRvdzogMHB4IDRweCAzNHB4IHJnYmEoMCwgMCwgMCwgMC4wNCksIDBweCAzcHggNHB4IHJnYmEoMCwgMCwgMCwgMC4xKTtcbn1cblxuJW1vZGFsLXNoYWRvdyB7XG4gIGJveC1zaGFkb3c6IDBweCA0cHggMzRweCByZ2JhKDAsIDAsIDAsIDAuMjQpLCAwcHggM3B4IDRweCByZ2JhKDAsIDAsIDAsIDAuMik7XG59XG5cbiV0Zngge1xuICB0cmFuc2l0aW9uOiBhbGwgMC4xcztcbn1cblxuJXRleHQtZWxsaXBzaXMge1xuICBvdmVyZmxvdzogaGlkZGVuO1xuICB0ZXh0LW92ZXJmbG93OiBlbGxpcHNpcztcbiAgd2hpdGUtc3BhY2U6IG5vd3JhcDtcbn1cblxuLy8gTWl4aW4gZm9yIGNvbW1vbiBmbGV4IHN0eWxlc1xuQG1peGluIGZsZXgtc3BhY2Uge1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWJldHdlZW47XG59XG5cbkBtaXhpbiBmbGV4LWNlbnRlciB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGp1c3RpZnktY29udGVudDogY2VudGVyO1xufVxuXG4vLyBNaXhpbiBmb3IgYnV0dG9uIHN0eWxlc1xuQG1peGluIGJ1dHRvbi1zdHlsZXMoJGJnLWNvbG9yLCAkYm9yZGVyLWNvbG9yKSB7XG4gIHBhZGRpbmc6IHNpemUoMC4yNSkgc2l6ZSgxKTtcbiAgYm94LXNpemluZzogYm9yZGVyLWJveDtcbiAgYmFja2dyb3VuZC1jb2xvcjogJGJnLWNvbG9yO1xuICBjb2xvcjogdmFyKC0tY2FyZCk7XG4gIGJvcmRlci1yYWRpdXM6IHZhcigtLXJhZGl1cyk7XG4gIGJvcmRlci1ib3R0b206IDJweCBzb2xpZCAkYm9yZGVyLWNvbG9yO1xuICB0cmFuc2l0aW9uOiBiYWNrZ3JvdW5kLWNvbG9yIDAuM3M7XG4gIGN1cnNvcjogcG9pbnRlcjtcbn1cblxuLy8gTWl4aW4gZm9yIGljb24gc3R5bGVzXG5AbWl4aW4gaWNvbi1zdHlsZXMge1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgaGVpZ2h0OiBzaXplKDEpO1xuICB3aWR0aDogc2l6ZSgxKTtcbn1cblxuLy8gTWl4aW4gZm9yIGhvdmVyIHN0eWxlc1xuQG1peGluIGhvdmVyLXN0eWxlcygkYmctY29sb3IpIHtcbiAgJjpob3ZlciB7XG4gICAgYm9yZGVyOiAwO1xuICAgIGJhY2tncm91bmQtY29sb3I6ICRiZy1jb2xvcjtcbiAgfVxufVxuXG5AbWl4aW4gZWRpdC1idXR0b257XG4gIGNvbG9yOiB2YXIoLS1odWIpO1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgU3ZnSWNvbntcbiAgICBjdXJzb3I6IHBvaW50ZXI7XG4gICAgaGVpZ2h0OiBzaXplKDEuMjUpO1xuICAgIHdpZHRoOiBzaXplKDEuMjUpO1xuICAgICY6aG92ZXIsICYuLS1hY3RpdmV7XG4gICAgICBjb2xvcjogdmFyKC0taHViLWRhcmtlcik7XG4gICAgfVxuICB9XG59XG4iLCIvKlxuICBPdmVycmlkZSBTQVNTJyBoYW5kbGluZyBvZiBIU0woYSkgY29sb3IgZnVuY3Rpb25zLCBkb24ndCB0b3VjaCBpdCBhbmQgbGV0IENTUyBoYW5kbGUgaXQgaXRzZWxmLlxuICBUaGlzIHdpbGwgZW5hYmxlIHRoZSB0cmljayB3aXRoIHZhcmlhYmxlIGFscGhhIGNoYW5uZWxzIGZvciBDU1MgY29sb3IgdmFyaWFibGVzIChzZWUgYmVsb3cpLlxuKi9cbi8qXG4gIEZ1bmN0aW9uIGZvciBkZWZpbmluZyAobm90IG9ubHkpIHZlcnRpY2FsIHJoeXRobSBieSBtdWx0aXBsaWVzIG9mIDEycHhcbiAgICBFeGFtcGxlczpcbiAgICB3aWR0aDogc2l6ZSgyKTsgKGVxdWFscyB0byBcIndpZHRoOiAyNHB4O1wiKVxuICAgIGxpbmUtaGVpZ2h0OiBzaXplKDMpOyAoZXF1YWxzIHRvIFwibGluZS1oZWlnaHQ6IDM2cHg7XCIpXG4qL1xuLypcbiAgUmVzcG9uc2l2aXR5IG1peGluIGZvciBjdXN0b20gbWluLXdpZHRoIHN0eWxlc1xuICAgIEV4YW1wbGVzOlxuICAgIEBpbmNsdWRlIGJyZWFrLWZyb20oNDUwcHgpIHsgLi4uIH1cbiovXG4vKlxuICBTaGFyZWQgbG9hZGluZyBzaGltbWVyLlxuICBLZWVwIHNpemUvcmFkaXVzL2JhY2tncm91bmQtY29sb3IgaW4gY29tcG9uZW50cyBzbyB0aGV5IGNhbiBvdmVycmlkZSBwZXItdXNlLlxuKi9cbjpyb290IHtcbiAgLypcbiAgICBVc2FnZTpcbiAgICAtIHJlZ3VsYXIgY29sb3JzOiBcImNvbG9yOiB2YXIoLS1odWIpO1wiXG4gICAgLSB0cmFuc3BhcmVudCBjb2xvcnM6IFwiY29sb3I6IGhzbGEodmFyKC0taHViLWhzbCksIDAuMyk7XCIgKG1pbmQgdGhlIFwiLWhzbFwiIHN1ZmZpeCBpbiB2YXJpYWJsZSlcbiAgKi9cbiAgLS1odWI6ICM4NDU2OWY7XG4gIC0taHViLWhzbDogMjc4LCAzMCUsIDQ4JTtcbiAgLS1odWItZGFya2VyOiBoc2woMjc4LCAzNCUsIDMxJSk7XG4gIC0taHViLWRhcmtlci1oc2w6IDI3OCwgMzQlLCAzMSU7XG4gIC0taHViLXRyYW5zcGFyZW50OiBoc2xhKDI3OCwgMzAlLCA0OCUsIDAuNSk7XG4gIC0tb3NzOiBoc2woMiwgNDglLCAzOSUpO1xuICAtLW9zcy1oc2w6IDIsIDQ4JSwgMzklO1xuICAtLW9zcy1kYXJrZXI6IGhzbCgyLCA1MiUsIDI1JSk7XG4gIC0tb3NzLWRhcmtlci1oc2w6IDIsIDUyJSwgMjUlO1xuICAtLWVudGVycHJpc2U6IGhzbCgxNjIsIDI0JSwgMzglKTtcbiAgLS1lbnRlcnByaXNlLWhzbDogMTYyLCAyNCUsIDM4JTtcbiAgLS1lbnRlcnByaXNlLWRhcmtlcjogaHNsKDE2MiwgMjYlLCAyNiUpO1xuICAtLWVudGVycHJpc2UtZGFya2VyLWhzbDogMTYyLCAyNiUsIDI2JTtcbiAgLS12YXVsdDogaHNsKDIyOSwgMjUlLCA0NSUpO1xuICAtLXZhdWx0LWhzbDogMjI5LCAyNSUsIDQ1JTtcbiAgLS12YXVsdC1kYXJrZXI6IGhzbCgyMzAsIDI4JSwgMzElKTtcbiAgLS12YXVsdC1kYXJrZXItaHNsOiAyMzAsIDI4JSwgMzElO1xuICAtLXNlY29uZGFyeTogaHNsKDAsIDMlLCA0MSUpO1xuICAtLXNlY29uZGFyeS1oc2w6IDAsIDMlLCA0MSU7XG4gIC0tc2Vjb25kYXJ5LWRhcmtlcjogaHNsKDAsIDMlLCA0OCUpO1xuICAtLXNlY29uZGFyeS1kYXJrZXItaHNsOiAwLCAzJSwgNDglO1xuICAtLXRleHQ6IGhzbCgwLCAzJSwgMTUlKTtcbiAgLS10ZXh0LWhzbDogMCwgMyUsIDE1JTtcbiAgLS10ZXh0LW11dGVkOiBoc2woMCwgMyUsIDQxJSk7XG4gIC0tdGV4dC1tdXRlZC1oc2w6IDAsIDMlLCA0MSU7XG4gIC0tdGV4dC1saWdodDogaHNsKDAsIDUlLCA2MyUpO1xuICAtLXRleHQtbGlnaHQtaHNsOiAwLCA1JSwgNjMlO1xuICAtLXRleHQtZGFya2VyOiBoc2woMCwgMyUsIDAlKTtcbiAgLS1jYXJkOiBoc2woMCwgMCUsIDEwMCUpO1xuICAtLWNhcmQtaHNsOiAwLCAwJSwgMTAwJTtcbiAgLS1jYXJkLW11dGVkOiBoc2woMCwgMCUsIDk4JSk7XG4gIC0tY2FyZC1tdXRlZC1oc2w6IDAsIDAlLCA5OCU7XG4gIC0tY2FyZC10cmFuc3BhcmVudDogaHNsYSgwLCAwJSwgMTAwJSwgMC45MSk7XG4gIC0taW5mbzogaHNsKDIwNSwgNzQlLCA1MyUpO1xuICAtLWluZm8taHNsOiAyMDUsIDc0JSwgNTMlO1xuICAtLWluZm8tZGFya2VyOiBoc2woMjA1LCA3MSUsIDQxJSk7XG4gIC0taW5mby1kYXJrZXItaHNsOiAyMDUsIDcxJSwgNDElO1xuICAtLXN1Y2Nlc3M6IGhzbCgxMzEsIDMxJSwgNTIlKTtcbiAgLS1zdWNjZXNzLWxpZ2h0OiBoc2woMTMxLCAxMDAlLCA5MCUpO1xuICAtLXN1Y2Nlc3MtaHNsOiAxMzEsIDMxJSwgNTIlO1xuICAtLXN1Y2Nlc3MtZGFya2VyOiBoc2woMTMwLCAzNSUsIDM5JSk7XG4gIC0tc3VjY2Vzcy1kYXJrZXItaHNsOiAxMzAsIDM1JSwgMzklO1xuICAtLXdhcm5pbmc6IGhzbCg0NywgODYlLCA0NyUpO1xuICAtLXdhcm5pbmctaHNsOiA0NywgODYlLCA0NyU7XG4gIC0tYWxlcnQ6IGhzbCgyLCA1OCUsIDQ4JSk7XG4gIC0tYWxlcnQtZGFya2VyOiBoc2woMiwgNjMlLCAzNiUpO1xuICAtLWFsZXJ0LWRhcmtlci1oc2w6IDIsIDYzJSwgMzYlO1xuICAtLWFsZXJ0LWhzbDogMiwgNTglLCA0OCU7XG4gIC0tZ29sZDogaHNsKDUxLCAxMDAlLCA0OCUpO1xuICAtLWdvbGQtZGFya2VyOiBoc2woNTEsIDEwMCUsIDM2JSk7XG4gIC0tZ29sZC1kYXJrZXItaHNsOiA1MSwgMTAwJSwgMzYlO1xuICAtLWdvbGQtaHNsOiA1MSwgMTAwJSwgNDglO1xuICAtLWJnOiBoc2woMCwgNSUsIDkzJSk7XG4gIC0tYmctaHNsOiAwLCA1JSwgOTMlO1xuICAtLWJnLW11dGVkOiBoc2woMCwgNCUsIDg5JSk7XG4gIC0tYmctbXV0ZWQtaHNsOiAwLCA0JSwgODklO1xuICAtLWJnLXdoaXRlOiBoc2woMCwgMCUsIDEwMCUpO1xuICAtLWJnLXdoaXRlLWhzbDogMCwgMCUsIDEwMCU7XG4gIC0tYmctYWN0aXZlOiBoc2xhKDAsIDAlLCAwJSwgMC4xKTtcbiAgLS11cHBlci1ncmFkaWVudDogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCAjYjI1NWI0IDU4LjMzJSwgdmFyKC0tb3NzKSAxMDAlKTtcbiAgLS11cHBlci1ncmFkaWVudC1tb2JpbGU6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgI2IyNTViNCAxMDAlKTtcbiAgLS1ib3JkZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgaHNsYSgyNzgsIDMwJSwgNDglLCAxKSAwJSwgcmdiKDI0MSwgNDgsIDQxKSAxMDAlKTtcbiAgLS1kZXZpY2UtYWN0aXZlOiBoc2xhKDEzMSwgMzElLCA1MiUsIDEpO1xuICAtLWRldmljZS1pbmFjdGl2ZTogaHNsYSgwLCAzJSwgNDElLCAxKTtcbiAgLS1kZXZpY2UtaWRsZTogaHNsYSg0NywgODYlLCA0NyUsIDEpO1xuICAtLWRldmljZS1tb3Rpb246IGhzbGEoMiwgNTglLCA0OCUsIDEpO1xuICAtLW1hcmtlcjogaHNsYSg0NywgODYlLCA0NyUsIDEpO1xuICAtLWxpbms6IHZhcigtLWh1Yik7XG4gIC0tbWVkaWEtY29udHJvbHM6IGhzbGEoMCwgMCUsIDEwMCUsIDEpO1xuICAtLW1lZGlhLWNvbnRyb2xzLWJnOiBoc2xhKDAsIDAlLCAwJSwgMSk7XG4gIC0tbWVkaWEtY29udHJvbHMtYmctbGlnaHQ6IGhzbGEoMCwgMCUsIDAlLCAwLjcpO1xuICAtLW1lZGlhLWJhci1wcm9ncmVzczogaHNsYSgwLCAwJSwgMTAwJSwgMC41KTtcbiAgLS1tZWRpYS1iYXItaG92ZXI6IGhzbGEoMCwgMCUsIDEwMCUsIDAuOCk7XG4gIC0tbWVkaWEtYmFyLWRldGVjdGlvbjogaHNsYSgyNzgsIDMwJSwgNDglLCAxKTtcbiAgLS1tZWRpYS1iYXItZGV0ZWN0aW9uLWhpZ2hsaWdodDogaHNsYSg0NywgODYlLCA0NyUsIDEpO1xuICAtLXJhZGl1czogNHB4O1xuICAtLW1haW4tY29udGVudC1ndXR0ZXI6IDI0cHg7XG4gIC0tZ3JpZC1jb2x1bW5zOiAxZnI7XG59XG46cm9vdCAuZ2FtZTJyZWVsIHtcbiAgLS1odWI6IGhzbCg0OSAxMDAlIDUwJSk7XG4gIC0taHViLWhzbDogNDkgMTAwJSA1MCU7XG4gIC0taHViLWRhcmtlcjogaHNsKDQ5LCAxMDAlLCA0MCUpO1xuICAtLWh1Yi1kYXJrZXItaHNsOiA0OSwgMTAwJSwgNDAlO1xuICAtLW9zczogaHNsKDIsIDQ4JSwgMzklKTtcbiAgLS1vc3MtaHNsOiAyLCA0OCUsIDM5JTtcbiAgLS1vc3MtZGFya2VyOiBoc2woMiwgNTIlLCAyNSUpO1xuICAtLW9zcy1kYXJrZXItaHNsOiAyLCA1MiUsIDI1JTtcbiAgLS11cHBlci1ncmFkaWVudDogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCB2YXIoLS1odWItZGFya2VyKSAxMDAlKTtcbiAgLS11cHBlci1ncmFkaWVudC1tb2JpbGU6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG59XG46cm9vdCAud2RjIHtcbiAgLS1odWI6IGhzbCgwIDAlIDUwJSk7XG4gIC0taHViLWhzbDogMCAwJSA1MCU7XG4gIC0taHViLWRhcmtlcjogaHNsKDAsIDAlLCAwJSk7XG4gIC0taHViLWRhcmtlci1oc2w6IDAsIDAlLCAwJTtcbiAgLS1vc3M6IGhzbCgyLCA0OCUsIDM5JSk7XG4gIC0tb3NzLWhzbDogMiwgNDglLCAzOSU7XG4gIC0tb3NzLWRhcmtlcjogaHNsKDIsIDUyJSwgMjUlKTtcbiAgLS1vc3MtZGFya2VyLWhzbDogMiwgNTIlLCAyNSU7XG4gIC0tdXBwZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG4gIC0tdXBwZXItZ3JhZGllbnQtbW9iaWxlOiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsIHZhcigtLWh1Yi1kYXJrZXIpIDEwMCUpO1xufVxuQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiA3NjlweCkge1xuICA6cm9vdCB7XG4gICAgLS1tYWluLWNvbnRlbnQtZ3V0dGVyOiAzNnB4O1xuICB9XG59XG5AbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6IDEyMTZweCkge1xuICA6cm9vdCB7XG4gICAgLS1tYWluLWNvbnRlbnQtZ3V0dGVyOiA0OHB4O1xuICB9XG59XG5cbmJvZHkuZGFyay10aGVtZSB7XG4gIC0tdGV4dDogaHNsKDAsIDAlLCA5MCUpO1xuICAtLXRleHQtaHNsOiAwLCAwJSwgOTAlO1xuICAtLXRleHQtbXV0ZWQ6IGhzbCgwLCAwJSwgNzAlKTtcbiAgLS10ZXh0LW11dGVkLWhzbDogMCwgMCUsIDcwJTtcbiAgLS10ZXh0LWxpZ2h0OiBoc2woMCwgMCUsIDU1JSk7XG4gIC0tdGV4dC1saWdodC1oc2w6IDAsIDAlLCA1NSU7XG4gIC0tdGV4dC1kYXJrZXI6IGhzbCgwLCAwJSwgMTAwJSk7XG4gIC0tY2FyZDogaHNsKDAsIDAlLCAxOCUpO1xuICAtLWNhcmQtaHNsOiAwLCAwJSwgMTglO1xuICAtLWNhcmQtbXV0ZWQ6IGhzbCgwLCAwJSwgMTUlKTtcbiAgLS1jYXJkLW11dGVkLWhzbDogMCwgMCUsIDE1JTtcbiAgLS1jYXJkLXRyYW5zcGFyZW50OiBoc2xhKDAsIDAlLCAxOCUsIDAuOTEpO1xuICAtLWJnOiBoc2woMCwgMCUsIDEwJSk7XG4gIC0tYmctaHNsOiAwLCAwJSwgMTAlO1xuICAtLWJnLW11dGVkOiBoc2woMCwgMCUsIDIwJSk7XG4gIC0tYmctbXV0ZWQtaHNsOiAwLCAwJSwgMjAlO1xuICAtLWJnLXdoaXRlOiBoc2woMCwgMCUsIDE1JSk7XG4gIC0tYmctd2hpdGUtaHNsOiAwLCAwJSwgMTUlO1xuICAtLWJnLWFjdGl2ZTogaHNsYSgwLCAwJSwgMTAwJSwgMC4xKTtcbiAgLS1saW5rOiBoc2woMCwgMCUsIDEwMCUpO1xufVxuXG5ib2R5LCAuc2lkZWJhci1wYW5lbCwgLmJsb2NrLCAuY2FyZCwgbmF2LCBoZWFkZXIsIC5tYXQtY2FyZCwgLm1hdC1kaWFsb2ctY29udGFpbmVyIHtcbiAgdHJhbnNpdGlvbjogYmFja2dyb3VuZC1jb2xvciAwLjNzIGVhc2UsIGNvbG9yIDAuM3MgZWFzZSwgYm9yZGVyLWNvbG9yIDAuM3MgZWFzZTtcbn1cblxuLypcbiAgVXNhZ2U6XG4gIEBleHRlbmQgJWJveC1zaGFkb3c7XG4qL1xuLmRldmljZS13cmFwcGVyIHtcbiAgY3Vyc29yOiBwb2ludGVyO1xuICBwYWRkaW5nLXRvcDogMjBweDtcbn1cbi5kZXZpY2Utd3JhcHBlcjpob3ZlciA+IC5jYXJkIHtcbiAgYm94LXNoYWRvdzogMCAwIDE3cHggM3B4IHJnYmEoMTQ3LCA1NSwgNTEsIDAuNCksIDAgMXB4IDFweCByZ2JhKDE0NywgNTUsIDUxLCAwLjIpO1xufVxuXG4ucGFkZGluZy1ib3R0b20ge1xuICBwYWRkaW5nLWJvdHRvbTogMzBweDtcbn1cblxuZGl2LmluYWN0aXZlIHtcbiAgb3BhY2l0eTogMC4yNTtcbn1cblxuZGl2LmNoYXJ0cyB7XG4gIHBvc2l0aW9uOiByZWxhdGl2ZTtcbn1cbmRpdi5jaGFydHM6YWZ0ZXIge1xuICBjb250ZW50OiBcIlwiO1xuICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gIHRvcDogMDtcbiAgbGVmdDogMDtcbiAgd2lkdGg6IDEwMCU7XG4gIGhlaWdodDogMTAwJTtcbiAgYmFja2dyb3VuZDogI2ZmZjtcbiAgb3BhY2l0eTogMDtcbn1cblxuLnJlbW92ZS1kZXZpY2Uge1xuICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gIHRvcDogNTAlO1xuICBsZWZ0OiA1MCU7XG4gIC13ZWJraXQtdHJhbnNmb3JtOiB0cmFuc2xhdGUoLTUwJSwgLTgwJSk7XG4gIHRyYW5zZm9ybTogdHJhbnNsYXRlKC01MCUsIC0xMDAlKTtcbiAgZm9udC1zaXplOiAyNXB4O1xuICBmb250LWZhbWlseTogXCJMYXRvXCIsIHNhbnMtc2VyaWY7XG4gIGNvbG9yOiB2YXIoLS1odWIpO1xuICBiYWNrZ3JvdW5kOiAjZmZmO1xuICB3aWR0aDogNTBweDtcbiAgaGVpZ2h0OiA1MHB4O1xuICBkaXNwbGF5OiB0YWJsZTtcbiAgYm9yZGVyLXJhZGl1czogNTAlO1xuICBib3JkZXI6IDJweCBzb2xpZCAjOTMzNzM1O1xufVxuLnJlbW92ZS1kZXZpY2UgYSB7XG4gIGRpc3BsYXk6IHRhYmxlLWNlbGw7XG4gIHZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XG4gIHRleHQtYWxpZ246IGNlbnRlcjtcbn1cblxuLnJlbW92ZS1kZXZpY2U6aG92ZXIge1xuICBjb2xvcjogIzMzMztcbiAgYm9yZGVyOiAycHggc29saWQgIzMzMztcbn1cblxuZGl2LmRldmljZSB7XG4gIGJhY2tncm91bmQ6IHZhcigtLWJnLXdoaXRlKTtcbiAgYm9yZGVyLXJhZGl1czogN3B4O1xuICBib3JkZXItYm90dG9tLWxlZnQtcmFkaXVzOiAwO1xuICBib3JkZXItYm90dG9tLXJpZ2h0LXJhZGl1czogMDtcbiAgdGV4dC1hbGlnbjogY2VudGVyO1xuICBwb3NpdGlvbjogcmVsYXRpdmU7XG4gIHBhZGRpbmc6IDEwcHg7XG4gIHBhZGRpbmctdG9wOiA1MHB4O1xufVxuZGl2LmRldmljZSAudXB0aW1lIHtcbiAgZm9udC1zaXplOiAxM3B4O1xuICBmb250LWZhbWlseTogXCJMYXRvXCIsIHNhbnMtc2VyaWY7XG4gIGNvbG9yOiAjMzMzO1xufVxuZGl2LmRldmljZSAuc3RhdHVzIHtcbiAgcGFkZGluZy1ib3R0b206IDM1cHg7XG4gIGZvbnQtc2l6ZTogMTNweDtcbiAgZm9udC1mYW1pbHk6IFwiTGF0b1wiLCBzYW5zLXNlcmlmO1xuICBjb2xvcjogdmFyKC0taHViKTtcbn1cbmRpdi5kZXZpY2UgLnN0YXR1cyAubGFzdC11cGRhdGVkIHtcbiAgcGFkZGluZy10b3A6IDdweDtcbiAgY29sb3I6ICM5YTlhOWE7XG59XG5kaXYuZGV2aWNlIC5jYW1lcmEtbmFtZSB7XG4gIGZvbnQtc2l6ZTogMTNweDtcbiAgdGV4dC10cmFuc2Zvcm06IHVwcGVyY2FzZTtcbiAgbGV0dGVyLXNwYWNpbmc6IDNweDtcbiAgcGFkZGluZy1ib3R0b206IDEycHg7XG4gIG1hcmdpbi1ib3R0b206IDEycHg7XG4gIGNvbG9yOiB2YXIoLS1odWIpO1xuICBwb3NpdGlvbjogcmVsYXRpdmU7XG59XG5kaXYuZGV2aWNlIC5jYW1lcmEtbmFtZTphZnRlciB7XG4gIGNvbnRlbnQ6IFwiXCI7XG4gIGJhY2tncm91bmQ6IHZhcigtLWh1Yik7XG4gIGhlaWdodDogMXB4O1xuICB3aWR0aDogMzBweDtcbiAgZGlzcGxheTogdGFibGU7XG4gIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgbGVmdDogNTAlO1xuICBib3R0b206IDA7XG4gIHRyYW5zZm9ybTogdHJhbnNsYXRlWCgtNTAlKTtcbn1cbmRpdi5kZXZpY2UgLnR5cGUge1xuICB3aWR0aDogNzVweDtcbiAgaGVpZ2h0OiA3NXB4O1xuICBtYXJnaW46IDAgYXV0bztcbiAgbWFyZ2luLWJvdHRvbTogMjBweDtcbiAgcG9zaXRpb246IGFic29sdXRlO1xuICB0b3A6IC00MHB4O1xuICBsZWZ0OiA1MCU7XG4gIHRyYW5zZm9ybTogdHJhbnNsYXRlWCgtNTAlKTtcbiAgYm9yZGVyLXJhZGl1czogNTAlO1xuICBwYWRkaW5nOiAxMHB4O1xufVxuZGl2LmRldmljZSAudHlwZS5kb2NrZXIge1xuICBiYWNrZ3JvdW5kOiB1cmwoL2Fzc2V0cy9pbWFnZXMvZG9ja2VyLnN2Zyk7XG4gIGJhY2tncm91bmQtc2l6ZTogNjAlO1xuICBiYWNrZ3JvdW5kLXBvc2l0aW9uOiBjZW50ZXI7XG4gIGJhY2tncm91bmQtcmVwZWF0OiBuby1yZXBlYXQ7XG4gIGJhY2tncm91bmQtY29sb3I6IHZhcigtLWh1Yik7XG59XG5kaXYuZGV2aWNlIC50eXBlLmtlcmJlcm9zIHtcbiAgYmFja2dyb3VuZDogdXJsKC9hc3NldHMvaW1hZ2VzL2tlcmJlcm9zLnN2Zyk7XG4gIGJhY2tncm91bmQtc2l6ZTogNjAlO1xuICBiYWNrZ3JvdW5kLXBvc2l0aW9uOiBjZW50ZXI7XG4gIGJhY2tncm91bmQtcmVwZWF0OiBuby1yZXBlYXQ7XG4gIGJhY2tncm91bmQtY29sb3I6IHZhcigtLWh1Yik7XG59XG5kaXYuZGV2aWNlIC50eXBlLnJhc3Age1xuICBiYWNrZ3JvdW5kOiB1cmwoL2Fzc2V0cy9pbWFnZXMvcmFzcGJpYW4uc3ZnKTtcbiAgYmFja2dyb3VuZC1zaXplOiA1MCU7XG4gIGJhY2tncm91bmQtcG9zaXRpb246IGNlbnRlcjtcbiAgYmFja2dyb3VuZC1yZXBlYXQ6IG5vLXJlcGVhdDtcbiAgYmFja2dyb3VuZC1jb2xvcjogdmFyKC0taHViKTtcbn1cbmRpdi5kZXZpY2UgLnR5cGUuZG9ja2VyLm9ubGluZSwgZGl2LmRldmljZSAudHlwZS5rZXJiZXJvcy5vbmxpbmUsIGRpdi5kZXZpY2UgLnR5cGUucmFzcC5vbmxpbmUge1xuICBiYWNrZ3JvdW5kLWNvbG9yOiBncmVlbjtcbn1cbmRpdi5kZXZpY2UgLmNoYXJ0IHtcbiAgcG9zaXRpb246IHJlbGF0aXZlO1xufVxuZGl2LmRldmljZSAuaWNvbiB7XG4gIGNvbG9yOiB2YXIoLS1odWIpO1xuICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gIHRvcDogNTAlO1xuICBsZWZ0OiAwO1xuICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoLTUwJSk7XG4gIHdpZHRoOiAzMHB4O1xufVxuZGl2LmRldmljZSAuaWNvbiBpIHtcbiAgZm9udC1zaXplOiAxOHB4O1xufVxuZGl2LmRldmljZSAudGVtcGVyYXR1cmUsIGRpdi5kZXZpY2UgLndpZmkge1xuICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gIHRvcDogNTAlO1xuICByaWdodDogMDtcbiAgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKC01MCUpO1xuICBwYWRkaW5nOiA3cHggNXB4O1xuICBib3JkZXItcmFkaXVzOiA1MCU7XG4gIGNvbG9yOiB2YXIoLS1odWIpO1xuICB3aWR0aDogNTBweDtcbiAgdGV4dC1hbGlnbjogY2VudGVyO1xufVxuZGl2LmRldmljZSAud2lmaSB7XG4gIGNvbG9yOiAjNTY3MTgyO1xufVxuZGl2LmRldmljZSAud2lmaS1jaGFydCAuaWNvbiB7XG4gIGNvbG9yOiAjNTY3MTgyO1xufVxuLnByb3BlcnRpZXMge1xuICBkaXNwbGF5OiB0YWJsZTtcbiAgd2lkdGg6IDEwMCU7XG4gIHBhZGRpbmctdG9wOiAyMHB4O1xuICBiYWNrZ3JvdW5kOiAjZmZmO1xufVxuLnByb3BlcnRpZXMgPiBkaXYge1xuICBiYWNrZ3JvdW5kOiB2YXIoLS1iZy13aGl0ZSk7XG4gIHRleHQtYWxpZ246IGNlbnRlcjtcbiAgcGFkZGluZzogMTVweCAwO1xufVxuLnByb3BlcnRpZXMgPiBkaXYubnVtYmVyLW9mLWltYWdlcyB7XG4gIGNvbG9yOiAjMzMzO1xuICBiYWNrZ3JvdW5kOiAjZjVmNWY1O1xuICBib3JkZXItdG9wOiAxcHggc29saWQgI2NjYztcbiAgZm9udC13ZWlnaHQ6IGJvbGQ7XG59XG4ucHJvcGVydGllcyA+IGRpdi5udW1iZXItb2YtaW1hZ2VzIHNwYW4ge1xuICBtYXJnaW4tbGVmdDogN3B4O1xufVxuLnByb3BlcnRpZXMgPiBkaXYuZGlzay1zaXplIHtcbiAgY29sb3I6ICMzMzM7XG4gIGJhY2tncm91bmQ6ICNmNWY1ZjU7XG4gIGJvcmRlci10b3A6IDFweCBzb2xpZCAjY2NjO1xuICBmb250LXdlaWdodDogYm9sZDtcbn1cbi5wcm9wZXJ0aWVzID4gZGl2LmRpc2stc2l6ZSBzcGFuIHtcbiAgbWFyZ2luLWxlZnQ6IDdweDtcbn1cbi5wcm9wZXJ0aWVzID4gZGl2LnZlcnNpb24ge1xuICBjb2xvcjogIzMzMztcbiAgYmFja2dyb3VuZDogI2Y1ZjVmNTtcbiAgYm9yZGVyLXRvcDogMXB4IHNvbGlkICNjY2M7XG59XG5cbi8qIG1vYmlsZSAqL1xuQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWF4LXdpZHRoOiA2MDBweCkge1xuICBkaXYucHJvcGVydGllcyAubnVtYmVyLW9mLWltYWdlcyxcbmRpdi5wcm9wZXJ0aWVzIC5kaXNrLXNpemUge1xuICAgIGRpc3BsYXk6IG5vbmU7XG4gIH1cbn0iLCJAaW1wb3J0IFwiLi4vLi4vLi4vLi4vLi4vc2Nzcy9fYXBwLnZhcmlhYmxlcy5zY3NzXCI7XG5cbi5kZXZpY2Utd3JhcHBlciB7XG4gIGN1cnNvcjogcG9pbnRlcjtcbiAgcGFkZGluZy10b3A6IDIwcHg7XG4gICY6aG92ZXJ7XG4gICAgPiAuY2FyZCB7XG4gICAgICBib3gtc2hhZG93OiAwIDAgMTdweCAzcHggcmdiYSgxNDcsIDU1LCA1MSwgMC40KSwgMCAxcHggMXB4IHJnYmEoMTQ3LCA1NSwgNTEsIDAuMik7XG4gICAgfVxuICB9XG59XG5cbi5wYWRkaW5nLWJvdHRvbSB7XG4gIHBhZGRpbmctYm90dG9tOiAzMHB4O1xufVxuXG5kaXYuaW5hY3RpdmUge1xuICBvcGFjaXR5OiAwLjI1O1xufVxuXG5kaXYuY2hhcnRzIHtcbiAgcG9zaXRpb246IHJlbGF0aXZlO1xuICAmOmFmdGVye1xuICAgIGNvbnRlbnQ6IFwiXCI7XG4gICAgcG9zaXRpb246IGFic29sdXRlO1xuICAgIHRvcDogMDtcbiAgICBsZWZ0OiAwO1xuICAgIHdpZHRoOiAxMDAlO1xuICAgIGhlaWdodDogMTAwJTtcbiAgICBiYWNrZ3JvdW5kOiAjZmZmO1xuICAgIG9wYWNpdHk6IDA7XG4gIH1cbn1cblxuLnJlbW92ZS1kZXZpY2Uge1xuICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gIHRvcDogNTAlO1xuICBsZWZ0OiA1MCU7XG4gIC13ZWJraXQtdHJhbnNmb3JtOiB0cmFuc2xhdGUoLTUwJSwgLTgwJSk7XG4gIHRyYW5zZm9ybTogdHJhbnNsYXRlKC01MCUsIC0xMDAlKTtcbiAgZm9udC1zaXplOiAyNXB4O1xuICBmb250LWZhbWlseTogJ0xhdG8nLCBzYW5zLXNlcmlmO1xuICBjb2xvcjogdmFyKC0taHViKTtcbiAgYmFja2dyb3VuZDogI2ZmZjtcbiAgd2lkdGg6IDUwcHg7XG4gIGhlaWdodDogNTBweDtcbiAgZGlzcGxheTogdGFibGU7XG4gIGJvcmRlci1yYWRpdXM6IDUwJTtcbiAgYm9yZGVyOiAycHggc29saWQgIzkzMzczNTtcblxuICBhIHtcbiAgICBkaXNwbGF5OiB0YWJsZS1jZWxsO1xuICAgIHZlcnRpY2FsLWFsaWduOiBtaWRkbGU7XG4gICAgdGV4dC1hbGlnbjogY2VudGVyO1xuICB9XG59XG5cbi5yZW1vdmUtZGV2aWNlOmhvdmVyIHtcbiAgY29sb3I6ICMzMzM7XG4gIGJvcmRlcjogMnB4IHNvbGlkICMzMzM7XG59XG5cbmRpdi5kZXZpY2Uge1xuICBiYWNrZ3JvdW5kOiB2YXIoLS1iZy13aGl0ZSk7XG4gIGJvcmRlci1yYWRpdXM6IDdweDtcbiAgYm9yZGVyLWJvdHRvbS1sZWZ0LXJhZGl1czogMDtcbiAgYm9yZGVyLWJvdHRvbS1yaWdodC1yYWRpdXM6IDA7XG4gIHRleHQtYWxpZ246IGNlbnRlcjtcbiAgcG9zaXRpb246IHJlbGF0aXZlO1xuICBwYWRkaW5nOiAxMHB4O1xuICBwYWRkaW5nLXRvcDogNTBweDtcblxuICAudXB0aW1lIHtcbiAgICBmb250LXNpemU6IDEzcHg7XG4gICAgZm9udC1mYW1pbHk6ICdMYXRvJywgc2Fucy1zZXJpZjtcbiAgICBjb2xvcjogIzMzMztcbiAgfVxuXG4gIC5zdGF0dXMge1xuICAgIHBhZGRpbmctYm90dG9tOiAzNXB4O1xuICAgIGZvbnQtc2l6ZTogMTNweDtcbiAgICBmb250LWZhbWlseTogJ0xhdG8nLCBzYW5zLXNlcmlmO1xuICAgIGNvbG9yOiB2YXIoLS1odWIpO1xuXG4gICAgLmxhc3QtdXBkYXRlZCB7XG4gICAgICBwYWRkaW5nLXRvcDogN3B4O1xuICAgICAgY29sb3I6ICM5YTlhOWE7XG4gICAgfVxuICB9XG5cbiAgLmNhbWVyYS1uYW1lIHtcbiAgICBmb250LXNpemU6IDEzcHg7XG4gICAgdGV4dC10cmFuc2Zvcm06IHVwcGVyY2FzZTtcbiAgICBsZXR0ZXItc3BhY2luZzogM3B4O1xuICAgIHBhZGRpbmctYm90dG9tOiAxMnB4O1xuICAgIG1hcmdpbi1ib3R0b206IDEycHg7XG4gICAgY29sb3I6IHZhcigtLWh1Yik7XG4gICAgcG9zaXRpb246IHJlbGF0aXZlO1xuXG4gICAgJjphZnRlciB7XG4gICAgICBjb250ZW50OiBcIlwiO1xuICAgICAgYmFja2dyb3VuZDogdmFyKC0taHViKTtcbiAgICAgIGhlaWdodDogMXB4O1xuICAgICAgd2lkdGg6IDMwcHg7XG4gICAgICBkaXNwbGF5OiB0YWJsZTtcbiAgICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgICAgIGxlZnQ6IDUwJTtcbiAgICAgIGJvdHRvbTogMDtcbiAgICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlWCgtNTAlKTtcbiAgICB9XG4gIH1cblxuICAudHlwZSB7XG4gICAgd2lkdGg6IDc1cHg7XG4gICAgaGVpZ2h0OiA3NXB4O1xuICAgIG1hcmdpbjogMCBhdXRvO1xuICAgIG1hcmdpbi1ib3R0b206IDIwcHg7XG4gICAgcG9zaXRpb246IGFic29sdXRlO1xuICAgIHRvcDogLTQwcHg7XG4gICAgbGVmdDogNTAlO1xuICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlWCgtNTAlKTtcbiAgICBib3JkZXItcmFkaXVzOiA1MCU7XG4gICAgcGFkZGluZzogMTBweDtcblxuICAgICYuZG9ja2VyIHtcbiAgICAgIGJhY2tncm91bmQ6IHVybCgvYXNzZXRzL2ltYWdlcy9kb2NrZXIuc3ZnKTtcbiAgICAgIGJhY2tncm91bmQtc2l6ZTogNjAlO1xuICAgICAgYmFja2dyb3VuZC1wb3NpdGlvbjogY2VudGVyO1xuICAgICAgYmFja2dyb3VuZC1yZXBlYXQ6IG5vLXJlcGVhdDtcbiAgICAgIGJhY2tncm91bmQtY29sb3I6IHZhcigtLWh1Yik7XG4gICAgfVxuXG4gICAgJi5rZXJiZXJvcyB7XG4gICAgICBiYWNrZ3JvdW5kOiB1cmwoL2Fzc2V0cy9pbWFnZXMva2VyYmVyb3Muc3ZnKTtcbiAgICAgIGJhY2tncm91bmQtc2l6ZTogNjAlO1xuICAgICAgYmFja2dyb3VuZC1wb3NpdGlvbjogY2VudGVyO1xuICAgICAgYmFja2dyb3VuZC1yZXBlYXQ6IG5vLXJlcGVhdDtcbiAgICAgIGJhY2tncm91bmQtY29sb3I6IHZhcigtLWh1Yik7XG4gICAgfVxuXG4gICAgJi5yYXNwIHtcbiAgICAgIGJhY2tncm91bmQ6IHVybCgvYXNzZXRzL2ltYWdlcy9yYXNwYmlhbi5zdmcpO1xuICAgICAgYmFja2dyb3VuZC1zaXplOiA1MCU7XG4gICAgICBiYWNrZ3JvdW5kLXBvc2l0aW9uOiBjZW50ZXI7XG4gICAgICBiYWNrZ3JvdW5kLXJlcGVhdDogbm8tcmVwZWF0O1xuICAgICAgYmFja2dyb3VuZC1jb2xvcjogdmFyKC0taHViKTtcbiAgICB9XG5cbiAgICAmLmRvY2tlci5vbmxpbmUsXG4gICAgJi5rZXJiZXJvcy5vbmxpbmUsXG4gICAgJi5yYXNwLm9ubGluZSB7XG4gICAgICBiYWNrZ3JvdW5kLWNvbG9yOiBncmVlbjtcbiAgICB9XG4gIH1cblxuICAuY2hhcnQge1xuICAgIHBvc2l0aW9uOiByZWxhdGl2ZTtcbiAgfVxuXG4gIC5pY29uIHtcbiAgICBjb2xvcjogdmFyKC0taHViKTtcbiAgICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gICAgdG9wOiA1MCU7XG4gICAgbGVmdDogMDtcbiAgICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoLTUwJSk7XG4gICAgd2lkdGg6IDMwcHg7XG5cbiAgICBpIHtcbiAgICAgIGZvbnQtc2l6ZTogMThweDtcbiAgICB9XG4gIH1cblxuICAudGVtcGVyYXR1cmUsIC53aWZpIHtcbiAgICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gICAgdG9wOiA1MCU7XG4gICAgcmlnaHQ6IDA7XG4gICAgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKC01MCUpO1xuICAgIHBhZGRpbmc6IDdweCA1cHg7XG4gICAgYm9yZGVyLXJhZGl1czogNTAlO1xuICAgIGNvbG9yOiB2YXIoLS1odWIpO1xuICAgIHdpZHRoOiA1MHB4O1xuICAgIHRleHQtYWxpZ246IGNlbnRlcjtcbiAgfVxuXG4gIC53aWZpIHtcbiAgICBjb2xvcjogIzU2NzE4MjtcbiAgfVxuXG4gIC53aWZpLWNoYXJ0IHtcbiAgICAuaWNvbiB7XG4gICAgICBjb2xvcjogIzU2NzE4MjtcbiAgICB9XG4gIH1cblxuICAudGVtcC1jaGFydCB7XG4gICAgLmljb24ge1xuICAgIH1cbiAgfVxufVxuXG4ucHJvcGVydGllcyB7XG4gIGRpc3BsYXk6IHRhYmxlO1xuICB3aWR0aDogMTAwJTtcbiAgcGFkZGluZy10b3A6IDIwcHg7XG4gIGJhY2tncm91bmQ6ICNmZmY7XG5cbiAgPiBkaXYge1xuICAgIGJhY2tncm91bmQ6IHZhcigtLWJnLXdoaXRlKTtcbiAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XG4gICAgcGFkZGluZzogMTVweCAwO1xuXG4gICAgJi5udW1iZXItb2YtaW1hZ2VzIHtcbiAgICAgIGNvbG9yOiAjMzMzO1xuICAgICAgYmFja2dyb3VuZDogI2Y1ZjVmNTtcbiAgICAgIGJvcmRlci10b3A6IDFweCBzb2xpZCAjY2NjO1xuICAgICAgZm9udC13ZWlnaHQ6IGJvbGQ7XG5cbiAgICAgIHNwYW4ge1xuICAgICAgICBtYXJnaW4tbGVmdDogN3B4O1xuICAgICAgfVxuICAgIH1cblxuICAgICYuZGlzay1zaXplIHtcbiAgICAgIGNvbG9yOiAjMzMzO1xuICAgICAgYmFja2dyb3VuZDogI2Y1ZjVmNTtcbiAgICAgIGJvcmRlci10b3A6IDFweCBzb2xpZCAjY2NjO1xuICAgICAgZm9udC13ZWlnaHQ6IGJvbGQ7XG5cbiAgICAgIHNwYW4ge1xuICAgICAgICBtYXJnaW4tbGVmdDogN3B4O1xuICAgICAgfVxuICAgIH1cblxuICAgICYudmVyc2lvbiB7XG4gICAgICBjb2xvcjogIzMzMztcbiAgICAgIGJhY2tncm91bmQ6ICNmNWY1ZjU7XG4gICAgICBib3JkZXItdG9wOiAxcHggc29saWQgI2NjYztcbiAgICB9XG4gIH1cbn1cblxuXG4vKiBtb2JpbGUgKi9cbkBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1heC13aWR0aDogNjAwcHgpICB7XG4gIGRpdi5wcm9wZXJ0aWVzIC5udW1iZXItb2YtaW1hZ2VzLFxuICBkaXYucHJvcGVydGllcyAuZGlzay1zaXplIHtcbiAgICBkaXNwbGF5OiBub25lO1xuICB9XG59XG4iXX0= */");

/***/ }),

/***/ "./src/app/home/devices/blocks/device/device.component.ts":
/*!****************************************************************!*\
  !*** ./src/app/home/devices/blocks/device/device.component.ts ***!
  \****************************************************************/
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
/* harmony import */ var _store__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../store */ "./src/app/home/devices/store/index.ts");
/* harmony import */ var _store_actions__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../store/actions */ "./src/app/home/devices/store/actions.ts");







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
            template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! raw-loader!./device.component.html */ "./node_modules/raw-loader/dist/cjs.js!./src/app/home/devices/blocks/device/device.component.html")).default,
            styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! ./device.component.scss */ "./src/app/home/devices/blocks/device/device.component.scss")).default]
        }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:paramtypes", [_ngrx_store__WEBPACK_IMPORTED_MODULE_4__["Store"]])
    ], DeviceComponent);
    return DeviceComponent;
}());



/***/ }),

/***/ "./src/app/home/devices/blocks/new/new.component.scss":
/*!************************************************************!*\
  !*** ./src/app/home/devices/blocks/new/new.component.scss ***!
  \************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("/*\n  Override SASS' handling of HSL(a) color functions, don't touch it and let CSS handle it itself.\n  This will enable the trick with variable alpha channels for CSS color variables (see below).\n*/\n/*\n  Function for defining (not only) vertical rhythm by multiplies of 12px\n    Examples:\n    width: size(2); (equals to \"width: 24px;\")\n    line-height: size(3); (equals to \"line-height: 36px;\")\n*/\n/*\n  Responsivity mixin for custom min-width styles\n    Examples:\n    @include break-from(450px) { ... }\n*/\n/*\n  Shared loading shimmer.\n  Keep size/radius/background-color in components so they can override per-use.\n*/\n:root {\n  /*\n    Usage:\n    - regular colors: \"color: var(--hub);\"\n    - transparent colors: \"color: hsla(var(--hub-hsl), 0.3);\" (mind the \"-hsl\" suffix in variable)\n  */\n  --hub: #84569f;\n  --hub-hsl: 278, 30%, 48%;\n  --hub-darker: hsl(278, 34%, 31%);\n  --hub-darker-hsl: 278, 34%, 31%;\n  --hub-transparent: hsla(278, 30%, 48%, 0.5);\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --enterprise: hsl(162, 24%, 38%);\n  --enterprise-hsl: 162, 24%, 38%;\n  --enterprise-darker: hsl(162, 26%, 26%);\n  --enterprise-darker-hsl: 162, 26%, 26%;\n  --vault: hsl(229, 25%, 45%);\n  --vault-hsl: 229, 25%, 45%;\n  --vault-darker: hsl(230, 28%, 31%);\n  --vault-darker-hsl: 230, 28%, 31%;\n  --secondary: hsl(0, 3%, 41%);\n  --secondary-hsl: 0, 3%, 41%;\n  --secondary-darker: hsl(0, 3%, 48%);\n  --secondary-darker-hsl: 0, 3%, 48%;\n  --text: hsl(0, 3%, 15%);\n  --text-hsl: 0, 3%, 15%;\n  --text-muted: hsl(0, 3%, 41%);\n  --text-muted-hsl: 0, 3%, 41%;\n  --text-light: hsl(0, 5%, 63%);\n  --text-light-hsl: 0, 5%, 63%;\n  --text-darker: hsl(0, 3%, 0%);\n  --card: hsl(0, 0%, 100%);\n  --card-hsl: 0, 0%, 100%;\n  --card-muted: hsl(0, 0%, 98%);\n  --card-muted-hsl: 0, 0%, 98%;\n  --card-transparent: hsla(0, 0%, 100%, 0.91);\n  --info: hsl(205, 74%, 53%);\n  --info-hsl: 205, 74%, 53%;\n  --info-darker: hsl(205, 71%, 41%);\n  --info-darker-hsl: 205, 71%, 41%;\n  --success: hsl(131, 31%, 52%);\n  --success-light: hsl(131, 100%, 90%);\n  --success-hsl: 131, 31%, 52%;\n  --success-darker: hsl(130, 35%, 39%);\n  --success-darker-hsl: 130, 35%, 39%;\n  --warning: hsl(47, 86%, 47%);\n  --warning-hsl: 47, 86%, 47%;\n  --alert: hsl(2, 58%, 48%);\n  --alert-darker: hsl(2, 63%, 36%);\n  --alert-darker-hsl: 2, 63%, 36%;\n  --alert-hsl: 2, 58%, 48%;\n  --gold: hsl(51, 100%, 48%);\n  --gold-darker: hsl(51, 100%, 36%);\n  --gold-darker-hsl: 51, 100%, 36%;\n  --gold-hsl: 51, 100%, 48%;\n  --bg: hsl(0, 5%, 93%);\n  --bg-hsl: 0, 5%, 93%;\n  --bg-muted: hsl(0, 4%, 89%);\n  --bg-muted-hsl: 0, 4%, 89%;\n  --bg-white: hsl(0, 0%, 100%);\n  --bg-white-hsl: 0, 0%, 100%;\n  --bg-active: hsla(0, 0%, 0%, 0.1);\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, #b255b4 58.33%, var(--oss) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, #b255b4 100%);\n  --border-gradient: linear-gradient(90deg, hsla(278, 30%, 48%, 1) 0%, rgb(241, 48, 41) 100%);\n  --device-active: hsla(131, 31%, 52%, 1);\n  --device-inactive: hsla(0, 3%, 41%, 1);\n  --device-idle: hsla(47, 86%, 47%, 1);\n  --device-motion: hsla(2, 58%, 48%, 1);\n  --marker: hsla(47, 86%, 47%, 1);\n  --link: var(--hub);\n  --media-controls: hsla(0, 0%, 100%, 1);\n  --media-controls-bg: hsla(0, 0%, 0%, 1);\n  --media-controls-bg-light: hsla(0, 0%, 0%, 0.7);\n  --media-bar-progress: hsla(0, 0%, 100%, 0.5);\n  --media-bar-hover: hsla(0, 0%, 100%, 0.8);\n  --media-bar-detection: hsla(278, 30%, 48%, 1);\n  --media-bar-detection-highlight: hsla(47, 86%, 47%, 1);\n  --radius: 4px;\n  --main-content-gutter: 24px;\n  --grid-columns: 1fr;\n}\n:root .game2reel {\n  --hub: hsl(49 100% 50%);\n  --hub-hsl: 49 100% 50%;\n  --hub-darker: hsl(49, 100%, 40%);\n  --hub-darker-hsl: 49, 100%, 40%;\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n}\n:root .wdc {\n  --hub: hsl(0 0% 50%);\n  --hub-hsl: 0 0% 50%;\n  --hub-darker: hsl(0, 0%, 0%);\n  --hub-darker-hsl: 0, 0%, 0%;\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n}\n@media only screen and (min-width: 769px) {\n  :root {\n    --main-content-gutter: 36px;\n  }\n}\n@media only screen and (min-width: 1216px) {\n  :root {\n    --main-content-gutter: 48px;\n  }\n}\nbody.dark-theme {\n  --text: hsl(0, 0%, 90%);\n  --text-hsl: 0, 0%, 90%;\n  --text-muted: hsl(0, 0%, 70%);\n  --text-muted-hsl: 0, 0%, 70%;\n  --text-light: hsl(0, 0%, 55%);\n  --text-light-hsl: 0, 0%, 55%;\n  --text-darker: hsl(0, 0%, 100%);\n  --card: hsl(0, 0%, 18%);\n  --card-hsl: 0, 0%, 18%;\n  --card-muted: hsl(0, 0%, 15%);\n  --card-muted-hsl: 0, 0%, 15%;\n  --card-transparent: hsla(0, 0%, 18%, 0.91);\n  --bg: hsl(0, 0%, 10%);\n  --bg-hsl: 0, 0%, 10%;\n  --bg-muted: hsl(0, 0%, 20%);\n  --bg-muted-hsl: 0, 0%, 20%;\n  --bg-white: hsl(0, 0%, 15%);\n  --bg-white-hsl: 0, 0%, 15%;\n  --bg-active: hsla(0, 0%, 100%, 0.1);\n  --link: hsl(0, 0%, 100%);\n}\nbody, .sidebar-panel, .block, .card, nav, header, .mat-card, .mat-dialog-container {\n  transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease;\n}\n/*\n  Usage:\n  @extend %box-shadow;\n*/\n.add-device a {\n  text-decoration: underline;\n  color: var(--hub);\n}\n.add-device a:focus, .add-device a:hover {\n  text-decoration: none;\n}\n.add-device .mat-tab-group {\n  margin: 24px -24px 12px;\n  font-family: inherit;\n}\n@media only screen and (min-width: 769px) {\n  .add-device .mat-tab-group {\n    margin: 36px -36px 12px;\n  }\n}\n.add-device .tab-content {\n  padding: 12px 24px 0;\n}\n@media only screen and (min-width: 769px) {\n  .add-device .tab-content {\n    padding: 36px 36px 0;\n  }\n}\n.add-device .tab-content p {\n  margin: 0 0 36px;\n}\n.add-device .tab-content ul {\n  list-style: none;\n  padding: 0;\n  margin: 0;\n}\n.add-device .tab-content ul li {\n  margin-top: 24px;\n  font-size: 13px;\n  color: var(--text);\n  display: flex;\n}\n@media only screen and (min-width: 769px) {\n  .add-device .tab-content ul li {\n    margin-top: 12px;\n    font-size: 15px;\n    line-height: 24px;\n  }\n}\n.add-device .tab-content .step {\n  flex: 0 0 24px;\n  display: block;\n  width: 24px;\n  height: 24px;\n  background: var(--card);\n  border: 1px solid var(--bg-muted);\n  color: var(--hub);\n  text-align: center;\n  border-radius: 50%;\n  margin-right: 12px;\n  line-height: 24px;\n  font-weight: 600;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi9hcHAva2VyYmVyb3Mubmcvc3JjL3Njc3MvX2FwcC52YXJpYWJsZXMuc2NzcyIsInNyYy9hcHAvaG9tZS9kZXZpY2VzL2Jsb2Nrcy9uZXcvbmV3LmNvbXBvbmVudC5zY3NzIiwiL2FwcC9rZXJiZXJvcy5uZy9zcmMvYXBwL2hvbWUvZGV2aWNlcy9ibG9ja3MvbmV3L25ldy5jb21wb25lbnQuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFHQTs7O0NBQUE7QUFNQTs7Ozs7Q0FBQTtBQTZDQTs7OztDQUFBO0FBU0E7OztDQUFBO0FBMkJBO0VBR0U7Ozs7R0FBQTtFQU9BLGNBQUE7RUFDQSx3QkFBQTtFQUNBLGdDQUFBO0VBQ0EsK0JBQUE7RUFDQSwyQ0FBQTtFQUNBLHVCQUFBO0VBQ0Esc0JBQUE7RUFDQSw4QkFBQTtFQUNBLDZCQUFBO0VBRUEsZ0NBQUE7RUFDQSwrQkFBQTtFQUNBLHVDQUFBO0VBQ0Esc0NBQUE7RUFDQSwyQkFBQTtFQUNBLDBCQUFBO0VBQ0Esa0NBQUE7RUFDQSxpQ0FBQTtFQUVBLDRCQUFBO0VBQ0EsMkJBQUE7RUFDQSxtQ0FBQTtFQUNBLGtDQUFBO0VBRUEsdUJBQUE7RUFDQSxzQkFBQTtFQUNBLDZCQUFBO0VBQ0EsNEJBQUE7RUFDQSw2QkFBQTtFQUNBLDRCQUFBO0VBQ0EsNkJBQUE7RUFFQSx3QkFBQTtFQUNBLHVCQUFBO0VBQ0EsNkJBQUE7RUFDQSw0QkFBQTtFQUNBLDJDQUFBO0VBRUEsMEJBQUE7RUFDQSx5QkFBQTtFQUNBLGlDQUFBO0VBQ0EsZ0NBQUE7RUFDQSw2QkFBQTtFQUNBLG9DQUFBO0VBQ0EsNEJBQUE7RUFDQSxvQ0FBQTtFQUNBLG1DQUFBO0VBQ0EsNEJBQUE7RUFDQSwyQkFBQTtFQUNBLHlCQUFBO0VBQ0EsZ0NBQUE7RUFDQSwrQkFBQTtFQUNBLHdCQUFBO0VBQ0EsMEJBQUE7RUFDQSxpQ0FBQTtFQUNBLGdDQUFBO0VBQ0EseUJBQUE7RUFFQSxxQkFBQTtFQUNBLG9CQUFBO0VBQ0EsMkJBQUE7RUFDQSwwQkFBQTtFQUNBLDRCQUFBO0VBQ0EsMkJBQUE7RUFDQSxpQ0FBQTtFQUVBLHdGQUFBO0VBQ0EsNEVBQUE7RUFFQSwyRkFBQTtFQUVBLHVDQUFBO0VBQ0Esc0NBQUE7RUFDQSxvQ0FBQTtFQUNBLHFDQUFBO0VBRUEsK0JBQUE7RUFFQSxrQkFBQTtFQUVBLHNDQUFBO0VBQ0EsdUNBQUE7RUFDQSwrQ0FBQTtFQUNBLDRDQUFBO0VBQ0EseUNBQUE7RUFDQSw2Q0FBQTtFQUNBLHNEQUFBO0VBbUNBLGFBQUE7RUFFQSwyQkFBQTtFQVFBLG1CQUFBO0FDaElGO0FEc0ZFO0VBQ0UsdUJBQUE7RUFDQSxzQkFBQTtFQUNBLGdDQUFBO0VBQ0EsK0JBQUE7RUFDQSx1QkFBQTtFQUNBLHNCQUFBO0VBQ0EsOEJBQUE7RUFDQSw2QkFBQTtFQUVBLCtFQUFBO0VBQ0Esc0ZBQUE7QUNyRko7QUR3RkU7RUFDRSxvQkFBQTtFQUNBLG1CQUFBO0VBQ0EsNEJBQUE7RUFDQSwyQkFBQTtFQUNBLHVCQUFBO0VBQ0Esc0JBQUE7RUFDQSw4QkFBQTtFQUNBLDZCQUFBO0VBRUEsK0VBQUE7RUFDQSxzRkFBQTtBQ3ZGSjtBRDVGSTtFQXVESjtJQXVJSSwyQkFBQTtFQzlGRjtBQUNGO0FEM0ZJO0VBaURKO0lBMElJLDJCQUFBO0VDNUZGO0FBQ0Y7QURvR0E7RUFDRSx1QkFBQTtFQUNBLHNCQUFBO0VBQ0EsNkJBQUE7RUFDQSw0QkFBQTtFQUNBLDZCQUFBO0VBQ0EsNEJBQUE7RUFDQSwrQkFBQTtFQUVBLHVCQUFBO0VBQ0Esc0JBQUE7RUFDQSw2QkFBQTtFQUNBLDRCQUFBO0VBQ0EsMENBQUE7RUFFQSxxQkFBQTtFQUNBLG9CQUFBO0VBQ0EsMkJBQUE7RUFDQSwwQkFBQTtFQUNBLDJCQUFBO0VBQ0EsMEJBQUE7RUFDQSxtQ0FBQTtFQUVBLHdCQUFBO0FDcEdGO0FEd0dBO0VBQ0UsK0VBQUE7QUNyR0Y7QUQwR0E7OztDQUFBO0FFMVFFO0VBQ0UsMEJBQUE7RUFDQSxpQkFBQTtBRHVLSjtBQ3RLSTtFQUFtQixxQkFBQTtBRHlLdkI7QUN0S0U7RUFDRSx1QkFBQTtFQUNBLG9CQUFBO0FEd0tKO0FEakpJO0VFekJGO0lBR3NCLHVCQUFBO0VEMkt0QjtBQUNGO0FDektFO0VBQ0Usb0JBQUE7QUQyS0o7QUR6Skk7RUVuQkY7SUFFc0Isb0JBQUE7RUQ4S3RCO0FBQ0Y7QUM5S0k7RUFDRSxnQkFBQTtBRGdMTjtBQzlLSTtFQUNFLGdCQUFBO0VBQ0EsVUFBQTtFQUNBLFNBQUE7QURnTE47QUMvS007RUFDRSxnQkFBQTtFQUNBLGVBQUE7RUFDQSxrQkFBQTtFQUNBLGFBQUE7QURpTFI7QUQ1S0k7RUVURTtJQU1JLGdCQUFBO0lBQ0EsZUFBQTtJQUNBLGlCQUFBO0VEbUxSO0FBQ0Y7QUNoTEk7RUFDRSxjQUFBO0VBQ0EsY0FBQTtFQUNBLFdBQUE7RUFDQSxZQUFBO0VBQ0EsdUJBQUE7RUFDQSxpQ0FBQTtFQUNBLGlCQUFBO0VBQ0Esa0JBQUE7RUFDQSxrQkFBQTtFQUNBLGtCQUFBO0VBQ0EsaUJBQUE7RUFDQSxnQkFBQTtBRGtMTiIsImZpbGUiOiJzcmMvYXBwL2hvbWUvZGV2aWNlcy9ibG9ja3MvbmV3L25ldy5jb21wb25lbnQuc2NzcyIsInNvdXJjZXNDb250ZW50IjpbIlxuLy8gPT09PT09PT09PSBGVU5DVElPTlMgJiBNSVhJTlMgPT09PT09PT09PSAvL1xuXG4vKlxuICBPdmVycmlkZSBTQVNTJyBoYW5kbGluZyBvZiBIU0woYSkgY29sb3IgZnVuY3Rpb25zLCBkb24ndCB0b3VjaCBpdCBhbmQgbGV0IENTUyBoYW5kbGUgaXQgaXRzZWxmLlxuICBUaGlzIHdpbGwgZW5hYmxlIHRoZSB0cmljayB3aXRoIHZhcmlhYmxlIGFscGhhIGNoYW5uZWxzIGZvciBDU1MgY29sb3IgdmFyaWFibGVzIChzZWUgYmVsb3cpLlxuKi9cbkBmdW5jdGlvbiBoc2xhKCRhcmdzLi4uKSB7IEByZXR1cm4gI3snaHNsYSgjeyRhcmdzfSknfTsgfVxuXG4vKlxuICBGdW5jdGlvbiBmb3IgZGVmaW5pbmcgKG5vdCBvbmx5KSB2ZXJ0aWNhbCByaHl0aG0gYnkgbXVsdGlwbGllcyBvZiAxMnB4XG4gICAgRXhhbXBsZXM6XG4gICAgd2lkdGg6IHNpemUoMik7IChlcXVhbHMgdG8gXCJ3aWR0aDogMjRweDtcIilcbiAgICBsaW5lLWhlaWdodDogc2l6ZSgzKTsgKGVxdWFscyB0byBcImxpbmUtaGVpZ2h0OiAzNnB4O1wiKVxuKi9cbkBmdW5jdGlvbiBzaXplKCRtdWx0aXBsaWVyKSB7XG4gIEByZXR1cm4gJG11bHRpcGxpZXIgKiAxMnB4O1xufVxuXG4vLyBCdWxtYSBicmVha3BvaW50c1xuJGdhcDogMzJweDtcbiRtb2JpbGU6IDQ4MHB4O1xuJHRhYmxldDogNzY5cHg7XG4kZGVza3RvcDpcdDk2MHB4ICsgKDIgKiAkZ2FwKTtcbiR3aWRlc2NyZWVuOlx0MTE1MnB4ICsgKDIgKiAkZ2FwKTtcbiRmdWxsaGQ6IDEzNDRweCArICgyICogJGdhcCk7XG4kc3VwZXJ3aWRlOiAxOTIwcHggKyAoMiAqICRnYXApO1xuJHVsdHJhd2lkZTogMjQwMHB4ICsgKDIgKiAkZ2FwKTtcblxuLy8gUmVzcG9uc2l2ZSBtaXhpbiAoQnVsbWEncylcbkBtaXhpbiBicmVhaygkbWVkaWEpIHtcbiAgQGlmICRtZWRpYSA9PSBtIHtcbiAgICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICRtb2JpbGUpIHsgQGNvbnRlbnQ7IH1cbiAgfVxuICBAZWxzZSBpZiAkbWVkaWEgPT0gdCB7XG4gICAgQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAkdGFibGV0KSB7IEBjb250ZW50OyB9XG4gIH1cbiAgQGVsc2UgaWYgJG1lZGlhID09IGQge1xuICAgIEBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogJGRlc2t0b3ApIHsgQGNvbnRlbnQ7IH1cbiAgfVxuICBAZWxzZSBpZiAkbWVkaWEgPT0gdyB7XG4gICAgQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAkd2lkZXNjcmVlbikgeyBAY29udGVudDsgfVxuICB9XG4gIEBlbHNlIGlmICRtZWRpYSA9PSBmIHtcbiAgICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICRmdWxsaGQpIHsgQGNvbnRlbnQ7IH1cbiAgfVxuICBAZWxzZSBpZiAkbWVkaWEgPT0gcyB7XG4gICAgQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAkc3VwZXJ3aWRlKSB7IEBjb250ZW50OyB9XG4gIH1cbiAgQGVsc2UgaWYgJG1lZGlhID09IHUge1xuICAgIEBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogJHVsdHJhd2lkZSkgeyBAY29udGVudDsgfVxuICB9XG59XG5cbi8qXG4gIFJlc3BvbnNpdml0eSBtaXhpbiBmb3IgY3VzdG9tIG1pbi13aWR0aCBzdHlsZXNcbiAgICBFeGFtcGxlczpcbiAgICBAaW5jbHVkZSBicmVhay1mcm9tKDQ1MHB4KSB7IC4uLiB9XG4qL1xuQG1peGluIGJyZWFrLWZyb20oJHNpemUpIHtcbiAgQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAkc2l6ZSkgeyBAY29udGVudDsgfVxufVxuXG4vKlxuICBTaGFyZWQgbG9hZGluZyBzaGltbWVyLlxuICBLZWVwIHNpemUvcmFkaXVzL2JhY2tncm91bmQtY29sb3IgaW4gY29tcG9uZW50cyBzbyB0aGV5IGNhbiBvdmVycmlkZSBwZXItdXNlLlxuKi9cbkBtaXhpbiBsb2FkaW5nLXNoaW1tZXIoXG4gICRkdXJhdGlvbjogMnMsXG4gICR0aW1pbmc6IGVhc2UtaW4tb3V0LFxuICAkYW5nbGU6IDkwZGVnLFxuICAkc3RhcnQ6IGhzbGEodmFyKC0tY2FyZC1oc2wpLCAwLjgyKSxcbiAgJG1pZGRsZTogaHNsYSh2YXIoLS10ZXh0LWxpZ2h0LWhzbCksIDAuMTIpLFxuICAkZW5kOiBoc2xhKHZhcigtLWNhcmQtaHNsKSwgMC44MiksXG4gICRiYWNrZ3JvdW5kLXNpemU6IDIwMCUgMTAwJVxuKSB7XG4gIGJhY2tncm91bmQtaW1hZ2U6IGxpbmVhci1ncmFkaWVudChcbiAgICAkYW5nbGUsXG4gICAgJHN0YXJ0IDAlLFxuICAgICRtaWRkbGUgNTAlLFxuICAgICRlbmQgMTAwJVxuICApO1xuICBiYWNrZ3JvdW5kLXNpemU6ICRiYWNrZ3JvdW5kLXNpemU7XG4gIGFuaW1hdGlvbjogbG9hZGluZy1hbmltYXRpb24gJGR1cmF0aW9uICR0aW1pbmcgaW5maW5pdGU7XG4gIHdpbGwtY2hhbmdlOiBiYWNrZ3JvdW5kLXBvc2l0aW9uO1xufVxuXG5cbi8vID09PT09PT09PT0gVkFSSUFCTEVTID09PT09PT09PT0gLy9cblxuOnJvb3Qge1xuXG4gIC8vIC0tLS0tLS0tLS0gQ09MT1JTIC0tLS0tLS0tLS0gLy9cbiAgLypcbiAgICBVc2FnZTpcbiAgICAtIHJlZ3VsYXIgY29sb3JzOiBcImNvbG9yOiB2YXIoLS1odWIpO1wiXG4gICAgLSB0cmFuc3BhcmVudCBjb2xvcnM6IFwiY29sb3I6IGhzbGEodmFyKC0taHViLWhzbCksIDAuMyk7XCIgKG1pbmQgdGhlIFwiLWhzbFwiIHN1ZmZpeCBpbiB2YXJpYWJsZSlcbiAgKi9cblxuICAvLyBIVUJcbiAgLS1odWI6ICM4NDU2OWY7XG4gIC0taHViLWhzbDogMjc4LCAzMCUsIDQ4JTtcbiAgLS1odWItZGFya2VyOiBoc2woMjc4LCAzNCUsIDMxJSk7XG4gIC0taHViLWRhcmtlci1oc2w6IDI3OCwgMzQlLCAzMSU7XG4gIC0taHViLXRyYW5zcGFyZW50OiBoc2xhKDI3OCwgMzAlLCA0OCUsIDAuNSk7XG4gIC0tb3NzOiBoc2woMiwgNDglLCAzOSUpO1xuICAtLW9zcy1oc2w6IDIsIDQ4JSwgMzklO1xuICAtLW9zcy1kYXJrZXI6IGhzbCgyLCA1MiUsIDI1JSk7XG4gIC0tb3NzLWRhcmtlci1oc2w6IDIsIDUyJSwgMjUlO1xuXG4gIC0tZW50ZXJwcmlzZTogaHNsKDE2MiwgMjQlLCAzOCUpO1xuICAtLWVudGVycHJpc2UtaHNsOiAxNjIsIDI0JSwgMzglO1xuICAtLWVudGVycHJpc2UtZGFya2VyOiBoc2woMTYyLCAyNiUsIDI2JSk7XG4gIC0tZW50ZXJwcmlzZS1kYXJrZXItaHNsOiAxNjIsIDI2JSwgMjYlO1xuICAtLXZhdWx0OiBoc2woMjI5LCAyNSUsIDQ1JSk7XG4gIC0tdmF1bHQtaHNsOiAyMjksIDI1JSwgNDUlO1xuICAtLXZhdWx0LWRhcmtlcjogaHNsKDIzMCwgMjglLCAzMSUpO1xuICAtLXZhdWx0LWRhcmtlci1oc2w6IDIzMCwgMjglLCAzMSU7XG5cbiAgLS1zZWNvbmRhcnk6IGhzbCgwLCAzJSwgNDElKTtcbiAgLS1zZWNvbmRhcnktaHNsOiAwLCAzJSwgNDElO1xuICAtLXNlY29uZGFyeS1kYXJrZXI6IGhzbCgwLCAzJSwgNDglKTtcbiAgLS1zZWNvbmRhcnktZGFya2VyLWhzbDogMCwgMyUsIDQ4JTtcblxuICAtLXRleHQ6IGhzbCgwLCAzJSwgMTUlKTtcbiAgLS10ZXh0LWhzbDogMCwgMyUsIDE1JTtcbiAgLS10ZXh0LW11dGVkOiBoc2woMCwgMyUsIDQxJSk7XG4gIC0tdGV4dC1tdXRlZC1oc2w6IDAsIDMlLCA0MSU7XG4gIC0tdGV4dC1saWdodDogaHNsKDAsIDUlLCA2MyUpO1xuICAtLXRleHQtbGlnaHQtaHNsOiAwLCA1JSwgNjMlO1xuICAtLXRleHQtZGFya2VyOiBoc2woMCwgMyUsIDAlKTtcblxuICAtLWNhcmQ6IGhzbCgwLCAwJSwgMTAwJSk7XG4gIC0tY2FyZC1oc2w6IDAsIDAlLCAxMDAlO1xuICAtLWNhcmQtbXV0ZWQ6IGhzbCgwLCAwJSwgOTglKTtcbiAgLS1jYXJkLW11dGVkLWhzbDogMCwgMCUsIDk4JTtcbiAgLS1jYXJkLXRyYW5zcGFyZW50OiBoc2xhKDAsIDAlLCAxMDAlLCAwLjkxKTtcblxuICAtLWluZm86IGhzbCgyMDUsIDc0JSwgNTMlKTtcbiAgLS1pbmZvLWhzbDogMjA1LCA3NCUsIDUzJTtcbiAgLS1pbmZvLWRhcmtlcjogaHNsKDIwNSwgNzElLCA0MSUpO1xuICAtLWluZm8tZGFya2VyLWhzbDogMjA1LCA3MSUsIDQxJTtcbiAgLS1zdWNjZXNzOiBoc2woMTMxLCAzMSUsIDUyJSk7XG4gIC0tc3VjY2Vzcy1saWdodDogaHNsKDEzMSwgMTAwJSwgOTAlKTtcbiAgLS1zdWNjZXNzLWhzbDogMTMxLCAzMSUsIDUyJTtcbiAgLS1zdWNjZXNzLWRhcmtlcjogaHNsKDEzMCwgMzUlLCAzOSUpO1xuICAtLXN1Y2Nlc3MtZGFya2VyLWhzbDogMTMwLCAzNSUsIDM5JTtcbiAgLS13YXJuaW5nOiBoc2woNDcsIDg2JSwgNDclKTtcbiAgLS13YXJuaW5nLWhzbDogNDcsIDg2JSwgNDclO1xuICAtLWFsZXJ0OiBoc2woMiwgNTglLCA0OCUpO1xuICAtLWFsZXJ0LWRhcmtlcjogaHNsKDIsIDYzJSwgMzYlKTtcbiAgLS1hbGVydC1kYXJrZXItaHNsOiAyLCA2MyUsIDM2JTtcbiAgLS1hbGVydC1oc2w6IDIsIDU4JSwgNDglO1xuICAtLWdvbGQ6IGhzbCg1MSwgMTAwJSwgNDglKTtcbiAgLS1nb2xkLWRhcmtlcjogaHNsKDUxLCAxMDAlLCAzNiUpO1xuICAtLWdvbGQtZGFya2VyLWhzbDogNTEsIDEwMCUsIDM2JTtcbiAgLS1nb2xkLWhzbDogNTEsIDEwMCUsIDQ4JTtcblxuICAtLWJnOiBoc2woMCwgNSUsIDkzJSk7XG4gIC0tYmctaHNsOiAwLCA1JSwgOTMlO1xuICAtLWJnLW11dGVkOiBoc2woMCwgNCUsIDg5JSk7XG4gIC0tYmctbXV0ZWQtaHNsOiAwLCA0JSwgODklO1xuICAtLWJnLXdoaXRlOiBoc2woMCwgMCUsIDEwMCUpO1xuICAtLWJnLXdoaXRlLWhzbDogMCwgMCUsIDEwMCU7XG4gIC0tYmctYWN0aXZlOiBoc2xhKDAsIDAlLCAwJSwgMC4xKTtcblxuICAtLXVwcGVyLWdyYWRpZW50OiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsICNiMjU1YjQgNTguMzMlLCB2YXIoLS1vc3MpIDEwMCUpO1xuICAtLXVwcGVyLWdyYWRpZW50LW1vYmlsZTogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCAjYjI1NWI0IDEwMCUpO1xuXG4gIC0tYm9yZGVyLWdyYWRpZW50OiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIGhzbGEoMjc4LCAzMCUsIDQ4JSwgMSkgMCUsIHJnYigyNDEsIDQ4LCA0MSkgMTAwJSk7XG5cbiAgLS1kZXZpY2UtYWN0aXZlOiBoc2xhKDEzMSwgMzElLCA1MiUsIDEpO1xuICAtLWRldmljZS1pbmFjdGl2ZTogaHNsYSgwLCAzJSwgNDElLCAxKTtcbiAgLS1kZXZpY2UtaWRsZTogaHNsYSg0NywgODYlLCA0NyUsIDEpO1xuICAtLWRldmljZS1tb3Rpb246IGhzbGEoMiwgNTglLCA0OCUsIDEpO1xuXG4gIC0tbWFya2VyOiBoc2xhKDQ3LCA4NiUsIDQ3JSwgMSk7XG5cbiAgLS1saW5rOiB2YXIoLS1odWIpO1xuXG4gIC0tbWVkaWEtY29udHJvbHM6IGhzbGEoMCwgMCUsIDEwMCUsIDEpO1xuICAtLW1lZGlhLWNvbnRyb2xzLWJnOiBoc2xhKDAsIDAlLCAwJSwgMSk7XG4gIC0tbWVkaWEtY29udHJvbHMtYmctbGlnaHQ6IGhzbGEoMCwgMCUsIDAlLCAwLjcpO1xuICAtLW1lZGlhLWJhci1wcm9ncmVzczogaHNsYSgwLCAwJSwgMTAwJSwgMC41KTtcbiAgLS1tZWRpYS1iYXItaG92ZXI6IGhzbGEoMCwgMCUsIDEwMCUsIDAuOCk7XG4gIC0tbWVkaWEtYmFyLWRldGVjdGlvbjogaHNsYSgyNzgsIDMwJSwgNDglLCAxKTtcbiAgLS1tZWRpYS1iYXItZGV0ZWN0aW9uLWhpZ2hsaWdodDogaHNsYSg0NywgODYlLCA0NyUsIDEpO1xuXG4gIC8vIEdBTUUyUkVFTFxuICAuZ2FtZTJyZWVsIHtcbiAgICAtLWh1YjogaHNsKDQ5IDEwMCUgNTAlKTtcbiAgICAtLWh1Yi1oc2w6IDQ5IDEwMCUgNTAlO1xuICAgIC0taHViLWRhcmtlcjogaHNsKDQ5LCAxMDAlLCA0MCUpO1xuICAgIC0taHViLWRhcmtlci1oc2w6IDQ5LCAxMDAlLCA0MCU7XG4gICAgLS1vc3M6IGhzbCgyLCA0OCUsIDM5JSk7XG4gICAgLS1vc3MtaHNsOiAyLCA0OCUsIDM5JTtcbiAgICAtLW9zcy1kYXJrZXI6IGhzbCgyLCA1MiUsIDI1JSk7XG4gICAgLS1vc3MtZGFya2VyLWhzbDogMiwgNTIlLCAyNSU7XG5cbiAgICAtLXVwcGVyLWdyYWRpZW50OiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsIHZhcigtLWh1Yi1kYXJrZXIpIDEwMCUpO1xuICAgIC0tdXBwZXItZ3JhZGllbnQtbW9iaWxlOiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsIHZhcigtLWh1Yi1kYXJrZXIpIDEwMCUpO1xuICB9XG5cbiAgLndkYyB7XG4gICAgLS1odWI6IGhzbCgwIDAlIDUwJSk7XG4gICAgLS1odWItaHNsOiAwIDAlIDUwJTtcbiAgICAtLWh1Yi1kYXJrZXI6IGhzbCgwLCAwJSwgMCUpO1xuICAgIC0taHViLWRhcmtlci1oc2w6IDAsIDAlLCAwJTtcbiAgICAtLW9zczogaHNsKDIsIDQ4JSwgMzklKTtcbiAgICAtLW9zcy1oc2w6IDIsIDQ4JSwgMzklO1xuICAgIC0tb3NzLWRhcmtlcjogaHNsKDIsIDUyJSwgMjUlKTtcbiAgICAtLW9zcy1kYXJrZXItaHNsOiAyLCA1MiUsIDI1JTtcblxuICAgIC0tdXBwZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG4gICAgLS11cHBlci1ncmFkaWVudC1tb2JpbGU6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG4gIH1cblxuXG5cbiAgLy8gLS0tLS0tLS0tLSBVSSAtLS0tLS0tLS0tIC8vXG5cbiAgLS1yYWRpdXM6IDRweDtcblxuICAtLW1haW4tY29udGVudC1ndXR0ZXI6IDI0cHg7IC8vIG1hcmdpbnMgYmV0d2VlbiBtYWluIGNvbnRlbnQgYW5kIHNpZGViYXIvdmlld3BvcnRcbiAgQGluY2x1ZGUgYnJlYWsodCkge1xuICAgIC0tbWFpbi1jb250ZW50LWd1dHRlcjogMzZweDtcbiAgfVxuICBAaW5jbHVkZSBicmVhayh3KSB7XG4gICAgLS1tYWluLWNvbnRlbnQtZ3V0dGVyOiA0OHB4O1xuICB9XG5cbiAgLS1ncmlkLWNvbHVtbnM6IDFmcjtcblxufVxuXG4vLyA9PT09PT09PT09IERBUksgVEhFTUUgPT09PT09PT09PSAvL1xuXG5ib2R5LmRhcmstdGhlbWUge1xuICAtLXRleHQ6IGhzbCgwLCAwJSwgOTAlKTtcbiAgLS10ZXh0LWhzbDogMCwgMCUsIDkwJTtcbiAgLS10ZXh0LW11dGVkOiBoc2woMCwgMCUsIDcwJSk7XG4gIC0tdGV4dC1tdXRlZC1oc2w6IDAsIDAlLCA3MCU7XG4gIC0tdGV4dC1saWdodDogaHNsKDAsIDAlLCA1NSUpO1xuICAtLXRleHQtbGlnaHQtaHNsOiAwLCAwJSwgNTUlO1xuICAtLXRleHQtZGFya2VyOiBoc2woMCwgMCUsIDEwMCUpO1xuXG4gIC0tY2FyZDogaHNsKDAsIDAlLCAxOCUpO1xuICAtLWNhcmQtaHNsOiAwLCAwJSwgMTglO1xuICAtLWNhcmQtbXV0ZWQ6IGhzbCgwLCAwJSwgMTUlKTtcbiAgLS1jYXJkLW11dGVkLWhzbDogMCwgMCUsIDE1JTtcbiAgLS1jYXJkLXRyYW5zcGFyZW50OiBoc2xhKDAsIDAlLCAxOCUsIDAuOTEpO1xuXG4gIC0tYmc6IGhzbCgwLCAwJSwgMTAlKTtcbiAgLS1iZy1oc2w6IDAsIDAlLCAxMCU7XG4gIC0tYmctbXV0ZWQ6IGhzbCgwLCAwJSwgMjAlKTtcbiAgLS1iZy1tdXRlZC1oc2w6IDAsIDAlLCAyMCU7XG4gIC0tYmctd2hpdGU6IGhzbCgwLCAwJSwgMTUlKTtcbiAgLS1iZy13aGl0ZS1oc2w6IDAsIDAlLCAxNSU7XG4gIC0tYmctYWN0aXZlOiBoc2xhKDAsIDAlLCAxMDAlLCAwLjEpO1xuXG4gIC0tbGluazogaHNsKDAsIDAlLCAxMDAlKTtcbn1cblxuLy8gVGhlbWUgdHJhbnNpdGlvbiBmb3Igc21vb3RoIGRhcmsgbW9kZSBzd2l0Y2hpbmdcbmJvZHksIC5zaWRlYmFyLXBhbmVsLCAuYmxvY2ssIC5jYXJkLCBuYXYsIGhlYWRlciwgLm1hdC1jYXJkLCAubWF0LWRpYWxvZy1jb250YWluZXIge1xuICB0cmFuc2l0aW9uOiBiYWNrZ3JvdW5kLWNvbG9yIDAuM3MgZWFzZSwgY29sb3IgMC4zcyBlYXNlLCBib3JkZXItY29sb3IgMC4zcyBlYXNlO1xufVxuXG5cbi8vID09PT09PT09PT0gUExBQ0VIT0xERVJTID09PT09PT09PT0gLy9cbi8qXG4gIFVzYWdlOlxuICBAZXh0ZW5kICVib3gtc2hhZG93O1xuKi9cblxuJWNhcmQtaGVhZGVyLXNoYWRvdyB7XG4gIGJveC1zaGFkb3c6IDAgMXB4IDFweCByZ2JhKDAsIDAsIDAsIDAuMDcpO1xufVxuXG4lY2FyZC1mb290ZXItc2hhZG93IHtcbiAgYm94LXNoYWRvdzogMCAtMXB4IDFweCByZ2JhKDAsIDAsIDAsIDAuMDcpO1xufVxuXG4lYm94LXNoYWRvdyB7XG4gIGJveC1zaGFkb3c6IDBweCA0cHggNHB4IHJnYmEoMCwgMCwgMCwgMC4wMyk7XG59XG5cbiVib3gtc2hhZG93LWJpZ2dlciB7XG4gIGJveC1zaGFkb3c6IDBweCA0cHggMzRweCByZ2JhKDAsIDAsIDAsIDAuMDQpLCAwcHggM3B4IDRweCByZ2JhKDAsIDAsIDAsIDAuMSk7XG59XG5cbiVtb2RhbC1zaGFkb3cge1xuICBib3gtc2hhZG93OiAwcHggNHB4IDM0cHggcmdiYSgwLCAwLCAwLCAwLjI0KSwgMHB4IDNweCA0cHggcmdiYSgwLCAwLCAwLCAwLjIpO1xufVxuXG4ldGZ4IHtcbiAgdHJhbnNpdGlvbjogYWxsIDAuMXM7XG59XG5cbiV0ZXh0LWVsbGlwc2lzIHtcbiAgb3ZlcmZsb3c6IGhpZGRlbjtcbiAgdGV4dC1vdmVyZmxvdzogZWxsaXBzaXM7XG4gIHdoaXRlLXNwYWNlOiBub3dyYXA7XG59XG5cbi8vIE1peGluIGZvciBjb21tb24gZmxleCBzdHlsZXNcbkBtaXhpbiBmbGV4LXNwYWNlIHtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAganVzdGlmeS1jb250ZW50OiBzcGFjZS1iZXR3ZWVuO1xufVxuXG5AbWl4aW4gZmxleC1jZW50ZXIge1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbn1cblxuLy8gTWl4aW4gZm9yIGJ1dHRvbiBzdHlsZXNcbkBtaXhpbiBidXR0b24tc3R5bGVzKCRiZy1jb2xvciwgJGJvcmRlci1jb2xvcikge1xuICBwYWRkaW5nOiBzaXplKDAuMjUpIHNpemUoMSk7XG4gIGJveC1zaXppbmc6IGJvcmRlci1ib3g7XG4gIGJhY2tncm91bmQtY29sb3I6ICRiZy1jb2xvcjtcbiAgY29sb3I6IHZhcigtLWNhcmQpO1xuICBib3JkZXItcmFkaXVzOiB2YXIoLS1yYWRpdXMpO1xuICBib3JkZXItYm90dG9tOiAycHggc29saWQgJGJvcmRlci1jb2xvcjtcbiAgdHJhbnNpdGlvbjogYmFja2dyb3VuZC1jb2xvciAwLjNzO1xuICBjdXJzb3I6IHBvaW50ZXI7XG59XG5cbi8vIE1peGluIGZvciBpY29uIHN0eWxlc1xuQG1peGluIGljb24tc3R5bGVzIHtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG4gIGhlaWdodDogc2l6ZSgxKTtcbiAgd2lkdGg6IHNpemUoMSk7XG59XG5cbi8vIE1peGluIGZvciBob3ZlciBzdHlsZXNcbkBtaXhpbiBob3Zlci1zdHlsZXMoJGJnLWNvbG9yKSB7XG4gICY6aG92ZXIge1xuICAgIGJvcmRlcjogMDtcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiAkYmctY29sb3I7XG4gIH1cbn1cblxuQG1peGluIGVkaXQtYnV0dG9ue1xuICBjb2xvcjogdmFyKC0taHViKTtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG4gIFN2Z0ljb257XG4gICAgY3Vyc29yOiBwb2ludGVyO1xuICAgIGhlaWdodDogc2l6ZSgxLjI1KTtcbiAgICB3aWR0aDogc2l6ZSgxLjI1KTtcbiAgICAmOmhvdmVyLCAmLi0tYWN0aXZle1xuICAgICAgY29sb3I6IHZhcigtLWh1Yi1kYXJrZXIpO1xuICAgIH1cbiAgfVxufVxuIiwiLypcbiAgT3ZlcnJpZGUgU0FTUycgaGFuZGxpbmcgb2YgSFNMKGEpIGNvbG9yIGZ1bmN0aW9ucywgZG9uJ3QgdG91Y2ggaXQgYW5kIGxldCBDU1MgaGFuZGxlIGl0IGl0c2VsZi5cbiAgVGhpcyB3aWxsIGVuYWJsZSB0aGUgdHJpY2sgd2l0aCB2YXJpYWJsZSBhbHBoYSBjaGFubmVscyBmb3IgQ1NTIGNvbG9yIHZhcmlhYmxlcyAoc2VlIGJlbG93KS5cbiovXG4vKlxuICBGdW5jdGlvbiBmb3IgZGVmaW5pbmcgKG5vdCBvbmx5KSB2ZXJ0aWNhbCByaHl0aG0gYnkgbXVsdGlwbGllcyBvZiAxMnB4XG4gICAgRXhhbXBsZXM6XG4gICAgd2lkdGg6IHNpemUoMik7IChlcXVhbHMgdG8gXCJ3aWR0aDogMjRweDtcIilcbiAgICBsaW5lLWhlaWdodDogc2l6ZSgzKTsgKGVxdWFscyB0byBcImxpbmUtaGVpZ2h0OiAzNnB4O1wiKVxuKi9cbi8qXG4gIFJlc3BvbnNpdml0eSBtaXhpbiBmb3IgY3VzdG9tIG1pbi13aWR0aCBzdHlsZXNcbiAgICBFeGFtcGxlczpcbiAgICBAaW5jbHVkZSBicmVhay1mcm9tKDQ1MHB4KSB7IC4uLiB9XG4qL1xuLypcbiAgU2hhcmVkIGxvYWRpbmcgc2hpbW1lci5cbiAgS2VlcCBzaXplL3JhZGl1cy9iYWNrZ3JvdW5kLWNvbG9yIGluIGNvbXBvbmVudHMgc28gdGhleSBjYW4gb3ZlcnJpZGUgcGVyLXVzZS5cbiovXG46cm9vdCB7XG4gIC8qXG4gICAgVXNhZ2U6XG4gICAgLSByZWd1bGFyIGNvbG9yczogXCJjb2xvcjogdmFyKC0taHViKTtcIlxuICAgIC0gdHJhbnNwYXJlbnQgY29sb3JzOiBcImNvbG9yOiBoc2xhKHZhcigtLWh1Yi1oc2wpLCAwLjMpO1wiIChtaW5kIHRoZSBcIi1oc2xcIiBzdWZmaXggaW4gdmFyaWFibGUpXG4gICovXG4gIC0taHViOiAjODQ1NjlmO1xuICAtLWh1Yi1oc2w6IDI3OCwgMzAlLCA0OCU7XG4gIC0taHViLWRhcmtlcjogaHNsKDI3OCwgMzQlLCAzMSUpO1xuICAtLWh1Yi1kYXJrZXItaHNsOiAyNzgsIDM0JSwgMzElO1xuICAtLWh1Yi10cmFuc3BhcmVudDogaHNsYSgyNzgsIDMwJSwgNDglLCAwLjUpO1xuICAtLW9zczogaHNsKDIsIDQ4JSwgMzklKTtcbiAgLS1vc3MtaHNsOiAyLCA0OCUsIDM5JTtcbiAgLS1vc3MtZGFya2VyOiBoc2woMiwgNTIlLCAyNSUpO1xuICAtLW9zcy1kYXJrZXItaHNsOiAyLCA1MiUsIDI1JTtcbiAgLS1lbnRlcnByaXNlOiBoc2woMTYyLCAyNCUsIDM4JSk7XG4gIC0tZW50ZXJwcmlzZS1oc2w6IDE2MiwgMjQlLCAzOCU7XG4gIC0tZW50ZXJwcmlzZS1kYXJrZXI6IGhzbCgxNjIsIDI2JSwgMjYlKTtcbiAgLS1lbnRlcnByaXNlLWRhcmtlci1oc2w6IDE2MiwgMjYlLCAyNiU7XG4gIC0tdmF1bHQ6IGhzbCgyMjksIDI1JSwgNDUlKTtcbiAgLS12YXVsdC1oc2w6IDIyOSwgMjUlLCA0NSU7XG4gIC0tdmF1bHQtZGFya2VyOiBoc2woMjMwLCAyOCUsIDMxJSk7XG4gIC0tdmF1bHQtZGFya2VyLWhzbDogMjMwLCAyOCUsIDMxJTtcbiAgLS1zZWNvbmRhcnk6IGhzbCgwLCAzJSwgNDElKTtcbiAgLS1zZWNvbmRhcnktaHNsOiAwLCAzJSwgNDElO1xuICAtLXNlY29uZGFyeS1kYXJrZXI6IGhzbCgwLCAzJSwgNDglKTtcbiAgLS1zZWNvbmRhcnktZGFya2VyLWhzbDogMCwgMyUsIDQ4JTtcbiAgLS10ZXh0OiBoc2woMCwgMyUsIDE1JSk7XG4gIC0tdGV4dC1oc2w6IDAsIDMlLCAxNSU7XG4gIC0tdGV4dC1tdXRlZDogaHNsKDAsIDMlLCA0MSUpO1xuICAtLXRleHQtbXV0ZWQtaHNsOiAwLCAzJSwgNDElO1xuICAtLXRleHQtbGlnaHQ6IGhzbCgwLCA1JSwgNjMlKTtcbiAgLS10ZXh0LWxpZ2h0LWhzbDogMCwgNSUsIDYzJTtcbiAgLS10ZXh0LWRhcmtlcjogaHNsKDAsIDMlLCAwJSk7XG4gIC0tY2FyZDogaHNsKDAsIDAlLCAxMDAlKTtcbiAgLS1jYXJkLWhzbDogMCwgMCUsIDEwMCU7XG4gIC0tY2FyZC1tdXRlZDogaHNsKDAsIDAlLCA5OCUpO1xuICAtLWNhcmQtbXV0ZWQtaHNsOiAwLCAwJSwgOTglO1xuICAtLWNhcmQtdHJhbnNwYXJlbnQ6IGhzbGEoMCwgMCUsIDEwMCUsIDAuOTEpO1xuICAtLWluZm86IGhzbCgyMDUsIDc0JSwgNTMlKTtcbiAgLS1pbmZvLWhzbDogMjA1LCA3NCUsIDUzJTtcbiAgLS1pbmZvLWRhcmtlcjogaHNsKDIwNSwgNzElLCA0MSUpO1xuICAtLWluZm8tZGFya2VyLWhzbDogMjA1LCA3MSUsIDQxJTtcbiAgLS1zdWNjZXNzOiBoc2woMTMxLCAzMSUsIDUyJSk7XG4gIC0tc3VjY2Vzcy1saWdodDogaHNsKDEzMSwgMTAwJSwgOTAlKTtcbiAgLS1zdWNjZXNzLWhzbDogMTMxLCAzMSUsIDUyJTtcbiAgLS1zdWNjZXNzLWRhcmtlcjogaHNsKDEzMCwgMzUlLCAzOSUpO1xuICAtLXN1Y2Nlc3MtZGFya2VyLWhzbDogMTMwLCAzNSUsIDM5JTtcbiAgLS13YXJuaW5nOiBoc2woNDcsIDg2JSwgNDclKTtcbiAgLS13YXJuaW5nLWhzbDogNDcsIDg2JSwgNDclO1xuICAtLWFsZXJ0OiBoc2woMiwgNTglLCA0OCUpO1xuICAtLWFsZXJ0LWRhcmtlcjogaHNsKDIsIDYzJSwgMzYlKTtcbiAgLS1hbGVydC1kYXJrZXItaHNsOiAyLCA2MyUsIDM2JTtcbiAgLS1hbGVydC1oc2w6IDIsIDU4JSwgNDglO1xuICAtLWdvbGQ6IGhzbCg1MSwgMTAwJSwgNDglKTtcbiAgLS1nb2xkLWRhcmtlcjogaHNsKDUxLCAxMDAlLCAzNiUpO1xuICAtLWdvbGQtZGFya2VyLWhzbDogNTEsIDEwMCUsIDM2JTtcbiAgLS1nb2xkLWhzbDogNTEsIDEwMCUsIDQ4JTtcbiAgLS1iZzogaHNsKDAsIDUlLCA5MyUpO1xuICAtLWJnLWhzbDogMCwgNSUsIDkzJTtcbiAgLS1iZy1tdXRlZDogaHNsKDAsIDQlLCA4OSUpO1xuICAtLWJnLW11dGVkLWhzbDogMCwgNCUsIDg5JTtcbiAgLS1iZy13aGl0ZTogaHNsKDAsIDAlLCAxMDAlKTtcbiAgLS1iZy13aGl0ZS1oc2w6IDAsIDAlLCAxMDAlO1xuICAtLWJnLWFjdGl2ZTogaHNsYSgwLCAwJSwgMCUsIDAuMSk7XG4gIC0tdXBwZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgI2IyNTViNCA1OC4zMyUsIHZhcigtLW9zcykgMTAwJSk7XG4gIC0tdXBwZXItZ3JhZGllbnQtbW9iaWxlOiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsICNiMjU1YjQgMTAwJSk7XG4gIC0tYm9yZGVyLWdyYWRpZW50OiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIGhzbGEoMjc4LCAzMCUsIDQ4JSwgMSkgMCUsIHJnYigyNDEsIDQ4LCA0MSkgMTAwJSk7XG4gIC0tZGV2aWNlLWFjdGl2ZTogaHNsYSgxMzEsIDMxJSwgNTIlLCAxKTtcbiAgLS1kZXZpY2UtaW5hY3RpdmU6IGhzbGEoMCwgMyUsIDQxJSwgMSk7XG4gIC0tZGV2aWNlLWlkbGU6IGhzbGEoNDcsIDg2JSwgNDclLCAxKTtcbiAgLS1kZXZpY2UtbW90aW9uOiBoc2xhKDIsIDU4JSwgNDglLCAxKTtcbiAgLS1tYXJrZXI6IGhzbGEoNDcsIDg2JSwgNDclLCAxKTtcbiAgLS1saW5rOiB2YXIoLS1odWIpO1xuICAtLW1lZGlhLWNvbnRyb2xzOiBoc2xhKDAsIDAlLCAxMDAlLCAxKTtcbiAgLS1tZWRpYS1jb250cm9scy1iZzogaHNsYSgwLCAwJSwgMCUsIDEpO1xuICAtLW1lZGlhLWNvbnRyb2xzLWJnLWxpZ2h0OiBoc2xhKDAsIDAlLCAwJSwgMC43KTtcbiAgLS1tZWRpYS1iYXItcHJvZ3Jlc3M6IGhzbGEoMCwgMCUsIDEwMCUsIDAuNSk7XG4gIC0tbWVkaWEtYmFyLWhvdmVyOiBoc2xhKDAsIDAlLCAxMDAlLCAwLjgpO1xuICAtLW1lZGlhLWJhci1kZXRlY3Rpb246IGhzbGEoMjc4LCAzMCUsIDQ4JSwgMSk7XG4gIC0tbWVkaWEtYmFyLWRldGVjdGlvbi1oaWdobGlnaHQ6IGhzbGEoNDcsIDg2JSwgNDclLCAxKTtcbiAgLS1yYWRpdXM6IDRweDtcbiAgLS1tYWluLWNvbnRlbnQtZ3V0dGVyOiAyNHB4O1xuICAtLWdyaWQtY29sdW1uczogMWZyO1xufVxuOnJvb3QgLmdhbWUycmVlbCB7XG4gIC0taHViOiBoc2woNDkgMTAwJSA1MCUpO1xuICAtLWh1Yi1oc2w6IDQ5IDEwMCUgNTAlO1xuICAtLWh1Yi1kYXJrZXI6IGhzbCg0OSwgMTAwJSwgNDAlKTtcbiAgLS1odWItZGFya2VyLWhzbDogNDksIDEwMCUsIDQwJTtcbiAgLS1vc3M6IGhzbCgyLCA0OCUsIDM5JSk7XG4gIC0tb3NzLWhzbDogMiwgNDglLCAzOSU7XG4gIC0tb3NzLWRhcmtlcjogaHNsKDIsIDUyJSwgMjUlKTtcbiAgLS1vc3MtZGFya2VyLWhzbDogMiwgNTIlLCAyNSU7XG4gIC0tdXBwZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG4gIC0tdXBwZXItZ3JhZGllbnQtbW9iaWxlOiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsIHZhcigtLWh1Yi1kYXJrZXIpIDEwMCUpO1xufVxuOnJvb3QgLndkYyB7XG4gIC0taHViOiBoc2woMCAwJSA1MCUpO1xuICAtLWh1Yi1oc2w6IDAgMCUgNTAlO1xuICAtLWh1Yi1kYXJrZXI6IGhzbCgwLCAwJSwgMCUpO1xuICAtLWh1Yi1kYXJrZXItaHNsOiAwLCAwJSwgMCU7XG4gIC0tb3NzOiBoc2woMiwgNDglLCAzOSUpO1xuICAtLW9zcy1oc2w6IDIsIDQ4JSwgMzklO1xuICAtLW9zcy1kYXJrZXI6IGhzbCgyLCA1MiUsIDI1JSk7XG4gIC0tb3NzLWRhcmtlci1oc2w6IDIsIDUyJSwgMjUlO1xuICAtLXVwcGVyLWdyYWRpZW50OiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsIHZhcigtLWh1Yi1kYXJrZXIpIDEwMCUpO1xuICAtLXVwcGVyLWdyYWRpZW50LW1vYmlsZTogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCB2YXIoLS1odWItZGFya2VyKSAxMDAlKTtcbn1cbkBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogNzY5cHgpIHtcbiAgOnJvb3Qge1xuICAgIC0tbWFpbi1jb250ZW50LWd1dHRlcjogMzZweDtcbiAgfVxufVxuQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAxMjE2cHgpIHtcbiAgOnJvb3Qge1xuICAgIC0tbWFpbi1jb250ZW50LWd1dHRlcjogNDhweDtcbiAgfVxufVxuXG5ib2R5LmRhcmstdGhlbWUge1xuICAtLXRleHQ6IGhzbCgwLCAwJSwgOTAlKTtcbiAgLS10ZXh0LWhzbDogMCwgMCUsIDkwJTtcbiAgLS10ZXh0LW11dGVkOiBoc2woMCwgMCUsIDcwJSk7XG4gIC0tdGV4dC1tdXRlZC1oc2w6IDAsIDAlLCA3MCU7XG4gIC0tdGV4dC1saWdodDogaHNsKDAsIDAlLCA1NSUpO1xuICAtLXRleHQtbGlnaHQtaHNsOiAwLCAwJSwgNTUlO1xuICAtLXRleHQtZGFya2VyOiBoc2woMCwgMCUsIDEwMCUpO1xuICAtLWNhcmQ6IGhzbCgwLCAwJSwgMTglKTtcbiAgLS1jYXJkLWhzbDogMCwgMCUsIDE4JTtcbiAgLS1jYXJkLW11dGVkOiBoc2woMCwgMCUsIDE1JSk7XG4gIC0tY2FyZC1tdXRlZC1oc2w6IDAsIDAlLCAxNSU7XG4gIC0tY2FyZC10cmFuc3BhcmVudDogaHNsYSgwLCAwJSwgMTglLCAwLjkxKTtcbiAgLS1iZzogaHNsKDAsIDAlLCAxMCUpO1xuICAtLWJnLWhzbDogMCwgMCUsIDEwJTtcbiAgLS1iZy1tdXRlZDogaHNsKDAsIDAlLCAyMCUpO1xuICAtLWJnLW11dGVkLWhzbDogMCwgMCUsIDIwJTtcbiAgLS1iZy13aGl0ZTogaHNsKDAsIDAlLCAxNSUpO1xuICAtLWJnLXdoaXRlLWhzbDogMCwgMCUsIDE1JTtcbiAgLS1iZy1hY3RpdmU6IGhzbGEoMCwgMCUsIDEwMCUsIDAuMSk7XG4gIC0tbGluazogaHNsKDAsIDAlLCAxMDAlKTtcbn1cblxuYm9keSwgLnNpZGViYXItcGFuZWwsIC5ibG9jaywgLmNhcmQsIG5hdiwgaGVhZGVyLCAubWF0LWNhcmQsIC5tYXQtZGlhbG9nLWNvbnRhaW5lciB7XG4gIHRyYW5zaXRpb246IGJhY2tncm91bmQtY29sb3IgMC4zcyBlYXNlLCBjb2xvciAwLjNzIGVhc2UsIGJvcmRlci1jb2xvciAwLjNzIGVhc2U7XG59XG5cbi8qXG4gIFVzYWdlOlxuICBAZXh0ZW5kICVib3gtc2hhZG93O1xuKi9cbi5hZGQtZGV2aWNlIGEge1xuICB0ZXh0LWRlY29yYXRpb246IHVuZGVybGluZTtcbiAgY29sb3I6IHZhcigtLWh1Yik7XG59XG4uYWRkLWRldmljZSBhOmZvY3VzLCAuYWRkLWRldmljZSBhOmhvdmVyIHtcbiAgdGV4dC1kZWNvcmF0aW9uOiBub25lO1xufVxuLmFkZC1kZXZpY2UgLm1hdC10YWItZ3JvdXAge1xuICBtYXJnaW46IDI0cHggLTI0cHggMTJweDtcbiAgZm9udC1mYW1pbHk6IGluaGVyaXQ7XG59XG5AbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6IDc2OXB4KSB7XG4gIC5hZGQtZGV2aWNlIC5tYXQtdGFiLWdyb3VwIHtcbiAgICBtYXJnaW46IDM2cHggLTM2cHggMTJweDtcbiAgfVxufVxuLmFkZC1kZXZpY2UgLnRhYi1jb250ZW50IHtcbiAgcGFkZGluZzogMTJweCAyNHB4IDA7XG59XG5AbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6IDc2OXB4KSB7XG4gIC5hZGQtZGV2aWNlIC50YWItY29udGVudCB7XG4gICAgcGFkZGluZzogMzZweCAzNnB4IDA7XG4gIH1cbn1cbi5hZGQtZGV2aWNlIC50YWItY29udGVudCBwIHtcbiAgbWFyZ2luOiAwIDAgMzZweDtcbn1cbi5hZGQtZGV2aWNlIC50YWItY29udGVudCB1bCB7XG4gIGxpc3Qtc3R5bGU6IG5vbmU7XG4gIHBhZGRpbmc6IDA7XG4gIG1hcmdpbjogMDtcbn1cbi5hZGQtZGV2aWNlIC50YWItY29udGVudCB1bCBsaSB7XG4gIG1hcmdpbi10b3A6IDI0cHg7XG4gIGZvbnQtc2l6ZTogMTNweDtcbiAgY29sb3I6IHZhcigtLXRleHQpO1xuICBkaXNwbGF5OiBmbGV4O1xufVxuQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiA3NjlweCkge1xuICAuYWRkLWRldmljZSAudGFiLWNvbnRlbnQgdWwgbGkge1xuICAgIG1hcmdpbi10b3A6IDEycHg7XG4gICAgZm9udC1zaXplOiAxNXB4O1xuICAgIGxpbmUtaGVpZ2h0OiAyNHB4O1xuICB9XG59XG4uYWRkLWRldmljZSAudGFiLWNvbnRlbnQgLnN0ZXAge1xuICBmbGV4OiAwIDAgMjRweDtcbiAgZGlzcGxheTogYmxvY2s7XG4gIHdpZHRoOiAyNHB4O1xuICBoZWlnaHQ6IDI0cHg7XG4gIGJhY2tncm91bmQ6IHZhcigtLWNhcmQpO1xuICBib3JkZXI6IDFweCBzb2xpZCB2YXIoLS1iZy1tdXRlZCk7XG4gIGNvbG9yOiB2YXIoLS1odWIpO1xuICB0ZXh0LWFsaWduOiBjZW50ZXI7XG4gIGJvcmRlci1yYWRpdXM6IDUwJTtcbiAgbWFyZ2luLXJpZ2h0OiAxMnB4O1xuICBsaW5lLWhlaWdodDogMjRweDtcbiAgZm9udC13ZWlnaHQ6IDYwMDtcbn0iLCJAaW1wb3J0IFwiLi4vLi4vLi4vLi4vLi4vc2Nzcy9fYXBwLnZhcmlhYmxlcy5zY3NzXCI7XG5cbi5hZGQtZGV2aWNlIHtcblxuICBhIHtcbiAgICB0ZXh0LWRlY29yYXRpb246IHVuZGVybGluZTtcbiAgICBjb2xvcjogdmFyKC0taHViKTtcbiAgICAmOmZvY3VzLCAmOmhvdmVyIHsgdGV4dC1kZWNvcmF0aW9uOiBub25lOyB9XG4gIH1cblxuICAubWF0LXRhYi1ncm91cCB7XG4gICAgbWFyZ2luOiBzaXplKDIpIHNpemUoLTIpIHNpemUoMSk7XG4gICAgZm9udC1mYW1pbHk6IGluaGVyaXQ7XG4gICAgQGluY2x1ZGUgYnJlYWsodCkgeyBtYXJnaW46IHNpemUoMykgc2l6ZSgtMykgc2l6ZSgxKTsgfVxuICB9XG5cbiAgLnRhYi1jb250ZW50IHtcbiAgICBwYWRkaW5nOiBzaXplKDEpIHNpemUoMikgMDtcbiAgICBAaW5jbHVkZSBicmVhayh0KSB7IHBhZGRpbmc6IHNpemUoMykgc2l6ZSgzKSAwOyB9XG4gICAgcCB7XG4gICAgICBtYXJnaW46IDAgMCBzaXplKDMpO1xuICAgIH1cbiAgICB1bCB7XG4gICAgICBsaXN0LXN0eWxlOiBub25lO1xuICAgICAgcGFkZGluZzogMDtcbiAgICAgIG1hcmdpbjogMDtcbiAgICAgIGxpIHtcbiAgICAgICAgbWFyZ2luLXRvcDogc2l6ZSgyKTtcbiAgICAgICAgZm9udC1zaXplOiAxM3B4O1xuICAgICAgICBjb2xvcjogdmFyKC0tdGV4dCk7XG4gICAgICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgICAgIEBpbmNsdWRlIGJyZWFrKHQpIHtcbiAgICAgICAgICBtYXJnaW4tdG9wOiBzaXplKDEpO1xuICAgICAgICAgIGZvbnQtc2l6ZTogMTVweDtcbiAgICAgICAgICBsaW5lLWhlaWdodDogc2l6ZSgyKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgICAuc3RlcCB7XG4gICAgICBmbGV4OiAwIDAgc2l6ZSgyKTtcbiAgICAgIGRpc3BsYXk6IGJsb2NrO1xuICAgICAgd2lkdGg6IHNpemUoMik7XG4gICAgICBoZWlnaHQ6IHNpemUoMik7XG4gICAgICBiYWNrZ3JvdW5kOiB2YXIoLS1jYXJkKTtcbiAgICAgIGJvcmRlcjogMXB4IHNvbGlkIHZhcigtLWJnLW11dGVkKTtcbiAgICAgIGNvbG9yOiB2YXIoLS1odWIpO1xuICAgICAgdGV4dC1hbGlnbjogY2VudGVyO1xuICAgICAgYm9yZGVyLXJhZGl1czogNTAlO1xuICAgICAgbWFyZ2luLXJpZ2h0OiBzaXplKDEpO1xuICAgICAgbGluZS1oZWlnaHQ6IHNpemUoMik7XG4gICAgICBmb250LXdlaWdodDogNjAwO1xuICAgIH1cbiAgfVxufVxuIl19 */");

/***/ }),

/***/ "./src/app/home/devices/blocks/new/new.component.ts":
/*!**********************************************************!*\
  !*** ./src/app/home/devices/blocks/new/new.component.ts ***!
  \**********************************************************/
/*! exports provided: NewComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "NewComponent", function() { return NewComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");


var NewComponent = /** @class */ (function () {
    function NewComponent() {
    }
    NewComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
            selector: 'NewComponent',
            template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! raw-loader!./new.component.html */ "./node_modules/raw-loader/dist/cjs.js!./src/app/home/devices/blocks/new/new.component.html")).default,
            styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! ./new.component.scss */ "./src/app/home/devices/blocks/new/new.component.scss")).default]
        }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:paramtypes", [])
    ], NewComponent);
    return NewComponent;
}());



/***/ }),

/***/ "./src/app/home/devices/devices.component.scss":
/*!*****************************************************!*\
  !*** ./src/app/home/devices/devices.component.scss ***!
  \*****************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("/*\n  Override SASS' handling of HSL(a) color functions, don't touch it and let CSS handle it itself.\n  This will enable the trick with variable alpha channels for CSS color variables (see below).\n*/\n/*\n  Function for defining (not only) vertical rhythm by multiplies of 12px\n    Examples:\n    width: size(2); (equals to \"width: 24px;\")\n    line-height: size(3); (equals to \"line-height: 36px;\")\n*/\n/*\n  Responsivity mixin for custom min-width styles\n    Examples:\n    @include break-from(450px) { ... }\n*/\n/*\n  Shared loading shimmer.\n  Keep size/radius/background-color in components so they can override per-use.\n*/\n:root {\n  /*\n    Usage:\n    - regular colors: \"color: var(--hub);\"\n    - transparent colors: \"color: hsla(var(--hub-hsl), 0.3);\" (mind the \"-hsl\" suffix in variable)\n  */\n  --hub: #84569f;\n  --hub-hsl: 278, 30%, 48%;\n  --hub-darker: hsl(278, 34%, 31%);\n  --hub-darker-hsl: 278, 34%, 31%;\n  --hub-transparent: hsla(278, 30%, 48%, 0.5);\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --enterprise: hsl(162, 24%, 38%);\n  --enterprise-hsl: 162, 24%, 38%;\n  --enterprise-darker: hsl(162, 26%, 26%);\n  --enterprise-darker-hsl: 162, 26%, 26%;\n  --vault: hsl(229, 25%, 45%);\n  --vault-hsl: 229, 25%, 45%;\n  --vault-darker: hsl(230, 28%, 31%);\n  --vault-darker-hsl: 230, 28%, 31%;\n  --secondary: hsl(0, 3%, 41%);\n  --secondary-hsl: 0, 3%, 41%;\n  --secondary-darker: hsl(0, 3%, 48%);\n  --secondary-darker-hsl: 0, 3%, 48%;\n  --text: hsl(0, 3%, 15%);\n  --text-hsl: 0, 3%, 15%;\n  --text-muted: hsl(0, 3%, 41%);\n  --text-muted-hsl: 0, 3%, 41%;\n  --text-light: hsl(0, 5%, 63%);\n  --text-light-hsl: 0, 5%, 63%;\n  --text-darker: hsl(0, 3%, 0%);\n  --card: hsl(0, 0%, 100%);\n  --card-hsl: 0, 0%, 100%;\n  --card-muted: hsl(0, 0%, 98%);\n  --card-muted-hsl: 0, 0%, 98%;\n  --card-transparent: hsla(0, 0%, 100%, 0.91);\n  --info: hsl(205, 74%, 53%);\n  --info-hsl: 205, 74%, 53%;\n  --info-darker: hsl(205, 71%, 41%);\n  --info-darker-hsl: 205, 71%, 41%;\n  --success: hsl(131, 31%, 52%);\n  --success-light: hsl(131, 100%, 90%);\n  --success-hsl: 131, 31%, 52%;\n  --success-darker: hsl(130, 35%, 39%);\n  --success-darker-hsl: 130, 35%, 39%;\n  --warning: hsl(47, 86%, 47%);\n  --warning-hsl: 47, 86%, 47%;\n  --alert: hsl(2, 58%, 48%);\n  --alert-darker: hsl(2, 63%, 36%);\n  --alert-darker-hsl: 2, 63%, 36%;\n  --alert-hsl: 2, 58%, 48%;\n  --gold: hsl(51, 100%, 48%);\n  --gold-darker: hsl(51, 100%, 36%);\n  --gold-darker-hsl: 51, 100%, 36%;\n  --gold-hsl: 51, 100%, 48%;\n  --bg: hsl(0, 5%, 93%);\n  --bg-hsl: 0, 5%, 93%;\n  --bg-muted: hsl(0, 4%, 89%);\n  --bg-muted-hsl: 0, 4%, 89%;\n  --bg-white: hsl(0, 0%, 100%);\n  --bg-white-hsl: 0, 0%, 100%;\n  --bg-active: hsla(0, 0%, 0%, 0.1);\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, #b255b4 58.33%, var(--oss) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, #b255b4 100%);\n  --border-gradient: linear-gradient(90deg, hsla(278, 30%, 48%, 1) 0%, rgb(241, 48, 41) 100%);\n  --device-active: hsla(131, 31%, 52%, 1);\n  --device-inactive: hsla(0, 3%, 41%, 1);\n  --device-idle: hsla(47, 86%, 47%, 1);\n  --device-motion: hsla(2, 58%, 48%, 1);\n  --marker: hsla(47, 86%, 47%, 1);\n  --link: var(--hub);\n  --media-controls: hsla(0, 0%, 100%, 1);\n  --media-controls-bg: hsla(0, 0%, 0%, 1);\n  --media-controls-bg-light: hsla(0, 0%, 0%, 0.7);\n  --media-bar-progress: hsla(0, 0%, 100%, 0.5);\n  --media-bar-hover: hsla(0, 0%, 100%, 0.8);\n  --media-bar-detection: hsla(278, 30%, 48%, 1);\n  --media-bar-detection-highlight: hsla(47, 86%, 47%, 1);\n  --radius: 4px;\n  --main-content-gutter: 24px;\n  --grid-columns: 1fr;\n}\n:root .game2reel {\n  --hub: hsl(49 100% 50%);\n  --hub-hsl: 49 100% 50%;\n  --hub-darker: hsl(49, 100%, 40%);\n  --hub-darker-hsl: 49, 100%, 40%;\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n}\n:root .wdc {\n  --hub: hsl(0 0% 50%);\n  --hub-hsl: 0 0% 50%;\n  --hub-darker: hsl(0, 0%, 0%);\n  --hub-darker-hsl: 0, 0%, 0%;\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n}\n@media only screen and (min-width: 769px) {\n  :root {\n    --main-content-gutter: 36px;\n  }\n}\n@media only screen and (min-width: 1216px) {\n  :root {\n    --main-content-gutter: 48px;\n  }\n}\nbody.dark-theme {\n  --text: hsl(0, 0%, 90%);\n  --text-hsl: 0, 0%, 90%;\n  --text-muted: hsl(0, 0%, 70%);\n  --text-muted-hsl: 0, 0%, 70%;\n  --text-light: hsl(0, 0%, 55%);\n  --text-light-hsl: 0, 0%, 55%;\n  --text-darker: hsl(0, 0%, 100%);\n  --card: hsl(0, 0%, 18%);\n  --card-hsl: 0, 0%, 18%;\n  --card-muted: hsl(0, 0%, 15%);\n  --card-muted-hsl: 0, 0%, 15%;\n  --card-transparent: hsla(0, 0%, 18%, 0.91);\n  --bg: hsl(0, 0%, 10%);\n  --bg-hsl: 0, 0%, 10%;\n  --bg-muted: hsl(0, 0%, 20%);\n  --bg-muted-hsl: 0, 0%, 20%;\n  --bg-white: hsl(0, 0%, 15%);\n  --bg-white-hsl: 0, 0%, 15%;\n  --bg-active: hsla(0, 0%, 100%, 0.1);\n  --link: hsl(0, 0%, 100%);\n}\nbody, .sidebar-panel, .block, .card, nav, header, .mat-card, .mat-dialog-container {\n  transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease;\n}\n/*\n  Usage:\n  @extend %box-shadow;\n*/\n/*\n.modal {\n  p {\n    font-size: 15px;\n    color: var(--text-muted);\n  }\n}\n*/\n.devices InfoBox {\n  display: grid;\n  margin: 0 0 25px 0;\n}\n.devices .placeholder {\n  margin: 24px 0 0 0;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi9hcHAva2VyYmVyb3Mubmcvc3JjL3Njc3MvX2FwcC52YXJpYWJsZXMuc2NzcyIsInNyYy9hcHAvaG9tZS9kZXZpY2VzL2RldmljZXMuY29tcG9uZW50LnNjc3MiLCIvYXBwL2tlcmJlcm9zLm5nL3NyYy9hcHAvaG9tZS9kZXZpY2VzL2RldmljZXMuY29tcG9uZW50LnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBR0E7OztDQUFBO0FBTUE7Ozs7O0NBQUE7QUE2Q0E7Ozs7Q0FBQTtBQVNBOzs7Q0FBQTtBQTJCQTtFQUdFOzs7O0dBQUE7RUFPQSxjQUFBO0VBQ0Esd0JBQUE7RUFDQSxnQ0FBQTtFQUNBLCtCQUFBO0VBQ0EsMkNBQUE7RUFDQSx1QkFBQTtFQUNBLHNCQUFBO0VBQ0EsOEJBQUE7RUFDQSw2QkFBQTtFQUVBLGdDQUFBO0VBQ0EsK0JBQUE7RUFDQSx1Q0FBQTtFQUNBLHNDQUFBO0VBQ0EsMkJBQUE7RUFDQSwwQkFBQTtFQUNBLGtDQUFBO0VBQ0EsaUNBQUE7RUFFQSw0QkFBQTtFQUNBLDJCQUFBO0VBQ0EsbUNBQUE7RUFDQSxrQ0FBQTtFQUVBLHVCQUFBO0VBQ0Esc0JBQUE7RUFDQSw2QkFBQTtFQUNBLDRCQUFBO0VBQ0EsNkJBQUE7RUFDQSw0QkFBQTtFQUNBLDZCQUFBO0VBRUEsd0JBQUE7RUFDQSx1QkFBQTtFQUNBLDZCQUFBO0VBQ0EsNEJBQUE7RUFDQSwyQ0FBQTtFQUVBLDBCQUFBO0VBQ0EseUJBQUE7RUFDQSxpQ0FBQTtFQUNBLGdDQUFBO0VBQ0EsNkJBQUE7RUFDQSxvQ0FBQTtFQUNBLDRCQUFBO0VBQ0Esb0NBQUE7RUFDQSxtQ0FBQTtFQUNBLDRCQUFBO0VBQ0EsMkJBQUE7RUFDQSx5QkFBQTtFQUNBLGdDQUFBO0VBQ0EsK0JBQUE7RUFDQSx3QkFBQTtFQUNBLDBCQUFBO0VBQ0EsaUNBQUE7RUFDQSxnQ0FBQTtFQUNBLHlCQUFBO0VBRUEscUJBQUE7RUFDQSxvQkFBQTtFQUNBLDJCQUFBO0VBQ0EsMEJBQUE7RUFDQSw0QkFBQTtFQUNBLDJCQUFBO0VBQ0EsaUNBQUE7RUFFQSx3RkFBQTtFQUNBLDRFQUFBO0VBRUEsMkZBQUE7RUFFQSx1Q0FBQTtFQUNBLHNDQUFBO0VBQ0Esb0NBQUE7RUFDQSxxQ0FBQTtFQUVBLCtCQUFBO0VBRUEsa0JBQUE7RUFFQSxzQ0FBQTtFQUNBLHVDQUFBO0VBQ0EsK0NBQUE7RUFDQSw0Q0FBQTtFQUNBLHlDQUFBO0VBQ0EsNkNBQUE7RUFDQSxzREFBQTtFQW1DQSxhQUFBO0VBRUEsMkJBQUE7RUFRQSxtQkFBQTtBQ2hJRjtBRHNGRTtFQUNFLHVCQUFBO0VBQ0Esc0JBQUE7RUFDQSxnQ0FBQTtFQUNBLCtCQUFBO0VBQ0EsdUJBQUE7RUFDQSxzQkFBQTtFQUNBLDhCQUFBO0VBQ0EsNkJBQUE7RUFFQSwrRUFBQTtFQUNBLHNGQUFBO0FDckZKO0FEd0ZFO0VBQ0Usb0JBQUE7RUFDQSxtQkFBQTtFQUNBLDRCQUFBO0VBQ0EsMkJBQUE7RUFDQSx1QkFBQTtFQUNBLHNCQUFBO0VBQ0EsOEJBQUE7RUFDQSw2QkFBQTtFQUVBLCtFQUFBO0VBQ0Esc0ZBQUE7QUN2Rko7QUQ1Rkk7RUF1REo7SUF1SUksMkJBQUE7RUM5RkY7QUFDRjtBRDNGSTtFQWlESjtJQTBJSSwyQkFBQTtFQzVGRjtBQUNGO0FEb0dBO0VBQ0UsdUJBQUE7RUFDQSxzQkFBQTtFQUNBLDZCQUFBO0VBQ0EsNEJBQUE7RUFDQSw2QkFBQTtFQUNBLDRCQUFBO0VBQ0EsK0JBQUE7RUFFQSx1QkFBQTtFQUNBLHNCQUFBO0VBQ0EsNkJBQUE7RUFDQSw0QkFBQTtFQUNBLDBDQUFBO0VBRUEscUJBQUE7RUFDQSxvQkFBQTtFQUNBLDJCQUFBO0VBQ0EsMEJBQUE7RUFDQSwyQkFBQTtFQUNBLDBCQUFBO0VBQ0EsbUNBQUE7RUFFQSx3QkFBQTtBQ3BHRjtBRHdHQTtFQUNFLCtFQUFBO0FDckdGO0FEMEdBOzs7Q0FBQTtBRTdRQTs7Ozs7OztDQUFBO0FBVUU7RUFDRSxhQUFBO0VBQ0Esa0JBQUE7QUR3S0o7QUNyS0U7RUFDRSxrQkFBQTtBRHVLSiIsImZpbGUiOiJzcmMvYXBwL2hvbWUvZGV2aWNlcy9kZXZpY2VzLmNvbXBvbmVudC5zY3NzIiwic291cmNlc0NvbnRlbnQiOlsiXG4vLyA9PT09PT09PT09IEZVTkNUSU9OUyAmIE1JWElOUyA9PT09PT09PT09IC8vXG5cbi8qXG4gIE92ZXJyaWRlIFNBU1MnIGhhbmRsaW5nIG9mIEhTTChhKSBjb2xvciBmdW5jdGlvbnMsIGRvbid0IHRvdWNoIGl0IGFuZCBsZXQgQ1NTIGhhbmRsZSBpdCBpdHNlbGYuXG4gIFRoaXMgd2lsbCBlbmFibGUgdGhlIHRyaWNrIHdpdGggdmFyaWFibGUgYWxwaGEgY2hhbm5lbHMgZm9yIENTUyBjb2xvciB2YXJpYWJsZXMgKHNlZSBiZWxvdykuXG4qL1xuQGZ1bmN0aW9uIGhzbGEoJGFyZ3MuLi4pIHsgQHJldHVybiAjeydoc2xhKCN7JGFyZ3N9KSd9OyB9XG5cbi8qXG4gIEZ1bmN0aW9uIGZvciBkZWZpbmluZyAobm90IG9ubHkpIHZlcnRpY2FsIHJoeXRobSBieSBtdWx0aXBsaWVzIG9mIDEycHhcbiAgICBFeGFtcGxlczpcbiAgICB3aWR0aDogc2l6ZSgyKTsgKGVxdWFscyB0byBcIndpZHRoOiAyNHB4O1wiKVxuICAgIGxpbmUtaGVpZ2h0OiBzaXplKDMpOyAoZXF1YWxzIHRvIFwibGluZS1oZWlnaHQ6IDM2cHg7XCIpXG4qL1xuQGZ1bmN0aW9uIHNpemUoJG11bHRpcGxpZXIpIHtcbiAgQHJldHVybiAkbXVsdGlwbGllciAqIDEycHg7XG59XG5cbi8vIEJ1bG1hIGJyZWFrcG9pbnRzXG4kZ2FwOiAzMnB4O1xuJG1vYmlsZTogNDgwcHg7XG4kdGFibGV0OiA3NjlweDtcbiRkZXNrdG9wOlx0OTYwcHggKyAoMiAqICRnYXApO1xuJHdpZGVzY3JlZW46XHQxMTUycHggKyAoMiAqICRnYXApO1xuJGZ1bGxoZDogMTM0NHB4ICsgKDIgKiAkZ2FwKTtcbiRzdXBlcndpZGU6IDE5MjBweCArICgyICogJGdhcCk7XG4kdWx0cmF3aWRlOiAyNDAwcHggKyAoMiAqICRnYXApO1xuXG4vLyBSZXNwb25zaXZlIG1peGluIChCdWxtYSdzKVxuQG1peGluIGJyZWFrKCRtZWRpYSkge1xuICBAaWYgJG1lZGlhID09IG0ge1xuICAgIEBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogJG1vYmlsZSkgeyBAY29udGVudDsgfVxuICB9XG4gIEBlbHNlIGlmICRtZWRpYSA9PSB0IHtcbiAgICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICR0YWJsZXQpIHsgQGNvbnRlbnQ7IH1cbiAgfVxuICBAZWxzZSBpZiAkbWVkaWEgPT0gZCB7XG4gICAgQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAkZGVza3RvcCkgeyBAY29udGVudDsgfVxuICB9XG4gIEBlbHNlIGlmICRtZWRpYSA9PSB3IHtcbiAgICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICR3aWRlc2NyZWVuKSB7IEBjb250ZW50OyB9XG4gIH1cbiAgQGVsc2UgaWYgJG1lZGlhID09IGYge1xuICAgIEBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogJGZ1bGxoZCkgeyBAY29udGVudDsgfVxuICB9XG4gIEBlbHNlIGlmICRtZWRpYSA9PSBzIHtcbiAgICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICRzdXBlcndpZGUpIHsgQGNvbnRlbnQ7IH1cbiAgfVxuICBAZWxzZSBpZiAkbWVkaWEgPT0gdSB7XG4gICAgQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAkdWx0cmF3aWRlKSB7IEBjb250ZW50OyB9XG4gIH1cbn1cblxuLypcbiAgUmVzcG9uc2l2aXR5IG1peGluIGZvciBjdXN0b20gbWluLXdpZHRoIHN0eWxlc1xuICAgIEV4YW1wbGVzOlxuICAgIEBpbmNsdWRlIGJyZWFrLWZyb20oNDUwcHgpIHsgLi4uIH1cbiovXG5AbWl4aW4gYnJlYWstZnJvbSgkc2l6ZSkge1xuICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICRzaXplKSB7IEBjb250ZW50OyB9XG59XG5cbi8qXG4gIFNoYXJlZCBsb2FkaW5nIHNoaW1tZXIuXG4gIEtlZXAgc2l6ZS9yYWRpdXMvYmFja2dyb3VuZC1jb2xvciBpbiBjb21wb25lbnRzIHNvIHRoZXkgY2FuIG92ZXJyaWRlIHBlci11c2UuXG4qL1xuQG1peGluIGxvYWRpbmctc2hpbW1lcihcbiAgJGR1cmF0aW9uOiAycyxcbiAgJHRpbWluZzogZWFzZS1pbi1vdXQsXG4gICRhbmdsZTogOTBkZWcsXG4gICRzdGFydDogaHNsYSh2YXIoLS1jYXJkLWhzbCksIDAuODIpLFxuICAkbWlkZGxlOiBoc2xhKHZhcigtLXRleHQtbGlnaHQtaHNsKSwgMC4xMiksXG4gICRlbmQ6IGhzbGEodmFyKC0tY2FyZC1oc2wpLCAwLjgyKSxcbiAgJGJhY2tncm91bmQtc2l6ZTogMjAwJSAxMDAlXG4pIHtcbiAgYmFja2dyb3VuZC1pbWFnZTogbGluZWFyLWdyYWRpZW50KFxuICAgICRhbmdsZSxcbiAgICAkc3RhcnQgMCUsXG4gICAgJG1pZGRsZSA1MCUsXG4gICAgJGVuZCAxMDAlXG4gICk7XG4gIGJhY2tncm91bmQtc2l6ZTogJGJhY2tncm91bmQtc2l6ZTtcbiAgYW5pbWF0aW9uOiBsb2FkaW5nLWFuaW1hdGlvbiAkZHVyYXRpb24gJHRpbWluZyBpbmZpbml0ZTtcbiAgd2lsbC1jaGFuZ2U6IGJhY2tncm91bmQtcG9zaXRpb247XG59XG5cblxuLy8gPT09PT09PT09PSBWQVJJQUJMRVMgPT09PT09PT09PSAvL1xuXG46cm9vdCB7XG5cbiAgLy8gLS0tLS0tLS0tLSBDT0xPUlMgLS0tLS0tLS0tLSAvL1xuICAvKlxuICAgIFVzYWdlOlxuICAgIC0gcmVndWxhciBjb2xvcnM6IFwiY29sb3I6IHZhcigtLWh1Yik7XCJcbiAgICAtIHRyYW5zcGFyZW50IGNvbG9yczogXCJjb2xvcjogaHNsYSh2YXIoLS1odWItaHNsKSwgMC4zKTtcIiAobWluZCB0aGUgXCItaHNsXCIgc3VmZml4IGluIHZhcmlhYmxlKVxuICAqL1xuXG4gIC8vIEhVQlxuICAtLWh1YjogIzg0NTY5ZjtcbiAgLS1odWItaHNsOiAyNzgsIDMwJSwgNDglO1xuICAtLWh1Yi1kYXJrZXI6IGhzbCgyNzgsIDM0JSwgMzElKTtcbiAgLS1odWItZGFya2VyLWhzbDogMjc4LCAzNCUsIDMxJTtcbiAgLS1odWItdHJhbnNwYXJlbnQ6IGhzbGEoMjc4LCAzMCUsIDQ4JSwgMC41KTtcbiAgLS1vc3M6IGhzbCgyLCA0OCUsIDM5JSk7XG4gIC0tb3NzLWhzbDogMiwgNDglLCAzOSU7XG4gIC0tb3NzLWRhcmtlcjogaHNsKDIsIDUyJSwgMjUlKTtcbiAgLS1vc3MtZGFya2VyLWhzbDogMiwgNTIlLCAyNSU7XG5cbiAgLS1lbnRlcnByaXNlOiBoc2woMTYyLCAyNCUsIDM4JSk7XG4gIC0tZW50ZXJwcmlzZS1oc2w6IDE2MiwgMjQlLCAzOCU7XG4gIC0tZW50ZXJwcmlzZS1kYXJrZXI6IGhzbCgxNjIsIDI2JSwgMjYlKTtcbiAgLS1lbnRlcnByaXNlLWRhcmtlci1oc2w6IDE2MiwgMjYlLCAyNiU7XG4gIC0tdmF1bHQ6IGhzbCgyMjksIDI1JSwgNDUlKTtcbiAgLS12YXVsdC1oc2w6IDIyOSwgMjUlLCA0NSU7XG4gIC0tdmF1bHQtZGFya2VyOiBoc2woMjMwLCAyOCUsIDMxJSk7XG4gIC0tdmF1bHQtZGFya2VyLWhzbDogMjMwLCAyOCUsIDMxJTtcblxuICAtLXNlY29uZGFyeTogaHNsKDAsIDMlLCA0MSUpO1xuICAtLXNlY29uZGFyeS1oc2w6IDAsIDMlLCA0MSU7XG4gIC0tc2Vjb25kYXJ5LWRhcmtlcjogaHNsKDAsIDMlLCA0OCUpO1xuICAtLXNlY29uZGFyeS1kYXJrZXItaHNsOiAwLCAzJSwgNDglO1xuXG4gIC0tdGV4dDogaHNsKDAsIDMlLCAxNSUpO1xuICAtLXRleHQtaHNsOiAwLCAzJSwgMTUlO1xuICAtLXRleHQtbXV0ZWQ6IGhzbCgwLCAzJSwgNDElKTtcbiAgLS10ZXh0LW11dGVkLWhzbDogMCwgMyUsIDQxJTtcbiAgLS10ZXh0LWxpZ2h0OiBoc2woMCwgNSUsIDYzJSk7XG4gIC0tdGV4dC1saWdodC1oc2w6IDAsIDUlLCA2MyU7XG4gIC0tdGV4dC1kYXJrZXI6IGhzbCgwLCAzJSwgMCUpO1xuXG4gIC0tY2FyZDogaHNsKDAsIDAlLCAxMDAlKTtcbiAgLS1jYXJkLWhzbDogMCwgMCUsIDEwMCU7XG4gIC0tY2FyZC1tdXRlZDogaHNsKDAsIDAlLCA5OCUpO1xuICAtLWNhcmQtbXV0ZWQtaHNsOiAwLCAwJSwgOTglO1xuICAtLWNhcmQtdHJhbnNwYXJlbnQ6IGhzbGEoMCwgMCUsIDEwMCUsIDAuOTEpO1xuXG4gIC0taW5mbzogaHNsKDIwNSwgNzQlLCA1MyUpO1xuICAtLWluZm8taHNsOiAyMDUsIDc0JSwgNTMlO1xuICAtLWluZm8tZGFya2VyOiBoc2woMjA1LCA3MSUsIDQxJSk7XG4gIC0taW5mby1kYXJrZXItaHNsOiAyMDUsIDcxJSwgNDElO1xuICAtLXN1Y2Nlc3M6IGhzbCgxMzEsIDMxJSwgNTIlKTtcbiAgLS1zdWNjZXNzLWxpZ2h0OiBoc2woMTMxLCAxMDAlLCA5MCUpO1xuICAtLXN1Y2Nlc3MtaHNsOiAxMzEsIDMxJSwgNTIlO1xuICAtLXN1Y2Nlc3MtZGFya2VyOiBoc2woMTMwLCAzNSUsIDM5JSk7XG4gIC0tc3VjY2Vzcy1kYXJrZXItaHNsOiAxMzAsIDM1JSwgMzklO1xuICAtLXdhcm5pbmc6IGhzbCg0NywgODYlLCA0NyUpO1xuICAtLXdhcm5pbmctaHNsOiA0NywgODYlLCA0NyU7XG4gIC0tYWxlcnQ6IGhzbCgyLCA1OCUsIDQ4JSk7XG4gIC0tYWxlcnQtZGFya2VyOiBoc2woMiwgNjMlLCAzNiUpO1xuICAtLWFsZXJ0LWRhcmtlci1oc2w6IDIsIDYzJSwgMzYlO1xuICAtLWFsZXJ0LWhzbDogMiwgNTglLCA0OCU7XG4gIC0tZ29sZDogaHNsKDUxLCAxMDAlLCA0OCUpO1xuICAtLWdvbGQtZGFya2VyOiBoc2woNTEsIDEwMCUsIDM2JSk7XG4gIC0tZ29sZC1kYXJrZXItaHNsOiA1MSwgMTAwJSwgMzYlO1xuICAtLWdvbGQtaHNsOiA1MSwgMTAwJSwgNDglO1xuXG4gIC0tYmc6IGhzbCgwLCA1JSwgOTMlKTtcbiAgLS1iZy1oc2w6IDAsIDUlLCA5MyU7XG4gIC0tYmctbXV0ZWQ6IGhzbCgwLCA0JSwgODklKTtcbiAgLS1iZy1tdXRlZC1oc2w6IDAsIDQlLCA4OSU7XG4gIC0tYmctd2hpdGU6IGhzbCgwLCAwJSwgMTAwJSk7XG4gIC0tYmctd2hpdGUtaHNsOiAwLCAwJSwgMTAwJTtcbiAgLS1iZy1hY3RpdmU6IGhzbGEoMCwgMCUsIDAlLCAwLjEpO1xuXG4gIC0tdXBwZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgI2IyNTViNCA1OC4zMyUsIHZhcigtLW9zcykgMTAwJSk7XG4gIC0tdXBwZXItZ3JhZGllbnQtbW9iaWxlOiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsICNiMjU1YjQgMTAwJSk7XG5cbiAgLS1ib3JkZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgaHNsYSgyNzgsIDMwJSwgNDglLCAxKSAwJSwgcmdiKDI0MSwgNDgsIDQxKSAxMDAlKTtcblxuICAtLWRldmljZS1hY3RpdmU6IGhzbGEoMTMxLCAzMSUsIDUyJSwgMSk7XG4gIC0tZGV2aWNlLWluYWN0aXZlOiBoc2xhKDAsIDMlLCA0MSUsIDEpO1xuICAtLWRldmljZS1pZGxlOiBoc2xhKDQ3LCA4NiUsIDQ3JSwgMSk7XG4gIC0tZGV2aWNlLW1vdGlvbjogaHNsYSgyLCA1OCUsIDQ4JSwgMSk7XG5cbiAgLS1tYXJrZXI6IGhzbGEoNDcsIDg2JSwgNDclLCAxKTtcblxuICAtLWxpbms6IHZhcigtLWh1Yik7XG5cbiAgLS1tZWRpYS1jb250cm9sczogaHNsYSgwLCAwJSwgMTAwJSwgMSk7XG4gIC0tbWVkaWEtY29udHJvbHMtYmc6IGhzbGEoMCwgMCUsIDAlLCAxKTtcbiAgLS1tZWRpYS1jb250cm9scy1iZy1saWdodDogaHNsYSgwLCAwJSwgMCUsIDAuNyk7XG4gIC0tbWVkaWEtYmFyLXByb2dyZXNzOiBoc2xhKDAsIDAlLCAxMDAlLCAwLjUpO1xuICAtLW1lZGlhLWJhci1ob3ZlcjogaHNsYSgwLCAwJSwgMTAwJSwgMC44KTtcbiAgLS1tZWRpYS1iYXItZGV0ZWN0aW9uOiBoc2xhKDI3OCwgMzAlLCA0OCUsIDEpO1xuICAtLW1lZGlhLWJhci1kZXRlY3Rpb24taGlnaGxpZ2h0OiBoc2xhKDQ3LCA4NiUsIDQ3JSwgMSk7XG5cbiAgLy8gR0FNRTJSRUVMXG4gIC5nYW1lMnJlZWwge1xuICAgIC0taHViOiBoc2woNDkgMTAwJSA1MCUpO1xuICAgIC0taHViLWhzbDogNDkgMTAwJSA1MCU7XG4gICAgLS1odWItZGFya2VyOiBoc2woNDksIDEwMCUsIDQwJSk7XG4gICAgLS1odWItZGFya2VyLWhzbDogNDksIDEwMCUsIDQwJTtcbiAgICAtLW9zczogaHNsKDIsIDQ4JSwgMzklKTtcbiAgICAtLW9zcy1oc2w6IDIsIDQ4JSwgMzklO1xuICAgIC0tb3NzLWRhcmtlcjogaHNsKDIsIDUyJSwgMjUlKTtcbiAgICAtLW9zcy1kYXJrZXItaHNsOiAyLCA1MiUsIDI1JTtcblxuICAgIC0tdXBwZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG4gICAgLS11cHBlci1ncmFkaWVudC1tb2JpbGU6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG4gIH1cblxuICAud2RjIHtcbiAgICAtLWh1YjogaHNsKDAgMCUgNTAlKTtcbiAgICAtLWh1Yi1oc2w6IDAgMCUgNTAlO1xuICAgIC0taHViLWRhcmtlcjogaHNsKDAsIDAlLCAwJSk7XG4gICAgLS1odWItZGFya2VyLWhzbDogMCwgMCUsIDAlO1xuICAgIC0tb3NzOiBoc2woMiwgNDglLCAzOSUpO1xuICAgIC0tb3NzLWhzbDogMiwgNDglLCAzOSU7XG4gICAgLS1vc3MtZGFya2VyOiBoc2woMiwgNTIlLCAyNSUpO1xuICAgIC0tb3NzLWRhcmtlci1oc2w6IDIsIDUyJSwgMjUlO1xuXG4gICAgLS11cHBlci1ncmFkaWVudDogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCB2YXIoLS1odWItZGFya2VyKSAxMDAlKTtcbiAgICAtLXVwcGVyLWdyYWRpZW50LW1vYmlsZTogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCB2YXIoLS1odWItZGFya2VyKSAxMDAlKTtcbiAgfVxuXG5cblxuICAvLyAtLS0tLS0tLS0tIFVJIC0tLS0tLS0tLS0gLy9cblxuICAtLXJhZGl1czogNHB4O1xuXG4gIC0tbWFpbi1jb250ZW50LWd1dHRlcjogMjRweDsgLy8gbWFyZ2lucyBiZXR3ZWVuIG1haW4gY29udGVudCBhbmQgc2lkZWJhci92aWV3cG9ydFxuICBAaW5jbHVkZSBicmVhayh0KSB7XG4gICAgLS1tYWluLWNvbnRlbnQtZ3V0dGVyOiAzNnB4O1xuICB9XG4gIEBpbmNsdWRlIGJyZWFrKHcpIHtcbiAgICAtLW1haW4tY29udGVudC1ndXR0ZXI6IDQ4cHg7XG4gIH1cblxuICAtLWdyaWQtY29sdW1uczogMWZyO1xuXG59XG5cbi8vID09PT09PT09PT0gREFSSyBUSEVNRSA9PT09PT09PT09IC8vXG5cbmJvZHkuZGFyay10aGVtZSB7XG4gIC0tdGV4dDogaHNsKDAsIDAlLCA5MCUpO1xuICAtLXRleHQtaHNsOiAwLCAwJSwgOTAlO1xuICAtLXRleHQtbXV0ZWQ6IGhzbCgwLCAwJSwgNzAlKTtcbiAgLS10ZXh0LW11dGVkLWhzbDogMCwgMCUsIDcwJTtcbiAgLS10ZXh0LWxpZ2h0OiBoc2woMCwgMCUsIDU1JSk7XG4gIC0tdGV4dC1saWdodC1oc2w6IDAsIDAlLCA1NSU7XG4gIC0tdGV4dC1kYXJrZXI6IGhzbCgwLCAwJSwgMTAwJSk7XG5cbiAgLS1jYXJkOiBoc2woMCwgMCUsIDE4JSk7XG4gIC0tY2FyZC1oc2w6IDAsIDAlLCAxOCU7XG4gIC0tY2FyZC1tdXRlZDogaHNsKDAsIDAlLCAxNSUpO1xuICAtLWNhcmQtbXV0ZWQtaHNsOiAwLCAwJSwgMTUlO1xuICAtLWNhcmQtdHJhbnNwYXJlbnQ6IGhzbGEoMCwgMCUsIDE4JSwgMC45MSk7XG5cbiAgLS1iZzogaHNsKDAsIDAlLCAxMCUpO1xuICAtLWJnLWhzbDogMCwgMCUsIDEwJTtcbiAgLS1iZy1tdXRlZDogaHNsKDAsIDAlLCAyMCUpO1xuICAtLWJnLW11dGVkLWhzbDogMCwgMCUsIDIwJTtcbiAgLS1iZy13aGl0ZTogaHNsKDAsIDAlLCAxNSUpO1xuICAtLWJnLXdoaXRlLWhzbDogMCwgMCUsIDE1JTtcbiAgLS1iZy1hY3RpdmU6IGhzbGEoMCwgMCUsIDEwMCUsIDAuMSk7XG5cbiAgLS1saW5rOiBoc2woMCwgMCUsIDEwMCUpO1xufVxuXG4vLyBUaGVtZSB0cmFuc2l0aW9uIGZvciBzbW9vdGggZGFyayBtb2RlIHN3aXRjaGluZ1xuYm9keSwgLnNpZGViYXItcGFuZWwsIC5ibG9jaywgLmNhcmQsIG5hdiwgaGVhZGVyLCAubWF0LWNhcmQsIC5tYXQtZGlhbG9nLWNvbnRhaW5lciB7XG4gIHRyYW5zaXRpb246IGJhY2tncm91bmQtY29sb3IgMC4zcyBlYXNlLCBjb2xvciAwLjNzIGVhc2UsIGJvcmRlci1jb2xvciAwLjNzIGVhc2U7XG59XG5cblxuLy8gPT09PT09PT09PSBQTEFDRUhPTERFUlMgPT09PT09PT09PSAvL1xuLypcbiAgVXNhZ2U6XG4gIEBleHRlbmQgJWJveC1zaGFkb3c7XG4qL1xuXG4lY2FyZC1oZWFkZXItc2hhZG93IHtcbiAgYm94LXNoYWRvdzogMCAxcHggMXB4IHJnYmEoMCwgMCwgMCwgMC4wNyk7XG59XG5cbiVjYXJkLWZvb3Rlci1zaGFkb3cge1xuICBib3gtc2hhZG93OiAwIC0xcHggMXB4IHJnYmEoMCwgMCwgMCwgMC4wNyk7XG59XG5cbiVib3gtc2hhZG93IHtcbiAgYm94LXNoYWRvdzogMHB4IDRweCA0cHggcmdiYSgwLCAwLCAwLCAwLjAzKTtcbn1cblxuJWJveC1zaGFkb3ctYmlnZ2VyIHtcbiAgYm94LXNoYWRvdzogMHB4IDRweCAzNHB4IHJnYmEoMCwgMCwgMCwgMC4wNCksIDBweCAzcHggNHB4IHJnYmEoMCwgMCwgMCwgMC4xKTtcbn1cblxuJW1vZGFsLXNoYWRvdyB7XG4gIGJveC1zaGFkb3c6IDBweCA0cHggMzRweCByZ2JhKDAsIDAsIDAsIDAuMjQpLCAwcHggM3B4IDRweCByZ2JhKDAsIDAsIDAsIDAuMik7XG59XG5cbiV0Zngge1xuICB0cmFuc2l0aW9uOiBhbGwgMC4xcztcbn1cblxuJXRleHQtZWxsaXBzaXMge1xuICBvdmVyZmxvdzogaGlkZGVuO1xuICB0ZXh0LW92ZXJmbG93OiBlbGxpcHNpcztcbiAgd2hpdGUtc3BhY2U6IG5vd3JhcDtcbn1cblxuLy8gTWl4aW4gZm9yIGNvbW1vbiBmbGV4IHN0eWxlc1xuQG1peGluIGZsZXgtc3BhY2Uge1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWJldHdlZW47XG59XG5cbkBtaXhpbiBmbGV4LWNlbnRlciB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGp1c3RpZnktY29udGVudDogY2VudGVyO1xufVxuXG4vLyBNaXhpbiBmb3IgYnV0dG9uIHN0eWxlc1xuQG1peGluIGJ1dHRvbi1zdHlsZXMoJGJnLWNvbG9yLCAkYm9yZGVyLWNvbG9yKSB7XG4gIHBhZGRpbmc6IHNpemUoMC4yNSkgc2l6ZSgxKTtcbiAgYm94LXNpemluZzogYm9yZGVyLWJveDtcbiAgYmFja2dyb3VuZC1jb2xvcjogJGJnLWNvbG9yO1xuICBjb2xvcjogdmFyKC0tY2FyZCk7XG4gIGJvcmRlci1yYWRpdXM6IHZhcigtLXJhZGl1cyk7XG4gIGJvcmRlci1ib3R0b206IDJweCBzb2xpZCAkYm9yZGVyLWNvbG9yO1xuICB0cmFuc2l0aW9uOiBiYWNrZ3JvdW5kLWNvbG9yIDAuM3M7XG4gIGN1cnNvcjogcG9pbnRlcjtcbn1cblxuLy8gTWl4aW4gZm9yIGljb24gc3R5bGVzXG5AbWl4aW4gaWNvbi1zdHlsZXMge1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgaGVpZ2h0OiBzaXplKDEpO1xuICB3aWR0aDogc2l6ZSgxKTtcbn1cblxuLy8gTWl4aW4gZm9yIGhvdmVyIHN0eWxlc1xuQG1peGluIGhvdmVyLXN0eWxlcygkYmctY29sb3IpIHtcbiAgJjpob3ZlciB7XG4gICAgYm9yZGVyOiAwO1xuICAgIGJhY2tncm91bmQtY29sb3I6ICRiZy1jb2xvcjtcbiAgfVxufVxuXG5AbWl4aW4gZWRpdC1idXR0b257XG4gIGNvbG9yOiB2YXIoLS1odWIpO1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgU3ZnSWNvbntcbiAgICBjdXJzb3I6IHBvaW50ZXI7XG4gICAgaGVpZ2h0OiBzaXplKDEuMjUpO1xuICAgIHdpZHRoOiBzaXplKDEuMjUpO1xuICAgICY6aG92ZXIsICYuLS1hY3RpdmV7XG4gICAgICBjb2xvcjogdmFyKC0taHViLWRhcmtlcik7XG4gICAgfVxuICB9XG59XG4iLCIvKlxuICBPdmVycmlkZSBTQVNTJyBoYW5kbGluZyBvZiBIU0woYSkgY29sb3IgZnVuY3Rpb25zLCBkb24ndCB0b3VjaCBpdCBhbmQgbGV0IENTUyBoYW5kbGUgaXQgaXRzZWxmLlxuICBUaGlzIHdpbGwgZW5hYmxlIHRoZSB0cmljayB3aXRoIHZhcmlhYmxlIGFscGhhIGNoYW5uZWxzIGZvciBDU1MgY29sb3IgdmFyaWFibGVzIChzZWUgYmVsb3cpLlxuKi9cbi8qXG4gIEZ1bmN0aW9uIGZvciBkZWZpbmluZyAobm90IG9ubHkpIHZlcnRpY2FsIHJoeXRobSBieSBtdWx0aXBsaWVzIG9mIDEycHhcbiAgICBFeGFtcGxlczpcbiAgICB3aWR0aDogc2l6ZSgyKTsgKGVxdWFscyB0byBcIndpZHRoOiAyNHB4O1wiKVxuICAgIGxpbmUtaGVpZ2h0OiBzaXplKDMpOyAoZXF1YWxzIHRvIFwibGluZS1oZWlnaHQ6IDM2cHg7XCIpXG4qL1xuLypcbiAgUmVzcG9uc2l2aXR5IG1peGluIGZvciBjdXN0b20gbWluLXdpZHRoIHN0eWxlc1xuICAgIEV4YW1wbGVzOlxuICAgIEBpbmNsdWRlIGJyZWFrLWZyb20oNDUwcHgpIHsgLi4uIH1cbiovXG4vKlxuICBTaGFyZWQgbG9hZGluZyBzaGltbWVyLlxuICBLZWVwIHNpemUvcmFkaXVzL2JhY2tncm91bmQtY29sb3IgaW4gY29tcG9uZW50cyBzbyB0aGV5IGNhbiBvdmVycmlkZSBwZXItdXNlLlxuKi9cbjpyb290IHtcbiAgLypcbiAgICBVc2FnZTpcbiAgICAtIHJlZ3VsYXIgY29sb3JzOiBcImNvbG9yOiB2YXIoLS1odWIpO1wiXG4gICAgLSB0cmFuc3BhcmVudCBjb2xvcnM6IFwiY29sb3I6IGhzbGEodmFyKC0taHViLWhzbCksIDAuMyk7XCIgKG1pbmQgdGhlIFwiLWhzbFwiIHN1ZmZpeCBpbiB2YXJpYWJsZSlcbiAgKi9cbiAgLS1odWI6ICM4NDU2OWY7XG4gIC0taHViLWhzbDogMjc4LCAzMCUsIDQ4JTtcbiAgLS1odWItZGFya2VyOiBoc2woMjc4LCAzNCUsIDMxJSk7XG4gIC0taHViLWRhcmtlci1oc2w6IDI3OCwgMzQlLCAzMSU7XG4gIC0taHViLXRyYW5zcGFyZW50OiBoc2xhKDI3OCwgMzAlLCA0OCUsIDAuNSk7XG4gIC0tb3NzOiBoc2woMiwgNDglLCAzOSUpO1xuICAtLW9zcy1oc2w6IDIsIDQ4JSwgMzklO1xuICAtLW9zcy1kYXJrZXI6IGhzbCgyLCA1MiUsIDI1JSk7XG4gIC0tb3NzLWRhcmtlci1oc2w6IDIsIDUyJSwgMjUlO1xuICAtLWVudGVycHJpc2U6IGhzbCgxNjIsIDI0JSwgMzglKTtcbiAgLS1lbnRlcnByaXNlLWhzbDogMTYyLCAyNCUsIDM4JTtcbiAgLS1lbnRlcnByaXNlLWRhcmtlcjogaHNsKDE2MiwgMjYlLCAyNiUpO1xuICAtLWVudGVycHJpc2UtZGFya2VyLWhzbDogMTYyLCAyNiUsIDI2JTtcbiAgLS12YXVsdDogaHNsKDIyOSwgMjUlLCA0NSUpO1xuICAtLXZhdWx0LWhzbDogMjI5LCAyNSUsIDQ1JTtcbiAgLS12YXVsdC1kYXJrZXI6IGhzbCgyMzAsIDI4JSwgMzElKTtcbiAgLS12YXVsdC1kYXJrZXItaHNsOiAyMzAsIDI4JSwgMzElO1xuICAtLXNlY29uZGFyeTogaHNsKDAsIDMlLCA0MSUpO1xuICAtLXNlY29uZGFyeS1oc2w6IDAsIDMlLCA0MSU7XG4gIC0tc2Vjb25kYXJ5LWRhcmtlcjogaHNsKDAsIDMlLCA0OCUpO1xuICAtLXNlY29uZGFyeS1kYXJrZXItaHNsOiAwLCAzJSwgNDglO1xuICAtLXRleHQ6IGhzbCgwLCAzJSwgMTUlKTtcbiAgLS10ZXh0LWhzbDogMCwgMyUsIDE1JTtcbiAgLS10ZXh0LW11dGVkOiBoc2woMCwgMyUsIDQxJSk7XG4gIC0tdGV4dC1tdXRlZC1oc2w6IDAsIDMlLCA0MSU7XG4gIC0tdGV4dC1saWdodDogaHNsKDAsIDUlLCA2MyUpO1xuICAtLXRleHQtbGlnaHQtaHNsOiAwLCA1JSwgNjMlO1xuICAtLXRleHQtZGFya2VyOiBoc2woMCwgMyUsIDAlKTtcbiAgLS1jYXJkOiBoc2woMCwgMCUsIDEwMCUpO1xuICAtLWNhcmQtaHNsOiAwLCAwJSwgMTAwJTtcbiAgLS1jYXJkLW11dGVkOiBoc2woMCwgMCUsIDk4JSk7XG4gIC0tY2FyZC1tdXRlZC1oc2w6IDAsIDAlLCA5OCU7XG4gIC0tY2FyZC10cmFuc3BhcmVudDogaHNsYSgwLCAwJSwgMTAwJSwgMC45MSk7XG4gIC0taW5mbzogaHNsKDIwNSwgNzQlLCA1MyUpO1xuICAtLWluZm8taHNsOiAyMDUsIDc0JSwgNTMlO1xuICAtLWluZm8tZGFya2VyOiBoc2woMjA1LCA3MSUsIDQxJSk7XG4gIC0taW5mby1kYXJrZXItaHNsOiAyMDUsIDcxJSwgNDElO1xuICAtLXN1Y2Nlc3M6IGhzbCgxMzEsIDMxJSwgNTIlKTtcbiAgLS1zdWNjZXNzLWxpZ2h0OiBoc2woMTMxLCAxMDAlLCA5MCUpO1xuICAtLXN1Y2Nlc3MtaHNsOiAxMzEsIDMxJSwgNTIlO1xuICAtLXN1Y2Nlc3MtZGFya2VyOiBoc2woMTMwLCAzNSUsIDM5JSk7XG4gIC0tc3VjY2Vzcy1kYXJrZXItaHNsOiAxMzAsIDM1JSwgMzklO1xuICAtLXdhcm5pbmc6IGhzbCg0NywgODYlLCA0NyUpO1xuICAtLXdhcm5pbmctaHNsOiA0NywgODYlLCA0NyU7XG4gIC0tYWxlcnQ6IGhzbCgyLCA1OCUsIDQ4JSk7XG4gIC0tYWxlcnQtZGFya2VyOiBoc2woMiwgNjMlLCAzNiUpO1xuICAtLWFsZXJ0LWRhcmtlci1oc2w6IDIsIDYzJSwgMzYlO1xuICAtLWFsZXJ0LWhzbDogMiwgNTglLCA0OCU7XG4gIC0tZ29sZDogaHNsKDUxLCAxMDAlLCA0OCUpO1xuICAtLWdvbGQtZGFya2VyOiBoc2woNTEsIDEwMCUsIDM2JSk7XG4gIC0tZ29sZC1kYXJrZXItaHNsOiA1MSwgMTAwJSwgMzYlO1xuICAtLWdvbGQtaHNsOiA1MSwgMTAwJSwgNDglO1xuICAtLWJnOiBoc2woMCwgNSUsIDkzJSk7XG4gIC0tYmctaHNsOiAwLCA1JSwgOTMlO1xuICAtLWJnLW11dGVkOiBoc2woMCwgNCUsIDg5JSk7XG4gIC0tYmctbXV0ZWQtaHNsOiAwLCA0JSwgODklO1xuICAtLWJnLXdoaXRlOiBoc2woMCwgMCUsIDEwMCUpO1xuICAtLWJnLXdoaXRlLWhzbDogMCwgMCUsIDEwMCU7XG4gIC0tYmctYWN0aXZlOiBoc2xhKDAsIDAlLCAwJSwgMC4xKTtcbiAgLS11cHBlci1ncmFkaWVudDogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCAjYjI1NWI0IDU4LjMzJSwgdmFyKC0tb3NzKSAxMDAlKTtcbiAgLS11cHBlci1ncmFkaWVudC1tb2JpbGU6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgI2IyNTViNCAxMDAlKTtcbiAgLS1ib3JkZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgaHNsYSgyNzgsIDMwJSwgNDglLCAxKSAwJSwgcmdiKDI0MSwgNDgsIDQxKSAxMDAlKTtcbiAgLS1kZXZpY2UtYWN0aXZlOiBoc2xhKDEzMSwgMzElLCA1MiUsIDEpO1xuICAtLWRldmljZS1pbmFjdGl2ZTogaHNsYSgwLCAzJSwgNDElLCAxKTtcbiAgLS1kZXZpY2UtaWRsZTogaHNsYSg0NywgODYlLCA0NyUsIDEpO1xuICAtLWRldmljZS1tb3Rpb246IGhzbGEoMiwgNTglLCA0OCUsIDEpO1xuICAtLW1hcmtlcjogaHNsYSg0NywgODYlLCA0NyUsIDEpO1xuICAtLWxpbms6IHZhcigtLWh1Yik7XG4gIC0tbWVkaWEtY29udHJvbHM6IGhzbGEoMCwgMCUsIDEwMCUsIDEpO1xuICAtLW1lZGlhLWNvbnRyb2xzLWJnOiBoc2xhKDAsIDAlLCAwJSwgMSk7XG4gIC0tbWVkaWEtY29udHJvbHMtYmctbGlnaHQ6IGhzbGEoMCwgMCUsIDAlLCAwLjcpO1xuICAtLW1lZGlhLWJhci1wcm9ncmVzczogaHNsYSgwLCAwJSwgMTAwJSwgMC41KTtcbiAgLS1tZWRpYS1iYXItaG92ZXI6IGhzbGEoMCwgMCUsIDEwMCUsIDAuOCk7XG4gIC0tbWVkaWEtYmFyLWRldGVjdGlvbjogaHNsYSgyNzgsIDMwJSwgNDglLCAxKTtcbiAgLS1tZWRpYS1iYXItZGV0ZWN0aW9uLWhpZ2hsaWdodDogaHNsYSg0NywgODYlLCA0NyUsIDEpO1xuICAtLXJhZGl1czogNHB4O1xuICAtLW1haW4tY29udGVudC1ndXR0ZXI6IDI0cHg7XG4gIC0tZ3JpZC1jb2x1bW5zOiAxZnI7XG59XG46cm9vdCAuZ2FtZTJyZWVsIHtcbiAgLS1odWI6IGhzbCg0OSAxMDAlIDUwJSk7XG4gIC0taHViLWhzbDogNDkgMTAwJSA1MCU7XG4gIC0taHViLWRhcmtlcjogaHNsKDQ5LCAxMDAlLCA0MCUpO1xuICAtLWh1Yi1kYXJrZXItaHNsOiA0OSwgMTAwJSwgNDAlO1xuICAtLW9zczogaHNsKDIsIDQ4JSwgMzklKTtcbiAgLS1vc3MtaHNsOiAyLCA0OCUsIDM5JTtcbiAgLS1vc3MtZGFya2VyOiBoc2woMiwgNTIlLCAyNSUpO1xuICAtLW9zcy1kYXJrZXItaHNsOiAyLCA1MiUsIDI1JTtcbiAgLS11cHBlci1ncmFkaWVudDogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCB2YXIoLS1odWItZGFya2VyKSAxMDAlKTtcbiAgLS11cHBlci1ncmFkaWVudC1tb2JpbGU6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG59XG46cm9vdCAud2RjIHtcbiAgLS1odWI6IGhzbCgwIDAlIDUwJSk7XG4gIC0taHViLWhzbDogMCAwJSA1MCU7XG4gIC0taHViLWRhcmtlcjogaHNsKDAsIDAlLCAwJSk7XG4gIC0taHViLWRhcmtlci1oc2w6IDAsIDAlLCAwJTtcbiAgLS1vc3M6IGhzbCgyLCA0OCUsIDM5JSk7XG4gIC0tb3NzLWhzbDogMiwgNDglLCAzOSU7XG4gIC0tb3NzLWRhcmtlcjogaHNsKDIsIDUyJSwgMjUlKTtcbiAgLS1vc3MtZGFya2VyLWhzbDogMiwgNTIlLCAyNSU7XG4gIC0tdXBwZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG4gIC0tdXBwZXItZ3JhZGllbnQtbW9iaWxlOiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsIHZhcigtLWh1Yi1kYXJrZXIpIDEwMCUpO1xufVxuQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiA3NjlweCkge1xuICA6cm9vdCB7XG4gICAgLS1tYWluLWNvbnRlbnQtZ3V0dGVyOiAzNnB4O1xuICB9XG59XG5AbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6IDEyMTZweCkge1xuICA6cm9vdCB7XG4gICAgLS1tYWluLWNvbnRlbnQtZ3V0dGVyOiA0OHB4O1xuICB9XG59XG5cbmJvZHkuZGFyay10aGVtZSB7XG4gIC0tdGV4dDogaHNsKDAsIDAlLCA5MCUpO1xuICAtLXRleHQtaHNsOiAwLCAwJSwgOTAlO1xuICAtLXRleHQtbXV0ZWQ6IGhzbCgwLCAwJSwgNzAlKTtcbiAgLS10ZXh0LW11dGVkLWhzbDogMCwgMCUsIDcwJTtcbiAgLS10ZXh0LWxpZ2h0OiBoc2woMCwgMCUsIDU1JSk7XG4gIC0tdGV4dC1saWdodC1oc2w6IDAsIDAlLCA1NSU7XG4gIC0tdGV4dC1kYXJrZXI6IGhzbCgwLCAwJSwgMTAwJSk7XG4gIC0tY2FyZDogaHNsKDAsIDAlLCAxOCUpO1xuICAtLWNhcmQtaHNsOiAwLCAwJSwgMTglO1xuICAtLWNhcmQtbXV0ZWQ6IGhzbCgwLCAwJSwgMTUlKTtcbiAgLS1jYXJkLW11dGVkLWhzbDogMCwgMCUsIDE1JTtcbiAgLS1jYXJkLXRyYW5zcGFyZW50OiBoc2xhKDAsIDAlLCAxOCUsIDAuOTEpO1xuICAtLWJnOiBoc2woMCwgMCUsIDEwJSk7XG4gIC0tYmctaHNsOiAwLCAwJSwgMTAlO1xuICAtLWJnLW11dGVkOiBoc2woMCwgMCUsIDIwJSk7XG4gIC0tYmctbXV0ZWQtaHNsOiAwLCAwJSwgMjAlO1xuICAtLWJnLXdoaXRlOiBoc2woMCwgMCUsIDE1JSk7XG4gIC0tYmctd2hpdGUtaHNsOiAwLCAwJSwgMTUlO1xuICAtLWJnLWFjdGl2ZTogaHNsYSgwLCAwJSwgMTAwJSwgMC4xKTtcbiAgLS1saW5rOiBoc2woMCwgMCUsIDEwMCUpO1xufVxuXG5ib2R5LCAuc2lkZWJhci1wYW5lbCwgLmJsb2NrLCAuY2FyZCwgbmF2LCBoZWFkZXIsIC5tYXQtY2FyZCwgLm1hdC1kaWFsb2ctY29udGFpbmVyIHtcbiAgdHJhbnNpdGlvbjogYmFja2dyb3VuZC1jb2xvciAwLjNzIGVhc2UsIGNvbG9yIDAuM3MgZWFzZSwgYm9yZGVyLWNvbG9yIDAuM3MgZWFzZTtcbn1cblxuLypcbiAgVXNhZ2U6XG4gIEBleHRlbmQgJWJveC1zaGFkb3c7XG4qL1xuLypcbi5tb2RhbCB7XG4gIHAge1xuICAgIGZvbnQtc2l6ZTogMTVweDtcbiAgICBjb2xvcjogdmFyKC0tdGV4dC1tdXRlZCk7XG4gIH1cbn1cbiovXG4uZGV2aWNlcyBJbmZvQm94IHtcbiAgZGlzcGxheTogZ3JpZDtcbiAgbWFyZ2luOiAwIDAgMjVweCAwO1xufVxuLmRldmljZXMgLnBsYWNlaG9sZGVyIHtcbiAgbWFyZ2luOiAyNHB4IDAgMCAwO1xufSIsIkBpbXBvcnQgXCIuLi8uLi8uLi9zY3NzL19hcHAudmFyaWFibGVzLnNjc3NcIjtcbi8qXG4ubW9kYWwge1xuICBwIHtcbiAgICBmb250LXNpemU6IDE1cHg7XG4gICAgY29sb3I6IHZhcigtLXRleHQtbXV0ZWQpO1xuICB9XG59XG4qL1xuLmRldmljZXMge1xuXG4gIEluZm9Cb3gge1xuICAgIGRpc3BsYXk6IGdyaWQ7XG4gICAgbWFyZ2luOiAwIDAgMjVweCAwO1xuICB9XG5cbiAgLnBsYWNlaG9sZGVyIHtcbiAgICBtYXJnaW46IHNpemUoMikgMCAwIDA7XG4gIH1cblxufVxuIl19 */");

/***/ }),

/***/ "./src/app/home/devices/devices.component.ts":
/*!***************************************************!*\
  !*** ./src/app/home/devices/devices.component.ts ***!
  \***************************************************/
/*! exports provided: DevicesComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "DevicesComponent", function() { return DevicesComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs */ "./node_modules/rxjs/_esm5/index.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ "./node_modules/@angular/router/fesm5/router.js");
/* harmony import */ var _ngrx_store__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ngrx/store */ "./node_modules/@ngrx/store/fesm5/store.js");
/* harmony import */ var _store__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./store */ "./src/app/home/devices/store/index.ts");
/* harmony import */ var _store_actions__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./store/actions */ "./src/app/home/devices/store/actions.ts");
/* harmony import */ var _profile_store__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../profile/store */ "./src/app/home/profile/store/index.ts");
/* harmony import */ var _subscription_store__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../subscription/store */ "./src/app/home/subscription/store/index.ts");
/* harmony import */ var _shared_subscription_info__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../shared/subscription.info */ "./src/app/shared/subscription.info.ts");
/* harmony import */ var _login_store__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../login/store */ "./src/app/login/store/index.ts");
/* harmony import */ var _sites_store__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../sites/store */ "./src/app/home/sites/store/index.ts");
/* harmony import */ var _environments_environment__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../../environments/environment */ "./src/environments/environment.ts");
/* harmony import */ var _shared_logging_service__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../shared/logging.service */ "./src/app/shared/logging.service.ts");
/* harmony import */ var src_app_shared_utils__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! src/app/shared/utils */ "./src/app/shared/utils.ts");















var DevicesComponent = /** @class */ (function () {
    function DevicesComponent(router, store, log) {
        this.router = router;
        this.store = store;
        this.log = log;
        this.searchValue = "";
        this.showWarningCameraOutdated = false;
        this.enableNotifications = false;
        this.cameras$ = this.store.select(_store__WEBPACK_IMPORTED_MODULE_5__["getDevices"]);
        this.hideAddAgent = false;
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
        this.viewStyle = "list";
        this.labelOptions = {
            color: '#CC0000',
            fontFamily: '',
            fontSize: '14px',
            fontWeight: 'bold',
        };
        this.config = _environments_environment__WEBPACK_IMPORTED_MODULE_12__["kerberosConfig"];
        this.hideAddAgent = Object(src_app_shared_utils__WEBPACK_IMPORTED_MODULE_14__["resolveBooleanFlag"])(this.config.featureDevicesHideAgent, this.config.hideAddAgent, true);
        this.openAddDevice = this.openAddDevice.bind(this);
        this.closeAddDevice = this.closeAddDevice.bind(this);
        this.openRemoveDevice = this.openRemoveDevice.bind(this);
        this.closeRemoveDevice = this.closeRemoveDevice.bind(this);
        this.removeDevice = this.removeDevice.bind(this);
        this.filterDevices = this.filterDevices.bind(this);
        this.onChangeSites = this.onChangeSites.bind(this);
        this.searching = this.searching.bind(this);
        this.closeAllModals = this.closeAllModals.bind(this);
        this.onUpdateView = this.onUpdateView.bind(this);
        this.log.Info("visit-cameras");
    }
    DevicesComponent.prototype.ngOnInit = function () {
        var _this = this;
        this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_6__["RequestLatestVersion"]());
        this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_6__["RequestDevices"]());
        var observableArray = [this.cameras$, this.latestVersion$];
        this.camerasSubscription = Object(rxjs__WEBPACK_IMPORTED_MODULE_1__["combineLatest"])(observableArray).subscribe(function (results) {
            _this.devices = results[0];
            _this.cameras = [];
            if (_this.devices) {
                _this.cameras = _this.devices.cameras.sort(function (a, b) {
                    if (a.name < b.name)
                        return -1;
                    if (a.name > b.name)
                        return 1;
                    return 0;
                });
            }
            _this.latestVersion = results[1];
            _this.cameraLocations = _this.cameras.filter(function (camera) { return camera.location; });
            _this.cameraLocationsFiltered = _this.cameraLocations.map(function (x) { return Object.assign({}, x); });
            _this.activeCameras = _this.cameras.filter(function (camera) { return camera.active; });
            _this.activeCamerasFiltered = _this.activeCameras.map(function (x) { return Object.assign({}, x); });
            _this.inactiveCameras = _this.cameras.filter(function (camera) { return !camera.active; });
            _this.inactiveCamerasFiltered = _this.inactiveCameras.map(function (x) { return Object.assign({}, x); });
            _this.camerasFiltered = _this.cameras;
            _this.filterDevices();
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
            // Sort sites alphabetically by name
            _this.sites.sort(function (a, b) {
                var nameA = a.text ? a.text.toLowerCase() : '';
                var nameB = b.text ? b.text.toLowerCase() : '';
                return nameA.localeCompare(nameB);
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
    DevicesComponent.prototype.openAddDevice = function () {
        this.addDevice = true;
    };
    DevicesComponent.prototype.goToSubscriptions = function () {
        this.router.navigate(["/subscription"]);
    };
    DevicesComponent.prototype.closeAddDevice = function () {
        this.addDevice = false;
    };
    DevicesComponent.prototype.markerClick = function (event, key) {
        this.router.navigate(['/devices', key]);
    };
    DevicesComponent.prototype.onUpdateView = function (view) {
        this.log.Action("switch-device-view", { view: view });
        this.viewStyle = view;
    };
    DevicesComponent.prototype.shouldRender = function (search, element) {
        return !search || search === "" || element.includes(search);
    };
    DevicesComponent.prototype.searching = function (value) {
        this.searchValue = value;
        this.filterDevices();
    };
    DevicesComponent.prototype.onChangeSites = function (sites) {
        this.selectedSites = sites;
        this.filterDevices();
    };
    DevicesComponent.prototype.filterDevices = function () {
        var _this = this;
        var selectedDevices = this.getAllDevicesFromSites(this.selectedSites);
        this.cameraLocationsFiltered = this.cameraLocations.filter(function (x) {
            return selectedDevices.indexOf(x.key) > -1 || _this.selectedSites.length === 0;
        }).filter(function (x) {
            return !_this.searchValue || _this.searchValue === "" || x.name.includes(_this.searchValue);
        });
        this.camerasFiltered = this.cameras.filter(function (x) {
            return selectedDevices.indexOf(x.key) > -1 || _this.selectedSites.length === 0;
        }).filter(function (x) {
            return !_this.searchValue || _this.searchValue === "" || x.name.includes(_this.searchValue);
        });
    };
    DevicesComponent.prototype.openRemoveDevice = function (key, name) {
        this.log.Action("remove-device", { key: key, name: name });
        this.openRemove = true;
        this.deviceToBeRemoved = {
            key: key,
            name: name,
        };
    };
    DevicesComponent.prototype.closeRemoveDevice = function () {
        this.openRemove = false;
    };
    DevicesComponent.prototype.onEnterKey = function () {
        if (this.openRemove) {
            this.removeDevice();
        }
    };
    DevicesComponent.prototype.removeDevice = function () {
        this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_6__["RemoveDevice"](this.deviceToBeRemoved.key));
        this.openRemove = false;
    };
    DevicesComponent.prototype.getAllDevicesFromSites = function (sites) {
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
    DevicesComponent.prototype.isActiveCamera = function (camera) {
        if (camera.active) {
            return "../../../assets/images/green.png";
        }
        else {
            return "../../../assets/images/red.png";
        }
    };
    DevicesComponent.prototype.boundsChange = function (bounds) {
        this.activeCamerasFiltered = this.activeCameras.filter(function (x) {
            if (!x.location)
                return true;
            return bounds.contains(x.location);
        });
        this.inactiveCamerasFiltered = this.inactiveCameras.filter(function (x) {
            if (!x.location)
                return true;
            return bounds.contains(x.location);
        });
    };
    DevicesComponent.prototype.shortenString = function (text, length) {
        var trimmedString = text.length > length ? text.substring(0, length - 3) : text;
        return trimmedString;
    };
    DevicesComponent.prototype.ngOnDestroy = function () {
        this.camerasSubscription.unsubscribe();
        this.profileSubscription.unsubscribe();
        this.subscriptionSubscription.unsubscribe();
        this.userSubscription.unsubscribe();
        this.sitesSubscription.unsubscribe();
    };
    DevicesComponent.prototype.closeAllModals = function () {
        this.closeRemoveDevice();
        this.closeAddDevice();
    };
    DevicesComponent.ctorParameters = function () { return [
        { type: _angular_router__WEBPACK_IMPORTED_MODULE_3__["Router"] },
        { type: _ngrx_store__WEBPACK_IMPORTED_MODULE_4__["Store"] },
        { type: _shared_logging_service__WEBPACK_IMPORTED_MODULE_13__["LoggingService"] }
    ]; };
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_2__["HostListener"])('document:keydown.enter'),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", Function),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:paramtypes", []),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:returntype", void 0)
    ], DevicesComponent.prototype, "onEnterKey", null);
    DevicesComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_2__["Component"])({
            template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! raw-loader!./devices.component.html */ "./node_modules/raw-loader/dist/cjs.js!./src/app/home/devices/devices.component.html")).default,
            styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! ./devices.component.scss */ "./src/app/home/devices/devices.component.scss")).default]
        }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:paramtypes", [_angular_router__WEBPACK_IMPORTED_MODULE_3__["Router"],
            _ngrx_store__WEBPACK_IMPORTED_MODULE_4__["Store"],
            _shared_logging_service__WEBPACK_IMPORTED_MODULE_13__["LoggingService"]])
    ], DevicesComponent);
    return DevicesComponent;
}());



/***/ }),

/***/ "./src/app/home/devices/devices.module.ts":
/*!************************************************!*\
  !*** ./src/app/home/devices/devices.module.ts ***!
  \************************************************/
/*! exports provided: DevicesModule */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "DevicesModule", function() { return DevicesModule; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common */ "./node_modules/@angular/common/fesm5/common.js");
/* harmony import */ var ngx_highlightjs__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ngx-highlightjs */ "./node_modules/ngx-highlightjs/fesm5/ngx-highlightjs.js");
/* harmony import */ var _devices_routes__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./devices.routes */ "./src/app/home/devices/devices.routes.ts");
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



















var DevicesModule = /** @class */ (function () {
    function DevicesModule() {
    }
    DevicesModule = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"])({
            imports: [
                _devices_routes__WEBPACK_IMPORTED_MODULE_4__["DevicesRoutes"].getAppRoutes(),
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
                ngx_color_picker__WEBPACK_IMPORTED_MODULE_18__["ColorPickerModule"],
            ],
            entryComponents: _devices_routes__WEBPACK_IMPORTED_MODULE_4__["DevicesRoutes"].getEntryComponents(),
            declarations: _devices_routes__WEBPACK_IMPORTED_MODULE_4__["DevicesRoutes"].getDeclarations(),
        })
    ], DevicesModule);
    return DevicesModule;
}());



/***/ }),

/***/ "./src/app/home/devices/devices.routes.ts":
/*!************************************************!*\
  !*** ./src/app/home/devices/devices.routes.ts ***!
  \************************************************/
/*! exports provided: DevicesRoutes */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "DevicesRoutes", function() { return DevicesRoutes; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/router */ "./node_modules/@angular/router/fesm5/router.js");
/* harmony import */ var _devices_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./devices.component */ "./src/app/home/devices/devices.component.ts");
/* harmony import */ var _blocks_device_device_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./blocks/device/device.component */ "./src/app/home/devices/blocks/device/device.component.ts");
/* harmony import */ var _blocks_new_new_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./blocks/new/new.component */ "./src/app/home/devices/blocks/new/new.component.ts");
/* harmony import */ var _pages_device_detail_device_detail_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./pages/device-detail/device-detail.component */ "./src/app/home/devices/pages/device-detail/device-detail.component.ts");
/* harmony import */ var _pages_device_detail_blocks_camerainformation_camerainformation_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./pages/device-detail/blocks/camerainformation/camerainformation.component */ "./src/app/home/devices/pages/device-detail/blocks/camerainformation/camerainformation.component.ts");







//import { CanvasComponent } from './blocks/canvas/canvas.component';
var DevicesRoutes = /** @class */ (function () {
    function DevicesRoutes() {
    }
    DevicesRoutes.getEntryComponents = function () {
        return [
            _blocks_new_new_component__WEBPACK_IMPORTED_MODULE_4__["NewComponent"],
        ];
    };
    DevicesRoutes.getDeclarations = function () {
        return [
            _devices_component__WEBPACK_IMPORTED_MODULE_2__["DevicesComponent"],
            _blocks_device_device_component__WEBPACK_IMPORTED_MODULE_3__["DeviceComponent"],
            _blocks_new_new_component__WEBPACK_IMPORTED_MODULE_4__["NewComponent"],
            _pages_device_detail_device_detail_component__WEBPACK_IMPORTED_MODULE_5__["DeviceDetailComponent"],
            //CanvasComponent,
            _pages_device_detail_blocks_camerainformation_camerainformation_component__WEBPACK_IMPORTED_MODULE_6__["CameraInformation"]
        ];
    };
    DevicesRoutes.getAppRoutes = function () {
        return _angular_router__WEBPACK_IMPORTED_MODULE_1__["RouterModule"].forChild([
            {
                path: '',
                component: _devices_component__WEBPACK_IMPORTED_MODULE_2__["DevicesComponent"]
            },
            {
                path: ':deviceId',
                component: _pages_device_detail_device_detail_component__WEBPACK_IMPORTED_MODULE_5__["DeviceDetailComponent"]
            }
        ]);
    };
    return DevicesRoutes;
}());

;


/***/ }),

/***/ "./src/app/home/devices/pages/device-detail/blocks/camerainformation/camerainformation.component.scss":
/*!************************************************************************************************************!*\
  !*** ./src/app/home/devices/pages/device-detail/blocks/camerainformation/camerainformation.component.scss ***!
  \************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("/*\n  Override SASS' handling of HSL(a) color functions, don't touch it and let CSS handle it itself.\n  This will enable the trick with variable alpha channels for CSS color variables (see below).\n*/\n/*\n  Function for defining (not only) vertical rhythm by multiplies of 12px\n    Examples:\n    width: size(2); (equals to \"width: 24px;\")\n    line-height: size(3); (equals to \"line-height: 36px;\")\n*/\n/*\n  Responsivity mixin for custom min-width styles\n    Examples:\n    @include break-from(450px) { ... }\n*/\n/*\n  Shared loading shimmer.\n  Keep size/radius/background-color in components so they can override per-use.\n*/\n:root {\n  /*\n    Usage:\n    - regular colors: \"color: var(--hub);\"\n    - transparent colors: \"color: hsla(var(--hub-hsl), 0.3);\" (mind the \"-hsl\" suffix in variable)\n  */\n  --hub: #84569f;\n  --hub-hsl: 278, 30%, 48%;\n  --hub-darker: hsl(278, 34%, 31%);\n  --hub-darker-hsl: 278, 34%, 31%;\n  --hub-transparent: hsla(278, 30%, 48%, 0.5);\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --enterprise: hsl(162, 24%, 38%);\n  --enterprise-hsl: 162, 24%, 38%;\n  --enterprise-darker: hsl(162, 26%, 26%);\n  --enterprise-darker-hsl: 162, 26%, 26%;\n  --vault: hsl(229, 25%, 45%);\n  --vault-hsl: 229, 25%, 45%;\n  --vault-darker: hsl(230, 28%, 31%);\n  --vault-darker-hsl: 230, 28%, 31%;\n  --secondary: hsl(0, 3%, 41%);\n  --secondary-hsl: 0, 3%, 41%;\n  --secondary-darker: hsl(0, 3%, 48%);\n  --secondary-darker-hsl: 0, 3%, 48%;\n  --text: hsl(0, 3%, 15%);\n  --text-hsl: 0, 3%, 15%;\n  --text-muted: hsl(0, 3%, 41%);\n  --text-muted-hsl: 0, 3%, 41%;\n  --text-light: hsl(0, 5%, 63%);\n  --text-light-hsl: 0, 5%, 63%;\n  --text-darker: hsl(0, 3%, 0%);\n  --card: hsl(0, 0%, 100%);\n  --card-hsl: 0, 0%, 100%;\n  --card-muted: hsl(0, 0%, 98%);\n  --card-muted-hsl: 0, 0%, 98%;\n  --card-transparent: hsla(0, 0%, 100%, 0.91);\n  --info: hsl(205, 74%, 53%);\n  --info-hsl: 205, 74%, 53%;\n  --info-darker: hsl(205, 71%, 41%);\n  --info-darker-hsl: 205, 71%, 41%;\n  --success: hsl(131, 31%, 52%);\n  --success-light: hsl(131, 100%, 90%);\n  --success-hsl: 131, 31%, 52%;\n  --success-darker: hsl(130, 35%, 39%);\n  --success-darker-hsl: 130, 35%, 39%;\n  --warning: hsl(47, 86%, 47%);\n  --warning-hsl: 47, 86%, 47%;\n  --alert: hsl(2, 58%, 48%);\n  --alert-darker: hsl(2, 63%, 36%);\n  --alert-darker-hsl: 2, 63%, 36%;\n  --alert-hsl: 2, 58%, 48%;\n  --gold: hsl(51, 100%, 48%);\n  --gold-darker: hsl(51, 100%, 36%);\n  --gold-darker-hsl: 51, 100%, 36%;\n  --gold-hsl: 51, 100%, 48%;\n  --bg: hsl(0, 5%, 93%);\n  --bg-hsl: 0, 5%, 93%;\n  --bg-muted: hsl(0, 4%, 89%);\n  --bg-muted-hsl: 0, 4%, 89%;\n  --bg-white: hsl(0, 0%, 100%);\n  --bg-white-hsl: 0, 0%, 100%;\n  --bg-active: hsla(0, 0%, 0%, 0.1);\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, #b255b4 58.33%, var(--oss) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, #b255b4 100%);\n  --border-gradient: linear-gradient(90deg, hsla(278, 30%, 48%, 1) 0%, rgb(241, 48, 41) 100%);\n  --device-active: hsla(131, 31%, 52%, 1);\n  --device-inactive: hsla(0, 3%, 41%, 1);\n  --device-idle: hsla(47, 86%, 47%, 1);\n  --device-motion: hsla(2, 58%, 48%, 1);\n  --marker: hsla(47, 86%, 47%, 1);\n  --link: var(--hub);\n  --media-controls: hsla(0, 0%, 100%, 1);\n  --media-controls-bg: hsla(0, 0%, 0%, 1);\n  --media-controls-bg-light: hsla(0, 0%, 0%, 0.7);\n  --media-bar-progress: hsla(0, 0%, 100%, 0.5);\n  --media-bar-hover: hsla(0, 0%, 100%, 0.8);\n  --media-bar-detection: hsla(278, 30%, 48%, 1);\n  --media-bar-detection-highlight: hsla(47, 86%, 47%, 1);\n  --radius: 4px;\n  --main-content-gutter: 24px;\n  --grid-columns: 1fr;\n}\n:root .game2reel {\n  --hub: hsl(49 100% 50%);\n  --hub-hsl: 49 100% 50%;\n  --hub-darker: hsl(49, 100%, 40%);\n  --hub-darker-hsl: 49, 100%, 40%;\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n}\n:root .wdc {\n  --hub: hsl(0 0% 50%);\n  --hub-hsl: 0 0% 50%;\n  --hub-darker: hsl(0, 0%, 0%);\n  --hub-darker-hsl: 0, 0%, 0%;\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n}\n@media only screen and (min-width: 769px) {\n  :root {\n    --main-content-gutter: 36px;\n  }\n}\n@media only screen and (min-width: 1216px) {\n  :root {\n    --main-content-gutter: 48px;\n  }\n}\nbody.dark-theme {\n  --text: hsl(0, 0%, 90%);\n  --text-hsl: 0, 0%, 90%;\n  --text-muted: hsl(0, 0%, 70%);\n  --text-muted-hsl: 0, 0%, 70%;\n  --text-light: hsl(0, 0%, 55%);\n  --text-light-hsl: 0, 0%, 55%;\n  --text-darker: hsl(0, 0%, 100%);\n  --card: hsl(0, 0%, 18%);\n  --card-hsl: 0, 0%, 18%;\n  --card-muted: hsl(0, 0%, 15%);\n  --card-muted-hsl: 0, 0%, 15%;\n  --card-transparent: hsla(0, 0%, 18%, 0.91);\n  --bg: hsl(0, 0%, 10%);\n  --bg-hsl: 0, 0%, 10%;\n  --bg-muted: hsl(0, 0%, 20%);\n  --bg-muted-hsl: 0, 0%, 20%;\n  --bg-white: hsl(0, 0%, 15%);\n  --bg-white-hsl: 0, 0%, 15%;\n  --bg-active: hsla(0, 0%, 100%, 0.1);\n  --link: hsl(0, 0%, 100%);\n}\nbody, .sidebar-panel, .block, .card, nav, header, .mat-card, .mat-dialog-container {\n  transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease;\n}\n/*\n  Usage:\n  @extend %box-shadow;\n*/\ncolor-picker {\n  z-index: 9999;\n  position: absolute;\n}\n.new-camera {\n  margin-top: 24px;\n}\n.new-camera h2 {\n  font-size: 17px;\n}\n@media only screen and (min-width: 769px) {\n  .new-camera .grid-container {\n    --columns: 2;\n    --gapH: 36px;\n  }\n}\n.new-camera .camera-color {\n  display: flex;\n  align-items: flex-end;\n}\n.new-camera .camera-color InputField {\n  flex: 1 1 100%;\n}\n.new-camera .camera-color CameraBadge {\n  flex: 0 0 12px;\n  margin: 0 0 32px 12px;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi9hcHAva2VyYmVyb3Mubmcvc3JjL3Njc3MvX2FwcC52YXJpYWJsZXMuc2NzcyIsInNyYy9hcHAvaG9tZS9kZXZpY2VzL3BhZ2VzL2RldmljZS1kZXRhaWwvYmxvY2tzL2NhbWVyYWluZm9ybWF0aW9uL2NhbWVyYWluZm9ybWF0aW9uLmNvbXBvbmVudC5zY3NzIiwiL2FwcC9rZXJiZXJvcy5uZy9zcmMvYXBwL2hvbWUvZGV2aWNlcy9wYWdlcy9kZXZpY2UtZGV0YWlsL2Jsb2Nrcy9jYW1lcmFpbmZvcm1hdGlvbi9jYW1lcmFpbmZvcm1hdGlvbi5jb21wb25lbnQuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFHQTs7O0NBQUE7QUFNQTs7Ozs7Q0FBQTtBQTZDQTs7OztDQUFBO0FBU0E7OztDQUFBO0FBMkJBO0VBR0U7Ozs7R0FBQTtFQU9BLGNBQUE7RUFDQSx3QkFBQTtFQUNBLGdDQUFBO0VBQ0EsK0JBQUE7RUFDQSwyQ0FBQTtFQUNBLHVCQUFBO0VBQ0Esc0JBQUE7RUFDQSw4QkFBQTtFQUNBLDZCQUFBO0VBRUEsZ0NBQUE7RUFDQSwrQkFBQTtFQUNBLHVDQUFBO0VBQ0Esc0NBQUE7RUFDQSwyQkFBQTtFQUNBLDBCQUFBO0VBQ0Esa0NBQUE7RUFDQSxpQ0FBQTtFQUVBLDRCQUFBO0VBQ0EsMkJBQUE7RUFDQSxtQ0FBQTtFQUNBLGtDQUFBO0VBRUEsdUJBQUE7RUFDQSxzQkFBQTtFQUNBLDZCQUFBO0VBQ0EsNEJBQUE7RUFDQSw2QkFBQTtFQUNBLDRCQUFBO0VBQ0EsNkJBQUE7RUFFQSx3QkFBQTtFQUNBLHVCQUFBO0VBQ0EsNkJBQUE7RUFDQSw0QkFBQTtFQUNBLDJDQUFBO0VBRUEsMEJBQUE7RUFDQSx5QkFBQTtFQUNBLGlDQUFBO0VBQ0EsZ0NBQUE7RUFDQSw2QkFBQTtFQUNBLG9DQUFBO0VBQ0EsNEJBQUE7RUFDQSxvQ0FBQTtFQUNBLG1DQUFBO0VBQ0EsNEJBQUE7RUFDQSwyQkFBQTtFQUNBLHlCQUFBO0VBQ0EsZ0NBQUE7RUFDQSwrQkFBQTtFQUNBLHdCQUFBO0VBQ0EsMEJBQUE7RUFDQSxpQ0FBQTtFQUNBLGdDQUFBO0VBQ0EseUJBQUE7RUFFQSxxQkFBQTtFQUNBLG9CQUFBO0VBQ0EsMkJBQUE7RUFDQSwwQkFBQTtFQUNBLDRCQUFBO0VBQ0EsMkJBQUE7RUFDQSxpQ0FBQTtFQUVBLHdGQUFBO0VBQ0EsNEVBQUE7RUFFQSwyRkFBQTtFQUVBLHVDQUFBO0VBQ0Esc0NBQUE7RUFDQSxvQ0FBQTtFQUNBLHFDQUFBO0VBRUEsK0JBQUE7RUFFQSxrQkFBQTtFQUVBLHNDQUFBO0VBQ0EsdUNBQUE7RUFDQSwrQ0FBQTtFQUNBLDRDQUFBO0VBQ0EseUNBQUE7RUFDQSw2Q0FBQTtFQUNBLHNEQUFBO0VBbUNBLGFBQUE7RUFFQSwyQkFBQTtFQVFBLG1CQUFBO0FDaElGO0FEc0ZFO0VBQ0UsdUJBQUE7RUFDQSxzQkFBQTtFQUNBLGdDQUFBO0VBQ0EsK0JBQUE7RUFDQSx1QkFBQTtFQUNBLHNCQUFBO0VBQ0EsOEJBQUE7RUFDQSw2QkFBQTtFQUVBLCtFQUFBO0VBQ0Esc0ZBQUE7QUNyRko7QUR3RkU7RUFDRSxvQkFBQTtFQUNBLG1CQUFBO0VBQ0EsNEJBQUE7RUFDQSwyQkFBQTtFQUNBLHVCQUFBO0VBQ0Esc0JBQUE7RUFDQSw4QkFBQTtFQUNBLDZCQUFBO0VBRUEsK0VBQUE7RUFDQSxzRkFBQTtBQ3ZGSjtBRDVGSTtFQXVESjtJQXVJSSwyQkFBQTtFQzlGRjtBQUNGO0FEM0ZJO0VBaURKO0lBMElJLDJCQUFBO0VDNUZGO0FBQ0Y7QURvR0E7RUFDRSx1QkFBQTtFQUNBLHNCQUFBO0VBQ0EsNkJBQUE7RUFDQSw0QkFBQTtFQUNBLDZCQUFBO0VBQ0EsNEJBQUE7RUFDQSwrQkFBQTtFQUVBLHVCQUFBO0VBQ0Esc0JBQUE7RUFDQSw2QkFBQTtFQUNBLDRCQUFBO0VBQ0EsMENBQUE7RUFFQSxxQkFBQTtFQUNBLG9CQUFBO0VBQ0EsMkJBQUE7RUFDQSwwQkFBQTtFQUNBLDJCQUFBO0VBQ0EsMEJBQUE7RUFDQSxtQ0FBQTtFQUVBLHdCQUFBO0FDcEdGO0FEd0dBO0VBQ0UsK0VBQUE7QUNyR0Y7QUQwR0E7OztDQUFBO0FFNVFBO0VBQ0UsYUFBQTtFQUNBLGtCQUFBO0FEeUtGO0FDdEtBO0VBQ0UsZ0JBQUE7QUR5S0Y7QUN2S0U7RUFDRSxlQUFBO0FEeUtKO0FEakpJO0VFckJGO0lBQ3NCLFlBQUE7SUFBYyxZQUFBO0VEMEtwQztBQUNGO0FDeEtFO0VBQ0UsYUFBQTtFQUNBLHFCQUFBO0FEMEtKO0FDektJO0VBQ0UsY0FBQTtBRDJLTjtBQ3pLSTtFQUNFLGNBQUE7RUFDQSxxQkFBQTtBRDJLTiIsImZpbGUiOiJzcmMvYXBwL2hvbWUvZGV2aWNlcy9wYWdlcy9kZXZpY2UtZGV0YWlsL2Jsb2Nrcy9jYW1lcmFpbmZvcm1hdGlvbi9jYW1lcmFpbmZvcm1hdGlvbi5jb21wb25lbnQuc2NzcyIsInNvdXJjZXNDb250ZW50IjpbIlxuLy8gPT09PT09PT09PSBGVU5DVElPTlMgJiBNSVhJTlMgPT09PT09PT09PSAvL1xuXG4vKlxuICBPdmVycmlkZSBTQVNTJyBoYW5kbGluZyBvZiBIU0woYSkgY29sb3IgZnVuY3Rpb25zLCBkb24ndCB0b3VjaCBpdCBhbmQgbGV0IENTUyBoYW5kbGUgaXQgaXRzZWxmLlxuICBUaGlzIHdpbGwgZW5hYmxlIHRoZSB0cmljayB3aXRoIHZhcmlhYmxlIGFscGhhIGNoYW5uZWxzIGZvciBDU1MgY29sb3IgdmFyaWFibGVzIChzZWUgYmVsb3cpLlxuKi9cbkBmdW5jdGlvbiBoc2xhKCRhcmdzLi4uKSB7IEByZXR1cm4gI3snaHNsYSgjeyRhcmdzfSknfTsgfVxuXG4vKlxuICBGdW5jdGlvbiBmb3IgZGVmaW5pbmcgKG5vdCBvbmx5KSB2ZXJ0aWNhbCByaHl0aG0gYnkgbXVsdGlwbGllcyBvZiAxMnB4XG4gICAgRXhhbXBsZXM6XG4gICAgd2lkdGg6IHNpemUoMik7IChlcXVhbHMgdG8gXCJ3aWR0aDogMjRweDtcIilcbiAgICBsaW5lLWhlaWdodDogc2l6ZSgzKTsgKGVxdWFscyB0byBcImxpbmUtaGVpZ2h0OiAzNnB4O1wiKVxuKi9cbkBmdW5jdGlvbiBzaXplKCRtdWx0aXBsaWVyKSB7XG4gIEByZXR1cm4gJG11bHRpcGxpZXIgKiAxMnB4O1xufVxuXG4vLyBCdWxtYSBicmVha3BvaW50c1xuJGdhcDogMzJweDtcbiRtb2JpbGU6IDQ4MHB4O1xuJHRhYmxldDogNzY5cHg7XG4kZGVza3RvcDpcdDk2MHB4ICsgKDIgKiAkZ2FwKTtcbiR3aWRlc2NyZWVuOlx0MTE1MnB4ICsgKDIgKiAkZ2FwKTtcbiRmdWxsaGQ6IDEzNDRweCArICgyICogJGdhcCk7XG4kc3VwZXJ3aWRlOiAxOTIwcHggKyAoMiAqICRnYXApO1xuJHVsdHJhd2lkZTogMjQwMHB4ICsgKDIgKiAkZ2FwKTtcblxuLy8gUmVzcG9uc2l2ZSBtaXhpbiAoQnVsbWEncylcbkBtaXhpbiBicmVhaygkbWVkaWEpIHtcbiAgQGlmICRtZWRpYSA9PSBtIHtcbiAgICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICRtb2JpbGUpIHsgQGNvbnRlbnQ7IH1cbiAgfVxuICBAZWxzZSBpZiAkbWVkaWEgPT0gdCB7XG4gICAgQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAkdGFibGV0KSB7IEBjb250ZW50OyB9XG4gIH1cbiAgQGVsc2UgaWYgJG1lZGlhID09IGQge1xuICAgIEBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogJGRlc2t0b3ApIHsgQGNvbnRlbnQ7IH1cbiAgfVxuICBAZWxzZSBpZiAkbWVkaWEgPT0gdyB7XG4gICAgQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAkd2lkZXNjcmVlbikgeyBAY29udGVudDsgfVxuICB9XG4gIEBlbHNlIGlmICRtZWRpYSA9PSBmIHtcbiAgICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICRmdWxsaGQpIHsgQGNvbnRlbnQ7IH1cbiAgfVxuICBAZWxzZSBpZiAkbWVkaWEgPT0gcyB7XG4gICAgQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAkc3VwZXJ3aWRlKSB7IEBjb250ZW50OyB9XG4gIH1cbiAgQGVsc2UgaWYgJG1lZGlhID09IHUge1xuICAgIEBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogJHVsdHJhd2lkZSkgeyBAY29udGVudDsgfVxuICB9XG59XG5cbi8qXG4gIFJlc3BvbnNpdml0eSBtaXhpbiBmb3IgY3VzdG9tIG1pbi13aWR0aCBzdHlsZXNcbiAgICBFeGFtcGxlczpcbiAgICBAaW5jbHVkZSBicmVhay1mcm9tKDQ1MHB4KSB7IC4uLiB9XG4qL1xuQG1peGluIGJyZWFrLWZyb20oJHNpemUpIHtcbiAgQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAkc2l6ZSkgeyBAY29udGVudDsgfVxufVxuXG4vKlxuICBTaGFyZWQgbG9hZGluZyBzaGltbWVyLlxuICBLZWVwIHNpemUvcmFkaXVzL2JhY2tncm91bmQtY29sb3IgaW4gY29tcG9uZW50cyBzbyB0aGV5IGNhbiBvdmVycmlkZSBwZXItdXNlLlxuKi9cbkBtaXhpbiBsb2FkaW5nLXNoaW1tZXIoXG4gICRkdXJhdGlvbjogMnMsXG4gICR0aW1pbmc6IGVhc2UtaW4tb3V0LFxuICAkYW5nbGU6IDkwZGVnLFxuICAkc3RhcnQ6IGhzbGEodmFyKC0tY2FyZC1oc2wpLCAwLjgyKSxcbiAgJG1pZGRsZTogaHNsYSh2YXIoLS10ZXh0LWxpZ2h0LWhzbCksIDAuMTIpLFxuICAkZW5kOiBoc2xhKHZhcigtLWNhcmQtaHNsKSwgMC44MiksXG4gICRiYWNrZ3JvdW5kLXNpemU6IDIwMCUgMTAwJVxuKSB7XG4gIGJhY2tncm91bmQtaW1hZ2U6IGxpbmVhci1ncmFkaWVudChcbiAgICAkYW5nbGUsXG4gICAgJHN0YXJ0IDAlLFxuICAgICRtaWRkbGUgNTAlLFxuICAgICRlbmQgMTAwJVxuICApO1xuICBiYWNrZ3JvdW5kLXNpemU6ICRiYWNrZ3JvdW5kLXNpemU7XG4gIGFuaW1hdGlvbjogbG9hZGluZy1hbmltYXRpb24gJGR1cmF0aW9uICR0aW1pbmcgaW5maW5pdGU7XG4gIHdpbGwtY2hhbmdlOiBiYWNrZ3JvdW5kLXBvc2l0aW9uO1xufVxuXG5cbi8vID09PT09PT09PT0gVkFSSUFCTEVTID09PT09PT09PT0gLy9cblxuOnJvb3Qge1xuXG4gIC8vIC0tLS0tLS0tLS0gQ09MT1JTIC0tLS0tLS0tLS0gLy9cbiAgLypcbiAgICBVc2FnZTpcbiAgICAtIHJlZ3VsYXIgY29sb3JzOiBcImNvbG9yOiB2YXIoLS1odWIpO1wiXG4gICAgLSB0cmFuc3BhcmVudCBjb2xvcnM6IFwiY29sb3I6IGhzbGEodmFyKC0taHViLWhzbCksIDAuMyk7XCIgKG1pbmQgdGhlIFwiLWhzbFwiIHN1ZmZpeCBpbiB2YXJpYWJsZSlcbiAgKi9cblxuICAvLyBIVUJcbiAgLS1odWI6ICM4NDU2OWY7XG4gIC0taHViLWhzbDogMjc4LCAzMCUsIDQ4JTtcbiAgLS1odWItZGFya2VyOiBoc2woMjc4LCAzNCUsIDMxJSk7XG4gIC0taHViLWRhcmtlci1oc2w6IDI3OCwgMzQlLCAzMSU7XG4gIC0taHViLXRyYW5zcGFyZW50OiBoc2xhKDI3OCwgMzAlLCA0OCUsIDAuNSk7XG4gIC0tb3NzOiBoc2woMiwgNDglLCAzOSUpO1xuICAtLW9zcy1oc2w6IDIsIDQ4JSwgMzklO1xuICAtLW9zcy1kYXJrZXI6IGhzbCgyLCA1MiUsIDI1JSk7XG4gIC0tb3NzLWRhcmtlci1oc2w6IDIsIDUyJSwgMjUlO1xuXG4gIC0tZW50ZXJwcmlzZTogaHNsKDE2MiwgMjQlLCAzOCUpO1xuICAtLWVudGVycHJpc2UtaHNsOiAxNjIsIDI0JSwgMzglO1xuICAtLWVudGVycHJpc2UtZGFya2VyOiBoc2woMTYyLCAyNiUsIDI2JSk7XG4gIC0tZW50ZXJwcmlzZS1kYXJrZXItaHNsOiAxNjIsIDI2JSwgMjYlO1xuICAtLXZhdWx0OiBoc2woMjI5LCAyNSUsIDQ1JSk7XG4gIC0tdmF1bHQtaHNsOiAyMjksIDI1JSwgNDUlO1xuICAtLXZhdWx0LWRhcmtlcjogaHNsKDIzMCwgMjglLCAzMSUpO1xuICAtLXZhdWx0LWRhcmtlci1oc2w6IDIzMCwgMjglLCAzMSU7XG5cbiAgLS1zZWNvbmRhcnk6IGhzbCgwLCAzJSwgNDElKTtcbiAgLS1zZWNvbmRhcnktaHNsOiAwLCAzJSwgNDElO1xuICAtLXNlY29uZGFyeS1kYXJrZXI6IGhzbCgwLCAzJSwgNDglKTtcbiAgLS1zZWNvbmRhcnktZGFya2VyLWhzbDogMCwgMyUsIDQ4JTtcblxuICAtLXRleHQ6IGhzbCgwLCAzJSwgMTUlKTtcbiAgLS10ZXh0LWhzbDogMCwgMyUsIDE1JTtcbiAgLS10ZXh0LW11dGVkOiBoc2woMCwgMyUsIDQxJSk7XG4gIC0tdGV4dC1tdXRlZC1oc2w6IDAsIDMlLCA0MSU7XG4gIC0tdGV4dC1saWdodDogaHNsKDAsIDUlLCA2MyUpO1xuICAtLXRleHQtbGlnaHQtaHNsOiAwLCA1JSwgNjMlO1xuICAtLXRleHQtZGFya2VyOiBoc2woMCwgMyUsIDAlKTtcblxuICAtLWNhcmQ6IGhzbCgwLCAwJSwgMTAwJSk7XG4gIC0tY2FyZC1oc2w6IDAsIDAlLCAxMDAlO1xuICAtLWNhcmQtbXV0ZWQ6IGhzbCgwLCAwJSwgOTglKTtcbiAgLS1jYXJkLW11dGVkLWhzbDogMCwgMCUsIDk4JTtcbiAgLS1jYXJkLXRyYW5zcGFyZW50OiBoc2xhKDAsIDAlLCAxMDAlLCAwLjkxKTtcblxuICAtLWluZm86IGhzbCgyMDUsIDc0JSwgNTMlKTtcbiAgLS1pbmZvLWhzbDogMjA1LCA3NCUsIDUzJTtcbiAgLS1pbmZvLWRhcmtlcjogaHNsKDIwNSwgNzElLCA0MSUpO1xuICAtLWluZm8tZGFya2VyLWhzbDogMjA1LCA3MSUsIDQxJTtcbiAgLS1zdWNjZXNzOiBoc2woMTMxLCAzMSUsIDUyJSk7XG4gIC0tc3VjY2Vzcy1saWdodDogaHNsKDEzMSwgMTAwJSwgOTAlKTtcbiAgLS1zdWNjZXNzLWhzbDogMTMxLCAzMSUsIDUyJTtcbiAgLS1zdWNjZXNzLWRhcmtlcjogaHNsKDEzMCwgMzUlLCAzOSUpO1xuICAtLXN1Y2Nlc3MtZGFya2VyLWhzbDogMTMwLCAzNSUsIDM5JTtcbiAgLS13YXJuaW5nOiBoc2woNDcsIDg2JSwgNDclKTtcbiAgLS13YXJuaW5nLWhzbDogNDcsIDg2JSwgNDclO1xuICAtLWFsZXJ0OiBoc2woMiwgNTglLCA0OCUpO1xuICAtLWFsZXJ0LWRhcmtlcjogaHNsKDIsIDYzJSwgMzYlKTtcbiAgLS1hbGVydC1kYXJrZXItaHNsOiAyLCA2MyUsIDM2JTtcbiAgLS1hbGVydC1oc2w6IDIsIDU4JSwgNDglO1xuICAtLWdvbGQ6IGhzbCg1MSwgMTAwJSwgNDglKTtcbiAgLS1nb2xkLWRhcmtlcjogaHNsKDUxLCAxMDAlLCAzNiUpO1xuICAtLWdvbGQtZGFya2VyLWhzbDogNTEsIDEwMCUsIDM2JTtcbiAgLS1nb2xkLWhzbDogNTEsIDEwMCUsIDQ4JTtcblxuICAtLWJnOiBoc2woMCwgNSUsIDkzJSk7XG4gIC0tYmctaHNsOiAwLCA1JSwgOTMlO1xuICAtLWJnLW11dGVkOiBoc2woMCwgNCUsIDg5JSk7XG4gIC0tYmctbXV0ZWQtaHNsOiAwLCA0JSwgODklO1xuICAtLWJnLXdoaXRlOiBoc2woMCwgMCUsIDEwMCUpO1xuICAtLWJnLXdoaXRlLWhzbDogMCwgMCUsIDEwMCU7XG4gIC0tYmctYWN0aXZlOiBoc2xhKDAsIDAlLCAwJSwgMC4xKTtcblxuICAtLXVwcGVyLWdyYWRpZW50OiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsICNiMjU1YjQgNTguMzMlLCB2YXIoLS1vc3MpIDEwMCUpO1xuICAtLXVwcGVyLWdyYWRpZW50LW1vYmlsZTogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCAjYjI1NWI0IDEwMCUpO1xuXG4gIC0tYm9yZGVyLWdyYWRpZW50OiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIGhzbGEoMjc4LCAzMCUsIDQ4JSwgMSkgMCUsIHJnYigyNDEsIDQ4LCA0MSkgMTAwJSk7XG5cbiAgLS1kZXZpY2UtYWN0aXZlOiBoc2xhKDEzMSwgMzElLCA1MiUsIDEpO1xuICAtLWRldmljZS1pbmFjdGl2ZTogaHNsYSgwLCAzJSwgNDElLCAxKTtcbiAgLS1kZXZpY2UtaWRsZTogaHNsYSg0NywgODYlLCA0NyUsIDEpO1xuICAtLWRldmljZS1tb3Rpb246IGhzbGEoMiwgNTglLCA0OCUsIDEpO1xuXG4gIC0tbWFya2VyOiBoc2xhKDQ3LCA4NiUsIDQ3JSwgMSk7XG5cbiAgLS1saW5rOiB2YXIoLS1odWIpO1xuXG4gIC0tbWVkaWEtY29udHJvbHM6IGhzbGEoMCwgMCUsIDEwMCUsIDEpO1xuICAtLW1lZGlhLWNvbnRyb2xzLWJnOiBoc2xhKDAsIDAlLCAwJSwgMSk7XG4gIC0tbWVkaWEtY29udHJvbHMtYmctbGlnaHQ6IGhzbGEoMCwgMCUsIDAlLCAwLjcpO1xuICAtLW1lZGlhLWJhci1wcm9ncmVzczogaHNsYSgwLCAwJSwgMTAwJSwgMC41KTtcbiAgLS1tZWRpYS1iYXItaG92ZXI6IGhzbGEoMCwgMCUsIDEwMCUsIDAuOCk7XG4gIC0tbWVkaWEtYmFyLWRldGVjdGlvbjogaHNsYSgyNzgsIDMwJSwgNDglLCAxKTtcbiAgLS1tZWRpYS1iYXItZGV0ZWN0aW9uLWhpZ2hsaWdodDogaHNsYSg0NywgODYlLCA0NyUsIDEpO1xuXG4gIC8vIEdBTUUyUkVFTFxuICAuZ2FtZTJyZWVsIHtcbiAgICAtLWh1YjogaHNsKDQ5IDEwMCUgNTAlKTtcbiAgICAtLWh1Yi1oc2w6IDQ5IDEwMCUgNTAlO1xuICAgIC0taHViLWRhcmtlcjogaHNsKDQ5LCAxMDAlLCA0MCUpO1xuICAgIC0taHViLWRhcmtlci1oc2w6IDQ5LCAxMDAlLCA0MCU7XG4gICAgLS1vc3M6IGhzbCgyLCA0OCUsIDM5JSk7XG4gICAgLS1vc3MtaHNsOiAyLCA0OCUsIDM5JTtcbiAgICAtLW9zcy1kYXJrZXI6IGhzbCgyLCA1MiUsIDI1JSk7XG4gICAgLS1vc3MtZGFya2VyLWhzbDogMiwgNTIlLCAyNSU7XG5cbiAgICAtLXVwcGVyLWdyYWRpZW50OiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsIHZhcigtLWh1Yi1kYXJrZXIpIDEwMCUpO1xuICAgIC0tdXBwZXItZ3JhZGllbnQtbW9iaWxlOiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsIHZhcigtLWh1Yi1kYXJrZXIpIDEwMCUpO1xuICB9XG5cbiAgLndkYyB7XG4gICAgLS1odWI6IGhzbCgwIDAlIDUwJSk7XG4gICAgLS1odWItaHNsOiAwIDAlIDUwJTtcbiAgICAtLWh1Yi1kYXJrZXI6IGhzbCgwLCAwJSwgMCUpO1xuICAgIC0taHViLWRhcmtlci1oc2w6IDAsIDAlLCAwJTtcbiAgICAtLW9zczogaHNsKDIsIDQ4JSwgMzklKTtcbiAgICAtLW9zcy1oc2w6IDIsIDQ4JSwgMzklO1xuICAgIC0tb3NzLWRhcmtlcjogaHNsKDIsIDUyJSwgMjUlKTtcbiAgICAtLW9zcy1kYXJrZXItaHNsOiAyLCA1MiUsIDI1JTtcblxuICAgIC0tdXBwZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG4gICAgLS11cHBlci1ncmFkaWVudC1tb2JpbGU6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG4gIH1cblxuXG5cbiAgLy8gLS0tLS0tLS0tLSBVSSAtLS0tLS0tLS0tIC8vXG5cbiAgLS1yYWRpdXM6IDRweDtcblxuICAtLW1haW4tY29udGVudC1ndXR0ZXI6IDI0cHg7IC8vIG1hcmdpbnMgYmV0d2VlbiBtYWluIGNvbnRlbnQgYW5kIHNpZGViYXIvdmlld3BvcnRcbiAgQGluY2x1ZGUgYnJlYWsodCkge1xuICAgIC0tbWFpbi1jb250ZW50LWd1dHRlcjogMzZweDtcbiAgfVxuICBAaW5jbHVkZSBicmVhayh3KSB7XG4gICAgLS1tYWluLWNvbnRlbnQtZ3V0dGVyOiA0OHB4O1xuICB9XG5cbiAgLS1ncmlkLWNvbHVtbnM6IDFmcjtcblxufVxuXG4vLyA9PT09PT09PT09IERBUksgVEhFTUUgPT09PT09PT09PSAvL1xuXG5ib2R5LmRhcmstdGhlbWUge1xuICAtLXRleHQ6IGhzbCgwLCAwJSwgOTAlKTtcbiAgLS10ZXh0LWhzbDogMCwgMCUsIDkwJTtcbiAgLS10ZXh0LW11dGVkOiBoc2woMCwgMCUsIDcwJSk7XG4gIC0tdGV4dC1tdXRlZC1oc2w6IDAsIDAlLCA3MCU7XG4gIC0tdGV4dC1saWdodDogaHNsKDAsIDAlLCA1NSUpO1xuICAtLXRleHQtbGlnaHQtaHNsOiAwLCAwJSwgNTUlO1xuICAtLXRleHQtZGFya2VyOiBoc2woMCwgMCUsIDEwMCUpO1xuXG4gIC0tY2FyZDogaHNsKDAsIDAlLCAxOCUpO1xuICAtLWNhcmQtaHNsOiAwLCAwJSwgMTglO1xuICAtLWNhcmQtbXV0ZWQ6IGhzbCgwLCAwJSwgMTUlKTtcbiAgLS1jYXJkLW11dGVkLWhzbDogMCwgMCUsIDE1JTtcbiAgLS1jYXJkLXRyYW5zcGFyZW50OiBoc2xhKDAsIDAlLCAxOCUsIDAuOTEpO1xuXG4gIC0tYmc6IGhzbCgwLCAwJSwgMTAlKTtcbiAgLS1iZy1oc2w6IDAsIDAlLCAxMCU7XG4gIC0tYmctbXV0ZWQ6IGhzbCgwLCAwJSwgMjAlKTtcbiAgLS1iZy1tdXRlZC1oc2w6IDAsIDAlLCAyMCU7XG4gIC0tYmctd2hpdGU6IGhzbCgwLCAwJSwgMTUlKTtcbiAgLS1iZy13aGl0ZS1oc2w6IDAsIDAlLCAxNSU7XG4gIC0tYmctYWN0aXZlOiBoc2xhKDAsIDAlLCAxMDAlLCAwLjEpO1xuXG4gIC0tbGluazogaHNsKDAsIDAlLCAxMDAlKTtcbn1cblxuLy8gVGhlbWUgdHJhbnNpdGlvbiBmb3Igc21vb3RoIGRhcmsgbW9kZSBzd2l0Y2hpbmdcbmJvZHksIC5zaWRlYmFyLXBhbmVsLCAuYmxvY2ssIC5jYXJkLCBuYXYsIGhlYWRlciwgLm1hdC1jYXJkLCAubWF0LWRpYWxvZy1jb250YWluZXIge1xuICB0cmFuc2l0aW9uOiBiYWNrZ3JvdW5kLWNvbG9yIDAuM3MgZWFzZSwgY29sb3IgMC4zcyBlYXNlLCBib3JkZXItY29sb3IgMC4zcyBlYXNlO1xufVxuXG5cbi8vID09PT09PT09PT0gUExBQ0VIT0xERVJTID09PT09PT09PT0gLy9cbi8qXG4gIFVzYWdlOlxuICBAZXh0ZW5kICVib3gtc2hhZG93O1xuKi9cblxuJWNhcmQtaGVhZGVyLXNoYWRvdyB7XG4gIGJveC1zaGFkb3c6IDAgMXB4IDFweCByZ2JhKDAsIDAsIDAsIDAuMDcpO1xufVxuXG4lY2FyZC1mb290ZXItc2hhZG93IHtcbiAgYm94LXNoYWRvdzogMCAtMXB4IDFweCByZ2JhKDAsIDAsIDAsIDAuMDcpO1xufVxuXG4lYm94LXNoYWRvdyB7XG4gIGJveC1zaGFkb3c6IDBweCA0cHggNHB4IHJnYmEoMCwgMCwgMCwgMC4wMyk7XG59XG5cbiVib3gtc2hhZG93LWJpZ2dlciB7XG4gIGJveC1zaGFkb3c6IDBweCA0cHggMzRweCByZ2JhKDAsIDAsIDAsIDAuMDQpLCAwcHggM3B4IDRweCByZ2JhKDAsIDAsIDAsIDAuMSk7XG59XG5cbiVtb2RhbC1zaGFkb3cge1xuICBib3gtc2hhZG93OiAwcHggNHB4IDM0cHggcmdiYSgwLCAwLCAwLCAwLjI0KSwgMHB4IDNweCA0cHggcmdiYSgwLCAwLCAwLCAwLjIpO1xufVxuXG4ldGZ4IHtcbiAgdHJhbnNpdGlvbjogYWxsIDAuMXM7XG59XG5cbiV0ZXh0LWVsbGlwc2lzIHtcbiAgb3ZlcmZsb3c6IGhpZGRlbjtcbiAgdGV4dC1vdmVyZmxvdzogZWxsaXBzaXM7XG4gIHdoaXRlLXNwYWNlOiBub3dyYXA7XG59XG5cbi8vIE1peGluIGZvciBjb21tb24gZmxleCBzdHlsZXNcbkBtaXhpbiBmbGV4LXNwYWNlIHtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAganVzdGlmeS1jb250ZW50OiBzcGFjZS1iZXR3ZWVuO1xufVxuXG5AbWl4aW4gZmxleC1jZW50ZXIge1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbn1cblxuLy8gTWl4aW4gZm9yIGJ1dHRvbiBzdHlsZXNcbkBtaXhpbiBidXR0b24tc3R5bGVzKCRiZy1jb2xvciwgJGJvcmRlci1jb2xvcikge1xuICBwYWRkaW5nOiBzaXplKDAuMjUpIHNpemUoMSk7XG4gIGJveC1zaXppbmc6IGJvcmRlci1ib3g7XG4gIGJhY2tncm91bmQtY29sb3I6ICRiZy1jb2xvcjtcbiAgY29sb3I6IHZhcigtLWNhcmQpO1xuICBib3JkZXItcmFkaXVzOiB2YXIoLS1yYWRpdXMpO1xuICBib3JkZXItYm90dG9tOiAycHggc29saWQgJGJvcmRlci1jb2xvcjtcbiAgdHJhbnNpdGlvbjogYmFja2dyb3VuZC1jb2xvciAwLjNzO1xuICBjdXJzb3I6IHBvaW50ZXI7XG59XG5cbi8vIE1peGluIGZvciBpY29uIHN0eWxlc1xuQG1peGluIGljb24tc3R5bGVzIHtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG4gIGhlaWdodDogc2l6ZSgxKTtcbiAgd2lkdGg6IHNpemUoMSk7XG59XG5cbi8vIE1peGluIGZvciBob3ZlciBzdHlsZXNcbkBtaXhpbiBob3Zlci1zdHlsZXMoJGJnLWNvbG9yKSB7XG4gICY6aG92ZXIge1xuICAgIGJvcmRlcjogMDtcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiAkYmctY29sb3I7XG4gIH1cbn1cblxuQG1peGluIGVkaXQtYnV0dG9ue1xuICBjb2xvcjogdmFyKC0taHViKTtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG4gIFN2Z0ljb257XG4gICAgY3Vyc29yOiBwb2ludGVyO1xuICAgIGhlaWdodDogc2l6ZSgxLjI1KTtcbiAgICB3aWR0aDogc2l6ZSgxLjI1KTtcbiAgICAmOmhvdmVyLCAmLi0tYWN0aXZle1xuICAgICAgY29sb3I6IHZhcigtLWh1Yi1kYXJrZXIpO1xuICAgIH1cbiAgfVxufVxuIiwiLypcbiAgT3ZlcnJpZGUgU0FTUycgaGFuZGxpbmcgb2YgSFNMKGEpIGNvbG9yIGZ1bmN0aW9ucywgZG9uJ3QgdG91Y2ggaXQgYW5kIGxldCBDU1MgaGFuZGxlIGl0IGl0c2VsZi5cbiAgVGhpcyB3aWxsIGVuYWJsZSB0aGUgdHJpY2sgd2l0aCB2YXJpYWJsZSBhbHBoYSBjaGFubmVscyBmb3IgQ1NTIGNvbG9yIHZhcmlhYmxlcyAoc2VlIGJlbG93KS5cbiovXG4vKlxuICBGdW5jdGlvbiBmb3IgZGVmaW5pbmcgKG5vdCBvbmx5KSB2ZXJ0aWNhbCByaHl0aG0gYnkgbXVsdGlwbGllcyBvZiAxMnB4XG4gICAgRXhhbXBsZXM6XG4gICAgd2lkdGg6IHNpemUoMik7IChlcXVhbHMgdG8gXCJ3aWR0aDogMjRweDtcIilcbiAgICBsaW5lLWhlaWdodDogc2l6ZSgzKTsgKGVxdWFscyB0byBcImxpbmUtaGVpZ2h0OiAzNnB4O1wiKVxuKi9cbi8qXG4gIFJlc3BvbnNpdml0eSBtaXhpbiBmb3IgY3VzdG9tIG1pbi13aWR0aCBzdHlsZXNcbiAgICBFeGFtcGxlczpcbiAgICBAaW5jbHVkZSBicmVhay1mcm9tKDQ1MHB4KSB7IC4uLiB9XG4qL1xuLypcbiAgU2hhcmVkIGxvYWRpbmcgc2hpbW1lci5cbiAgS2VlcCBzaXplL3JhZGl1cy9iYWNrZ3JvdW5kLWNvbG9yIGluIGNvbXBvbmVudHMgc28gdGhleSBjYW4gb3ZlcnJpZGUgcGVyLXVzZS5cbiovXG46cm9vdCB7XG4gIC8qXG4gICAgVXNhZ2U6XG4gICAgLSByZWd1bGFyIGNvbG9yczogXCJjb2xvcjogdmFyKC0taHViKTtcIlxuICAgIC0gdHJhbnNwYXJlbnQgY29sb3JzOiBcImNvbG9yOiBoc2xhKHZhcigtLWh1Yi1oc2wpLCAwLjMpO1wiIChtaW5kIHRoZSBcIi1oc2xcIiBzdWZmaXggaW4gdmFyaWFibGUpXG4gICovXG4gIC0taHViOiAjODQ1NjlmO1xuICAtLWh1Yi1oc2w6IDI3OCwgMzAlLCA0OCU7XG4gIC0taHViLWRhcmtlcjogaHNsKDI3OCwgMzQlLCAzMSUpO1xuICAtLWh1Yi1kYXJrZXItaHNsOiAyNzgsIDM0JSwgMzElO1xuICAtLWh1Yi10cmFuc3BhcmVudDogaHNsYSgyNzgsIDMwJSwgNDglLCAwLjUpO1xuICAtLW9zczogaHNsKDIsIDQ4JSwgMzklKTtcbiAgLS1vc3MtaHNsOiAyLCA0OCUsIDM5JTtcbiAgLS1vc3MtZGFya2VyOiBoc2woMiwgNTIlLCAyNSUpO1xuICAtLW9zcy1kYXJrZXItaHNsOiAyLCA1MiUsIDI1JTtcbiAgLS1lbnRlcnByaXNlOiBoc2woMTYyLCAyNCUsIDM4JSk7XG4gIC0tZW50ZXJwcmlzZS1oc2w6IDE2MiwgMjQlLCAzOCU7XG4gIC0tZW50ZXJwcmlzZS1kYXJrZXI6IGhzbCgxNjIsIDI2JSwgMjYlKTtcbiAgLS1lbnRlcnByaXNlLWRhcmtlci1oc2w6IDE2MiwgMjYlLCAyNiU7XG4gIC0tdmF1bHQ6IGhzbCgyMjksIDI1JSwgNDUlKTtcbiAgLS12YXVsdC1oc2w6IDIyOSwgMjUlLCA0NSU7XG4gIC0tdmF1bHQtZGFya2VyOiBoc2woMjMwLCAyOCUsIDMxJSk7XG4gIC0tdmF1bHQtZGFya2VyLWhzbDogMjMwLCAyOCUsIDMxJTtcbiAgLS1zZWNvbmRhcnk6IGhzbCgwLCAzJSwgNDElKTtcbiAgLS1zZWNvbmRhcnktaHNsOiAwLCAzJSwgNDElO1xuICAtLXNlY29uZGFyeS1kYXJrZXI6IGhzbCgwLCAzJSwgNDglKTtcbiAgLS1zZWNvbmRhcnktZGFya2VyLWhzbDogMCwgMyUsIDQ4JTtcbiAgLS10ZXh0OiBoc2woMCwgMyUsIDE1JSk7XG4gIC0tdGV4dC1oc2w6IDAsIDMlLCAxNSU7XG4gIC0tdGV4dC1tdXRlZDogaHNsKDAsIDMlLCA0MSUpO1xuICAtLXRleHQtbXV0ZWQtaHNsOiAwLCAzJSwgNDElO1xuICAtLXRleHQtbGlnaHQ6IGhzbCgwLCA1JSwgNjMlKTtcbiAgLS10ZXh0LWxpZ2h0LWhzbDogMCwgNSUsIDYzJTtcbiAgLS10ZXh0LWRhcmtlcjogaHNsKDAsIDMlLCAwJSk7XG4gIC0tY2FyZDogaHNsKDAsIDAlLCAxMDAlKTtcbiAgLS1jYXJkLWhzbDogMCwgMCUsIDEwMCU7XG4gIC0tY2FyZC1tdXRlZDogaHNsKDAsIDAlLCA5OCUpO1xuICAtLWNhcmQtbXV0ZWQtaHNsOiAwLCAwJSwgOTglO1xuICAtLWNhcmQtdHJhbnNwYXJlbnQ6IGhzbGEoMCwgMCUsIDEwMCUsIDAuOTEpO1xuICAtLWluZm86IGhzbCgyMDUsIDc0JSwgNTMlKTtcbiAgLS1pbmZvLWhzbDogMjA1LCA3NCUsIDUzJTtcbiAgLS1pbmZvLWRhcmtlcjogaHNsKDIwNSwgNzElLCA0MSUpO1xuICAtLWluZm8tZGFya2VyLWhzbDogMjA1LCA3MSUsIDQxJTtcbiAgLS1zdWNjZXNzOiBoc2woMTMxLCAzMSUsIDUyJSk7XG4gIC0tc3VjY2Vzcy1saWdodDogaHNsKDEzMSwgMTAwJSwgOTAlKTtcbiAgLS1zdWNjZXNzLWhzbDogMTMxLCAzMSUsIDUyJTtcbiAgLS1zdWNjZXNzLWRhcmtlcjogaHNsKDEzMCwgMzUlLCAzOSUpO1xuICAtLXN1Y2Nlc3MtZGFya2VyLWhzbDogMTMwLCAzNSUsIDM5JTtcbiAgLS13YXJuaW5nOiBoc2woNDcsIDg2JSwgNDclKTtcbiAgLS13YXJuaW5nLWhzbDogNDcsIDg2JSwgNDclO1xuICAtLWFsZXJ0OiBoc2woMiwgNTglLCA0OCUpO1xuICAtLWFsZXJ0LWRhcmtlcjogaHNsKDIsIDYzJSwgMzYlKTtcbiAgLS1hbGVydC1kYXJrZXItaHNsOiAyLCA2MyUsIDM2JTtcbiAgLS1hbGVydC1oc2w6IDIsIDU4JSwgNDglO1xuICAtLWdvbGQ6IGhzbCg1MSwgMTAwJSwgNDglKTtcbiAgLS1nb2xkLWRhcmtlcjogaHNsKDUxLCAxMDAlLCAzNiUpO1xuICAtLWdvbGQtZGFya2VyLWhzbDogNTEsIDEwMCUsIDM2JTtcbiAgLS1nb2xkLWhzbDogNTEsIDEwMCUsIDQ4JTtcbiAgLS1iZzogaHNsKDAsIDUlLCA5MyUpO1xuICAtLWJnLWhzbDogMCwgNSUsIDkzJTtcbiAgLS1iZy1tdXRlZDogaHNsKDAsIDQlLCA4OSUpO1xuICAtLWJnLW11dGVkLWhzbDogMCwgNCUsIDg5JTtcbiAgLS1iZy13aGl0ZTogaHNsKDAsIDAlLCAxMDAlKTtcbiAgLS1iZy13aGl0ZS1oc2w6IDAsIDAlLCAxMDAlO1xuICAtLWJnLWFjdGl2ZTogaHNsYSgwLCAwJSwgMCUsIDAuMSk7XG4gIC0tdXBwZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgI2IyNTViNCA1OC4zMyUsIHZhcigtLW9zcykgMTAwJSk7XG4gIC0tdXBwZXItZ3JhZGllbnQtbW9iaWxlOiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsICNiMjU1YjQgMTAwJSk7XG4gIC0tYm9yZGVyLWdyYWRpZW50OiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIGhzbGEoMjc4LCAzMCUsIDQ4JSwgMSkgMCUsIHJnYigyNDEsIDQ4LCA0MSkgMTAwJSk7XG4gIC0tZGV2aWNlLWFjdGl2ZTogaHNsYSgxMzEsIDMxJSwgNTIlLCAxKTtcbiAgLS1kZXZpY2UtaW5hY3RpdmU6IGhzbGEoMCwgMyUsIDQxJSwgMSk7XG4gIC0tZGV2aWNlLWlkbGU6IGhzbGEoNDcsIDg2JSwgNDclLCAxKTtcbiAgLS1kZXZpY2UtbW90aW9uOiBoc2xhKDIsIDU4JSwgNDglLCAxKTtcbiAgLS1tYXJrZXI6IGhzbGEoNDcsIDg2JSwgNDclLCAxKTtcbiAgLS1saW5rOiB2YXIoLS1odWIpO1xuICAtLW1lZGlhLWNvbnRyb2xzOiBoc2xhKDAsIDAlLCAxMDAlLCAxKTtcbiAgLS1tZWRpYS1jb250cm9scy1iZzogaHNsYSgwLCAwJSwgMCUsIDEpO1xuICAtLW1lZGlhLWNvbnRyb2xzLWJnLWxpZ2h0OiBoc2xhKDAsIDAlLCAwJSwgMC43KTtcbiAgLS1tZWRpYS1iYXItcHJvZ3Jlc3M6IGhzbGEoMCwgMCUsIDEwMCUsIDAuNSk7XG4gIC0tbWVkaWEtYmFyLWhvdmVyOiBoc2xhKDAsIDAlLCAxMDAlLCAwLjgpO1xuICAtLW1lZGlhLWJhci1kZXRlY3Rpb246IGhzbGEoMjc4LCAzMCUsIDQ4JSwgMSk7XG4gIC0tbWVkaWEtYmFyLWRldGVjdGlvbi1oaWdobGlnaHQ6IGhzbGEoNDcsIDg2JSwgNDclLCAxKTtcbiAgLS1yYWRpdXM6IDRweDtcbiAgLS1tYWluLWNvbnRlbnQtZ3V0dGVyOiAyNHB4O1xuICAtLWdyaWQtY29sdW1uczogMWZyO1xufVxuOnJvb3QgLmdhbWUycmVlbCB7XG4gIC0taHViOiBoc2woNDkgMTAwJSA1MCUpO1xuICAtLWh1Yi1oc2w6IDQ5IDEwMCUgNTAlO1xuICAtLWh1Yi1kYXJrZXI6IGhzbCg0OSwgMTAwJSwgNDAlKTtcbiAgLS1odWItZGFya2VyLWhzbDogNDksIDEwMCUsIDQwJTtcbiAgLS1vc3M6IGhzbCgyLCA0OCUsIDM5JSk7XG4gIC0tb3NzLWhzbDogMiwgNDglLCAzOSU7XG4gIC0tb3NzLWRhcmtlcjogaHNsKDIsIDUyJSwgMjUlKTtcbiAgLS1vc3MtZGFya2VyLWhzbDogMiwgNTIlLCAyNSU7XG4gIC0tdXBwZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG4gIC0tdXBwZXItZ3JhZGllbnQtbW9iaWxlOiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsIHZhcigtLWh1Yi1kYXJrZXIpIDEwMCUpO1xufVxuOnJvb3QgLndkYyB7XG4gIC0taHViOiBoc2woMCAwJSA1MCUpO1xuICAtLWh1Yi1oc2w6IDAgMCUgNTAlO1xuICAtLWh1Yi1kYXJrZXI6IGhzbCgwLCAwJSwgMCUpO1xuICAtLWh1Yi1kYXJrZXItaHNsOiAwLCAwJSwgMCU7XG4gIC0tb3NzOiBoc2woMiwgNDglLCAzOSUpO1xuICAtLW9zcy1oc2w6IDIsIDQ4JSwgMzklO1xuICAtLW9zcy1kYXJrZXI6IGhzbCgyLCA1MiUsIDI1JSk7XG4gIC0tb3NzLWRhcmtlci1oc2w6IDIsIDUyJSwgMjUlO1xuICAtLXVwcGVyLWdyYWRpZW50OiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsIHZhcigtLWh1Yi1kYXJrZXIpIDEwMCUpO1xuICAtLXVwcGVyLWdyYWRpZW50LW1vYmlsZTogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCB2YXIoLS1odWItZGFya2VyKSAxMDAlKTtcbn1cbkBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogNzY5cHgpIHtcbiAgOnJvb3Qge1xuICAgIC0tbWFpbi1jb250ZW50LWd1dHRlcjogMzZweDtcbiAgfVxufVxuQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAxMjE2cHgpIHtcbiAgOnJvb3Qge1xuICAgIC0tbWFpbi1jb250ZW50LWd1dHRlcjogNDhweDtcbiAgfVxufVxuXG5ib2R5LmRhcmstdGhlbWUge1xuICAtLXRleHQ6IGhzbCgwLCAwJSwgOTAlKTtcbiAgLS10ZXh0LWhzbDogMCwgMCUsIDkwJTtcbiAgLS10ZXh0LW11dGVkOiBoc2woMCwgMCUsIDcwJSk7XG4gIC0tdGV4dC1tdXRlZC1oc2w6IDAsIDAlLCA3MCU7XG4gIC0tdGV4dC1saWdodDogaHNsKDAsIDAlLCA1NSUpO1xuICAtLXRleHQtbGlnaHQtaHNsOiAwLCAwJSwgNTUlO1xuICAtLXRleHQtZGFya2VyOiBoc2woMCwgMCUsIDEwMCUpO1xuICAtLWNhcmQ6IGhzbCgwLCAwJSwgMTglKTtcbiAgLS1jYXJkLWhzbDogMCwgMCUsIDE4JTtcbiAgLS1jYXJkLW11dGVkOiBoc2woMCwgMCUsIDE1JSk7XG4gIC0tY2FyZC1tdXRlZC1oc2w6IDAsIDAlLCAxNSU7XG4gIC0tY2FyZC10cmFuc3BhcmVudDogaHNsYSgwLCAwJSwgMTglLCAwLjkxKTtcbiAgLS1iZzogaHNsKDAsIDAlLCAxMCUpO1xuICAtLWJnLWhzbDogMCwgMCUsIDEwJTtcbiAgLS1iZy1tdXRlZDogaHNsKDAsIDAlLCAyMCUpO1xuICAtLWJnLW11dGVkLWhzbDogMCwgMCUsIDIwJTtcbiAgLS1iZy13aGl0ZTogaHNsKDAsIDAlLCAxNSUpO1xuICAtLWJnLXdoaXRlLWhzbDogMCwgMCUsIDE1JTtcbiAgLS1iZy1hY3RpdmU6IGhzbGEoMCwgMCUsIDEwMCUsIDAuMSk7XG4gIC0tbGluazogaHNsKDAsIDAlLCAxMDAlKTtcbn1cblxuYm9keSwgLnNpZGViYXItcGFuZWwsIC5ibG9jaywgLmNhcmQsIG5hdiwgaGVhZGVyLCAubWF0LWNhcmQsIC5tYXQtZGlhbG9nLWNvbnRhaW5lciB7XG4gIHRyYW5zaXRpb246IGJhY2tncm91bmQtY29sb3IgMC4zcyBlYXNlLCBjb2xvciAwLjNzIGVhc2UsIGJvcmRlci1jb2xvciAwLjNzIGVhc2U7XG59XG5cbi8qXG4gIFVzYWdlOlxuICBAZXh0ZW5kICVib3gtc2hhZG93O1xuKi9cbmNvbG9yLXBpY2tlciB7XG4gIHotaW5kZXg6IDk5OTk7XG4gIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbn1cblxuLm5ldy1jYW1lcmEge1xuICBtYXJnaW4tdG9wOiAyNHB4O1xufVxuLm5ldy1jYW1lcmEgaDIge1xuICBmb250LXNpemU6IDE3cHg7XG59XG5AbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6IDc2OXB4KSB7XG4gIC5uZXctY2FtZXJhIC5ncmlkLWNvbnRhaW5lciB7XG4gICAgLS1jb2x1bW5zOiAyO1xuICAgIC0tZ2FwSDogMzZweDtcbiAgfVxufVxuLm5ldy1jYW1lcmEgLmNhbWVyYS1jb2xvciB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGFsaWduLWl0ZW1zOiBmbGV4LWVuZDtcbn1cbi5uZXctY2FtZXJhIC5jYW1lcmEtY29sb3IgSW5wdXRGaWVsZCB7XG4gIGZsZXg6IDEgMSAxMDAlO1xufVxuLm5ldy1jYW1lcmEgLmNhbWVyYS1jb2xvciBDYW1lcmFCYWRnZSB7XG4gIGZsZXg6IDAgMCAxMnB4O1xuICBtYXJnaW46IDAgMCAzMnB4IDEycHg7XG59IiwiQGltcG9ydCBcIi4uLy4uLy4uLy4uLy4uLy4uLy4uL3Njc3MvX2FwcC52YXJpYWJsZXMuc2Nzc1wiO1xuXG5jb2xvci1waWNrZXIge1xuICB6LWluZGV4OiA5OTk5O1xuICBwb3NpdGlvbjogYWJzb2x1dGU7XG59XG5cbi5uZXctY2FtZXJhIHtcbiAgbWFyZ2luLXRvcDogc2l6ZSgyKTtcblxuICBoMiB7XG4gICAgZm9udC1zaXplOiAxN3B4O1xuICB9XG5cbiAgLmdyaWQtY29udGFpbmVyIHtcbiAgICBAaW5jbHVkZSBicmVhayh0KSB7IC0tY29sdW1uczogMjsgLS1nYXBIOiAzNnB4OyB9XG4gIH1cblxuICAuY2FtZXJhLWNvbG9yIHsgLy8gY29sb3IgaW5wdXQgKyBjb2xvciBiYWRnZVxuICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgYWxpZ24taXRlbXM6IGZsZXgtZW5kO1xuICAgIElucHV0RmllbGQge1xuICAgICAgZmxleDogMSAxIDEwMCU7XG4gICAgfVxuICAgIENhbWVyYUJhZGdlIHtcbiAgICAgIGZsZXg6IDAgMCAxMnB4O1xuICAgICAgbWFyZ2luOiAwIDAgMzJweCBzaXplKDEpO1xuICAgIH1cbiAgfVxuXG59XG4iXX0= */");

/***/ }),

/***/ "./src/app/home/devices/pages/device-detail/blocks/camerainformation/camerainformation.component.ts":
/*!**********************************************************************************************************!*\
  !*** ./src/app/home/devices/pages/device-detail/blocks/camerainformation/camerainformation.component.ts ***!
  \**********************************************************************************************************/
/*! exports provided: CameraInformation */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "CameraInformation", function() { return CameraInformation; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/forms */ "./node_modules/@angular/forms/fesm5/forms.js");
/* harmony import */ var _ngrx_store__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @ngrx/store */ "./node_modules/@ngrx/store/fesm5/store.js");
/* harmony import */ var _store_actions__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../../store/actions */ "./src/app/home/devices/store/actions.ts");





var CameraInformation = /** @class */ (function () {
    function CameraInformation(store, fb) {
        this.store = store;
        this.fb = fb;
        this.mode = "edit";
        this.cameraForm = null;
        this.cameraUpdated = false;
        this.cameraFormInvalidControls = [];
        this.description = "";
        this.descriptionValue = "";
        this.color = "";
        this.colorValue = "";
        this.cameraBrand = "";
        this.cameraBrandValue = "";
        this.cameraModel = "";
        this.cameraModelValue = "";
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
                if (camera.currentValue.lastMaintenance && camera.currentValue.lastMaintenance != "0001-01-01T00:00:00Z") {
                    if (this.lastMaintenanceValue) {
                        this.cameraForm.get('lastMaintenance').setValue(this.lastMaintenanceValue);
                        this.lastMaintenance = this.lastMaintenanceValue;
                    }
                    else {
                        this.cameraForm.get('lastMaintenance').setValue(camera.currentValue.lastMaintenance);
                        this.lastMaintenance = new Date(camera.currentValue.lastMaintenance);
                    }
                }
                else {
                    this.cameraForm.get('lastMaintenance').setValue(new Date().toString());
                    this.lastMaintenance = new Date();
                }
                if (camera.currentValue.installationDate && camera.currentValue.installationDate != "0001-01-01T00:00:00Z") {
                    if (this.installationDateValue) {
                        this.cameraForm.get('installationDate').setValue(this.installationDateValue);
                        this.installationDate = this.installationDateValue;
                    }
                    else {
                        this.cameraForm.get('installationDate').setValue(camera.currentValue.installationDate);
                        this.installationDate = new Date(camera.currentValue.installationDate);
                    }
                }
                else {
                    this.cameraForm.get('installationDate').setValue(new Date().toString());
                    this.installationDate = new Date();
                }
                this.description = camera.currentValue.description;
                if (this.descriptionValue !== "") {
                    this.description = this.descriptionValue;
                }
                this.cameraForm.get('description').setValue(this.description);
                this.cameraBrand = camera.currentValue.brand;
                if (this.cameraBrandValue !== "") {
                    this.cameraBrand = this.cameraBrandValue;
                }
                this.cameraForm.get('cameraBrand').setValue(this.cameraBrand);
                this.cameraModel = camera.currentValue.model;
                if (this.cameraModelValue !== "") {
                    this.cameraModel = this.cameraModelValue;
                }
                this.cameraForm.get('cameraModel').setValue(this.cameraModel);
                this.color = camera.currentValue.color;
                if (this.colorValue !== "") {
                    this.color = this.colorValue;
                }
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
    CameraInformation.prototype.changeDescription = function (event) {
        var description = event.target.value;
        this.cameraForm.get('description').setValue(description);
        this.descriptionValue = description;
        this.description = description;
    };
    CameraInformation.prototype.changeBrand = function (brand) {
        this.cameraForm.get('cameraBrand').setValue(brand);
        this.cameraBrandValue = brand;
        this.cameraBrand = brand;
    };
    CameraInformation.prototype.changeModel = function (event) {
        var model = event.target.value;
        this.cameraForm.get('cameraModel').setValue(model);
        this.cameraModelValue = model;
        this.cameraModel = model;
    };
    CameraInformation.prototype.colorPickerChange = function (color) {
        this.cameraForm.get('color').setValue(color);
        this.colorValue = color;
    };
    CameraInformation.prototype.changeInstallationDate = function (date) {
        this.cameraForm.get('installationDate').setValue(date);
        this.installationDateValue = date;
    };
    CameraInformation.prototype.changeMaintenanceDate = function (date) {
        this.cameraForm.get('lastMaintenance').setValue(date);
        this.lastMaintenanceValue = date;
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
            template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! raw-loader!./camerainformation.component.html */ "./node_modules/raw-loader/dist/cjs.js!./src/app/home/devices/pages/device-detail/blocks/camerainformation/camerainformation.component.html")).default,
            styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! ./camerainformation.component.scss */ "./src/app/home/devices/pages/device-detail/blocks/camerainformation/camerainformation.component.scss")).default]
        }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:paramtypes", [_ngrx_store__WEBPACK_IMPORTED_MODULE_3__["Store"],
            _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormBuilder"]])
    ], CameraInformation);
    return CameraInformation;
}());



/***/ }),

/***/ "./src/app/home/devices/pages/device-detail/device-detail.component.scss":
/*!*******************************************************************************!*\
  !*** ./src/app/home/devices/pages/device-detail/device-detail.component.scss ***!
  \*******************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("/*\n  Override SASS' handling of HSL(a) color functions, don't touch it and let CSS handle it itself.\n  This will enable the trick with variable alpha channels for CSS color variables (see below).\n*/\n/*\n  Function for defining (not only) vertical rhythm by multiplies of 12px\n    Examples:\n    width: size(2); (equals to \"width: 24px;\")\n    line-height: size(3); (equals to \"line-height: 36px;\")\n*/\n/*\n  Responsivity mixin for custom min-width styles\n    Examples:\n    @include break-from(450px) { ... }\n*/\n/*\n  Shared loading shimmer.\n  Keep size/radius/background-color in components so they can override per-use.\n*/\n:root {\n  /*\n    Usage:\n    - regular colors: \"color: var(--hub);\"\n    - transparent colors: \"color: hsla(var(--hub-hsl), 0.3);\" (mind the \"-hsl\" suffix in variable)\n  */\n  --hub: #84569f;\n  --hub-hsl: 278, 30%, 48%;\n  --hub-darker: hsl(278, 34%, 31%);\n  --hub-darker-hsl: 278, 34%, 31%;\n  --hub-transparent: hsla(278, 30%, 48%, 0.5);\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --enterprise: hsl(162, 24%, 38%);\n  --enterprise-hsl: 162, 24%, 38%;\n  --enterprise-darker: hsl(162, 26%, 26%);\n  --enterprise-darker-hsl: 162, 26%, 26%;\n  --vault: hsl(229, 25%, 45%);\n  --vault-hsl: 229, 25%, 45%;\n  --vault-darker: hsl(230, 28%, 31%);\n  --vault-darker-hsl: 230, 28%, 31%;\n  --secondary: hsl(0, 3%, 41%);\n  --secondary-hsl: 0, 3%, 41%;\n  --secondary-darker: hsl(0, 3%, 48%);\n  --secondary-darker-hsl: 0, 3%, 48%;\n  --text: hsl(0, 3%, 15%);\n  --text-hsl: 0, 3%, 15%;\n  --text-muted: hsl(0, 3%, 41%);\n  --text-muted-hsl: 0, 3%, 41%;\n  --text-light: hsl(0, 5%, 63%);\n  --text-light-hsl: 0, 5%, 63%;\n  --text-darker: hsl(0, 3%, 0%);\n  --card: hsl(0, 0%, 100%);\n  --card-hsl: 0, 0%, 100%;\n  --card-muted: hsl(0, 0%, 98%);\n  --card-muted-hsl: 0, 0%, 98%;\n  --card-transparent: hsla(0, 0%, 100%, 0.91);\n  --info: hsl(205, 74%, 53%);\n  --info-hsl: 205, 74%, 53%;\n  --info-darker: hsl(205, 71%, 41%);\n  --info-darker-hsl: 205, 71%, 41%;\n  --success: hsl(131, 31%, 52%);\n  --success-light: hsl(131, 100%, 90%);\n  --success-hsl: 131, 31%, 52%;\n  --success-darker: hsl(130, 35%, 39%);\n  --success-darker-hsl: 130, 35%, 39%;\n  --warning: hsl(47, 86%, 47%);\n  --warning-hsl: 47, 86%, 47%;\n  --alert: hsl(2, 58%, 48%);\n  --alert-darker: hsl(2, 63%, 36%);\n  --alert-darker-hsl: 2, 63%, 36%;\n  --alert-hsl: 2, 58%, 48%;\n  --gold: hsl(51, 100%, 48%);\n  --gold-darker: hsl(51, 100%, 36%);\n  --gold-darker-hsl: 51, 100%, 36%;\n  --gold-hsl: 51, 100%, 48%;\n  --bg: hsl(0, 5%, 93%);\n  --bg-hsl: 0, 5%, 93%;\n  --bg-muted: hsl(0, 4%, 89%);\n  --bg-muted-hsl: 0, 4%, 89%;\n  --bg-white: hsl(0, 0%, 100%);\n  --bg-white-hsl: 0, 0%, 100%;\n  --bg-active: hsla(0, 0%, 0%, 0.1);\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, #b255b4 58.33%, var(--oss) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, #b255b4 100%);\n  --border-gradient: linear-gradient(90deg, hsla(278, 30%, 48%, 1) 0%, rgb(241, 48, 41) 100%);\n  --device-active: hsla(131, 31%, 52%, 1);\n  --device-inactive: hsla(0, 3%, 41%, 1);\n  --device-idle: hsla(47, 86%, 47%, 1);\n  --device-motion: hsla(2, 58%, 48%, 1);\n  --marker: hsla(47, 86%, 47%, 1);\n  --link: var(--hub);\n  --media-controls: hsla(0, 0%, 100%, 1);\n  --media-controls-bg: hsla(0, 0%, 0%, 1);\n  --media-controls-bg-light: hsla(0, 0%, 0%, 0.7);\n  --media-bar-progress: hsla(0, 0%, 100%, 0.5);\n  --media-bar-hover: hsla(0, 0%, 100%, 0.8);\n  --media-bar-detection: hsla(278, 30%, 48%, 1);\n  --media-bar-detection-highlight: hsla(47, 86%, 47%, 1);\n  --radius: 4px;\n  --main-content-gutter: 24px;\n  --grid-columns: 1fr;\n}\n:root .game2reel {\n  --hub: hsl(49 100% 50%);\n  --hub-hsl: 49 100% 50%;\n  --hub-darker: hsl(49, 100%, 40%);\n  --hub-darker-hsl: 49, 100%, 40%;\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n}\n:root .wdc {\n  --hub: hsl(0 0% 50%);\n  --hub-hsl: 0 0% 50%;\n  --hub-darker: hsl(0, 0%, 0%);\n  --hub-darker-hsl: 0, 0%, 0%;\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n}\n@media only screen and (min-width: 769px) {\n  :root {\n    --main-content-gutter: 36px;\n  }\n}\n@media only screen and (min-width: 1216px) {\n  :root {\n    --main-content-gutter: 48px;\n  }\n}\nbody.dark-theme {\n  --text: hsl(0, 0%, 90%);\n  --text-hsl: 0, 0%, 90%;\n  --text-muted: hsl(0, 0%, 70%);\n  --text-muted-hsl: 0, 0%, 70%;\n  --text-light: hsl(0, 0%, 55%);\n  --text-light-hsl: 0, 0%, 55%;\n  --text-darker: hsl(0, 0%, 100%);\n  --card: hsl(0, 0%, 18%);\n  --card-hsl: 0, 0%, 18%;\n  --card-muted: hsl(0, 0%, 15%);\n  --card-muted-hsl: 0, 0%, 15%;\n  --card-transparent: hsla(0, 0%, 18%, 0.91);\n  --bg: hsl(0, 0%, 10%);\n  --bg-hsl: 0, 0%, 10%;\n  --bg-muted: hsl(0, 0%, 20%);\n  --bg-muted-hsl: 0, 0%, 20%;\n  --bg-white: hsl(0, 0%, 15%);\n  --bg-white-hsl: 0, 0%, 15%;\n  --bg-active: hsla(0, 0%, 100%, 0.1);\n  --link: hsl(0, 0%, 100%);\n}\nbody, .sidebar-panel, .block, .card, nav, header, .mat-card, .mat-dialog-container {\n  transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease;\n}\n/*\n  Usage:\n  @extend %box-shadow;\n*/\n.device-detail video {\n  width: 100%;\n}\n.device-detail .no-padding p {\n  padding-top: 0;\n  margin-top: 0;\n}\n.device-detail .permission-overview {\n  margin-top: 36px;\n}\n@media only screen and (min-width: 769px) {\n  .device-detail .permission-overview {\n    margin: 0;\n  }\n}\n.device-detail .permission-overview h3.section-subtitle {\n  display: flex;\n  align-items: center;\n}\n.device-detail .permission-overview h3.section-subtitle SvgIcon {\n  margin-right: 9px;\n}\n.device-detail .permission-overview ul {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n}\n.device-detail .permission-overview ul li.tag {\n  display: inline-block;\n  font-size: 15px;\n  color: var(--text-muted);\n  border: 1px solid hsla(var(--text-muted-hsl), 0.5);\n  border-radius: var(--radius);\n  margin: 0 6px 6px 0;\n  padding: 3px 6px;\n}\n.device-detail .overview video {\n  display: block;\n  border-radius: 0 0 var(--radius) var(--radius);\n}\n.device-detail h2 {\n  font-size: 15px;\n  font-weight: 500;\n  line-height: 36px;\n  margin: 36px 0 0;\n}\n.device-detail h2:first-of-type {\n  margin: 0;\n}\n.device-detail .tag {\n  padding: 0 6px;\n  background: var(--bg-muted);\n  margin: 0 6px 6px 0;\n  border-radius: var(--radius);\n}\n.device-detail .tag.io {\n  padding: 0;\n}\n.device-detail a.io-item {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  padding: 2px 5px;\n  border-radius: var(--radius);\n  cursor: initial;\n}\n.device-detail a.io-item.status-true {\n  background-color: var(--success);\n  -webkit-animation: flash-active 1s infinite;\n  /* Safari 4+ */\n  /* Fx 5+ */\n  /* Opera 12+ */\n  animation: flash-active 1s infinite;\n  /* IE 10+, Fx 29+ */\n  color: white;\n}\n.device-detail a.io-item.status-true SvgIcon {\n  color: white;\n}\n@-webkit-keyframes flash-active {\n  0%, 49% {\n    background-color: var(--success);\n  }\n  50%, 100% {\n    background-color: #e50000;\n  }\n}\n.device-detail a.io-item SvgIcon {\n  display: inline-flex;\n  margin-right: 5px;\n}\n.device-detail a.io-item.output {\n  cursor: pointer;\n}\n.device-detail a.io-item.output:hover {\n  background-color: var(--hub);\n  border-radius: var(--radius);\n  color: white;\n}\n.device-detail a.io-item.output:hover SvgIcon {\n  color: white;\n}\n.device-detail .latest-media-wrapper {\n  padding: 12px;\n}\n.device-detail .grid {\n  display: grid !important;\n  grid-template-columns: auto auto auto;\n}\n.device-detail .grid-2 {\n  display: grid !important;\n  grid-template-columns: 25% 75%;\n}\n.device-detail div.memory {\n  margin: 0 12px 0 0;\n  padding: 2px 5px;\n  font-size: 12px;\n  font-family: monospace;\n}\n.device-detail .list-box {\n  margin: 0 5px 5px;\n  padding: 2px 3px;\n  border-radius: var(--radius);\n  background-color: var(--bg);\n  box-shadow: var(--shadow);\n  overflow: auto;\n  font-size: 12px;\n  font-family: monospace;\n}\n.device-detail .list-box a {\n  color: var(--text-muted);\n  text-decoration: none;\n}\n.device-detail .list-box a:hover {\n  color: var(--text);\n}\n.device-detail progressbar {\n  width: 100%;\n}\n.device-detail .release span {\n  background-color: var(--bg-muted);\n  border-radius: var(--radius);\n  padding: 0 3.6px;\n  font-size: 0.9em;\n  font-family: monospace;\n}\n.device-detail .release span a {\n  color: var(--text-muted);\n  text-decoration: none;\n}\n.device-detail .release span a:hover {\n  color: var(--text);\n}\n.device-detail .site-location agm-map {\n  height: 200px;\n}\n@media only screen and (min-width: 1408px) {\n  .device-detail .site-location agm-map {\n    height: 300px;\n  }\n}\n.device-detail InfoBox {\n  display: block;\n  cursor: pointer;\n  margin: 0 0 24px;\n}\n@media only screen and (min-width: 1024px) {\n  .device-detail .details-overview .table .item .title {\n    flex: 0 0 140px;\n  }\n}\n.device-detail .details-overview .agent-version {\n  margin: 0 6px 0 12px;\n}\n.device-detail .details-overview .agent-version SvgIcon {\n  padding: 0 6px 0 0;\n  color: var(--text-muted);\n}\n.device-detail .details-overview .agent-version span {\n  color: var(--text-muted);\n}\n.device-detail .details-overview camerabullet {\n  display: inline-block;\n}\n.device-detail .details-overview .value.id {\n  word-break: break-word;\n  font-family: monospace;\n  font-size: 0.9em;\n}\n.device-detail .details-overview .badge {\n  display: flex;\n  align-items: center;\n}\n.device-detail .details-overview .badge sitebadge {\n  margin-left: 5px;\n}\n.device-detail .loading {\n  display: flex;\n  position: relative;\n  height: 150px;\n}\n.device-detail .loading .loader {\n  border-radius: 50%;\n  color: var(--bg-muted);\n  font-size: 8px;\n  text-indent: -99999em;\n  margin: auto;\n  position: absolute;\n  top: 0;\n  bottom: 0;\n  left: 0;\n  right: 0;\n  width: 10em;\n  height: 10em;\n  box-shadow: inset 0 0 0 2px;\n  transform: translateZ(0);\n}\n.device-detail .loading .loader:before, .device-detail .loading .loader:after {\n  position: absolute;\n  content: \"\";\n  border-radius: 50%;\n}\n.device-detail .loading .loader:before {\n  width: 5.2em;\n  height: 10.2em;\n  background: var(--card-muted);\n  border-radius: 10.2em 0 0 10.2em;\n  top: -0.1em;\n  left: -0.1em;\n  transform-origin: 5.1em 5.1em;\n  -webkit-animation: load2 2s infinite ease 1.5s;\n          animation: load2 2s infinite ease 1.5s;\n}\n.device-detail .loading .loader:after {\n  width: 5.2em;\n  height: 10.2em;\n  background: var(--card-muted);\n  border-radius: 0 10.2em 10.2em 0;\n  top: -0.1em;\n  left: 4.9em;\n  transform-origin: 0.1em 5.1em;\n  -webkit-animation: load2 2s infinite ease;\n          animation: load2 2s infinite ease;\n}\n@-webkit-keyframes load2 {\n  0% {\n    transform: rotate(0deg);\n  }\n  100% {\n    transform: rotate(360deg);\n  }\n}\n@keyframes load2 {\n  0% {\n    transform: rotate(0deg);\n  }\n  100% {\n    transform: rotate(360deg);\n  }\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi9hcHAva2VyYmVyb3Mubmcvc3JjL3Njc3MvX2FwcC52YXJpYWJsZXMuc2NzcyIsInNyYy9hcHAvaG9tZS9kZXZpY2VzL3BhZ2VzL2RldmljZS1kZXRhaWwvZGV2aWNlLWRldGFpbC5jb21wb25lbnQuc2NzcyIsIi9hcHAva2VyYmVyb3Mubmcvc3JjL2FwcC9ob21lL2RldmljZXMvcGFnZXMvZGV2aWNlLWRldGFpbC9kZXZpY2UtZGV0YWlsLmNvbXBvbmVudC5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUdBOzs7Q0FBQTtBQU1BOzs7OztDQUFBO0FBNkNBOzs7O0NBQUE7QUFTQTs7O0NBQUE7QUEyQkE7RUFHRTs7OztHQUFBO0VBT0EsY0FBQTtFQUNBLHdCQUFBO0VBQ0EsZ0NBQUE7RUFDQSwrQkFBQTtFQUNBLDJDQUFBO0VBQ0EsdUJBQUE7RUFDQSxzQkFBQTtFQUNBLDhCQUFBO0VBQ0EsNkJBQUE7RUFFQSxnQ0FBQTtFQUNBLCtCQUFBO0VBQ0EsdUNBQUE7RUFDQSxzQ0FBQTtFQUNBLDJCQUFBO0VBQ0EsMEJBQUE7RUFDQSxrQ0FBQTtFQUNBLGlDQUFBO0VBRUEsNEJBQUE7RUFDQSwyQkFBQTtFQUNBLG1DQUFBO0VBQ0Esa0NBQUE7RUFFQSx1QkFBQTtFQUNBLHNCQUFBO0VBQ0EsNkJBQUE7RUFDQSw0QkFBQTtFQUNBLDZCQUFBO0VBQ0EsNEJBQUE7RUFDQSw2QkFBQTtFQUVBLHdCQUFBO0VBQ0EsdUJBQUE7RUFDQSw2QkFBQTtFQUNBLDRCQUFBO0VBQ0EsMkNBQUE7RUFFQSwwQkFBQTtFQUNBLHlCQUFBO0VBQ0EsaUNBQUE7RUFDQSxnQ0FBQTtFQUNBLDZCQUFBO0VBQ0Esb0NBQUE7RUFDQSw0QkFBQTtFQUNBLG9DQUFBO0VBQ0EsbUNBQUE7RUFDQSw0QkFBQTtFQUNBLDJCQUFBO0VBQ0EseUJBQUE7RUFDQSxnQ0FBQTtFQUNBLCtCQUFBO0VBQ0Esd0JBQUE7RUFDQSwwQkFBQTtFQUNBLGlDQUFBO0VBQ0EsZ0NBQUE7RUFDQSx5QkFBQTtFQUVBLHFCQUFBO0VBQ0Esb0JBQUE7RUFDQSwyQkFBQTtFQUNBLDBCQUFBO0VBQ0EsNEJBQUE7RUFDQSwyQkFBQTtFQUNBLGlDQUFBO0VBRUEsd0ZBQUE7RUFDQSw0RUFBQTtFQUVBLDJGQUFBO0VBRUEsdUNBQUE7RUFDQSxzQ0FBQTtFQUNBLG9DQUFBO0VBQ0EscUNBQUE7RUFFQSwrQkFBQTtFQUVBLGtCQUFBO0VBRUEsc0NBQUE7RUFDQSx1Q0FBQTtFQUNBLCtDQUFBO0VBQ0EsNENBQUE7RUFDQSx5Q0FBQTtFQUNBLDZDQUFBO0VBQ0Esc0RBQUE7RUFtQ0EsYUFBQTtFQUVBLDJCQUFBO0VBUUEsbUJBQUE7QUNoSUY7QURzRkU7RUFDRSx1QkFBQTtFQUNBLHNCQUFBO0VBQ0EsZ0NBQUE7RUFDQSwrQkFBQTtFQUNBLHVCQUFBO0VBQ0Esc0JBQUE7RUFDQSw4QkFBQTtFQUNBLDZCQUFBO0VBRUEsK0VBQUE7RUFDQSxzRkFBQTtBQ3JGSjtBRHdGRTtFQUNFLG9CQUFBO0VBQ0EsbUJBQUE7RUFDQSw0QkFBQTtFQUNBLDJCQUFBO0VBQ0EsdUJBQUE7RUFDQSxzQkFBQTtFQUNBLDhCQUFBO0VBQ0EsNkJBQUE7RUFFQSwrRUFBQTtFQUNBLHNGQUFBO0FDdkZKO0FENUZJO0VBdURKO0lBdUlJLDJCQUFBO0VDOUZGO0FBQ0Y7QUQzRkk7RUFpREo7SUEwSUksMkJBQUE7RUM1RkY7QUFDRjtBRG9HQTtFQUNFLHVCQUFBO0VBQ0Esc0JBQUE7RUFDQSw2QkFBQTtFQUNBLDRCQUFBO0VBQ0EsNkJBQUE7RUFDQSw0QkFBQTtFQUNBLCtCQUFBO0VBRUEsdUJBQUE7RUFDQSxzQkFBQTtFQUNBLDZCQUFBO0VBQ0EsNEJBQUE7RUFDQSwwQ0FBQTtFQUVBLHFCQUFBO0VBQ0Esb0JBQUE7RUFDQSwyQkFBQTtFQUNBLDBCQUFBO0VBQ0EsMkJBQUE7RUFDQSwwQkFBQTtFQUNBLG1DQUFBO0VBRUEsd0JBQUE7QUNwR0Y7QUR3R0E7RUFDRSwrRUFBQTtBQ3JHRjtBRDBHQTs7O0NBQUE7QUUzUUU7RUFDRSxXQUFBO0FEd0tKO0FDcEtJO0VBQ0UsY0FBQTtFQUNBLGFBQUE7QURzS047QUNsS0U7RUFDRSxnQkFBQTtBRG9LSjtBRGhKSTtFRXJCRjtJQUVzQixTQUFBO0VEdUt0QjtBQUNGO0FDdktJO0VBQ0UsYUFBQTtFQUNBLG1CQUFBO0FEeUtOO0FDeEtNO0VBQVUsaUJBQUE7QUQyS2hCO0FDektJO0VBQ0UsZ0JBQUE7RUFDQSxTQUFBO0VBQ0EsVUFBQTtBRDJLTjtBQzFLTTtFQUNFLHFCQUFBO0VBQ0EsZUFBQTtFQUNBLHdCQUFBO0VBQ0Esa0RBQUE7RUFDQSw0QkFBQTtFQUNBLG1CQUFBO0VBQ0EsZ0JBQUE7QUQ0S1I7QUNyS0k7RUFDRSxjQUFBO0VBQ0EsOENBQUE7QUR1S047QUNuS0U7RUFDRSxlQUFBO0VBQ0EsZ0JBQUE7RUFDQSxpQkFBQTtFQUNBLGdCQUFBO0FEcUtKO0FDcEtJO0VBQ0UsU0FBQTtBRHNLTjtBQ2xLRTtFQUNFLGNBQUE7RUFDQSwyQkFBQTtFQUNBLG1CQUFBO0VBQ0EsNEJBQUE7QURvS0o7QUNqS0U7RUFDRSxVQUFBO0FEbUtKO0FDaEtFO0VBQ0UsYUFBQTtFQUNBLHVCQUFBO0VBQ0EsbUJBQUE7RUFDQSxnQkFBQTtFQUNBLDRCQUFBO0VBQ0EsZUFBQTtBRGtLSjtBQ2hLSTtFQUNFLGdDQUFBO0VBQ0EsMkNBQUE7RUFBOEMsY0FBQTtFQUNILFVBQUE7RUFDRixjQUFBO0VBQ3pDLG1DQUFBO0VBQXNDLG1CQUFBO0VBQ3RDLFlBQUE7QURzS047QUNwS007RUFDRSxZQUFBO0FEc0tSO0FDbEtJO0VBQ0U7SUFDRSxnQ0FBQTtFRG9LTjtFQ2xLSTtJQUNFLHlCQUFBO0VEb0tOO0FBQ0Y7QUNqS0k7RUFDRSxvQkFBQTtFQUNBLGlCQUFBO0FEbUtOO0FDaEtJO0VBQ0UsZUFBQTtBRGtLTjtBQy9KSTtFQUNFLDRCQUFBO0VBQ0EsNEJBQUE7RUFDQSxZQUFBO0FEaUtOO0FDL0pNO0VBQ0UsWUFBQTtBRGlLUjtBQzNKRTtFQUNFLGFBQUE7QUQ2Sko7QUMxSkU7RUFDRSx3QkFBQTtFQUNBLHFDQUFBO0FENEpKO0FDekpFO0VBQ0Usd0JBQUE7RUFDQSw4QkFBQTtBRDJKSjtBQ3hKRTtFQUNFLGtCQUFBO0VBQ0EsZ0JBQUE7RUFDQSxlQUFBO0VBQ0Esc0JBQUE7QUQwSko7QUN2SkU7RUFDRSxpQkFBQTtFQUNBLGdCQUFBO0VBQ0EsNEJBQUE7RUFDQSwyQkFBQTtFQUNBLHlCQUFBO0VBQ0EsY0FBQTtFQUNBLGVBQUE7RUFDQSxzQkFBQTtBRHlKSjtBQ3RKSTtFQUNFLHdCQUFBO0VBQ0EscUJBQUE7QUR3Sk47QUN2Sk07RUFBVSxrQkFBQTtBRDBKaEI7QUN0SkU7RUFDRSxXQUFBO0FEd0pKO0FDckpFO0VBQ0UsaUNBQUE7RUFDQSw0QkFBQTtFQUNBLGdCQUFBO0VBQ0EsZ0JBQUE7RUFDQSxzQkFBQTtBRHVKSjtBQ3JKSTtFQUNFLHdCQUFBO0VBQ0EscUJBQUE7QUR1Sk47QUN0Sk07RUFBVSxrQkFBQTtBRHlKaEI7QUNuSkk7RUFDRSxhQUFBO0FEcUpOO0FEM1JJO0VFcUlBO0lBRXNCLGFBQUE7RUR3SnhCO0FBQ0Y7QUNySkU7RUFDRSxjQUFBO0VBQ0EsZUFBQTtFQUNBLGdCQUFBO0FEdUpKO0FEM1NJO0VFNEpJO0lBQ3NCLGVBQUE7RURrSjVCO0FBQ0Y7QUM5SUk7RUFDRSxvQkFBQTtBRGdKTjtBQy9JTTtFQUNFLGtCQUFBO0VBQ0Esd0JBQUE7QURpSlI7QUMvSU07RUFBTyx3QkFBQTtBRGtKYjtBQy9JSTtFQUNFLHFCQUFBO0FEaUpOO0FDNUlNO0VBQ0Usc0JBQUE7RUFDQSxzQkFBQTtFQUNBLGdCQUFBO0FEOElSO0FDMUlJO0VBQ0UsYUFBQTtFQUNBLG1CQUFBO0FENElOO0FDMUlNO0VBQ0UsZ0JBQUE7QUQ0SVI7QUN2SUU7RUFFRSxhQUFBO0VBQ0Esa0JBQUE7RUFDQSxhQUFBO0FEd0lKO0FDdElJO0VBQ0Usa0JBQUE7RUFDQSxzQkFBQTtFQUNBLGNBQUE7RUFDQSxxQkFBQTtFQUNBLFlBQUE7RUFDQSxrQkFBQTtFQUFvQixNQUFBO0VBQVEsU0FBQTtFQUFXLE9BQUE7RUFBUyxRQUFBO0VBQ2hELFdBQUE7RUFDQSxZQUFBO0VBQ0EsMkJBQUE7RUFDQSx3QkFBQTtBRDRJTjtBQzNJTTtFQUVFLGtCQUFBO0VBQ0EsV0FBQTtFQUNBLGtCQUFBO0FENElSO0FDMUlNO0VBQ0UsWUFBQTtFQUNBLGNBQUE7RUFDQSw2QkFBQTtFQUNBLGdDQUFBO0VBQ0EsV0FBQTtFQUNBLFlBQUE7RUFDQSw2QkFBQTtFQUNBLDhDQUFBO1VBQUEsc0NBQUE7QUQ0SVI7QUMxSU07RUFDRSxZQUFBO0VBQ0EsY0FBQTtFQUNBLDZCQUFBO0VBQ0EsZ0NBQUE7RUFDQSxXQUFBO0VBQ0EsV0FBQTtFQUNBLDZCQUFBO0VBQ0EseUNBQUE7VUFBQSxpQ0FBQTtBRDRJUjtBQ3pJSTtFQUNFO0lBQUssdUJBQUE7RUQ0SVQ7RUMzSUk7SUFBTyx5QkFBQTtFRDhJWDtBQUNGO0FDakpJO0VBQ0U7SUFBSyx1QkFBQTtFRDRJVDtFQzNJSTtJQUFPLHlCQUFBO0VEOElYO0FBQ0YiLCJmaWxlIjoic3JjL2FwcC9ob21lL2RldmljZXMvcGFnZXMvZGV2aWNlLWRldGFpbC9kZXZpY2UtZGV0YWlsLmNvbXBvbmVudC5zY3NzIiwic291cmNlc0NvbnRlbnQiOlsiXG4vLyA9PT09PT09PT09IEZVTkNUSU9OUyAmIE1JWElOUyA9PT09PT09PT09IC8vXG5cbi8qXG4gIE92ZXJyaWRlIFNBU1MnIGhhbmRsaW5nIG9mIEhTTChhKSBjb2xvciBmdW5jdGlvbnMsIGRvbid0IHRvdWNoIGl0IGFuZCBsZXQgQ1NTIGhhbmRsZSBpdCBpdHNlbGYuXG4gIFRoaXMgd2lsbCBlbmFibGUgdGhlIHRyaWNrIHdpdGggdmFyaWFibGUgYWxwaGEgY2hhbm5lbHMgZm9yIENTUyBjb2xvciB2YXJpYWJsZXMgKHNlZSBiZWxvdykuXG4qL1xuQGZ1bmN0aW9uIGhzbGEoJGFyZ3MuLi4pIHsgQHJldHVybiAjeydoc2xhKCN7JGFyZ3N9KSd9OyB9XG5cbi8qXG4gIEZ1bmN0aW9uIGZvciBkZWZpbmluZyAobm90IG9ubHkpIHZlcnRpY2FsIHJoeXRobSBieSBtdWx0aXBsaWVzIG9mIDEycHhcbiAgICBFeGFtcGxlczpcbiAgICB3aWR0aDogc2l6ZSgyKTsgKGVxdWFscyB0byBcIndpZHRoOiAyNHB4O1wiKVxuICAgIGxpbmUtaGVpZ2h0OiBzaXplKDMpOyAoZXF1YWxzIHRvIFwibGluZS1oZWlnaHQ6IDM2cHg7XCIpXG4qL1xuQGZ1bmN0aW9uIHNpemUoJG11bHRpcGxpZXIpIHtcbiAgQHJldHVybiAkbXVsdGlwbGllciAqIDEycHg7XG59XG5cbi8vIEJ1bG1hIGJyZWFrcG9pbnRzXG4kZ2FwOiAzMnB4O1xuJG1vYmlsZTogNDgwcHg7XG4kdGFibGV0OiA3NjlweDtcbiRkZXNrdG9wOlx0OTYwcHggKyAoMiAqICRnYXApO1xuJHdpZGVzY3JlZW46XHQxMTUycHggKyAoMiAqICRnYXApO1xuJGZ1bGxoZDogMTM0NHB4ICsgKDIgKiAkZ2FwKTtcbiRzdXBlcndpZGU6IDE5MjBweCArICgyICogJGdhcCk7XG4kdWx0cmF3aWRlOiAyNDAwcHggKyAoMiAqICRnYXApO1xuXG4vLyBSZXNwb25zaXZlIG1peGluIChCdWxtYSdzKVxuQG1peGluIGJyZWFrKCRtZWRpYSkge1xuICBAaWYgJG1lZGlhID09IG0ge1xuICAgIEBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogJG1vYmlsZSkgeyBAY29udGVudDsgfVxuICB9XG4gIEBlbHNlIGlmICRtZWRpYSA9PSB0IHtcbiAgICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICR0YWJsZXQpIHsgQGNvbnRlbnQ7IH1cbiAgfVxuICBAZWxzZSBpZiAkbWVkaWEgPT0gZCB7XG4gICAgQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAkZGVza3RvcCkgeyBAY29udGVudDsgfVxuICB9XG4gIEBlbHNlIGlmICRtZWRpYSA9PSB3IHtcbiAgICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICR3aWRlc2NyZWVuKSB7IEBjb250ZW50OyB9XG4gIH1cbiAgQGVsc2UgaWYgJG1lZGlhID09IGYge1xuICAgIEBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogJGZ1bGxoZCkgeyBAY29udGVudDsgfVxuICB9XG4gIEBlbHNlIGlmICRtZWRpYSA9PSBzIHtcbiAgICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICRzdXBlcndpZGUpIHsgQGNvbnRlbnQ7IH1cbiAgfVxuICBAZWxzZSBpZiAkbWVkaWEgPT0gdSB7XG4gICAgQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAkdWx0cmF3aWRlKSB7IEBjb250ZW50OyB9XG4gIH1cbn1cblxuLypcbiAgUmVzcG9uc2l2aXR5IG1peGluIGZvciBjdXN0b20gbWluLXdpZHRoIHN0eWxlc1xuICAgIEV4YW1wbGVzOlxuICAgIEBpbmNsdWRlIGJyZWFrLWZyb20oNDUwcHgpIHsgLi4uIH1cbiovXG5AbWl4aW4gYnJlYWstZnJvbSgkc2l6ZSkge1xuICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICRzaXplKSB7IEBjb250ZW50OyB9XG59XG5cbi8qXG4gIFNoYXJlZCBsb2FkaW5nIHNoaW1tZXIuXG4gIEtlZXAgc2l6ZS9yYWRpdXMvYmFja2dyb3VuZC1jb2xvciBpbiBjb21wb25lbnRzIHNvIHRoZXkgY2FuIG92ZXJyaWRlIHBlci11c2UuXG4qL1xuQG1peGluIGxvYWRpbmctc2hpbW1lcihcbiAgJGR1cmF0aW9uOiAycyxcbiAgJHRpbWluZzogZWFzZS1pbi1vdXQsXG4gICRhbmdsZTogOTBkZWcsXG4gICRzdGFydDogaHNsYSh2YXIoLS1jYXJkLWhzbCksIDAuODIpLFxuICAkbWlkZGxlOiBoc2xhKHZhcigtLXRleHQtbGlnaHQtaHNsKSwgMC4xMiksXG4gICRlbmQ6IGhzbGEodmFyKC0tY2FyZC1oc2wpLCAwLjgyKSxcbiAgJGJhY2tncm91bmQtc2l6ZTogMjAwJSAxMDAlXG4pIHtcbiAgYmFja2dyb3VuZC1pbWFnZTogbGluZWFyLWdyYWRpZW50KFxuICAgICRhbmdsZSxcbiAgICAkc3RhcnQgMCUsXG4gICAgJG1pZGRsZSA1MCUsXG4gICAgJGVuZCAxMDAlXG4gICk7XG4gIGJhY2tncm91bmQtc2l6ZTogJGJhY2tncm91bmQtc2l6ZTtcbiAgYW5pbWF0aW9uOiBsb2FkaW5nLWFuaW1hdGlvbiAkZHVyYXRpb24gJHRpbWluZyBpbmZpbml0ZTtcbiAgd2lsbC1jaGFuZ2U6IGJhY2tncm91bmQtcG9zaXRpb247XG59XG5cblxuLy8gPT09PT09PT09PSBWQVJJQUJMRVMgPT09PT09PT09PSAvL1xuXG46cm9vdCB7XG5cbiAgLy8gLS0tLS0tLS0tLSBDT0xPUlMgLS0tLS0tLS0tLSAvL1xuICAvKlxuICAgIFVzYWdlOlxuICAgIC0gcmVndWxhciBjb2xvcnM6IFwiY29sb3I6IHZhcigtLWh1Yik7XCJcbiAgICAtIHRyYW5zcGFyZW50IGNvbG9yczogXCJjb2xvcjogaHNsYSh2YXIoLS1odWItaHNsKSwgMC4zKTtcIiAobWluZCB0aGUgXCItaHNsXCIgc3VmZml4IGluIHZhcmlhYmxlKVxuICAqL1xuXG4gIC8vIEhVQlxuICAtLWh1YjogIzg0NTY5ZjtcbiAgLS1odWItaHNsOiAyNzgsIDMwJSwgNDglO1xuICAtLWh1Yi1kYXJrZXI6IGhzbCgyNzgsIDM0JSwgMzElKTtcbiAgLS1odWItZGFya2VyLWhzbDogMjc4LCAzNCUsIDMxJTtcbiAgLS1odWItdHJhbnNwYXJlbnQ6IGhzbGEoMjc4LCAzMCUsIDQ4JSwgMC41KTtcbiAgLS1vc3M6IGhzbCgyLCA0OCUsIDM5JSk7XG4gIC0tb3NzLWhzbDogMiwgNDglLCAzOSU7XG4gIC0tb3NzLWRhcmtlcjogaHNsKDIsIDUyJSwgMjUlKTtcbiAgLS1vc3MtZGFya2VyLWhzbDogMiwgNTIlLCAyNSU7XG5cbiAgLS1lbnRlcnByaXNlOiBoc2woMTYyLCAyNCUsIDM4JSk7XG4gIC0tZW50ZXJwcmlzZS1oc2w6IDE2MiwgMjQlLCAzOCU7XG4gIC0tZW50ZXJwcmlzZS1kYXJrZXI6IGhzbCgxNjIsIDI2JSwgMjYlKTtcbiAgLS1lbnRlcnByaXNlLWRhcmtlci1oc2w6IDE2MiwgMjYlLCAyNiU7XG4gIC0tdmF1bHQ6IGhzbCgyMjksIDI1JSwgNDUlKTtcbiAgLS12YXVsdC1oc2w6IDIyOSwgMjUlLCA0NSU7XG4gIC0tdmF1bHQtZGFya2VyOiBoc2woMjMwLCAyOCUsIDMxJSk7XG4gIC0tdmF1bHQtZGFya2VyLWhzbDogMjMwLCAyOCUsIDMxJTtcblxuICAtLXNlY29uZGFyeTogaHNsKDAsIDMlLCA0MSUpO1xuICAtLXNlY29uZGFyeS1oc2w6IDAsIDMlLCA0MSU7XG4gIC0tc2Vjb25kYXJ5LWRhcmtlcjogaHNsKDAsIDMlLCA0OCUpO1xuICAtLXNlY29uZGFyeS1kYXJrZXItaHNsOiAwLCAzJSwgNDglO1xuXG4gIC0tdGV4dDogaHNsKDAsIDMlLCAxNSUpO1xuICAtLXRleHQtaHNsOiAwLCAzJSwgMTUlO1xuICAtLXRleHQtbXV0ZWQ6IGhzbCgwLCAzJSwgNDElKTtcbiAgLS10ZXh0LW11dGVkLWhzbDogMCwgMyUsIDQxJTtcbiAgLS10ZXh0LWxpZ2h0OiBoc2woMCwgNSUsIDYzJSk7XG4gIC0tdGV4dC1saWdodC1oc2w6IDAsIDUlLCA2MyU7XG4gIC0tdGV4dC1kYXJrZXI6IGhzbCgwLCAzJSwgMCUpO1xuXG4gIC0tY2FyZDogaHNsKDAsIDAlLCAxMDAlKTtcbiAgLS1jYXJkLWhzbDogMCwgMCUsIDEwMCU7XG4gIC0tY2FyZC1tdXRlZDogaHNsKDAsIDAlLCA5OCUpO1xuICAtLWNhcmQtbXV0ZWQtaHNsOiAwLCAwJSwgOTglO1xuICAtLWNhcmQtdHJhbnNwYXJlbnQ6IGhzbGEoMCwgMCUsIDEwMCUsIDAuOTEpO1xuXG4gIC0taW5mbzogaHNsKDIwNSwgNzQlLCA1MyUpO1xuICAtLWluZm8taHNsOiAyMDUsIDc0JSwgNTMlO1xuICAtLWluZm8tZGFya2VyOiBoc2woMjA1LCA3MSUsIDQxJSk7XG4gIC0taW5mby1kYXJrZXItaHNsOiAyMDUsIDcxJSwgNDElO1xuICAtLXN1Y2Nlc3M6IGhzbCgxMzEsIDMxJSwgNTIlKTtcbiAgLS1zdWNjZXNzLWxpZ2h0OiBoc2woMTMxLCAxMDAlLCA5MCUpO1xuICAtLXN1Y2Nlc3MtaHNsOiAxMzEsIDMxJSwgNTIlO1xuICAtLXN1Y2Nlc3MtZGFya2VyOiBoc2woMTMwLCAzNSUsIDM5JSk7XG4gIC0tc3VjY2Vzcy1kYXJrZXItaHNsOiAxMzAsIDM1JSwgMzklO1xuICAtLXdhcm5pbmc6IGhzbCg0NywgODYlLCA0NyUpO1xuICAtLXdhcm5pbmctaHNsOiA0NywgODYlLCA0NyU7XG4gIC0tYWxlcnQ6IGhzbCgyLCA1OCUsIDQ4JSk7XG4gIC0tYWxlcnQtZGFya2VyOiBoc2woMiwgNjMlLCAzNiUpO1xuICAtLWFsZXJ0LWRhcmtlci1oc2w6IDIsIDYzJSwgMzYlO1xuICAtLWFsZXJ0LWhzbDogMiwgNTglLCA0OCU7XG4gIC0tZ29sZDogaHNsKDUxLCAxMDAlLCA0OCUpO1xuICAtLWdvbGQtZGFya2VyOiBoc2woNTEsIDEwMCUsIDM2JSk7XG4gIC0tZ29sZC1kYXJrZXItaHNsOiA1MSwgMTAwJSwgMzYlO1xuICAtLWdvbGQtaHNsOiA1MSwgMTAwJSwgNDglO1xuXG4gIC0tYmc6IGhzbCgwLCA1JSwgOTMlKTtcbiAgLS1iZy1oc2w6IDAsIDUlLCA5MyU7XG4gIC0tYmctbXV0ZWQ6IGhzbCgwLCA0JSwgODklKTtcbiAgLS1iZy1tdXRlZC1oc2w6IDAsIDQlLCA4OSU7XG4gIC0tYmctd2hpdGU6IGhzbCgwLCAwJSwgMTAwJSk7XG4gIC0tYmctd2hpdGUtaHNsOiAwLCAwJSwgMTAwJTtcbiAgLS1iZy1hY3RpdmU6IGhzbGEoMCwgMCUsIDAlLCAwLjEpO1xuXG4gIC0tdXBwZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgI2IyNTViNCA1OC4zMyUsIHZhcigtLW9zcykgMTAwJSk7XG4gIC0tdXBwZXItZ3JhZGllbnQtbW9iaWxlOiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsICNiMjU1YjQgMTAwJSk7XG5cbiAgLS1ib3JkZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgaHNsYSgyNzgsIDMwJSwgNDglLCAxKSAwJSwgcmdiKDI0MSwgNDgsIDQxKSAxMDAlKTtcblxuICAtLWRldmljZS1hY3RpdmU6IGhzbGEoMTMxLCAzMSUsIDUyJSwgMSk7XG4gIC0tZGV2aWNlLWluYWN0aXZlOiBoc2xhKDAsIDMlLCA0MSUsIDEpO1xuICAtLWRldmljZS1pZGxlOiBoc2xhKDQ3LCA4NiUsIDQ3JSwgMSk7XG4gIC0tZGV2aWNlLW1vdGlvbjogaHNsYSgyLCA1OCUsIDQ4JSwgMSk7XG5cbiAgLS1tYXJrZXI6IGhzbGEoNDcsIDg2JSwgNDclLCAxKTtcblxuICAtLWxpbms6IHZhcigtLWh1Yik7XG5cbiAgLS1tZWRpYS1jb250cm9sczogaHNsYSgwLCAwJSwgMTAwJSwgMSk7XG4gIC0tbWVkaWEtY29udHJvbHMtYmc6IGhzbGEoMCwgMCUsIDAlLCAxKTtcbiAgLS1tZWRpYS1jb250cm9scy1iZy1saWdodDogaHNsYSgwLCAwJSwgMCUsIDAuNyk7XG4gIC0tbWVkaWEtYmFyLXByb2dyZXNzOiBoc2xhKDAsIDAlLCAxMDAlLCAwLjUpO1xuICAtLW1lZGlhLWJhci1ob3ZlcjogaHNsYSgwLCAwJSwgMTAwJSwgMC44KTtcbiAgLS1tZWRpYS1iYXItZGV0ZWN0aW9uOiBoc2xhKDI3OCwgMzAlLCA0OCUsIDEpO1xuICAtLW1lZGlhLWJhci1kZXRlY3Rpb24taGlnaGxpZ2h0OiBoc2xhKDQ3LCA4NiUsIDQ3JSwgMSk7XG5cbiAgLy8gR0FNRTJSRUVMXG4gIC5nYW1lMnJlZWwge1xuICAgIC0taHViOiBoc2woNDkgMTAwJSA1MCUpO1xuICAgIC0taHViLWhzbDogNDkgMTAwJSA1MCU7XG4gICAgLS1odWItZGFya2VyOiBoc2woNDksIDEwMCUsIDQwJSk7XG4gICAgLS1odWItZGFya2VyLWhzbDogNDksIDEwMCUsIDQwJTtcbiAgICAtLW9zczogaHNsKDIsIDQ4JSwgMzklKTtcbiAgICAtLW9zcy1oc2w6IDIsIDQ4JSwgMzklO1xuICAgIC0tb3NzLWRhcmtlcjogaHNsKDIsIDUyJSwgMjUlKTtcbiAgICAtLW9zcy1kYXJrZXItaHNsOiAyLCA1MiUsIDI1JTtcblxuICAgIC0tdXBwZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG4gICAgLS11cHBlci1ncmFkaWVudC1tb2JpbGU6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG4gIH1cblxuICAud2RjIHtcbiAgICAtLWh1YjogaHNsKDAgMCUgNTAlKTtcbiAgICAtLWh1Yi1oc2w6IDAgMCUgNTAlO1xuICAgIC0taHViLWRhcmtlcjogaHNsKDAsIDAlLCAwJSk7XG4gICAgLS1odWItZGFya2VyLWhzbDogMCwgMCUsIDAlO1xuICAgIC0tb3NzOiBoc2woMiwgNDglLCAzOSUpO1xuICAgIC0tb3NzLWhzbDogMiwgNDglLCAzOSU7XG4gICAgLS1vc3MtZGFya2VyOiBoc2woMiwgNTIlLCAyNSUpO1xuICAgIC0tb3NzLWRhcmtlci1oc2w6IDIsIDUyJSwgMjUlO1xuXG4gICAgLS11cHBlci1ncmFkaWVudDogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCB2YXIoLS1odWItZGFya2VyKSAxMDAlKTtcbiAgICAtLXVwcGVyLWdyYWRpZW50LW1vYmlsZTogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCB2YXIoLS1odWItZGFya2VyKSAxMDAlKTtcbiAgfVxuXG5cblxuICAvLyAtLS0tLS0tLS0tIFVJIC0tLS0tLS0tLS0gLy9cblxuICAtLXJhZGl1czogNHB4O1xuXG4gIC0tbWFpbi1jb250ZW50LWd1dHRlcjogMjRweDsgLy8gbWFyZ2lucyBiZXR3ZWVuIG1haW4gY29udGVudCBhbmQgc2lkZWJhci92aWV3cG9ydFxuICBAaW5jbHVkZSBicmVhayh0KSB7XG4gICAgLS1tYWluLWNvbnRlbnQtZ3V0dGVyOiAzNnB4O1xuICB9XG4gIEBpbmNsdWRlIGJyZWFrKHcpIHtcbiAgICAtLW1haW4tY29udGVudC1ndXR0ZXI6IDQ4cHg7XG4gIH1cblxuICAtLWdyaWQtY29sdW1uczogMWZyO1xuXG59XG5cbi8vID09PT09PT09PT0gREFSSyBUSEVNRSA9PT09PT09PT09IC8vXG5cbmJvZHkuZGFyay10aGVtZSB7XG4gIC0tdGV4dDogaHNsKDAsIDAlLCA5MCUpO1xuICAtLXRleHQtaHNsOiAwLCAwJSwgOTAlO1xuICAtLXRleHQtbXV0ZWQ6IGhzbCgwLCAwJSwgNzAlKTtcbiAgLS10ZXh0LW11dGVkLWhzbDogMCwgMCUsIDcwJTtcbiAgLS10ZXh0LWxpZ2h0OiBoc2woMCwgMCUsIDU1JSk7XG4gIC0tdGV4dC1saWdodC1oc2w6IDAsIDAlLCA1NSU7XG4gIC0tdGV4dC1kYXJrZXI6IGhzbCgwLCAwJSwgMTAwJSk7XG5cbiAgLS1jYXJkOiBoc2woMCwgMCUsIDE4JSk7XG4gIC0tY2FyZC1oc2w6IDAsIDAlLCAxOCU7XG4gIC0tY2FyZC1tdXRlZDogaHNsKDAsIDAlLCAxNSUpO1xuICAtLWNhcmQtbXV0ZWQtaHNsOiAwLCAwJSwgMTUlO1xuICAtLWNhcmQtdHJhbnNwYXJlbnQ6IGhzbGEoMCwgMCUsIDE4JSwgMC45MSk7XG5cbiAgLS1iZzogaHNsKDAsIDAlLCAxMCUpO1xuICAtLWJnLWhzbDogMCwgMCUsIDEwJTtcbiAgLS1iZy1tdXRlZDogaHNsKDAsIDAlLCAyMCUpO1xuICAtLWJnLW11dGVkLWhzbDogMCwgMCUsIDIwJTtcbiAgLS1iZy13aGl0ZTogaHNsKDAsIDAlLCAxNSUpO1xuICAtLWJnLXdoaXRlLWhzbDogMCwgMCUsIDE1JTtcbiAgLS1iZy1hY3RpdmU6IGhzbGEoMCwgMCUsIDEwMCUsIDAuMSk7XG5cbiAgLS1saW5rOiBoc2woMCwgMCUsIDEwMCUpO1xufVxuXG4vLyBUaGVtZSB0cmFuc2l0aW9uIGZvciBzbW9vdGggZGFyayBtb2RlIHN3aXRjaGluZ1xuYm9keSwgLnNpZGViYXItcGFuZWwsIC5ibG9jaywgLmNhcmQsIG5hdiwgaGVhZGVyLCAubWF0LWNhcmQsIC5tYXQtZGlhbG9nLWNvbnRhaW5lciB7XG4gIHRyYW5zaXRpb246IGJhY2tncm91bmQtY29sb3IgMC4zcyBlYXNlLCBjb2xvciAwLjNzIGVhc2UsIGJvcmRlci1jb2xvciAwLjNzIGVhc2U7XG59XG5cblxuLy8gPT09PT09PT09PSBQTEFDRUhPTERFUlMgPT09PT09PT09PSAvL1xuLypcbiAgVXNhZ2U6XG4gIEBleHRlbmQgJWJveC1zaGFkb3c7XG4qL1xuXG4lY2FyZC1oZWFkZXItc2hhZG93IHtcbiAgYm94LXNoYWRvdzogMCAxcHggMXB4IHJnYmEoMCwgMCwgMCwgMC4wNyk7XG59XG5cbiVjYXJkLWZvb3Rlci1zaGFkb3cge1xuICBib3gtc2hhZG93OiAwIC0xcHggMXB4IHJnYmEoMCwgMCwgMCwgMC4wNyk7XG59XG5cbiVib3gtc2hhZG93IHtcbiAgYm94LXNoYWRvdzogMHB4IDRweCA0cHggcmdiYSgwLCAwLCAwLCAwLjAzKTtcbn1cblxuJWJveC1zaGFkb3ctYmlnZ2VyIHtcbiAgYm94LXNoYWRvdzogMHB4IDRweCAzNHB4IHJnYmEoMCwgMCwgMCwgMC4wNCksIDBweCAzcHggNHB4IHJnYmEoMCwgMCwgMCwgMC4xKTtcbn1cblxuJW1vZGFsLXNoYWRvdyB7XG4gIGJveC1zaGFkb3c6IDBweCA0cHggMzRweCByZ2JhKDAsIDAsIDAsIDAuMjQpLCAwcHggM3B4IDRweCByZ2JhKDAsIDAsIDAsIDAuMik7XG59XG5cbiV0Zngge1xuICB0cmFuc2l0aW9uOiBhbGwgMC4xcztcbn1cblxuJXRleHQtZWxsaXBzaXMge1xuICBvdmVyZmxvdzogaGlkZGVuO1xuICB0ZXh0LW92ZXJmbG93OiBlbGxpcHNpcztcbiAgd2hpdGUtc3BhY2U6IG5vd3JhcDtcbn1cblxuLy8gTWl4aW4gZm9yIGNvbW1vbiBmbGV4IHN0eWxlc1xuQG1peGluIGZsZXgtc3BhY2Uge1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWJldHdlZW47XG59XG5cbkBtaXhpbiBmbGV4LWNlbnRlciB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGp1c3RpZnktY29udGVudDogY2VudGVyO1xufVxuXG4vLyBNaXhpbiBmb3IgYnV0dG9uIHN0eWxlc1xuQG1peGluIGJ1dHRvbi1zdHlsZXMoJGJnLWNvbG9yLCAkYm9yZGVyLWNvbG9yKSB7XG4gIHBhZGRpbmc6IHNpemUoMC4yNSkgc2l6ZSgxKTtcbiAgYm94LXNpemluZzogYm9yZGVyLWJveDtcbiAgYmFja2dyb3VuZC1jb2xvcjogJGJnLWNvbG9yO1xuICBjb2xvcjogdmFyKC0tY2FyZCk7XG4gIGJvcmRlci1yYWRpdXM6IHZhcigtLXJhZGl1cyk7XG4gIGJvcmRlci1ib3R0b206IDJweCBzb2xpZCAkYm9yZGVyLWNvbG9yO1xuICB0cmFuc2l0aW9uOiBiYWNrZ3JvdW5kLWNvbG9yIDAuM3M7XG4gIGN1cnNvcjogcG9pbnRlcjtcbn1cblxuLy8gTWl4aW4gZm9yIGljb24gc3R5bGVzXG5AbWl4aW4gaWNvbi1zdHlsZXMge1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgaGVpZ2h0OiBzaXplKDEpO1xuICB3aWR0aDogc2l6ZSgxKTtcbn1cblxuLy8gTWl4aW4gZm9yIGhvdmVyIHN0eWxlc1xuQG1peGluIGhvdmVyLXN0eWxlcygkYmctY29sb3IpIHtcbiAgJjpob3ZlciB7XG4gICAgYm9yZGVyOiAwO1xuICAgIGJhY2tncm91bmQtY29sb3I6ICRiZy1jb2xvcjtcbiAgfVxufVxuXG5AbWl4aW4gZWRpdC1idXR0b257XG4gIGNvbG9yOiB2YXIoLS1odWIpO1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgU3ZnSWNvbntcbiAgICBjdXJzb3I6IHBvaW50ZXI7XG4gICAgaGVpZ2h0OiBzaXplKDEuMjUpO1xuICAgIHdpZHRoOiBzaXplKDEuMjUpO1xuICAgICY6aG92ZXIsICYuLS1hY3RpdmV7XG4gICAgICBjb2xvcjogdmFyKC0taHViLWRhcmtlcik7XG4gICAgfVxuICB9XG59XG4iLCIvKlxuICBPdmVycmlkZSBTQVNTJyBoYW5kbGluZyBvZiBIU0woYSkgY29sb3IgZnVuY3Rpb25zLCBkb24ndCB0b3VjaCBpdCBhbmQgbGV0IENTUyBoYW5kbGUgaXQgaXRzZWxmLlxuICBUaGlzIHdpbGwgZW5hYmxlIHRoZSB0cmljayB3aXRoIHZhcmlhYmxlIGFscGhhIGNoYW5uZWxzIGZvciBDU1MgY29sb3IgdmFyaWFibGVzIChzZWUgYmVsb3cpLlxuKi9cbi8qXG4gIEZ1bmN0aW9uIGZvciBkZWZpbmluZyAobm90IG9ubHkpIHZlcnRpY2FsIHJoeXRobSBieSBtdWx0aXBsaWVzIG9mIDEycHhcbiAgICBFeGFtcGxlczpcbiAgICB3aWR0aDogc2l6ZSgyKTsgKGVxdWFscyB0byBcIndpZHRoOiAyNHB4O1wiKVxuICAgIGxpbmUtaGVpZ2h0OiBzaXplKDMpOyAoZXF1YWxzIHRvIFwibGluZS1oZWlnaHQ6IDM2cHg7XCIpXG4qL1xuLypcbiAgUmVzcG9uc2l2aXR5IG1peGluIGZvciBjdXN0b20gbWluLXdpZHRoIHN0eWxlc1xuICAgIEV4YW1wbGVzOlxuICAgIEBpbmNsdWRlIGJyZWFrLWZyb20oNDUwcHgpIHsgLi4uIH1cbiovXG4vKlxuICBTaGFyZWQgbG9hZGluZyBzaGltbWVyLlxuICBLZWVwIHNpemUvcmFkaXVzL2JhY2tncm91bmQtY29sb3IgaW4gY29tcG9uZW50cyBzbyB0aGV5IGNhbiBvdmVycmlkZSBwZXItdXNlLlxuKi9cbjpyb290IHtcbiAgLypcbiAgICBVc2FnZTpcbiAgICAtIHJlZ3VsYXIgY29sb3JzOiBcImNvbG9yOiB2YXIoLS1odWIpO1wiXG4gICAgLSB0cmFuc3BhcmVudCBjb2xvcnM6IFwiY29sb3I6IGhzbGEodmFyKC0taHViLWhzbCksIDAuMyk7XCIgKG1pbmQgdGhlIFwiLWhzbFwiIHN1ZmZpeCBpbiB2YXJpYWJsZSlcbiAgKi9cbiAgLS1odWI6ICM4NDU2OWY7XG4gIC0taHViLWhzbDogMjc4LCAzMCUsIDQ4JTtcbiAgLS1odWItZGFya2VyOiBoc2woMjc4LCAzNCUsIDMxJSk7XG4gIC0taHViLWRhcmtlci1oc2w6IDI3OCwgMzQlLCAzMSU7XG4gIC0taHViLXRyYW5zcGFyZW50OiBoc2xhKDI3OCwgMzAlLCA0OCUsIDAuNSk7XG4gIC0tb3NzOiBoc2woMiwgNDglLCAzOSUpO1xuICAtLW9zcy1oc2w6IDIsIDQ4JSwgMzklO1xuICAtLW9zcy1kYXJrZXI6IGhzbCgyLCA1MiUsIDI1JSk7XG4gIC0tb3NzLWRhcmtlci1oc2w6IDIsIDUyJSwgMjUlO1xuICAtLWVudGVycHJpc2U6IGhzbCgxNjIsIDI0JSwgMzglKTtcbiAgLS1lbnRlcnByaXNlLWhzbDogMTYyLCAyNCUsIDM4JTtcbiAgLS1lbnRlcnByaXNlLWRhcmtlcjogaHNsKDE2MiwgMjYlLCAyNiUpO1xuICAtLWVudGVycHJpc2UtZGFya2VyLWhzbDogMTYyLCAyNiUsIDI2JTtcbiAgLS12YXVsdDogaHNsKDIyOSwgMjUlLCA0NSUpO1xuICAtLXZhdWx0LWhzbDogMjI5LCAyNSUsIDQ1JTtcbiAgLS12YXVsdC1kYXJrZXI6IGhzbCgyMzAsIDI4JSwgMzElKTtcbiAgLS12YXVsdC1kYXJrZXItaHNsOiAyMzAsIDI4JSwgMzElO1xuICAtLXNlY29uZGFyeTogaHNsKDAsIDMlLCA0MSUpO1xuICAtLXNlY29uZGFyeS1oc2w6IDAsIDMlLCA0MSU7XG4gIC0tc2Vjb25kYXJ5LWRhcmtlcjogaHNsKDAsIDMlLCA0OCUpO1xuICAtLXNlY29uZGFyeS1kYXJrZXItaHNsOiAwLCAzJSwgNDglO1xuICAtLXRleHQ6IGhzbCgwLCAzJSwgMTUlKTtcbiAgLS10ZXh0LWhzbDogMCwgMyUsIDE1JTtcbiAgLS10ZXh0LW11dGVkOiBoc2woMCwgMyUsIDQxJSk7XG4gIC0tdGV4dC1tdXRlZC1oc2w6IDAsIDMlLCA0MSU7XG4gIC0tdGV4dC1saWdodDogaHNsKDAsIDUlLCA2MyUpO1xuICAtLXRleHQtbGlnaHQtaHNsOiAwLCA1JSwgNjMlO1xuICAtLXRleHQtZGFya2VyOiBoc2woMCwgMyUsIDAlKTtcbiAgLS1jYXJkOiBoc2woMCwgMCUsIDEwMCUpO1xuICAtLWNhcmQtaHNsOiAwLCAwJSwgMTAwJTtcbiAgLS1jYXJkLW11dGVkOiBoc2woMCwgMCUsIDk4JSk7XG4gIC0tY2FyZC1tdXRlZC1oc2w6IDAsIDAlLCA5OCU7XG4gIC0tY2FyZC10cmFuc3BhcmVudDogaHNsYSgwLCAwJSwgMTAwJSwgMC45MSk7XG4gIC0taW5mbzogaHNsKDIwNSwgNzQlLCA1MyUpO1xuICAtLWluZm8taHNsOiAyMDUsIDc0JSwgNTMlO1xuICAtLWluZm8tZGFya2VyOiBoc2woMjA1LCA3MSUsIDQxJSk7XG4gIC0taW5mby1kYXJrZXItaHNsOiAyMDUsIDcxJSwgNDElO1xuICAtLXN1Y2Nlc3M6IGhzbCgxMzEsIDMxJSwgNTIlKTtcbiAgLS1zdWNjZXNzLWxpZ2h0OiBoc2woMTMxLCAxMDAlLCA5MCUpO1xuICAtLXN1Y2Nlc3MtaHNsOiAxMzEsIDMxJSwgNTIlO1xuICAtLXN1Y2Nlc3MtZGFya2VyOiBoc2woMTMwLCAzNSUsIDM5JSk7XG4gIC0tc3VjY2Vzcy1kYXJrZXItaHNsOiAxMzAsIDM1JSwgMzklO1xuICAtLXdhcm5pbmc6IGhzbCg0NywgODYlLCA0NyUpO1xuICAtLXdhcm5pbmctaHNsOiA0NywgODYlLCA0NyU7XG4gIC0tYWxlcnQ6IGhzbCgyLCA1OCUsIDQ4JSk7XG4gIC0tYWxlcnQtZGFya2VyOiBoc2woMiwgNjMlLCAzNiUpO1xuICAtLWFsZXJ0LWRhcmtlci1oc2w6IDIsIDYzJSwgMzYlO1xuICAtLWFsZXJ0LWhzbDogMiwgNTglLCA0OCU7XG4gIC0tZ29sZDogaHNsKDUxLCAxMDAlLCA0OCUpO1xuICAtLWdvbGQtZGFya2VyOiBoc2woNTEsIDEwMCUsIDM2JSk7XG4gIC0tZ29sZC1kYXJrZXItaHNsOiA1MSwgMTAwJSwgMzYlO1xuICAtLWdvbGQtaHNsOiA1MSwgMTAwJSwgNDglO1xuICAtLWJnOiBoc2woMCwgNSUsIDkzJSk7XG4gIC0tYmctaHNsOiAwLCA1JSwgOTMlO1xuICAtLWJnLW11dGVkOiBoc2woMCwgNCUsIDg5JSk7XG4gIC0tYmctbXV0ZWQtaHNsOiAwLCA0JSwgODklO1xuICAtLWJnLXdoaXRlOiBoc2woMCwgMCUsIDEwMCUpO1xuICAtLWJnLXdoaXRlLWhzbDogMCwgMCUsIDEwMCU7XG4gIC0tYmctYWN0aXZlOiBoc2xhKDAsIDAlLCAwJSwgMC4xKTtcbiAgLS11cHBlci1ncmFkaWVudDogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCAjYjI1NWI0IDU4LjMzJSwgdmFyKC0tb3NzKSAxMDAlKTtcbiAgLS11cHBlci1ncmFkaWVudC1tb2JpbGU6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgI2IyNTViNCAxMDAlKTtcbiAgLS1ib3JkZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgaHNsYSgyNzgsIDMwJSwgNDglLCAxKSAwJSwgcmdiKDI0MSwgNDgsIDQxKSAxMDAlKTtcbiAgLS1kZXZpY2UtYWN0aXZlOiBoc2xhKDEzMSwgMzElLCA1MiUsIDEpO1xuICAtLWRldmljZS1pbmFjdGl2ZTogaHNsYSgwLCAzJSwgNDElLCAxKTtcbiAgLS1kZXZpY2UtaWRsZTogaHNsYSg0NywgODYlLCA0NyUsIDEpO1xuICAtLWRldmljZS1tb3Rpb246IGhzbGEoMiwgNTglLCA0OCUsIDEpO1xuICAtLW1hcmtlcjogaHNsYSg0NywgODYlLCA0NyUsIDEpO1xuICAtLWxpbms6IHZhcigtLWh1Yik7XG4gIC0tbWVkaWEtY29udHJvbHM6IGhzbGEoMCwgMCUsIDEwMCUsIDEpO1xuICAtLW1lZGlhLWNvbnRyb2xzLWJnOiBoc2xhKDAsIDAlLCAwJSwgMSk7XG4gIC0tbWVkaWEtY29udHJvbHMtYmctbGlnaHQ6IGhzbGEoMCwgMCUsIDAlLCAwLjcpO1xuICAtLW1lZGlhLWJhci1wcm9ncmVzczogaHNsYSgwLCAwJSwgMTAwJSwgMC41KTtcbiAgLS1tZWRpYS1iYXItaG92ZXI6IGhzbGEoMCwgMCUsIDEwMCUsIDAuOCk7XG4gIC0tbWVkaWEtYmFyLWRldGVjdGlvbjogaHNsYSgyNzgsIDMwJSwgNDglLCAxKTtcbiAgLS1tZWRpYS1iYXItZGV0ZWN0aW9uLWhpZ2hsaWdodDogaHNsYSg0NywgODYlLCA0NyUsIDEpO1xuICAtLXJhZGl1czogNHB4O1xuICAtLW1haW4tY29udGVudC1ndXR0ZXI6IDI0cHg7XG4gIC0tZ3JpZC1jb2x1bW5zOiAxZnI7XG59XG46cm9vdCAuZ2FtZTJyZWVsIHtcbiAgLS1odWI6IGhzbCg0OSAxMDAlIDUwJSk7XG4gIC0taHViLWhzbDogNDkgMTAwJSA1MCU7XG4gIC0taHViLWRhcmtlcjogaHNsKDQ5LCAxMDAlLCA0MCUpO1xuICAtLWh1Yi1kYXJrZXItaHNsOiA0OSwgMTAwJSwgNDAlO1xuICAtLW9zczogaHNsKDIsIDQ4JSwgMzklKTtcbiAgLS1vc3MtaHNsOiAyLCA0OCUsIDM5JTtcbiAgLS1vc3MtZGFya2VyOiBoc2woMiwgNTIlLCAyNSUpO1xuICAtLW9zcy1kYXJrZXItaHNsOiAyLCA1MiUsIDI1JTtcbiAgLS11cHBlci1ncmFkaWVudDogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCB2YXIoLS1odWItZGFya2VyKSAxMDAlKTtcbiAgLS11cHBlci1ncmFkaWVudC1tb2JpbGU6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG59XG46cm9vdCAud2RjIHtcbiAgLS1odWI6IGhzbCgwIDAlIDUwJSk7XG4gIC0taHViLWhzbDogMCAwJSA1MCU7XG4gIC0taHViLWRhcmtlcjogaHNsKDAsIDAlLCAwJSk7XG4gIC0taHViLWRhcmtlci1oc2w6IDAsIDAlLCAwJTtcbiAgLS1vc3M6IGhzbCgyLCA0OCUsIDM5JSk7XG4gIC0tb3NzLWhzbDogMiwgNDglLCAzOSU7XG4gIC0tb3NzLWRhcmtlcjogaHNsKDIsIDUyJSwgMjUlKTtcbiAgLS1vc3MtZGFya2VyLWhzbDogMiwgNTIlLCAyNSU7XG4gIC0tdXBwZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG4gIC0tdXBwZXItZ3JhZGllbnQtbW9iaWxlOiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsIHZhcigtLWh1Yi1kYXJrZXIpIDEwMCUpO1xufVxuQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiA3NjlweCkge1xuICA6cm9vdCB7XG4gICAgLS1tYWluLWNvbnRlbnQtZ3V0dGVyOiAzNnB4O1xuICB9XG59XG5AbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6IDEyMTZweCkge1xuICA6cm9vdCB7XG4gICAgLS1tYWluLWNvbnRlbnQtZ3V0dGVyOiA0OHB4O1xuICB9XG59XG5cbmJvZHkuZGFyay10aGVtZSB7XG4gIC0tdGV4dDogaHNsKDAsIDAlLCA5MCUpO1xuICAtLXRleHQtaHNsOiAwLCAwJSwgOTAlO1xuICAtLXRleHQtbXV0ZWQ6IGhzbCgwLCAwJSwgNzAlKTtcbiAgLS10ZXh0LW11dGVkLWhzbDogMCwgMCUsIDcwJTtcbiAgLS10ZXh0LWxpZ2h0OiBoc2woMCwgMCUsIDU1JSk7XG4gIC0tdGV4dC1saWdodC1oc2w6IDAsIDAlLCA1NSU7XG4gIC0tdGV4dC1kYXJrZXI6IGhzbCgwLCAwJSwgMTAwJSk7XG4gIC0tY2FyZDogaHNsKDAsIDAlLCAxOCUpO1xuICAtLWNhcmQtaHNsOiAwLCAwJSwgMTglO1xuICAtLWNhcmQtbXV0ZWQ6IGhzbCgwLCAwJSwgMTUlKTtcbiAgLS1jYXJkLW11dGVkLWhzbDogMCwgMCUsIDE1JTtcbiAgLS1jYXJkLXRyYW5zcGFyZW50OiBoc2xhKDAsIDAlLCAxOCUsIDAuOTEpO1xuICAtLWJnOiBoc2woMCwgMCUsIDEwJSk7XG4gIC0tYmctaHNsOiAwLCAwJSwgMTAlO1xuICAtLWJnLW11dGVkOiBoc2woMCwgMCUsIDIwJSk7XG4gIC0tYmctbXV0ZWQtaHNsOiAwLCAwJSwgMjAlO1xuICAtLWJnLXdoaXRlOiBoc2woMCwgMCUsIDE1JSk7XG4gIC0tYmctd2hpdGUtaHNsOiAwLCAwJSwgMTUlO1xuICAtLWJnLWFjdGl2ZTogaHNsYSgwLCAwJSwgMTAwJSwgMC4xKTtcbiAgLS1saW5rOiBoc2woMCwgMCUsIDEwMCUpO1xufVxuXG5ib2R5LCAuc2lkZWJhci1wYW5lbCwgLmJsb2NrLCAuY2FyZCwgbmF2LCBoZWFkZXIsIC5tYXQtY2FyZCwgLm1hdC1kaWFsb2ctY29udGFpbmVyIHtcbiAgdHJhbnNpdGlvbjogYmFja2dyb3VuZC1jb2xvciAwLjNzIGVhc2UsIGNvbG9yIDAuM3MgZWFzZSwgYm9yZGVyLWNvbG9yIDAuM3MgZWFzZTtcbn1cblxuLypcbiAgVXNhZ2U6XG4gIEBleHRlbmQgJWJveC1zaGFkb3c7XG4qL1xuLmRldmljZS1kZXRhaWwgdmlkZW8ge1xuICB3aWR0aDogMTAwJTtcbn1cbi5kZXZpY2UtZGV0YWlsIC5uby1wYWRkaW5nIHAge1xuICBwYWRkaW5nLXRvcDogMDtcbiAgbWFyZ2luLXRvcDogMDtcbn1cbi5kZXZpY2UtZGV0YWlsIC5wZXJtaXNzaW9uLW92ZXJ2aWV3IHtcbiAgbWFyZ2luLXRvcDogMzZweDtcbn1cbkBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogNzY5cHgpIHtcbiAgLmRldmljZS1kZXRhaWwgLnBlcm1pc3Npb24tb3ZlcnZpZXcge1xuICAgIG1hcmdpbjogMDtcbiAgfVxufVxuLmRldmljZS1kZXRhaWwgLnBlcm1pc3Npb24tb3ZlcnZpZXcgaDMuc2VjdGlvbi1zdWJ0aXRsZSB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG59XG4uZGV2aWNlLWRldGFpbCAucGVybWlzc2lvbi1vdmVydmlldyBoMy5zZWN0aW9uLXN1YnRpdGxlIFN2Z0ljb24ge1xuICBtYXJnaW4tcmlnaHQ6IDlweDtcbn1cbi5kZXZpY2UtZGV0YWlsIC5wZXJtaXNzaW9uLW92ZXJ2aWV3IHVsIHtcbiAgbGlzdC1zdHlsZTogbm9uZTtcbiAgbWFyZ2luOiAwO1xuICBwYWRkaW5nOiAwO1xufVxuLmRldmljZS1kZXRhaWwgLnBlcm1pc3Npb24tb3ZlcnZpZXcgdWwgbGkudGFnIHtcbiAgZGlzcGxheTogaW5saW5lLWJsb2NrO1xuICBmb250LXNpemU6IDE1cHg7XG4gIGNvbG9yOiB2YXIoLS10ZXh0LW11dGVkKTtcbiAgYm9yZGVyOiAxcHggc29saWQgaHNsYSh2YXIoLS10ZXh0LW11dGVkLWhzbCksIDAuNSk7XG4gIGJvcmRlci1yYWRpdXM6IHZhcigtLXJhZGl1cyk7XG4gIG1hcmdpbjogMCA2cHggNnB4IDA7XG4gIHBhZGRpbmc6IDNweCA2cHg7XG59XG4uZGV2aWNlLWRldGFpbCAub3ZlcnZpZXcgdmlkZW8ge1xuICBkaXNwbGF5OiBibG9jaztcbiAgYm9yZGVyLXJhZGl1czogMCAwIHZhcigtLXJhZGl1cykgdmFyKC0tcmFkaXVzKTtcbn1cbi5kZXZpY2UtZGV0YWlsIGgyIHtcbiAgZm9udC1zaXplOiAxNXB4O1xuICBmb250LXdlaWdodDogNTAwO1xuICBsaW5lLWhlaWdodDogMzZweDtcbiAgbWFyZ2luOiAzNnB4IDAgMDtcbn1cbi5kZXZpY2UtZGV0YWlsIGgyOmZpcnN0LW9mLXR5cGUge1xuICBtYXJnaW46IDA7XG59XG4uZGV2aWNlLWRldGFpbCAudGFnIHtcbiAgcGFkZGluZzogMCA2cHg7XG4gIGJhY2tncm91bmQ6IHZhcigtLWJnLW11dGVkKTtcbiAgbWFyZ2luOiAwIDZweCA2cHggMDtcbiAgYm9yZGVyLXJhZGl1czogdmFyKC0tcmFkaXVzKTtcbn1cbi5kZXZpY2UtZGV0YWlsIC50YWcuaW8ge1xuICBwYWRkaW5nOiAwO1xufVxuLmRldmljZS1kZXRhaWwgYS5pby1pdGVtIHtcbiAgZGlzcGxheTogZmxleDtcbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIHBhZGRpbmc6IDJweCA1cHg7XG4gIGJvcmRlci1yYWRpdXM6IHZhcigtLXJhZGl1cyk7XG4gIGN1cnNvcjogaW5pdGlhbDtcbn1cbi5kZXZpY2UtZGV0YWlsIGEuaW8taXRlbS5zdGF0dXMtdHJ1ZSB7XG4gIGJhY2tncm91bmQtY29sb3I6IHZhcigtLXN1Y2Nlc3MpO1xuICAtd2Via2l0LWFuaW1hdGlvbjogZmxhc2gtYWN0aXZlIDFzIGluZmluaXRlO1xuICAvKiBTYWZhcmkgNCsgKi9cbiAgLW1vei1hbmltYXRpb246IGZsYXNoLWFjdGl2ZSAxcyBpbmZpbml0ZTtcbiAgLyogRnggNSsgKi9cbiAgLW8tYW5pbWF0aW9uOiBmbGFzaC1hY3RpdmUgMXMgaW5maW5pdGU7XG4gIC8qIE9wZXJhIDEyKyAqL1xuICBhbmltYXRpb246IGZsYXNoLWFjdGl2ZSAxcyBpbmZpbml0ZTtcbiAgLyogSUUgMTArLCBGeCAyOSsgKi9cbiAgY29sb3I6IHdoaXRlO1xufVxuLmRldmljZS1kZXRhaWwgYS5pby1pdGVtLnN0YXR1cy10cnVlIFN2Z0ljb24ge1xuICBjb2xvcjogd2hpdGU7XG59XG5ALXdlYmtpdC1rZXlmcmFtZXMgZmxhc2gtYWN0aXZlIHtcbiAgMCUsIDQ5JSB7XG4gICAgYmFja2dyb3VuZC1jb2xvcjogdmFyKC0tc3VjY2Vzcyk7XG4gIH1cbiAgNTAlLCAxMDAlIHtcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjZTUwMDAwO1xuICB9XG59XG4uZGV2aWNlLWRldGFpbCBhLmlvLWl0ZW0gU3ZnSWNvbiB7XG4gIGRpc3BsYXk6IGlubGluZS1mbGV4O1xuICBtYXJnaW4tcmlnaHQ6IDVweDtcbn1cbi5kZXZpY2UtZGV0YWlsIGEuaW8taXRlbS5vdXRwdXQge1xuICBjdXJzb3I6IHBvaW50ZXI7XG59XG4uZGV2aWNlLWRldGFpbCBhLmlvLWl0ZW0ub3V0cHV0OmhvdmVyIHtcbiAgYmFja2dyb3VuZC1jb2xvcjogdmFyKC0taHViKTtcbiAgYm9yZGVyLXJhZGl1czogdmFyKC0tcmFkaXVzKTtcbiAgY29sb3I6IHdoaXRlO1xufVxuLmRldmljZS1kZXRhaWwgYS5pby1pdGVtLm91dHB1dDpob3ZlciBTdmdJY29uIHtcbiAgY29sb3I6IHdoaXRlO1xufVxuLmRldmljZS1kZXRhaWwgLmxhdGVzdC1tZWRpYS13cmFwcGVyIHtcbiAgcGFkZGluZzogMTJweDtcbn1cbi5kZXZpY2UtZGV0YWlsIC5ncmlkIHtcbiAgZGlzcGxheTogZ3JpZCAhaW1wb3J0YW50O1xuICBncmlkLXRlbXBsYXRlLWNvbHVtbnM6IGF1dG8gYXV0byBhdXRvO1xufVxuLmRldmljZS1kZXRhaWwgLmdyaWQtMiB7XG4gIGRpc3BsYXk6IGdyaWQgIWltcG9ydGFudDtcbiAgZ3JpZC10ZW1wbGF0ZS1jb2x1bW5zOiAyNSUgNzUlO1xufVxuLmRldmljZS1kZXRhaWwgZGl2Lm1lbW9yeSB7XG4gIG1hcmdpbjogMCAxMnB4IDAgMDtcbiAgcGFkZGluZzogMnB4IDVweDtcbiAgZm9udC1zaXplOiAxMnB4O1xuICBmb250LWZhbWlseTogbW9ub3NwYWNlO1xufVxuLmRldmljZS1kZXRhaWwgLmxpc3QtYm94IHtcbiAgbWFyZ2luOiAwIDVweCA1cHg7XG4gIHBhZGRpbmc6IDJweCAzcHg7XG4gIGJvcmRlci1yYWRpdXM6IHZhcigtLXJhZGl1cyk7XG4gIGJhY2tncm91bmQtY29sb3I6IHZhcigtLWJnKTtcbiAgYm94LXNoYWRvdzogdmFyKC0tc2hhZG93KTtcbiAgb3ZlcmZsb3c6IGF1dG87XG4gIGZvbnQtc2l6ZTogMTJweDtcbiAgZm9udC1mYW1pbHk6IG1vbm9zcGFjZTtcbn1cbi5kZXZpY2UtZGV0YWlsIC5saXN0LWJveCBhIHtcbiAgY29sb3I6IHZhcigtLXRleHQtbXV0ZWQpO1xuICB0ZXh0LWRlY29yYXRpb246IG5vbmU7XG59XG4uZGV2aWNlLWRldGFpbCAubGlzdC1ib3ggYTpob3ZlciB7XG4gIGNvbG9yOiB2YXIoLS10ZXh0KTtcbn1cbi5kZXZpY2UtZGV0YWlsIHByb2dyZXNzYmFyIHtcbiAgd2lkdGg6IDEwMCU7XG59XG4uZGV2aWNlLWRldGFpbCAucmVsZWFzZSBzcGFuIHtcbiAgYmFja2dyb3VuZC1jb2xvcjogdmFyKC0tYmctbXV0ZWQpO1xuICBib3JkZXItcmFkaXVzOiB2YXIoLS1yYWRpdXMpO1xuICBwYWRkaW5nOiAwIDMuNnB4O1xuICBmb250LXNpemU6IDAuOWVtO1xuICBmb250LWZhbWlseTogbW9ub3NwYWNlO1xufVxuLmRldmljZS1kZXRhaWwgLnJlbGVhc2Ugc3BhbiBhIHtcbiAgY29sb3I6IHZhcigtLXRleHQtbXV0ZWQpO1xuICB0ZXh0LWRlY29yYXRpb246IG5vbmU7XG59XG4uZGV2aWNlLWRldGFpbCAucmVsZWFzZSBzcGFuIGE6aG92ZXIge1xuICBjb2xvcjogdmFyKC0tdGV4dCk7XG59XG4uZGV2aWNlLWRldGFpbCAuc2l0ZS1sb2NhdGlvbiBhZ20tbWFwIHtcbiAgaGVpZ2h0OiAyMDBweDtcbn1cbkBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogMTQwOHB4KSB7XG4gIC5kZXZpY2UtZGV0YWlsIC5zaXRlLWxvY2F0aW9uIGFnbS1tYXAge1xuICAgIGhlaWdodDogMzAwcHg7XG4gIH1cbn1cbi5kZXZpY2UtZGV0YWlsIEluZm9Cb3gge1xuICBkaXNwbGF5OiBibG9jaztcbiAgY3Vyc29yOiBwb2ludGVyO1xuICBtYXJnaW46IDAgMCAyNHB4O1xufVxuQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAxMDI0cHgpIHtcbiAgLmRldmljZS1kZXRhaWwgLmRldGFpbHMtb3ZlcnZpZXcgLnRhYmxlIC5pdGVtIC50aXRsZSB7XG4gICAgZmxleDogMCAwIDE0MHB4O1xuICB9XG59XG4uZGV2aWNlLWRldGFpbCAuZGV0YWlscy1vdmVydmlldyAuYWdlbnQtdmVyc2lvbiB7XG4gIG1hcmdpbjogMCA2cHggMCAxMnB4O1xufVxuLmRldmljZS1kZXRhaWwgLmRldGFpbHMtb3ZlcnZpZXcgLmFnZW50LXZlcnNpb24gU3ZnSWNvbiB7XG4gIHBhZGRpbmc6IDAgNnB4IDAgMDtcbiAgY29sb3I6IHZhcigtLXRleHQtbXV0ZWQpO1xufVxuLmRldmljZS1kZXRhaWwgLmRldGFpbHMtb3ZlcnZpZXcgLmFnZW50LXZlcnNpb24gc3BhbiB7XG4gIGNvbG9yOiB2YXIoLS10ZXh0LW11dGVkKTtcbn1cbi5kZXZpY2UtZGV0YWlsIC5kZXRhaWxzLW92ZXJ2aWV3IGNhbWVyYWJ1bGxldCB7XG4gIGRpc3BsYXk6IGlubGluZS1ibG9jaztcbn1cbi5kZXZpY2UtZGV0YWlsIC5kZXRhaWxzLW92ZXJ2aWV3IC52YWx1ZS5pZCB7XG4gIHdvcmQtYnJlYWs6IGJyZWFrLXdvcmQ7XG4gIGZvbnQtZmFtaWx5OiBtb25vc3BhY2U7XG4gIGZvbnQtc2l6ZTogMC45ZW07XG59XG4uZGV2aWNlLWRldGFpbCAuZGV0YWlscy1vdmVydmlldyAuYmFkZ2Uge1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xufVxuLmRldmljZS1kZXRhaWwgLmRldGFpbHMtb3ZlcnZpZXcgLmJhZGdlIHNpdGViYWRnZSB7XG4gIG1hcmdpbi1sZWZ0OiA1cHg7XG59XG4uZGV2aWNlLWRldGFpbCAubG9hZGluZyB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIHBvc2l0aW9uOiByZWxhdGl2ZTtcbiAgaGVpZ2h0OiAxNTBweDtcbn1cbi5kZXZpY2UtZGV0YWlsIC5sb2FkaW5nIC5sb2FkZXIge1xuICBib3JkZXItcmFkaXVzOiA1MCU7XG4gIGNvbG9yOiB2YXIoLS1iZy1tdXRlZCk7XG4gIGZvbnQtc2l6ZTogOHB4O1xuICB0ZXh0LWluZGVudDogLTk5OTk5ZW07XG4gIG1hcmdpbjogYXV0bztcbiAgcG9zaXRpb246IGFic29sdXRlO1xuICB0b3A6IDA7XG4gIGJvdHRvbTogMDtcbiAgbGVmdDogMDtcbiAgcmlnaHQ6IDA7XG4gIHdpZHRoOiAxMGVtO1xuICBoZWlnaHQ6IDEwZW07XG4gIGJveC1zaGFkb3c6IGluc2V0IDAgMCAwIDJweDtcbiAgdHJhbnNmb3JtOiB0cmFuc2xhdGVaKDApO1xufVxuLmRldmljZS1kZXRhaWwgLmxvYWRpbmcgLmxvYWRlcjpiZWZvcmUsIC5kZXZpY2UtZGV0YWlsIC5sb2FkaW5nIC5sb2FkZXI6YWZ0ZXIge1xuICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gIGNvbnRlbnQ6IFwiXCI7XG4gIGJvcmRlci1yYWRpdXM6IDUwJTtcbn1cbi5kZXZpY2UtZGV0YWlsIC5sb2FkaW5nIC5sb2FkZXI6YmVmb3JlIHtcbiAgd2lkdGg6IDUuMmVtO1xuICBoZWlnaHQ6IDEwLjJlbTtcbiAgYmFja2dyb3VuZDogdmFyKC0tY2FyZC1tdXRlZCk7XG4gIGJvcmRlci1yYWRpdXM6IDEwLjJlbSAwIDAgMTAuMmVtO1xuICB0b3A6IC0wLjFlbTtcbiAgbGVmdDogLTAuMWVtO1xuICB0cmFuc2Zvcm0tb3JpZ2luOiA1LjFlbSA1LjFlbTtcbiAgYW5pbWF0aW9uOiBsb2FkMiAycyBpbmZpbml0ZSBlYXNlIDEuNXM7XG59XG4uZGV2aWNlLWRldGFpbCAubG9hZGluZyAubG9hZGVyOmFmdGVyIHtcbiAgd2lkdGg6IDUuMmVtO1xuICBoZWlnaHQ6IDEwLjJlbTtcbiAgYmFja2dyb3VuZDogdmFyKC0tY2FyZC1tdXRlZCk7XG4gIGJvcmRlci1yYWRpdXM6IDAgMTAuMmVtIDEwLjJlbSAwO1xuICB0b3A6IC0wLjFlbTtcbiAgbGVmdDogNC45ZW07XG4gIHRyYW5zZm9ybS1vcmlnaW46IDAuMWVtIDUuMWVtO1xuICBhbmltYXRpb246IGxvYWQyIDJzIGluZmluaXRlIGVhc2U7XG59XG5Aa2V5ZnJhbWVzIGxvYWQyIHtcbiAgMCUge1xuICAgIHRyYW5zZm9ybTogcm90YXRlKDBkZWcpO1xuICB9XG4gIDEwMCUge1xuICAgIHRyYW5zZm9ybTogcm90YXRlKDM2MGRlZyk7XG4gIH1cbn0iLCJAaW1wb3J0IFwiLi4vLi4vLi4vLi4vLi4vc2Nzcy9fYXBwLnZhcmlhYmxlcy5zY3NzXCI7XG5cbi5kZXZpY2UtZGV0YWlsIHtcbiAgdmlkZW8ge1xuICAgIHdpZHRoOiAxMDAlO1xuICB9XG5cbiAgLm5vLXBhZGRpbmcge1xuICAgIHAge1xuICAgICAgcGFkZGluZy10b3A6IDA7XG4gICAgICBtYXJnaW4tdG9wOiAwO1xuICAgIH1cbiAgfVxuXG4gIC5wZXJtaXNzaW9uLW92ZXJ2aWV3IHtcbiAgICBtYXJnaW4tdG9wOiBzaXplKDMpO1xuICAgIEBpbmNsdWRlIGJyZWFrKHQpIHsgbWFyZ2luOiAwOyB9XG4gICAgaDMuc2VjdGlvbi1zdWJ0aXRsZSB7XG4gICAgICBkaXNwbGF5OiBmbGV4O1xuICAgICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgICAgIFN2Z0ljb24geyBtYXJnaW4tcmlnaHQ6IHNpemUoMC43NSk7IH1cbiAgICB9XG4gICAgdWwge1xuICAgICAgbGlzdC1zdHlsZTogbm9uZTtcbiAgICAgIG1hcmdpbjogMDtcbiAgICAgIHBhZGRpbmc6IDA7XG4gICAgICBsaS50YWcge1xuICAgICAgICBkaXNwbGF5OiBpbmxpbmUtYmxvY2s7XG4gICAgICAgIGZvbnQtc2l6ZTogMTVweDtcbiAgICAgICAgY29sb3I6IHZhcigtLXRleHQtbXV0ZWQpO1xuICAgICAgICBib3JkZXI6IDFweCBzb2xpZCBoc2xhKHZhcigtLXRleHQtbXV0ZWQtaHNsKSwgMC41KTtcbiAgICAgICAgYm9yZGVyLXJhZGl1czogdmFyKC0tcmFkaXVzKTtcbiAgICAgICAgbWFyZ2luOiAwIHNpemUoMC41KSBzaXplKDAuNSkgMDtcbiAgICAgICAgcGFkZGluZzogc2l6ZSgwLjI1KSBzaXplKDAuNSk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgLy8gRGV0YWlscyA+IENhbWVyYSBkZXRhaWxzXG4gIC5vdmVydmlldyB7XG4gICAgdmlkZW8ge1xuICAgICAgZGlzcGxheTogYmxvY2s7XG4gICAgICBib3JkZXItcmFkaXVzOiAwIDAgdmFyKC0tcmFkaXVzKSB2YXIoLS1yYWRpdXMpO1xuICAgIH1cbiAgfVxuXG4gIGgyIHtcbiAgICBmb250LXNpemU6IDE1cHg7XG4gICAgZm9udC13ZWlnaHQ6IDUwMDtcbiAgICBsaW5lLWhlaWdodDogc2l6ZSgzKTtcbiAgICBtYXJnaW46IHNpemUoMykgMCAwO1xuICAgICY6Zmlyc3Qtb2YtdHlwZSB7XG4gICAgICBtYXJnaW46IDA7XG4gICAgfVxuICB9XG5cbiAgLnRhZyB7XG4gICAgcGFkZGluZzogMCBzaXplKDAuNSk7XG4gICAgYmFja2dyb3VuZDogdmFyKC0tYmctbXV0ZWQpO1xuICAgIG1hcmdpbjogMCBzaXplKDAuNSkgc2l6ZSgwLjUpIDA7XG4gICAgYm9yZGVyLXJhZGl1czogdmFyKC0tcmFkaXVzKTtcbiAgfVxuXG4gIC50YWcuaW8ge1xuICAgIHBhZGRpbmc6IDA7XG4gIH1cblxuICBhLmlvLWl0ZW0ge1xuICAgIGRpc3BsYXk6IGZsZXg7XG4gICAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG4gICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgICBwYWRkaW5nOiAycHggNXB4O1xuICAgIGJvcmRlci1yYWRpdXM6IHZhcigtLXJhZGl1cyk7XG4gICAgY3Vyc29yOiBpbml0aWFsO1xuXG4gICAgJi5zdGF0dXMtdHJ1ZSB7XG4gICAgICBiYWNrZ3JvdW5kLWNvbG9yOiB2YXIoLS1zdWNjZXNzKTtcbiAgICAgIC13ZWJraXQtYW5pbWF0aW9uOiBmbGFzaC1hY3RpdmUgMXMgaW5maW5pdGU7ICAvKiBTYWZhcmkgNCsgKi9cbiAgICAgIC1tb3otYW5pbWF0aW9uOiBmbGFzaC1hY3RpdmUgMXMgaW5maW5pdGU7ICAvKiBGeCA1KyAqL1xuICAgICAgLW8tYW5pbWF0aW9uOiBmbGFzaC1hY3RpdmUgMXMgaW5maW5pdGU7ICAvKiBPcGVyYSAxMisgKi9cbiAgICAgIGFuaW1hdGlvbjogZmxhc2gtYWN0aXZlIDFzIGluZmluaXRlOyAgLyogSUUgMTArLCBGeCAyOSsgKi9cbiAgICAgIGNvbG9yOiB3aGl0ZTsgIFxuXG4gICAgICBTdmdJY29uIHtcbiAgICAgICAgY29sb3I6IHdoaXRlO1xuICAgICAgfVxuICAgIH1cblxuICAgIEAtd2Via2l0LWtleWZyYW1lcyBmbGFzaC1hY3RpdmUgIHtcbiAgICAgIDAlLCA0OSUge1xuICAgICAgICBiYWNrZ3JvdW5kLWNvbG9yOiB2YXIoLS1zdWNjZXNzKTtcbiAgICAgIH1cbiAgICAgIDUwJSwgMTAwJSB7XG4gICAgICAgIGJhY2tncm91bmQtY29sb3I6ICNlNTAwMDA7XG4gICAgICB9XG4gICAgfVxuXG4gICAgU3ZnSWNvbiB7XG4gICAgICBkaXNwbGF5OiBpbmxpbmUtZmxleDtcbiAgICAgIG1hcmdpbi1yaWdodDogNXB4O1xuICAgIH1cblxuICAgICYub3V0cHV0IHtcbiAgICAgIGN1cnNvcjogcG9pbnRlcjtcbiAgICB9XG5cbiAgICAmLm91dHB1dDpob3ZlciB7XG4gICAgICBiYWNrZ3JvdW5kLWNvbG9yOiB2YXIoLS1odWIpO1xuICAgICAgYm9yZGVyLXJhZGl1czogdmFyKC0tcmFkaXVzKTtcbiAgICAgIGNvbG9yOiB3aGl0ZTtcbiAgICAgIFxuICAgICAgU3ZnSWNvbiB7XG4gICAgICAgIGNvbG9yOiB3aGl0ZTtcbiAgICAgIH1cbiAgICB9XG5cbiAgfVxuXG4gIC5sYXRlc3QtbWVkaWEtd3JhcHBlciB7XG4gICAgcGFkZGluZzogc2l6ZSgxKTtcbiAgfVxuXG4gIC5ncmlkIHtcbiAgICBkaXNwbGF5OiBncmlkICFpbXBvcnRhbnQ7IFxuICAgIGdyaWQtdGVtcGxhdGUtY29sdW1uczogYXV0byBhdXRvIGF1dG87XG4gIH1cblxuICAuZ3JpZC0yIHtcbiAgICBkaXNwbGF5OiBncmlkICFpbXBvcnRhbnQ7IFxuICAgIGdyaWQtdGVtcGxhdGUtY29sdW1uczogMjUlIDc1JTtcbiAgfVxuXG4gIGRpdi5tZW1vcnkge1xuICAgIG1hcmdpbjogMCBzaXplKDEpIDAgMDtcbiAgICBwYWRkaW5nOiAycHggNXB4O1xuICAgIGZvbnQtc2l6ZTogMTJweDtcbiAgICBmb250LWZhbWlseTogbW9ub3NwYWNlO1xuICB9XG5cbiAgLmxpc3QtYm94IHtcbiAgICBtYXJnaW46IDAgNXB4IDVweDtcbiAgICBwYWRkaW5nOiAycHggM3B4O1xuICAgIGJvcmRlci1yYWRpdXM6IHZhcigtLXJhZGl1cyk7XG4gICAgYmFja2dyb3VuZC1jb2xvcjogdmFyKC0tYmcpO1xuICAgIGJveC1zaGFkb3c6IHZhcigtLXNoYWRvdyk7XG4gICAgb3ZlcmZsb3c6IGF1dG87XG4gICAgZm9udC1zaXplOiAxMnB4O1xuICAgIGZvbnQtZmFtaWx5OiBtb25vc3BhY2U7XG5cblxuICAgIGEge1xuICAgICAgY29sb3I6IHZhcigtLXRleHQtbXV0ZWQpO1xuICAgICAgdGV4dC1kZWNvcmF0aW9uOiBub25lO1xuICAgICAgJjpob3ZlciB7IGNvbG9yOiB2YXIoLS10ZXh0KTsgfVxuICAgIH1cbiAgfVxuXG4gIHByb2dyZXNzYmFyIHtcbiAgICB3aWR0aDogMTAwJTtcbiAgfVxuXG4gIC5yZWxlYXNlIHNwYW4ge1xuICAgIGJhY2tncm91bmQtY29sb3I6IHZhcigtLWJnLW11dGVkKTtcbiAgICBib3JkZXItcmFkaXVzOiB2YXIoLS1yYWRpdXMpO1xuICAgIHBhZGRpbmc6IDAgc2l6ZSgwLjMpO1xuICAgIGZvbnQtc2l6ZTogMC45ZW07XG4gICAgZm9udC1mYW1pbHk6IG1vbm9zcGFjZTtcblxuICAgIGEge1xuICAgICAgY29sb3I6IHZhcigtLXRleHQtbXV0ZWQpO1xuICAgICAgdGV4dC1kZWNvcmF0aW9uOiBub25lO1xuICAgICAgJjpob3ZlciB7IGNvbG9yOiB2YXIoLS10ZXh0KTsgfVxuICAgIH1cbiAgfVxuXG4gIC8vIERldGFpbHMgPiBTaXRlIGxvY2F0aW9uXG4gIC5zaXRlLWxvY2F0aW9uIHtcbiAgICBhZ20tbWFwIHtcbiAgICAgIGhlaWdodDogMjAwcHg7XG4gICAgICBAaW5jbHVkZSBicmVhayhmKSB7IGhlaWdodDogMzAwcHg7IH1cbiAgICB9XG4gIH1cblxuICBJbmZvQm94IHtcbiAgICBkaXNwbGF5OiBibG9jaztcbiAgICBjdXJzb3I6IHBvaW50ZXI7XG4gICAgbWFyZ2luOiAwIDAgc2l6ZSgyKTtcbiAgfVxuXG4gIC8vIFwiQ2FtZXJhIGRldGFpbHNcIiBib3hcbiAgLmRldGFpbHMtb3ZlcnZpZXcge1xuXG4gICAgLnRhYmxlIHtcbiAgICAgIC5pdGVtIHtcbiAgICAgICAgLnRpdGxlIHsgLy8gb3ZlcndyaXRlIGRlZmF1bHQgd2lkdGggb2YgXCJ0aFwiIGNlbGxzXG4gICAgICAgICAgQGluY2x1ZGUgYnJlYWsoZCkgeyBmbGV4OiAwIDAgMTQwcHg7IH1cbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIC5hZ2VudC12ZXJzaW9uIHtcbiAgICAgIG1hcmdpbjogMCA2cHggMCAxMnB4O1xuICAgICAgU3ZnSWNvbiB7XG4gICAgICAgIHBhZGRpbmc6IDAgNnB4IDAgMDtcbiAgICAgICAgY29sb3I6IHZhcigtLXRleHQtbXV0ZWQpO1xuICAgICAgfVxuICAgICAgc3BhbiB7IGNvbG9yOiB2YXIoLS10ZXh0LW11dGVkKTsgfVxuICAgIH1cblxuICAgIGNhbWVyYWJ1bGxldCB7XG4gICAgICBkaXNwbGF5OiBpbmxpbmUtYmxvY2s7XG4gICAgfVxuXG4gICAgLnZhbHVlIHtcbiAgICAgIC8vIElEIHN0cmluZ1xuICAgICAgJi5pZCB7XG4gICAgICAgIHdvcmQtYnJlYWs6IGJyZWFrLXdvcmQ7XG4gICAgICAgIGZvbnQtZmFtaWx5OiBtb25vc3BhY2U7XG4gICAgICAgIGZvbnQtc2l6ZTogMC45ZW07XG4gICAgICB9XG4gICAgfVxuXG4gICAgLmJhZGdlIHtcbiAgICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgICBhbGlnbi1pdGVtczogY2VudGVyO1xuXG4gICAgICBzaXRlYmFkZ2Uge1xuICAgICAgICBtYXJnaW4tbGVmdDogNXB4O1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIC5sb2FkaW5nIHtcblxuICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgcG9zaXRpb246IHJlbGF0aXZlO1xuICAgIGhlaWdodDogMTUwcHg7XG5cbiAgICAubG9hZGVyIHtcbiAgICAgIGJvcmRlci1yYWRpdXM6IDUwJTtcbiAgICAgIGNvbG9yOiB2YXIoLS1iZy1tdXRlZCk7XG4gICAgICBmb250LXNpemU6IDhweDtcbiAgICAgIHRleHQtaW5kZW50OiAtOTk5OTllbTtcbiAgICAgIG1hcmdpbjogYXV0bztcbiAgICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTsgdG9wOiAwOyBib3R0b206IDA7IGxlZnQ6IDA7IHJpZ2h0OiAwO1xuICAgICAgd2lkdGg6IDEwZW07XG4gICAgICBoZWlnaHQ6IDEwZW07XG4gICAgICBib3gtc2hhZG93OiBpbnNldCAwIDAgMCAycHg7XG4gICAgICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVooMCk7XG4gICAgICAmOmJlZm9yZSxcbiAgICAgICY6YWZ0ZXIge1xuICAgICAgICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gICAgICAgIGNvbnRlbnQ6ICcnO1xuICAgICAgICBib3JkZXItcmFkaXVzOiA1MCU7XG4gICAgICB9XG4gICAgICAmOmJlZm9yZSB7XG4gICAgICAgIHdpZHRoOiA1LjJlbTtcbiAgICAgICAgaGVpZ2h0OiAxMC4yZW07XG4gICAgICAgIGJhY2tncm91bmQ6IHZhcigtLWNhcmQtbXV0ZWQpO1xuICAgICAgICBib3JkZXItcmFkaXVzOiAxMC4yZW0gMCAwIDEwLjJlbTtcbiAgICAgICAgdG9wOiAtMC4xZW07XG4gICAgICAgIGxlZnQ6IC0wLjFlbTtcbiAgICAgICAgdHJhbnNmb3JtLW9yaWdpbjogNS4xZW0gNS4xZW07XG4gICAgICAgIGFuaW1hdGlvbjogbG9hZDIgMnMgaW5maW5pdGUgZWFzZSAxLjVzO1xuICAgICAgfVxuICAgICAgJjphZnRlciB7XG4gICAgICAgIHdpZHRoOiA1LjJlbTtcbiAgICAgICAgaGVpZ2h0OiAxMC4yZW07XG4gICAgICAgIGJhY2tncm91bmQ6IHZhcigtLWNhcmQtbXV0ZWQpO1xuICAgICAgICBib3JkZXItcmFkaXVzOiAwIDEwLjJlbSAxMC4yZW0gMDtcbiAgICAgICAgdG9wOiAtMC4xZW07XG4gICAgICAgIGxlZnQ6IDQuOWVtO1xuICAgICAgICB0cmFuc2Zvcm0tb3JpZ2luOiAwLjFlbSA1LjFlbTtcbiAgICAgICAgYW5pbWF0aW9uOiBsb2FkMiAycyBpbmZpbml0ZSBlYXNlO1xuICAgICAgfVxuICAgIH1cbiAgICBAa2V5ZnJhbWVzIGxvYWQyIHtcbiAgICAgIDAlIHsgdHJhbnNmb3JtOiByb3RhdGUoMGRlZyk7IH1cbiAgICAgIDEwMCUgeyB0cmFuc2Zvcm06IHJvdGF0ZSgzNjBkZWcpOyB9XG4gICAgfVxuICB9XG5cblxufVxuIl19 */");

/***/ }),

/***/ "./src/app/home/devices/pages/device-detail/device-detail.component.ts":
/*!*****************************************************************************!*\
  !*** ./src/app/home/devices/pages/device-detail/device-detail.component.ts ***!
  \*****************************************************************************/
/*! exports provided: DeviceDetailComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "DeviceDetailComponent", function() { return DeviceDetailComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs/operators */ "./node_modules/rxjs/_esm5/operators/index.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! rxjs */ "./node_modules/rxjs/_esm5/index.js");
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/router */ "./node_modules/@angular/router/fesm5/router.js");
/* harmony import */ var _ngrx_store__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @ngrx/store */ "./node_modules/@ngrx/store/fesm5/store.js");
/* harmony import */ var _store__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../store */ "./src/app/home/devices/store/index.ts");
/* harmony import */ var _store_actions__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../store/actions */ "./src/app/home/devices/store/actions.ts");
/* harmony import */ var _counting_store__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../../counting/store */ "./src/app/home/counting/store/index.ts");
/* harmony import */ var _subscription_store__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../../subscription/store */ "./src/app/home/subscription/store/index.ts");
/* harmony import */ var _shared_subscription_info__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../../../shared/subscription.info */ "./src/app/shared/subscription.info.ts");
/* harmony import */ var _environments_environment__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../../../../environments/environment */ "./src/environments/environment.ts");
/* harmony import */ var _shared_mqtt_service__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../../../shared/mqtt.service */ "./src/app/shared/mqtt.service.ts");
/* harmony import */ var _blocks_camerainformation_camerainformation_component__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./blocks/camerainformation/camerainformation.component */ "./src/app/home/devices/pages/device-detail/blocks/camerainformation/camerainformation.component.ts");
/* harmony import */ var _login_store__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../../../login/store */ "./src/app/login/store/index.ts");
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @angular/common */ "./node_modules/@angular/common/fesm5/common.js");
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @angular/forms */ "./node_modules/@angular/forms/fesm5/forms.js");


















var moment = __webpack_require__(/*! moment */ "./node_modules/moment/moment.js");
var DeviceDetailComponent = /** @class */ (function () {
    function DeviceDetailComponent(route, mqttService, store, datePipe, fb) {
        this.route = route;
        this.mqttService = mqttService;
        this.store = store;
        this.datePipe = datePipe;
        this.fb = fb;
        this.absoluteLocation = "";
        this.showWarningCameraMuted = true;
        this.device$ = this.store.select(_store__WEBPACK_IMPORTED_MODULE_6__["getCurrentDevice"]);
        this.deviceLoading$ = this.store.select(_store__WEBPACK_IMPORTED_MODULE_6__["getDeviceLoading"]);
        this.status$ = this.store.select(_store__WEBPACK_IMPORTED_MODULE_6__["getStatus"]);
        this.config$ = this.store.select(_store__WEBPACK_IMPORTED_MODULE_6__["getConfig"]);
        this.config = null;
        this.isDemo = _environments_environment__WEBPACK_IMPORTED_MODULE_11__["environment"].demo;
        this.configFormInvalidControls = [];
        this.configUpdated$ = this.store.select(_store__WEBPACK_IMPORTED_MODULE_6__["getConfigUpdated"]);
        this.configUpdated = false;
        this.configUpdating$ = this.store.select(_store__WEBPACK_IMPORTED_MODULE_6__["getConfigUpdating"]);
        this.configUpdating = false;
        this.deviceUpdated$ = this.store.select(_store__WEBPACK_IMPORTED_MODULE_6__["getDeviceUpdated"]);
        this.deviceUpdated = false;
        this.deviceUpdating$ = this.store.select(_store__WEBPACK_IMPORTED_MODULE_6__["getDeviceUpdating"]);
        this.deviceUpdating = false;
        this.devices$ = this.store.select(_store__WEBPACK_IMPORTED_MODULE_6__["getDevices"]);
        this.hub_encryption = false;
        this.user$ = this.store.select(_login_store__WEBPACK_IMPORTED_MODULE_14__["getUser"]);
        this.remoteConfigAllowed = false;
        this.ptzAllowed = false;
        this.camera_brands = [];
        this.minimalVersion = "2.6.0";
        this.showWarningCameraOutdated = true;
        this.subscription$ = this.store.select(_subscription_store__WEBPACK_IMPORTED_MODULE_9__["getSubscription"]);
        this.levels = _shared_subscription_info__WEBPACK_IMPORTED_MODULE_10__["Levels"];
        this.secondsMuted = 0;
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
        this.motionRegions = [];
        this.regionFallbackDimensionsByDevice = null;
        this.regions$ = this.store.select(_counting_store__WEBPACK_IMPORTED_MODULE_8__["getRegions"]);
        this.shadowCopyRegions = null;
        this.tabSelected = "overview";
        this.editDevice = false;
        this.links = [];
        this.nodes = [];
        this.clusters = [];
        this.zoomToFit$ = new rxjs__WEBPACK_IMPORTED_MODULE_3__["Subject"]();
        this.center$ = new rxjs__WEBPACK_IMPORTED_MODULE_3__["Subject"]();
        this.presetForm = null;
        this.presetUpdated = false;
        this.presetFormInvalidControls = [];
        this.deletePreset = false;
        this.presetId = ""; // not used for the moment
        this.presetName = "";
        this.permissionFormInvalidControls = [];
        this.liveview = 3;
        this.liveviewValue = 0;
        this.liveviewText = "Can watch SD and HD";
        this.liveviewDefault = 3;
        this.liveviewDefaultText = "Can watch SD and HD";
        this.liveviewOptions = [
            {
                text: "No permissions",
                value: 1,
                parent: "",
            },
            {
                text: "Can watch SD",
                value: 2,
                parent: "",
            },
            {
                text: "Can watch SD and HD",
                value: 3,
                parent: "",
            }
        ];
        this.ptz = 5;
        this.ptzValue = 0;
        this.ptzText = "Can PTZ and use presets";
        this.ptzDefault = 5;
        this.ptzDefaultText = "Can PTZ and use presets";
        this.ptzOptions = [
            {
                text: "No permissions",
                value: 1,
                parent: "",
            },
            {
                text: "Can Zoom",
                value: 2,
                parent: "",
            },
            {
                text: "Can Pan and Tilt",
                value: 3,
                parent: "",
            },
            {
                text: "Can PTZ",
                value: 4,
                parent: "",
            },
            {
                text: "Can PTZ and use presets",
                value: 5,
                parent: "",
            }
        ];
        this.remoteConfig = 2;
        this.remoteConfigValue = 0;
        this.remoteConfigText = "Can remotely configure agent";
        this.remoteConfigDefault = 2;
        this.remoteConfigDefaultText = "Can remotely configure agent";
        this.remoteConfigOptions = [
            {
                text: "No permissions",
                value: 1,
                parent: "",
            },
            {
                text: "Can remotely configure agent",
                value: 2,
                parent: "",
            },
        ];
        this.modelsConfig = 2;
        this.modelsConfigValue = 0;
        this.modelsConfigText = "Can enable models";
        this.modelsConfigDefault = 2;
        this.modelsConfigDefaultText = "Can enable models";
        this.modelsConfigOptions = [
            {
                text: "No permissions",
                value: 1,
                parent: "",
            },
            {
                text: "Can enable and/or modify machine learning models",
                value: 2,
                parent: "",
            },
        ];
        this.tasks = "none";
        this.tasksDefault = "none";
        this.tasksOptions = [
            {
                text: "No permissions",
                value: "none",
                parent: "",
            },
            {
                text: "Can create tasks",
                value: "tasks",
                parent: "",
            }
        ];
        this.talk = "none";
        this.talkDefault = "none";
        this.talkOptions = [
            {
                text: "No permissions",
                value: "none",
                parent: "",
            },
            {
                text: "Can talk over ONVIF backchannel",
                value: "talk",
                parent: "",
            }
        ];
        // We list all models here that you can select.
        this.modelYolov3 = "enabled";
        this.modelYolov7 = "enabled";
        this.modelFaceRedaction = "enabled";
        this.modelLicensePlateRecognition = "enabled";
        this.modelDefault = "disabled";
        this.modelDefaultText = "Disabled";
        this.modelOptions = [
            {
                text: "Enabled",
                value: "enabled",
                parent: "",
            },
            {
                text: "Disabled",
                value: "disabled",
                parent: "",
            }
        ];
        this.presetForm = this.fb.group({
            name: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__["FormControl"]('', _angular_forms__WEBPACK_IMPORTED_MODULE_16__["Validators"].required),
            position: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__["FormControl"]('', _angular_forms__WEBPACK_IMPORTED_MODULE_16__["Validators"].required),
        });
        this.alive = true;
        this.interval = 1000;
        this.timer = Object(rxjs__WEBPACK_IMPORTED_MODULE_3__["timer"])(0, this.interval);
        this.trigger = this.trigger.bind(this);
        this.updateCamera = this.updateCamera.bind(this);
        this.getLocationPTZ = this.getLocationPTZ.bind(this);
        this.UpdatePTZPosition = this.UpdatePTZPosition.bind(this);
        this.GoToPreset = this.GoToPreset.bind(this);
        this.showEditDevice = this.showEditDevice.bind(this);
        this.closeEditDevice = this.closeEditDevice.bind(this);
        this.closeAllModals = this.closeAllModals.bind(this);
        this.addPreset = this.addPreset.bind(this);
        this.showDeletePreset = this.showDeletePreset.bind(this);
        this.hideDeletePreset = this.hideDeletePreset.bind(this);
        this.doDeletePreset = this.doDeletePreset.bind(this);
        this.ReceiveRemoteConfig = this.ReceiveRemoteConfig.bind(this);
        this.changePTZSelection = this.changePTZSelection.bind(this);
        this.changeRemoteConfigSelection = this.changeRemoteConfigSelection.bind(this);
        this.changeLiveviewSelection = this.changeLiveviewSelection.bind(this);
        this.onAddRegion = this.onAddRegion.bind(this);
        this.onUpdateRegion = this.onUpdateRegion.bind(this);
        this.onDeleteRegion = this.onDeleteRegion.bind(this);
        this.updateConfig = this.updateConfig.bind(this);
        this.updatePermissions = this.updatePermissions.bind(this);
        this.configForm = this.fb.group({
            friendly_name: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__["FormControl"]('', []),
            rtsp: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__["FormControl"]('', []),
            width: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__["FormControl"]('', []),
            height: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__["FormControl"]('', []),
            codec: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__["FormControl"]('', []),
            sub_rtsp: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__["FormControl"]('', []),
            sub_width: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__["FormControl"]('', []),
            sub_height: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__["FormControl"]('', []),
            sub_codec: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__["FormControl"]('', []),
            base_width: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__["FormControl"]('', []),
            base_height: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__["FormControl"]('', []),
            onvif_xaddr: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__["FormControl"]('', []),
            onvif_username: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__["FormControl"]('', []),
            onvif_password: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__["FormControl"]('', []),
        });
        this.permissionForm = this.fb.group({
            ptz: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__["FormControl"]('', _angular_forms__WEBPACK_IMPORTED_MODULE_16__["Validators"].required),
            liveview: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__["FormControl"]('', _angular_forms__WEBPACK_IMPORTED_MODULE_16__["Validators"].required),
            remoteConfig: new _angular_forms__WEBPACK_IMPORTED_MODULE_16__["FormControl"]('', _angular_forms__WEBPACK_IMPORTED_MODULE_16__["Validators"].required),
        });
    }
    DeviceDetailComponent.prototype.trigger = function (token) {
        var topic = "kerberos/agent/" + this.cloudKey;
        var payload = {
            action: "trigger-relay",
            device_id: this.deviceId,
            value: {
                timestamp: Math.floor(Date.now() / 1000),
                token: token,
            }
        };
        this.mqttService.publish(topic, payload, this.hub_encryption);
    };
    DeviceDetailComponent.prototype.fitGraph = function () {
        this.zoomToFit$.next(true);
    };
    DeviceDetailComponent.prototype.centerGraph = function () {
        this.center$.next(true);
    };
    DeviceDetailComponent.prototype.ngAfterViewInit = function () {
        window.scrollTo(0, 0); // scroll to top
        this.graph = [];
    };
    DeviceDetailComponent.prototype.selectedTabChange = function () {
        this.shadowCopyRegions = this.regions;
    };
    DeviceDetailComponent.prototype.getRandomInt = function (max) {
        return Math.floor(Math.random() * Math.floor(max));
    };
    DeviceDetailComponent.prototype.refreshDevice = function () {
        if (this.deviceId) {
            this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_7__["FindDevice"](this.deviceId));
        }
    };
    DeviceDetailComponent.prototype.ngOnInit = function () {
        var _this = this;
        this.credentials = {};
        this.userSubscription = this.user$.subscribe(function (user) {
            if (user) {
                _this.user = user;
                _this.camera_brands = _this.user.camera_brands;
                if (_this.user.permissions && _this.user.permissions.featurePermissions) {
                    var _a = _this.user.permissions.featurePermissions, ptz = _a.ptz, remote_config = _a.remote_config;
                    if (ptz === 0 || ptz > 1) {
                        _this.ptzAllowed = true;
                    }
                    if (remote_config === 0 || remote_config > 1) {
                        _this.remoteConfigAllowed = true;
                    }
                }
            }
        });
        this.timeSubscription = this.timer.pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_1__["takeWhile"])(function () { return _this.alive; })).subscribe(function () {
            if (_this.device && _this.device.mute) {
                _this.secondsMuted = Math.floor((_this.device.mute - Math.floor(Date.now() / 1000)) / 60);
            }
            else {
                _this.secondsMuted = 0;
            }
        });
        this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_7__["UpdateConfigReset"]());
        this.configSubscription = this.config$.subscribe(function (config) {
            _this.config = config;
            // Set the form values.
            if (_this.config) {
                if (_this.config.friendly_name !== undefined) {
                    _this.configForm.get('friendly_name').setValue(_this.config.friendly_name);
                }
                if (_this.config.capture.ipcamera.rtsp !== undefined) {
                    _this.configForm.get('rtsp').setValue(_this.config.capture.ipcamera.rtsp);
                }
                if (_this.config.capture.ipcamera.width !== undefined) {
                    _this.configForm.get('width').setValue(_this.config.capture.ipcamera.width);
                }
                if (_this.config.capture.ipcamera.height !== undefined) {
                    _this.configForm.get('height').setValue(_this.config.capture.ipcamera.height);
                }
                if (_this.config.capture.ipcamera.codec !== undefined) {
                    _this.configForm.get('codec').setValue(_this.config.capture.ipcamera.codec);
                }
                if (_this.config.capture.ipcamera.sub_rtsp !== undefined) {
                    _this.configForm.get('sub_rtsp').setValue(_this.config.capture.ipcamera.sub_rtsp);
                }
                if (_this.config.capture.ipcamera.sub_width !== undefined) {
                    _this.configForm.get('sub_width').setValue(_this.config.capture.ipcamera.sub_width);
                }
                if (_this.config.capture.ipcamera.sub_height !== undefined) {
                    _this.configForm.get('sub_height').setValue(_this.config.capture.ipcamera.sub_height);
                }
                if (_this.config.capture.ipcamera.sub_codec !== undefined) {
                    _this.configForm.get('sub_codec').setValue(_this.config.capture.ipcamera.sub_codec);
                }
                if (_this.config.capture.ipcamera.base_width !== undefined) {
                    _this.configForm.get('base_width').setValue(_this.config.capture.ipcamera.base_width);
                }
                if (_this.config.capture.ipcamera.base_height !== undefined) {
                    _this.configForm.get('base_height').setValue(_this.config.capture.ipcamera.base_height);
                }
                if (_this.config.capture.ipcamera.onvif_xaddr !== undefined) {
                    _this.configForm.get('onvif_xaddr').setValue(_this.config.capture.ipcamera.onvif_xaddr);
                }
                if (_this.config.capture.ipcamera.onvif_username !== undefined) {
                    _this.configForm.get('onvif_username').setValue(_this.config.capture.ipcamera.onvif_username);
                }
                if (_this.config.capture.ipcamera.onvif_password !== undefined) {
                    _this.configForm.get('onvif_password').setValue(_this.config.capture.ipcamera.onvif_password);
                }
                _this.updateRegionFallbackDimensionsByDevice();
                var regionDimensions_1 = _this.getRegionCanvasDimensions();
                _this.motionRegions = _this.config.region.polygon.map(function (region, index) {
                    return {
                        id: region.id,
                        device: _this.deviceId,
                        width: regionDimensions_1.width,
                        height: regionDimensions_1.height,
                        regionPoints: region.coordinates,
                    };
                });
            }
        });
        this.configUpdatedSubscription = this.configUpdated$.subscribe(function (configUpdated) {
            _this.configUpdated = configUpdated;
        });
        this.configUpdatingSubscription = this.configUpdating$.subscribe(function (configUpdating) {
            _this.configUpdating = configUpdating;
        });
        this.deviceUpdatedSubscription = this.deviceUpdated$.subscribe(function (deviceUpdated) {
            _this.deviceUpdated = deviceUpdated;
        });
        this.deviceUpdatingSubscription = this.deviceUpdating$.subscribe(function (deviceUpdating) {
            _this.deviceUpdating = deviceUpdating;
        });
        this.statusSubscription = this.status$.subscribe(function (status) {
            _this.status = status;
        });
        this.deviceSubscription = this.device$.subscribe(function (device) {
            _this.device = device;
            if (_this.device) {
                _this.device.active = _this.device.status === "active";
                if (_this.device.analytics && _this.device.analytics.length > 0) {
                    var analytics = _this.device.analytics[0];
                    // Mark as hub encryption, we'll need this for our MQTT messaging.
                    _this.device.hub_encryption = analytics.hub_encryption;
                    _this.hub_encryption = analytics.hub_encryption;
                    _this.device.cameraname = analytics.cameraname;
                    _this.device.cameratype = analytics.cameratype;
                    _this.device.uptime = analytics.uptime;
                    _this.device.boot_time = analytics.boot_time;
                    _this.device.processMemory = analytics.processMemory;
                    _this.device.version = analytics.version;
                    _this.device.hostname = analytics.hostname ? analytics.hostname.replace("kerberosagent-", "") : "";
                    _this.device.architecture = analytics.architecture;
                    _this.device.release = analytics.release;
                    _this.device.usedMemory = analytics.usedMemory;
                    _this.device.totalMemory = analytics.totalMemory;
                    _this.device.totalMemory = analytics.totalMemory;
                    _this.device.processMemory = analytics.processMemory;
                    _this.device.onvif = analytics.onvif;
                    _this.device.onvif_zoom = analytics.onvif_zoom;
                    _this.device.onvif_pantilt = analytics.onvif_pantilt;
                    _this.device.onvif_presets = analytics.onvif_presets;
                    _this.device.onvif_presets_list = analytics.onvif_presets_list;
                    _this.device.onvif_ios = (analytics.onvif_events_list && analytics.onvif_events_list.length > 0) ? "true" : "false";
                    _this.device.onvif_events_list = analytics.onvif_events_list;
                    _this.device.connected = analytics.cameraConnected === "" ? "true" : analytics.cameraConnected,
                        _this.device.hasBackChannel = analytics.hasBackChannel === "" ? "false" : analytics.hasBackChannel;
                    _this.device.ip_list = analytics.ip_list;
                    _this.device.mac_list = analytics.mac_list;
                    _this.device.lastHeartbeat = Math.floor(Date.now() / 1000) - analytics.timestamp;
                    _this.device.lastUpload = Math.floor(Date.now() / 1000) - device.latestMedia.timestamp;
                    // Feature permissions
                    _this.ptz = _this.device.featurePermissions.ptz;
                    if (_this.ptzValue > 0) {
                        _this.ptz = _this.ptzValue;
                    }
                    var ptzItem = _this.ptzOptions.find(function (o) { return o.value === _this.ptz; });
                    if (ptzItem) {
                        _this.ptzText = ptzItem.text;
                    }
                    _this.permissionForm.get('ptz').setValue((_this.ptz === 0) ? _this.ptzDefault : _this.ptz);
                    _this.liveview = _this.device.featurePermissions.liveview;
                    if (_this.liveviewValue > 0) {
                        _this.liveview = _this.liveviewValue;
                    }
                    _this.permissionForm.get('liveview').setValue((_this.liveview === 0) ? _this.liveviewDefault : _this.liveview);
                    var liveviewItem = _this.liveviewOptions.find(function (o) { return o.value === _this.liveview; });
                    if (liveviewItem) {
                        _this.liveviewText = liveviewItem.text;
                    }
                    _this.remoteConfig = _this.device.featurePermissions.remote_config;
                    if (_this.remoteConfigValue > 0) {
                        _this.remoteConfig = _this.remoteConfigValue;
                    }
                    _this.permissionForm.get('remoteConfig').setValue((_this.remoteConfig === 0) ? _this.remoteConfigDefault : _this.remoteConfig);
                    var remoteConfigItem = _this.remoteConfigOptions.find(function (o) { return o.value === _this.remoteConfig; });
                    if (remoteConfigItem) {
                        _this.remoteConfigText = remoteConfigItem.text;
                    }
                    // Disable the PTZ preset
                    if (_this.device.onvif_zoom === 'false' && _this.device.onvif_pantilt === 'false') {
                        _this.presetForm.get('name').disable();
                        _this.presetForm.get('position').disable();
                    }
                    else {
                        _this.presetForm.get('name').enable();
                        _this.presetForm.get('position').enable();
                    }
                    // Set the position directly.
                    _this.presetForm.get('position').setValue(_this.device.position);
                    if (_this.device.lastMaintenance) {
                        var dateTime = moment(_this.device.lastMaintenance).toDate();
                        _this.lastMaintenance = _this.datePipe.transform(dateTime, 'MMMM dd, yyyy');
                    }
                    if (_this.device.installationDate) {
                        var dateTime = moment(_this.device.installationDate).toDate();
                        _this.installationDate = _this.datePipe.transform(dateTime, 'MMMM dd, yyyy');
                    }
                    _this.geoSettings = {
                        inputString: (_this.device.location) ? _this.device.location.formatted_address : null,
                        showSearchButton: false,
                        inputPlaceholderText: "Search the location",
                        locationIconUrl: "",
                        currentLocIconUrl: "",
                    };
                    if (_this.device.location) {
                        var location_1 = _this.device.location.geometry.location;
                        var lat = location_1.lat, lng = location_1.lng;
                        _this.lat = lat;
                        _this.lng = lng;
                    }
                }
            }
        });
        this.routeSubscription = this.route.params.subscribe(function (params) {
            _this.deviceId = params['deviceId'];
            _this.updateRegionFallbackDimensionsByDevice();
            if (_this.deviceId) {
                _this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_7__["FindDevice"](_this.deviceId));
                _this.subscriptionSubscription = _this.subscription$.subscribe(function (subscription) {
                    var credentials = subscription.credentials;
                    var plan = subscription.plan;
                    _this.plan = plan;
                    if (credentials &&
                        credentials.amazon_access_key_id !== "" &&
                        _this.credentials != credentials &&
                        plan &&
                        plan["level"] >= _this.levels.Gold) {
                        _this.credentials = credentials;
                        _this.cloudKey = _this.credentials.amazon_access_key_id;
                        // Requesting the remote config of the agent.
                        _this.ReceiveRemoteConfig();
                    }
                });
            }
        });
    };
    DeviceDetailComponent.prototype.bytesToMegaBytes = function (bytes) {
        return Math.round(bytes / 1000000);
    };
    DeviceDetailComponent.prototype.roundToTwoDecimalPlaces = function (number) {
        return Math.round(number * 100) / 100;
    };
    DeviceDetailComponent.prototype.getRegionCanvasDimensions = function () {
        if (!this.config || !this.config.capture || !this.config.capture.ipcamera) {
            return { width: 0, height: 0 };
        }
        var ipcamera = this.config.capture.ipcamera;
        var width = ipcamera.base_width || ipcamera.width || 0;
        var height = ipcamera.base_height || ipcamera.height || 0;
        return { width: width, height: height };
    };
    DeviceDetailComponent.prototype.updateRegionFallbackDimensionsByDevice = function () {
        var _a;
        var dimensions = this.getRegionCanvasDimensions();
        if (!this.deviceId || !dimensions.width || !dimensions.height) {
            this.regionFallbackDimensionsByDevice = null;
            return;
        }
        this.regionFallbackDimensionsByDevice = (_a = {},
            _a[this.deviceId] = dimensions,
            _a);
    };
    DeviceDetailComponent.prototype.calculateGraph = function (device) {
        var clusters = [];
        var links = [];
        var nodes = [];
        if (device.regions) {
            for (var j = 0; j < device.regions.length; j++) {
                var r = device.regions[j];
                var c = "#943734";
                var order = 3;
                if (r.direction === "in") {
                    c = "#00ff00";
                    order = 1;
                }
                else if (r.direction === "intermediate") {
                    c = "#ffff00";
                    order = 2;
                }
                var node = {
                    order: order,
                    id: "n" + r.name,
                    target: "n" + r.level,
                    label: r.name,
                    color: c,
                    cluster: r.zone,
                    direction: r.direction,
                    coordinates: r.coordinates
                };
                nodes.push(node);
                // Build up cluster.
                if (r.name !== "" && !clusters[r.zone]) {
                    clusters[r.zone] = {
                        id: r.zone,
                        label: r.zone,
                        childNodeIds: ["n" + r.name]
                    };
                }
                else {
                    clusters[r.zone].childNodeIds.push("n" + r.name);
                }
            }
        }
        nodes.sort(function (a, b) { return a.order - b.order; });
        var _loop_1 = function (i) {
            var node = nodes[i];
            if (node.target && node.target !== "" &&
                nodes.find(function (n) { return n.id === node.target; })) {
                links.push({
                    id: "l" + node.id,
                    source: node.id,
                    label: "next",
                    target: node.target
                });
                links.push({
                    id: "l" + node.id + "-dup",
                    label: "prev",
                    source: node.target,
                    target: node.id
                });
            }
        };
        for (var i = 0; i < nodes.length; i++) {
            _loop_1(i);
        }
        return [nodes, links, clusters];
    };
    DeviceDetailComponent.prototype.muteDevice = function (seconds) {
        var payload = {
            device: this.deviceId,
            mute: seconds
        };
        this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_7__["MuteDevice"](payload));
    };
    DeviceDetailComponent.prototype.isSelected = function (value) {
        return this.tabSelected === value;
    };
    DeviceDetailComponent.prototype.updateLocation = function (location) {
        var payload = {
            device: this.deviceId,
            payload: {
                location: location
            }
        };
        this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_7__["UpdateDevice"](payload));
        var _a = location.geometry.location, lat = _a.lat, lng = _a.lng;
        this.lat = lat;
        this.lng = lng;
        this.geoSettings.inputString = location.formatted_address;
        this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_7__["RequestDevices"]());
    };
    DeviceDetailComponent.prototype.mapClicked = function (event) {
        var lat = event.coords.lat;
        var lng = event.coords.lng;
        var deviceLocation = this.device.location;
        deviceLocation.geometry.location.lat = lat;
        deviceLocation.geometry.location.lng = lng;
        this.updateLocation(deviceLocation);
    };
    DeviceDetailComponent.prototype.autoCompleteCallback = function (selectedData) {
        if (selectedData.data) {
            var location_2 = selectedData.data;
            this.updateLocation(location_2);
        }
    };
    DeviceDetailComponent.prototype.changeToggle = function (value) {
        var _this = this;
        this.tabSelected = value;
        if (value === "config") {
            this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_7__["LoadConfig"](null));
            setTimeout(function () {
                _this.ReceiveRemoteConfig();
            }, 1000);
        }
    };
    DeviceDetailComponent.prototype.showEditDevice = function () {
        this.editDevice = true;
    };
    DeviceDetailComponent.prototype.closeEditDevice = function () {
        this.editDevice = false;
    };
    DeviceDetailComponent.prototype.updateCamera = function () {
        if (this.cameraInformationChild.updateCamera()) {
            this.closeEditDevice();
        }
    };
    DeviceDetailComponent.prototype.getLocationPTZ = function () {
        var topic = "kerberos/agent/" + this.cloudKey;
        var payload = {
            action: "get-ptz-position",
            device_id: this.deviceId,
            value: {
                timestamp: Math.floor(Date.now() / 1000),
            }
        };
        this.mqttService.publish(topic, payload, this.hub_encryption);
        return false;
    };
    DeviceDetailComponent.prototype.UpdatePTZPosition = function (x, y, z) {
        var topic = "kerberos/agent/" + this.cloudKey;
        var payload = {
            action: "update-ptz-position",
            device_id: this.deviceId,
            value: {
                action: "absolute-move",
                payload: {
                    x: x,
                    y: y,
                    z: z
                }
            }
        };
        this.mqttService.publish(topic, payload, this.hub_encryption);
    };
    DeviceDetailComponent.prototype.GoToPreset = function (preset) {
        var topic = "kerberos/agent/" + this.cloudKey;
        var payload = {
            action: "update-ptz-position",
            device_id: this.deviceId,
            value: {
                action: "preset",
                payload: {
                    preset: preset
                }
            }
        };
        this.mqttService.publish(topic, payload, this.hub_encryption);
    };
    DeviceDetailComponent.prototype.changePTZSelection = function (ptz) {
        this.ptz = ptz;
        this.ptzValue = ptz;
        var item = this.ptzOptions.find(function (o) { return o.value === ptz; });
        if (item) {
            this.ptzText = item.text;
        }
        this.permissionForm.get('ptz').setValue(this.ptz);
    };
    DeviceDetailComponent.prototype.changeRemoteConfigSelection = function (remoteConfig) {
        this.remoteConfig = remoteConfig;
        this.remoteConfigValue = remoteConfig;
        var item = this.remoteConfigOptions.find(function (o) { return o.value === remoteConfig; });
        if (item) {
            this.remoteConfigText = item.text;
        }
        this.permissionForm.get('remoteConfig').setValue(this.remoteConfig);
    };
    DeviceDetailComponent.prototype.changeLiveviewSelection = function (liveview) {
        this.liveview = liveview;
        this.liveviewValue = liveview;
        var item = this.liveviewOptions.find(function (o) { return o.value === liveview; });
        if (item) {
            this.liveviewText = item.text;
        }
        this.permissionForm.get('liveview').setValue(this.liveview);
    };
    DeviceDetailComponent.prototype.ReceiveRemoteConfig = function () {
        var topic = "kerberos/agent/" + this.cloudKey;
        var payload = {
            action: "request-config",
            device_id: this.deviceId,
            value: {
                timestamp: Math.floor(Date.now() / 1000),
            }
        };
        this.mqttService.publish(topic, payload, this.hub_encryption);
    };
    DeviceDetailComponent.prototype.addPreset = function () {
        this.presetFormInvalidControls = this.findInvalidControls(this.presetForm);
        if (this.presetForm.valid) {
            var name_1 = this.presetForm.get('name').value;
            var position = this.presetForm.get('position').value;
            var positions = position.split(",");
            var x = parseFloat(positions[0]);
            var y = parseFloat(positions[1]);
            var z = parseFloat(positions[2]);
            this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_7__["AddPreset"]({
                device: this.deviceId,
                name: name_1,
                x: x,
                y: y,
                z: z
            }));
            // Reset the form
            this.presetForm.reset();
            return true;
        }
        return false;
    };
    DeviceDetailComponent.prototype.doDeletePreset = function () {
        //this.log.Action("remove-preset", {site: this.presetName});
        if (this.presetName) {
            this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_7__["RemovePreset"]({
                device: this.deviceId,
                preset: this.presetName
            }));
            this.deletePreset = false;
        }
    };
    DeviceDetailComponent.prototype.hideDeletePreset = function () {
        this.deletePreset = false;
    };
    DeviceDetailComponent.prototype.showDeletePreset = function (presetName) {
        //this.presetId = presetId;
        this.presetName = presetName;
        this.deletePreset = true;
    };
    DeviceDetailComponent.prototype.findInvalidControls = function (form) {
        var invalid = [];
        var controls = form.controls;
        for (var name_2 in controls) {
            if (controls[name_2].invalid) {
                invalid.push(name_2);
            }
        }
        return invalid;
    };
    DeviceDetailComponent.prototype.updateConfig = function () {
        if (this.configUpdating) {
            return;
        }
        // We'll trigger it.
        this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_7__["UpdateConfig"]());
        this.configFormInvalidControls = this.findInvalidControls(this.configForm);
        if (this.configForm.valid) {
            var config = tslib__WEBPACK_IMPORTED_MODULE_0__["__assign"]({}, this.config, { friendly_name: this.configForm.get('friendly_name').value, capture: tslib__WEBPACK_IMPORTED_MODULE_0__["__assign"]({}, this.config.capture, { ipcamera: tslib__WEBPACK_IMPORTED_MODULE_0__["__assign"]({}, this.config.capture.ipcamera, { rtsp: this.configForm.get('rtsp').value, sub_rtsp: this.configForm.get('sub_rtsp').value, onvif_xaddr: this.configForm.get('onvif_xaddr').value, onvif_username: this.configForm.get('onvif_username').value, onvif_password: this.configForm.get('onvif_password').value }) }), timetable: this.config.timetable.slice(0, 7), region: tslib__WEBPACK_IMPORTED_MODULE_0__["__assign"]({}, this.config.region, { polygon: this.motionRegions.map(function (region, index) {
                        return {
                            id: region.id,
                            coordinates: region.regionPoints,
                        };
                    }) }) });
            if (!this.isDemo) {
                var topic = "kerberos/agent/" + this.cloudKey;
                var payload = {
                    action: "update-config",
                    device_id: this.deviceId,
                    value: {
                        timestamp: Math.floor(Date.now() / 1000),
                        config: config,
                    }
                };
                this.mqttService.publish(topic, payload, this.hub_encryption);
            }
        }
    };
    DeviceDetailComponent.prototype.updatePermissions = function () {
        if (this.deviceUpdating) {
            return;
        }
        // If not a demo, we'll trigger it. 
        if (!this.isDemo) {
            var cameraData = {
                featurePermissions: {
                    ptz: this.permissionForm.get('ptz').value,
                    liveview: this.permissionForm.get('liveview').value,
                    remote_config: this.permissionForm.get('remoteConfig').value,
                }
            };
            this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_7__["UpdateDevice"]({
                device: this.deviceId,
                payload: cameraData,
            }));
        }
    };
    DeviceDetailComponent.prototype.onAddRegion = function (type, device, id, normalized, width, height) {
        if (type === 'polygon') {
            this.motionRegions.push({
                id: id,
                device: device,
                width: width,
                height: height,
                regionPoints: normalized.regionPoints
            });
        }
    };
    DeviceDetailComponent.prototype.onUpdateRegion = function (type, device, id, normalized, width, height) {
        if (type === 'polygon') {
            this.motionRegions = this.motionRegions.map(function (r) { return r.id === id ? {
                id: id,
                device: device,
                width: width,
                height: height,
                regionPoints: normalized.regionPoints
            } : r; });
        }
    };
    DeviceDetailComponent.prototype.onDeleteRegion = function (type, device, id, normalized, width, height) {
        if (type === 'polygon') {
            this.motionRegions = this.motionRegions.filter(function (r) { return r.id !== id; });
        }
    };
    DeviceDetailComponent.prototype.ngOnDestroy = function () {
        this.userSubscription.unsubscribe();
        this.routeSubscription.unsubscribe();
        this.deviceSubscription.unsubscribe();
        this.deviceUpdatingSubscription.unsubscribe();
        this.deviceUpdatedSubscription.unsubscribe();
        this.subscriptionSubscription.unsubscribe();
        this.timeSubscription.unsubscribe();
        this.statusSubscription.unsubscribe();
        this.configSubscription.unsubscribe();
        this.configUpdatedSubscription.unsubscribe();
        this.configUpdatingSubscription.unsubscribe();
    };
    DeviceDetailComponent.prototype.closeAllModals = function () {
        this.closeEditDevice();
    };
    DeviceDetailComponent.ctorParameters = function () { return [
        { type: _angular_router__WEBPACK_IMPORTED_MODULE_4__["ActivatedRoute"] },
        { type: _shared_mqtt_service__WEBPACK_IMPORTED_MODULE_12__["MqttService"] },
        { type: _ngrx_store__WEBPACK_IMPORTED_MODULE_5__["Store"] },
        { type: _angular_common__WEBPACK_IMPORTED_MODULE_15__["DatePipe"] },
        { type: _angular_forms__WEBPACK_IMPORTED_MODULE_16__["FormBuilder"] }
    ]; };
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_2__["ViewChild"])('cameraInformationChild', { static: true }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", _blocks_camerainformation_camerainformation_component__WEBPACK_IMPORTED_MODULE_13__["CameraInformation"])
    ], DeviceDetailComponent.prototype, "cameraInformationChild", void 0);
    DeviceDetailComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_2__["Component"])({
            template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! raw-loader!./device-detail.component.html */ "./node_modules/raw-loader/dist/cjs.js!./src/app/home/devices/pages/device-detail/device-detail.component.html")).default,
            styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! ./device-detail.component.scss */ "./src/app/home/devices/pages/device-detail/device-detail.component.scss")).default]
        }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:paramtypes", [_angular_router__WEBPACK_IMPORTED_MODULE_4__["ActivatedRoute"],
            _shared_mqtt_service__WEBPACK_IMPORTED_MODULE_12__["MqttService"],
            _ngrx_store__WEBPACK_IMPORTED_MODULE_5__["Store"],
            _angular_common__WEBPACK_IMPORTED_MODULE_15__["DatePipe"],
            _angular_forms__WEBPACK_IMPORTED_MODULE_16__["FormBuilder"]])
    ], DeviceDetailComponent);
    return DeviceDetailComponent;
}());



/***/ })

}]);
//# sourceMappingURL=devices-devices-module.js.map