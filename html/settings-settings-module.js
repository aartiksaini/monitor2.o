(window["webpackJsonp"] = window["webpackJsonp"] || []).push([["settings-settings-module"],{

/***/ "./node_modules/raw-loader/dist/cjs.js!./src/app/home/settings/settings.component.html":
/*!*********************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/home/settings/settings.component.html ***!
  \*********************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("\n<div class=\"header\">\n    <Breadcrumb\n    level1=\"Settings\"\n    level1link=\"\"\n    level2=\"Manage your hub settings\"\n    activeLevel=\"1\"\n  > </Breadcrumb>\n</div><!-- .header -->\n\n<div class=\"main\">\n\n    <ul class=\"navigation\">\n      <li (click)=\"selectPage('labels')\" [ngClass]=\"{'active': isSelectedPage('labels')}\">\n        <SvgIcon icon=\"label\"></SvgIcon>\n        <div class=\"name\">Labels</div>\n      </li>\n      <li  (click)=\"selectPage('floor-plans')\" [ngClass]=\"{'active': isSelectedPage('floor-plans')}\">\n        <SvgIcon icon=\"floor-plan\"></SvgIcon>\n        <div class=\"name capitalize-first-letter\">{{ floorPlanName }}s</div>\n      </li>\n      <!-- <li (click)=\"selectPage('hls')\" [ngClass]=\"{'active': isSelectedPage('hls')}\">\n        <SvgIcon icon=\"cog\"></SvgIcon>\n        <div class=\"name\">HLS</div>\n      </li>\n      <li (click)=\"selectPage('oauth2')\" [ngClass]=\"{'active': isSelectedPage('oauth2')}\">\n        <SvgIcon icon=\"user\"></SvgIcon>\n        <div class=\"name\">OAuth2</div>\n      </li> -->\n    </ul><!-- .navigation -->\n\n\n    <div class=\"main-content\">\n        <!--LABELS-->\n        <Block *ngIf=\"isSelectedPage('labels')\">\n            <BlockHeader>\n                <SvgIcon icon=\"label\"></SvgIcon>\n                <h1>Labels</h1>\n            </BlockHeader>\n            <BlockBody class=\"--padded\">\n                <div *ngIf=\"labels$ | async as labels\">\n          <LabelsManager \n            [labels]=\"labels\" \n            [error]=\"error$ | async\"\n                        (deleteLabel)=\"deleteLabel($event)\"\n                        (updateLabel)=\"updateLabel($event)\">\n                    </LabelsManager>\n                </div>\n            </BlockBody>\n            <BlockFooter customClass=\"auto-height\">\n                <LabelForm (addLabel)=\"addLabel($event)\"></LabelForm>\n            </BlockFooter>\n        </Block>\n        <!--FLOOR PLANS-->\n        <form novalidate [formGroup]=\"floorPlanSettingsForm\" (ngSubmit)=\"onFloorPlanSettingsSubmit()\">\n          <Block *ngIf=\"isSelectedPage('floor-plans')\">\n            <BlockHeader>\n                <SvgIcon icon=\"floor-plan\"></SvgIcon>\n                <h1 class=\"capitalize-first-letter\">{{ floorPlanName }}s</h1>\n            </BlockHeader>\n            <BlockBody class=\"--padded\">\n              <div class=\"grid-container\">\n                <div>\n                  <label class=\"settings-row\">\n                    Hide {{ floorPlanName }} labels\n                    <SliderField formControlName=\"hideFloorPlanLabels\"></SliderField>\n                  </label>\n                </div>\n              </div>\n            </BlockBody>\n            <BlockFooter>\n              <div></div>\n              <div>\n                <!-- <ButtonField \n                  action=\"save\" \n                  text=\"Save Settings\"\n                  [disabled]=\"!floorPlanSettingsForm.valid || (settingsUpdating$ | async)\">\n                </ButtonField> -->\n              </div>\n            </BlockFooter>\n          </Block>\n        </form>\n    </div><!-- .main-content -->\n\n</div><!-- .main -->");

/***/ }),

/***/ "./src/app/home/settings/settings.component.scss":
/*!*******************************************************!*\
  !*** ./src/app/home/settings/settings.component.scss ***!
  \*******************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("/*\n  Override SASS' handling of HSL(a) color functions, don't touch it and let CSS handle it itself.\n  This will enable the trick with variable alpha channels for CSS color variables (see below).\n*/\n/*\n  Function for defining (not only) vertical rhythm by multiplies of 12px\n    Examples:\n    width: size(2); (equals to \"width: 24px;\")\n    line-height: size(3); (equals to \"line-height: 36px;\")\n*/\n/*\n  Responsivity mixin for custom min-width styles\n    Examples:\n    @include break-from(450px) { ... }\n*/\n/*\n  Shared loading shimmer.\n  Keep size/radius/background-color in components so they can override per-use.\n*/\n:root {\n  /*\n    Usage:\n    - regular colors: \"color: var(--hub);\"\n    - transparent colors: \"color: hsla(var(--hub-hsl), 0.3);\" (mind the \"-hsl\" suffix in variable)\n  */\n  --hub: #84569f;\n  --hub-hsl: 278, 30%, 48%;\n  --hub-darker: hsl(278, 34%, 31%);\n  --hub-darker-hsl: 278, 34%, 31%;\n  --hub-transparent: hsla(278, 30%, 48%, 0.5);\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --enterprise: hsl(162, 24%, 38%);\n  --enterprise-hsl: 162, 24%, 38%;\n  --enterprise-darker: hsl(162, 26%, 26%);\n  --enterprise-darker-hsl: 162, 26%, 26%;\n  --vault: hsl(229, 25%, 45%);\n  --vault-hsl: 229, 25%, 45%;\n  --vault-darker: hsl(230, 28%, 31%);\n  --vault-darker-hsl: 230, 28%, 31%;\n  --secondary: hsl(0, 3%, 41%);\n  --secondary-hsl: 0, 3%, 41%;\n  --secondary-darker: hsl(0, 3%, 48%);\n  --secondary-darker-hsl: 0, 3%, 48%;\n  --text: hsl(0, 3%, 15%);\n  --text-hsl: 0, 3%, 15%;\n  --text-muted: hsl(0, 3%, 41%);\n  --text-muted-hsl: 0, 3%, 41%;\n  --text-light: hsl(0, 5%, 63%);\n  --text-light-hsl: 0, 5%, 63%;\n  --text-darker: hsl(0, 3%, 0%);\n  --card: hsl(0, 0%, 100%);\n  --card-hsl: 0, 0%, 100%;\n  --card-muted: hsl(0, 0%, 98%);\n  --card-muted-hsl: 0, 0%, 98%;\n  --card-transparent: hsla(0, 0%, 100%, 0.91);\n  --info: hsl(205, 74%, 53%);\n  --info-hsl: 205, 74%, 53%;\n  --info-darker: hsl(205, 71%, 41%);\n  --info-darker-hsl: 205, 71%, 41%;\n  --success: hsl(131, 31%, 52%);\n  --success-light: hsl(131, 100%, 90%);\n  --success-hsl: 131, 31%, 52%;\n  --success-darker: hsl(130, 35%, 39%);\n  --success-darker-hsl: 130, 35%, 39%;\n  --warning: hsl(47, 86%, 47%);\n  --warning-hsl: 47, 86%, 47%;\n  --alert: hsl(2, 58%, 48%);\n  --alert-darker: hsl(2, 63%, 36%);\n  --alert-darker-hsl: 2, 63%, 36%;\n  --alert-hsl: 2, 58%, 48%;\n  --gold: hsl(51, 100%, 48%);\n  --gold-darker: hsl(51, 100%, 36%);\n  --gold-darker-hsl: 51, 100%, 36%;\n  --gold-hsl: 51, 100%, 48%;\n  --bg: hsl(0, 5%, 93%);\n  --bg-hsl: 0, 5%, 93%;\n  --bg-muted: hsl(0, 4%, 89%);\n  --bg-muted-hsl: 0, 4%, 89%;\n  --bg-white: hsl(0, 0%, 100%);\n  --bg-white-hsl: 0, 0%, 100%;\n  --bg-active: hsla(0, 0%, 0%, 0.1);\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, #b255b4 58.33%, var(--oss) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, #b255b4 100%);\n  --border-gradient: linear-gradient(90deg, hsla(278, 30%, 48%, 1) 0%, rgb(241, 48, 41) 100%);\n  --device-active: hsla(131, 31%, 52%, 1);\n  --device-inactive: hsla(0, 3%, 41%, 1);\n  --device-idle: hsla(47, 86%, 47%, 1);\n  --device-motion: hsla(2, 58%, 48%, 1);\n  --marker: hsla(47, 86%, 47%, 1);\n  --link: var(--hub);\n  --media-controls: hsla(0, 0%, 100%, 1);\n  --media-controls-bg: hsla(0, 0%, 0%, 1);\n  --media-controls-bg-light: hsla(0, 0%, 0%, 0.7);\n  --media-bar-progress: hsla(0, 0%, 100%, 0.5);\n  --media-bar-hover: hsla(0, 0%, 100%, 0.8);\n  --media-bar-detection: hsla(278, 30%, 48%, 1);\n  --media-bar-detection-highlight: hsla(47, 86%, 47%, 1);\n  --radius: 4px;\n  --main-content-gutter: 24px;\n  --grid-columns: 1fr;\n}\n:root .game2reel {\n  --hub: hsl(49 100% 50%);\n  --hub-hsl: 49 100% 50%;\n  --hub-darker: hsl(49, 100%, 40%);\n  --hub-darker-hsl: 49, 100%, 40%;\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n}\n:root .wdc {\n  --hub: hsl(0 0% 50%);\n  --hub-hsl: 0 0% 50%;\n  --hub-darker: hsl(0, 0%, 0%);\n  --hub-darker-hsl: 0, 0%, 0%;\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n}\n@media only screen and (min-width: 769px) {\n  :root {\n    --main-content-gutter: 36px;\n  }\n}\n@media only screen and (min-width: 1216px) {\n  :root {\n    --main-content-gutter: 48px;\n  }\n}\nbody.dark-theme {\n  --text: hsl(0, 0%, 90%);\n  --text-hsl: 0, 0%, 90%;\n  --text-muted: hsl(0, 0%, 70%);\n  --text-muted-hsl: 0, 0%, 70%;\n  --text-light: hsl(0, 0%, 55%);\n  --text-light-hsl: 0, 0%, 55%;\n  --text-darker: hsl(0, 0%, 100%);\n  --card: hsl(0, 0%, 18%);\n  --card-hsl: 0, 0%, 18%;\n  --card-muted: hsl(0, 0%, 15%);\n  --card-muted-hsl: 0, 0%, 15%;\n  --card-transparent: hsla(0, 0%, 18%, 0.91);\n  --bg: hsl(0, 0%, 10%);\n  --bg-hsl: 0, 0%, 10%;\n  --bg-muted: hsl(0, 0%, 20%);\n  --bg-muted-hsl: 0, 0%, 20%;\n  --bg-white: hsl(0, 0%, 15%);\n  --bg-white-hsl: 0, 0%, 15%;\n  --bg-active: hsla(0, 0%, 100%, 0.1);\n  --link: hsl(0, 0%, 100%);\n}\nbody, .sidebar-panel, .block, .card, nav, header, .mat-card, .mat-dialog-container {\n  transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease;\n}\n/*\n  Usage:\n  @extend %box-shadow;\n*/\n.main ul.navigation {\n  box-shadow: 0px 4px 34px rgba(0, 0, 0, 0.04), 0px 3px 4px rgba(0, 0, 0, 0.1);\n}\n.main ul.navigation li {\n  transition: all 0.1s;\n}\n@media only screen and (min-width: 1024px) {\n  .main {\n    display: flex;\n    align-items: flex-start;\n  }\n}\n.main ul.navigation {\n  list-style: none;\n  margin: 0 0 24px;\n  padding: 0;\n  background: var(--card);\n  border-radius: var(--radius);\n}\n@media only screen and (min-width: 1024px) {\n  .main ul.navigation {\n    flex: 0 0 31%;\n    margin: 0 24px 24px 0;\n    position: -webkit-sticky;\n    position: sticky;\n    top: 24px;\n  }\n}\n.main ul.navigation li {\n  display: flex;\n  align-items: center;\n  padding: 12px 24px;\n  font-size: 15px;\n  color: var(--text-muted);\n  line-height: 24px;\n  cursor: pointer;\n}\n.main ul.navigation li:hover {\n  color: var(--text);\n  background: var(--card-muted);\n}\n.main ul.navigation li.active {\n  color: var(--hub);\n  background: hsla(var(--hub-hsl), 0.1);\n}\n.main ul.navigation li .name {\n  margin-left: 12px;\n}\n.main .settings-row {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.main .toggle-wrapper {\n  /* Rounded sliders */\n}\n.main .toggle-wrapper .toggle {\n  position: relative;\n  display: flex;\n  width: 32px;\n  height: 18px;\n  margin: 0;\n}\n.main .toggle-wrapper .toggle input {\n  display: none;\n}\n.main .toggle-wrapper .slider {\n  position: absolute;\n  cursor: pointer;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background-color: var(--text-light);\n  transition: 0.4s;\n}\n.main .toggle-wrapper .slider::before {\n  position: absolute;\n  content: \"\";\n  height: 12px;\n  width: 12px;\n  left: 4px;\n  bottom: 3px;\n  background-color: var(--card);\n  transition: 0.4s;\n}\n.main .toggle-wrapper input:checked + .slider {\n  background: var(--success);\n}\n.main .toggle-wrapper input:focus + .slider {\n  box-shadow: 0 0 1px #2196F3;\n}\n.main .toggle-wrapper input:checked + .slider:before {\n  transform: translateX(12px);\n  background: var(--card);\n}\n.main .toggle-wrapper .slider.round {\n  border-radius: 18px;\n}\n.main .toggle-wrapper .slider.round::before {\n  border-radius: 50%;\n}\n@media only screen and (min-width: 1024px) {\n  .main .main-content {\n    flex: 1 1 100%;\n  }\n}\n::ng-deep #LabelFooter .block-footer {\n  height: 300px;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi9hcHAva2VyYmVyb3Mubmcvc3JjL3Njc3MvX2FwcC52YXJpYWJsZXMuc2NzcyIsInNyYy9hcHAvaG9tZS9zZXR0aW5ncy9zZXR0aW5ncy5jb21wb25lbnQuc2NzcyIsIi9hcHAva2VyYmVyb3Mubmcvc3JjL2FwcC9ob21lL3NldHRpbmdzL3NldHRpbmdzLmNvbXBvbmVudC5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUdBOzs7Q0FBQTtBQU1BOzs7OztDQUFBO0FBNkNBOzs7O0NBQUE7QUFTQTs7O0NBQUE7QUEyQkE7RUFHRTs7OztHQUFBO0VBT0EsY0FBQTtFQUNBLHdCQUFBO0VBQ0EsZ0NBQUE7RUFDQSwrQkFBQTtFQUNBLDJDQUFBO0VBQ0EsdUJBQUE7RUFDQSxzQkFBQTtFQUNBLDhCQUFBO0VBQ0EsNkJBQUE7RUFFQSxnQ0FBQTtFQUNBLCtCQUFBO0VBQ0EsdUNBQUE7RUFDQSxzQ0FBQTtFQUNBLDJCQUFBO0VBQ0EsMEJBQUE7RUFDQSxrQ0FBQTtFQUNBLGlDQUFBO0VBRUEsNEJBQUE7RUFDQSwyQkFBQTtFQUNBLG1DQUFBO0VBQ0Esa0NBQUE7RUFFQSx1QkFBQTtFQUNBLHNCQUFBO0VBQ0EsNkJBQUE7RUFDQSw0QkFBQTtFQUNBLDZCQUFBO0VBQ0EsNEJBQUE7RUFDQSw2QkFBQTtFQUVBLHdCQUFBO0VBQ0EsdUJBQUE7RUFDQSw2QkFBQTtFQUNBLDRCQUFBO0VBQ0EsMkNBQUE7RUFFQSwwQkFBQTtFQUNBLHlCQUFBO0VBQ0EsaUNBQUE7RUFDQSxnQ0FBQTtFQUNBLDZCQUFBO0VBQ0Esb0NBQUE7RUFDQSw0QkFBQTtFQUNBLG9DQUFBO0VBQ0EsbUNBQUE7RUFDQSw0QkFBQTtFQUNBLDJCQUFBO0VBQ0EseUJBQUE7RUFDQSxnQ0FBQTtFQUNBLCtCQUFBO0VBQ0Esd0JBQUE7RUFDQSwwQkFBQTtFQUNBLGlDQUFBO0VBQ0EsZ0NBQUE7RUFDQSx5QkFBQTtFQUVBLHFCQUFBO0VBQ0Esb0JBQUE7RUFDQSwyQkFBQTtFQUNBLDBCQUFBO0VBQ0Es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LmNvbXBvbmVudC5zY3NzIiwic291cmNlc0NvbnRlbnQiOlsiXG4vLyA9PT09PT09PT09IEZVTkNUSU9OUyAmIE1JWElOUyA9PT09PT09PT09IC8vXG5cbi8qXG4gIE92ZXJyaWRlIFNBU1MnIGhhbmRsaW5nIG9mIEhTTChhKSBjb2xvciBmdW5jdGlvbnMsIGRvbid0IHRvdWNoIGl0IGFuZCBsZXQgQ1NTIGhhbmRsZSBpdCBpdHNlbGYuXG4gIFRoaXMgd2lsbCBlbmFibGUgdGhlIHRyaWNrIHdpdGggdmFyaWFibGUgYWxwaGEgY2hhbm5lbHMgZm9yIENTUyBjb2xvciB2YXJpYWJsZXMgKHNlZSBiZWxvdykuXG4qL1xuQGZ1bmN0aW9uIGhzbGEoJGFyZ3MuLi4pIHsgQHJldHVybiAjeydoc2xhKCN7JGFyZ3N9KSd9OyB9XG5cbi8qXG4gIEZ1bmN0aW9uIGZvciBkZWZpbmluZyAobm90IG9ubHkpIHZlcnRpY2FsIHJoeXRobSBieSBtdWx0aXBsaWVzIG9mIDEycHhcbiAgICBFeGFtcGxlczpcbiAgICB3aWR0aDogc2l6ZSgyKTsgKGVxdWFscyB0byBcIndpZHRoOiAyNHB4O1wiKVxuICAgIGxpbmUtaGVpZ2h0OiBzaXplKDMpOyAoZXF1YWxzIHRvIFwibGluZS1oZWlnaHQ6IDM2cHg7XCIpXG4qL1xuQGZ1bmN0aW9uIHNpemUoJG11bHRpcGxpZXIpIHtcbiAgQHJldHVybiAkbXVsdGlwbGllciAqIDEycHg7XG59XG5cbi8vIEJ1bG1hIGJyZWFrcG9pbnRzXG4kZ2FwOiAzMnB4O1xuJG1vYmlsZTogNDgwcHg7XG4kdGFibGV0OiA3NjlweDtcbiRkZXNrdG9wOlx0OTYwcHggKyAoMiAqICRnYXApO1xuJHdpZGVzY3JlZW46XHQxMTUycHggKyAoMiAqICRnYXApO1xuJGZ1bGxoZDogMTM0NHB4ICsgKDIgKiAkZ2FwKTtcbiRzdXBlcndpZGU6IDE5MjBweCArICgyICogJGdhcCk7XG4kdWx0cmF3aWRlOiAyNDAwcHggKyAoMiAqICRnYXApO1xuXG4vLyBSZXNwb25zaXZlIG1peGluIChCdWxtYSdzKVxuQG1peGluIGJyZWFrKCRtZWRpYSkge1xuICBAaWYgJG1lZGlhID09IG0ge1xuICAgIEBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogJG1vYmlsZSkgeyBAY29udGVudDsgfVxuICB9XG4gIEBlbHNlIGlmICRtZWRpYSA9PSB0IHtcbiAgICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICR0YWJsZXQpIHsgQGNvbnRlbnQ7IH1cbiAgfVxuICBAZWxzZSBpZiAkbWVkaWEgPT0gZCB7XG4gICAgQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAkZGVza3RvcCkgeyBAY29udGVudDsgfVxuICB9XG4gIEBlbHNlIGlmICRtZWRpYSA9PSB3IHtcbiAgICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICR3aWRlc2NyZWVuKSB7IEBjb250ZW50OyB9XG4gIH1cbiAgQGVsc2UgaWYgJG1lZGlhID09IGYge1xuICAgIEBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogJGZ1bGxoZCkgeyBAY29udGVudDsgfVxuICB9XG4gIEBlbHNlIGlmICRtZWRpYSA9PSBzIHtcbiAgICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICRzdXBlcndpZGUpIHsgQGNvbnRlbnQ7IH1cbiAgfVxuICBAZWxzZSBpZiAkbWVkaWEgPT0gdSB7XG4gICAgQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAkdWx0cmF3aWRlKSB7IEBjb250ZW50OyB9XG4gIH1cbn1cblxuLypcbiAgUmVzcG9uc2l2aXR5IG1peGluIGZvciBjdXN0b20gbWluLXdpZHRoIHN0eWxlc1xuICAgIEV4YW1wbGVzOlxuICAgIEBpbmNsdWRlIGJyZWFrLWZyb20oNDUwcHgpIHsgLi4uIH1cbiovXG5AbWl4aW4gYnJlYWstZnJvbSgkc2l6ZSkge1xuICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICRzaXplKSB7IEBjb250ZW50OyB9XG59XG5cbi8qXG4gIFNoYXJlZCBsb2FkaW5nIHNoaW1tZXIuXG4gIEtlZXAgc2l6ZS9yYWRpdXMvYmFja2dyb3VuZC1jb2xvciBpbiBjb21wb25lbnRzIHNvIHRoZXkgY2FuIG92ZXJyaWRlIHBlci11c2UuXG4qL1xuQG1peGluIGxvYWRpbmctc2hpbW1lcihcbiAgJGR1cmF0aW9uOiAycyxcbiAgJHRpbWluZzogZWFzZS1pbi1vdXQsXG4gICRhbmdsZTogOTBkZWcsXG4gICRzdGFydDogaHNsYSh2YXIoLS1jYXJkLWhzbCksIDAuODIpLFxuICAkbWlkZGxlOiBoc2xhKHZhcigtLXRleHQtbGlnaHQtaHNsKSwgMC4xMiksXG4gICRlbmQ6IGhzbGEodmFyKC0tY2FyZC1oc2wpLCAwLjgyKSxcbiAgJGJhY2tncm91bmQtc2l6ZTogMjAwJSAxMDAlXG4pIHtcbiAgYmFja2dyb3VuZC1pbWFnZTogbGluZWFyLWdyYWRpZW50KFxuICAgICRhbmdsZSxcbiAgICAkc3RhcnQgMCUsXG4gICAgJG1pZGRsZSA1MCUsXG4gICAgJGVuZCAxMDAlXG4gICk7XG4gIGJhY2tncm91bmQtc2l6ZTogJGJhY2tncm91bmQtc2l6ZTtcbiAgYW5pbWF0aW9uOiBsb2FkaW5nLWFuaW1hdGlvbiAkZHVyYXRpb24gJHRpbWluZyBpbmZpbml0ZTtcbiAgd2lsbC1jaGFuZ2U6IGJhY2tncm91bmQtcG9zaXRpb247XG59XG5cblxuLy8gPT09PT09PT09PSBWQVJJQUJMRVMgPT09PT09PT09PSAvL1xuXG46cm9vdCB7XG5cbiAgLy8gLS0tLS0tLS0tLSBDT0xPUlMgLS0tLS0tLS0tLSAvL1xuICAvKlxuICAgIFVzYWdlOlxuICAgIC0gcmVndWxhciBjb2xvcnM6IFwiY29sb3I6IHZhcigtLWh1Yik7XCJcbiAgICAtIHRyYW5zcGFyZW50IGNvbG9yczogXCJjb2xvcjogaHNsYSh2YXIoLS1odWItaHNsKSwgMC4zKTtcIiAobWluZCB0aGUgXCItaHNsXCIgc3VmZml4IGluIHZhcmlhYmxlKVxuICAqL1xuXG4gIC8vIEhVQlxuICAtLWh1YjogIzg0NTY5ZjtcbiAgLS1odWItaHNsOiAyNzgsIDMwJSwgNDglO1xuICAtLWh1Yi1kYXJrZXI6IGhzbCgyNzgsIDM0JSwgMzElKTtcbiAgLS1odWItZGFya2VyLWhzbDogMjc4LCAzNCUsIDMxJTtcbiAgLS1odWItdHJhbnNwYXJlbnQ6IGhzbGEoMjc4LCAzMCUsIDQ4JSwgMC41KTtcbiAgLS1vc3M6IGhzbCgyLCA0OCUsIDM5JSk7XG4gIC0tb3NzLWhzbDogMiwgNDglLCAzOSU7XG4gIC0tb3NzLWRhcmtlcjogaHNsKDIsIDUyJSwgMjUlKTtcbiAgLS1vc3MtZGFya2VyLWhzbDogMiwgNTIlLCAyNSU7XG5cbiAgLS1lbnRlcnByaXNlOiBoc2woMTYyLCAyNCUsIDM4JSk7XG4gIC0tZW50ZXJwcmlzZS1oc2w6IDE2MiwgMjQlLCAzOCU7XG4gIC0tZW50ZXJwcmlzZS1kYXJrZXI6IGhzbCgxNjIsIDI2JSwgMjYlKTtcbiAgLS1lbnRlcnByaXNlLWRhcmtlci1oc2w6IDE2MiwgMjYlLCAyNiU7XG4gIC0tdmF1bHQ6IGhzbCgyMjksIDI1JSwgNDUlKTtcbiAgLS12YXVsdC1oc2w6IDIyOSwgMjUlLCA0NSU7XG4gIC0tdmF1bHQtZGFya2VyOiBoc2woMjMwLCAyOCUsIDMxJSk7XG4gIC0tdmF1bHQtZGFya2VyLWhzbDogMjMwLCAyOCUsIDMxJTtcblxuICAtLXNlY29uZGFyeTogaHNsKDAsIDMlLCA0MSUpO1xuICAtLXNlY29uZGFyeS1oc2w6IDAsIDMlLCA0MSU7XG4gIC0tc2Vjb25kYXJ5LWRhcmtlcjogaHNsKDAsIDMlLCA0OCUpO1xuICAtLXNlY29uZGFyeS1kYXJrZXItaHNsOiAwLCAzJSwgNDglO1xuXG4gIC0tdGV4dDogaHNsKDAsIDMlLCAxNSUpO1xuICAtLXRleHQtaHNsOiAwLCAzJSwgMTUlO1xuICAtLXRleHQtbXV0ZWQ6IGhzbCgwLCAzJSwgNDElKTtcbiAgLS10ZXh0LW11dGVkLWhzbDogMCwgMyUsIDQxJTtcbiAgLS10ZXh0LWxpZ2h0OiBoc2woMCwgNSUsIDYzJSk7XG4gIC0tdGV4dC1saWdodC1oc2w6IDAsIDUlLCA2MyU7XG4gIC0tdGV4dC1kYXJrZXI6IGhzbCgwLCAzJSwgMCUpO1xuXG4gIC0tY2FyZDogaHNsKDAsIDAlLCAxMDAlKTtcbiAgLS1jYXJkLWhzbDogMCwgMCUsIDEwMCU7XG4gIC0tY2FyZC1tdXRlZDogaHNsKDAsIDAlLCA5OCUpO1xuICAtLWNhcmQtbXV0ZWQtaHNsOiAwLCAwJSwgOTglO1xuICAtLWNhcmQtdHJhbnNwYXJlbnQ6IGhzbGEoMCwgMCUsIDEwMCUsIDAuOTEpO1xuXG4gIC0taW5mbzogaHNsKDIwNSwgNzQlLCA1MyUpO1xuICAtLWluZm8taHNsOiAyMDUsIDc0JSwgNTMlO1xuICAtLWluZm8tZGFya2VyOiBoc2woMjA1LCA3MSUsIDQxJSk7XG4gIC0taW5mby1kYXJrZXItaHNsOiAyMDUsIDcxJSwgNDElO1xuICAtLXN1Y2Nlc3M6IGhzbCgxMzEsIDMxJSwgNTIlKTtcbiAgLS1zdWNjZXNzLWxpZ2h0OiBoc2woMTMxLCAxMDAlLCA5MCUpO1xuICAtLXN1Y2Nlc3MtaHNsOiAxMzEsIDMxJSwgNTIlO1xuICAtLXN1Y2Nlc3MtZGFya2VyOiBoc2woMTMwLCAzNSUsIDM5JSk7XG4gIC0tc3VjY2Vzcy1kYXJrZXItaHNsOiAxMzAsIDM1JSwgMzklO1xuICAtLXdhcm5pbmc6IGhzbCg0NywgODYlLCA0NyUpO1xuICAtLXdhcm5pbmctaHNsOiA0NywgODYlLCA0NyU7XG4gIC0tYWxlcnQ6IGhzbCgyLCA1OCUsIDQ4JSk7XG4gIC0tYWxlcnQtZGFya2VyOiBoc2woMiwgNjMlLCAzNiUpO1xuICAtLWFsZXJ0LWRhcmtlci1oc2w6IDIsIDYzJSwgMzYlO1xuICAtLWFsZXJ0LWhzbDogMiwgNTglLCA0OCU7XG4gIC0tZ29sZDogaHNsKDUxLCAxMDAlLCA0OCUpO1xuICAtLWdvbGQtZGFya2VyOiBoc2woNTEsIDEwMCUsIDM2JSk7XG4gIC0tZ29sZC1kYXJrZXItaHNsOiA1MSwgMTAwJSwgMzYlO1xuICAtLWdvbGQtaHNsOiA1MSwgMTAwJSwgNDglO1xuXG4gIC0tYmc6IGhzbCgwLCA1JSwgOTMlKTtcbiAgLS1iZy1oc2w6IDAsIDUlLCA5MyU7XG4gIC0tYmctbXV0ZWQ6IGhzbCgwLCA0JSwgODklKTtcbiAgLS1iZy1tdXRlZC1oc2w6IDAsIDQlLCA4OSU7XG4gIC0tYmctd2hpdGU6IGhzbCgwLCAwJSwgMTAwJSk7XG4gIC0tYmctd2hpdGUtaHNsOiAwLCAwJSwgMTAwJTtcbiAgLS1iZy1hY3RpdmU6IGhzbGEoMCwgMCUsIDAlLCAwLjEpO1xuXG4gIC0tdXBwZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgI2IyNTViNCA1OC4zMyUsIHZhcigtLW9zcykgMTAwJSk7XG4gIC0tdXBwZXItZ3JhZGllbnQtbW9iaWxlOiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsICNiMjU1YjQgMTAwJSk7XG5cbiAgLS1ib3JkZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgaHNsYSgyNzgsIDMwJSwgNDglLCAxKSAwJSwgcmdiKDI0MSwgNDgsIDQxKSAxMDAlKTtcblxuICAtLWRldmljZS1hY3RpdmU6IGhzbGEoMTMxLCAzMSUsIDUyJSwgMSk7XG4gIC0tZGV2aWNlLWluYWN0aXZlOiBoc2xhKDAsIDMlLCA0MSUsIDEpO1xuICAtLWRldmljZS1pZGxlOiBoc2xhKDQ3LCA4NiUsIDQ3JSwgMSk7XG4gIC0tZGV2aWNlLW1vdGlvbjogaHNsYSgyLCA1OCUsIDQ4JSwgMSk7XG5cbiAgLS1tYXJrZXI6IGhzbGEoNDcsIDg2JSwgNDclLCAxKTtcblxuICAtLWxpbms6IHZhcigtLWh1Yik7XG5cbiAgLS1tZWRpYS1jb250cm9sczogaHNsYSgwLCAwJSwgMTAwJSwgMSk7XG4gIC0tbWVkaWEtY29udHJvbHMtYmc6IGhzbGEoMCwgMCUsIDAlLCAxKTtcbiAgLS1tZWRpYS1jb250cm9scy1iZy1saWdodDogaHNsYSgwLCAwJSwgMCUsIDAuNyk7XG4gIC0tbWVkaWEtYmFyLXByb2dyZXNzOiBoc2xhKDAsIDAlLCAxMDAlLCAwLjUpO1xuICAtLW1lZGlhLWJhci1ob3ZlcjogaHNsYSgwLCAwJSwgMTAwJSwgMC44KTtcbiAgLS1tZWRpYS1iYXItZGV0ZWN0aW9uOiBoc2xhKDI3OCwgMzAlLCA0OCUsIDEpO1xuICAtLW1lZGlhLWJhci1kZXRlY3Rpb24taGlnaGxpZ2h0OiBoc2xhKDQ3LCA4NiUsIDQ3JSwgMSk7XG5cbiAgLy8gR0FNRTJSRUVMXG4gIC5nYW1lMnJlZWwge1xuICAgIC0taHViOiBoc2woNDkgMTAwJSA1MCUpO1xuICAgIC0taHViLWhzbDogNDkgMTAwJSA1MCU7XG4gICAgLS1odWItZGFya2VyOiBoc2woNDksIDEwMCUsIDQwJSk7XG4gICAgLS1odWItZGFya2VyLWhzbDogNDksIDEwMCUsIDQwJTtcbiAgICAtLW9zczogaHNsKDIsIDQ4JSwgMzklKTtcbiAgICAtLW9zcy1oc2w6IDIsIDQ4JSwgMzklO1xuICAgIC0tb3NzLWRhcmtlcjogaHNsKDIsIDUyJSwgMjUlKTtcbiAgICAtLW9zcy1kYXJrZXItaHNsOiAyLCA1MiUsIDI1JTtcblxuICAgIC0tdXBwZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG4gICAgLS11cHBlci1ncmFkaWVudC1tb2JpbGU6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG4gIH1cblxuICAud2RjIHtcbiAgICAtLWh1YjogaHNsKDAgMCUgNTAlKTtcbiAgICAtLWh1Yi1oc2w6IDAgMCUgNTAlO1xuICAgIC0taHViLWRhcmtlcjogaHNsKDAsIDAlLCAwJSk7XG4gICAgLS1odWItZGFya2VyLWhzbDogMCwgMCUsIDAlO1xuICAgIC0tb3NzOiBoc2woMiwgNDglLCAzOSUpO1xuICAgIC0tb3NzLWhzbDogMiwgNDglLCAzOSU7XG4gICAgLS1vc3MtZGFya2VyOiBoc2woMiwgNTIlLCAyNSUpO1xuICAgIC0tb3NzLWRhcmtlci1oc2w6IDIsIDUyJSwgMjUlO1xuXG4gICAgLS11cHBlci1ncmFkaWVudDogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCB2YXIoLS1odWItZGFya2VyKSAxMDAlKTtcbiAgICAtLXVwcGVyLWdyYWRpZW50LW1vYmlsZTogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCB2YXIoLS1odWItZGFya2VyKSAxMDAlKTtcbiAgfVxuXG5cblxuICAvLyAtLS0tLS0tLS0tIFVJIC0tLS0tLS0tLS0gLy9cblxuICAtLXJhZGl1czogNHB4O1xuXG4gIC0tbWFpbi1jb250ZW50LWd1dHRlcjogMjRweDsgLy8gbWFyZ2lucyBiZXR3ZWVuIG1haW4gY29udGVudCBhbmQgc2lkZWJhci92aWV3cG9ydFxuICBAaW5jbHVkZSBicmVhayh0KSB7XG4gICAgLS1tYWluLWNvbnRlbnQtZ3V0dGVyOiAzNnB4O1xuICB9XG4gIEBpbmNsdWRlIGJyZWFrKHcpIHtcbiAgICAtLW1haW4tY29udGVudC1ndXR0ZXI6IDQ4cHg7XG4gIH1cblxuICAtLWdyaWQtY29sdW1uczogMWZyO1xuXG59XG5cbi8vID09PT09PT09PT0gREFSSyBUSEVNRSA9PT09PT09PT09IC8vXG5cbmJvZHkuZGFyay10aGVtZSB7XG4gIC0tdGV4dDogaHNsKDAsIDAlLCA5MCUpO1xuICAtLXRleHQtaHNsOiAwLCAwJSwgOTAlO1xuICAtLXRleHQtbXV0ZWQ6IGhzbCgwLCAwJSwgNzAlKTtcbiAgLS10ZXh0LW11dGVkLWhzbDogMCwgMCUsIDcwJTtcbiAgLS10ZXh0LWxpZ2h0OiBoc2woMCwgMCUsIDU1JSk7XG4gIC0tdGV4dC1saWdodC1oc2w6IDAsIDAlLCA1NSU7XG4gIC0tdGV4dC1kYXJrZXI6IGhzbCgwLCAwJSwgMTAwJSk7XG5cbiAgLS1jYXJkOiBoc2woMCwgMCUsIDE4JSk7XG4gIC0tY2FyZC1oc2w6IDAsIDAlLCAxOCU7XG4gIC0tY2FyZC1tdXRlZDogaHNsKDAsIDAlLCAxNSUpO1xuICAtLWNhcmQtbXV0ZWQtaHNsOiAwLCAwJSwgMTUlO1xuICAtLWNhcmQtdHJhbnNwYXJlbnQ6IGhzbGEoMCwgMCUsIDE4JSwgMC45MSk7XG5cbiAgLS1iZzogaHNsKDAsIDAlLCAxMCUpO1xuICAtLWJnLWhzbDogMCwgMCUsIDEwJTtcbiAgLS1iZy1tdXRlZDogaHNsKDAsIDAlLCAyMCUpO1xuICAtLWJnLW11dGVkLWhzbDogMCwgMCUsIDIwJTtcbiAgLS1iZy13aGl0ZTogaHNsKDAsIDAlLCAxNSUpO1xuICAtLWJnLXdoaXRlLWhzbDogMCwgMCUsIDE1JTtcbiAgLS1iZy1hY3RpdmU6IGhzbGEoMCwgMCUsIDEwMCUsIDAuMSk7XG5cbiAgLS1saW5rOiBoc2woMCwgMCUsIDEwMCUpO1xufVxuXG4vLyBUaGVtZSB0cmFuc2l0aW9uIGZvciBzbW9vdGggZGFyayBtb2RlIHN3aXRjaGluZ1xuYm9keSwgLnNpZGViYXItcGFuZWwsIC5ibG9jaywgLmNhcmQsIG5hdiwgaGVhZGVyLCAubWF0LWNhcmQsIC5tYXQtZGlhbG9nLWNvbnRhaW5lciB7XG4gIHRyYW5zaXRpb246IGJhY2tncm91bmQtY29sb3IgMC4zcyBlYXNlLCBjb2xvciAwLjNzIGVhc2UsIGJvcmRlci1jb2xvciAwLjNzIGVhc2U7XG59XG5cblxuLy8gPT09PT09PT09PSBQTEFDRUhPTERFUlMgPT09PT09PT09PSAvL1xuLypcbiAgVXNhZ2U6XG4gIEBleHRlbmQgJWJveC1zaGFkb3c7XG4qL1xuXG4lY2FyZC1oZWFkZXItc2hhZG93IHtcbiAgYm94LXNoYWRvdzogMCAxcHggMXB4IHJnYmEoMCwgMCwgMCwgMC4wNyk7XG59XG5cbiVjYXJkLWZvb3Rlci1zaGFkb3cge1xuICBib3gtc2hhZG93OiAwIC0xcHggMXB4IHJnYmEoMCwgMCwgMCwgMC4wNyk7XG59XG5cbiVib3gtc2hhZG93IHtcbiAgYm94LXNoYWRvdzogMHB4IDRweCA0cHggcmdiYSgwLCAwLCAwLCAwLjAzKTtcbn1cblxuJWJveC1zaGFkb3ctYmlnZ2VyIHtcbiAgYm94LXNoYWRvdzogMHB4IDRweCAzNHB4IHJnYmEoMCwgMCwgMCwgMC4wNCksIDBweCAzcHggNHB4IHJnYmEoMCwgMCwgMCwgMC4xKTtcbn1cblxuJW1vZGFsLXNoYWRvdyB7XG4gIGJveC1zaGFkb3c6IDBweCA0cHggMzRweCByZ2JhKDAsIDAsIDAsIDAuMjQpLCAwcHggM3B4IDRweCByZ2JhKDAsIDAsIDAsIDAuMik7XG59XG5cbiV0Zngge1xuICB0cmFuc2l0aW9uOiBhbGwgMC4xcztcbn1cblxuJXRleHQtZWxsaXBzaXMge1xuICBvdmVyZmxvdzogaGlkZGVuO1xuICB0ZXh0LW92ZXJmbG93OiBlbGxpcHNpcztcbiAgd2hpdGUtc3BhY2U6IG5vd3JhcDtcbn1cblxuLy8gTWl4aW4gZm9yIGNvbW1vbiBmbGV4IHN0eWxlc1xuQG1peGluIGZsZXgtc3BhY2Uge1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWJldHdlZW47XG59XG5cbkBtaXhpbiBmbGV4LWNlbnRlciB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGp1c3RpZnktY29udGVudDogY2VudGVyO1xufVxuXG4vLyBNaXhpbiBmb3IgYnV0dG9uIHN0eWxlc1xuQG1peGluIGJ1dHRvbi1zdHlsZXMoJGJnLWNvbG9yLCAkYm9yZGVyLWNvbG9yKSB7XG4gIHBhZGRpbmc6IHNpemUoMC4yNSkgc2l6ZSgxKTtcbiAgYm94LXNpemluZzogYm9yZGVyLWJveDtcbiAgYmFja2dyb3VuZC1jb2xvcjogJGJnLWNvbG9yO1xuICBjb2xvcjogdmFyKC0tY2FyZCk7XG4gIGJvcmRlci1yYWRpdXM6IHZhcigtLXJhZGl1cyk7XG4gIGJvcmRlci1ib3R0b206IDJweCBzb2xpZCAkYm9yZGVyLWNvbG9yO1xuICB0cmFuc2l0aW9uOiBiYWNrZ3JvdW5kLWNvbG9yIDAuM3M7XG4gIGN1cnNvcjogcG9pbnRlcjtcbn1cblxuLy8gTWl4aW4gZm9yIGljb24gc3R5bGVzXG5AbWl4aW4gaWNvbi1zdHlsZXMge1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgaGVpZ2h0OiBzaXplKDEpO1xuICB3aWR0aDogc2l6ZSgxKTtcbn1cblxuLy8gTWl4aW4gZm9yIGhvdmVyIHN0eWxlc1xuQG1peGluIGhvdmVyLXN0eWxlcygkYmctY29sb3IpIHtcbiAgJjpob3ZlciB7XG4gICAgYm9yZGVyOiAwO1xuICAgIGJhY2tncm91bmQtY29sb3I6ICRiZy1jb2xvcjtcbiAgfVxufVxuXG5AbWl4aW4gZWRpdC1idXR0b257XG4gIGNvbG9yOiB2YXIoLS1odWIpO1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgU3ZnSWNvbntcbiAgICBjdXJzb3I6IHBvaW50ZXI7XG4gICAgaGVpZ2h0OiBzaXplKDEuMjUpO1xuICAgIHdpZHRoOiBzaXplKDEuMjUpO1xuICAgICY6aG92ZXIsICYuLS1hY3RpdmV7XG4gICAgICBjb2xvcjogdmFyKC0taHViLWRhcmtlcik7XG4gICAgfVxuICB9XG59XG4iLCIvKlxuICBPdmVycmlkZSBTQVNTJyBoYW5kbGluZyBvZiBIU0woYSkgY29sb3IgZnVuY3Rpb25zLCBkb24ndCB0b3VjaCBpdCBhbmQgbGV0IENTUyBoYW5kbGUgaXQgaXRzZWxmLlxuICBUaGlzIHdpbGwgZW5hYmxlIHRoZSB0cmljayB3aXRoIHZhcmlhYmxlIGFscGhhIGNoYW5uZWxzIGZvciBDU1MgY29sb3IgdmFyaWFibGVzIChzZWUgYmVsb3cpLlxuKi9cbi8qXG4gIEZ1bmN0aW9uIGZvciBkZWZpbmluZyAobm90IG9ubHkpIHZlcnRpY2FsIHJoeXRobSBieSBtdWx0aXBsaWVzIG9mIDEycHhcbiAgICBFeGFtcGxlczpcbiAgICB3aWR0aDogc2l6ZSgyKTsgKGVxdWFscyB0byBcIndpZHRoOiAyNHB4O1wiKVxuICAgIGxpbmUtaGVpZ2h0OiBzaXplKDMpOyAoZXF1YWxzIHRvIFwibGluZS1oZWlnaHQ6IDM2cHg7XCIpXG4qL1xuLypcbiAgUmVzcG9uc2l2aXR5IG1peGluIGZvciBjdXN0b20gbWluLXdpZHRoIHN0eWxlc1xuICAgIEV4YW1wbGVzOlxuICAgIEBpbmNsdWRlIGJyZWFrLWZyb20oNDUwcHgpIHsgLi4uIH1cbiovXG4vKlxuICBTaGFyZWQgbG9hZGluZyBzaGltbWVyLlxuICBLZWVwIHNpemUvcmFkaXVzL2JhY2tncm91bmQtY29sb3IgaW4gY29tcG9uZW50cyBzbyB0aGV5IGNhbiBvdmVycmlkZSBwZXItdXNlLlxuKi9cbjpyb290IHtcbiAgLypcbiAgICBVc2FnZTpcbiAgICAtIHJlZ3VsYXIgY29sb3JzOiBcImNvbG9yOiB2YXIoLS1odWIpO1wiXG4gICAgLSB0cmFuc3BhcmVudCBjb2xvcnM6IFwiY29sb3I6IGhzbGEodmFyKC0taHViLWhzbCksIDAuMyk7XCIgKG1pbmQgdGhlIFwiLWhzbFwiIHN1ZmZpeCBpbiB2YXJpYWJsZSlcbiAgKi9cbiAgLS1odWI6ICM4NDU2OWY7XG4gIC0taHViLWhzbDogMjc4LCAzMCUsIDQ4JTtcbiAgLS1odWItZGFya2VyOiBoc2woMjc4LCAzNCUsIDMxJSk7XG4gIC0taHViLWRhcmtlci1oc2w6IDI3OCwgMzQlLCAzMSU7XG4gIC0taHViLXRyYW5zcGFyZW50OiBoc2xhKDI3OCwgMzAlLCA0OCUsIDAuNSk7XG4gIC0tb3NzOiBoc2woMiwgNDglLCAzOSUpO1xuICAtLW9zcy1oc2w6IDIsIDQ4JSwgMzklO1xuICAtLW9zcy1kYXJrZXI6IGhzbCgyLCA1MiUsIDI1JSk7XG4gIC0tb3NzLWRhcmtlci1oc2w6IDIsIDUyJSwgMjUlO1xuICAtLWVudGVycHJpc2U6IGhzbCgxNjIsIDI0JSwgMzglKTtcbiAgLS1lbnRlcnByaXNlLWhzbDogMTYyLCAyNCUsIDM4JTtcbiAgLS1lbnRlcnByaXNlLWRhcmtlcjogaHNsKDE2MiwgMjYlLCAyNiUpO1xuICAtLWVudGVycHJpc2UtZGFya2VyLWhzbDogMTYyLCAyNiUsIDI2JTtcbiAgLS12YXVsdDogaHNsKDIyOSwgMjUlLCA0NSUpO1xuICAtLXZhdWx0LWhzbDogMjI5LCAyNSUsIDQ1JTtcbiAgLS12YXVsdC1kYXJrZXI6IGhzbCgyMzAsIDI4JSwgMzElKTtcbiAgLS12YXVsdC1kYXJrZXItaHNsOiAyMzAsIDI4JSwgMzElO1xuICAtLXNlY29uZGFyeTogaHNsKDAsIDMlLCA0MSUpO1xuICAtLXNlY29uZGFyeS1oc2w6IDAsIDMlLCA0MSU7XG4gIC0tc2Vjb25kYXJ5LWRhcmtlcjogaHNsKDAsIDMlLCA0OCUpO1xuICAtLXNlY29uZGFyeS1kYXJrZXItaHNsOiAwLCAzJSwgNDglO1xuICAtLXRleHQ6IGhzbCgwLCAzJSwgMTUlKTtcbiAgLS10ZXh0LWhzbDogMCwgMyUsIDE1JTtcbiAgLS10ZXh0LW11dGVkOiBoc2woMCwgMyUsIDQxJSk7XG4gIC0tdGV4dC1tdXRlZC1oc2w6IDAsIDMlLCA0MSU7XG4gIC0tdGV4dC1saWdodDogaHNsKDAsIDUlLCA2MyUpO1xuICAtLXRleHQtbGlnaHQtaHNsOiAwLCA1JSwgNjMlO1xuICAtLXRleHQtZGFya2VyOiBoc2woMCwgMyUsIDAlKTtcbiAgLS1jYXJkOiBoc2woMCwgMCUsIDEwMCUpO1xuICAtLWNhcmQtaHNsOiAwLCAwJSwgMTAwJTtcbiAgLS1jYXJkLW11dGVkOiBoc2woMCwgMCUsIDk4JSk7XG4gIC0tY2FyZC1tdXRlZC1oc2w6IDAsIDAlLCA5OCU7XG4gIC0tY2FyZC10cmFuc3BhcmVudDogaHNsYSgwLCAwJSwgMTAwJSwgMC45MSk7XG4gIC0taW5mbzogaHNsKDIwNSwgNzQlLCA1MyUpO1xuICAtLWluZm8taHNsOiAyMDUsIDc0JSwgNTMlO1xuICAtLWluZm8tZGFya2VyOiBoc2woMjA1LCA3MSUsIDQxJSk7XG4gIC0taW5mby1kYXJrZXItaHNsOiAyMDUsIDcxJSwgNDElO1xuICAtLXN1Y2Nlc3M6IGhzbCgxMzEsIDMxJSwgNTIlKTtcbiAgLS1zdWNjZXNzLWxpZ2h0OiBoc2woMTMxLCAxMDAlLCA5MCUpO1xuICAtLXN1Y2Nlc3MtaHNsOiAxMzEsIDMxJSwgNTIlO1xuICAtLXN1Y2Nlc3MtZGFya2VyOiBoc2woMTMwLCAzNSUsIDM5JSk7XG4gIC0tc3VjY2Vzcy1kYXJrZXItaHNsOiAxMzAsIDM1JSwgMzklO1xuICAtLXdhcm5pbmc6IGhzbCg0NywgODYlLCA0NyUpO1xuICAtLXdhcm5pbmctaHNsOiA0NywgODYlLCA0NyU7XG4gIC0tYWxlcnQ6IGhzbCgyLCA1OCUsIDQ4JSk7XG4gIC0tYWxlcnQtZGFya2VyOiBoc2woMiwgNjMlLCAzNiUpO1xuICAtLWFsZXJ0LWRhcmtlci1oc2w6IDIsIDYzJSwgMzYlO1xuICAtLWFsZXJ0LWhzbDogMiwgNTglLCA0OCU7XG4gIC0tZ29sZDogaHNsKDUxLCAxMDAlLCA0OCUpO1xuICAtLWdvbGQtZGFya2VyOiBoc2woNTEsIDEwMCUsIDM2JSk7XG4gIC0tZ29sZC1kYXJrZXItaHNsOiA1MSwgMTAwJSwgMzYlO1xuICAtLWdvbGQtaHNsOiA1MSwgMTAwJSwgNDglO1xuICAtLWJnOiBoc2woMCwgNSUsIDkzJSk7XG4gIC0tYmctaHNsOiAwLCA1JSwgOTMlO1xuICAtLWJnLW11dGVkOiBoc2woMCwgNCUsIDg5JSk7XG4gIC0tYmctbXV0ZWQtaHNsOiAwLCA0JSwgODklO1xuICAtLWJnLXdoaXRlOiBoc2woMCwgMCUsIDEwMCUpO1xuICAtLWJnLXdoaXRlLWhzbDogMCwgMCUsIDEwMCU7XG4gIC0tYmctYWN0aXZlOiBoc2xhKDAsIDAlLCAwJSwgMC4xKTtcbiAgLS11cHBlci1ncmFkaWVudDogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCAjYjI1NWI0IDU4LjMzJSwgdmFyKC0tb3NzKSAxMDAlKTtcbiAgLS11cHBlci1ncmFkaWVudC1tb2JpbGU6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgI2IyNTViNCAxMDAlKTtcbiAgLS1ib3JkZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgaHNsYSgyNzgsIDMwJSwgNDglLCAxKSAwJSwgcmdiKDI0MSwgNDgsIDQxKSAxMDAlKTtcbiAgLS1kZXZpY2UtYWN0aXZlOiBoc2xhKDEzMSwgMzElLCA1MiUsIDEpO1xuICAtLWRldmljZS1pbmFjdGl2ZTogaHNsYSgwLCAzJSwgNDElLCAxKTtcbiAgLS1kZXZpY2UtaWRsZTogaHNsYSg0NywgODYlLCA0NyUsIDEpO1xuICAtLWRldmljZS1tb3Rpb246IGhzbGEoMiwgNTglLCA0OCUsIDEpO1xuICAtLW1hcmtlcjogaHNsYSg0NywgODYlLCA0NyUsIDEpO1xuICAtLWxpbms6IHZhcigtLWh1Yik7XG4gIC0tbWVkaWEtY29udHJvbHM6IGhzbGEoMCwgMCUsIDEwMCUsIDEpO1xuICAtLW1lZGlhLWNvbnRyb2xzLWJnOiBoc2xhKDAsIDAlLCAwJSwgMSk7XG4gIC0tbWVkaWEtY29udHJvbHMtYmctbGlnaHQ6IGhzbGEoMCwgMCUsIDAlLCAwLjcpO1xuICAtLW1lZGlhLWJhci1wcm9ncmVzczogaHNsYSgwLCAwJSwgMTAwJSwgMC41KTtcbiAgLS1tZWRpYS1iYXItaG92ZXI6IGhzbGEoMCwgMCUsIDEwMCUsIDAuOCk7XG4gIC0tbWVkaWEtYmFyLWRldGVjdGlvbjogaHNsYSgyNzgsIDMwJSwgNDglLCAxKTtcbiAgLS1tZWRpYS1iYXItZGV0ZWN0aW9uLWhpZ2hsaWdodDogaHNsYSg0NywgODYlLCA0NyUsIDEpO1xuICAtLXJhZGl1czogNHB4O1xuICAtLW1haW4tY29udGVudC1ndXR0ZXI6IDI0cHg7XG4gIC0tZ3JpZC1jb2x1bW5zOiAxZnI7XG59XG46cm9vdCAuZ2FtZTJyZWVsIHtcbiAgLS1odWI6IGhzbCg0OSAxMDAlIDUwJSk7XG4gIC0taHViLWhzbDogNDkgMTAwJSA1MCU7XG4gIC0taHViLWRhcmtlcjogaHNsKDQ5LCAxMDAlLCA0MCUpO1xuICAtLWh1Yi1kYXJrZXItaHNsOiA0OSwgMTAwJSwgNDAlO1xuICAtLW9zczogaHNsKDIsIDQ4JSwgMzklKTtcbiAgLS1vc3MtaHNsOiAyLCA0OCUsIDM5JTtcbiAgLS1vc3MtZGFya2VyOiBoc2woMiwgNTIlLCAyNSUpO1xuICAtLW9zcy1kYXJrZXItaHNsOiAyLCA1MiUsIDI1JTtcbiAgLS11cHBlci1ncmFkaWVudDogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCB2YXIoLS1odWItZGFya2VyKSAxMDAlKTtcbiAgLS11cHBlci1ncmFkaWVudC1tb2JpbGU6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG59XG46cm9vdCAud2RjIHtcbiAgLS1odWI6IGhzbCgwIDAlIDUwJSk7XG4gIC0taHViLWhzbDogMCAwJSA1MCU7XG4gIC0taHViLWRhcmtlcjogaHNsKDAsIDAlLCAwJSk7XG4gIC0taHViLWRhcmtlci1oc2w6IDAsIDAlLCAwJTtcbiAgLS1vc3M6IGhzbCgyLCA0OCUsIDM5JSk7XG4gIC0tb3NzLWhzbDogMiwgNDglLCAzOSU7XG4gIC0tb3NzLWRhcmtlcjogaHNsKDIsIDUyJSwgMjUlKTtcbiAgLS1vc3MtZGFya2VyLWhzbDogMiwgNTIlLCAyNSU7XG4gIC0tdXBwZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG4gIC0tdXBwZXItZ3JhZGllbnQtbW9iaWxlOiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsIHZhcigtLWh1Yi1kYXJrZXIpIDEwMCUpO1xufVxuQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiA3NjlweCkge1xuICA6cm9vdCB7XG4gICAgLS1tYWluLWNvbnRlbnQtZ3V0dGVyOiAzNnB4O1xuICB9XG59XG5AbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6IDEyMTZweCkge1xuICA6cm9vdCB7XG4gICAgLS1tYWluLWNvbnRlbnQtZ3V0dGVyOiA0OHB4O1xuICB9XG59XG5cbmJvZHkuZGFyay10aGVtZSB7XG4gIC0tdGV4dDogaHNsKDAsIDAlLCA5MCUpO1xuICAtLXRleHQtaHNsOiAwLCAwJSwgOTAlO1xuICAtLXRleHQtbXV0ZWQ6IGhzbCgwLCAwJSwgNzAlKTtcbiAgLS10ZXh0LW11dGVkLWhzbDogMCwgMCUsIDcwJTtcbiAgLS10ZXh0LWxpZ2h0OiBoc2woMCwgMCUsIDU1JSk7XG4gIC0tdGV4dC1saWdodC1oc2w6IDAsIDAlLCA1NSU7XG4gIC0tdGV4dC1kYXJrZXI6IGhzbCgwLCAwJSwgMTAwJSk7XG4gIC0tY2FyZDogaHNsKDAsIDAlLCAxOCUpO1xuICAtLWNhcmQtaHNsOiAwLCAwJSwgMTglO1xuICAtLWNhcmQtbXV0ZWQ6IGhzbCgwLCAwJSwgMTUlKTtcbiAgLS1jYXJkLW11dGVkLWhzbDogMCwgMCUsIDE1JTtcbiAgLS1jYXJkLXRyYW5zcGFyZW50OiBoc2xhKDAsIDAlLCAxOCUsIDAuOTEpO1xuICAtLWJnOiBoc2woMCwgMCUsIDEwJSk7XG4gIC0tYmctaHNsOiAwLCAwJSwgMTAlO1xuICAtLWJnLW11dGVkOiBoc2woMCwgMCUsIDIwJSk7XG4gIC0tYmctbXV0ZWQtaHNsOiAwLCAwJSwgMjAlO1xuICAtLWJnLXdoaXRlOiBoc2woMCwgMCUsIDE1JSk7XG4gIC0tYmctd2hpdGUtaHNsOiAwLCAwJSwgMTUlO1xuICAtLWJnLWFjdGl2ZTogaHNsYSgwLCAwJSwgMTAwJSwgMC4xKTtcbiAgLS1saW5rOiBoc2woMCwgMCUsIDEwMCUpO1xufVxuXG5ib2R5LCAuc2lkZWJhci1wYW5lbCwgLmJsb2NrLCAuY2FyZCwgbmF2LCBoZWFkZXIsIC5tYXQtY2FyZCwgLm1hdC1kaWFsb2ctY29udGFpbmVyIHtcbiAgdHJhbnNpdGlvbjogYmFja2dyb3VuZC1jb2xvciAwLjNzIGVhc2UsIGNvbG9yIDAuM3MgZWFzZSwgYm9yZGVyLWNvbG9yIDAuM3MgZWFzZTtcbn1cblxuLypcbiAgVXNhZ2U6XG4gIEBleHRlbmQgJWJveC1zaGFkb3c7XG4qL1xuLm1haW4gdWwubmF2aWdhdGlvbiB7XG4gIGJveC1zaGFkb3c6IDBweCA0cHggMzRweCByZ2JhKDAsIDAsIDAsIDAuMDQpLCAwcHggM3B4IDRweCByZ2JhKDAsIDAsIDAsIDAuMSk7XG59XG5cbi5tYWluIHVsLm5hdmlnYXRpb24gbGkge1xuICB0cmFuc2l0aW9uOiBhbGwgMC4xcztcbn1cblxuQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAxMDI0cHgpIHtcbiAgLm1haW4ge1xuICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgYWxpZ24taXRlbXM6IGZsZXgtc3RhcnQ7XG4gIH1cbn1cbi5tYWluIHVsLm5hdmlnYXRpb24ge1xuICBsaXN0LXN0eWxlOiBub25lO1xuICBtYXJnaW46IDAgMCAyNHB4O1xuICBwYWRkaW5nOiAwO1xuICBiYWNrZ3JvdW5kOiB2YXIoLS1jYXJkKTtcbiAgYm9yZGVyLXJhZGl1czogdmFyKC0tcmFkaXVzKTtcbn1cbkBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogMTAyNHB4KSB7XG4gIC5tYWluIHVsLm5hdmlnYXRpb24ge1xuICAgIGZsZXg6IDAgMCAzMSU7XG4gICAgbWFyZ2luOiAwIDI0cHggMjRweCAwO1xuICAgIHBvc2l0aW9uOiBzdGlja3k7XG4gICAgdG9wOiAyNHB4O1xuICB9XG59XG4ubWFpbiB1bC5uYXZpZ2F0aW9uIGxpIHtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgcGFkZGluZzogMTJweCAyNHB4O1xuICBmb250LXNpemU6IDE1cHg7XG4gIGNvbG9yOiB2YXIoLS10ZXh0LW11dGVkKTtcbiAgbGluZS1oZWlnaHQ6IDI0cHg7XG4gIGN1cnNvcjogcG9pbnRlcjtcbn1cbi5tYWluIHVsLm5hdmlnYXRpb24gbGk6aG92ZXIge1xuICBjb2xvcjogdmFyKC0tdGV4dCk7XG4gIGJhY2tncm91bmQ6IHZhcigtLWNhcmQtbXV0ZWQpO1xufVxuLm1haW4gdWwubmF2aWdhdGlvbiBsaS5hY3RpdmUge1xuICBjb2xvcjogdmFyKC0taHViKTtcbiAgYmFja2dyb3VuZDogaHNsYSh2YXIoLS1odWItaHNsKSwgMC4xKTtcbn1cbi5tYWluIHVsLm5hdmlnYXRpb24gbGkgLm5hbWUge1xuICBtYXJnaW4tbGVmdDogMTJweDtcbn1cbi5tYWluIC5zZXR0aW5ncy1yb3cge1xuICBkaXNwbGF5OiBmbGV4O1xuICBqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWJldHdlZW47XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG59XG4ubWFpbiAudG9nZ2xlLXdyYXBwZXIge1xuICAvKiBSb3VuZGVkIHNsaWRlcnMgKi9cbn1cbi5tYWluIC50b2dnbGUtd3JhcHBlciAudG9nZ2xlIHtcbiAgcG9zaXRpb246IHJlbGF0aXZlO1xuICBkaXNwbGF5OiBmbGV4O1xuICB3aWR0aDogMzJweDtcbiAgaGVpZ2h0OiAxOHB4O1xuICBtYXJnaW46IDA7XG59XG4ubWFpbiAudG9nZ2xlLXdyYXBwZXIgLnRvZ2dsZSBpbnB1dCB7XG4gIGRpc3BsYXk6IG5vbmU7XG59XG4ubWFpbiAudG9nZ2xlLXdyYXBwZXIgLnNsaWRlciB7XG4gIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgY3Vyc29yOiBwb2ludGVyO1xuICB0b3A6IDA7XG4gIGxlZnQ6IDA7XG4gIHJpZ2h0OiAwO1xuICBib3R0b206IDA7XG4gIGJhY2tncm91bmQtY29sb3I6IHZhcigtLXRleHQtbGlnaHQpO1xuICB0cmFuc2l0aW9uOiAwLjRzO1xufVxuLm1haW4gLnRvZ2dsZS13cmFwcGVyIC5zbGlkZXI6OmJlZm9yZSB7XG4gIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgY29udGVudDogXCJcIjtcbiAgaGVpZ2h0OiAxMnB4O1xuICB3aWR0aDogMTJweDtcbiAgbGVmdDogNHB4O1xuICBib3R0b206IDNweDtcbiAgYmFja2dyb3VuZC1jb2xvcjogdmFyKC0tY2FyZCk7XG4gIHRyYW5zaXRpb246IDAuNHM7XG59XG4ubWFpbiAudG9nZ2xlLXdyYXBwZXIgaW5wdXQ6Y2hlY2tlZCArIC5zbGlkZXIge1xuICBiYWNrZ3JvdW5kOiB2YXIoLS1zdWNjZXNzKTtcbn1cbi5tYWluIC50b2dnbGUtd3JhcHBlciBpbnB1dDpmb2N1cyArIC5zbGlkZXIge1xuICBib3gtc2hhZG93OiAwIDAgMXB4ICMyMTk2RjM7XG59XG4ubWFpbiAudG9nZ2xlLXdyYXBwZXIgaW5wdXQ6Y2hlY2tlZCArIC5zbGlkZXI6YmVmb3JlIHtcbiAgdHJhbnNmb3JtOiB0cmFuc2xhdGVYKDEycHgpO1xuICBiYWNrZ3JvdW5kOiB2YXIoLS1jYXJkKTtcbn1cbi5tYWluIC50b2dnbGUtd3JhcHBlciAuc2xpZGVyLnJvdW5kIHtcbiAgYm9yZGVyLXJhZGl1czogMThweDtcbn1cbi5tYWluIC50b2dnbGUtd3JhcHBlciAuc2xpZGVyLnJvdW5kOjpiZWZvcmUge1xuICBib3JkZXItcmFkaXVzOiA1MCU7XG59XG5AbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6IDEwMjRweCkge1xuICAubWFpbiAubWFpbi1jb250ZW50IHtcbiAgICBmbGV4OiAxIDEgMTAwJTtcbiAgfVxufVxuXG46Om5nLWRlZXAgI0xhYmVsRm9vdGVyIC5ibG9jay1mb290ZXIge1xuICBoZWlnaHQ6IDMwMHB4O1xufSIsIkBpbXBvcnQgXCIuLi8uLi8uLi9zY3NzL19hcHAudmFyaWFibGVzLnNjc3NcIjtcblxuLm1haW4ge1xuICAgIEBpbmNsdWRlIGJyZWFrKGQpIHtcbiAgICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgICBhbGlnbi1pdGVtczogZmxleC1zdGFydDtcbiAgICB9XG4gICAgLy8gU2lkZWJhciB3aXRoIGJsb2NrIGxpbmtzXG4gICAgdWwubmF2aWdhdGlvbiB7XG4gICAgICBAZXh0ZW5kICVib3gtc2hhZG93LWJpZ2dlcjtcbiAgICAgIGxpc3Qtc3R5bGU6IG5vbmU7XG4gICAgICBtYXJnaW46IDAgMCBzaXplKDIpO1xuICAgICAgcGFkZGluZzogMDtcbiAgICAgIGJhY2tncm91bmQ6IHZhcigtLWNhcmQpO1xuICAgICAgYm9yZGVyLXJhZGl1czogdmFyKC0tcmFkaXVzKTtcbiAgICAgIEBpbmNsdWRlIGJyZWFrKGQpIHtcbiAgICAgICAgZmxleDogMCAwIDMxJTtcbiAgICAgICAgbWFyZ2luOiAwIHNpemUoMikgc2l6ZSgyKSAwO1xuICAgICAgICBwb3NpdGlvbjogc3RpY2t5O1xuICAgICAgICB0b3A6IHNpemUoMik7XG4gICAgICB9XG4gICAgICBsaSB7XG4gICAgICAgIEBleHRlbmQgJXRmeDtcbiAgICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgICAgICAgcGFkZGluZzogc2l6ZSgxKSBzaXplKDIpO1xuICAgICAgICBmb250LXNpemU6IDE1cHg7XG4gICAgICAgIGNvbG9yOiB2YXIoLS10ZXh0LW11dGVkKTtcbiAgICAgICAgbGluZS1oZWlnaHQ6IHNpemUoMik7XG4gICAgICAgIGN1cnNvcjogcG9pbnRlcjtcbiAgICAgICAgJjpob3ZlciB7IGNvbG9yOiB2YXIoLS10ZXh0KTsgYmFja2dyb3VuZDogdmFyKC0tY2FyZC1tdXRlZCk7IH1cbiAgICAgICAgJi5hY3RpdmUge1xuICAgICAgICAgIGNvbG9yOiB2YXIoLS1odWIpO1xuICAgICAgICAgIGJhY2tncm91bmQ6IGhzbGEodmFyKC0taHViLWhzbCksIDAuMSk7XG4gICAgICAgIH1cbiAgICAgICAgLm5hbWUgeyBtYXJnaW4tbGVmdDogc2l6ZSgxKTsgfVxuICAgICAgfVxuICAgIH1cblxuICAgIC5zZXR0aW5ncy1yb3cge1xuICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgIGp1c3RpZnktY29udGVudDogc3BhY2UtYmV0d2VlbjtcbiAgICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICAgfVxuXG4gICAgLy8gVG9nZ2xlIHN3aXRjaCBzdHlsZXMgKGNvcGllZCBmcm9tIHNsaWRlciBjb21wb25lbnQpXG4gICAgLnRvZ2dsZS13cmFwcGVyIHtcbiAgICAgIC50b2dnbGUge1xuICAgICAgICBwb3NpdGlvbjogcmVsYXRpdmU7XG4gICAgICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgICAgIHdpZHRoOiAzMnB4O1xuICAgICAgICBoZWlnaHQ6IDE4cHg7XG4gICAgICAgIG1hcmdpbjogMDtcbiAgICAgICAgaW5wdXQge1xuICAgICAgICAgIGRpc3BsYXk6IG5vbmU7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgLnNsaWRlciB7XG4gICAgICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgICAgICAgY3Vyc29yOiBwb2ludGVyO1xuICAgICAgICB0b3A6IDA7XG4gICAgICAgIGxlZnQ6IDA7XG4gICAgICAgIHJpZ2h0OiAwO1xuICAgICAgICBib3R0b206IDA7XG4gICAgICAgIGJhY2tncm91bmQtY29sb3I6IHZhcigtLXRleHQtbGlnaHQpO1xuICAgICAgICB0cmFuc2l0aW9uOiAuNHM7XG4gICAgICAgICY6OmJlZm9yZSB7XG4gICAgICAgICAgcG9zaXRpb246IGFic29sdXRlO1xuICAgICAgICAgIGNvbnRlbnQ6IFwiXCI7XG4gICAgICAgICAgaGVpZ2h0OiAxMnB4O1xuICAgICAgICAgIHdpZHRoOiAxMnB4O1xuICAgICAgICAgIGxlZnQ6IDRweDtcbiAgICAgICAgICBib3R0b206IDNweDtcbiAgICAgICAgICBiYWNrZ3JvdW5kLWNvbG9yOiB2YXIoLS1jYXJkKTtcbiAgICAgICAgICB0cmFuc2l0aW9uOiAuNHM7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgaW5wdXQ6Y2hlY2tlZCArIC5zbGlkZXIge1xuICAgICAgICBiYWNrZ3JvdW5kOiB2YXIoLS1zdWNjZXNzKTtcbiAgICAgIH1cblxuICAgICAgaW5wdXQ6Zm9jdXMgKyAuc2xpZGVyIHtcbiAgICAgICAgYm94LXNoYWRvdzogMCAwIDFweCAjMjE5NkYzO1xuICAgICAgfVxuXG4gICAgICBpbnB1dDpjaGVja2VkICsgLnNsaWRlcjpiZWZvcmUge1xuICAgICAgICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVgoMTJweCk7XG4gICAgICAgIGJhY2tncm91bmQ6IHZhcigtLWNhcmQpO1xuICAgICAgfVxuXG4gICAgICAvKiBSb3VuZGVkIHNsaWRlcnMgKi9cbiAgICAgIC5zbGlkZXIucm91bmQge1xuICAgICAgICBib3JkZXItcmFkaXVzOiAxOHB4O1xuICAgICAgICAmOjpiZWZvcmUge1xuICAgICAgICAgIGJvcmRlci1yYWRpdXM6IDUwJTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgXG5cbiAgICAvLyBNYWluIGNvbnRlbnQgYXJlYVxuICAgIC5tYWluLWNvbnRlbnQge1xuICAgICAgICBAaW5jbHVkZSBicmVhayhkKSB7XG4gICAgICAgIGZsZXg6IDEgMSAxMDAlO1xuICAgICAgICB9XG4gICAgfVxufVxuXG46Om5nLWRlZXAgI0xhYmVsRm9vdGVyIC5ibG9jay1mb290ZXJ7XG4gICAgaGVpZ2h0OiAzMDBweFxufSJdfQ== */");

/***/ }),

