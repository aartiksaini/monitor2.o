(window["webpackJsonp"] = window["webpackJsonp"] || []).push([["roles-roles-module"],{

/***/ "./node_modules/raw-loader/dist/cjs.js!./src/app/home/roles/blocks/pageassignment/pageassignment.component.html":
/*!**********************************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/home/roles/blocks/pageassignment/pageassignment.component.html ***!
  \**********************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("<div class=\"group-assignment\">\n  <h2>Select pages <span *ngIf=\"numberOfSelected > 0\" class=\"text-muted\">({{numberOfSelected}})</span></h2>\n  <p *ngIf=\"baseRole\">Choose the pages you would like to give access to, and will show up in the left navigation menu.</p>\n  <p class=\"text-muted\" *ngIf=\"baseRole\">Showing page access options for base role: <b>{{ baseRole }}</b>.</p>\n  <p class=\"text-muted\" *ngIf=\"!baseRole\">Select a base role in the Role Information tab to see available page access options.</p>\n  <!--p>Assign user’s permissions for Groups below. All selected groups will be visible to this Account.</p-->\n  <div class=\"grouppicker\" *ngIf=\"baseRole\">\n    <ItemPicker [disabled]=\"readonly\" [items]=\"items\" [selected]=\"selected\" [locked]=\"locked\" [onChange]=\"changeSelection\"></ItemPicker>\n  </div>\n</div>\n");

/***/ }),

/***/ "./node_modules/raw-loader/dist/cjs.js!./src/app/home/roles/blocks/roleinformation/roleinformation.component.html":
/*!************************************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/home/roles/blocks/roleinformation/roleinformation.component.html ***!
  \************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("<div class=\"new-account\">\n\n  <div class=\"control-bar\">\n    <div (click)=\"changeToggle('information')\" class=\"tab\" [ngClass]=\"{'active': isSelected('information')}\">\n      <SvgIcon icon=\"dashboard\"></SvgIcon>\n      <span>Role Information</span>\n    </div>\n    <div (click)=\"changeToggle('permissions')\" class=\"tab\" [ngClass]=\"{'active': isSelected('permissions')}\">\n      <SvgIcon icon=\"lock-locked\"></SvgIcon>\n      <span>Page access</span>\n    </div>\n    <div (click)=\"changeToggle('time')\" class=\"tab\" [ngClass]=\"{'active': isSelected('time')}\">\n      <SvgIcon icon=\"lock-locked\"></SvgIcon>\n      <span>Time-based access</span>\n    </div>\n    <div (click)=\"changeToggle('feature')\" class=\"tab\" [ngClass]=\"{'active': isSelected('feature')}\">\n      <SvgIcon icon=\"hammer\"></SvgIcon>\n      <span>Feature access</span>\n    </div>\n  </div><!-- .control-bar -->\n\n  <InfoBox *ngIf=\"roleUpdated && (roleForm.invalid)\"\n           type=\"error\"\n           [text]=\"'Please complete all the missing fields'\"></InfoBox>\n\n\n  <div *ngIf=\"isSelected('information')\" class=\"grid-container --two-columns main-layout\">\n    <div class=\"user-info\" [formGroup]=\"roleForm\" *ngIf=\"roleForm\">\n\n      <h2 class=\"section-header\">Role Information</h2>\n\n      <label [className]=\"this.roleUpdated && this.roleFormInvalidControls.indexOf('roleName') >= 0 ? 'error' : ''\">\n        Role name\n        <input [readonly]=\"role && role.readonly ? true : false\" type=\"text\" placeholder=\"Role name\" formControlName=\"roleName\">\n      </label>\n\n      <SelectInputField [readonly]=\"role && role.readonly ? true : false\" \n        [error]=\"this.roleUpdated && (!this.parentRole || this.parentRole === '')\" icon=\"role\" \n        label=\"Base role\" \n        placeholder=\"Select a base role\" \n        controlName=\"role\" \n        [parentForm]=\"roleForm\" \n        [items]=\"roles\" \n        [value]=\"parentRole\" \n        [default]=\"parentRole\" \n        [onChange]=\"changeRoleSelection\"></SelectInputField>\n      <p class=\"text-muted\">Base role defines maximum access. Page access can only narrow this access.</p>\n\n      <label class=\"toggle-button\">\n        <SliderField [disabled]=\"role && role.readonly ? true : false\" text=\"active\" [value]=\"active\" [change]=\"changeActiveState\"></SliderField>\n        <div class=\"text\">\n          <strong>Role Active</strong>\n          <small>You can temporarily deactivate a Role without deleting it. When assigning a role, this role will no longer show up.</small>\n        </div>\n      </label>\n    </div>\n\n    <div class=\"permission-overview\">\n      <h2 class=\"section-header\">Access overview</h2>\n      <h3 class=\"section-subtitle\">\n        <SvgIcon icon=\"newspaper\"></SvgIcon>\n        Page access\n      </h3>\n      <ul>\n        <li class=\"tag\" *ngFor=\"let page of this.pages\">{{pageIdToName[page] || page}}</li>\n      </ul>\n      <p *ngIf=\"this.pages.length === 0\">No pages selected, select the <b>Permissions</b> tab to select one or more pages.</p>\n    </div><!-- .permission-overview -->\n  </div>\n\n\n  <div *ngIf=\"isSelected('permissions') && roleForm\" [formGroup]=\"roleForm\">\n    <div class=\"grid-container --two-columns\">\n      <PageAssignment [readonly]=\"role && role.readonly ? true : false\" [onChange]=\"changePageSelection\" [items]=\"filteredPageItems\" [selected]=\"this.pages\" [baseRole]=\"parentRole\"></PageAssignment>\n      <div class=\"permission-overview\">\n        <h2 class=\"section-header\">Overview</h2>\n        <ul>\n          <li class=\"tag\" *ngFor=\"let page of this.pages\">{{pageIdToName[page] || page}}</li>\n        </ul>\n        <p *ngIf=\"this.pages.length === 0\">No pages selected, select the <b>Permissions</b> tab to select one or more pages.</p>\n      </div><!-- .permission-overview -->\n    </div>\n  </div>\n\n    \n  <div *ngIf=\"isSelected('feature') && roleForm\" [formGroup]=\"roleForm\">\n    <p>You can enable or disable specific features for a set of users. By disabling specific features on role level, you'll make sure all accounts inheriting this role will not have access to this feature in the UI.</p>\n\n    <div class=\"grid-container --two-columns feature-list\">\n      <div>\n\n        <SelectInputField icon=\"media\" label=\"Live view\" placeholder=\"Allow to watch live view\" controlName=\"liveview\" [parentForm]=\"roleForm\" [items]=\"liveviewOptions\" [value]=\"liveview\" [default]=\"liveviewDefault\" [onChange]=\"changeLiveviewSelection\"></SelectInputField>\n\n        <!--<SelectInputField icon=\"mic\" label=\"Bi-directional audio - Talk back\" placeholder=\"Allow to talk through device\" controlName=\"talk\" [parentForm]=\"roleForm\" [items]=\"talkOptions\" [value]=\"talk\" [default]=\"talkDefault\" [onChange]=\"changeTalkSelection\"></SelectInputField>-->\n        \n        <SelectInputField icon=\"queue\" label=\"Pan/Tilt - Zoom\" placeholder=\"Allow to pan/tilt and zoom\" controlName=\"ptz\" [parentForm]=\"roleForm\" [items]=\"ptzOptions\" [value]=\"ptz\" [default]=\"ptzDefault\" [onChange]=\"changePTZSelection\"></SelectInputField>\n                \n        <!--<SelectInputField icon=\"media\" label=\"Tasks\" placeholder=\"Allow to create tasks\" controlName=\"tasks\" [parentForm]=\"roleForm\" [items]=\"tasksOptions\" [value]=\"tasks\" [default]=\"tasksDefault\" [onChange]=\"changeTasksSelection\"></SelectInputField>-->\n\n        <SelectInputField icon=\"camera\" label=\"Remote configuration\" placeholder=\"Allow to remotely configure\" controlName=\"remoteConfig\" [parentForm]=\"roleForm\" [items]=\"remoteConfigOptions\" [value]=\"remoteConfig\" [default]=\"remoteConfigDefault\" [onChange]=\"changeRemoteConfigSelection\"></SelectInputField>\n\n      </div>\n      <div class=\"permission-overview\">\n        <h2 class=\"section-header\">Features and functions</h2>\n        <ul>\n          <li class=\"tag\">\n            PTZ: {{this.ptz === 0 ? this.ptzDefaultText : this.ptzText}}\n          </li>\n          <li class=\"tag\">\n            Liveview: {{this.liveview === 0 ? this.liveviewDefaultText : this.liveviewText}}\n          </li>\n          <li class=\"tag\">\n            Remote Configuration: {{this.remoteConfig === 0 ? this.remoteConfigDefaultText : this.remoteConfigText}}\n          </li>\n        </ul>\n      </div>\n    </div>\n  </div>\n\n  <div *ngIf=\"isSelected('time') && roleForm\" [formGroup]=\"roleForm\">\n    <p>By adding a time constraint to one or more days, you limit access during a specific time window. This makes sure specific users, assigned to this role, can only access the platform during this time window.</p>\n\n    <label class=\"toggle-button\">\n      <SliderField [disabled]=\"role && role.readonly ? true : false\" text=\"timeWindowActive\" [value]=\"timeWindowActive\" [change]=\"changeTimeRange\"></SliderField>\n      <div class=\"text\">\n        <strong>Enable Time-based access</strong>\n        <small>You can temporarily deactivate the time window without deleting it.</small>\n      </div>\n    </label>\n\n    <div class=\"schedule-container\">\n      <div>\n        <div class=\"duration\">\n          <range-slider\n            label=\"Monday\"\n            [(segments)]=\"timeRangesMonday\"\n            [disabled]=\"(role && role.readonly) || !timeWindowActive\"\n            [minMinutes]=\"0\"\n            [maxMinutes]=\"1440\"\n            [stepMinutes]=\"15\"\n            [minSegmentMinutes]=\"15\"\n            [maxSegments]=\"2\"\n          ></range-slider>\n        </div>\n        <div class=\"duration\">\n          <range-slider\n            label=\"Tuesday\"\n            [(segments)]=\"timeRangesTuesday\"\n            [disabled]=\"(role && role.readonly) || !timeWindowActive\"\n            [minMinutes]=\"0\"\n            [maxMinutes]=\"1440\"\n            [stepMinutes]=\"15\"\n            [minSegmentMinutes]=\"15\"\n            [maxSegments]=\"2\"\n          ></range-slider>\n        </div>\n        <div class=\"duration\">\n          <range-slider\n            label=\"Wednesday\"\n            [(segments)]=\"timeRangesWednesday\"\n            [disabled]=\"(role && role.readonly) || !timeWindowActive\"\n            [minMinutes]=\"0\"\n            [maxMinutes]=\"1440\"\n            [stepMinutes]=\"15\"\n            [minSegmentMinutes]=\"15\"\n            [maxSegments]=\"2\"\n          ></range-slider>\n        </div>\n        <div class=\"duration\">\n          <range-slider\n            label=\"Thursday\"\n            [(segments)]=\"timeRangesThursday\"\n            [disabled]=\"(role && role.readonly) || !timeWindowActive\"\n            [minMinutes]=\"0\"\n            [maxMinutes]=\"1440\"\n            [stepMinutes]=\"15\"\n            [minSegmentMinutes]=\"15\"\n            [maxSegments]=\"2\"\n          ></range-slider>\n        </div>\n        <div class=\"duration\">\n          <range-slider\n            label=\"Friday\"\n            [(segments)]=\"timeRangesFriday\"\n            [disabled]=\"(role && role.readonly) || !timeWindowActive\"\n            [minMinutes]=\"0\"\n            [maxMinutes]=\"1440\"\n            [stepMinutes]=\"15\"\n            [minSegmentMinutes]=\"15\"\n            [maxSegments]=\"2\"\n          ></range-slider>\n        </div>\n      </div>\n      <div class=\"permission-overview\">\n        <div class=\"duration\">\n          <range-slider\n            label=\"Saturday\"\n            [(segments)]=\"timeRangesSaturday\"\n            [disabled]=\"(role && role.readonly) || !timeWindowActive\"\n            [minMinutes]=\"0\"\n            [maxMinutes]=\"1440\"\n            [stepMinutes]=\"15\"\n            [minSegmentMinutes]=\"15\"\n            [maxSegments]=\"2\"\n          ></range-slider>\n        </div>\n        <div class=\"duration\">\n          <range-slider\n            label=\"Sunday\"\n            [(segments)]=\"timeRangesSunday\"\n            [disabled]=\"(role && role.readonly) || !timeWindowActive\"\n            [minMinutes]=\"0\"\n            [maxMinutes]=\"1440\"\n            [stepMinutes]=\"15\"\n            [minSegmentMinutes]=\"15\"\n            [maxSegments]=\"2\"\n          ></range-slider>\n        </div>\n      </div><!-- .time-overview -->\n    </div>\n  </div>\n</div>\n");

/***/ }),

/***/ "./node_modules/raw-loader/dist/cjs.js!./src/app/home/roles/roles.component.html":
/*!***************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/home/roles/roles.component.html ***!
  \***************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("<Modal #addRoleModal class=\"modal\" [open]=\"addRole\" [closeEvent]=\"closeAllModals\" [confirmCloseWhenDirty]=\"true\" [isDirty]=\"hasPendingRoleChanges()\" [draggable]=\"true\">\n  <ModalHeader [close]=\"this.closeAddEditRole\">\n    <ng-container title>\n      {{UCfirst(mode)}} Role\n    </ng-container>\n    <ng-container subtitle></ng-container>\n  </ModalHeader>\n  <ModalBody>\n    <ng-container content>\n      <RoleInformation #rolesInformationChild\n                      [pageItems]=\"pagePickerItems\"\n                      [mode]=\"mode\"\n                      [role]=\"role\"\n                      [editorRole]=\"user && user.role ? user.role : ''\"></RoleInformation>\n    </ng-container>\n  </ModalBody>\n  <ModalActions>\n    <ng-container left>\n      <ButtonField (click)=\"addRoleModal.requestClose()\" text=\"Cancel\" type=\"outlined\" action=\"cross-circle\"></ButtonField>\n    </ng-container>\n    <ng-container right *ngIf=\"!role || (role && !role.readonly)\">\n      <ButtonField (click)=\"this.addUpdateRole()\" [text]=\"mode === 'edit' ? 'Save changes' : 'Add role'\" [action]=\"mode === 'add' ? 'plus-circle' : 'pen'\"></ButtonField>\n    </ng-container>\n  </ModalActions>\n</Modal>\n\n\n<Modal class=\"modal\" [open]=\"deleteRole\" [closeEvent]=\"closeAllModals\" [draggable]=\"true\">\n  <ModalHeader [close]=\"this.closeDeleteRole\">\n    <ng-container title>\n      Delete role\n    </ng-container>\n    <ng-container subtitle></ng-container>\n  </ModalHeader>\n  <ModalBody>\n    <ng-container content>\n      Are you sure you want to delete {{role ? role.username : \"\"}}?\n    </ng-container>\n  </ModalBody>\n  <ModalActions>\n    <ng-container left>\n      <ButtonField (click)=\"this.closeDeleteRole()\" text=\"Cancel\" type=\"outlined\" action=\"cross-circle\"></ButtonField>\n    </ng-container>\n    <ng-container right>\n      <ButtonField (click)=\"this.doDeleteRole()\" text=\"Delete Role\" type=\"alert\" action=\"trash\"></ButtonField>\n    </ng-container>\n  </ModalActions>\n</Modal>\n\n\n<div class=\"accounts\">\n\n  <Breadcrumb\n    icon=\"assignment\"\n    level1=\"Roles\"\n    level1link=\"\"\n    level2=\"Manage role permissions\"\n    activeLevel=\"1\">\n    <ButtonField\n      (click)=\"openAddRole()\"\n      action=\"plus-circle\"\n      type=\"active\"\n      text=\"Add role\"></ButtonField>\n  </Breadcrumb>\n\n\n  <div class=\"control-bar\">\n    <div class=\"filtering\">\n      <SearchField [change]=\"searching\" placeholder=\"Search role..\"></SearchField>\n    </div>\n    <div class=\"sorting\">\n      <RadioSelect\n        icon=\"sorting\"\n        text=\"Name\"\n        default=\"name\"\n        [showSearch]=\"true\"\n        [items]=\"sortOptions\"\n        [onChange]=\"this.onChangeSort\"></RadioSelect>\n    </div>\n  </div><!-- .control-bar -->\n\n  <InfoBox *ngIf=\"showRoleExistsError\" action=\"info\" text=\"The role you tried to created already exists\"></InfoBox>\n\n\n  <h2>Custom Roles</h2>\n  <RolesList *ngIf=\"rolesFilteredBySearch.length > 0\" [user]=\"user\" [roles]=\"rolesFilteredBySearch\" [editRole]=\"openAddEditRole\" [deleteRole]=\"openDeleteRole\"></RolesList>\n  <div class=\"placeholder\">\n    <Placeholder *ngIf=\"rolesFilteredBySearch.length === 0\"\n                 title=\"Create a Role\"\n                 description=\"Group permissions on role level and assign to user accounts.\"\n                 icon=\"plus-circle\"\n                 button=\"Add role\"\n                 (click)=\"this.openAddRole()\">\n    </Placeholder>\n  </div>\n\n  <h2>Generic Roles</h2>\n  <RolesList *ngIf=\"genericRolesFilteredBySearch.length > 0\" [user]=\"user\" [roles]=\"genericRolesFilteredBySearch\" [editRole]=\"openAddEditRole\"></RolesList>\n  <div class=\"placeholder\">\n    <Placeholder *ngIf=\"genericRolesFilteredBySearch.length === 0\"\n                 title=\"No role found\"\n                 description=\"Group permissions on role level and assign to user accounts.\"\n                 icon=\"plus-circle\"\n                 button=\"Add a custom role\"\n                 (click)=\"this.openAddRole()\"></Placeholder>\n  </div>\n\n</div>\n");

/***/ }),

