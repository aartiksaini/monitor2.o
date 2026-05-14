(window["webpackJsonp"] = window["webpackJsonp"] || []).push([["channels-channels-module"],{

/***/ "./node_modules/raw-loader/dist/cjs.js!./src/app/home/channels/blocks/alexa/alexa.component.html":
/*!*******************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/home/channels/blocks/alexa/alexa.component.html ***!
  \*******************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("<div *ngIf=\"alexaChannel\" class=\"channel\">\n  <!-- Overview -->\n  <div *ngIf=\"!showSettings\" class=\"view\">\n    <div class=\"header\">\n      <div class=\"logo\">\n        <img src=\"/assets/images/alexa.png\"/>\n      </div>\n      <h1>Alexa</h1>\n      <p>Send notifications to your Amazon Echo</p>\n    </div>\n    <div class=\"actions\">\n      <div class=\"left\">\n        <SliderField [change]=\"toggleEnable\" [value]=\"alexaChannel.enabled\"></SliderField>\n        <div *ngIf=\"alexaChannel.enabled\">Active</div>\n        <div *ngIf=\"!alexaChannel.enabled\">Inactive</div>\n      </div>\n      <div class=\"right\">\n        <ButtonField *ngIf=\"showInfo\" type=\"outlined\" action=\"info-circle\" title=\"How to setup\" (click)=\"openHelp()\"></ButtonField>\n        <ButtonField type=\"outlined\" action=\"filter\" title=\"Configure channel\" (click)=\"openSettings()\"></ButtonField>\n      </div>\n    </div>\n  </div>\n\n  <!-- Settings view -->\n  <div *ngIf=\"showSettings\" class=\"settings\">\n    <form novalidate [formGroup]=\"alexaForm\" (ngSubmit)=\"updateAlexa()\">\n      <div class=\"header\">\n        <label>\n          Alexa token\n          <input type=\"text\" [value]=\"alexaChannel.accesscode\" placeholder=\"Enter your Alexa token\" formControlName=\"accesscode\">\n        </label>\n      </div>\n      <div class=\"actions\">\n        <div class=\"left\">\n          <ButtonField type=\"outlined\" action=\"cross\"\n                       (click)=\"closeSettings()\"></ButtonField>\n          <ButtonField type=\"outlined\" [ngClass]=\"(!alexaIsValid) ? 'invalid' : 'valid'\"\n                       [disabled]=\"!alexaIsValid\"\n                       text=\"Test\"\n                       (click)=\"test()\"></ButtonField>\n        </div>\n        <div class=\"right\">\n          <ButtonField [ngClass]=\"(!alexaForm.valid) ? 'invalid' : 'valid'\"\n                       [disabled]=\"!alexaForm.valid\"\n                       action=\"save\"\n                       text=\"Save\"></ButtonField>\n        </div>\n      </div>\n    </form>\n  </div>\n</div>\n\n");

/***/ }),

/***/ "./node_modules/raw-loader/dist/cjs.js!./src/app/home/channels/blocks/browser/browser.component.html":
/*!***********************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/home/channels/blocks/browser/browser.component.html ***!
  \***********************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("<div class=\"channel\">\n  <!-- Overview -->\n  <div class=\"view\">\n    <div class=\"header\">\n      <div class=\"logo\">\n        <img src=\"/assets/images/chrome.png\"/>\n      </div>\n      <h1>Browser</h1>\n      <p>Show notifications inside the web app</p>\n    </div>\n    <div class=\"actions\">\n      <div class=\"left solo\">\n        <SliderField [disabled]=\"true\" [value]=\"true\"></SliderField>\n        <div>Always active</div>\n      </div>\n    </div>\n  </div>\n</div>\n");

/***/ }),

/***/ "./node_modules/raw-loader/dist/cjs.js!./src/app/home/channels/blocks/channelnothere/channelnothere.component.html":
/*!*************************************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/home/channels/blocks/channelnothere/channelnothere.component.html ***!
  \*************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("<div class=\"col-lg-4 channel\">\n  <div class=\"card channelnothere\">\n    <div class=\"card-block\">\n\n      <!-- Overview -->\n      <div *ngIf=\"!showSettings\" class=\"view\">\n        <div class=\"configure\" (click)=\"openSettings()\">\n          <i class=\"fa fa-plus\"></i>\n        </div>\n        <div class=\"logo\">\n          <i class=\"fa fa-meh-o\"></i>\n        </div>\n        <h1>Channel not here?</h1>\n        <p>Tell us which channel you would like to see here.</p>\n      </div>\n\n      <!-- Settings view -->\n      <div *ngIf=\"showSettings\" class=\"settings\">\n        <div class=\"close-settings\">\n          <a (click)=\"closeSettings()\">+</a>\n        </div>\n\n        <form novalidate [formGroup]=\"channelnothereForm\" (ngSubmit)=\"sendFeedback()\">\n          <mat-form-field class=\"full-width\">\n            <textarea matInput formControlName=\"description\" placeholder=\"What are you thinking?\"></textarea>\n          </mat-form-field>\n          <button class=\"save\" type=\"submit\"  [ngClass]=\"(!channelnothereForm.valid) ? 'invalid' : 'valid'\" [disabled]=\"!channelnothereForm.valid\">Send feedback</button>\n        </form>\n      </div>\n    </div>\n  </div>\n</div>\n");

/***/ }),

/***/ "./node_modules/raw-loader/dist/cjs.js!./src/app/home/channels/blocks/email/email.component.html":
/*!*******************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/home/channels/blocks/email/email.component.html ***!
  \*******************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("<div *ngIf=\"emailChannel\" class=\"channel\">\n  <!-- Overview -->\n  <div *ngIf=\"!showSettings\" class=\"view\">\n    <div class=\"header\">\n      <div class=\"logo\">\n        <img src=\"/assets/images/gmail.png\"/>\n      </div>\n      <h1>Email</h1>\n      <p>Get notified through e-mail messages</p>\n    </div>\n    <div class=\"actions\">\n      <div class=\"left\">\n        <SliderField [change]=\"toggleEnable\" [value]=\"emailChannel.enabled\"></SliderField>\n        <div *ngIf=\"emailChannel.enabled\">Active</div>\n        <div *ngIf=\"!emailChannel.enabled\">Inactive</div>\n      </div>\n      <div class=\"right\">\n        <ButtonField *ngIf=\"showInfo\" type=\"outlined\" action=\"info-circle\" title=\"How to setup\" (click)=\"openHelp()\"></ButtonField>\n        <ButtonField type=\"outlined\" action=\"filter\" title=\"Configure channel\" (click)=\"openSettings()\"></ButtonField>\n      </div>\n    </div>\n  </div>\n\n  <!-- Settings view -->\n  <div *ngIf=\"showSettings\" class=\"settings\">\n    <form novalidate [formGroup]=\"emailForm\" (ngSubmit)=\"updateEmail()\">\n      <div class=\"header\">\n        <label>\n          Email address\n          <input type=\"text\" [value]=\"emailChannel.address\" placeholder=\"Enter an email address\" formControlName=\"email\">\n        </label>\n      </div>\n      <div class=\"actions\">\n        <div class=\"left\">\n          <ButtonField type=\"outlined\" action=\"cross\"\n                       (click)=\"closeSettings()\"></ButtonField>\n          <ButtonField type=\"outlined\" [ngClass]=\"(!emailIsValid) ? 'invalid' : 'valid'\"\n                       [disabled]=\"!emailIsValid\"\n                       text=\"Test\"\n                       (click)=\"test()\"></ButtonField>\n        </div>\n        <div class=\"right\">\n          <ButtonField [ngClass]=\"(!emailForm.valid) ? 'invalid' : 'valid'\"\n                       [disabled]=\"!emailForm.valid\"\n                       action=\"save\"\n                       text=\"Save\"></ButtonField>\n        </div>\n      </div>\n    </form>\n  </div>\n</div>\n");

/***/ }),

/***/ "./node_modules/raw-loader/dist/cjs.js!./src/app/home/channels/blocks/help/help.component.html":
/*!*****************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/home/channels/blocks/help/help.component.html ***!
  \*****************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("<div class=\"embed-container\">\n  <iframe [src]=\"url\" frameborder=\"0\" webkitallowfullscreen mozallowfullscreen allowfullscreen></iframe>\n</div>\n");

/***/ }),

/***/ "./node_modules/raw-loader/dist/cjs.js!./src/app/home/channels/blocks/ifttt/ifttt.component.html":
/*!*******************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/home/channels/blocks/ifttt/ifttt.component.html ***!
  \*******************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("<div *ngIf=\"iftttChannel\" class=\"channel\">\n  <!-- Overview -->\n  <div *ngIf=\"!showSettings\" class=\"view\">\n    <div class=\"header\">\n      <div class=\"logo\">\n        <img src=\"/assets/images/ifttt.png\"/>\n      </div>\n      <h1>IFTTT</h1>\n      <p>Send events to your IFTTT account</p>\n    </div>\n    <div class=\"actions\">\n      <div class=\"left\">\n        <SliderField [change]=\"toggleEnable\" [value]=\"iftttChannel.enabled\"></SliderField>\n        <div *ngIf=\"iftttChannel.enabled\">Active</div>\n        <div *ngIf=\"!iftttChannel.enabled\">Inactive</div>\n      </div>\n      <div class=\"right\">\n        <!--ButtonField type=\"outlined\" action=\"info-circle\" title=\"How to setup\" (click)=\"openHelp()\"></ButtonField-->\n        <ButtonField type=\"outlined\" action=\"filter\" title=\"Configure channel\" (click)=\"openSettings()\"></ButtonField>\n      </div>\n    </div>\n  </div>\n\n  <!-- Settings view -->\n  <div *ngIf=\"showSettings\" class=\"settings\">\n    <form novalidate [formGroup]=\"iftttForm\" (ngSubmit)=\"updateIfttt()\">\n      <div class=\"header\">\n        <label>\n          Bot Token\n          <input type=\"text\" [value]=\"iftttChannel.token\" placeholder=\"Your token\" formControlName=\"token\">\n        </label>\n      </div>\n      <div class=\"actions\">\n        <div class=\"left\">\n          <ButtonField type=\"outlined\" action=\"cross\"\n                       (click)=\"closeSettings()\"></ButtonField>\n          <ButtonField type=\"outlined\" [ngClass]=\"(!iftttIsValid) ? 'invalid' : 'valid'\"\n                       [disabled]=\"!iftttIsValid\"\n                       text=\"Test\"\n                       (click)=\"test()\"></ButtonField>\n        </div>\n        <div class=\"right\">\n          <ButtonField [ngClass]=\"(!iftttForm.valid) ? 'invalid' : 'valid'\"\n                       [disabled]=\"!iftttForm.valid\"\n                       action=\"save\"\n                       text=\"Save\"></ButtonField>\n        </div>\n      </div>\n    </form>\n  </div>\n</div>\n\n");

/***/ }),

/***/ "./node_modules/raw-loader/dist/cjs.js!./src/app/home/channels/blocks/pushbullet/pushbullet.component.html":
/*!*****************************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/home/channels/blocks/pushbullet/pushbullet.component.html ***!
  \*****************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("<div *ngIf=\"pushbulletChannel\" class=\"channel\">\n  <!-- Overview -->\n  <div *ngIf=\"!showSettings\" class=\"view\">\n    <div class=\"header\">\n      <div class=\"logo\">\n        <img src=\"/assets/images/pushbullet.png\"/>\n      </div>\n      <h1>Pushbullet</h1>\n      <p>Send notifications to all your devices</p>\n    </div>\n    <div class=\"actions\">\n      <div class=\"left\">\n        <SliderField [change]=\"toggleEnable\" [value]=\"pushbulletChannel.enabled\"></SliderField>\n        <div *ngIf=\"pushbulletChannel.enabled\">Active</div>\n        <div *ngIf=\"!pushbulletChannel.enabled\">Inactive</div>\n      </div>\n      <div class=\"right\">\n        <ButtonField *ngIf=\"showInfo\" type=\"outlined\" action=\"info-circle\" title=\"How to setup\" (click)=\"openHelp()\"></ButtonField>\n        <ButtonField type=\"outlined\" action=\"filter\" title=\"Configure channel\" (click)=\"openSettings()\"></ButtonField>\n      </div>\n    </div>\n  </div>\n\n  <!-- Settings view -->\n  <div *ngIf=\"showSettings\" class=\"settings\">\n    <form novalidate [formGroup]=\"pushbulletForm\" (ngSubmit)=\"updatePushbullet()\">\n      <div class=\"header\">\n        <label>\n          Pushbullet Token\n          <input type=\"text\" [value]=\"pushbulletChannel.apikey\" placeholder=\"Enter your API key\" formControlName=\"apikey\">\n        </label>\n      </div>\n      <div class=\"actions\">\n        <div class=\"left\">\n          <ButtonField type=\"outlined\" action=\"cross\"\n                       (click)=\"closeSettings()\"></ButtonField>\n          <ButtonField type=\"outlined\" [ngClass]=\"(!pushbulletIsValid) ? 'invalid' : 'valid'\"\n                       [disabled]=\"!pushbulletIsValid\"\n                       text=\"Test\"\n                       (click)=\"test()\"></ButtonField>\n        </div>\n        <div class=\"right\">\n          <ButtonField [ngClass]=\"(!pushbulletForm.valid) ? 'invalid' : 'valid'\"\n                       [disabled]=\"!pushbulletForm.valid\"\n                       action=\"save\"\n                       text=\"Save\"></ButtonField>\n        </div>\n      </div>\n    </form>\n  </div>\n</div>\n\n");

/***/ }),

/***/ "./node_modules/raw-loader/dist/cjs.js!./src/app/home/channels/blocks/pushover/pushover.component.html":
/*!*************************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/home/channels/blocks/pushover/pushover.component.html ***!
  \*************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("<div *ngIf=\"pushoverChannel\" class=\"channel\">\n  <!-- Overview -->\n  <div *ngIf=\"!showSettings\" class=\"view\">\n    <div class=\"header\">\n      <div class=\"logo\">\n        <img src=\"/assets/images/pushover.png\"/>\n      </div>\n      <h1>Pushover</h1>\n      <p>Send pushover notifications</p>\n    </div>\n    <div class=\"actions\">\n      <div class=\"left\">\n        <SliderField [change]=\"toggleEnable\" [value]=\"pushoverChannel.enabled\"></SliderField>\n        <div *ngIf=\"pushoverChannel.enabled\">Active</div>\n        <div *ngIf=\"!pushoverChannel.enabled\">Inactive</div>\n      </div>\n      <div class=\"right\">\n        <!--ButtonField type=\"outlined\" action=\"info-circle\" title=\"How to setup\" (click)=\"openHelp()\"></ButtonField-->\n        <ButtonField type=\"outlined\" action=\"filter\" title=\"Configure channel\" (click)=\"openSettings()\"></ButtonField>\n      </div>\n    </div>\n  </div>\n\n  <!-- Settings view -->\n  <div *ngIf=\"showSettings\" class=\"settings\">\n    <form novalidate [formGroup]=\"pushoverForm\" (ngSubmit)=\"updatePushover()\">\n      <div class=\"header\">\n        <label>\n          API key\n          <input type=\"text\" [value]=\"pushoverChannel.apikey\" placeholder=\"Enter your API key\" formControlName=\"apikey\">\n        </label>\n        <label>\n          Send to\n          <input type=\"text\" [value]=\"pushoverChannel.sendto\" placeholder=\"Send to\" formControlName=\"sendto\">\n        </label>\n      </div>\n      <div class=\"actions\">\n        <div class=\"left\">\n          <ButtonField type=\"outlined\" action=\"cross\"\n                       (click)=\"closeSettings()\"></ButtonField>\n          <ButtonField type=\"outlined\" [ngClass]=\"(!pushoverIsValid) ? 'invalid' : 'valid'\"\n                       [disabled]=\"!pushoverIsValid\"\n                       text=\"Test\"\n                       (click)=\"test()\"></ButtonField>\n        </div>\n        <div class=\"right\">\n          <ButtonField [ngClass]=\"(!pushoverForm.valid) ? 'invalid' : 'valid'\"\n                       [disabled]=\"!pushoverForm.valid\"\n                       action=\"save\"\n                       text=\"Save\"></ButtonField>\n        </div>\n      </div>\n    </form>\n  </div>\n</div>\n");

/***/ }),

/***/ "./node_modules/raw-loader/dist/cjs.js!./src/app/home/channels/blocks/slack/slack.component.html":
/*!*******************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/home/channels/blocks/slack/slack.component.html ***!
  \*******************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("<div *ngIf=\"slackChannel\" class=\"channel\">\n  <!-- Overview -->\n  <div *ngIf=\"!showSettings\" class=\"view\">\n    <div class=\"header\">\n      <div class=\"logo\">\n        <img src=\"/assets/images/slack.png\"/>\n      </div>\n      <h1>Slack</h1>\n      <p>Post notifications to your slack channel</p>\n    </div>\n    <div class=\"actions\">\n      <div class=\"left\">\n        <SliderField [change]=\"toggleEnable\" [value]=\"slackChannel.enabled\"></SliderField>\n        <div *ngIf=\"slackChannel.enabled\">Active</div>\n        <div *ngIf=\"!slackChannel.enabled\">Inactive</div>\n      </div>\n      <div class=\"right\">\n        <ButtonField *ngIf=\"showInfo\" type=\"outlined\" action=\"info-circle\" title=\"How to setup\" (click)=\"openHelp()\"></ButtonField>\n        <ButtonField type=\"outlined\" action=\"filter\" title=\"Configure channel\" (click)=\"openSettings()\"></ButtonField>\n      </div>\n    </div>\n  </div>\n\n  <!-- Settings view -->\n  <div *ngIf=\"showSettings\" class=\"settings\">\n    <form novalidate [formGroup]=\"slackForm\" (ngSubmit)=\"updateSlack()\">\n      <div class=\"header\">\n        <label>\n          Hook\n          <input type=\"text\" [value]=\"slackChannel.hook\" placeholder=\"Your Slack hook\" formControlName=\"hook\">\n        </label>\n        <label>\n          Bot name\n          <input type=\"text\" [value]=\"slackChannel.username\" placeholder=\"The bot name\" formControlName=\"username\">\n        </label>\n      </div>\n      <div class=\"actions\">\n        <div class=\"left\">\n          <ButtonField type=\"outlined\" action=\"cross\"\n                       (click)=\"closeSettings()\"></ButtonField>\n          <ButtonField type=\"outlined\" [ngClass]=\"(!slackIsValid) ? 'invalid' : 'valid'\"\n                       [disabled]=\"!slackIsValid\"\n                       text=\"Test\"\n                       (click)=\"test()\"></ButtonField>\n        </div>\n        <div class=\"right\">\n          <ButtonField [ngClass]=\"(!slackForm.valid) ? 'invalid' : 'valid'\"\n                       [disabled]=\"!slackForm.valid\"\n                       action=\"save\"\n                       text=\"Save\"></ButtonField>\n        </div>\n      </div>\n    </form>\n  </div>\n</div>\n");

/***/ }),

/***/ "./node_modules/raw-loader/dist/cjs.js!./src/app/home/channels/blocks/sms/sms.component.html":
/*!***************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/home/channels/blocks/sms/sms.component.html ***!
  \***************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("<div *ngIf=\"smsChannel\" class=\"channel\">\n  <!-- Overview -->\n  <div *ngIf=\"!showSettings\" class=\"view\">\n    <div class=\"header\">\n      <div class=\"logo\">\n        <img src=\"/assets/images/sms.png\"/>\n      </div>\n      <h1>Sms</h1>\n      <p>Send events to a mobile number using Twilio</p>\n    </div>\n    <div class=\"actions\">\n      <div class=\"left\">\n        <SliderField [change]=\"toggleEnable\" [value]=\"smsChannel.enabled\"></SliderField>\n        <div *ngIf=\"smsChannel.enabled\">Active</div>\n        <div *ngIf=\"!smsChannel.enabled\">Inactive</div>\n      </div>\n      <div class=\"right\">\n        <!--ButtonField type=\"outlined\" action=\"info-circle\" title=\"How to setup\" (click)=\"openHelp()\"></ButtonField-->\n        <ButtonField type=\"outlined\" action=\"filter\" title=\"Configure channel\" (click)=\"openSettings()\"></ButtonField>\n      </div>\n    </div>\n  </div>\n\n  <!-- Settings view -->\n  <div *ngIf=\"showSettings\" class=\"settings\">\n    <form novalidate [formGroup]=\"smsForm\" (ngSubmit)=\"updateSms()\">\n      <div class=\"header\">\n        <label>\n          Account SID\n          <input type=\"text\" [value]=\"smsChannel.accountsid\" placeholder=\"Enter your accountsid\" formControlName=\"accountsid\">\n        </label>\n        <label>\n          Auth token\n          <input type=\"text\" [value]=\"smsChannel.authtoken\" placeholder=\"Enter your auth token\" formControlName=\"authtoken\">\n        </label>\n        <label>\n          Tel. From\n          <input type=\"text\" [value]=\"smsChannel.from\" placeholder=\"Tel. From\" formControlName=\"from\">\n        </label>\n        <label>\n          Tel. To\n          <input type=\"text\" [value]=\"smsChannel.to\" placeholder=\"Tel. To\" formControlName=\"to\">\n        </label>\n      </div>\n      <div class=\"actions\">\n        <div class=\"left\">\n          <ButtonField type=\"outlined\" action=\"cross\"\n                       (click)=\"closeSettings()\"></ButtonField>\n          <ButtonField type=\"outlined\" [ngClass]=\"(!smsIsValid) ? 'invalid' : 'valid'\"\n                       [disabled]=\"!smsIsValid\"\n                       text=\"Test\"\n                       (click)=\"test()\"></ButtonField>\n        </div>\n        <div class=\"right\">\n          <ButtonField [ngClass]=\"(!smsForm.valid) ? 'invalid' : 'valid'\"\n                       [disabled]=\"!smsForm.valid\"\n                       action=\"save\"\n                       text=\"Save\"></ButtonField>\n        </div>\n      </div>\n    </form>\n  </div>\n</div>\n");

/***/ }),

/***/ "./node_modules/raw-loader/dist/cjs.js!./src/app/home/channels/blocks/telegram/telegram.component.html":
/*!*************************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/home/channels/blocks/telegram/telegram.component.html ***!
  \*************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("<div *ngIf=\"telegramChannel\" class=\"channel\">\n  <!-- Overview -->\n  <div *ngIf=\"!showSettings\" class=\"view\">\n    <div class=\"header\">\n      <div class=\"logo\">\n        <img src=\"/assets/images/telegram.png\"/>\n      </div>\n      <h1>Telegram</h1>\n      <p>Publish notifications in a telegram group</p>\n    </div>\n    <div class=\"actions\">\n      <div class=\"left\">\n        <SliderField [change]=\"toggleEnable\" [value]=\"telegramChannel.enabled\"></SliderField>\n        <div *ngIf=\"telegramChannel.enabled\">Active</div>\n        <div *ngIf=\"!telegramChannel.enabled\">Inactive</div>\n      </div>\n      <div class=\"right\">\n        <ButtonField *ngIf=\"showInfo\" type=\"outlined\" action=\"info-circle\" title=\"How to setup\" (click)=\"openHelp()\"></ButtonField>\n        <ButtonField type=\"outlined\" action=\"filter\" title=\"Configure channel\" (click)=\"openSettings()\"></ButtonField>\n      </div>\n    </div>\n  </div>\n\n  <!-- Settings view -->\n  <div *ngIf=\"showSettings\" class=\"settings\">\n    <form novalidate [formGroup]=\"telegramForm\" (ngSubmit)=\"updateTelegram()\">\n      <div class=\"header\">\n        <label>\n          Token\n          <input type=\"text\" [value]=\"telegramChannel.token\" placeholder=\"Enter your token\" formControlName=\"token\">\n        </label>\n        <label>\n          Channel\n          <input type=\"text\" [value]=\"telegramChannel.channel\" placeholder=\"Your channel\" formControlName=\"channel\">\n        </label>\n      </div>\n      <div class=\"actions\">\n        <div class=\"left\">\n          <ButtonField type=\"outlined\" action=\"cross\"\n                       (click)=\"closeSettings()\"></ButtonField>\n          <ButtonField type=\"outlined\" [ngClass]=\"(!telegramIsValid) ? 'invalid' : 'valid'\"\n                       [disabled]=\"!telegramIsValid\"\n                       text=\"Test\"\n                       (click)=\"test()\"></ButtonField>\n        </div>\n        <div class=\"right\">\n          <ButtonField [ngClass]=\"(!telegramForm.valid) ? 'invalid' : 'valid'\"\n                       [disabled]=\"!telegramForm.valid\"\n                       action=\"save\"\n                       text=\"Save\"></ButtonField>\n        </div>\n      </div>\n    </form>\n  </div>\n</div>\n\n");

/***/ }),

/***/ "./node_modules/raw-loader/dist/cjs.js!./src/app/home/channels/blocks/webhook/webhook.component.html":
/*!***********************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/home/channels/blocks/webhook/webhook.component.html ***!
  \***********************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("<div *ngIf=\"webhookChannel\" class=\"channel\">\n  <!-- Overview -->\n  <div *ngIf=\"!showSettings\" class=\"view\">\n    <div class=\"header\">\n      <div class=\"logo\">\n        <img src=\"/assets/images/webhook.png\"/>\n      </div>\n      <h1>Webhook</h1>\n      <p>Send events to your own API/application</p>\n    </div>\n    <div class=\"actions\">\n      <div class=\"left\">\n        <SliderField [change]=\"toggleEnable\" [value]=\"webhookChannel.enabled\"></SliderField>\n        <div *ngIf=\"webhookChannel.enabled\">Active</div>\n        <div *ngIf=\"!webhookChannel.enabled\">Inactive</div>\n      </div>\n      <div class=\"right\">\n        <!--ButtonField type=\"outlined\" action=\"info-circle\" title=\"How to setup\" (click)=\"openHelp()\"></ButtonField-->\n        <ButtonField type=\"outlined\" action=\"filter\" title=\"Configure channel\" (click)=\"openSettings()\"></ButtonField>\n      </div>\n    </div>\n  </div>\n\n  <!-- Settings view -->\n  <div *ngIf=\"showSettings\" class=\"settings\">\n    <form novalidate [formGroup]=\"webhookForm\" (ngSubmit)=\"updateWebhook()\">\n      <div class=\"header\">\n        <label>\n          Webhook URL\n          <input type=\"text\" [value]=\"webhookChannel.url\" placeholder=\"Enter a webhook URL (http:// or https://)\" formControlName=\"url\">\n        </label>\n      </div>\n      <div class=\"actions\">\n        <div class=\"left\">\n          <ButtonField type=\"outlined\" action=\"cross\"\n                       (click)=\"closeSettings()\"></ButtonField>\n          <ButtonField type=\"outlined\" [ngClass]=\"(!webhookIsValid) ? 'invalid' : 'valid'\"\n                       [disabled]=\"!webhookIsValid\"\n                       text=\"Test\"\n                       (click)=\"test()\"></ButtonField>\n        </div>\n        <div class=\"right\">\n          <ButtonField [ngClass]=\"(!webhookForm.valid) ? 'invalid' : 'valid'\"\n                       [disabled]=\"!webhookForm.valid\"\n                       action=\"save\"\n                       text=\"Save\"></ButtonField>\n        </div>\n      </div>\n    </form>\n  </div>\n</div>\n");

/***/ }),

/***/ "./node_modules/raw-loader/dist/cjs.js!./src/app/home/channels/channels.component.html":
/*!*********************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/home/channels/channels.component.html ***!
  \*********************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("<!-- Provide a suggestion if an alert is missing -->\n<Modal class=\"modal\" [open]=\"openSuggest\" [draggable]=\"true\">\n  <ModalHeader [close]=\"this.closeSuggest\">\n    <ng-container title>\n      Suggest a channel\n    </ng-container>\n  </ModalHeader>\n  <ModalBody>\n    <ng-container content>\n      <label>\n        Which channel would you like?\n        <input type=\"text\" [value]=\"suggestion\" placeholder=\"Describe the channel you would like to have.\" (input)=\"onChangeSuggestion($event.target.value)\"/>\n      </label>\n    </ng-container>\n  </ModalBody>\n  <ModalActions>\n    <ng-container left>\n      <ButtonField (click)=\"this.closeSuggest()\" text=\"Cancel\" type=\"outlined\" action=\"cross-circle\"></ButtonField>\n    </ng-container>\n    <ng-container right>\n      <ButtonField (click)=\"this.sendSuggestion()\" text=\"Send Suggestion\" action=\"shield-check\"></ButtonField>\n    </ng-container>\n  </ModalActions>\n</Modal>\n\n<div class=\"channels\">\n\n  <Breadcrumb\n    icon=\"assignment\"\n    level1=\"Channels\"\n    level1link=\"\"\n    level2=\"Configure your notification channels for Alerts\"\n    activeLevel=\"1\"\n  ></Breadcrumb>\n\n  <InfoBox *ngIf=\"channelTesting\" type=\"info\" text=\"A test notification has been sent to the channel.\"></InfoBox>\n\n  <div class=\"control-bar\">\n    <div class=\"filtering\">\n      <SearchField [change]=\"searching\" placeholder=\"Search channels..\"></SearchField>\n    </div>\n    <div class=\"sorting\">\n      <RadioSelect\n        icon=\"sorting\"\n        text=\"Name\"\n        default=\"name\"\n        [items]=\"sortOptions\"\n        [onChange]=\"this.onChangeSort\"></RadioSelect>\n    </div>\n  </div><!-- .control-bar -->\n\n  <div class=\"grid-container --four-columns\">\n\n    <Browser class=\"channel-item\" *ngIf=\"shouldRender(searching, 'browser')\"></Browser>\n    <Email class=\"channel-item\" *ngIf=\"shouldRender(searching, 'email')\" [showInfo]=\"false\" [isDemo]=\"isDemo\" [requestInformation]=\"requestInformation\"></Email>\n    <Slack class=\"channel-item\" *ngIf=\"shouldRender(searching, 'slack')\" [showInfo]=\"false\" [isDemo]=\"isDemo\" [requestInformation]=\"requestInformation\"></Slack>\n    <Alexa class=\"channel-item\" *ngIf=\"shouldRender(searching, 'alexa')\" [showInfo]=\"false\" [isDemo]=\"isDemo\" [requestInformation]=\"requestInformation\"></Alexa>\n    <Telegram class=\"channel-item\" *ngIf=\"shouldRender(searching, 'telegram')\" [showInfo]=\"false\" [isDemo]=\"isDemo\" [requestInformation]=\"requestInformation\"></Telegram>\n    <Pushbullet class=\"channel-item\" *ngIf=\"shouldRender(searching, 'pushbullet')\" [showInfo]=\"false\" [isDemo]=\"isDemo\" [requestInformation]=\"requestInformation\"></Pushbullet>\n    <Webhook class=\"channel-item\" *ngIf=\"shouldRender(searching, 'webhook')\" [showInfo]=\"false\" [isDemo]=\"isDemo\" [requestInformation]=\"requestInformation\"></Webhook>\n    <Ifttt class=\"channel-item\" *ngIf=\"shouldRender(searching, 'ifttt')\" [showInfo]=\"false\" [isDemo]=\"isDemo\" [requestInformation]=\"requestInformation\"></Ifttt>\n    <Sms class=\"channel-item\" *ngIf=\"shouldRender(searching, 'sms')\" [showInfo]=\"false\" [isDemo]=\"isDemo\" [requestInformation]=\"requestInformation\"></Sms>\n    <Pushover class=\"channel-item\" *ngIf=\"shouldRender(searching, 'pushover')\" [showInfo]=\"false\" [isDemo]=\"isDemo\" [requestInformation]=\"requestInformation\"></Pushover>\n\n  </div>\n\n  <div class=\"placeholder\">\n    <Placeholder title=\"Missing you channel?\"\n                 description=\"Tell us which channel you would like to use and we’ll do our best to implement it!\"\n                 icon=\"lightbulb\"\n                 button=\"Suggest a new Channel\"\n                 [action]=\"showSuggest\">\n    </Placeholder>\n  </div>\n\n</div>\n");

/***/ }),

/***/ "./src/app/home/channels/blocks/alexa/alexa.component.scss":
/*!*****************************************************************!*\
  !*** ./src/app/home/channels/blocks/alexa/alexa.component.scss ***!
  \*****************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("/*\n  Override SASS' handling of HSL(a) color functions, don't touch it and let CSS handle it itself.\n  This will enable the trick with variable alpha channels for CSS color variables (see below).\n*/\n/*\n  Function for defining (not only) vertical rhythm by multiplies of 12px\n    Examples:\n    width: size(2); (equals to \"width: 24px;\")\n    line-height: size(3); (equals to \"line-height: 36px;\")\n*/\n/*\n  Responsivity mixin for custom min-width styles\n    Examples:\n    @include break-from(450px) { ... }\n*/\n/*\n  Shared loading shimmer.\n  Keep size/radius/background-color in components so they can override per-use.\n*/\n:root {\n  /*\n    Usage:\n    - regular colors: \"color: var(--hub);\"\n    - transparent colors: \"color: hsla(var(--hub-hsl), 0.3);\" (mind the \"-hsl\" suffix in variable)\n  */\n  --hub: #84569f;\n  --hub-hsl: 278, 30%, 48%;\n  --hub-darker: hsl(278, 34%, 31%);\n  --hub-darker-hsl: 278, 34%, 31%;\n  --hub-transparent: hsla(278, 30%, 48%, 0.5);\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --enterprise: hsl(162, 24%, 38%);\n  --enterprise-hsl: 162, 24%, 38%;\n  --enterprise-darker: hsl(162, 26%, 26%);\n  --enterprise-darker-hsl: 162, 26%, 26%;\n  --vault: hsl(229, 25%, 45%);\n  --vault-hsl: 229, 25%, 45%;\n  --vault-darker: hsl(230, 28%, 31%);\n  --vault-darker-hsl: 230, 28%, 31%;\n  --secondary: hsl(0, 3%, 41%);\n  --secondary-hsl: 0, 3%, 41%;\n  --secondary-darker: hsl(0, 3%, 48%);\n  --secondary-darker-hsl: 0, 3%, 48%;\n  --text: hsl(0, 3%, 15%);\n  --text-hsl: 0, 3%, 15%;\n  --text-muted: hsl(0, 3%, 41%);\n  --text-muted-hsl: 0, 3%, 41%;\n  --text-light: hsl(0, 5%, 63%);\n  --text-light-hsl: 0, 5%, 63%;\n  --text-darker: hsl(0, 3%, 0%);\n  --card: hsl(0, 0%, 100%);\n  --card-hsl: 0, 0%, 100%;\n  --card-muted: hsl(0, 0%, 98%);\n  --card-muted-hsl: 0, 0%, 98%;\n  --card-transparent: hsla(0, 0%, 100%, 0.91);\n  --info: hsl(205, 74%, 53%);\n  --info-hsl: 205, 74%, 53%;\n  --info-darker: hsl(205, 71%, 41%);\n  --info-darker-hsl: 205, 71%, 41%;\n  --success: hsl(131, 31%, 52%);\n  --success-light: hsl(131, 100%, 90%);\n  --success-hsl: 131, 31%, 52%;\n  --success-darker: hsl(130, 35%, 39%);\n  --success-darker-hsl: 130, 35%, 39%;\n  --warning: hsl(47, 86%, 47%);\n  --warning-hsl: 47, 86%, 47%;\n  --alert: hsl(2, 58%, 48%);\n  --alert-darker: hsl(2, 63%, 36%);\n  --alert-darker-hsl: 2, 63%, 36%;\n  --alert-hsl: 2, 58%, 48%;\n  --gold: hsl(51, 100%, 48%);\n  --gold-darker: hsl(51, 100%, 36%);\n  --gold-darker-hsl: 51, 100%, 36%;\n  --gold-hsl: 51, 100%, 48%;\n  --bg: hsl(0, 5%, 93%);\n  --bg-hsl: 0, 5%, 93%;\n  --bg-muted: hsl(0, 4%, 89%);\n  --bg-muted-hsl: 0, 4%, 89%;\n  --bg-white: hsl(0, 0%, 100%);\n  --bg-white-hsl: 0, 0%, 100%;\n  --bg-active: hsla(0, 0%, 0%, 0.1);\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, #b255b4 58.33%, var(--oss) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, #b255b4 100%);\n  --border-gradient: linear-gradient(90deg, hsla(278, 30%, 48%, 1) 0%, rgb(241, 48, 41) 100%);\n  --device-active: hsla(131, 31%, 52%, 1);\n  --device-inactive: hsla(0, 3%, 41%, 1);\n  --device-idle: hsla(47, 86%, 47%, 1);\n  --device-motion: hsla(2, 58%, 48%, 1);\n  --marker: hsla(47, 86%, 47%, 1);\n  --link: var(--hub);\n  --media-controls: hsla(0, 0%, 100%, 1);\n  --media-controls-bg: hsla(0, 0%, 0%, 1);\n  --media-controls-bg-light: hsla(0, 0%, 0%, 0.7);\n  --media-bar-progress: hsla(0, 0%, 100%, 0.5);\n  --media-bar-hover: hsla(0, 0%, 100%, 0.8);\n  --media-bar-detection: hsla(278, 30%, 48%, 1);\n  --media-bar-detection-highlight: hsla(47, 86%, 47%, 1);\n  --radius: 4px;\n  --main-content-gutter: 24px;\n  --grid-columns: 1fr;\n}\n:root .game2reel {\n  --hub: hsl(49 100% 50%);\n  --hub-hsl: 49 100% 50%;\n  --hub-darker: hsl(49, 100%, 40%);\n  --hub-darker-hsl: 49, 100%, 40%;\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n}\n:root .wdc {\n  --hub: hsl(0 0% 50%);\n  --hub-hsl: 0 0% 50%;\n  --hub-darker: hsl(0, 0%, 0%);\n  --hub-darker-hsl: 0, 0%, 0%;\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n}\n@media only screen and (min-width: 769px) {\n  :root {\n    --main-content-gutter: 36px;\n  }\n}\n@media only screen and (min-width: 1216px) {\n  :root {\n    --main-content-gutter: 48px;\n  }\n}\nbody.dark-theme {\n  --text: hsl(0, 0%, 90%);\n  --text-hsl: 0, 0%, 90%;\n  --text-muted: hsl(0, 0%, 70%);\n  --text-muted-hsl: 0, 0%, 70%;\n  --text-light: hsl(0, 0%, 55%);\n  --text-light-hsl: 0, 0%, 55%;\n  --text-darker: hsl(0, 0%, 100%);\n  --card: hsl(0, 0%, 18%);\n  --card-hsl: 0, 0%, 18%;\n  --card-muted: hsl(0, 0%, 15%);\n  --card-muted-hsl: 0, 0%, 15%;\n  --card-transparent: hsla(0, 0%, 18%, 0.91);\n  --bg: hsl(0, 0%, 10%);\n  --bg-hsl: 0, 0%, 10%;\n  --bg-muted: hsl(0, 0%, 20%);\n  --bg-muted-hsl: 0, 0%, 20%;\n  --bg-white: hsl(0, 0%, 15%);\n  --bg-white-hsl: 0, 0%, 15%;\n  --bg-active: hsla(0, 0%, 100%, 0.1);\n  --link: hsl(0, 0%, 100%);\n}\nbody, .sidebar-panel, .block, .card, nav, header, .mat-card, .mat-dialog-container {\n  transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease;\n}\n/*\n  Usage:\n  @extend %box-shadow;\n*/\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi9hcHAva2VyYmVyb3Mubmcvc3JjL3Njc3MvX2FwcC52YXJpYWJsZXMuc2NzcyIsInNyYy9hcHAvaG9tZS9jaGFubmVscy9ibG9ja3MvYWxleGEvYWxleGEuY29tcG9uZW50LnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBR0E7OztDQUFBO0FBTUE7Ozs7O0NBQUE7QUE2Q0E7Ozs7Q0FBQTtBQVNBOzs7Q0FBQTtBQTJCQTtFQUdFOzs7O0dBQUE7RUFPQSxjQUFBO0VBQ0Esd0JBQUE7RUFDQSxnQ0FBQTtFQUNBLCtCQUFBO0VBQ0EsMkNBQUE7RUFDQSx1QkFBQTtFQUNBLHNCQUFBO0VBQ0EsOEJBQUE7RUFDQSw2QkFBQTtFQUVBLGdDQUFBO0VBQ0EsK0JBQUE7RUFDQSx1Q0FBQTtFQUNBLHNDQUFBO0VBQ0EsMkJBQUE7RUFDQSwwQkFBQTtFQUNBLGtDQUFBO0VBQ0EsaUNBQUE7RUFFQSw0QkFBQTtFQUNBLDJCQUFBO0VBQ0EsbUNBQUE7RUFDQSxrQ0FBQTtFQUVBLHVCQUFBO0VBQ0Esc0JBQUE7RUFDQSw2QkFBQTtFQUNBLDRCQUFBO0VBQ0EsNkJBQUE7RUFDQSw0QkFBQTtFQUNBLDZCQUFBO0VBRUEsd0JBQUE7RUFDQSx1QkFBQTtFQUNBLDZCQUFBO0VBQ0EsNEJBQUE7RUFDQSwyQ0FBQTtFQUVBLDBCQUFBO0VBQ0EseUJBQUE7RUFDQSxpQ0FBQTtFQUNBLGdDQUFBO0VBQ0EsNkJBQUE7RUFDQSxvQ0FBQTtFQUNBLDRCQUFBO0VBQ0Esb0NBQUE7RUFDQSxtQ0FBQTtFQUNBLDRCQUFBO0VBQ0EsMkJBQUE7RUFDQSx5QkFBQTtFQUNBLGdDQUFBO0VBQ0EsK0JBQUE7RUFDQSx3QkFBQTtFQUNBLDBCQUFBO0VBQ0EsaUNBQUE7RUFDQSxnQ0FBQTtFQUNBLHlCQUFBO0VBRUEscUJBQUE7RUFDQSxvQkFBQTtFQUNBLDJCQUFBO0VBQ0EsMEJBQUE7RUFDQSw0QkFBQTtFQUNBLDJCQUFBO0VBQ0EsaUNBQUE7RUFFQSx3RkFBQTtFQUNBLDRFQUFBO0VBRUEsMkZBQUE7RUFFQSx1Q0FBQTtFQUNBLHNDQUFBO0VBQ0Esb0NBQUE7RUFDQSxxQ0FBQTtFQUVBLCtCQUFBO0VBRUEsa0JBQUE7RUFFQSxzQ0FBQTtFQUNBLHVDQUFBO0VBQ0EsK0NBQUE7RUFDQSw0Q0FBQTtFQUNBLHlDQUFBO0VBQ0EsNkNBQUE7RUFDQSxzREFBQTtFQW1DQSxhQUFBO0VBRUEsMkJBQUE7RUFRQSxtQkFBQTtBQ2hJRjtBRHNGRTtFQUNFLHVCQUFBO0VBQ0Esc0JBQUE7RUFDQSxnQ0FBQTtFQUNBLCtCQUFBO0VBQ0EsdUJBQUE7RUFDQSxzQkFBQTtFQUNBLDhCQUFBO0VBQ0EsNkJBQUE7RUFFQSwrRUFBQTtFQUNBLHNGQUFBO0FDckZKO0FEd0ZFO0VBQ0Usb0JBQUE7RUFDQSxtQkFBQTtFQUNBLDRCQUFBO0VBQ0EsMkJBQUE7RUFDQSx1QkFBQTtFQUNBLHNCQUFBO0VBQ0EsOEJBQUE7RUFDQSw2QkFBQTtFQUVBLCtFQUFBO0VBQ0Esc0ZBQUE7QUN2Rko7QUQ1Rkk7RUF1REo7SUF1SUksMkJBQUE7RUM5RkY7QUFDRjtBRDNGSTtFQWlESjtJQTBJSSwyQkFBQTtFQzVGRjtBQUNGO0FEb0dBO0VBQ0UsdUJBQUE7RUFDQSxzQkFBQTtFQUNBLDZCQUFBO0VBQ0EsNEJBQUE7RUFDQSw2QkFBQTtFQUNBLDRCQUFBO0VBQ0EsK0JBQUE7RUFFQSx1QkFBQTtFQUNBLHNCQUFBO0VBQ0EsNkJBQUE7RUFDQSw0QkFBQTtFQUNBLDBDQUFBO0VBRUEscUJBQUE7RUFDQSxvQkFBQTtFQUNBLDJCQUFBO0VBQ0EsMEJBQUE7RUFDQSwyQkFBQTtFQUNBLDBCQUFBO0VBQ0EsbUNBQUE7RUFFQSx3QkFBQTtBQ3BHRjtBRHdHQTtFQUNFLCtFQUFBO0FDckdGO0FEMEdBOzs7Q0FBQSIsImZpbGUiOiJzcmMvYXBwL2hvbWUvY2hhbm5lbHMvYmxvY2tzL2FsZXhhL2FsZXhhLmNvbXBvbmVudC5zY3NzIiwic291cmNlc0NvbnRlbnQiOlsiXG4vLyA9PT09PT09PT09IEZVTkNUSU9OUyAmIE1JWElOUyA9PT09PT09PT09IC8vXG5cbi8qXG4gIE92ZXJyaWRlIFNBU1MnIGhhbmRsaW5nIG9mIEhTTChhKSBjb2xvciBmdW5jdGlvbnMsIGRvbid0IHRvdWNoIGl0IGFuZCBsZXQgQ1NTIGhhbmRsZSBpdCBpdHNlbGYuXG4gIFRoaXMgd2lsbCBlbmFibGUgdGhlIHRyaWNrIHdpdGggdmFyaWFibGUgYWxwaGEgY2hhbm5lbHMgZm9yIENTUyBjb2xvciB2YXJpYWJsZXMgKHNlZSBiZWxvdykuXG4qL1xuQGZ1bmN0aW9uIGhzbGEoJGFyZ3MuLi4pIHsgQHJldHVybiAjeydoc2xhKCN7JGFyZ3N9KSd9OyB9XG5cbi8qXG4gIEZ1bmN0aW9uIGZvciBkZWZpbmluZyAobm90IG9ubHkpIHZlcnRpY2FsIHJoeXRobSBieSBtdWx0aXBsaWVzIG9mIDEycHhcbiAgICBFeGFtcGxlczpcbiAgICB3aWR0aDogc2l6ZSgyKTsgKGVxdWFscyB0byBcIndpZHRoOiAyNHB4O1wiKVxuICAgIGxpbmUtaGVpZ2h0OiBzaXplKDMpOyAoZXF1YWxzIHRvIFwibGluZS1oZWlnaHQ6IDM2cHg7XCIpXG4qL1xuQGZ1bmN0aW9uIHNpemUoJG11bHRpcGxpZXIpIHtcbiAgQHJldHVybiAkbXVsdGlwbGllciAqIDEycHg7XG59XG5cbi8vIEJ1bG1hIGJyZWFrcG9pbnRzXG4kZ2FwOiAzMnB4O1xuJG1vYmlsZTogNDgwcHg7XG4kdGFibGV0OiA3NjlweDtcbiRkZXNrdG9wOlx0OTYwcHggKyAoMiAqICRnYXApO1xuJHdpZGVzY3JlZW46XHQxMTUycHggKyAoMiAqICRnYXApO1xuJGZ1bGxoZDogMTM0NHB4ICsgKDIgKiAkZ2FwKTtcbiRzdXBlcndpZGU6IDE5MjBweCArICgyICogJGdhcCk7XG4kdWx0cmF3aWRlOiAyNDAwcHggKyAoMiAqICRnYXApO1xuXG4vLyBSZXNwb25zaXZlIG1peGluIChCdWxtYSdzKVxuQG1peGluIGJyZWFrKCRtZWRpYSkge1xuICBAaWYgJG1lZGlhID09IG0ge1xuICAgIEBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogJG1vYmlsZSkgeyBAY29udGVudDsgfVxuICB9XG4gIEBlbHNlIGlmICRtZWRpYSA9PSB0IHtcbiAgICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICR0YWJsZXQpIHsgQGNvbnRlbnQ7IH1cbiAgfVxuICBAZWxzZSBpZiAkbWVkaWEgPT0gZCB7XG4gICAgQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAkZGVza3RvcCkgeyBAY29udGVudDsgfVxuICB9XG4gIEBlbHNlIGlmICRtZWRpYSA9PSB3IHtcbiAgICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICR3aWRlc2NyZWVuKSB7IEBjb250ZW50OyB9XG4gIH1cbiAgQGVsc2UgaWYgJG1lZGlhID09IGYge1xuICAgIEBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogJGZ1bGxoZCkgeyBAY29udGVudDsgfVxuICB9XG4gIEBlbHNlIGlmICRtZWRpYSA9PSBzIHtcbiAgICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICRzdXBlcndpZGUpIHsgQGNvbnRlbnQ7IH1cbiAgfVxuICBAZWxzZSBpZiAkbWVkaWEgPT0gdSB7XG4gICAgQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAkdWx0cmF3aWRlKSB7IEBjb250ZW50OyB9XG4gIH1cbn1cblxuLypcbiAgUmVzcG9uc2l2aXR5IG1peGluIGZvciBjdXN0b20gbWluLXdpZHRoIHN0eWxlc1xuICAgIEV4YW1wbGVzOlxuICAgIEBpbmNsdWRlIGJyZWFrLWZyb20oNDUwcHgpIHsgLi4uIH1cbiovXG5AbWl4aW4gYnJlYWstZnJvbSgkc2l6ZSkge1xuICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICRzaXplKSB7IEBjb250ZW50OyB9XG59XG5cbi8qXG4gIFNoYXJlZCBsb2FkaW5nIHNoaW1tZXIuXG4gIEtlZXAgc2l6ZS9yYWRpdXMvYmFja2dyb3VuZC1jb2xvciBpbiBjb21wb25lbnRzIHNvIHRoZXkgY2FuIG92ZXJyaWRlIHBlci11c2UuXG4qL1xuQG1peGluIGxvYWRpbmctc2hpbW1lcihcbiAgJGR1cmF0aW9uOiAycyxcbiAgJHRpbWluZzogZWFzZS1pbi1vdXQsXG4gICRhbmdsZTogOTBkZWcsXG4gICRzdGFydDogaHNsYSh2YXIoLS1jYXJkLWhzbCksIDAuODIpLFxuICAkbWlkZGxlOiBoc2xhKHZhcigtLXRleHQtbGlnaHQtaHNsKSwgMC4xMiksXG4gICRlbmQ6IGhzbGEodmFyKC0tY2FyZC1oc2wpLCAwLjgyKSxcbiAgJGJhY2tncm91bmQtc2l6ZTogMjAwJSAxMDAlXG4pIHtcbiAgYmFja2dyb3VuZC1pbWFnZTogbGluZWFyLWdyYWRpZW50KFxuICAgICRhbmdsZSxcbiAgICAkc3RhcnQgMCUsXG4gICAgJG1pZGRsZSA1MCUsXG4gICAgJGVuZCAxMDAlXG4gICk7XG4gIGJhY2tncm91bmQtc2l6ZTogJGJhY2tncm91bmQtc2l6ZTtcbiAgYW5pbWF0aW9uOiBsb2FkaW5nLWFuaW1hdGlvbiAkZHVyYXRpb24gJHRpbWluZyBpbmZpbml0ZTtcbiAgd2lsbC1jaGFuZ2U6IGJhY2tncm91bmQtcG9zaXRpb247XG59XG5cblxuLy8gPT09PT09PT09PSBWQVJJQUJMRVMgPT09PT09PT09PSAvL1xuXG46cm9vdCB7XG5cbiAgLy8gLS0tLS0tLS0tLSBDT0xPUlMgLS0tLS0tLS0tLSAvL1xuICAvKlxuICAgIFVzYWdlOlxuICAgIC0gcmVndWxhciBjb2xvcnM6IFwiY29sb3I6IHZhcigtLWh1Yik7XCJcbiAgICAtIHRyYW5zcGFyZW50IGNvbG9yczogXCJjb2xvcjogaHNsYSh2YXIoLS1odWItaHNsKSwgMC4zKTtcIiAobWluZCB0aGUgXCItaHNsXCIgc3VmZml4IGluIHZhcmlhYmxlKVxuICAqL1xuXG4gIC8vIEhVQlxuICAtLWh1YjogIzg0NTY5ZjtcbiAgLS1odWItaHNsOiAyNzgsIDMwJSwgNDglO1xuICAtLWh1Yi1kYXJrZXI6IGhzbCgyNzgsIDM0JSwgMzElKTtcbiAgLS1odWItZGFya2VyLWhzbDogMjc4LCAzNCUsIDMxJTtcbiAgLS1odWItdHJhbnNwYXJlbnQ6IGhzbGEoMjc4LCAzMCUsIDQ4JSwgMC41KTtcbiAgLS1vc3M6IGhzbCgyLCA0OCUsIDM5JSk7XG4gIC0tb3NzLWhzbDogMiwgNDglLCAzOSU7XG4gIC0tb3NzLWRhcmtlcjogaHNsKDIsIDUyJSwgMjUlKTtcbiAgLS1vc3MtZGFya2VyLWhzbDogMiwgNTIlLCAyNSU7XG5cbiAgLS1lbnRlcnByaXNlOiBoc2woMTYyLCAyNCUsIDM4JSk7XG4gIC0tZW50ZXJwcmlzZS1oc2w6IDE2MiwgMjQlLCAzOCU7XG4gIC0tZW50ZXJwcmlzZS1kYXJrZXI6IGhzbCgxNjIsIDI2JSwgMjYlKTtcbiAgLS1lbnRlcnByaXNlLWRhcmtlci1oc2w6IDE2MiwgMjYlLCAyNiU7XG4gIC0tdmF1bHQ6IGhzbCgyMjksIDI1JSwgNDUlKTtcbiAgLS12YXVsdC1oc2w6IDIyOSwgMjUlLCA0NSU7XG4gIC0tdmF1bHQtZGFya2VyOiBoc2woMjMwLCAyOCUsIDMxJSk7XG4gIC0tdmF1bHQtZGFya2VyLWhzbDogMjMwLCAyOCUsIDMxJTtcblxuICAtLXNlY29uZGFyeTogaHNsKDAsIDMlLCA0MSUpO1xuICAtLXNlY29uZGFyeS1oc2w6IDAsIDMlLCA0MSU7XG4gIC0tc2Vjb25kYXJ5LWRhcmtlcjogaHNsKDAsIDMlLCA0OCUpO1xuICAtLXNlY29uZGFyeS1kYXJrZXItaHNsOiAwLCAzJSwgNDglO1xuXG4gIC0tdGV4dDogaHNsKDAsIDMlLCAxNSUpO1xuICAtLXRleHQtaHNsOiAwLCAzJSwgMTUlO1xuICAtLXRleHQtbXV0ZWQ6IGhzbCgwLCAzJSwgNDElKTtcbiAgLS10ZXh0LW11dGVkLWhzbDogMCwgMyUsIDQxJTtcbiAgLS10ZXh0LWxpZ2h0OiBoc2woMCwgNSUsIDYzJSk7XG4gIC0tdGV4dC1saWdodC1oc2w6IDAsIDUlLCA2MyU7XG4gIC0tdGV4dC1kYXJrZXI6IGhzbCgwLCAzJSwgMCUpO1xuXG4gIC0tY2FyZDogaHNsKDAsIDAlLCAxMDAlKTtcbiAgLS1jYXJkLWhzbDogMCwgMCUsIDEwMCU7XG4gIC0tY2FyZC1tdXRlZDogaHNsKDAsIDAlLCA5OCUpO1xuICAtLWNhcmQtbXV0ZWQtaHNsOiAwLCAwJSwgOTglO1xuICAtLWNhcmQtdHJhbnNwYXJlbnQ6IGhzbGEoMCwgMCUsIDEwMCUsIDAuOTEpO1xuXG4gIC0taW5mbzogaHNsKDIwNSwgNzQlLCA1MyUpO1xuICAtLWluZm8taHNsOiAyMDUsIDc0JSwgNTMlO1xuICAtLWluZm8tZGFya2VyOiBoc2woMjA1LCA3MSUsIDQxJSk7XG4gIC0taW5mby1kYXJrZXItaHNsOiAyMDUsIDcxJSwgNDElO1xuICAtLXN1Y2Nlc3M6IGhzbCgxMzEsIDMxJSwgNTIlKTtcbiAgLS1zdWNjZXNzLWxpZ2h0OiBoc2woMTMxLCAxMDAlLCA5MCUpO1xuICAtLXN1Y2Nlc3MtaHNsOiAxMzEsIDMxJSwgNTIlO1xuICAtLXN1Y2Nlc3MtZGFya2VyOiBoc2woMTMwLCAzNSUsIDM5JSk7XG4gIC0tc3VjY2Vzcy1kYXJrZXItaHNsOiAxMzAsIDM1JSwgMzklO1xuICAtLXdhcm5pbmc6IGhzbCg0NywgODYlLCA0NyUpO1xuICAtLXdhcm5pbmctaHNsOiA0NywgODYlLCA0NyU7XG4gIC0tYWxlcnQ6IGhzbCgyLCA1OCUsIDQ4JSk7XG4gIC0tYWxlcnQtZGFya2VyOiBoc2woMiwgNjMlLCAzNiUpO1xuICAtLWFsZXJ0LWRhcmtlci1oc2w6IDIsIDYzJSwgMzYlO1xuICAtLWFsZXJ0LWhzbDogMiwgNTglLCA0OCU7XG4gIC0tZ29sZDogaHNsKDUxLCAxMDAlLCA0OCUpO1xuICAtLWdvbGQtZGFya2VyOiBoc2woNTEsIDEwMCUsIDM2JSk7XG4gIC0tZ29sZC1kYXJrZXItaHNsOiA1MSwgMTAwJSwgMzYlO1xuICAtLWdvbGQtaHNsOiA1MSwgMTAwJSwgNDglO1xuXG4gIC0tYmc6IGhzbCgwLCA1JSwgOTMlKTtcbiAgLS1iZy1oc2w6IDAsIDUlLCA5MyU7XG4gIC0tYmctbXV0ZWQ6IGhzbCgwLCA0JSwgODklKTtcbiAgLS1iZy1tdXRlZC1oc2w6IDAsIDQlLCA4OSU7XG4gIC0tYmctd2hpdGU6IGhzbCgwLCAwJSwgMTAwJSk7XG4gIC0tYmctd2hpdGUtaHNsOiAwLCAwJSwgMTAwJTtcbiAgLS1iZy1hY3RpdmU6IGhzbGEoMCwgMCUsIDAlLCAwLjEpO1xuXG4gIC0tdXBwZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgI2IyNTViNCA1OC4zMyUsIHZhcigtLW9zcykgMTAwJSk7XG4gIC0tdXBwZXItZ3JhZGllbnQtbW9iaWxlOiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsICNiMjU1YjQgMTAwJSk7XG5cbiAgLS1ib3JkZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgaHNsYSgyNzgsIDMwJSwgNDglLCAxKSAwJSwgcmdiKDI0MSwgNDgsIDQxKSAxMDAlKTtcblxuICAtLWRldmljZS1hY3RpdmU6IGhzbGEoMTMxLCAzMSUsIDUyJSwgMSk7XG4gIC0tZGV2aWNlLWluYWN0aXZlOiBoc2xhKDAsIDMlLCA0MSUsIDEpO1xuICAtLWRldmljZS1pZGxlOiBoc2xhKDQ3LCA4NiUsIDQ3JSwgMSk7XG4gIC0tZGV2aWNlLW1vdGlvbjogaHNsYSgyLCA1OCUsIDQ4JSwgMSk7XG5cbiAgLS1tYXJrZXI6IGhzbGEoNDcsIDg2JSwgNDclLCAxKTtcblxuICAtLWxpbms6IHZhcigtLWh1Yik7XG5cbiAgLS1tZWRpYS1jb250cm9sczogaHNsYSgwLCAwJSwgMTAwJSwgMSk7XG4gIC0tbWVkaWEtY29udHJvbHMtYmc6IGhzbGEoMCwgMCUsIDAlLCAxKTtcbiAgLS1tZWRpYS1jb250cm9scy1iZy1saWdodDogaHNsYSgwLCAwJSwgMCUsIDAuNyk7XG4gIC0tbWVkaWEtYmFyLXByb2dyZXNzOiBoc2xhKDAsIDAlLCAxMDAlLCAwLjUpO1xuICAtLW1lZGlhLWJhci1ob3ZlcjogaHNsYSgwLCAwJSwgMTAwJSwgMC44KTtcbiAgLS1tZWRpYS1iYXItZGV0ZWN0aW9uOiBoc2xhKDI3OCwgMzAlLCA0OCUsIDEpO1xuICAtLW1lZGlhLWJhci1kZXRlY3Rpb24taGlnaGxpZ2h0OiBoc2xhKDQ3LCA4NiUsIDQ3JSwgMSk7XG5cbiAgLy8gR0FNRTJSRUVMXG4gIC5nYW1lMnJlZWwge1xuICAgIC0taHViOiBoc2woNDkgMTAwJSA1MCUpO1xuICAgIC0taHViLWhzbDogNDkgMTAwJSA1MCU7XG4gICAgLS1odWItZGFya2VyOiBoc2woNDksIDEwMCUsIDQwJSk7XG4gICAgLS1odWItZGFya2VyLWhzbDogNDksIDEwMCUsIDQwJTtcbiAgICAtLW9zczogaHNsKDIsIDQ4JSwgMzklKTtcbiAgICAtLW9zcy1oc2w6IDIsIDQ4JSwgMzklO1xuICAgIC0tb3NzLWRhcmtlcjogaHNsKDIsIDUyJSwgMjUlKTtcbiAgICAtLW9zcy1kYXJrZXItaHNsOiAyLCA1MiUsIDI1JTtcblxuICAgIC0tdXBwZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG4gICAgLS11cHBlci1ncmFkaWVudC1tb2JpbGU6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG4gIH1cblxuICAud2RjIHtcbiAgICAtLWh1YjogaHNsKDAgMCUgNTAlKTtcbiAgICAtLWh1Yi1oc2w6IDAgMCUgNTAlO1xuICAgIC0taHViLWRhcmtlcjogaHNsKDAsIDAlLCAwJSk7XG4gICAgLS1odWItZGFya2VyLWhzbDogMCwgMCUsIDAlO1xuICAgIC0tb3NzOiBoc2woMiwgNDglLCAzOSUpO1xuICAgIC0tb3NzLWhzbDogMiwgNDglLCAzOSU7XG4gICAgLS1vc3MtZGFya2VyOiBoc2woMiwgNTIlLCAyNSUpO1xuICAgIC0tb3NzLWRhcmtlci1oc2w6IDIsIDUyJSwgMjUlO1xuXG4gICAgLS11cHBlci1ncmFkaWVudDogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCB2YXIoLS1odWItZGFya2VyKSAxMDAlKTtcbiAgICAtLXVwcGVyLWdyYWRpZW50LW1vYmlsZTogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCB2YXIoLS1odWItZGFya2VyKSAxMDAlKTtcbiAgfVxuXG5cblxuICAvLyAtLS0tLS0tLS0tIFVJIC0tLS0tLS0tLS0gLy9cblxuICAtLXJhZGl1czogNHB4O1xuXG4gIC0tbWFpbi1jb250ZW50LWd1dHRlcjogMjRweDsgLy8gbWFyZ2lucyBiZXR3ZWVuIG1haW4gY29udGVudCBhbmQgc2lkZWJhci92aWV3cG9ydFxuICBAaW5jbHVkZSBicmVhayh0KSB7XG4gICAgLS1tYWluLWNvbnRlbnQtZ3V0dGVyOiAzNnB4O1xuICB9XG4gIEBpbmNsdWRlIGJyZWFrKHcpIHtcbiAgICAtLW1haW4tY29udGVudC1ndXR0ZXI6IDQ4cHg7XG4gIH1cblxuICAtLWdyaWQtY29sdW1uczogMWZyO1xuXG59XG5cbi8vID09PT09PT09PT0gREFSSyBUSEVNRSA9PT09PT09PT09IC8vXG5cbmJvZHkuZGFyay10aGVtZSB7XG4gIC0tdGV4dDogaHNsKDAsIDAlLCA5MCUpO1xuICAtLXRleHQtaHNsOiAwLCAwJSwgOTAlO1xuICAtLXRleHQtbXV0ZWQ6IGhzbCgwLCAwJSwgNzAlKTtcbiAgLS10ZXh0LW11dGVkLWhzbDogMCwgMCUsIDcwJTtcbiAgLS10ZXh0LWxpZ2h0OiBoc2woMCwgMCUsIDU1JSk7XG4gIC0tdGV4dC1saWdodC1oc2w6IDAsIDAlLCA1NSU7XG4gIC0tdGV4dC1kYXJrZXI6IGhzbCgwLCAwJSwgMTAwJSk7XG5cbiAgLS1jYXJkOiBoc2woMCwgMCUsIDE4JSk7XG4gIC0tY2FyZC1oc2w6IDAsIDAlLCAxOCU7XG4gIC0tY2FyZC1tdXRlZDogaHNsKDAsIDAlLCAxNSUpO1xuICAtLWNhcmQtbXV0ZWQtaHNsOiAwLCAwJSwgMTUlO1xuICAtLWNhcmQtdHJhbnNwYXJlbnQ6IGhzbGEoMCwgMCUsIDE4JSwgMC45MSk7XG5cbiAgLS1iZzogaHNsKDAsIDAlLCAxMCUpO1xuICAtLWJnLWhzbDogMCwgMCUsIDEwJTtcbiAgLS1iZy1tdXRlZDogaHNsKDAsIDAlLCAyMCUpO1xuICAtLWJnLW11dGVkLWhzbDogMCwgMCUsIDIwJTtcbiAgLS1iZy13aGl0ZTogaHNsKDAsIDAlLCAxNSUpO1xuICAtLWJnLXdoaXRlLWhzbDogMCwgMCUsIDE1JTtcbiAgLS1iZy1hY3RpdmU6IGhzbGEoMCwgMCUsIDEwMCUsIDAuMSk7XG5cbiAgLS1saW5rOiBoc2woMCwgMCUsIDEwMCUpO1xufVxuXG4vLyBUaGVtZSB0cmFuc2l0aW9uIGZvciBzbW9vdGggZGFyayBtb2RlIHN3aXRjaGluZ1xuYm9keSwgLnNpZGViYXItcGFuZWwsIC5ibG9jaywgLmNhcmQsIG5hdiwgaGVhZGVyLCAubWF0LWNhcmQsIC5tYXQtZGlhbG9nLWNvbnRhaW5lciB7XG4gIHRyYW5zaXRpb246IGJhY2tncm91bmQtY29sb3IgMC4zcyBlYXNlLCBjb2xvciAwLjNzIGVhc2UsIGJvcmRlci1jb2xvciAwLjNzIGVhc2U7XG59XG5cblxuLy8gPT09PT09PT09PSBQTEFDRUhPTERFUlMgPT09PT09PT09PSAvL1xuLypcbiAgVXNhZ2U6XG4gIEBleHRlbmQgJWJveC1zaGFkb3c7XG4qL1xuXG4lY2FyZC1oZWFkZXItc2hhZG93IHtcbiAgYm94LXNoYWRvdzogMCAxcHggMXB4IHJnYmEoMCwgMCwgMCwgMC4wNyk7XG59XG5cbiVjYXJkLWZvb3Rlci1zaGFkb3cge1xuICBib3gtc2hhZG93OiAwIC0xcHggMXB4IHJnYmEoMCwgMCwgMCwgMC4wNyk7XG59XG5cbiVib3gtc2hhZG93IHtcbiAgYm94LXNoYWRvdzogMHB4IDRweCA0cHggcmdiYSgwLCAwLCAwLCAwLjAzKTtcbn1cblxuJWJveC1zaGFkb3ctYmlnZ2VyIHtcbiAgYm94LXNoYWRvdzogMHB4IDRweCAzNHB4IHJnYmEoMCwgMCwgMCwgMC4wNCksIDBweCAzcHggNHB4IHJnYmEoMCwgMCwgMCwgMC4xKTtcbn1cblxuJW1vZGFsLXNoYWRvdyB7XG4gIGJveC1zaGFkb3c6IDBweCA0cHggMzRweCByZ2JhKDAsIDAsIDAsIDAuMjQpLCAwcHggM3B4IDRweCByZ2JhKDAsIDAsIDAsIDAuMik7XG59XG5cbiV0Zngge1xuICB0cmFuc2l0aW9uOiBhbGwgMC4xcztcbn1cblxuJXRleHQtZWxsaXBzaXMge1xuICBvdmVyZmxvdzogaGlkZGVuO1xuICB0ZXh0LW92ZXJmbG93OiBlbGxpcHNpcztcbiAgd2hpdGUtc3BhY2U6IG5vd3JhcDtcbn1cblxuLy8gTWl4aW4gZm9yIGNvbW1vbiBmbGV4IHN0eWxlc1xuQG1peGluIGZsZXgtc3BhY2Uge1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWJldHdlZW47XG59XG5cbkBtaXhpbiBmbGV4LWNlbnRlciB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGp1c3RpZnktY29udGVudDogY2VudGVyO1xufVxuXG4vLyBNaXhpbiBmb3IgYnV0dG9uIHN0eWxlc1xuQG1peGluIGJ1dHRvbi1zdHlsZXMoJGJnLWNvbG9yLCAkYm9yZGVyLWNvbG9yKSB7XG4gIHBhZGRpbmc6IHNpemUoMC4yNSkgc2l6ZSgxKTtcbiAgYm94LXNpemluZzogYm9yZGVyLWJveDtcbiAgYmFja2dyb3VuZC1jb2xvcjogJGJnLWNvbG9yO1xuICBjb2xvcjogdmFyKC0tY2FyZCk7XG4gIGJvcmRlci1yYWRpdXM6IHZhcigtLXJhZGl1cyk7XG4gIGJvcmRlci1ib3R0b206IDJweCBzb2xpZCAkYm9yZGVyLWNvbG9yO1xuICB0cmFuc2l0aW9uOiBiYWNrZ3JvdW5kLWNvbG9yIDAuM3M7XG4gIGN1cnNvcjogcG9pbnRlcjtcbn1cblxuLy8gTWl4aW4gZm9yIGljb24gc3R5bGVzXG5AbWl4aW4gaWNvbi1zdHlsZXMge1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgaGVpZ2h0OiBzaXplKDEpO1xuICB3aWR0aDogc2l6ZSgxKTtcbn1cblxuLy8gTWl4aW4gZm9yIGhvdmVyIHN0eWxlc1xuQG1peGluIGhvdmVyLXN0eWxlcygkYmctY29sb3IpIHtcbiAgJjpob3ZlciB7XG4gICAgYm9yZGVyOiAwO1xuICAgIGJhY2tncm91bmQtY29sb3I6ICRiZy1jb2xvcjtcbiAgfVxufVxuXG5AbWl4aW4gZWRpdC1idXR0b257XG4gIGNvbG9yOiB2YXIoLS1odWIpO1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgU3ZnSWNvbntcbiAgICBjdXJzb3I6IHBvaW50ZXI7XG4gICAgaGVpZ2h0OiBzaXplKDEuMjUpO1xuICAgIHdpZHRoOiBzaXplKDEuMjUpO1xuICAgICY6aG92ZXIsICYuLS1hY3RpdmV7XG4gICAgICBjb2xvcjogdmFyKC0taHViLWRhcmtlcik7XG4gICAgfVxuICB9XG59XG4iLCIvKlxuICBPdmVycmlkZSBTQVNTJyBoYW5kbGluZyBvZiBIU0woYSkgY29sb3IgZnVuY3Rpb25zLCBkb24ndCB0b3VjaCBpdCBhbmQgbGV0IENTUyBoYW5kbGUgaXQgaXRzZWxmLlxuICBUaGlzIHdpbGwgZW5hYmxlIHRoZSB0cmljayB3aXRoIHZhcmlhYmxlIGFscGhhIGNoYW5uZWxzIGZvciBDU1MgY29sb3IgdmFyaWFibGVzIChzZWUgYmVsb3cpLlxuKi9cbi8qXG4gIEZ1bmN0aW9uIGZvciBkZWZpbmluZyAobm90IG9ubHkpIHZlcnRpY2FsIHJoeXRobSBieSBtdWx0aXBsaWVzIG9mIDEycHhcbiAgICBFeGFtcGxlczpcbiAgICB3aWR0aDogc2l6ZSgyKTsgKGVxdWFscyB0byBcIndpZHRoOiAyNHB4O1wiKVxuICAgIGxpbmUtaGVpZ2h0OiBzaXplKDMpOyAoZXF1YWxzIHRvIFwibGluZS1oZWlnaHQ6IDM2cHg7XCIpXG4qL1xuLypcbiAgUmVzcG9uc2l2aXR5IG1peGluIGZvciBjdXN0b20gbWluLXdpZHRoIHN0eWxlc1xuICAgIEV4YW1wbGVzOlxuICAgIEBpbmNsdWRlIGJyZWFrLWZyb20oNDUwcHgpIHsgLi4uIH1cbiovXG4vKlxuICBTaGFyZWQgbG9hZGluZyBzaGltbWVyLlxuICBLZWVwIHNpemUvcmFkaXVzL2JhY2tncm91bmQtY29sb3IgaW4gY29tcG9uZW50cyBzbyB0aGV5IGNhbiBvdmVycmlkZSBwZXItdXNlLlxuKi9cbjpyb290IHtcbiAgLypcbiAgICBVc2FnZTpcbiAgICAtIHJlZ3VsYXIgY29sb3JzOiBcImNvbG9yOiB2YXIoLS1odWIpO1wiXG4gICAgLSB0cmFuc3BhcmVudCBjb2xvcnM6IFwiY29sb3I6IGhzbGEodmFyKC0taHViLWhzbCksIDAuMyk7XCIgKG1pbmQgdGhlIFwiLWhzbFwiIHN1ZmZpeCBpbiB2YXJpYWJsZSlcbiAgKi9cbiAgLS1odWI6ICM4NDU2OWY7XG4gIC0taHViLWhzbDogMjc4LCAzMCUsIDQ4JTtcbiAgLS1odWItZGFya2VyOiBoc2woMjc4LCAzNCUsIDMxJSk7XG4gIC0taHViLWRhcmtlci1oc2w6IDI3OCwgMzQlLCAzMSU7XG4gIC0taHViLXRyYW5zcGFyZW50OiBoc2xhKDI3OCwgMzAlLCA0OCUsIDAuNSk7XG4gIC0tb3NzOiBoc2woMiwgNDglLCAzOSUpO1xuICAtLW9zcy1oc2w6IDIsIDQ4JSwgMzklO1xuICAtLW9zcy1kYXJrZXI6IGhzbCgyLCA1MiUsIDI1JSk7XG4gIC0tb3NzLWRhcmtlci1oc2w6IDIsIDUyJSwgMjUlO1xuICAtLWVudGVycHJpc2U6IGhzbCgxNjIsIDI0JSwgMzglKTtcbiAgLS1lbnRlcnByaXNlLWhzbDogMTYyLCAyNCUsIDM4JTtcbiAgLS1lbnRlcnByaXNlLWRhcmtlcjogaHNsKDE2MiwgMjYlLCAyNiUpO1xuICAtLWVudGVycHJpc2UtZGFya2VyLWhzbDogMTYyLCAyNiUsIDI2JTtcbiAgLS12YXVsdDogaHNsKDIyOSwgMjUlLCA0NSUpO1xuICAtLXZhdWx0LWhzbDogMjI5LCAyNSUsIDQ1JTtcbiAgLS12YXVsdC1kYXJrZXI6IGhzbCgyMzAsIDI4JSwgMzElKTtcbiAgLS12YXVsdC1kYXJrZXItaHNsOiAyMzAsIDI4JSwgMzElO1xuICAtLXNlY29uZGFyeTogaHNsKDAsIDMlLCA0MSUpO1xuICAtLXNlY29uZGFyeS1oc2w6IDAsIDMlLCA0MSU7XG4gIC0tc2Vjb25kYXJ5LWRhcmtlcjogaHNsKDAsIDMlLCA0OCUpO1xuICAtLXNlY29uZGFyeS1kYXJrZXItaHNsOiAwLCAzJSwgNDglO1xuICAtLXRleHQ6IGhzbCgwLCAzJSwgMTUlKTtcbiAgLS10ZXh0LWhzbDogMCwgMyUsIDE1JTtcbiAgLS10ZXh0LW11dGVkOiBoc2woMCwgMyUsIDQxJSk7XG4gIC0tdGV4dC1tdXRlZC1oc2w6IDAsIDMlLCA0MSU7XG4gIC0tdGV4dC1saWdodDogaHNsKDAsIDUlLCA2MyUpO1xuICAtLXRleHQtbGlnaHQtaHNsOiAwLCA1JSwgNjMlO1xuICAtLXRleHQtZGFya2VyOiBoc2woMCwgMyUsIDAlKTtcbiAgLS1jYXJkOiBoc2woMCwgMCUsIDEwMCUpO1xuICAtLWNhcmQtaHNsOiAwLCAwJSwgMTAwJTtcbiAgLS1jYXJkLW11dGVkOiBoc2woMCwgMCUsIDk4JSk7XG4gIC0tY2FyZC1tdXRlZC1oc2w6IDAsIDAlLCA5OCU7XG4gIC0tY2FyZC10cmFuc3BhcmVudDogaHNsYSgwLCAwJSwgMTAwJSwgMC45MSk7XG4gIC0taW5mbzogaHNsKDIwNSwgNzQlLCA1MyUpO1xuICAtLWluZm8taHNsOiAyMDUsIDc0JSwgNTMlO1xuICAtLWluZm8tZGFya2VyOiBoc2woMjA1LCA3MSUsIDQxJSk7XG4gIC0taW5mby1kYXJrZXItaHNsOiAyMDUsIDcxJSwgNDElO1xuICAtLXN1Y2Nlc3M6IGhzbCgxMzEsIDMxJSwgNTIlKTtcbiAgLS1zdWNjZXNzLWxpZ2h0OiBoc2woMTMxLCAxMDAlLCA5MCUpO1xuICAtLXN1Y2Nlc3MtaHNsOiAxMzEsIDMxJSwgNTIlO1xuICAtLXN1Y2Nlc3MtZGFya2VyOiBoc2woMTMwLCAzNSUsIDM5JSk7XG4gIC0tc3VjY2Vzcy1kYXJrZXItaHNsOiAxMzAsIDM1JSwgMzklO1xuICAtLXdhcm5pbmc6IGhzbCg0NywgODYlLCA0NyUpO1xuICAtLXdhcm5pbmctaHNsOiA0NywgODYlLCA0NyU7XG4gIC0tYWxlcnQ6IGhzbCgyLCA1OCUsIDQ4JSk7XG4gIC0tYWxlcnQtZGFya2VyOiBoc2woMiwgNjMlLCAzNiUpO1xuICAtLWFsZXJ0LWRhcmtlci1oc2w6IDIsIDYzJSwgMzYlO1xuICAtLWFsZXJ0LWhzbDogMiwgNTglLCA0OCU7XG4gIC0tZ29sZDogaHNsKDUxLCAxMDAlLCA0OCUpO1xuICAtLWdvbGQtZGFya2VyOiBoc2woNTEsIDEwMCUsIDM2JSk7XG4gIC0tZ29sZC1kYXJrZXItaHNsOiA1MSwgMTAwJSwgMzYlO1xuICAtLWdvbGQtaHNsOiA1MSwgMTAwJSwgNDglO1xuICAtLWJnOiBoc2woMCwgNSUsIDkzJSk7XG4gIC0tYmctaHNsOiAwLCA1JSwgOTMlO1xuICAtLWJnLW11dGVkOiBoc2woMCwgNCUsIDg5JSk7XG4gIC0tYmctbXV0ZWQtaHNsOiAwLCA0JSwgODklO1xuICAtLWJnLXdoaXRlOiBoc2woMCwgMCUsIDEwMCUpO1xuICAtLWJnLXdoaXRlLWhzbDogMCwgMCUsIDEwMCU7XG4gIC0tYmctYWN0aXZlOiBoc2xhKDAsIDAlLCAwJSwgMC4xKTtcbiAgLS11cHBlci1ncmFkaWVudDogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCAjYjI1NWI0IDU4LjMzJSwgdmFyKC0tb3NzKSAxMDAlKTtcbiAgLS11cHBlci1ncmFkaWVudC1tb2JpbGU6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgI2IyNTViNCAxMDAlKTtcbiAgLS1ib3JkZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgaHNsYSgyNzgsIDMwJSwgNDglLCAxKSAwJSwgcmdiKDI0MSwgNDgsIDQxKSAxMDAlKTtcbiAgLS1kZXZpY2UtYWN0aXZlOiBoc2xhKDEzMSwgMzElLCA1MiUsIDEpO1xuICAtLWRldmljZS1pbmFjdGl2ZTogaHNsYSgwLCAzJSwgNDElLCAxKTtcbiAgLS1kZXZpY2UtaWRsZTogaHNsYSg0NywgODYlLCA0NyUsIDEpO1xuICAtLWRldmljZS1tb3Rpb246IGhzbGEoMiwgNTglLCA0OCUsIDEpO1xuICAtLW1hcmtlcjogaHNsYSg0NywgODYlLCA0NyUsIDEpO1xuICAtLWxpbms6IHZhcigtLWh1Yik7XG4gIC0tbWVkaWEtY29udHJvbHM6IGhzbGEoMCwgMCUsIDEwMCUsIDEpO1xuICAtLW1lZGlhLWNvbnRyb2xzLWJnOiBoc2xhKDAsIDAlLCAwJSwgMSk7XG4gIC0tbWVkaWEtY29udHJvbHMtYmctbGlnaHQ6IGhzbGEoMCwgMCUsIDAlLCAwLjcpO1xuICAtLW1lZGlhLWJhci1wcm9ncmVzczogaHNsYSgwLCAwJSwgMTAwJSwgMC41KTtcbiAgLS1tZWRpYS1iYXItaG92ZXI6IGhzbGEoMCwgMCUsIDEwMCUsIDAuOCk7XG4gIC0tbWVkaWEtYmFyLWRldGVjdGlvbjogaHNsYSgyNzgsIDMwJSwgNDglLCAxKTtcbiAgLS1tZWRpYS1iYXItZGV0ZWN0aW9uLWhpZ2hsaWdodDogaHNsYSg0NywgODYlLCA0NyUsIDEpO1xuICAtLXJhZGl1czogNHB4O1xuICAtLW1haW4tY29udGVudC1ndXR0ZXI6IDI0cHg7XG4gIC0tZ3JpZC1jb2x1bW5zOiAxZnI7XG59XG46cm9vdCAuZ2FtZTJyZWVsIHtcbiAgLS1odWI6IGhzbCg0OSAxMDAlIDUwJSk7XG4gIC0taHViLWhzbDogNDkgMTAwJSA1MCU7XG4gIC0taHViLWRhcmtlcjogaHNsKDQ5LCAxMDAlLCA0MCUpO1xuICAtLWh1Yi1kYXJrZXItaHNsOiA0OSwgMTAwJSwgNDAlO1xuICAtLW9zczogaHNsKDIsIDQ4JSwgMzklKTtcbiAgLS1vc3MtaHNsOiAyLCA0OCUsIDM5JTtcbiAgLS1vc3MtZGFya2VyOiBoc2woMiwgNTIlLCAyNSUpO1xuICAtLW9zcy1kYXJrZXItaHNsOiAyLCA1MiUsIDI1JTtcbiAgLS11cHBlci1ncmFkaWVudDogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCB2YXIoLS1odWItZGFya2VyKSAxMDAlKTtcbiAgLS11cHBlci1ncmFkaWVudC1tb2JpbGU6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG59XG46cm9vdCAud2RjIHtcbiAgLS1odWI6IGhzbCgwIDAlIDUwJSk7XG4gIC0taHViLWhzbDogMCAwJSA1MCU7XG4gIC0taHViLWRhcmtlcjogaHNsKDAsIDAlLCAwJSk7XG4gIC0taHViLWRhcmtlci1oc2w6IDAsIDAlLCAwJTtcbiAgLS1vc3M6IGhzbCgyLCA0OCUsIDM5JSk7XG4gIC0tb3NzLWhzbDogMiwgNDglLCAzOSU7XG4gIC0tb3NzLWRhcmtlcjogaHNsKDIsIDUyJSwgMjUlKTtcbiAgLS1vc3MtZGFya2VyLWhzbDogMiwgNTIlLCAyNSU7XG4gIC0tdXBwZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG4gIC0tdXBwZXItZ3JhZGllbnQtbW9iaWxlOiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsIHZhcigtLWh1Yi1kYXJrZXIpIDEwMCUpO1xufVxuQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiA3NjlweCkge1xuICA6cm9vdCB7XG4gICAgLS1tYWluLWNvbnRlbnQtZ3V0dGVyOiAzNnB4O1xuICB9XG59XG5AbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6IDEyMTZweCkge1xuICA6cm9vdCB7XG4gICAgLS1tYWluLWNvbnRlbnQtZ3V0dGVyOiA0OHB4O1xuICB9XG59XG5cbmJvZHkuZGFyay10aGVtZSB7XG4gIC0tdGV4dDogaHNsKDAsIDAlLCA5MCUpO1xuICAtLXRleHQtaHNsOiAwLCAwJSwgOTAlO1xuICAtLXRleHQtbXV0ZWQ6IGhzbCgwLCAwJSwgNzAlKTtcbiAgLS10ZXh0LW11dGVkLWhzbDogMCwgMCUsIDcwJTtcbiAgLS10ZXh0LWxpZ2h0OiBoc2woMCwgMCUsIDU1JSk7XG4gIC0tdGV4dC1saWdodC1oc2w6IDAsIDAlLCA1NSU7XG4gIC0tdGV4dC1kYXJrZXI6IGhzbCgwLCAwJSwgMTAwJSk7XG4gIC0tY2FyZDogaHNsKDAsIDAlLCAxOCUpO1xuICAtLWNhcmQtaHNsOiAwLCAwJSwgMTglO1xuICAtLWNhcmQtbXV0ZWQ6IGhzbCgwLCAwJSwgMTUlKTtcbiAgLS1jYXJkLW11dGVkLWhzbDogMCwgMCUsIDE1JTtcbiAgLS1jYXJkLXRyYW5zcGFyZW50OiBoc2xhKDAsIDAlLCAxOCUsIDAuOTEpO1xuICAtLWJnOiBoc2woMCwgMCUsIDEwJSk7XG4gIC0tYmctaHNsOiAwLCAwJSwgMTAlO1xuICAtLWJnLW11dGVkOiBoc2woMCwgMCUsIDIwJSk7XG4gIC0tYmctbXV0ZWQtaHNsOiAwLCAwJSwgMjAlO1xuICAtLWJnLXdoaXRlOiBoc2woMCwgMCUsIDE1JSk7XG4gIC0tYmctd2hpdGUtaHNsOiAwLCAwJSwgMTUlO1xuICAtLWJnLWFjdGl2ZTogaHNsYSgwLCAwJSwgMTAwJSwgMC4xKTtcbiAgLS1saW5rOiBoc2woMCwgMCUsIDEwMCUpO1xufVxuXG5ib2R5LCAuc2lkZWJhci1wYW5lbCwgLmJsb2NrLCAuY2FyZCwgbmF2LCBoZWFkZXIsIC5tYXQtY2FyZCwgLm1hdC1kaWFsb2ctY29udGFpbmVyIHtcbiAgdHJhbnNpdGlvbjogYmFja2dyb3VuZC1jb2xvciAwLjNzIGVhc2UsIGNvbG9yIDAuM3MgZWFzZSwgYm9yZGVyLWNvbG9yIDAuM3MgZWFzZTtcbn1cblxuLypcbiAgVXNhZ2U6XG4gIEBleHRlbmQgJWJveC1zaGFkb3c7XG4qLyJdfQ== */");

/***/ }),

/***/ "./src/app/home/channels/blocks/alexa/alexa.component.ts":
/*!***************************************************************!*\
  !*** ./src/app/home/channels/blocks/alexa/alexa.component.ts ***!
  \***************************************************************/
/*! exports provided: AlexaComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AlexaComponent", function() { return AlexaComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/forms */ "./node_modules/@angular/forms/fesm5/forms.js");
/* harmony import */ var _ngrx_store__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @ngrx/store */ "./node_modules/@ngrx/store/fesm5/store.js");
/* harmony import */ var _angular_material_dialog__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/material/dialog */ "./node_modules/@angular/material/esm5/dialog.es5.js");
/* harmony import */ var _help_help_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../help/help.component */ "./src/app/home/channels/blocks/help/help.component.ts");
/* harmony import */ var _store__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../store */ "./src/app/home/channels/store/index.ts");
/* harmony import */ var _store_actions__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../store/actions */ "./src/app/home/channels/store/actions.ts");








var AlexaComponent = /** @class */ (function () {
    function AlexaComponent(store, dialog, fb) {
        this.store = store;
        this.dialog = dialog;
        this.fb = fb;
        this.showInfo = true;
        this.showSettings = false;
        this.alexaChannel$ = this.store.select(_store__WEBPACK_IMPORTED_MODULE_6__["getAlexaChannel"]);
    }
    AlexaComponent.prototype.ngOnInit = function () {
        var _this = this;
        this.alexaForm = new _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormGroup"]({
            accesscode: new _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormControl"]('', [_angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].required])
        });
        this.alexaChannelSubscription = this.alexaChannel$.subscribe(function (channel) {
            _this.alexaChannel = Object.assign({}, channel);
            _this.alexaIsValid = _this.alexaChannel.valid;
            _this.alexaForm.get('accesscode').setValue(_this.alexaChannel.accesscode);
        });
        this.toggleEnable = this.toggleEnable.bind(this);
    };
    AlexaComponent.prototype.test = function () {
        this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_7__["TestChannel"]("alexa"));
        return false;
    };
    AlexaComponent.prototype.openSettings = function () {
        this.showSettings = true;
    };
    AlexaComponent.prototype.closeSettings = function () {
        this.showSettings = false;
    };
    AlexaComponent.prototype.openHelp = function () {
        this.requestInformation("alexa");
        var dialogRef = this.dialog.open(_help_help_component__WEBPACK_IMPORTED_MODULE_5__["HelpComponent"], {
            width: '80vw',
            height: 'auto',
            data: {
                videoId: '298448008'
            }
        });
    };
    AlexaComponent.prototype.updateAlexa = function () {
        if (this.alexaForm.valid) {
            if (!this.isDemo) {
                this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_7__["UpdateChannel"]({
                    channel: 'alexa',
                    payload: {
                        accesscode: this.alexaForm.get('accesscode').value,
                        valid: true
                    }
                }));
            }
            this.showSettings = false;
        }
    };
    AlexaComponent.prototype.toggleEnable = function (status) {
        if (!this.isDemo) {
            this.alexaChannel.enabled = status;
            this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_7__["UpdateChannel"]({
                channel: 'alexa',
                payload: {
                    enabled: this.alexaChannel.enabled
                }
            }));
        }
    };
    AlexaComponent.prototype.ngOnDestroy = function () {
        this.alexaChannelSubscription.unsubscribe();
    };
    AlexaComponent.ctorParameters = function () { return [
        { type: _ngrx_store__WEBPACK_IMPORTED_MODULE_3__["Store"] },
        { type: _angular_material_dialog__WEBPACK_IMPORTED_MODULE_4__["MatDialog"] },
        { type: _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormBuilder"] }
    ]; };
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])(),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", Object)
    ], AlexaComponent.prototype, "isDemo", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])(),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", Object)
    ], AlexaComponent.prototype, "requestInformation", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])(),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", Boolean)
    ], AlexaComponent.prototype, "showInfo", void 0);
    AlexaComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
            selector: 'Alexa',
            template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! raw-loader!./alexa.component.html */ "./node_modules/raw-loader/dist/cjs.js!./src/app/home/channels/blocks/alexa/alexa.component.html")).default,
            styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! ./alexa.component.scss */ "./src/app/home/channels/blocks/alexa/alexa.component.scss")).default]
        }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:paramtypes", [_ngrx_store__WEBPACK_IMPORTED_MODULE_3__["Store"],
            _angular_material_dialog__WEBPACK_IMPORTED_MODULE_4__["MatDialog"],
            _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormBuilder"]])
    ], AlexaComponent);
    return AlexaComponent;
}());



/***/ }),

/***/ "./src/app/home/channels/blocks/browser/browser.component.scss":
/*!*********************************************************************!*\
  !*** ./src/app/home/channels/blocks/browser/browser.component.scss ***!
  \*********************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = (".toggle-label {\n  opacity: 0.25;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi9hcHAva2VyYmVyb3Mubmcvc3JjL2FwcC9ob21lL2NoYW5uZWxzL2Jsb2Nrcy9icm93c2VyL2Jyb3dzZXIuY29tcG9uZW50LnNjc3MiLCJzcmMvYXBwL2hvbWUvY2hhbm5lbHMvYmxvY2tzL2Jyb3dzZXIvYnJvd3Nlci5jb21wb25lbnQuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNFLGFBQUE7QUNDRiIsImZpbGUiOiJzcmMvYXBwL2hvbWUvY2hhbm5lbHMvYmxvY2tzL2Jyb3dzZXIvYnJvd3Nlci5jb21wb25lbnQuc2NzcyIsInNvdXJjZXNDb250ZW50IjpbIi50b2dnbGUtbGFiZWwge1xuICBvcGFjaXR5OiAwLjI1O1xufVxuIiwiLnRvZ2dsZS1sYWJlbCB7XG4gIG9wYWNpdHk6IDAuMjU7XG59Il19 */");

/***/ }),

/***/ "./src/app/home/channels/blocks/browser/browser.component.ts":
/*!*******************************************************************!*\
  !*** ./src/app/home/channels/blocks/browser/browser.component.ts ***!
  \*******************************************************************/
/*! exports provided: BrowserComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "BrowserComponent", function() { return BrowserComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");


var BrowserComponent = /** @class */ (function () {
    function BrowserComponent() {
    }
    BrowserComponent.prototype.ngOnInit = function () { };
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])(),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", Function)
    ], BrowserComponent.prototype, "closeMenu", void 0);
    BrowserComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
            selector: 'Browser',
            template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! raw-loader!./browser.component.html */ "./node_modules/raw-loader/dist/cjs.js!./src/app/home/channels/blocks/browser/browser.component.html")).default,
            styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! ./browser.component.scss */ "./src/app/home/channels/blocks/browser/browser.component.scss")).default]
        })
    ], BrowserComponent);
    return BrowserComponent;
}());



/***/ }),

/***/ "./src/app/home/channels/blocks/channelnothere/channelnothere.component.scss":
/*!***********************************************************************************!*\
  !*** ./src/app/home/channels/blocks/channelnothere/channelnothere.component.scss ***!
  \***********************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJzcmMvYXBwL2hvbWUvY2hhbm5lbHMvYmxvY2tzL2NoYW5uZWxub3RoZXJlL2NoYW5uZWxub3RoZXJlLmNvbXBvbmVudC5zY3NzIn0= */");

/***/ }),

/***/ "./src/app/home/channels/blocks/channelnothere/channelnothere.component.ts":
/*!*********************************************************************************!*\
  !*** ./src/app/home/channels/blocks/channelnothere/channelnothere.component.ts ***!
  \*********************************************************************************/
/*! exports provided: ChannelNotHereComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ChannelNotHereComponent", function() { return ChannelNotHereComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/forms */ "./node_modules/@angular/forms/fesm5/forms.js");
/* harmony import */ var _ngrx_store__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @ngrx/store */ "./node_modules/@ngrx/store/fesm5/store.js");
/* harmony import */ var _store_actions__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../store/actions */ "./src/app/home/store/actions.ts");





var ChannelNotHereComponent = /** @class */ (function () {
    function ChannelNotHereComponent(store, fb) {
        this.store = store;
        this.fb = fb;
        this.showSettings = false;
    }
    ChannelNotHereComponent.prototype.ngOnInit = function () {
        this.channelnothereForm = new _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormGroup"]({
            description: new _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormControl"]('', [_angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].required])
        });
    };
    ChannelNotHereComponent.prototype.openSettings = function () {
        this.showSettings = true;
    };
    ChannelNotHereComponent.prototype.closeSettings = function () {
        this.showSettings = false;
    };
    ChannelNotHereComponent.prototype.sendFeedback = function () {
        if (this.channelnothereForm.valid) {
            this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_4__["SendFeedback"]("channel missing - " + this.channelnothereForm.value.description));
            this.showSettings = false;
            this.channelnothereForm.setValue({ description: "" });
        }
    };
    ChannelNotHereComponent.prototype.ngOnDestroy = function () { };
    ChannelNotHereComponent.ctorParameters = function () { return [
        { type: _ngrx_store__WEBPACK_IMPORTED_MODULE_3__["Store"] },
        { type: _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormBuilder"] }
    ]; };
    ChannelNotHereComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
            selector: 'ChannelNotHere',
            template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! raw-loader!./channelnothere.component.html */ "./node_modules/raw-loader/dist/cjs.js!./src/app/home/channels/blocks/channelnothere/channelnothere.component.html")).default,
            styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! ./channelnothere.component.scss */ "./src/app/home/channels/blocks/channelnothere/channelnothere.component.scss")).default]
        }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:paramtypes", [_ngrx_store__WEBPACK_IMPORTED_MODULE_3__["Store"],
            _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormBuilder"]])
    ], ChannelNotHereComponent);
    return ChannelNotHereComponent;
}());



/***/ }),

/***/ "./src/app/home/channels/blocks/email/email.component.scss":
/*!*****************************************************************!*\
  !*** ./src/app/home/channels/blocks/email/email.component.scss ***!
  \*****************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("/*\n  Override SASS' handling of HSL(a) color functions, don't touch it and let CSS handle it itself.\n  This will enable the trick with variable alpha channels for CSS color variables (see below).\n*/\n/*\n  Function for defining (not only) vertical rhythm by multiplies of 12px\n    Examples:\n    width: size(2); (equals to \"width: 24px;\")\n    line-height: size(3); (equals to \"line-height: 36px;\")\n*/\n/*\n  Responsivity mixin for custom min-width styles\n    Examples:\n    @include break-from(450px) { ... }\n*/\n/*\n  Shared loading shimmer.\n  Keep size/radius/background-color in components so they can override per-use.\n*/\n:root {\n  /*\n    Usage:\n    - regular colors: \"color: var(--hub);\"\n    - transparent colors: \"color: hsla(var(--hub-hsl), 0.3);\" (mind the \"-hsl\" suffix in variable)\n  */\n  --hub: #84569f;\n  --hub-hsl: 278, 30%, 48%;\n  --hub-darker: hsl(278, 34%, 31%);\n  --hub-darker-hsl: 278, 34%, 31%;\n  --hub-transparent: hsla(278, 30%, 48%, 0.5);\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --enterprise: hsl(162, 24%, 38%);\n  --enterprise-hsl: 162, 24%, 38%;\n  --enterprise-darker: hsl(162, 26%, 26%);\n  --enterprise-darker-hsl: 162, 26%, 26%;\n  --vault: hsl(229, 25%, 45%);\n  --vault-hsl: 229, 25%, 45%;\n  --vault-darker: hsl(230, 28%, 31%);\n  --vault-darker-hsl: 230, 28%, 31%;\n  --secondary: hsl(0, 3%, 41%);\n  --secondary-hsl: 0, 3%, 41%;\n  --secondary-darker: hsl(0, 3%, 48%);\n  --secondary-darker-hsl: 0, 3%, 48%;\n  --text: hsl(0, 3%, 15%);\n  --text-hsl: 0, 3%, 15%;\n  --text-muted: hsl(0, 3%, 41%);\n  --text-muted-hsl: 0, 3%, 41%;\n  --text-light: hsl(0, 5%, 63%);\n  --text-light-hsl: 0, 5%, 63%;\n  --text-darker: hsl(0, 3%, 0%);\n  --card: hsl(0, 0%, 100%);\n  --card-hsl: 0, 0%, 100%;\n  --card-muted: hsl(0, 0%, 98%);\n  --card-muted-hsl: 0, 0%, 98%;\n  --card-transparent: hsla(0, 0%, 100%, 0.91);\n  --info: hsl(205, 74%, 53%);\n  --info-hsl: 205, 74%, 53%;\n  --info-darker: hsl(205, 71%, 41%);\n  --info-darker-hsl: 205, 71%, 41%;\n  --success: hsl(131, 31%, 52%);\n  --success-light: hsl(131, 100%, 90%);\n  --success-hsl: 131, 31%, 52%;\n  --success-darker: hsl(130, 35%, 39%);\n  --success-darker-hsl: 130, 35%, 39%;\n  --warning: hsl(47, 86%, 47%);\n  --warning-hsl: 47, 86%, 47%;\n  --alert: hsl(2, 58%, 48%);\n  --alert-darker: hsl(2, 63%, 36%);\n  --alert-darker-hsl: 2, 63%, 36%;\n  --alert-hsl: 2, 58%, 48%;\n  --gold: hsl(51, 100%, 48%);\n  --gold-darker: hsl(51, 100%, 36%);\n  --gold-darker-hsl: 51, 100%, 36%;\n  --gold-hsl: 51, 100%, 48%;\n  --bg: hsl(0, 5%, 93%);\n  --bg-hsl: 0, 5%, 93%;\n  --bg-muted: hsl(0, 4%, 89%);\n  --bg-muted-hsl: 0, 4%, 89%;\n  --bg-white: hsl(0, 0%, 100%);\n  --bg-white-hsl: 0, 0%, 100%;\n  --bg-active: hsla(0, 0%, 0%, 0.1);\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, #b255b4 58.33%, var(--oss) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, #b255b4 100%);\n  --border-gradient: linear-gradient(90deg, hsla(278, 30%, 48%, 1) 0%, rgb(241, 48, 41) 100%);\n  --device-active: hsla(131, 31%, 52%, 1);\n  --device-inactive: hsla(0, 3%, 41%, 1);\n  --device-idle: hsla(47, 86%, 47%, 1);\n  --device-motion: hsla(2, 58%, 48%, 1);\n  --marker: hsla(47, 86%, 47%, 1);\n  --link: var(--hub);\n  --media-controls: hsla(0, 0%, 100%, 1);\n  --media-controls-bg: hsla(0, 0%, 0%, 1);\n  --media-controls-bg-light: hsla(0, 0%, 0%, 0.7);\n  --media-bar-progress: hsla(0, 0%, 100%, 0.5);\n  --media-bar-hover: hsla(0, 0%, 100%, 0.8);\n  --media-bar-detection: hsla(278, 30%, 48%, 1);\n  --media-bar-detection-highlight: hsla(47, 86%, 47%, 1);\n  --radius: 4px;\n  --main-content-gutter: 24px;\n  --grid-columns: 1fr;\n}\n:root .game2reel {\n  --hub: hsl(49 100% 50%);\n  --hub-hsl: 49 100% 50%;\n  --hub-darker: hsl(49, 100%, 40%);\n  --hub-darker-hsl: 49, 100%, 40%;\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n}\n:root .wdc {\n  --hub: hsl(0 0% 50%);\n  --hub-hsl: 0 0% 50%;\n  --hub-darker: hsl(0, 0%, 0%);\n  --hub-darker-hsl: 0, 0%, 0%;\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n}\n@media only screen and (min-width: 769px) {\n  :root {\n    --main-content-gutter: 36px;\n  }\n}\n@media only screen and (min-width: 1216px) {\n  :root {\n    --main-content-gutter: 48px;\n  }\n}\nbody.dark-theme {\n  --text: hsl(0, 0%, 90%);\n  --text-hsl: 0, 0%, 90%;\n  --text-muted: hsl(0, 0%, 70%);\n  --text-muted-hsl: 0, 0%, 70%;\n  --text-light: hsl(0, 0%, 55%);\n  --text-light-hsl: 0, 0%, 55%;\n  --text-darker: hsl(0, 0%, 100%);\n  --card: hsl(0, 0%, 18%);\n  --card-hsl: 0, 0%, 18%;\n  --card-muted: hsl(0, 0%, 15%);\n  --card-muted-hsl: 0, 0%, 15%;\n  --card-transparent: hsla(0, 0%, 18%, 0.91);\n  --bg: hsl(0, 0%, 10%);\n  --bg-hsl: 0, 0%, 10%;\n  --bg-muted: hsl(0, 0%, 20%);\n  --bg-muted-hsl: 0, 0%, 20%;\n  --bg-white: hsl(0, 0%, 15%);\n  --bg-white-hsl: 0, 0%, 15%;\n  --bg-active: hsla(0, 0%, 100%, 0.1);\n  --link: hsl(0, 0%, 100%);\n}\nbody, .sidebar-panel, .block, .card, nav, header, .mat-card, .mat-dialog-container {\n  transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease;\n}\n/*\n  Usage:\n  @extend %box-shadow;\n*/\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi9hcHAva2VyYmVyb3Mubmcvc3JjL3Njc3MvX2FwcC52YXJpYWJsZXMuc2NzcyIsInNyYy9hcHAvaG9tZS9jaGFubmVscy9ibG9ja3MvZW1haWwvZW1haWwuY29tcG9uZW50LnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBR0E7OztDQUFBO0FBTUE7Ozs7O0NBQUE7QUE2Q0E7Ozs7Q0FBQTtBQVNBOzs7Q0FBQTtBQTJCQTtFQUdFOzs7O0dBQUE7RUFPQSxjQUFBO0VBQ0Esd0JBQUE7RUFDQSxnQ0FBQTtFQUNBLCtCQUFBO0VBQ0EsMkNBQUE7RUFDQSx1QkFBQTtFQUNBLHNCQUFBO0VBQ0EsOEJBQUE7RUFDQSw2QkFBQTtFQUVBLGdDQUFBO0VBQ0EsK0JBQUE7RUFDQSx1Q0FBQTtFQUNBLHNDQUFBO0VBQ0EsMkJBQUE7RUFDQSwwQkFBQTtFQUNBLGtDQUFBO0VBQ0EsaUNBQUE7RUFFQSw0QkFBQTtFQUNBLDJCQUFBO0VBQ0EsbUNBQUE7RUFDQSxrQ0FBQTtFQUVBLHVCQUFBO0VBQ0Esc0JBQUE7RUFDQSw2QkFBQTtFQUNBLDRCQUFBO0VBQ0EsNkJBQUE7RUFDQSw0QkFBQTtFQUNBLDZCQUFBO0VBRUEsd0JBQUE7RUFDQSx1QkFBQTtFQUNBLDZCQUFBO0VBQ0EsNEJBQUE7RUFDQSwyQ0FBQTtFQUVBLDBCQUFBO0VBQ0EseUJBQUE7RUFDQSxpQ0FBQTtFQUNBLGdDQUFBO0VBQ0EsNkJBQUE7RUFDQSxvQ0FBQTtFQUNBLDRCQUFBO0VBQ0Esb0NBQUE7RUFDQSxtQ0FBQTtFQUNBLDRCQUFBO0VBQ0EsMkJBQUE7RUFDQSx5QkFBQTtFQUNBLGdDQUFBO0VBQ0EsK0JBQUE7RUFDQSx3QkFBQTtFQUNBLDBCQUFBO0VBQ0EsaUNBQUE7RUFDQSxnQ0FBQTtFQUNBLHlCQUFBO0VBRUEscUJBQUE7RUFDQSxvQkFBQTtFQUNBLDJCQUFBO0VBQ0EsMEJBQUE7RUFDQSw0QkFBQTtFQUNBLDJCQUFBO0VBQ0EsaUNBQUE7RUFFQSx3RkFBQTtFQUNBLDRFQUFBO0VBRUEsMkZBQUE7RUFFQSx1Q0FBQTtFQUNBLHNDQUFBO0VBQ0Esb0NBQUE7RUFDQSxxQ0FBQTtFQUVBLCtCQUFBO0VBRUEsa0JBQUE7RUFFQSxzQ0FBQTtFQUNBLHVDQUFBO0VBQ0EsK0NBQUE7RUFDQSw0Q0FBQTtFQUNBLHlDQUFBO0VBQ0EsNkNBQUE7RUFDQSxzREFBQTtFQW1DQSxhQUFBO0VBRUEsMkJBQUE7RUFRQSxtQkFBQTtBQ2hJRjtBRHNGRTtFQUNFLHVCQUFBO0VBQ0Esc0JBQUE7RUFDQSxnQ0FBQTtFQUNBLCtCQUFBO0VBQ0EsdUJBQUE7RUFDQSxzQkFBQTtFQUNBLDhCQUFBO0VBQ0EsNkJBQUE7RUFFQSwrRUFBQTtFQUNBLHNGQUFBO0FDckZKO0FEd0ZFO0VBQ0Usb0JBQUE7RUFDQSxtQkFBQTtFQUNBLDRCQUFBO0VBQ0EsMkJBQUE7RUFDQSx1QkFBQTtFQUNBLHNCQUFBO0VBQ0EsOEJBQUE7RUFDQSw2QkFBQTtFQUVBLCtFQUFBO0VBQ0Esc0ZBQUE7QUN2Rko7QUQ1Rkk7RUF1REo7SUF1SUksMkJBQUE7RUM5RkY7QUFDRjtBRDNGSTtFQWlESjtJQTBJSSwyQkFBQTtFQzVGRjtBQUNGO0FEb0dBO0VBQ0UsdUJBQUE7RUFDQSxzQkFBQTtFQUNBLDZCQUFBO0VBQ0EsNEJBQUE7RUFDQSw2QkFBQTtFQUNBLDRCQUFBO0VBQ0EsK0JBQUE7RUFFQSx1QkFBQTtFQUNBLHNCQUFBO0VBQ0EsNkJBQUE7RUFDQSw0QkFBQTtFQUNBLDBDQUFBO0VBRUEscUJBQUE7RUFDQSxvQkFBQTtFQUNBLDJCQUFBO0VBQ0EsMEJBQUE7RUFDQSwyQkFBQTtFQUNBLDBCQUFBO0VBQ0EsbUNBQUE7RUFFQSx3QkFBQTtBQ3BHRjtBRHdHQTtFQUNFLCtFQUFBO0FDckdGO0FEMEdBOzs7Q0FBQSIsImZpbGUiOiJzcmMvYXBwL2hvbWUvY2hhbm5lbHMvYmxvY2tzL2VtYWlsL2VtYWlsLmNvbXBvbmVudC5zY3NzIiwic291cmNlc0NvbnRlbnQiOlsiXG4vLyA9PT09PT09PT09IEZVTkNUSU9OUyAmIE1JWElOUyA9PT09PT09PT09IC8vXG5cbi8qXG4gIE92ZXJyaWRlIFNBU1MnIGhhbmRsaW5nIG9mIEhTTChhKSBjb2xvciBmdW5jdGlvbnMsIGRvbid0IHRvdWNoIGl0IGFuZCBsZXQgQ1NTIGhhbmRsZSBpdCBpdHNlbGYuXG4gIFRoaXMgd2lsbCBlbmFibGUgdGhlIHRyaWNrIHdpdGggdmFyaWFibGUgYWxwaGEgY2hhbm5lbHMgZm9yIENTUyBjb2xvciB2YXJpYWJsZXMgKHNlZSBiZWxvdykuXG4qL1xuQGZ1bmN0aW9uIGhzbGEoJGFyZ3MuLi4pIHsgQHJldHVybiAjeydoc2xhKCN7JGFyZ3N9KSd9OyB9XG5cbi8qXG4gIEZ1bmN0aW9uIGZvciBkZWZpbmluZyAobm90IG9ubHkpIHZlcnRpY2FsIHJoeXRobSBieSBtdWx0aXBsaWVzIG9mIDEycHhcbiAgICBFeGFtcGxlczpcbiAgICB3aWR0aDogc2l6ZSgyKTsgKGVxdWFscyB0byBcIndpZHRoOiAyNHB4O1wiKVxuICAgIGxpbmUtaGVpZ2h0OiBzaXplKDMpOyAoZXF1YWxzIHRvIFwibGluZS1oZWlnaHQ6IDM2cHg7XCIpXG4qL1xuQGZ1bmN0aW9uIHNpemUoJG11bHRpcGxpZXIpIHtcbiAgQHJldHVybiAkbXVsdGlwbGllciAqIDEycHg7XG59XG5cbi8vIEJ1bG1hIGJyZWFrcG9pbnRzXG4kZ2FwOiAzMnB4O1xuJG1vYmlsZTogNDgwcHg7XG4kdGFibGV0OiA3NjlweDtcbiRkZXNrdG9wOlx0OTYwcHggKyAoMiAqICRnYXApO1xuJHdpZGVzY3JlZW46XHQxMTUycHggKyAoMiAqICRnYXApO1xuJGZ1bGxoZDogMTM0NHB4ICsgKDIgKiAkZ2FwKTtcbiRzdXBlcndpZGU6IDE5MjBweCArICgyICogJGdhcCk7XG4kdWx0cmF3aWRlOiAyNDAwcHggKyAoMiAqICRnYXApO1xuXG4vLyBSZXNwb25zaXZlIG1peGluIChCdWxtYSdzKVxuQG1peGluIGJyZWFrKCRtZWRpYSkge1xuICBAaWYgJG1lZGlhID09IG0ge1xuICAgIEBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogJG1vYmlsZSkgeyBAY29udGVudDsgfVxuICB9XG4gIEBlbHNlIGlmICRtZWRpYSA9PSB0IHtcbiAgICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICR0YWJsZXQpIHsgQGNvbnRlbnQ7IH1cbiAgfVxuICBAZWxzZSBpZiAkbWVkaWEgPT0gZCB7XG4gICAgQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAkZGVza3RvcCkgeyBAY29udGVudDsgfVxuICB9XG4gIEBlbHNlIGlmICRtZWRpYSA9PSB3IHtcbiAgICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICR3aWRlc2NyZWVuKSB7IEBjb250ZW50OyB9XG4gIH1cbiAgQGVsc2UgaWYgJG1lZGlhID09IGYge1xuICAgIEBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogJGZ1bGxoZCkgeyBAY29udGVudDsgfVxuICB9XG4gIEBlbHNlIGlmICRtZWRpYSA9PSBzIHtcbiAgICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICRzdXBlcndpZGUpIHsgQGNvbnRlbnQ7IH1cbiAgfVxuICBAZWxzZSBpZiAkbWVkaWEgPT0gdSB7XG4gICAgQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAkdWx0cmF3aWRlKSB7IEBjb250ZW50OyB9XG4gIH1cbn1cblxuLypcbiAgUmVzcG9uc2l2aXR5IG1peGluIGZvciBjdXN0b20gbWluLXdpZHRoIHN0eWxlc1xuICAgIEV4YW1wbGVzOlxuICAgIEBpbmNsdWRlIGJyZWFrLWZyb20oNDUwcHgpIHsgLi4uIH1cbiovXG5AbWl4aW4gYnJlYWstZnJvbSgkc2l6ZSkge1xuICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICRzaXplKSB7IEBjb250ZW50OyB9XG59XG5cbi8qXG4gIFNoYXJlZCBsb2FkaW5nIHNoaW1tZXIuXG4gIEtlZXAgc2l6ZS9yYWRpdXMvYmFja2dyb3VuZC1jb2xvciBpbiBjb21wb25lbnRzIHNvIHRoZXkgY2FuIG92ZXJyaWRlIHBlci11c2UuXG4qL1xuQG1peGluIGxvYWRpbmctc2hpbW1lcihcbiAgJGR1cmF0aW9uOiAycyxcbiAgJHRpbWluZzogZWFzZS1pbi1vdXQsXG4gICRhbmdsZTogOTBkZWcsXG4gICRzdGFydDogaHNsYSh2YXIoLS1jYXJkLWhzbCksIDAuODIpLFxuICAkbWlkZGxlOiBoc2xhKHZhcigtLXRleHQtbGlnaHQtaHNsKSwgMC4xMiksXG4gICRlbmQ6IGhzbGEodmFyKC0tY2FyZC1oc2wpLCAwLjgyKSxcbiAgJGJhY2tncm91bmQtc2l6ZTogMjAwJSAxMDAlXG4pIHtcbiAgYmFja2dyb3VuZC1pbWFnZTogbGluZWFyLWdyYWRpZW50KFxuICAgICRhbmdsZSxcbiAgICAkc3RhcnQgMCUsXG4gICAgJG1pZGRsZSA1MCUsXG4gICAgJGVuZCAxMDAlXG4gICk7XG4gIGJhY2tncm91bmQtc2l6ZTogJGJhY2tncm91bmQtc2l6ZTtcbiAgYW5pbWF0aW9uOiBsb2FkaW5nLWFuaW1hdGlvbiAkZHVyYXRpb24gJHRpbWluZyBpbmZpbml0ZTtcbiAgd2lsbC1jaGFuZ2U6IGJhY2tncm91bmQtcG9zaXRpb247XG59XG5cblxuLy8gPT09PT09PT09PSBWQVJJQUJMRVMgPT09PT09PT09PSAvL1xuXG46cm9vdCB7XG5cbiAgLy8gLS0tLS0tLS0tLSBDT0xPUlMgLS0tLS0tLS0tLSAvL1xuICAvKlxuICAgIFVzYWdlOlxuICAgIC0gcmVndWxhciBjb2xvcnM6IFwiY29sb3I6IHZhcigtLWh1Yik7XCJcbiAgICAtIHRyYW5zcGFyZW50IGNvbG9yczogXCJjb2xvcjogaHNsYSh2YXIoLS1odWItaHNsKSwgMC4zKTtcIiAobWluZCB0aGUgXCItaHNsXCIgc3VmZml4IGluIHZhcmlhYmxlKVxuICAqL1xuXG4gIC8vIEhVQlxuICAtLWh1YjogIzg0NTY5ZjtcbiAgLS1odWItaHNsOiAyNzgsIDMwJSwgNDglO1xuICAtLWh1Yi1kYXJrZXI6IGhzbCgyNzgsIDM0JSwgMzElKTtcbiAgLS1odWItZGFya2VyLWhzbDogMjc4LCAzNCUsIDMxJTtcbiAgLS1odWItdHJhbnNwYXJlbnQ6IGhzbGEoMjc4LCAzMCUsIDQ4JSwgMC41KTtcbiAgLS1vc3M6IGhzbCgyLCA0OCUsIDM5JSk7XG4gIC0tb3NzLWhzbDogMiwgNDglLCAzOSU7XG4gIC0tb3NzLWRhcmtlcjogaHNsKDIsIDUyJSwgMjUlKTtcbiAgLS1vc3MtZGFya2VyLWhzbDogMiwgNTIlLCAyNSU7XG5cbiAgLS1lbnRlcnByaXNlOiBoc2woMTYyLCAyNCUsIDM4JSk7XG4gIC0tZW50ZXJwcmlzZS1oc2w6IDE2MiwgMjQlLCAzOCU7XG4gIC0tZW50ZXJwcmlzZS1kYXJrZXI6IGhzbCgxNjIsIDI2JSwgMjYlKTtcbiAgLS1lbnRlcnByaXNlLWRhcmtlci1oc2w6IDE2MiwgMjYlLCAyNiU7XG4gIC0tdmF1bHQ6IGhzbCgyMjksIDI1JSwgNDUlKTtcbiAgLS12YXVsdC1oc2w6IDIyOSwgMjUlLCA0NSU7XG4gIC0tdmF1bHQtZGFya2VyOiBoc2woMjMwLCAyOCUsIDMxJSk7XG4gIC0tdmF1bHQtZGFya2VyLWhzbDogMjMwLCAyOCUsIDMxJTtcblxuICAtLXNlY29uZGFyeTogaHNsKDAsIDMlLCA0MSUpO1xuICAtLXNlY29uZGFyeS1oc2w6IDAsIDMlLCA0MSU7XG4gIC0tc2Vjb25kYXJ5LWRhcmtlcjogaHNsKDAsIDMlLCA0OCUpO1xuICAtLXNlY29uZGFyeS1kYXJrZXItaHNsOiAwLCAzJSwgNDglO1xuXG4gIC0tdGV4dDogaHNsKDAsIDMlLCAxNSUpO1xuICAtLXRleHQtaHNsOiAwLCAzJSwgMTUlO1xuICAtLXRleHQtbXV0ZWQ6IGhzbCgwLCAzJSwgNDElKTtcbiAgLS10ZXh0LW11dGVkLWhzbDogMCwgMyUsIDQxJTtcbiAgLS10ZXh0LWxpZ2h0OiBoc2woMCwgNSUsIDYzJSk7XG4gIC0tdGV4dC1saWdodC1oc2w6IDAsIDUlLCA2MyU7XG4gIC0tdGV4dC1kYXJrZXI6IGhzbCgwLCAzJSwgMCUpO1xuXG4gIC0tY2FyZDogaHNsKDAsIDAlLCAxMDAlKTtcbiAgLS1jYXJkLWhzbDogMCwgMCUsIDEwMCU7XG4gIC0tY2FyZC1tdXRlZDogaHNsKDAsIDAlLCA5OCUpO1xuICAtLWNhcmQtbXV0ZWQtaHNsOiAwLCAwJSwgOTglO1xuICAtLWNhcmQtdHJhbnNwYXJlbnQ6IGhzbGEoMCwgMCUsIDEwMCUsIDAuOTEpO1xuXG4gIC0taW5mbzogaHNsKDIwNSwgNzQlLCA1MyUpO1xuICAtLWluZm8taHNsOiAyMDUsIDc0JSwgNTMlO1xuICAtLWluZm8tZGFya2VyOiBoc2woMjA1LCA3MSUsIDQxJSk7XG4gIC0taW5mby1kYXJrZXItaHNsOiAyMDUsIDcxJSwgNDElO1xuICAtLXN1Y2Nlc3M6IGhzbCgxMzEsIDMxJSwgNTIlKTtcbiAgLS1zdWNjZXNzLWxpZ2h0OiBoc2woMTMxLCAxMDAlLCA5MCUpO1xuICAtLXN1Y2Nlc3MtaHNsOiAxMzEsIDMxJSwgNTIlO1xuICAtLXN1Y2Nlc3MtZGFya2VyOiBoc2woMTMwLCAzNSUsIDM5JSk7XG4gIC0tc3VjY2Vzcy1kYXJrZXItaHNsOiAxMzAsIDM1JSwgMzklO1xuICAtLXdhcm5pbmc6IGhzbCg0NywgODYlLCA0NyUpO1xuICAtLXdhcm5pbmctaHNsOiA0NywgODYlLCA0NyU7XG4gIC0tYWxlcnQ6IGhzbCgyLCA1OCUsIDQ4JSk7XG4gIC0tYWxlcnQtZGFya2VyOiBoc2woMiwgNjMlLCAzNiUpO1xuICAtLWFsZXJ0LWRhcmtlci1oc2w6IDIsIDYzJSwgMzYlO1xuICAtLWFsZXJ0LWhzbDogMiwgNTglLCA0OCU7XG4gIC0tZ29sZDogaHNsKDUxLCAxMDAlLCA0OCUpO1xuICAtLWdvbGQtZGFya2VyOiBoc2woNTEsIDEwMCUsIDM2JSk7XG4gIC0tZ29sZC1kYXJrZXItaHNsOiA1MSwgMTAwJSwgMzYlO1xuICAtLWdvbGQtaHNsOiA1MSwgMTAwJSwgNDglO1xuXG4gIC0tYmc6IGhzbCgwLCA1JSwgOTMlKTtcbiAgLS1iZy1oc2w6IDAsIDUlLCA5MyU7XG4gIC0tYmctbXV0ZWQ6IGhzbCgwLCA0JSwgODklKTtcbiAgLS1iZy1tdXRlZC1oc2w6IDAsIDQlLCA4OSU7XG4gIC0tYmctd2hpdGU6IGhzbCgwLCAwJSwgMTAwJSk7XG4gIC0tYmctd2hpdGUtaHNsOiAwLCAwJSwgMTAwJTtcbiAgLS1iZy1hY3RpdmU6IGhzbGEoMCwgMCUsIDAlLCAwLjEpO1xuXG4gIC0tdXBwZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgI2IyNTViNCA1OC4zMyUsIHZhcigtLW9zcykgMTAwJSk7XG4gIC0tdXBwZXItZ3JhZGllbnQtbW9iaWxlOiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsICNiMjU1YjQgMTAwJSk7XG5cbiAgLS1ib3JkZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgaHNsYSgyNzgsIDMwJSwgNDglLCAxKSAwJSwgcmdiKDI0MSwgNDgsIDQxKSAxMDAlKTtcblxuICAtLWRldmljZS1hY3RpdmU6IGhzbGEoMTMxLCAzMSUsIDUyJSwgMSk7XG4gIC0tZGV2aWNlLWluYWN0aXZlOiBoc2xhKDAsIDMlLCA0MSUsIDEpO1xuICAtLWRldmljZS1pZGxlOiBoc2xhKDQ3LCA4NiUsIDQ3JSwgMSk7XG4gIC0tZGV2aWNlLW1vdGlvbjogaHNsYSgyLCA1OCUsIDQ4JSwgMSk7XG5cbiAgLS1tYXJrZXI6IGhzbGEoNDcsIDg2JSwgNDclLCAxKTtcblxuICAtLWxpbms6IHZhcigtLWh1Yik7XG5cbiAgLS1tZWRpYS1jb250cm9sczogaHNsYSgwLCAwJSwgMTAwJSwgMSk7XG4gIC0tbWVkaWEtY29udHJvbHMtYmc6IGhzbGEoMCwgMCUsIDAlLCAxKTtcbiAgLS1tZWRpYS1jb250cm9scy1iZy1saWdodDogaHNsYSgwLCAwJSwgMCUsIDAuNyk7XG4gIC0tbWVkaWEtYmFyLXByb2dyZXNzOiBoc2xhKDAsIDAlLCAxMDAlLCAwLjUpO1xuICAtLW1lZGlhLWJhci1ob3ZlcjogaHNsYSgwLCAwJSwgMTAwJSwgMC44KTtcbiAgLS1tZWRpYS1iYXItZGV0ZWN0aW9uOiBoc2xhKDI3OCwgMzAlLCA0OCUsIDEpO1xuICAtLW1lZGlhLWJhci1kZXRlY3Rpb24taGlnaGxpZ2h0OiBoc2xhKDQ3LCA4NiUsIDQ3JSwgMSk7XG5cbiAgLy8gR0FNRTJSRUVMXG4gIC5nYW1lMnJlZWwge1xuICAgIC0taHViOiBoc2woNDkgMTAwJSA1MCUpO1xuICAgIC0taHViLWhzbDogNDkgMTAwJSA1MCU7XG4gICAgLS1odWItZGFya2VyOiBoc2woNDksIDEwMCUsIDQwJSk7XG4gICAgLS1odWItZGFya2VyLWhzbDogNDksIDEwMCUsIDQwJTtcbiAgICAtLW9zczogaHNsKDIsIDQ4JSwgMzklKTtcbiAgICAtLW9zcy1oc2w6IDIsIDQ4JSwgMzklO1xuICAgIC0tb3NzLWRhcmtlcjogaHNsKDIsIDUyJSwgMjUlKTtcbiAgICAtLW9zcy1kYXJrZXItaHNsOiAyLCA1MiUsIDI1JTtcblxuICAgIC0tdXBwZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG4gICAgLS11cHBlci1ncmFkaWVudC1tb2JpbGU6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG4gIH1cblxuICAud2RjIHtcbiAgICAtLWh1YjogaHNsKDAgMCUgNTAlKTtcbiAgICAtLWh1Yi1oc2w6IDAgMCUgNTAlO1xuICAgIC0taHViLWRhcmtlcjogaHNsKDAsIDAlLCAwJSk7XG4gICAgLS1odWItZGFya2VyLWhzbDogMCwgMCUsIDAlO1xuICAgIC0tb3NzOiBoc2woMiwgNDglLCAzOSUpO1xuICAgIC0tb3NzLWhzbDogMiwgNDglLCAzOSU7XG4gICAgLS1vc3MtZGFya2VyOiBoc2woMiwgNTIlLCAyNSUpO1xuICAgIC0tb3NzLWRhcmtlci1oc2w6IDIsIDUyJSwgMjUlO1xuXG4gICAgLS11cHBlci1ncmFkaWVudDogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCB2YXIoLS1odWItZGFya2VyKSAxMDAlKTtcbiAgICAtLXVwcGVyLWdyYWRpZW50LW1vYmlsZTogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCB2YXIoLS1odWItZGFya2VyKSAxMDAlKTtcbiAgfVxuXG5cblxuICAvLyAtLS0tLS0tLS0tIFVJIC0tLS0tLS0tLS0gLy9cblxuICAtLXJhZGl1czogNHB4O1xuXG4gIC0tbWFpbi1jb250ZW50LWd1dHRlcjogMjRweDsgLy8gbWFyZ2lucyBiZXR3ZWVuIG1haW4gY29udGVudCBhbmQgc2lkZWJhci92aWV3cG9ydFxuICBAaW5jbHVkZSBicmVhayh0KSB7XG4gICAgLS1tYWluLWNvbnRlbnQtZ3V0dGVyOiAzNnB4O1xuICB9XG4gIEBpbmNsdWRlIGJyZWFrKHcpIHtcbiAgICAtLW1haW4tY29udGVudC1ndXR0ZXI6IDQ4cHg7XG4gIH1cblxuICAtLWdyaWQtY29sdW1uczogMWZyO1xuXG59XG5cbi8vID09PT09PT09PT0gREFSSyBUSEVNRSA9PT09PT09PT09IC8vXG5cbmJvZHkuZGFyay10aGVtZSB7XG4gIC0tdGV4dDogaHNsKDAsIDAlLCA5MCUpO1xuICAtLXRleHQtaHNsOiAwLCAwJSwgOTAlO1xuICAtLXRleHQtbXV0ZWQ6IGhzbCgwLCAwJSwgNzAlKTtcbiAgLS10ZXh0LW11dGVkLWhzbDogMCwgMCUsIDcwJTtcbiAgLS10ZXh0LWxpZ2h0OiBoc2woMCwgMCUsIDU1JSk7XG4gIC0tdGV4dC1saWdodC1oc2w6IDAsIDAlLCA1NSU7XG4gIC0tdGV4dC1kYXJrZXI6IGhzbCgwLCAwJSwgMTAwJSk7XG5cbiAgLS1jYXJkOiBoc2woMCwgMCUsIDE4JSk7XG4gIC0tY2FyZC1oc2w6IDAsIDAlLCAxOCU7XG4gIC0tY2FyZC1tdXRlZDogaHNsKDAsIDAlLCAxNSUpO1xuICAtLWNhcmQtbXV0ZWQtaHNsOiAwLCAwJSwgMTUlO1xuICAtLWNhcmQtdHJhbnNwYXJlbnQ6IGhzbGEoMCwgMCUsIDE4JSwgMC45MSk7XG5cbiAgLS1iZzogaHNsKDAsIDAlLCAxMCUpO1xuICAtLWJnLWhzbDogMCwgMCUsIDEwJTtcbiAgLS1iZy1tdXRlZDogaHNsKDAsIDAlLCAyMCUpO1xuICAtLWJnLW11dGVkLWhzbDogMCwgMCUsIDIwJTtcbiAgLS1iZy13aGl0ZTogaHNsKDAsIDAlLCAxNSUpO1xuICAtLWJnLXdoaXRlLWhzbDogMCwgMCUsIDE1JTtcbiAgLS1iZy1hY3RpdmU6IGhzbGEoMCwgMCUsIDEwMCUsIDAuMSk7XG5cbiAgLS1saW5rOiBoc2woMCwgMCUsIDEwMCUpO1xufVxuXG4vLyBUaGVtZSB0cmFuc2l0aW9uIGZvciBzbW9vdGggZGFyayBtb2RlIHN3aXRjaGluZ1xuYm9keSwgLnNpZGViYXItcGFuZWwsIC5ibG9jaywgLmNhcmQsIG5hdiwgaGVhZGVyLCAubWF0LWNhcmQsIC5tYXQtZGlhbG9nLWNvbnRhaW5lciB7XG4gIHRyYW5zaXRpb246IGJhY2tncm91bmQtY29sb3IgMC4zcyBlYXNlLCBjb2xvciAwLjNzIGVhc2UsIGJvcmRlci1jb2xvciAwLjNzIGVhc2U7XG59XG5cblxuLy8gPT09PT09PT09PSBQTEFDRUhPTERFUlMgPT09PT09PT09PSAvL1xuLypcbiAgVXNhZ2U6XG4gIEBleHRlbmQgJWJveC1zaGFkb3c7XG4qL1xuXG4lY2FyZC1oZWFkZXItc2hhZG93IHtcbiAgYm94LXNoYWRvdzogMCAxcHggMXB4IHJnYmEoMCwgMCwgMCwgMC4wNyk7XG59XG5cbiVjYXJkLWZvb3Rlci1zaGFkb3cge1xuICBib3gtc2hhZG93OiAwIC0xcHggMXB4IHJnYmEoMCwgMCwgMCwgMC4wNyk7XG59XG5cbiVib3gtc2hhZG93IHtcbiAgYm94LXNoYWRvdzogMHB4IDRweCA0cHggcmdiYSgwLCAwLCAwLCAwLjAzKTtcbn1cblxuJWJveC1zaGFkb3ctYmlnZ2VyIHtcbiAgYm94LXNoYWRvdzogMHB4IDRweCAzNHB4IHJnYmEoMCwgMCwgMCwgMC4wNCksIDBweCAzcHggNHB4IHJnYmEoMCwgMCwgMCwgMC4xKTtcbn1cblxuJW1vZGFsLXNoYWRvdyB7XG4gIGJveC1zaGFkb3c6IDBweCA0cHggMzRweCByZ2JhKDAsIDAsIDAsIDAuMjQpLCAwcHggM3B4IDRweCByZ2JhKDAsIDAsIDAsIDAuMik7XG59XG5cbiV0Zngge1xuICB0cmFuc2l0aW9uOiBhbGwgMC4xcztcbn1cblxuJXRleHQtZWxsaXBzaXMge1xuICBvdmVyZmxvdzogaGlkZGVuO1xuICB0ZXh0LW92ZXJmbG93OiBlbGxpcHNpcztcbiAgd2hpdGUtc3BhY2U6IG5vd3JhcDtcbn1cblxuLy8gTWl4aW4gZm9yIGNvbW1vbiBmbGV4IHN0eWxlc1xuQG1peGluIGZsZXgtc3BhY2Uge1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWJldHdlZW47XG59XG5cbkBtaXhpbiBmbGV4LWNlbnRlciB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGp1c3RpZnktY29udGVudDogY2VudGVyO1xufVxuXG4vLyBNaXhpbiBmb3IgYnV0dG9uIHN0eWxlc1xuQG1peGluIGJ1dHRvbi1zdHlsZXMoJGJnLWNvbG9yLCAkYm9yZGVyLWNvbG9yKSB7XG4gIHBhZGRpbmc6IHNpemUoMC4yNSkgc2l6ZSgxKTtcbiAgYm94LXNpemluZzogYm9yZGVyLWJveDtcbiAgYmFja2dyb3VuZC1jb2xvcjogJGJnLWNvbG9yO1xuICBjb2xvcjogdmFyKC0tY2FyZCk7XG4gIGJvcmRlci1yYWRpdXM6IHZhcigtLXJhZGl1cyk7XG4gIGJvcmRlci1ib3R0b206IDJweCBzb2xpZCAkYm9yZGVyLWNvbG9yO1xuICB0cmFuc2l0aW9uOiBiYWNrZ3JvdW5kLWNvbG9yIDAuM3M7XG4gIGN1cnNvcjogcG9pbnRlcjtcbn1cblxuLy8gTWl4aW4gZm9yIGljb24gc3R5bGVzXG5AbWl4aW4gaWNvbi1zdHlsZXMge1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgaGVpZ2h0OiBzaXplKDEpO1xuICB3aWR0aDogc2l6ZSgxKTtcbn1cblxuLy8gTWl4aW4gZm9yIGhvdmVyIHN0eWxlc1xuQG1peGluIGhvdmVyLXN0eWxlcygkYmctY29sb3IpIHtcbiAgJjpob3ZlciB7XG4gICAgYm9yZGVyOiAwO1xuICAgIGJhY2tncm91bmQtY29sb3I6ICRiZy1jb2xvcjtcbiAgfVxufVxuXG5AbWl4aW4gZWRpdC1idXR0b257XG4gIGNvbG9yOiB2YXIoLS1odWIpO1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgU3ZnSWNvbntcbiAgICBjdXJzb3I6IHBvaW50ZXI7XG4gICAgaGVpZ2h0OiBzaXplKDEuMjUpO1xuICAgIHdpZHRoOiBzaXplKDEuMjUpO1xuICAgICY6aG92ZXIsICYuLS1hY3RpdmV7XG4gICAgICBjb2xvcjogdmFyKC0taHViLWRhcmtlcik7XG4gICAgfVxuICB9XG59XG4iLCIvKlxuICBPdmVycmlkZSBTQVNTJyBoYW5kbGluZyBvZiBIU0woYSkgY29sb3IgZnVuY3Rpb25zLCBkb24ndCB0b3VjaCBpdCBhbmQgbGV0IENTUyBoYW5kbGUgaXQgaXRzZWxmLlxuICBUaGlzIHdpbGwgZW5hYmxlIHRoZSB0cmljayB3aXRoIHZhcmlhYmxlIGFscGhhIGNoYW5uZWxzIGZvciBDU1MgY29sb3IgdmFyaWFibGVzIChzZWUgYmVsb3cpLlxuKi9cbi8qXG4gIEZ1bmN0aW9uIGZvciBkZWZpbmluZyAobm90IG9ubHkpIHZlcnRpY2FsIHJoeXRobSBieSBtdWx0aXBsaWVzIG9mIDEycHhcbiAgICBFeGFtcGxlczpcbiAgICB3aWR0aDogc2l6ZSgyKTsgKGVxdWFscyB0byBcIndpZHRoOiAyNHB4O1wiKVxuICAgIGxpbmUtaGVpZ2h0OiBzaXplKDMpOyAoZXF1YWxzIHRvIFwibGluZS1oZWlnaHQ6IDM2cHg7XCIpXG4qL1xuLypcbiAgUmVzcG9uc2l2aXR5IG1peGluIGZvciBjdXN0b20gbWluLXdpZHRoIHN0eWxlc1xuICAgIEV4YW1wbGVzOlxuICAgIEBpbmNsdWRlIGJyZWFrLWZyb20oNDUwcHgpIHsgLi4uIH1cbiovXG4vKlxuICBTaGFyZWQgbG9hZGluZyBzaGltbWVyLlxuICBLZWVwIHNpemUvcmFkaXVzL2JhY2tncm91bmQtY29sb3IgaW4gY29tcG9uZW50cyBzbyB0aGV5IGNhbiBvdmVycmlkZSBwZXItdXNlLlxuKi9cbjpyb290IHtcbiAgLypcbiAgICBVc2FnZTpcbiAgICAtIHJlZ3VsYXIgY29sb3JzOiBcImNvbG9yOiB2YXIoLS1odWIpO1wiXG4gICAgLSB0cmFuc3BhcmVudCBjb2xvcnM6IFwiY29sb3I6IGhzbGEodmFyKC0taHViLWhzbCksIDAuMyk7XCIgKG1pbmQgdGhlIFwiLWhzbFwiIHN1ZmZpeCBpbiB2YXJpYWJsZSlcbiAgKi9cbiAgLS1odWI6ICM4NDU2OWY7XG4gIC0taHViLWhzbDogMjc4LCAzMCUsIDQ4JTtcbiAgLS1odWItZGFya2VyOiBoc2woMjc4LCAzNCUsIDMxJSk7XG4gIC0taHViLWRhcmtlci1oc2w6IDI3OCwgMzQlLCAzMSU7XG4gIC0taHViLXRyYW5zcGFyZW50OiBoc2xhKDI3OCwgMzAlLCA0OCUsIDAuNSk7XG4gIC0tb3NzOiBoc2woMiwgNDglLCAzOSUpO1xuICAtLW9zcy1oc2w6IDIsIDQ4JSwgMzklO1xuICAtLW9zcy1kYXJrZXI6IGhzbCgyLCA1MiUsIDI1JSk7XG4gIC0tb3NzLWRhcmtlci1oc2w6IDIsIDUyJSwgMjUlO1xuICAtLWVudGVycHJpc2U6IGhzbCgxNjIsIDI0JSwgMzglKTtcbiAgLS1lbnRlcnByaXNlLWhzbDogMTYyLCAyNCUsIDM4JTtcbiAgLS1lbnRlcnByaXNlLWRhcmtlcjogaHNsKDE2MiwgMjYlLCAyNiUpO1xuICAtLWVudGVycHJpc2UtZGFya2VyLWhzbDogMTYyLCAyNiUsIDI2JTtcbiAgLS12YXVsdDogaHNsKDIyOSwgMjUlLCA0NSUpO1xuICAtLXZhdWx0LWhzbDogMjI5LCAyNSUsIDQ1JTtcbiAgLS12YXVsdC1kYXJrZXI6IGhzbCgyMzAsIDI4JSwgMzElKTtcbiAgLS12YXVsdC1kYXJrZXItaHNsOiAyMzAsIDI4JSwgMzElO1xuICAtLXNlY29uZGFyeTogaHNsKDAsIDMlLCA0MSUpO1xuICAtLXNlY29uZGFyeS1oc2w6IDAsIDMlLCA0MSU7XG4gIC0tc2Vjb25kYXJ5LWRhcmtlcjogaHNsKDAsIDMlLCA0OCUpO1xuICAtLXNlY29uZGFyeS1kYXJrZXItaHNsOiAwLCAzJSwgNDglO1xuICAtLXRleHQ6IGhzbCgwLCAzJSwgMTUlKTtcbiAgLS10ZXh0LWhzbDogMCwgMyUsIDE1JTtcbiAgLS10ZXh0LW11dGVkOiBoc2woMCwgMyUsIDQxJSk7XG4gIC0tdGV4dC1tdXRlZC1oc2w6IDAsIDMlLCA0MSU7XG4gIC0tdGV4dC1saWdodDogaHNsKDAsIDUlLCA2MyUpO1xuICAtLXRleHQtbGlnaHQtaHNsOiAwLCA1JSwgNjMlO1xuICAtLXRleHQtZGFya2VyOiBoc2woMCwgMyUsIDAlKTtcbiAgLS1jYXJkOiBoc2woMCwgMCUsIDEwMCUpO1xuICAtLWNhcmQtaHNsOiAwLCAwJSwgMTAwJTtcbiAgLS1jYXJkLW11dGVkOiBoc2woMCwgMCUsIDk4JSk7XG4gIC0tY2FyZC1tdXRlZC1oc2w6IDAsIDAlLCA5OCU7XG4gIC0tY2FyZC10cmFuc3BhcmVudDogaHNsYSgwLCAwJSwgMTAwJSwgMC45MSk7XG4gIC0taW5mbzogaHNsKDIwNSwgNzQlLCA1MyUpO1xuICAtLWluZm8taHNsOiAyMDUsIDc0JSwgNTMlO1xuICAtLWluZm8tZGFya2VyOiBoc2woMjA1LCA3MSUsIDQxJSk7XG4gIC0taW5mby1kYXJrZXItaHNsOiAyMDUsIDcxJSwgNDElO1xuICAtLXN1Y2Nlc3M6IGhzbCgxMzEsIDMxJSwgNTIlKTtcbiAgLS1zdWNjZXNzLWxpZ2h0OiBoc2woMTMxLCAxMDAlLCA5MCUpO1xuICAtLXN1Y2Nlc3MtaHNsOiAxMzEsIDMxJSwgNTIlO1xuICAtLXN1Y2Nlc3MtZGFya2VyOiBoc2woMTMwLCAzNSUsIDM5JSk7XG4gIC0tc3VjY2Vzcy1kYXJrZXItaHNsOiAxMzAsIDM1JSwgMzklO1xuICAtLXdhcm5pbmc6IGhzbCg0NywgODYlLCA0NyUpO1xuICAtLXdhcm5pbmctaHNsOiA0NywgODYlLCA0NyU7XG4gIC0tYWxlcnQ6IGhzbCgyLCA1OCUsIDQ4JSk7XG4gIC0tYWxlcnQtZGFya2VyOiBoc2woMiwgNjMlLCAzNiUpO1xuICAtLWFsZXJ0LWRhcmtlci1oc2w6IDIsIDYzJSwgMzYlO1xuICAtLWFsZXJ0LWhzbDogMiwgNTglLCA0OCU7XG4gIC0tZ29sZDogaHNsKDUxLCAxMDAlLCA0OCUpO1xuICAtLWdvbGQtZGFya2VyOiBoc2woNTEsIDEwMCUsIDM2JSk7XG4gIC0tZ29sZC1kYXJrZXItaHNsOiA1MSwgMTAwJSwgMzYlO1xuICAtLWdvbGQtaHNsOiA1MSwgMTAwJSwgNDglO1xuICAtLWJnOiBoc2woMCwgNSUsIDkzJSk7XG4gIC0tYmctaHNsOiAwLCA1JSwgOTMlO1xuICAtLWJnLW11dGVkOiBoc2woMCwgNCUsIDg5JSk7XG4gIC0tYmctbXV0ZWQtaHNsOiAwLCA0JSwgODklO1xuICAtLWJnLXdoaXRlOiBoc2woMCwgMCUsIDEwMCUpO1xuICAtLWJnLXdoaXRlLWhzbDogMCwgMCUsIDEwMCU7XG4gIC0tYmctYWN0aXZlOiBoc2xhKDAsIDAlLCAwJSwgMC4xKTtcbiAgLS11cHBlci1ncmFkaWVudDogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCAjYjI1NWI0IDU4LjMzJSwgdmFyKC0tb3NzKSAxMDAlKTtcbiAgLS11cHBlci1ncmFkaWVudC1tb2JpbGU6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgI2IyNTViNCAxMDAlKTtcbiAgLS1ib3JkZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgaHNsYSgyNzgsIDMwJSwgNDglLCAxKSAwJSwgcmdiKDI0MSwgNDgsIDQxKSAxMDAlKTtcbiAgLS1kZXZpY2UtYWN0aXZlOiBoc2xhKDEzMSwgMzElLCA1MiUsIDEpO1xuICAtLWRldmljZS1pbmFjdGl2ZTogaHNsYSgwLCAzJSwgNDElLCAxKTtcbiAgLS1kZXZpY2UtaWRsZTogaHNsYSg0NywgODYlLCA0NyUsIDEpO1xuICAtLWRldmljZS1tb3Rpb246IGhzbGEoMiwgNTglLCA0OCUsIDEpO1xuICAtLW1hcmtlcjogaHNsYSg0NywgODYlLCA0NyUsIDEpO1xuICAtLWxpbms6IHZhcigtLWh1Yik7XG4gIC0tbWVkaWEtY29udHJvbHM6IGhzbGEoMCwgMCUsIDEwMCUsIDEpO1xuICAtLW1lZGlhLWNvbnRyb2xzLWJnOiBoc2xhKDAsIDAlLCAwJSwgMSk7XG4gIC0tbWVkaWEtY29udHJvbHMtYmctbGlnaHQ6IGhzbGEoMCwgMCUsIDAlLCAwLjcpO1xuICAtLW1lZGlhLWJhci1wcm9ncmVzczogaHNsYSgwLCAwJSwgMTAwJSwgMC41KTtcbiAgLS1tZWRpYS1iYXItaG92ZXI6IGhzbGEoMCwgMCUsIDEwMCUsIDAuOCk7XG4gIC0tbWVkaWEtYmFyLWRldGVjdGlvbjogaHNsYSgyNzgsIDMwJSwgNDglLCAxKTtcbiAgLS1tZWRpYS1iYXItZGV0ZWN0aW9uLWhpZ2hsaWdodDogaHNsYSg0NywgODYlLCA0NyUsIDEpO1xuICAtLXJhZGl1czogNHB4O1xuICAtLW1haW4tY29udGVudC1ndXR0ZXI6IDI0cHg7XG4gIC0tZ3JpZC1jb2x1bW5zOiAxZnI7XG59XG46cm9vdCAuZ2FtZTJyZWVsIHtcbiAgLS1odWI6IGhzbCg0OSAxMDAlIDUwJSk7XG4gIC0taHViLWhzbDogNDkgMTAwJSA1MCU7XG4gIC0taHViLWRhcmtlcjogaHNsKDQ5LCAxMDAlLCA0MCUpO1xuICAtLWh1Yi1kYXJrZXItaHNsOiA0OSwgMTAwJSwgNDAlO1xuICAtLW9zczogaHNsKDIsIDQ4JSwgMzklKTtcbiAgLS1vc3MtaHNsOiAyLCA0OCUsIDM5JTtcbiAgLS1vc3MtZGFya2VyOiBoc2woMiwgNTIlLCAyNSUpO1xuICAtLW9zcy1kYXJrZXItaHNsOiAyLCA1MiUsIDI1JTtcbiAgLS11cHBlci1ncmFkaWVudDogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCB2YXIoLS1odWItZGFya2VyKSAxMDAlKTtcbiAgLS11cHBlci1ncmFkaWVudC1tb2JpbGU6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG59XG46cm9vdCAud2RjIHtcbiAgLS1odWI6IGhzbCgwIDAlIDUwJSk7XG4gIC0taHViLWhzbDogMCAwJSA1MCU7XG4gIC0taHViLWRhcmtlcjogaHNsKDAsIDAlLCAwJSk7XG4gIC0taHViLWRhcmtlci1oc2w6IDAsIDAlLCAwJTtcbiAgLS1vc3M6IGhzbCgyLCA0OCUsIDM5JSk7XG4gIC0tb3NzLWhzbDogMiwgNDglLCAzOSU7XG4gIC0tb3NzLWRhcmtlcjogaHNsKDIsIDUyJSwgMjUlKTtcbiAgLS1vc3MtZGFya2VyLWhzbDogMiwgNTIlLCAyNSU7XG4gIC0tdXBwZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG4gIC0tdXBwZXItZ3JhZGllbnQtbW9iaWxlOiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsIHZhcigtLWh1Yi1kYXJrZXIpIDEwMCUpO1xufVxuQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiA3NjlweCkge1xuICA6cm9vdCB7XG4gICAgLS1tYWluLWNvbnRlbnQtZ3V0dGVyOiAzNnB4O1xuICB9XG59XG5AbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6IDEyMTZweCkge1xuICA6cm9vdCB7XG4gICAgLS1tYWluLWNvbnRlbnQtZ3V0dGVyOiA0OHB4O1xuICB9XG59XG5cbmJvZHkuZGFyay10aGVtZSB7XG4gIC0tdGV4dDogaHNsKDAsIDAlLCA5MCUpO1xuICAtLXRleHQtaHNsOiAwLCAwJSwgOTAlO1xuICAtLXRleHQtbXV0ZWQ6IGhzbCgwLCAwJSwgNzAlKTtcbiAgLS10ZXh0LW11dGVkLWhzbDogMCwgMCUsIDcwJTtcbiAgLS10ZXh0LWxpZ2h0OiBoc2woMCwgMCUsIDU1JSk7XG4gIC0tdGV4dC1saWdodC1oc2w6IDAsIDAlLCA1NSU7XG4gIC0tdGV4dC1kYXJrZXI6IGhzbCgwLCAwJSwgMTAwJSk7XG4gIC0tY2FyZDogaHNsKDAsIDAlLCAxOCUpO1xuICAtLWNhcmQtaHNsOiAwLCAwJSwgMTglO1xuICAtLWNhcmQtbXV0ZWQ6IGhzbCgwLCAwJSwgMTUlKTtcbiAgLS1jYXJkLW11dGVkLWhzbDogMCwgMCUsIDE1JTtcbiAgLS1jYXJkLXRyYW5zcGFyZW50OiBoc2xhKDAsIDAlLCAxOCUsIDAuOTEpO1xuICAtLWJnOiBoc2woMCwgMCUsIDEwJSk7XG4gIC0tYmctaHNsOiAwLCAwJSwgMTAlO1xuICAtLWJnLW11dGVkOiBoc2woMCwgMCUsIDIwJSk7XG4gIC0tYmctbXV0ZWQtaHNsOiAwLCAwJSwgMjAlO1xuICAtLWJnLXdoaXRlOiBoc2woMCwgMCUsIDE1JSk7XG4gIC0tYmctd2hpdGUtaHNsOiAwLCAwJSwgMTUlO1xuICAtLWJnLWFjdGl2ZTogaHNsYSgwLCAwJSwgMTAwJSwgMC4xKTtcbiAgLS1saW5rOiBoc2woMCwgMCUsIDEwMCUpO1xufVxuXG5ib2R5LCAuc2lkZWJhci1wYW5lbCwgLmJsb2NrLCAuY2FyZCwgbmF2LCBoZWFkZXIsIC5tYXQtY2FyZCwgLm1hdC1kaWFsb2ctY29udGFpbmVyIHtcbiAgdHJhbnNpdGlvbjogYmFja2dyb3VuZC1jb2xvciAwLjNzIGVhc2UsIGNvbG9yIDAuM3MgZWFzZSwgYm9yZGVyLWNvbG9yIDAuM3MgZWFzZTtcbn1cblxuLypcbiAgVXNhZ2U6XG4gIEBleHRlbmQgJWJveC1zaGFkb3c7XG4qLyJdfQ== */");

/***/ }),

/***/ "./src/app/home/channels/blocks/email/email.component.ts":
/*!***************************************************************!*\
  !*** ./src/app/home/channels/blocks/email/email.component.ts ***!
  \***************************************************************/
/*! exports provided: EmailComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "EmailComponent", function() { return EmailComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/forms */ "./node_modules/@angular/forms/fesm5/forms.js");
/* harmony import */ var _ngrx_store__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @ngrx/store */ "./node_modules/@ngrx/store/fesm5/store.js");
/* harmony import */ var _angular_material_dialog__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/material/dialog */ "./node_modules/@angular/material/esm5/dialog.es5.js");
/* harmony import */ var _help_help_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../help/help.component */ "./src/app/home/channels/blocks/help/help.component.ts");
/* harmony import */ var _store__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../store */ "./src/app/home/channels/store/index.ts");
/* harmony import */ var _store_actions__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../store/actions */ "./src/app/home/channels/store/actions.ts");








var EmailComponent = /** @class */ (function () {
    function EmailComponent(store, dialog, fb) {
        this.store = store;
        this.dialog = dialog;
        this.fb = fb;
        this.showInfo = true;
        this.showSettings = false;
        this.emailChannel$ = this.store.select(_store__WEBPACK_IMPORTED_MODULE_6__["getEmailChannel"]);
    }
    EmailComponent.prototype.ngOnInit = function () {
        var _this = this;
        this.emailForm = new _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormGroup"]({
            email: new _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormControl"]('', [_angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].required, _angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].email])
        });
        this.emailChannelSubscription = this.emailChannel$.subscribe(function (channel) {
            _this.emailChannel = Object.assign({}, channel);
            _this.emailIsValid = _this.emailChannel.valid;
            _this.emailForm.get('email').setValue(_this.emailChannel.email);
        });
        this.toggleEnable = this.toggleEnable.bind(this);
    };
    EmailComponent.prototype.test = function () {
        this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_7__["TestChannel"]("email"));
        return false;
    };
    EmailComponent.prototype.openSettings = function () {
        this.showSettings = true;
    };
    EmailComponent.prototype.closeSettings = function () {
        this.showSettings = false;
    };
    EmailComponent.prototype.openHelp = function () {
        this.requestInformation("email");
        var dialogRef = this.dialog.open(_help_help_component__WEBPACK_IMPORTED_MODULE_5__["HelpComponent"], {
            width: '80vw',
            height: 'auto',
            data: {
                videoId: '280796988'
            }
        });
    };
    EmailComponent.prototype.updateEmail = function () {
        if (this.emailForm.valid) {
            if (!this.isDemo) {
                this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_7__["UpdateChannel"]({
                    channel: 'email',
                    payload: {
                        address: this.emailForm.get('email').value,
                        valid: true
                    }
                }));
            }
            this.showSettings = false;
        }
    };
    EmailComponent.prototype.toggleEnable = function (status) {
        if (!this.isDemo) {
            this.emailChannel.enabled = status;
            this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_7__["UpdateChannel"]({
                channel: 'email',
                payload: {
                    enabled: this.emailChannel.enabled
                }
            }));
        }
    };
    EmailComponent.prototype.ngOnDestroy = function () {
        this.emailChannelSubscription.unsubscribe();
    };
    EmailComponent.ctorParameters = function () { return [
        { type: _ngrx_store__WEBPACK_IMPORTED_MODULE_3__["Store"] },
        { type: _angular_material_dialog__WEBPACK_IMPORTED_MODULE_4__["MatDialog"] },
        { type: _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormBuilder"] }
    ]; };
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])(),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", Object)
    ], EmailComponent.prototype, "isDemo", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])(),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", Object)
    ], EmailComponent.prototype, "requestInformation", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])(),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", Boolean)
    ], EmailComponent.prototype, "showInfo", void 0);
    EmailComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
            selector: 'Email',
            template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! raw-loader!./email.component.html */ "./node_modules/raw-loader/dist/cjs.js!./src/app/home/channels/blocks/email/email.component.html")).default,
            styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! ./email.component.scss */ "./src/app/home/channels/blocks/email/email.component.scss")).default]
        }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:paramtypes", [_ngrx_store__WEBPACK_IMPORTED_MODULE_3__["Store"],
            _angular_material_dialog__WEBPACK_IMPORTED_MODULE_4__["MatDialog"],
            _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormBuilder"]])
    ], EmailComponent);
    return EmailComponent;
}());



/***/ }),

/***/ "./src/app/home/channels/blocks/help/help.component.scss":
/*!***************************************************************!*\
  !*** ./src/app/home/channels/blocks/help/help.component.scss ***!
  \***************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("div {\n  background: #000;\n}\n\n.embed-container {\n  position: relative;\n  padding-bottom: 56.25%;\n  padding-top: 30px;\n  height: 0;\n  overflow: hidden;\n}\n\n.embed-container iframe, .embed-container object, .embed-container embed {\n  position: absolute;\n  top: 0;\n  left: 0;\n  width: 100%;\n  height: 100%;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi9hcHAva2VyYmVyb3Mubmcvc3JjL2FwcC9ob21lL2NoYW5uZWxzL2Jsb2Nrcy9oZWxwL2hlbHAuY29tcG9uZW50LnNjc3MiLCJzcmMvYXBwL2hvbWUvY2hhbm5lbHMvYmxvY2tzL2hlbHAvaGVscC5jb21wb25lbnQuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNFLGdCQUFBO0FDQ0Y7O0FERUE7RUFBa0Isa0JBQUE7RUFBb0Isc0JBQUE7RUFBd0IsaUJBQUE7RUFBbUIsU0FBQTtFQUFXLGdCQUFBO0FDTTVGOztBRE4rRztFQUEyRSxrQkFBQTtFQUFvQixNQUFBO0VBQVEsT0FBQTtFQUFTLFdBQUE7RUFBYSxZQUFBO0FDYzVPIiwiZmlsZSI6InNyYy9hcHAvaG9tZS9jaGFubmVscy9ibG9ja3MvaGVscC9oZWxwLmNvbXBvbmVudC5zY3NzIiwic291cmNlc0NvbnRlbnQiOlsiZGl2IHtcbiAgYmFja2dyb3VuZDogIzAwMDtcbn1cblxuLmVtYmVkLWNvbnRhaW5lciB7cG9zaXRpb246IHJlbGF0aXZlOyBwYWRkaW5nLWJvdHRvbTogNTYuMjUlOyBwYWRkaW5nLXRvcDogMzBweDsgaGVpZ2h0OiAwOyBvdmVyZmxvdzogaGlkZGVuO30gLmVtYmVkLWNvbnRhaW5lciBpZnJhbWUsIC5lbWJlZC1jb250YWluZXIgb2JqZWN0LCAuZW1iZWQtY29udGFpbmVyIGVtYmVkIHsgcG9zaXRpb246IGFic29sdXRlOyB0b3A6IDA7IGxlZnQ6IDA7IHdpZHRoOiAxMDAlOyBoZWlnaHQ6IDEwMCU7IH1cbiIsImRpdiB7XG4gIGJhY2tncm91bmQ6ICMwMDA7XG59XG5cbi5lbWJlZC1jb250YWluZXIge1xuICBwb3NpdGlvbjogcmVsYXRpdmU7XG4gIHBhZGRpbmctYm90dG9tOiA1Ni4yNSU7XG4gIHBhZGRpbmctdG9wOiAzMHB4O1xuICBoZWlnaHQ6IDA7XG4gIG92ZXJmbG93OiBoaWRkZW47XG59XG5cbi5lbWJlZC1jb250YWluZXIgaWZyYW1lLCAuZW1iZWQtY29udGFpbmVyIG9iamVjdCwgLmVtYmVkLWNvbnRhaW5lciBlbWJlZCB7XG4gIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgdG9wOiAwO1xuICBsZWZ0OiAwO1xuICB3aWR0aDogMTAwJTtcbiAgaGVpZ2h0OiAxMDAlO1xufSJdfQ== */");

/***/ }),

/***/ "./src/app/home/channels/blocks/help/help.component.ts":
/*!*************************************************************!*\
  !*** ./src/app/home/channels/blocks/help/help.component.ts ***!
  \*************************************************************/
/*! exports provided: HelpComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "HelpComponent", function() { return HelpComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_material_dialog__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/material/dialog */ "./node_modules/@angular/material/esm5/dialog.es5.js");
/* harmony import */ var _angular_platform_browser__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/platform-browser */ "./node_modules/@angular/platform-browser/fesm5/platform-browser.js");




var HelpComponent = /** @class */ (function () {
    function HelpComponent(dialogRef, sanitizer, data) {
        this.dialogRef = dialogRef;
        this.sanitizer = sanitizer;
        this.data = data;
        this.url = sanitizer.bypassSecurityTrustResourceUrl("https://player.vimeo.com/video/" + data.videoId);
    }
    HelpComponent.prototype.closeSettings = function () {
        this.dialogRef.close();
    };
    HelpComponent.ctorParameters = function () { return [
        { type: _angular_material_dialog__WEBPACK_IMPORTED_MODULE_2__["MatDialogRef"] },
        { type: _angular_platform_browser__WEBPACK_IMPORTED_MODULE_3__["DomSanitizer"] },
        { type: undefined, decorators: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_1__["Inject"], args: [_angular_material_dialog__WEBPACK_IMPORTED_MODULE_2__["MAT_DIALOG_DATA"],] }] }
    ]; };
    HelpComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
            selector: 'HelpComponent',
            template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! raw-loader!./help.component.html */ "./node_modules/raw-loader/dist/cjs.js!./src/app/home/channels/blocks/help/help.component.html")).default,
            styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! ./help.component.scss */ "./src/app/home/channels/blocks/help/help.component.scss")).default]
        }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__param"](2, Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Inject"])(_angular_material_dialog__WEBPACK_IMPORTED_MODULE_2__["MAT_DIALOG_DATA"])),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:paramtypes", [_angular_material_dialog__WEBPACK_IMPORTED_MODULE_2__["MatDialogRef"],
            _angular_platform_browser__WEBPACK_IMPORTED_MODULE_3__["DomSanitizer"], Object])
    ], HelpComponent);
    return HelpComponent;
}());



/***/ }),

/***/ "./src/app/home/channels/blocks/ifttt/ifttt.component.scss":
/*!*****************************************************************!*\
  !*** ./src/app/home/channels/blocks/ifttt/ifttt.component.scss ***!
  \*****************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("/*\n  Override SASS' handling of HSL(a) color functions, don't touch it and let CSS handle it itself.\n  This will enable the trick with variable alpha channels for CSS color variables (see below).\n*/\n/*\n  Function for defining (not only) vertical rhythm by multiplies of 12px\n    Examples:\n    width: size(2); (equals to \"width: 24px;\")\n    line-height: size(3); (equals to \"line-height: 36px;\")\n*/\n/*\n  Responsivity mixin for custom min-width styles\n    Examples:\n    @include break-from(450px) { ... }\n*/\n/*\n  Shared loading shimmer.\n  Keep size/radius/background-color in components so they can override per-use.\n*/\n:root {\n  /*\n    Usage:\n    - regular colors: \"color: var(--hub);\"\n    - transparent colors: \"color: hsla(var(--hub-hsl), 0.3);\" (mind the \"-hsl\" suffix in variable)\n  */\n  --hub: #84569f;\n  --hub-hsl: 278, 30%, 48%;\n  --hub-darker: hsl(278, 34%, 31%);\n  --hub-darker-hsl: 278, 34%, 31%;\n  --hub-transparent: hsla(278, 30%, 48%, 0.5);\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --enterprise: hsl(162, 24%, 38%);\n  --enterprise-hsl: 162, 24%, 38%;\n  --enterprise-darker: hsl(162, 26%, 26%);\n  --enterprise-darker-hsl: 162, 26%, 26%;\n  --vault: hsl(229, 25%, 45%);\n  --vault-hsl: 229, 25%, 45%;\n  --vault-darker: hsl(230, 28%, 31%);\n  --vault-darker-hsl: 230, 28%, 31%;\n  --secondary: hsl(0, 3%, 41%);\n  --secondary-hsl: 0, 3%, 41%;\n  --secondary-darker: hsl(0, 3%, 48%);\n  --secondary-darker-hsl: 0, 3%, 48%;\n  --text: hsl(0, 3%, 15%);\n  --text-hsl: 0, 3%, 15%;\n  --text-muted: hsl(0, 3%, 41%);\n  --text-muted-hsl: 0, 3%, 41%;\n  --text-light: hsl(0, 5%, 63%);\n  --text-light-hsl: 0, 5%, 63%;\n  --text-darker: hsl(0, 3%, 0%);\n  --card: hsl(0, 0%, 100%);\n  --card-hsl: 0, 0%, 100%;\n  --card-muted: hsl(0, 0%, 98%);\n  --card-muted-hsl: 0, 0%, 98%;\n  --card-transparent: hsla(0, 0%, 100%, 0.91);\n  --info: hsl(205, 74%, 53%);\n  --info-hsl: 205, 74%, 53%;\n  --info-darker: hsl(205, 71%, 41%);\n  --info-darker-hsl: 205, 71%, 41%;\n  --success: hsl(131, 31%, 52%);\n  --success-light: hsl(131, 100%, 90%);\n  --success-hsl: 131, 31%, 52%;\n  --success-darker: hsl(130, 35%, 39%);\n  --success-darker-hsl: 130, 35%, 39%;\n  --warning: hsl(47, 86%, 47%);\n  --warning-hsl: 47, 86%, 47%;\n  --alert: hsl(2, 58%, 48%);\n  --alert-darker: hsl(2, 63%, 36%);\n  --alert-darker-hsl: 2, 63%, 36%;\n  --alert-hsl: 2, 58%, 48%;\n  --gold: hsl(51, 100%, 48%);\n  --gold-darker: hsl(51, 100%, 36%);\n  --gold-darker-hsl: 51, 100%, 36%;\n  --gold-hsl: 51, 100%, 48%;\n  --bg: hsl(0, 5%, 93%);\n  --bg-hsl: 0, 5%, 93%;\n  --bg-muted: hsl(0, 4%, 89%);\n  --bg-muted-hsl: 0, 4%, 89%;\n  --bg-white: hsl(0, 0%, 100%);\n  --bg-white-hsl: 0, 0%, 100%;\n  --bg-active: hsla(0, 0%, 0%, 0.1);\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, #b255b4 58.33%, var(--oss) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, #b255b4 100%);\n  --border-gradient: linear-gradient(90deg, hsla(278, 30%, 48%, 1) 0%, rgb(241, 48, 41) 100%);\n  --device-active: hsla(131, 31%, 52%, 1);\n  --device-inactive: hsla(0, 3%, 41%, 1);\n  --device-idle: hsla(47, 86%, 47%, 1);\n  --device-motion: hsla(2, 58%, 48%, 1);\n  --marker: hsla(47, 86%, 47%, 1);\n  --link: var(--hub);\n  --media-controls: hsla(0, 0%, 100%, 1);\n  --media-controls-bg: hsla(0, 0%, 0%, 1);\n  --media-controls-bg-light: hsla(0, 0%, 0%, 0.7);\n  --media-bar-progress: hsla(0, 0%, 100%, 0.5);\n  --media-bar-hover: hsla(0, 0%, 100%, 0.8);\n  --media-bar-detection: hsla(278, 30%, 48%, 1);\n  --media-bar-detection-highlight: hsla(47, 86%, 47%, 1);\n  --radius: 4px;\n  --main-content-gutter: 24px;\n  --grid-columns: 1fr;\n}\n:root .game2reel {\n  --hub: hsl(49 100% 50%);\n  --hub-hsl: 49 100% 50%;\n  --hub-darker: hsl(49, 100%, 40%);\n  --hub-darker-hsl: 49, 100%, 40%;\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n}\n:root .wdc {\n  --hub: hsl(0 0% 50%);\n  --hub-hsl: 0 0% 50%;\n  --hub-darker: hsl(0, 0%, 0%);\n  --hub-darker-hsl: 0, 0%, 0%;\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n}\n@media only screen and (min-width: 769px) {\n  :root {\n    --main-content-gutter: 36px;\n  }\n}\n@media only screen and (min-width: 1216px) {\n  :root {\n    --main-content-gutter: 48px;\n  }\n}\nbody.dark-theme {\n  --text: hsl(0, 0%, 90%);\n  --text-hsl: 0, 0%, 90%;\n  --text-muted: hsl(0, 0%, 70%);\n  --text-muted-hsl: 0, 0%, 70%;\n  --text-light: hsl(0, 0%, 55%);\n  --text-light-hsl: 0, 0%, 55%;\n  --text-darker: hsl(0, 0%, 100%);\n  --card: hsl(0, 0%, 18%);\n  --card-hsl: 0, 0%, 18%;\n  --card-muted: hsl(0, 0%, 15%);\n  --card-muted-hsl: 0, 0%, 15%;\n  --card-transparent: hsla(0, 0%, 18%, 0.91);\n  --bg: hsl(0, 0%, 10%);\n  --bg-hsl: 0, 0%, 10%;\n  --bg-muted: hsl(0, 0%, 20%);\n  --bg-muted-hsl: 0, 0%, 20%;\n  --bg-white: hsl(0, 0%, 15%);\n  --bg-white-hsl: 0, 0%, 15%;\n  --bg-active: hsla(0, 0%, 100%, 0.1);\n  --link: hsl(0, 0%, 100%);\n}\nbody, .sidebar-panel, .block, .card, nav, header, .mat-card, .mat-dialog-container {\n  transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease;\n}\n/*\n  Usage:\n  @extend %box-shadow;\n*/\n.logo img {\n  width: 75px !important;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi9hcHAva2VyYmVyb3Mubmcvc3JjL3Njc3MvX2FwcC52YXJpYWJsZXMuc2NzcyIsInNyYy9hcHAvaG9tZS9jaGFubmVscy9ibG9ja3MvaWZ0dHQvaWZ0dHQuY29tcG9uZW50LnNjc3MiLCIvYXBwL2tlcmJlcm9zLm5nL3NyYy9hcHAvaG9tZS9jaGFubmVscy9ibG9ja3MvaWZ0dHQvaWZ0dHQuY29tcG9uZW50LnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBR0E7OztDQUFBO0FBTUE7Ozs7O0NBQUE7QUE2Q0E7Ozs7Q0FBQTtBQVNBOzs7Q0FBQTtBQTJCQTtFQUdFOzs7O0dBQUE7RUFPQSxjQUFBO0VBQ0Esd0JBQUE7RUFDQSxnQ0FBQTtFQUNBLCtCQUFBO0VBQ0EsMkNBQUE7RUFDQSx1QkFBQTtFQUNBLHNCQUFBO0VBQ0EsOEJBQUE7RUFDQSw2QkFBQTtFQUVBLGdDQUFBO0VBQ0EsK0JBQUE7RUFDQSx1Q0FBQTtFQUNBLHNDQUFBO0VBQ0EsMkJBQUE7RUFDQSwwQkFBQTtFQUNBLGtDQUFBO0VBQ0EsaUNBQUE7RUFFQSw0QkFBQTtFQUNBLDJCQUFBO0VBQ0EsbUNBQUE7RUFDQSxrQ0FBQTtFQUVBLHVCQUFBO0VBQ0Esc0JBQUE7RUFDQSw2QkFBQTtFQUNBLDRCQUFBO0VBQ0EsNkJBQUE7RUFDQSw0QkFBQTtFQUNBLDZCQUFBO0VBRUEsd0JBQUE7RUFDQSx1QkFBQTtFQUNBLDZCQUFBO0VBQ0EsNEJBQUE7RUFDQSwyQ0FBQTtFQUVBLDBCQUFBO0VBQ0EseUJBQUE7RUFDQSxpQ0FBQTtFQUNBLGdDQUFBO0VBQ0EsNkJBQUE7RUFDQSxvQ0FBQTtFQUNBLDRCQUFBO0VBQ0Esb0NBQUE7RUFDQSxtQ0FBQTtFQUNBLDRCQUFBO0VBQ0EsMkJBQUE7RUFDQSx5QkFBQTtFQUNBLGdDQUFBO0VBQ0EsK0JBQUE7RUFDQSx3QkFBQTtFQUNBLDBCQUFBO0VBQ0EsaUNBQUE7RUFDQSxnQ0FBQTtFQUNBLHlCQUFBO0VBRUEscUJBQUE7RUFDQSxvQkFBQTtFQUNBLDJCQUFBO0VBQ0EsMEJBQUE7RUFDQSw0QkFBQTtFQUNBLDJCQUFBO0VBQ0EsaUNBQUE7RUFFQSx3RkFBQTtFQUNBLDRFQUFBO0VBRUEsMkZBQUE7RUFFQSx1Q0FBQTtFQUNBLHNDQUFBO0VBQ0Esb0NBQUE7RUFDQSxxQ0FBQTtFQUVBLCtCQUFBO0VBRUEsa0JBQUE7RUFFQSxzQ0FBQTtFQUNBLHVDQUFBO0VBQ0EsK0NBQUE7RUFDQSw0Q0FBQTtFQUNBLHlDQUFBO0VBQ0EsNkNBQUE7RUFDQSxzREFBQTtFQW1DQSxhQUFBO0VBRUEsMkJBQUE7RUFRQSxtQkFBQTtBQ2hJRjtBRHNGRTtFQUNFLHVCQUFBO0VBQ0Esc0JBQUE7RUFDQSxnQ0FBQTtFQUNBLCtCQUFBO0VBQ0EsdUJBQUE7RUFDQSxzQkFBQTtFQUNBLDhCQUFBO0VBQ0EsNkJBQUE7RUFFQSwrRUFBQTtFQUNBLHNGQUFBO0FDckZKO0FEd0ZFO0VBQ0Usb0JBQUE7RUFDQSxtQkFBQTtFQUNBLDRCQUFBO0VBQ0EsMkJBQUE7RUFDQSx1QkFBQTtFQUNBLHNCQUFBO0VBQ0EsOEJBQUE7RUFDQSw2QkFBQTtFQUVBLCtFQUFBO0VBQ0Esc0ZBQUE7QUN2Rko7QUQ1Rkk7RUF1REo7SUF1SUksMkJBQUE7RUM5RkY7QUFDRjtBRDNGSTtFQWlESjtJQTBJSSwyQkFBQTtFQzVGRjtBQUNGO0FEb0dBO0VBQ0UsdUJBQUE7RUFDQSxzQkFBQTtFQUNBLDZCQUFBO0VBQ0EsNEJBQUE7RUFDQSw2QkFBQTtFQUNBLDRCQUFBO0VBQ0EsK0JBQUE7RUFFQSx1QkFBQTtFQUNBLHNCQUFBO0VBQ0EsNkJBQUE7RUFDQSw0QkFBQTtFQUNBLDBDQUFBO0VBRUEscUJBQUE7RUFDQSxvQkFBQTtFQUNBLDJCQUFBO0VBQ0EsMEJBQUE7RUFDQSwyQkFBQTtFQUNBLDBCQUFBO0VBQ0EsbUNBQUE7RUFFQSx3QkFBQTtBQ3BHRjtBRHdHQTtFQUNFLCtFQUFBO0FDckdGO0FEMEdBOzs7Q0FBQTtBRTVRQTtFQUNFLHNCQUFBO0FEeUtGIiwiZmlsZSI6InNyYy9hcHAvaG9tZS9jaGFubmVscy9ibG9ja3MvaWZ0dHQvaWZ0dHQuY29tcG9uZW50LnNjc3MiLCJzb3VyY2VzQ29udGVudCI6WyJcbi8vID09PT09PT09PT0gRlVOQ1RJT05TICYgTUlYSU5TID09PT09PT09PT0gLy9cblxuLypcbiAgT3ZlcnJpZGUgU0FTUycgaGFuZGxpbmcgb2YgSFNMKGEpIGNvbG9yIGZ1bmN0aW9ucywgZG9uJ3QgdG91Y2ggaXQgYW5kIGxldCBDU1MgaGFuZGxlIGl0IGl0c2VsZi5cbiAgVGhpcyB3aWxsIGVuYWJsZSB0aGUgdHJpY2sgd2l0aCB2YXJpYWJsZSBhbHBoYSBjaGFubmVscyBmb3IgQ1NTIGNvbG9yIHZhcmlhYmxlcyAoc2VlIGJlbG93KS5cbiovXG5AZnVuY3Rpb24gaHNsYSgkYXJncy4uLikgeyBAcmV0dXJuICN7J2hzbGEoI3skYXJnc30pJ307IH1cblxuLypcbiAgRnVuY3Rpb24gZm9yIGRlZmluaW5nIChub3Qgb25seSkgdmVydGljYWwgcmh5dGhtIGJ5IG11bHRpcGxpZXMgb2YgMTJweFxuICAgIEV4YW1wbGVzOlxuICAgIHdpZHRoOiBzaXplKDIpOyAoZXF1YWxzIHRvIFwid2lkdGg6IDI0cHg7XCIpXG4gICAgbGluZS1oZWlnaHQ6IHNpemUoMyk7IChlcXVhbHMgdG8gXCJsaW5lLWhlaWdodDogMzZweDtcIilcbiovXG5AZnVuY3Rpb24gc2l6ZSgkbXVsdGlwbGllcikge1xuICBAcmV0dXJuICRtdWx0aXBsaWVyICogMTJweDtcbn1cblxuLy8gQnVsbWEgYnJlYWtwb2ludHNcbiRnYXA6IDMycHg7XG4kbW9iaWxlOiA0ODBweDtcbiR0YWJsZXQ6IDc2OXB4O1xuJGRlc2t0b3A6XHQ5NjBweCArICgyICogJGdhcCk7XG4kd2lkZXNjcmVlbjpcdDExNTJweCArICgyICogJGdhcCk7XG4kZnVsbGhkOiAxMzQ0cHggKyAoMiAqICRnYXApO1xuJHN1cGVyd2lkZTogMTkyMHB4ICsgKDIgKiAkZ2FwKTtcbiR1bHRyYXdpZGU6IDI0MDBweCArICgyICogJGdhcCk7XG5cbi8vIFJlc3BvbnNpdmUgbWl4aW4gKEJ1bG1hJ3MpXG5AbWl4aW4gYnJlYWsoJG1lZGlhKSB7XG4gIEBpZiAkbWVkaWEgPT0gbSB7XG4gICAgQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAkbW9iaWxlKSB7IEBjb250ZW50OyB9XG4gIH1cbiAgQGVsc2UgaWYgJG1lZGlhID09IHQge1xuICAgIEBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogJHRhYmxldCkgeyBAY29udGVudDsgfVxuICB9XG4gIEBlbHNlIGlmICRtZWRpYSA9PSBkIHtcbiAgICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICRkZXNrdG9wKSB7IEBjb250ZW50OyB9XG4gIH1cbiAgQGVsc2UgaWYgJG1lZGlhID09IHcge1xuICAgIEBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogJHdpZGVzY3JlZW4pIHsgQGNvbnRlbnQ7IH1cbiAgfVxuICBAZWxzZSBpZiAkbWVkaWEgPT0gZiB7XG4gICAgQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAkZnVsbGhkKSB7IEBjb250ZW50OyB9XG4gIH1cbiAgQGVsc2UgaWYgJG1lZGlhID09IHMge1xuICAgIEBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogJHN1cGVyd2lkZSkgeyBAY29udGVudDsgfVxuICB9XG4gIEBlbHNlIGlmICRtZWRpYSA9PSB1IHtcbiAgICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICR1bHRyYXdpZGUpIHsgQGNvbnRlbnQ7IH1cbiAgfVxufVxuXG4vKlxuICBSZXNwb25zaXZpdHkgbWl4aW4gZm9yIGN1c3RvbSBtaW4td2lkdGggc3R5bGVzXG4gICAgRXhhbXBsZXM6XG4gICAgQGluY2x1ZGUgYnJlYWstZnJvbSg0NTBweCkgeyAuLi4gfVxuKi9cbkBtaXhpbiBicmVhay1mcm9tKCRzaXplKSB7XG4gIEBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogJHNpemUpIHsgQGNvbnRlbnQ7IH1cbn1cblxuLypcbiAgU2hhcmVkIGxvYWRpbmcgc2hpbW1lci5cbiAgS2VlcCBzaXplL3JhZGl1cy9iYWNrZ3JvdW5kLWNvbG9yIGluIGNvbXBvbmVudHMgc28gdGhleSBjYW4gb3ZlcnJpZGUgcGVyLXVzZS5cbiovXG5AbWl4aW4gbG9hZGluZy1zaGltbWVyKFxuICAkZHVyYXRpb246IDJzLFxuICAkdGltaW5nOiBlYXNlLWluLW91dCxcbiAgJGFuZ2xlOiA5MGRlZyxcbiAgJHN0YXJ0OiBoc2xhKHZhcigtLWNhcmQtaHNsKSwgMC44MiksXG4gICRtaWRkbGU6IGhzbGEodmFyKC0tdGV4dC1saWdodC1oc2wpLCAwLjEyKSxcbiAgJGVuZDogaHNsYSh2YXIoLS1jYXJkLWhzbCksIDAuODIpLFxuICAkYmFja2dyb3VuZC1zaXplOiAyMDAlIDEwMCVcbikge1xuICBiYWNrZ3JvdW5kLWltYWdlOiBsaW5lYXItZ3JhZGllbnQoXG4gICAgJGFuZ2xlLFxuICAgICRzdGFydCAwJSxcbiAgICAkbWlkZGxlIDUwJSxcbiAgICAkZW5kIDEwMCVcbiAgKTtcbiAgYmFja2dyb3VuZC1zaXplOiAkYmFja2dyb3VuZC1zaXplO1xuICBhbmltYXRpb246IGxvYWRpbmctYW5pbWF0aW9uICRkdXJhdGlvbiAkdGltaW5nIGluZmluaXRlO1xuICB3aWxsLWNoYW5nZTogYmFja2dyb3VuZC1wb3NpdGlvbjtcbn1cblxuXG4vLyA9PT09PT09PT09IFZBUklBQkxFUyA9PT09PT09PT09IC8vXG5cbjpyb290IHtcblxuICAvLyAtLS0tLS0tLS0tIENPTE9SUyAtLS0tLS0tLS0tIC8vXG4gIC8qXG4gICAgVXNhZ2U6XG4gICAgLSByZWd1bGFyIGNvbG9yczogXCJjb2xvcjogdmFyKC0taHViKTtcIlxuICAgIC0gdHJhbnNwYXJlbnQgY29sb3JzOiBcImNvbG9yOiBoc2xhKHZhcigtLWh1Yi1oc2wpLCAwLjMpO1wiIChtaW5kIHRoZSBcIi1oc2xcIiBzdWZmaXggaW4gdmFyaWFibGUpXG4gICovXG5cbiAgLy8gSFVCXG4gIC0taHViOiAjODQ1NjlmO1xuICAtLWh1Yi1oc2w6IDI3OCwgMzAlLCA0OCU7XG4gIC0taHViLWRhcmtlcjogaHNsKDI3OCwgMzQlLCAzMSUpO1xuICAtLWh1Yi1kYXJrZXItaHNsOiAyNzgsIDM0JSwgMzElO1xuICAtLWh1Yi10cmFuc3BhcmVudDogaHNsYSgyNzgsIDMwJSwgNDglLCAwLjUpO1xuICAtLW9zczogaHNsKDIsIDQ4JSwgMzklKTtcbiAgLS1vc3MtaHNsOiAyLCA0OCUsIDM5JTtcbiAgLS1vc3MtZGFya2VyOiBoc2woMiwgNTIlLCAyNSUpO1xuICAtLW9zcy1kYXJrZXItaHNsOiAyLCA1MiUsIDI1JTtcblxuICAtLWVudGVycHJpc2U6IGhzbCgxNjIsIDI0JSwgMzglKTtcbiAgLS1lbnRlcnByaXNlLWhzbDogMTYyLCAyNCUsIDM4JTtcbiAgLS1lbnRlcnByaXNlLWRhcmtlcjogaHNsKDE2MiwgMjYlLCAyNiUpO1xuICAtLWVudGVycHJpc2UtZGFya2VyLWhzbDogMTYyLCAyNiUsIDI2JTtcbiAgLS12YXVsdDogaHNsKDIyOSwgMjUlLCA0NSUpO1xuICAtLXZhdWx0LWhzbDogMjI5LCAyNSUsIDQ1JTtcbiAgLS12YXVsdC1kYXJrZXI6IGhzbCgyMzAsIDI4JSwgMzElKTtcbiAgLS12YXVsdC1kYXJrZXItaHNsOiAyMzAsIDI4JSwgMzElO1xuXG4gIC0tc2Vjb25kYXJ5OiBoc2woMCwgMyUsIDQxJSk7XG4gIC0tc2Vjb25kYXJ5LWhzbDogMCwgMyUsIDQxJTtcbiAgLS1zZWNvbmRhcnktZGFya2VyOiBoc2woMCwgMyUsIDQ4JSk7XG4gIC0tc2Vjb25kYXJ5LWRhcmtlci1oc2w6IDAsIDMlLCA0OCU7XG5cbiAgLS10ZXh0OiBoc2woMCwgMyUsIDE1JSk7XG4gIC0tdGV4dC1oc2w6IDAsIDMlLCAxNSU7XG4gIC0tdGV4dC1tdXRlZDogaHNsKDAsIDMlLCA0MSUpO1xuICAtLXRleHQtbXV0ZWQtaHNsOiAwLCAzJSwgNDElO1xuICAtLXRleHQtbGlnaHQ6IGhzbCgwLCA1JSwgNjMlKTtcbiAgLS10ZXh0LWxpZ2h0LWhzbDogMCwgNSUsIDYzJTtcbiAgLS10ZXh0LWRhcmtlcjogaHNsKDAsIDMlLCAwJSk7XG5cbiAgLS1jYXJkOiBoc2woMCwgMCUsIDEwMCUpO1xuICAtLWNhcmQtaHNsOiAwLCAwJSwgMTAwJTtcbiAgLS1jYXJkLW11dGVkOiBoc2woMCwgMCUsIDk4JSk7XG4gIC0tY2FyZC1tdXRlZC1oc2w6IDAsIDAlLCA5OCU7XG4gIC0tY2FyZC10cmFuc3BhcmVudDogaHNsYSgwLCAwJSwgMTAwJSwgMC45MSk7XG5cbiAgLS1pbmZvOiBoc2woMjA1LCA3NCUsIDUzJSk7XG4gIC0taW5mby1oc2w6IDIwNSwgNzQlLCA1MyU7XG4gIC0taW5mby1kYXJrZXI6IGhzbCgyMDUsIDcxJSwgNDElKTtcbiAgLS1pbmZvLWRhcmtlci1oc2w6IDIwNSwgNzElLCA0MSU7XG4gIC0tc3VjY2VzczogaHNsKDEzMSwgMzElLCA1MiUpO1xuICAtLXN1Y2Nlc3MtbGlnaHQ6IGhzbCgxMzEsIDEwMCUsIDkwJSk7XG4gIC0tc3VjY2Vzcy1oc2w6IDEzMSwgMzElLCA1MiU7XG4gIC0tc3VjY2Vzcy1kYXJrZXI6IGhzbCgxMzAsIDM1JSwgMzklKTtcbiAgLS1zdWNjZXNzLWRhcmtlci1oc2w6IDEzMCwgMzUlLCAzOSU7XG4gIC0td2FybmluZzogaHNsKDQ3LCA4NiUsIDQ3JSk7XG4gIC0td2FybmluZy1oc2w6IDQ3LCA4NiUsIDQ3JTtcbiAgLS1hbGVydDogaHNsKDIsIDU4JSwgNDglKTtcbiAgLS1hbGVydC1kYXJrZXI6IGhzbCgyLCA2MyUsIDM2JSk7XG4gIC0tYWxlcnQtZGFya2VyLWhzbDogMiwgNjMlLCAzNiU7XG4gIC0tYWxlcnQtaHNsOiAyLCA1OCUsIDQ4JTtcbiAgLS1nb2xkOiBoc2woNTEsIDEwMCUsIDQ4JSk7XG4gIC0tZ29sZC1kYXJrZXI6IGhzbCg1MSwgMTAwJSwgMzYlKTtcbiAgLS1nb2xkLWRhcmtlci1oc2w6IDUxLCAxMDAlLCAzNiU7XG4gIC0tZ29sZC1oc2w6IDUxLCAxMDAlLCA0OCU7XG5cbiAgLS1iZzogaHNsKDAsIDUlLCA5MyUpO1xuICAtLWJnLWhzbDogMCwgNSUsIDkzJTtcbiAgLS1iZy1tdXRlZDogaHNsKDAsIDQlLCA4OSUpO1xuICAtLWJnLW11dGVkLWhzbDogMCwgNCUsIDg5JTtcbiAgLS1iZy13aGl0ZTogaHNsKDAsIDAlLCAxMDAlKTtcbiAgLS1iZy13aGl0ZS1oc2w6IDAsIDAlLCAxMDAlO1xuICAtLWJnLWFjdGl2ZTogaHNsYSgwLCAwJSwgMCUsIDAuMSk7XG5cbiAgLS11cHBlci1ncmFkaWVudDogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCAjYjI1NWI0IDU4LjMzJSwgdmFyKC0tb3NzKSAxMDAlKTtcbiAgLS11cHBlci1ncmFkaWVudC1tb2JpbGU6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgI2IyNTViNCAxMDAlKTtcblxuICAtLWJvcmRlci1ncmFkaWVudDogbGluZWFyLWdyYWRpZW50KDkwZGVnLCBoc2xhKDI3OCwgMzAlLCA0OCUsIDEpIDAlLCByZ2IoMjQxLCA0OCwgNDEpIDEwMCUpO1xuXG4gIC0tZGV2aWNlLWFjdGl2ZTogaHNsYSgxMzEsIDMxJSwgNTIlLCAxKTtcbiAgLS1kZXZpY2UtaW5hY3RpdmU6IGhzbGEoMCwgMyUsIDQxJSwgMSk7XG4gIC0tZGV2aWNlLWlkbGU6IGhzbGEoNDcsIDg2JSwgNDclLCAxKTtcbiAgLS1kZXZpY2UtbW90aW9uOiBoc2xhKDIsIDU4JSwgNDglLCAxKTtcblxuICAtLW1hcmtlcjogaHNsYSg0NywgODYlLCA0NyUsIDEpO1xuXG4gIC0tbGluazogdmFyKC0taHViKTtcblxuICAtLW1lZGlhLWNvbnRyb2xzOiBoc2xhKDAsIDAlLCAxMDAlLCAxKTtcbiAgLS1tZWRpYS1jb250cm9scy1iZzogaHNsYSgwLCAwJSwgMCUsIDEpO1xuICAtLW1lZGlhLWNvbnRyb2xzLWJnLWxpZ2h0OiBoc2xhKDAsIDAlLCAwJSwgMC43KTtcbiAgLS1tZWRpYS1iYXItcHJvZ3Jlc3M6IGhzbGEoMCwgMCUsIDEwMCUsIDAuNSk7XG4gIC0tbWVkaWEtYmFyLWhvdmVyOiBoc2xhKDAsIDAlLCAxMDAlLCAwLjgpO1xuICAtLW1lZGlhLWJhci1kZXRlY3Rpb246IGhzbGEoMjc4LCAzMCUsIDQ4JSwgMSk7XG4gIC0tbWVkaWEtYmFyLWRldGVjdGlvbi1oaWdobGlnaHQ6IGhzbGEoNDcsIDg2JSwgNDclLCAxKTtcblxuICAvLyBHQU1FMlJFRUxcbiAgLmdhbWUycmVlbCB7XG4gICAgLS1odWI6IGhzbCg0OSAxMDAlIDUwJSk7XG4gICAgLS1odWItaHNsOiA0OSAxMDAlIDUwJTtcbiAgICAtLWh1Yi1kYXJrZXI6IGhzbCg0OSwgMTAwJSwgNDAlKTtcbiAgICAtLWh1Yi1kYXJrZXItaHNsOiA0OSwgMTAwJSwgNDAlO1xuICAgIC0tb3NzOiBoc2woMiwgNDglLCAzOSUpO1xuICAgIC0tb3NzLWhzbDogMiwgNDglLCAzOSU7XG4gICAgLS1vc3MtZGFya2VyOiBoc2woMiwgNTIlLCAyNSUpO1xuICAgIC0tb3NzLWRhcmtlci1oc2w6IDIsIDUyJSwgMjUlO1xuXG4gICAgLS11cHBlci1ncmFkaWVudDogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCB2YXIoLS1odWItZGFya2VyKSAxMDAlKTtcbiAgICAtLXVwcGVyLWdyYWRpZW50LW1vYmlsZTogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCB2YXIoLS1odWItZGFya2VyKSAxMDAlKTtcbiAgfVxuXG4gIC53ZGMge1xuICAgIC0taHViOiBoc2woMCAwJSA1MCUpO1xuICAgIC0taHViLWhzbDogMCAwJSA1MCU7XG4gICAgLS1odWItZGFya2VyOiBoc2woMCwgMCUsIDAlKTtcbiAgICAtLWh1Yi1kYXJrZXItaHNsOiAwLCAwJSwgMCU7XG4gICAgLS1vc3M6IGhzbCgyLCA0OCUsIDM5JSk7XG4gICAgLS1vc3MtaHNsOiAyLCA0OCUsIDM5JTtcbiAgICAtLW9zcy1kYXJrZXI6IGhzbCgyLCA1MiUsIDI1JSk7XG4gICAgLS1vc3MtZGFya2VyLWhzbDogMiwgNTIlLCAyNSU7XG5cbiAgICAtLXVwcGVyLWdyYWRpZW50OiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsIHZhcigtLWh1Yi1kYXJrZXIpIDEwMCUpO1xuICAgIC0tdXBwZXItZ3JhZGllbnQtbW9iaWxlOiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsIHZhcigtLWh1Yi1kYXJrZXIpIDEwMCUpO1xuICB9XG5cblxuXG4gIC8vIC0tLS0tLS0tLS0gVUkgLS0tLS0tLS0tLSAvL1xuXG4gIC0tcmFkaXVzOiA0cHg7XG5cbiAgLS1tYWluLWNvbnRlbnQtZ3V0dGVyOiAyNHB4OyAvLyBtYXJnaW5zIGJldHdlZW4gbWFpbiBjb250ZW50IGFuZCBzaWRlYmFyL3ZpZXdwb3J0XG4gIEBpbmNsdWRlIGJyZWFrKHQpIHtcbiAgICAtLW1haW4tY29udGVudC1ndXR0ZXI6IDM2cHg7XG4gIH1cbiAgQGluY2x1ZGUgYnJlYWsodykge1xuICAgIC0tbWFpbi1jb250ZW50LWd1dHRlcjogNDhweDtcbiAgfVxuXG4gIC0tZ3JpZC1jb2x1bW5zOiAxZnI7XG5cbn1cblxuLy8gPT09PT09PT09PSBEQVJLIFRIRU1FID09PT09PT09PT0gLy9cblxuYm9keS5kYXJrLXRoZW1lIHtcbiAgLS10ZXh0OiBoc2woMCwgMCUsIDkwJSk7XG4gIC0tdGV4dC1oc2w6IDAsIDAlLCA5MCU7XG4gIC0tdGV4dC1tdXRlZDogaHNsKDAsIDAlLCA3MCUpO1xuICAtLXRleHQtbXV0ZWQtaHNsOiAwLCAwJSwgNzAlO1xuICAtLXRleHQtbGlnaHQ6IGhzbCgwLCAwJSwgNTUlKTtcbiAgLS10ZXh0LWxpZ2h0LWhzbDogMCwgMCUsIDU1JTtcbiAgLS10ZXh0LWRhcmtlcjogaHNsKDAsIDAlLCAxMDAlKTtcblxuICAtLWNhcmQ6IGhzbCgwLCAwJSwgMTglKTtcbiAgLS1jYXJkLWhzbDogMCwgMCUsIDE4JTtcbiAgLS1jYXJkLW11dGVkOiBoc2woMCwgMCUsIDE1JSk7XG4gIC0tY2FyZC1tdXRlZC1oc2w6IDAsIDAlLCAxNSU7XG4gIC0tY2FyZC10cmFuc3BhcmVudDogaHNsYSgwLCAwJSwgMTglLCAwLjkxKTtcblxuICAtLWJnOiBoc2woMCwgMCUsIDEwJSk7XG4gIC0tYmctaHNsOiAwLCAwJSwgMTAlO1xuICAtLWJnLW11dGVkOiBoc2woMCwgMCUsIDIwJSk7XG4gIC0tYmctbXV0ZWQtaHNsOiAwLCAwJSwgMjAlO1xuICAtLWJnLXdoaXRlOiBoc2woMCwgMCUsIDE1JSk7XG4gIC0tYmctd2hpdGUtaHNsOiAwLCAwJSwgMTUlO1xuICAtLWJnLWFjdGl2ZTogaHNsYSgwLCAwJSwgMTAwJSwgMC4xKTtcblxuICAtLWxpbms6IGhzbCgwLCAwJSwgMTAwJSk7XG59XG5cbi8vIFRoZW1lIHRyYW5zaXRpb24gZm9yIHNtb290aCBkYXJrIG1vZGUgc3dpdGNoaW5nXG5ib2R5LCAuc2lkZWJhci1wYW5lbCwgLmJsb2NrLCAuY2FyZCwgbmF2LCBoZWFkZXIsIC5tYXQtY2FyZCwgLm1hdC1kaWFsb2ctY29udGFpbmVyIHtcbiAgdHJhbnNpdGlvbjogYmFja2dyb3VuZC1jb2xvciAwLjNzIGVhc2UsIGNvbG9yIDAuM3MgZWFzZSwgYm9yZGVyLWNvbG9yIDAuM3MgZWFzZTtcbn1cblxuXG4vLyA9PT09PT09PT09IFBMQUNFSE9MREVSUyA9PT09PT09PT09IC8vXG4vKlxuICBVc2FnZTpcbiAgQGV4dGVuZCAlYm94LXNoYWRvdztcbiovXG5cbiVjYXJkLWhlYWRlci1zaGFkb3cge1xuICBib3gtc2hhZG93OiAwIDFweCAxcHggcmdiYSgwLCAwLCAwLCAwLjA3KTtcbn1cblxuJWNhcmQtZm9vdGVyLXNoYWRvdyB7XG4gIGJveC1zaGFkb3c6IDAgLTFweCAxcHggcmdiYSgwLCAwLCAwLCAwLjA3KTtcbn1cblxuJWJveC1zaGFkb3cge1xuICBib3gtc2hhZG93OiAwcHggNHB4IDRweCByZ2JhKDAsIDAsIDAsIDAuMDMpO1xufVxuXG4lYm94LXNoYWRvdy1iaWdnZXIge1xuICBib3gtc2hhZG93OiAwcHggNHB4IDM0cHggcmdiYSgwLCAwLCAwLCAwLjA0KSwgMHB4IDNweCA0cHggcmdiYSgwLCAwLCAwLCAwLjEpO1xufVxuXG4lbW9kYWwtc2hhZG93IHtcbiAgYm94LXNoYWRvdzogMHB4IDRweCAzNHB4IHJnYmEoMCwgMCwgMCwgMC4yNCksIDBweCAzcHggNHB4IHJnYmEoMCwgMCwgMCwgMC4yKTtcbn1cblxuJXRmeCB7XG4gIHRyYW5zaXRpb246IGFsbCAwLjFzO1xufVxuXG4ldGV4dC1lbGxpcHNpcyB7XG4gIG92ZXJmbG93OiBoaWRkZW47XG4gIHRleHQtb3ZlcmZsb3c6IGVsbGlwc2lzO1xuICB3aGl0ZS1zcGFjZTogbm93cmFwO1xufVxuXG4vLyBNaXhpbiBmb3IgY29tbW9uIGZsZXggc3R5bGVzXG5AbWl4aW4gZmxleC1zcGFjZSB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGp1c3RpZnktY29udGVudDogc3BhY2UtYmV0d2Vlbjtcbn1cblxuQG1peGluIGZsZXgtY2VudGVyIHtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG59XG5cbi8vIE1peGluIGZvciBidXR0b24gc3R5bGVzXG5AbWl4aW4gYnV0dG9uLXN0eWxlcygkYmctY29sb3IsICRib3JkZXItY29sb3IpIHtcbiAgcGFkZGluZzogc2l6ZSgwLjI1KSBzaXplKDEpO1xuICBib3gtc2l6aW5nOiBib3JkZXItYm94O1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAkYmctY29sb3I7XG4gIGNvbG9yOiB2YXIoLS1jYXJkKTtcbiAgYm9yZGVyLXJhZGl1czogdmFyKC0tcmFkaXVzKTtcbiAgYm9yZGVyLWJvdHRvbTogMnB4IHNvbGlkICRib3JkZXItY29sb3I7XG4gIHRyYW5zaXRpb246IGJhY2tncm91bmQtY29sb3IgMC4zcztcbiAgY3Vyc29yOiBwb2ludGVyO1xufVxuXG4vLyBNaXhpbiBmb3IgaWNvbiBzdHlsZXNcbkBtaXhpbiBpY29uLXN0eWxlcyB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGp1c3RpZnktY29udGVudDogY2VudGVyO1xuICBoZWlnaHQ6IHNpemUoMSk7XG4gIHdpZHRoOiBzaXplKDEpO1xufVxuXG4vLyBNaXhpbiBmb3IgaG92ZXIgc3R5bGVzXG5AbWl4aW4gaG92ZXItc3R5bGVzKCRiZy1jb2xvcikge1xuICAmOmhvdmVyIHtcbiAgICBib3JkZXI6IDA7XG4gICAgYmFja2dyb3VuZC1jb2xvcjogJGJnLWNvbG9yO1xuICB9XG59XG5cbkBtaXhpbiBlZGl0LWJ1dHRvbntcbiAgY29sb3I6IHZhcigtLWh1Yik7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGp1c3RpZnktY29udGVudDogY2VudGVyO1xuICBTdmdJY29ue1xuICAgIGN1cnNvcjogcG9pbnRlcjtcbiAgICBoZWlnaHQ6IHNpemUoMS4yNSk7XG4gICAgd2lkdGg6IHNpemUoMS4yNSk7XG4gICAgJjpob3ZlciwgJi4tLWFjdGl2ZXtcbiAgICAgIGNvbG9yOiB2YXIoLS1odWItZGFya2VyKTtcbiAgICB9XG4gIH1cbn1cbiIsIi8qXG4gIE92ZXJyaWRlIFNBU1MnIGhhbmRsaW5nIG9mIEhTTChhKSBjb2xvciBmdW5jdGlvbnMsIGRvbid0IHRvdWNoIGl0IGFuZCBsZXQgQ1NTIGhhbmRsZSBpdCBpdHNlbGYuXG4gIFRoaXMgd2lsbCBlbmFibGUgdGhlIHRyaWNrIHdpdGggdmFyaWFibGUgYWxwaGEgY2hhbm5lbHMgZm9yIENTUyBjb2xvciB2YXJpYWJsZXMgKHNlZSBiZWxvdykuXG4qL1xuLypcbiAgRnVuY3Rpb24gZm9yIGRlZmluaW5nIChub3Qgb25seSkgdmVydGljYWwgcmh5dGhtIGJ5IG11bHRpcGxpZXMgb2YgMTJweFxuICAgIEV4YW1wbGVzOlxuICAgIHdpZHRoOiBzaXplKDIpOyAoZXF1YWxzIHRvIFwid2lkdGg6IDI0cHg7XCIpXG4gICAgbGluZS1oZWlnaHQ6IHNpemUoMyk7IChlcXVhbHMgdG8gXCJsaW5lLWhlaWdodDogMzZweDtcIilcbiovXG4vKlxuICBSZXNwb25zaXZpdHkgbWl4aW4gZm9yIGN1c3RvbSBtaW4td2lkdGggc3R5bGVzXG4gICAgRXhhbXBsZXM6XG4gICAgQGluY2x1ZGUgYnJlYWstZnJvbSg0NTBweCkgeyAuLi4gfVxuKi9cbi8qXG4gIFNoYXJlZCBsb2FkaW5nIHNoaW1tZXIuXG4gIEtlZXAgc2l6ZS9yYWRpdXMvYmFja2dyb3VuZC1jb2xvciBpbiBjb21wb25lbnRzIHNvIHRoZXkgY2FuIG92ZXJyaWRlIHBlci11c2UuXG4qL1xuOnJvb3Qge1xuICAvKlxuICAgIFVzYWdlOlxuICAgIC0gcmVndWxhciBjb2xvcnM6IFwiY29sb3I6IHZhcigtLWh1Yik7XCJcbiAgICAtIHRyYW5zcGFyZW50IGNvbG9yczogXCJjb2xvcjogaHNsYSh2YXIoLS1odWItaHNsKSwgMC4zKTtcIiAobWluZCB0aGUgXCItaHNsXCIgc3VmZml4IGluIHZhcmlhYmxlKVxuICAqL1xuICAtLWh1YjogIzg0NTY5ZjtcbiAgLS1odWItaHNsOiAyNzgsIDMwJSwgNDglO1xuICAtLWh1Yi1kYXJrZXI6IGhzbCgyNzgsIDM0JSwgMzElKTtcbiAgLS1odWItZGFya2VyLWhzbDogMjc4LCAzNCUsIDMxJTtcbiAgLS1odWItdHJhbnNwYXJlbnQ6IGhzbGEoMjc4LCAzMCUsIDQ4JSwgMC41KTtcbiAgLS1vc3M6IGhzbCgyLCA0OCUsIDM5JSk7XG4gIC0tb3NzLWhzbDogMiwgNDglLCAzOSU7XG4gIC0tb3NzLWRhcmtlcjogaHNsKDIsIDUyJSwgMjUlKTtcbiAgLS1vc3MtZGFya2VyLWhzbDogMiwgNTIlLCAyNSU7XG4gIC0tZW50ZXJwcmlzZTogaHNsKDE2MiwgMjQlLCAzOCUpO1xuICAtLWVudGVycHJpc2UtaHNsOiAxNjIsIDI0JSwgMzglO1xuICAtLWVudGVycHJpc2UtZGFya2VyOiBoc2woMTYyLCAyNiUsIDI2JSk7XG4gIC0tZW50ZXJwcmlzZS1kYXJrZXItaHNsOiAxNjIsIDI2JSwgMjYlO1xuICAtLXZhdWx0OiBoc2woMjI5LCAyNSUsIDQ1JSk7XG4gIC0tdmF1bHQtaHNsOiAyMjksIDI1JSwgNDUlO1xuICAtLXZhdWx0LWRhcmtlcjogaHNsKDIzMCwgMjglLCAzMSUpO1xuICAtLXZhdWx0LWRhcmtlci1oc2w6IDIzMCwgMjglLCAzMSU7XG4gIC0tc2Vjb25kYXJ5OiBoc2woMCwgMyUsIDQxJSk7XG4gIC0tc2Vjb25kYXJ5LWhzbDogMCwgMyUsIDQxJTtcbiAgLS1zZWNvbmRhcnktZGFya2VyOiBoc2woMCwgMyUsIDQ4JSk7XG4gIC0tc2Vjb25kYXJ5LWRhcmtlci1oc2w6IDAsIDMlLCA0OCU7XG4gIC0tdGV4dDogaHNsKDAsIDMlLCAxNSUpO1xuICAtLXRleHQtaHNsOiAwLCAzJSwgMTUlO1xuICAtLXRleHQtbXV0ZWQ6IGhzbCgwLCAzJSwgNDElKTtcbiAgLS10ZXh0LW11dGVkLWhzbDogMCwgMyUsIDQxJTtcbiAgLS10ZXh0LWxpZ2h0OiBoc2woMCwgNSUsIDYzJSk7XG4gIC0tdGV4dC1saWdodC1oc2w6IDAsIDUlLCA2MyU7XG4gIC0tdGV4dC1kYXJrZXI6IGhzbCgwLCAzJSwgMCUpO1xuICAtLWNhcmQ6IGhzbCgwLCAwJSwgMTAwJSk7XG4gIC0tY2FyZC1oc2w6IDAsIDAlLCAxMDAlO1xuICAtLWNhcmQtbXV0ZWQ6IGhzbCgwLCAwJSwgOTglKTtcbiAgLS1jYXJkLW11dGVkLWhzbDogMCwgMCUsIDk4JTtcbiAgLS1jYXJkLXRyYW5zcGFyZW50OiBoc2xhKDAsIDAlLCAxMDAlLCAwLjkxKTtcbiAgLS1pbmZvOiBoc2woMjA1LCA3NCUsIDUzJSk7XG4gIC0taW5mby1oc2w6IDIwNSwgNzQlLCA1MyU7XG4gIC0taW5mby1kYXJrZXI6IGhzbCgyMDUsIDcxJSwgNDElKTtcbiAgLS1pbmZvLWRhcmtlci1oc2w6IDIwNSwgNzElLCA0MSU7XG4gIC0tc3VjY2VzczogaHNsKDEzMSwgMzElLCA1MiUpO1xuICAtLXN1Y2Nlc3MtbGlnaHQ6IGhzbCgxMzEsIDEwMCUsIDkwJSk7XG4gIC0tc3VjY2Vzcy1oc2w6IDEzMSwgMzElLCA1MiU7XG4gIC0tc3VjY2Vzcy1kYXJrZXI6IGhzbCgxMzAsIDM1JSwgMzklKTtcbiAgLS1zdWNjZXNzLWRhcmtlci1oc2w6IDEzMCwgMzUlLCAzOSU7XG4gIC0td2FybmluZzogaHNsKDQ3LCA4NiUsIDQ3JSk7XG4gIC0td2FybmluZy1oc2w6IDQ3LCA4NiUsIDQ3JTtcbiAgLS1hbGVydDogaHNsKDIsIDU4JSwgNDglKTtcbiAgLS1hbGVydC1kYXJrZXI6IGhzbCgyLCA2MyUsIDM2JSk7XG4gIC0tYWxlcnQtZGFya2VyLWhzbDogMiwgNjMlLCAzNiU7XG4gIC0tYWxlcnQtaHNsOiAyLCA1OCUsIDQ4JTtcbiAgLS1nb2xkOiBoc2woNTEsIDEwMCUsIDQ4JSk7XG4gIC0tZ29sZC1kYXJrZXI6IGhzbCg1MSwgMTAwJSwgMzYlKTtcbiAgLS1nb2xkLWRhcmtlci1oc2w6IDUxLCAxMDAlLCAzNiU7XG4gIC0tZ29sZC1oc2w6IDUxLCAxMDAlLCA0OCU7XG4gIC0tYmc6IGhzbCgwLCA1JSwgOTMlKTtcbiAgLS1iZy1oc2w6IDAsIDUlLCA5MyU7XG4gIC0tYmctbXV0ZWQ6IGhzbCgwLCA0JSwgODklKTtcbiAgLS1iZy1tdXRlZC1oc2w6IDAsIDQlLCA4OSU7XG4gIC0tYmctd2hpdGU6IGhzbCgwLCAwJSwgMTAwJSk7XG4gIC0tYmctd2hpdGUtaHNsOiAwLCAwJSwgMTAwJTtcbiAgLS1iZy1hY3RpdmU6IGhzbGEoMCwgMCUsIDAlLCAwLjEpO1xuICAtLXVwcGVyLWdyYWRpZW50OiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsICNiMjU1YjQgNTguMzMlLCB2YXIoLS1vc3MpIDEwMCUpO1xuICAtLXVwcGVyLWdyYWRpZW50LW1vYmlsZTogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCAjYjI1NWI0IDEwMCUpO1xuICAtLWJvcmRlci1ncmFkaWVudDogbGluZWFyLWdyYWRpZW50KDkwZGVnLCBoc2xhKDI3OCwgMzAlLCA0OCUsIDEpIDAlLCByZ2IoMjQxLCA0OCwgNDEpIDEwMCUpO1xuICAtLWRldmljZS1hY3RpdmU6IGhzbGEoMTMxLCAzMSUsIDUyJSwgMSk7XG4gIC0tZGV2aWNlLWluYWN0aXZlOiBoc2xhKDAsIDMlLCA0MSUsIDEpO1xuICAtLWRldmljZS1pZGxlOiBoc2xhKDQ3LCA4NiUsIDQ3JSwgMSk7XG4gIC0tZGV2aWNlLW1vdGlvbjogaHNsYSgyLCA1OCUsIDQ4JSwgMSk7XG4gIC0tbWFya2VyOiBoc2xhKDQ3LCA4NiUsIDQ3JSwgMSk7XG4gIC0tbGluazogdmFyKC0taHViKTtcbiAgLS1tZWRpYS1jb250cm9sczogaHNsYSgwLCAwJSwgMTAwJSwgMSk7XG4gIC0tbWVkaWEtY29udHJvbHMtYmc6IGhzbGEoMCwgMCUsIDAlLCAxKTtcbiAgLS1tZWRpYS1jb250cm9scy1iZy1saWdodDogaHNsYSgwLCAwJSwgMCUsIDAuNyk7XG4gIC0tbWVkaWEtYmFyLXByb2dyZXNzOiBoc2xhKDAsIDAlLCAxMDAlLCAwLjUpO1xuICAtLW1lZGlhLWJhci1ob3ZlcjogaHNsYSgwLCAwJSwgMTAwJSwgMC44KTtcbiAgLS1tZWRpYS1iYXItZGV0ZWN0aW9uOiBoc2xhKDI3OCwgMzAlLCA0OCUsIDEpO1xuICAtLW1lZGlhLWJhci1kZXRlY3Rpb24taGlnaGxpZ2h0OiBoc2xhKDQ3LCA4NiUsIDQ3JSwgMSk7XG4gIC0tcmFkaXVzOiA0cHg7XG4gIC0tbWFpbi1jb250ZW50LWd1dHRlcjogMjRweDtcbiAgLS1ncmlkLWNvbHVtbnM6IDFmcjtcbn1cbjpyb290IC5nYW1lMnJlZWwge1xuICAtLWh1YjogaHNsKDQ5IDEwMCUgNTAlKTtcbiAgLS1odWItaHNsOiA0OSAxMDAlIDUwJTtcbiAgLS1odWItZGFya2VyOiBoc2woNDksIDEwMCUsIDQwJSk7XG4gIC0taHViLWRhcmtlci1oc2w6IDQ5LCAxMDAlLCA0MCU7XG4gIC0tb3NzOiBoc2woMiwgNDglLCAzOSUpO1xuICAtLW9zcy1oc2w6IDIsIDQ4JSwgMzklO1xuICAtLW9zcy1kYXJrZXI6IGhzbCgyLCA1MiUsIDI1JSk7XG4gIC0tb3NzLWRhcmtlci1oc2w6IDIsIDUyJSwgMjUlO1xuICAtLXVwcGVyLWdyYWRpZW50OiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsIHZhcigtLWh1Yi1kYXJrZXIpIDEwMCUpO1xuICAtLXVwcGVyLWdyYWRpZW50LW1vYmlsZTogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCB2YXIoLS1odWItZGFya2VyKSAxMDAlKTtcbn1cbjpyb290IC53ZGMge1xuICAtLWh1YjogaHNsKDAgMCUgNTAlKTtcbiAgLS1odWItaHNsOiAwIDAlIDUwJTtcbiAgLS1odWItZGFya2VyOiBoc2woMCwgMCUsIDAlKTtcbiAgLS1odWItZGFya2VyLWhzbDogMCwgMCUsIDAlO1xuICAtLW9zczogaHNsKDIsIDQ4JSwgMzklKTtcbiAgLS1vc3MtaHNsOiAyLCA0OCUsIDM5JTtcbiAgLS1vc3MtZGFya2VyOiBoc2woMiwgNTIlLCAyNSUpO1xuICAtLW9zcy1kYXJrZXItaHNsOiAyLCA1MiUsIDI1JTtcbiAgLS11cHBlci1ncmFkaWVudDogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCB2YXIoLS1odWItZGFya2VyKSAxMDAlKTtcbiAgLS11cHBlci1ncmFkaWVudC1tb2JpbGU6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG59XG5AbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6IDc2OXB4KSB7XG4gIDpyb290IHtcbiAgICAtLW1haW4tY29udGVudC1ndXR0ZXI6IDM2cHg7XG4gIH1cbn1cbkBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogMTIxNnB4KSB7XG4gIDpyb290IHtcbiAgICAtLW1haW4tY29udGVudC1ndXR0ZXI6IDQ4cHg7XG4gIH1cbn1cblxuYm9keS5kYXJrLXRoZW1lIHtcbiAgLS10ZXh0OiBoc2woMCwgMCUsIDkwJSk7XG4gIC0tdGV4dC1oc2w6IDAsIDAlLCA5MCU7XG4gIC0tdGV4dC1tdXRlZDogaHNsKDAsIDAlLCA3MCUpO1xuICAtLXRleHQtbXV0ZWQtaHNsOiAwLCAwJSwgNzAlO1xuICAtLXRleHQtbGlnaHQ6IGhzbCgwLCAwJSwgNTUlKTtcbiAgLS10ZXh0LWxpZ2h0LWhzbDogMCwgMCUsIDU1JTtcbiAgLS10ZXh0LWRhcmtlcjogaHNsKDAsIDAlLCAxMDAlKTtcbiAgLS1jYXJkOiBoc2woMCwgMCUsIDE4JSk7XG4gIC0tY2FyZC1oc2w6IDAsIDAlLCAxOCU7XG4gIC0tY2FyZC1tdXRlZDogaHNsKDAsIDAlLCAxNSUpO1xuICAtLWNhcmQtbXV0ZWQtaHNsOiAwLCAwJSwgMTUlO1xuICAtLWNhcmQtdHJhbnNwYXJlbnQ6IGhzbGEoMCwgMCUsIDE4JSwgMC45MSk7XG4gIC0tYmc6IGhzbCgwLCAwJSwgMTAlKTtcbiAgLS1iZy1oc2w6IDAsIDAlLCAxMCU7XG4gIC0tYmctbXV0ZWQ6IGhzbCgwLCAwJSwgMjAlKTtcbiAgLS1iZy1tdXRlZC1oc2w6IDAsIDAlLCAyMCU7XG4gIC0tYmctd2hpdGU6IGhzbCgwLCAwJSwgMTUlKTtcbiAgLS1iZy13aGl0ZS1oc2w6IDAsIDAlLCAxNSU7XG4gIC0tYmctYWN0aXZlOiBoc2xhKDAsIDAlLCAxMDAlLCAwLjEpO1xuICAtLWxpbms6IGhzbCgwLCAwJSwgMTAwJSk7XG59XG5cbmJvZHksIC5zaWRlYmFyLXBhbmVsLCAuYmxvY2ssIC5jYXJkLCBuYXYsIGhlYWRlciwgLm1hdC1jYXJkLCAubWF0LWRpYWxvZy1jb250YWluZXIge1xuICB0cmFuc2l0aW9uOiBiYWNrZ3JvdW5kLWNvbG9yIDAuM3MgZWFzZSwgY29sb3IgMC4zcyBlYXNlLCBib3JkZXItY29sb3IgMC4zcyBlYXNlO1xufVxuXG4vKlxuICBVc2FnZTpcbiAgQGV4dGVuZCAlYm94LXNoYWRvdztcbiovXG4ubG9nbyBpbWcge1xuICB3aWR0aDogNzVweCAhaW1wb3J0YW50O1xufSIsIkBpbXBvcnQgXCIuLi8uLi8uLi8uLi8uLi9zY3NzL19hcHAudmFyaWFibGVzLnNjc3NcIjtcblxuLmxvZ28gaW1nIHtcbiAgd2lkdGg6IDc1cHggIWltcG9ydGFudDtcbn1cbiJdfQ== */");

/***/ }),

/***/ "./src/app/home/channels/blocks/ifttt/ifttt.component.ts":
/*!***************************************************************!*\
  !*** ./src/app/home/channels/blocks/ifttt/ifttt.component.ts ***!
  \***************************************************************/
/*! exports provided: IftttComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "IftttComponent", function() { return IftttComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/forms */ "./node_modules/@angular/forms/fesm5/forms.js");
/* harmony import */ var _ngrx_store__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @ngrx/store */ "./node_modules/@ngrx/store/fesm5/store.js");
/* harmony import */ var _angular_material_dialog__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/material/dialog */ "./node_modules/@angular/material/esm5/dialog.es5.js");
/* harmony import */ var _store__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../store */ "./src/app/home/channels/store/index.ts");
/* harmony import */ var _store_actions__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../store/actions */ "./src/app/home/channels/store/actions.ts");







var IftttComponent = /** @class */ (function () {
    function IftttComponent(store, dialog) {
        this.store = store;
        this.dialog = dialog;
        this.showInfo = true;
        this.showSettings = false;
        this.iftttChannel$ = this.store.select(_store__WEBPACK_IMPORTED_MODULE_5__["getIftttChannel"]);
    }
    IftttComponent.prototype.ngOnInit = function () {
        var _this = this;
        this.iftttForm = new _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormGroup"]({
            token: new _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormControl"]('', [_angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].required])
        });
        this.iftttChannelSubscription = this.iftttChannel$.subscribe(function (channel) {
            _this.iftttChannel = Object.assign({}, channel);
            _this.iftttIsValid = _this.iftttChannel.valid;
            _this.iftttForm.get('token').setValue(_this.iftttChannel.token);
        });
        this.toggleEnable = this.toggleEnable.bind(this);
    };
    IftttComponent.prototype.test = function () {
        this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_6__["TestChannel"]("ifttt"));
        return false;
    };
    IftttComponent.prototype.openSettings = function () {
        this.showSettings = true;
    };
    IftttComponent.prototype.closeSettings = function () {
        this.showSettings = false;
    };
    IftttComponent.prototype.openHelp = function () {
        this.requestInformation("ifttt");
        /*let dialogRef = this.dialog.open(HelpComponent, {
          width: '80vw',
          height: 'auto',
          data: {
            videoId: '280796988'
          }
        });*/
    };
    IftttComponent.prototype.updateIfttt = function () {
        if (this.iftttForm.valid) {
            if (!this.isDemo) {
                this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_6__["UpdateChannel"]({
                    channel: 'ifttt',
                    payload: {
                        token: this.iftttForm.get('token').value,
                        valid: true
                    }
                }));
            }
            this.showSettings = false;
        }
    };
    IftttComponent.prototype.toggleEnable = function (status) {
        if (!this.isDemo) {
            this.iftttChannel.enabled = status;
            this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_6__["UpdateChannel"]({
                channel: 'ifttt',
                payload: {
                    enabled: this.iftttChannel.enabled
                }
            }));
        }
    };
    IftttComponent.prototype.ngOnDestroy = function () {
        this.iftttChannelSubscription.unsubscribe();
    };
    IftttComponent.ctorParameters = function () { return [
        { type: _ngrx_store__WEBPACK_IMPORTED_MODULE_3__["Store"] },
        { type: _angular_material_dialog__WEBPACK_IMPORTED_MODULE_4__["MatDialog"] }
    ]; };
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])(),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", Object)
    ], IftttComponent.prototype, "isDemo", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])(),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", Object)
    ], IftttComponent.prototype, "requestInformation", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])(),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", Boolean)
    ], IftttComponent.prototype, "showInfo", void 0);
    IftttComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
            selector: 'Ifttt',
            template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! raw-loader!./ifttt.component.html */ "./node_modules/raw-loader/dist/cjs.js!./src/app/home/channels/blocks/ifttt/ifttt.component.html")).default,
            styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! ./ifttt.component.scss */ "./src/app/home/channels/blocks/ifttt/ifttt.component.scss")).default]
        }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:paramtypes", [_ngrx_store__WEBPACK_IMPORTED_MODULE_3__["Store"],
            _angular_material_dialog__WEBPACK_IMPORTED_MODULE_4__["MatDialog"]])
    ], IftttComponent);
    return IftttComponent;
}());



/***/ }),

/***/ "./src/app/home/channels/blocks/pushbullet/pushbullet.component.scss":
/*!***************************************************************************!*\
  !*** ./src/app/home/channels/blocks/pushbullet/pushbullet.component.scss ***!
  \***************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("/*\n  Override SASS' handling of HSL(a) color functions, don't touch it and let CSS handle it itself.\n  This will enable the trick with variable alpha channels for CSS color variables (see below).\n*/\n/*\n  Function for defining (not only) vertical rhythm by multiplies of 12px\n    Examples:\n    width: size(2); (equals to \"width: 24px;\")\n    line-height: size(3); (equals to \"line-height: 36px;\")\n*/\n/*\n  Responsivity mixin for custom min-width styles\n    Examples:\n    @include break-from(450px) { ... }\n*/\n/*\n  Shared loading shimmer.\n  Keep size/radius/background-color in components so they can override per-use.\n*/\n:root {\n  /*\n    Usage:\n    - regular colors: \"color: var(--hub);\"\n    - transparent colors: \"color: hsla(var(--hub-hsl), 0.3);\" (mind the \"-hsl\" suffix in variable)\n  */\n  --hub: #84569f;\n  --hub-hsl: 278, 30%, 48%;\n  --hub-darker: hsl(278, 34%, 31%);\n  --hub-darker-hsl: 278, 34%, 31%;\n  --hub-transparent: hsla(278, 30%, 48%, 0.5);\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --enterprise: hsl(162, 24%, 38%);\n  --enterprise-hsl: 162, 24%, 38%;\n  --enterprise-darker: hsl(162, 26%, 26%);\n  --enterprise-darker-hsl: 162, 26%, 26%;\n  --vault: hsl(229, 25%, 45%);\n  --vault-hsl: 229, 25%, 45%;\n  --vault-darker: hsl(230, 28%, 31%);\n  --vault-darker-hsl: 230, 28%, 31%;\n  --secondary: hsl(0, 3%, 41%);\n  --secondary-hsl: 0, 3%, 41%;\n  --secondary-darker: hsl(0, 3%, 48%);\n  --secondary-darker-hsl: 0, 3%, 48%;\n  --text: hsl(0, 3%, 15%);\n  --text-hsl: 0, 3%, 15%;\n  --text-muted: hsl(0, 3%, 41%);\n  --text-muted-hsl: 0, 3%, 41%;\n  --text-light: hsl(0, 5%, 63%);\n  --text-light-hsl: 0, 5%, 63%;\n  --text-darker: hsl(0, 3%, 0%);\n  --card: hsl(0, 0%, 100%);\n  --card-hsl: 0, 0%, 100%;\n  --card-muted: hsl(0, 0%, 98%);\n  --card-muted-hsl: 0, 0%, 98%;\n  --card-transparent: hsla(0, 0%, 100%, 0.91);\n  --info: hsl(205, 74%, 53%);\n  --info-hsl: 205, 74%, 53%;\n  --info-darker: hsl(205, 71%, 41%);\n  --info-darker-hsl: 205, 71%, 41%;\n  --success: hsl(131, 31%, 52%);\n  --success-light: hsl(131, 100%, 90%);\n  --success-hsl: 131, 31%, 52%;\n  --success-darker: hsl(130, 35%, 39%);\n  --success-darker-hsl: 130, 35%, 39%;\n  --warning: hsl(47, 86%, 47%);\n  --warning-hsl: 47, 86%, 47%;\n  --alert: hsl(2, 58%, 48%);\n  --alert-darker: hsl(2, 63%, 36%);\n  --alert-darker-hsl: 2, 63%, 36%;\n  --alert-hsl: 2, 58%, 48%;\n  --gold: hsl(51, 100%, 48%);\n  --gold-darker: hsl(51, 100%, 36%);\n  --gold-darker-hsl: 51, 100%, 36%;\n  --gold-hsl: 51, 100%, 48%;\n  --bg: hsl(0, 5%, 93%);\n  --bg-hsl: 0, 5%, 93%;\n  --bg-muted: hsl(0, 4%, 89%);\n  --bg-muted-hsl: 0, 4%, 89%;\n  --bg-white: hsl(0, 0%, 100%);\n  --bg-white-hsl: 0, 0%, 100%;\n  --bg-active: hsla(0, 0%, 0%, 0.1);\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, #b255b4 58.33%, var(--oss) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, #b255b4 100%);\n  --border-gradient: linear-gradient(90deg, hsla(278, 30%, 48%, 1) 0%, rgb(241, 48, 41) 100%);\n  --device-active: hsla(131, 31%, 52%, 1);\n  --device-inactive: hsla(0, 3%, 41%, 1);\n  --device-idle: hsla(47, 86%, 47%, 1);\n  --device-motion: hsla(2, 58%, 48%, 1);\n  --marker: hsla(47, 86%, 47%, 1);\n  --link: var(--hub);\n  --media-controls: hsla(0, 0%, 100%, 1);\n  --media-controls-bg: hsla(0, 0%, 0%, 1);\n  --media-controls-bg-light: hsla(0, 0%, 0%, 0.7);\n  --media-bar-progress: hsla(0, 0%, 100%, 0.5);\n  --media-bar-hover: hsla(0, 0%, 100%, 0.8);\n  --media-bar-detection: hsla(278, 30%, 48%, 1);\n  --media-bar-detection-highlight: hsla(47, 86%, 47%, 1);\n  --radius: 4px;\n  --main-content-gutter: 24px;\n  --grid-columns: 1fr;\n}\n:root .game2reel {\n  --hub: hsl(49 100% 50%);\n  --hub-hsl: 49 100% 50%;\n  --hub-darker: hsl(49, 100%, 40%);\n  --hub-darker-hsl: 49, 100%, 40%;\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n}\n:root .wdc {\n  --hub: hsl(0 0% 50%);\n  --hub-hsl: 0 0% 50%;\n  --hub-darker: hsl(0, 0%, 0%);\n  --hub-darker-hsl: 0, 0%, 0%;\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n}\n@media only screen and (min-width: 769px) {\n  :root {\n    --main-content-gutter: 36px;\n  }\n}\n@media only screen and (min-width: 1216px) {\n  :root {\n    --main-content-gutter: 48px;\n  }\n}\nbody.dark-theme {\n  --text: hsl(0, 0%, 90%);\n  --text-hsl: 0, 0%, 90%;\n  --text-muted: hsl(0, 0%, 70%);\n  --text-muted-hsl: 0, 0%, 70%;\n  --text-light: hsl(0, 0%, 55%);\n  --text-light-hsl: 0, 0%, 55%;\n  --text-darker: hsl(0, 0%, 100%);\n  --card: hsl(0, 0%, 18%);\n  --card-hsl: 0, 0%, 18%;\n  --card-muted: hsl(0, 0%, 15%);\n  --card-muted-hsl: 0, 0%, 15%;\n  --card-transparent: hsla(0, 0%, 18%, 0.91);\n  --bg: hsl(0, 0%, 10%);\n  --bg-hsl: 0, 0%, 10%;\n  --bg-muted: hsl(0, 0%, 20%);\n  --bg-muted-hsl: 0, 0%, 20%;\n  --bg-white: hsl(0, 0%, 15%);\n  --bg-white-hsl: 0, 0%, 15%;\n  --bg-active: hsla(0, 0%, 100%, 0.1);\n  --link: hsl(0, 0%, 100%);\n}\nbody, .sidebar-panel, .block, .card, nav, header, .mat-card, .mat-dialog-container {\n  transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease;\n}\n/*\n  Usage:\n  @extend %box-shadow;\n*/\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi9hcHAva2VyYmVyb3Mubmcvc3JjL3Njc3MvX2FwcC52YXJpYWJsZXMuc2NzcyIsInNyYy9hcHAvaG9tZS9jaGFubmVscy9ibG9ja3MvcHVzaGJ1bGxldC9wdXNoYnVsbGV0LmNvbXBvbmVudC5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUdBOzs7Q0FBQTtBQU1BOzs7OztDQUFBO0FBNkNBOzs7O0NBQUE7QUFTQTs7O0NBQUE7QUEyQkE7RUFHRTs7OztHQUFBO0VBT0EsY0FBQTtFQUNBLHdCQUFBO0VBQ0EsZ0NBQUE7RUFDQSwrQkFBQTtFQUNBLDJDQUFBO0VBQ0EsdUJBQUE7RUFDQSxzQkFBQTtFQUNBLDhCQUFBO0VBQ0EsNkJBQUE7RUFFQSxnQ0FBQTtFQUNBLCtCQUFBO0VBQ0EsdUNBQUE7RUFDQSxzQ0FBQTtFQUNBLDJCQUFBO0VBQ0EsMEJBQUE7RUFDQSxrQ0FBQTtFQUNBLGlDQUFBO0VBRUEsNEJBQUE7RUFDQSwyQkFBQTtFQUNBLG1DQUFBO0VBQ0Esa0NBQUE7RUFFQSx1QkFBQTtFQUNBLHNCQUFBO0VBQ0EsNkJBQUE7RUFDQSw0QkFBQTtFQUNBLDZCQUFBO0VBQ0EsNEJBQUE7RUFDQSw2QkFBQTtFQUVBLHdCQUFBO0VBQ0EsdUJBQUE7RUFDQSw2QkFBQTtFQUNBLDRCQUFBO0VBQ0EsMkNBQUE7RUFFQSwwQkFBQTtFQUNBLHlCQUFBO0VBQ0EsaUNBQUE7RUFDQSxnQ0FBQTtFQUNBLDZCQUFBO0VBQ0Esb0NBQUE7RUFDQSw0QkFBQTtFQUNBLG9DQUFBO0VBQ0EsbUNBQUE7RUFDQSw0QkFBQTtFQUNBLDJCQUFBO0VBQ0EseUJBQUE7RUFDQSxnQ0FBQTtFQUNBLCtCQUFBO0VBQ0Esd0JBQUE7RUFDQSwwQkFBQTtFQUNBLGlDQUFBO0VBQ0EsZ0NBQUE7RUFDQSx5QkFBQTtFQUVBLHFCQUFBO0VBQ0Esb0JBQUE7RUFDQSwyQkFBQTtFQUNBLDBCQUFBO0VBQ0EsNEJBQUE7RUFDQSwyQkFBQTtFQUNBLGlDQUFBO0VBRUEsd0ZBQUE7RUFDQSw0RUFBQTtFQUVBLDJGQUFBO0VBRUEsdUNBQUE7RUFDQSxzQ0FBQTtFQUNBLG9DQUFBO0VBQ0EscUNBQUE7RUFFQSwrQkFBQTtFQUVBLGtCQUFBO0VBRUEsc0NBQUE7RUFDQSx1Q0FBQTtFQUNBLCtDQUFBO0VBQ0EsNENBQUE7RUFDQSx5Q0FBQTtFQUNBLDZDQUFBO0VBQ0Esc0RBQUE7RUFtQ0EsYUFBQTtFQUVBLDJCQUFBO0VBUUEsbUJBQUE7QUNoSUY7QURzRkU7RUFDRSx1QkFBQTtFQUNBLHNCQUFBO0VBQ0EsZ0NBQUE7RUFDQSwrQkFBQTtFQUNBLHVCQUFBO0VBQ0Esc0JBQUE7RUFDQSw4QkFBQTtFQUNBLDZCQUFBO0VBRUEsK0VBQUE7RUFDQSxzRkFBQTtBQ3JGSjtBRHdGRTtFQUNFLG9CQUFBO0VBQ0EsbUJBQUE7RUFDQSw0QkFBQTtFQUNBLDJCQUFBO0VBQ0EsdUJBQUE7RUFDQSxzQkFBQTtFQUNBLDhCQUFBO0VBQ0EsNkJBQUE7RUFFQSwrRUFBQTtFQUNBLHNGQUFBO0FDdkZKO0FENUZJO0VBdURKO0lBdUlJLDJCQUFBO0VDOUZGO0FBQ0Y7QUQzRkk7RUFpREo7SUEwSUksMkJBQUE7RUM1RkY7QUFDRjtBRG9HQTtFQUNFLHVCQUFBO0VBQ0Esc0JBQUE7RUFDQSw2QkFBQTtFQUNBLDRCQUFBO0VBQ0EsNkJBQUE7RUFDQSw0QkFBQTtFQUNBLCtCQUFBO0VBRUEsdUJBQUE7RUFDQSxzQkFBQTtFQUNBLDZCQUFBO0VBQ0EsNEJBQUE7RUFDQSwwQ0FBQTtFQUVBLHFCQUFBO0VBQ0Esb0JBQUE7RUFDQSwyQkFBQTtFQUNBLDBCQUFBO0VBQ0EsMkJBQUE7RUFDQSwwQkFBQTtFQUNBLG1DQUFBO0VBRUEsd0JBQUE7QUNwR0Y7QUR3R0E7RUFDRSwrRUFBQTtBQ3JHRjtBRDBHQTs7O0NBQUEiLCJmaWxlIjoic3JjL2FwcC9ob21lL2NoYW5uZWxzL2Jsb2Nrcy9wdXNoYnVsbGV0L3B1c2hidWxsZXQuY29tcG9uZW50LnNjc3MiLCJzb3VyY2VzQ29udGVudCI6WyJcbi8vID09PT09PT09PT0gRlVOQ1RJT05TICYgTUlYSU5TID09PT09PT09PT0gLy9cblxuLypcbiAgT3ZlcnJpZGUgU0FTUycgaGFuZGxpbmcgb2YgSFNMKGEpIGNvbG9yIGZ1bmN0aW9ucywgZG9uJ3QgdG91Y2ggaXQgYW5kIGxldCBDU1MgaGFuZGxlIGl0IGl0c2VsZi5cbiAgVGhpcyB3aWxsIGVuYWJsZSB0aGUgdHJpY2sgd2l0aCB2YXJpYWJsZSBhbHBoYSBjaGFubmVscyBmb3IgQ1NTIGNvbG9yIHZhcmlhYmxlcyAoc2VlIGJlbG93KS5cbiovXG5AZnVuY3Rpb24gaHNsYSgkYXJncy4uLikgeyBAcmV0dXJuICN7J2hzbGEoI3skYXJnc30pJ307IH1cblxuLypcbiAgRnVuY3Rpb24gZm9yIGRlZmluaW5nIChub3Qgb25seSkgdmVydGljYWwgcmh5dGhtIGJ5IG11bHRpcGxpZXMgb2YgMTJweFxuICAgIEV4YW1wbGVzOlxuICAgIHdpZHRoOiBzaXplKDIpOyAoZXF1YWxzIHRvIFwid2lkdGg6IDI0cHg7XCIpXG4gICAgbGluZS1oZWlnaHQ6IHNpemUoMyk7IChlcXVhbHMgdG8gXCJsaW5lLWhlaWdodDogMzZweDtcIilcbiovXG5AZnVuY3Rpb24gc2l6ZSgkbXVsdGlwbGllcikge1xuICBAcmV0dXJuICRtdWx0aXBsaWVyICogMTJweDtcbn1cblxuLy8gQnVsbWEgYnJlYWtwb2ludHNcbiRnYXA6IDMycHg7XG4kbW9iaWxlOiA0ODBweDtcbiR0YWJsZXQ6IDc2OXB4O1xuJGRlc2t0b3A6XHQ5NjBweCArICgyICogJGdhcCk7XG4kd2lkZXNjcmVlbjpcdDExNTJweCArICgyICogJGdhcCk7XG4kZnVsbGhkOiAxMzQ0cHggKyAoMiAqICRnYXApO1xuJHN1cGVyd2lkZTogMTkyMHB4ICsgKDIgKiAkZ2FwKTtcbiR1bHRyYXdpZGU6IDI0MDBweCArICgyICogJGdhcCk7XG5cbi8vIFJlc3BvbnNpdmUgbWl4aW4gKEJ1bG1hJ3MpXG5AbWl4aW4gYnJlYWsoJG1lZGlhKSB7XG4gIEBpZiAkbWVkaWEgPT0gbSB7XG4gICAgQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAkbW9iaWxlKSB7IEBjb250ZW50OyB9XG4gIH1cbiAgQGVsc2UgaWYgJG1lZGlhID09IHQge1xuICAgIEBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogJHRhYmxldCkgeyBAY29udGVudDsgfVxuICB9XG4gIEBlbHNlIGlmICRtZWRpYSA9PSBkIHtcbiAgICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICRkZXNrdG9wKSB7IEBjb250ZW50OyB9XG4gIH1cbiAgQGVsc2UgaWYgJG1lZGlhID09IHcge1xuICAgIEBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogJHdpZGVzY3JlZW4pIHsgQGNvbnRlbnQ7IH1cbiAgfVxuICBAZWxzZSBpZiAkbWVkaWEgPT0gZiB7XG4gICAgQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAkZnVsbGhkKSB7IEBjb250ZW50OyB9XG4gIH1cbiAgQGVsc2UgaWYgJG1lZGlhID09IHMge1xuICAgIEBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogJHN1cGVyd2lkZSkgeyBAY29udGVudDsgfVxuICB9XG4gIEBlbHNlIGlmICRtZWRpYSA9PSB1IHtcbiAgICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICR1bHRyYXdpZGUpIHsgQGNvbnRlbnQ7IH1cbiAgfVxufVxuXG4vKlxuICBSZXNwb25zaXZpdHkgbWl4aW4gZm9yIGN1c3RvbSBtaW4td2lkdGggc3R5bGVzXG4gICAgRXhhbXBsZXM6XG4gICAgQGluY2x1ZGUgYnJlYWstZnJvbSg0NTBweCkgeyAuLi4gfVxuKi9cbkBtaXhpbiBicmVhay1mcm9tKCRzaXplKSB7XG4gIEBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogJHNpemUpIHsgQGNvbnRlbnQ7IH1cbn1cblxuLypcbiAgU2hhcmVkIGxvYWRpbmcgc2hpbW1lci5cbiAgS2VlcCBzaXplL3JhZGl1cy9iYWNrZ3JvdW5kLWNvbG9yIGluIGNvbXBvbmVudHMgc28gdGhleSBjYW4gb3ZlcnJpZGUgcGVyLXVzZS5cbiovXG5AbWl4aW4gbG9hZGluZy1zaGltbWVyKFxuICAkZHVyYXRpb246IDJzLFxuICAkdGltaW5nOiBlYXNlLWluLW91dCxcbiAgJGFuZ2xlOiA5MGRlZyxcbiAgJHN0YXJ0OiBoc2xhKHZhcigtLWNhcmQtaHNsKSwgMC44MiksXG4gICRtaWRkbGU6IGhzbGEodmFyKC0tdGV4dC1saWdodC1oc2wpLCAwLjEyKSxcbiAgJGVuZDogaHNsYSh2YXIoLS1jYXJkLWhzbCksIDAuODIpLFxuICAkYmFja2dyb3VuZC1zaXplOiAyMDAlIDEwMCVcbikge1xuICBiYWNrZ3JvdW5kLWltYWdlOiBsaW5lYXItZ3JhZGllbnQoXG4gICAgJGFuZ2xlLFxuICAgICRzdGFydCAwJSxcbiAgICAkbWlkZGxlIDUwJSxcbiAgICAkZW5kIDEwMCVcbiAgKTtcbiAgYmFja2dyb3VuZC1zaXplOiAkYmFja2dyb3VuZC1zaXplO1xuICBhbmltYXRpb246IGxvYWRpbmctYW5pbWF0aW9uICRkdXJhdGlvbiAkdGltaW5nIGluZmluaXRlO1xuICB3aWxsLWNoYW5nZTogYmFja2dyb3VuZC1wb3NpdGlvbjtcbn1cblxuXG4vLyA9PT09PT09PT09IFZBUklBQkxFUyA9PT09PT09PT09IC8vXG5cbjpyb290IHtcblxuICAvLyAtLS0tLS0tLS0tIENPTE9SUyAtLS0tLS0tLS0tIC8vXG4gIC8qXG4gICAgVXNhZ2U6XG4gICAgLSByZWd1bGFyIGNvbG9yczogXCJjb2xvcjogdmFyKC0taHViKTtcIlxuICAgIC0gdHJhbnNwYXJlbnQgY29sb3JzOiBcImNvbG9yOiBoc2xhKHZhcigtLWh1Yi1oc2wpLCAwLjMpO1wiIChtaW5kIHRoZSBcIi1oc2xcIiBzdWZmaXggaW4gdmFyaWFibGUpXG4gICovXG5cbiAgLy8gSFVCXG4gIC0taHViOiAjODQ1NjlmO1xuICAtLWh1Yi1oc2w6IDI3OCwgMzAlLCA0OCU7XG4gIC0taHViLWRhcmtlcjogaHNsKDI3OCwgMzQlLCAzMSUpO1xuICAtLWh1Yi1kYXJrZXItaHNsOiAyNzgsIDM0JSwgMzElO1xuICAtLWh1Yi10cmFuc3BhcmVudDogaHNsYSgyNzgsIDMwJSwgNDglLCAwLjUpO1xuICAtLW9zczogaHNsKDIsIDQ4JSwgMzklKTtcbiAgLS1vc3MtaHNsOiAyLCA0OCUsIDM5JTtcbiAgLS1vc3MtZGFya2VyOiBoc2woMiwgNTIlLCAyNSUpO1xuICAtLW9zcy1kYXJrZXItaHNsOiAyLCA1MiUsIDI1JTtcblxuICAtLWVudGVycHJpc2U6IGhzbCgxNjIsIDI0JSwgMzglKTtcbiAgLS1lbnRlcnByaXNlLWhzbDogMTYyLCAyNCUsIDM4JTtcbiAgLS1lbnRlcnByaXNlLWRhcmtlcjogaHNsKDE2MiwgMjYlLCAyNiUpO1xuICAtLWVudGVycHJpc2UtZGFya2VyLWhzbDogMTYyLCAyNiUsIDI2JTtcbiAgLS12YXVsdDogaHNsKDIyOSwgMjUlLCA0NSUpO1xuICAtLXZhdWx0LWhzbDogMjI5LCAyNSUsIDQ1JTtcbiAgLS12YXVsdC1kYXJrZXI6IGhzbCgyMzAsIDI4JSwgMzElKTtcbiAgLS12YXVsdC1kYXJrZXItaHNsOiAyMzAsIDI4JSwgMzElO1xuXG4gIC0tc2Vjb25kYXJ5OiBoc2woMCwgMyUsIDQxJSk7XG4gIC0tc2Vjb25kYXJ5LWhzbDogMCwgMyUsIDQxJTtcbiAgLS1zZWNvbmRhcnktZGFya2VyOiBoc2woMCwgMyUsIDQ4JSk7XG4gIC0tc2Vjb25kYXJ5LWRhcmtlci1oc2w6IDAsIDMlLCA0OCU7XG5cbiAgLS10ZXh0OiBoc2woMCwgMyUsIDE1JSk7XG4gIC0tdGV4dC1oc2w6IDAsIDMlLCAxNSU7XG4gIC0tdGV4dC1tdXRlZDogaHNsKDAsIDMlLCA0MSUpO1xuICAtLXRleHQtbXV0ZWQtaHNsOiAwLCAzJSwgNDElO1xuICAtLXRleHQtbGlnaHQ6IGhzbCgwLCA1JSwgNjMlKTtcbiAgLS10ZXh0LWxpZ2h0LWhzbDogMCwgNSUsIDYzJTtcbiAgLS10ZXh0LWRhcmtlcjogaHNsKDAsIDMlLCAwJSk7XG5cbiAgLS1jYXJkOiBoc2woMCwgMCUsIDEwMCUpO1xuICAtLWNhcmQtaHNsOiAwLCAwJSwgMTAwJTtcbiAgLS1jYXJkLW11dGVkOiBoc2woMCwgMCUsIDk4JSk7XG4gIC0tY2FyZC1tdXRlZC1oc2w6IDAsIDAlLCA5OCU7XG4gIC0tY2FyZC10cmFuc3BhcmVudDogaHNsYSgwLCAwJSwgMTAwJSwgMC45MSk7XG5cbiAgLS1pbmZvOiBoc2woMjA1LCA3NCUsIDUzJSk7XG4gIC0taW5mby1oc2w6IDIwNSwgNzQlLCA1MyU7XG4gIC0taW5mby1kYXJrZXI6IGhzbCgyMDUsIDcxJSwgNDElKTtcbiAgLS1pbmZvLWRhcmtlci1oc2w6IDIwNSwgNzElLCA0MSU7XG4gIC0tc3VjY2VzczogaHNsKDEzMSwgMzElLCA1MiUpO1xuICAtLXN1Y2Nlc3MtbGlnaHQ6IGhzbCgxMzEsIDEwMCUsIDkwJSk7XG4gIC0tc3VjY2Vzcy1oc2w6IDEzMSwgMzElLCA1MiU7XG4gIC0tc3VjY2Vzcy1kYXJrZXI6IGhzbCgxMzAsIDM1JSwgMzklKTtcbiAgLS1zdWNjZXNzLWRhcmtlci1oc2w6IDEzMCwgMzUlLCAzOSU7XG4gIC0td2FybmluZzogaHNsKDQ3LCA4NiUsIDQ3JSk7XG4gIC0td2FybmluZy1oc2w6IDQ3LCA4NiUsIDQ3JTtcbiAgLS1hbGVydDogaHNsKDIsIDU4JSwgNDglKTtcbiAgLS1hbGVydC1kYXJrZXI6IGhzbCgyLCA2MyUsIDM2JSk7XG4gIC0tYWxlcnQtZGFya2VyLWhzbDogMiwgNjMlLCAzNiU7XG4gIC0tYWxlcnQtaHNsOiAyLCA1OCUsIDQ4JTtcbiAgLS1nb2xkOiBoc2woNTEsIDEwMCUsIDQ4JSk7XG4gIC0tZ29sZC1kYXJrZXI6IGhzbCg1MSwgMTAwJSwgMzYlKTtcbiAgLS1nb2xkLWRhcmtlci1oc2w6IDUxLCAxMDAlLCAzNiU7XG4gIC0tZ29sZC1oc2w6IDUxLCAxMDAlLCA0OCU7XG5cbiAgLS1iZzogaHNsKDAsIDUlLCA5MyUpO1xuICAtLWJnLWhzbDogMCwgNSUsIDkzJTtcbiAgLS1iZy1tdXRlZDogaHNsKDAsIDQlLCA4OSUpO1xuICAtLWJnLW11dGVkLWhzbDogMCwgNCUsIDg5JTtcbiAgLS1iZy13aGl0ZTogaHNsKDAsIDAlLCAxMDAlKTtcbiAgLS1iZy13aGl0ZS1oc2w6IDAsIDAlLCAxMDAlO1xuICAtLWJnLWFjdGl2ZTogaHNsYSgwLCAwJSwgMCUsIDAuMSk7XG5cbiAgLS11cHBlci1ncmFkaWVudDogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCAjYjI1NWI0IDU4LjMzJSwgdmFyKC0tb3NzKSAxMDAlKTtcbiAgLS11cHBlci1ncmFkaWVudC1tb2JpbGU6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgI2IyNTViNCAxMDAlKTtcblxuICAtLWJvcmRlci1ncmFkaWVudDogbGluZWFyLWdyYWRpZW50KDkwZGVnLCBoc2xhKDI3OCwgMzAlLCA0OCUsIDEpIDAlLCByZ2IoMjQxLCA0OCwgNDEpIDEwMCUpO1xuXG4gIC0tZGV2aWNlLWFjdGl2ZTogaHNsYSgxMzEsIDMxJSwgNTIlLCAxKTtcbiAgLS1kZXZpY2UtaW5hY3RpdmU6IGhzbGEoMCwgMyUsIDQxJSwgMSk7XG4gIC0tZGV2aWNlLWlkbGU6IGhzbGEoNDcsIDg2JSwgNDclLCAxKTtcbiAgLS1kZXZpY2UtbW90aW9uOiBoc2xhKDIsIDU4JSwgNDglLCAxKTtcblxuICAtLW1hcmtlcjogaHNsYSg0NywgODYlLCA0NyUsIDEpO1xuXG4gIC0tbGluazogdmFyKC0taHViKTtcblxuICAtLW1lZGlhLWNvbnRyb2xzOiBoc2xhKDAsIDAlLCAxMDAlLCAxKTtcbiAgLS1tZWRpYS1jb250cm9scy1iZzogaHNsYSgwLCAwJSwgMCUsIDEpO1xuICAtLW1lZGlhLWNvbnRyb2xzLWJnLWxpZ2h0OiBoc2xhKDAsIDAlLCAwJSwgMC43KTtcbiAgLS1tZWRpYS1iYXItcHJvZ3Jlc3M6IGhzbGEoMCwgMCUsIDEwMCUsIDAuNSk7XG4gIC0tbWVkaWEtYmFyLWhvdmVyOiBoc2xhKDAsIDAlLCAxMDAlLCAwLjgpO1xuICAtLW1lZGlhLWJhci1kZXRlY3Rpb246IGhzbGEoMjc4LCAzMCUsIDQ4JSwgMSk7XG4gIC0tbWVkaWEtYmFyLWRldGVjdGlvbi1oaWdobGlnaHQ6IGhzbGEoNDcsIDg2JSwgNDclLCAxKTtcblxuICAvLyBHQU1FMlJFRUxcbiAgLmdhbWUycmVlbCB7XG4gICAgLS1odWI6IGhzbCg0OSAxMDAlIDUwJSk7XG4gICAgLS1odWItaHNsOiA0OSAxMDAlIDUwJTtcbiAgICAtLWh1Yi1kYXJrZXI6IGhzbCg0OSwgMTAwJSwgNDAlKTtcbiAgICAtLWh1Yi1kYXJrZXItaHNsOiA0OSwgMTAwJSwgNDAlO1xuICAgIC0tb3NzOiBoc2woMiwgNDglLCAzOSUpO1xuICAgIC0tb3NzLWhzbDogMiwgNDglLCAzOSU7XG4gICAgLS1vc3MtZGFya2VyOiBoc2woMiwgNTIlLCAyNSUpO1xuICAgIC0tb3NzLWRhcmtlci1oc2w6IDIsIDUyJSwgMjUlO1xuXG4gICAgLS11cHBlci1ncmFkaWVudDogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCB2YXIoLS1odWItZGFya2VyKSAxMDAlKTtcbiAgICAtLXVwcGVyLWdyYWRpZW50LW1vYmlsZTogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCB2YXIoLS1odWItZGFya2VyKSAxMDAlKTtcbiAgfVxuXG4gIC53ZGMge1xuICAgIC0taHViOiBoc2woMCAwJSA1MCUpO1xuICAgIC0taHViLWhzbDogMCAwJSA1MCU7XG4gICAgLS1odWItZGFya2VyOiBoc2woMCwgMCUsIDAlKTtcbiAgICAtLWh1Yi1kYXJrZXItaHNsOiAwLCAwJSwgMCU7XG4gICAgLS1vc3M6IGhzbCgyLCA0OCUsIDM5JSk7XG4gICAgLS1vc3MtaHNsOiAyLCA0OCUsIDM5JTtcbiAgICAtLW9zcy1kYXJrZXI6IGhzbCgyLCA1MiUsIDI1JSk7XG4gICAgLS1vc3MtZGFya2VyLWhzbDogMiwgNTIlLCAyNSU7XG5cbiAgICAtLXVwcGVyLWdyYWRpZW50OiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsIHZhcigtLWh1Yi1kYXJrZXIpIDEwMCUpO1xuICAgIC0tdXBwZXItZ3JhZGllbnQtbW9iaWxlOiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsIHZhcigtLWh1Yi1kYXJrZXIpIDEwMCUpO1xuICB9XG5cblxuXG4gIC8vIC0tLS0tLS0tLS0gVUkgLS0tLS0tLS0tLSAvL1xuXG4gIC0tcmFkaXVzOiA0cHg7XG5cbiAgLS1tYWluLWNvbnRlbnQtZ3V0dGVyOiAyNHB4OyAvLyBtYXJnaW5zIGJldHdlZW4gbWFpbiBjb250ZW50IGFuZCBzaWRlYmFyL3ZpZXdwb3J0XG4gIEBpbmNsdWRlIGJyZWFrKHQpIHtcbiAgICAtLW1haW4tY29udGVudC1ndXR0ZXI6IDM2cHg7XG4gIH1cbiAgQGluY2x1ZGUgYnJlYWsodykge1xuICAgIC0tbWFpbi1jb250ZW50LWd1dHRlcjogNDhweDtcbiAgfVxuXG4gIC0tZ3JpZC1jb2x1bW5zOiAxZnI7XG5cbn1cblxuLy8gPT09PT09PT09PSBEQVJLIFRIRU1FID09PT09PT09PT0gLy9cblxuYm9keS5kYXJrLXRoZW1lIHtcbiAgLS10ZXh0OiBoc2woMCwgMCUsIDkwJSk7XG4gIC0tdGV4dC1oc2w6IDAsIDAlLCA5MCU7XG4gIC0tdGV4dC1tdXRlZDogaHNsKDAsIDAlLCA3MCUpO1xuICAtLXRleHQtbXV0ZWQtaHNsOiAwLCAwJSwgNzAlO1xuICAtLXRleHQtbGlnaHQ6IGhzbCgwLCAwJSwgNTUlKTtcbiAgLS10ZXh0LWxpZ2h0LWhzbDogMCwgMCUsIDU1JTtcbiAgLS10ZXh0LWRhcmtlcjogaHNsKDAsIDAlLCAxMDAlKTtcblxuICAtLWNhcmQ6IGhzbCgwLCAwJSwgMTglKTtcbiAgLS1jYXJkLWhzbDogMCwgMCUsIDE4JTtcbiAgLS1jYXJkLW11dGVkOiBoc2woMCwgMCUsIDE1JSk7XG4gIC0tY2FyZC1tdXRlZC1oc2w6IDAsIDAlLCAxNSU7XG4gIC0tY2FyZC10cmFuc3BhcmVudDogaHNsYSgwLCAwJSwgMTglLCAwLjkxKTtcblxuICAtLWJnOiBoc2woMCwgMCUsIDEwJSk7XG4gIC0tYmctaHNsOiAwLCAwJSwgMTAlO1xuICAtLWJnLW11dGVkOiBoc2woMCwgMCUsIDIwJSk7XG4gIC0tYmctbXV0ZWQtaHNsOiAwLCAwJSwgMjAlO1xuICAtLWJnLXdoaXRlOiBoc2woMCwgMCUsIDE1JSk7XG4gIC0tYmctd2hpdGUtaHNsOiAwLCAwJSwgMTUlO1xuICAtLWJnLWFjdGl2ZTogaHNsYSgwLCAwJSwgMTAwJSwgMC4xKTtcblxuICAtLWxpbms6IGhzbCgwLCAwJSwgMTAwJSk7XG59XG5cbi8vIFRoZW1lIHRyYW5zaXRpb24gZm9yIHNtb290aCBkYXJrIG1vZGUgc3dpdGNoaW5nXG5ib2R5LCAuc2lkZWJhci1wYW5lbCwgLmJsb2NrLCAuY2FyZCwgbmF2LCBoZWFkZXIsIC5tYXQtY2FyZCwgLm1hdC1kaWFsb2ctY29udGFpbmVyIHtcbiAgdHJhbnNpdGlvbjogYmFja2dyb3VuZC1jb2xvciAwLjNzIGVhc2UsIGNvbG9yIDAuM3MgZWFzZSwgYm9yZGVyLWNvbG9yIDAuM3MgZWFzZTtcbn1cblxuXG4vLyA9PT09PT09PT09IFBMQUNFSE9MREVSUyA9PT09PT09PT09IC8vXG4vKlxuICBVc2FnZTpcbiAgQGV4dGVuZCAlYm94LXNoYWRvdztcbiovXG5cbiVjYXJkLWhlYWRlci1zaGFkb3cge1xuICBib3gtc2hhZG93OiAwIDFweCAxcHggcmdiYSgwLCAwLCAwLCAwLjA3KTtcbn1cblxuJWNhcmQtZm9vdGVyLXNoYWRvdyB7XG4gIGJveC1zaGFkb3c6IDAgLTFweCAxcHggcmdiYSgwLCAwLCAwLCAwLjA3KTtcbn1cblxuJWJveC1zaGFkb3cge1xuICBib3gtc2hhZG93OiAwcHggNHB4IDRweCByZ2JhKDAsIDAsIDAsIDAuMDMpO1xufVxuXG4lYm94LXNoYWRvdy1iaWdnZXIge1xuICBib3gtc2hhZG93OiAwcHggNHB4IDM0cHggcmdiYSgwLCAwLCAwLCAwLjA0KSwgMHB4IDNweCA0cHggcmdiYSgwLCAwLCAwLCAwLjEpO1xufVxuXG4lbW9kYWwtc2hhZG93IHtcbiAgYm94LXNoYWRvdzogMHB4IDRweCAzNHB4IHJnYmEoMCwgMCwgMCwgMC4yNCksIDBweCAzcHggNHB4IHJnYmEoMCwgMCwgMCwgMC4yKTtcbn1cblxuJXRmeCB7XG4gIHRyYW5zaXRpb246IGFsbCAwLjFzO1xufVxuXG4ldGV4dC1lbGxpcHNpcyB7XG4gIG92ZXJmbG93OiBoaWRkZW47XG4gIHRleHQtb3ZlcmZsb3c6IGVsbGlwc2lzO1xuICB3aGl0ZS1zcGFjZTogbm93cmFwO1xufVxuXG4vLyBNaXhpbiBmb3IgY29tbW9uIGZsZXggc3R5bGVzXG5AbWl4aW4gZmxleC1zcGFjZSB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGp1c3RpZnktY29udGVudDogc3BhY2UtYmV0d2Vlbjtcbn1cblxuQG1peGluIGZsZXgtY2VudGVyIHtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG59XG5cbi8vIE1peGluIGZvciBidXR0b24gc3R5bGVzXG5AbWl4aW4gYnV0dG9uLXN0eWxlcygkYmctY29sb3IsICRib3JkZXItY29sb3IpIHtcbiAgcGFkZGluZzogc2l6ZSgwLjI1KSBzaXplKDEpO1xuICBib3gtc2l6aW5nOiBib3JkZXItYm94O1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAkYmctY29sb3I7XG4gIGNvbG9yOiB2YXIoLS1jYXJkKTtcbiAgYm9yZGVyLXJhZGl1czogdmFyKC0tcmFkaXVzKTtcbiAgYm9yZGVyLWJvdHRvbTogMnB4IHNvbGlkICRib3JkZXItY29sb3I7XG4gIHRyYW5zaXRpb246IGJhY2tncm91bmQtY29sb3IgMC4zcztcbiAgY3Vyc29yOiBwb2ludGVyO1xufVxuXG4vLyBNaXhpbiBmb3IgaWNvbiBzdHlsZXNcbkBtaXhpbiBpY29uLXN0eWxlcyB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGp1c3RpZnktY29udGVudDogY2VudGVyO1xuICBoZWlnaHQ6IHNpemUoMSk7XG4gIHdpZHRoOiBzaXplKDEpO1xufVxuXG4vLyBNaXhpbiBmb3IgaG92ZXIgc3R5bGVzXG5AbWl4aW4gaG92ZXItc3R5bGVzKCRiZy1jb2xvcikge1xuICAmOmhvdmVyIHtcbiAgICBib3JkZXI6IDA7XG4gICAgYmFja2dyb3VuZC1jb2xvcjogJGJnLWNvbG9yO1xuICB9XG59XG5cbkBtaXhpbiBlZGl0LWJ1dHRvbntcbiAgY29sb3I6IHZhcigtLWh1Yik7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGp1c3RpZnktY29udGVudDogY2VudGVyO1xuICBTdmdJY29ue1xuICAgIGN1cnNvcjogcG9pbnRlcjtcbiAgICBoZWlnaHQ6IHNpemUoMS4yNSk7XG4gICAgd2lkdGg6IHNpemUoMS4yNSk7XG4gICAgJjpob3ZlciwgJi4tLWFjdGl2ZXtcbiAgICAgIGNvbG9yOiB2YXIoLS1odWItZGFya2VyKTtcbiAgICB9XG4gIH1cbn1cbiIsIi8qXG4gIE92ZXJyaWRlIFNBU1MnIGhhbmRsaW5nIG9mIEhTTChhKSBjb2xvciBmdW5jdGlvbnMsIGRvbid0IHRvdWNoIGl0IGFuZCBsZXQgQ1NTIGhhbmRsZSBpdCBpdHNlbGYuXG4gIFRoaXMgd2lsbCBlbmFibGUgdGhlIHRyaWNrIHdpdGggdmFyaWFibGUgYWxwaGEgY2hhbm5lbHMgZm9yIENTUyBjb2xvciB2YXJpYWJsZXMgKHNlZSBiZWxvdykuXG4qL1xuLypcbiAgRnVuY3Rpb24gZm9yIGRlZmluaW5nIChub3Qgb25seSkgdmVydGljYWwgcmh5dGhtIGJ5IG11bHRpcGxpZXMgb2YgMTJweFxuICAgIEV4YW1wbGVzOlxuICAgIHdpZHRoOiBzaXplKDIpOyAoZXF1YWxzIHRvIFwid2lkdGg6IDI0cHg7XCIpXG4gICAgbGluZS1oZWlnaHQ6IHNpemUoMyk7IChlcXVhbHMgdG8gXCJsaW5lLWhlaWdodDogMzZweDtcIilcbiovXG4vKlxuICBSZXNwb25zaXZpdHkgbWl4aW4gZm9yIGN1c3RvbSBtaW4td2lkdGggc3R5bGVzXG4gICAgRXhhbXBsZXM6XG4gICAgQGluY2x1ZGUgYnJlYWstZnJvbSg0NTBweCkgeyAuLi4gfVxuKi9cbi8qXG4gIFNoYXJlZCBsb2FkaW5nIHNoaW1tZXIuXG4gIEtlZXAgc2l6ZS9yYWRpdXMvYmFja2dyb3VuZC1jb2xvciBpbiBjb21wb25lbnRzIHNvIHRoZXkgY2FuIG92ZXJyaWRlIHBlci11c2UuXG4qL1xuOnJvb3Qge1xuICAvKlxuICAgIFVzYWdlOlxuICAgIC0gcmVndWxhciBjb2xvcnM6IFwiY29sb3I6IHZhcigtLWh1Yik7XCJcbiAgICAtIHRyYW5zcGFyZW50IGNvbG9yczogXCJjb2xvcjogaHNsYSh2YXIoLS1odWItaHNsKSwgMC4zKTtcIiAobWluZCB0aGUgXCItaHNsXCIgc3VmZml4IGluIHZhcmlhYmxlKVxuICAqL1xuICAtLWh1YjogIzg0NTY5ZjtcbiAgLS1odWItaHNsOiAyNzgsIDMwJSwgNDglO1xuICAtLWh1Yi1kYXJrZXI6IGhzbCgyNzgsIDM0JSwgMzElKTtcbiAgLS1odWItZGFya2VyLWhzbDogMjc4LCAzNCUsIDMxJTtcbiAgLS1odWItdHJhbnNwYXJlbnQ6IGhzbGEoMjc4LCAzMCUsIDQ4JSwgMC41KTtcbiAgLS1vc3M6IGhzbCgyLCA0OCUsIDM5JSk7XG4gIC0tb3NzLWhzbDogMiwgNDglLCAzOSU7XG4gIC0tb3NzLWRhcmtlcjogaHNsKDIsIDUyJSwgMjUlKTtcbiAgLS1vc3MtZGFya2VyLWhzbDogMiwgNTIlLCAyNSU7XG4gIC0tZW50ZXJwcmlzZTogaHNsKDE2MiwgMjQlLCAzOCUpO1xuICAtLWVudGVycHJpc2UtaHNsOiAxNjIsIDI0JSwgMzglO1xuICAtLWVudGVycHJpc2UtZGFya2VyOiBoc2woMTYyLCAyNiUsIDI2JSk7XG4gIC0tZW50ZXJwcmlzZS1kYXJrZXItaHNsOiAxNjIsIDI2JSwgMjYlO1xuICAtLXZhdWx0OiBoc2woMjI5LCAyNSUsIDQ1JSk7XG4gIC0tdmF1bHQtaHNsOiAyMjksIDI1JSwgNDUlO1xuICAtLXZhdWx0LWRhcmtlcjogaHNsKDIzMCwgMjglLCAzMSUpO1xuICAtLXZhdWx0LWRhcmtlci1oc2w6IDIzMCwgMjglLCAzMSU7XG4gIC0tc2Vjb25kYXJ5OiBoc2woMCwgMyUsIDQxJSk7XG4gIC0tc2Vjb25kYXJ5LWhzbDogMCwgMyUsIDQxJTtcbiAgLS1zZWNvbmRhcnktZGFya2VyOiBoc2woMCwgMyUsIDQ4JSk7XG4gIC0tc2Vjb25kYXJ5LWRhcmtlci1oc2w6IDAsIDMlLCA0OCU7XG4gIC0tdGV4dDogaHNsKDAsIDMlLCAxNSUpO1xuICAtLXRleHQtaHNsOiAwLCAzJSwgMTUlO1xuICAtLXRleHQtbXV0ZWQ6IGhzbCgwLCAzJSwgNDElKTtcbiAgLS10ZXh0LW11dGVkLWhzbDogMCwgMyUsIDQxJTtcbiAgLS10ZXh0LWxpZ2h0OiBoc2woMCwgNSUsIDYzJSk7XG4gIC0tdGV4dC1saWdodC1oc2w6IDAsIDUlLCA2MyU7XG4gIC0tdGV4dC1kYXJrZXI6IGhzbCgwLCAzJSwgMCUpO1xuICAtLWNhcmQ6IGhzbCgwLCAwJSwgMTAwJSk7XG4gIC0tY2FyZC1oc2w6IDAsIDAlLCAxMDAlO1xuICAtLWNhcmQtbXV0ZWQ6IGhzbCgwLCAwJSwgOTglKTtcbiAgLS1jYXJkLW11dGVkLWhzbDogMCwgMCUsIDk4JTtcbiAgLS1jYXJkLXRyYW5zcGFyZW50OiBoc2xhKDAsIDAlLCAxMDAlLCAwLjkxKTtcbiAgLS1pbmZvOiBoc2woMjA1LCA3NCUsIDUzJSk7XG4gIC0taW5mby1oc2w6IDIwNSwgNzQlLCA1MyU7XG4gIC0taW5mby1kYXJrZXI6IGhzbCgyMDUsIDcxJSwgNDElKTtcbiAgLS1pbmZvLWRhcmtlci1oc2w6IDIwNSwgNzElLCA0MSU7XG4gIC0tc3VjY2VzczogaHNsKDEzMSwgMzElLCA1MiUpO1xuICAtLXN1Y2Nlc3MtbGlnaHQ6IGhzbCgxMzEsIDEwMCUsIDkwJSk7XG4gIC0tc3VjY2Vzcy1oc2w6IDEzMSwgMzElLCA1MiU7XG4gIC0tc3VjY2Vzcy1kYXJrZXI6IGhzbCgxMzAsIDM1JSwgMzklKTtcbiAgLS1zdWNjZXNzLWRhcmtlci1oc2w6IDEzMCwgMzUlLCAzOSU7XG4gIC0td2FybmluZzogaHNsKDQ3LCA4NiUsIDQ3JSk7XG4gIC0td2FybmluZy1oc2w6IDQ3LCA4NiUsIDQ3JTtcbiAgLS1hbGVydDogaHNsKDIsIDU4JSwgNDglKTtcbiAgLS1hbGVydC1kYXJrZXI6IGhzbCgyLCA2MyUsIDM2JSk7XG4gIC0tYWxlcnQtZGFya2VyLWhzbDogMiwgNjMlLCAzNiU7XG4gIC0tYWxlcnQtaHNsOiAyLCA1OCUsIDQ4JTtcbiAgLS1nb2xkOiBoc2woNTEsIDEwMCUsIDQ4JSk7XG4gIC0tZ29sZC1kYXJrZXI6IGhzbCg1MSwgMTAwJSwgMzYlKTtcbiAgLS1nb2xkLWRhcmtlci1oc2w6IDUxLCAxMDAlLCAzNiU7XG4gIC0tZ29sZC1oc2w6IDUxLCAxMDAlLCA0OCU7XG4gIC0tYmc6IGhzbCgwLCA1JSwgOTMlKTtcbiAgLS1iZy1oc2w6IDAsIDUlLCA5MyU7XG4gIC0tYmctbXV0ZWQ6IGhzbCgwLCA0JSwgODklKTtcbiAgLS1iZy1tdXRlZC1oc2w6IDAsIDQlLCA4OSU7XG4gIC0tYmctd2hpdGU6IGhzbCgwLCAwJSwgMTAwJSk7XG4gIC0tYmctd2hpdGUtaHNsOiAwLCAwJSwgMTAwJTtcbiAgLS1iZy1hY3RpdmU6IGhzbGEoMCwgMCUsIDAlLCAwLjEpO1xuICAtLXVwcGVyLWdyYWRpZW50OiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsICNiMjU1YjQgNTguMzMlLCB2YXIoLS1vc3MpIDEwMCUpO1xuICAtLXVwcGVyLWdyYWRpZW50LW1vYmlsZTogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCAjYjI1NWI0IDEwMCUpO1xuICAtLWJvcmRlci1ncmFkaWVudDogbGluZWFyLWdyYWRpZW50KDkwZGVnLCBoc2xhKDI3OCwgMzAlLCA0OCUsIDEpIDAlLCByZ2IoMjQxLCA0OCwgNDEpIDEwMCUpO1xuICAtLWRldmljZS1hY3RpdmU6IGhzbGEoMTMxLCAzMSUsIDUyJSwgMSk7XG4gIC0tZGV2aWNlLWluYWN0aXZlOiBoc2xhKDAsIDMlLCA0MSUsIDEpO1xuICAtLWRldmljZS1pZGxlOiBoc2xhKDQ3LCA4NiUsIDQ3JSwgMSk7XG4gIC0tZGV2aWNlLW1vdGlvbjogaHNsYSgyLCA1OCUsIDQ4JSwgMSk7XG4gIC0tbWFya2VyOiBoc2xhKDQ3LCA4NiUsIDQ3JSwgMSk7XG4gIC0tbGluazogdmFyKC0taHViKTtcbiAgLS1tZWRpYS1jb250cm9sczogaHNsYSgwLCAwJSwgMTAwJSwgMSk7XG4gIC0tbWVkaWEtY29udHJvbHMtYmc6IGhzbGEoMCwgMCUsIDAlLCAxKTtcbiAgLS1tZWRpYS1jb250cm9scy1iZy1saWdodDogaHNsYSgwLCAwJSwgMCUsIDAuNyk7XG4gIC0tbWVkaWEtYmFyLXByb2dyZXNzOiBoc2xhKDAsIDAlLCAxMDAlLCAwLjUpO1xuICAtLW1lZGlhLWJhci1ob3ZlcjogaHNsYSgwLCAwJSwgMTAwJSwgMC44KTtcbiAgLS1tZWRpYS1iYXItZGV0ZWN0aW9uOiBoc2xhKDI3OCwgMzAlLCA0OCUsIDEpO1xuICAtLW1lZGlhLWJhci1kZXRlY3Rpb24taGlnaGxpZ2h0OiBoc2xhKDQ3LCA4NiUsIDQ3JSwgMSk7XG4gIC0tcmFkaXVzOiA0cHg7XG4gIC0tbWFpbi1jb250ZW50LWd1dHRlcjogMjRweDtcbiAgLS1ncmlkLWNvbHVtbnM6IDFmcjtcbn1cbjpyb290IC5nYW1lMnJlZWwge1xuICAtLWh1YjogaHNsKDQ5IDEwMCUgNTAlKTtcbiAgLS1odWItaHNsOiA0OSAxMDAlIDUwJTtcbiAgLS1odWItZGFya2VyOiBoc2woNDksIDEwMCUsIDQwJSk7XG4gIC0taHViLWRhcmtlci1oc2w6IDQ5LCAxMDAlLCA0MCU7XG4gIC0tb3NzOiBoc2woMiwgNDglLCAzOSUpO1xuICAtLW9zcy1oc2w6IDIsIDQ4JSwgMzklO1xuICAtLW9zcy1kYXJrZXI6IGhzbCgyLCA1MiUsIDI1JSk7XG4gIC0tb3NzLWRhcmtlci1oc2w6IDIsIDUyJSwgMjUlO1xuICAtLXVwcGVyLWdyYWRpZW50OiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsIHZhcigtLWh1Yi1kYXJrZXIpIDEwMCUpO1xuICAtLXVwcGVyLWdyYWRpZW50LW1vYmlsZTogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCB2YXIoLS1odWItZGFya2VyKSAxMDAlKTtcbn1cbjpyb290IC53ZGMge1xuICAtLWh1YjogaHNsKDAgMCUgNTAlKTtcbiAgLS1odWItaHNsOiAwIDAlIDUwJTtcbiAgLS1odWItZGFya2VyOiBoc2woMCwgMCUsIDAlKTtcbiAgLS1odWItZGFya2VyLWhzbDogMCwgMCUsIDAlO1xuICAtLW9zczogaHNsKDIsIDQ4JSwgMzklKTtcbiAgLS1vc3MtaHNsOiAyLCA0OCUsIDM5JTtcbiAgLS1vc3MtZGFya2VyOiBoc2woMiwgNTIlLCAyNSUpO1xuICAtLW9zcy1kYXJrZXItaHNsOiAyLCA1MiUsIDI1JTtcbiAgLS11cHBlci1ncmFkaWVudDogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCB2YXIoLS1odWItZGFya2VyKSAxMDAlKTtcbiAgLS11cHBlci1ncmFkaWVudC1tb2JpbGU6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG59XG5AbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6IDc2OXB4KSB7XG4gIDpyb290IHtcbiAgICAtLW1haW4tY29udGVudC1ndXR0ZXI6IDM2cHg7XG4gIH1cbn1cbkBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogMTIxNnB4KSB7XG4gIDpyb290IHtcbiAgICAtLW1haW4tY29udGVudC1ndXR0ZXI6IDQ4cHg7XG4gIH1cbn1cblxuYm9keS5kYXJrLXRoZW1lIHtcbiAgLS10ZXh0OiBoc2woMCwgMCUsIDkwJSk7XG4gIC0tdGV4dC1oc2w6IDAsIDAlLCA5MCU7XG4gIC0tdGV4dC1tdXRlZDogaHNsKDAsIDAlLCA3MCUpO1xuICAtLXRleHQtbXV0ZWQtaHNsOiAwLCAwJSwgNzAlO1xuICAtLXRleHQtbGlnaHQ6IGhzbCgwLCAwJSwgNTUlKTtcbiAgLS10ZXh0LWxpZ2h0LWhzbDogMCwgMCUsIDU1JTtcbiAgLS10ZXh0LWRhcmtlcjogaHNsKDAsIDAlLCAxMDAlKTtcbiAgLS1jYXJkOiBoc2woMCwgMCUsIDE4JSk7XG4gIC0tY2FyZC1oc2w6IDAsIDAlLCAxOCU7XG4gIC0tY2FyZC1tdXRlZDogaHNsKDAsIDAlLCAxNSUpO1xuICAtLWNhcmQtbXV0ZWQtaHNsOiAwLCAwJSwgMTUlO1xuICAtLWNhcmQtdHJhbnNwYXJlbnQ6IGhzbGEoMCwgMCUsIDE4JSwgMC45MSk7XG4gIC0tYmc6IGhzbCgwLCAwJSwgMTAlKTtcbiAgLS1iZy1oc2w6IDAsIDAlLCAxMCU7XG4gIC0tYmctbXV0ZWQ6IGhzbCgwLCAwJSwgMjAlKTtcbiAgLS1iZy1tdXRlZC1oc2w6IDAsIDAlLCAyMCU7XG4gIC0tYmctd2hpdGU6IGhzbCgwLCAwJSwgMTUlKTtcbiAgLS1iZy13aGl0ZS1oc2w6IDAsIDAlLCAxNSU7XG4gIC0tYmctYWN0aXZlOiBoc2xhKDAsIDAlLCAxMDAlLCAwLjEpO1xuICAtLWxpbms6IGhzbCgwLCAwJSwgMTAwJSk7XG59XG5cbmJvZHksIC5zaWRlYmFyLXBhbmVsLCAuYmxvY2ssIC5jYXJkLCBuYXYsIGhlYWRlciwgLm1hdC1jYXJkLCAubWF0LWRpYWxvZy1jb250YWluZXIge1xuICB0cmFuc2l0aW9uOiBiYWNrZ3JvdW5kLWNvbG9yIDAuM3MgZWFzZSwgY29sb3IgMC4zcyBlYXNlLCBib3JkZXItY29sb3IgMC4zcyBlYXNlO1xufVxuXG4vKlxuICBVc2FnZTpcbiAgQGV4dGVuZCAlYm94LXNoYWRvdztcbiovIl19 */");

/***/ }),

/***/ "./src/app/home/channels/blocks/pushbullet/pushbullet.component.ts":
/*!*************************************************************************!*\
  !*** ./src/app/home/channels/blocks/pushbullet/pushbullet.component.ts ***!
  \*************************************************************************/
/*! exports provided: PushbulletComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "PushbulletComponent", function() { return PushbulletComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/forms */ "./node_modules/@angular/forms/fesm5/forms.js");
/* harmony import */ var _ngrx_store__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @ngrx/store */ "./node_modules/@ngrx/store/fesm5/store.js");
/* harmony import */ var _angular_material_dialog__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/material/dialog */ "./node_modules/@angular/material/esm5/dialog.es5.js");
/* harmony import */ var _help_help_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../help/help.component */ "./src/app/home/channels/blocks/help/help.component.ts");
/* harmony import */ var _store__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../store */ "./src/app/home/channels/store/index.ts");
/* harmony import */ var _store_actions__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../store/actions */ "./src/app/home/channels/store/actions.ts");








var PushbulletComponent = /** @class */ (function () {
    function PushbulletComponent(store, dialog) {
        this.store = store;
        this.dialog = dialog;
        this.showInfo = true;
        this.showSettings = false;
        this.pushbulletChannel$ = this.store.select(_store__WEBPACK_IMPORTED_MODULE_6__["getPushbulletChannel"]);
    }
    PushbulletComponent.prototype.ngOnInit = function () {
        var _this = this;
        this.pushbulletForm = new _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormGroup"]({
            apikey: new _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormControl"]('', [_angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].required])
        });
        this.pushbulletChannelSubscription = this.pushbulletChannel$.subscribe(function (channel) {
            _this.pushbulletChannel = Object.assign({}, channel);
            _this.pushbulletIsValid = _this.pushbulletChannel.valid;
            _this.pushbulletForm.get('apikey').setValue(_this.pushbulletChannel.apikey);
        });
        this.toggleEnable = this.toggleEnable.bind(this);
    };
    PushbulletComponent.prototype.openHelp = function () {
        this.requestInformation("pushbullet");
        var dialogRef = this.dialog.open(_help_help_component__WEBPACK_IMPORTED_MODULE_5__["HelpComponent"], {
            width: '80vw',
            height: 'auto',
            data: {
                videoId: '281042478'
            }
        });
    };
    PushbulletComponent.prototype.openSettings = function () {
        this.showSettings = true;
    };
    PushbulletComponent.prototype.closeSettings = function () {
        this.showSettings = false;
    };
    PushbulletComponent.prototype.test = function () {
        this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_7__["TestChannel"]("pushbullet"));
        return false;
    };
    PushbulletComponent.prototype.updatePushbullet = function () {
        if (this.pushbulletForm.valid) {
            if (!this.isDemo) {
                this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_7__["UpdateChannel"]({
                    channel: 'pushbullet',
                    payload: {
                        apikey: this.pushbulletForm.get('apikey').value,
                        valid: true
                    }
                }));
            }
            this.showSettings = false;
        }
    };
    PushbulletComponent.prototype.toggleEnable = function (status) {
        if (!this.isDemo) {
            this.pushbulletChannel.enabled = status;
            this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_7__["UpdateChannel"]({
                channel: 'pushbullet',
                payload: {
                    enabled: this.pushbulletChannel.enabled
                }
            }));
        }
    };
    PushbulletComponent.prototype.ngOnDestroy = function () {
        this.pushbulletChannelSubscription.unsubscribe();
    };
    PushbulletComponent.ctorParameters = function () { return [
        { type: _ngrx_store__WEBPACK_IMPORTED_MODULE_3__["Store"] },
        { type: _angular_material_dialog__WEBPACK_IMPORTED_MODULE_4__["MatDialog"] }
    ]; };
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])(),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", Object)
    ], PushbulletComponent.prototype, "isDemo", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])(),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", Object)
    ], PushbulletComponent.prototype, "requestInformation", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])(),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", Boolean)
    ], PushbulletComponent.prototype, "showInfo", void 0);
    PushbulletComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
            selector: 'Pushbullet',
            template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! raw-loader!./pushbullet.component.html */ "./node_modules/raw-loader/dist/cjs.js!./src/app/home/channels/blocks/pushbullet/pushbullet.component.html")).default,
            styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! ./pushbullet.component.scss */ "./src/app/home/channels/blocks/pushbullet/pushbullet.component.scss")).default]
        }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:paramtypes", [_ngrx_store__WEBPACK_IMPORTED_MODULE_3__["Store"],
            _angular_material_dialog__WEBPACK_IMPORTED_MODULE_4__["MatDialog"]])
    ], PushbulletComponent);
    return PushbulletComponent;
}());



/***/ }),

/***/ "./src/app/home/channels/blocks/pushover/pushover.component.scss":
/*!***********************************************************************!*\
  !*** ./src/app/home/channels/blocks/pushover/pushover.component.scss ***!
  \***********************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("/*\n  Override SASS' handling of HSL(a) color functions, don't touch it and let CSS handle it itself.\n  This will enable the trick with variable alpha channels for CSS color variables (see below).\n*/\n/*\n  Function for defining (not only) vertical rhythm by multiplies of 12px\n    Examples:\n    width: size(2); (equals to \"width: 24px;\")\n    line-height: size(3); (equals to \"line-height: 36px;\")\n*/\n/*\n  Responsivity mixin for custom min-width styles\n    Examples:\n    @include break-from(450px) { ... }\n*/\n/*\n  Shared loading shimmer.\n  Keep size/radius/background-color in components so they can override per-use.\n*/\n:root {\n  /*\n    Usage:\n    - regular colors: \"color: var(--hub);\"\n    - transparent colors: \"color: hsla(var(--hub-hsl), 0.3);\" (mind the \"-hsl\" suffix in variable)\n  */\n  --hub: #84569f;\n  --hub-hsl: 278, 30%, 48%;\n  --hub-darker: hsl(278, 34%, 31%);\n  --hub-darker-hsl: 278, 34%, 31%;\n  --hub-transparent: hsla(278, 30%, 48%, 0.5);\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --enterprise: hsl(162, 24%, 38%);\n  --enterprise-hsl: 162, 24%, 38%;\n  --enterprise-darker: hsl(162, 26%, 26%);\n  --enterprise-darker-hsl: 162, 26%, 26%;\n  --vault: hsl(229, 25%, 45%);\n  --vault-hsl: 229, 25%, 45%;\n  --vault-darker: hsl(230, 28%, 31%);\n  --vault-darker-hsl: 230, 28%, 31%;\n  --secondary: hsl(0, 3%, 41%);\n  --secondary-hsl: 0, 3%, 41%;\n  --secondary-darker: hsl(0, 3%, 48%);\n  --secondary-darker-hsl: 0, 3%, 48%;\n  --text: hsl(0, 3%, 15%);\n  --text-hsl: 0, 3%, 15%;\n  --text-muted: hsl(0, 3%, 41%);\n  --text-muted-hsl: 0, 3%, 41%;\n  --text-light: hsl(0, 5%, 63%);\n  --text-light-hsl: 0, 5%, 63%;\n  --text-darker: hsl(0, 3%, 0%);\n  --card: hsl(0, 0%, 100%);\n  --card-hsl: 0, 0%, 100%;\n  --card-muted: hsl(0, 0%, 98%);\n  --card-muted-hsl: 0, 0%, 98%;\n  --card-transparent: hsla(0, 0%, 100%, 0.91);\n  --info: hsl(205, 74%, 53%);\n  --info-hsl: 205, 74%, 53%;\n  --info-darker: hsl(205, 71%, 41%);\n  --info-darker-hsl: 205, 71%, 41%;\n  --success: hsl(131, 31%, 52%);\n  --success-light: hsl(131, 100%, 90%);\n  --success-hsl: 131, 31%, 52%;\n  --success-darker: hsl(130, 35%, 39%);\n  --success-darker-hsl: 130, 35%, 39%;\n  --warning: hsl(47, 86%, 47%);\n  --warning-hsl: 47, 86%, 47%;\n  --alert: hsl(2, 58%, 48%);\n  --alert-darker: hsl(2, 63%, 36%);\n  --alert-darker-hsl: 2, 63%, 36%;\n  --alert-hsl: 2, 58%, 48%;\n  --gold: hsl(51, 100%, 48%);\n  --gold-darker: hsl(51, 100%, 36%);\n  --gold-darker-hsl: 51, 100%, 36%;\n  --gold-hsl: 51, 100%, 48%;\n  --bg: hsl(0, 5%, 93%);\n  --bg-hsl: 0, 5%, 93%;\n  --bg-muted: hsl(0, 4%, 89%);\n  --bg-muted-hsl: 0, 4%, 89%;\n  --bg-white: hsl(0, 0%, 100%);\n  --bg-white-hsl: 0, 0%, 100%;\n  --bg-active: hsla(0, 0%, 0%, 0.1);\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, #b255b4 58.33%, var(--oss) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, #b255b4 100%);\n  --border-gradient: linear-gradient(90deg, hsla(278, 30%, 48%, 1) 0%, rgb(241, 48, 41) 100%);\n  --device-active: hsla(131, 31%, 52%, 1);\n  --device-inactive: hsla(0, 3%, 41%, 1);\n  --device-idle: hsla(47, 86%, 47%, 1);\n  --device-motion: hsla(2, 58%, 48%, 1);\n  --marker: hsla(47, 86%, 47%, 1);\n  --link: var(--hub);\n  --media-controls: hsla(0, 0%, 100%, 1);\n  --media-controls-bg: hsla(0, 0%, 0%, 1);\n  --media-controls-bg-light: hsla(0, 0%, 0%, 0.7);\n  --media-bar-progress: hsla(0, 0%, 100%, 0.5);\n  --media-bar-hover: hsla(0, 0%, 100%, 0.8);\n  --media-bar-detection: hsla(278, 30%, 48%, 1);\n  --media-bar-detection-highlight: hsla(47, 86%, 47%, 1);\n  --radius: 4px;\n  --main-content-gutter: 24px;\n  --grid-columns: 1fr;\n}\n:root .game2reel {\n  --hub: hsl(49 100% 50%);\n  --hub-hsl: 49 100% 50%;\n  --hub-darker: hsl(49, 100%, 40%);\n  --hub-darker-hsl: 49, 100%, 40%;\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n}\n:root .wdc {\n  --hub: hsl(0 0% 50%);\n  --hub-hsl: 0 0% 50%;\n  --hub-darker: hsl(0, 0%, 0%);\n  --hub-darker-hsl: 0, 0%, 0%;\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n}\n@media only screen and (min-width: 769px) {\n  :root {\n    --main-content-gutter: 36px;\n  }\n}\n@media only screen and (min-width: 1216px) {\n  :root {\n    --main-content-gutter: 48px;\n  }\n}\nbody.dark-theme {\n  --text: hsl(0, 0%, 90%);\n  --text-hsl: 0, 0%, 90%;\n  --text-muted: hsl(0, 0%, 70%);\n  --text-muted-hsl: 0, 0%, 70%;\n  --text-light: hsl(0, 0%, 55%);\n  --text-light-hsl: 0, 0%, 55%;\n  --text-darker: hsl(0, 0%, 100%);\n  --card: hsl(0, 0%, 18%);\n  --card-hsl: 0, 0%, 18%;\n  --card-muted: hsl(0, 0%, 15%);\n  --card-muted-hsl: 0, 0%, 15%;\n  --card-transparent: hsla(0, 0%, 18%, 0.91);\n  --bg: hsl(0, 0%, 10%);\n  --bg-hsl: 0, 0%, 10%;\n  --bg-muted: hsl(0, 0%, 20%);\n  --bg-muted-hsl: 0, 0%, 20%;\n  --bg-white: hsl(0, 0%, 15%);\n  --bg-white-hsl: 0, 0%, 15%;\n  --bg-active: hsla(0, 0%, 100%, 0.1);\n  --link: hsl(0, 0%, 100%);\n}\nbody, .sidebar-panel, .block, .card, nav, header, .mat-card, .mat-dialog-container {\n  transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease;\n}\n/*\n  Usage:\n  @extend %box-shadow;\n*/\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi9hcHAva2VyYmVyb3Mubmcvc3JjL3Njc3MvX2FwcC52YXJpYWJsZXMuc2NzcyIsInNyYy9hcHAvaG9tZS9jaGFubmVscy9ibG9ja3MvcHVzaG92ZXIvcHVzaG92ZXIuY29tcG9uZW50LnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBR0E7OztDQUFBO0FBTUE7Ozs7O0NBQUE7QUE2Q0E7Ozs7Q0FBQTtBQVNBOzs7Q0FBQTtBQTJCQTtFQUdFOzs7O0dBQUE7RUFPQSxjQUFBO0VBQ0Esd0JBQUE7RUFDQSxnQ0FBQTtFQUNBLCtCQUFBO0VBQ0EsMkNBQUE7RUFDQSx1QkFBQTtFQUNBLHNCQUFBO0VBQ0EsOEJBQUE7RUFDQSw2QkFBQTtFQUVBLGdDQUFBO0VBQ0EsK0JBQUE7RUFDQSx1Q0FBQTtFQUNBLHNDQUFBO0VBQ0EsMkJBQUE7RUFDQSwwQkFBQTtFQUNBLGtDQUFBO0VBQ0EsaUNBQUE7RUFFQSw0QkFBQTtFQUNBLDJCQUFBO0VBQ0EsbUNBQUE7RUFDQSxrQ0FBQTtFQUVBLHVCQUFBO0VBQ0Esc0JBQUE7RUFDQSw2QkFBQTtFQUNBLDRCQUFBO0VBQ0EsNkJBQUE7RUFDQSw0QkFBQTtFQUNBLDZCQUFBO0VBRUEsd0JBQUE7RUFDQSx1QkFBQTtFQUNBLDZCQUFBO0VBQ0EsNEJBQUE7RUFDQSwyQ0FBQTtFQUVBLDBCQUFBO0VBQ0EseUJBQUE7RUFDQSxpQ0FBQTtFQUNBLGdDQUFBO0VBQ0EsNkJBQUE7RUFDQSxvQ0FBQTtFQUNBLDRCQUFBO0VBQ0Esb0NBQUE7RUFDQSxtQ0FBQTtFQUNBLDRCQUFBO0VBQ0EsMkJBQUE7RUFDQSx5QkFBQTtFQUNBLGdDQUFBO0VBQ0EsK0JBQUE7RUFDQSx3QkFBQTtFQUNBLDBCQUFBO0VBQ0EsaUNBQUE7RUFDQSxnQ0FBQTtFQUNBLHlCQUFBO0VBRUEscUJBQUE7RUFDQSxvQkFBQTtFQUNBLDJCQUFBO0VBQ0EsMEJBQUE7RUFDQSw0QkFBQTtFQUNBLDJCQUFBO0VBQ0EsaUNBQUE7RUFFQSx3RkFBQTtFQUNBLDRFQUFBO0VBRUEsMkZBQUE7RUFFQSx1Q0FBQTtFQUNBLHNDQUFBO0VBQ0Esb0NBQUE7RUFDQSxxQ0FBQTtFQUVBLCtCQUFBO0VBRUEsa0JBQUE7RUFFQSxzQ0FBQTtFQUNBLHVDQUFBO0VBQ0EsK0NBQUE7RUFDQSw0Q0FBQTtFQUNBLHlDQUFBO0VBQ0EsNkNBQUE7RUFDQSxzREFBQTtFQW1DQSxhQUFBO0VBRUEsMkJBQUE7RUFRQSxtQkFBQTtBQ2hJRjtBRHNGRTtFQUNFLHVCQUFBO0VBQ0Esc0JBQUE7RUFDQSxnQ0FBQTtFQUNBLCtCQUFBO0VBQ0EsdUJBQUE7RUFDQSxzQkFBQTtFQUNBLDhCQUFBO0VBQ0EsNkJBQUE7RUFFQSwrRUFBQTtFQUNBLHNGQUFBO0FDckZKO0FEd0ZFO0VBQ0Usb0JBQUE7RUFDQSxtQkFBQTtFQUNBLDRCQUFBO0VBQ0EsMkJBQUE7RUFDQSx1QkFBQTtFQUNBLHNCQUFBO0VBQ0EsOEJBQUE7RUFDQSw2QkFBQTtFQUVBLCtFQUFBO0VBQ0Esc0ZBQUE7QUN2Rko7QUQ1Rkk7RUF1REo7SUF1SUksMkJBQUE7RUM5RkY7QUFDRjtBRDNGSTtFQWlESjtJQTBJSSwyQkFBQTtFQzVGRjtBQUNGO0FEb0dBO0VBQ0UsdUJBQUE7RUFDQSxzQkFBQTtFQUNBLDZCQUFBO0VBQ0EsNEJBQUE7RUFDQSw2QkFBQTtFQUNBLDRCQUFBO0VBQ0EsK0JBQUE7RUFFQSx1QkFBQTtFQUNBLHNCQUFBO0VBQ0EsNkJBQUE7RUFDQSw0QkFBQTtFQUNBLDBDQUFBO0VBRUEscUJBQUE7RUFDQSxvQkFBQTtFQUNBLDJCQUFBO0VBQ0EsMEJBQUE7RUFDQSwyQkFBQTtFQUNBLDBCQUFBO0VBQ0EsbUNBQUE7RUFFQSx3QkFBQTtBQ3BHRjtBRHdHQTtFQUNFLCtFQUFBO0FDckdGO0FEMEdBOzs7Q0FBQSIsImZpbGUiOiJzcmMvYXBwL2hvbWUvY2hhbm5lbHMvYmxvY2tzL3B1c2hvdmVyL3B1c2hvdmVyLmNvbXBvbmVudC5zY3NzIiwic291cmNlc0NvbnRlbnQiOlsiXG4vLyA9PT09PT09PT09IEZVTkNUSU9OUyAmIE1JWElOUyA9PT09PT09PT09IC8vXG5cbi8qXG4gIE92ZXJyaWRlIFNBU1MnIGhhbmRsaW5nIG9mIEhTTChhKSBjb2xvciBmdW5jdGlvbnMsIGRvbid0IHRvdWNoIGl0IGFuZCBsZXQgQ1NTIGhhbmRsZSBpdCBpdHNlbGYuXG4gIFRoaXMgd2lsbCBlbmFibGUgdGhlIHRyaWNrIHdpdGggdmFyaWFibGUgYWxwaGEgY2hhbm5lbHMgZm9yIENTUyBjb2xvciB2YXJpYWJsZXMgKHNlZSBiZWxvdykuXG4qL1xuQGZ1bmN0aW9uIGhzbGEoJGFyZ3MuLi4pIHsgQHJldHVybiAjeydoc2xhKCN7JGFyZ3N9KSd9OyB9XG5cbi8qXG4gIEZ1bmN0aW9uIGZvciBkZWZpbmluZyAobm90IG9ubHkpIHZlcnRpY2FsIHJoeXRobSBieSBtdWx0aXBsaWVzIG9mIDEycHhcbiAgICBFeGFtcGxlczpcbiAgICB3aWR0aDogc2l6ZSgyKTsgKGVxdWFscyB0byBcIndpZHRoOiAyNHB4O1wiKVxuICAgIGxpbmUtaGVpZ2h0OiBzaXplKDMpOyAoZXF1YWxzIHRvIFwibGluZS1oZWlnaHQ6IDM2cHg7XCIpXG4qL1xuQGZ1bmN0aW9uIHNpemUoJG11bHRpcGxpZXIpIHtcbiAgQHJldHVybiAkbXVsdGlwbGllciAqIDEycHg7XG59XG5cbi8vIEJ1bG1hIGJyZWFrcG9pbnRzXG4kZ2FwOiAzMnB4O1xuJG1vYmlsZTogNDgwcHg7XG4kdGFibGV0OiA3NjlweDtcbiRkZXNrdG9wOlx0OTYwcHggKyAoMiAqICRnYXApO1xuJHdpZGVzY3JlZW46XHQxMTUycHggKyAoMiAqICRnYXApO1xuJGZ1bGxoZDogMTM0NHB4ICsgKDIgKiAkZ2FwKTtcbiRzdXBlcndpZGU6IDE5MjBweCArICgyICogJGdhcCk7XG4kdWx0cmF3aWRlOiAyNDAwcHggKyAoMiAqICRnYXApO1xuXG4vLyBSZXNwb25zaXZlIG1peGluIChCdWxtYSdzKVxuQG1peGluIGJyZWFrKCRtZWRpYSkge1xuICBAaWYgJG1lZGlhID09IG0ge1xuICAgIEBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogJG1vYmlsZSkgeyBAY29udGVudDsgfVxuICB9XG4gIEBlbHNlIGlmICRtZWRpYSA9PSB0IHtcbiAgICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICR0YWJsZXQpIHsgQGNvbnRlbnQ7IH1cbiAgfVxuICBAZWxzZSBpZiAkbWVkaWEgPT0gZCB7XG4gICAgQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAkZGVza3RvcCkgeyBAY29udGVudDsgfVxuICB9XG4gIEBlbHNlIGlmICRtZWRpYSA9PSB3IHtcbiAgICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICR3aWRlc2NyZWVuKSB7IEBjb250ZW50OyB9XG4gIH1cbiAgQGVsc2UgaWYgJG1lZGlhID09IGYge1xuICAgIEBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogJGZ1bGxoZCkgeyBAY29udGVudDsgfVxuICB9XG4gIEBlbHNlIGlmICRtZWRpYSA9PSBzIHtcbiAgICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICRzdXBlcndpZGUpIHsgQGNvbnRlbnQ7IH1cbiAgfVxuICBAZWxzZSBpZiAkbWVkaWEgPT0gdSB7XG4gICAgQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAkdWx0cmF3aWRlKSB7IEBjb250ZW50OyB9XG4gIH1cbn1cblxuLypcbiAgUmVzcG9uc2l2aXR5IG1peGluIGZvciBjdXN0b20gbWluLXdpZHRoIHN0eWxlc1xuICAgIEV4YW1wbGVzOlxuICAgIEBpbmNsdWRlIGJyZWFrLWZyb20oNDUwcHgpIHsgLi4uIH1cbiovXG5AbWl4aW4gYnJlYWstZnJvbSgkc2l6ZSkge1xuICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICRzaXplKSB7IEBjb250ZW50OyB9XG59XG5cbi8qXG4gIFNoYXJlZCBsb2FkaW5nIHNoaW1tZXIuXG4gIEtlZXAgc2l6ZS9yYWRpdXMvYmFja2dyb3VuZC1jb2xvciBpbiBjb21wb25lbnRzIHNvIHRoZXkgY2FuIG92ZXJyaWRlIHBlci11c2UuXG4qL1xuQG1peGluIGxvYWRpbmctc2hpbW1lcihcbiAgJGR1cmF0aW9uOiAycyxcbiAgJHRpbWluZzogZWFzZS1pbi1vdXQsXG4gICRhbmdsZTogOTBkZWcsXG4gICRzdGFydDogaHNsYSh2YXIoLS1jYXJkLWhzbCksIDAuODIpLFxuICAkbWlkZGxlOiBoc2xhKHZhcigtLXRleHQtbGlnaHQtaHNsKSwgMC4xMiksXG4gICRlbmQ6IGhzbGEodmFyKC0tY2FyZC1oc2wpLCAwLjgyKSxcbiAgJGJhY2tncm91bmQtc2l6ZTogMjAwJSAxMDAlXG4pIHtcbiAgYmFja2dyb3VuZC1pbWFnZTogbGluZWFyLWdyYWRpZW50KFxuICAgICRhbmdsZSxcbiAgICAkc3RhcnQgMCUsXG4gICAgJG1pZGRsZSA1MCUsXG4gICAgJGVuZCAxMDAlXG4gICk7XG4gIGJhY2tncm91bmQtc2l6ZTogJGJhY2tncm91bmQtc2l6ZTtcbiAgYW5pbWF0aW9uOiBsb2FkaW5nLWFuaW1hdGlvbiAkZHVyYXRpb24gJHRpbWluZyBpbmZpbml0ZTtcbiAgd2lsbC1jaGFuZ2U6IGJhY2tncm91bmQtcG9zaXRpb247XG59XG5cblxuLy8gPT09PT09PT09PSBWQVJJQUJMRVMgPT09PT09PT09PSAvL1xuXG46cm9vdCB7XG5cbiAgLy8gLS0tLS0tLS0tLSBDT0xPUlMgLS0tLS0tLS0tLSAvL1xuICAvKlxuICAgIFVzYWdlOlxuICAgIC0gcmVndWxhciBjb2xvcnM6IFwiY29sb3I6IHZhcigtLWh1Yik7XCJcbiAgICAtIHRyYW5zcGFyZW50IGNvbG9yczogXCJjb2xvcjogaHNsYSh2YXIoLS1odWItaHNsKSwgMC4zKTtcIiAobWluZCB0aGUgXCItaHNsXCIgc3VmZml4IGluIHZhcmlhYmxlKVxuICAqL1xuXG4gIC8vIEhVQlxuICAtLWh1YjogIzg0NTY5ZjtcbiAgLS1odWItaHNsOiAyNzgsIDMwJSwgNDglO1xuICAtLWh1Yi1kYXJrZXI6IGhzbCgyNzgsIDM0JSwgMzElKTtcbiAgLS1odWItZGFya2VyLWhzbDogMjc4LCAzNCUsIDMxJTtcbiAgLS1odWItdHJhbnNwYXJlbnQ6IGhzbGEoMjc4LCAzMCUsIDQ4JSwgMC41KTtcbiAgLS1vc3M6IGhzbCgyLCA0OCUsIDM5JSk7XG4gIC0tb3NzLWhzbDogMiwgNDglLCAzOSU7XG4gIC0tb3NzLWRhcmtlcjogaHNsKDIsIDUyJSwgMjUlKTtcbiAgLS1vc3MtZGFya2VyLWhzbDogMiwgNTIlLCAyNSU7XG5cbiAgLS1lbnRlcnByaXNlOiBoc2woMTYyLCAyNCUsIDM4JSk7XG4gIC0tZW50ZXJwcmlzZS1oc2w6IDE2MiwgMjQlLCAzOCU7XG4gIC0tZW50ZXJwcmlzZS1kYXJrZXI6IGhzbCgxNjIsIDI2JSwgMjYlKTtcbiAgLS1lbnRlcnByaXNlLWRhcmtlci1oc2w6IDE2MiwgMjYlLCAyNiU7XG4gIC0tdmF1bHQ6IGhzbCgyMjksIDI1JSwgNDUlKTtcbiAgLS12YXVsdC1oc2w6IDIyOSwgMjUlLCA0NSU7XG4gIC0tdmF1bHQtZGFya2VyOiBoc2woMjMwLCAyOCUsIDMxJSk7XG4gIC0tdmF1bHQtZGFya2VyLWhzbDogMjMwLCAyOCUsIDMxJTtcblxuICAtLXNlY29uZGFyeTogaHNsKDAsIDMlLCA0MSUpO1xuICAtLXNlY29uZGFyeS1oc2w6IDAsIDMlLCA0MSU7XG4gIC0tc2Vjb25kYXJ5LWRhcmtlcjogaHNsKDAsIDMlLCA0OCUpO1xuICAtLXNlY29uZGFyeS1kYXJrZXItaHNsOiAwLCAzJSwgNDglO1xuXG4gIC0tdGV4dDogaHNsKDAsIDMlLCAxNSUpO1xuICAtLXRleHQtaHNsOiAwLCAzJSwgMTUlO1xuICAtLXRleHQtbXV0ZWQ6IGhzbCgwLCAzJSwgNDElKTtcbiAgLS10ZXh0LW11dGVkLWhzbDogMCwgMyUsIDQxJTtcbiAgLS10ZXh0LWxpZ2h0OiBoc2woMCwgNSUsIDYzJSk7XG4gIC0tdGV4dC1saWdodC1oc2w6IDAsIDUlLCA2MyU7XG4gIC0tdGV4dC1kYXJrZXI6IGhzbCgwLCAzJSwgMCUpO1xuXG4gIC0tY2FyZDogaHNsKDAsIDAlLCAxMDAlKTtcbiAgLS1jYXJkLWhzbDogMCwgMCUsIDEwMCU7XG4gIC0tY2FyZC1tdXRlZDogaHNsKDAsIDAlLCA5OCUpO1xuICAtLWNhcmQtbXV0ZWQtaHNsOiAwLCAwJSwgOTglO1xuICAtLWNhcmQtdHJhbnNwYXJlbnQ6IGhzbGEoMCwgMCUsIDEwMCUsIDAuOTEpO1xuXG4gIC0taW5mbzogaHNsKDIwNSwgNzQlLCA1MyUpO1xuICAtLWluZm8taHNsOiAyMDUsIDc0JSwgNTMlO1xuICAtLWluZm8tZGFya2VyOiBoc2woMjA1LCA3MSUsIDQxJSk7XG4gIC0taW5mby1kYXJrZXItaHNsOiAyMDUsIDcxJSwgNDElO1xuICAtLXN1Y2Nlc3M6IGhzbCgxMzEsIDMxJSwgNTIlKTtcbiAgLS1zdWNjZXNzLWxpZ2h0OiBoc2woMTMxLCAxMDAlLCA5MCUpO1xuICAtLXN1Y2Nlc3MtaHNsOiAxMzEsIDMxJSwgNTIlO1xuICAtLXN1Y2Nlc3MtZGFya2VyOiBoc2woMTMwLCAzNSUsIDM5JSk7XG4gIC0tc3VjY2Vzcy1kYXJrZXItaHNsOiAxMzAsIDM1JSwgMzklO1xuICAtLXdhcm5pbmc6IGhzbCg0NywgODYlLCA0NyUpO1xuICAtLXdhcm5pbmctaHNsOiA0NywgODYlLCA0NyU7XG4gIC0tYWxlcnQ6IGhzbCgyLCA1OCUsIDQ4JSk7XG4gIC0tYWxlcnQtZGFya2VyOiBoc2woMiwgNjMlLCAzNiUpO1xuICAtLWFsZXJ0LWRhcmtlci1oc2w6IDIsIDYzJSwgMzYlO1xuICAtLWFsZXJ0LWhzbDogMiwgNTglLCA0OCU7XG4gIC0tZ29sZDogaHNsKDUxLCAxMDAlLCA0OCUpO1xuICAtLWdvbGQtZGFya2VyOiBoc2woNTEsIDEwMCUsIDM2JSk7XG4gIC0tZ29sZC1kYXJrZXItaHNsOiA1MSwgMTAwJSwgMzYlO1xuICAtLWdvbGQtaHNsOiA1MSwgMTAwJSwgNDglO1xuXG4gIC0tYmc6IGhzbCgwLCA1JSwgOTMlKTtcbiAgLS1iZy1oc2w6IDAsIDUlLCA5MyU7XG4gIC0tYmctbXV0ZWQ6IGhzbCgwLCA0JSwgODklKTtcbiAgLS1iZy1tdXRlZC1oc2w6IDAsIDQlLCA4OSU7XG4gIC0tYmctd2hpdGU6IGhzbCgwLCAwJSwgMTAwJSk7XG4gIC0tYmctd2hpdGUtaHNsOiAwLCAwJSwgMTAwJTtcbiAgLS1iZy1hY3RpdmU6IGhzbGEoMCwgMCUsIDAlLCAwLjEpO1xuXG4gIC0tdXBwZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgI2IyNTViNCA1OC4zMyUsIHZhcigtLW9zcykgMTAwJSk7XG4gIC0tdXBwZXItZ3JhZGllbnQtbW9iaWxlOiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsICNiMjU1YjQgMTAwJSk7XG5cbiAgLS1ib3JkZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgaHNsYSgyNzgsIDMwJSwgNDglLCAxKSAwJSwgcmdiKDI0MSwgNDgsIDQxKSAxMDAlKTtcblxuICAtLWRldmljZS1hY3RpdmU6IGhzbGEoMTMxLCAzMSUsIDUyJSwgMSk7XG4gIC0tZGV2aWNlLWluYWN0aXZlOiBoc2xhKDAsIDMlLCA0MSUsIDEpO1xuICAtLWRldmljZS1pZGxlOiBoc2xhKDQ3LCA4NiUsIDQ3JSwgMSk7XG4gIC0tZGV2aWNlLW1vdGlvbjogaHNsYSgyLCA1OCUsIDQ4JSwgMSk7XG5cbiAgLS1tYXJrZXI6IGhzbGEoNDcsIDg2JSwgNDclLCAxKTtcblxuICAtLWxpbms6IHZhcigtLWh1Yik7XG5cbiAgLS1tZWRpYS1jb250cm9sczogaHNsYSgwLCAwJSwgMTAwJSwgMSk7XG4gIC0tbWVkaWEtY29udHJvbHMtYmc6IGhzbGEoMCwgMCUsIDAlLCAxKTtcbiAgLS1tZWRpYS1jb250cm9scy1iZy1saWdodDogaHNsYSgwLCAwJSwgMCUsIDAuNyk7XG4gIC0tbWVkaWEtYmFyLXByb2dyZXNzOiBoc2xhKDAsIDAlLCAxMDAlLCAwLjUpO1xuICAtLW1lZGlhLWJhci1ob3ZlcjogaHNsYSgwLCAwJSwgMTAwJSwgMC44KTtcbiAgLS1tZWRpYS1iYXItZGV0ZWN0aW9uOiBoc2xhKDI3OCwgMzAlLCA0OCUsIDEpO1xuICAtLW1lZGlhLWJhci1kZXRlY3Rpb24taGlnaGxpZ2h0OiBoc2xhKDQ3LCA4NiUsIDQ3JSwgMSk7XG5cbiAgLy8gR0FNRTJSRUVMXG4gIC5nYW1lMnJlZWwge1xuICAgIC0taHViOiBoc2woNDkgMTAwJSA1MCUpO1xuICAgIC0taHViLWhzbDogNDkgMTAwJSA1MCU7XG4gICAgLS1odWItZGFya2VyOiBoc2woNDksIDEwMCUsIDQwJSk7XG4gICAgLS1odWItZGFya2VyLWhzbDogNDksIDEwMCUsIDQwJTtcbiAgICAtLW9zczogaHNsKDIsIDQ4JSwgMzklKTtcbiAgICAtLW9zcy1oc2w6IDIsIDQ4JSwgMzklO1xuICAgIC0tb3NzLWRhcmtlcjogaHNsKDIsIDUyJSwgMjUlKTtcbiAgICAtLW9zcy1kYXJrZXItaHNsOiAyLCA1MiUsIDI1JTtcblxuICAgIC0tdXBwZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG4gICAgLS11cHBlci1ncmFkaWVudC1tb2JpbGU6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG4gIH1cblxuICAud2RjIHtcbiAgICAtLWh1YjogaHNsKDAgMCUgNTAlKTtcbiAgICAtLWh1Yi1oc2w6IDAgMCUgNTAlO1xuICAgIC0taHViLWRhcmtlcjogaHNsKDAsIDAlLCAwJSk7XG4gICAgLS1odWItZGFya2VyLWhzbDogMCwgMCUsIDAlO1xuICAgIC0tb3NzOiBoc2woMiwgNDglLCAzOSUpO1xuICAgIC0tb3NzLWhzbDogMiwgNDglLCAzOSU7XG4gICAgLS1vc3MtZGFya2VyOiBoc2woMiwgNTIlLCAyNSUpO1xuICAgIC0tb3NzLWRhcmtlci1oc2w6IDIsIDUyJSwgMjUlO1xuXG4gICAgLS11cHBlci1ncmFkaWVudDogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCB2YXIoLS1odWItZGFya2VyKSAxMDAlKTtcbiAgICAtLXVwcGVyLWdyYWRpZW50LW1vYmlsZTogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCB2YXIoLS1odWItZGFya2VyKSAxMDAlKTtcbiAgfVxuXG5cblxuICAvLyAtLS0tLS0tLS0tIFVJIC0tLS0tLS0tLS0gLy9cblxuICAtLXJhZGl1czogNHB4O1xuXG4gIC0tbWFpbi1jb250ZW50LWd1dHRlcjogMjRweDsgLy8gbWFyZ2lucyBiZXR3ZWVuIG1haW4gY29udGVudCBhbmQgc2lkZWJhci92aWV3cG9ydFxuICBAaW5jbHVkZSBicmVhayh0KSB7XG4gICAgLS1tYWluLWNvbnRlbnQtZ3V0dGVyOiAzNnB4O1xuICB9XG4gIEBpbmNsdWRlIGJyZWFrKHcpIHtcbiAgICAtLW1haW4tY29udGVudC1ndXR0ZXI6IDQ4cHg7XG4gIH1cblxuICAtLWdyaWQtY29sdW1uczogMWZyO1xuXG59XG5cbi8vID09PT09PT09PT0gREFSSyBUSEVNRSA9PT09PT09PT09IC8vXG5cbmJvZHkuZGFyay10aGVtZSB7XG4gIC0tdGV4dDogaHNsKDAsIDAlLCA5MCUpO1xuICAtLXRleHQtaHNsOiAwLCAwJSwgOTAlO1xuICAtLXRleHQtbXV0ZWQ6IGhzbCgwLCAwJSwgNzAlKTtcbiAgLS10ZXh0LW11dGVkLWhzbDogMCwgMCUsIDcwJTtcbiAgLS10ZXh0LWxpZ2h0OiBoc2woMCwgMCUsIDU1JSk7XG4gIC0tdGV4dC1saWdodC1oc2w6IDAsIDAlLCA1NSU7XG4gIC0tdGV4dC1kYXJrZXI6IGhzbCgwLCAwJSwgMTAwJSk7XG5cbiAgLS1jYXJkOiBoc2woMCwgMCUsIDE4JSk7XG4gIC0tY2FyZC1oc2w6IDAsIDAlLCAxOCU7XG4gIC0tY2FyZC1tdXRlZDogaHNsKDAsIDAlLCAxNSUpO1xuICAtLWNhcmQtbXV0ZWQtaHNsOiAwLCAwJSwgMTUlO1xuICAtLWNhcmQtdHJhbnNwYXJlbnQ6IGhzbGEoMCwgMCUsIDE4JSwgMC45MSk7XG5cbiAgLS1iZzogaHNsKDAsIDAlLCAxMCUpO1xuICAtLWJnLWhzbDogMCwgMCUsIDEwJTtcbiAgLS1iZy1tdXRlZDogaHNsKDAsIDAlLCAyMCUpO1xuICAtLWJnLW11dGVkLWhzbDogMCwgMCUsIDIwJTtcbiAgLS1iZy13aGl0ZTogaHNsKDAsIDAlLCAxNSUpO1xuICAtLWJnLXdoaXRlLWhzbDogMCwgMCUsIDE1JTtcbiAgLS1iZy1hY3RpdmU6IGhzbGEoMCwgMCUsIDEwMCUsIDAuMSk7XG5cbiAgLS1saW5rOiBoc2woMCwgMCUsIDEwMCUpO1xufVxuXG4vLyBUaGVtZSB0cmFuc2l0aW9uIGZvciBzbW9vdGggZGFyayBtb2RlIHN3aXRjaGluZ1xuYm9keSwgLnNpZGViYXItcGFuZWwsIC5ibG9jaywgLmNhcmQsIG5hdiwgaGVhZGVyLCAubWF0LWNhcmQsIC5tYXQtZGlhbG9nLWNvbnRhaW5lciB7XG4gIHRyYW5zaXRpb246IGJhY2tncm91bmQtY29sb3IgMC4zcyBlYXNlLCBjb2xvciAwLjNzIGVhc2UsIGJvcmRlci1jb2xvciAwLjNzIGVhc2U7XG59XG5cblxuLy8gPT09PT09PT09PSBQTEFDRUhPTERFUlMgPT09PT09PT09PSAvL1xuLypcbiAgVXNhZ2U6XG4gIEBleHRlbmQgJWJveC1zaGFkb3c7XG4qL1xuXG4lY2FyZC1oZWFkZXItc2hhZG93IHtcbiAgYm94LXNoYWRvdzogMCAxcHggMXB4IHJnYmEoMCwgMCwgMCwgMC4wNyk7XG59XG5cbiVjYXJkLWZvb3Rlci1zaGFkb3cge1xuICBib3gtc2hhZG93OiAwIC0xcHggMXB4IHJnYmEoMCwgMCwgMCwgMC4wNyk7XG59XG5cbiVib3gtc2hhZG93IHtcbiAgYm94LXNoYWRvdzogMHB4IDRweCA0cHggcmdiYSgwLCAwLCAwLCAwLjAzKTtcbn1cblxuJWJveC1zaGFkb3ctYmlnZ2VyIHtcbiAgYm94LXNoYWRvdzogMHB4IDRweCAzNHB4IHJnYmEoMCwgMCwgMCwgMC4wNCksIDBweCAzcHggNHB4IHJnYmEoMCwgMCwgMCwgMC4xKTtcbn1cblxuJW1vZGFsLXNoYWRvdyB7XG4gIGJveC1zaGFkb3c6IDBweCA0cHggMzRweCByZ2JhKDAsIDAsIDAsIDAuMjQpLCAwcHggM3B4IDRweCByZ2JhKDAsIDAsIDAsIDAuMik7XG59XG5cbiV0Zngge1xuICB0cmFuc2l0aW9uOiBhbGwgMC4xcztcbn1cblxuJXRleHQtZWxsaXBzaXMge1xuICBvdmVyZmxvdzogaGlkZGVuO1xuICB0ZXh0LW92ZXJmbG93OiBlbGxpcHNpcztcbiAgd2hpdGUtc3BhY2U6IG5vd3JhcDtcbn1cblxuLy8gTWl4aW4gZm9yIGNvbW1vbiBmbGV4IHN0eWxlc1xuQG1peGluIGZsZXgtc3BhY2Uge1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWJldHdlZW47XG59XG5cbkBtaXhpbiBmbGV4LWNlbnRlciB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGp1c3RpZnktY29udGVudDogY2VudGVyO1xufVxuXG4vLyBNaXhpbiBmb3IgYnV0dG9uIHN0eWxlc1xuQG1peGluIGJ1dHRvbi1zdHlsZXMoJGJnLWNvbG9yLCAkYm9yZGVyLWNvbG9yKSB7XG4gIHBhZGRpbmc6IHNpemUoMC4yNSkgc2l6ZSgxKTtcbiAgYm94LXNpemluZzogYm9yZGVyLWJveDtcbiAgYmFja2dyb3VuZC1jb2xvcjogJGJnLWNvbG9yO1xuICBjb2xvcjogdmFyKC0tY2FyZCk7XG4gIGJvcmRlci1yYWRpdXM6IHZhcigtLXJhZGl1cyk7XG4gIGJvcmRlci1ib3R0b206IDJweCBzb2xpZCAkYm9yZGVyLWNvbG9yO1xuICB0cmFuc2l0aW9uOiBiYWNrZ3JvdW5kLWNvbG9yIDAuM3M7XG4gIGN1cnNvcjogcG9pbnRlcjtcbn1cblxuLy8gTWl4aW4gZm9yIGljb24gc3R5bGVzXG5AbWl4aW4gaWNvbi1zdHlsZXMge1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgaGVpZ2h0OiBzaXplKDEpO1xuICB3aWR0aDogc2l6ZSgxKTtcbn1cblxuLy8gTWl4aW4gZm9yIGhvdmVyIHN0eWxlc1xuQG1peGluIGhvdmVyLXN0eWxlcygkYmctY29sb3IpIHtcbiAgJjpob3ZlciB7XG4gICAgYm9yZGVyOiAwO1xuICAgIGJhY2tncm91bmQtY29sb3I6ICRiZy1jb2xvcjtcbiAgfVxufVxuXG5AbWl4aW4gZWRpdC1idXR0b257XG4gIGNvbG9yOiB2YXIoLS1odWIpO1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgU3ZnSWNvbntcbiAgICBjdXJzb3I6IHBvaW50ZXI7XG4gICAgaGVpZ2h0OiBzaXplKDEuMjUpO1xuICAgIHdpZHRoOiBzaXplKDEuMjUpO1xuICAgICY6aG92ZXIsICYuLS1hY3RpdmV7XG4gICAgICBjb2xvcjogdmFyKC0taHViLWRhcmtlcik7XG4gICAgfVxuICB9XG59XG4iLCIvKlxuICBPdmVycmlkZSBTQVNTJyBoYW5kbGluZyBvZiBIU0woYSkgY29sb3IgZnVuY3Rpb25zLCBkb24ndCB0b3VjaCBpdCBhbmQgbGV0IENTUyBoYW5kbGUgaXQgaXRzZWxmLlxuICBUaGlzIHdpbGwgZW5hYmxlIHRoZSB0cmljayB3aXRoIHZhcmlhYmxlIGFscGhhIGNoYW5uZWxzIGZvciBDU1MgY29sb3IgdmFyaWFibGVzIChzZWUgYmVsb3cpLlxuKi9cbi8qXG4gIEZ1bmN0aW9uIGZvciBkZWZpbmluZyAobm90IG9ubHkpIHZlcnRpY2FsIHJoeXRobSBieSBtdWx0aXBsaWVzIG9mIDEycHhcbiAgICBFeGFtcGxlczpcbiAgICB3aWR0aDogc2l6ZSgyKTsgKGVxdWFscyB0byBcIndpZHRoOiAyNHB4O1wiKVxuICAgIGxpbmUtaGVpZ2h0OiBzaXplKDMpOyAoZXF1YWxzIHRvIFwibGluZS1oZWlnaHQ6IDM2cHg7XCIpXG4qL1xuLypcbiAgUmVzcG9uc2l2aXR5IG1peGluIGZvciBjdXN0b20gbWluLXdpZHRoIHN0eWxlc1xuICAgIEV4YW1wbGVzOlxuICAgIEBpbmNsdWRlIGJyZWFrLWZyb20oNDUwcHgpIHsgLi4uIH1cbiovXG4vKlxuICBTaGFyZWQgbG9hZGluZyBzaGltbWVyLlxuICBLZWVwIHNpemUvcmFkaXVzL2JhY2tncm91bmQtY29sb3IgaW4gY29tcG9uZW50cyBzbyB0aGV5IGNhbiBvdmVycmlkZSBwZXItdXNlLlxuKi9cbjpyb290IHtcbiAgLypcbiAgICBVc2FnZTpcbiAgICAtIHJlZ3VsYXIgY29sb3JzOiBcImNvbG9yOiB2YXIoLS1odWIpO1wiXG4gICAgLSB0cmFuc3BhcmVudCBjb2xvcnM6IFwiY29sb3I6IGhzbGEodmFyKC0taHViLWhzbCksIDAuMyk7XCIgKG1pbmQgdGhlIFwiLWhzbFwiIHN1ZmZpeCBpbiB2YXJpYWJsZSlcbiAgKi9cbiAgLS1odWI6ICM4NDU2OWY7XG4gIC0taHViLWhzbDogMjc4LCAzMCUsIDQ4JTtcbiAgLS1odWItZGFya2VyOiBoc2woMjc4LCAzNCUsIDMxJSk7XG4gIC0taHViLWRhcmtlci1oc2w6IDI3OCwgMzQlLCAzMSU7XG4gIC0taHViLXRyYW5zcGFyZW50OiBoc2xhKDI3OCwgMzAlLCA0OCUsIDAuNSk7XG4gIC0tb3NzOiBoc2woMiwgNDglLCAzOSUpO1xuICAtLW9zcy1oc2w6IDIsIDQ4JSwgMzklO1xuICAtLW9zcy1kYXJrZXI6IGhzbCgyLCA1MiUsIDI1JSk7XG4gIC0tb3NzLWRhcmtlci1oc2w6IDIsIDUyJSwgMjUlO1xuICAtLWVudGVycHJpc2U6IGhzbCgxNjIsIDI0JSwgMzglKTtcbiAgLS1lbnRlcnByaXNlLWhzbDogMTYyLCAyNCUsIDM4JTtcbiAgLS1lbnRlcnByaXNlLWRhcmtlcjogaHNsKDE2MiwgMjYlLCAyNiUpO1xuICAtLWVudGVycHJpc2UtZGFya2VyLWhzbDogMTYyLCAyNiUsIDI2JTtcbiAgLS12YXVsdDogaHNsKDIyOSwgMjUlLCA0NSUpO1xuICAtLXZhdWx0LWhzbDogMjI5LCAyNSUsIDQ1JTtcbiAgLS12YXVsdC1kYXJrZXI6IGhzbCgyMzAsIDI4JSwgMzElKTtcbiAgLS12YXVsdC1kYXJrZXItaHNsOiAyMzAsIDI4JSwgMzElO1xuICAtLXNlY29uZGFyeTogaHNsKDAsIDMlLCA0MSUpO1xuICAtLXNlY29uZGFyeS1oc2w6IDAsIDMlLCA0MSU7XG4gIC0tc2Vjb25kYXJ5LWRhcmtlcjogaHNsKDAsIDMlLCA0OCUpO1xuICAtLXNlY29uZGFyeS1kYXJrZXItaHNsOiAwLCAzJSwgNDglO1xuICAtLXRleHQ6IGhzbCgwLCAzJSwgMTUlKTtcbiAgLS10ZXh0LWhzbDogMCwgMyUsIDE1JTtcbiAgLS10ZXh0LW11dGVkOiBoc2woMCwgMyUsIDQxJSk7XG4gIC0tdGV4dC1tdXRlZC1oc2w6IDAsIDMlLCA0MSU7XG4gIC0tdGV4dC1saWdodDogaHNsKDAsIDUlLCA2MyUpO1xuICAtLXRleHQtbGlnaHQtaHNsOiAwLCA1JSwgNjMlO1xuICAtLXRleHQtZGFya2VyOiBoc2woMCwgMyUsIDAlKTtcbiAgLS1jYXJkOiBoc2woMCwgMCUsIDEwMCUpO1xuICAtLWNhcmQtaHNsOiAwLCAwJSwgMTAwJTtcbiAgLS1jYXJkLW11dGVkOiBoc2woMCwgMCUsIDk4JSk7XG4gIC0tY2FyZC1tdXRlZC1oc2w6IDAsIDAlLCA5OCU7XG4gIC0tY2FyZC10cmFuc3BhcmVudDogaHNsYSgwLCAwJSwgMTAwJSwgMC45MSk7XG4gIC0taW5mbzogaHNsKDIwNSwgNzQlLCA1MyUpO1xuICAtLWluZm8taHNsOiAyMDUsIDc0JSwgNTMlO1xuICAtLWluZm8tZGFya2VyOiBoc2woMjA1LCA3MSUsIDQxJSk7XG4gIC0taW5mby1kYXJrZXItaHNsOiAyMDUsIDcxJSwgNDElO1xuICAtLXN1Y2Nlc3M6IGhzbCgxMzEsIDMxJSwgNTIlKTtcbiAgLS1zdWNjZXNzLWxpZ2h0OiBoc2woMTMxLCAxMDAlLCA5MCUpO1xuICAtLXN1Y2Nlc3MtaHNsOiAxMzEsIDMxJSwgNTIlO1xuICAtLXN1Y2Nlc3MtZGFya2VyOiBoc2woMTMwLCAzNSUsIDM5JSk7XG4gIC0tc3VjY2Vzcy1kYXJrZXItaHNsOiAxMzAsIDM1JSwgMzklO1xuICAtLXdhcm5pbmc6IGhzbCg0NywgODYlLCA0NyUpO1xuICAtLXdhcm5pbmctaHNsOiA0NywgODYlLCA0NyU7XG4gIC0tYWxlcnQ6IGhzbCgyLCA1OCUsIDQ4JSk7XG4gIC0tYWxlcnQtZGFya2VyOiBoc2woMiwgNjMlLCAzNiUpO1xuICAtLWFsZXJ0LWRhcmtlci1oc2w6IDIsIDYzJSwgMzYlO1xuICAtLWFsZXJ0LWhzbDogMiwgNTglLCA0OCU7XG4gIC0tZ29sZDogaHNsKDUxLCAxMDAlLCA0OCUpO1xuICAtLWdvbGQtZGFya2VyOiBoc2woNTEsIDEwMCUsIDM2JSk7XG4gIC0tZ29sZC1kYXJrZXItaHNsOiA1MSwgMTAwJSwgMzYlO1xuICAtLWdvbGQtaHNsOiA1MSwgMTAwJSwgNDglO1xuICAtLWJnOiBoc2woMCwgNSUsIDkzJSk7XG4gIC0tYmctaHNsOiAwLCA1JSwgOTMlO1xuICAtLWJnLW11dGVkOiBoc2woMCwgNCUsIDg5JSk7XG4gIC0tYmctbXV0ZWQtaHNsOiAwLCA0JSwgODklO1xuICAtLWJnLXdoaXRlOiBoc2woMCwgMCUsIDEwMCUpO1xuICAtLWJnLXdoaXRlLWhzbDogMCwgMCUsIDEwMCU7XG4gIC0tYmctYWN0aXZlOiBoc2xhKDAsIDAlLCAwJSwgMC4xKTtcbiAgLS11cHBlci1ncmFkaWVudDogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCAjYjI1NWI0IDU4LjMzJSwgdmFyKC0tb3NzKSAxMDAlKTtcbiAgLS11cHBlci1ncmFkaWVudC1tb2JpbGU6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgI2IyNTViNCAxMDAlKTtcbiAgLS1ib3JkZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgaHNsYSgyNzgsIDMwJSwgNDglLCAxKSAwJSwgcmdiKDI0MSwgNDgsIDQxKSAxMDAlKTtcbiAgLS1kZXZpY2UtYWN0aXZlOiBoc2xhKDEzMSwgMzElLCA1MiUsIDEpO1xuICAtLWRldmljZS1pbmFjdGl2ZTogaHNsYSgwLCAzJSwgNDElLCAxKTtcbiAgLS1kZXZpY2UtaWRsZTogaHNsYSg0NywgODYlLCA0NyUsIDEpO1xuICAtLWRldmljZS1tb3Rpb246IGhzbGEoMiwgNTglLCA0OCUsIDEpO1xuICAtLW1hcmtlcjogaHNsYSg0NywgODYlLCA0NyUsIDEpO1xuICAtLWxpbms6IHZhcigtLWh1Yik7XG4gIC0tbWVkaWEtY29udHJvbHM6IGhzbGEoMCwgMCUsIDEwMCUsIDEpO1xuICAtLW1lZGlhLWNvbnRyb2xzLWJnOiBoc2xhKDAsIDAlLCAwJSwgMSk7XG4gIC0tbWVkaWEtY29udHJvbHMtYmctbGlnaHQ6IGhzbGEoMCwgMCUsIDAlLCAwLjcpO1xuICAtLW1lZGlhLWJhci1wcm9ncmVzczogaHNsYSgwLCAwJSwgMTAwJSwgMC41KTtcbiAgLS1tZWRpYS1iYXItaG92ZXI6IGhzbGEoMCwgMCUsIDEwMCUsIDAuOCk7XG4gIC0tbWVkaWEtYmFyLWRldGVjdGlvbjogaHNsYSgyNzgsIDMwJSwgNDglLCAxKTtcbiAgLS1tZWRpYS1iYXItZGV0ZWN0aW9uLWhpZ2hsaWdodDogaHNsYSg0NywgODYlLCA0NyUsIDEpO1xuICAtLXJhZGl1czogNHB4O1xuICAtLW1haW4tY29udGVudC1ndXR0ZXI6IDI0cHg7XG4gIC0tZ3JpZC1jb2x1bW5zOiAxZnI7XG59XG46cm9vdCAuZ2FtZTJyZWVsIHtcbiAgLS1odWI6IGhzbCg0OSAxMDAlIDUwJSk7XG4gIC0taHViLWhzbDogNDkgMTAwJSA1MCU7XG4gIC0taHViLWRhcmtlcjogaHNsKDQ5LCAxMDAlLCA0MCUpO1xuICAtLWh1Yi1kYXJrZXItaHNsOiA0OSwgMTAwJSwgNDAlO1xuICAtLW9zczogaHNsKDIsIDQ4JSwgMzklKTtcbiAgLS1vc3MtaHNsOiAyLCA0OCUsIDM5JTtcbiAgLS1vc3MtZGFya2VyOiBoc2woMiwgNTIlLCAyNSUpO1xuICAtLW9zcy1kYXJrZXItaHNsOiAyLCA1MiUsIDI1JTtcbiAgLS11cHBlci1ncmFkaWVudDogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCB2YXIoLS1odWItZGFya2VyKSAxMDAlKTtcbiAgLS11cHBlci1ncmFkaWVudC1tb2JpbGU6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG59XG46cm9vdCAud2RjIHtcbiAgLS1odWI6IGhzbCgwIDAlIDUwJSk7XG4gIC0taHViLWhzbDogMCAwJSA1MCU7XG4gIC0taHViLWRhcmtlcjogaHNsKDAsIDAlLCAwJSk7XG4gIC0taHViLWRhcmtlci1oc2w6IDAsIDAlLCAwJTtcbiAgLS1vc3M6IGhzbCgyLCA0OCUsIDM5JSk7XG4gIC0tb3NzLWhzbDogMiwgNDglLCAzOSU7XG4gIC0tb3NzLWRhcmtlcjogaHNsKDIsIDUyJSwgMjUlKTtcbiAgLS1vc3MtZGFya2VyLWhzbDogMiwgNTIlLCAyNSU7XG4gIC0tdXBwZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG4gIC0tdXBwZXItZ3JhZGllbnQtbW9iaWxlOiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsIHZhcigtLWh1Yi1kYXJrZXIpIDEwMCUpO1xufVxuQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiA3NjlweCkge1xuICA6cm9vdCB7XG4gICAgLS1tYWluLWNvbnRlbnQtZ3V0dGVyOiAzNnB4O1xuICB9XG59XG5AbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6IDEyMTZweCkge1xuICA6cm9vdCB7XG4gICAgLS1tYWluLWNvbnRlbnQtZ3V0dGVyOiA0OHB4O1xuICB9XG59XG5cbmJvZHkuZGFyay10aGVtZSB7XG4gIC0tdGV4dDogaHNsKDAsIDAlLCA5MCUpO1xuICAtLXRleHQtaHNsOiAwLCAwJSwgOTAlO1xuICAtLXRleHQtbXV0ZWQ6IGhzbCgwLCAwJSwgNzAlKTtcbiAgLS10ZXh0LW11dGVkLWhzbDogMCwgMCUsIDcwJTtcbiAgLS10ZXh0LWxpZ2h0OiBoc2woMCwgMCUsIDU1JSk7XG4gIC0tdGV4dC1saWdodC1oc2w6IDAsIDAlLCA1NSU7XG4gIC0tdGV4dC1kYXJrZXI6IGhzbCgwLCAwJSwgMTAwJSk7XG4gIC0tY2FyZDogaHNsKDAsIDAlLCAxOCUpO1xuICAtLWNhcmQtaHNsOiAwLCAwJSwgMTglO1xuICAtLWNhcmQtbXV0ZWQ6IGhzbCgwLCAwJSwgMTUlKTtcbiAgLS1jYXJkLW11dGVkLWhzbDogMCwgMCUsIDE1JTtcbiAgLS1jYXJkLXRyYW5zcGFyZW50OiBoc2xhKDAsIDAlLCAxOCUsIDAuOTEpO1xuICAtLWJnOiBoc2woMCwgMCUsIDEwJSk7XG4gIC0tYmctaHNsOiAwLCAwJSwgMTAlO1xuICAtLWJnLW11dGVkOiBoc2woMCwgMCUsIDIwJSk7XG4gIC0tYmctbXV0ZWQtaHNsOiAwLCAwJSwgMjAlO1xuICAtLWJnLXdoaXRlOiBoc2woMCwgMCUsIDE1JSk7XG4gIC0tYmctd2hpdGUtaHNsOiAwLCAwJSwgMTUlO1xuICAtLWJnLWFjdGl2ZTogaHNsYSgwLCAwJSwgMTAwJSwgMC4xKTtcbiAgLS1saW5rOiBoc2woMCwgMCUsIDEwMCUpO1xufVxuXG5ib2R5LCAuc2lkZWJhci1wYW5lbCwgLmJsb2NrLCAuY2FyZCwgbmF2LCBoZWFkZXIsIC5tYXQtY2FyZCwgLm1hdC1kaWFsb2ctY29udGFpbmVyIHtcbiAgdHJhbnNpdGlvbjogYmFja2dyb3VuZC1jb2xvciAwLjNzIGVhc2UsIGNvbG9yIDAuM3MgZWFzZSwgYm9yZGVyLWNvbG9yIDAuM3MgZWFzZTtcbn1cblxuLypcbiAgVXNhZ2U6XG4gIEBleHRlbmQgJWJveC1zaGFkb3c7XG4qLyJdfQ== */");

/***/ }),

/***/ "./src/app/home/channels/blocks/pushover/pushover.component.ts":
/*!*********************************************************************!*\
  !*** ./src/app/home/channels/blocks/pushover/pushover.component.ts ***!
  \*********************************************************************/
/*! exports provided: PushoverComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "PushoverComponent", function() { return PushoverComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/forms */ "./node_modules/@angular/forms/fesm5/forms.js");
/* harmony import */ var _ngrx_store__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @ngrx/store */ "./node_modules/@ngrx/store/fesm5/store.js");
/* harmony import */ var _angular_material_dialog__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/material/dialog */ "./node_modules/@angular/material/esm5/dialog.es5.js");
/* harmony import */ var _store__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../store */ "./src/app/home/channels/store/index.ts");
/* harmony import */ var _store_actions__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../store/actions */ "./src/app/home/channels/store/actions.ts");







var PushoverComponent = /** @class */ (function () {
    function PushoverComponent(store, dialog, fb) {
        this.store = store;
        this.dialog = dialog;
        this.fb = fb;
        this.showInfo = true;
        this.showSettings = false;
        this.pushoverChannel$ = this.store.select(_store__WEBPACK_IMPORTED_MODULE_5__["getPushoverChannel"]);
    }
    PushoverComponent.prototype.ngOnInit = function () {
        var _this = this;
        this.pushoverForm = new _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormGroup"]({
            apikey: new _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormControl"]('', [_angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].required]),
            sendto: new _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormControl"]('', [_angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].required])
        });
        this.pushoverChannelSubscription = this.pushoverChannel$.subscribe(function (pushover) {
            _this.pushoverChannel = Object.assign({}, pushover);
            _this.pushoverIsValid = _this.pushoverChannel.valid;
            _this.pushoverForm.get('apikey').setValue(_this.pushoverChannel.apikey);
            _this.pushoverForm.get('sendto').setValue(_this.pushoverChannel.sendto);
        });
        this.toggleEnable = this.toggleEnable.bind(this);
    };
    PushoverComponent.prototype.test = function () {
        this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_6__["TestChannel"]("pushover"));
        return false;
    };
    PushoverComponent.prototype.openSettings = function () {
        this.showSettings = true;
    };
    PushoverComponent.prototype.closeSettings = function () {
        this.showSettings = false;
    };
    PushoverComponent.prototype.openHelp = function () {
        this.requestInformation("pushover");
        /*let dialogRef = this.dialog.open(HelpComponent, {
          width: '80vw',
          height: 'auto',
          data: {
            videoId: '280796988'
          }
        });*/
    };
    PushoverComponent.prototype.updatePushover = function () {
        if (this.pushoverForm.valid) {
            if (!this.isDemo) {
                this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_6__["UpdateChannel"]({
                    channel: 'pushover',
                    payload: {
                        apikey: this.pushoverForm.get('apikey').value,
                        sendto: this.pushoverForm.get('sendto').value,
                        valid: true
                    }
                }));
            }
            this.showSettings = false;
        }
    };
    PushoverComponent.prototype.toggleEnable = function (status) {
        if (!this.isDemo) {
            this.pushoverChannel.enabled = status;
            this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_6__["UpdateChannel"]({
                channel: 'pushover',
                payload: {
                    enabled: this.pushoverChannel.enabled
                }
            }));
        }
    };
    PushoverComponent.prototype.ngOnDestroy = function () {
        this.pushoverChannelSubscription.unsubscribe();
    };
    PushoverComponent.ctorParameters = function () { return [
        { type: _ngrx_store__WEBPACK_IMPORTED_MODULE_3__["Store"] },
        { type: _angular_material_dialog__WEBPACK_IMPORTED_MODULE_4__["MatDialog"] },
        { type: _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormBuilder"] }
    ]; };
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])(),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", Object)
    ], PushoverComponent.prototype, "isDemo", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])(),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", Object)
    ], PushoverComponent.prototype, "requestInformation", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])(),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", Boolean)
    ], PushoverComponent.prototype, "showInfo", void 0);
    PushoverComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
            selector: 'Pushover',
            template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! raw-loader!./pushover.component.html */ "./node_modules/raw-loader/dist/cjs.js!./src/app/home/channels/blocks/pushover/pushover.component.html")).default,
            styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! ./pushover.component.scss */ "./src/app/home/channels/blocks/pushover/pushover.component.scss")).default]
        }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:paramtypes", [_ngrx_store__WEBPACK_IMPORTED_MODULE_3__["Store"],
            _angular_material_dialog__WEBPACK_IMPORTED_MODULE_4__["MatDialog"],
            _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormBuilder"]])
    ], PushoverComponent);
    return PushoverComponent;
}());



/***/ }),

/***/ "./src/app/home/channels/blocks/slack/slack.component.scss":
/*!*****************************************************************!*\
  !*** ./src/app/home/channels/blocks/slack/slack.component.scss ***!
  \*****************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJzcmMvYXBwL2hvbWUvY2hhbm5lbHMvYmxvY2tzL3NsYWNrL3NsYWNrLmNvbXBvbmVudC5zY3NzIn0= */");

/***/ }),

/***/ "./src/app/home/channels/blocks/slack/slack.component.ts":
/*!***************************************************************!*\
  !*** ./src/app/home/channels/blocks/slack/slack.component.ts ***!
  \***************************************************************/
/*! exports provided: SlackComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "SlackComponent", function() { return SlackComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/forms */ "./node_modules/@angular/forms/fesm5/forms.js");
/* harmony import */ var _ngrx_store__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @ngrx/store */ "./node_modules/@ngrx/store/fesm5/store.js");
/* harmony import */ var _angular_material_dialog__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/material/dialog */ "./node_modules/@angular/material/esm5/dialog.es5.js");
/* harmony import */ var _help_help_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../help/help.component */ "./src/app/home/channels/blocks/help/help.component.ts");
/* harmony import */ var _store__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../store */ "./src/app/home/channels/store/index.ts");
/* harmony import */ var _store_actions__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../store/actions */ "./src/app/home/channels/store/actions.ts");








var SlackComponent = /** @class */ (function () {
    function SlackComponent(store, dialog, fb) {
        this.store = store;
        this.dialog = dialog;
        this.fb = fb;
        this.showInfo = true;
        this.showSettings = false;
        this.slackChannel$ = this.store.select(_store__WEBPACK_IMPORTED_MODULE_6__["getSlackChannel"]);
    }
    SlackComponent.prototype.ngOnInit = function () {
        var _this = this;
        this.slackForm = new _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormGroup"]({
            hook: new _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormControl"]('', [_angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].required]),
            username: new _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormControl"]('', [_angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].required])
        });
        this.slackChannelSubscription = this.slackChannel$.subscribe(function (channel) {
            _this.slackChannel = Object.assign({}, channel);
            _this.slackIsValid = _this.slackChannel.valid;
            _this.slackForm.get('hook').setValue(_this.slackChannel.hook);
            _this.slackForm.get('username').setValue(_this.slackChannel.username);
        });
        this.toggleEnable = this.toggleEnable.bind(this);
    };
    SlackComponent.prototype.test = function () {
        this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_7__["TestChannel"]("slack"));
        return false;
    };
    SlackComponent.prototype.openHelp = function () {
        this.requestInformation("slack");
        var dialogRef = this.dialog.open(_help_help_component__WEBPACK_IMPORTED_MODULE_5__["HelpComponent"], {
            width: '80vw',
            height: 'auto',
            data: {
                videoId: '280996794'
            }
        });
    };
    SlackComponent.prototype.openSettings = function () {
        this.showSettings = true;
    };
    SlackComponent.prototype.closeSettings = function () {
        this.showSettings = false;
    };
    SlackComponent.prototype.updateSlack = function () {
        if (this.slackForm.valid) {
            if (!this.isDemo) {
                this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_7__["UpdateChannel"]({
                    channel: 'slack',
                    payload: {
                        hook: this.slackForm.get('hook').value,
                        username: this.slackForm.get('username').value,
                        valid: true
                    }
                }));
            }
            this.showSettings = false;
        }
    };
    SlackComponent.prototype.toggleEnable = function (status) {
        if (!this.isDemo) {
            this.slackChannel.enabled = status;
            this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_7__["UpdateChannel"]({
                channel: 'slack',
                payload: {
                    enabled: this.slackChannel.enabled
                }
            }));
        }
    };
    SlackComponent.prototype.ngOnDestroy = function () {
        this.slackChannelSubscription.unsubscribe();
    };
    SlackComponent.ctorParameters = function () { return [
        { type: _ngrx_store__WEBPACK_IMPORTED_MODULE_3__["Store"] },
        { type: _angular_material_dialog__WEBPACK_IMPORTED_MODULE_4__["MatDialog"] },
        { type: _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormBuilder"] }
    ]; };
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])(),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", Object)
    ], SlackComponent.prototype, "isDemo", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])(),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", Object)
    ], SlackComponent.prototype, "requestInformation", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])(),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", Boolean)
    ], SlackComponent.prototype, "showInfo", void 0);
    SlackComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
            selector: 'Slack',
            template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! raw-loader!./slack.component.html */ "./node_modules/raw-loader/dist/cjs.js!./src/app/home/channels/blocks/slack/slack.component.html")).default,
            styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! ./slack.component.scss */ "./src/app/home/channels/blocks/slack/slack.component.scss")).default]
        }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:paramtypes", [_ngrx_store__WEBPACK_IMPORTED_MODULE_3__["Store"],
            _angular_material_dialog__WEBPACK_IMPORTED_MODULE_4__["MatDialog"],
            _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormBuilder"]])
    ], SlackComponent);
    return SlackComponent;
}());



/***/ }),

/***/ "./src/app/home/channels/blocks/sms/sms.component.scss":
/*!*************************************************************!*\
  !*** ./src/app/home/channels/blocks/sms/sms.component.scss ***!
  \*************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("/*\n  Override SASS' handling of HSL(a) color functions, don't touch it and let CSS handle it itself.\n  This will enable the trick with variable alpha channels for CSS color variables (see below).\n*/\n/*\n  Function for defining (not only) vertical rhythm by multiplies of 12px\n    Examples:\n    width: size(2); (equals to \"width: 24px;\")\n    line-height: size(3); (equals to \"line-height: 36px;\")\n*/\n/*\n  Responsivity mixin for custom min-width styles\n    Examples:\n    @include break-from(450px) { ... }\n*/\n/*\n  Shared loading shimmer.\n  Keep size/radius/background-color in components so they can override per-use.\n*/\n:root {\n  /*\n    Usage:\n    - regular colors: \"color: var(--hub);\"\n    - transparent colors: \"color: hsla(var(--hub-hsl), 0.3);\" (mind the \"-hsl\" suffix in variable)\n  */\n  --hub: #84569f;\n  --hub-hsl: 278, 30%, 48%;\n  --hub-darker: hsl(278, 34%, 31%);\n  --hub-darker-hsl: 278, 34%, 31%;\n  --hub-transparent: hsla(278, 30%, 48%, 0.5);\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --enterprise: hsl(162, 24%, 38%);\n  --enterprise-hsl: 162, 24%, 38%;\n  --enterprise-darker: hsl(162, 26%, 26%);\n  --enterprise-darker-hsl: 162, 26%, 26%;\n  --vault: hsl(229, 25%, 45%);\n  --vault-hsl: 229, 25%, 45%;\n  --vault-darker: hsl(230, 28%, 31%);\n  --vault-darker-hsl: 230, 28%, 31%;\n  --secondary: hsl(0, 3%, 41%);\n  --secondary-hsl: 0, 3%, 41%;\n  --secondary-darker: hsl(0, 3%, 48%);\n  --secondary-darker-hsl: 0, 3%, 48%;\n  --text: hsl(0, 3%, 15%);\n  --text-hsl: 0, 3%, 15%;\n  --text-muted: hsl(0, 3%, 41%);\n  --text-muted-hsl: 0, 3%, 41%;\n  --text-light: hsl(0, 5%, 63%);\n  --text-light-hsl: 0, 5%, 63%;\n  --text-darker: hsl(0, 3%, 0%);\n  --card: hsl(0, 0%, 100%);\n  --card-hsl: 0, 0%, 100%;\n  --card-muted: hsl(0, 0%, 98%);\n  --card-muted-hsl: 0, 0%, 98%;\n  --card-transparent: hsla(0, 0%, 100%, 0.91);\n  --info: hsl(205, 74%, 53%);\n  --info-hsl: 205, 74%, 53%;\n  --info-darker: hsl(205, 71%, 41%);\n  --info-darker-hsl: 205, 71%, 41%;\n  --success: hsl(131, 31%, 52%);\n  --success-light: hsl(131, 100%, 90%);\n  --success-hsl: 131, 31%, 52%;\n  --success-darker: hsl(130, 35%, 39%);\n  --success-darker-hsl: 130, 35%, 39%;\n  --warning: hsl(47, 86%, 47%);\n  --warning-hsl: 47, 86%, 47%;\n  --alert: hsl(2, 58%, 48%);\n  --alert-darker: hsl(2, 63%, 36%);\n  --alert-darker-hsl: 2, 63%, 36%;\n  --alert-hsl: 2, 58%, 48%;\n  --gold: hsl(51, 100%, 48%);\n  --gold-darker: hsl(51, 100%, 36%);\n  --gold-darker-hsl: 51, 100%, 36%;\n  --gold-hsl: 51, 100%, 48%;\n  --bg: hsl(0, 5%, 93%);\n  --bg-hsl: 0, 5%, 93%;\n  --bg-muted: hsl(0, 4%, 89%);\n  --bg-muted-hsl: 0, 4%, 89%;\n  --bg-white: hsl(0, 0%, 100%);\n  --bg-white-hsl: 0, 0%, 100%;\n  --bg-active: hsla(0, 0%, 0%, 0.1);\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, #b255b4 58.33%, var(--oss) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, #b255b4 100%);\n  --border-gradient: linear-gradient(90deg, hsla(278, 30%, 48%, 1) 0%, rgb(241, 48, 41) 100%);\n  --device-active: hsla(131, 31%, 52%, 1);\n  --device-inactive: hsla(0, 3%, 41%, 1);\n  --device-idle: hsla(47, 86%, 47%, 1);\n  --device-motion: hsla(2, 58%, 48%, 1);\n  --marker: hsla(47, 86%, 47%, 1);\n  --link: var(--hub);\n  --media-controls: hsla(0, 0%, 100%, 1);\n  --media-controls-bg: hsla(0, 0%, 0%, 1);\n  --media-controls-bg-light: hsla(0, 0%, 0%, 0.7);\n  --media-bar-progress: hsla(0, 0%, 100%, 0.5);\n  --media-bar-hover: hsla(0, 0%, 100%, 0.8);\n  --media-bar-detection: hsla(278, 30%, 48%, 1);\n  --media-bar-detection-highlight: hsla(47, 86%, 47%, 1);\n  --radius: 4px;\n  --main-content-gutter: 24px;\n  --grid-columns: 1fr;\n}\n:root .game2reel {\n  --hub: hsl(49 100% 50%);\n  --hub-hsl: 49 100% 50%;\n  --hub-darker: hsl(49, 100%, 40%);\n  --hub-darker-hsl: 49, 100%, 40%;\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n}\n:root .wdc {\n  --hub: hsl(0 0% 50%);\n  --hub-hsl: 0 0% 50%;\n  --hub-darker: hsl(0, 0%, 0%);\n  --hub-darker-hsl: 0, 0%, 0%;\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n}\n@media only screen and (min-width: 769px) {\n  :root {\n    --main-content-gutter: 36px;\n  }\n}\n@media only screen and (min-width: 1216px) {\n  :root {\n    --main-content-gutter: 48px;\n  }\n}\nbody.dark-theme {\n  --text: hsl(0, 0%, 90%);\n  --text-hsl: 0, 0%, 90%;\n  --text-muted: hsl(0, 0%, 70%);\n  --text-muted-hsl: 0, 0%, 70%;\n  --text-light: hsl(0, 0%, 55%);\n  --text-light-hsl: 0, 0%, 55%;\n  --text-darker: hsl(0, 0%, 100%);\n  --card: hsl(0, 0%, 18%);\n  --card-hsl: 0, 0%, 18%;\n  --card-muted: hsl(0, 0%, 15%);\n  --card-muted-hsl: 0, 0%, 15%;\n  --card-transparent: hsla(0, 0%, 18%, 0.91);\n  --bg: hsl(0, 0%, 10%);\n  --bg-hsl: 0, 0%, 10%;\n  --bg-muted: hsl(0, 0%, 20%);\n  --bg-muted-hsl: 0, 0%, 20%;\n  --bg-white: hsl(0, 0%, 15%);\n  --bg-white-hsl: 0, 0%, 15%;\n  --bg-active: hsla(0, 0%, 100%, 0.1);\n  --link: hsl(0, 0%, 100%);\n}\nbody, .sidebar-panel, .block, .card, nav, header, .mat-card, .mat-dialog-container {\n  transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease;\n}\n/*\n  Usage:\n  @extend %box-shadow;\n*/\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi9hcHAva2VyYmVyb3Mubmcvc3JjL3Njc3MvX2FwcC52YXJpYWJsZXMuc2NzcyIsInNyYy9hcHAvaG9tZS9jaGFubmVscy9ibG9ja3Mvc21zL3Ntcy5jb21wb25lbnQuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFHQTs7O0NBQUE7QUFNQTs7Ozs7Q0FBQTtBQTZDQTs7OztDQUFBO0FBU0E7OztDQUFBO0FBMkJBO0VBR0U7Ozs7R0FBQTtFQU9BLGNBQUE7RUFDQSx3QkFBQTtFQUNBLGdDQUFBO0VBQ0EsK0JBQUE7RUFDQSwyQ0FBQTtFQUNBLHVCQUFBO0VBQ0Esc0JBQUE7RUFDQSw4QkFBQTtFQUNBLDZCQUFBO0VBRUEsZ0NBQUE7RUFDQSwrQkFBQTtFQUNBLHVDQUFBO0VBQ0Esc0NBQUE7RUFDQSwyQkFBQTtFQUNBLDBCQUFBO0VBQ0Esa0NBQUE7RUFDQSxpQ0FBQTtFQUVBLDRCQUFBO0VBQ0EsMkJBQUE7RUFDQSxtQ0FBQTtFQUNBLGtDQUFBO0VBRUEsdUJBQUE7RUFDQSxzQkFBQTtFQUNBLDZCQUFBO0VBQ0EsNEJBQUE7RUFDQSw2QkFBQTtFQUNBLDRCQUFBO0VBQ0EsNkJBQUE7RUFFQSx3QkFBQTtFQUNBLHVCQUFBO0VBQ0EsNkJBQUE7RUFDQSw0QkFBQTtFQUNBLDJDQUFBO0VBRUEsMEJBQUE7RUFDQSx5QkFBQTtFQUNBLGlDQUFBO0VBQ0EsZ0NBQUE7RUFDQSw2QkFBQTtFQUNBLG9DQUFBO0VBQ0EsNEJBQUE7RUFDQSxvQ0FBQTtFQUNBLG1DQUFBO0VBQ0EsNEJBQUE7RUFDQSwyQkFBQTtFQUNBLHlCQUFBO0VBQ0EsZ0NBQUE7RUFDQSwrQkFBQTtFQUNBLHdCQUFBO0VBQ0EsMEJBQUE7RUFDQSxpQ0FBQTtFQUNBLGdDQUFBO0VBQ0EseUJBQUE7RUFFQSxxQkFBQTtFQUNBLG9CQUFBO0VBQ0EsMkJBQUE7RUFDQSwwQkFBQTtFQUNBLDRCQUFBO0VBQ0EsMkJBQUE7RUFDQSxpQ0FBQTtFQUVBLHdGQUFBO0VBQ0EsNEVBQUE7RUFFQSwyRkFBQTtFQUVBLHVDQUFBO0VBQ0Esc0NBQUE7RUFDQSxvQ0FBQTtFQUNBLHFDQUFBO0VBRUEsK0JBQUE7RUFFQSxrQkFBQTtFQUVBLHNDQUFBO0VBQ0EsdUNBQUE7RUFDQSwrQ0FBQTtFQUNBLDRDQUFBO0VBQ0EseUNBQUE7RUFDQSw2Q0FBQTtFQUNBLHNEQUFBO0VBbUNBLGFBQUE7RUFFQSwyQkFBQTtFQVFBLG1CQUFBO0FDaElGO0FEc0ZFO0VBQ0UsdUJBQUE7RUFDQSxzQkFBQTtFQUNBLGdDQUFBO0VBQ0EsK0JBQUE7RUFDQSx1QkFBQTtFQUNBLHNCQUFBO0VBQ0EsOEJBQUE7RUFDQSw2QkFBQTtFQUVBLCtFQUFBO0VBQ0Esc0ZBQUE7QUNyRko7QUR3RkU7RUFDRSxvQkFBQTtFQUNBLG1CQUFBO0VBQ0EsNEJBQUE7RUFDQSwyQkFBQTtFQUNBLHVCQUFBO0VBQ0Esc0JBQUE7RUFDQSw4QkFBQTtFQUNBLDZCQUFBO0VBRUEsK0VBQUE7RUFDQSxzRkFBQTtBQ3ZGSjtBRDVGSTtFQXVESjtJQXVJSSwyQkFBQTtFQzlGRjtBQUNGO0FEM0ZJO0VBaURKO0lBMElJLDJCQUFBO0VDNUZGO0FBQ0Y7QURvR0E7RUFDRSx1QkFBQTtFQUNBLHNCQUFBO0VBQ0EsNkJBQUE7RUFDQSw0QkFBQTtFQUNBLDZCQUFBO0VBQ0EsNEJBQUE7RUFDQSwrQkFBQTtFQUVBLHVCQUFBO0VBQ0Esc0JBQUE7RUFDQSw2QkFBQTtFQUNBLDRCQUFBO0VBQ0EsMENBQUE7RUFFQSxxQkFBQTtFQUNBLG9CQUFBO0VBQ0EsMkJBQUE7RUFDQSwwQkFBQTtFQUNBLDJCQUFBO0VBQ0EsMEJBQUE7RUFDQSxtQ0FBQTtFQUVBLHdCQUFBO0FDcEdGO0FEd0dBO0VBQ0UsK0VBQUE7QUNyR0Y7QUQwR0E7OztDQUFBIiwiZmlsZSI6InNyYy9hcHAvaG9tZS9jaGFubmVscy9ibG9ja3Mvc21zL3Ntcy5jb21wb25lbnQuc2NzcyIsInNvdXJjZXNDb250ZW50IjpbIlxuLy8gPT09PT09PT09PSBGVU5DVElPTlMgJiBNSVhJTlMgPT09PT09PT09PSAvL1xuXG4vKlxuICBPdmVycmlkZSBTQVNTJyBoYW5kbGluZyBvZiBIU0woYSkgY29sb3IgZnVuY3Rpb25zLCBkb24ndCB0b3VjaCBpdCBhbmQgbGV0IENTUyBoYW5kbGUgaXQgaXRzZWxmLlxuICBUaGlzIHdpbGwgZW5hYmxlIHRoZSB0cmljayB3aXRoIHZhcmlhYmxlIGFscGhhIGNoYW5uZWxzIGZvciBDU1MgY29sb3IgdmFyaWFibGVzIChzZWUgYmVsb3cpLlxuKi9cbkBmdW5jdGlvbiBoc2xhKCRhcmdzLi4uKSB7IEByZXR1cm4gI3snaHNsYSgjeyRhcmdzfSknfTsgfVxuXG4vKlxuICBGdW5jdGlvbiBmb3IgZGVmaW5pbmcgKG5vdCBvbmx5KSB2ZXJ0aWNhbCByaHl0aG0gYnkgbXVsdGlwbGllcyBvZiAxMnB4XG4gICAgRXhhbXBsZXM6XG4gICAgd2lkdGg6IHNpemUoMik7IChlcXVhbHMgdG8gXCJ3aWR0aDogMjRweDtcIilcbiAgICBsaW5lLWhlaWdodDogc2l6ZSgzKTsgKGVxdWFscyB0byBcImxpbmUtaGVpZ2h0OiAzNnB4O1wiKVxuKi9cbkBmdW5jdGlvbiBzaXplKCRtdWx0aXBsaWVyKSB7XG4gIEByZXR1cm4gJG11bHRpcGxpZXIgKiAxMnB4O1xufVxuXG4vLyBCdWxtYSBicmVha3BvaW50c1xuJGdhcDogMzJweDtcbiRtb2JpbGU6IDQ4MHB4O1xuJHRhYmxldDogNzY5cHg7XG4kZGVza3RvcDpcdDk2MHB4ICsgKDIgKiAkZ2FwKTtcbiR3aWRlc2NyZWVuOlx0MTE1MnB4ICsgKDIgKiAkZ2FwKTtcbiRmdWxsaGQ6IDEzNDRweCArICgyICogJGdhcCk7XG4kc3VwZXJ3aWRlOiAxOTIwcHggKyAoMiAqICRnYXApO1xuJHVsdHJhd2lkZTogMjQwMHB4ICsgKDIgKiAkZ2FwKTtcblxuLy8gUmVzcG9uc2l2ZSBtaXhpbiAoQnVsbWEncylcbkBtaXhpbiBicmVhaygkbWVkaWEpIHtcbiAgQGlmICRtZWRpYSA9PSBtIHtcbiAgICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICRtb2JpbGUpIHsgQGNvbnRlbnQ7IH1cbiAgfVxuICBAZWxzZSBpZiAkbWVkaWEgPT0gdCB7XG4gICAgQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAkdGFibGV0KSB7IEBjb250ZW50OyB9XG4gIH1cbiAgQGVsc2UgaWYgJG1lZGlhID09IGQge1xuICAgIEBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogJGRlc2t0b3ApIHsgQGNvbnRlbnQ7IH1cbiAgfVxuICBAZWxzZSBpZiAkbWVkaWEgPT0gdyB7XG4gICAgQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAkd2lkZXNjcmVlbikgeyBAY29udGVudDsgfVxuICB9XG4gIEBlbHNlIGlmICRtZWRpYSA9PSBmIHtcbiAgICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICRmdWxsaGQpIHsgQGNvbnRlbnQ7IH1cbiAgfVxuICBAZWxzZSBpZiAkbWVkaWEgPT0gcyB7XG4gICAgQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAkc3VwZXJ3aWRlKSB7IEBjb250ZW50OyB9XG4gIH1cbiAgQGVsc2UgaWYgJG1lZGlhID09IHUge1xuICAgIEBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogJHVsdHJhd2lkZSkgeyBAY29udGVudDsgfVxuICB9XG59XG5cbi8qXG4gIFJlc3BvbnNpdml0eSBtaXhpbiBmb3IgY3VzdG9tIG1pbi13aWR0aCBzdHlsZXNcbiAgICBFeGFtcGxlczpcbiAgICBAaW5jbHVkZSBicmVhay1mcm9tKDQ1MHB4KSB7IC4uLiB9XG4qL1xuQG1peGluIGJyZWFrLWZyb20oJHNpemUpIHtcbiAgQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAkc2l6ZSkgeyBAY29udGVudDsgfVxufVxuXG4vKlxuICBTaGFyZWQgbG9hZGluZyBzaGltbWVyLlxuICBLZWVwIHNpemUvcmFkaXVzL2JhY2tncm91bmQtY29sb3IgaW4gY29tcG9uZW50cyBzbyB0aGV5IGNhbiBvdmVycmlkZSBwZXItdXNlLlxuKi9cbkBtaXhpbiBsb2FkaW5nLXNoaW1tZXIoXG4gICRkdXJhdGlvbjogMnMsXG4gICR0aW1pbmc6IGVhc2UtaW4tb3V0LFxuICAkYW5nbGU6IDkwZGVnLFxuICAkc3RhcnQ6IGhzbGEodmFyKC0tY2FyZC1oc2wpLCAwLjgyKSxcbiAgJG1pZGRsZTogaHNsYSh2YXIoLS10ZXh0LWxpZ2h0LWhzbCksIDAuMTIpLFxuICAkZW5kOiBoc2xhKHZhcigtLWNhcmQtaHNsKSwgMC44MiksXG4gICRiYWNrZ3JvdW5kLXNpemU6IDIwMCUgMTAwJVxuKSB7XG4gIGJhY2tncm91bmQtaW1hZ2U6IGxpbmVhci1ncmFkaWVudChcbiAgICAkYW5nbGUsXG4gICAgJHN0YXJ0IDAlLFxuICAgICRtaWRkbGUgNTAlLFxuICAgICRlbmQgMTAwJVxuICApO1xuICBiYWNrZ3JvdW5kLXNpemU6ICRiYWNrZ3JvdW5kLXNpemU7XG4gIGFuaW1hdGlvbjogbG9hZGluZy1hbmltYXRpb24gJGR1cmF0aW9uICR0aW1pbmcgaW5maW5pdGU7XG4gIHdpbGwtY2hhbmdlOiBiYWNrZ3JvdW5kLXBvc2l0aW9uO1xufVxuXG5cbi8vID09PT09PT09PT0gVkFSSUFCTEVTID09PT09PT09PT0gLy9cblxuOnJvb3Qge1xuXG4gIC8vIC0tLS0tLS0tLS0gQ09MT1JTIC0tLS0tLS0tLS0gLy9cbiAgLypcbiAgICBVc2FnZTpcbiAgICAtIHJlZ3VsYXIgY29sb3JzOiBcImNvbG9yOiB2YXIoLS1odWIpO1wiXG4gICAgLSB0cmFuc3BhcmVudCBjb2xvcnM6IFwiY29sb3I6IGhzbGEodmFyKC0taHViLWhzbCksIDAuMyk7XCIgKG1pbmQgdGhlIFwiLWhzbFwiIHN1ZmZpeCBpbiB2YXJpYWJsZSlcbiAgKi9cblxuICAvLyBIVUJcbiAgLS1odWI6ICM4NDU2OWY7XG4gIC0taHViLWhzbDogMjc4LCAzMCUsIDQ4JTtcbiAgLS1odWItZGFya2VyOiBoc2woMjc4LCAzNCUsIDMxJSk7XG4gIC0taHViLWRhcmtlci1oc2w6IDI3OCwgMzQlLCAzMSU7XG4gIC0taHViLXRyYW5zcGFyZW50OiBoc2xhKDI3OCwgMzAlLCA0OCUsIDAuNSk7XG4gIC0tb3NzOiBoc2woMiwgNDglLCAzOSUpO1xuICAtLW9zcy1oc2w6IDIsIDQ4JSwgMzklO1xuICAtLW9zcy1kYXJrZXI6IGhzbCgyLCA1MiUsIDI1JSk7XG4gIC0tb3NzLWRhcmtlci1oc2w6IDIsIDUyJSwgMjUlO1xuXG4gIC0tZW50ZXJwcmlzZTogaHNsKDE2MiwgMjQlLCAzOCUpO1xuICAtLWVudGVycHJpc2UtaHNsOiAxNjIsIDI0JSwgMzglO1xuICAtLWVudGVycHJpc2UtZGFya2VyOiBoc2woMTYyLCAyNiUsIDI2JSk7XG4gIC0tZW50ZXJwcmlzZS1kYXJrZXItaHNsOiAxNjIsIDI2JSwgMjYlO1xuICAtLXZhdWx0OiBoc2woMjI5LCAyNSUsIDQ1JSk7XG4gIC0tdmF1bHQtaHNsOiAyMjksIDI1JSwgNDUlO1xuICAtLXZhdWx0LWRhcmtlcjogaHNsKDIzMCwgMjglLCAzMSUpO1xuICAtLXZhdWx0LWRhcmtlci1oc2w6IDIzMCwgMjglLCAzMSU7XG5cbiAgLS1zZWNvbmRhcnk6IGhzbCgwLCAzJSwgNDElKTtcbiAgLS1zZWNvbmRhcnktaHNsOiAwLCAzJSwgNDElO1xuICAtLXNlY29uZGFyeS1kYXJrZXI6IGhzbCgwLCAzJSwgNDglKTtcbiAgLS1zZWNvbmRhcnktZGFya2VyLWhzbDogMCwgMyUsIDQ4JTtcblxuICAtLXRleHQ6IGhzbCgwLCAzJSwgMTUlKTtcbiAgLS10ZXh0LWhzbDogMCwgMyUsIDE1JTtcbiAgLS10ZXh0LW11dGVkOiBoc2woMCwgMyUsIDQxJSk7XG4gIC0tdGV4dC1tdXRlZC1oc2w6IDAsIDMlLCA0MSU7XG4gIC0tdGV4dC1saWdodDogaHNsKDAsIDUlLCA2MyUpO1xuICAtLXRleHQtbGlnaHQtaHNsOiAwLCA1JSwgNjMlO1xuICAtLXRleHQtZGFya2VyOiBoc2woMCwgMyUsIDAlKTtcblxuICAtLWNhcmQ6IGhzbCgwLCAwJSwgMTAwJSk7XG4gIC0tY2FyZC1oc2w6IDAsIDAlLCAxMDAlO1xuICAtLWNhcmQtbXV0ZWQ6IGhzbCgwLCAwJSwgOTglKTtcbiAgLS1jYXJkLW11dGVkLWhzbDogMCwgMCUsIDk4JTtcbiAgLS1jYXJkLXRyYW5zcGFyZW50OiBoc2xhKDAsIDAlLCAxMDAlLCAwLjkxKTtcblxuICAtLWluZm86IGhzbCgyMDUsIDc0JSwgNTMlKTtcbiAgLS1pbmZvLWhzbDogMjA1LCA3NCUsIDUzJTtcbiAgLS1pbmZvLWRhcmtlcjogaHNsKDIwNSwgNzElLCA0MSUpO1xuICAtLWluZm8tZGFya2VyLWhzbDogMjA1LCA3MSUsIDQxJTtcbiAgLS1zdWNjZXNzOiBoc2woMTMxLCAzMSUsIDUyJSk7XG4gIC0tc3VjY2Vzcy1saWdodDogaHNsKDEzMSwgMTAwJSwgOTAlKTtcbiAgLS1zdWNjZXNzLWhzbDogMTMxLCAzMSUsIDUyJTtcbiAgLS1zdWNjZXNzLWRhcmtlcjogaHNsKDEzMCwgMzUlLCAzOSUpO1xuICAtLXN1Y2Nlc3MtZGFya2VyLWhzbDogMTMwLCAzNSUsIDM5JTtcbiAgLS13YXJuaW5nOiBoc2woNDcsIDg2JSwgNDclKTtcbiAgLS13YXJuaW5nLWhzbDogNDcsIDg2JSwgNDclO1xuICAtLWFsZXJ0OiBoc2woMiwgNTglLCA0OCUpO1xuICAtLWFsZXJ0LWRhcmtlcjogaHNsKDIsIDYzJSwgMzYlKTtcbiAgLS1hbGVydC1kYXJrZXItaHNsOiAyLCA2MyUsIDM2JTtcbiAgLS1hbGVydC1oc2w6IDIsIDU4JSwgNDglO1xuICAtLWdvbGQ6IGhzbCg1MSwgMTAwJSwgNDglKTtcbiAgLS1nb2xkLWRhcmtlcjogaHNsKDUxLCAxMDAlLCAzNiUpO1xuICAtLWdvbGQtZGFya2VyLWhzbDogNTEsIDEwMCUsIDM2JTtcbiAgLS1nb2xkLWhzbDogNTEsIDEwMCUsIDQ4JTtcblxuICAtLWJnOiBoc2woMCwgNSUsIDkzJSk7XG4gIC0tYmctaHNsOiAwLCA1JSwgOTMlO1xuICAtLWJnLW11dGVkOiBoc2woMCwgNCUsIDg5JSk7XG4gIC0tYmctbXV0ZWQtaHNsOiAwLCA0JSwgODklO1xuICAtLWJnLXdoaXRlOiBoc2woMCwgMCUsIDEwMCUpO1xuICAtLWJnLXdoaXRlLWhzbDogMCwgMCUsIDEwMCU7XG4gIC0tYmctYWN0aXZlOiBoc2xhKDAsIDAlLCAwJSwgMC4xKTtcblxuICAtLXVwcGVyLWdyYWRpZW50OiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsICNiMjU1YjQgNTguMzMlLCB2YXIoLS1vc3MpIDEwMCUpO1xuICAtLXVwcGVyLWdyYWRpZW50LW1vYmlsZTogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCAjYjI1NWI0IDEwMCUpO1xuXG4gIC0tYm9yZGVyLWdyYWRpZW50OiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIGhzbGEoMjc4LCAzMCUsIDQ4JSwgMSkgMCUsIHJnYigyNDEsIDQ4LCA0MSkgMTAwJSk7XG5cbiAgLS1kZXZpY2UtYWN0aXZlOiBoc2xhKDEzMSwgMzElLCA1MiUsIDEpO1xuICAtLWRldmljZS1pbmFjdGl2ZTogaHNsYSgwLCAzJSwgNDElLCAxKTtcbiAgLS1kZXZpY2UtaWRsZTogaHNsYSg0NywgODYlLCA0NyUsIDEpO1xuICAtLWRldmljZS1tb3Rpb246IGhzbGEoMiwgNTglLCA0OCUsIDEpO1xuXG4gIC0tbWFya2VyOiBoc2xhKDQ3LCA4NiUsIDQ3JSwgMSk7XG5cbiAgLS1saW5rOiB2YXIoLS1odWIpO1xuXG4gIC0tbWVkaWEtY29udHJvbHM6IGhzbGEoMCwgMCUsIDEwMCUsIDEpO1xuICAtLW1lZGlhLWNvbnRyb2xzLWJnOiBoc2xhKDAsIDAlLCAwJSwgMSk7XG4gIC0tbWVkaWEtY29udHJvbHMtYmctbGlnaHQ6IGhzbGEoMCwgMCUsIDAlLCAwLjcpO1xuICAtLW1lZGlhLWJhci1wcm9ncmVzczogaHNsYSgwLCAwJSwgMTAwJSwgMC41KTtcbiAgLS1tZWRpYS1iYXItaG92ZXI6IGhzbGEoMCwgMCUsIDEwMCUsIDAuOCk7XG4gIC0tbWVkaWEtYmFyLWRldGVjdGlvbjogaHNsYSgyNzgsIDMwJSwgNDglLCAxKTtcbiAgLS1tZWRpYS1iYXItZGV0ZWN0aW9uLWhpZ2hsaWdodDogaHNsYSg0NywgODYlLCA0NyUsIDEpO1xuXG4gIC8vIEdBTUUyUkVFTFxuICAuZ2FtZTJyZWVsIHtcbiAgICAtLWh1YjogaHNsKDQ5IDEwMCUgNTAlKTtcbiAgICAtLWh1Yi1oc2w6IDQ5IDEwMCUgNTAlO1xuICAgIC0taHViLWRhcmtlcjogaHNsKDQ5LCAxMDAlLCA0MCUpO1xuICAgIC0taHViLWRhcmtlci1oc2w6IDQ5LCAxMDAlLCA0MCU7XG4gICAgLS1vc3M6IGhzbCgyLCA0OCUsIDM5JSk7XG4gICAgLS1vc3MtaHNsOiAyLCA0OCUsIDM5JTtcbiAgICAtLW9zcy1kYXJrZXI6IGhzbCgyLCA1MiUsIDI1JSk7XG4gICAgLS1vc3MtZGFya2VyLWhzbDogMiwgNTIlLCAyNSU7XG5cbiAgICAtLXVwcGVyLWdyYWRpZW50OiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsIHZhcigtLWh1Yi1kYXJrZXIpIDEwMCUpO1xuICAgIC0tdXBwZXItZ3JhZGllbnQtbW9iaWxlOiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsIHZhcigtLWh1Yi1kYXJrZXIpIDEwMCUpO1xuICB9XG5cbiAgLndkYyB7XG4gICAgLS1odWI6IGhzbCgwIDAlIDUwJSk7XG4gICAgLS1odWItaHNsOiAwIDAlIDUwJTtcbiAgICAtLWh1Yi1kYXJrZXI6IGhzbCgwLCAwJSwgMCUpO1xuICAgIC0taHViLWRhcmtlci1oc2w6IDAsIDAlLCAwJTtcbiAgICAtLW9zczogaHNsKDIsIDQ4JSwgMzklKTtcbiAgICAtLW9zcy1oc2w6IDIsIDQ4JSwgMzklO1xuICAgIC0tb3NzLWRhcmtlcjogaHNsKDIsIDUyJSwgMjUlKTtcbiAgICAtLW9zcy1kYXJrZXItaHNsOiAyLCA1MiUsIDI1JTtcblxuICAgIC0tdXBwZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG4gICAgLS11cHBlci1ncmFkaWVudC1tb2JpbGU6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG4gIH1cblxuXG5cbiAgLy8gLS0tLS0tLS0tLSBVSSAtLS0tLS0tLS0tIC8vXG5cbiAgLS1yYWRpdXM6IDRweDtcblxuICAtLW1haW4tY29udGVudC1ndXR0ZXI6IDI0cHg7IC8vIG1hcmdpbnMgYmV0d2VlbiBtYWluIGNvbnRlbnQgYW5kIHNpZGViYXIvdmlld3BvcnRcbiAgQGluY2x1ZGUgYnJlYWsodCkge1xuICAgIC0tbWFpbi1jb250ZW50LWd1dHRlcjogMzZweDtcbiAgfVxuICBAaW5jbHVkZSBicmVhayh3KSB7XG4gICAgLS1tYWluLWNvbnRlbnQtZ3V0dGVyOiA0OHB4O1xuICB9XG5cbiAgLS1ncmlkLWNvbHVtbnM6IDFmcjtcblxufVxuXG4vLyA9PT09PT09PT09IERBUksgVEhFTUUgPT09PT09PT09PSAvL1xuXG5ib2R5LmRhcmstdGhlbWUge1xuICAtLXRleHQ6IGhzbCgwLCAwJSwgOTAlKTtcbiAgLS10ZXh0LWhzbDogMCwgMCUsIDkwJTtcbiAgLS10ZXh0LW11dGVkOiBoc2woMCwgMCUsIDcwJSk7XG4gIC0tdGV4dC1tdXRlZC1oc2w6IDAsIDAlLCA3MCU7XG4gIC0tdGV4dC1saWdodDogaHNsKDAsIDAlLCA1NSUpO1xuICAtLXRleHQtbGlnaHQtaHNsOiAwLCAwJSwgNTUlO1xuICAtLXRleHQtZGFya2VyOiBoc2woMCwgMCUsIDEwMCUpO1xuXG4gIC0tY2FyZDogaHNsKDAsIDAlLCAxOCUpO1xuICAtLWNhcmQtaHNsOiAwLCAwJSwgMTglO1xuICAtLWNhcmQtbXV0ZWQ6IGhzbCgwLCAwJSwgMTUlKTtcbiAgLS1jYXJkLW11dGVkLWhzbDogMCwgMCUsIDE1JTtcbiAgLS1jYXJkLXRyYW5zcGFyZW50OiBoc2xhKDAsIDAlLCAxOCUsIDAuOTEpO1xuXG4gIC0tYmc6IGhzbCgwLCAwJSwgMTAlKTtcbiAgLS1iZy1oc2w6IDAsIDAlLCAxMCU7XG4gIC0tYmctbXV0ZWQ6IGhzbCgwLCAwJSwgMjAlKTtcbiAgLS1iZy1tdXRlZC1oc2w6IDAsIDAlLCAyMCU7XG4gIC0tYmctd2hpdGU6IGhzbCgwLCAwJSwgMTUlKTtcbiAgLS1iZy13aGl0ZS1oc2w6IDAsIDAlLCAxNSU7XG4gIC0tYmctYWN0aXZlOiBoc2xhKDAsIDAlLCAxMDAlLCAwLjEpO1xuXG4gIC0tbGluazogaHNsKDAsIDAlLCAxMDAlKTtcbn1cblxuLy8gVGhlbWUgdHJhbnNpdGlvbiBmb3Igc21vb3RoIGRhcmsgbW9kZSBzd2l0Y2hpbmdcbmJvZHksIC5zaWRlYmFyLXBhbmVsLCAuYmxvY2ssIC5jYXJkLCBuYXYsIGhlYWRlciwgLm1hdC1jYXJkLCAubWF0LWRpYWxvZy1jb250YWluZXIge1xuICB0cmFuc2l0aW9uOiBiYWNrZ3JvdW5kLWNvbG9yIDAuM3MgZWFzZSwgY29sb3IgMC4zcyBlYXNlLCBib3JkZXItY29sb3IgMC4zcyBlYXNlO1xufVxuXG5cbi8vID09PT09PT09PT0gUExBQ0VIT0xERVJTID09PT09PT09PT0gLy9cbi8qXG4gIFVzYWdlOlxuICBAZXh0ZW5kICVib3gtc2hhZG93O1xuKi9cblxuJWNhcmQtaGVhZGVyLXNoYWRvdyB7XG4gIGJveC1zaGFkb3c6IDAgMXB4IDFweCByZ2JhKDAsIDAsIDAsIDAuMDcpO1xufVxuXG4lY2FyZC1mb290ZXItc2hhZG93IHtcbiAgYm94LXNoYWRvdzogMCAtMXB4IDFweCByZ2JhKDAsIDAsIDAsIDAuMDcpO1xufVxuXG4lYm94LXNoYWRvdyB7XG4gIGJveC1zaGFkb3c6IDBweCA0cHggNHB4IHJnYmEoMCwgMCwgMCwgMC4wMyk7XG59XG5cbiVib3gtc2hhZG93LWJpZ2dlciB7XG4gIGJveC1zaGFkb3c6IDBweCA0cHggMzRweCByZ2JhKDAsIDAsIDAsIDAuMDQpLCAwcHggM3B4IDRweCByZ2JhKDAsIDAsIDAsIDAuMSk7XG59XG5cbiVtb2RhbC1zaGFkb3cge1xuICBib3gtc2hhZG93OiAwcHggNHB4IDM0cHggcmdiYSgwLCAwLCAwLCAwLjI0KSwgMHB4IDNweCA0cHggcmdiYSgwLCAwLCAwLCAwLjIpO1xufVxuXG4ldGZ4IHtcbiAgdHJhbnNpdGlvbjogYWxsIDAuMXM7XG59XG5cbiV0ZXh0LWVsbGlwc2lzIHtcbiAgb3ZlcmZsb3c6IGhpZGRlbjtcbiAgdGV4dC1vdmVyZmxvdzogZWxsaXBzaXM7XG4gIHdoaXRlLXNwYWNlOiBub3dyYXA7XG59XG5cbi8vIE1peGluIGZvciBjb21tb24gZmxleCBzdHlsZXNcbkBtaXhpbiBmbGV4LXNwYWNlIHtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAganVzdGlmeS1jb250ZW50OiBzcGFjZS1iZXR3ZWVuO1xufVxuXG5AbWl4aW4gZmxleC1jZW50ZXIge1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbn1cblxuLy8gTWl4aW4gZm9yIGJ1dHRvbiBzdHlsZXNcbkBtaXhpbiBidXR0b24tc3R5bGVzKCRiZy1jb2xvciwgJGJvcmRlci1jb2xvcikge1xuICBwYWRkaW5nOiBzaXplKDAuMjUpIHNpemUoMSk7XG4gIGJveC1zaXppbmc6IGJvcmRlci1ib3g7XG4gIGJhY2tncm91bmQtY29sb3I6ICRiZy1jb2xvcjtcbiAgY29sb3I6IHZhcigtLWNhcmQpO1xuICBib3JkZXItcmFkaXVzOiB2YXIoLS1yYWRpdXMpO1xuICBib3JkZXItYm90dG9tOiAycHggc29saWQgJGJvcmRlci1jb2xvcjtcbiAgdHJhbnNpdGlvbjogYmFja2dyb3VuZC1jb2xvciAwLjNzO1xuICBjdXJzb3I6IHBvaW50ZXI7XG59XG5cbi8vIE1peGluIGZvciBpY29uIHN0eWxlc1xuQG1peGluIGljb24tc3R5bGVzIHtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG4gIGhlaWdodDogc2l6ZSgxKTtcbiAgd2lkdGg6IHNpemUoMSk7XG59XG5cbi8vIE1peGluIGZvciBob3ZlciBzdHlsZXNcbkBtaXhpbiBob3Zlci1zdHlsZXMoJGJnLWNvbG9yKSB7XG4gICY6aG92ZXIge1xuICAgIGJvcmRlcjogMDtcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiAkYmctY29sb3I7XG4gIH1cbn1cblxuQG1peGluIGVkaXQtYnV0dG9ue1xuICBjb2xvcjogdmFyKC0taHViKTtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG4gIFN2Z0ljb257XG4gICAgY3Vyc29yOiBwb2ludGVyO1xuICAgIGhlaWdodDogc2l6ZSgxLjI1KTtcbiAgICB3aWR0aDogc2l6ZSgxLjI1KTtcbiAgICAmOmhvdmVyLCAmLi0tYWN0aXZle1xuICAgICAgY29sb3I6IHZhcigtLWh1Yi1kYXJrZXIpO1xuICAgIH1cbiAgfVxufVxuIiwiLypcbiAgT3ZlcnJpZGUgU0FTUycgaGFuZGxpbmcgb2YgSFNMKGEpIGNvbG9yIGZ1bmN0aW9ucywgZG9uJ3QgdG91Y2ggaXQgYW5kIGxldCBDU1MgaGFuZGxlIGl0IGl0c2VsZi5cbiAgVGhpcyB3aWxsIGVuYWJsZSB0aGUgdHJpY2sgd2l0aCB2YXJpYWJsZSBhbHBoYSBjaGFubmVscyBmb3IgQ1NTIGNvbG9yIHZhcmlhYmxlcyAoc2VlIGJlbG93KS5cbiovXG4vKlxuICBGdW5jdGlvbiBmb3IgZGVmaW5pbmcgKG5vdCBvbmx5KSB2ZXJ0aWNhbCByaHl0aG0gYnkgbXVsdGlwbGllcyBvZiAxMnB4XG4gICAgRXhhbXBsZXM6XG4gICAgd2lkdGg6IHNpemUoMik7IChlcXVhbHMgdG8gXCJ3aWR0aDogMjRweDtcIilcbiAgICBsaW5lLWhlaWdodDogc2l6ZSgzKTsgKGVxdWFscyB0byBcImxpbmUtaGVpZ2h0OiAzNnB4O1wiKVxuKi9cbi8qXG4gIFJlc3BvbnNpdml0eSBtaXhpbiBmb3IgY3VzdG9tIG1pbi13aWR0aCBzdHlsZXNcbiAgICBFeGFtcGxlczpcbiAgICBAaW5jbHVkZSBicmVhay1mcm9tKDQ1MHB4KSB7IC4uLiB9XG4qL1xuLypcbiAgU2hhcmVkIGxvYWRpbmcgc2hpbW1lci5cbiAgS2VlcCBzaXplL3JhZGl1cy9iYWNrZ3JvdW5kLWNvbG9yIGluIGNvbXBvbmVudHMgc28gdGhleSBjYW4gb3ZlcnJpZGUgcGVyLXVzZS5cbiovXG46cm9vdCB7XG4gIC8qXG4gICAgVXNhZ2U6XG4gICAgLSByZWd1bGFyIGNvbG9yczogXCJjb2xvcjogdmFyKC0taHViKTtcIlxuICAgIC0gdHJhbnNwYXJlbnQgY29sb3JzOiBcImNvbG9yOiBoc2xhKHZhcigtLWh1Yi1oc2wpLCAwLjMpO1wiIChtaW5kIHRoZSBcIi1oc2xcIiBzdWZmaXggaW4gdmFyaWFibGUpXG4gICovXG4gIC0taHViOiAjODQ1NjlmO1xuICAtLWh1Yi1oc2w6IDI3OCwgMzAlLCA0OCU7XG4gIC0taHViLWRhcmtlcjogaHNsKDI3OCwgMzQlLCAzMSUpO1xuICAtLWh1Yi1kYXJrZXItaHNsOiAyNzgsIDM0JSwgMzElO1xuICAtLWh1Yi10cmFuc3BhcmVudDogaHNsYSgyNzgsIDMwJSwgNDglLCAwLjUpO1xuICAtLW9zczogaHNsKDIsIDQ4JSwgMzklKTtcbiAgLS1vc3MtaHNsOiAyLCA0OCUsIDM5JTtcbiAgLS1vc3MtZGFya2VyOiBoc2woMiwgNTIlLCAyNSUpO1xuICAtLW9zcy1kYXJrZXItaHNsOiAyLCA1MiUsIDI1JTtcbiAgLS1lbnRlcnByaXNlOiBoc2woMTYyLCAyNCUsIDM4JSk7XG4gIC0tZW50ZXJwcmlzZS1oc2w6IDE2MiwgMjQlLCAzOCU7XG4gIC0tZW50ZXJwcmlzZS1kYXJrZXI6IGhzbCgxNjIsIDI2JSwgMjYlKTtcbiAgLS1lbnRlcnByaXNlLWRhcmtlci1oc2w6IDE2MiwgMjYlLCAyNiU7XG4gIC0tdmF1bHQ6IGhzbCgyMjksIDI1JSwgNDUlKTtcbiAgLS12YXVsdC1oc2w6IDIyOSwgMjUlLCA0NSU7XG4gIC0tdmF1bHQtZGFya2VyOiBoc2woMjMwLCAyOCUsIDMxJSk7XG4gIC0tdmF1bHQtZGFya2VyLWhzbDogMjMwLCAyOCUsIDMxJTtcbiAgLS1zZWNvbmRhcnk6IGhzbCgwLCAzJSwgNDElKTtcbiAgLS1zZWNvbmRhcnktaHNsOiAwLCAzJSwgNDElO1xuICAtLXNlY29uZGFyeS1kYXJrZXI6IGhzbCgwLCAzJSwgNDglKTtcbiAgLS1zZWNvbmRhcnktZGFya2VyLWhzbDogMCwgMyUsIDQ4JTtcbiAgLS10ZXh0OiBoc2woMCwgMyUsIDE1JSk7XG4gIC0tdGV4dC1oc2w6IDAsIDMlLCAxNSU7XG4gIC0tdGV4dC1tdXRlZDogaHNsKDAsIDMlLCA0MSUpO1xuICAtLXRleHQtbXV0ZWQtaHNsOiAwLCAzJSwgNDElO1xuICAtLXRleHQtbGlnaHQ6IGhzbCgwLCA1JSwgNjMlKTtcbiAgLS10ZXh0LWxpZ2h0LWhzbDogMCwgNSUsIDYzJTtcbiAgLS10ZXh0LWRhcmtlcjogaHNsKDAsIDMlLCAwJSk7XG4gIC0tY2FyZDogaHNsKDAsIDAlLCAxMDAlKTtcbiAgLS1jYXJkLWhzbDogMCwgMCUsIDEwMCU7XG4gIC0tY2FyZC1tdXRlZDogaHNsKDAsIDAlLCA5OCUpO1xuICAtLWNhcmQtbXV0ZWQtaHNsOiAwLCAwJSwgOTglO1xuICAtLWNhcmQtdHJhbnNwYXJlbnQ6IGhzbGEoMCwgMCUsIDEwMCUsIDAuOTEpO1xuICAtLWluZm86IGhzbCgyMDUsIDc0JSwgNTMlKTtcbiAgLS1pbmZvLWhzbDogMjA1LCA3NCUsIDUzJTtcbiAgLS1pbmZvLWRhcmtlcjogaHNsKDIwNSwgNzElLCA0MSUpO1xuICAtLWluZm8tZGFya2VyLWhzbDogMjA1LCA3MSUsIDQxJTtcbiAgLS1zdWNjZXNzOiBoc2woMTMxLCAzMSUsIDUyJSk7XG4gIC0tc3VjY2Vzcy1saWdodDogaHNsKDEzMSwgMTAwJSwgOTAlKTtcbiAgLS1zdWNjZXNzLWhzbDogMTMxLCAzMSUsIDUyJTtcbiAgLS1zdWNjZXNzLWRhcmtlcjogaHNsKDEzMCwgMzUlLCAzOSUpO1xuICAtLXN1Y2Nlc3MtZGFya2VyLWhzbDogMTMwLCAzNSUsIDM5JTtcbiAgLS13YXJuaW5nOiBoc2woNDcsIDg2JSwgNDclKTtcbiAgLS13YXJuaW5nLWhzbDogNDcsIDg2JSwgNDclO1xuICAtLWFsZXJ0OiBoc2woMiwgNTglLCA0OCUpO1xuICAtLWFsZXJ0LWRhcmtlcjogaHNsKDIsIDYzJSwgMzYlKTtcbiAgLS1hbGVydC1kYXJrZXItaHNsOiAyLCA2MyUsIDM2JTtcbiAgLS1hbGVydC1oc2w6IDIsIDU4JSwgNDglO1xuICAtLWdvbGQ6IGhzbCg1MSwgMTAwJSwgNDglKTtcbiAgLS1nb2xkLWRhcmtlcjogaHNsKDUxLCAxMDAlLCAzNiUpO1xuICAtLWdvbGQtZGFya2VyLWhzbDogNTEsIDEwMCUsIDM2JTtcbiAgLS1nb2xkLWhzbDogNTEsIDEwMCUsIDQ4JTtcbiAgLS1iZzogaHNsKDAsIDUlLCA5MyUpO1xuICAtLWJnLWhzbDogMCwgNSUsIDkzJTtcbiAgLS1iZy1tdXRlZDogaHNsKDAsIDQlLCA4OSUpO1xuICAtLWJnLW11dGVkLWhzbDogMCwgNCUsIDg5JTtcbiAgLS1iZy13aGl0ZTogaHNsKDAsIDAlLCAxMDAlKTtcbiAgLS1iZy13aGl0ZS1oc2w6IDAsIDAlLCAxMDAlO1xuICAtLWJnLWFjdGl2ZTogaHNsYSgwLCAwJSwgMCUsIDAuMSk7XG4gIC0tdXBwZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgI2IyNTViNCA1OC4zMyUsIHZhcigtLW9zcykgMTAwJSk7XG4gIC0tdXBwZXItZ3JhZGllbnQtbW9iaWxlOiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsICNiMjU1YjQgMTAwJSk7XG4gIC0tYm9yZGVyLWdyYWRpZW50OiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIGhzbGEoMjc4LCAzMCUsIDQ4JSwgMSkgMCUsIHJnYigyNDEsIDQ4LCA0MSkgMTAwJSk7XG4gIC0tZGV2aWNlLWFjdGl2ZTogaHNsYSgxMzEsIDMxJSwgNTIlLCAxKTtcbiAgLS1kZXZpY2UtaW5hY3RpdmU6IGhzbGEoMCwgMyUsIDQxJSwgMSk7XG4gIC0tZGV2aWNlLWlkbGU6IGhzbGEoNDcsIDg2JSwgNDclLCAxKTtcbiAgLS1kZXZpY2UtbW90aW9uOiBoc2xhKDIsIDU4JSwgNDglLCAxKTtcbiAgLS1tYXJrZXI6IGhzbGEoNDcsIDg2JSwgNDclLCAxKTtcbiAgLS1saW5rOiB2YXIoLS1odWIpO1xuICAtLW1lZGlhLWNvbnRyb2xzOiBoc2xhKDAsIDAlLCAxMDAlLCAxKTtcbiAgLS1tZWRpYS1jb250cm9scy1iZzogaHNsYSgwLCAwJSwgMCUsIDEpO1xuICAtLW1lZGlhLWNvbnRyb2xzLWJnLWxpZ2h0OiBoc2xhKDAsIDAlLCAwJSwgMC43KTtcbiAgLS1tZWRpYS1iYXItcHJvZ3Jlc3M6IGhzbGEoMCwgMCUsIDEwMCUsIDAuNSk7XG4gIC0tbWVkaWEtYmFyLWhvdmVyOiBoc2xhKDAsIDAlLCAxMDAlLCAwLjgpO1xuICAtLW1lZGlhLWJhci1kZXRlY3Rpb246IGhzbGEoMjc4LCAzMCUsIDQ4JSwgMSk7XG4gIC0tbWVkaWEtYmFyLWRldGVjdGlvbi1oaWdobGlnaHQ6IGhzbGEoNDcsIDg2JSwgNDclLCAxKTtcbiAgLS1yYWRpdXM6IDRweDtcbiAgLS1tYWluLWNvbnRlbnQtZ3V0dGVyOiAyNHB4O1xuICAtLWdyaWQtY29sdW1uczogMWZyO1xufVxuOnJvb3QgLmdhbWUycmVlbCB7XG4gIC0taHViOiBoc2woNDkgMTAwJSA1MCUpO1xuICAtLWh1Yi1oc2w6IDQ5IDEwMCUgNTAlO1xuICAtLWh1Yi1kYXJrZXI6IGhzbCg0OSwgMTAwJSwgNDAlKTtcbiAgLS1odWItZGFya2VyLWhzbDogNDksIDEwMCUsIDQwJTtcbiAgLS1vc3M6IGhzbCgyLCA0OCUsIDM5JSk7XG4gIC0tb3NzLWhzbDogMiwgNDglLCAzOSU7XG4gIC0tb3NzLWRhcmtlcjogaHNsKDIsIDUyJSwgMjUlKTtcbiAgLS1vc3MtZGFya2VyLWhzbDogMiwgNTIlLCAyNSU7XG4gIC0tdXBwZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG4gIC0tdXBwZXItZ3JhZGllbnQtbW9iaWxlOiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsIHZhcigtLWh1Yi1kYXJrZXIpIDEwMCUpO1xufVxuOnJvb3QgLndkYyB7XG4gIC0taHViOiBoc2woMCAwJSA1MCUpO1xuICAtLWh1Yi1oc2w6IDAgMCUgNTAlO1xuICAtLWh1Yi1kYXJrZXI6IGhzbCgwLCAwJSwgMCUpO1xuICAtLWh1Yi1kYXJrZXItaHNsOiAwLCAwJSwgMCU7XG4gIC0tb3NzOiBoc2woMiwgNDglLCAzOSUpO1xuICAtLW9zcy1oc2w6IDIsIDQ4JSwgMzklO1xuICAtLW9zcy1kYXJrZXI6IGhzbCgyLCA1MiUsIDI1JSk7XG4gIC0tb3NzLWRhcmtlci1oc2w6IDIsIDUyJSwgMjUlO1xuICAtLXVwcGVyLWdyYWRpZW50OiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsIHZhcigtLWh1Yi1kYXJrZXIpIDEwMCUpO1xuICAtLXVwcGVyLWdyYWRpZW50LW1vYmlsZTogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCB2YXIoLS1odWItZGFya2VyKSAxMDAlKTtcbn1cbkBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogNzY5cHgpIHtcbiAgOnJvb3Qge1xuICAgIC0tbWFpbi1jb250ZW50LWd1dHRlcjogMzZweDtcbiAgfVxufVxuQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAxMjE2cHgpIHtcbiAgOnJvb3Qge1xuICAgIC0tbWFpbi1jb250ZW50LWd1dHRlcjogNDhweDtcbiAgfVxufVxuXG5ib2R5LmRhcmstdGhlbWUge1xuICAtLXRleHQ6IGhzbCgwLCAwJSwgOTAlKTtcbiAgLS10ZXh0LWhzbDogMCwgMCUsIDkwJTtcbiAgLS10ZXh0LW11dGVkOiBoc2woMCwgMCUsIDcwJSk7XG4gIC0tdGV4dC1tdXRlZC1oc2w6IDAsIDAlLCA3MCU7XG4gIC0tdGV4dC1saWdodDogaHNsKDAsIDAlLCA1NSUpO1xuICAtLXRleHQtbGlnaHQtaHNsOiAwLCAwJSwgNTUlO1xuICAtLXRleHQtZGFya2VyOiBoc2woMCwgMCUsIDEwMCUpO1xuICAtLWNhcmQ6IGhzbCgwLCAwJSwgMTglKTtcbiAgLS1jYXJkLWhzbDogMCwgMCUsIDE4JTtcbiAgLS1jYXJkLW11dGVkOiBoc2woMCwgMCUsIDE1JSk7XG4gIC0tY2FyZC1tdXRlZC1oc2w6IDAsIDAlLCAxNSU7XG4gIC0tY2FyZC10cmFuc3BhcmVudDogaHNsYSgwLCAwJSwgMTglLCAwLjkxKTtcbiAgLS1iZzogaHNsKDAsIDAlLCAxMCUpO1xuICAtLWJnLWhzbDogMCwgMCUsIDEwJTtcbiAgLS1iZy1tdXRlZDogaHNsKDAsIDAlLCAyMCUpO1xuICAtLWJnLW11dGVkLWhzbDogMCwgMCUsIDIwJTtcbiAgLS1iZy13aGl0ZTogaHNsKDAsIDAlLCAxNSUpO1xuICAtLWJnLXdoaXRlLWhzbDogMCwgMCUsIDE1JTtcbiAgLS1iZy1hY3RpdmU6IGhzbGEoMCwgMCUsIDEwMCUsIDAuMSk7XG4gIC0tbGluazogaHNsKDAsIDAlLCAxMDAlKTtcbn1cblxuYm9keSwgLnNpZGViYXItcGFuZWwsIC5ibG9jaywgLmNhcmQsIG5hdiwgaGVhZGVyLCAubWF0LWNhcmQsIC5tYXQtZGlhbG9nLWNvbnRhaW5lciB7XG4gIHRyYW5zaXRpb246IGJhY2tncm91bmQtY29sb3IgMC4zcyBlYXNlLCBjb2xvciAwLjNzIGVhc2UsIGJvcmRlci1jb2xvciAwLjNzIGVhc2U7XG59XG5cbi8qXG4gIFVzYWdlOlxuICBAZXh0ZW5kICVib3gtc2hhZG93O1xuKi8iXX0= */");

/***/ }),

/***/ "./src/app/home/channels/blocks/sms/sms.component.ts":
/*!***********************************************************!*\
  !*** ./src/app/home/channels/blocks/sms/sms.component.ts ***!
  \***********************************************************/
/*! exports provided: SmsComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "SmsComponent", function() { return SmsComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/forms */ "./node_modules/@angular/forms/fesm5/forms.js");
/* harmony import */ var _ngrx_store__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @ngrx/store */ "./node_modules/@ngrx/store/fesm5/store.js");
/* harmony import */ var _angular_material_dialog__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/material/dialog */ "./node_modules/@angular/material/esm5/dialog.es5.js");
/* harmony import */ var _store__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../store */ "./src/app/home/channels/store/index.ts");
/* harmony import */ var _store_actions__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../store/actions */ "./src/app/home/channels/store/actions.ts");







var SmsComponent = /** @class */ (function () {
    function SmsComponent(store, dialog, fb) {
        this.store = store;
        this.dialog = dialog;
        this.fb = fb;
        this.showInfo = true;
        this.showSettings = false;
        this.smsChannel$ = this.store.select(_store__WEBPACK_IMPORTED_MODULE_5__["getSmsChannel"]);
    }
    SmsComponent.prototype.ngOnInit = function () {
        var _this = this;
        this.smsForm = new _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormGroup"]({
            accountsid: new _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormControl"]('', [_angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].required]),
            authtoken: new _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormControl"]('', [_angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].required]),
            from: new _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormControl"]('', [_angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].required]),
            to: new _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormControl"]('', [_angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].required]),
        });
        this.smsChannelSubscription = this.smsChannel$.subscribe(function (sms) {
            _this.smsChannel = Object.assign({}, sms);
            _this.smsIsValid = _this.smsChannel.valid;
            _this.smsForm.get('accountsid').setValue(_this.smsChannel.accountsid);
            _this.smsForm.get('authtoken').setValue(_this.smsChannel.authtoken);
            _this.smsForm.get('from').setValue(_this.smsChannel.from);
            _this.smsForm.get('to').setValue(_this.smsChannel.to);
        });
        this.toggleEnable = this.toggleEnable.bind(this);
    };
    SmsComponent.prototype.test = function () {
        this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_6__["TestChannel"]("ssms"));
        return false;
    };
    SmsComponent.prototype.openSettings = function () {
        this.showSettings = true;
    };
    SmsComponent.prototype.closeSettings = function () {
        this.showSettings = false;
    };
    SmsComponent.prototype.openHelp = function () {
        this.requestInformation("sms");
        /*let dialogRef = this.dialog.open(HelpComponent, {
          width: '80vw',
          height: 'auto',
          data: {
            videoId: '280796988'
          }
        });*/
    };
    SmsComponent.prototype.updateSms = function () {
        if (this.smsForm.valid) {
            if (!this.isDemo) {
                this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_6__["UpdateChannel"]({
                    channel: 'sms',
                    payload: {
                        accountsid: this.smsForm.get('accountsid').value,
                        authtoken: this.smsForm.get('authtoken').value,
                        from: this.smsForm.get('from').value,
                        to: this.smsForm.get('to').value,
                        valid: true
                    }
                }));
            }
            this.showSettings = false;
        }
    };
    SmsComponent.prototype.toggleEnable = function (status) {
        if (!this.isDemo) {
            this.smsChannel.enabled = status;
            this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_6__["UpdateChannel"]({
                channel: 'sms',
                payload: {
                    enabled: this.smsChannel.enabled
                }
            }));
        }
    };
    SmsComponent.prototype.ngOnDestroy = function () {
        this.smsChannelSubscription.unsubscribe();
    };
    SmsComponent.ctorParameters = function () { return [
        { type: _ngrx_store__WEBPACK_IMPORTED_MODULE_3__["Store"] },
        { type: _angular_material_dialog__WEBPACK_IMPORTED_MODULE_4__["MatDialog"] },
        { type: _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormBuilder"] }
    ]; };
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])(),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", Object)
    ], SmsComponent.prototype, "isDemo", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])(),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", Object)
    ], SmsComponent.prototype, "requestInformation", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])(),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", Boolean)
    ], SmsComponent.prototype, "showInfo", void 0);
    SmsComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
            selector: 'Sms',
            template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! raw-loader!./sms.component.html */ "./node_modules/raw-loader/dist/cjs.js!./src/app/home/channels/blocks/sms/sms.component.html")).default,
            styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! ./sms.component.scss */ "./src/app/home/channels/blocks/sms/sms.component.scss")).default]
        }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:paramtypes", [_ngrx_store__WEBPACK_IMPORTED_MODULE_3__["Store"],
            _angular_material_dialog__WEBPACK_IMPORTED_MODULE_4__["MatDialog"],
            _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormBuilder"]])
    ], SmsComponent);
    return SmsComponent;
}());



/***/ }),

/***/ "./src/app/home/channels/blocks/telegram/telegram.component.scss":
/*!***********************************************************************!*\
  !*** ./src/app/home/channels/blocks/telegram/telegram.component.scss ***!
  \***********************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJzcmMvYXBwL2hvbWUvY2hhbm5lbHMvYmxvY2tzL3RlbGVncmFtL3RlbGVncmFtLmNvbXBvbmVudC5zY3NzIn0= */");

/***/ }),

/***/ "./src/app/home/channels/blocks/telegram/telegram.component.ts":
/*!*********************************************************************!*\
  !*** ./src/app/home/channels/blocks/telegram/telegram.component.ts ***!
  \*********************************************************************/
/*! exports provided: TelegramComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "TelegramComponent", function() { return TelegramComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/forms */ "./node_modules/@angular/forms/fesm5/forms.js");
/* harmony import */ var _ngrx_store__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @ngrx/store */ "./node_modules/@ngrx/store/fesm5/store.js");
/* harmony import */ var _angular_material_dialog__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/material/dialog */ "./node_modules/@angular/material/esm5/dialog.es5.js");
/* harmony import */ var _help_help_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../help/help.component */ "./src/app/home/channels/blocks/help/help.component.ts");
/* harmony import */ var _store__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../store */ "./src/app/home/channels/store/index.ts");
/* harmony import */ var _store_actions__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../store/actions */ "./src/app/home/channels/store/actions.ts");








var TelegramComponent = /** @class */ (function () {
    function TelegramComponent(store, dialog, fb) {
        this.store = store;
        this.dialog = dialog;
        this.fb = fb;
        this.showInfo = true;
        this.showSettings = false;
        this.telegramChannel$ = this.store.select(_store__WEBPACK_IMPORTED_MODULE_6__["getTelegramChannel"]);
    }
    TelegramComponent.prototype.ngOnInit = function () {
        var _this = this;
        this.telegramForm = new _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormGroup"]({
            token: new _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormControl"]('', [_angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].required]),
            channel: new _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormControl"]('', [_angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].required])
        });
        this.telegramChannelSubscription = this.telegramChannel$.subscribe(function (channel) {
            _this.telegramChannel = Object.assign({}, channel);
            _this.telegramIsValid = _this.telegramChannel.valid;
            _this.telegramForm.get('token').setValue(_this.telegramChannel.token);
            _this.telegramForm.get('channel').setValue(_this.telegramChannel.channel);
        });
        this.toggleEnable = this.toggleEnable.bind(this);
    };
    TelegramComponent.prototype.test = function () {
        this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_7__["TestChannel"]("telegram"));
        return false;
    };
    TelegramComponent.prototype.openHelp = function () {
        this.requestInformation("telegram");
        var dialogRef = this.dialog.open(_help_help_component__WEBPACK_IMPORTED_MODULE_5__["HelpComponent"], {
            width: '80vw',
            height: 'auto',
            data: {
                videoId: '281058034'
            }
        });
    };
    TelegramComponent.prototype.openSettings = function () {
        this.showSettings = true;
    };
    TelegramComponent.prototype.closeSettings = function () {
        this.showSettings = false;
    };
    TelegramComponent.prototype.updateTelegram = function () {
        if (this.telegramForm.valid) {
            if (!this.isDemo) {
                this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_7__["UpdateChannel"]({
                    channel: 'telegram',
                    payload: {
                        token: this.telegramForm.get('token').value,
                        channel: this.telegramForm.get('channel').value,
                        valid: true
                    }
                }));
            }
            this.showSettings = false;
        }
    };
    TelegramComponent.prototype.toggleEnable = function (active) {
        if (!this.isDemo) {
            this.telegramChannel.enabled = active;
            this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_7__["UpdateChannel"]({
                channel: 'telegram',
                payload: {
                    enabled: this.telegramChannel.enabled
                }
            }));
        }
    };
    TelegramComponent.prototype.ngOnDestroy = function () {
        this.telegramChannelSubscription.unsubscribe();
    };
    TelegramComponent.ctorParameters = function () { return [
        { type: _ngrx_store__WEBPACK_IMPORTED_MODULE_3__["Store"] },
        { type: _angular_material_dialog__WEBPACK_IMPORTED_MODULE_4__["MatDialog"] },
        { type: _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormBuilder"] }
    ]; };
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])(),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", Object)
    ], TelegramComponent.prototype, "isDemo", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])(),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", Object)
    ], TelegramComponent.prototype, "requestInformation", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])(),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", Boolean)
    ], TelegramComponent.prototype, "showInfo", void 0);
    TelegramComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
            selector: 'Telegram',
            template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! raw-loader!./telegram.component.html */ "./node_modules/raw-loader/dist/cjs.js!./src/app/home/channels/blocks/telegram/telegram.component.html")).default,
            styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! ./telegram.component.scss */ "./src/app/home/channels/blocks/telegram/telegram.component.scss")).default]
        }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:paramtypes", [_ngrx_store__WEBPACK_IMPORTED_MODULE_3__["Store"],
            _angular_material_dialog__WEBPACK_IMPORTED_MODULE_4__["MatDialog"],
            _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormBuilder"]])
    ], TelegramComponent);
    return TelegramComponent;
}());



/***/ }),

/***/ "./src/app/home/channels/blocks/webhook/webhook.component.scss":
/*!*********************************************************************!*\
  !*** ./src/app/home/channels/blocks/webhook/webhook.component.scss ***!
  \*********************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("/*\n  Override SASS' handling of HSL(a) color functions, don't touch it and let CSS handle it itself.\n  This will enable the trick with variable alpha channels for CSS color variables (see below).\n*/\n/*\n  Function for defining (not only) vertical rhythm by multiplies of 12px\n    Examples:\n    width: size(2); (equals to \"width: 24px;\")\n    line-height: size(3); (equals to \"line-height: 36px;\")\n*/\n/*\n  Responsivity mixin for custom min-width styles\n    Examples:\n    @include break-from(450px) { ... }\n*/\n/*\n  Shared loading shimmer.\n  Keep size/radius/background-color in components so they can override per-use.\n*/\n:root {\n  /*\n    Usage:\n    - regular colors: \"color: var(--hub);\"\n    - transparent colors: \"color: hsla(var(--hub-hsl), 0.3);\" (mind the \"-hsl\" suffix in variable)\n  */\n  --hub: #84569f;\n  --hub-hsl: 278, 30%, 48%;\n  --hub-darker: hsl(278, 34%, 31%);\n  --hub-darker-hsl: 278, 34%, 31%;\n  --hub-transparent: hsla(278, 30%, 48%, 0.5);\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --enterprise: hsl(162, 24%, 38%);\n  --enterprise-hsl: 162, 24%, 38%;\n  --enterprise-darker: hsl(162, 26%, 26%);\n  --enterprise-darker-hsl: 162, 26%, 26%;\n  --vault: hsl(229, 25%, 45%);\n  --vault-hsl: 229, 25%, 45%;\n  --vault-darker: hsl(230, 28%, 31%);\n  --vault-darker-hsl: 230, 28%, 31%;\n  --secondary: hsl(0, 3%, 41%);\n  --secondary-hsl: 0, 3%, 41%;\n  --secondary-darker: hsl(0, 3%, 48%);\n  --secondary-darker-hsl: 0, 3%, 48%;\n  --text: hsl(0, 3%, 15%);\n  --text-hsl: 0, 3%, 15%;\n  --text-muted: hsl(0, 3%, 41%);\n  --text-muted-hsl: 0, 3%, 41%;\n  --text-light: hsl(0, 5%, 63%);\n  --text-light-hsl: 0, 5%, 63%;\n  --text-darker: hsl(0, 3%, 0%);\n  --card: hsl(0, 0%, 100%);\n  --card-hsl: 0, 0%, 100%;\n  --card-muted: hsl(0, 0%, 98%);\n  --card-muted-hsl: 0, 0%, 98%;\n  --card-transparent: hsla(0, 0%, 100%, 0.91);\n  --info: hsl(205, 74%, 53%);\n  --info-hsl: 205, 74%, 53%;\n  --info-darker: hsl(205, 71%, 41%);\n  --info-darker-hsl: 205, 71%, 41%;\n  --success: hsl(131, 31%, 52%);\n  --success-light: hsl(131, 100%, 90%);\n  --success-hsl: 131, 31%, 52%;\n  --success-darker: hsl(130, 35%, 39%);\n  --success-darker-hsl: 130, 35%, 39%;\n  --warning: hsl(47, 86%, 47%);\n  --warning-hsl: 47, 86%, 47%;\n  --alert: hsl(2, 58%, 48%);\n  --alert-darker: hsl(2, 63%, 36%);\n  --alert-darker-hsl: 2, 63%, 36%;\n  --alert-hsl: 2, 58%, 48%;\n  --gold: hsl(51, 100%, 48%);\n  --gold-darker: hsl(51, 100%, 36%);\n  --gold-darker-hsl: 51, 100%, 36%;\n  --gold-hsl: 51, 100%, 48%;\n  --bg: hsl(0, 5%, 93%);\n  --bg-hsl: 0, 5%, 93%;\n  --bg-muted: hsl(0, 4%, 89%);\n  --bg-muted-hsl: 0, 4%, 89%;\n  --bg-white: hsl(0, 0%, 100%);\n  --bg-white-hsl: 0, 0%, 100%;\n  --bg-active: hsla(0, 0%, 0%, 0.1);\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, #b255b4 58.33%, var(--oss) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, #b255b4 100%);\n  --border-gradient: linear-gradient(90deg, hsla(278, 30%, 48%, 1) 0%, rgb(241, 48, 41) 100%);\n  --device-active: hsla(131, 31%, 52%, 1);\n  --device-inactive: hsla(0, 3%, 41%, 1);\n  --device-idle: hsla(47, 86%, 47%, 1);\n  --device-motion: hsla(2, 58%, 48%, 1);\n  --marker: hsla(47, 86%, 47%, 1);\n  --link: var(--hub);\n  --media-controls: hsla(0, 0%, 100%, 1);\n  --media-controls-bg: hsla(0, 0%, 0%, 1);\n  --media-controls-bg-light: hsla(0, 0%, 0%, 0.7);\n  --media-bar-progress: hsla(0, 0%, 100%, 0.5);\n  --media-bar-hover: hsla(0, 0%, 100%, 0.8);\n  --media-bar-detection: hsla(278, 30%, 48%, 1);\n  --media-bar-detection-highlight: hsla(47, 86%, 47%, 1);\n  --radius: 4px;\n  --main-content-gutter: 24px;\n  --grid-columns: 1fr;\n}\n:root .game2reel {\n  --hub: hsl(49 100% 50%);\n  --hub-hsl: 49 100% 50%;\n  --hub-darker: hsl(49, 100%, 40%);\n  --hub-darker-hsl: 49, 100%, 40%;\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n}\n:root .wdc {\n  --hub: hsl(0 0% 50%);\n  --hub-hsl: 0 0% 50%;\n  --hub-darker: hsl(0, 0%, 0%);\n  --hub-darker-hsl: 0, 0%, 0%;\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n}\n@media only screen and (min-width: 769px) {\n  :root {\n    --main-content-gutter: 36px;\n  }\n}\n@media only screen and (min-width: 1216px) {\n  :root {\n    --main-content-gutter: 48px;\n  }\n}\nbody.dark-theme {\n  --text: hsl(0, 0%, 90%);\n  --text-hsl: 0, 0%, 90%;\n  --text-muted: hsl(0, 0%, 70%);\n  --text-muted-hsl: 0, 0%, 70%;\n  --text-light: hsl(0, 0%, 55%);\n  --text-light-hsl: 0, 0%, 55%;\n  --text-darker: hsl(0, 0%, 100%);\n  --card: hsl(0, 0%, 18%);\n  --card-hsl: 0, 0%, 18%;\n  --card-muted: hsl(0, 0%, 15%);\n  --card-muted-hsl: 0, 0%, 15%;\n  --card-transparent: hsla(0, 0%, 18%, 0.91);\n  --bg: hsl(0, 0%, 10%);\n  --bg-hsl: 0, 0%, 10%;\n  --bg-muted: hsl(0, 0%, 20%);\n  --bg-muted-hsl: 0, 0%, 20%;\n  --bg-white: hsl(0, 0%, 15%);\n  --bg-white-hsl: 0, 0%, 15%;\n  --bg-active: hsla(0, 0%, 100%, 0.1);\n  --link: hsl(0, 0%, 100%);\n}\nbody, .sidebar-panel, .block, .card, nav, header, .mat-card, .mat-dialog-container {\n  transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease;\n}\n/*\n  Usage:\n  @extend %box-shadow;\n*/\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi9hcHAva2VyYmVyb3Mubmcvc3JjL3Njc3MvX2FwcC52YXJpYWJsZXMuc2NzcyIsInNyYy9hcHAvaG9tZS9jaGFubmVscy9ibG9ja3Mvd2ViaG9vay93ZWJob29rLmNvbXBvbmVudC5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUdBOzs7Q0FBQTtBQU1BOzs7OztDQUFBO0FBNkNBOzs7O0NBQUE7QUFTQTs7O0NBQUE7QUEyQkE7RUFHRTs7OztHQUFBO0VBT0EsY0FBQTtFQUNBLHdCQUFBO0VBQ0EsZ0NBQUE7RUFDQSwrQkFBQTtFQUNBLDJDQUFBO0VBQ0EsdUJBQUE7RUFDQSxzQkFBQTtFQUNBLDhCQUFBO0VBQ0EsNkJBQUE7RUFFQSxnQ0FBQTtFQUNBLCtCQUFBO0VBQ0EsdUNBQUE7RUFDQSxzQ0FBQTtFQUNBLDJCQUFBO0VBQ0EsMEJBQUE7RUFDQSxrQ0FBQTtFQUNBLGlDQUFBO0VBRUEsNEJBQUE7RUFDQSwyQkFBQTtFQUNBLG1DQUFBO0VBQ0Esa0NBQUE7RUFFQSx1QkFBQTtFQUNBLHNCQUFBO0VBQ0EsNkJBQUE7RUFDQSw0QkFBQTtFQUNBLDZCQUFBO0VBQ0EsNEJBQUE7RUFDQSw2QkFBQTtFQUVBLHdCQUFBO0VBQ0EsdUJBQUE7RUFDQSw2QkFBQTtFQUNBLDRCQUFBO0VBQ0EsMkNBQUE7RUFFQSwwQkFBQTtFQUNBLHlCQUFBO0VBQ0EsaUNBQUE7RUFDQSxnQ0FBQTtFQUNBLDZCQUFBO0VBQ0Esb0NBQUE7RUFDQSw0QkFBQTtFQUNBLG9DQUFBO0VBQ0EsbUNBQUE7RUFDQSw0QkFBQTtFQUNBLDJCQUFBO0VBQ0EseUJBQUE7RUFDQSxnQ0FBQTtFQUNBLCtCQUFBO0VBQ0Esd0JBQUE7RUFDQSwwQkFBQTtFQUNBLGlDQUFBO0VBQ0EsZ0NBQUE7RUFDQSx5QkFBQTtFQUVBLHFCQUFBO0VBQ0Esb0JBQUE7RUFDQSwyQkFBQTtFQUNBLDBCQUFBO0VBQ0EsNEJBQUE7RUFDQSwyQkFBQTtFQUNBLGlDQUFBO0VBRUEsd0ZBQUE7RUFDQSw0RUFBQTtFQUVBLDJGQUFBO0VBRUEsdUNBQUE7RUFDQSxzQ0FBQTtFQUNBLG9DQUFBO0VBQ0EscUNBQUE7RUFFQSwrQkFBQTtFQUVBLGtCQUFBO0VBRUEsc0NBQUE7RUFDQSx1Q0FBQTtFQUNBLCtDQUFBO0VBQ0EsNENBQUE7RUFDQSx5Q0FBQTtFQUNBLDZDQUFBO0VBQ0Esc0RBQUE7RUFtQ0EsYUFBQTtFQUVBLDJCQUFBO0VBUUEsbUJBQUE7QUNoSUY7QURzRkU7RUFDRSx1QkFBQTtFQUNBLHNCQUFBO0VBQ0EsZ0NBQUE7RUFDQSwrQkFBQTtFQUNBLHVCQUFBO0VBQ0Esc0JBQUE7RUFDQSw4QkFBQTtFQUNBLDZCQUFBO0VBRUEsK0VBQUE7RUFDQSxzRkFBQTtBQ3JGSjtBRHdGRTtFQUNFLG9CQUFBO0VBQ0EsbUJBQUE7RUFDQSw0QkFBQTtFQUNBLDJCQUFBO0VBQ0EsdUJBQUE7RUFDQSxzQkFBQTtFQUNBLDhCQUFBO0VBQ0EsNkJBQUE7RUFFQSwrRUFBQTtFQUNBLHNGQUFBO0FDdkZKO0FENUZJO0VBdURKO0lBdUlJLDJCQUFBO0VDOUZGO0FBQ0Y7QUQzRkk7RUFpREo7SUEwSUksMkJBQUE7RUM1RkY7QUFDRjtBRG9HQTtFQUNFLHVCQUFBO0VBQ0Esc0JBQUE7RUFDQSw2QkFBQTtFQUNBLDRCQUFBO0VBQ0EsNkJBQUE7RUFDQSw0QkFBQTtFQUNBLCtCQUFBO0VBRUEsdUJBQUE7RUFDQSxzQkFBQTtFQUNBLDZCQUFBO0VBQ0EsNEJBQUE7RUFDQSwwQ0FBQTtFQUVBLHFCQUFBO0VBQ0Esb0JBQUE7RUFDQSwyQkFBQTtFQUNBLDBCQUFBO0VBQ0EsMkJBQUE7RUFDQSwwQkFBQTtFQUNBLG1DQUFBO0VBRUEsd0JBQUE7QUNwR0Y7QUR3R0E7RUFDRSwrRUFBQTtBQ3JHRjtBRDBHQTs7O0NBQUEiLCJmaWxlIjoic3JjL2FwcC9ob21lL2NoYW5uZWxzL2Jsb2Nrcy93ZWJob29rL3dlYmhvb2suY29tcG9uZW50LnNjc3MiLCJzb3VyY2VzQ29udGVudCI6WyJcbi8vID09PT09PT09PT0gRlVOQ1RJT05TICYgTUlYSU5TID09PT09PT09PT0gLy9cblxuLypcbiAgT3ZlcnJpZGUgU0FTUycgaGFuZGxpbmcgb2YgSFNMKGEpIGNvbG9yIGZ1bmN0aW9ucywgZG9uJ3QgdG91Y2ggaXQgYW5kIGxldCBDU1MgaGFuZGxlIGl0IGl0c2VsZi5cbiAgVGhpcyB3aWxsIGVuYWJsZSB0aGUgdHJpY2sgd2l0aCB2YXJpYWJsZSBhbHBoYSBjaGFubmVscyBmb3IgQ1NTIGNvbG9yIHZhcmlhYmxlcyAoc2VlIGJlbG93KS5cbiovXG5AZnVuY3Rpb24gaHNsYSgkYXJncy4uLikgeyBAcmV0dXJuICN7J2hzbGEoI3skYXJnc30pJ307IH1cblxuLypcbiAgRnVuY3Rpb24gZm9yIGRlZmluaW5nIChub3Qgb25seSkgdmVydGljYWwgcmh5dGhtIGJ5IG11bHRpcGxpZXMgb2YgMTJweFxuICAgIEV4YW1wbGVzOlxuICAgIHdpZHRoOiBzaXplKDIpOyAoZXF1YWxzIHRvIFwid2lkdGg6IDI0cHg7XCIpXG4gICAgbGluZS1oZWlnaHQ6IHNpemUoMyk7IChlcXVhbHMgdG8gXCJsaW5lLWhlaWdodDogMzZweDtcIilcbiovXG5AZnVuY3Rpb24gc2l6ZSgkbXVsdGlwbGllcikge1xuICBAcmV0dXJuICRtdWx0aXBsaWVyICogMTJweDtcbn1cblxuLy8gQnVsbWEgYnJlYWtwb2ludHNcbiRnYXA6IDMycHg7XG4kbW9iaWxlOiA0ODBweDtcbiR0YWJsZXQ6IDc2OXB4O1xuJGRlc2t0b3A6XHQ5NjBweCArICgyICogJGdhcCk7XG4kd2lkZXNjcmVlbjpcdDExNTJweCArICgyICogJGdhcCk7XG4kZnVsbGhkOiAxMzQ0cHggKyAoMiAqICRnYXApO1xuJHN1cGVyd2lkZTogMTkyMHB4ICsgKDIgKiAkZ2FwKTtcbiR1bHRyYXdpZGU6IDI0MDBweCArICgyICogJGdhcCk7XG5cbi8vIFJlc3BvbnNpdmUgbWl4aW4gKEJ1bG1hJ3MpXG5AbWl4aW4gYnJlYWsoJG1lZGlhKSB7XG4gIEBpZiAkbWVkaWEgPT0gbSB7XG4gICAgQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAkbW9iaWxlKSB7IEBjb250ZW50OyB9XG4gIH1cbiAgQGVsc2UgaWYgJG1lZGlhID09IHQge1xuICAgIEBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogJHRhYmxldCkgeyBAY29udGVudDsgfVxuICB9XG4gIEBlbHNlIGlmICRtZWRpYSA9PSBkIHtcbiAgICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICRkZXNrdG9wKSB7IEBjb250ZW50OyB9XG4gIH1cbiAgQGVsc2UgaWYgJG1lZGlhID09IHcge1xuICAgIEBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogJHdpZGVzY3JlZW4pIHsgQGNvbnRlbnQ7IH1cbiAgfVxuICBAZWxzZSBpZiAkbWVkaWEgPT0gZiB7XG4gICAgQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAkZnVsbGhkKSB7IEBjb250ZW50OyB9XG4gIH1cbiAgQGVsc2UgaWYgJG1lZGlhID09IHMge1xuICAgIEBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogJHN1cGVyd2lkZSkgeyBAY29udGVudDsgfVxuICB9XG4gIEBlbHNlIGlmICRtZWRpYSA9PSB1IHtcbiAgICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICR1bHRyYXdpZGUpIHsgQGNvbnRlbnQ7IH1cbiAgfVxufVxuXG4vKlxuICBSZXNwb25zaXZpdHkgbWl4aW4gZm9yIGN1c3RvbSBtaW4td2lkdGggc3R5bGVzXG4gICAgRXhhbXBsZXM6XG4gICAgQGluY2x1ZGUgYnJlYWstZnJvbSg0NTBweCkgeyAuLi4gfVxuKi9cbkBtaXhpbiBicmVhay1mcm9tKCRzaXplKSB7XG4gIEBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogJHNpemUpIHsgQGNvbnRlbnQ7IH1cbn1cblxuLypcbiAgU2hhcmVkIGxvYWRpbmcgc2hpbW1lci5cbiAgS2VlcCBzaXplL3JhZGl1cy9iYWNrZ3JvdW5kLWNvbG9yIGluIGNvbXBvbmVudHMgc28gdGhleSBjYW4gb3ZlcnJpZGUgcGVyLXVzZS5cbiovXG5AbWl4aW4gbG9hZGluZy1zaGltbWVyKFxuICAkZHVyYXRpb246IDJzLFxuICAkdGltaW5nOiBlYXNlLWluLW91dCxcbiAgJGFuZ2xlOiA5MGRlZyxcbiAgJHN0YXJ0OiBoc2xhKHZhcigtLWNhcmQtaHNsKSwgMC44MiksXG4gICRtaWRkbGU6IGhzbGEodmFyKC0tdGV4dC1saWdodC1oc2wpLCAwLjEyKSxcbiAgJGVuZDogaHNsYSh2YXIoLS1jYXJkLWhzbCksIDAuODIpLFxuICAkYmFja2dyb3VuZC1zaXplOiAyMDAlIDEwMCVcbikge1xuICBiYWNrZ3JvdW5kLWltYWdlOiBsaW5lYXItZ3JhZGllbnQoXG4gICAgJGFuZ2xlLFxuICAgICRzdGFydCAwJSxcbiAgICAkbWlkZGxlIDUwJSxcbiAgICAkZW5kIDEwMCVcbiAgKTtcbiAgYmFja2dyb3VuZC1zaXplOiAkYmFja2dyb3VuZC1zaXplO1xuICBhbmltYXRpb246IGxvYWRpbmctYW5pbWF0aW9uICRkdXJhdGlvbiAkdGltaW5nIGluZmluaXRlO1xuICB3aWxsLWNoYW5nZTogYmFja2dyb3VuZC1wb3NpdGlvbjtcbn1cblxuXG4vLyA9PT09PT09PT09IFZBUklBQkxFUyA9PT09PT09PT09IC8vXG5cbjpyb290IHtcblxuICAvLyAtLS0tLS0tLS0tIENPTE9SUyAtLS0tLS0tLS0tIC8vXG4gIC8qXG4gICAgVXNhZ2U6XG4gICAgLSByZWd1bGFyIGNvbG9yczogXCJjb2xvcjogdmFyKC0taHViKTtcIlxuICAgIC0gdHJhbnNwYXJlbnQgY29sb3JzOiBcImNvbG9yOiBoc2xhKHZhcigtLWh1Yi1oc2wpLCAwLjMpO1wiIChtaW5kIHRoZSBcIi1oc2xcIiBzdWZmaXggaW4gdmFyaWFibGUpXG4gICovXG5cbiAgLy8gSFVCXG4gIC0taHViOiAjODQ1NjlmO1xuICAtLWh1Yi1oc2w6IDI3OCwgMzAlLCA0OCU7XG4gIC0taHViLWRhcmtlcjogaHNsKDI3OCwgMzQlLCAzMSUpO1xuICAtLWh1Yi1kYXJrZXItaHNsOiAyNzgsIDM0JSwgMzElO1xuICAtLWh1Yi10cmFuc3BhcmVudDogaHNsYSgyNzgsIDMwJSwgNDglLCAwLjUpO1xuICAtLW9zczogaHNsKDIsIDQ4JSwgMzklKTtcbiAgLS1vc3MtaHNsOiAyLCA0OCUsIDM5JTtcbiAgLS1vc3MtZGFya2VyOiBoc2woMiwgNTIlLCAyNSUpO1xuICAtLW9zcy1kYXJrZXItaHNsOiAyLCA1MiUsIDI1JTtcblxuICAtLWVudGVycHJpc2U6IGhzbCgxNjIsIDI0JSwgMzglKTtcbiAgLS1lbnRlcnByaXNlLWhzbDogMTYyLCAyNCUsIDM4JTtcbiAgLS1lbnRlcnByaXNlLWRhcmtlcjogaHNsKDE2MiwgMjYlLCAyNiUpO1xuICAtLWVudGVycHJpc2UtZGFya2VyLWhzbDogMTYyLCAyNiUsIDI2JTtcbiAgLS12YXVsdDogaHNsKDIyOSwgMjUlLCA0NSUpO1xuICAtLXZhdWx0LWhzbDogMjI5LCAyNSUsIDQ1JTtcbiAgLS12YXVsdC1kYXJrZXI6IGhzbCgyMzAsIDI4JSwgMzElKTtcbiAgLS12YXVsdC1kYXJrZXItaHNsOiAyMzAsIDI4JSwgMzElO1xuXG4gIC0tc2Vjb25kYXJ5OiBoc2woMCwgMyUsIDQxJSk7XG4gIC0tc2Vjb25kYXJ5LWhzbDogMCwgMyUsIDQxJTtcbiAgLS1zZWNvbmRhcnktZGFya2VyOiBoc2woMCwgMyUsIDQ4JSk7XG4gIC0tc2Vjb25kYXJ5LWRhcmtlci1oc2w6IDAsIDMlLCA0OCU7XG5cbiAgLS10ZXh0OiBoc2woMCwgMyUsIDE1JSk7XG4gIC0tdGV4dC1oc2w6IDAsIDMlLCAxNSU7XG4gIC0tdGV4dC1tdXRlZDogaHNsKDAsIDMlLCA0MSUpO1xuICAtLXRleHQtbXV0ZWQtaHNsOiAwLCAzJSwgNDElO1xuICAtLXRleHQtbGlnaHQ6IGhzbCgwLCA1JSwgNjMlKTtcbiAgLS10ZXh0LWxpZ2h0LWhzbDogMCwgNSUsIDYzJTtcbiAgLS10ZXh0LWRhcmtlcjogaHNsKDAsIDMlLCAwJSk7XG5cbiAgLS1jYXJkOiBoc2woMCwgMCUsIDEwMCUpO1xuICAtLWNhcmQtaHNsOiAwLCAwJSwgMTAwJTtcbiAgLS1jYXJkLW11dGVkOiBoc2woMCwgMCUsIDk4JSk7XG4gIC0tY2FyZC1tdXRlZC1oc2w6IDAsIDAlLCA5OCU7XG4gIC0tY2FyZC10cmFuc3BhcmVudDogaHNsYSgwLCAwJSwgMTAwJSwgMC45MSk7XG5cbiAgLS1pbmZvOiBoc2woMjA1LCA3NCUsIDUzJSk7XG4gIC0taW5mby1oc2w6IDIwNSwgNzQlLCA1MyU7XG4gIC0taW5mby1kYXJrZXI6IGhzbCgyMDUsIDcxJSwgNDElKTtcbiAgLS1pbmZvLWRhcmtlci1oc2w6IDIwNSwgNzElLCA0MSU7XG4gIC0tc3VjY2VzczogaHNsKDEzMSwgMzElLCA1MiUpO1xuICAtLXN1Y2Nlc3MtbGlnaHQ6IGhzbCgxMzEsIDEwMCUsIDkwJSk7XG4gIC0tc3VjY2Vzcy1oc2w6IDEzMSwgMzElLCA1MiU7XG4gIC0tc3VjY2Vzcy1kYXJrZXI6IGhzbCgxMzAsIDM1JSwgMzklKTtcbiAgLS1zdWNjZXNzLWRhcmtlci1oc2w6IDEzMCwgMzUlLCAzOSU7XG4gIC0td2FybmluZzogaHNsKDQ3LCA4NiUsIDQ3JSk7XG4gIC0td2FybmluZy1oc2w6IDQ3LCA4NiUsIDQ3JTtcbiAgLS1hbGVydDogaHNsKDIsIDU4JSwgNDglKTtcbiAgLS1hbGVydC1kYXJrZXI6IGhzbCgyLCA2MyUsIDM2JSk7XG4gIC0tYWxlcnQtZGFya2VyLWhzbDogMiwgNjMlLCAzNiU7XG4gIC0tYWxlcnQtaHNsOiAyLCA1OCUsIDQ4JTtcbiAgLS1nb2xkOiBoc2woNTEsIDEwMCUsIDQ4JSk7XG4gIC0tZ29sZC1kYXJrZXI6IGhzbCg1MSwgMTAwJSwgMzYlKTtcbiAgLS1nb2xkLWRhcmtlci1oc2w6IDUxLCAxMDAlLCAzNiU7XG4gIC0tZ29sZC1oc2w6IDUxLCAxMDAlLCA0OCU7XG5cbiAgLS1iZzogaHNsKDAsIDUlLCA5MyUpO1xuICAtLWJnLWhzbDogMCwgNSUsIDkzJTtcbiAgLS1iZy1tdXRlZDogaHNsKDAsIDQlLCA4OSUpO1xuICAtLWJnLW11dGVkLWhzbDogMCwgNCUsIDg5JTtcbiAgLS1iZy13aGl0ZTogaHNsKDAsIDAlLCAxMDAlKTtcbiAgLS1iZy13aGl0ZS1oc2w6IDAsIDAlLCAxMDAlO1xuICAtLWJnLWFjdGl2ZTogaHNsYSgwLCAwJSwgMCUsIDAuMSk7XG5cbiAgLS11cHBlci1ncmFkaWVudDogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCAjYjI1NWI0IDU4LjMzJSwgdmFyKC0tb3NzKSAxMDAlKTtcbiAgLS11cHBlci1ncmFkaWVudC1tb2JpbGU6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgI2IyNTViNCAxMDAlKTtcblxuICAtLWJvcmRlci1ncmFkaWVudDogbGluZWFyLWdyYWRpZW50KDkwZGVnLCBoc2xhKDI3OCwgMzAlLCA0OCUsIDEpIDAlLCByZ2IoMjQxLCA0OCwgNDEpIDEwMCUpO1xuXG4gIC0tZGV2aWNlLWFjdGl2ZTogaHNsYSgxMzEsIDMxJSwgNTIlLCAxKTtcbiAgLS1kZXZpY2UtaW5hY3RpdmU6IGhzbGEoMCwgMyUsIDQxJSwgMSk7XG4gIC0tZGV2aWNlLWlkbGU6IGhzbGEoNDcsIDg2JSwgNDclLCAxKTtcbiAgLS1kZXZpY2UtbW90aW9uOiBoc2xhKDIsIDU4JSwgNDglLCAxKTtcblxuICAtLW1hcmtlcjogaHNsYSg0NywgODYlLCA0NyUsIDEpO1xuXG4gIC0tbGluazogdmFyKC0taHViKTtcblxuICAtLW1lZGlhLWNvbnRyb2xzOiBoc2xhKDAsIDAlLCAxMDAlLCAxKTtcbiAgLS1tZWRpYS1jb250cm9scy1iZzogaHNsYSgwLCAwJSwgMCUsIDEpO1xuICAtLW1lZGlhLWNvbnRyb2xzLWJnLWxpZ2h0OiBoc2xhKDAsIDAlLCAwJSwgMC43KTtcbiAgLS1tZWRpYS1iYXItcHJvZ3Jlc3M6IGhzbGEoMCwgMCUsIDEwMCUsIDAuNSk7XG4gIC0tbWVkaWEtYmFyLWhvdmVyOiBoc2xhKDAsIDAlLCAxMDAlLCAwLjgpO1xuICAtLW1lZGlhLWJhci1kZXRlY3Rpb246IGhzbGEoMjc4LCAzMCUsIDQ4JSwgMSk7XG4gIC0tbWVkaWEtYmFyLWRldGVjdGlvbi1oaWdobGlnaHQ6IGhzbGEoNDcsIDg2JSwgNDclLCAxKTtcblxuICAvLyBHQU1FMlJFRUxcbiAgLmdhbWUycmVlbCB7XG4gICAgLS1odWI6IGhzbCg0OSAxMDAlIDUwJSk7XG4gICAgLS1odWItaHNsOiA0OSAxMDAlIDUwJTtcbiAgICAtLWh1Yi1kYXJrZXI6IGhzbCg0OSwgMTAwJSwgNDAlKTtcbiAgICAtLWh1Yi1kYXJrZXItaHNsOiA0OSwgMTAwJSwgNDAlO1xuICAgIC0tb3NzOiBoc2woMiwgNDglLCAzOSUpO1xuICAgIC0tb3NzLWhzbDogMiwgNDglLCAzOSU7XG4gICAgLS1vc3MtZGFya2VyOiBoc2woMiwgNTIlLCAyNSUpO1xuICAgIC0tb3NzLWRhcmtlci1oc2w6IDIsIDUyJSwgMjUlO1xuXG4gICAgLS11cHBlci1ncmFkaWVudDogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCB2YXIoLS1odWItZGFya2VyKSAxMDAlKTtcbiAgICAtLXVwcGVyLWdyYWRpZW50LW1vYmlsZTogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCB2YXIoLS1odWItZGFya2VyKSAxMDAlKTtcbiAgfVxuXG4gIC53ZGMge1xuICAgIC0taHViOiBoc2woMCAwJSA1MCUpO1xuICAgIC0taHViLWhzbDogMCAwJSA1MCU7XG4gICAgLS1odWItZGFya2VyOiBoc2woMCwgMCUsIDAlKTtcbiAgICAtLWh1Yi1kYXJrZXItaHNsOiAwLCAwJSwgMCU7XG4gICAgLS1vc3M6IGhzbCgyLCA0OCUsIDM5JSk7XG4gICAgLS1vc3MtaHNsOiAyLCA0OCUsIDM5JTtcbiAgICAtLW9zcy1kYXJrZXI6IGhzbCgyLCA1MiUsIDI1JSk7XG4gICAgLS1vc3MtZGFya2VyLWhzbDogMiwgNTIlLCAyNSU7XG5cbiAgICAtLXVwcGVyLWdyYWRpZW50OiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsIHZhcigtLWh1Yi1kYXJrZXIpIDEwMCUpO1xuICAgIC0tdXBwZXItZ3JhZGllbnQtbW9iaWxlOiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsIHZhcigtLWh1Yi1kYXJrZXIpIDEwMCUpO1xuICB9XG5cblxuXG4gIC8vIC0tLS0tLS0tLS0gVUkgLS0tLS0tLS0tLSAvL1xuXG4gIC0tcmFkaXVzOiA0cHg7XG5cbiAgLS1tYWluLWNvbnRlbnQtZ3V0dGVyOiAyNHB4OyAvLyBtYXJnaW5zIGJldHdlZW4gbWFpbiBjb250ZW50IGFuZCBzaWRlYmFyL3ZpZXdwb3J0XG4gIEBpbmNsdWRlIGJyZWFrKHQpIHtcbiAgICAtLW1haW4tY29udGVudC1ndXR0ZXI6IDM2cHg7XG4gIH1cbiAgQGluY2x1ZGUgYnJlYWsodykge1xuICAgIC0tbWFpbi1jb250ZW50LWd1dHRlcjogNDhweDtcbiAgfVxuXG4gIC0tZ3JpZC1jb2x1bW5zOiAxZnI7XG5cbn1cblxuLy8gPT09PT09PT09PSBEQVJLIFRIRU1FID09PT09PT09PT0gLy9cblxuYm9keS5kYXJrLXRoZW1lIHtcbiAgLS10ZXh0OiBoc2woMCwgMCUsIDkwJSk7XG4gIC0tdGV4dC1oc2w6IDAsIDAlLCA5MCU7XG4gIC0tdGV4dC1tdXRlZDogaHNsKDAsIDAlLCA3MCUpO1xuICAtLXRleHQtbXV0ZWQtaHNsOiAwLCAwJSwgNzAlO1xuICAtLXRleHQtbGlnaHQ6IGhzbCgwLCAwJSwgNTUlKTtcbiAgLS10ZXh0LWxpZ2h0LWhzbDogMCwgMCUsIDU1JTtcbiAgLS10ZXh0LWRhcmtlcjogaHNsKDAsIDAlLCAxMDAlKTtcblxuICAtLWNhcmQ6IGhzbCgwLCAwJSwgMTglKTtcbiAgLS1jYXJkLWhzbDogMCwgMCUsIDE4JTtcbiAgLS1jYXJkLW11dGVkOiBoc2woMCwgMCUsIDE1JSk7XG4gIC0tY2FyZC1tdXRlZC1oc2w6IDAsIDAlLCAxNSU7XG4gIC0tY2FyZC10cmFuc3BhcmVudDogaHNsYSgwLCAwJSwgMTglLCAwLjkxKTtcblxuICAtLWJnOiBoc2woMCwgMCUsIDEwJSk7XG4gIC0tYmctaHNsOiAwLCAwJSwgMTAlO1xuICAtLWJnLW11dGVkOiBoc2woMCwgMCUsIDIwJSk7XG4gIC0tYmctbXV0ZWQtaHNsOiAwLCAwJSwgMjAlO1xuICAtLWJnLXdoaXRlOiBoc2woMCwgMCUsIDE1JSk7XG4gIC0tYmctd2hpdGUtaHNsOiAwLCAwJSwgMTUlO1xuICAtLWJnLWFjdGl2ZTogaHNsYSgwLCAwJSwgMTAwJSwgMC4xKTtcblxuICAtLWxpbms6IGhzbCgwLCAwJSwgMTAwJSk7XG59XG5cbi8vIFRoZW1lIHRyYW5zaXRpb24gZm9yIHNtb290aCBkYXJrIG1vZGUgc3dpdGNoaW5nXG5ib2R5LCAuc2lkZWJhci1wYW5lbCwgLmJsb2NrLCAuY2FyZCwgbmF2LCBoZWFkZXIsIC5tYXQtY2FyZCwgLm1hdC1kaWFsb2ctY29udGFpbmVyIHtcbiAgdHJhbnNpdGlvbjogYmFja2dyb3VuZC1jb2xvciAwLjNzIGVhc2UsIGNvbG9yIDAuM3MgZWFzZSwgYm9yZGVyLWNvbG9yIDAuM3MgZWFzZTtcbn1cblxuXG4vLyA9PT09PT09PT09IFBMQUNFSE9MREVSUyA9PT09PT09PT09IC8vXG4vKlxuICBVc2FnZTpcbiAgQGV4dGVuZCAlYm94LXNoYWRvdztcbiovXG5cbiVjYXJkLWhlYWRlci1zaGFkb3cge1xuICBib3gtc2hhZG93OiAwIDFweCAxcHggcmdiYSgwLCAwLCAwLCAwLjA3KTtcbn1cblxuJWNhcmQtZm9vdGVyLXNoYWRvdyB7XG4gIGJveC1zaGFkb3c6IDAgLTFweCAxcHggcmdiYSgwLCAwLCAwLCAwLjA3KTtcbn1cblxuJWJveC1zaGFkb3cge1xuICBib3gtc2hhZG93OiAwcHggNHB4IDRweCByZ2JhKDAsIDAsIDAsIDAuMDMpO1xufVxuXG4lYm94LXNoYWRvdy1iaWdnZXIge1xuICBib3gtc2hhZG93OiAwcHggNHB4IDM0cHggcmdiYSgwLCAwLCAwLCAwLjA0KSwgMHB4IDNweCA0cHggcmdiYSgwLCAwLCAwLCAwLjEpO1xufVxuXG4lbW9kYWwtc2hhZG93IHtcbiAgYm94LXNoYWRvdzogMHB4IDRweCAzNHB4IHJnYmEoMCwgMCwgMCwgMC4yNCksIDBweCAzcHggNHB4IHJnYmEoMCwgMCwgMCwgMC4yKTtcbn1cblxuJXRmeCB7XG4gIHRyYW5zaXRpb246IGFsbCAwLjFzO1xufVxuXG4ldGV4dC1lbGxpcHNpcyB7XG4gIG92ZXJmbG93OiBoaWRkZW47XG4gIHRleHQtb3ZlcmZsb3c6IGVsbGlwc2lzO1xuICB3aGl0ZS1zcGFjZTogbm93cmFwO1xufVxuXG4vLyBNaXhpbiBmb3IgY29tbW9uIGZsZXggc3R5bGVzXG5AbWl4aW4gZmxleC1zcGFjZSB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGp1c3RpZnktY29udGVudDogc3BhY2UtYmV0d2Vlbjtcbn1cblxuQG1peGluIGZsZXgtY2VudGVyIHtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG59XG5cbi8vIE1peGluIGZvciBidXR0b24gc3R5bGVzXG5AbWl4aW4gYnV0dG9uLXN0eWxlcygkYmctY29sb3IsICRib3JkZXItY29sb3IpIHtcbiAgcGFkZGluZzogc2l6ZSgwLjI1KSBzaXplKDEpO1xuICBib3gtc2l6aW5nOiBib3JkZXItYm94O1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAkYmctY29sb3I7XG4gIGNvbG9yOiB2YXIoLS1jYXJkKTtcbiAgYm9yZGVyLXJhZGl1czogdmFyKC0tcmFkaXVzKTtcbiAgYm9yZGVyLWJvdHRvbTogMnB4IHNvbGlkICRib3JkZXItY29sb3I7XG4gIHRyYW5zaXRpb246IGJhY2tncm91bmQtY29sb3IgMC4zcztcbiAgY3Vyc29yOiBwb2ludGVyO1xufVxuXG4vLyBNaXhpbiBmb3IgaWNvbiBzdHlsZXNcbkBtaXhpbiBpY29uLXN0eWxlcyB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGp1c3RpZnktY29udGVudDogY2VudGVyO1xuICBoZWlnaHQ6IHNpemUoMSk7XG4gIHdpZHRoOiBzaXplKDEpO1xufVxuXG4vLyBNaXhpbiBmb3IgaG92ZXIgc3R5bGVzXG5AbWl4aW4gaG92ZXItc3R5bGVzKCRiZy1jb2xvcikge1xuICAmOmhvdmVyIHtcbiAgICBib3JkZXI6IDA7XG4gICAgYmFja2dyb3VuZC1jb2xvcjogJGJnLWNvbG9yO1xuICB9XG59XG5cbkBtaXhpbiBlZGl0LWJ1dHRvbntcbiAgY29sb3I6IHZhcigtLWh1Yik7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGp1c3RpZnktY29udGVudDogY2VudGVyO1xuICBTdmdJY29ue1xuICAgIGN1cnNvcjogcG9pbnRlcjtcbiAgICBoZWlnaHQ6IHNpemUoMS4yNSk7XG4gICAgd2lkdGg6IHNpemUoMS4yNSk7XG4gICAgJjpob3ZlciwgJi4tLWFjdGl2ZXtcbiAgICAgIGNvbG9yOiB2YXIoLS1odWItZGFya2VyKTtcbiAgICB9XG4gIH1cbn1cbiIsIi8qXG4gIE92ZXJyaWRlIFNBU1MnIGhhbmRsaW5nIG9mIEhTTChhKSBjb2xvciBmdW5jdGlvbnMsIGRvbid0IHRvdWNoIGl0IGFuZCBsZXQgQ1NTIGhhbmRsZSBpdCBpdHNlbGYuXG4gIFRoaXMgd2lsbCBlbmFibGUgdGhlIHRyaWNrIHdpdGggdmFyaWFibGUgYWxwaGEgY2hhbm5lbHMgZm9yIENTUyBjb2xvciB2YXJpYWJsZXMgKHNlZSBiZWxvdykuXG4qL1xuLypcbiAgRnVuY3Rpb24gZm9yIGRlZmluaW5nIChub3Qgb25seSkgdmVydGljYWwgcmh5dGhtIGJ5IG11bHRpcGxpZXMgb2YgMTJweFxuICAgIEV4YW1wbGVzOlxuICAgIHdpZHRoOiBzaXplKDIpOyAoZXF1YWxzIHRvIFwid2lkdGg6IDI0cHg7XCIpXG4gICAgbGluZS1oZWlnaHQ6IHNpemUoMyk7IChlcXVhbHMgdG8gXCJsaW5lLWhlaWdodDogMzZweDtcIilcbiovXG4vKlxuICBSZXNwb25zaXZpdHkgbWl4aW4gZm9yIGN1c3RvbSBtaW4td2lkdGggc3R5bGVzXG4gICAgRXhhbXBsZXM6XG4gICAgQGluY2x1ZGUgYnJlYWstZnJvbSg0NTBweCkgeyAuLi4gfVxuKi9cbi8qXG4gIFNoYXJlZCBsb2FkaW5nIHNoaW1tZXIuXG4gIEtlZXAgc2l6ZS9yYWRpdXMvYmFja2dyb3VuZC1jb2xvciBpbiBjb21wb25lbnRzIHNvIHRoZXkgY2FuIG92ZXJyaWRlIHBlci11c2UuXG4qL1xuOnJvb3Qge1xuICAvKlxuICAgIFVzYWdlOlxuICAgIC0gcmVndWxhciBjb2xvcnM6IFwiY29sb3I6IHZhcigtLWh1Yik7XCJcbiAgICAtIHRyYW5zcGFyZW50IGNvbG9yczogXCJjb2xvcjogaHNsYSh2YXIoLS1odWItaHNsKSwgMC4zKTtcIiAobWluZCB0aGUgXCItaHNsXCIgc3VmZml4IGluIHZhcmlhYmxlKVxuICAqL1xuICAtLWh1YjogIzg0NTY5ZjtcbiAgLS1odWItaHNsOiAyNzgsIDMwJSwgNDglO1xuICAtLWh1Yi1kYXJrZXI6IGhzbCgyNzgsIDM0JSwgMzElKTtcbiAgLS1odWItZGFya2VyLWhzbDogMjc4LCAzNCUsIDMxJTtcbiAgLS1odWItdHJhbnNwYXJlbnQ6IGhzbGEoMjc4LCAzMCUsIDQ4JSwgMC41KTtcbiAgLS1vc3M6IGhzbCgyLCA0OCUsIDM5JSk7XG4gIC0tb3NzLWhzbDogMiwgNDglLCAzOSU7XG4gIC0tb3NzLWRhcmtlcjogaHNsKDIsIDUyJSwgMjUlKTtcbiAgLS1vc3MtZGFya2VyLWhzbDogMiwgNTIlLCAyNSU7XG4gIC0tZW50ZXJwcmlzZTogaHNsKDE2MiwgMjQlLCAzOCUpO1xuICAtLWVudGVycHJpc2UtaHNsOiAxNjIsIDI0JSwgMzglO1xuICAtLWVudGVycHJpc2UtZGFya2VyOiBoc2woMTYyLCAyNiUsIDI2JSk7XG4gIC0tZW50ZXJwcmlzZS1kYXJrZXItaHNsOiAxNjIsIDI2JSwgMjYlO1xuICAtLXZhdWx0OiBoc2woMjI5LCAyNSUsIDQ1JSk7XG4gIC0tdmF1bHQtaHNsOiAyMjksIDI1JSwgNDUlO1xuICAtLXZhdWx0LWRhcmtlcjogaHNsKDIzMCwgMjglLCAzMSUpO1xuICAtLXZhdWx0LWRhcmtlci1oc2w6IDIzMCwgMjglLCAzMSU7XG4gIC0tc2Vjb25kYXJ5OiBoc2woMCwgMyUsIDQxJSk7XG4gIC0tc2Vjb25kYXJ5LWhzbDogMCwgMyUsIDQxJTtcbiAgLS1zZWNvbmRhcnktZGFya2VyOiBoc2woMCwgMyUsIDQ4JSk7XG4gIC0tc2Vjb25kYXJ5LWRhcmtlci1oc2w6IDAsIDMlLCA0OCU7XG4gIC0tdGV4dDogaHNsKDAsIDMlLCAxNSUpO1xuICAtLXRleHQtaHNsOiAwLCAzJSwgMTUlO1xuICAtLXRleHQtbXV0ZWQ6IGhzbCgwLCAzJSwgNDElKTtcbiAgLS10ZXh0LW11dGVkLWhzbDogMCwgMyUsIDQxJTtcbiAgLS10ZXh0LWxpZ2h0OiBoc2woMCwgNSUsIDYzJSk7XG4gIC0tdGV4dC1saWdodC1oc2w6IDAsIDUlLCA2MyU7XG4gIC0tdGV4dC1kYXJrZXI6IGhzbCgwLCAzJSwgMCUpO1xuICAtLWNhcmQ6IGhzbCgwLCAwJSwgMTAwJSk7XG4gIC0tY2FyZC1oc2w6IDAsIDAlLCAxMDAlO1xuICAtLWNhcmQtbXV0ZWQ6IGhzbCgwLCAwJSwgOTglKTtcbiAgLS1jYXJkLW11dGVkLWhzbDogMCwgMCUsIDk4JTtcbiAgLS1jYXJkLXRyYW5zcGFyZW50OiBoc2xhKDAsIDAlLCAxMDAlLCAwLjkxKTtcbiAgLS1pbmZvOiBoc2woMjA1LCA3NCUsIDUzJSk7XG4gIC0taW5mby1oc2w6IDIwNSwgNzQlLCA1MyU7XG4gIC0taW5mby1kYXJrZXI6IGhzbCgyMDUsIDcxJSwgNDElKTtcbiAgLS1pbmZvLWRhcmtlci1oc2w6IDIwNSwgNzElLCA0MSU7XG4gIC0tc3VjY2VzczogaHNsKDEzMSwgMzElLCA1MiUpO1xuICAtLXN1Y2Nlc3MtbGlnaHQ6IGhzbCgxMzEsIDEwMCUsIDkwJSk7XG4gIC0tc3VjY2Vzcy1oc2w6IDEzMSwgMzElLCA1MiU7XG4gIC0tc3VjY2Vzcy1kYXJrZXI6IGhzbCgxMzAsIDM1JSwgMzklKTtcbiAgLS1zdWNjZXNzLWRhcmtlci1oc2w6IDEzMCwgMzUlLCAzOSU7XG4gIC0td2FybmluZzogaHNsKDQ3LCA4NiUsIDQ3JSk7XG4gIC0td2FybmluZy1oc2w6IDQ3LCA4NiUsIDQ3JTtcbiAgLS1hbGVydDogaHNsKDIsIDU4JSwgNDglKTtcbiAgLS1hbGVydC1kYXJrZXI6IGhzbCgyLCA2MyUsIDM2JSk7XG4gIC0tYWxlcnQtZGFya2VyLWhzbDogMiwgNjMlLCAzNiU7XG4gIC0tYWxlcnQtaHNsOiAyLCA1OCUsIDQ4JTtcbiAgLS1nb2xkOiBoc2woNTEsIDEwMCUsIDQ4JSk7XG4gIC0tZ29sZC1kYXJrZXI6IGhzbCg1MSwgMTAwJSwgMzYlKTtcbiAgLS1nb2xkLWRhcmtlci1oc2w6IDUxLCAxMDAlLCAzNiU7XG4gIC0tZ29sZC1oc2w6IDUxLCAxMDAlLCA0OCU7XG4gIC0tYmc6IGhzbCgwLCA1JSwgOTMlKTtcbiAgLS1iZy1oc2w6IDAsIDUlLCA5MyU7XG4gIC0tYmctbXV0ZWQ6IGhzbCgwLCA0JSwgODklKTtcbiAgLS1iZy1tdXRlZC1oc2w6IDAsIDQlLCA4OSU7XG4gIC0tYmctd2hpdGU6IGhzbCgwLCAwJSwgMTAwJSk7XG4gIC0tYmctd2hpdGUtaHNsOiAwLCAwJSwgMTAwJTtcbiAgLS1iZy1hY3RpdmU6IGhzbGEoMCwgMCUsIDAlLCAwLjEpO1xuICAtLXVwcGVyLWdyYWRpZW50OiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsICNiMjU1YjQgNTguMzMlLCB2YXIoLS1vc3MpIDEwMCUpO1xuICAtLXVwcGVyLWdyYWRpZW50LW1vYmlsZTogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCAjYjI1NWI0IDEwMCUpO1xuICAtLWJvcmRlci1ncmFkaWVudDogbGluZWFyLWdyYWRpZW50KDkwZGVnLCBoc2xhKDI3OCwgMzAlLCA0OCUsIDEpIDAlLCByZ2IoMjQxLCA0OCwgNDEpIDEwMCUpO1xuICAtLWRldmljZS1hY3RpdmU6IGhzbGEoMTMxLCAzMSUsIDUyJSwgMSk7XG4gIC0tZGV2aWNlLWluYWN0aXZlOiBoc2xhKDAsIDMlLCA0MSUsIDEpO1xuICAtLWRldmljZS1pZGxlOiBoc2xhKDQ3LCA4NiUsIDQ3JSwgMSk7XG4gIC0tZGV2aWNlLW1vdGlvbjogaHNsYSgyLCA1OCUsIDQ4JSwgMSk7XG4gIC0tbWFya2VyOiBoc2xhKDQ3LCA4NiUsIDQ3JSwgMSk7XG4gIC0tbGluazogdmFyKC0taHViKTtcbiAgLS1tZWRpYS1jb250cm9sczogaHNsYSgwLCAwJSwgMTAwJSwgMSk7XG4gIC0tbWVkaWEtY29udHJvbHMtYmc6IGhzbGEoMCwgMCUsIDAlLCAxKTtcbiAgLS1tZWRpYS1jb250cm9scy1iZy1saWdodDogaHNsYSgwLCAwJSwgMCUsIDAuNyk7XG4gIC0tbWVkaWEtYmFyLXByb2dyZXNzOiBoc2xhKDAsIDAlLCAxMDAlLCAwLjUpO1xuICAtLW1lZGlhLWJhci1ob3ZlcjogaHNsYSgwLCAwJSwgMTAwJSwgMC44KTtcbiAgLS1tZWRpYS1iYXItZGV0ZWN0aW9uOiBoc2xhKDI3OCwgMzAlLCA0OCUsIDEpO1xuICAtLW1lZGlhLWJhci1kZXRlY3Rpb24taGlnaGxpZ2h0OiBoc2xhKDQ3LCA4NiUsIDQ3JSwgMSk7XG4gIC0tcmFkaXVzOiA0cHg7XG4gIC0tbWFpbi1jb250ZW50LWd1dHRlcjogMjRweDtcbiAgLS1ncmlkLWNvbHVtbnM6IDFmcjtcbn1cbjpyb290IC5nYW1lMnJlZWwge1xuICAtLWh1YjogaHNsKDQ5IDEwMCUgNTAlKTtcbiAgLS1odWItaHNsOiA0OSAxMDAlIDUwJTtcbiAgLS1odWItZGFya2VyOiBoc2woNDksIDEwMCUsIDQwJSk7XG4gIC0taHViLWRhcmtlci1oc2w6IDQ5LCAxMDAlLCA0MCU7XG4gIC0tb3NzOiBoc2woMiwgNDglLCAzOSUpO1xuICAtLW9zcy1oc2w6IDIsIDQ4JSwgMzklO1xuICAtLW9zcy1kYXJrZXI6IGhzbCgyLCA1MiUsIDI1JSk7XG4gIC0tb3NzLWRhcmtlci1oc2w6IDIsIDUyJSwgMjUlO1xuICAtLXVwcGVyLWdyYWRpZW50OiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsIHZhcigtLWh1Yi1kYXJrZXIpIDEwMCUpO1xuICAtLXVwcGVyLWdyYWRpZW50LW1vYmlsZTogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCB2YXIoLS1odWItZGFya2VyKSAxMDAlKTtcbn1cbjpyb290IC53ZGMge1xuICAtLWh1YjogaHNsKDAgMCUgNTAlKTtcbiAgLS1odWItaHNsOiAwIDAlIDUwJTtcbiAgLS1odWItZGFya2VyOiBoc2woMCwgMCUsIDAlKTtcbiAgLS1odWItZGFya2VyLWhzbDogMCwgMCUsIDAlO1xuICAtLW9zczogaHNsKDIsIDQ4JSwgMzklKTtcbiAgLS1vc3MtaHNsOiAyLCA0OCUsIDM5JTtcbiAgLS1vc3MtZGFya2VyOiBoc2woMiwgNTIlLCAyNSUpO1xuICAtLW9zcy1kYXJrZXItaHNsOiAyLCA1MiUsIDI1JTtcbiAgLS11cHBlci1ncmFkaWVudDogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCB2YXIoLS1odWItZGFya2VyKSAxMDAlKTtcbiAgLS11cHBlci1ncmFkaWVudC1tb2JpbGU6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG59XG5AbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6IDc2OXB4KSB7XG4gIDpyb290IHtcbiAgICAtLW1haW4tY29udGVudC1ndXR0ZXI6IDM2cHg7XG4gIH1cbn1cbkBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogMTIxNnB4KSB7XG4gIDpyb290IHtcbiAgICAtLW1haW4tY29udGVudC1ndXR0ZXI6IDQ4cHg7XG4gIH1cbn1cblxuYm9keS5kYXJrLXRoZW1lIHtcbiAgLS10ZXh0OiBoc2woMCwgMCUsIDkwJSk7XG4gIC0tdGV4dC1oc2w6IDAsIDAlLCA5MCU7XG4gIC0tdGV4dC1tdXRlZDogaHNsKDAsIDAlLCA3MCUpO1xuICAtLXRleHQtbXV0ZWQtaHNsOiAwLCAwJSwgNzAlO1xuICAtLXRleHQtbGlnaHQ6IGhzbCgwLCAwJSwgNTUlKTtcbiAgLS10ZXh0LWxpZ2h0LWhzbDogMCwgMCUsIDU1JTtcbiAgLS10ZXh0LWRhcmtlcjogaHNsKDAsIDAlLCAxMDAlKTtcbiAgLS1jYXJkOiBoc2woMCwgMCUsIDE4JSk7XG4gIC0tY2FyZC1oc2w6IDAsIDAlLCAxOCU7XG4gIC0tY2FyZC1tdXRlZDogaHNsKDAsIDAlLCAxNSUpO1xuICAtLWNhcmQtbXV0ZWQtaHNsOiAwLCAwJSwgMTUlO1xuICAtLWNhcmQtdHJhbnNwYXJlbnQ6IGhzbGEoMCwgMCUsIDE4JSwgMC45MSk7XG4gIC0tYmc6IGhzbCgwLCAwJSwgMTAlKTtcbiAgLS1iZy1oc2w6IDAsIDAlLCAxMCU7XG4gIC0tYmctbXV0ZWQ6IGhzbCgwLCAwJSwgMjAlKTtcbiAgLS1iZy1tdXRlZC1oc2w6IDAsIDAlLCAyMCU7XG4gIC0tYmctd2hpdGU6IGhzbCgwLCAwJSwgMTUlKTtcbiAgLS1iZy13aGl0ZS1oc2w6IDAsIDAlLCAxNSU7XG4gIC0tYmctYWN0aXZlOiBoc2xhKDAsIDAlLCAxMDAlLCAwLjEpO1xuICAtLWxpbms6IGhzbCgwLCAwJSwgMTAwJSk7XG59XG5cbmJvZHksIC5zaWRlYmFyLXBhbmVsLCAuYmxvY2ssIC5jYXJkLCBuYXYsIGhlYWRlciwgLm1hdC1jYXJkLCAubWF0LWRpYWxvZy1jb250YWluZXIge1xuICB0cmFuc2l0aW9uOiBiYWNrZ3JvdW5kLWNvbG9yIDAuM3MgZWFzZSwgY29sb3IgMC4zcyBlYXNlLCBib3JkZXItY29sb3IgMC4zcyBlYXNlO1xufVxuXG4vKlxuICBVc2FnZTpcbiAgQGV4dGVuZCAlYm94LXNoYWRvdztcbiovIl19 */");

/***/ }),

/***/ "./src/app/home/channels/blocks/webhook/webhook.component.ts":
/*!*******************************************************************!*\
  !*** ./src/app/home/channels/blocks/webhook/webhook.component.ts ***!
  \*******************************************************************/
/*! exports provided: WebhookComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "WebhookComponent", function() { return WebhookComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/forms */ "./node_modules/@angular/forms/fesm5/forms.js");
/* harmony import */ var _ngrx_store__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @ngrx/store */ "./node_modules/@ngrx/store/fesm5/store.js");
/* harmony import */ var _angular_material_dialog__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/material/dialog */ "./node_modules/@angular/material/esm5/dialog.es5.js");
/* harmony import */ var _store__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../store */ "./src/app/home/channels/store/index.ts");
/* harmony import */ var _store_actions__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../store/actions */ "./src/app/home/channels/store/actions.ts");







var WebhookComponent = /** @class */ (function () {
    function WebhookComponent(store, dialog) {
        this.store = store;
        this.dialog = dialog;
        this.showInfo = true;
        this.showSettings = false;
        this.webhookChannel$ = this.store.select(_store__WEBPACK_IMPORTED_MODULE_5__["getWebhookChannel"]);
    }
    WebhookComponent.prototype.ngOnInit = function () {
        var _this = this;
        this.webhookForm = new _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormGroup"]({
            url: new _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormControl"]('', [_angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].required, this.webhookUrlValidator()])
        });
        this.webhookChannelSubscription = this.webhookChannel$.subscribe(function (webhook) {
            _this.webhookChannel = Object.assign({}, webhook);
            _this.webhookIsValid = _this.webhookChannel.valid;
            _this.webhookForm.get('url').setValue(_this.webhookChannel.url);
        });
        this.toggleEnable = this.toggleEnable.bind(this);
    };
    WebhookComponent.prototype.test = function () {
        this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_6__["TestChannel"]("webhook"));
        return false;
    };
    WebhookComponent.prototype.openSettings = function () {
        this.showSettings = true;
    };
    WebhookComponent.prototype.closeSettings = function () {
        this.showSettings = false;
    };
    WebhookComponent.prototype.openHelp = function () {
        this.requestInformation("webhook");
        /*let dialogRef = this.dialog.open(HelpComponent, {
          width: '80vw',
          height: 'auto',
          data: {
            videoId: '280796988'
          }
        });*/
    };
    WebhookComponent.prototype.updateWebhook = function () {
        if (this.webhookForm.valid) {
            if (!this.isDemo) {
                this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_6__["UpdateChannel"]({
                    channel: 'webhook',
                    payload: {
                        url: this.webhookForm.get('url').value,
                        valid: true
                    }
                }));
            }
            this.showSettings = false;
        }
    };
    WebhookComponent.prototype.toggleEnable = function (status) {
        if (!this.isDemo) {
            this.webhookChannel.enabled = status;
            this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_6__["UpdateChannel"]({
                channel: 'webhook',
                payload: {
                    enabled: this.webhookChannel.enabled
                }
            }));
        }
    };
    WebhookComponent.prototype.ngOnDestroy = function () {
        this.webhookChannelSubscription.unsubscribe();
    };
    WebhookComponent.prototype.webhookUrlValidator = function () {
        return function (control) {
            var value = (control.value || '').trim();
            if (!value) {
                return null;
            }
            var hasHttpSchemeWithSlashes = /^https?:\/\//i.test(value);
            if (!hasHttpSchemeWithSlashes) {
                return { invalidWebhookUrl: true };
            }
            try {
                var parsedUrl = new URL(value);
                var isHttp = parsedUrl.protocol === 'http:' || parsedUrl.protocol === 'https:';
                var hasHostname = !!parsedUrl.hostname;
                return isHttp && hasHostname ? null : { invalidWebhookUrl: true };
            }
            catch (_a) {
                return { invalidWebhookUrl: true };
            }
        };
    };
    WebhookComponent.ctorParameters = function () { return [
        { type: _ngrx_store__WEBPACK_IMPORTED_MODULE_3__["Store"] },
        { type: _angular_material_dialog__WEBPACK_IMPORTED_MODULE_4__["MatDialog"] }
    ]; };
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])(),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", Object)
    ], WebhookComponent.prototype, "isDemo", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])(),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", Object)
    ], WebhookComponent.prototype, "requestInformation", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])(),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", Boolean)
    ], WebhookComponent.prototype, "showInfo", void 0);
    WebhookComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
            selector: 'Webhook',
            template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! raw-loader!./webhook.component.html */ "./node_modules/raw-loader/dist/cjs.js!./src/app/home/channels/blocks/webhook/webhook.component.html")).default,
            styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! ./webhook.component.scss */ "./src/app/home/channels/blocks/webhook/webhook.component.scss")).default]
        }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:paramtypes", [_ngrx_store__WEBPACK_IMPORTED_MODULE_3__["Store"],
            _angular_material_dialog__WEBPACK_IMPORTED_MODULE_4__["MatDialog"]])
    ], WebhookComponent);
    return WebhookComponent;
}());



/***/ }),

/***/ "./src/app/home/channels/channels.component.scss":
/*!*******************************************************!*\
  !*** ./src/app/home/channels/channels.component.scss ***!
  \*******************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("/*\n  Override SASS' handling of HSL(a) color functions, don't touch it and let CSS handle it itself.\n  This will enable the trick with variable alpha channels for CSS color variables (see below).\n*/\n/*\n  Function for defining (not only) vertical rhythm by multiplies of 12px\n    Examples:\n    width: size(2); (equals to \"width: 24px;\")\n    line-height: size(3); (equals to \"line-height: 36px;\")\n*/\n/*\n  Responsivity mixin for custom min-width styles\n    Examples:\n    @include break-from(450px) { ... }\n*/\n/*\n  Shared loading shimmer.\n  Keep size/radius/background-color in components so they can override per-use.\n*/\n:root {\n  /*\n    Usage:\n    - regular colors: \"color: var(--hub);\"\n    - transparent colors: \"color: hsla(var(--hub-hsl), 0.3);\" (mind the \"-hsl\" suffix in variable)\n  */\n  --hub: #84569f;\n  --hub-hsl: 278, 30%, 48%;\n  --hub-darker: hsl(278, 34%, 31%);\n  --hub-darker-hsl: 278, 34%, 31%;\n  --hub-transparent: hsla(278, 30%, 48%, 0.5);\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --enterprise: hsl(162, 24%, 38%);\n  --enterprise-hsl: 162, 24%, 38%;\n  --enterprise-darker: hsl(162, 26%, 26%);\n  --enterprise-darker-hsl: 162, 26%, 26%;\n  --vault: hsl(229, 25%, 45%);\n  --vault-hsl: 229, 25%, 45%;\n  --vault-darker: hsl(230, 28%, 31%);\n  --vault-darker-hsl: 230, 28%, 31%;\n  --secondary: hsl(0, 3%, 41%);\n  --secondary-hsl: 0, 3%, 41%;\n  --secondary-darker: hsl(0, 3%, 48%);\n  --secondary-darker-hsl: 0, 3%, 48%;\n  --text: hsl(0, 3%, 15%);\n  --text-hsl: 0, 3%, 15%;\n  --text-muted: hsl(0, 3%, 41%);\n  --text-muted-hsl: 0, 3%, 41%;\n  --text-light: hsl(0, 5%, 63%);\n  --text-light-hsl: 0, 5%, 63%;\n  --text-darker: hsl(0, 3%, 0%);\n  --card: hsl(0, 0%, 100%);\n  --card-hsl: 0, 0%, 100%;\n  --card-muted: hsl(0, 0%, 98%);\n  --card-muted-hsl: 0, 0%, 98%;\n  --card-transparent: hsla(0, 0%, 100%, 0.91);\n  --info: hsl(205, 74%, 53%);\n  --info-hsl: 205, 74%, 53%;\n  --info-darker: hsl(205, 71%, 41%);\n  --info-darker-hsl: 205, 71%, 41%;\n  --success: hsl(131, 31%, 52%);\n  --success-light: hsl(131, 100%, 90%);\n  --success-hsl: 131, 31%, 52%;\n  --success-darker: hsl(130, 35%, 39%);\n  --success-darker-hsl: 130, 35%, 39%;\n  --warning: hsl(47, 86%, 47%);\n  --warning-hsl: 47, 86%, 47%;\n  --alert: hsl(2, 58%, 48%);\n  --alert-darker: hsl(2, 63%, 36%);\n  --alert-darker-hsl: 2, 63%, 36%;\n  --alert-hsl: 2, 58%, 48%;\n  --gold: hsl(51, 100%, 48%);\n  --gold-darker: hsl(51, 100%, 36%);\n  --gold-darker-hsl: 51, 100%, 36%;\n  --gold-hsl: 51, 100%, 48%;\n  --bg: hsl(0, 5%, 93%);\n  --bg-hsl: 0, 5%, 93%;\n  --bg-muted: hsl(0, 4%, 89%);\n  --bg-muted-hsl: 0, 4%, 89%;\n  --bg-white: hsl(0, 0%, 100%);\n  --bg-white-hsl: 0, 0%, 100%;\n  --bg-active: hsla(0, 0%, 0%, 0.1);\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, #b255b4 58.33%, var(--oss) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, #b255b4 100%);\n  --border-gradient: linear-gradient(90deg, hsla(278, 30%, 48%, 1) 0%, rgb(241, 48, 41) 100%);\n  --device-active: hsla(131, 31%, 52%, 1);\n  --device-inactive: hsla(0, 3%, 41%, 1);\n  --device-idle: hsla(47, 86%, 47%, 1);\n  --device-motion: hsla(2, 58%, 48%, 1);\n  --marker: hsla(47, 86%, 47%, 1);\n  --link: var(--hub);\n  --media-controls: hsla(0, 0%, 100%, 1);\n  --media-controls-bg: hsla(0, 0%, 0%, 1);\n  --media-controls-bg-light: hsla(0, 0%, 0%, 0.7);\n  --media-bar-progress: hsla(0, 0%, 100%, 0.5);\n  --media-bar-hover: hsla(0, 0%, 100%, 0.8);\n  --media-bar-detection: hsla(278, 30%, 48%, 1);\n  --media-bar-detection-highlight: hsla(47, 86%, 47%, 1);\n  --radius: 4px;\n  --main-content-gutter: 24px;\n  --grid-columns: 1fr;\n}\n:root .game2reel {\n  --hub: hsl(49 100% 50%);\n  --hub-hsl: 49 100% 50%;\n  --hub-darker: hsl(49, 100%, 40%);\n  --hub-darker-hsl: 49, 100%, 40%;\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n}\n:root .wdc {\n  --hub: hsl(0 0% 50%);\n  --hub-hsl: 0 0% 50%;\n  --hub-darker: hsl(0, 0%, 0%);\n  --hub-darker-hsl: 0, 0%, 0%;\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n}\n@media only screen and (min-width: 769px) {\n  :root {\n    --main-content-gutter: 36px;\n  }\n}\n@media only screen and (min-width: 1216px) {\n  :root {\n    --main-content-gutter: 48px;\n  }\n}\nbody.dark-theme {\n  --text: hsl(0, 0%, 90%);\n  --text-hsl: 0, 0%, 90%;\n  --text-muted: hsl(0, 0%, 70%);\n  --text-muted-hsl: 0, 0%, 70%;\n  --text-light: hsl(0, 0%, 55%);\n  --text-light-hsl: 0, 0%, 55%;\n  --text-darker: hsl(0, 0%, 100%);\n  --card: hsl(0, 0%, 18%);\n  --card-hsl: 0, 0%, 18%;\n  --card-muted: hsl(0, 0%, 15%);\n  --card-muted-hsl: 0, 0%, 15%;\n  --card-transparent: hsla(0, 0%, 18%, 0.91);\n  --bg: hsl(0, 0%, 10%);\n  --bg-hsl: 0, 0%, 10%;\n  --bg-muted: hsl(0, 0%, 20%);\n  --bg-muted-hsl: 0, 0%, 20%;\n  --bg-white: hsl(0, 0%, 15%);\n  --bg-white-hsl: 0, 0%, 15%;\n  --bg-active: hsla(0, 0%, 100%, 0.1);\n  --link: hsl(0, 0%, 100%);\n}\nbody, .sidebar-panel, .block, .card, nav, header, .mat-card, .mat-dialog-container {\n  transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease;\n}\n/*\n  Usage:\n  @extend %box-shadow;\n*/\n.channels .channel-item .actions {\n  box-shadow: 0 -1px 1px rgba(0, 0, 0, 0.07);\n}\n.channels .channel-item {\n  box-shadow: 0px 4px 34px rgba(0, 0, 0, 0.04), 0px 3px 4px rgba(0, 0, 0, 0.1);\n}\n.channels InfoBox {\n  display: grid;\n  margin: 0 0 24px 0;\n}\n.channels .placeholder {\n  margin: 36px 0 0 0;\n}\n.channels .grid-container {\n  --gapV: 24px;\n}\n@media only screen and (min-width: 580px) {\n  .channels .grid-container {\n    --columns: 2;\n    --gapH: 24px;\n  }\n}\n@media only screen and (min-width: 769px) {\n  .channels .grid-container {\n    --columns: 1;\n  }\n}\n@media only screen and (min-width: 840px) {\n  .channels .grid-container {\n    --columns: 2;\n  }\n}\n@media only screen and (min-width: 1216px) {\n  .channels .grid-container {\n    --columns: 3;\n  }\n}\n@media only screen and (min-width: 1408px) {\n  .channels .grid-container {\n    --columns: 4;\n  }\n}\n.channels .channel-item {\n  border-radius: var(--radius);\n  overflow: auto;\n  height: 285px;\n}\n.channels .channel-item .channel {\n  height: 100%;\n}\n.channels .channel-item .channel .view {\n  height: 100%;\n  display: flex;\n  flex-direction: column;\n}\n.channels .channel-item .channel .settings {\n  height: 100%;\n}\n.channels .channel-item .channel .settings form {\n  height: 100%;\n}\n.channels .channel-item .channel .settings .header {\n  padding: 12px 24px;\n  text-align: left;\n  overflow-y: auto;\n}\n.channels .channel-item InputField {\n  width: 100%;\n}\n.channels .channel-item form {\n  display: flex;\n  flex-direction: column;\n  position: relative;\n}\n.channels .channel-item .close-settings {\n  position: absolute;\n  right: 15px;\n  top: 5px;\n  cursor: pointer;\n  transform: rotate(45deg);\n  font-size: 35px;\n  color: var(--text-muted);\n}\n.channels .channel-item .header {\n  flex: 1 1 100%;\n  background: var(--card);\n  padding: 36px 24px;\n  text-align: center;\n}\n.channels .channel-item .header .logo {\n  height: 60px;\n  display: flex;\n}\n.channels .channel-item .header .logo img {\n  margin: auto;\n}\n.channels .channel-item .header h1 {\n  font-weight: 600;\n  font-size: 17px;\n  line-height: 24px;\n  color: var(--text);\n  margin: 18px 0 12px;\n}\n.channels .channel-item .header p {\n  font-size: 13px;\n  line-height: 18px;\n  color: var(--text-muted);\n  margin: 0;\n}\n.channels .channel-item .actions {\n  background: var(--card-muted);\n  display: flex;\n  align-items: center;\n  padding: 12px;\n  line-height: 36px;\n}\n.channels .channel-item .actions .left {\n  display: flex;\n  flex: auto;\n  font-size: 15px;\n}\n.channels .channel-item .actions .left SliderField {\n  margin: 0 12px;\n  display: flex;\n  align-items: center;\n}\n.channels .channel-item .actions .left BlockButton {\n  cursor: pointer;\n  margin-right: 10px;\n}\n.channels .channel-item .actions .right {\n  display: flex;\n  flex: auto;\n  justify-content: flex-end;\n}\n.channels .channel-item .actions .right BlockButton {\n  padding-left: 5px;\n  cursor: pointer;\n}\n.channels .channel-item .actions .right ButtonField {\n  cursor: pointer;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi9hcHAva2VyYmVyb3Mubmcvc3JjL3Njc3MvX2FwcC52YXJpYWJsZXMuc2NzcyIsInNyYy9hcHAvaG9tZS9jaGFubmVscy9jaGFubmVscy5jb21wb25lbnQuc2NzcyIsIi9hcHAva2VyYmVyb3Mubmcvc3JjL2FwcC9ob21lL2NoYW5uZWxzL2NoYW5uZWxzLmNvbXBvbmVudC5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUdBOzs7Q0FBQTtBQU1BOzs7OztDQUFBO0FBNkNBOzs7O0NBQUE7QUFTQTs7O0NBQUE7QUEyQkE7RUFHRTs7OztHQUFBO0VBT0EsY0FBQTtFQUNBLHdCQUFBO0VBQ0EsZ0NBQUE7RUFDQSwrQkFBQTtFQUNBLDJDQUFBO0VBQ0EsdUJBQUE7RUFDQSxzQkFBQTtFQUNBLDhCQUFBO0VBQ0EsNkJBQUE7RUFFQSxnQ0FBQTtFQUNBLCtCQUFBO0VBQ0EsdUNBQUE7RUFDQSxzQ0FBQTtFQUNBLDJCQUFBO0VBQ0EsMEJBQUE7RUFDQSxrQ0FBQTtFQUNBLGlDQUFBO0VBRUEsNEJBQUE7RUFDQSwyQkFBQTtFQUNBLG1DQUFBO0VBQ0Esa0NBQUE7RUFFQSx1QkFBQTtFQUNBLHNCQUFBO0VBQ0EsNkJBQUE7RUFDQSw0QkFBQTtFQUNBLDZCQUFBO0VBQ0EsNEJBQUE7RUFDQSw2QkFBQTtFQUVBLHdCQUFBO0VBQ0EsdUJBQUE7RUFDQSw2QkFBQTtFQUNBLDRCQUFBO0VBQ0EsMkNBQUE7RUFFQSwwQkFBQTtFQUNBLHlCQUFBO0VBQ0EsaUNBQUE7RUFDQSxnQ0FBQTtFQUNBLDZCQUFBO0VBQ0Esb0NBQUE7RUFDQSw0QkFBQTtFQUNBLG9DQUFBO0VBQ0EsbUNBQUE7RUFDQSw0QkFBQTtFQUNBLDJCQUFBO0VBQ0EseUJBQUE7RUFDQSxnQ0FBQTtFQUNBLCtCQUFBO0VBQ0Esd0JBQUE7RUFDQSwwQkFBQTtFQUNBLGlDQUFBO0VBQ0EsZ0NBQUE7RUFDQSx5QkFBQTtFQUVBLHFCQUFBO0VBQ0Esb0JBQUE7RUFDQSwyQkFBQTtFQUNBLDBCQUFBO0VBQ0EsNEJBQUE7RUFDQSwyQkFBQTtFQUNBLGlDQUFBO0VBRUEsd0ZBQUE7RUFDQSw0RUFBQTtFQUVBLDJGQUFBO0VBRUEsdUNBQUE7RUFDQSxzQ0FBQTtFQUNBLG9DQUFBO0VBQ0EscUNBQUE7RUFFQSwrQkFBQTtFQUVBLGtCQUFBO0VBRUEsc0NBQUE7RUFDQSx1Q0FBQTtFQUNBLCtDQUFBO0VBQ0EsNENBQUE7RUFDQSx5Q0FBQTtFQUNBLDZDQUFBO0VBQ0Esc0RBQUE7RUFtQ0EsYUFBQTtFQUVBLDJCQUFBO0VBUUEsbUJBQUE7QUNoSUY7QURzRkU7RUFDRSx1QkFBQTtFQUNBLHNCQUFBO0VBQ0EsZ0NBQUE7RUFDQSwrQkFBQTtFQUNBLHVCQUFBO0VBQ0Esc0JBQUE7RUFDQSw4QkFBQTtFQUNBLDZCQUFBO0VBRUEsK0VBQUE7RUFDQSxzRkFBQTtBQ3JGSjtBRHdGRTtFQUNFLG9CQUFBO0VBQ0EsbUJBQUE7RUFDQSw0QkFBQTtFQUNBLDJCQUFBO0VBQ0EsdUJBQUE7RUFDQSxzQkFBQTtFQUNBLDhCQUFBO0VBQ0EsNkJBQUE7RUFFQSwrRUFBQTtFQUNBLHNGQUFBO0FDdkZKO0FENUZJO0VBdURKO0lBdUlJLDJCQUFBO0VDOUZGO0FBQ0Y7QUQzRkk7RUFpREo7SUEwSUksMkJBQUE7RUM1RkY7QUFDRjtBRG9HQTtFQUNFLHVCQUFBO0VBQ0Esc0JBQUE7RUFDQSw2QkFBQTtFQUNBLDRCQUFBO0VBQ0EsNkJBQUE7RUFDQSw0QkFBQTtFQUNBLCtCQUFBO0VBRUEsdUJBQUE7RUFDQSxzQkFBQTtFQUNBLDZCQUFBO0VBQ0EsNEJBQUE7RUFDQSwwQ0FBQTtFQUVBLHFCQUFBO0VBQ0Esb0JBQUE7RUFDQSwyQkFBQTtFQUNBLDBCQUFBO0VBQ0EsMkJBQUE7RUFDQSwwQkFBQTtFQUNBLG1DQUFBO0VBRUEsd0JBQUE7QUNwR0Y7QUR3R0E7RUFDRSwrRUFBQTtBQ3JHRjtBRDBHQTs7O0NBQUE7QUFTQTtFQUNFLDBDQUFBO0FDNUdGO0FEbUhBO0VBQ0UsNEVBQUE7QUNoSEY7QUM1S0U7RUFDRSxhQUFBO0VBQ0Esa0JBQUE7QUQrS0o7QUM1S0U7RUFDRSxrQkFBQTtBRDhLSjtBQzNLRTtFQUNFLFlBQUE7QUQ2S0o7QUQvSEU7RUUvQ0E7SUFFK0IsWUFBQTtJQUFjLFlBQUE7RURpTDdDO0FBQ0Y7QUQ5Skk7RUV0QkY7SUFHc0IsWUFBQTtFRHFMdEI7QUFDRjtBRDFJRTtFRS9DQTtJQUkrQixZQUFBO0VEeUwvQjtBQUNGO0FEbEtJO0VFNUJGO0lBS3NCLFlBQUE7RUQ2THRCO0FBQ0Y7QURwS0k7RUUvQkY7SUFNc0IsWUFBQTtFRGlNdEI7QUFDRjtBQzlMRTtFQUVFLDRCQUFBO0VBQ0EsY0FBQTtFQUNBLGFBQUE7QUQrTEo7QUM3TEk7RUFDRSxZQUFBO0FEK0xOO0FDNUxNO0VBQ0UsWUFBQTtFQUNBLGFBQUE7RUFDQSxzQkFBQTtBRDhMUjtBQzFMTTtFQUNFLFlBQUE7QUQ0TFI7QUMzTFE7RUFBTyxZQUFBO0FEOExmO0FDN0xRO0VBQ0Usa0JBQUE7RUFDQSxnQkFBQTtFQUNBLGdCQUFBO0FEK0xWO0FDekxJO0VBQ0UsV0FBQTtBRDJMTjtBQ3hMSTtFQUNFLGFBQUE7RUFDQSxzQkFBQTtFQUNBLGtCQUFBO0FEMExOO0FDdkxJO0VBQ0Usa0JBQUE7RUFDQSxXQUFBO0VBQ0EsUUFBQTtFQUNBLGVBQUE7RUFDQSx3QkFBQTtFQUNBLGVBQUE7RUFDQSx3QkFBQTtBRHlMTjtBQ3JMSTtFQUNFLGNBQUE7RUFDQSx1QkFBQTtFQUNBLGtCQUFBO0VBQ0Esa0JBQUE7QUR1TE47QUN0TE07RUFDRSxZQUFBO0VBQ0EsYUFBQTtBRHdMUjtBQ3ZMUTtFQUFNLFlBQUE7QUQwTGQ7QUN4TE07RUFDRSxnQkFBQTtFQUNBLGVBQUE7RUFDQSxpQkFBQTtFQUNBLGtCQUFBO0VBQ0EsbUJBQUE7QUQwTFI7QUN4TE07RUFDRSxlQUFBO0VBQ0EsaUJBQUE7RUFDQSx3QkFBQTtFQUNBLFNBQUE7QUQwTFI7QUNyTEk7RUFFRSw2QkFBQTtFQUNBLGFBQUE7RUFDQSxtQkFBQTtFQUNBLGFBQUE7RUFDQSxpQkFBQTtBRHNMTjtBQ3JMTTtFQUNFLGFBQUE7RUFDQSxVQUFBO0VBQ0EsZUFBQTtBRHVMUjtBQ3RMUTtFQUNFLGNBQUE7RUFDQSxhQUFBO0VBQ0EsbUJBQUE7QUR3TFY7QUN0TFE7RUFDRSxlQUFBO0VBQ0Esa0JBQUE7QUR3TFY7QUNyTE07RUFDRSxhQUFBO0VBQ0EsVUFBQTtFQUNBLHlCQUFBO0FEdUxSO0FDdExRO0VBQ0UsaUJBQUE7RUFDQSxlQUFBO0FEd0xWO0FDdExRO0VBQ0UsZUFBQTtBRHdMViIsImZpbGUiOiJzcmMvYXBwL2hvbWUvY2hhbm5lbHMvY2hhbm5lbHMuY29tcG9uZW50LnNjc3MiLCJzb3VyY2VzQ29udGVudCI6WyJcbi8vID09PT09PT09PT0gRlVOQ1RJT05TICYgTUlYSU5TID09PT09PT09PT0gLy9cblxuLypcbiAgT3ZlcnJpZGUgU0FTUycgaGFuZGxpbmcgb2YgSFNMKGEpIGNvbG9yIGZ1bmN0aW9ucywgZG9uJ3QgdG91Y2ggaXQgYW5kIGxldCBDU1MgaGFuZGxlIGl0IGl0c2VsZi5cbiAgVGhpcyB3aWxsIGVuYWJsZSB0aGUgdHJpY2sgd2l0aCB2YXJpYWJsZSBhbHBoYSBjaGFubmVscyBmb3IgQ1NTIGNvbG9yIHZhcmlhYmxlcyAoc2VlIGJlbG93KS5cbiovXG5AZnVuY3Rpb24gaHNsYSgkYXJncy4uLikgeyBAcmV0dXJuICN7J2hzbGEoI3skYXJnc30pJ307IH1cblxuLypcbiAgRnVuY3Rpb24gZm9yIGRlZmluaW5nIChub3Qgb25seSkgdmVydGljYWwgcmh5dGhtIGJ5IG11bHRpcGxpZXMgb2YgMTJweFxuICAgIEV4YW1wbGVzOlxuICAgIHdpZHRoOiBzaXplKDIpOyAoZXF1YWxzIHRvIFwid2lkdGg6IDI0cHg7XCIpXG4gICAgbGluZS1oZWlnaHQ6IHNpemUoMyk7IChlcXVhbHMgdG8gXCJsaW5lLWhlaWdodDogMzZweDtcIilcbiovXG5AZnVuY3Rpb24gc2l6ZSgkbXVsdGlwbGllcikge1xuICBAcmV0dXJuICRtdWx0aXBsaWVyICogMTJweDtcbn1cblxuLy8gQnVsbWEgYnJlYWtwb2ludHNcbiRnYXA6IDMycHg7XG4kbW9iaWxlOiA0ODBweDtcbiR0YWJsZXQ6IDc2OXB4O1xuJGRlc2t0b3A6XHQ5NjBweCArICgyICogJGdhcCk7XG4kd2lkZXNjcmVlbjpcdDExNTJweCArICgyICogJGdhcCk7XG4kZnVsbGhkOiAxMzQ0cHggKyAoMiAqICRnYXApO1xuJHN1cGVyd2lkZTogMTkyMHB4ICsgKDIgKiAkZ2FwKTtcbiR1bHRyYXdpZGU6IDI0MDBweCArICgyICogJGdhcCk7XG5cbi8vIFJlc3BvbnNpdmUgbWl4aW4gKEJ1bG1hJ3MpXG5AbWl4aW4gYnJlYWsoJG1lZGlhKSB7XG4gIEBpZiAkbWVkaWEgPT0gbSB7XG4gICAgQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAkbW9iaWxlKSB7IEBjb250ZW50OyB9XG4gIH1cbiAgQGVsc2UgaWYgJG1lZGlhID09IHQge1xuICAgIEBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogJHRhYmxldCkgeyBAY29udGVudDsgfVxuICB9XG4gIEBlbHNlIGlmICRtZWRpYSA9PSBkIHtcbiAgICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICRkZXNrdG9wKSB7IEBjb250ZW50OyB9XG4gIH1cbiAgQGVsc2UgaWYgJG1lZGlhID09IHcge1xuICAgIEBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogJHdpZGVzY3JlZW4pIHsgQGNvbnRlbnQ7IH1cbiAgfVxuICBAZWxzZSBpZiAkbWVkaWEgPT0gZiB7XG4gICAgQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAkZnVsbGhkKSB7IEBjb250ZW50OyB9XG4gIH1cbiAgQGVsc2UgaWYgJG1lZGlhID09IHMge1xuICAgIEBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogJHN1cGVyd2lkZSkgeyBAY29udGVudDsgfVxuICB9XG4gIEBlbHNlIGlmICRtZWRpYSA9PSB1IHtcbiAgICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICR1bHRyYXdpZGUpIHsgQGNvbnRlbnQ7IH1cbiAgfVxufVxuXG4vKlxuICBSZXNwb25zaXZpdHkgbWl4aW4gZm9yIGN1c3RvbSBtaW4td2lkdGggc3R5bGVzXG4gICAgRXhhbXBsZXM6XG4gICAgQGluY2x1ZGUgYnJlYWstZnJvbSg0NTBweCkgeyAuLi4gfVxuKi9cbkBtaXhpbiBicmVhay1mcm9tKCRzaXplKSB7XG4gIEBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogJHNpemUpIHsgQGNvbnRlbnQ7IH1cbn1cblxuLypcbiAgU2hhcmVkIGxvYWRpbmcgc2hpbW1lci5cbiAgS2VlcCBzaXplL3JhZGl1cy9iYWNrZ3JvdW5kLWNvbG9yIGluIGNvbXBvbmVudHMgc28gdGhleSBjYW4gb3ZlcnJpZGUgcGVyLXVzZS5cbiovXG5AbWl4aW4gbG9hZGluZy1zaGltbWVyKFxuICAkZHVyYXRpb246IDJzLFxuICAkdGltaW5nOiBlYXNlLWluLW91dCxcbiAgJGFuZ2xlOiA5MGRlZyxcbiAgJHN0YXJ0OiBoc2xhKHZhcigtLWNhcmQtaHNsKSwgMC44MiksXG4gICRtaWRkbGU6IGhzbGEodmFyKC0tdGV4dC1saWdodC1oc2wpLCAwLjEyKSxcbiAgJGVuZDogaHNsYSh2YXIoLS1jYXJkLWhzbCksIDAuODIpLFxuICAkYmFja2dyb3VuZC1zaXplOiAyMDAlIDEwMCVcbikge1xuICBiYWNrZ3JvdW5kLWltYWdlOiBsaW5lYXItZ3JhZGllbnQoXG4gICAgJGFuZ2xlLFxuICAgICRzdGFydCAwJSxcbiAgICAkbWlkZGxlIDUwJSxcbiAgICAkZW5kIDEwMCVcbiAgKTtcbiAgYmFja2dyb3VuZC1zaXplOiAkYmFja2dyb3VuZC1zaXplO1xuICBhbmltYXRpb246IGxvYWRpbmctYW5pbWF0aW9uICRkdXJhdGlvbiAkdGltaW5nIGluZmluaXRlO1xuICB3aWxsLWNoYW5nZTogYmFja2dyb3VuZC1wb3NpdGlvbjtcbn1cblxuXG4vLyA9PT09PT09PT09IFZBUklBQkxFUyA9PT09PT09PT09IC8vXG5cbjpyb290IHtcblxuICAvLyAtLS0tLS0tLS0tIENPTE9SUyAtLS0tLS0tLS0tIC8vXG4gIC8qXG4gICAgVXNhZ2U6XG4gICAgLSByZWd1bGFyIGNvbG9yczogXCJjb2xvcjogdmFyKC0taHViKTtcIlxuICAgIC0gdHJhbnNwYXJlbnQgY29sb3JzOiBcImNvbG9yOiBoc2xhKHZhcigtLWh1Yi1oc2wpLCAwLjMpO1wiIChtaW5kIHRoZSBcIi1oc2xcIiBzdWZmaXggaW4gdmFyaWFibGUpXG4gICovXG5cbiAgLy8gSFVCXG4gIC0taHViOiAjODQ1NjlmO1xuICAtLWh1Yi1oc2w6IDI3OCwgMzAlLCA0OCU7XG4gIC0taHViLWRhcmtlcjogaHNsKDI3OCwgMzQlLCAzMSUpO1xuICAtLWh1Yi1kYXJrZXItaHNsOiAyNzgsIDM0JSwgMzElO1xuICAtLWh1Yi10cmFuc3BhcmVudDogaHNsYSgyNzgsIDMwJSwgNDglLCAwLjUpO1xuICAtLW9zczogaHNsKDIsIDQ4JSwgMzklKTtcbiAgLS1vc3MtaHNsOiAyLCA0OCUsIDM5JTtcbiAgLS1vc3MtZGFya2VyOiBoc2woMiwgNTIlLCAyNSUpO1xuICAtLW9zcy1kYXJrZXItaHNsOiAyLCA1MiUsIDI1JTtcblxuICAtLWVudGVycHJpc2U6IGhzbCgxNjIsIDI0JSwgMzglKTtcbiAgLS1lbnRlcnByaXNlLWhzbDogMTYyLCAyNCUsIDM4JTtcbiAgLS1lbnRlcnByaXNlLWRhcmtlcjogaHNsKDE2MiwgMjYlLCAyNiUpO1xuICAtLWVudGVycHJpc2UtZGFya2VyLWhzbDogMTYyLCAyNiUsIDI2JTtcbiAgLS12YXVsdDogaHNsKDIyOSwgMjUlLCA0NSUpO1xuICAtLXZhdWx0LWhzbDogMjI5LCAyNSUsIDQ1JTtcbiAgLS12YXVsdC1kYXJrZXI6IGhzbCgyMzAsIDI4JSwgMzElKTtcbiAgLS12YXVsdC1kYXJrZXItaHNsOiAyMzAsIDI4JSwgMzElO1xuXG4gIC0tc2Vjb25kYXJ5OiBoc2woMCwgMyUsIDQxJSk7XG4gIC0tc2Vjb25kYXJ5LWhzbDogMCwgMyUsIDQxJTtcbiAgLS1zZWNvbmRhcnktZGFya2VyOiBoc2woMCwgMyUsIDQ4JSk7XG4gIC0tc2Vjb25kYXJ5LWRhcmtlci1oc2w6IDAsIDMlLCA0OCU7XG5cbiAgLS10ZXh0OiBoc2woMCwgMyUsIDE1JSk7XG4gIC0tdGV4dC1oc2w6IDAsIDMlLCAxNSU7XG4gIC0tdGV4dC1tdXRlZDogaHNsKDAsIDMlLCA0MSUpO1xuICAtLXRleHQtbXV0ZWQtaHNsOiAwLCAzJSwgNDElO1xuICAtLXRleHQtbGlnaHQ6IGhzbCgwLCA1JSwgNjMlKTtcbiAgLS10ZXh0LWxpZ2h0LWhzbDogMCwgNSUsIDYzJTtcbiAgLS10ZXh0LWRhcmtlcjogaHNsKDAsIDMlLCAwJSk7XG5cbiAgLS1jYXJkOiBoc2woMCwgMCUsIDEwMCUpO1xuICAtLWNhcmQtaHNsOiAwLCAwJSwgMTAwJTtcbiAgLS1jYXJkLW11dGVkOiBoc2woMCwgMCUsIDk4JSk7XG4gIC0tY2FyZC1tdXRlZC1oc2w6IDAsIDAlLCA5OCU7XG4gIC0tY2FyZC10cmFuc3BhcmVudDogaHNsYSgwLCAwJSwgMTAwJSwgMC45MSk7XG5cbiAgLS1pbmZvOiBoc2woMjA1LCA3NCUsIDUzJSk7XG4gIC0taW5mby1oc2w6IDIwNSwgNzQlLCA1MyU7XG4gIC0taW5mby1kYXJrZXI6IGhzbCgyMDUsIDcxJSwgNDElKTtcbiAgLS1pbmZvLWRhcmtlci1oc2w6IDIwNSwgNzElLCA0MSU7XG4gIC0tc3VjY2VzczogaHNsKDEzMSwgMzElLCA1MiUpO1xuICAtLXN1Y2Nlc3MtbGlnaHQ6IGhzbCgxMzEsIDEwMCUsIDkwJSk7XG4gIC0tc3VjY2Vzcy1oc2w6IDEzMSwgMzElLCA1MiU7XG4gIC0tc3VjY2Vzcy1kYXJrZXI6IGhzbCgxMzAsIDM1JSwgMzklKTtcbiAgLS1zdWNjZXNzLWRhcmtlci1oc2w6IDEzMCwgMzUlLCAzOSU7XG4gIC0td2FybmluZzogaHNsKDQ3LCA4NiUsIDQ3JSk7XG4gIC0td2FybmluZy1oc2w6IDQ3LCA4NiUsIDQ3JTtcbiAgLS1hbGVydDogaHNsKDIsIDU4JSwgNDglKTtcbiAgLS1hbGVydC1kYXJrZXI6IGhzbCgyLCA2MyUsIDM2JSk7XG4gIC0tYWxlcnQtZGFya2VyLWhzbDogMiwgNjMlLCAzNiU7XG4gIC0tYWxlcnQtaHNsOiAyLCA1OCUsIDQ4JTtcbiAgLS1nb2xkOiBoc2woNTEsIDEwMCUsIDQ4JSk7XG4gIC0tZ29sZC1kYXJrZXI6IGhzbCg1MSwgMTAwJSwgMzYlKTtcbiAgLS1nb2xkLWRhcmtlci1oc2w6IDUxLCAxMDAlLCAzNiU7XG4gIC0tZ29sZC1oc2w6IDUxLCAxMDAlLCA0OCU7XG5cbiAgLS1iZzogaHNsKDAsIDUlLCA5MyUpO1xuICAtLWJnLWhzbDogMCwgNSUsIDkzJTtcbiAgLS1iZy1tdXRlZDogaHNsKDAsIDQlLCA4OSUpO1xuICAtLWJnLW11dGVkLWhzbDogMCwgNCUsIDg5JTtcbiAgLS1iZy13aGl0ZTogaHNsKDAsIDAlLCAxMDAlKTtcbiAgLS1iZy13aGl0ZS1oc2w6IDAsIDAlLCAxMDAlO1xuICAtLWJnLWFjdGl2ZTogaHNsYSgwLCAwJSwgMCUsIDAuMSk7XG5cbiAgLS11cHBlci1ncmFkaWVudDogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCAjYjI1NWI0IDU4LjMzJSwgdmFyKC0tb3NzKSAxMDAlKTtcbiAgLS11cHBlci1ncmFkaWVudC1tb2JpbGU6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgI2IyNTViNCAxMDAlKTtcblxuICAtLWJvcmRlci1ncmFkaWVudDogbGluZWFyLWdyYWRpZW50KDkwZGVnLCBoc2xhKDI3OCwgMzAlLCA0OCUsIDEpIDAlLCByZ2IoMjQxLCA0OCwgNDEpIDEwMCUpO1xuXG4gIC0tZGV2aWNlLWFjdGl2ZTogaHNsYSgxMzEsIDMxJSwgNTIlLCAxKTtcbiAgLS1kZXZpY2UtaW5hY3RpdmU6IGhzbGEoMCwgMyUsIDQxJSwgMSk7XG4gIC0tZGV2aWNlLWlkbGU6IGhzbGEoNDcsIDg2JSwgNDclLCAxKTtcbiAgLS1kZXZpY2UtbW90aW9uOiBoc2xhKDIsIDU4JSwgNDglLCAxKTtcblxuICAtLW1hcmtlcjogaHNsYSg0NywgODYlLCA0NyUsIDEpO1xuXG4gIC0tbGluazogdmFyKC0taHViKTtcblxuICAtLW1lZGlhLWNvbnRyb2xzOiBoc2xhKDAsIDAlLCAxMDAlLCAxKTtcbiAgLS1tZWRpYS1jb250cm9scy1iZzogaHNsYSgwLCAwJSwgMCUsIDEpO1xuICAtLW1lZGlhLWNvbnRyb2xzLWJnLWxpZ2h0OiBoc2xhKDAsIDAlLCAwJSwgMC43KTtcbiAgLS1tZWRpYS1iYXItcHJvZ3Jlc3M6IGhzbGEoMCwgMCUsIDEwMCUsIDAuNSk7XG4gIC0tbWVkaWEtYmFyLWhvdmVyOiBoc2xhKDAsIDAlLCAxMDAlLCAwLjgpO1xuICAtLW1lZGlhLWJhci1kZXRlY3Rpb246IGhzbGEoMjc4LCAzMCUsIDQ4JSwgMSk7XG4gIC0tbWVkaWEtYmFyLWRldGVjdGlvbi1oaWdobGlnaHQ6IGhzbGEoNDcsIDg2JSwgNDclLCAxKTtcblxuICAvLyBHQU1FMlJFRUxcbiAgLmdhbWUycmVlbCB7XG4gICAgLS1odWI6IGhzbCg0OSAxMDAlIDUwJSk7XG4gICAgLS1odWItaHNsOiA0OSAxMDAlIDUwJTtcbiAgICAtLWh1Yi1kYXJrZXI6IGhzbCg0OSwgMTAwJSwgNDAlKTtcbiAgICAtLWh1Yi1kYXJrZXItaHNsOiA0OSwgMTAwJSwgNDAlO1xuICAgIC0tb3NzOiBoc2woMiwgNDglLCAzOSUpO1xuICAgIC0tb3NzLWhzbDogMiwgNDglLCAzOSU7XG4gICAgLS1vc3MtZGFya2VyOiBoc2woMiwgNTIlLCAyNSUpO1xuICAgIC0tb3NzLWRhcmtlci1oc2w6IDIsIDUyJSwgMjUlO1xuXG4gICAgLS11cHBlci1ncmFkaWVudDogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCB2YXIoLS1odWItZGFya2VyKSAxMDAlKTtcbiAgICAtLXVwcGVyLWdyYWRpZW50LW1vYmlsZTogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCB2YXIoLS1odWItZGFya2VyKSAxMDAlKTtcbiAgfVxuXG4gIC53ZGMge1xuICAgIC0taHViOiBoc2woMCAwJSA1MCUpO1xuICAgIC0taHViLWhzbDogMCAwJSA1MCU7XG4gICAgLS1odWItZGFya2VyOiBoc2woMCwgMCUsIDAlKTtcbiAgICAtLWh1Yi1kYXJrZXItaHNsOiAwLCAwJSwgMCU7XG4gICAgLS1vc3M6IGhzbCgyLCA0OCUsIDM5JSk7XG4gICAgLS1vc3MtaHNsOiAyLCA0OCUsIDM5JTtcbiAgICAtLW9zcy1kYXJrZXI6IGhzbCgyLCA1MiUsIDI1JSk7XG4gICAgLS1vc3MtZGFya2VyLWhzbDogMiwgNTIlLCAyNSU7XG5cbiAgICAtLXVwcGVyLWdyYWRpZW50OiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsIHZhcigtLWh1Yi1kYXJrZXIpIDEwMCUpO1xuICAgIC0tdXBwZXItZ3JhZGllbnQtbW9iaWxlOiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsIHZhcigtLWh1Yi1kYXJrZXIpIDEwMCUpO1xuICB9XG5cblxuXG4gIC8vIC0tLS0tLS0tLS0gVUkgLS0tLS0tLS0tLSAvL1xuXG4gIC0tcmFkaXVzOiA0cHg7XG5cbiAgLS1tYWluLWNvbnRlbnQtZ3V0dGVyOiAyNHB4OyAvLyBtYXJnaW5zIGJldHdlZW4gbWFpbiBjb250ZW50IGFuZCBzaWRlYmFyL3ZpZXdwb3J0XG4gIEBpbmNsdWRlIGJyZWFrKHQpIHtcbiAgICAtLW1haW4tY29udGVudC1ndXR0ZXI6IDM2cHg7XG4gIH1cbiAgQGluY2x1ZGUgYnJlYWsodykge1xuICAgIC0tbWFpbi1jb250ZW50LWd1dHRlcjogNDhweDtcbiAgfVxuXG4gIC0tZ3JpZC1jb2x1bW5zOiAxZnI7XG5cbn1cblxuLy8gPT09PT09PT09PSBEQVJLIFRIRU1FID09PT09PT09PT0gLy9cblxuYm9keS5kYXJrLXRoZW1lIHtcbiAgLS10ZXh0OiBoc2woMCwgMCUsIDkwJSk7XG4gIC0tdGV4dC1oc2w6IDAsIDAlLCA5MCU7XG4gIC0tdGV4dC1tdXRlZDogaHNsKDAsIDAlLCA3MCUpO1xuICAtLXRleHQtbXV0ZWQtaHNsOiAwLCAwJSwgNzAlO1xuICAtLXRleHQtbGlnaHQ6IGhzbCgwLCAwJSwgNTUlKTtcbiAgLS10ZXh0LWxpZ2h0LWhzbDogMCwgMCUsIDU1JTtcbiAgLS10ZXh0LWRhcmtlcjogaHNsKDAsIDAlLCAxMDAlKTtcblxuICAtLWNhcmQ6IGhzbCgwLCAwJSwgMTglKTtcbiAgLS1jYXJkLWhzbDogMCwgMCUsIDE4JTtcbiAgLS1jYXJkLW11dGVkOiBoc2woMCwgMCUsIDE1JSk7XG4gIC0tY2FyZC1tdXRlZC1oc2w6IDAsIDAlLCAxNSU7XG4gIC0tY2FyZC10cmFuc3BhcmVudDogaHNsYSgwLCAwJSwgMTglLCAwLjkxKTtcblxuICAtLWJnOiBoc2woMCwgMCUsIDEwJSk7XG4gIC0tYmctaHNsOiAwLCAwJSwgMTAlO1xuICAtLWJnLW11dGVkOiBoc2woMCwgMCUsIDIwJSk7XG4gIC0tYmctbXV0ZWQtaHNsOiAwLCAwJSwgMjAlO1xuICAtLWJnLXdoaXRlOiBoc2woMCwgMCUsIDE1JSk7XG4gIC0tYmctd2hpdGUtaHNsOiAwLCAwJSwgMTUlO1xuICAtLWJnLWFjdGl2ZTogaHNsYSgwLCAwJSwgMTAwJSwgMC4xKTtcblxuICAtLWxpbms6IGhzbCgwLCAwJSwgMTAwJSk7XG59XG5cbi8vIFRoZW1lIHRyYW5zaXRpb24gZm9yIHNtb290aCBkYXJrIG1vZGUgc3dpdGNoaW5nXG5ib2R5LCAuc2lkZWJhci1wYW5lbCwgLmJsb2NrLCAuY2FyZCwgbmF2LCBoZWFkZXIsIC5tYXQtY2FyZCwgLm1hdC1kaWFsb2ctY29udGFpbmVyIHtcbiAgdHJhbnNpdGlvbjogYmFja2dyb3VuZC1jb2xvciAwLjNzIGVhc2UsIGNvbG9yIDAuM3MgZWFzZSwgYm9yZGVyLWNvbG9yIDAuM3MgZWFzZTtcbn1cblxuXG4vLyA9PT09PT09PT09IFBMQUNFSE9MREVSUyA9PT09PT09PT09IC8vXG4vKlxuICBVc2FnZTpcbiAgQGV4dGVuZCAlYm94LXNoYWRvdztcbiovXG5cbiVjYXJkLWhlYWRlci1zaGFkb3cge1xuICBib3gtc2hhZG93OiAwIDFweCAxcHggcmdiYSgwLCAwLCAwLCAwLjA3KTtcbn1cblxuJWNhcmQtZm9vdGVyLXNoYWRvdyB7XG4gIGJveC1zaGFkb3c6IDAgLTFweCAxcHggcmdiYSgwLCAwLCAwLCAwLjA3KTtcbn1cblxuJWJveC1zaGFkb3cge1xuICBib3gtc2hhZG93OiAwcHggNHB4IDRweCByZ2JhKDAsIDAsIDAsIDAuMDMpO1xufVxuXG4lYm94LXNoYWRvdy1iaWdnZXIge1xuICBib3gtc2hhZG93OiAwcHggNHB4IDM0cHggcmdiYSgwLCAwLCAwLCAwLjA0KSwgMHB4IDNweCA0cHggcmdiYSgwLCAwLCAwLCAwLjEpO1xufVxuXG4lbW9kYWwtc2hhZG93IHtcbiAgYm94LXNoYWRvdzogMHB4IDRweCAzNHB4IHJnYmEoMCwgMCwgMCwgMC4yNCksIDBweCAzcHggNHB4IHJnYmEoMCwgMCwgMCwgMC4yKTtcbn1cblxuJXRmeCB7XG4gIHRyYW5zaXRpb246IGFsbCAwLjFzO1xufVxuXG4ldGV4dC1lbGxpcHNpcyB7XG4gIG92ZXJmbG93OiBoaWRkZW47XG4gIHRleHQtb3ZlcmZsb3c6IGVsbGlwc2lzO1xuICB3aGl0ZS1zcGFjZTogbm93cmFwO1xufVxuXG4vLyBNaXhpbiBmb3IgY29tbW9uIGZsZXggc3R5bGVzXG5AbWl4aW4gZmxleC1zcGFjZSB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGp1c3RpZnktY29udGVudDogc3BhY2UtYmV0d2Vlbjtcbn1cblxuQG1peGluIGZsZXgtY2VudGVyIHtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG59XG5cbi8vIE1peGluIGZvciBidXR0b24gc3R5bGVzXG5AbWl4aW4gYnV0dG9uLXN0eWxlcygkYmctY29sb3IsICRib3JkZXItY29sb3IpIHtcbiAgcGFkZGluZzogc2l6ZSgwLjI1KSBzaXplKDEpO1xuICBib3gtc2l6aW5nOiBib3JkZXItYm94O1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAkYmctY29sb3I7XG4gIGNvbG9yOiB2YXIoLS1jYXJkKTtcbiAgYm9yZGVyLXJhZGl1czogdmFyKC0tcmFkaXVzKTtcbiAgYm9yZGVyLWJvdHRvbTogMnB4IHNvbGlkICRib3JkZXItY29sb3I7XG4gIHRyYW5zaXRpb246IGJhY2tncm91bmQtY29sb3IgMC4zcztcbiAgY3Vyc29yOiBwb2ludGVyO1xufVxuXG4vLyBNaXhpbiBmb3IgaWNvbiBzdHlsZXNcbkBtaXhpbiBpY29uLXN0eWxlcyB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGp1c3RpZnktY29udGVudDogY2VudGVyO1xuICBoZWlnaHQ6IHNpemUoMSk7XG4gIHdpZHRoOiBzaXplKDEpO1xufVxuXG4vLyBNaXhpbiBmb3IgaG92ZXIgc3R5bGVzXG5AbWl4aW4gaG92ZXItc3R5bGVzKCRiZy1jb2xvcikge1xuICAmOmhvdmVyIHtcbiAgICBib3JkZXI6IDA7XG4gICAgYmFja2dyb3VuZC1jb2xvcjogJGJnLWNvbG9yO1xuICB9XG59XG5cbkBtaXhpbiBlZGl0LWJ1dHRvbntcbiAgY29sb3I6IHZhcigtLWh1Yik7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGp1c3RpZnktY29udGVudDogY2VudGVyO1xuICBTdmdJY29ue1xuICAgIGN1cnNvcjogcG9pbnRlcjtcbiAgICBoZWlnaHQ6IHNpemUoMS4yNSk7XG4gICAgd2lkdGg6IHNpemUoMS4yNSk7XG4gICAgJjpob3ZlciwgJi4tLWFjdGl2ZXtcbiAgICAgIGNvbG9yOiB2YXIoLS1odWItZGFya2VyKTtcbiAgICB9XG4gIH1cbn1cbiIsIi8qXG4gIE92ZXJyaWRlIFNBU1MnIGhhbmRsaW5nIG9mIEhTTChhKSBjb2xvciBmdW5jdGlvbnMsIGRvbid0IHRvdWNoIGl0IGFuZCBsZXQgQ1NTIGhhbmRsZSBpdCBpdHNlbGYuXG4gIFRoaXMgd2lsbCBlbmFibGUgdGhlIHRyaWNrIHdpdGggdmFyaWFibGUgYWxwaGEgY2hhbm5lbHMgZm9yIENTUyBjb2xvciB2YXJpYWJsZXMgKHNlZSBiZWxvdykuXG4qL1xuLypcbiAgRnVuY3Rpb24gZm9yIGRlZmluaW5nIChub3Qgb25seSkgdmVydGljYWwgcmh5dGhtIGJ5IG11bHRpcGxpZXMgb2YgMTJweFxuICAgIEV4YW1wbGVzOlxuICAgIHdpZHRoOiBzaXplKDIpOyAoZXF1YWxzIHRvIFwid2lkdGg6IDI0cHg7XCIpXG4gICAgbGluZS1oZWlnaHQ6IHNpemUoMyk7IChlcXVhbHMgdG8gXCJsaW5lLWhlaWdodDogMzZweDtcIilcbiovXG4vKlxuICBSZXNwb25zaXZpdHkgbWl4aW4gZm9yIGN1c3RvbSBtaW4td2lkdGggc3R5bGVzXG4gICAgRXhhbXBsZXM6XG4gICAgQGluY2x1ZGUgYnJlYWstZnJvbSg0NTBweCkgeyAuLi4gfVxuKi9cbi8qXG4gIFNoYXJlZCBsb2FkaW5nIHNoaW1tZXIuXG4gIEtlZXAgc2l6ZS9yYWRpdXMvYmFja2dyb3VuZC1jb2xvciBpbiBjb21wb25lbnRzIHNvIHRoZXkgY2FuIG92ZXJyaWRlIHBlci11c2UuXG4qL1xuOnJvb3Qge1xuICAvKlxuICAgIFVzYWdlOlxuICAgIC0gcmVndWxhciBjb2xvcnM6IFwiY29sb3I6IHZhcigtLWh1Yik7XCJcbiAgICAtIHRyYW5zcGFyZW50IGNvbG9yczogXCJjb2xvcjogaHNsYSh2YXIoLS1odWItaHNsKSwgMC4zKTtcIiAobWluZCB0aGUgXCItaHNsXCIgc3VmZml4IGluIHZhcmlhYmxlKVxuICAqL1xuICAtLWh1YjogIzg0NTY5ZjtcbiAgLS1odWItaHNsOiAyNzgsIDMwJSwgNDglO1xuICAtLWh1Yi1kYXJrZXI6IGhzbCgyNzgsIDM0JSwgMzElKTtcbiAgLS1odWItZGFya2VyLWhzbDogMjc4LCAzNCUsIDMxJTtcbiAgLS1odWItdHJhbnNwYXJlbnQ6IGhzbGEoMjc4LCAzMCUsIDQ4JSwgMC41KTtcbiAgLS1vc3M6IGhzbCgyLCA0OCUsIDM5JSk7XG4gIC0tb3NzLWhzbDogMiwgNDglLCAzOSU7XG4gIC0tb3NzLWRhcmtlcjogaHNsKDIsIDUyJSwgMjUlKTtcbiAgLS1vc3MtZGFya2VyLWhzbDogMiwgNTIlLCAyNSU7XG4gIC0tZW50ZXJwcmlzZTogaHNsKDE2MiwgMjQlLCAzOCUpO1xuICAtLWVudGVycHJpc2UtaHNsOiAxNjIsIDI0JSwgMzglO1xuICAtLWVudGVycHJpc2UtZGFya2VyOiBoc2woMTYyLCAyNiUsIDI2JSk7XG4gIC0tZW50ZXJwcmlzZS1kYXJrZXItaHNsOiAxNjIsIDI2JSwgMjYlO1xuICAtLXZhdWx0OiBoc2woMjI5LCAyNSUsIDQ1JSk7XG4gIC0tdmF1bHQtaHNsOiAyMjksIDI1JSwgNDUlO1xuICAtLXZhdWx0LWRhcmtlcjogaHNsKDIzMCwgMjglLCAzMSUpO1xuICAtLXZhdWx0LWRhcmtlci1oc2w6IDIzMCwgMjglLCAzMSU7XG4gIC0tc2Vjb25kYXJ5OiBoc2woMCwgMyUsIDQxJSk7XG4gIC0tc2Vjb25kYXJ5LWhzbDogMCwgMyUsIDQxJTtcbiAgLS1zZWNvbmRhcnktZGFya2VyOiBoc2woMCwgMyUsIDQ4JSk7XG4gIC0tc2Vjb25kYXJ5LWRhcmtlci1oc2w6IDAsIDMlLCA0OCU7XG4gIC0tdGV4dDogaHNsKDAsIDMlLCAxNSUpO1xuICAtLXRleHQtaHNsOiAwLCAzJSwgMTUlO1xuICAtLXRleHQtbXV0ZWQ6IGhzbCgwLCAzJSwgNDElKTtcbiAgLS10ZXh0LW11dGVkLWhzbDogMCwgMyUsIDQxJTtcbiAgLS10ZXh0LWxpZ2h0OiBoc2woMCwgNSUsIDYzJSk7XG4gIC0tdGV4dC1saWdodC1oc2w6IDAsIDUlLCA2MyU7XG4gIC0tdGV4dC1kYXJrZXI6IGhzbCgwLCAzJSwgMCUpO1xuICAtLWNhcmQ6IGhzbCgwLCAwJSwgMTAwJSk7XG4gIC0tY2FyZC1oc2w6IDAsIDAlLCAxMDAlO1xuICAtLWNhcmQtbXV0ZWQ6IGhzbCgwLCAwJSwgOTglKTtcbiAgLS1jYXJkLW11dGVkLWhzbDogMCwgMCUsIDk4JTtcbiAgLS1jYXJkLXRyYW5zcGFyZW50OiBoc2xhKDAsIDAlLCAxMDAlLCAwLjkxKTtcbiAgLS1pbmZvOiBoc2woMjA1LCA3NCUsIDUzJSk7XG4gIC0taW5mby1oc2w6IDIwNSwgNzQlLCA1MyU7XG4gIC0taW5mby1kYXJrZXI6IGhzbCgyMDUsIDcxJSwgNDElKTtcbiAgLS1pbmZvLWRhcmtlci1oc2w6IDIwNSwgNzElLCA0MSU7XG4gIC0tc3VjY2VzczogaHNsKDEzMSwgMzElLCA1MiUpO1xuICAtLXN1Y2Nlc3MtbGlnaHQ6IGhzbCgxMzEsIDEwMCUsIDkwJSk7XG4gIC0tc3VjY2Vzcy1oc2w6IDEzMSwgMzElLCA1MiU7XG4gIC0tc3VjY2Vzcy1kYXJrZXI6IGhzbCgxMzAsIDM1JSwgMzklKTtcbiAgLS1zdWNjZXNzLWRhcmtlci1oc2w6IDEzMCwgMzUlLCAzOSU7XG4gIC0td2FybmluZzogaHNsKDQ3LCA4NiUsIDQ3JSk7XG4gIC0td2FybmluZy1oc2w6IDQ3LCA4NiUsIDQ3JTtcbiAgLS1hbGVydDogaHNsKDIsIDU4JSwgNDglKTtcbiAgLS1hbGVydC1kYXJrZXI6IGhzbCgyLCA2MyUsIDM2JSk7XG4gIC0tYWxlcnQtZGFya2VyLWhzbDogMiwgNjMlLCAzNiU7XG4gIC0tYWxlcnQtaHNsOiAyLCA1OCUsIDQ4JTtcbiAgLS1nb2xkOiBoc2woNTEsIDEwMCUsIDQ4JSk7XG4gIC0tZ29sZC1kYXJrZXI6IGhzbCg1MSwgMTAwJSwgMzYlKTtcbiAgLS1nb2xkLWRhcmtlci1oc2w6IDUxLCAxMDAlLCAzNiU7XG4gIC0tZ29sZC1oc2w6IDUxLCAxMDAlLCA0OCU7XG4gIC0tYmc6IGhzbCgwLCA1JSwgOTMlKTtcbiAgLS1iZy1oc2w6IDAsIDUlLCA5MyU7XG4gIC0tYmctbXV0ZWQ6IGhzbCgwLCA0JSwgODklKTtcbiAgLS1iZy1tdXRlZC1oc2w6IDAsIDQlLCA4OSU7XG4gIC0tYmctd2hpdGU6IGhzbCgwLCAwJSwgMTAwJSk7XG4gIC0tYmctd2hpdGUtaHNsOiAwLCAwJSwgMTAwJTtcbiAgLS1iZy1hY3RpdmU6IGhzbGEoMCwgMCUsIDAlLCAwLjEpO1xuICAtLXVwcGVyLWdyYWRpZW50OiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsICNiMjU1YjQgNTguMzMlLCB2YXIoLS1vc3MpIDEwMCUpO1xuICAtLXVwcGVyLWdyYWRpZW50LW1vYmlsZTogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCAjYjI1NWI0IDEwMCUpO1xuICAtLWJvcmRlci1ncmFkaWVudDogbGluZWFyLWdyYWRpZW50KDkwZGVnLCBoc2xhKDI3OCwgMzAlLCA0OCUsIDEpIDAlLCByZ2IoMjQxLCA0OCwgNDEpIDEwMCUpO1xuICAtLWRldmljZS1hY3RpdmU6IGhzbGEoMTMxLCAzMSUsIDUyJSwgMSk7XG4gIC0tZGV2aWNlLWluYWN0aXZlOiBoc2xhKDAsIDMlLCA0MSUsIDEpO1xuICAtLWRldmljZS1pZGxlOiBoc2xhKDQ3LCA4NiUsIDQ3JSwgMSk7XG4gIC0tZGV2aWNlLW1vdGlvbjogaHNsYSgyLCA1OCUsIDQ4JSwgMSk7XG4gIC0tbWFya2VyOiBoc2xhKDQ3LCA4NiUsIDQ3JSwgMSk7XG4gIC0tbGluazogdmFyKC0taHViKTtcbiAgLS1tZWRpYS1jb250cm9sczogaHNsYSgwLCAwJSwgMTAwJSwgMSk7XG4gIC0tbWVkaWEtY29udHJvbHMtYmc6IGhzbGEoMCwgMCUsIDAlLCAxKTtcbiAgLS1tZWRpYS1jb250cm9scy1iZy1saWdodDogaHNsYSgwLCAwJSwgMCUsIDAuNyk7XG4gIC0tbWVkaWEtYmFyLXByb2dyZXNzOiBoc2xhKDAsIDAlLCAxMDAlLCAwLjUpO1xuICAtLW1lZGlhLWJhci1ob3ZlcjogaHNsYSgwLCAwJSwgMTAwJSwgMC44KTtcbiAgLS1tZWRpYS1iYXItZGV0ZWN0aW9uOiBoc2xhKDI3OCwgMzAlLCA0OCUsIDEpO1xuICAtLW1lZGlhLWJhci1kZXRlY3Rpb24taGlnaGxpZ2h0OiBoc2xhKDQ3LCA4NiUsIDQ3JSwgMSk7XG4gIC0tcmFkaXVzOiA0cHg7XG4gIC0tbWFpbi1jb250ZW50LWd1dHRlcjogMjRweDtcbiAgLS1ncmlkLWNvbHVtbnM6IDFmcjtcbn1cbjpyb290IC5nYW1lMnJlZWwge1xuICAtLWh1YjogaHNsKDQ5IDEwMCUgNTAlKTtcbiAgLS1odWItaHNsOiA0OSAxMDAlIDUwJTtcbiAgLS1odWItZGFya2VyOiBoc2woNDksIDEwMCUsIDQwJSk7XG4gIC0taHViLWRhcmtlci1oc2w6IDQ5LCAxMDAlLCA0MCU7XG4gIC0tb3NzOiBoc2woMiwgNDglLCAzOSUpO1xuICAtLW9zcy1oc2w6IDIsIDQ4JSwgMzklO1xuICAtLW9zcy1kYXJrZXI6IGhzbCgyLCA1MiUsIDI1JSk7XG4gIC0tb3NzLWRhcmtlci1oc2w6IDIsIDUyJSwgMjUlO1xuICAtLXVwcGVyLWdyYWRpZW50OiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsIHZhcigtLWh1Yi1kYXJrZXIpIDEwMCUpO1xuICAtLXVwcGVyLWdyYWRpZW50LW1vYmlsZTogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCB2YXIoLS1odWItZGFya2VyKSAxMDAlKTtcbn1cbjpyb290IC53ZGMge1xuICAtLWh1YjogaHNsKDAgMCUgNTAlKTtcbiAgLS1odWItaHNsOiAwIDAlIDUwJTtcbiAgLS1odWItZGFya2VyOiBoc2woMCwgMCUsIDAlKTtcbiAgLS1odWItZGFya2VyLWhzbDogMCwgMCUsIDAlO1xuICAtLW9zczogaHNsKDIsIDQ4JSwgMzklKTtcbiAgLS1vc3MtaHNsOiAyLCA0OCUsIDM5JTtcbiAgLS1vc3MtZGFya2VyOiBoc2woMiwgNTIlLCAyNSUpO1xuICAtLW9zcy1kYXJrZXItaHNsOiAyLCA1MiUsIDI1JTtcbiAgLS11cHBlci1ncmFkaWVudDogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCB2YXIoLS1odWItZGFya2VyKSAxMDAlKTtcbiAgLS11cHBlci1ncmFkaWVudC1tb2JpbGU6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG59XG5AbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6IDc2OXB4KSB7XG4gIDpyb290IHtcbiAgICAtLW1haW4tY29udGVudC1ndXR0ZXI6IDM2cHg7XG4gIH1cbn1cbkBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogMTIxNnB4KSB7XG4gIDpyb290IHtcbiAgICAtLW1haW4tY29udGVudC1ndXR0ZXI6IDQ4cHg7XG4gIH1cbn1cblxuYm9keS5kYXJrLXRoZW1lIHtcbiAgLS10ZXh0OiBoc2woMCwgMCUsIDkwJSk7XG4gIC0tdGV4dC1oc2w6IDAsIDAlLCA5MCU7XG4gIC0tdGV4dC1tdXRlZDogaHNsKDAsIDAlLCA3MCUpO1xuICAtLXRleHQtbXV0ZWQtaHNsOiAwLCAwJSwgNzAlO1xuICAtLXRleHQtbGlnaHQ6IGhzbCgwLCAwJSwgNTUlKTtcbiAgLS10ZXh0LWxpZ2h0LWhzbDogMCwgMCUsIDU1JTtcbiAgLS10ZXh0LWRhcmtlcjogaHNsKDAsIDAlLCAxMDAlKTtcbiAgLS1jYXJkOiBoc2woMCwgMCUsIDE4JSk7XG4gIC0tY2FyZC1oc2w6IDAsIDAlLCAxOCU7XG4gIC0tY2FyZC1tdXRlZDogaHNsKDAsIDAlLCAxNSUpO1xuICAtLWNhcmQtbXV0ZWQtaHNsOiAwLCAwJSwgMTUlO1xuICAtLWNhcmQtdHJhbnNwYXJlbnQ6IGhzbGEoMCwgMCUsIDE4JSwgMC45MSk7XG4gIC0tYmc6IGhzbCgwLCAwJSwgMTAlKTtcbiAgLS1iZy1oc2w6IDAsIDAlLCAxMCU7XG4gIC0tYmctbXV0ZWQ6IGhzbCgwLCAwJSwgMjAlKTtcbiAgLS1iZy1tdXRlZC1oc2w6IDAsIDAlLCAyMCU7XG4gIC0tYmctd2hpdGU6IGhzbCgwLCAwJSwgMTUlKTtcbiAgLS1iZy13aGl0ZS1oc2w6IDAsIDAlLCAxNSU7XG4gIC0tYmctYWN0aXZlOiBoc2xhKDAsIDAlLCAxMDAlLCAwLjEpO1xuICAtLWxpbms6IGhzbCgwLCAwJSwgMTAwJSk7XG59XG5cbmJvZHksIC5zaWRlYmFyLXBhbmVsLCAuYmxvY2ssIC5jYXJkLCBuYXYsIGhlYWRlciwgLm1hdC1jYXJkLCAubWF0LWRpYWxvZy1jb250YWluZXIge1xuICB0cmFuc2l0aW9uOiBiYWNrZ3JvdW5kLWNvbG9yIDAuM3MgZWFzZSwgY29sb3IgMC4zcyBlYXNlLCBib3JkZXItY29sb3IgMC4zcyBlYXNlO1xufVxuXG4vKlxuICBVc2FnZTpcbiAgQGV4dGVuZCAlYm94LXNoYWRvdztcbiovXG4uY2hhbm5lbHMgLmNoYW5uZWwtaXRlbSAuYWN0aW9ucyB7XG4gIGJveC1zaGFkb3c6IDAgLTFweCAxcHggcmdiYSgwLCAwLCAwLCAwLjA3KTtcbn1cblxuLmNoYW5uZWxzIC5jaGFubmVsLWl0ZW0ge1xuICBib3gtc2hhZG93OiAwcHggNHB4IDM0cHggcmdiYSgwLCAwLCAwLCAwLjA0KSwgMHB4IDNweCA0cHggcmdiYSgwLCAwLCAwLCAwLjEpO1xufVxuXG4uY2hhbm5lbHMgSW5mb0JveCB7XG4gIGRpc3BsYXk6IGdyaWQ7XG4gIG1hcmdpbjogMCAwIDI0cHggMDtcbn1cbi5jaGFubmVscyAucGxhY2Vob2xkZXIge1xuICBtYXJnaW46IDM2cHggMCAwIDA7XG59XG4uY2hhbm5lbHMgLmdyaWQtY29udGFpbmVyIHtcbiAgLS1nYXBWOiAyNHB4O1xufVxuQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiA1ODBweCkge1xuICAuY2hhbm5lbHMgLmdyaWQtY29udGFpbmVyIHtcbiAgICAtLWNvbHVtbnM6IDI7XG4gICAgLS1nYXBIOiAyNHB4O1xuICB9XG59XG5AbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6IDc2OXB4KSB7XG4gIC5jaGFubmVscyAuZ3JpZC1jb250YWluZXIge1xuICAgIC0tY29sdW1uczogMTtcbiAgfVxufVxuQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiA4NDBweCkge1xuICAuY2hhbm5lbHMgLmdyaWQtY29udGFpbmVyIHtcbiAgICAtLWNvbHVtbnM6IDI7XG4gIH1cbn1cbkBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogMTIxNnB4KSB7XG4gIC5jaGFubmVscyAuZ3JpZC1jb250YWluZXIge1xuICAgIC0tY29sdW1uczogMztcbiAgfVxufVxuQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAxNDA4cHgpIHtcbiAgLmNoYW5uZWxzIC5ncmlkLWNvbnRhaW5lciB7XG4gICAgLS1jb2x1bW5zOiA0O1xuICB9XG59XG4uY2hhbm5lbHMgLmNoYW5uZWwtaXRlbSB7XG4gIGJvcmRlci1yYWRpdXM6IHZhcigtLXJhZGl1cyk7XG4gIG92ZXJmbG93OiBhdXRvO1xuICBoZWlnaHQ6IDI4NXB4O1xufVxuLmNoYW5uZWxzIC5jaGFubmVsLWl0ZW0gLmNoYW5uZWwge1xuICBoZWlnaHQ6IDEwMCU7XG59XG4uY2hhbm5lbHMgLmNoYW5uZWwtaXRlbSAuY2hhbm5lbCAudmlldyB7XG4gIGhlaWdodDogMTAwJTtcbiAgZGlzcGxheTogZmxleDtcbiAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbn1cbi5jaGFubmVscyAuY2hhbm5lbC1pdGVtIC5jaGFubmVsIC5zZXR0aW5ncyB7XG4gIGhlaWdodDogMTAwJTtcbn1cbi5jaGFubmVscyAuY2hhbm5lbC1pdGVtIC5jaGFubmVsIC5zZXR0aW5ncyBmb3JtIHtcbiAgaGVpZ2h0OiAxMDAlO1xufVxuLmNoYW5uZWxzIC5jaGFubmVsLWl0ZW0gLmNoYW5uZWwgLnNldHRpbmdzIC5oZWFkZXIge1xuICBwYWRkaW5nOiAxMnB4IDI0cHg7XG4gIHRleHQtYWxpZ246IGxlZnQ7XG4gIG92ZXJmbG93LXk6IGF1dG87XG59XG4uY2hhbm5lbHMgLmNoYW5uZWwtaXRlbSBJbnB1dEZpZWxkIHtcbiAgd2lkdGg6IDEwMCU7XG59XG4uY2hhbm5lbHMgLmNoYW5uZWwtaXRlbSBmb3JtIHtcbiAgZGlzcGxheTogZmxleDtcbiAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgcG9zaXRpb246IHJlbGF0aXZlO1xufVxuLmNoYW5uZWxzIC5jaGFubmVsLWl0ZW0gLmNsb3NlLXNldHRpbmdzIHtcbiAgcG9zaXRpb246IGFic29sdXRlO1xuICByaWdodDogMTVweDtcbiAgdG9wOiA1cHg7XG4gIGN1cnNvcjogcG9pbnRlcjtcbiAgdHJhbnNmb3JtOiByb3RhdGUoNDVkZWcpO1xuICBmb250LXNpemU6IDM1cHg7XG4gIGNvbG9yOiB2YXIoLS10ZXh0LW11dGVkKTtcbn1cbi5jaGFubmVscyAuY2hhbm5lbC1pdGVtIC5oZWFkZXIge1xuICBmbGV4OiAxIDEgMTAwJTtcbiAgYmFja2dyb3VuZDogdmFyKC0tY2FyZCk7XG4gIHBhZGRpbmc6IDM2cHggMjRweDtcbiAgdGV4dC1hbGlnbjogY2VudGVyO1xufVxuLmNoYW5uZWxzIC5jaGFubmVsLWl0ZW0gLmhlYWRlciAubG9nbyB7XG4gIGhlaWdodDogNjBweDtcbiAgZGlzcGxheTogZmxleDtcbn1cbi5jaGFubmVscyAuY2hhbm5lbC1pdGVtIC5oZWFkZXIgLmxvZ28gaW1nIHtcbiAgbWFyZ2luOiBhdXRvO1xufVxuLmNoYW5uZWxzIC5jaGFubmVsLWl0ZW0gLmhlYWRlciBoMSB7XG4gIGZvbnQtd2VpZ2h0OiA2MDA7XG4gIGZvbnQtc2l6ZTogMTdweDtcbiAgbGluZS1oZWlnaHQ6IDI0cHg7XG4gIGNvbG9yOiB2YXIoLS10ZXh0KTtcbiAgbWFyZ2luOiAxOHB4IDAgMTJweDtcbn1cbi5jaGFubmVscyAuY2hhbm5lbC1pdGVtIC5oZWFkZXIgcCB7XG4gIGZvbnQtc2l6ZTogMTNweDtcbiAgbGluZS1oZWlnaHQ6IDE4cHg7XG4gIGNvbG9yOiB2YXIoLS10ZXh0LW11dGVkKTtcbiAgbWFyZ2luOiAwO1xufVxuLmNoYW5uZWxzIC5jaGFubmVsLWl0ZW0gLmFjdGlvbnMge1xuICBiYWNrZ3JvdW5kOiB2YXIoLS1jYXJkLW11dGVkKTtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgcGFkZGluZzogMTJweDtcbiAgbGluZS1oZWlnaHQ6IDM2cHg7XG59XG4uY2hhbm5lbHMgLmNoYW5uZWwtaXRlbSAuYWN0aW9ucyAubGVmdCB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGZsZXg6IGF1dG87XG4gIGZvbnQtc2l6ZTogMTVweDtcbn1cbi5jaGFubmVscyAuY2hhbm5lbC1pdGVtIC5hY3Rpb25zIC5sZWZ0IFNsaWRlckZpZWxkIHtcbiAgbWFyZ2luOiAwIDEycHg7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG59XG4uY2hhbm5lbHMgLmNoYW5uZWwtaXRlbSAuYWN0aW9ucyAubGVmdCBCbG9ja0J1dHRvbiB7XG4gIGN1cnNvcjogcG9pbnRlcjtcbiAgbWFyZ2luLXJpZ2h0OiAxMHB4O1xufVxuLmNoYW5uZWxzIC5jaGFubmVsLWl0ZW0gLmFjdGlvbnMgLnJpZ2h0IHtcbiAgZGlzcGxheTogZmxleDtcbiAgZmxleDogYXV0bztcbiAganVzdGlmeS1jb250ZW50OiBmbGV4LWVuZDtcbn1cbi5jaGFubmVscyAuY2hhbm5lbC1pdGVtIC5hY3Rpb25zIC5yaWdodCBCbG9ja0J1dHRvbiB7XG4gIHBhZGRpbmctbGVmdDogNXB4O1xuICBjdXJzb3I6IHBvaW50ZXI7XG59XG4uY2hhbm5lbHMgLmNoYW5uZWwtaXRlbSAuYWN0aW9ucyAucmlnaHQgQnV0dG9uRmllbGQge1xuICBjdXJzb3I6IHBvaW50ZXI7XG59IiwiQGltcG9ydCBcIi4uLy4uLy4uL3Njc3MvX2FwcC52YXJpYWJsZXMuc2Nzc1wiO1xuXG4uY2hhbm5lbHMge1xuXG4gIEluZm9Cb3gge1xuICAgIGRpc3BsYXk6IGdyaWQ7XG4gICAgbWFyZ2luOiAwIDAgc2l6ZSgyKSAwO1xuICB9XG5cbiAgLnBsYWNlaG9sZGVyIHtcbiAgICBtYXJnaW46IHNpemUoMykgMCAwIDA7XG4gIH1cblxuICAuZ3JpZC1jb250YWluZXIge1xuICAgIC0tZ2FwVjogMjRweDtcbiAgICBAaW5jbHVkZSBicmVhay1mcm9tKDU4MHB4KSB7IC0tY29sdW1uczogMjsgLS1nYXBIOiAyNHB4OyB9XG4gICAgQGluY2x1ZGUgYnJlYWsodCkgeyAtLWNvbHVtbnM6IDE7IH1cbiAgICBAaW5jbHVkZSBicmVhay1mcm9tKDg0MHB4KSB7IC0tY29sdW1uczogMjsgfVxuICAgIEBpbmNsdWRlIGJyZWFrKHcpIHsgLS1jb2x1bW5zOiAzOyB9XG4gICAgQGluY2x1ZGUgYnJlYWsoZikgeyAtLWNvbHVtbnM6IDQ7IH1cbiAgfVxuXG4gIC8vIFNpbmdsZSBjaGFubmVyIGNhcmRcbiAgLmNoYW5uZWwtaXRlbSB7XG4gICAgQGV4dGVuZCAlYm94LXNoYWRvdy1iaWdnZXI7XG4gICAgYm9yZGVyLXJhZGl1czogdmFyKC0tcmFkaXVzKTtcbiAgICBvdmVyZmxvdzogYXV0bztcbiAgICBoZWlnaHQ6IDI4NXB4OyAvLyBmaXggaGVpZ2h0LCBzbyBsYXlvdXQgd29uJ3QganVtcCB3aGVuIHN3aXRjaGluZyB0byBzZXR0aW5nc1xuXG4gICAgLmNoYW5uZWwge1xuICAgICAgaGVpZ2h0OiAxMDAlOyAvLyBzdHJldGNoIHRvIDEwMCVcblxuICAgICAgLy8gZGVmYXVsdCB2aWV3IChsb2dvLCBuYW1lLCBkZXNjKVxuICAgICAgLnZpZXcge1xuICAgICAgICBoZWlnaHQ6IDEwMCU7XG4gICAgICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gICAgICB9XG5cbiAgICAgIC8vIGVkaXRpbmcgbW9kZSB3aXRoIGZvcm1cbiAgICAgIC5zZXR0aW5ncyB7XG4gICAgICAgIGhlaWdodDogMTAwJTtcbiAgICAgICAgZm9ybSB7IGhlaWdodDogMTAwJTsgfVxuICAgICAgICAuaGVhZGVyIHtcbiAgICAgICAgICBwYWRkaW5nOiBzaXplKDEpIHNpemUoMik7XG4gICAgICAgICAgdGV4dC1hbGlnbjogbGVmdDtcbiAgICAgICAgICBvdmVyZmxvdy15OiBhdXRvO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICB9XG5cbiAgICBJbnB1dEZpZWxkIHtcbiAgICAgIHdpZHRoOiAxMDAlO1xuICAgIH1cblxuICAgIGZvcm0ge1xuICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gICAgICBwb3NpdGlvbjogcmVsYXRpdmU7XG4gICAgfVxuXG4gICAgLmNsb3NlLXNldHRpbmdzIHtcbiAgICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgICAgIHJpZ2h0OiAxNXB4O1xuICAgICAgdG9wOiA1cHg7XG4gICAgICBjdXJzb3I6IHBvaW50ZXI7XG4gICAgICB0cmFuc2Zvcm06IHJvdGF0ZSg0NWRlZyk7XG4gICAgICBmb250LXNpemU6IDM1cHg7XG4gICAgICBjb2xvcjogdmFyKC0tdGV4dC1tdXRlZCk7XG4gICAgfVxuXG4gICAgLy8gXCJGcm9udFwiIHNpZGUgd2l0aCBsb2dvLCB0aXRsZSBhbmQgZGVzY1xuICAgIC5oZWFkZXIge1xuICAgICAgZmxleDogMSAxIDEwMCU7XG4gICAgICBiYWNrZ3JvdW5kOiB2YXIoLS1jYXJkKTtcbiAgICAgIHBhZGRpbmc6IHNpemUoMykgc2l6ZSgyKTtcbiAgICAgIHRleHQtYWxpZ246IGNlbnRlcjtcbiAgICAgIC5sb2dvIHtcbiAgICAgICAgaGVpZ2h0OiA2MHB4O1xuICAgICAgICBkaXNwbGF5OiBmbGV4O1xuICAgICAgICBpbWcgeyBtYXJnaW46IGF1dG87IH1cbiAgICAgIH1cbiAgICAgIGgxIHtcbiAgICAgICAgZm9udC13ZWlnaHQ6IDYwMDtcbiAgICAgICAgZm9udC1zaXplOiAxN3B4O1xuICAgICAgICBsaW5lLWhlaWdodDogc2l6ZSgyKTtcbiAgICAgICAgY29sb3I6IHZhcigtLXRleHQpO1xuICAgICAgICBtYXJnaW46IHNpemUoMS41KSAwIHNpemUoMSk7XG4gICAgICB9XG4gICAgICBwIHtcbiAgICAgICAgZm9udC1zaXplOiAxM3B4O1xuICAgICAgICBsaW5lLWhlaWdodDogc2l6ZSgxLjUpO1xuICAgICAgICBjb2xvcjogdmFyKC0tdGV4dC1tdXRlZCk7XG4gICAgICAgIG1hcmdpbjogMDtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBGb290ZXIgd2l0aCBhY3Rpb24gYnV0dG9uc1xuICAgIC5hY3Rpb25zIHtcbiAgICAgIEBleHRlbmQgJWNhcmQtZm9vdGVyLXNoYWRvdztcbiAgICAgIGJhY2tncm91bmQ6IHZhcigtLWNhcmQtbXV0ZWQpO1xuICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICAgICBwYWRkaW5nOiBzaXplKDEpO1xuICAgICAgbGluZS1oZWlnaHQ6IHNpemUoMyk7XG4gICAgICAubGVmdCB7XG4gICAgICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgICAgIGZsZXg6IGF1dG87XG4gICAgICAgIGZvbnQtc2l6ZTogMTVweDtcbiAgICAgICAgU2xpZGVyRmllbGQge1xuICAgICAgICAgIG1hcmdpbjogMCBzaXplKDEpO1xuICAgICAgICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgICAgICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgICAgICAgfVxuICAgICAgICBCbG9ja0J1dHRvbiB7XG4gICAgICAgICAgY3Vyc29yOiBwb2ludGVyO1xuICAgICAgICAgIG1hcmdpbi1yaWdodDogMTBweDtcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgLnJpZ2h0IHtcbiAgICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgICAgZmxleDogYXV0bztcbiAgICAgICAganVzdGlmeS1jb250ZW50OiBmbGV4LWVuZDtcbiAgICAgICAgQmxvY2tCdXR0b24ge1xuICAgICAgICAgIHBhZGRpbmctbGVmdDogNXB4O1xuICAgICAgICAgIGN1cnNvcjogcG9pbnRlcjtcbiAgICAgICAgfVxuICAgICAgICBCdXR0b25GaWVsZCB7XG4gICAgICAgICAgY3Vyc29yOiBwb2ludGVyO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICB9XG5cbn1cbiJdfQ== */");

/***/ }),

/***/ "./src/app/home/channels/channels.component.ts":
/*!*****************************************************!*\
  !*** ./src/app/home/channels/channels.component.ts ***!
  \*****************************************************/
/*! exports provided: ChannelsComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ChannelsComponent", function() { return ChannelsComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _ngrx_store__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @ngrx/store */ "./node_modules/@ngrx/store/fesm5/store.js");
/* harmony import */ var _store__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./store */ "./src/app/home/channels/store/index.ts");
/* harmony import */ var _store_actions__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./store/actions */ "./src/app/home/channels/store/actions.ts");
/* harmony import */ var _subscription_store__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../subscription/store */ "./src/app/home/subscription/store/index.ts");
/* harmony import */ var _environments_environment__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../../environments/environment */ "./src/environments/environment.ts");
/* harmony import */ var _store_actions__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../store/actions */ "./src/app/home/store/actions.ts");
/* harmony import */ var _shared_logging_service__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../shared/logging.service */ "./src/app/shared/logging.service.ts");










var ChannelsComponent = /** @class */ (function () {
    function ChannelsComponent(store, log) {
        this.store = store;
        this.log = log;
        this.config = {};
        this.subscription$ = this.store.select(_subscription_store__WEBPACK_IMPORTED_MODULE_5__["getSubscription"]);
        this.channelTestingSubscription$ = this.store.select(_store__WEBPACK_IMPORTED_MODULE_3__["getChannelTesting"]);
        this.searchValue = "";
        this.channelsFilteredBySearch = [];
        this.isDemo = _environments_environment__WEBPACK_IMPORTED_MODULE_6__["environment"].demo;
        this.openSuggest = false;
        this.suggestion = "";
        this.selectedSorting = "";
        this.sortOptions = [];
        this.supportedChannels = [
            'browser', 'email', 'slack', 'alexa', 'telegram', 'pushbullet', 'webhook', 'ifttt', 'sms', 'pushover'
        ];
        this.filteredSupportedChannels = [];
    }
    ChannelsComponent.prototype.ngOnInit = function () {
        var _this = this;
        this.log.Info("visit-channels");
        this.config = _environments_environment__WEBPACK_IMPORTED_MODULE_6__["kerberosConfig"];
        this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_4__["RequestChannels"]());
        this.subscriptionSubscription = this.subscription$.subscribe(function (subscription) {
            _this.subscription = subscription;
        });
        this.channelTestingSubscription = this.channelTestingSubscription$.subscribe(function (channelTesting) {
            _this.channelTesting = channelTesting;
        });
        this.sortOptions = [{
                text: "Name",
                value: "name",
                icon: "sort",
            }, {
                text: "Popular",
                value: "popular",
                icon: "sort",
            }];
        this.filteredSupportedChannels = this.supportedChannels;
        this.onChangeSuggestion = this.onChangeSuggestion.bind(this);
        this.showSuggest = this.showSuggest.bind(this);
        this.closeSuggest = this.closeSuggest.bind(this);
        this.sendSuggestion = this.sendSuggestion.bind(this);
        this.searching = this.searching.bind(this);
        this.onChangeSort = this.onChangeSort.bind(this);
        this.requestInformation = this.requestInformation.bind(this);
    };
    ChannelsComponent.prototype.ngAfterViewInit = function () {
    };
    ChannelsComponent.prototype.onChangeSort = function (sort) {
        this.selectedSorting = sort;
        //this.sortList();
    };
    ChannelsComponent.prototype.searching = function (value) {
        var _this = this;
        this.searchValue = value;
        this.log.Action("search-channel", { searchValue: this.searchValue });
        this.filteredSupportedChannels = this.supportedChannels.filter(function (x) {
            return !_this.searchValue || _this.searchValue === "" || x.includes(_this.searchValue) || x.toLowerCase().includes(_this.searchValue.toLowerCase());
        });
    };
    ChannelsComponent.prototype.shouldRender = function (search, element) {
        return !this.searchValue || this.searchValue === "" || element.includes(this.searchValue);
    };
    ChannelsComponent.prototype.onChangeSuggestion = function (value) {
        this.suggestion = value;
    };
    ChannelsComponent.prototype.showSuggest = function () {
        this.openSuggest = true;
    };
    ChannelsComponent.prototype.closeSuggest = function () {
        this.openSuggest = false;
    };
    ChannelsComponent.prototype.requestInformation = function (channel) {
        this.log.Action("information-channel", { channel: channel });
    };
    ChannelsComponent.prototype.sendSuggestion = function () {
        if (this.suggestion != "") {
            this.log.Action("send-channel-suggestion", { suggestion: this.suggestion });
            this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_7__["SendFeedback"]("Channel suggestion: " + this.suggestion));
            this.openSuggest = false;
            this.suggestion = "";
        }
    };
    ChannelsComponent.prototype.ngOnDestroy = function () {
        this.subscriptionSubscription.unsubscribe();
        this.channelTestingSubscription.unsubscribe();
    };
    ChannelsComponent.ctorParameters = function () { return [
        { type: _ngrx_store__WEBPACK_IMPORTED_MODULE_2__["Store"] },
        { type: _shared_logging_service__WEBPACK_IMPORTED_MODULE_8__["LoggingService"] }
    ]; };
    ChannelsComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
            template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! raw-loader!./channels.component.html */ "./node_modules/raw-loader/dist/cjs.js!./src/app/home/channels/channels.component.html")).default,
            encapsulation: _angular_core__WEBPACK_IMPORTED_MODULE_1__["ViewEncapsulation"].None // @TODO: fix layout and remove View Encapsulation
            ,
            styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! ./channels.component.scss */ "./src/app/home/channels/channels.component.scss")).default]
        }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:paramtypes", [_ngrx_store__WEBPACK_IMPORTED_MODULE_2__["Store"],
            _shared_logging_service__WEBPACK_IMPORTED_MODULE_8__["LoggingService"]])
    ], ChannelsComponent);
    return ChannelsComponent;
}());



/***/ }),

/***/ "./src/app/home/channels/channels.module.ts":
/*!**************************************************!*\
  !*** ./src/app/home/channels/channels.module.ts ***!
  \**************************************************/
/*! exports provided: ChannelsModule */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ChannelsModule", function() { return ChannelsModule; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common */ "./node_modules/@angular/common/fesm5/common.js");
/* harmony import */ var _angular_material_dialog__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/material/dialog */ "./node_modules/@angular/material/esm5/dialog.es5.js");
/* harmony import */ var _angular_material_form_field__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/material/form-field */ "./node_modules/@angular/material/esm5/form-field.es5.js");
/* harmony import */ var _angular_material_icon__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/material/icon */ "./node_modules/@angular/material/esm5/icon.es5.js");
/* harmony import */ var _angular_material_input__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/material/input */ "./node_modules/@angular/material/esm5/input.es5.js");
/* harmony import */ var _angular_material_paginator__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/material/paginator */ "./node_modules/@angular/material/esm5/paginator.es5.js");
/* harmony import */ var _angular_material_table__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/material/table */ "./node_modules/@angular/material/esm5/table.es5.js");
/* harmony import */ var _angular_material_tooltip__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/material/tooltip */ "./node_modules/@angular/material/esm5/tooltip.es5.js");
/* harmony import */ var _channels_routes__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./channels.routes */ "./src/app/home/channels/channels.routes.ts");
/* harmony import */ var _shared_pipes_pipe_module__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../shared/pipes/pipe.module */ "./src/app/shared/pipes/pipe.module.ts");
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @angular/forms */ "./node_modules/@angular/forms/fesm5/forms.js");
/* harmony import */ var _shared_widgets_widget_module__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../shared/widgets/widget.module */ "./src/app/shared/widgets/widget.module.ts");














var ChannelsModule = /** @class */ (function () {
    function ChannelsModule() {
    }
    ChannelsModule = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"])({
            imports: [
                _channels_routes__WEBPACK_IMPORTED_MODULE_10__["ChannelsRoutes"].getAppRoutes(),
                _angular_forms__WEBPACK_IMPORTED_MODULE_12__["FormsModule"],
                _angular_common__WEBPACK_IMPORTED_MODULE_2__["CommonModule"],
                _shared_pipes_pipe_module__WEBPACK_IMPORTED_MODULE_11__["PipeModule"],
                _angular_material_form_field__WEBPACK_IMPORTED_MODULE_4__["MatFormFieldModule"],
                _angular_material_input__WEBPACK_IMPORTED_MODULE_6__["MatInputModule"],
                _angular_material_dialog__WEBPACK_IMPORTED_MODULE_3__["MatDialogModule"],
                _angular_material_icon__WEBPACK_IMPORTED_MODULE_5__["MatIconModule"],
                _angular_material_table__WEBPACK_IMPORTED_MODULE_8__["MatTableModule"],
                _angular_material_tooltip__WEBPACK_IMPORTED_MODULE_9__["MatTooltipModule"],
                _angular_material_paginator__WEBPACK_IMPORTED_MODULE_7__["MatPaginatorModule"],
                _angular_forms__WEBPACK_IMPORTED_MODULE_12__["FormsModule"],
                _angular_forms__WEBPACK_IMPORTED_MODULE_12__["ReactiveFormsModule"],
                _shared_widgets_widget_module__WEBPACK_IMPORTED_MODULE_13__["WidgetModule"]
            ],
            entryComponents: _channels_routes__WEBPACK_IMPORTED_MODULE_10__["ChannelsRoutes"].getEntryComponents(),
            declarations: _channels_routes__WEBPACK_IMPORTED_MODULE_10__["ChannelsRoutes"].getDeclarations()
        })
    ], ChannelsModule);
    return ChannelsModule;
}());



/***/ }),

/***/ "./src/app/home/channels/channels.routes.ts":
/*!**************************************************!*\
  !*** ./src/app/home/channels/channels.routes.ts ***!
  \**************************************************/
/*! exports provided: ChannelsRoutes */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ChannelsRoutes", function() { return ChannelsRoutes; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/router */ "./node_modules/@angular/router/fesm5/router.js");
/* harmony import */ var _channels_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./channels.component */ "./src/app/home/channels/channels.component.ts");
/* harmony import */ var _blocks_browser_browser_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./blocks/browser/browser.component */ "./src/app/home/channels/blocks/browser/browser.component.ts");
/* harmony import */ var _blocks_help_help_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./blocks/help/help.component */ "./src/app/home/channels/blocks/help/help.component.ts");
/* harmony import */ var _blocks_email_email_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./blocks/email/email.component */ "./src/app/home/channels/blocks/email/email.component.ts");
/* harmony import */ var _blocks_slack_slack_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./blocks/slack/slack.component */ "./src/app/home/channels/blocks/slack/slack.component.ts");
/* harmony import */ var _blocks_webhook_webhook_component__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./blocks/webhook/webhook.component */ "./src/app/home/channels/blocks/webhook/webhook.component.ts");
/* harmony import */ var _blocks_sms_sms_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./blocks/sms/sms.component */ "./src/app/home/channels/blocks/sms/sms.component.ts");
/* harmony import */ var _blocks_pushover_pushover_component__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./blocks/pushover/pushover.component */ "./src/app/home/channels/blocks/pushover/pushover.component.ts");
/* harmony import */ var _blocks_ifttt_ifttt_component__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./blocks/ifttt/ifttt.component */ "./src/app/home/channels/blocks/ifttt/ifttt.component.ts");
/* harmony import */ var _blocks_alexa_alexa_component__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./blocks/alexa/alexa.component */ "./src/app/home/channels/blocks/alexa/alexa.component.ts");
/* harmony import */ var _blocks_pushbullet_pushbullet_component__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./blocks/pushbullet/pushbullet.component */ "./src/app/home/channels/blocks/pushbullet/pushbullet.component.ts");
/* harmony import */ var _blocks_telegram_telegram_component__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./blocks/telegram/telegram.component */ "./src/app/home/channels/blocks/telegram/telegram.component.ts");
/* harmony import */ var _blocks_channelnothere_channelnothere_component__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./blocks/channelnothere/channelnothere.component */ "./src/app/home/channels/blocks/channelnothere/channelnothere.component.ts");















var ChannelsRoutes = /** @class */ (function () {
    function ChannelsRoutes() {
    }
    ChannelsRoutes.getEntryComponents = function () {
        return [
            _blocks_help_help_component__WEBPACK_IMPORTED_MODULE_4__["HelpComponent"]
        ];
    };
    ChannelsRoutes.getDeclarations = function () {
        return [
            _blocks_help_help_component__WEBPACK_IMPORTED_MODULE_4__["HelpComponent"],
            _channels_component__WEBPACK_IMPORTED_MODULE_2__["ChannelsComponent"],
            _blocks_browser_browser_component__WEBPACK_IMPORTED_MODULE_3__["BrowserComponent"],
            _blocks_email_email_component__WEBPACK_IMPORTED_MODULE_5__["EmailComponent"],
            _blocks_webhook_webhook_component__WEBPACK_IMPORTED_MODULE_7__["WebhookComponent"],
            _blocks_sms_sms_component__WEBPACK_IMPORTED_MODULE_8__["SmsComponent"],
            _blocks_pushover_pushover_component__WEBPACK_IMPORTED_MODULE_9__["PushoverComponent"],
            _blocks_ifttt_ifttt_component__WEBPACK_IMPORTED_MODULE_10__["IftttComponent"],
            _blocks_alexa_alexa_component__WEBPACK_IMPORTED_MODULE_11__["AlexaComponent"],
            _blocks_slack_slack_component__WEBPACK_IMPORTED_MODULE_6__["SlackComponent"],
            _blocks_pushbullet_pushbullet_component__WEBPACK_IMPORTED_MODULE_12__["PushbulletComponent"],
            _blocks_telegram_telegram_component__WEBPACK_IMPORTED_MODULE_13__["TelegramComponent"],
            _blocks_channelnothere_channelnothere_component__WEBPACK_IMPORTED_MODULE_14__["ChannelNotHereComponent"]
        ];
    };
    ChannelsRoutes.getAppRoutes = function () {
        return _angular_router__WEBPACK_IMPORTED_MODULE_1__["RouterModule"].forChild([
            {
                path: '',
                component: _channels_component__WEBPACK_IMPORTED_MODULE_2__["ChannelsComponent"]
            },
        ]);
    };
    return ChannelsRoutes;
}());

;


/***/ })

}]);
//# sourceMappingURL=channels-channels-module.js.map