/***/ "./src/app/home/settings/settings.component.ts":
/*!*****************************************************!*\
  !*** ./src/app/home/settings/settings.component.ts ***!
  \*****************************************************/
/*! exports provided: SettingsComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "SettingsComponent", function() { return SettingsComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/forms */ "./node_modules/@angular/forms/fesm5/forms.js");
/* harmony import */ var _ngrx_store__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @ngrx/store */ "./node_modules/@ngrx/store/fesm5/store.js");
/* harmony import */ var _store__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./store */ "./src/app/home/settings/store/index.ts");
/* harmony import */ var _store_actions__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./store/actions */ "./src/app/home/settings/store/actions.ts");
/* harmony import */ var _store_labels_actions__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./store/labels/actions */ "./src/app/home/settings/store/labels/actions.ts");
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! rxjs */ "./node_modules/rxjs/_esm5/index.js");
/* harmony import */ var _profile_store__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../profile/store */ "./src/app/home/profile/store/index.ts");
/* harmony import */ var _environments_environment__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../../environments/environment */ "./src/environments/environment.ts");
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! rxjs/operators */ "./node_modules/rxjs/_esm5/operators/index.js");











var SettingsComponent = /** @class */ (function () {
    function SettingsComponent(store, fb) {
        this.store = store;
        this.fb = fb;
        this.isDemo = _environments_environment__WEBPACK_IMPORTED_MODULE_9__["environment"].demo;
        this.profile$ = this.store.select(_profile_store__WEBPACK_IMPORTED_MODULE_8__["getProfile"]);
        this.labels$ = this.store.pipe(Object(_ngrx_store__WEBPACK_IMPORTED_MODULE_3__["select"])(_store__WEBPACK_IMPORTED_MODULE_4__["selectAllLabels"]));
        this.settingsUpdating$ = this.store.pipe(Object(_ngrx_store__WEBPACK_IMPORTED_MODULE_3__["select"])(_store__WEBPACK_IMPORTED_MODULE_4__["selectSettingsUpdating"]));
        this.settingsUpdateSuccess$ = this.store.pipe(Object(_ngrx_store__WEBPACK_IMPORTED_MODULE_3__["select"])(_store__WEBPACK_IMPORTED_MODULE_4__["selectSettingsUpdateSuccess"]));
        this.settingsUpdateError$ = this.store.pipe(Object(_ngrx_store__WEBPACK_IMPORTED_MODULE_3__["select"])(_store__WEBPACK_IMPORTED_MODULE_4__["selectSettingsUpdateError"]));
        this.subscriptions = new rxjs__WEBPACK_IMPORTED_MODULE_7__["Subscription"]();
        this.selectedPage = "labels";
        this.floorPlanName = _environments_environment__WEBPACK_IMPORTED_MODULE_9__["kerberosConfig"].floorPlanName || "Floor Plan";
        this.dynamicPopoverId = 'mypopover-' + Math.random().toString(36).substr(2, 9);
        this.floorPlanSettingsForm = this.fb.group({
            hideFloorPlanLabels: [false]
        });
    }
    SettingsComponent.prototype.ngOnInit = function () {
        var _this = this;
        this.profileSubscription = this.profile$
            .pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_10__["filter"])(function (p) { return !!p && !!p.user; }))
            .subscribe(function (p) {
            _this.user = p.user;
            var hideLabels = !!(p.user.profileSettings && p.user.profileSettings.defaultFloorPlanLabelsHidden);
            _this.floorPlanSettingsForm.patchValue({ hideFloorPlanLabels: hideLabels }, { emitEvent: false });
        });
        this.subscriptions.add(this.profileSubscription);
        this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_5__["LoadLabels"]());
        this.labels$ = this.store.pipe(Object(_ngrx_store__WEBPACK_IMPORTED_MODULE_3__["select"])(_store__WEBPACK_IMPORTED_MODULE_4__["selectAllLabels"]));
        this.error$ = this.store.pipe(Object(_ngrx_store__WEBPACK_IMPORTED_MODULE_3__["select"])(_store__WEBPACK_IMPORTED_MODULE_4__["selectLabelsError"]));
        this.subscriptions.add(this.settingsUpdateSuccess$.subscribe(function (success) {
            if (success) {
                //  console.log('Settings updated successfully');
            }
        }));
        this.subscriptions.add(this.profile$
            .pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_10__["filter"])(function (p) { return !!p && !!p.user; }), Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_10__["map"])(function (p) { return !!(p.user.profileSettings && p.user.profileSettings.defaultFloorPlanLabelsHidden); }), Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_10__["distinctUntilChanged"])())
            .subscribe(function (apiHide) {
            var ctrl = _this.floorPlanSettingsForm.get('hideFloorPlanLabels');
            if (!ctrl) {
                return;
            }
            var current = !!ctrl.value;
            if (current !== apiHide) {
                ctrl.patchValue(apiHide, { emitEvent: false });
            }
        }));
        // Auto-update settings when slider toggles
        this.subscriptions.add(this.floorPlanSettingsForm
            .get('hideFloorPlanLabels')
            .valueChanges.pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_10__["distinctUntilChanged"])())
            .subscribe(function (hide) {
            if (!_this.user) {
                return;
            }
            var settingsPayload = {
                username: _this.user.username,
                profileSettings: {
                    defaultFloorPlanLabelsHidden: !!hide
                }
            };
            _this.updateUserSettings(settingsPayload);
        }));
    };
    SettingsComponent.prototype.selectPage = function (page) {
        this.selectedPage = page;
    };
    SettingsComponent.prototype.isSelectedPage = function (page) {
        return this.selectedPage === page;
    };
    SettingsComponent.prototype.addLabel = function (label) {
        if (this.isDemo) {
            return;
        }
        this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_5__["AddLabel"](label));
    };
    SettingsComponent.prototype.deleteLabel = function (id) {
        if (this.isDemo) {
            return;
        }
        this.store.dispatch(new _store_labels_actions__WEBPACK_IMPORTED_MODULE_6__["DeleteLabel"](id));
    };
    SettingsComponent.prototype.updateLabel = function (label) {
        if (this.isDemo) {
            return;
        }
        this.store.dispatch(new _store_labels_actions__WEBPACK_IMPORTED_MODULE_6__["UpdateLabel"](label));
    };
    SettingsComponent.prototype.updateUserSettings = function (settings) {
        if (this.isDemo) {
            return;
        }
        this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_5__["UpdateUserSettings"](settings));
    };
    SettingsComponent.prototype.isUpdatingSettings = function () {
        return this.settingsUpdating$;
    };
    SettingsComponent.prototype.hasUpdateSucceeded = function () {
        return this.settingsUpdateSuccess$;
    };
    SettingsComponent.prototype.getUpdateError = function () {
        return this.settingsUpdateError$;
    };
    SettingsComponent.prototype.onFloorPlanSettingsSubmit = function () {
        if (this.floorPlanSettingsForm.valid) {
            var formValues = this.floorPlanSettingsForm.value;
            var settingsPayload = {
                username: this.user && this.user.username,
                profileSettings: {
                    defaultFloorPlanLabelsHidden: formValues.hideFloorPlanLabels
                }
            };
            this.updateUserSettings(settingsPayload);
        }
    };
    SettingsComponent.prototype.ngOnDestroy = function () {
        this.subscriptions.unsubscribe();
    };
    SettingsComponent.ctorParameters = function () { return [
        { type: _ngrx_store__WEBPACK_IMPORTED_MODULE_3__["Store"] },
        { type: _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormBuilder"] }
    ]; };
    SettingsComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
            selector: 'app-settings',
            template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! raw-loader!./settings.component.html */ "./node_modules/raw-loader/dist/cjs.js!./src/app/home/settings/settings.component.html")).default,
            styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! ./settings.component.scss */ "./src/app/home/settings/settings.component.scss")).default]
        }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:paramtypes", [_ngrx_store__WEBPACK_IMPORTED_MODULE_3__["Store"], _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormBuilder"]])
    ], SettingsComponent);
    return SettingsComponent;
}());