/***/ "./src/app/home/roles/blocks/pageassignment/pageassignment.component.scss":
/*!********************************************************************************!*\
  !*** ./src/app/home/roles/blocks/pageassignment/pageassignment.component.scss ***!
  \********************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("/*\n  Override SASS' handling of HSL(a) color functions, don't touch it and let CSS handle it itself.\n  This will enable the trick with variable alpha channels for CSS color variables (see below).\n*/\n/*\n  Function for defining (not only) vertical rhythm by multiplies of 12px\n    Examples:\n    width: size(2); (equals to \"width: 24px;\")\n    line-height: size(3); (equals to \"line-height: 36px;\")\n*/\n/*\n  Responsivity mixin for custom min-width styles\n    Examples:\n    @include break-from(450px) { ... }\n*/\n/*\n  Shared loading shimmer.\n  Keep size/radius/background-color in components so they can override per-use.\n*/\n:root {\n  /*\n    Usage:\n    - regular colors: \"color: var(--hub);\"\n    - transparent colors: \"color: hsla(var(--hub-hsl), 0.3);\" (mind the \"-hsl\" suffix in variable)\n  */\n  --hub: #84569f;\n  --hub-hsl: 278, 30%, 48%;\n  --hub-darker: hsl(278, 34%, 31%);\n  --hub-darker-hsl: 278, 34%, 31%;\n  --hub-transparent: hsla(278, 30%, 48%, 0.5);\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --enterprise: hsl(162, 24%, 38%);\n  --enterprise-hsl: 162, 24%, 38%;\n  --enterprise-darker: hsl(162, 26%, 26%);\n  --enterprise-darker-hsl: 162, 26%, 26%;\n  --vault: hsl(229, 25%, 45%);\n  --vault-hsl: 229, 25%, 45%;\n  --vault-darker: hsl(230, 28%, 31%);\n  --vault-darker-hsl: 230, 28%, 31%;\n  --secondary: hsl(0, 3%, 41%);\n  --secondary-hsl: 0, 3%, 41%;\n  --secondary-darker: hsl(0, 3%, 48%);\n  --secondary-darker-hsl: 0, 3%, 48%;\n  --text: hsl(0, 3%, 15%);\n  --text-hsl: 0, 3%, 15%;\n  --text-muted: hsl(0, 3%, 41%);\n  --text-muted-hsl: 0, 3%, 41%;\n  --text-light: hsl(0, 5%, 63%);\n  --text-light-hsl: 0, 5%, 63%;\n  --text-darker: hsl(0, 3%, 0%);\n  --card: hsl(0, 0%, 100%);\n  --card-hsl: 0, 0%, 100%;\n  --card-muted: hsl(0, 0%, 98%);\n  --card-muted-hsl: 0, 0%, 98%;\n  --card-transparent: hsla(0, 0%, 100%, 0.91);\n  --info: hsl(205, 74%, 53%);\n  --info-hsl: 205, 74%, 53%;\n  --info-darker: hsl(205, 71%, 41%);\n  --info-darker-hsl: 205, 71%, 41%;\n  --success: hsl(131, 31%, 52%);\n  --success-light: hsl(131, 100%, 90%);\n  --success-hsl: 131, 31%, 52%;\n  --success-darker: hsl(130, 35%, 39%);\n  --success-darker-hsl: 130, 35%, 39%;\n  --warning: hsl(47, 86%, 47%);\n  --warning-hsl: 47, 86%, 47%;\n  --alert: hsl(2, 58%, 48%);\n  --alert-darker: hsl(2, 63%, 36%);\n  --alert-darker-hsl: 2, 63%, 36%;\n  --alert-hsl: 2, 58%, 48%;\n  --gold: hsl(51, 100%, 48%);\n  --gold-darker: hsl(51, 100%, 36%);\n  --gold-darker-hsl: 51, 100%, 36%;\n  --gold-hsl: 51, 100%, 48%;\n  --bg: hsl(0, 5%, 93%);\n  --bg-hsl: 0, 5%, 93%;\n  --bg-muted: hsl(0, 4%, 89%);\n  --bg-muted-hsl: 0, 4%, 89%;\n  --bg-white: hsl(0, 0%, 100%);\n  --bg-white-hsl: 0, 0%, 100%;\n  --bg-active: hsla(0, 0%, 0%, 0.1);\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, #b255b4 58.33%, var(--oss) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, #b255b4 100%);\n  --border-gradient: linear-gradient(90deg, hsla(278, 30%, 48%, 1) 0%, rgb(241, 48, 41) 100%);\n  --device-active: hsla(131, 31%, 52%, 1);\n  --device-inactive: hsla(0, 3%, 41%, 1);\n  --device-idle: hsla(47, 86%, 47%, 1);\n  --device-motion: hsla(2, 58%, 48%, 1);\n  --marker: hsla(47, 86%, 47%, 1);\n  --link: var(--hub);\n  --media-controls: hsla(0, 0%, 100%, 1);\n  --media-controls-bg: hsla(0, 0%, 0%, 1);\n  --media-controls-bg-light: hsla(0, 0%, 0%, 0.7);\n  --media-bar-progress: hsla(0, 0%, 100%, 0.5);\n  --media-bar-hover: hsla(0, 0%, 100%, 0.8);\n  --media-bar-detection: hsla(278, 30%, 48%, 1);\n  --media-bar-detection-highlight: hsla(47, 86%, 47%, 1);\n  --radius: 4px;\n  --main-content-gutter: 24px;\n  --grid-columns: 1fr;\n}\n:root .game2reel {\n  --hub: hsl(49 100% 50%);\n  --hub-hsl: 49 100% 50%;\n  --hub-darker: hsl(49, 100%, 40%);\n  --hub-darker-hsl: 49, 100%, 40%;\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n}\n:root .wdc {\n  --hub: hsl(0 0% 50%);\n  --hub-hsl: 0 0% 50%;\n  --hub-darker: hsl(0, 0%, 0%);\n  --hub-darker-hsl: 0, 0%, 0%;\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n}\n@media only screen and (min-width: 769px) {\n  :root {\n    --main-content-gutter: 36px;\n  }\n}\n@media only screen and (min-width: 1216px) {\n  :root {\n    --main-content-gutter: 48px;\n  }\n}\nbody.dark-theme {\n  --text: hsl(0, 0%, 90%);\n  --text-hsl: 0, 0%, 90%;\n  --text-muted: hsl(0, 0%, 70%);\n  --text-muted-hsl: 0, 0%, 70%;\n  --text-light: hsl(0, 0%, 55%);\n  --text-light-hsl: 0, 0%, 55%;\n  --text-darker: hsl(0, 0%, 100%);\n  --card: hsl(0, 0%, 18%);\n  --card-hsl: 0, 0%, 18%;\n  --card-muted: hsl(0, 0%, 15%);\n  --card-muted-hsl: 0, 0%, 15%;\n  --card-transparent: hsla(0, 0%, 18%, 0.91);\n  --bg: hsl(0, 0%, 10%);\n  --bg-hsl: 0, 0%, 10%;\n  --bg-muted: hsl(0, 0%, 20%);\n  --bg-muted-hsl: 0, 0%, 20%;\n  --bg-white: hsl(0, 0%, 15%);\n  --bg-white-hsl: 0, 0%, 15%;\n  --bg-active: hsla(0, 0%, 100%, 0.1);\n  --link: hsl(0, 0%, 100%);\n}\nbody, .sidebar-panel, .block, .card, nav, header, .mat-card, .mat-dialog-container {\n  transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease;\n}\n/*\n  Usage:\n  @extend %box-shadow;\n*/\n.group-assignment h2 {\n  color: var(--text);\n}\n.group-assignment h2:first-child {\n  margin-top: 0;\n}\n.group-assignment .text-muted {\n  color: var(--text-muted);\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi9hcHAva2VyYmVyb3Mubmcvc3JjL3Njc3MvX2FwcC52YXJpYWJsZXMuc2NzcyIsInNyYy9hcHAvaG9tZS9yb2xlcy9ibG9ja3MvcGFnZWFzc2lnbm1lbnQvcGFnZWFzc2lnbm1lbnQuY29tcG9uZW50LnNjc3MiLCIvYXBwL2tlcmJlcm9zLm5nL3NyYy9hcHAvaG9tZS9yb2xlcy9ibG9ja3MvcGFnZWFzc2lnbm1lbnQvcGFnZWFzc2lnbm1lbnQuY29tcG9uZW50LnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBR0E7OztDQUFBO0FBTUE7Ozs7O0NBQUE7QUE2Q0E7Ozs7Q0FBQTtBQVNBOzs7Q0FBQTtBQTJCQTtFQUdFOzs7O0dBQUE7RUFPQSxjQUFBO0VBQ0Esd0JBQUE7RUFDQSxnQ0FBQTtFQUNBLCtCQUFBO0VBQ0EsMkNBQUE7RUFDQSx1QkFBQTtFQUNBLHNCQUFBO0VBQ0EsOEJBQUE7RUFDQSw2QkFBQTtFQUVBLGdDQUFBO0VBQ0EsK0JBQUE7RUFDQSx1Q0FBQTtFQUNBLHNDQUFBO0VBQ0EsMkJBQUE7RUFDQSwwQkFBQTtFQUNBLGtDQUFBO0VBQ0EsaUNBQUE7RUFFQSw0QkFBQTtFQUNBLDJCQUFBO0VBQ0EsbUNBQUE7RUFDQSxrQ0FBQTtFQUVBLHVCQUFBO0VBQ0Esc0JBQUE7RUFDQSw2QkFBQTtFQUNBLDRCQUFBO0VBQ0EsNkJBQUE7RUFDQSw0QkFBQTtFQUNBLDZCQUFBO0VBRUEsd0JBQUE7RUFDQSx1QkFBQTtFQUNBLDZCQUFBO0VBQ0EsNEJBQUE7RUFDQSwyQ0FBQTtFQUVBLDBCQUFBO0VBQ0EseUJBQUE7RUFDQSxpQ0FBQTtFQUNBLGdDQUFBO0VBQ0EsNkJBQUE7RUFDQSxvQ0FBQTtFQUNBLDRCQUFBO0VBQ0Esb0NBQUE7RUFDQSxtQ0FBQTtFQUNBLDRCQUFBO0VBQ0EsMkJBQUE7RUFDQSx5QkFBQTtFQUNBLGdDQUFBO0VBQ0EsK0JBQUE7RUFDQSx3QkFBQTtFQUNBLDBCQUFBO0VBQ0EsaUNBQUE7RUFDQSxnQ0FBQTtFQUNBLHlCQUFBO0VBRUEscUJBQUE7RUFDQSxvQkFBQTtFQUNBLDJCQUFBO0VBQ0EsMEJBQUE7RUFDQSw0QkFBQTtFQUNBLDJCQUFBO0VBQ0EsaUNBQUE7RUFFQSx3RkFBQTtFQUNBLDRFQUFBO0VBRUEsMkZBQUE7RUFFQSx1Q0FBQTtFQUNBLHNDQUFBO0VBQ0Esb0NBQUE7RUFDQSxxQ0FBQTtFQUVBLCtCQUFBO0VBRUEsa0JBQUE7RUFFQSxzQ0FBQTtFQUNBLHVDQUFBO0VBQ0EsK0NBQUE7RUFDQSw0Q0FBQTtFQUNBLHlDQUFBO0VBQ0EsNkNBQUE7RUFDQSxzREFBQTtFQW1DQSxhQUFBO0VBRUEsMkJBQUE7RUFRQSxtQkFBQTtBQ2hJRjtBRHNGRTtFQUNFLHVCQUFBO0VBQ0Esc0JBQUE7RUFDQSxnQ0FBQTtFQUNBLCtCQUFBO0VBQ0EsdUJBQUE7RUFDQSxzQkFBQTtFQUNBLDhCQUFBO0VBQ0EsNkJBQUE7RUFFQSwrRUFBQTtFQUNBLHNGQUFBO0FDckZKO0FEd0ZFO0VBQ0Usb0JBQUE7RUFDQSxtQkFBQTtFQUNBLDRCQUFBO0VBQ0EsMkJBQUE7RUFDQSx1QkFBQTtFQUNBLHNCQUFBO0VBQ0EsOEJBQUE7RUFDQSw2QkFBQTtFQUVBLCtFQUFBO0VBQ0Esc0ZBQUE7QUN2Rko7QUQ1Rkk7RUF1REo7SUF1SUksMkJBQUE7RUM5RkY7QUFDRjtBRDNGSTtFQWlESjtJQTBJSSwyQkFBQTtFQzVGRjtBQUNGO0FEb0dBO0VBQ0UsdUJBQUE7RUFDQSxzQkFBQTtFQUNBLDZCQUFBO0VBQ0EsNEJBQUE7RUFDQSw2QkFBQTtFQUNBLDRCQUFBO0VBQ0EsK0JBQUE7RUFFQSx1QkFBQTtFQUNBLHNCQUFBO0VBQ0EsNkJBQUE7RUFDQSw0QkFBQTtFQUNBLDBDQUFBO0VBRUEscUJBQUE7RUFDQSxvQkFBQTtFQUNBLDJCQUFBO0VBQ0EsMEJBQUE7RUFDQSwyQkFBQTtFQUNBLDBCQUFBO0VBQ0EsbUNBQUE7RUFFQSx3QkFBQTtBQ3BHRjtBRHdHQTtFQUNFLCtFQUFBO0FDckdGO0FEMEdBOzs7Q0FBQTtBRTNRRTtFQUNFLGtCQUFBO0FEd0tKO0FDdktJO0VBQWdCLGFBQUE7QUQwS3BCO0FDeEtFO0VBQ0Usd0JBQUE7QUQwS0oiLCJmaWxlIjoic3JjL2FwcC9ob21lL3JvbGVzL2Jsb2Nrcy9wYWdlYXNzaWdubWVudC9wYWdlYXNzaWdubWVudC5jb21wb25lbnQuc2NzcyIsInNvdXJjZXNDb250ZW50IjpbIlxuLy8gPT09PT09PT09PSBGVU5DVElPTlMgJiBNSVhJTlMgPT09PT09PT09PSAvL1xuXG4vKlxuICBPdmVycmlkZSBTQVNTJyBoYW5kbGluZyBvZiBIU0woYSkgY29sb3IgZnVuY3Rpb25zLCBkb24ndCB0b3VjaCBpdCBhbmQgbGV0IENTUyBoYW5kbGUgaXQgaXRzZWxmLlxuICBUaGlzIHdpbGwgZW5hYmxlIHRoZSB0cmljayB3aXRoIHZhcmlhYmxlIGFscGhhIGNoYW5uZWxzIGZvciBDU1MgY29sb3IgdmFyaWFibGVzIChzZWUgYmVsb3cpLlxuKi9cbkBmdW5jdGlvbiBoc2xhKCRhcmdzLi4uKSB7IEByZXR1cm4gI3snaHNsYSgjeyRhcmdzfSknfTsgfVxuXG4vKlxuICBGdW5jdGlvbiBmb3IgZGVmaW5pbmcgKG5vdCBvbmx5KSB2ZXJ0aWNhbCByaHl0aG0gYnkgbXVsdGlwbGllcyBvZiAxMnB4XG4gICAgRXhhbXBsZXM6XG4gICAgd2lkdGg6IHNpemUoMik7IChlcXVhbHMgdG8gXCJ3aWR0aDogMjRweDtcIilcbiAgICBsaW5lLWhlaWdodDogc2l6ZSgzKTsgKGVxdWFscyB0byBcImxpbmUtaGVpZ2h0OiAzNnB4O1wiKVxuKi9cbkBmdW5jdGlvbiBzaXplKCRtdWx0aXBsaWVyKSB7XG4gIEByZXR1cm4gJG11bHRpcGxpZXIgKiAxMnB4O1xufVxuXG4vLyBCdWxtYSBicmVha3BvaW50c1xuJGdhcDogMzJweDtcbiRtb2JpbGU6IDQ4MHB4O1xuJHRhYmxldDogNzY5cHg7XG4kZGVza3RvcDpcdDk2MHB4ICsgKDIgKiAkZ2FwKTtcbiR3aWRlc2NyZWVuOlx0MTE1MnB4ICsgKDIgKiAkZ2FwKTtcbiRmdWxsaGQ6IDEzNDRweCArICgyICogJGdhcCk7XG4kc3VwZXJ3aWRlOiAxOTIwcHggKyAoMiAqICRnYXApO1xuJHVsdHJhd2lkZTogMjQwMHB4ICsgKDIgKiAkZ2FwKTtcblxuLy8gUmVzcG9uc2l2ZSBtaXhpbiAoQnVsbWEncylcbkBtaXhpbiBicmVhaygkbWVkaWEpIHtcbiAgQGlmICRtZWRpYSA9PSBtIHtcbiAgICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICRtb2JpbGUpIHsgQGNvbnRlbnQ7IH1cbiAgfVxuICBAZWxzZSBpZiAkbWVkaWEgPT0gdCB7XG4gICAgQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAkdGFibGV0KSB7IEBjb250ZW50OyB9XG4gIH1cbiAgQGVsc2UgaWYgJG1lZGlhID09IGQge1xuICAgIEBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogJGRlc2t0b3ApIHsgQGNvbnRlbnQ7IH1cbiAgfVxuICBAZWxzZSBpZiAkbWVkaWEgPT0gdyB7XG4gICAgQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAkd2lkZXNjcmVlbikgeyBAY29udGVudDsgfVxuICB9XG4gIEBlbHNlIGlmICRtZWRpYSA9PSBmIHtcbiAgICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICRmdWxsaGQpIHsgQGNvbnRlbnQ7IH1cbiAgfVxuICBAZWxzZSBpZiAkbWVkaWEgPT0gcyB7XG4gICAgQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAkc3VwZXJ3aWRlKSB7IEBjb250ZW50OyB9XG4gIH1cbiAgQGVsc2UgaWYgJG1lZGlhID09IHUge1xuICAgIEBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogJHVsdHJhd2lkZSkgeyBAY29udGVudDsgfVxuICB9XG59XG5cbi8qXG4gIFJlc3BvbnNpdml0eSBtaXhpbiBmb3IgY3VzdG9tIG1pbi13aWR0aCBzdHlsZXNcbiAgICBFeGFtcGxlczpcbiAgICBAaW5jbHVkZSBicmVhay1mcm9tKDQ1MHB4KSB7IC4uLiB9XG4qL1xuQG1peGluIGJyZWFrLWZyb20oJHNpemUpIHtcbiAgQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAkc2l6ZSkgeyBAY29udGVudDsgfVxufVxuXG4vKlxuICBTaGFyZWQgbG9hZGluZyBzaGltbWVyLlxuICBLZWVwIHNpemUvcmFkaXVzL2JhY2tncm91bmQtY29sb3IgaW4gY29tcG9uZW50cyBzbyB0aGV5IGNhbiBvdmVycmlkZSBwZXItdXNlLlxuKi9cbkBtaXhpbiBsb2FkaW5nLXNoaW1tZXIoXG4gICRkdXJhdGlvbjogMnMsXG4gICR0aW1pbmc6IGVhc2UtaW4tb3V0LFxuICAkYW5nbGU6IDkwZGVnLFxuICAkc3RhcnQ6IGhzbGEodmFyKC0tY2FyZC1oc2wpLCAwLjgyKSxcbiAgJG1pZGRsZTogaHNsYSh2YXIoLS10ZXh0LWxpZ2h0LWhzbCksIDAuMTIpLFxuICAkZW5kOiBoc2xhKHZhcigtLWNhcmQtaHNsKSwgMC44MiksXG4gICRiYWNrZ3JvdW5kLXNpemU6IDIwMCUgMTAwJVxuKSB7XG4gIGJhY2tncm91bmQtaW1hZ2U6IGxpbmVhci1ncmFkaWVudChcbiAgICAkYW5nbGUsXG4gICAgJHN0YXJ0IDAlLFxuICAgICRtaWRkbGUgNTAlLFxuICAgICRlbmQgMTAwJVxuICApO1xuICBiYWNrZ3JvdW5kLXNpemU6ICRiYWNrZ3JvdW5kLXNpemU7XG4gIGFuaW1hdGlvbjogbG9hZGluZy1hbmltYXRpb24gJGR1cmF0aW9uICR0aW1pbmcgaW5maW5pdGU7XG4gIHdpbGwtY2hhbmdlOiBiYWNrZ3JvdW5kLXBvc2l0aW9uO1xufVxuXG5cbi8vID09PT09PT09PT0gVkFSSUFCTEVTID09PT09PT09PT0gLy9cblxuOnJvb3Qge1xuXG4gIC8vIC0tLS0tLS0tLS0gQ09MT1JTIC0tLS0tLS0tLS0gLy9cbiAgLypcbiAgICBVc2FnZTpcbiAgICAtIHJlZ3VsYXIgY29sb3JzOiBcImNvbG9yOiB2YXIoLS1odWIpO1wiXG4gICAgLSB0cmFuc3BhcmVudCBjb2xvcnM6IFwiY29sb3I6IGhzbGEodmFyKC0taHViLWhzbCksIDAuMyk7XCIgKG1pbmQgdGhlIFwiLWhzbFwiIHN1ZmZpeCBpbiB2YXJpYWJsZSlcbiAgKi9cblxuICAvLyBIVUJcbiAgLS1odWI6ICM4NDU2OWY7XG4gIC0taHViLWhzbDogMjc4LCAzMCUsIDQ4JTtcbiAgLS1odWItZGFya2VyOiBoc2woMjc4LCAzNCUsIDMxJSk7XG4gIC0taHViLWRhcmtlci1oc2w6IDI3OCwgMzQlLCAzMSU7XG4gIC0taHViLXRyYW5zcGFyZW50OiBoc2xhKDI3OCwgMzAlLCA0OCUsIDAuNSk7XG4gIC0tb3NzOiBoc2woMiwgNDglLCAzOSUpO1xuICAtLW9zcy1oc2w6IDIsIDQ4JSwgMzklO1xuICAtLW9zcy1kYXJrZXI6IGhzbCgyLCA1MiUsIDI1JSk7XG4gIC0tb3NzLWRhcmtlci1oc2w6IDIsIDUyJSwgMjUlO1xuXG4gIC0tZW50ZXJwcmlzZTogaHNsKDE2MiwgMjQlLCAzOCUpO1xuICAtLWVudGVycHJpc2UtaHNsOiAxNjIsIDI0JSwgMzglO1xuICAtLWVudGVycHJpc2UtZGFya2VyOiBoc2woMTYyLCAyNiUsIDI2JSk7XG4gIC0tZW50ZXJwcmlzZS1kYXJrZXItaHNsOiAxNjIsIDI2JSwgMjYlO1xuICAtLXZhdWx0OiBoc2woMjI5LCAyNSUsIDQ1JSk7XG4gIC0tdmF1bHQtaHNsOiAyMjksIDI1JSwgNDUlO1xuICAtLXZhdWx0LWRhcmtlcjogaHNsKDIzMCwgMjglLCAzMSUpO1xuICAtLXZhdWx0LWRhcmtlci1oc2w6IDIzMCwgMjglLCAzMSU7XG5cbiAgLS1zZWNvbmRhcnk6IGhzbCgwLCAzJSwgNDElKTtcbiAgLS1zZWNvbmRhcnktaHNsOiAwLCAzJSwgNDElO1xuICAtLXNlY29uZGFyeS1kYXJrZXI6IGhzbCgwLCAzJSwgNDglKTtcbiAgLS1zZWNvbmRhcnktZGFya2VyLWhzbDogMCwgMyUsIDQ4JTtcblxuICAtLXRleHQ6IGhzbCgwLCAzJSwgMTUlKTtcbiAgLS10ZXh0LWhzbDogMCwgMyUsIDE1JTtcbiAgLS10ZXh0LW11dGVkOiBoc2woMCwgMyUsIDQxJSk7XG4gIC0tdGV4dC1tdXRlZC1oc2w6IDAsIDMlLCA0MSU7XG4gIC0tdGV4dC1saWdodDogaHNsKDAsIDUlLCA2MyUpO1xuICAtLXRleHQtbGlnaHQtaHNsOiAwLCA1JSwgNjMlO1xuICAtLXRleHQtZGFya2VyOiBoc2woMCwgMyUsIDAlKTtcblxuICAtLWNhcmQ6IGhzbCgwLCAwJSwgMTAwJSk7XG4gIC0tY2FyZC1oc2w6IDAsIDAlLCAxMDAlO1xuICAtLWNhcmQtbXV0ZWQ6IGhzbCgwLCAwJSwgOTglKTtcbiAgLS1jYXJkLW11dGVkLWhzbDogMCwgMCUsIDk4JTtcbiAgLS1jYXJkLXRyYW5zcGFyZW50OiBoc2xhKDAsIDAlLCAxMDAlLCAwLjkxKTtcblxuICAtLWluZm86IGhzbCgyMDUsIDc0JSwgNTMlKTtcbiAgLS1pbmZvLWhzbDogMjA1LCA3NCUsIDUzJTtcbiAgLS1pbmZvLWRhcmtlcjogaHNsKDIwNSwgNzElLCA0MSUpO1xuICAtLWluZm8tZGFya2VyLWhzbDogMjA1LCA3MSUsIDQxJTtcbiAgLS1zdWNjZXNzOiBoc2woMTMxLCAzMSUsIDUyJSk7XG4gIC0tc3VjY2Vzcy1saWdodDogaHNsKDEzMSwgMTAwJSwgOTAlKTtcbiAgLS1zdWNjZXNzLWhzbDogMTMxLCAzMSUsIDUyJTtcbiAgLS1zdWNjZXNzLWRhcmtlcjogaHNsKDEzMCwgMzUlLCAzOSUpO1xuICAtLXN1Y2Nlc3MtZGFya2VyLWhzbDogMTMwLCAzNSUsIDM5JTtcbiAgLS13YXJuaW5nOiBoc2woNDcsIDg2JSwgNDclKTtcbiAgLS13YXJuaW5nLWhzbDogNDcsIDg2JSwgNDclO1xuICAtLWFsZXJ0OiBoc2woMiwgNTglLCA0OCUpO1xuICAtLWFsZXJ0LWRhcmtlcjogaHNsKDIsIDYzJSwgMzYlKTtcbiAgLS1hbGVydC1kYXJrZXItaHNsOiAyLCA2MyUsIDM2JTtcbiAgLS1hbGVydC1oc2w6IDIsIDU4JSwgNDglO1xuICAtLWdvbGQ6IGhzbCg1MSwgMTAwJSwgNDglKTtcbiAgLS1nb2xkLWRhcmtlcjogaHNsKDUxLCAxMDAlLCAzNiUpO1xuICAtLWdvbGQtZGFya2VyLWhzbDogNTEsIDEwMCUsIDM2JTtcbiAgLS1nb2xkLWhzbDogNTEsIDEwMCUsIDQ4JTtcblxuICAtLWJnOiBoc2woMCwgNSUsIDkzJSk7XG4gIC0tYmctaHNsOiAwLCA1JSwgOTMlO1xuICAtLWJnLW11dGVkOiBoc2woMCwgNCUsIDg5JSk7XG4gIC0tYmctbXV0ZWQtaHNsOiAwLCA0JSwgODklO1xuICAtLWJnLXdoaXRlOiBoc2woMCwgMCUsIDEwMCUpO1xuICAtLWJnLXdoaXRlLWhzbDogMCwgMCUsIDEwMCU7XG4gIC0tYmctYWN0aXZlOiBoc2xhKDAsIDAlLCAwJSwgMC4xKTtcblxuICAtLXVwcGVyLWdyYWRpZW50OiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsICNiMjU1YjQgNTguMzMlLCB2YXIoLS1vc3MpIDEwMCUpO1xuICAtLXVwcGVyLWdyYWRpZW50LW1vYmlsZTogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCAjYjI1NWI0IDEwMCUpO1xuXG4gIC0tYm9yZGVyLWdyYWRpZW50OiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIGhzbGEoMjc4LCAzMCUsIDQ4JSwgMSkgMCUsIHJnYigyNDEsIDQ4LCA0MSkgMTAwJSk7XG5cbiAgLS1kZXZpY2UtYWN0aXZlOiBoc2xhKDEzMSwgMzElLCA1MiUsIDEpO1xuICAtLWRldmljZS1pbmFjdGl2ZTogaHNsYSgwLCAzJSwgNDElLCAxKTtcbiAgLS1kZXZpY2UtaWRsZTogaHNsYSg0NywgODYlLCA0NyUsIDEpO1xuICAtLWRldmljZS1tb3Rpb246IGhzbGEoMiwgNTglLCA0OCUsIDEpO1xuXG4gIC0tbWFya2VyOiBoc2xhKDQ3LCA4NiUsIDQ3JSwgMSk7XG5cbiAgLS1saW5rOiB2YXIoLS1odWIpO1xuXG4gIC0tbWVkaWEtY29udHJvbHM6IGhzbGEoMCwgMCUsIDEwMCUsIDEpO1xuICAtLW1lZGlhLWNvbnRyb2xzLWJnOiBoc2xhKDAsIDAlLCAwJSwgMSk7XG4gIC0tbWVkaWEtY29udHJvbHMtYmctbGlnaHQ6IGhzbGEoMCwgMCUsIDAlLCAwLjcpO1xuICAtLW1lZGlhLWJhci1wcm9ncmVzczogaHNsYSgwLCAwJSwgMTAwJSwgMC41KTtcbiAgLS1tZWRpYS1iYXItaG92ZXI6IGhzbGEoMCwgMCUsIDEwMCUsIDAuOCk7XG4gIC0tbWVkaWEtYmFyLWRldGVjdGlvbjogaHNsYSgyNzgsIDMwJSwgNDglLCAxKTtcbiAgLS1tZWRpYS1iYXItZGV0ZWN0aW9uLWhpZ2hsaWdodDogaHNsYSg0NywgODYlLCA0NyUsIDEpO1xuXG4gIC8vIEdBTUUyUkVFTFxuICAuZ2FtZTJyZWVsIHtcbiAgICAtLWh1YjogaHNsKDQ5IDEwMCUgNTAlKTtcbiAgICAtLWh1Yi1oc2w6IDQ5IDEwMCUgNTAlO1xuICAgIC0taHViLWRhcmtlcjogaHNsKDQ5LCAxMDAlLCA0MCUpO1xuICAgIC0taHViLWRhcmtlci1oc2w6IDQ5LCAxMDAlLCA0MCU7XG4gICAgLS1vc3M6IGhzbCgyLCA0OCUsIDM5JSk7XG4gICAgLS1vc3MtaHNsOiAyLCA0OCUsIDM5JTtcbiAgICAtLW9zcy1kYXJrZXI6IGhzbCgyLCA1MiUsIDI1JSk7XG4gICAgLS1vc3MtZGFya2VyLWhzbDogMiwgNTIlLCAyNSU7XG5cbiAgICAtLXVwcGVyLWdyYWRpZW50OiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsIHZhcigtLWh1Yi1kYXJrZXIpIDEwMCUpO1xuICAgIC0tdXBwZXItZ3JhZGllbnQtbW9iaWxlOiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsIHZhcigtLWh1Yi1kYXJrZXIpIDEwMCUpO1xuICB9XG5cbiAgLndkYyB7XG4gICAgLS1odWI6IGhzbCgwIDAlIDUwJSk7XG4gICAgLS1odWItaHNsOiAwIDAlIDUwJTtcbiAgICAtLWh1Yi1kYXJrZXI6IGhzbCgwLCAwJSwgMCUpO1xuICAgIC0taHViLWRhcmtlci1oc2w6IDAsIDAlLCAwJTtcbiAgICAtLW9zczogaHNsKDIsIDQ4JSwgMzklKTtcbiAgICAtLW9zcy1oc2w6IDIsIDQ4JSwgMzklO1xuICAgIC0tb3NzLWRhcmtlcjogaHNsKDIsIDUyJSwgMjUlKTtcbiAgICAtLW9zcy1kYXJrZXItaHNsOiAyLCA1MiUsIDI1JTtcblxuICAgIC0tdXBwZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG4gICAgLS11cHBlci1ncmFkaWVudC1tb2JpbGU6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG4gIH1cblxuXG5cbiAgLy8gLS0tLS0tLS0tLSBVSSAtLS0tLS0tLS0tIC8vXG5cbiAgLS1yYWRpdXM6IDRweDtcblxuICAtLW1haW4tY29udGVudC1ndXR0ZXI6IDI0cHg7IC8vIG1hcmdpbnMgYmV0d2VlbiBtYWluIGNvbnRlbnQgYW5kIHNpZGViYXIvdmlld3BvcnRcbiAgQGluY2x1ZGUgYnJlYWsodCkge1xuICAgIC0tbWFpbi1jb250ZW50LWd1dHRlcjogMzZweDtcbiAgfVxuICBAaW5jbHVkZSBicmVhayh3KSB7XG4gICAgLS1tYWluLWNvbnRlbnQtZ3V0dGVyOiA0OHB4O1xuICB9XG5cbiAgLS1ncmlkLWNvbHVtbnM6IDFmcjtcblxufVxuXG4vLyA9PT09PT09PT09IERBUksgVEhFTUUgPT09PT09PT09PSAvL1xuXG5ib2R5LmRhcmstdGhlbWUge1xuICAtLXRleHQ6IGhzbCgwLCAwJSwgOTAlKTtcbiAgLS10ZXh0LWhzbDogMCwgMCUsIDkwJTtcbiAgLS10ZXh0LW11dGVkOiBoc2woMCwgMCUsIDcwJSk7XG4gIC0tdGV4dC1tdXRlZC1oc2w6IDAsIDAlLCA3MCU7XG4gIC0tdGV4dC1saWdodDogaHNsKDAsIDAlLCA1NSUpO1xuICAtLXRleHQtbGlnaHQtaHNsOiAwLCAwJSwgNTUlO1xuICAtLXRleHQtZGFya2VyOiBoc2woMCwgMCUsIDEwMCUpO1xuXG4gIC0tY2FyZDogaHNsKDAsIDAlLCAxOCUpO1xuICAtLWNhcmQtaHNsOiAwLCAwJSwgMTglO1xuICAtLWNhcmQtbXV0ZWQ6IGhzbCgwLCAwJSwgMTUlKTtcbiAgLS1jYXJkLW11dGVkLWhzbDogMCwgMCUsIDE1JTtcbiAgLS1jYXJkLXRyYW5zcGFyZW50OiBoc2xhKDAsIDAlLCAxOCUsIDAuOTEpO1xuXG4gIC0tYmc6IGhzbCgwLCAwJSwgMTAlKTtcbiAgLS1iZy1oc2w6IDAsIDAlLCAxMCU7XG4gIC0tYmctbXV0ZWQ6IGhzbCgwLCAwJSwgMjAlKTtcbiAgLS1iZy1tdXRlZC1oc2w6IDAsIDAlLCAyMCU7XG4gIC0tYmctd2hpdGU6IGhzbCgwLCAwJSwgMTUlKTtcbiAgLS1iZy13aGl0ZS1oc2w6IDAsIDAlLCAxNSU7XG4gIC0tYmctYWN0aXZlOiBoc2xhKDAsIDAlLCAxMDAlLCAwLjEpO1xuXG4gIC0tbGluazogaHNsKDAsIDAlLCAxMDAlKTtcbn1cblxuLy8gVGhlbWUgdHJhbnNpdGlvbiBmb3Igc21vb3RoIGRhcmsgbW9kZSBzd2l0Y2hpbmdcbmJvZHksIC5zaWRlYmFyLXBhbmVsLCAuYmxvY2ssIC5jYXJkLCBuYXYsIGhlYWRlciwgLm1hdC1jYXJkLCAubWF0LWRpYWxvZy1jb250YWluZXIge1xuICB0cmFuc2l0aW9uOiBiYWNrZ3JvdW5kLWNvbG9yIDAuM3MgZWFzZSwgY29sb3IgMC4zcyBlYXNlLCBib3JkZXItY29sb3IgMC4zcyBlYXNlO1xufVxuXG5cbi8vID09PT09PT09PT0gUExBQ0VIT0xERVJTID09PT09PT09PT0gLy9cbi8qXG4gIFVzYWdlOlxuICBAZXh0ZW5kICVib3gtc2hhZG93O1xuKi9cblxuJWNhcmQtaGVhZGVyLXNoYWRvdyB7XG4gIGJveC1zaGFkb3c6IDAgMXB4IDFweCByZ2JhKDAsIDAsIDAsIDAuMDcpO1xufVxuXG4lY2FyZC1mb290ZXItc2hhZG93IHtcbiAgYm94LXNoYWRvdzogMCAtMXB4IDFweCByZ2JhKDAsIDAsIDAsIDAuMDcpO1xufVxuXG4lYm94LXNoYWRvdyB7XG4gIGJveC1zaGFkb3c6IDBweCA0cHggNHB4IHJnYmEoMCwgMCwgMCwgMC4wMyk7XG59XG5cbiVib3gtc2hhZG93LWJpZ2dlciB7XG4gIGJveC1zaGFkb3c6IDBweCA0cHggMzRweCByZ2JhKDAsIDAsIDAsIDAuMDQpLCAwcHggM3B4IDRweCByZ2JhKDAsIDAsIDAsIDAuMSk7XG59XG5cbiVtb2RhbC1zaGFkb3cge1xuICBib3gtc2hhZG93OiAwcHggNHB4IDM0cHggcmdiYSgwLCAwLCAwLCAwLjI0KSwgMHB4IDNweCA0cHggcmdiYSgwLCAwLCAwLCAwLjIpO1xufVxuXG4ldGZ4IHtcbiAgdHJhbnNpdGlvbjogYWxsIDAuMXM7XG59XG5cbiV0ZXh0LWVsbGlwc2lzIHtcbiAgb3ZlcmZsb3c6IGhpZGRlbjtcbiAgdGV4dC1vdmVyZmxvdzogZWxsaXBzaXM7XG4gIHdoaXRlLXNwYWNlOiBub3dyYXA7XG59XG5cbi8vIE1peGluIGZvciBjb21tb24gZmxleCBzdHlsZXNcbkBtaXhpbiBmbGV4LXNwYWNlIHtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAganVzdGlmeS1jb250ZW50OiBzcGFjZS1iZXR3ZWVuO1xufVxuXG5AbWl4aW4gZmxleC1jZW50ZXIge1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbn1cblxuLy8gTWl4aW4gZm9yIGJ1dHRvbiBzdHlsZXNcbkBtaXhpbiBidXR0b24tc3R5bGVzKCRiZy1jb2xvciwgJGJvcmRlci1jb2xvcikge1xuICBwYWRkaW5nOiBzaXplKDAuMjUpIHNpemUoMSk7XG4gIGJveC1zaXppbmc6IGJvcmRlci1ib3g7XG4gIGJhY2tncm91bmQtY29sb3I6ICRiZy1jb2xvcjtcbiAgY29sb3I6IHZhcigtLWNhcmQpO1xuICBib3JkZXItcmFkaXVzOiB2YXIoLS1yYWRpdXMpO1xuICBib3JkZXItYm90dG9tOiAycHggc29saWQgJGJvcmRlci1jb2xvcjtcbiAgdHJhbnNpdGlvbjogYmFja2dyb3VuZC1jb2xvciAwLjNzO1xuICBjdXJzb3I6IHBvaW50ZXI7XG59XG5cbi8vIE1peGluIGZvciBpY29uIHN0eWxlc1xuQG1peGluIGljb24tc3R5bGVzIHtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG4gIGhlaWdodDogc2l6ZSgxKTtcbiAgd2lkdGg6IHNpemUoMSk7XG59XG5cbi8vIE1peGluIGZvciBob3ZlciBzdHlsZXNcbkBtaXhpbiBob3Zlci1zdHlsZXMoJGJnLWNvbG9yKSB7XG4gICY6aG92ZXIge1xuICAgIGJvcmRlcjogMDtcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiAkYmctY29sb3I7XG4gIH1cbn1cblxuQG1peGluIGVkaXQtYnV0dG9ue1xuICBjb2xvcjogdmFyKC0taHViKTtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG4gIFN2Z0ljb257XG4gICAgY3Vyc29yOiBwb2ludGVyO1xuICAgIGhlaWdodDogc2l6ZSgxLjI1KTtcbiAgICB3aWR0aDogc2l6ZSgxLjI1KTtcbiAgICAmOmhvdmVyLCAmLi0tYWN0aXZle1xuICAgICAgY29sb3I6IHZhcigtLWh1Yi1kYXJrZXIpO1xuICAgIH1cbiAgfVxufVxuIiwiLypcbiAgT3ZlcnJpZGUgU0FTUycgaGFuZGxpbmcgb2YgSFNMKGEpIGNvbG9yIGZ1bmN0aW9ucywgZG9uJ3QgdG91Y2ggaXQgYW5kIGxldCBDU1MgaGFuZGxlIGl0IGl0c2VsZi5cbiAgVGhpcyB3aWxsIGVuYWJsZSB0aGUgdHJpY2sgd2l0aCB2YXJpYWJsZSBhbHBoYSBjaGFubmVscyBmb3IgQ1NTIGNvbG9yIHZhcmlhYmxlcyAoc2VlIGJlbG93KS5cbiovXG4vKlxuICBGdW5jdGlvbiBmb3IgZGVmaW5pbmcgKG5vdCBvbmx5KSB2ZXJ0aWNhbCByaHl0aG0gYnkgbXVsdGlwbGllcyBvZiAxMnB4XG4gICAgRXhhbXBsZXM6XG4gICAgd2lkdGg6IHNpemUoMik7IChlcXVhbHMgdG8gXCJ3aWR0aDogMjRweDtcIilcbiAgICBsaW5lLWhlaWdodDogc2l6ZSgzKTsgKGVxdWFscyB0byBcImxpbmUtaGVpZ2h0OiAzNnB4O1wiKVxuKi9cbi8qXG4gIFJlc3BvbnNpdml0eSBtaXhpbiBmb3IgY3VzdG9tIG1pbi13aWR0aCBzdHlsZXNcbiAgICBFeGFtcGxlczpcbiAgICBAaW5jbHVkZSBicmVhay1mcm9tKDQ1MHB4KSB7IC4uLiB9XG4qL1xuLypcbiAgU2hhcmVkIGxvYWRpbmcgc2hpbW1lci5cbiAgS2VlcCBzaXplL3JhZGl1cy9iYWNrZ3JvdW5kLWNvbG9yIGluIGNvbXBvbmVudHMgc28gdGhleSBjYW4gb3ZlcnJpZGUgcGVyLXVzZS5cbiovXG46cm9vdCB7XG4gIC8qXG4gICAgVXNhZ2U6XG4gICAgLSByZWd1bGFyIGNvbG9yczogXCJjb2xvcjogdmFyKC0taHViKTtcIlxuICAgIC0gdHJhbnNwYXJlbnQgY29sb3JzOiBcImNvbG9yOiBoc2xhKHZhcigtLWh1Yi1oc2wpLCAwLjMpO1wiIChtaW5kIHRoZSBcIi1oc2xcIiBzdWZmaXggaW4gdmFyaWFibGUpXG4gICovXG4gIC0taHViOiAjODQ1NjlmO1xuICAtLWh1Yi1oc2w6IDI3OCwgMzAlLCA0OCU7XG4gIC0taHViLWRhcmtlcjogaHNsKDI3OCwgMzQlLCAzMSUpO1xuICAtLWh1Yi1kYXJrZXItaHNsOiAyNzgsIDM0JSwgMzElO1xuICAtLWh1Yi10cmFuc3BhcmVudDogaHNsYSgyNzgsIDMwJSwgNDglLCAwLjUpO1xuICAtLW9zczogaHNsKDIsIDQ4JSwgMzklKTtcbiAgLS1vc3MtaHNsOiAyLCA0OCUsIDM5JTtcbiAgLS1vc3MtZGFya2VyOiBoc2woMiwgNTIlLCAyNSUpO1xuICAtLW9zcy1kYXJrZXItaHNsOiAyLCA1MiUsIDI1JTtcbiAgLS1lbnRlcnByaXNlOiBoc2woMTYyLCAyNCUsIDM4JSk7XG4gIC0tZW50ZXJwcmlzZS1oc2w6IDE2MiwgMjQlLCAzOCU7XG4gIC0tZW50ZXJwcmlzZS1kYXJrZXI6IGhzbCgxNjIsIDI2JSwgMjYlKTtcbiAgLS1lbnRlcnByaXNlLWRhcmtlci1oc2w6IDE2MiwgMjYlLCAyNiU7XG4gIC0tdmF1bHQ6IGhzbCgyMjksIDI1JSwgNDUlKTtcbiAgLS12YXVsdC1oc2w6IDIyOSwgMjUlLCA0NSU7XG4gIC0tdmF1bHQtZGFya2VyOiBoc2woMjMwLCAyOCUsIDMxJSk7XG4gIC0tdmF1bHQtZGFya2VyLWhzbDogMjMwLCAyOCUsIDMxJTtcbiAgLS1zZWNvbmRhcnk6IGhzbCgwLCAzJSwgNDElKTtcbiAgLS1zZWNvbmRhcnktaHNsOiAwLCAzJSwgNDElO1xuICAtLXNlY29uZGFyeS1kYXJrZXI6IGhzbCgwLCAzJSwgNDglKTtcbiAgLS1zZWNvbmRhcnktZGFya2VyLWhzbDogMCwgMyUsIDQ4JTtcbiAgLS10ZXh0OiBoc2woMCwgMyUsIDE1JSk7XG4gIC0tdGV4dC1oc2w6IDAsIDMlLCAxNSU7XG4gIC0tdGV4dC1tdXRlZDogaHNsKDAsIDMlLCA0MSUpO1xuICAtLXRleHQtbXV0ZWQtaHNsOiAwLCAzJSwgNDElO1xuICAtLXRleHQtbGlnaHQ6IGhzbCgwLCA1JSwgNjMlKTtcbiAgLS10ZXh0LWxpZ2h0LWhzbDogMCwgNSUsIDYzJTtcbiAgLS10ZXh0LWRhcmtlcjogaHNsKDAsIDMlLCAwJSk7XG4gIC0tY2FyZDogaHNsKDAsIDAlLCAxMDAlKTtcbiAgLS1jYXJkLWhzbDogMCwgMCUsIDEwMCU7XG4gIC0tY2FyZC1tdXRlZDogaHNsKDAsIDAlLCA5OCUpO1xuICAtLWNhcmQtbXV0ZWQtaHNsOiAwLCAwJSwgOTglO1xuICAtLWNhcmQtdHJhbnNwYXJlbnQ6IGhzbGEoMCwgMCUsIDEwMCUsIDAuOTEpO1xuICAtLWluZm86IGhzbCgyMDUsIDc0JSwgNTMlKTtcbiAgLS1pbmZvLWhzbDogMjA1LCA3NCUsIDUzJTtcbiAgLS1pbmZvLWRhcmtlcjogaHNsKDIwNSwgNzElLCA0MSUpO1xuICAtLWluZm8tZGFya2VyLWhzbDogMjA1LCA3MSUsIDQxJTtcbiAgLS1zdWNjZXNzOiBoc2woMTMxLCAzMSUsIDUyJSk7XG4gIC0tc3VjY2Vzcy1saWdodDogaHNsKDEzMSwgMTAwJSwgOTAlKTtcbiAgLS1zdWNjZXNzLWhzbDogMTMxLCAzMSUsIDUyJTtcbiAgLS1zdWNjZXNzLWRhcmtlcjogaHNsKDEzMCwgMzUlLCAzOSUpO1xuICAtLXN1Y2Nlc3MtZGFya2VyLWhzbDogMTMwLCAzNSUsIDM5JTtcbiAgLS13YXJuaW5nOiBoc2woNDcsIDg2JSwgNDclKTtcbiAgLS13YXJuaW5nLWhzbDogNDcsIDg2JSwgNDclO1xuICAtLWFsZXJ0OiBoc2woMiwgNTglLCA0OCUpO1xuICAtLWFsZXJ0LWRhcmtlcjogaHNsKDIsIDYzJSwgMzYlKTtcbiAgLS1hbGVydC1kYXJrZXItaHNsOiAyLCA2MyUsIDM2JTtcbiAgLS1hbGVydC1oc2w6IDIsIDU4JSwgNDglO1xuICAtLWdvbGQ6IGhzbCg1MSwgMTAwJSwgNDglKTtcbiAgLS1nb2xkLWRhcmtlcjogaHNsKDUxLCAxMDAlLCAzNiUpO1xuICAtLWdvbGQtZGFya2VyLWhzbDogNTEsIDEwMCUsIDM2JTtcbiAgLS1nb2xkLWhzbDogNTEsIDEwMCUsIDQ4JTtcbiAgLS1iZzogaHNsKDAsIDUlLCA5MyUpO1xuICAtLWJnLWhzbDogMCwgNSUsIDkzJTtcbiAgLS1iZy1tdXRlZDogaHNsKDAsIDQlLCA4OSUpO1xuICAtLWJnLW11dGVkLWhzbDogMCwgNCUsIDg5JTtcbiAgLS1iZy13aGl0ZTogaHNsKDAsIDAlLCAxMDAlKTtcbiAgLS1iZy13aGl0ZS1oc2w6IDAsIDAlLCAxMDAlO1xuICAtLWJnLWFjdGl2ZTogaHNsYSgwLCAwJSwgMCUsIDAuMSk7XG4gIC0tdXBwZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgI2IyNTViNCA1OC4zMyUsIHZhcigtLW9zcykgMTAwJSk7XG4gIC0tdXBwZXItZ3JhZGllbnQtbW9iaWxlOiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsICNiMjU1YjQgMTAwJSk7XG4gIC0tYm9yZGVyLWdyYWRpZW50OiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIGhzbGEoMjc4LCAzMCUsIDQ4JSwgMSkgMCUsIHJnYigyNDEsIDQ4LCA0MSkgMTAwJSk7XG4gIC0tZGV2aWNlLWFjdGl2ZTogaHNsYSgxMzEsIDMxJSwgNTIlLCAxKTtcbiAgLS1kZXZpY2UtaW5hY3RpdmU6IGhzbGEoMCwgMyUsIDQxJSwgMSk7XG4gIC0tZGV2aWNlLWlkbGU6IGhzbGEoNDcsIDg2JSwgNDclLCAxKTtcbiAgLS1kZXZpY2UtbW90aW9uOiBoc2xhKDIsIDU4JSwgNDglLCAxKTtcbiAgLS1tYXJrZXI6IGhzbGEoNDcsIDg2JSwgNDclLCAxKTtcbiAgLS1saW5rOiB2YXIoLS1odWIpO1xuICAtLW1lZGlhLWNvbnRyb2xzOiBoc2xhKDAsIDAlLCAxMDAlLCAxKTtcbiAgLS1tZWRpYS1jb250cm9scy1iZzogaHNsYSgwLCAwJSwgMCUsIDEpO1xuICAtLW1lZGlhLWNvbnRyb2xzLWJnLWxpZ2h0OiBoc2xhKDAsIDAlLCAwJSwgMC43KTtcbiAgLS1tZWRpYS1iYXItcHJvZ3Jlc3M6IGhzbGEoMCwgMCUsIDEwMCUsIDAuNSk7XG4gIC0tbWVkaWEtYmFyLWhvdmVyOiBoc2xhKDAsIDAlLCAxMDAlLCAwLjgpO1xuICAtLW1lZGlhLWJhci1kZXRlY3Rpb246IGhzbGEoMjc4LCAzMCUsIDQ4JSwgMSk7XG4gIC0tbWVkaWEtYmFyLWRldGVjdGlvbi1oaWdobGlnaHQ6IGhzbGEoNDcsIDg2JSwgNDclLCAxKTtcbiAgLS1yYWRpdXM6IDRweDtcbiAgLS1tYWluLWNvbnRlbnQtZ3V0dGVyOiAyNHB4O1xuICAtLWdyaWQtY29sdW1uczogMWZyO1xufVxuOnJvb3QgLmdhbWUycmVlbCB7XG4gIC0taHViOiBoc2woNDkgMTAwJSA1MCUpO1xuICAtLWh1Yi1oc2w6IDQ5IDEwMCUgNTAlO1xuICAtLWh1Yi1kYXJrZXI6IGhzbCg0OSwgMTAwJSwgNDAlKTtcbiAgLS1odWItZGFya2VyLWhzbDogNDksIDEwMCUsIDQwJTtcbiAgLS1vc3M6IGhzbCgyLCA0OCUsIDM5JSk7XG4gIC0tb3NzLWhzbDogMiwgNDglLCAzOSU7XG4gIC0tb3NzLWRhcmtlcjogaHNsKDIsIDUyJSwgMjUlKTtcbiAgLS1vc3MtZGFya2VyLWhzbDogMiwgNTIlLCAyNSU7XG4gIC0tdXBwZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG4gIC0tdXBwZXItZ3JhZGllbnQtbW9iaWxlOiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsIHZhcigtLWh1Yi1kYXJrZXIpIDEwMCUpO1xufVxuOnJvb3QgLndkYyB7XG4gIC0taHViOiBoc2woMCAwJSA1MCUpO1xuICAtLWh1Yi1oc2w6IDAgMCUgNTAlO1xuICAtLWh1Yi1kYXJrZXI6IGhzbCgwLCAwJSwgMCUpO1xuICAtLWh1Yi1kYXJrZXItaHNsOiAwLCAwJSwgMCU7XG4gIC0tb3NzOiBoc2woMiwgNDglLCAzOSUpO1xuICAtLW9zcy1oc2w6IDIsIDQ4JSwgMzklO1xuICAtLW9zcy1kYXJrZXI6IGhzbCgyLCA1MiUsIDI1JSk7XG4gIC0tb3NzLWRhcmtlci1oc2w6IDIsIDUyJSwgMjUlO1xuICAtLXVwcGVyLWdyYWRpZW50OiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsIHZhcigtLWh1Yi1kYXJrZXIpIDEwMCUpO1xuICAtLXVwcGVyLWdyYWRpZW50LW1vYmlsZTogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCB2YXIoLS1odWItZGFya2VyKSAxMDAlKTtcbn1cbkBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogNzY5cHgpIHtcbiAgOnJvb3Qge1xuICAgIC0tbWFpbi1jb250ZW50LWd1dHRlcjogMzZweDtcbiAgfVxufVxuQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAxMjE2cHgpIHtcbiAgOnJvb3Qge1xuICAgIC0tbWFpbi1jb250ZW50LWd1dHRlcjogNDhweDtcbiAgfVxufVxuXG5ib2R5LmRhcmstdGhlbWUge1xuICAtLXRleHQ6IGhzbCgwLCAwJSwgOTAlKTtcbiAgLS10ZXh0LWhzbDogMCwgMCUsIDkwJTtcbiAgLS10ZXh0LW11dGVkOiBoc2woMCwgMCUsIDcwJSk7XG4gIC0tdGV4dC1tdXRlZC1oc2w6IDAsIDAlLCA3MCU7XG4gIC0tdGV4dC1saWdodDogaHNsKDAsIDAlLCA1NSUpO1xuICAtLXRleHQtbGlnaHQtaHNsOiAwLCAwJSwgNTUlO1xuICAtLXRleHQtZGFya2VyOiBoc2woMCwgMCUsIDEwMCUpO1xuICAtLWNhcmQ6IGhzbCgwLCAwJSwgMTglKTtcbiAgLS1jYXJkLWhzbDogMCwgMCUsIDE4JTtcbiAgLS1jYXJkLW11dGVkOiBoc2woMCwgMCUsIDE1JSk7XG4gIC0tY2FyZC1tdXRlZC1oc2w6IDAsIDAlLCAxNSU7XG4gIC0tY2FyZC10cmFuc3BhcmVudDogaHNsYSgwLCAwJSwgMTglLCAwLjkxKTtcbiAgLS1iZzogaHNsKDAsIDAlLCAxMCUpO1xuICAtLWJnLWhzbDogMCwgMCUsIDEwJTtcbiAgLS1iZy1tdXRlZDogaHNsKDAsIDAlLCAyMCUpO1xuICAtLWJnLW11dGVkLWhzbDogMCwgMCUsIDIwJTtcbiAgLS1iZy13aGl0ZTogaHNsKDAsIDAlLCAxNSUpO1xuICAtLWJnLXdoaXRlLWhzbDogMCwgMCUsIDE1JTtcbiAgLS1iZy1hY3RpdmU6IGhzbGEoMCwgMCUsIDEwMCUsIDAuMSk7XG4gIC0tbGluazogaHNsKDAsIDAlLCAxMDAlKTtcbn1cblxuYm9keSwgLnNpZGViYXItcGFuZWwsIC5ibG9jaywgLmNhcmQsIG5hdiwgaGVhZGVyLCAubWF0LWNhcmQsIC5tYXQtZGlhbG9nLWNvbnRhaW5lciB7XG4gIHRyYW5zaXRpb246IGJhY2tncm91bmQtY29sb3IgMC4zcyBlYXNlLCBjb2xvciAwLjNzIGVhc2UsIGJvcmRlci1jb2xvciAwLjNzIGVhc2U7XG59XG5cbi8qXG4gIFVzYWdlOlxuICBAZXh0ZW5kICVib3gtc2hhZG93O1xuKi9cbi5ncm91cC1hc3NpZ25tZW50IGgyIHtcbiAgY29sb3I6IHZhcigtLXRleHQpO1xufVxuLmdyb3VwLWFzc2lnbm1lbnQgaDI6Zmlyc3QtY2hpbGQge1xuICBtYXJnaW4tdG9wOiAwO1xufVxuLmdyb3VwLWFzc2lnbm1lbnQgLnRleHQtbXV0ZWQge1xuICBjb2xvcjogdmFyKC0tdGV4dC1tdXRlZCk7XG59IiwiQGltcG9ydCBcIi4uLy4uLy4uLy4uLy4uL3Njc3MvX2FwcC52YXJpYWJsZXMuc2Nzc1wiO1xuXG4uZ3JvdXAtYXNzaWdubWVudCB7XG4gIGgyIHtcbiAgICBjb2xvcjogdmFyKC0tdGV4dCk7XG4gICAgJjpmaXJzdC1jaGlsZCB7IG1hcmdpbi10b3A6IDA7IH1cbiAgfVxuICAudGV4dC1tdXRlZCB7XG4gICAgY29sb3I6IHZhcigtLXRleHQtbXV0ZWQpO1xuICB9XG59XG4iXX0= */");

/***/ }),

/***/ "./src/app/home/roles/blocks/pageassignment/pageassignment.component.ts":
/*!******************************************************************************!*\
  !*** ./src/app/home/roles/blocks/pageassignment/pageassignment.component.ts ***!
  \******************************************************************************/
/*! exports provided: PageAssignment */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "PageAssignment", function() { return PageAssignment; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");


var PageAssignment = /** @class */ (function () {
    function PageAssignment() {
        this.baseRole = "";
        this.readonly = false;
        this.numberOfSelected = 0;
        this.changeSelection = this.changeSelection.bind(this);
    }
    PageAssignment.prototype.ngOnChanges = function (changes) {
        if (changes.selected) {
            this.selectedValues = changes.selected.currentValue;
            if (!this.selectedValues) {
                this.selectedValues = [];
            }
        }
        if (changes.locked) {
            this.lockedValues = changes.locked.currentValue;
            if (!this.lockedValues) {
                this.lockedValues = [];
            }
        }
        var allValues = [];
        if (this.lockedValues) {
            allValues = tslib__WEBPACK_IMPORTED_MODULE_0__["__spread"](new Set(tslib__WEBPACK_IMPORTED_MODULE_0__["__spread"](this.lockedValues.map(function (l) { return l.value; }), this.selectedValues)));
        }
        else {
            allValues = tslib__WEBPACK_IMPORTED_MODULE_0__["__spread"](new Set(this.selectedValues));
        }
        this.numberOfSelected = allValues.length;
    };
    PageAssignment.prototype.changeSelection = function (items) {
        var _this = this;
        this.selectedValues = items;
        var allValues = [];
        if (this.lockedValues) {
            allValues = tslib__WEBPACK_IMPORTED_MODULE_0__["__spread"](new Set(tslib__WEBPACK_IMPORTED_MODULE_0__["__spread"](this.lockedValues.map(function (l) { return l.value; }), this.selectedValues)));
        }
        else {
            allValues = tslib__WEBPACK_IMPORTED_MODULE_0__["__spread"](new Set(this.selectedValues));
        }
        this.numberOfSelected = allValues.length;
        // Make sure the selection is a subset of the item list.
        // (It could be that cameras where removed, and they are ghosting in here).
        items = items.filter(function (i) {
            return _this.items.find(function (item) { return item.value == i; });
        });
        if (this.onChange) {
            this.onChange(items);
        }
    };
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])(),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", Object)
    ], PageAssignment.prototype, "items", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])(),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", Object)
    ], PageAssignment.prototype, "selected", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])(),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", Object)
    ], PageAssignment.prototype, "onChange", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])(),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", Object)
    ], PageAssignment.prototype, "locked", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])(),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", String)
    ], PageAssignment.prototype, "baseRole", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])(),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", Boolean)
    ], PageAssignment.prototype, "readonly", void 0);
    PageAssignment = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
            selector: 'PageAssignment',
            template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! raw-loader!./pageassignment.component.html */ "./node_modules/raw-loader/dist/cjs.js!./src/app/home/roles/blocks/pageassignment/pageassignment.component.html")).default,
            styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! ./pageassignment.component.scss */ "./src/app/home/roles/blocks/pageassignment/pageassignment.component.scss")).default]
        }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:paramtypes", [])
    ], PageAssignment);
    return PageAssignment;
}());



/***/ }),