/***/ }),

/***/ "./src/app/home/settings/settings.module.ts":
/*!**************************************************!*\
  !*** ./src/app/home/settings/settings.module.ts ***!
  \**************************************************/
/*! exports provided: SettingsModule */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "SettingsModule", function() { return SettingsModule; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common */ "./node_modules/@angular/common/fesm5/common.js");
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/forms */ "./node_modules/@angular/forms/fesm5/forms.js");
/* harmony import */ var _settings_routes__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./settings.routes */ "./src/app/home/settings/settings.routes.ts");
/* harmony import */ var src_app_shared_widgets_widget_module__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! src/app/shared/widgets/widget.module */ "./src/app/shared/widgets/widget.module.ts");






var SettingsModule = /** @class */ (function () {
    function SettingsModule() {
    }
    SettingsModule = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"])({
            imports: [
                _settings_routes__WEBPACK_IMPORTED_MODULE_4__["SettingsRoutes"].getAppRoutes(),
                _angular_common__WEBPACK_IMPORTED_MODULE_2__["CommonModule"],
                _angular_forms__WEBPACK_IMPORTED_MODULE_3__["ReactiveFormsModule"],
                src_app_shared_widgets_widget_module__WEBPACK_IMPORTED_MODULE_5__["WidgetModule"]
            ],
            entryComponents: _settings_routes__WEBPACK_IMPORTED_MODULE_4__["SettingsRoutes"].getEntryComponents(),
            declarations: _settings_routes__WEBPACK_IMPORTED_MODULE_4__["SettingsRoutes"].getDeclarations()
        })
    ], SettingsModule);
    return SettingsModule;
}());



/***/ }),

/***/ "./src/app/home/settings/settings.routes.ts":
/*!**************************************************!*\
  !*** ./src/app/home/settings/settings.routes.ts ***!
  \**************************************************/
/*! exports provided: SettingsRoutes */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "SettingsRoutes", function() { return SettingsRoutes; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/router */ "./node_modules/@angular/router/fesm5/router.js");
/* harmony import */ var _settings_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./settings.component */ "./src/app/home/settings/settings.component.ts");



var SettingsRoutes = /** @class */ (function () {
    function SettingsRoutes() {
    }
    SettingsRoutes.getEntryComponents = function () {
        return [];
    };
    SettingsRoutes.getDeclarations = function () {
        return [
            _settings_component__WEBPACK_IMPORTED_MODULE_2__["SettingsComponent"]
        ];
    };
    SettingsRoutes.getAppRoutes = function () {
        return _angular_router__WEBPACK_IMPORTED_MODULE_1__["RouterModule"].forChild([
            {
                path: '',
                component: _settings_component__WEBPACK_IMPORTED_MODULE_2__["SettingsComponent"]
            },
        ]);
    };
    return SettingsRoutes;
}());



/***/ })

}]);
//# sourceMappingURL=settings-settings-module.js.map