/***/ "./src/app/home/roles/blocks/roleinformation/roleinformation.component.scss":
/*!**********************************************************************************!*\
  !*** ./src/app/home/roles/blocks/roleinformation/roleinformation.component.scss ***!
  \**********************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("/*\n  Override SASS' handling of HSL(a) color functions, don't touch it and let CSS handle it itself.\n  This will enable the trick with variable alpha channels for CSS color variables (see below).\n*/\n/*\n  Function for defining (not only) vertical rhythm by multiplies of 12px\n    Examples:\n    width: size(2); (equals to \"width: 24px;\")\n    line-height: size(3); (equals to \"line-height: 36px;\")\n*/\n/*\n  Responsivity mixin for custom min-width styles\n    Examples:\n    @include break-from(450px) { ... }\n*/\n/*\n  Shared loading shimmer.\n  Keep size/radius/background-color in components so they can override per-use.\n*/\n:root {\n  /*\n    Usage:\n    - regular colors: \"color: var(--hub);\"\n    - transparent colors: \"color: hsla(var(--hub-hsl), 0.3);\" (mind the \"-hsl\" suffix in variable)\n  */\n  --hub: #84569f;\n  --hub-hsl: 278, 30%, 48%;\n  --hub-darker: hsl(278, 34%, 31%);\n  --hub-darker-hsl: 278, 34%, 31%;\n  --hub-transparent: hsla(278, 30%, 48%, 0.5);\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --enterprise: hsl(162, 24%, 38%);\n  --enterprise-hsl: 162, 24%, 38%;\n  --enterprise-darker: hsl(162, 26%, 26%);\n  --enterprise-darker-hsl: 162, 26%, 26%;\n  --vault: hsl(229, 25%, 45%);\n  --vault-hsl: 229, 25%, 45%;\n  --vault-darker: hsl(230, 28%, 31%);\n  --vault-darker-hsl: 230, 28%, 31%;\n  --secondary: hsl(0, 3%, 41%);\n  --secondary-hsl: 0, 3%, 41%;\n  --secondary-darker: hsl(0, 3%, 48%);\n  --secondary-darker-hsl: 0, 3%, 48%;\n  --text: hsl(0, 3%, 15%);\n  --text-hsl: 0, 3%, 15%;\n  --text-muted: hsl(0, 3%, 41%);\n  --text-muted-hsl: 0, 3%, 41%;\n  --text-light: hsl(0, 5%, 63%);\n  --text-light-hsl: 0, 5%, 63%;\n  --text-darker: hsl(0, 3%, 0%);\n  --card: hsl(0, 0%, 100%);\n  --card-hsl: 0, 0%, 100%;\n  --card-muted: hsl(0, 0%, 98%);\n  --card-muted-hsl: 0, 0%, 98%;\n  --card-transparent: hsla(0, 0%, 100%, 0.91);\n  --info: hsl(205, 74%, 53%);\n  --info-hsl: 205, 74%, 53%;\n  --info-darker: hsl(205, 71%, 41%);\n  --info-darker-hsl: 205, 71%, 41%;\n  --success: hsl(131, 31%, 52%);\n  --success-light: hsl(131, 100%, 90%);\n  --success-hsl: 131, 31%, 52%;\n  --success-darker: hsl(130, 35%, 39%);\n  --success-darker-hsl: 130, 35%, 39%;\n  --warning: hsl(47, 86%, 47%);\n  --warning-hsl: 47, 86%, 47%;\n  --alert: hsl(2, 58%, 48%);\n  --alert-darker: hsl(2, 63%, 36%);\n  --alert-darker-hsl: 2, 63%, 36%;\n  --alert-hsl: 2, 58%, 48%;\n  --gold: hsl(51, 100%, 48%);\n  --gold-darker: hsl(51, 100%, 36%);\n  --gold-darker-hsl: 51, 100%, 36%;\n  --gold-hsl: 51, 100%, 48%;\n  --bg: hsl(0, 5%, 93%);\n  --bg-hsl: 0, 5%, 93%;\n  --bg-muted: hsl(0, 4%, 89%);\n  --bg-muted-hsl: 0, 4%, 89%;\n  --bg-white: hsl(0, 0%, 100%);\n  --bg-white-hsl: 0, 0%, 100%;\n  --bg-active: hsla(0, 0%, 0%, 0.1);\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, #b255b4 58.33%, var(--oss) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, #b255b4 100%);\n  --border-gradient: linear-gradient(90deg, hsla(278, 30%, 48%, 1) 0%, rgb(241, 48, 41) 100%);\n  --device-active: hsla(131, 31%, 52%, 1);\n  --device-inactive: hsla(0, 3%, 41%, 1);\n  --device-idle: hsla(47, 86%, 47%, 1);\n  --device-motion: hsla(2, 58%, 48%, 1);\n  --marker: hsla(47, 86%, 47%, 1);\n  --link: var(--hub);\n  --media-controls: hsla(0, 0%, 100%, 1);\n  --media-controls-bg: hsla(0, 0%, 0%, 1);\n  --media-controls-bg-light: hsla(0, 0%, 0%, 0.7);\n  --media-bar-progress: hsla(0, 0%, 100%, 0.5);\n  --media-bar-hover: hsla(0, 0%, 100%, 0.8);\n  --media-bar-detection: hsla(278, 30%, 48%, 1);\n  --media-bar-detection-highlight: hsla(47, 86%, 47%, 1);\n  --radius: 4px;\n  --main-content-gutter: 24px;\n  --grid-columns: 1fr;\n}\n:root .game2reel {\n  --hub: hsl(49 100% 50%);\n  --hub-hsl: 49 100% 50%;\n  --hub-darker: hsl(49, 100%, 40%);\n  --hub-darker-hsl: 49, 100%, 40%;\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n}\n:root .wdc {\n  --hub: hsl(0 0% 50%);\n  --hub-hsl: 0 0% 50%;\n  --hub-darker: hsl(0, 0%, 0%);\n  --hub-darker-hsl: 0, 0%, 0%;\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n}\n@media only screen and (min-width: 769px) {\n  :root {\n    --main-content-gutter: 36px;\n  }\n}\n@media only screen and (min-width: 1216px) {\n  :root {\n    --main-content-gutter: 48px;\n  }\n}\nbody.dark-theme {\n  --text: hsl(0, 0%, 90%);\n  --text-hsl: 0, 0%, 90%;\n  --text-muted: hsl(0, 0%, 70%);\n  --text-muted-hsl: 0, 0%, 70%;\n  --text-light: hsl(0, 0%, 55%);\n  --text-light-hsl: 0, 0%, 55%;\n  --text-darker: hsl(0, 0%, 100%);\n  --card: hsl(0, 0%, 18%);\n  --card-hsl: 0, 0%, 18%;\n  --card-muted: hsl(0, 0%, 15%);\n  --card-muted-hsl: 0, 0%, 15%;\n  --card-transparent: hsla(0, 0%, 18%, 0.91);\n  --bg: hsl(0, 0%, 10%);\n  --bg-hsl: 0, 0%, 10%;\n  --bg-muted: hsl(0, 0%, 20%);\n  --bg-muted-hsl: 0, 0%, 20%;\n  --bg-white: hsl(0, 0%, 15%);\n  --bg-white-hsl: 0, 0%, 15%;\n  --bg-active: hsla(0, 0%, 100%, 0.1);\n  --link: hsl(0, 0%, 100%);\n}\nbody, .sidebar-panel, .block, .card, nav, header, .mat-card, .mat-dialog-container {\n  transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease;\n}\n/*\n  Usage:\n  @extend %box-shadow;\n*/\n.new-account .control-bar {\n  margin: -24px -24px 24px;\n  background-color: hsla(var(--card-hsl), 0.3);\n}\n@media only screen and (min-width: 769px) {\n  .new-account .control-bar {\n    margin: -24px -36px 24px;\n  }\n}\n@media only screen and (min-width: 1216px) {\n  .new-account .control-bar {\n    padding: 0;\n  }\n}\n@media only screen and (min-width: 769px) {\n  .new-account .grid-container {\n    --columns: 2;\n  }\n}\n@media only screen and (min-width: 1024px) {\n  .new-account .grid-container.main-layout {\n    --gapH: 36px;\n  }\n}\n@media only screen and (min-width: 1024px) {\n  .new-account .grid-container.--three-columns {\n    --columns: 3;\n  }\n}\n.new-account .schedule-container {\n  display: flex;\n  flex-direction: column;\n  gap: 24px;\n}\n.new-account .permission-overview {\n  margin-top: 36px;\n}\n@media only screen and (min-width: 769px) {\n  .new-account .permission-overview {\n    margin: 0;\n  }\n}\n.new-account .permission-overview h3.section-subtitle {\n  display: flex;\n  align-items: center;\n}\n.new-account .permission-overview h3.section-subtitle SvgIcon {\n  margin-right: 9px;\n}\n.new-account .permission-overview ul {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n}\n.new-account .permission-overview ul li.tag {\n  display: inline-block;\n  font-size: 15px;\n  color: var(--text-muted);\n  border: 1px solid hsla(var(--text-muted-hsl), 0.5);\n  border-radius: var(--radius);\n  margin: 0 6px 6px 0;\n  padding: 3px 6px;\n}\n.new-account Infobox {\n  display: grid;\n  margin: 0 0 24px 0;\n}\n.new-account GroupAssignment,\n.new-account SiteAssignment,\n.new-account CameraAssignment {\n  margin: 24px 0 12px;\n}\n.new-account .duration {\n  background: var(--card);\n  border: 1px solid var(--bg-muted);\n  box-sizing: border-box;\n  border-radius: var(--radius);\n  padding: 12px 24px;\n}\n.new-account .duration + .duration {\n  margin-top: 12px;\n}\n.new-account .duration p {\n  font-size: 13px;\n  font-weight: 400;\n  color: var(--text-muted);\n  margin: 0 0 24px;\n}\n.new-account .feature-list {\n  padding-bottom: 200px;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi9hcHAva2VyYmVyb3Mubmcvc3JjL3Njc3MvX2FwcC52YXJpYWJsZXMuc2NzcyIsInNyYy9hcHAvaG9tZS9yb2xlcy9ibG9ja3Mvcm9sZWluZm9ybWF0aW9uL3JvbGVpbmZvcm1hdGlvbi5jb21wb25lbnQuc2NzcyIsIi9hcHAva2VyYmVyb3Mubmcvc3JjL2FwcC9ob21lL3JvbGVzL2Jsb2Nrcy9yb2xlaW5mb3JtYXRpb24vcm9sZWluZm9ybWF0aW9uLmNvbXBvbmVudC5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUdBOzs7Q0FBQTtBQU1BOzs7OztDQUFBO0FBNkNBOzs7O0NBQUE7QUFTQTs7O0NBQUE7QUEyQkE7RUFHRTs7OztHQUFBO0VBT0EsY0FBQTtFQUNBLHdCQUFBO0VBQ0EsZ0NBQUE7RUFDQSwrQkFBQTtFQUNBLDJDQUFBO0VBQ0EsdUJBQUE7RUFDQSxzQkFBQTtFQUNBLDhCQUFBO0VBQ0EsNkJBQUE7RUFFQSxnQ0FBQTtFQUNBLCtCQUFBO0VBQ0EsdUNBQUE7RUFDQSxzQ0FBQTtFQUNBLDJCQUFBO0VBQ0EsMEJBQUE7RUFDQSxrQ0FBQTtFQUNBLGlDQUFBO0VBRUEsNEJBQUE7RUFDQSwyQkFBQTtFQUNBLG1DQUFBO0VBQ0Esa0NBQUE7RUFFQSx1QkFBQTtFQUNBLHNCQUFBO0VBQ0EsNkJBQUE7RUFDQSw0QkFBQTtFQUNBLDZCQUFBO0VBQ0EsNEJBQUE7RUFDQSw2QkFBQTtFQUVBLHdCQUFBO0VBQ0EsdUJBQUE7RUFDQSw2QkFBQTtFQUNBLDRCQUFBO0VBQ0EsMkNBQUE7RUFFQSwwQkFBQTtFQUNBLHlCQUFBO0VBQ0EsaUNBQUE7RUFDQSxnQ0FBQTtFQUNBLDZCQUFBO0VBQ0Esb0NBQUE7RUFDQSw0QkFBQTtFQUNBLG9DQUFBO0VBQ0EsbUNBQUE7RUFDQSw0QkFBQTtFQUNBLDJCQUFBO0VBQ0EseUJBQUE7RUFDQSxnQ0FBQTtFQUNBLCtCQUFBO0VBQ0Esd0JBQUE7RUFDQSwwQkFBQTtFQUNBLGlDQUFBO0VBQ0EsZ0NBQUE7RUFDQSx5QkFBQTtFQUVBLHFCQUFBO0VBQ0Esb0JBQUE7RUFDQSwyQkFBQTtFQUNBLDBCQUFBO0VBQ0EsNEJBQUE7RUFDQSwyQkFBQTtFQUNBLGlDQUFBO0VBRUEsd0ZBQUE7RUFDQSw0RUFBQTtFQUVBLDJGQUFBO0VBRUEsdUNBQUE7RUFDQSxzQ0FBQTtFQUNBLG9DQUFBO0VBQ0EscUNBQUE7RUFFQSwrQkFBQTtFQUVBLGtCQUFBO0VBRUEsc0NBQUE7RUFDQSx1Q0FBQTtFQUNBLCtDQUFBO0VBQ0EsNENBQUE7RUFDQSx5Q0FBQTtFQUNBLDZDQUFBO0VBQ0Esc0RBQUE7RUFtQ0EsYUFBQTtFQUVBLDJCQUFBO0VBUUEsbUJBQUE7QUNoSUY7QURzRkU7RUFDRSx1QkFBQTtFQUNBLHNCQUFBO0VBQ0EsZ0NBQUE7RUFDQSwrQkFBQTtFQUNBLHVCQUFBO0VBQ0Esc0JBQUE7RUFDQSw4QkFBQTtFQUNBLDZCQUFBO0VBRUEsK0VBQUE7RUFDQSxzRkFBQTtBQ3JGSjtBRHdGRTtFQUNFLG9CQUFBO0VBQ0EsbUJBQUE7RUFDQSw0QkFBQTtFQUNBLDJCQUFBO0VBQ0EsdUJBQUE7RUFDQSxzQkFBQTtFQUNBLDhCQUFBO0VBQ0EsNkJBQUE7RUFFQSwrRUFBQTtFQUNBLHNGQUFBO0FDdkZKO0FENUZJO0VBdURKO0lBdUlJLDJCQUFBO0VDOUZGO0FBQ0Y7QUQzRkk7RUFpREo7SUEwSUksMkJBQUE7RUM1RkY7QUFDRjtBRG9HQTtFQUNFLHVCQUFBO0VBQ0Esc0JBQUE7RUFDQSw2QkFBQTtFQUNBLDRCQUFBO0VBQ0EsNkJBQUE7RUFDQSw0QkFBQTtFQUNBLCtCQUFBO0VBRUEsdUJBQUE7RUFDQSxzQkFBQTtFQUNBLDZCQUFBO0VBQ0EsNEJBQUE7RUFDQSwwQ0FBQTtFQUVBLHFCQUFBO0VBQ0Esb0JBQUE7RUFDQSwyQkFBQTtFQUNBLDBCQUFBO0VBQ0EsMkJBQUE7RUFDQSwwQkFBQTtFQUNBLG1DQUFBO0VBRUEsd0JBQUE7QUNwR0Y7QUR3R0E7RUFDRSwrRUFBQTtBQ3JHRjtBRDBHQTs7O0NBQUE7QUUzUUU7RUFDRSx3QkFBQTtFQUNBLDRDQUFBO0FEd0tKO0FEMUlJO0VFaENGO0lBR3NCLHdCQUFBO0VEMkt0QjtBQUNGO0FEeklJO0VFdENGO0lBSXNCLFVBQUE7RUQrS3RCO0FBQ0Y7QURwSkk7RUV6QkY7SUFDc0IsWUFBQTtFRGdMdEI7QUFDRjtBRHRKSTtFRTFCQTtJQUNzQixZQUFBO0VEbUx4QjtBQUNGO0FEM0pJO0VFckJGO0lBQ3NCLFlBQUE7RURtTHRCO0FBQ0Y7QUNqTEU7RUFDRSxhQUFBO0VBQ0Esc0JBQUE7RUFDQSxTQUFBO0FEbUxKO0FDaExFO0VBQ0UsZ0JBQUE7QURrTEo7QUQzS0k7RUVSRjtJQUVzQixTQUFBO0VEcUx0QjtBQUNGO0FDckxJO0VBQ0UsYUFBQTtFQUNBLG1CQUFBO0FEdUxOO0FDdExNO0VBQVUsaUJBQUE7QUR5TGhCO0FDdkxJO0VBQ0UsZ0JBQUE7RUFDQSxTQUFBO0VBQ0EsVUFBQTtBRHlMTjtBQ3hMTTtFQUNFLHFCQUFBO0VBQ0EsZUFBQTtFQUNBLHdCQUFBO0VBQ0Esa0RBQUE7RUFDQSw0QkFBQTtFQUNBLG1CQUFBO0VBQ0EsZ0JBQUE7QUQwTFI7QUNyTEU7RUFDRSxhQUFBO0VBQ0Esa0JBQUE7QUR1TEo7QUNwTEU7OztFQUdFLG1CQUFBO0FEc0xKO0FDbkxFO0VBQ0UsdUJBQUE7RUFDQSxpQ0FBQTtFQUNBLHNCQUFBO0VBQ0EsNEJBQUE7RUFDQSxrQkFBQTtBRHFMSjtBQ25MSTtFQUNFLGdCQUFBO0FEcUxOO0FDbkxJO0VBQ0UsZUFBQTtFQUNBLGdCQUFBO0VBQ0Esd0JBQUE7RUFDQSxnQkFBQTtBRHFMTjtBQ2pMRTtFQUNFLHFCQUFBO0FEbUxKIiwiZmlsZSI6InNyYy9hcHAvaG9tZS9yb2xlcy9ibG9ja3Mvcm9sZWluZm9ybWF0aW9uL3JvbGVpbmZvcm1hdGlvbi5jb21wb25lbnQuc2NzcyIsInNvdXJjZXNDb250ZW50IjpbIlxuLy8gPT09PT09PT09PSBGVU5DVElPTlMgJiBNSVhJTlMgPT09PT09PT09PSAvL1xuXG4vKlxuICBPdmVycmlkZSBTQVNTJyBoYW5kbGluZyBvZiBIU0woYSkgY29sb3IgZnVuY3Rpb25zLCBkb24ndCB0b3VjaCBpdCBhbmQgbGV0IENTUyBoYW5kbGUgaXQgaXRzZWxmLlxuICBUaGlzIHdpbGwgZW5hYmxlIHRoZSB0cmljayB3aXRoIHZhcmlhYmxlIGFscGhhIGNoYW5uZWxzIGZvciBDU1MgY29sb3IgdmFyaWFibGVzIChzZWUgYmVsb3cpLlxuKi9cbkBmdW5jdGlvbiBoc2xhKCRhcmdzLi4uKSB7IEByZXR1cm4gI3snaHNsYSgjeyRhcmdzfSknfTsgfVxuXG4vKlxuICBGdW5jdGlvbiBmb3IgZGVmaW5pbmcgKG5vdCBvbmx5KSB2ZXJ0aWNhbCByaHl0aG0gYnkgbXVsdGlwbGllcyBvZiAxMnB4XG4gICAgRXhhbXBsZXM6XG4gICAgd2lkdGg6IHNpemUoMik7IChlcXVhbHMgdG8gXCJ3aWR0aDogMjRweDtcIilcbiAgICBsaW5lLWhlaWdodDogc2l6ZSgzKTsgKGVxdWFscyB0byBcImxpbmUtaGVpZ2h0OiAzNnB4O1wiKVxuKi9cbkBmdW5jdGlvbiBzaXplKCRtdWx0aXBsaWVyKSB7XG4gIEByZXR1cm4gJG11bHRpcGxpZXIgKiAxMnB4O1xufVxuXG4vLyBCdWxtYSBicmVha3BvaW50c1xuJGdhcDogMzJweDtcbiRtb2JpbGU6IDQ4MHB4O1xuJHRhYmxldDogNzY5cHg7XG4kZGVza3RvcDpcdDk2MHB4ICsgKDIgKiAkZ2FwKTtcbiR3aWRlc2NyZWVuOlx0MTE1MnB4ICsgKDIgKiAkZ2FwKTtcbiRmdWxsaGQ6IDEzNDRweCArICgyICogJGdhcCk7XG4kc3VwZXJ3aWRlOiAxOTIwcHggKyAoMiAqICRnYXApO1xuJHVsdHJhd2lkZTogMjQwMHB4ICsgKDIgKiAkZ2FwKTtcblxuLy8gUmVzcG9uc2l2ZSBtaXhpbiAoQnVsbWEncylcbkBtaXhpbiBicmVhaygkbWVkaWEpIHtcbiAgQGlmICRtZWRpYSA9PSBtIHtcbiAgICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICRtb2JpbGUpIHsgQGNvbnRlbnQ7IH1cbiAgfVxuICBAZWxzZSBpZiAkbWVkaWEgPT0gdCB7XG4gICAgQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAkdGFibGV0KSB7IEBjb250ZW50OyB9XG4gIH1cbiAgQGVsc2UgaWYgJG1lZGlhID09IGQge1xuICAgIEBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogJGRlc2t0b3ApIHsgQGNvbnRlbnQ7IH1cbiAgfVxuICBAZWxzZSBpZiAkbWVkaWEgPT0gdyB7XG4gICAgQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAkd2lkZXNjcmVlbikgeyBAY29udGVudDsgfVxuICB9XG4gIEBlbHNlIGlmICRtZWRpYSA9PSBmIHtcbiAgICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICRmdWxsaGQpIHsgQGNvbnRlbnQ7IH1cbiAgfVxuICBAZWxzZSBpZiAkbWVkaWEgPT0gcyB7XG4gICAgQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAkc3VwZXJ3aWRlKSB7IEBjb250ZW50OyB9XG4gIH1cbiAgQGVsc2UgaWYgJG1lZGlhID09IHUge1xuICAgIEBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogJHVsdHJhd2lkZSkgeyBAY29udGVudDsgfVxuICB9XG59XG5cbi8qXG4gIFJlc3BvbnNpdml0eSBtaXhpbiBmb3IgY3VzdG9tIG1pbi13aWR0aCBzdHlsZXNcbiAgICBFeGFtcGxlczpcbiAgICBAaW5jbHVkZSBicmVhay1mcm9tKDQ1MHB4KSB7IC4uLiB9XG4qL1xuQG1peGluIGJyZWFrLWZyb20oJHNpemUpIHtcbiAgQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAkc2l6ZSkgeyBAY29udGVudDsgfVxufVxuXG4vKlxuICBTaGFyZWQgbG9hZGluZyBzaGltbWVyLlxuICBLZWVwIHNpemUvcmFkaXVzL2JhY2tncm91bmQtY29sb3IgaW4gY29tcG9uZW50cyBzbyB0aGV5IGNhbiBvdmVycmlkZSBwZXItdXNlLlxuKi9cbkBtaXhpbiBsb2FkaW5nLXNoaW1tZXIoXG4gICRkdXJhdGlvbjogMnMsXG4gICR0aW1pbmc6IGVhc2UtaW4tb3V0LFxuICAkYW5nbGU6IDkwZGVnLFxuICAkc3RhcnQ6IGhzbGEodmFyKC0tY2FyZC1oc2wpLCAwLjgyKSxcbiAgJG1pZGRsZTogaHNsYSh2YXIoLS10ZXh0LWxpZ2h0LWhzbCksIDAuMTIpLFxuICAkZW5kOiBoc2xhKHZhcigtLWNhcmQtaHNsKSwgMC44MiksXG4gICRiYWNrZ3JvdW5kLXNpemU6IDIwMCUgMTAwJVxuKSB7XG4gIGJhY2tncm91bmQtaW1hZ2U6IGxpbmVhci1ncmFkaWVudChcbiAgICAkYW5nbGUsXG4gICAgJHN0YXJ0IDAlLFxuICAgICRtaWRkbGUgNTAlLFxuICAgICRlbmQgMTAwJVxuICApO1xuICBiYWNrZ3JvdW5kLXNpemU6ICRiYWNrZ3JvdW5kLXNpemU7XG4gIGFuaW1hdGlvbjogbG9hZGluZy1hbmltYXRpb24gJGR1cmF0aW9uICR0aW1pbmcgaW5maW5pdGU7XG4gIHdpbGwtY2hhbmdlOiBiYWNrZ3JvdW5kLXBvc2l0aW9uO1xufVxuXG5cbi8vID09PT09PT09PT0gVkFSSUFCTEVTID09PT09PT09PT0gLy9cblxuOnJvb3Qge1xuXG4gIC8vIC0tLS0tLS0tLS0gQ09MT1JTIC0tLS0tLS0tLS0gLy9cbiAgLypcbiAgICBVc2FnZTpcbiAgICAtIHJlZ3VsYXIgY29sb3JzOiBcImNvbG9yOiB2YXIoLS1odWIpO1wiXG4gICAgLSB0cmFuc3BhcmVudCBjb2xvcnM6IFwiY29sb3I6IGhzbGEodmFyKC0taHViLWhzbCksIDAuMyk7XCIgKG1pbmQgdGhlIFwiLWhzbFwiIHN1ZmZpeCBpbiB2YXJpYWJsZSlcbiAgKi9cblxuICAvLyBIVUJcbiAgLS1odWI6ICM4NDU2OWY7XG4gIC0taHViLWhzbDogMjc4LCAzMCUsIDQ4JTtcbiAgLS1odWItZGFya2VyOiBoc2woMjc4LCAzNCUsIDMxJSk7XG4gIC0taHViLWRhcmtlci1oc2w6IDI3OCwgMzQlLCAzMSU7XG4gIC0taHViLXRyYW5zcGFyZW50OiBoc2xhKDI3OCwgMzAlLCA0OCUsIDAuNSk7XG4gIC0tb3NzOiBoc2woMiwgNDglLCAzOSUpO1xuICAtLW9zcy1oc2w6IDIsIDQ4JSwgMzklO1xuICAtLW9zcy1kYXJrZXI6IGhzbCgyLCA1MiUsIDI1JSk7XG4gIC0tb3NzLWRhcmtlci1oc2w6IDIsIDUyJSwgMjUlO1xuXG4gIC0tZW50ZXJwcmlzZTogaHNsKDE2MiwgMjQlLCAzOCUpO1xuICAtLWVudGVycHJpc2UtaHNsOiAxNjIsIDI0JSwgMzglO1xuICAtLWVudGVycHJpc2UtZGFya2VyOiBoc2woMTYyLCAyNiUsIDI2JSk7XG4gIC0tZW50ZXJwcmlzZS1kYXJrZXItaHNsOiAxNjIsIDI2JSwgMjYlO1xuICAtLXZhdWx0OiBoc2woMjI5LCAyNSUsIDQ1JSk7XG4gIC0tdmF1bHQtaHNsOiAyMjksIDI1JSwgNDUlO1xuICAtLXZhdWx0LWRhcmtlcjogaHNsKDIzMCwgMjglLCAzMSUpO1xuICAtLXZhdWx0LWRhcmtlci1oc2w6IDIzMCwgMjglLCAzMSU7XG5cbiAgLS1zZWNvbmRhcnk6IGhzbCgwLCAzJSwgNDElKTtcbiAgLS1zZWNvbmRhcnktaHNsOiAwLCAzJSwgNDElO1xuICAtLXNlY29uZGFyeS1kYXJrZXI6IGhzbCgwLCAzJSwgNDglKTtcbiAgLS1zZWNvbmRhcnktZGFya2VyLWhzbDogMCwgMyUsIDQ4JTtcblxuICAtLXRleHQ6IGhzbCgwLCAzJSwgMTUlKTtcbiAgLS10ZXh0LWhzbDogMCwgMyUsIDE1JTtcbiAgLS10ZXh0LW11dGVkOiBoc2woMCwgMyUsIDQxJSk7XG4gIC0tdGV4dC1tdXRlZC1oc2w6IDAsIDMlLCA0MSU7XG4gIC0tdGV4dC1saWdodDogaHNsKDAsIDUlLCA2MyUpO1xuICAtLXRleHQtbGlnaHQtaHNsOiAwLCA1JSwgNjMlO1xuICAtLXRleHQtZGFya2VyOiBoc2woMCwgMyUsIDAlKTtcblxuICAtLWNhcmQ6IGhzbCgwLCAwJSwgMTAwJSk7XG4gIC0tY2FyZC1oc2w6IDAsIDAlLCAxMDAlO1xuICAtLWNhcmQtbXV0ZWQ6IGhzbCgwLCAwJSwgOTglKTtcbiAgLS1jYXJkLW11dGVkLWhzbDogMCwgMCUsIDk4JTtcbiAgLS1jYXJkLXRyYW5zcGFyZW50OiBoc2xhKDAsIDAlLCAxMDAlLCAwLjkxKTtcblxuICAtLWluZm86IGhzbCgyMDUsIDc0JSwgNTMlKTtcbiAgLS1pbmZvLWhzbDogMjA1LCA3NCUsIDUzJTtcbiAgLS1pbmZvLWRhcmtlcjogaHNsKDIwNSwgNzElLCA0MSUpO1xuICAtLWluZm8tZGFya2VyLWhzbDogMjA1LCA3MSUsIDQxJTtcbiAgLS1zdWNjZXNzOiBoc2woMTMxLCAzMSUsIDUyJSk7XG4gIC0tc3VjY2Vzcy1saWdodDogaHNsKDEzMSwgMTAwJSwgOTAlKTtcbiAgLS1zdWNjZXNzLWhzbDogMTMxLCAzMSUsIDUyJTtcbiAgLS1zdWNjZXNzLWRhcmtlcjogaHNsKDEzMCwgMzUlLCAzOSUpO1xuICAtLXN1Y2Nlc3MtZGFya2VyLWhzbDogMTMwLCAzNSUsIDM5JTtcbiAgLS13YXJuaW5nOiBoc2woNDcsIDg2JSwgNDclKTtcbiAgLS13YXJuaW5nLWhzbDogNDcsIDg2JSwgNDclO1xuICAtLWFsZXJ0OiBoc2woMiwgNTglLCA0OCUpO1xuICAtLWFsZXJ0LWRhcmtlcjogaHNsKDIsIDYzJSwgMzYlKTtcbiAgLS1hbGVydC1kYXJrZXItaHNsOiAyLCA2MyUsIDM2JTtcbiAgLS1hbGVydC1oc2w6IDIsIDU4JSwgNDglO1xuICAtLWdvbGQ6IGhzbCg1MSwgMTAwJSwgNDglKTtcbiAgLS1nb2xkLWRhcmtlcjogaHNsKDUxLCAxMDAlLCAzNiUpO1xuICAtLWdvbGQtZGFya2VyLWhzbDogNTEsIDEwMCUsIDM2JTtcbiAgLS1nb2xkLWhzbDogNTEsIDEwMCUsIDQ4JTtcblxuICAtLWJnOiBoc2woMCwgNSUsIDkzJSk7XG4gIC0tYmctaHNsOiAwLCA1JSwgOTMlO1xuICAtLWJnLW11dGVkOiBoc2woMCwgNCUsIDg5JSk7XG4gIC0tYmctbXV0ZWQtaHNsOiAwLCA0JSwgODklO1xuICAtLWJnLXdoaXRlOiBoc2woMCwgMCUsIDEwMCUpO1xuICAtLWJnLXdoaXRlLWhzbDogMCwgMCUsIDEwMCU7XG4gIC0tYmctYWN0aXZlOiBoc2xhKDAsIDAlLCAwJSwgMC4xKTtcblxuICAtLXVwcGVyLWdyYWRpZW50OiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsICNiMjU1YjQgNTguMzMlLCB2YXIoLS1vc3MpIDEwMCUpO1xuICAtLXVwcGVyLWdyYWRpZW50LW1vYmlsZTogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCAjYjI1NWI0IDEwMCUpO1xuXG4gIC0tYm9yZGVyLWdyYWRpZW50OiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIGhzbGEoMjc4LCAzMCUsIDQ4JSwgMSkgMCUsIHJnYigyNDEsIDQ4LCA0MSkgMTAwJSk7XG5cbiAgLS1kZXZpY2UtYWN0aXZlOiBoc2xhKDEzMSwgMzElLCA1MiUsIDEpO1xuICAtLWRldmljZS1pbmFjdGl2ZTogaHNsYSgwLCAzJSwgNDElLCAxKTtcbiAgLS1kZXZpY2UtaWRsZTogaHNsYSg0NywgODYlLCA0NyUsIDEpO1xuICAtLWRldmljZS1tb3Rpb246IGhzbGEoMiwgNTglLCA0OCUsIDEpO1xuXG4gIC0tbWFya2VyOiBoc2xhKDQ3LCA4NiUsIDQ3JSwgMSk7XG5cbiAgLS1saW5rOiB2YXIoLS1odWIpO1xuXG4gIC0tbWVkaWEtY29udHJvbHM6IGhzbGEoMCwgMCUsIDEwMCUsIDEpO1xuICAtLW1lZGlhLWNvbnRyb2xzLWJnOiBoc2xhKDAsIDAlLCAwJSwgMSk7XG4gIC0tbWVkaWEtY29udHJvbHMtYmctbGlnaHQ6IGhzbGEoMCwgMCUsIDAlLCAwLjcpO1xuICAtLW1lZGlhLWJhci1wcm9ncmVzczogaHNsYSgwLCAwJSwgMTAwJSwgMC41KTtcbiAgLS1tZWRpYS1iYXItaG92ZXI6IGhzbGEoMCwgMCUsIDEwMCUsIDAuOCk7XG4gIC0tbWVkaWEtYmFyLWRldGVjdGlvbjogaHNsYSgyNzgsIDMwJSwgNDglLCAxKTtcbiAgLS1tZWRpYS1iYXItZGV0ZWN0aW9uLWhpZ2hsaWdodDogaHNsYSg0NywgODYlLCA0NyUsIDEpO1xuXG4gIC8vIEdBTUUyUkVFTFxuICAuZ2FtZTJyZWVsIHtcbiAgICAtLWh1YjogaHNsKDQ5IDEwMCUgNTAlKTtcbiAgICAtLWh1Yi1oc2w6IDQ5IDEwMCUgNTAlO1xuICAgIC0taHViLWRhcmtlcjogaHNsKDQ5LCAxMDAlLCA0MCUpO1xuICAgIC0taHViLWRhcmtlci1oc2w6IDQ5LCAxMDAlLCA0MCU7XG4gICAgLS1vc3M6IGhzbCgyLCA0OCUsIDM5JSk7XG4gICAgLS1vc3MtaHNsOiAyLCA0OCUsIDM5JTtcbiAgICAtLW9zcy1kYXJrZXI6IGhzbCgyLCA1MiUsIDI1JSk7XG4gICAgLS1vc3MtZGFya2VyLWhzbDogMiwgNTIlLCAyNSU7XG5cbiAgICAtLXVwcGVyLWdyYWRpZW50OiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsIHZhcigtLWh1Yi1kYXJrZXIpIDEwMCUpO1xuICAgIC0tdXBwZXItZ3JhZGllbnQtbW9iaWxlOiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsIHZhcigtLWh1Yi1kYXJrZXIpIDEwMCUpO1xuICB9XG5cbiAgLndkYyB7XG4gICAgLS1odWI6IGhzbCgwIDAlIDUwJSk7XG4gICAgLS1odWItaHNsOiAwIDAlIDUwJTtcbiAgICAtLWh1Yi1kYXJrZXI6IGhzbCgwLCAwJSwgMCUpO1xuICAgIC0taHViLWRhcmtlci1oc2w6IDAsIDAlLCAwJTtcbiAgICAtLW9zczogaHNsKDIsIDQ4JSwgMzklKTtcbiAgICAtLW9zcy1oc2w6IDIsIDQ4JSwgMzklO1xuICAgIC0tb3NzLWRhcmtlcjogaHNsKDIsIDUyJSwgMjUlKTtcbiAgICAtLW9zcy1kYXJrZXItaHNsOiAyLCA1MiUsIDI1JTtcblxuICAgIC0tdXBwZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG4gICAgLS11cHBlci1ncmFkaWVudC1tb2JpbGU6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG4gIH1cblxuXG5cbiAgLy8gLS0tLS0tLS0tLSBVSSAtLS0tLS0tLS0tIC8vXG5cbiAgLS1yYWRpdXM6IDRweDtcblxuICAtLW1haW4tY29udGVudC1ndXR0ZXI6IDI0cHg7IC8vIG1hcmdpbnMgYmV0d2VlbiBtYWluIGNvbnRlbnQgYW5kIHNpZGViYXIvdmlld3BvcnRcbiAgQGluY2x1ZGUgYnJlYWsodCkge1xuICAgIC0tbWFpbi1jb250ZW50LWd1dHRlcjogMzZweDtcbiAgfVxuICBAaW5jbHVkZSBicmVhayh3KSB7XG4gICAgLS1tYWluLWNvbnRlbnQtZ3V0dGVyOiA0OHB4O1xuICB9XG5cbiAgLS1ncmlkLWNvbHVtbnM6IDFmcjtcblxufVxuXG4vLyA9PT09PT09PT09IERBUksgVEhFTUUgPT09PT09PT09PSAvL1xuXG5ib2R5LmRhcmstdGhlbWUge1xuICAtLXRleHQ6IGhzbCgwLCAwJSwgOTAlKTtcbiAgLS10ZXh0LWhzbDogMCwgMCUsIDkwJTtcbiAgLS10ZXh0LW11dGVkOiBoc2woMCwgMCUsIDcwJSk7XG4gIC0tdGV4dC1tdXRlZC1oc2w6IDAsIDAlLCA3MCU7XG4gIC0tdGV4dC1saWdodDogaHNsKDAsIDAlLCA1NSUpO1xuICAtLXRleHQtbGlnaHQtaHNsOiAwLCAwJSwgNTUlO1xuICAtLXRleHQtZGFya2VyOiBoc2woMCwgMCUsIDEwMCUpO1xuXG4gIC0tY2FyZDogaHNsKDAsIDAlLCAxOCUpO1xuICAtLWNhcmQtaHNsOiAwLCAwJSwgMTglO1xuICAtLWNhcmQtbXV0ZWQ6IGhzbCgwLCAwJSwgMTUlKTtcbiAgLS1jYXJkLW11dGVkLWhzbDogMCwgMCUsIDE1JTtcbiAgLS1jYXJkLXRyYW5zcGFyZW50OiBoc2xhKDAsIDAlLCAxOCUsIDAuOTEpO1xuXG4gIC0tYmc6IGhzbCgwLCAwJSwgMTAlKTtcbiAgLS1iZy1oc2w6IDAsIDAlLCAxMCU7XG4gIC0tYmctbXV0ZWQ6IGhzbCgwLCAwJSwgMjAlKTtcbiAgLS1iZy1tdXRlZC1oc2w6IDAsIDAlLCAyMCU7XG4gIC0tYmctd2hpdGU6IGhzbCgwLCAwJSwgMTUlKTtcbiAgLS1iZy13aGl0ZS1oc2w6IDAsIDAlLCAxNSU7XG4gIC0tYmctYWN0aXZlOiBoc2xhKDAsIDAlLCAxMDAlLCAwLjEpO1xuXG4gIC0tbGluazogaHNsKDAsIDAlLCAxMDAlKTtcbn1cblxuLy8gVGhlbWUgdHJhbnNpdGlvbiBmb3Igc21vb3RoIGRhcmsgbW9kZSBzd2l0Y2hpbmdcbmJvZHksIC5zaWRlYmFyLXBhbmVsLCAuYmxvY2ssIC5jYXJkLCBuYXYsIGhlYWRlciwgLm1hdC1jYXJkLCAubWF0LWRpYWxvZy1jb250YWluZXIge1xuICB0cmFuc2l0aW9uOiBiYWNrZ3JvdW5kLWNvbG9yIDAuM3MgZWFzZSwgY29sb3IgMC4zcyBlYXNlLCBib3JkZXItY29sb3IgMC4zcyBlYXNlO1xufVxuXG5cbi8vID09PT09PT09PT0gUExBQ0VIT0xERVJTID09PT09PT09PT0gLy9cbi8qXG4gIFVzYWdlOlxuICBAZXh0ZW5kICVib3gtc2hhZG93O1xuKi9cblxuJWNhcmQtaGVhZGVyLXNoYWRvdyB7XG4gIGJveC1zaGFkb3c6IDAgMXB4IDFweCByZ2JhKDAsIDAsIDAsIDAuMDcpO1xufVxuXG4lY2FyZC1mb290ZXItc2hhZG93IHtcbiAgYm94LXNoYWRvdzogMCAtMXB4IDFweCByZ2JhKDAsIDAsIDAsIDAuMDcpO1xufVxuXG4lYm94LXNoYWRvdyB7XG4gIGJveC1zaGFkb3c6IDBweCA0cHggNHB4IHJnYmEoMCwgMCwgMCwgMC4wMyk7XG59XG5cbiVib3gtc2hhZG93LWJpZ2dlciB7XG4gIGJveC1zaGFkb3c6IDBweCA0cHggMzRweCByZ2JhKDAsIDAsIDAsIDAuMDQpLCAwcHggM3B4IDRweCByZ2JhKDAsIDAsIDAsIDAuMSk7XG59XG5cbiVtb2RhbC1zaGFkb3cge1xuICBib3gtc2hhZG93OiAwcHggNHB4IDM0cHggcmdiYSgwLCAwLCAwLCAwLjI0KSwgMHB4IDNweCA0cHggcmdiYSgwLCAwLCAwLCAwLjIpO1xufVxuXG4ldGZ4IHtcbiAgdHJhbnNpdGlvbjogYWxsIDAuMXM7XG59XG5cbiV0ZXh0LWVsbGlwc2lzIHtcbiAgb3ZlcmZsb3c6IGhpZGRlbjtcbiAgdGV4dC1vdmVyZmxvdzogZWxsaXBzaXM7XG4gIHdoaXRlLXNwYWNlOiBub3dyYXA7XG59XG5cbi8vIE1peGluIGZvciBjb21tb24gZmxleCBzdHlsZXNcbkBtaXhpbiBmbGV4LXNwYWNlIHtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAganVzdGlmeS1jb250ZW50OiBzcGFjZS1iZXR3ZWVuO1xufVxuXG5AbWl4aW4gZmxleC1jZW50ZXIge1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbn1cblxuLy8gTWl4aW4gZm9yIGJ1dHRvbiBzdHlsZXNcbkBtaXhpbiBidXR0b24tc3R5bGVzKCRiZy1jb2xvciwgJGJvcmRlci1jb2xvcikge1xuICBwYWRkaW5nOiBzaXplKDAuMjUpIHNpemUoMSk7XG4gIGJveC1zaXppbmc6IGJvcmRlci1ib3g7XG4gIGJhY2tncm91bmQtY29sb3I6ICRiZy1jb2xvcjtcbiAgY29sb3I6IHZhcigtLWNhcmQpO1xuICBib3JkZXItcmFkaXVzOiB2YXIoLS1yYWRpdXMpO1xuICBib3JkZXItYm90dG9tOiAycHggc29saWQgJGJvcmRlci1jb2xvcjtcbiAgdHJhbnNpdGlvbjogYmFja2dyb3VuZC1jb2xvciAwLjNzO1xuICBjdXJzb3I6IHBvaW50ZXI7XG59XG5cbi8vIE1peGluIGZvciBpY29uIHN0eWxlc1xuQG1peGluIGljb24tc3R5bGVzIHtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG4gIGhlaWdodDogc2l6ZSgxKTtcbiAgd2lkdGg6IHNpemUoMSk7XG59XG5cbi8vIE1peGluIGZvciBob3ZlciBzdHlsZXNcbkBtaXhpbiBob3Zlci1zdHlsZXMoJGJnLWNvbG9yKSB7XG4gICY6aG92ZXIge1xuICAgIGJvcmRlcjogMDtcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiAkYmctY29sb3I7XG4gIH1cbn1cblxuQG1peGluIGVkaXQtYnV0dG9ue1xuICBjb2xvcjogdmFyKC0taHViKTtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG4gIFN2Z0ljb257XG4gICAgY3Vyc29yOiBwb2ludGVyO1xuICAgIGhlaWdodDogc2l6ZSgxLjI1KTtcbiAgICB3aWR0aDogc2l6ZSgxLjI1KTtcbiAgICAmOmhvdmVyLCAmLi0tYWN0aXZle1xuICAgICAgY29sb3I6IHZhcigtLWh1Yi1kYXJrZXIpO1xuICAgIH1cbiAgfVxufVxuIiwiLypcbiAgT3ZlcnJpZGUgU0FTUycgaGFuZGxpbmcgb2YgSFNMKGEpIGNvbG9yIGZ1bmN0aW9ucywgZG9uJ3QgdG91Y2ggaXQgYW5kIGxldCBDU1MgaGFuZGxlIGl0IGl0c2VsZi5cbiAgVGhpcyB3aWxsIGVuYWJsZSB0aGUgdHJpY2sgd2l0aCB2YXJpYWJsZSBhbHBoYSBjaGFubmVscyBmb3IgQ1NTIGNvbG9yIHZhcmlhYmxlcyAoc2VlIGJlbG93KS5cbiovXG4vKlxuICBGdW5jdGlvbiBmb3IgZGVmaW5pbmcgKG5vdCBvbmx5KSB2ZXJ0aWNhbCByaHl0aG0gYnkgbXVsdGlwbGllcyBvZiAxMnB4XG4gICAgRXhhbXBsZXM6XG4gICAgd2lkdGg6IHNpemUoMik7IChlcXVhbHMgdG8gXCJ3aWR0aDogMjRweDtcIilcbiAgICBsaW5lLWhlaWdodDogc2l6ZSgzKTsgKGVxdWFscyB0byBcImxpbmUtaGVpZ2h0OiAzNnB4O1wiKVxuKi9cbi8qXG4gIFJlc3BvbnNpdml0eSBtaXhpbiBmb3IgY3VzdG9tIG1pbi13aWR0aCBzdHlsZXNcbiAgICBFeGFtcGxlczpcbiAgICBAaW5jbHVkZSBicmVhay1mcm9tKDQ1MHB4KSB7IC4uLiB9XG4qL1xuLypcbiAgU2hhcmVkIGxvYWRpbmcgc2hpbW1lci5cbiAgS2VlcCBzaXplL3JhZGl1cy9iYWNrZ3JvdW5kLWNvbG9yIGluIGNvbXBvbmVudHMgc28gdGhleSBjYW4gb3ZlcnJpZGUgcGVyLXVzZS5cbiovXG46cm9vdCB7XG4gIC8qXG4gICAgVXNhZ2U6XG4gICAgLSByZWd1bGFyIGNvbG9yczogXCJjb2xvcjogdmFyKC0taHViKTtcIlxuICAgIC0gdHJhbnNwYXJlbnQgY29sb3JzOiBcImNvbG9yOiBoc2xhKHZhcigtLWh1Yi1oc2wpLCAwLjMpO1wiIChtaW5kIHRoZSBcIi1oc2xcIiBzdWZmaXggaW4gdmFyaWFibGUpXG4gICovXG4gIC0taHViOiAjODQ1NjlmO1xuICAtLWh1Yi1oc2w6IDI3OCwgMzAlLCA0OCU7XG4gIC0taHViLWRhcmtlcjogaHNsKDI3OCwgMzQlLCAzMSUpO1xuICAtLWh1Yi1kYXJrZXItaHNsOiAyNzgsIDM0JSwgMzElO1xuICAtLWh1Yi10cmFuc3BhcmVudDogaHNsYSgyNzgsIDMwJSwgNDglLCAwLjUpO1xuICAtLW9zczogaHNsKDIsIDQ4JSwgMzklKTtcbiAgLS1vc3MtaHNsOiAyLCA0OCUsIDM5JTtcbiAgLS1vc3MtZGFya2VyOiBoc2woMiwgNTIlLCAyNSUpO1xuICAtLW9zcy1kYXJrZXItaHNsOiAyLCA1MiUsIDI1JTtcbiAgLS1lbnRlcnByaXNlOiBoc2woMTYyLCAyNCUsIDM4JSk7XG4gIC0tZW50ZXJwcmlzZS1oc2w6IDE2MiwgMjQlLCAzOCU7XG4gIC0tZW50ZXJwcmlzZS1kYXJrZXI6IGhzbCgxNjIsIDI2JSwgMjYlKTtcbiAgLS1lbnRlcnByaXNlLWRhcmtlci1oc2w6IDE2MiwgMjYlLCAyNiU7XG4gIC0tdmF1bHQ6IGhzbCgyMjksIDI1JSwgNDUlKTtcbiAgLS12YXVsdC1oc2w6IDIyOSwgMjUlLCA0NSU7XG4gIC0tdmF1bHQtZGFya2VyOiBoc2woMjMwLCAyOCUsIDMxJSk7XG4gIC0tdmF1bHQtZGFya2VyLWhzbDogMjMwLCAyOCUsIDMxJTtcbiAgLS1zZWNvbmRhcnk6IGhzbCgwLCAzJSwgNDElKTtcbiAgLS1zZWNvbmRhcnktaHNsOiAwLCAzJSwgNDElO1xuICAtLXNlY29uZGFyeS1kYXJrZXI6IGhzbCgwLCAzJSwgNDglKTtcbiAgLS1zZWNvbmRhcnktZGFya2VyLWhzbDogMCwgMyUsIDQ4JTtcbiAgLS10ZXh0OiBoc2woMCwgMyUsIDE1JSk7XG4gIC0tdGV4dC1oc2w6IDAsIDMlLCAxNSU7XG4gIC0tdGV4dC1tdXRlZDogaHNsKDAsIDMlLCA0MSUpO1xuICAtLXRleHQtbXV0ZWQtaHNsOiAwLCAzJSwgNDElO1xuICAtLXRleHQtbGlnaHQ6IGhzbCgwLCA1JSwgNjMlKTtcbiAgLS10ZXh0LWxpZ2h0LWhzbDogMCwgNSUsIDYzJTtcbiAgLS10ZXh0LWRhcmtlcjogaHNsKDAsIDMlLCAwJSk7XG4gIC0tY2FyZDogaHNsKDAsIDAlLCAxMDAlKTtcbiAgLS1jYXJkLWhzbDogMCwgMCUsIDEwMCU7XG4gIC0tY2FyZC1tdXRlZDogaHNsKDAsIDAlLCA5OCUpO1xuICAtLWNhcmQtbXV0ZWQtaHNsOiAwLCAwJSwgOTglO1xuICAtLWNhcmQtdHJhbnNwYXJlbnQ6IGhzbGEoMCwgMCUsIDEwMCUsIDAuOTEpO1xuICAtLWluZm86IGhzbCgyMDUsIDc0JSwgNTMlKTtcbiAgLS1pbmZvLWhzbDogMjA1LCA3NCUsIDUzJTtcbiAgLS1pbmZvLWRhcmtlcjogaHNsKDIwNSwgNzElLCA0MSUpO1xuICAtLWluZm8tZGFya2VyLWhzbDogMjA1LCA3MSUsIDQxJTtcbiAgLS1zdWNjZXNzOiBoc2woMTMxLCAzMSUsIDUyJSk7XG4gIC0tc3VjY2Vzcy1saWdodDogaHNsKDEzMSwgMTAwJSwgOTAlKTtcbiAgLS1zdWNjZXNzLWhzbDogMTMxLCAzMSUsIDUyJTtcbiAgLS1zdWNjZXNzLWRhcmtlcjogaHNsKDEzMCwgMzUlLCAzOSUpO1xuICAtLXN1Y2Nlc3MtZGFya2VyLWhzbDogMTMwLCAzNSUsIDM5JTtcbiAgLS13YXJuaW5nOiBoc2woNDcsIDg2JSwgNDclKTtcbiAgLS13YXJuaW5nLWhzbDogNDcsIDg2JSwgNDclO1xuICAtLWFsZXJ0OiBoc2woMiwgNTglLCA0OCUpO1xuICAtLWFsZXJ0LWRhcmtlcjogaHNsKDIsIDYzJSwgMzYlKTtcbiAgLS1hbGVydC1kYXJrZXItaHNsOiAyLCA2MyUsIDM2JTtcbiAgLS1hbGVydC1oc2w6IDIsIDU4JSwgNDglO1xuICAtLWdvbGQ6IGhzbCg1MSwgMTAwJSwgNDglKTtcbiAgLS1nb2xkLWRhcmtlcjogaHNsKDUxLCAxMDAlLCAzNiUpO1xuICAtLWdvbGQtZGFya2VyLWhzbDogNTEsIDEwMCUsIDM2JTtcbiAgLS1nb2xkLWhzbDogNTEsIDEwMCUsIDQ4JTtcbiAgLS1iZzogaHNsKDAsIDUlLCA5MyUpO1xuICAtLWJnLWhzbDogMCwgNSUsIDkzJTtcbiAgLS1iZy1tdXRlZDogaHNsKDAsIDQlLCA4OSUpO1xuICAtLWJnLW11dGVkLWhzbDogMCwgNCUsIDg5JTtcbiAgLS1iZy13aGl0ZTogaHNsKDAsIDAlLCAxMDAlKTtcbiAgLS1iZy13aGl0ZS1oc2w6IDAsIDAlLCAxMDAlO1xuICAtLWJnLWFjdGl2ZTogaHNsYSgwLCAwJSwgMCUsIDAuMSk7XG4gIC0tdXBwZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgI2IyNTViNCA1OC4zMyUsIHZhcigtLW9zcykgMTAwJSk7XG4gIC0tdXBwZXItZ3JhZGllbnQtbW9iaWxlOiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsICNiMjU1YjQgMTAwJSk7XG4gIC0tYm9yZGVyLWdyYWRpZW50OiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIGhzbGEoMjc4LCAzMCUsIDQ4JSwgMSkgMCUsIHJnYigyNDEsIDQ4LCA0MSkgMTAwJSk7XG4gIC0tZGV2aWNlLWFjdGl2ZTogaHNsYSgxMzEsIDMxJSwgNTIlLCAxKTtcbiAgLS1kZXZpY2UtaW5hY3RpdmU6IGhzbGEoMCwgMyUsIDQxJSwgMSk7XG4gIC0tZGV2aWNlLWlkbGU6IGhzbGEoNDcsIDg2JSwgNDclLCAxKTtcbiAgLS1kZXZpY2UtbW90aW9uOiBoc2xhKDIsIDU4JSwgNDglLCAxKTtcbiAgLS1tYXJrZXI6IGhzbGEoNDcsIDg2JSwgNDclLCAxKTtcbiAgLS1saW5rOiB2YXIoLS1odWIpO1xuICAtLW1lZGlhLWNvbnRyb2xzOiBoc2xhKDAsIDAlLCAxMDAlLCAxKTtcbiAgLS1tZWRpYS1jb250cm9scy1iZzogaHNsYSgwLCAwJSwgMCUsIDEpO1xuICAtLW1lZGlhLWNvbnRyb2xzLWJnLWxpZ2h0OiBoc2xhKDAsIDAlLCAwJSwgMC43KTtcbiAgLS1tZWRpYS1iYXItcHJvZ3Jlc3M6IGhzbGEoMCwgMCUsIDEwMCUsIDAuNSk7XG4gIC0tbWVkaWEtYmFyLWhvdmVyOiBoc2xhKDAsIDAlLCAxMDAlLCAwLjgpO1xuICAtLW1lZGlhLWJhci1kZXRlY3Rpb246IGhzbGEoMjc4LCAzMCUsIDQ4JSwgMSk7XG4gIC0tbWVkaWEtYmFyLWRldGVjdGlvbi1oaWdobGlnaHQ6IGhzbGEoNDcsIDg2JSwgNDclLCAxKTtcbiAgLS1yYWRpdXM6IDRweDtcbiAgLS1tYWluLWNvbnRlbnQtZ3V0dGVyOiAyNHB4O1xuICAtLWdyaWQtY29sdW1uczogMWZyO1xufVxuOnJvb3QgLmdhbWUycmVlbCB7XG4gIC0taHViOiBoc2woNDkgMTAwJSA1MCUpO1xuICAtLWh1Yi1oc2w6IDQ5IDEwMCUgNTAlO1xuICAtLWh1Yi1kYXJrZXI6IGhzbCg0OSwgMTAwJSwgNDAlKTtcbiAgLS1odWItZGFya2VyLWhzbDogNDksIDEwMCUsIDQwJTtcbiAgLS1vc3M6IGhzbCgyLCA0OCUsIDM5JSk7XG4gIC0tb3NzLWhzbDogMiwgNDglLCAzOSU7XG4gIC0tb3NzLWRhcmtlcjogaHNsKDIsIDUyJSwgMjUlKTtcbiAgLS1vc3MtZGFya2VyLWhzbDogMiwgNTIlLCAyNSU7XG4gIC0tdXBwZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG4gIC0tdXBwZXItZ3JhZGllbnQtbW9iaWxlOiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsIHZhcigtLWh1Yi1kYXJrZXIpIDEwMCUpO1xufVxuOnJvb3QgLndkYyB7XG4gIC0taHViOiBoc2woMCAwJSA1MCUpO1xuICAtLWh1Yi1oc2w6IDAgMCUgNTAlO1xuICAtLWh1Yi1kYXJrZXI6IGhzbCgwLCAwJSwgMCUpO1xuICAtLWh1Yi1kYXJrZXItaHNsOiAwLCAwJSwgMCU7XG4gIC0tb3NzOiBoc2woMiwgNDglLCAzOSUpO1xuICAtLW9zcy1oc2w6IDIsIDQ4JSwgMzklO1xuICAtLW9zcy1kYXJrZXI6IGhzbCgyLCA1MiUsIDI1JSk7XG4gIC0tb3NzLWRhcmtlci1oc2w6IDIsIDUyJSwgMjUlO1xuICAtLXVwcGVyLWdyYWRpZW50OiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsIHZhcigtLWh1Yi1kYXJrZXIpIDEwMCUpO1xuICAtLXVwcGVyLWdyYWRpZW50LW1vYmlsZTogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCB2YXIoLS1odWItZGFya2VyKSAxMDAlKTtcbn1cbkBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogNzY5cHgpIHtcbiAgOnJvb3Qge1xuICAgIC0tbWFpbi1jb250ZW50LWd1dHRlcjogMzZweDtcbiAgfVxufVxuQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAxMjE2cHgpIHtcbiAgOnJvb3Qge1xuICAgIC0tbWFpbi1jb250ZW50LWd1dHRlcjogNDhweDtcbiAgfVxufVxuXG5ib2R5LmRhcmstdGhlbWUge1xuICAtLXRleHQ6IGhzbCgwLCAwJSwgOTAlKTtcbiAgLS10ZXh0LWhzbDogMCwgMCUsIDkwJTtcbiAgLS10ZXh0LW11dGVkOiBoc2woMCwgMCUsIDcwJSk7XG4gIC0tdGV4dC1tdXRlZC1oc2w6IDAsIDAlLCA3MCU7XG4gIC0tdGV4dC1saWdodDogaHNsKDAsIDAlLCA1NSUpO1xuICAtLXRleHQtbGlnaHQtaHNsOiAwLCAwJSwgNTUlO1xuICAtLXRleHQtZGFya2VyOiBoc2woMCwgMCUsIDEwMCUpO1xuICAtLWNhcmQ6IGhzbCgwLCAwJSwgMTglKTtcbiAgLS1jYXJkLWhzbDogMCwgMCUsIDE4JTtcbiAgLS1jYXJkLW11dGVkOiBoc2woMCwgMCUsIDE1JSk7XG4gIC0tY2FyZC1tdXRlZC1oc2w6IDAsIDAlLCAxNSU7XG4gIC0tY2FyZC10cmFuc3BhcmVudDogaHNsYSgwLCAwJSwgMTglLCAwLjkxKTtcbiAgLS1iZzogaHNsKDAsIDAlLCAxMCUpO1xuICAtLWJnLWhzbDogMCwgMCUsIDEwJTtcbiAgLS1iZy1tdXRlZDogaHNsKDAsIDAlLCAyMCUpO1xuICAtLWJnLW11dGVkLWhzbDogMCwgMCUsIDIwJTtcbiAgLS1iZy13aGl0ZTogaHNsKDAsIDAlLCAxNSUpO1xuICAtLWJnLXdoaXRlLWhzbDogMCwgMCUsIDE1JTtcbiAgLS1iZy1hY3RpdmU6IGhzbGEoMCwgMCUsIDEwMCUsIDAuMSk7XG4gIC0tbGluazogaHNsKDAsIDAlLCAxMDAlKTtcbn1cblxuYm9keSwgLnNpZGViYXItcGFuZWwsIC5ibG9jaywgLmNhcmQsIG5hdiwgaGVhZGVyLCAubWF0LWNhcmQsIC5tYXQtZGlhbG9nLWNvbnRhaW5lciB7XG4gIHRyYW5zaXRpb246IGJhY2tncm91bmQtY29sb3IgMC4zcyBlYXNlLCBjb2xvciAwLjNzIGVhc2UsIGJvcmRlci1jb2xvciAwLjNzIGVhc2U7XG59XG5cbi8qXG4gIFVzYWdlOlxuICBAZXh0ZW5kICVib3gtc2hhZG93O1xuKi9cbi5uZXctYWNjb3VudCAuY29udHJvbC1iYXIge1xuICBtYXJnaW46IC0yNHB4IC0yNHB4IDI0cHg7XG4gIGJhY2tncm91bmQtY29sb3I6IGhzbGEodmFyKC0tY2FyZC1oc2wpLCAwLjMpO1xufVxuQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiA3NjlweCkge1xuICAubmV3LWFjY291bnQgLmNvbnRyb2wtYmFyIHtcbiAgICBtYXJnaW46IC0yNHB4IC0zNnB4IDI0cHg7XG4gIH1cbn1cbkBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogMTIxNnB4KSB7XG4gIC5uZXctYWNjb3VudCAuY29udHJvbC1iYXIge1xuICAgIHBhZGRpbmc6IDA7XG4gIH1cbn1cbkBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogNzY5cHgpIHtcbiAgLm5ldy1hY2NvdW50IC5ncmlkLWNvbnRhaW5lciB7XG4gICAgLS1jb2x1bW5zOiAyO1xuICB9XG59XG5AbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6IDEwMjRweCkge1xuICAubmV3LWFjY291bnQgLmdyaWQtY29udGFpbmVyLm1haW4tbGF5b3V0IHtcbiAgICAtLWdhcEg6IDM2cHg7XG4gIH1cbn1cbkBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogMTAyNHB4KSB7XG4gIC5uZXctYWNjb3VudCAuZ3JpZC1jb250YWluZXIuLS10aHJlZS1jb2x1bW5zIHtcbiAgICAtLWNvbHVtbnM6IDM7XG4gIH1cbn1cbi5uZXctYWNjb3VudCAuc2NoZWR1bGUtY29udGFpbmVyIHtcbiAgZGlzcGxheTogZmxleDtcbiAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgZ2FwOiAyNHB4O1xufVxuLm5ldy1hY2NvdW50IC5wZXJtaXNzaW9uLW92ZXJ2aWV3IHtcbiAgbWFyZ2luLXRvcDogMzZweDtcbn1cbkBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogNzY5cHgpIHtcbiAgLm5ldy1hY2NvdW50IC5wZXJtaXNzaW9uLW92ZXJ2aWV3IHtcbiAgICBtYXJnaW46IDA7XG4gIH1cbn1cbi5uZXctYWNjb3VudCAucGVybWlzc2lvbi1vdmVydmlldyBoMy5zZWN0aW9uLXN1YnRpdGxlIHtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbn1cbi5uZXctYWNjb3VudCAucGVybWlzc2lvbi1vdmVydmlldyBoMy5zZWN0aW9uLXN1YnRpdGxlIFN2Z0ljb24ge1xuICBtYXJnaW4tcmlnaHQ6IDlweDtcbn1cbi5uZXctYWNjb3VudCAucGVybWlzc2lvbi1vdmVydmlldyB1bCB7XG4gIGxpc3Qtc3R5bGU6IG5vbmU7XG4gIG1hcmdpbjogMDtcbiAgcGFkZGluZzogMDtcbn1cbi5uZXctYWNjb3VudCAucGVybWlzc2lvbi1vdmVydmlldyB1bCBsaS50YWcge1xuICBkaXNwbGF5OiBpbmxpbmUtYmxvY2s7XG4gIGZvbnQtc2l6ZTogMTVweDtcbiAgY29sb3I6IHZhcigtLXRleHQtbXV0ZWQpO1xuICBib3JkZXI6IDFweCBzb2xpZCBoc2xhKHZhcigtLXRleHQtbXV0ZWQtaHNsKSwgMC41KTtcbiAgYm9yZGVyLXJhZGl1czogdmFyKC0tcmFkaXVzKTtcbiAgbWFyZ2luOiAwIDZweCA2cHggMDtcbiAgcGFkZGluZzogM3B4IDZweDtcbn1cbi5uZXctYWNjb3VudCBJbmZvYm94IHtcbiAgZGlzcGxheTogZ3JpZDtcbiAgbWFyZ2luOiAwIDAgMjRweCAwO1xufVxuLm5ldy1hY2NvdW50IEdyb3VwQXNzaWdubWVudCxcbi5uZXctYWNjb3VudCBTaXRlQXNzaWdubWVudCxcbi5uZXctYWNjb3VudCBDYW1lcmFBc3NpZ25tZW50IHtcbiAgbWFyZ2luOiAyNHB4IDAgMTJweDtcbn1cbi5uZXctYWNjb3VudCAuZHVyYXRpb24ge1xuICBiYWNrZ3JvdW5kOiB2YXIoLS1jYXJkKTtcbiAgYm9yZGVyOiAxcHggc29saWQgdmFyKC0tYmctbXV0ZWQpO1xuICBib3gtc2l6aW5nOiBib3JkZXItYm94O1xuICBib3JkZXItcmFkaXVzOiB2YXIoLS1yYWRpdXMpO1xuICBwYWRkaW5nOiAxMnB4IDI0cHg7XG59XG4ubmV3LWFjY291bnQgLmR1cmF0aW9uICsgLmR1cmF0aW9uIHtcbiAgbWFyZ2luLXRvcDogMTJweDtcbn1cbi5uZXctYWNjb3VudCAuZHVyYXRpb24gcCB7XG4gIGZvbnQtc2l6ZTogMTNweDtcbiAgZm9udC13ZWlnaHQ6IDQwMDtcbiAgY29sb3I6IHZhcigtLXRleHQtbXV0ZWQpO1xuICBtYXJnaW46IDAgMCAyNHB4O1xufVxuLm5ldy1hY2NvdW50IC5mZWF0dXJlLWxpc3Qge1xuICBwYWRkaW5nLWJvdHRvbTogMjAwcHg7XG59IiwiQGltcG9ydCBcIi4uLy4uLy4uLy4uLy4uL3Njc3MvX2FwcC52YXJpYWJsZXMuc2Nzc1wiO1xuXG4ubmV3LWFjY291bnQge1xuICAuY29udHJvbC1iYXIge1xuICAgIG1hcmdpbjogc2l6ZSgtMikgc2l6ZSgtMikgc2l6ZSgyKTtcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiBoc2xhKHZhcigtLWNhcmQtaHNsKSwgMC4zKTtcbiAgICBAaW5jbHVkZSBicmVhayh0KSB7IG1hcmdpbjogc2l6ZSgtMikgc2l6ZSgtMykgc2l6ZSgyKTsgfVxuICAgIEBpbmNsdWRlIGJyZWFrKHcpIHsgcGFkZGluZzogMDsgfVxuICB9XG5cbiAgLmdyaWQtY29udGFpbmVyIHtcbiAgICBAaW5jbHVkZSBicmVhayh0KSB7IC0tY29sdW1uczogMjsgfVxuICAgICYubWFpbi1sYXlvdXQge1xuICAgICAgQGluY2x1ZGUgYnJlYWsoZCkgeyAtLWdhcEg6IDM2cHg7IH1cbiAgICB9XG4gIH1cblxuICAuZ3JpZC1jb250YWluZXIuLS10aHJlZS1jb2x1bW5zIHtcbiAgICBAaW5jbHVkZSBicmVhayhkKSB7IC0tY29sdW1uczogMzsgfVxuICB9XG5cbiAgLnNjaGVkdWxlLWNvbnRhaW5lciB7XG4gICAgZGlzcGxheTogZmxleDtcbiAgICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICAgIGdhcDogc2l6ZSgyKTtcbiAgfVxuXG4gIC5wZXJtaXNzaW9uLW92ZXJ2aWV3IHtcbiAgICBtYXJnaW4tdG9wOiBzaXplKDMpO1xuICAgIEBpbmNsdWRlIGJyZWFrKHQpIHsgbWFyZ2luOiAwOyB9XG4gICAgaDMuc2VjdGlvbi1zdWJ0aXRsZSB7XG4gICAgICBkaXNwbGF5OiBmbGV4O1xuICAgICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgICAgIFN2Z0ljb24geyBtYXJnaW4tcmlnaHQ6IHNpemUoMC43NSk7IH1cbiAgICB9XG4gICAgdWwge1xuICAgICAgbGlzdC1zdHlsZTogbm9uZTtcbiAgICAgIG1hcmdpbjogMDtcbiAgICAgIHBhZGRpbmc6IDA7XG4gICAgICBsaS50YWcge1xuICAgICAgICBkaXNwbGF5OiBpbmxpbmUtYmxvY2s7XG4gICAgICAgIGZvbnQtc2l6ZTogMTVweDtcbiAgICAgICAgY29sb3I6IHZhcigtLXRleHQtbXV0ZWQpO1xuICAgICAgICBib3JkZXI6IDFweCBzb2xpZCBoc2xhKHZhcigtLXRleHQtbXV0ZWQtaHNsKSwgMC41KTtcbiAgICAgICAgYm9yZGVyLXJhZGl1czogdmFyKC0tcmFkaXVzKTtcbiAgICAgICAgbWFyZ2luOiAwIHNpemUoMC41KSBzaXplKDAuNSkgMDtcbiAgICAgICAgcGFkZGluZzogc2l6ZSgwLjI1KSBzaXplKDAuNSk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgSW5mb2JveCB7XG4gICAgZGlzcGxheTogZ3JpZDtcbiAgICBtYXJnaW46IDAgMCBzaXplKDIpIDA7XG4gIH1cblxuICBHcm91cEFzc2lnbm1lbnQsXG4gIFNpdGVBc3NpZ25tZW50LFxuICBDYW1lcmFBc3NpZ25tZW50IHtcbiAgICBtYXJnaW46IHNpemUoMikgMCBzaXplKDEpO1xuICB9XG5cbiAgLmR1cmF0aW9uIHtcbiAgICBiYWNrZ3JvdW5kOiB2YXIoLS1jYXJkKTtcbiAgICBib3JkZXI6IDFweCBzb2xpZCB2YXIoLS1iZy1tdXRlZCk7XG4gICAgYm94LXNpemluZzogYm9yZGVyLWJveDtcbiAgICBib3JkZXItcmFkaXVzOiB2YXIoLS1yYWRpdXMpO1xuICAgIHBhZGRpbmc6IHNpemUoMSkgc2l6ZSgyKTtcblxuICAgICYgKyAuZHVyYXRpb24ge1xuICAgICAgbWFyZ2luLXRvcDogc2l6ZSgxKTtcbiAgICB9XG4gICAgcCB7XG4gICAgICBmb250LXNpemU6IDEzcHg7XG4gICAgICBmb250LXdlaWdodDogNDAwO1xuICAgICAgY29sb3I6IHZhcigtLXRleHQtbXV0ZWQpO1xuICAgICAgbWFyZ2luOiAwIDAgc2l6ZSgyKTtcbiAgICB9XG4gIH1cblxuICAuZmVhdHVyZS1saXN0IHtcbiAgICBwYWRkaW5nLWJvdHRvbTogMjAwcHg7XG4gIH1cbn1cbiJdfQ== */");

/***/ }),

/***/ "./src/app/home/roles/blocks/roleinformation/roleinformation.component.ts":
/*!********************************************************************************!*\
  !*** ./src/app/home/roles/blocks/roleinformation/roleinformation.component.ts ***!
  \********************************************************************************/
/*! exports provided: RoleInformation */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "RoleInformation", function() { return RoleInformation; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/forms */ "./node_modules/@angular/forms/fesm5/forms.js");
/* harmony import */ var _ngrx_store__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @ngrx/store */ "./node_modules/@ngrx/store/fesm5/store.js");
/* harmony import */ var _store_actions__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../store/actions */ "./src/app/home/roles/store/actions.ts");
/* harmony import */ var _environments_environment__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../../../environments/environment */ "./src/environments/environment.ts");






var RoleInformation = /** @class */ (function () {
    function RoleInformation(store, fb) {
        this.store = store;
        this.fb = fb;
        this.mode = "add";
        this.editorRole = "";
        this.isDemo = _environments_environment__WEBPACK_IMPORTED_MODULE_5__["environment"].demo;
        this.roleForm = null;
        this.roleUpdated = false;
        this.roleFormInvalidControls = [];
        this.pages = [];
        this.filteredPageItems = [];
        this.pageIdToName = {};
        this.baseRoleAllowedPages = {
            guest: [
                "dashboard", "latest-events", "live-view", "videowall", "recordings", "day-overview",
                "analytics", "watchlist", "tasks",
                "ios", "cameras", "sites", "floor-plans", "groups"
            ],
            editor: [
                "dashboard", "latest-events", "live-view", "videowall", "recordings", "day-overview",
                "analytics", "watchlist", "tasks",
                "ios", "cameras", "sites", "floor-plans", "groups"
            ],
            admin: [
                "dashboard", "latest-events", "live-view", "videowall", "recordings", "day-overview",
                "analytics", "watchlist", "tasks", "alerts",
                "ios", "cameras", "sites", "floor-plans", "groups", "accounts", "roles", "settings"
            ],
            owner: [
                "dashboard", "latest-events", "live-view", "videowall", "recordings", "day-overview",
                "analytics", "watchlist", "tasks", "alerts", "channels",
                "ios", "cameras", "sites", "floor-plans", "groups", "accounts", "roles", "settings",
                "plans-integrations"
            ]
        };
        this.selectedTab = "information";
        this.validated = false;
        this.active = false;
        this.timeWindowActive = false;
        this.timeRangesMonday = [];
        this.timeRangesTuesday = [];
        this.timeRangesWednesday = [];
        this.timeRangesThursday = [];
        this.timeRangesFriday = [];
        this.timeRangesSaturday = [];
        this.timeRangesSunday = [];
        this.roles = [
            {
                text: "Admin",
                value: "admin"
            },
            {
                text: "Editor",
                value: "editor"
            },
            {
                text: "Guest",
                value: "guest"
            }
        ];
        this.liveview = 3;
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
        this.tasks = "none";
        this.tasksDefault = "none";
        this.tasksOptions = [
            {
                text: "No permissions",
                value: "none",
                parent: "",
            },
            {
                text: "Can create cases",
                value: "cases",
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
        this.initialStateSignature = "";
        this.config = _environments_environment__WEBPACK_IMPORTED_MODULE_5__["environment"];
        this.roleForm = this.fb.group({
            roleName: new _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormControl"]('', _angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].required),
            role: new _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormControl"]('', _angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].required),
            active: new _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormControl"](false),
            timeWindowActive: new _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormControl"](false),
            // Feature permissions
            ptz: new _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormControl"]('5', []),
            liveview: new _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormControl"]('3', []),
            remoteConfig: new _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormControl"]('2', []),
        });
        this.changeRoleSelection = this.changeRoleSelection.bind(this);
        this.changePageSelection = this.changePageSelection.bind(this);
        this.changePTZSelection = this.changePTZSelection.bind(this);
        this.changeRemoteConfigSelection = this.changeRemoteConfigSelection.bind(this);
        this.changeLiveviewSelection = this.changeLiveviewSelection.bind(this);
        this.changeTasksSelection = this.changeTasksSelection.bind(this);
        this.changeTalkSelection = this.changeTalkSelection.bind(this);
        this.changeActiveState = this.changeActiveState.bind(this);
        this.changeTimeRange = this.changeTimeRange.bind(this);
        this.changeToggle = this.changeToggle.bind(this);
        this.findInvalidControls = this.findInvalidControls.bind(this);
    }
    RoleInformation.prototype.findInvalidControls = function (form) {
        var invalid = [];
        var controls = form.controls;
        for (var name_1 in controls) {
            if (controls[name_1].invalid) {
                invalid.push(name_1);
            }
            if (this.mode === 'add') {
                if (name_1 === 'password' && (!controls[name_1].value || controls[name_1].value === "")) {
                    invalid.push(name_1);
                }
            }
        }
        return invalid;
    };
    RoleInformation.prototype.resetForm = function (form) {
        var controls = form.controls;
        for (var name_2 in controls) {
            controls[name_2].setValue("");
        }
    };
    RoleInformation.prototype.ngOnInit = function () {
        var pagesItems = this.pageItems;
        if (pagesItems) {
            for (var i = 0; i < pagesItems.length; i++) {
                var page = pagesItems[i];
                this.pageIdToName[page.value] = page.text;
            }
        }
        this.resetTimewindow();
        this.initialStateSignature = this.createStateSignature();
    };
    RoleInformation.prototype.ngOnChanges = function (changes) {
        if (changes) {
            if (changes.pageItems) {
                var pageItems = changes.pageItems;
                if (pageItems && pageItems.currentValue) {
                    var items = pageItems.currentValue;
                    for (var i = 0; i < items.length; i++) {
                        var page = items[i];
                        this.pageIdToName[page.value] = page.text;
                    }
                }
            }
            if (changes.role) {
                this.applyInitialState(changes.role.currentValue || null);
            }
            // Keep page options aligned to selected base role and remove invalid stale selections.
            this.refreshPageSelection(false);
        }
        this.initialStateSignature = this.createStateSignature();
    };
    RoleInformation.prototype.getAllowedPagesForSelectedBaseRole = function () {
        if (!this.parentRole) {
            return [];
        }
        return this.baseRoleAllowedPages[this.parentRole] || [];
    };
    RoleInformation.prototype.refreshPageSelection = function (autoSelectAllowedPages) {
        var _this = this;
        var allowedPages = this.getAllowedPagesForSelectedBaseRole();
        var allowedSet = new Set(allowedPages);
        var items = Array.isArray(this.pageItems) ? this.pageItems : [];
        this.filteredPageItems = items.filter(function (item) {
            return allowedSet.has(item.value) && _this.isVisibleForEditorRole(item);
        });
        if (autoSelectAllowedPages) {
            this.pages = this.filteredPageItems.map(function (item) { return item.value; });
            return;
        }
        this.pages = (this.pages || []).filter(function (page) { return allowedSet.has(page); });
        var visibleSet = new Set(this.filteredPageItems.map(function (item) { return item.value; }));
        this.pages = this.pages.filter(function (page) { return visibleSet.has(page); });
    };
    RoleInformation.prototype.isVisibleForEditorRole = function (item) {
        var visibleForUserRoles = item && item.visibleForUserRoles;
        if (!Array.isArray(visibleForUserRoles) || visibleForUserRoles.length === 0) {
            return true;
        }
        if (!this.editorRole) {
            return false;
        }
        return visibleForUserRoles.includes(this.editorRole);
    };
    RoleInformation.prototype.setTimewindow = function (timeWindow) {
        if (timeWindow) {
            this.timeRangesMonday = this.segmentsFromWindow(timeWindow.timeRange1MinMonday, timeWindow.timeRange1MaxMonday, timeWindow.timeRange2MinMonday, timeWindow.timeRange2MaxMonday);
            this.timeRangesTuesday = this.segmentsFromWindow(timeWindow.timeRange1MinTuesday, timeWindow.timeRange1MaxTuesday, timeWindow.timeRange2MinTuesday, timeWindow.timeRange2MaxTuesday);
            this.timeRangesWednesday = this.segmentsFromWindow(timeWindow.timeRange1MinWednesday, timeWindow.timeRange1MaxWednesday, timeWindow.timeRange2MinWednesday, timeWindow.timeRange2MaxWednesday);
            this.timeRangesThursday = this.segmentsFromWindow(timeWindow.timeRange1MinThursday, timeWindow.timeRange1MaxThursday, timeWindow.timeRange2MinThursday, timeWindow.timeRange2MaxThursday);
            this.timeRangesFriday = this.segmentsFromWindow(timeWindow.timeRange1MinFriday, timeWindow.timeRange1MaxFriday, timeWindow.timeRange2MinFriday, timeWindow.timeRange2MaxFriday);
            this.timeRangesSaturday = this.segmentsFromWindow(timeWindow.timeRange1MinSaturday, timeWindow.timeRange1MaxSaturday, timeWindow.timeRange2MinSaturday, timeWindow.timeRange2MaxSaturday);
            this.timeRangesSunday = this.segmentsFromWindow(timeWindow.timeRange1MinSunday, timeWindow.timeRange1MaxSunday, timeWindow.timeRange2MinSunday, timeWindow.timeRange2MaxSunday);
        }
    };
    RoleInformation.prototype.resetTimewindow = function () {
        this.timeRangesMonday = [this.fullDaySegment()];
        this.timeRangesTuesday = [this.fullDaySegment()];
        this.timeRangesWednesday = [this.fullDaySegment()];
        this.timeRangesThursday = [this.fullDaySegment()];
        this.timeRangesFriday = [this.fullDaySegment()];
        this.timeRangesSaturday = [this.fullDaySegment()];
        this.timeRangesSunday = [this.fullDaySegment()];
    };
    RoleInformation.prototype.fullDaySegment = function () {
        return { start: 0, end: 1440 };
    };
    RoleInformation.prototype.segmentsFromWindow = function (min1, max1, min2, max2) {
        var segments = [];
        if (this.isValidRange(min1, max1)) {
            segments.push(this.toSegment(min1, max1));
        }
        if (this.isValidRange(min2, max2)) {
            var second = this.toSegment(min2, max2);
            if (!segments.length || segments[0].start !== second.start || segments[0].end !== second.end) {
                segments.push(second);
            }
        }
        if (!segments.length) {
            return [this.fullDaySegment()];
        }
        return this.normalizeSegments(segments);
    };
    RoleInformation.prototype.toSegment = function (minHours, maxHours) {
        return {
            start: this.snapMinutes(this.toMinutes(minHours)),
            end: this.snapMinutes(this.toMinutes(maxHours))
        };
    };
    RoleInformation.prototype.isValidRange = function (minHours, maxHours) {
        return typeof minHours === 'number' && typeof maxHours === 'number' && maxHours > minHours;
    };
    RoleInformation.prototype.normalizeSegments = function (segments) {
        var e_1, _a;
        var _this = this;
        var sorted = segments.slice().sort(function (a, b) { return a.start - b.start; });
        var merged = [];
        try {
            for (var sorted_1 = tslib__WEBPACK_IMPORTED_MODULE_0__["__values"](sorted), sorted_1_1 = sorted_1.next(); !sorted_1_1.done; sorted_1_1 = sorted_1.next()) {
                var segment = sorted_1_1.value;
                var last = merged[merged.length - 1];
                if (!last) {
                    merged.push(tslib__WEBPACK_IMPORTED_MODULE_0__["__assign"]({}, segment));
                    continue;
                }
                if (segment.start < last.end) {
                    last.end = Math.max(last.end, segment.end);
                }
                else {
                    merged.push(tslib__WEBPACK_IMPORTED_MODULE_0__["__assign"]({}, segment));
                }
            }
        }
        catch (e_1_1) { e_1 = { error: e_1_1 }; }
        finally {
            try {
                if (sorted_1_1 && !sorted_1_1.done && (_a = sorted_1.return)) _a.call(sorted_1);
            }
            finally { if (e_1) throw e_1.error; }
        }
        return merged.map(function (segment) { return ({
            start: _this.clampMinutes(segment.start),
            end: _this.clampMinutes(segment.end)
        }); });
    };
    RoleInformation.prototype.toMinutes = function (hours) {
        return Math.round(hours * 60);
    };
    RoleInformation.prototype.toHours = function (minutes) {
        return minutes / 60;
    };
    RoleInformation.prototype.snapMinutes = function (minutes) {
        return Math.round(minutes / 15) * 15;
    };
    RoleInformation.prototype.clampMinutes = function (minutes) {
        return Math.min(Math.max(minutes, 0), 1440);
    };
    RoleInformation.prototype.buildDayWindow = function (day, segments) {
        var _a;
        var normalized = this.normalizeSegments(segments);
        var first = normalized[0];
        var second = normalized[1];
        return _a = {},
            _a["timeRange1Min" + day] = first ? this.toHours(first.start) : 0,
            _a["timeRange1Max" + day] = first ? this.toHours(first.end) : 0,
            _a["timeRange2Min" + day] = second ? this.toHours(second.start) : 0,
            _a["timeRange2Max" + day] = second ? this.toHours(second.end) : 0,
            _a;
    };
    RoleInformation.prototype.Trim = function (str, ch) {
        var start = 0, end = str.length;
        while (start < end && str[start] === ch)
            ++start;
        while (end > start && str[end - 1] === ch)
            --end;
        return (start > 0 || end < str.length) ? str.substring(start, end) : str;
    };
    RoleInformation.prototype.changeToggle = function (tab) {
        this.selectedTab = tab;
    };
    RoleInformation.prototype.changePageSelection = function (pages) {
        this.pages = pages;
    };
    RoleInformation.prototype.isSelected = function (tab) {
        return this.selectedTab == tab;
    };
    RoleInformation.prototype.changeActiveState = function (active) {
        this.active = active;
        this.roleForm.get('active').setValue(this.active);
    };
    RoleInformation.prototype.changeTimeRange = function (active) {
        this.timeWindowActive = active;
        this.roleForm.get('timeWindowActive').setValue(this.timeWindowActive);
    };
    RoleInformation.prototype.changeRoleSelection = function (role) {
        this.parentRole = role;
        this.roleForm.get('role').setValue(this.parentRole);
        // Default to full allowed access for the selected base role.
        this.refreshPageSelection(true);
    };
    RoleInformation.prototype.changePTZSelection = function (ptz) {
        this.ptz = ptz;
        var item = this.ptzOptions.find(function (o) { return o.value === ptz; });
        if (item) {
            this.ptzText = item.text;
        }
        this.roleForm.get('ptz').setValue(this.ptz);
    };
    RoleInformation.prototype.changeRemoteConfigSelection = function (remoteConfig) {
        this.remoteConfig = remoteConfig;
        var item = this.remoteConfigOptions.find(function (o) { return o.value === remoteConfig; });
        if (item) {
            this.remoteConfigText = item.text;
        }
        this.roleForm.get('remoteConfig').setValue(this.remoteConfig);
    };
    RoleInformation.prototype.changeLiveviewSelection = function (liveview) {
        this.liveview = liveview;
        var item = this.liveviewOptions.find(function (o) { return o.value === liveview; });
        if (item) {
            this.liveviewText = item.text;
        }
        this.roleForm.get('liveview').setValue(this.liveview);
    };
    RoleInformation.prototype.changeTasksSelection = function (tasks) {
        this.tasks = tasks;
        this.roleForm.get('tasks').setValue(this.parentRole);
    };
    RoleInformation.prototype.changeTalkSelection = function (talk) {
        this.talk = talk;
        this.roleForm.get('talk').setValue(this.parentRole);
    };
    RoleInformation.prototype.addUpdateRole = function () {
        if (this.isDemo) {
            return;
        }
        this.validated = true;
        this.roleUpdated = true;
        this.roleFormInvalidControls = this.findInvalidControls(this.roleForm);
        if (this.roleForm.valid) {
            var roleData = {
                roleName: this.roleForm.get('roleName').value,
                role: this.roleForm.get('role').value,
                isActive: this.roleForm.get('active').value === true ? 1 : 0,
                pages: this.pages,
                timeWindowActive: this.roleForm.get('timeWindowActive').value === true ? 1 : 0,
                timeWindow: tslib__WEBPACK_IMPORTED_MODULE_0__["__assign"]({}, this.buildDayWindow('Monday', this.timeRangesMonday), this.buildDayWindow('Tuesday', this.timeRangesTuesday), this.buildDayWindow('Wednesday', this.timeRangesWednesday), this.buildDayWindow('Thursday', this.timeRangesThursday), this.buildDayWindow('Friday', this.timeRangesFriday), this.buildDayWindow('Saturday', this.timeRangesSaturday), this.buildDayWindow('Sunday', this.timeRangesSunday)),
                featurePermissions: {
                    ptz: this.roleForm.get('ptz').value || this.ptzDefault,
                    liveview: this.roleForm.get('liveview').value || this.liveviewDefault,
                    remote_config: this.roleForm.get('remoteConfig').value || this.remoteConfigDefault,
                }
            };
            if (this.mode == "edit") {
                this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_4__["EditRole"](this.role.id, roleData));
            }
            else {
                this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_4__["AddRole"](roleData));
            }
            return true;
        }
        return false;
    };
    RoleInformation.prototype.hasUnsavedChanges = function () {
        return this.createStateSignature() !== this.initialStateSignature;
    };
    RoleInformation.prototype.resetUnsavedChanges = function () {
        this.applyInitialState(this.role || null);
    };
    RoleInformation.prototype.createStateSignature = function () {
        return JSON.stringify({
            form: this.roleForm ? this.roleForm.getRawValue() : {},
            pages: (this.pages || []).slice().sort(),
            timeRangesMonday: this.timeRangesMonday,
            timeRangesTuesday: this.timeRangesTuesday,
            timeRangesWednesday: this.timeRangesWednesday,
            timeRangesThursday: this.timeRangesThursday,
            timeRangesFriday: this.timeRangesFriday,
            timeRangesSaturday: this.timeRangesSaturday,
            timeRangesSunday: this.timeRangesSunday,
            liveview: this.liveview,
            ptz: this.ptz,
            remoteConfig: this.remoteConfig,
            tasks: this.tasks,
            talk: this.talk,
        });
    };
    RoleInformation.prototype.applyInitialState = function (role) {
        var _this = this;
        this.roleUpdated = false;
        this.roleFormInvalidControls = [];
        this.validated = false;
        this.roleForm.reset({
            roleName: '',
            role: '',
            active: false,
            timeWindowActive: false,
            ptz: this.ptzDefault,
            liveview: this.liveviewDefault,
            remoteConfig: this.remoteConfigDefault,
        });
        if (role) {
            this.roleForm.get('roleName').setValue(role.roleName);
            this.parentRole = role.role;
            this.roleForm.get('role').setValue(this.parentRole);
            this.roleForm.get('active').setValue(role.isActive === 1);
            this.roleForm.get('timeWindowActive').setValue(role.timeWindowActive === 1);
            this.active = role.isActive === 1;
            this.timeWindowActive = role.timeWindowActive === 1;
            this.pages = role.pages;
            this.ptz = role.featurePermissions.ptz;
            var ptzItem = this.ptzOptions.find(function (o) { return o.value === _this.ptz; });
            if (ptzItem) {
                this.ptzText = ptzItem.text;
            }
            this.roleForm.get('ptz').setValue((this.ptz === 0) ? this.ptzDefault : this.ptz);
            this.liveview = role.featurePermissions.liveview;
            this.roleForm.get('liveview').setValue((this.liveview === 0) ? this.liveviewDefault : this.liveview);
            var liveviewItem = this.liveviewOptions.find(function (o) { return o.value === _this.liveview; });
            if (liveviewItem) {
                this.liveviewText = liveviewItem.text;
            }
            this.remoteConfig = role.featurePermissions.remote_config;
            this.roleForm.get('remoteConfig').setValue((this.remoteConfig === 0) ? this.remoteConfigDefault : this.remoteConfig);
            var remoteConfigItem = this.remoteConfigOptions.find(function (o) { return o.value === _this.remoteConfig; });
            if (remoteConfigItem) {
                this.remoteConfigText = remoteConfigItem.text;
            }
            this.setTimewindow(role.timeWindow);
        }
        else {
            this.pages = [];
            this.parentRole = "";
            this.role = "";
            this.active = false;
            this.timeWindowActive = false;
            this.ptz = this.ptzDefault;
            this.liveview = this.liveviewDefault;
            this.remoteConfig = this.remoteConfigDefault;
            this.resetTimewindow();
        }
        this.refreshPageSelection(false);
        this.initialStateSignature = this.createStateSignature();
    };
    RoleInformation.ctorParameters = function () { return [
        { type: _ngrx_store__WEBPACK_IMPORTED_MODULE_3__["Store"] },
        { type: _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormBuilder"] }
    ]; };
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])(),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", Object)
    ], RoleInformation.prototype, "pageItems", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])(),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", String)
    ], RoleInformation.prototype, "mode", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])(),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", Object)
    ], RoleInformation.prototype, "role", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])(),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", String)
    ], RoleInformation.prototype, "editorRole", void 0);
    RoleInformation = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
            selector: 'RoleInformation',
            template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! raw-loader!./roleinformation.component.html */ "./node_modules/raw-loader/dist/cjs.js!./src/app/home/roles/blocks/roleinformation/roleinformation.component.html")).default,
            encapsulation: _angular_core__WEBPACK_IMPORTED_MODULE_1__["ViewEncapsulation"].None // @TODO: fix layout and remove View Encapsulation
            ,
            styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! ./roleinformation.component.scss */ "./src/app/home/roles/blocks/roleinformation/roleinformation.component.scss")).default]
        }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:paramtypes", [_ngrx_store__WEBPACK_IMPORTED_MODULE_3__["Store"],
            _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormBuilder"]])
    ], RoleInformation);
    return RoleInformation;
}());



/***/ }),

/***/ "./src/app/home/roles/roles.component.scss":
/*!*************************************************!*\
  !*** ./src/app/home/roles/roles.component.scss ***!
  \*************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("/*\n  Override SASS' handling of HSL(a) color functions, don't touch it and let CSS handle it itself.\n  This will enable the trick with variable alpha channels for CSS color variables (see below).\n*/\n/*\n  Function for defining (not only) vertical rhythm by multiplies of 12px\n    Examples:\n    width: size(2); (equals to \"width: 24px;\")\n    line-height: size(3); (equals to \"line-height: 36px;\")\n*/\n/*\n  Responsivity mixin for custom min-width styles\n    Examples:\n    @include break-from(450px) { ... }\n*/\n/*\n  Shared loading shimmer.\n  Keep size/radius/background-color in components so they can override per-use.\n*/\n:root {\n  /*\n    Usage:\n    - regular colors: \"color: var(--hub);\"\n    - transparent colors: \"color: hsla(var(--hub-hsl), 0.3);\" (mind the \"-hsl\" suffix in variable)\n  */\n  --hub: #84569f;\n  --hub-hsl: 278, 30%, 48%;\n  --hub-darker: hsl(278, 34%, 31%);\n  --hub-darker-hsl: 278, 34%, 31%;\n  --hub-transparent: hsla(278, 30%, 48%, 0.5);\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --enterprise: hsl(162, 24%, 38%);\n  --enterprise-hsl: 162, 24%, 38%;\n  --enterprise-darker: hsl(162, 26%, 26%);\n  --enterprise-darker-hsl: 162, 26%, 26%;\n  --vault: hsl(229, 25%, 45%);\n  --vault-hsl: 229, 25%, 45%;\n  --vault-darker: hsl(230, 28%, 31%);\n  --vault-darker-hsl: 230, 28%, 31%;\n  --secondary: hsl(0, 3%, 41%);\n  --secondary-hsl: 0, 3%, 41%;\n  --secondary-darker: hsl(0, 3%, 48%);\n  --secondary-darker-hsl: 0, 3%, 48%;\n  --text: hsl(0, 3%, 15%);\n  --text-hsl: 0, 3%, 15%;\n  --text-muted: hsl(0, 3%, 41%);\n  --text-muted-hsl: 0, 3%, 41%;\n  --text-light: hsl(0, 5%, 63%);\n  --text-light-hsl: 0, 5%, 63%;\n  --text-darker: hsl(0, 3%, 0%);\n  --card: hsl(0, 0%, 100%);\n  --card-hsl: 0, 0%, 100%;\n  --card-muted: hsl(0, 0%, 98%);\n  --card-muted-hsl: 0, 0%, 98%;\n  --card-transparent: hsla(0, 0%, 100%, 0.91);\n  --info: hsl(205, 74%, 53%);\n  --info-hsl: 205, 74%, 53%;\n  --info-darker: hsl(205, 71%, 41%);\n  --info-darker-hsl: 205, 71%, 41%;\n  --success: hsl(131, 31%, 52%);\n  --success-light: hsl(131, 100%, 90%);\n  --success-hsl: 131, 31%, 52%;\n  --success-darker: hsl(130, 35%, 39%);\n  --success-darker-hsl: 130, 35%, 39%;\n  --warning: hsl(47, 86%, 47%);\n  --warning-hsl: 47, 86%, 47%;\n  --alert: hsl(2, 58%, 48%);\n  --alert-darker: hsl(2, 63%, 36%);\n  --alert-darker-hsl: 2, 63%, 36%;\n  --alert-hsl: 2, 58%, 48%;\n  --gold: hsl(51, 100%, 48%);\n  --gold-darker: hsl(51, 100%, 36%);\n  --gold-darker-hsl: 51, 100%, 36%;\n  --gold-hsl: 51, 100%, 48%;\n  --bg: hsl(0, 5%, 93%);\n  --bg-hsl: 0, 5%, 93%;\n  --bg-muted: hsl(0, 4%, 89%);\n  --bg-muted-hsl: 0, 4%, 89%;\n  --bg-white: hsl(0, 0%, 100%);\n  --bg-white-hsl: 0, 0%, 100%;\n  --bg-active: hsla(0, 0%, 0%, 0.1);\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, #b255b4 58.33%, var(--oss) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, #b255b4 100%);\n  --border-gradient: linear-gradient(90deg, hsla(278, 30%, 48%, 1) 0%, rgb(241, 48, 41) 100%);\n  --device-active: hsla(131, 31%, 52%, 1);\n  --device-inactive: hsla(0, 3%, 41%, 1);\n  --device-idle: hsla(47, 86%, 47%, 1);\n  --device-motion: hsla(2, 58%, 48%, 1);\n  --marker: hsla(47, 86%, 47%, 1);\n  --link: var(--hub);\n  --media-controls: hsla(0, 0%, 100%, 1);\n  --media-controls-bg: hsla(0, 0%, 0%, 1);\n  --media-controls-bg-light: hsla(0, 0%, 0%, 0.7);\n  --media-bar-progress: hsla(0, 0%, 100%, 0.5);\n  --media-bar-hover: hsla(0, 0%, 100%, 0.8);\n  --media-bar-detection: hsla(278, 30%, 48%, 1);\n  --media-bar-detection-highlight: hsla(47, 86%, 47%, 1);\n  --radius: 4px;\n  --main-content-gutter: 24px;\n  --grid-columns: 1fr;\n}\n:root .game2reel {\n  --hub: hsl(49 100% 50%);\n  --hub-hsl: 49 100% 50%;\n  --hub-darker: hsl(49, 100%, 40%);\n  --hub-darker-hsl: 49, 100%, 40%;\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n}\n:root .wdc {\n  --hub: hsl(0 0% 50%);\n  --hub-hsl: 0 0% 50%;\n  --hub-darker: hsl(0, 0%, 0%);\n  --hub-darker-hsl: 0, 0%, 0%;\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n}\n@media only screen and (min-width: 769px) {\n  :root {\n    --main-content-gutter: 36px;\n  }\n}\n@media only screen and (min-width: 1216px) {\n  :root {\n    --main-content-gutter: 48px;\n  }\n}\nbody.dark-theme {\n  --text: hsl(0, 0%, 90%);\n  --text-hsl: 0, 0%, 90%;\n  --text-muted: hsl(0, 0%, 70%);\n  --text-muted-hsl: 0, 0%, 70%;\n  --text-light: hsl(0, 0%, 55%);\n  --text-light-hsl: 0, 0%, 55%;\n  --text-darker: hsl(0, 0%, 100%);\n  --card: hsl(0, 0%, 18%);\n  --card-hsl: 0, 0%, 18%;\n  --card-muted: hsl(0, 0%, 15%);\n  --card-muted-hsl: 0, 0%, 15%;\n  --card-transparent: hsla(0, 0%, 18%, 0.91);\n  --bg: hsl(0, 0%, 10%);\n  --bg-hsl: 0, 0%, 10%;\n  --bg-muted: hsl(0, 0%, 20%);\n  --bg-muted-hsl: 0, 0%, 20%;\n  --bg-white: hsl(0, 0%, 15%);\n  --bg-white-hsl: 0, 0%, 15%;\n  --bg-active: hsla(0, 0%, 100%, 0.1);\n  --link: hsl(0, 0%, 100%);\n}\nbody, .sidebar-panel, .block, .card, nav, header, .mat-card, .mat-dialog-container {\n  transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease;\n}\n/*\n  Usage:\n  @extend %box-shadow;\n*/\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi9hcHAva2VyYmVyb3Mubmcvc3JjL3Njc3MvX2FwcC52YXJpYWJsZXMuc2NzcyIsInNyYy9hcHAvaG9tZS9yb2xlcy9yb2xlcy5jb21wb25lbnQuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFHQTs7O0NBQUE7QUFNQTs7Ozs7Q0FBQTtBQTZDQTs7OztDQUFBO0FBU0E7OztDQUFBO0FBMkJBO0VBR0U7Ozs7R0FBQTtFQU9BLGNBQUE7RUFDQSx3QkFBQTtFQUNBLGdDQUFBO0VBQ0EsK0JBQUE7RUFDQSwyQ0FBQTtFQUNBLHVCQUFBO0VBQ0Esc0JBQUE7RUFDQSw4QkFBQTtFQUNBLDZCQUFBO0VBRUEsZ0NBQUE7RUFDQSwrQkFBQTtFQUNBLHVDQUFBO0VBQ0Esc0NBQUE7RUFDQSwyQkFBQTtFQUNBLDBCQUFBO0VBQ0Esa0NBQUE7RUFDQSxpQ0FBQTtFQUVBLDRCQUFBO0VBQ0EsMkJBQUE7RUFDQSxtQ0FBQTtFQUNBLGtDQUFBO0VBRUEsdUJBQUE7RUFDQSxzQkFBQTtFQUNBLDZCQUFBO0VBQ0EsNEJBQUE7RUFDQSw2QkFBQTtFQUNBLDRCQUFBO0VBQ0EsNkJBQUE7RUFFQSx3QkFBQTtFQUNBLHVCQUFBO0VBQ0EsNkJBQUE7RUFDQSw0QkFBQTtFQUNBLDJDQUFBO0VBRUEsMEJBQUE7RUFDQSx5QkFBQTtFQUNBLGlDQUFBO0VBQ0EsZ0NBQUE7RUFDQSw2QkFBQTtFQUNBLG9DQUFBO0VBQ0EsNEJBQUE7RUFDQSxvQ0FBQTtFQUNBLG1DQUFBO0VBQ0EsNEJBQUE7RUFDQSwyQkFBQTtFQUNBLHlCQUFBO0VBQ0EsZ0NBQUE7RUFDQSwrQkFBQTtFQUNBLHdCQUFBO0VBQ0EsMEJBQUE7RUFDQSxpQ0FBQTtFQUNBLGdDQUFBO0VBQ0EseUJBQUE7RUFFQSxxQkFBQTtFQUNBLG9CQUFBO0VBQ0EsMkJBQUE7RUFDQSwwQkFBQTtFQUNBLDRCQUFBO0VBQ0EsMkJBQUE7RUFDQSxpQ0FBQTtFQUVBLHdGQUFBO0VBQ0EsNEVBQUE7RUFFQSwyRkFBQTtFQUVBLHVDQUFBO0VBQ0Esc0NBQUE7RUFDQSxvQ0FBQTtFQUNBLHFDQUFBO0VBRUEsK0JBQUE7RUFFQSxrQkFBQTtFQUVBLHNDQUFBO0VBQ0EsdUNBQUE7RUFDQSwrQ0FBQTtFQUNBLDRDQUFBO0VBQ0EseUNBQUE7RUFDQSw2Q0FBQTtFQUNBLHNEQUFBO0VBbUNBLGFBQUE7RUFFQSwyQkFBQTtFQVFBLG1CQUFBO0FDaElGO0FEc0ZFO0VBQ0UsdUJBQUE7RUFDQSxzQkFBQTtFQUNBLGdDQUFBO0VBQ0EsK0JBQUE7RUFDQSx1QkFBQTtFQUNBLHNCQUFBO0VBQ0EsOEJBQUE7RUFDQSw2QkFBQTtFQUVBLCtFQUFBO0VBQ0Esc0ZBQUE7QUNyRko7QUR3RkU7RUFDRSxvQkFBQTtFQUNBLG1CQUFBO0VBQ0EsNEJBQUE7RUFDQSwyQkFBQTtFQUNBLHVCQUFBO0VBQ0Esc0JBQUE7RUFDQSw4QkFBQTtFQUNBLDZCQUFBO0VBRUEsK0VBQUE7RUFDQSxzRkFBQTtBQ3ZGSjtBRDVGSTtFQXVESjtJQXVJSSwyQkFBQTtFQzlGRjtBQUNGO0FEM0ZJO0VBaURKO0lBMElJLDJCQUFBO0VDNUZGO0FBQ0Y7QURvR0E7RUFDRSx1QkFBQTtFQUNBLHNCQUFBO0VBQ0EsNkJBQUE7RUFDQSw0QkFBQTtFQUNBLDZCQUFBO0VBQ0EsNEJBQUE7RUFDQSwrQkFBQTtFQUVBLHVCQUFBO0VBQ0Esc0JBQUE7RUFDQSw2QkFBQTtFQUNBLDRCQUFBO0VBQ0EsMENBQUE7RUFFQSxxQkFBQTtFQUNBLG9CQUFBO0VBQ0EsMkJBQUE7RUFDQSwwQkFBQTtFQUNBLDJCQUFBO0VBQ0EsMEJBQUE7RUFDQSxtQ0FBQTtFQUVBLHdCQUFBO0FDcEdGO0FEd0dBO0VBQ0UsK0VBQUE7QUNyR0Y7QUQwR0E7OztDQUFBIiwiZmlsZSI6InNyYy9hcHAvaG9tZS9yb2xlcy9yb2xlcy5jb21wb25lbnQuc2NzcyIsInNvdXJjZXNDb250ZW50IjpbIlxuLy8gPT09PT09PT09PSBGVU5DVElPTlMgJiBNSVhJTlMgPT09PT09PT09PSAvL1xuXG4vKlxuICBPdmVycmlkZSBTQVNTJyBoYW5kbGluZyBvZiBIU0woYSkgY29sb3IgZnVuY3Rpb25zLCBkb24ndCB0b3VjaCBpdCBhbmQgbGV0IENTUyBoYW5kbGUgaXQgaXRzZWxmLlxuICBUaGlzIHdpbGwgZW5hYmxlIHRoZSB0cmljayB3aXRoIHZhcmlhYmxlIGFscGhhIGNoYW5uZWxzIGZvciBDU1MgY29sb3IgdmFyaWFibGVzIChzZWUgYmVsb3cpLlxuKi9cbkBmdW5jdGlvbiBoc2xhKCRhcmdzLi4uKSB7IEByZXR1cm4gI3snaHNsYSgjeyRhcmdzfSknfTsgfVxuXG4vKlxuICBGdW5jdGlvbiBmb3IgZGVmaW5pbmcgKG5vdCBvbmx5KSB2ZXJ0aWNhbCByaHl0aG0gYnkgbXVsdGlwbGllcyBvZiAxMnB4XG4gICAgRXhhbXBsZXM6XG4gICAgd2lkdGg6IHNpemUoMik7IChlcXVhbHMgdG8gXCJ3aWR0aDogMjRweDtcIilcbiAgICBsaW5lLWhlaWdodDogc2l6ZSgzKTsgKGVxdWFscyB0byBcImxpbmUtaGVpZ2h0OiAzNnB4O1wiKVxuKi9cbkBmdW5jdGlvbiBzaXplKCRtdWx0aXBsaWVyKSB7XG4gIEByZXR1cm4gJG11bHRpcGxpZXIgKiAxMnB4O1xufVxuXG4vLyBCdWxtYSBicmVha3BvaW50c1xuJGdhcDogMzJweDtcbiRtb2JpbGU6IDQ4MHB4O1xuJHRhYmxldDogNzY5cHg7XG4kZGVza3RvcDpcdDk2MHB4ICsgKDIgKiAkZ2FwKTtcbiR3aWRlc2NyZWVuOlx0MTE1MnB4ICsgKDIgKiAkZ2FwKTtcbiRmdWxsaGQ6IDEzNDRweCArICgyICogJGdhcCk7XG4kc3VwZXJ3aWRlOiAxOTIwcHggKyAoMiAqICRnYXApO1xuJHVsdHJhd2lkZTogMjQwMHB4ICsgKDIgKiAkZ2FwKTtcblxuLy8gUmVzcG9uc2l2ZSBtaXhpbiAoQnVsbWEncylcbkBtaXhpbiBicmVhaygkbWVkaWEpIHtcbiAgQGlmICRtZWRpYSA9PSBtIHtcbiAgICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICRtb2JpbGUpIHsgQGNvbnRlbnQ7IH1cbiAgfVxuICBAZWxzZSBpZiAkbWVkaWEgPT0gdCB7XG4gICAgQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAkdGFibGV0KSB7IEBjb250ZW50OyB9XG4gIH1cbiAgQGVsc2UgaWYgJG1lZGlhID09IGQge1xuICAgIEBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogJGRlc2t0b3ApIHsgQGNvbnRlbnQ7IH1cbiAgfVxuICBAZWxzZSBpZiAkbWVkaWEgPT0gdyB7XG4gICAgQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAkd2lkZXNjcmVlbikgeyBAY29udGVudDsgfVxuICB9XG4gIEBlbHNlIGlmICRtZWRpYSA9PSBmIHtcbiAgICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICRmdWxsaGQpIHsgQGNvbnRlbnQ7IH1cbiAgfVxuICBAZWxzZSBpZiAkbWVkaWEgPT0gcyB7XG4gICAgQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAkc3VwZXJ3aWRlKSB7IEBjb250ZW50OyB9XG4gIH1cbiAgQGVsc2UgaWYgJG1lZGlhID09IHUge1xuICAgIEBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogJHVsdHJhd2lkZSkgeyBAY29udGVudDsgfVxuICB9XG59XG5cbi8qXG4gIFJlc3BvbnNpdml0eSBtaXhpbiBmb3IgY3VzdG9tIG1pbi13aWR0aCBzdHlsZXNcbiAgICBFeGFtcGxlczpcbiAgICBAaW5jbHVkZSBicmVhay1mcm9tKDQ1MHB4KSB7IC4uLiB9XG4qL1xuQG1peGluIGJyZWFrLWZyb20oJHNpemUpIHtcbiAgQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAkc2l6ZSkgeyBAY29udGVudDsgfVxufVxuXG4vKlxuICBTaGFyZWQgbG9hZGluZyBzaGltbWVyLlxuICBLZWVwIHNpemUvcmFkaXVzL2JhY2tncm91bmQtY29sb3IgaW4gY29tcG9uZW50cyBzbyB0aGV5IGNhbiBvdmVycmlkZSBwZXItdXNlLlxuKi9cbkBtaXhpbiBsb2FkaW5nLXNoaW1tZXIoXG4gICRkdXJhdGlvbjogMnMsXG4gICR0aW1pbmc6IGVhc2UtaW4tb3V0LFxuICAkYW5nbGU6IDkwZGVnLFxuICAkc3RhcnQ6IGhzbGEodmFyKC0tY2FyZC1oc2wpLCAwLjgyKSxcbiAgJG1pZGRsZTogaHNsYSh2YXIoLS10ZXh0LWxpZ2h0LWhzbCksIDAuMTIpLFxuICAkZW5kOiBoc2xhKHZhcigtLWNhcmQtaHNsKSwgMC44MiksXG4gICRiYWNrZ3JvdW5kLXNpemU6IDIwMCUgMTAwJVxuKSB7XG4gIGJhY2tncm91bmQtaW1hZ2U6IGxpbmVhci1ncmFkaWVudChcbiAgICAkYW5nbGUsXG4gICAgJHN0YXJ0IDAlLFxuICAgICRtaWRkbGUgNTAlLFxuICAgICRlbmQgMTAwJVxuICApO1xuICBiYWNrZ3JvdW5kLXNpemU6ICRiYWNrZ3JvdW5kLXNpemU7XG4gIGFuaW1hdGlvbjogbG9hZGluZy1hbmltYXRpb24gJGR1cmF0aW9uICR0aW1pbmcgaW5maW5pdGU7XG4gIHdpbGwtY2hhbmdlOiBiYWNrZ3JvdW5kLXBvc2l0aW9uO1xufVxuXG5cbi8vID09PT09PT09PT0gVkFSSUFCTEVTID09PT09PT09PT0gLy9cblxuOnJvb3Qge1xuXG4gIC8vIC0tLS0tLS0tLS0gQ09MT1JTIC0tLS0tLS0tLS0gLy9cbiAgLypcbiAgICBVc2FnZTpcbiAgICAtIHJlZ3VsYXIgY29sb3JzOiBcImNvbG9yOiB2YXIoLS1odWIpO1wiXG4gICAgLSB0cmFuc3BhcmVudCBjb2xvcnM6IFwiY29sb3I6IGhzbGEodmFyKC0taHViLWhzbCksIDAuMyk7XCIgKG1pbmQgdGhlIFwiLWhzbFwiIHN1ZmZpeCBpbiB2YXJpYWJsZSlcbiAgKi9cblxuICAvLyBIVUJcbiAgLS1odWI6ICM4NDU2OWY7XG4gIC0taHViLWhzbDogMjc4LCAzMCUsIDQ4JTtcbiAgLS1odWItZGFya2VyOiBoc2woMjc4LCAzNCUsIDMxJSk7XG4gIC0taHViLWRhcmtlci1oc2w6IDI3OCwgMzQlLCAzMSU7XG4gIC0taHViLXRyYW5zcGFyZW50OiBoc2xhKDI3OCwgMzAlLCA0OCUsIDAuNSk7XG4gIC0tb3NzOiBoc2woMiwgNDglLCAzOSUpO1xuICAtLW9zcy1oc2w6IDIsIDQ4JSwgMzklO1xuICAtLW9zcy1kYXJrZXI6IGhzbCgyLCA1MiUsIDI1JSk7XG4gIC0tb3NzLWRhcmtlci1oc2w6IDIsIDUyJSwgMjUlO1xuXG4gIC0tZW50ZXJwcmlzZTogaHNsKDE2MiwgMjQlLCAzOCUpO1xuICAtLWVudGVycHJpc2UtaHNsOiAxNjIsIDI0JSwgMzglO1xuICAtLWVudGVycHJpc2UtZGFya2VyOiBoc2woMTYyLCAyNiUsIDI2JSk7XG4gIC0tZW50ZXJwcmlzZS1kYXJrZXItaHNsOiAxNjIsIDI2JSwgMjYlO1xuICAtLXZhdWx0OiBoc2woMjI5LCAyNSUsIDQ1JSk7XG4gIC0tdmF1bHQtaHNsOiAyMjksIDI1JSwgNDUlO1xuICAtLXZhdWx0LWRhcmtlcjogaHNsKDIzMCwgMjglLCAzMSUpO1xuICAtLXZhdWx0LWRhcmtlci1oc2w6IDIzMCwgMjglLCAzMSU7XG5cbiAgLS1zZWNvbmRhcnk6IGhzbCgwLCAzJSwgNDElKTtcbiAgLS1zZWNvbmRhcnktaHNsOiAwLCAzJSwgNDElO1xuICAtLXNlY29uZGFyeS1kYXJrZXI6IGhzbCgwLCAzJSwgNDglKTtcbiAgLS1zZWNvbmRhcnktZGFya2VyLWhzbDogMCwgMyUsIDQ4JTtcblxuICAtLXRleHQ6IGhzbCgwLCAzJSwgMTUlKTtcbiAgLS10ZXh0LWhzbDogMCwgMyUsIDE1JTtcbiAgLS10ZXh0LW11dGVkOiBoc2woMCwgMyUsIDQxJSk7XG4gIC0tdGV4dC1tdXRlZC1oc2w6IDAsIDMlLCA0MSU7XG4gIC0tdGV4dC1saWdodDogaHNsKDAsIDUlLCA2MyUpO1xuICAtLXRleHQtbGlnaHQtaHNsOiAwLCA1JSwgNjMlO1xuICAtLXRleHQtZGFya2VyOiBoc2woMCwgMyUsIDAlKTtcblxuICAtLWNhcmQ6IGhzbCgwLCAwJSwgMTAwJSk7XG4gIC0tY2FyZC1oc2w6IDAsIDAlLCAxMDAlO1xuICAtLWNhcmQtbXV0ZWQ6IGhzbCgwLCAwJSwgOTglKTtcbiAgLS1jYXJkLW11dGVkLWhzbDogMCwgMCUsIDk4JTtcbiAgLS1jYXJkLXRyYW5zcGFyZW50OiBoc2xhKDAsIDAlLCAxMDAlLCAwLjkxKTtcblxuICAtLWluZm86IGhzbCgyMDUsIDc0JSwgNTMlKTtcbiAgLS1pbmZvLWhzbDogMjA1LCA3NCUsIDUzJTtcbiAgLS1pbmZvLWRhcmtlcjogaHNsKDIwNSwgNzElLCA0MSUpO1xuICAtLWluZm8tZGFya2VyLWhzbDogMjA1LCA3MSUsIDQxJTtcbiAgLS1zdWNjZXNzOiBoc2woMTMxLCAzMSUsIDUyJSk7XG4gIC0tc3VjY2Vzcy1saWdodDogaHNsKDEzMSwgMTAwJSwgOTAlKTtcbiAgLS1zdWNjZXNzLWhzbDogMTMxLCAzMSUsIDUyJTtcbiAgLS1zdWNjZXNzLWRhcmtlcjogaHNsKDEzMCwgMzUlLCAzOSUpO1xuICAtLXN1Y2Nlc3MtZGFya2VyLWhzbDogMTMwLCAzNSUsIDM5JTtcbiAgLS13YXJuaW5nOiBoc2woNDcsIDg2JSwgNDclKTtcbiAgLS13YXJuaW5nLWhzbDogNDcsIDg2JSwgNDclO1xuICAtLWFsZXJ0OiBoc2woMiwgNTglLCA0OCUpO1xuICAtLWFsZXJ0LWRhcmtlcjogaHNsKDIsIDYzJSwgMzYlKTtcbiAgLS1hbGVydC1kYXJrZXItaHNsOiAyLCA2MyUsIDM2JTtcbiAgLS1hbGVydC1oc2w6IDIsIDU4JSwgNDglO1xuICAtLWdvbGQ6IGhzbCg1MSwgMTAwJSwgNDglKTtcbiAgLS1nb2xkLWRhcmtlcjogaHNsKDUxLCAxMDAlLCAzNiUpO1xuICAtLWdvbGQtZGFya2VyLWhzbDogNTEsIDEwMCUsIDM2JTtcbiAgLS1nb2xkLWhzbDogNTEsIDEwMCUsIDQ4JTtcblxuICAtLWJnOiBoc2woMCwgNSUsIDkzJSk7XG4gIC0tYmctaHNsOiAwLCA1JSwgOTMlO1xuICAtLWJnLW11dGVkOiBoc2woMCwgNCUsIDg5JSk7XG4gIC0tYmctbXV0ZWQtaHNsOiAwLCA0JSwgODklO1xuICAtLWJnLXdoaXRlOiBoc2woMCwgMCUsIDEwMCUpO1xuICAtLWJnLXdoaXRlLWhzbDogMCwgMCUsIDEwMCU7XG4gIC0tYmctYWN0aXZlOiBoc2xhKDAsIDAlLCAwJSwgMC4xKTtcblxuICAtLXVwcGVyLWdyYWRpZW50OiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsICNiMjU1YjQgNTguMzMlLCB2YXIoLS1vc3MpIDEwMCUpO1xuICAtLXVwcGVyLWdyYWRpZW50LW1vYmlsZTogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCAjYjI1NWI0IDEwMCUpO1xuXG4gIC0tYm9yZGVyLWdyYWRpZW50OiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIGhzbGEoMjc4LCAzMCUsIDQ4JSwgMSkgMCUsIHJnYigyNDEsIDQ4LCA0MSkgMTAwJSk7XG5cbiAgLS1kZXZpY2UtYWN0aXZlOiBoc2xhKDEzMSwgMzElLCA1MiUsIDEpO1xuICAtLWRldmljZS1pbmFjdGl2ZTogaHNsYSgwLCAzJSwgNDElLCAxKTtcbiAgLS1kZXZpY2UtaWRsZTogaHNsYSg0NywgODYlLCA0NyUsIDEpO1xuICAtLWRldmljZS1tb3Rpb246IGhzbGEoMiwgNTglLCA0OCUsIDEpO1xuXG4gIC0tbWFya2VyOiBoc2xhKDQ3LCA4NiUsIDQ3JSwgMSk7XG5cbiAgLS1saW5rOiB2YXIoLS1odWIpO1xuXG4gIC0tbWVkaWEtY29udHJvbHM6IGhzbGEoMCwgMCUsIDEwMCUsIDEpO1xuICAtLW1lZGlhLWNvbnRyb2xzLWJnOiBoc2xhKDAsIDAlLCAwJSwgMSk7XG4gIC0tbWVkaWEtY29udHJvbHMtYmctbGlnaHQ6IGhzbGEoMCwgMCUsIDAlLCAwLjcpO1xuICAtLW1lZGlhLWJhci1wcm9ncmVzczogaHNsYSgwLCAwJSwgMTAwJSwgMC41KTtcbiAgLS1tZWRpYS1iYXItaG92ZXI6IGhzbGEoMCwgMCUsIDEwMCUsIDAuOCk7XG4gIC0tbWVkaWEtYmFyLWRldGVjdGlvbjogaHNsYSgyNzgsIDMwJSwgNDglLCAxKTtcbiAgLS1tZWRpYS1iYXItZGV0ZWN0aW9uLWhpZ2hsaWdodDogaHNsYSg0NywgODYlLCA0NyUsIDEpO1xuXG4gIC8vIEdBTUUyUkVFTFxuICAuZ2FtZTJyZWVsIHtcbiAgICAtLWh1YjogaHNsKDQ5IDEwMCUgNTAlKTtcbiAgICAtLWh1Yi1oc2w6IDQ5IDEwMCUgNTAlO1xuICAgIC0taHViLWRhcmtlcjogaHNsKDQ5LCAxMDAlLCA0MCUpO1xuICAgIC0taHViLWRhcmtlci1oc2w6IDQ5LCAxMDAlLCA0MCU7XG4gICAgLS1vc3M6IGhzbCgyLCA0OCUsIDM5JSk7XG4gICAgLS1vc3MtaHNsOiAyLCA0OCUsIDM5JTtcbiAgICAtLW9zcy1kYXJrZXI6IGhzbCgyLCA1MiUsIDI1JSk7XG4gICAgLS1vc3MtZGFya2VyLWhzbDogMiwgNTIlLCAyNSU7XG5cbiAgICAtLXVwcGVyLWdyYWRpZW50OiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsIHZhcigtLWh1Yi1kYXJrZXIpIDEwMCUpO1xuICAgIC0tdXBwZXItZ3JhZGllbnQtbW9iaWxlOiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsIHZhcigtLWh1Yi1kYXJrZXIpIDEwMCUpO1xuICB9XG5cbiAgLndkYyB7XG4gICAgLS1odWI6IGhzbCgwIDAlIDUwJSk7XG4gICAgLS1odWItaHNsOiAwIDAlIDUwJTtcbiAgICAtLWh1Yi1kYXJrZXI6IGhzbCgwLCAwJSwgMCUpO1xuICAgIC0taHViLWRhcmtlci1oc2w6IDAsIDAlLCAwJTtcbiAgICAtLW9zczogaHNsKDIsIDQ4JSwgMzklKTtcbiAgICAtLW9zcy1oc2w6IDIsIDQ4JSwgMzklO1xuICAgIC0tb3NzLWRhcmtlcjogaHNsKDIsIDUyJSwgMjUlKTtcbiAgICAtLW9zcy1kYXJrZXItaHNsOiAyLCA1MiUsIDI1JTtcblxuICAgIC0tdXBwZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG4gICAgLS11cHBlci1ncmFkaWVudC1tb2JpbGU6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG4gIH1cblxuXG5cbiAgLy8gLS0tLS0tLS0tLSBVSSAtLS0tLS0tLS0tIC8vXG5cbiAgLS1yYWRpdXM6IDRweDtcblxuICAtLW1haW4tY29udGVudC1ndXR0ZXI6IDI0cHg7IC8vIG1hcmdpbnMgYmV0d2VlbiBtYWluIGNvbnRlbnQgYW5kIHNpZGViYXIvdmlld3BvcnRcbiAgQGluY2x1ZGUgYnJlYWsodCkge1xuICAgIC0tbWFpbi1jb250ZW50LWd1dHRlcjogMzZweDtcbiAgfVxuICBAaW5jbHVkZSBicmVhayh3KSB7XG4gICAgLS1tYWluLWNvbnRlbnQtZ3V0dGVyOiA0OHB4O1xuICB9XG5cbiAgLS1ncmlkLWNvbHVtbnM6IDFmcjtcblxufVxuXG4vLyA9PT09PT09PT09IERBUksgVEhFTUUgPT09PT09PT09PSAvL1xuXG5ib2R5LmRhcmstdGhlbWUge1xuICAtLXRleHQ6IGhzbCgwLCAwJSwgOTAlKTtcbiAgLS10ZXh0LWhzbDogMCwgMCUsIDkwJTtcbiAgLS10ZXh0LW11dGVkOiBoc2woMCwgMCUsIDcwJSk7XG4gIC0tdGV4dC1tdXRlZC1oc2w6IDAsIDAlLCA3MCU7XG4gIC0tdGV4dC1saWdodDogaHNsKDAsIDAlLCA1NSUpO1xuICAtLXRleHQtbGlnaHQtaHNsOiAwLCAwJSwgNTUlO1xuICAtLXRleHQtZGFya2VyOiBoc2woMCwgMCUsIDEwMCUpO1xuXG4gIC0tY2FyZDogaHNsKDAsIDAlLCAxOCUpO1xuICAtLWNhcmQtaHNsOiAwLCAwJSwgMTglO1xuICAtLWNhcmQtbXV0ZWQ6IGhzbCgwLCAwJSwgMTUlKTtcbiAgLS1jYXJkLW11dGVkLWhzbDogMCwgMCUsIDE1JTtcbiAgLS1jYXJkLXRyYW5zcGFyZW50OiBoc2xhKDAsIDAlLCAxOCUsIDAuOTEpO1xuXG4gIC0tYmc6IGhzbCgwLCAwJSwgMTAlKTtcbiAgLS1iZy1oc2w6IDAsIDAlLCAxMCU7XG4gIC0tYmctbXV0ZWQ6IGhzbCgwLCAwJSwgMjAlKTtcbiAgLS1iZy1tdXRlZC1oc2w6IDAsIDAlLCAyMCU7XG4gIC0tYmctd2hpdGU6IGhzbCgwLCAwJSwgMTUlKTtcbiAgLS1iZy13aGl0ZS1oc2w6IDAsIDAlLCAxNSU7XG4gIC0tYmctYWN0aXZlOiBoc2xhKDAsIDAlLCAxMDAlLCAwLjEpO1xuXG4gIC0tbGluazogaHNsKDAsIDAlLCAxMDAlKTtcbn1cblxuLy8gVGhlbWUgdHJhbnNpdGlvbiBmb3Igc21vb3RoIGRhcmsgbW9kZSBzd2l0Y2hpbmdcbmJvZHksIC5zaWRlYmFyLXBhbmVsLCAuYmxvY2ssIC5jYXJkLCBuYXYsIGhlYWRlciwgLm1hdC1jYXJkLCAubWF0LWRpYWxvZy1jb250YWluZXIge1xuICB0cmFuc2l0aW9uOiBiYWNrZ3JvdW5kLWNvbG9yIDAuM3MgZWFzZSwgY29sb3IgMC4zcyBlYXNlLCBib3JkZXItY29sb3IgMC4zcyBlYXNlO1xufVxuXG5cbi8vID09PT09PT09PT0gUExBQ0VIT0xERVJTID09PT09PT09PT0gLy9cbi8qXG4gIFVzYWdlOlxuICBAZXh0ZW5kICVib3gtc2hhZG93O1xuKi9cblxuJWNhcmQtaGVhZGVyLXNoYWRvdyB7XG4gIGJveC1zaGFkb3c6IDAgMXB4IDFweCByZ2JhKDAsIDAsIDAsIDAuMDcpO1xufVxuXG4lY2FyZC1mb290ZXItc2hhZG93IHtcbiAgYm94LXNoYWRvdzogMCAtMXB4IDFweCByZ2JhKDAsIDAsIDAsIDAuMDcpO1xufVxuXG4lYm94LXNoYWRvdyB7XG4gIGJveC1zaGFkb3c6IDBweCA0cHggNHB4IHJnYmEoMCwgMCwgMCwgMC4wMyk7XG59XG5cbiVib3gtc2hhZG93LWJpZ2dlciB7XG4gIGJveC1zaGFkb3c6IDBweCA0cHggMzRweCByZ2JhKDAsIDAsIDAsIDAuMDQpLCAwcHggM3B4IDRweCByZ2JhKDAsIDAsIDAsIDAuMSk7XG59XG5cbiVtb2RhbC1zaGFkb3cge1xuICBib3gtc2hhZG93OiAwcHggNHB4IDM0cHggcmdiYSgwLCAwLCAwLCAwLjI0KSwgMHB4IDNweCA0cHggcmdiYSgwLCAwLCAwLCAwLjIpO1xufVxuXG4ldGZ4IHtcbiAgdHJhbnNpdGlvbjogYWxsIDAuMXM7XG59XG5cbiV0ZXh0LWVsbGlwc2lzIHtcbiAgb3ZlcmZsb3c6IGhpZGRlbjtcbiAgdGV4dC1vdmVyZmxvdzogZWxsaXBzaXM7XG4gIHdoaXRlLXNwYWNlOiBub3dyYXA7XG59XG5cbi8vIE1peGluIGZvciBjb21tb24gZmxleCBzdHlsZXNcbkBtaXhpbiBmbGV4LXNwYWNlIHtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAganVzdGlmeS1jb250ZW50OiBzcGFjZS1iZXR3ZWVuO1xufVxuXG5AbWl4aW4gZmxleC1jZW50ZXIge1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbn1cblxuLy8gTWl4aW4gZm9yIGJ1dHRvbiBzdHlsZXNcbkBtaXhpbiBidXR0b24tc3R5bGVzKCRiZy1jb2xvciwgJGJvcmRlci1jb2xvcikge1xuICBwYWRkaW5nOiBzaXplKDAuMjUpIHNpemUoMSk7XG4gIGJveC1zaXppbmc6IGJvcmRlci1ib3g7XG4gIGJhY2tncm91bmQtY29sb3I6ICRiZy1jb2xvcjtcbiAgY29sb3I6IHZhcigtLWNhcmQpO1xuICBib3JkZXItcmFkaXVzOiB2YXIoLS1yYWRpdXMpO1xuICBib3JkZXItYm90dG9tOiAycHggc29saWQgJGJvcmRlci1jb2xvcjtcbiAgdHJhbnNpdGlvbjogYmFja2dyb3VuZC1jb2xvciAwLjNzO1xuICBjdXJzb3I6IHBvaW50ZXI7XG59XG5cbi8vIE1peGluIGZvciBpY29uIHN0eWxlc1xuQG1peGluIGljb24tc3R5bGVzIHtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG4gIGhlaWdodDogc2l6ZSgxKTtcbiAgd2lkdGg6IHNpemUoMSk7XG59XG5cbi8vIE1peGluIGZvciBob3ZlciBzdHlsZXNcbkBtaXhpbiBob3Zlci1zdHlsZXMoJGJnLWNvbG9yKSB7XG4gICY6aG92ZXIge1xuICAgIGJvcmRlcjogMDtcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiAkYmctY29sb3I7XG4gIH1cbn1cblxuQG1peGluIGVkaXQtYnV0dG9ue1xuICBjb2xvcjogdmFyKC0taHViKTtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG4gIFN2Z0ljb257XG4gICAgY3Vyc29yOiBwb2ludGVyO1xuICAgIGhlaWdodDogc2l6ZSgxLjI1KTtcbiAgICB3aWR0aDogc2l6ZSgxLjI1KTtcbiAgICAmOmhvdmVyLCAmLi0tYWN0aXZle1xuICAgICAgY29sb3I6IHZhcigtLWh1Yi1kYXJrZXIpO1xuICAgIH1cbiAgfVxufVxuIiwiLypcbiAgT3ZlcnJpZGUgU0FTUycgaGFuZGxpbmcgb2YgSFNMKGEpIGNvbG9yIGZ1bmN0aW9ucywgZG9uJ3QgdG91Y2ggaXQgYW5kIGxldCBDU1MgaGFuZGxlIGl0IGl0c2VsZi5cbiAgVGhpcyB3aWxsIGVuYWJsZSB0aGUgdHJpY2sgd2l0aCB2YXJpYWJsZSBhbHBoYSBjaGFubmVscyBmb3IgQ1NTIGNvbG9yIHZhcmlhYmxlcyAoc2VlIGJlbG93KS5cbiovXG4vKlxuICBGdW5jdGlvbiBmb3IgZGVmaW5pbmcgKG5vdCBvbmx5KSB2ZXJ0aWNhbCByaHl0aG0gYnkgbXVsdGlwbGllcyBvZiAxMnB4XG4gICAgRXhhbXBsZXM6XG4gICAgd2lkdGg6IHNpemUoMik7IChlcXVhbHMgdG8gXCJ3aWR0aDogMjRweDtcIilcbiAgICBsaW5lLWhlaWdodDogc2l6ZSgzKTsgKGVxdWFscyB0byBcImxpbmUtaGVpZ2h0OiAzNnB4O1wiKVxuKi9cbi8qXG4gIFJlc3BvbnNpdml0eSBtaXhpbiBmb3IgY3VzdG9tIG1pbi13aWR0aCBzdHlsZXNcbiAgICBFeGFtcGxlczpcbiAgICBAaW5jbHVkZSBicmVhay1mcm9tKDQ1MHB4KSB7IC4uLiB9XG4qL1xuLypcbiAgU2hhcmVkIGxvYWRpbmcgc2hpbW1lci5cbiAgS2VlcCBzaXplL3JhZGl1cy9iYWNrZ3JvdW5kLWNvbG9yIGluIGNvbXBvbmVudHMgc28gdGhleSBjYW4gb3ZlcnJpZGUgcGVyLXVzZS5cbiovXG46cm9vdCB7XG4gIC8qXG4gICAgVXNhZ2U6XG4gICAgLSByZWd1bGFyIGNvbG9yczogXCJjb2xvcjogdmFyKC0taHViKTtcIlxuICAgIC0gdHJhbnNwYXJlbnQgY29sb3JzOiBcImNvbG9yOiBoc2xhKHZhcigtLWh1Yi1oc2wpLCAwLjMpO1wiIChtaW5kIHRoZSBcIi1oc2xcIiBzdWZmaXggaW4gdmFyaWFibGUpXG4gICovXG4gIC0taHViOiAjODQ1NjlmO1xuICAtLWh1Yi1oc2w6IDI3OCwgMzAlLCA0OCU7XG4gIC0taHViLWRhcmtlcjogaHNsKDI3OCwgMzQlLCAzMSUpO1xuICAtLWh1Yi1kYXJrZXItaHNsOiAyNzgsIDM0JSwgMzElO1xuICAtLWh1Yi10cmFuc3BhcmVudDogaHNsYSgyNzgsIDMwJSwgNDglLCAwLjUpO1xuICAtLW9zczogaHNsKDIsIDQ4JSwgMzklKTtcbiAgLS1vc3MtaHNsOiAyLCA0OCUsIDM5JTtcbiAgLS1vc3MtZGFya2VyOiBoc2woMiwgNTIlLCAyNSUpO1xuICAtLW9zcy1kYXJrZXItaHNsOiAyLCA1MiUsIDI1JTtcbiAgLS1lbnRlcnByaXNlOiBoc2woMTYyLCAyNCUsIDM4JSk7XG4gIC0tZW50ZXJwcmlzZS1oc2w6IDE2MiwgMjQlLCAzOCU7XG4gIC0tZW50ZXJwcmlzZS1kYXJrZXI6IGhzbCgxNjIsIDI2JSwgMjYlKTtcbiAgLS1lbnRlcnByaXNlLWRhcmtlci1oc2w6IDE2MiwgMjYlLCAyNiU7XG4gIC0tdmF1bHQ6IGhzbCgyMjksIDI1JSwgNDUlKTtcbiAgLS12YXVsdC1oc2w6IDIyOSwgMjUlLCA0NSU7XG4gIC0tdmF1bHQtZGFya2VyOiBoc2woMjMwLCAyOCUsIDMxJSk7XG4gIC0tdmF1bHQtZGFya2VyLWhzbDogMjMwLCAyOCUsIDMxJTtcbiAgLS1zZWNvbmRhcnk6IGhzbCgwLCAzJSwgNDElKTtcbiAgLS1zZWNvbmRhcnktaHNsOiAwLCAzJSwgNDElO1xuICAtLXNlY29uZGFyeS1kYXJrZXI6IGhzbCgwLCAzJSwgNDglKTtcbiAgLS1zZWNvbmRhcnktZGFya2VyLWhzbDogMCwgMyUsIDQ4JTtcbiAgLS10ZXh0OiBoc2woMCwgMyUsIDE1JSk7XG4gIC0tdGV4dC1oc2w6IDAsIDMlLCAxNSU7XG4gIC0tdGV4dC1tdXRlZDogaHNsKDAsIDMlLCA0MSUpO1xuICAtLXRleHQtbXV0ZWQtaHNsOiAwLCAzJSwgNDElO1xuICAtLXRleHQtbGlnaHQ6IGhzbCgwLCA1JSwgNjMlKTtcbiAgLS10ZXh0LWxpZ2h0LWhzbDogMCwgNSUsIDYzJTtcbiAgLS10ZXh0LWRhcmtlcjogaHNsKDAsIDMlLCAwJSk7XG4gIC0tY2FyZDogaHNsKDAsIDAlLCAxMDAlKTtcbiAgLS1jYXJkLWhzbDogMCwgMCUsIDEwMCU7XG4gIC0tY2FyZC1tdXRlZDogaHNsKDAsIDAlLCA5OCUpO1xuICAtLWNhcmQtbXV0ZWQtaHNsOiAwLCAwJSwgOTglO1xuICAtLWNhcmQtdHJhbnNwYXJlbnQ6IGhzbGEoMCwgMCUsIDEwMCUsIDAuOTEpO1xuICAtLWluZm86IGhzbCgyMDUsIDc0JSwgNTMlKTtcbiAgLS1pbmZvLWhzbDogMjA1LCA3NCUsIDUzJTtcbiAgLS1pbmZvLWRhcmtlcjogaHNsKDIwNSwgNzElLCA0MSUpO1xuICAtLWluZm8tZGFya2VyLWhzbDogMjA1LCA3MSUsIDQxJTtcbiAgLS1zdWNjZXNzOiBoc2woMTMxLCAzMSUsIDUyJSk7XG4gIC0tc3VjY2Vzcy1saWdodDogaHNsKDEzMSwgMTAwJSwgOTAlKTtcbiAgLS1zdWNjZXNzLWhzbDogMTMxLCAzMSUsIDUyJTtcbiAgLS1zdWNjZXNzLWRhcmtlcjogaHNsKDEzMCwgMzUlLCAzOSUpO1xuICAtLXN1Y2Nlc3MtZGFya2VyLWhzbDogMTMwLCAzNSUsIDM5JTtcbiAgLS13YXJuaW5nOiBoc2woNDcsIDg2JSwgNDclKTtcbiAgLS13YXJuaW5nLWhzbDogNDcsIDg2JSwgNDclO1xuICAtLWFsZXJ0OiBoc2woMiwgNTglLCA0OCUpO1xuICAtLWFsZXJ0LWRhcmtlcjogaHNsKDIsIDYzJSwgMzYlKTtcbiAgLS1hbGVydC1kYXJrZXItaHNsOiAyLCA2MyUsIDM2JTtcbiAgLS1hbGVydC1oc2w6IDIsIDU4JSwgNDglO1xuICAtLWdvbGQ6IGhzbCg1MSwgMTAwJSwgNDglKTtcbiAgLS1nb2xkLWRhcmtlcjogaHNsKDUxLCAxMDAlLCAzNiUpO1xuICAtLWdvbGQtZGFya2VyLWhzbDogNTEsIDEwMCUsIDM2JTtcbiAgLS1nb2xkLWhzbDogNTEsIDEwMCUsIDQ4JTtcbiAgLS1iZzogaHNsKDAsIDUlLCA5MyUpO1xuICAtLWJnLWhzbDogMCwgNSUsIDkzJTtcbiAgLS1iZy1tdXRlZDogaHNsKDAsIDQlLCA4OSUpO1xuICAtLWJnLW11dGVkLWhzbDogMCwgNCUsIDg5JTtcbiAgLS1iZy13aGl0ZTogaHNsKDAsIDAlLCAxMDAlKTtcbiAgLS1iZy13aGl0ZS1oc2w6IDAsIDAlLCAxMDAlO1xuICAtLWJnLWFjdGl2ZTogaHNsYSgwLCAwJSwgMCUsIDAuMSk7XG4gIC0tdXBwZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgI2IyNTViNCA1OC4zMyUsIHZhcigtLW9zcykgMTAwJSk7XG4gIC0tdXBwZXItZ3JhZGllbnQtbW9iaWxlOiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsICNiMjU1YjQgMTAwJSk7XG4gIC0tYm9yZGVyLWdyYWRpZW50OiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIGhzbGEoMjc4LCAzMCUsIDQ4JSwgMSkgMCUsIHJnYigyNDEsIDQ4LCA0MSkgMTAwJSk7XG4gIC0tZGV2aWNlLWFjdGl2ZTogaHNsYSgxMzEsIDMxJSwgNTIlLCAxKTtcbiAgLS1kZXZpY2UtaW5hY3RpdmU6IGhzbGEoMCwgMyUsIDQxJSwgMSk7XG4gIC0tZGV2aWNlLWlkbGU6IGhzbGEoNDcsIDg2JSwgNDclLCAxKTtcbiAgLS1kZXZpY2UtbW90aW9uOiBoc2xhKDIsIDU4JSwgNDglLCAxKTtcbiAgLS1tYXJrZXI6IGhzbGEoNDcsIDg2JSwgNDclLCAxKTtcbiAgLS1saW5rOiB2YXIoLS1odWIpO1xuICAtLW1lZGlhLWNvbnRyb2xzOiBoc2xhKDAsIDAlLCAxMDAlLCAxKTtcbiAgLS1tZWRpYS1jb250cm9scy1iZzogaHNsYSgwLCAwJSwgMCUsIDEpO1xuICAtLW1lZGlhLWNvbnRyb2xzLWJnLWxpZ2h0OiBoc2xhKDAsIDAlLCAwJSwgMC43KTtcbiAgLS1tZWRpYS1iYXItcHJvZ3Jlc3M6IGhzbGEoMCwgMCUsIDEwMCUsIDAuNSk7XG4gIC0tbWVkaWEtYmFyLWhvdmVyOiBoc2xhKDAsIDAlLCAxMDAlLCAwLjgpO1xuICAtLW1lZGlhLWJhci1kZXRlY3Rpb246IGhzbGEoMjc4LCAzMCUsIDQ4JSwgMSk7XG4gIC0tbWVkaWEtYmFyLWRldGVjdGlvbi1oaWdobGlnaHQ6IGhzbGEoNDcsIDg2JSwgNDclLCAxKTtcbiAgLS1yYWRpdXM6IDRweDtcbiAgLS1tYWluLWNvbnRlbnQtZ3V0dGVyOiAyNHB4O1xuICAtLWdyaWQtY29sdW1uczogMWZyO1xufVxuOnJvb3QgLmdhbWUycmVlbCB7XG4gIC0taHViOiBoc2woNDkgMTAwJSA1MCUpO1xuICAtLWh1Yi1oc2w6IDQ5IDEwMCUgNTAlO1xuICAtLWh1Yi1kYXJrZXI6IGhzbCg0OSwgMTAwJSwgNDAlKTtcbiAgLS1odWItZGFya2VyLWhzbDogNDksIDEwMCUsIDQwJTtcbiAgLS1vc3M6IGhzbCgyLCA0OCUsIDM5JSk7XG4gIC0tb3NzLWhzbDogMiwgNDglLCAzOSU7XG4gIC0tb3NzLWRhcmtlcjogaHNsKDIsIDUyJSwgMjUlKTtcbiAgLS1vc3MtZGFya2VyLWhzbDogMiwgNTIlLCAyNSU7XG4gIC0tdXBwZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG4gIC0tdXBwZXItZ3JhZGllbnQtbW9iaWxlOiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsIHZhcigtLWh1Yi1kYXJrZXIpIDEwMCUpO1xufVxuOnJvb3QgLndkYyB7XG4gIC0taHViOiBoc2woMCAwJSA1MCUpO1xuICAtLWh1Yi1oc2w6IDAgMCUgNTAlO1xuICAtLWh1Yi1kYXJrZXI6IGhzbCgwLCAwJSwgMCUpO1xuICAtLWh1Yi1kYXJrZXItaHNsOiAwLCAwJSwgMCU7XG4gIC0tb3NzOiBoc2woMiwgNDglLCAzOSUpO1xuICAtLW9zcy1oc2w6IDIsIDQ4JSwgMzklO1xuICAtLW9zcy1kYXJrZXI6IGhzbCgyLCA1MiUsIDI1JSk7XG4gIC0tb3NzLWRhcmtlci1oc2w6IDIsIDUyJSwgMjUlO1xuICAtLXVwcGVyLWdyYWRpZW50OiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsIHZhcigtLWh1Yi1kYXJrZXIpIDEwMCUpO1xuICAtLXVwcGVyLWdyYWRpZW50LW1vYmlsZTogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCB2YXIoLS1odWItZGFya2VyKSAxMDAlKTtcbn1cbkBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogNzY5cHgpIHtcbiAgOnJvb3Qge1xuICAgIC0tbWFpbi1jb250ZW50LWd1dHRlcjogMzZweDtcbiAgfVxufVxuQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAxMjE2cHgpIHtcbiAgOnJvb3Qge1xuICAgIC0tbWFpbi1jb250ZW50LWd1dHRlcjogNDhweDtcbiAgfVxufVxuXG5ib2R5LmRhcmstdGhlbWUge1xuICAtLXRleHQ6IGhzbCgwLCAwJSwgOTAlKTtcbiAgLS10ZXh0LWhzbDogMCwgMCUsIDkwJTtcbiAgLS10ZXh0LW11dGVkOiBoc2woMCwgMCUsIDcwJSk7XG4gIC0tdGV4dC1tdXRlZC1oc2w6IDAsIDAlLCA3MCU7XG4gIC0tdGV4dC1saWdodDogaHNsKDAsIDAlLCA1NSUpO1xuICAtLXRleHQtbGlnaHQtaHNsOiAwLCAwJSwgNTUlO1xuICAtLXRleHQtZGFya2VyOiBoc2woMCwgMCUsIDEwMCUpO1xuICAtLWNhcmQ6IGhzbCgwLCAwJSwgMTglKTtcbiAgLS1jYXJkLWhzbDogMCwgMCUsIDE4JTtcbiAgLS1jYXJkLW11dGVkOiBoc2woMCwgMCUsIDE1JSk7XG4gIC0tY2FyZC1tdXRlZC1oc2w6IDAsIDAlLCAxNSU7XG4gIC0tY2FyZC10cmFuc3BhcmVudDogaHNsYSgwLCAwJSwgMTglLCAwLjkxKTtcbiAgLS1iZzogaHNsKDAsIDAlLCAxMCUpO1xuICAtLWJnLWhzbDogMCwgMCUsIDEwJTtcbiAgLS1iZy1tdXRlZDogaHNsKDAsIDAlLCAyMCUpO1xuICAtLWJnLW11dGVkLWhzbDogMCwgMCUsIDIwJTtcbiAgLS1iZy13aGl0ZTogaHNsKDAsIDAlLCAxNSUpO1xuICAtLWJnLXdoaXRlLWhzbDogMCwgMCUsIDE1JTtcbiAgLS1iZy1hY3RpdmU6IGhzbGEoMCwgMCUsIDEwMCUsIDAuMSk7XG4gIC0tbGluazogaHNsKDAsIDAlLCAxMDAlKTtcbn1cblxuYm9keSwgLnNpZGViYXItcGFuZWwsIC5ibG9jaywgLmNhcmQsIG5hdiwgaGVhZGVyLCAubWF0LWNhcmQsIC5tYXQtZGlhbG9nLWNvbnRhaW5lciB7XG4gIHRyYW5zaXRpb246IGJhY2tncm91bmQtY29sb3IgMC4zcyBlYXNlLCBjb2xvciAwLjNzIGVhc2UsIGJvcmRlci1jb2xvciAwLjNzIGVhc2U7XG59XG5cbi8qXG4gIFVzYWdlOlxuICBAZXh0ZW5kICVib3gtc2hhZG93O1xuKi8iXX0= */");

/***/ }),

/***/ "./src/app/home/roles/roles.component.ts":
/*!***********************************************!*\
  !*** ./src/app/home/roles/roles.component.ts ***!
  \***********************************************/
/*! exports provided: RolesComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "RolesComponent", function() { return RolesComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/forms */ "./node_modules/@angular/forms/fesm5/forms.js");
/* harmony import */ var _angular_material_dialog__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/material/dialog */ "./node_modules/@angular/material/esm5/dialog.es5.js");
/* harmony import */ var _ngrx_store__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ngrx/store */ "./node_modules/@ngrx/store/fesm5/store.js");
/* harmony import */ var _store__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./store */ "./src/app/home/roles/store/index.ts");
/* harmony import */ var _store_actions__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./store/actions */ "./src/app/home/roles/store/actions.ts");
/* harmony import */ var _environments_environment__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../../environments/environment */ "./src/environments/environment.ts");
/* harmony import */ var _blocks_roleinformation_roleinformation_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./blocks/roleinformation/roleinformation.component */ "./src/app/home/roles/blocks/roleinformation/roleinformation.component.ts");
/* harmony import */ var _sites_store__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../sites/store */ "./src/app/home/sites/store/index.ts");
/* harmony import */ var _groups_store__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../groups/store */ "./src/app/home/groups/store/index.ts");
/* harmony import */ var _devices_store__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../devices/store */ "./src/app/home/devices/store/index.ts");
/* harmony import */ var _login_store__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../login/store */ "./src/app/login/store/index.ts");














var RolesComponent = /** @class */ (function () {
    function RolesComponent(store, dialog, fb) {
        this.store = store;
        this.dialog = dialog;
        this.fb = fb;
        this.roles$ = this.store.select(_store__WEBPACK_IMPORTED_MODULE_5__["getRoles"]);
        this.rolesError$ = this.store.select(_store__WEBPACK_IMPORTED_MODULE_5__["getError"]);
        this.showRoleExistsError = false;
        this.showUsernameExistsError = false;
        this.deleteRole = false;
        this.addRole = false;
        this.mode = "add";
        this.selectedSorting = "";
        this.sortOptions = [];
        this.sites$ = this.store.select(_sites_store__WEBPACK_IMPORTED_MODULE_9__["getSites"]);
        this.sitesPickerItems = [];
        this.groups$ = this.store.select(_groups_store__WEBPACK_IMPORTED_MODULE_10__["getGroups"]);
        this.groupsPickerItems = [];
        this.allPagePickerItems = [
            {
                text: 'Dashboard',
                icon: 'dashboard',
                value: 'dashboard'
            },
            {
                text: 'Latest events',
                icon: 'latest-events',
                value: 'latest-events'
            },
            {
                text: 'Live view',
                icon: 'live-stream',
                value: 'live-view'
            },
            {
                text: 'Videowall',
                icon: 'videowall',
                value: 'videowall'
            },
            {
                text: 'Recordings',
                icon: 'media',
                value: 'recordings'
            },
            {
                text: 'Day overview',
                icon: 'calendar',
                value: 'day-overview'
            },
            {
                text: 'Analytics',
                icon: 'chart-bars',
                value: 'analytics'
            },
            {
                text: 'Watchlist',
                icon: 'newspaper',
                value: 'watchlist'
            },
            {
                text: 'Cases',
                icon: 'tasks',
                value: 'tasks'
            },
            {
                text: 'Alerts',
                icon: 'alerts',
                value: 'alerts'
            },
            {
                text: 'Channels',
                icon: 'channels',
                value: 'channels',
                visibleForUserRoles: ['owner']
            },
            {
                text: 'Cameras',
                icon: 'camera',
                value: 'cameras'
            },
            {
                text: 'Inputs & outputs',
                icon: 'io',
                value: 'ios'
            },
            {
                text: 'Sites',
                icon: 'sites',
                value: 'sites'
            },
            {
                text: _environments_environment__WEBPACK_IMPORTED_MODULE_7__["kerberosConfig"].floorPlanName,
                icon: 'floor-plan',
                value: 'floor-plans',
                subItemOf: 'sites'
            },
            {
                text: 'Groups',
                icon: 'group',
                value: 'groups'
            },
            {
                text: 'Accounts',
                icon: 'accounts',
                value: 'accounts'
            },
            {
                text: 'Roles',
                icon: 'role',
                value: 'roles',
                // Optional visibility guard. If omitted, item is visible to all user roles.
                visibleForUserRoles: ['owner']
            },
            {
                text: 'Settings',
                icon: 'settings',
                value: 'settings'
            },
            {
                text: 'Plan & integrations',
                icon: 'subscription',
                value: 'plans-integrations',
                visibleForUserRoles: ['owner']
            },
        ];
        this.pagePickerItems = [];
        this.user$ = this.store.select(_login_store__WEBPACK_IMPORTED_MODULE_12__["getUser"]);
        this.cameras$ = this.store.select(_devices_store__WEBPACK_IMPORTED_MODULE_11__["getCameras"]);
        this.camerasPickerItems = [];
        this.searchValue = "";
        this.rolesFilteredBySearch = [];
        this.genericRolesFilteredBySearch = [];
        this.genericRoles = [
            {
                id: "1",
                roleName: "guest",
                role: "none",
                pages: ["dashboard", "latest-events", "live-view", "recordings", "day-overview",
                    "analytics", "watchlist", "tasks",
                    "ios", "cameras", "sites", "floor-plans", "groups"],
                isActive: 1,
                readonly: true,
            },
            {
                id: "2",
                roleName: "editor",
                role: "none",
                pages: ["dashboard", "latest-events", "live-view", "recordings", "day-overview",
                    "analytics", "watchlist", "tasks",
                    "ios", "cameras", "sites", "floor-plans", "groups"],
                isActive: 1,
                readonly: true,
            },
            {
                id: "3",
                roleName: "admin",
                role: "none",
                pages: ["dashboard", "latest-events", "live-view", "recordings", "day-overview",
                    "analytics", "watchlist", "tasks", "alerts", "ios", "cameras",
                    "sites", "floor-plans", "groups", "accounts", "roles"],
                isActive: 1,
                readonly: true,
            }
        ];
        this.isDemo = _environments_environment__WEBPACK_IMPORTED_MODULE_7__["environment"].demo;
    }
    RolesComponent.prototype.ngOnInit = function () {
        var _this = this;
        this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_6__["RequestRoles"]());
        this.sortOptions = [{
                text: "Name",
                value: "name",
                icon: "sort",
            }, {
                text: "Role",
                value: "role",
                icon: "sort",
            }];
        this.rolesSubscription = this.roles$.subscribe(function (roles) {
            _this.roles = roles;
            _this.rolesFilteredBySearch = _this.roles.filter(function (x) {
                return !_this.searchValue || _this.searchValue === "" || x.roleName.includes(_this.searchValue) || x.roleName.toLowerCase().includes(_this.searchValue.toLowerCase());
            }).sort(_this.compareUsername);
            _this.genericRolesFilteredBySearch = _this.genericRoles.filter(function (x) {
                return !_this.searchValue || _this.searchValue === "" || x.roleName.includes(_this.searchValue) || x.roleName.toLowerCase().includes(_this.searchValue.toLowerCase());
            }).sort(_this.compareUsername);
        });
        this.sitesSubscription = this.sites$.subscribe(function (sites) {
            _this.sites = sites;
            _this.sitesPickerItems = _this.sites.map(function (s) {
                return {
                    text: s.name,
                    value: s.id,
                    devices: s.devices ? s.devices : [],
                    groups: s.groups ? s.groups : [],
                };
            });
        });
        this.userSubscription = this.user$.subscribe(function (user) {
            _this.user = user;
            _this.updatePagePickerItemsForUserRole();
        });
        this.groupsSubscription = this.groups$.subscribe(function (groups) {
            _this.groups = groups;
            _this.groupsPickerItems = _this.groups.map(function (g) {
                return {
                    text: g.name,
                    value: g.id,
                    devices: g.devices ? g.devices : [],
                    sites: g.sites ? g.sites : [],
                };
            });
        });
        this.camerasSubscription = this.cameras$.subscribe(function (cameras) {
            _this.cameras = cameras;
            _this.camerasPickerItems = _this.cameras.map(function (c) {
                return {
                    text: c.name,
                    value: c.key
                };
            });
        });
        this.rolesErrorSubscription = this.rolesError$.subscribe(function (error) {
            _this.showRoleExistsError = false;
            _this.showUsernameExistsError = false;
            if (error === "user-exists") {
                _this.showRoleExistsError = true;
            }
            else if (error === "username-exists") {
                _this.showUsernameExistsError = true;
            }
        });
        this.openAddRole = this.openAddRole.bind(this);
        this.openAddEditRole = this.openAddEditRole.bind(this);
        this.closeAddEditRole = this.closeAddEditRole.bind(this);
        this.openDeleteRole = this.openDeleteRole.bind(this);
        this.closeDeleteRole = this.closeDeleteRole.bind(this);
        this.searching = this.searching.bind(this);
        this.onChangeSort = this.onChangeSort.bind(this);
        this.closeAllModals = this.closeAllModals.bind(this);
        this.addUpdateRole = this.addUpdateRole.bind(this);
        this.updatePagePickerItemsForUserRole();
    };
    RolesComponent.prototype.updatePagePickerItemsForUserRole = function () {
        var userRole = this.user && this.user.role ? String(this.user.role) : "";
        if (!userRole) {
            this.pagePickerItems = this.allPagePickerItems.slice();
            return;
        }
        this.pagePickerItems = this.allPagePickerItems.filter(function (item) {
            var visibleForUserRoles = item && item.visibleForUserRoles;
            if (!Array.isArray(visibleForUserRoles) || visibleForUserRoles.length === 0) {
                return true;
            }
            return visibleForUserRoles.includes(userRole);
        });
    };
    RolesComponent.prototype.addUpdateRole = function () {
        if (this.rolesInformationChild.addUpdateRole()) {
            this.closeAddEditRole();
        }
    };
    RolesComponent.prototype.compareUsername = function (a, b) {
        if (a.username < b.username) {
            return -1;
        }
        if (a.username > b.username) {
            return 1;
        }
        return 0;
    };
    RolesComponent.prototype.compareRole = function (a, b) {
        if (a.role < b.role) {
            return -1;
        }
        if (a.role > b.role) {
            return 1;
        }
        return 0;
    };
    RolesComponent.prototype.onChangeSort = function (sort) {
        this.selectedSorting = sort;
        this.sortList();
    };
    RolesComponent.prototype.sortList = function () {
        if (this.selectedSorting === 'username') {
            this.rolesFilteredBySearch = this.rolesFilteredBySearch.sort(this.compareUsername);
        }
        if (this.selectedSorting === 'role') {
            this.rolesFilteredBySearch = this.rolesFilteredBySearch.sort(this.compareRole);
        }
    };
    RolesComponent.prototype.openAddRole = function () {
        this.role = null;
        this.openAddEditRole("add", '', null);
    };
    RolesComponent.prototype.openAddEditRole = function (mode, roleId, role) {
        this.addRole = true;
        this.mode = mode;
        if (roleId) {
            this.roleId = roleId;
            this.role = role;
        }
        else {
            this.role = null;
        }
    };
    RolesComponent.prototype.closeAddEditRole = function () {
        if (this.rolesInformationChild) {
            this.rolesInformationChild.resetUnsavedChanges();
        }
        this.addRole = false;
    };
    RolesComponent.prototype.openDeleteRole = function (roleId, role) {
        this.deleteRole = true;
        if (roleId) {
            this.roleId = roleId;
            this.role = role;
        }
    };
    RolesComponent.prototype.closeDeleteRole = function () {
        this.deleteRole = false;
    };
    RolesComponent.prototype.hasPendingRoleChanges = function () {
        return !!(this.rolesInformationChild && this.rolesInformationChild.hasUnsavedChanges());
    };
    RolesComponent.prototype.activateAccount = function (role) {
        if (!this.isDemo) {
            this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_6__["EditRole"](role.id, { isActive: 1 }));
        }
    };
    RolesComponent.prototype.deactivateAccount = function (role) {
        if (!this.isDemo) {
            this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_6__["EditRole"](role.id, { isActive: 0 }));
        }
    };
    RolesComponent.prototype.doDeleteRole = function () {
        if (this.isDemo) {
            return;
        }
        if (this.role) {
            this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_6__["DeleteRole"](this.role.id));
            this.deleteRole = false;
        }
    };
    RolesComponent.prototype.showDeleteAccount = function (role) {
        this.role = role;
        this.deleteRole = true;
    };
    RolesComponent.prototype.searching = function (value) {
        var _this = this;
        this.searchValue = value;
        this.rolesFilteredBySearch = this.roles.filter(function (x) {
            return !_this.searchValue || _this.searchValue === "" || x.roleName.includes(_this.searchValue) || x.roleName.toLowerCase().includes(_this.searchValue.toLowerCase());
        });
        this.genericRolesFilteredBySearch = this.genericRoles.filter(function (x) {
            return !_this.searchValue || _this.searchValue === "" || x.roleName.includes(_this.searchValue) || x.roleName.toLowerCase().includes(_this.searchValue.toLowerCase());
        }).sort(this.compareUsername);
    };
    RolesComponent.prototype.UCfirst = function (string) {
        if (string && string !== "") {
            return string.charAt(0).toUpperCase() + string.slice(1);
        }
        return "";
    };
    RolesComponent.prototype.ngOnDestroy = function () {
        this.rolesSubscription.unsubscribe();
        this.rolesErrorSubscription.unsubscribe();
        this.sitesSubscription.unsubscribe();
        this.groupsSubscription.unsubscribe();
        this.camerasSubscription.unsubscribe();
        this.userSubscription.unsubscribe();
    };
    RolesComponent.prototype.closeAllModals = function () {
        this.closeAddEditRole();
        this.closeDeleteRole();
    };
    RolesComponent.ctorParameters = function () { return [
        { type: _ngrx_store__WEBPACK_IMPORTED_MODULE_4__["Store"] },
        { type: _angular_material_dialog__WEBPACK_IMPORTED_MODULE_3__["MatDialog"] },
        { type: _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormBuilder"] }
    ]; };
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ViewChild"])('rolesInformationChild', { static: true }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", _blocks_roleinformation_roleinformation_component__WEBPACK_IMPORTED_MODULE_8__["RoleInformation"])
    ], RolesComponent.prototype, "rolesInformationChild", void 0);
    RolesComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
            template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! raw-loader!./roles.component.html */ "./node_modules/raw-loader/dist/cjs.js!./src/app/home/roles/roles.component.html")).default,
            styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! ./roles.component.scss */ "./src/app/home/roles/roles.component.scss")).default]
        }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:paramtypes", [_ngrx_store__WEBPACK_IMPORTED_MODULE_4__["Store"],
            _angular_material_dialog__WEBPACK_IMPORTED_MODULE_3__["MatDialog"],
            _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormBuilder"]])
    ], RolesComponent);
    return RolesComponent;
}());



/***/ }),

/***/ "./src/app/home/roles/roles.module.ts":
/*!********************************************!*\
  !*** ./src/app/home/roles/roles.module.ts ***!
  \********************************************/
/*! exports provided: RolesModule */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "RolesModule", function() { return RolesModule; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common */ "./node_modules/@angular/common/fesm5/common.js");
/* harmony import */ var _angular_material_card__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/material/card */ "./node_modules/@angular/material/esm5/card.es5.js");
/* harmony import */ var _angular_material_checkbox__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/material/checkbox */ "./node_modules/@angular/material/esm5/checkbox.es5.js");
/* harmony import */ var _angular_material_dialog__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/material/dialog */ "./node_modules/@angular/material/esm5/dialog.es5.js");
/* harmony import */ var _angular_material_form_field__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/material/form-field */ "./node_modules/@angular/material/esm5/form-field.es5.js");
/* harmony import */ var _angular_material_icon__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/material/icon */ "./node_modules/@angular/material/esm5/icon.es5.js");
/* harmony import */ var _angular_material_input__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/material/input */ "./node_modules/@angular/material/esm5/input.es5.js");
/* harmony import */ var _angular_material_paginator__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/material/paginator */ "./node_modules/@angular/material/esm5/paginator.es5.js");
/* harmony import */ var _angular_material_select__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/material/select */ "./node_modules/@angular/material/esm5/select.es5.js");
/* harmony import */ var _angular_material_table__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/material/table */ "./node_modules/@angular/material/esm5/table.es5.js");
/* harmony import */ var _angular_material_tabs__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @angular/material/tabs */ "./node_modules/@angular/material/esm5/tabs.es5.js");
/* harmony import */ var _angular_material_tooltip__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @angular/material/tooltip */ "./node_modules/@angular/material/esm5/tooltip.es5.js");
/* harmony import */ var _roles_routes__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./roles.routes */ "./src/app/home/roles/roles.routes.ts");
/* harmony import */ var _shared_pipes_pipe_module__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../shared/pipes/pipe.module */ "./src/app/shared/pipes/pipe.module.ts");
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @angular/forms */ "./node_modules/@angular/forms/fesm5/forms.js");
/* harmony import */ var _shared_widgets_widget_module__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../shared/widgets/widget.module */ "./src/app/shared/widgets/widget.module.ts");


















var RolesModule = /** @class */ (function () {
    function RolesModule() {
    }
    RolesModule = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"])({
            imports: [
                _roles_routes__WEBPACK_IMPORTED_MODULE_14__["RolesRoutes"].getAppRoutes(),
                _angular_forms__WEBPACK_IMPORTED_MODULE_16__["FormsModule"],
                _angular_common__WEBPACK_IMPORTED_MODULE_2__["CommonModule"],
                _shared_pipes_pipe_module__WEBPACK_IMPORTED_MODULE_15__["PipeModule"],
                _angular_material_form_field__WEBPACK_IMPORTED_MODULE_6__["MatFormFieldModule"],
                _angular_material_tooltip__WEBPACK_IMPORTED_MODULE_13__["MatTooltipModule"],
                _angular_material_input__WEBPACK_IMPORTED_MODULE_8__["MatInputModule"],
                _angular_material_dialog__WEBPACK_IMPORTED_MODULE_5__["MatDialogModule"],
                _angular_material_icon__WEBPACK_IMPORTED_MODULE_7__["MatIconModule"],
                _angular_material_table__WEBPACK_IMPORTED_MODULE_11__["MatTableModule"],
                _angular_material_card__WEBPACK_IMPORTED_MODULE_3__["MatCardModule"],
                _angular_material_select__WEBPACK_IMPORTED_MODULE_10__["MatSelectModule"],
                _angular_material_checkbox__WEBPACK_IMPORTED_MODULE_4__["MatCheckboxModule"],
                _angular_material_tabs__WEBPACK_IMPORTED_MODULE_12__["MatTabsModule"],
                _angular_material_paginator__WEBPACK_IMPORTED_MODULE_9__["MatPaginatorModule"],
                _angular_forms__WEBPACK_IMPORTED_MODULE_16__["FormsModule"],
                _angular_forms__WEBPACK_IMPORTED_MODULE_16__["ReactiveFormsModule"],
                _shared_widgets_widget_module__WEBPACK_IMPORTED_MODULE_17__["WidgetModule"],
            ],
            entryComponents: _roles_routes__WEBPACK_IMPORTED_MODULE_14__["RolesRoutes"].getEntryComponents(),
            declarations: _roles_routes__WEBPACK_IMPORTED_MODULE_14__["RolesRoutes"].getDeclarations()
        })
    ], RolesModule);
    return RolesModule;
}());



/***/ }),

/***/ "./src/app/home/roles/roles.routes.ts":
/*!********************************************!*\
  !*** ./src/app/home/roles/roles.routes.ts ***!
  \********************************************/
/*! exports provided: RolesRoutes */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "RolesRoutes", function() { return RolesRoutes; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/router */ "./node_modules/@angular/router/fesm5/router.js");
/* harmony import */ var _roles_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./roles.component */ "./src/app/home/roles/roles.component.ts");
/* harmony import */ var _blocks_roleinformation_roleinformation_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./blocks/roleinformation/roleinformation.component */ "./src/app/home/roles/blocks/roleinformation/roleinformation.component.ts");
/* harmony import */ var _blocks_pageassignment_pageassignment_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./blocks/pageassignment/pageassignment.component */ "./src/app/home/roles/blocks/pageassignment/pageassignment.component.ts");





var RolesRoutes = /** @class */ (function () {
    function RolesRoutes() {
    }
    RolesRoutes.getEntryComponents = function () {
        return [];
    };
    RolesRoutes.getDeclarations = function () {
        return [
            _roles_component__WEBPACK_IMPORTED_MODULE_2__["RolesComponent"],
            _blocks_pageassignment_pageassignment_component__WEBPACK_IMPORTED_MODULE_4__["PageAssignment"],
            _blocks_roleinformation_roleinformation_component__WEBPACK_IMPORTED_MODULE_3__["RoleInformation"]
        ];
    };
    RolesRoutes.getAppRoutes = function () {
        return _angular_router__WEBPACK_IMPORTED_MODULE_1__["RouterModule"].forChild([
            {
                path: '',
                component: _roles_component__WEBPACK_IMPORTED_MODULE_2__["RolesComponent"]
            },
        ]);
    };
    return RolesRoutes;
}());

;


/***/ })

}]);
//# sourceMappingURL=roles-roles-module.js.map