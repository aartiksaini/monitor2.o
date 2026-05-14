(window["webpackJsonp"] = window["webpackJsonp"] || []).push([["alerts-alerts-module"],{

/***/ "./node_modules/@angular/material/esm5/slider.es5.js":
/*!***********************************************************!*\
  !*** ./node_modules/@angular/material/esm5/slider.es5.js ***!
  \***********************************************************/
/*! exports provided: MatSliderModule, MAT_SLIDER_VALUE_ACCESSOR, MatSliderChange, MatSlider */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "MatSliderModule", function() { return MatSliderModule; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "MAT_SLIDER_VALUE_ACCESSOR", function() { return MAT_SLIDER_VALUE_ACCESSOR; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "MatSliderChange", function() { return MatSliderChange; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "MatSlider", function() { return MatSlider; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_cdk_a11y__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/cdk/a11y */ "./node_modules/@angular/cdk/esm5/a11y.es5.js");
/* harmony import */ var _angular_cdk_bidi__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/cdk/bidi */ "./node_modules/@angular/cdk/esm5/bidi.es5.js");
/* harmony import */ var _angular_cdk_coercion__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/cdk/coercion */ "./node_modules/@angular/cdk/esm5/coercion.es5.js");
/* harmony import */ var _angular_cdk_keycodes__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/cdk/keycodes */ "./node_modules/@angular/cdk/esm5/keycodes.es5.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/forms */ "./node_modules/@angular/forms/fesm5/forms.js");
/* harmony import */ var _angular_material_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/material/core */ "./node_modules/@angular/material/esm5/core.es5.js");
/* harmony import */ var _angular_platform_browser_animations__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/platform-browser/animations */ "./node_modules/@angular/platform-browser/fesm5/animations.js");
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! rxjs */ "./node_modules/rxjs/_esm5/index.js");
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/common */ "./node_modules/@angular/common/fesm5/common.js");
/* harmony import */ var _angular_platform_browser__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/platform-browser */ "./node_modules/@angular/platform-browser/fesm5/platform-browser.js");
/**
 * @license
 * Copyright Google LLC All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://angular.io/license
 */













/**
 * @fileoverview added by tsickle
 * @suppress {checkTypes,extraRequire,missingOverride,missingReturn,unusedPrivateMembers,uselessCode} checked by tsc
 */
/**
 * Visually, a 30px separation between tick marks looks best. This is very subjective but it is
 * the default separation we chose.
 * @type {?}
 */
var MIN_AUTO_TICK_SEPARATION = 30;
/**
 * The thumb gap size for a disabled slider.
 * @type {?}
 */
var DISABLED_THUMB_GAP = 7;
/**
 * The thumb gap size for a non-active slider at its minimum value.
 * @type {?}
 */
var MIN_VALUE_NONACTIVE_THUMB_GAP = 7;
/**
 * The thumb gap size for an active slider at its minimum value.
 * @type {?}
 */
var MIN_VALUE_ACTIVE_THUMB_GAP = 10;
/**
 * Provider Expression that allows mat-slider to register as a ControlValueAccessor.
 * This allows it to support [(ngModel)] and [formControl].
 * \@docs-private
 * @type {?}
 */
var MAT_SLIDER_VALUE_ACCESSOR = {
    provide: _angular_forms__WEBPACK_IMPORTED_MODULE_6__["NG_VALUE_ACCESSOR"],
    useExisting: Object(_angular_core__WEBPACK_IMPORTED_MODULE_5__["forwardRef"])((/**
     * @return {?}
     */
    function () { return MatSlider; })),
    multi: true
};
/**
 * A simple change event emitted by the MatSlider component.
 */
var  /**
 * A simple change event emitted by the MatSlider component.
 */
MatSliderChange = /** @class */ (function () {
    function MatSliderChange() {
    }
    return MatSliderChange;
}());
// Boilerplate for applying mixins to MatSlider.
/**
 * \@docs-private
 */
var 
// Boilerplate for applying mixins to MatSlider.
/**
 * \@docs-private
 */
MatSliderBase = /** @class */ (function () {
    function MatSliderBase(_elementRef) {
        this._elementRef = _elementRef;
    }
    return MatSliderBase;
}());
/** @type {?} */
var _MatSliderMixinBase = Object(_angular_material_core__WEBPACK_IMPORTED_MODULE_7__["mixinTabIndex"])(Object(_angular_material_core__WEBPACK_IMPORTED_MODULE_7__["mixinColor"])(Object(_angular_material_core__WEBPACK_IMPORTED_MODULE_7__["mixinDisabled"])(MatSliderBase), 'accent'));
/**
 * Allows users to select from a range of values by moving the slider thumb. It is similar in
 * behavior to the native `<input type="range">` element.
 */
var MatSlider = /** @class */ (function (_super) {
    Object(tslib__WEBPACK_IMPORTED_MODULE_0__["__extends"])(MatSlider, _super);
    function MatSlider(elementRef, _focusMonitor, _changeDetectorRef, _dir, tabIndex, _animationMode) {
        var _this = _super.call(this, elementRef) || this;
        _this._focusMonitor = _focusMonitor;
        _this._changeDetectorRef = _changeDetectorRef;
        _this._dir = _dir;
        _this._animationMode = _animationMode;
        _this._invert = false;
        _this._max = 100;
        _this._min = 0;
        _this._step = 1;
        _this._thumbLabel = false;
        _this._tickInterval = 0;
        _this._value = null;
        _this._vertical = false;
        /**
         * Event emitted when the slider value has changed.
         */
        _this.change = new _angular_core__WEBPACK_IMPORTED_MODULE_5__["EventEmitter"]();
        /**
         * Event emitted when the slider thumb moves.
         */
        _this.input = new _angular_core__WEBPACK_IMPORTED_MODULE_5__["EventEmitter"]();
        /**
         * Emits when the raw value of the slider changes. This is here primarily
         * to facilitate the two-way binding for the `value` input.
         * \@docs-private
         */
        _this.valueChange = new _angular_core__WEBPACK_IMPORTED_MODULE_5__["EventEmitter"]();
        /**
         * onTouch function registered via registerOnTouch (ControlValueAccessor).
         */
        _this.onTouched = (/**
         * @return {?}
         */
        function () { });
        _this._percent = 0;
        /**
         * Whether or not the thumb is sliding.
         * Used to determine if there should be a transition for the thumb and fill track.
         */
        _this._isSliding = false;
        /**
         * Whether or not the slider is active (clicked or sliding).
         * Used to shrink and grow the thumb as according to the Material Design spec.
         */
        _this._isActive = false;
        /**
         * The size of a tick interval as a percentage of the size of the track.
         */
        _this._tickIntervalPercent = 0;
        /**
         * The dimensions of the slider.
         */
        _this._sliderDimensions = null;
        _this._controlValueAccessorChangeFn = (/**
         * @return {?}
         */
        function () { });
        /**
         * Subscription to the Directionality change EventEmitter.
         */
        _this._dirChangeSubscription = rxjs__WEBPACK_IMPORTED_MODULE_9__["Subscription"].EMPTY;
        _this.tabIndex = parseInt(tabIndex) || 0;
        return _this;
    }
    Object.defineProperty(MatSlider.prototype, "invert", {
        /** Whether the slider is inverted. */
        get: /**
         * Whether the slider is inverted.
         * @return {?}
         */
        function () { return this._invert; },
        set: /**
         * @param {?} value
         * @return {?}
         */
        function (value) {
            this._invert = Object(_angular_cdk_coercion__WEBPACK_IMPORTED_MODULE_3__["coerceBooleanProperty"])(value);
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(MatSlider.prototype, "max", {
        /** The maximum value that the slider can have. */
        get: /**
         * The maximum value that the slider can have.
         * @return {?}
         */
        function () { return this._max; },
        set: /**
         * @param {?} v
         * @return {?}
         */
        function (v) {
            this._max = Object(_angular_cdk_coercion__WEBPACK_IMPORTED_MODULE_3__["coerceNumberProperty"])(v, this._max);
            this._percent = this._calculatePercentage(this._value);
            // Since this also modifies the percentage, we need to let the change detection know.
            this._changeDetectorRef.markForCheck();
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(MatSlider.prototype, "min", {
        /** The minimum value that the slider can have. */
        get: /**
         * The minimum value that the slider can have.
         * @return {?}
         */
        function () { return this._min; },
        set: /**
         * @param {?} v
         * @return {?}
         */
        function (v) {
            this._min = Object(_angular_cdk_coercion__WEBPACK_IMPORTED_MODULE_3__["coerceNumberProperty"])(v, this._min);
            // If the value wasn't explicitly set by the user, set it to the min.
            if (this._value === null) {
                this.value = this._min;
            }
            this._percent = this._calculatePercentage(this._value);
            // Since this also modifies the percentage, we need to let the change detection know.
            this._changeDetectorRef.markForCheck();
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(MatSlider.prototype, "step", {
        /** The values at which the thumb will snap. */
        get: /**
         * The values at which the thumb will snap.
         * @return {?}
         */
        function () { return this._step; },
        set: /**
         * @param {?} v
         * @return {?}
         */
        function (v) {
            this._step = Object(_angular_cdk_coercion__WEBPACK_IMPORTED_MODULE_3__["coerceNumberProperty"])(v, this._step);
            if (this._step % 1 !== 0) {
                this._roundToDecimal = (/** @type {?} */ (this._step.toString().split('.').pop())).length;
            }
            // Since this could modify the label, we need to notify the change detection.
            this._changeDetectorRef.markForCheck();
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(MatSlider.prototype, "thumbLabel", {
        /** Whether or not to show the thumb label. */
        get: /**
         * Whether or not to show the thumb label.
         * @return {?}
         */
        function () { return this._thumbLabel; },
        set: /**
         * @param {?} value
         * @return {?}
         */
        function (value) { this._thumbLabel = Object(_angular_cdk_coercion__WEBPACK_IMPORTED_MODULE_3__["coerceBooleanProperty"])(value); },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(MatSlider.prototype, "tickInterval", {
        /**
         * How often to show ticks. Relative to the step so that a tick always appears on a step.
         * Ex: Tick interval of 4 with a step of 3 will draw a tick every 4 steps (every 12 values).
         */
        get: /**
         * How often to show ticks. Relative to the step so that a tick always appears on a step.
         * Ex: Tick interval of 4 with a step of 3 will draw a tick every 4 steps (every 12 values).
         * @return {?}
         */
        function () { return this._tickInterval; },
        set: /**
         * @param {?} value
         * @return {?}
         */
        function (value) {
            if (value === 'auto') {
                this._tickInterval = 'auto';
            }
            else if (typeof value === 'number' || typeof value === 'string') {
                this._tickInterval = Object(_angular_cdk_coercion__WEBPACK_IMPORTED_MODULE_3__["coerceNumberProperty"])(value, (/** @type {?} */ (this._tickInterval)));
            }
            else {
                this._tickInterval = 0;
            }
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(MatSlider.prototype, "value", {
        /** Value of the slider. */
        get: /**
         * Value of the slider.
         * @return {?}
         */
        function () {
            // If the value needs to be read and it is still uninitialized, initialize it to the min.
            if (this._value === null) {
                this.value = this._min;
            }
            return this._value;
        },
        set: /**
         * @param {?} v
         * @return {?}
         */
        function (v) {
            if (v !== this._value) {
                /** @type {?} */
                var value = Object(_angular_cdk_coercion__WEBPACK_IMPORTED_MODULE_3__["coerceNumberProperty"])(v);
                // While incrementing by a decimal we can end up with values like 33.300000000000004.
                // Truncate it to ensure that it matches the label and to make it easier to work with.
                if (this._roundToDecimal) {
                    value = parseFloat(value.toFixed(this._roundToDecimal));
                }
                this._value = value;
                this._percent = this._calculatePercentage(this._value);
                // Since this also modifies the percentage, we need to let the change detection know.
                this._changeDetectorRef.markForCheck();
            }
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(MatSlider.prototype, "vertical", {
        /** Whether the slider is vertical. */
        get: /**
         * Whether the slider is vertical.
         * @return {?}
         */
        function () { return this._vertical; },
        set: /**
         * @param {?} value
         * @return {?}
         */
        function (value) {
            this._vertical = Object(_angular_cdk_coercion__WEBPACK_IMPORTED_MODULE_3__["coerceBooleanProperty"])(value);
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(MatSlider.prototype, "displayValue", {
        /** The value to be used for display purposes. */
        get: /**
         * The value to be used for display purposes.
         * @return {?}
         */
        function () {
            if (this.displayWith) {
                // Value is never null but since setters and getters cannot have
                // different types, the value getter is also typed to return null.
                return this.displayWith((/** @type {?} */ (this.value)));
            }
            // Note that this could be improved further by rounding something like 0.999 to 1 or
            // 0.899 to 0.9, however it is very performance sensitive, because it gets called on
            // every change detection cycle.
            if (this._roundToDecimal && this.value && this.value % 1 !== 0) {
                return this.value.toFixed(this._roundToDecimal);
            }
            return this.value || 0;
        },
        enumerable: true,
        configurable: true
    });
    /** set focus to the host element */
    /**
     * set focus to the host element
     * @param {?=} options
     * @return {?}
     */
    MatSlider.prototype.focus = /**
     * set focus to the host element
     * @param {?=} options
     * @return {?}
     */
    function (options) {
        this._focusHostElement(options);
    };
    /** blur the host element */
    /**
     * blur the host element
     * @return {?}
     */
    MatSlider.prototype.blur = /**
     * blur the host element
     * @return {?}
     */
    function () {
        this._blurHostElement();
    };
    Object.defineProperty(MatSlider.prototype, "percent", {
        /** The percentage of the slider that coincides with the value. */
        get: /**
         * The percentage of the slider that coincides with the value.
         * @return {?}
         */
        function () { return this._clamp(this._percent); },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(MatSlider.prototype, "_invertAxis", {
        /**
         * Whether the axis of the slider is inverted.
         * (i.e. whether moving the thumb in the positive x or y direction decreases the slider's value).
         */
        get: /**
         * Whether the axis of the slider is inverted.
         * (i.e. whether moving the thumb in the positive x or y direction decreases the slider's value).
         * @return {?}
         */
        function () {
            // Standard non-inverted mode for a vertical slider should be dragging the thumb from bottom to
            // top. However from a y-axis standpoint this is inverted.
            return this.vertical ? !this.invert : this.invert;
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(MatSlider.prototype, "_isMinValue", {
        /** Whether the slider is at its minimum value. */
        get: /**
         * Whether the slider is at its minimum value.
         * @return {?}
         */
        function () {
            return this.percent === 0;
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(MatSlider.prototype, "_thumbGap", {
        /**
         * The amount of space to leave between the slider thumb and the track fill & track background
         * elements.
         */
        get: /**
         * The amount of space to leave between the slider thumb and the track fill & track background
         * elements.
         * @return {?}
         */
        function () {
            if (this.disabled) {
                return DISABLED_THUMB_GAP;
            }
            if (this._isMinValue && !this.thumbLabel) {
                return this._isActive ? MIN_VALUE_ACTIVE_THUMB_GAP : MIN_VALUE_NONACTIVE_THUMB_GAP;
            }
            return 0;
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(MatSlider.prototype, "_trackBackgroundStyles", {
        /** CSS styles for the track background element. */
        get: /**
         * CSS styles for the track background element.
         * @return {?}
         */
        function () {
            /** @type {?} */
            var axis = this.vertical ? 'Y' : 'X';
            /** @type {?} */
            var scale = this.vertical ? "1, " + (1 - this.percent) + ", 1" : 1 - this.percent + ", 1, 1";
            /** @type {?} */
            var sign = this._shouldInvertMouseCoords() ? '-' : '';
            return {
                // scale3d avoids some rendering issues in Chrome. See #12071.
                transform: "translate" + axis + "(" + sign + this._thumbGap + "px) scale3d(" + scale + ")"
            };
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(MatSlider.prototype, "_trackFillStyles", {
        /** CSS styles for the track fill element. */
        get: /**
         * CSS styles for the track fill element.
         * @return {?}
         */
        function () {
            /** @type {?} */
            var axis = this.vertical ? 'Y' : 'X';
            /** @type {?} */
            var scale = this.vertical ? "1, " + this.percent + ", 1" : this.percent + ", 1, 1";
            /** @type {?} */
            var sign = this._shouldInvertMouseCoords() ? '' : '-';
            return {
                // scale3d avoids some rendering issues in Chrome. See #12071.
                transform: "translate" + axis + "(" + sign + this._thumbGap + "px) scale3d(" + scale + ")"
            };
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(MatSlider.prototype, "_ticksContainerStyles", {
        /** CSS styles for the ticks container element. */
        get: /**
         * CSS styles for the ticks container element.
         * @return {?}
         */
        function () {
            /** @type {?} */
            var axis = this.vertical ? 'Y' : 'X';
            // For a horizontal slider in RTL languages we push the ticks container off the left edge
            // instead of the right edge to avoid causing a horizontal scrollbar to appear.
            /** @type {?} */
            var sign = !this.vertical && this._getDirection() == 'rtl' ? '' : '-';
            /** @type {?} */
            var offset = this._tickIntervalPercent / 2 * 100;
            return {
                'transform': "translate" + axis + "(" + sign + offset + "%)"
            };
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(MatSlider.prototype, "_ticksStyles", {
        /** CSS styles for the ticks element. */
        get: /**
         * CSS styles for the ticks element.
         * @return {?}
         */
        function () {
            /** @type {?} */
            var tickSize = this._tickIntervalPercent * 100;
            /** @type {?} */
            var backgroundSize = this.vertical ? "2px " + tickSize + "%" : tickSize + "% 2px";
            /** @type {?} */
            var axis = this.vertical ? 'Y' : 'X';
            // Depending on the direction we pushed the ticks container, push the ticks the opposite
            // direction to re-center them but clip off the end edge. In RTL languages we need to flip the
            // ticks 180 degrees so we're really cutting off the end edge abd not the start.
            /** @type {?} */
            var sign = !this.vertical && this._getDirection() == 'rtl' ? '-' : '';
            /** @type {?} */
            var rotate = !this.vertical && this._getDirection() == 'rtl' ? ' rotate(180deg)' : '';
            /** @type {?} */
            var styles = {
                'backgroundSize': backgroundSize,
                // Without translateZ ticks sometimes jitter as the slider moves on Chrome & Firefox.
                'transform': "translateZ(0) translate" + axis + "(" + sign + tickSize / 2 + "%)" + rotate
            };
            if (this._isMinValue && this._thumbGap) {
                /** @type {?} */
                var side = this.vertical ?
                    (this._invertAxis ? 'Bottom' : 'Top') :
                    (this._invertAxis ? 'Right' : 'Left');
                styles["padding" + side] = this._thumbGap + "px";
            }
            return styles;
        },
        enumerable: true,
        configurable: true
    });
    Object.defineProperty(MatSlider.prototype, "_thumbContainerStyles", {
        get: /**
         * @return {?}
         */
        function () {
            /** @type {?} */
            var axis = this.vertical ? 'Y' : 'X';
            // For a horizontal slider in RTL languages we push the thumb container off the left edge
            // instead of the right edge to avoid causing a horizontal scrollbar to appear.
            /** @type {?} */
            var invertOffset = (this._getDirection() == 'rtl' && !this.vertical) ? !this._invertAxis : this._invertAxis;
            /** @type {?} */
            var offset = (invertOffset ? this.percent : 1 - this.percent) * 100;
            return {
                'transform': "translate" + axis + "(-" + offset + "%)"
            };
        },
        enumerable: true,
        configurable: true
    });
    /**
     * Whether mouse events should be converted to a slider position by calculating their distance
     * from the right or bottom edge of the slider as opposed to the top or left.
     */
    /**
     * Whether mouse events should be converted to a slider position by calculating their distance
     * from the right or bottom edge of the slider as opposed to the top or left.
     * @return {?}
     */
    MatSlider.prototype._shouldInvertMouseCoords = /**
     * Whether mouse events should be converted to a slider position by calculating their distance
     * from the right or bottom edge of the slider as opposed to the top or left.
     * @return {?}
     */
    function () {
        return (this._getDirection() == 'rtl' && !this.vertical) ? !this._invertAxis : this._invertAxis;
    };
    /** The language direction for this slider element. */
    /**
     * The language direction for this slider element.
     * @private
     * @return {?}
     */
    MatSlider.prototype._getDirection = /**
     * The language direction for this slider element.
     * @private
     * @return {?}
     */
    function () {
        return (this._dir && this._dir.value == 'rtl') ? 'rtl' : 'ltr';
    };
    /**
     * @return {?}
     */
    MatSlider.prototype.ngOnInit = /**
     * @return {?}
     */
    function () {
        var _this = this;
        this._focusMonitor
            .monitor(this._elementRef, true)
            .subscribe((/**
         * @param {?} origin
         * @return {?}
         */
        function (origin) {
            _this._isActive = !!origin && origin !== 'keyboard';
            _this._changeDetectorRef.detectChanges();
        }));
        if (this._dir) {
            this._dirChangeSubscription = this._dir.change.subscribe((/**
             * @return {?}
             */
            function () {
                _this._changeDetectorRef.markForCheck();
            }));
        }
    };
    /**
     * @return {?}
     */
    MatSlider.prototype.ngOnDestroy = /**
     * @return {?}
     */
    function () {
        this._focusMonitor.stopMonitoring(this._elementRef);
        this._dirChangeSubscription.unsubscribe();
    };
    /**
     * @return {?}
     */
    MatSlider.prototype._onMouseenter = /**
     * @return {?}
     */
    function () {
        if (this.disabled) {
            return;
        }
        // We save the dimensions of the slider here so we can use them to update the spacing of the
        // ticks and determine where on the slider click and slide events happen.
        this._sliderDimensions = this._getSliderDimensions();
        this._updateTickIntervalPercent();
    };
    /**
     * @param {?} event
     * @return {?}
     */
    MatSlider.prototype._onMousedown = /**
     * @param {?} event
     * @return {?}
     */
    function (event) {
        // Don't do anything if the slider is disabled or the
        // user is using anything other than the main mouse button.
        if (this.disabled || event.button !== 0) {
            return;
        }
        /** @type {?} */
        var oldValue = this.value;
        this._isSliding = false;
        this._focusHostElement();
        this._updateValueFromPosition({ x: event.clientX, y: event.clientY });
        // Emit a change and input event if the value changed.
        if (oldValue != this.value) {
            this._emitInputEvent();
            this._emitChangeEvent();
        }
    };
    /**
     * @param {?} event
     * @return {?}
     */
    MatSlider.prototype._onSlide = /**
     * @param {?} event
     * @return {?}
     */
    function (event) {
        if (this.disabled) {
            return;
        }
        // The slide start event sometimes fails to fire on iOS, so if we're not already in the sliding
        // state, call the slide start handler manually.
        if (!this._isSliding) {
            this._onSlideStart(null);
        }
        // Prevent the slide from selecting anything else.
        event.preventDefault();
        /** @type {?} */
        var oldValue = this.value;
        this._updateValueFromPosition({ x: event.center.x, y: event.center.y });
        // Native range elements always emit `input` events when the value changed while sliding.
        if (oldValue != this.value) {
            this._emitInputEvent();
        }
    };
    /**
     * @param {?} event
     * @return {?}
     */
    MatSlider.prototype._onSlideStart = /**
     * @param {?} event
     * @return {?}
     */
    function (event) {
        if (this.disabled || this._isSliding) {
            return;
        }
        // Simulate mouseenter in case this is a mobile device.
        this._onMouseenter();
        this._isSliding = true;
        this._focusHostElement();
        this._valueOnSlideStart = this.value;
        if (event) {
            this._updateValueFromPosition({ x: event.center.x, y: event.center.y });
            event.preventDefault();
        }
    };
    /**
     * @return {?}
     */
    MatSlider.prototype._onSlideEnd = /**
     * @return {?}
     */
    function () {
        this._isSliding = false;
        if (this._valueOnSlideStart != this.value && !this.disabled) {
            this._emitChangeEvent();
        }
        this._valueOnSlideStart = null;
    };
    /**
     * @return {?}
     */
    MatSlider.prototype._onFocus = /**
     * @return {?}
     */
    function () {
        // We save the dimensions of the slider here so we can use them to update the spacing of the
        // ticks and determine where on the slider click and slide events happen.
        this._sliderDimensions = this._getSliderDimensions();
        this._updateTickIntervalPercent();
    };
    /**
     * @return {?}
     */
    MatSlider.prototype._onBlur = /**
     * @return {?}
     */
    function () {
        this.onTouched();
    };
    /**
     * @param {?} event
     * @return {?}
     */
    MatSlider.prototype._onKeydown = /**
     * @param {?} event
     * @return {?}
     */
    function (event) {
        if (this.disabled || Object(_angular_cdk_keycodes__WEBPACK_IMPORTED_MODULE_4__["hasModifierKey"])(event)) {
            return;
        }
        /** @type {?} */
        var oldValue = this.value;
        switch (event.keyCode) {
            case _angular_cdk_keycodes__WEBPACK_IMPORTED_MODULE_4__["PAGE_UP"]:
                this._increment(10);
                break;
            case _angular_cdk_keycodes__WEBPACK_IMPORTED_MODULE_4__["PAGE_DOWN"]:
                this._increment(-10);
                break;
            case _angular_cdk_keycodes__WEBPACK_IMPORTED_MODULE_4__["END"]:
                this.value = this.max;
                break;
            case _angular_cdk_keycodes__WEBPACK_IMPORTED_MODULE_4__["HOME"]:
                this.value = this.min;
                break;
            case _angular_cdk_keycodes__WEBPACK_IMPORTED_MODULE_4__["LEFT_ARROW"]:
                // NOTE: For a sighted user it would make more sense that when they press an arrow key on an
                // inverted slider the thumb moves in that direction. However for a blind user, nothing
                // about the slider indicates that it is inverted. They will expect left to be decrement,
                // regardless of how it appears on the screen. For speakers ofRTL languages, they probably
                // expect left to mean increment. Therefore we flip the meaning of the side arrow keys for
                // RTL. For inverted sliders we prefer a good a11y experience to having it "look right" for
                // sighted users, therefore we do not swap the meaning.
                this._increment(this._getDirection() == 'rtl' ? 1 : -1);
                break;
            case _angular_cdk_keycodes__WEBPACK_IMPORTED_MODULE_4__["UP_ARROW"]:
                this._increment(1);
                break;
            case _angular_cdk_keycodes__WEBPACK_IMPORTED_MODULE_4__["RIGHT_ARROW"]:
                // See comment on LEFT_ARROW about the conditions under which we flip the meaning.
                this._increment(this._getDirection() == 'rtl' ? -1 : 1);
                break;
            case _angular_cdk_keycodes__WEBPACK_IMPORTED_MODULE_4__["DOWN_ARROW"]:
                this._increment(-1);
                break;
            default:
                // Return if the key is not one that we explicitly handle to avoid calling preventDefault on
                // it.
                return;
        }
        if (oldValue != this.value) {
            this._emitInputEvent();
            this._emitChangeEvent();
        }
        this._isSliding = true;
        event.preventDefault();
    };
    /**
     * @return {?}
     */
    MatSlider.prototype._onKeyup = /**
     * @return {?}
     */
    function () {
        this._isSliding = false;
    };
    /** Increments the slider by the given number of steps (negative number decrements). */
    /**
     * Increments the slider by the given number of steps (negative number decrements).
     * @private
     * @param {?} numSteps
     * @return {?}
     */
    MatSlider.prototype._increment = /**
     * Increments the slider by the given number of steps (negative number decrements).
     * @private
     * @param {?} numSteps
     * @return {?}
     */
    function (numSteps) {
        this.value = this._clamp((this.value || 0) + this.step * numSteps, this.min, this.max);
    };
    /** Calculate the new value from the new physical location. The value will always be snapped. */
    /**
     * Calculate the new value from the new physical location. The value will always be snapped.
     * @private
     * @param {?} pos
     * @return {?}
     */
    MatSlider.prototype._updateValueFromPosition = /**
     * Calculate the new value from the new physical location. The value will always be snapped.
     * @private
     * @param {?} pos
     * @return {?}
     */
    function (pos) {
        if (!this._sliderDimensions) {
            return;
        }
        /** @type {?} */
        var offset = this.vertical ? this._sliderDimensions.top : this._sliderDimensions.left;
        /** @type {?} */
        var size = this.vertical ? this._sliderDimensions.height : this._sliderDimensions.width;
        /** @type {?} */
        var posComponent = this.vertical ? pos.y : pos.x;
        // The exact value is calculated from the event and used to find the closest snap value.
        /** @type {?} */
        var percent = this._clamp((posComponent - offset) / size);
        if (this._shouldInvertMouseCoords()) {
            percent = 1 - percent;
        }
        // Since the steps may not divide cleanly into the max value, if the user
        // slid to 0 or 100 percent, we jump to the min/max value. This approach
        // is slightly more intuitive than using `Math.ceil` below, because it
        // follows the user's pointer closer.
        if (percent === 0) {
            this.value = this.min;
        }
        else if (percent === 1) {
            this.value = this.max;
        }
        else {
            /** @type {?} */
            var exactValue = this._calculateValue(percent);
            // This calculation finds the closest step by finding the closest
            // whole number divisible by the step relative to the min.
            /** @type {?} */
            var closestValue = Math.round((exactValue - this.min) / this.step) * this.step + this.min;
            // The value needs to snap to the min and max.
            this.value = this._clamp(closestValue, this.min, this.max);
        }
    };
    /** Emits a change event if the current value is different from the last emitted value. */
    /**
     * Emits a change event if the current value is different from the last emitted value.
     * @private
     * @return {?}
     */
    MatSlider.prototype._emitChangeEvent = /**
     * Emits a change event if the current value is different from the last emitted value.
     * @private
     * @return {?}
     */
    function () {
        this._controlValueAccessorChangeFn(this.value);
        this.valueChange.emit(this.value);
        this.change.emit(this._createChangeEvent());
    };
    /** Emits an input event when the current value is different from the last emitted value. */
    /**
     * Emits an input event when the current value is different from the last emitted value.
     * @private
     * @return {?}
     */
    MatSlider.prototype._emitInputEvent = /**
     * Emits an input event when the current value is different from the last emitted value.
     * @private
     * @return {?}
     */
    function () {
        this.input.emit(this._createChangeEvent());
    };
    /** Updates the amount of space between ticks as a percentage of the width of the slider. */
    /**
     * Updates the amount of space between ticks as a percentage of the width of the slider.
     * @private
     * @return {?}
     */
    MatSlider.prototype._updateTickIntervalPercent = /**
     * Updates the amount of space between ticks as a percentage of the width of the slider.
     * @private
     * @return {?}
     */
    function () {
        if (!this.tickInterval || !this._sliderDimensions) {
            return;
        }
        if (this.tickInterval == 'auto') {
            /** @type {?} */
            var trackSize = this.vertical ? this._sliderDimensions.height : this._sliderDimensions.width;
            /** @type {?} */
            var pixelsPerStep = trackSize * this.step / (this.max - this.min);
            /** @type {?} */
            var stepsPerTick = Math.ceil(MIN_AUTO_TICK_SEPARATION / pixelsPerStep);
            /** @type {?} */
            var pixelsPerTick = stepsPerTick * this.step;
            this._tickIntervalPercent = pixelsPerTick / trackSize;
        }
        else {
            this._tickIntervalPercent = this.tickInterval * this.step / (this.max - this.min);
        }
    };
    /** Creates a slider change object from the specified value. */
    /**
     * Creates a slider change object from the specified value.
     * @private
     * @param {?=} value
     * @return {?}
     */
    MatSlider.prototype._createChangeEvent = /**
     * Creates a slider change object from the specified value.
     * @private
     * @param {?=} value
     * @return {?}
     */
    function (value) {
        if (value === void 0) { value = this.value; }
        /** @type {?} */
        var event = new MatSliderChange();
        event.source = this;
        event.value = value;
        return event;
    };
    /** Calculates the percentage of the slider that a value is. */
    /**
     * Calculates the percentage of the slider that a value is.
     * @private
     * @param {?} value
     * @return {?}
     */
    MatSlider.prototype._calculatePercentage = /**
     * Calculates the percentage of the slider that a value is.
     * @private
     * @param {?} value
     * @return {?}
     */
    function (value) {
        return ((value || 0) - this.min) / (this.max - this.min);
    };
    /** Calculates the value a percentage of the slider corresponds to. */
    /**
     * Calculates the value a percentage of the slider corresponds to.
     * @private
     * @param {?} percentage
     * @return {?}
     */
    MatSlider.prototype._calculateValue = /**
     * Calculates the value a percentage of the slider corresponds to.
     * @private
     * @param {?} percentage
     * @return {?}
     */
    function (percentage) {
        return this.min + percentage * (this.max - this.min);
    };
    /** Return a number between two numbers. */
    /**
     * Return a number between two numbers.
     * @private
     * @param {?} value
     * @param {?=} min
     * @param {?=} max
     * @return {?}
     */
    MatSlider.prototype._clamp = /**
     * Return a number between two numbers.
     * @private
     * @param {?} value
     * @param {?=} min
     * @param {?=} max
     * @return {?}
     */
    function (value, min, max) {
        if (min === void 0) { min = 0; }
        if (max === void 0) { max = 1; }
        return Math.max(min, Math.min(value, max));
    };
    /**
     * Get the bounding client rect of the slider track element.
     * The track is used rather than the native element to ignore the extra space that the thumb can
     * take up.
     */
    /**
     * Get the bounding client rect of the slider track element.
     * The track is used rather than the native element to ignore the extra space that the thumb can
     * take up.
     * @private
     * @return {?}
     */
    MatSlider.prototype._getSliderDimensions = /**
     * Get the bounding client rect of the slider track element.
     * The track is used rather than the native element to ignore the extra space that the thumb can
     * take up.
     * @private
     * @return {?}
     */
    function () {
        return this._sliderWrapper ? this._sliderWrapper.nativeElement.getBoundingClientRect() : null;
    };
    /**
     * Focuses the native element.
     * Currently only used to allow a blur event to fire but will be used with keyboard input later.
     */
    /**
     * Focuses the native element.
     * Currently only used to allow a blur event to fire but will be used with keyboard input later.
     * @private
     * @param {?=} options
     * @return {?}
     */
    MatSlider.prototype._focusHostElement = /**
     * Focuses the native element.
     * Currently only used to allow a blur event to fire but will be used with keyboard input later.
     * @private
     * @param {?=} options
     * @return {?}
     */
    function (options) {
        this._elementRef.nativeElement.focus(options);
    };
    /** Blurs the native element. */
    /**
     * Blurs the native element.
     * @private
     * @return {?}
     */
    MatSlider.prototype._blurHostElement = /**
     * Blurs the native element.
     * @private
     * @return {?}
     */
    function () {
        this._elementRef.nativeElement.blur();
    };
    /**
     * Sets the model value. Implemented as part of ControlValueAccessor.
     * @param value
     */
    /**
     * Sets the model value. Implemented as part of ControlValueAccessor.
     * @param {?} value
     * @return {?}
     */
    MatSlider.prototype.writeValue = /**
     * Sets the model value. Implemented as part of ControlValueAccessor.
     * @param {?} value
     * @return {?}
     */
    function (value) {
        this.value = value;
    };
    /**
     * Registers a callback to be triggered when the value has changed.
     * Implemented as part of ControlValueAccessor.
     * @param fn Callback to be registered.
     */
    /**
     * Registers a callback to be triggered when the value has changed.
     * Implemented as part of ControlValueAccessor.
     * @param {?} fn Callback to be registered.
     * @return {?}
     */
    MatSlider.prototype.registerOnChange = /**
     * Registers a callback to be triggered when the value has changed.
     * Implemented as part of ControlValueAccessor.
     * @param {?} fn Callback to be registered.
     * @return {?}
     */
    function (fn) {
        this._controlValueAccessorChangeFn = fn;
    };
    /**
     * Registers a callback to be triggered when the component is touched.
     * Implemented as part of ControlValueAccessor.
     * @param fn Callback to be registered.
     */
    /**
     * Registers a callback to be triggered when the component is touched.
     * Implemented as part of ControlValueAccessor.
     * @param {?} fn Callback to be registered.
     * @return {?}
     */
    MatSlider.prototype.registerOnTouched = /**
     * Registers a callback to be triggered when the component is touched.
     * Implemented as part of ControlValueAccessor.
     * @param {?} fn Callback to be registered.
     * @return {?}
     */
    function (fn) {
        this.onTouched = fn;
    };
    /**
     * Sets whether the component should be disabled.
     * Implemented as part of ControlValueAccessor.
     * @param isDisabled
     */
    /**
     * Sets whether the component should be disabled.
     * Implemented as part of ControlValueAccessor.
     * @param {?} isDisabled
     * @return {?}
     */
    MatSlider.prototype.setDisabledState = /**
     * Sets whether the component should be disabled.
     * Implemented as part of ControlValueAccessor.
     * @param {?} isDisabled
     * @return {?}
     */
    function (isDisabled) {
        this.disabled = isDisabled;
    };
    MatSlider.decorators = [
        { type: _angular_core__WEBPACK_IMPORTED_MODULE_5__["Component"], args: [{selector: 'mat-slider',
                    exportAs: 'matSlider',
                    providers: [MAT_SLIDER_VALUE_ACCESSOR],
                    host: {
                        '(focus)': '_onFocus()',
                        '(blur)': '_onBlur()',
                        '(mousedown)': '_onMousedown($event)',
                        '(keydown)': '_onKeydown($event)',
                        '(keyup)': '_onKeyup()',
                        '(mouseenter)': '_onMouseenter()',
                        '(slide)': '_onSlide($event)',
                        '(slideend)': '_onSlideEnd()',
                        '(slidestart)': '_onSlideStart($event)',
                        // On Safari starting to slide temporarily triggers text selection mode which
                        // show the wrong cursor. We prevent it by stopping the `selectstart` event.
                        '(selectstart)': '$event.preventDefault()',
                        'class': 'mat-slider',
                        'role': 'slider',
                        '[tabIndex]': 'tabIndex',
                        '[attr.aria-disabled]': 'disabled',
                        '[attr.aria-valuemax]': 'max',
                        '[attr.aria-valuemin]': 'min',
                        '[attr.aria-valuenow]': 'value',
                        '[attr.aria-orientation]': 'vertical ? "vertical" : "horizontal"',
                        '[class.mat-slider-disabled]': 'disabled',
                        '[class.mat-slider-has-ticks]': 'tickInterval',
                        '[class.mat-slider-horizontal]': '!vertical',
                        '[class.mat-slider-axis-inverted]': '_invertAxis',
                        // Class binding which is only used by the test harness as there is no other
                        // way for the harness to detect if mouse coordinates need to be inverted.
                        '[class.mat-slider-invert-mouse-coords]': '_shouldInvertMouseCoords()',
                        '[class.mat-slider-sliding]': '_isSliding',
                        '[class.mat-slider-thumb-label-showing]': 'thumbLabel',
                        '[class.mat-slider-vertical]': 'vertical',
                        '[class.mat-slider-min-value]': '_isMinValue',
                        '[class.mat-slider-hide-last-tick]': 'disabled || _isMinValue && _thumbGap && _invertAxis',
                        '[class._mat-animation-noopable]': '_animationMode === "NoopAnimations"',
                    },
                    template: "<div class=\"mat-slider-wrapper\" #sliderWrapper><div class=\"mat-slider-track-wrapper\"><div class=\"mat-slider-track-background\" [ngStyle]=\"_trackBackgroundStyles\"></div><div class=\"mat-slider-track-fill\" [ngStyle]=\"_trackFillStyles\"></div></div><div class=\"mat-slider-ticks-container\" [ngStyle]=\"_ticksContainerStyles\"><div class=\"mat-slider-ticks\" [ngStyle]=\"_ticksStyles\"></div></div><div class=\"mat-slider-thumb-container\" [ngStyle]=\"_thumbContainerStyles\"><div class=\"mat-slider-focus-ring\"></div><div class=\"mat-slider-thumb\"></div><div class=\"mat-slider-thumb-label\"><span class=\"mat-slider-thumb-label-text\">{{displayValue}}</span></div></div></div>",
                    styles: [".mat-slider{display:inline-block;position:relative;box-sizing:border-box;padding:8px;outline:0;vertical-align:middle}.mat-slider.mat-slider-sliding:not(.mat-slider-disabled),.mat-slider:not(.mat-slider-disabled):active{cursor:-webkit-grabbing;cursor:grabbing}.mat-slider-wrapper{position:absolute}.mat-slider-track-wrapper{position:absolute;top:0;left:0;overflow:hidden}.mat-slider-track-fill{position:absolute;transform-origin:0 0;transition:transform .4s cubic-bezier(.25,.8,.25,1),background-color .4s cubic-bezier(.25,.8,.25,1)}.mat-slider-track-background{position:absolute;transform-origin:100% 100%;transition:transform .4s cubic-bezier(.25,.8,.25,1),background-color .4s cubic-bezier(.25,.8,.25,1)}.mat-slider-ticks-container{position:absolute;left:0;top:0;overflow:hidden}.mat-slider-ticks{background-repeat:repeat;background-clip:content-box;box-sizing:border-box;opacity:0;transition:opacity .4s cubic-bezier(.25,.8,.25,1)}.mat-slider-thumb-container{position:absolute;z-index:1;transition:transform .4s cubic-bezier(.25,.8,.25,1)}.mat-slider-focus-ring{position:absolute;width:30px;height:30px;border-radius:50%;transform:scale(0);opacity:0;transition:transform .4s cubic-bezier(.25,.8,.25,1),background-color .4s cubic-bezier(.25,.8,.25,1),opacity .4s cubic-bezier(.25,.8,.25,1)}.mat-slider.cdk-keyboard-focused .mat-slider-focus-ring,.mat-slider.cdk-program-focused .mat-slider-focus-ring{transform:scale(1);opacity:1}.mat-slider:not(.mat-slider-disabled):not(.mat-slider-sliding) .mat-slider-thumb,.mat-slider:not(.mat-slider-disabled):not(.mat-slider-sliding) .mat-slider-thumb-label{cursor:-webkit-grab;cursor:grab}.mat-slider-thumb{position:absolute;right:-10px;bottom:-10px;box-sizing:border-box;width:20px;height:20px;border:3px solid transparent;border-radius:50%;transform:scale(.7);transition:transform .4s cubic-bezier(.25,.8,.25,1),background-color .4s cubic-bezier(.25,.8,.25,1),border-color .4s cubic-bezier(.25,.8,.25,1)}.mat-slider-thumb-label{display:none;align-items:center;justify-content:center;position:absolute;width:28px;height:28px;border-radius:50%;transition:transform .4s cubic-bezier(.25,.8,.25,1),border-radius .4s cubic-bezier(.25,.8,.25,1),background-color .4s cubic-bezier(.25,.8,.25,1)}@media (-ms-high-contrast:active){.mat-slider-thumb-label{outline:solid 1px}}.mat-slider-thumb-label-text{z-index:1;opacity:0;transition:opacity .4s cubic-bezier(.25,.8,.25,1)}.mat-slider-sliding .mat-slider-thumb-container,.mat-slider-sliding .mat-slider-track-background,.mat-slider-sliding .mat-slider-track-fill{transition-duration:0s}.mat-slider-has-ticks .mat-slider-wrapper::after{content:'';position:absolute;border-width:0;border-style:solid;opacity:0;transition:opacity .4s cubic-bezier(.25,.8,.25,1)}.mat-slider-has-ticks.cdk-focused:not(.mat-slider-hide-last-tick) .mat-slider-wrapper::after,.mat-slider-has-ticks:hover:not(.mat-slider-hide-last-tick) .mat-slider-wrapper::after{opacity:1}.mat-slider-has-ticks.cdk-focused:not(.mat-slider-disabled) .mat-slider-ticks,.mat-slider-has-ticks:hover:not(.mat-slider-disabled) .mat-slider-ticks{opacity:1}.mat-slider-thumb-label-showing .mat-slider-focus-ring{display:none}.mat-slider-thumb-label-showing .mat-slider-thumb-label{display:flex}.mat-slider-axis-inverted .mat-slider-track-fill{transform-origin:100% 100%}.mat-slider-axis-inverted .mat-slider-track-background{transform-origin:0 0}.mat-slider:not(.mat-slider-disabled).cdk-focused.mat-slider-thumb-label-showing .mat-slider-thumb{transform:scale(0)}.mat-slider:not(.mat-slider-disabled).cdk-focused .mat-slider-thumb-label{border-radius:50% 50% 0}.mat-slider:not(.mat-slider-disabled).cdk-focused .mat-slider-thumb-label-text{opacity:1}.mat-slider:not(.mat-slider-disabled).cdk-mouse-focused .mat-slider-thumb,.mat-slider:not(.mat-slider-disabled).cdk-program-focused .mat-slider-thumb,.mat-slider:not(.mat-slider-disabled).cdk-touch-focused .mat-slider-thumb{border-width:2px;transform:scale(1)}.mat-slider-disabled .mat-slider-focus-ring{transform:scale(0);opacity:0}.mat-slider-disabled .mat-slider-thumb{border-width:4px;transform:scale(.5)}.mat-slider-disabled .mat-slider-thumb-label{display:none}.mat-slider-horizontal{height:48px;min-width:128px}.mat-slider-horizontal .mat-slider-wrapper{height:2px;top:23px;left:8px;right:8px}.mat-slider-horizontal .mat-slider-wrapper::after{height:2px;border-left-width:2px;right:0;top:0}.mat-slider-horizontal .mat-slider-track-wrapper{height:2px;width:100%}.mat-slider-horizontal .mat-slider-track-fill{height:2px;width:100%;transform:scaleX(0)}.mat-slider-horizontal .mat-slider-track-background{height:2px;width:100%;transform:scaleX(1)}.mat-slider-horizontal .mat-slider-ticks-container{height:2px;width:100%}@media (-ms-high-contrast:active){.mat-slider-horizontal .mat-slider-ticks-container{height:0;outline:solid 2px;top:1px}}.mat-slider-horizontal .mat-slider-ticks{height:2px;width:100%}.mat-slider-horizontal .mat-slider-thumb-container{width:100%;height:0;top:50%}.mat-slider-horizontal .mat-slider-focus-ring{top:-15px;right:-15px}.mat-slider-horizontal .mat-slider-thumb-label{right:-14px;top:-40px;transform:translateY(26px) scale(.01) rotate(45deg)}.mat-slider-horizontal .mat-slider-thumb-label-text{transform:rotate(-45deg)}.mat-slider-horizontal.cdk-focused .mat-slider-thumb-label{transform:rotate(45deg)}@media (-ms-high-contrast:active){.mat-slider-horizontal.cdk-focused .mat-slider-thumb-label,.mat-slider-horizontal.cdk-focused .mat-slider-thumb-label-text{transform:none}}.mat-slider-vertical{width:48px;min-height:128px}.mat-slider-vertical .mat-slider-wrapper{width:2px;top:8px;bottom:8px;left:23px}.mat-slider-vertical .mat-slider-wrapper::after{width:2px;border-top-width:2px;bottom:0;left:0}.mat-slider-vertical .mat-slider-track-wrapper{height:100%;width:2px}.mat-slider-vertical .mat-slider-track-fill{height:100%;width:2px;transform:scaleY(0)}.mat-slider-vertical .mat-slider-track-background{height:100%;width:2px;transform:scaleY(1)}.mat-slider-vertical .mat-slider-ticks-container{width:2px;height:100%}@media (-ms-high-contrast:active){.mat-slider-vertical .mat-slider-ticks-container{width:0;outline:solid 2px;left:1px}}.mat-slider-vertical .mat-slider-focus-ring{bottom:-15px;left:-15px}.mat-slider-vertical .mat-slider-ticks{width:2px;height:100%}.mat-slider-vertical .mat-slider-thumb-container{height:100%;width:0;left:50%}.mat-slider-vertical .mat-slider-thumb{-webkit-backface-visibility:hidden;backface-visibility:hidden}.mat-slider-vertical .mat-slider-thumb-label{bottom:-14px;left:-40px;transform:translateX(26px) scale(.01) rotate(-45deg)}.mat-slider-vertical .mat-slider-thumb-label-text{transform:rotate(45deg)}.mat-slider-vertical.cdk-focused .mat-slider-thumb-label{transform:rotate(-45deg)}[dir=rtl] .mat-slider-wrapper::after{left:0;right:auto}[dir=rtl] .mat-slider-horizontal .mat-slider-track-fill{transform-origin:100% 100%}[dir=rtl] .mat-slider-horizontal .mat-slider-track-background{transform-origin:0 0}[dir=rtl] .mat-slider-horizontal.mat-slider-axis-inverted .mat-slider-track-fill{transform-origin:0 0}[dir=rtl] .mat-slider-horizontal.mat-slider-axis-inverted .mat-slider-track-background{transform-origin:100% 100%}.mat-slider._mat-animation-noopable .mat-slider-focus-ring,.mat-slider._mat-animation-noopable .mat-slider-has-ticks .mat-slider-wrapper::after,.mat-slider._mat-animation-noopable .mat-slider-thumb,.mat-slider._mat-animation-noopable .mat-slider-thumb-container,.mat-slider._mat-animation-noopable .mat-slider-thumb-label,.mat-slider._mat-animation-noopable .mat-slider-thumb-label-text,.mat-slider._mat-animation-noopable .mat-slider-ticks,.mat-slider._mat-animation-noopable .mat-slider-track-background,.mat-slider._mat-animation-noopable .mat-slider-track-fill{transition:none}"],
                    inputs: ['disabled', 'color', 'tabIndex'],
                    encapsulation: _angular_core__WEBPACK_IMPORTED_MODULE_5__["ViewEncapsulation"].None,
                    changeDetection: _angular_core__WEBPACK_IMPORTED_MODULE_5__["ChangeDetectionStrategy"].OnPush,
                },] },
    ];
    /** @nocollapse */
    MatSlider.ctorParameters = function () { return [
        { type: _angular_core__WEBPACK_IMPORTED_MODULE_5__["ElementRef"] },
        { type: _angular_cdk_a11y__WEBPACK_IMPORTED_MODULE_1__["FocusMonitor"] },
        { type: _angular_core__WEBPACK_IMPORTED_MODULE_5__["ChangeDetectorRef"] },
        { type: _angular_cdk_bidi__WEBPACK_IMPORTED_MODULE_2__["Directionality"], decorators: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_5__["Optional"] }] },
        { type: String, decorators: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_5__["Attribute"], args: ['tabindex',] }] },
        { type: String, decorators: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_5__["Optional"] }, { type: _angular_core__WEBPACK_IMPORTED_MODULE_5__["Inject"], args: [_angular_platform_browser_animations__WEBPACK_IMPORTED_MODULE_8__["ANIMATION_MODULE_TYPE"],] }] }
    ]; };
    MatSlider.propDecorators = {
        invert: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_5__["Input"] }],
        max: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_5__["Input"] }],
        min: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_5__["Input"] }],
        step: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_5__["Input"] }],
        thumbLabel: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_5__["Input"] }],
        tickInterval: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_5__["Input"] }],
        value: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_5__["Input"] }],
        displayWith: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_5__["Input"] }],
        vertical: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_5__["Input"] }],
        change: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_5__["Output"] }],
        input: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_5__["Output"] }],
        valueChange: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_5__["Output"] }],
        _sliderWrapper: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_5__["ViewChild"], args: ['sliderWrapper', { static: false },] }]
    };
    return MatSlider;
}(_MatSliderMixinBase));

/**
 * @fileoverview added by tsickle
 * @suppress {checkTypes,extraRequire,missingOverride,missingReturn,unusedPrivateMembers,uselessCode} checked by tsc
 */
var MatSliderModule = /** @class */ (function () {
    function MatSliderModule() {
    }
    MatSliderModule.decorators = [
        { type: _angular_core__WEBPACK_IMPORTED_MODULE_5__["NgModule"], args: [{
                    imports: [_angular_common__WEBPACK_IMPORTED_MODULE_10__["CommonModule"], _angular_material_core__WEBPACK_IMPORTED_MODULE_7__["MatCommonModule"]],
                    exports: [MatSlider, _angular_material_core__WEBPACK_IMPORTED_MODULE_7__["MatCommonModule"]],
                    declarations: [MatSlider],
                    providers: [{ provide: _angular_platform_browser__WEBPACK_IMPORTED_MODULE_11__["HAMMER_GESTURE_CONFIG"], useClass: _angular_material_core__WEBPACK_IMPORTED_MODULE_7__["GestureConfig"] }]
                },] },
    ];
    return MatSliderModule;
}());

/**
 * @fileoverview added by tsickle
 * @suppress {checkTypes,extraRequire,missingOverride,missingReturn,unusedPrivateMembers,uselessCode} checked by tsc
 */

/**
 * @fileoverview added by tsickle
 * @suppress {checkTypes,extraRequire,missingOverride,missingReturn,unusedPrivateMembers,uselessCode} checked by tsc
 */


//# sourceMappingURL=slider.es5.js.map


/***/ }),

/***/ "./node_modules/raw-loader/dist/cjs.js!./src/app/home/alerts/alerts.component.html":
/*!*****************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/home/alerts/alerts.component.html ***!
  \*****************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("<!-- Provide a suggestion if an alert is missing -->\n<Modal class=\"modal\" [open]=\"openSuggest\" [closeEvent]=\"closeAllModals\" [draggable]=\"true\">\n  <ModalHeader [close]=\"this.closeSuggest\">\n    <ng-container title>\n      Suggest an alert\n    </ng-container>\n  </ModalHeader>\n  <ModalBody>\n    <ng-container content>\n      <label>\n        Which alert would you like?\n        <input type=\"text\" [value]=\"suggestion\" placeholder=\"Describe the alert you would like to have.\" (input)=\"onChangeSuggestion($event.target.value)\"/>\n      </label>\n    </ng-container>\n  </ModalBody>\n  <ModalActions>\n    <ng-container left>\n      <ButtonField (click)=\"this.closeSuggest()\" text=\"Cancel\" type=\"outlined\" action=\"cross-circle\"></ButtonField>\n    </ng-container>\n    <ng-container right>\n      <ButtonField (click)=\"this.sendSuggestion()\" text=\"Send suggestion\" action=\"shield-check\"></ButtonField>\n    </ng-container>\n  </ModalActions>\n</Modal>\n\n<Modal #addAlertModal class=\"modal\" [open]=\"openAlert\" [closeEvent]=\"closeAllModals\" [confirmCloseWhenDirty]=\"true\" [isDirty]=\"hasPendingAlertChanges()\" [draggable]=\"true\">\n  <ModalHeader [close]=\"this.closeAddEditAlert\">\n    <ng-container title>\n      {{ customAlert && customAlert.id ? 'Alert: ' + customAlert.title : 'Add Custom Alert' }}\n    </ng-container>\n    <ng-container subtitle></ng-container>\n  </ModalHeader>\n  <ModalBody>\n    <ng-container content>\n      <CustomAlert #customAlertChild \n                  [plan]=\"planLevel\" \n                  [customAlert]=\"customAlert\" \n                  [cloudKey]=\"cloudKey\" \n                  [cameras]=\"cameraPickerItems\" \n                  [channels]=\"channels\" \n                  [ios]=\"ios\"\n                  [timezone]=\"user?.timezone\"\n                  [isDemo]=\"isDemo\"></CustomAlert>\n    </ng-container>\n  </ModalBody>\n  <ModalActions>\n    <ng-container left>\n      <ButtonField (click)=\"addAlertModal.requestClose()\" text=\"Cancel & Close\" type=\"outlined\" action=\"cross-circle\"></ButtonField>\n    </ng-container>\n    <ng-container right>\n      <ButtonField\n        (click)=\"this.addUpdateAlert()\"\n        [text]=\"customAlertChild?.saving ? 'Saving...' : (customAlert && customAlert.id ? 'Save changes' : 'Add Alert')\"\n        action=\"{{customAlert && customAlert.id ? 'plus-circle' : 'pen'}}\"\n        [disabled]=\"customAlertChild?.saving\">\n      </ButtonField>\n    </ng-container>\n  </ModalActions>\n</Modal>\n\n<Modal class=\"modal\" [open]=\"deleteAlert\" [closeEvent]=\"closeAllModals\" [draggable]=\"true\">\n  <ModalHeader [close]=\"this.hideDeleteAlert\">\n    <ng-container title>\n      Delete alert\n    </ng-container>\n    <ng-container subtitle></ng-container>\n  </ModalHeader>\n  <ModalBody>\n    <ng-container content>\n      <p *ngIf=\"customAlert\">Are you sure you want to delete \"{{customAlert.title}}\"?</p>\n    </ng-container>\n  </ModalBody>\n  <ModalActions>\n    <ng-container left>\n      <ButtonField (click)=\"this.hideDeleteAlert()\" text=\"Cancel & Close\" type=\"outlined\" action=\"cross-circle\"></ButtonField>\n    </ng-container>\n    <ng-container right>\n      <ButtonField (click)=\"this.doDeleteAlert()\" text=\"Yes, delete\" type=\"alert\" action=\"trash\"></ButtonField>\n    </ng-container>\n  </ModalActions>\n</Modal>\n\n<div class=\"notifications\">\n\n  <Breadcrumb\n    icon=\"assignment\"\n    level1=\"Alerts\"\n    level1link=\"\"\n    level2=\"Configure monitoring alerts which will be sent out when certain events happen\"\n    activeLevel=\"1\"\n  >\n    <ButtonField\n      (click)=\"openAddEditAlert(emptyAlert)\"\n      action=\"plus-circle\"\n      type=\"active\"\n      text=\"Add Custom Alert\"></ButtonField></Breadcrumb>\n\n  <InfoBox *ngIf=\"plan && plan.name === ''\"\n           type=\"info\"\n           text=\"Subscribe to a plan to receive alerts\"\n           [link]=\"['/subscription']\"></InfoBox>\n\n  <!--<InfoBox *ngIf=\"channelTesting\" type=\"info\" text=\"A test notification has been sent to the channel.\"></InfoBox>-->\n\n  <div class=\"control-bar\">\n    <div class=\"filtering\">\n      <SearchField [change]=\"searching\" placeholder=\"Search alert..\"></SearchField>\n    </div>\n    <div class=\"sorting\">\n      <RadioSelect\n        icon=\"sorting\"\n        text=\"Name\"\n        default=\"name\"></RadioSelect>\n    </div>\n  </div><!-- .control-bar -->\n\n\n  <h3>My Custom Alerts</h3>\n  <div class=\"notifications-list\">\n    <div class=\"table\">\n      <div class=\"heading\">\n        <div class=\"table-header preview\">status</div>\n        <div class=\"table-header alert\">alert</div>\n        <div class=\"table-header status\">description</div>\n        <div class=\"table-header actions end\"></div>\n      </div>\n\n      <Placeholder *ngIf=\"!this.myCustomAlerts || (this.myCustomAlerts && this.myCustomAlerts.length === 0)\" \n        title=\"No alerts found\"\n        description=\"We didn't find any alerts. Go ahead and create your own custom alert!\"\n        icon=\"plus-circle\"\n        button=\"Create an alert\"\n        [action]=\"createNewAlert\">\n      </Placeholder>\n\n      <div *ngFor=\"let customAlert of this.myCustomAlerts; trackBy: trackAlerts\" class=\"notification-line\">\n        <div class=\"header\" *ngIf=\"shouldRender(searching, customAlert.title)\">\n          <div class=\"toggle\">\n            <SliderField [value]=\"customAlert.enabled\" [model]=\"customAlert\" [change]=\"toggleEnable\"></SliderField>\n          </div>\n          <div class=\"alert\">{{customAlert.title}}</div>\n          <div class=\"desc\">{{customAlert.description}}</div>\n          <div class=\"controls\">\n            <ButtonField (click)=\"this.openAddEditAlert(customAlert)\"\n                         action=\"pen\"\n                         type=\"outlined\"\n                         title=\"Edit Alert\">\n            </ButtonField>\n            <ButtonField\n                         (click)=\"this.showDeleteAlert(customAlert)\"\n                         action=\"trash\"\n                         type=\"outlined\"\n                         title=\"Delete Alert\">\n            </ButtonField>\n          </div><!-- .controls -->\n        </div>\n      </div>    \n  </div>\n\n  <div *ngIf=\"this.user.role === 'owner' || this.user.role === 'admin'\">\n    <hr *ngIf=\"this.myCustomAlerts && this.myCustomAlerts.length > 0\"/>\n    <h3>All Custom Alerts</h3>\n    <div class=\"notifications-list\">\n      <div class=\"table\">\n        <div class=\"heading\">\n          <div class=\"table-header preview\">status</div>\n          <div class=\"table-header alert\">alert</div>\n          <div class=\"table-header status\">description</div>\n          <div class=\"table-header actions end\"></div>\n        </div>\n\n        <Placeholder *ngIf=\"!this.allCustomAlerts || (this.allCustomAlerts && this.allCustomAlerts.length === 0)\" \n          title=\"No alerts found\"\n          description=\"We didn't find any alerts from your peers.\">\n        </Placeholder>\n\n        <div *ngFor=\"let customAlert of this.allCustomAlerts; trackBy: trackAlerts\" class=\"notification-line\">\n          <div class=\"header\" *ngIf=\"shouldRender(searching, customAlert.title)\">\n            <div class=\"toggle\">\n              <SliderField [value]=\"customAlert.enabled\" [model]=\"customAlert\" [change]=\"toggleEnable\"></SliderField>\n            </div>\n            <div class=\"alert\">{{customAlert.title}}</div>\n            <div class=\"desc\">{{customAlert.description}}</div>\n            <div *ngIf=\"this.user.role === 'owner' || this.user.role === 'admin'\" class=\"controls\">\n              <ButtonField (click)=\"this.openAddEditAlert(customAlert)\"\n                           action=\"pen\"\n                           type=\"outlined\"\n                           title=\"Edit Alert\">\n              </ButtonField>\n              <ButtonField *ngIf=\"this.user.role === 'owner'\"\n                           (click)=\"this.showDeleteAlert(customAlert)\"\n                           action=\"trash\"\n                           type=\"outlined\"\n                           title=\"Delete Alert\">\n              </ButtonField>\n            </div><!-- .controls -->\n          </div>\n        </div>    \n      </div>\n    </div>\n  </div>\n\n  <div *ngIf=\"this.user.role === 'owner'\">\n    <hr *ngIf=\"this.allCustomAlerts && this.allCustomAlerts.length > 0\"/>\n    <h3>Generic Alerts</h3>\n    <div class=\"notifications-list\">\n        <div class=\"table\">\n          <div class=\"heading\">\n            <div class=\"table-header preview\">status</div>\n            <div class=\"table-header alert\">alert</div>\n            <div class=\"table-header status\">description</div>\n            <div class=\"table-header actions end\"></div>\n          </div>\n        <Detections *ngIf=\"shouldRender(searching, 'detections')\" [plan]=\"planLevel\" [cameras]=\"cameraPickerItems\" [channels]=\"channels\" [isDemo]=\"isDemo\"></Detections>\n        <Devices *ngIf=\"shouldRender(searching, 'cameras')\" [plan]=\"plan\" [cameras]=\"cameraPickerItems\" [channels]=\"channels\" [isDemo]=\"isDemo\"></Devices>\n        <Hightraffic *ngIf=\"shouldRender(searching, 'hightraffic')\" [plan]=\"planLevel\" [cameras]=\"cameraPickerItems\" [channels]=\"channels\" [isDemo]=\"isDemo\"></Hightraffic>\n      </div>\n    </div>\n  </div>\n\n  <Placeholder title=\"Missing your alert?\"\n               description=\"Create a custom alert, or tell us which alert you would like to use and we’ll do our best to implement it!\"\n               icon=\"lightbulb\"\n               button=\"Suggest a new Alert\"\n               [action]=\"showSuggest\">\n  </Placeholder>\n\n</div>\n");

/***/ }),

/***/ "./node_modules/raw-loader/dist/cjs.js!./src/app/home/alerts/blocks/custom-alert/custom-alert.component.html":
/*!*******************************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/home/alerts/blocks/custom-alert/custom-alert.component.html ***!
  \*******************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("<div class=\"custom-alert\">\n  <div class=\"body\">\n    <div class=\"control-bar\">\n      <div (click)=\"changeToggle('information')\" class=\"tab\" [ngClass]=\"{'active': isSelected('information')}\">\n        <SvgIcon icon=\"dashboard\"></SvgIcon>\n        <span>Alert Information</span>\n      </div>\n      <div (click)=\"changeToggle('time')\" class=\"tab\" [ngClass]=\"{'active': isSelected('time')}\">\n        <SvgIcon icon=\"clock\"></SvgIcon>\n        <span>Time</span>\n      </div>\n      <div (click)=\"changeToggle('inputs')\" class=\"tab\" [ngClass]=\"{'active': isSelected('inputs')}\">\n        <SvgIcon icon=\"login\"></SvgIcon>\n        <span>Inputs</span>\n      </div>\n      <div (click)=\"changeToggle('motion')\" class=\"tab\" [ngClass]=\"{'active': isSelected('motion')}\">\n        <SvgIcon icon=\"group\"></SvgIcon>\n        <span>Motion</span>\n      </div>\n      <div (click)=\"changeToggle('counting')\" class=\"tab\" [ngClass]=\"{'active': isSelected('counting')}\">\n        <SvgIcon icon=\"preferences\"></SvgIcon>\n        <span>Counting</span>\n      </div>\n      <div (click)=\"changeToggle('channels')\" class=\"tab\" [ngClass]=\"{'active': isSelected('channels')}\">\n        <SvgIcon icon=\"channels\"></SvgIcon>\n        <span>Channels</span>\n      </div>\n      <div (click)=\"changeToggle('outputs')\" class=\"tab\" [ngClass]=\"{'active': isSelected('outputs')}\">\n        <SvgIcon icon=\"logout\"></SvgIcon>\n        <span>Outputs</span>\n      </div>\n    </div><!-- .control-bar -->\n\n\n    <div *ngIf=\"isSelected('information')\" class=\"container\">\n        \n      <div class=\"left\">\n\n\n      <InfoBox *ngIf=\"alertUpdated && alertSubmitErrorMessage\"\n        type=\"error\"\n        [text]=\"alertSubmitErrorMessage\"></InfoBox>\n\n      <InfoBox *ngIf=\"alertUpdated && alertInvalid\"\n        type=\"error\"\n        [text]=\"'Please complete all the missing fields'\"></InfoBox>\n        \n        <h2>Information</h2>\n        <p class=\"description\">Provide some additional information about the alert you have configured</p>\n        <!--<label>\n          Enabled\n          <div class=\"toggle\">\n            <SliderField [change]=\"toggleEnable\" [value]=\"enabled\"></SliderField>\n          </div>\n        </label>-->\n        <label [ngClass]=\"alertUpdated && title === '' && 'error'\">\n          Title\n          <input [(ngModel)]=\"title\" placeholder=\"Title / Name\"/>\n        </label>\n        <label [ngClass]=\"alertUpdated && description === '' && 'error'\">\n          Description\n          <textarea\n            class=\"description-input\"\n            [(ngModel)]=\"description\"\n            rows=\"3\"\n            placeholder=\"A short description\"\n          ></textarea>\n        </label>\n        <h2>Features</h2>\n        <p class=\"description\">Enable additional behavior for this alert.</p>\n        <div class=\"all-toggle\">\n          <SliderField [change]=\"toggleGenerateMarker\" [value]=\"generateMarker\"></SliderField>\n          <span>Generate marker</span>\n        </div>\n        <div class=\"all-toggle\">\n          <SliderField [change]=\"toggleGenerateWatchlistItem\" [value]=\"generateWatchlistItem\"></SliderField>\n          <span>Generate watchlist item</span>\n        </div>\n      </div>\n      <div class=\"right\">\n        <h2>Classifications</h2>\n        <p class=\"description\">Limit notifications by selecting a classification. If an object was detected in one of your recordings it will send a notification.</p>\n        <div class=\"{{plan < levels.Gold && 'transparent'}}\">\n          <div class=\"all-toggle\">\n            <SliderField [change]=\"toggleClassifications\"  [disabled]=\"plan < levels.Gold\"  [value]=\"classificationAll\"></SliderField>\n            <span *ngIf=\"classificationAll\">All classifications</span>\n            <span *ngIf=\"!classificationAll\">Selected classifications</span>\n          </div>\n          <div class=\"classification-picker-wrapper\">\n            <ClassificationPicker icon=\"\" [allowed]=\"plan >= levels.Gold\" [items]=\"classifications\" [all]=\"classificationAll\" [selected]=\"plan >= levels.Gold ? classificationList : []\" [onChange]=\"selectClassifications\"></ClassificationPicker>\n          </div>\n        </div>\n        <!--<h2>Package delivered <Badge title=\"gold\" type=\"gold\" matTooltip=\"This feature requires a gold subscription\" matTooltipPosition=\"above\"></Badge> </h2>\n        <p class=\"description\">Get a notification when a package is delivered or taken away.</p>\n        <div class=\"{{plan < levels.Gold && 'transparent'}}\">\n          <div class=\"all-toggle\">\n            <SliderField [change]=\"toggleClassifications\"  [disabled]=\"plan < levels.Gold\"  [value]=\"classificationAll\"></SliderField>\n            <span>Enable package detection</span>\n          </div>\n        </div>-->\n      </div>\n    </div>\n\n    <div *ngIf=\"isSelected('time')\" class=\"schedule-container\">\n      <div>\n        <h2>Schedule</h2>\n        <p class=\"description\">Configure the time windows during which alerts are allowed to trigger.</p>\n        <div class=\"schedule-container\">\n          <div>\n            <div class=\"duration\">\n              <range-slider\n                label=\"Monday\"\n                [(segments)]=\"timeRangesMonday\"\n                [minMinutes]=\"0\"\n                [maxMinutes]=\"1440\"\n                [stepMinutes]=\"15\"\n                [minSegmentMinutes]=\"15\"\n                [maxSegments]=\"2\"\n              ></range-slider>\n            </div>\n            <div class=\"duration\">\n              <range-slider\n                label=\"Tuesday\"\n                [(segments)]=\"timeRangesTuesday\"\n                [minMinutes]=\"0\"\n                [maxMinutes]=\"1440\"\n                [stepMinutes]=\"15\"\n                [minSegmentMinutes]=\"15\"\n                [maxSegments]=\"2\"\n              ></range-slider>\n            </div>\n            <div class=\"duration\">\n              <range-slider\n                label=\"Wednesday\"\n                [(segments)]=\"timeRangesWednesday\"\n                [minMinutes]=\"0\"\n                [maxMinutes]=\"1440\"\n                [stepMinutes]=\"15\"\n                [minSegmentMinutes]=\"15\"\n                [maxSegments]=\"2\"\n              ></range-slider>\n            </div>\n            <div class=\"duration\">\n              <range-slider\n                label=\"Thursday\"\n                [(segments)]=\"timeRangesThursday\"\n                [minMinutes]=\"0\"\n                [maxMinutes]=\"1440\"\n                [stepMinutes]=\"15\"\n                [minSegmentMinutes]=\"15\"\n                [maxSegments]=\"2\"\n              ></range-slider>\n            </div>\n            <div class=\"duration\">\n              <range-slider\n                label=\"Friday\"\n                [(segments)]=\"timeRangesFriday\"\n                [minMinutes]=\"0\"\n                [maxMinutes]=\"1440\"\n                [stepMinutes]=\"15\"\n                [minSegmentMinutes]=\"15\"\n                [maxSegments]=\"2\"\n              ></range-slider>\n            </div>\n          </div>\n          <div class=\"permission-overview\">\n            <div class=\"duration\">\n              <range-slider\n                label=\"Saturday\"\n                [(segments)]=\"timeRangesSaturday\"\n                [minMinutes]=\"0\"\n                [maxMinutes]=\"1440\"\n                [stepMinutes]=\"15\"\n                [minSegmentMinutes]=\"15\"\n                [maxSegments]=\"2\"\n              ></range-slider>\n            </div>\n            <div class=\"duration\">\n              <range-slider\n                label=\"Sunday\"\n                [(segments)]=\"timeRangesSunday\"\n                [minMinutes]=\"0\"\n                [maxMinutes]=\"1440\"\n                [stepMinutes]=\"15\"\n                [minSegmentMinutes]=\"15\"\n                [maxSegments]=\"2\"\n              ></range-slider>\n            </div>\n          </div>\n        </div>\n      </div>\n    </div>\n\n    <div *ngIf=\"isSelected('inputs')\" class=\"container\">\n      <div class=\"left\">\n        <p class=\"description\">Enabling this option will require all selected inputs to be active, to trigger the alert.</p>\n        <!--\n        <div class=\"all-toggle\">\n          <SliderField [change]=\"toggleChannels\" [value]=\"channelsAll\"></SliderField>\n          <span *ngIf=\"channelsAll\">All channels</span>\n          <span *ngIf=\"!channelsAll\">Selected channels</span>\n        </div>\n        -->\n        <div class=\"{{plan < levels.Gold && 'transparent'}}\">\n          <div class=\"all-toggle\">\n            <SliderField [change]=\"toggleANDInputs\" [value]=\"inputsAND\"></SliderField>\n            <span *ngIf=\"inputsAND\">All inputs should be active</span>\n            <span *ngIf=\"!inputsAND\">At least one of inputs active</span>\n          </div>\n        </div>\n      </div>\n      <div class=\"right\">\n        <p class=\"description\">Select all inputs you would like to read from. Active inputs will trigger the alert.</p>\n        <IOPicker type=\"inputs\" [items]=\"ios\" [all]=\"false\" [selected]=\"inputList\" [onChange]=\"setInputs\"></IOPicker>\n      </div>\n    </div>\n\n\n    <div *ngIf=\"isSelected('motion')\" class=\"container\">\n      <div class=\"left\">\n        <h2>Monitored Devices</h2>\n        <p class=\"description\">Select all the devices you would like to have monitored. As soon as a recording is made for one of the selected devices, and motion was detected in a region of interest, you will receive a notification.</p>\n        <!--<div class=\"all-toggle\">\n          <SliderField [change]=\"toggleDevices\" [value]=\"devicesAll\"></SliderField>\n          <span *ngIf=\"devicesAll\">All cameras</span>\n          <span *ngIf=\"!devicesAll\">Selected cameras</span>\n        </div>-->\n        <div class=\"camera-picker-wrapper\">\n          <CameraPicker icon=\"camera\" [items]=\"cameras\" [all]=\"devicesAll\" [selected]=\"selectedCameras\" [onChange]=\"selectCameras\"></CameraPicker>\n        </div>\n      </div>\n      <div *ngIf=\"!classificationAll && classificationList.length == 0\" class=\"right\">\n        <h2>Region selection</h2>\n        <p>Region selection is based on classified objects, make sure to turn on at least one classification object to start using regions.</p>\n      </div>\n      <div *ngIf=\"classificationAll || classificationList.length > 0\" class=\"right\">\n        <h2>Region selection</h2>\n        <!--<Placeholder \n          title=\"Region of interest\"\n          description=\"Selecting a region of interest and counting lines.\"></Placeholder>-->\n        <div *ngIf=\"!this.devicesList || (this.devicesList && this.devicesList.length === 0)\">\n          <Placeholder \n          title=\"No devices selected\"\n          description=\"Select one or more devices from the list.\"></Placeholder>\n        </div>\n        <div class=\"channels-settings\">\n          <div *ngFor=\"let device of this.devicesList; trackBy: trackDevices\">\n            <label>\n              {{device.name}}\n              <CanvasDraw type=\"polygon\" [device]=\"device.key\" [cloudKey]=\"cloudKey\"\n                          [polygons]=\"motionRegions\"\n                          [onAddRegion]=\"onAddRegion\"\n                          [onUpdateRegion]=\"onUpdateRegion\"\n                          [onDeleteRegion]=\"onDeleteRegion\"></CanvasDraw>\n            </label>\n          </div>\n        </div>\n      </div>\n    </div>\n\n\n    <div *ngIf=\"isSelected('counting')\" class=\"container\">\n      <div class=\"left\">\n        <h2>Monitored Devices</h2>\n        <p class=\"description\">Draw counting lines and regions to count objects. Detect how long objects stay within a region. Notifications and analytics are generated upon object detection.</p>\n        <!--<div class=\"all-toggle\">\n          <SliderField [change]=\"toggleDevices\" [value]=\"devicesAll\"></SliderField>\n          <span *ngIf=\"devicesAll\">All cameras</span>\n          <span *ngIf=\"!devicesAll\">Selected cameras</span>\n        </div>-->\n        <div class=\"camera-picker-wrapper\">\n          <CameraPicker icon=\"camera\" [disabled]=\"!classificationAll && classificationList.length == 0\" [items]=\"cameras\" [all]=\"countingDevicesAll\" [selected]=\"selectedCountingCameras\" [onChange]=\"selectCountingCameras\"></CameraPicker>\n        </div>\n      </div>\n      <div *ngIf=\"!classificationAll && classificationList.length == 0\" class=\"right\">\n        <h2>Counting regions</h2>\n        <p>Counting is based on classified objects, make sure to turn on at least one classification object to start using counting lines.</p>\n      </div>\n      <div *ngIf=\"classificationAll || classificationList.length > 0\" class=\"right\">\n        <h2>Counting regions</h2>\n        <!--<Placeholder \n          title=\"Region of interest\"\n          description=\"Selecting a region of interest and counting lines.\"></Placeholder>-->\n        <div *ngIf=\"!this.countingDevicesList || (this.countingDevicesList && this.countingDevicesList.length === 0)\">\n          <Placeholder \n          title=\"No devices selected\"\n          description=\"Select one or more devices from the list.\"></Placeholder>\n        </div>\n        <div class=\"channels-settings\">\n          <div *ngFor=\"let device of this.countingDevicesList; trackBy: trackDevices\">\n            <label>\n              {{device.name}}\n              <CanvasDraw type=\"polyline\" [device]=\"device.key\" [cloudKey]=\"cloudKey\"\n                          [polylines]=\"countingLines\"\n                          [countingRegions]=\"countingRegions\"\n                          [onAddRegion]=\"onAddRegion\"\n                          [onUpdateRegion]=\"onUpdateRegion\"\n                          [onDeleteRegion]=\"onDeleteRegion\"></CanvasDraw>\n            </label>\n          </div>\n        </div>\n      </div>\n    </div>\n\n\n    <div *ngIf=\"isSelected('channels')\" class=\"container\">\n      <div class=\"left\">\n        <h2>Notification Channels</h2>\n        <p class=\"description\">Select all the channels you would like to be notified on. If a recording is made, and all conditions are valid, a message will be send to the selected channels.</p>\n        <!--\n        <div class=\"all-toggle\">\n          <SliderField [change]=\"toggleChannels\" [value]=\"channelsAll\"></SliderField>\n          <span *ngIf=\"channelsAll\">All channels</span>\n          <span *ngIf=\"!channelsAll\">Selected channels</span>\n        </div>\n        -->\n    \n        <ChannelsPicker [items]=\"channels\" [all]=\"channelsAll\" [selected]=\"selectedChannels\" [onChange]=\"selectChannels\"></ChannelsPicker>\n      </div>\n      <div class=\"right\">\n        <h2>Channel Settings</h2>\n        <div *ngIf=\"!this.channelsList || (this.channelsList && this.channelsList.length === 0)\">\n          <Placeholder \n          title=\"No channels selected\"\n          description=\"Select one or more channels from the list.\"></Placeholder>\n        </div>\n        <div class=\"channels-settings\">\n          <div *ngFor=\"let channel of this.channelsList\">\n            <div *ngIf=\"channel === 'email'\">\n              <label>\n                Email\n                <input type=\"text\" [(ngModel)]=\"email_email\" [placeholder]=\"this.channel_email.address !== '' ? this.channel_email.address : 'email address'\"/>\n              </label>\n            </div>\n            <div *ngIf=\"channel === 'slack'\">\n              <label>\n                Slack\n                <input type=\"text\" [(ngModel)]=\"slack_hook\" [placeholder]=\"this.channel_slack.hook !== '' ? this.channel_slack.hook : 'Your slack hook address'\"/>\n                <input type=\"text\" [(ngModel)]=\"slack_botname\" [placeholder]=\"this.channel_slack.username !== '' ? this.channel_slack.username : 'Bot name'\"/>\n              </label>\n            </div>\n            <div *ngIf=\"channel === 'pushbullet'\">\n              <label>\n                Pushbullet\n                <input type=\"text\" [(ngModel)]=\"pushbullet_apikey\" [placeholder]=\"this.channel_pushbullet.apikey !== '' ? this.channel_pushbullet.apikey : 'Your pushbullet API key'\"/>\n              </label>\n            </div>\n            <div *ngIf=\"channel === 'telegram'\">\n              <label>\n                Telegram\n                <input type=\"text\" [(ngModel)]=\"telegram_token\" [placeholder]=\"this.channel_telegram.token !== '' ? this.channel_telegram.token : 'Your telegram token'\"/>\n                <input type=\"text\" [(ngModel)]=\"telegram_channel\" [placeholder]=\"this.channel_telegram.channel !== '' ? this.channel_telegram.channel : 'Telegram channel to publish'\"/>\n              </label>\n            </div>\n            <div *ngIf=\"channel === 'alexa'\">\n              <label>\n                Alexa\n                <input type=\"text\" [(ngModel)]=\"alexa_token\" [placeholder]=\"this.channel_alexa.accesscode !== '' ? this.channel_alexa.accesscode : 'Your Alexa token'\"/>\n              </label>\n            </div>\n            <div *ngIf=\"channel === 'webhook'\">\n              <label>\n                Webhook\n                <input type=\"text\" [(ngModel)]=\"webhook_url\" [placeholder]=\"this.channel_webhook.url !== '' ? this.channel_webhook.url : 'Url to POST a webhook'\"/>\n              </label>\n            </div>\n            <div *ngIf=\"channel === 'ifttt'\">\n              <label>\n                IFTTT\n                <input type=\"text\" [(ngModel)]=\"ifttt_token\" [placeholder]=\"this.channel_ifttt.token !== '' ? this.channel_ifttt.token : 'API token for IFTTT'\"/>\n              </label>\n            </div>\n            <div *ngIf=\"channel === 'sms'\">\n              <label>\n                SMS\n                <input type=\"text\" [(ngModel)]=\"sms_accountsid\" [placeholder]=\"this.channel_sms.accountsid !== '' ? this.channel_sms.accountsid : 'Twilio account SID'\"/>\n                <input type=\"text\" [(ngModel)]=\"sms_authtoken\" [placeholder]=\"this.channel_sms.authtoken !== '' ? this.channel_sms.authtoken : 'Twilio Auth token'\"/>\n                <input type=\"text\" [(ngModel)]=\"sms_telfrom\" [placeholder]=\"this.channel_sms.from !== '' ? this.channel_sms.from : 'Sending number of SMS'\"/>\n                <input type=\"text\" [(ngModel)]=\"sms_telto\" [placeholder]=\"this.channel_sms.to !== '' ? this.channel_sms.to : 'Number a SMS is send to'\"/>\n              </label>\n            </div>\n            <div *ngIf=\"channel === 'pushover'\">\n              <label>\n                Pushover\n                <input type=\"text\" [(ngModel)]=\"pushover_apikey\" [placeholder]=\"this.channel_pushover.apikey !== '' ? this.channel_pushover.apikey : 'Your pushover API key'\"/>\n                <input type=\"text\" [(ngModel)]=\"pushover_sendto\" [placeholder]=\"this.channel_pushover.sendto !== '' ? this.channel_pushover.sendto : 'Pushover send to'\"/>\n              </label>\n            </div>\n          </div>\n        </div>\n      </div>\n    </div>\n\n\n    <div *ngIf=\"isSelected('outputs')\" class=\"container\">\n      <div class=\"left\">\n        <p class=\"description\">Select all outputs you wish to trigger, a message will be send to the selected output if an alert is triggered.</p>\n        <!--\n        <div class=\"all-toggle\">\n          <SliderField [change]=\"toggleChannels\" [value]=\"channelsAll\"></SliderField>\n          <span *ngIf=\"channelsAll\">All channels</span>\n          <span *ngIf=\"!channelsAll\">Selected channels</span>\n        </div>\n        -->\n        <IOPicker type=\"outputs\" [items]=\"ios\" [all]=\"false\" [selected]=\"outputList\" [onChange]=\"setOutputs\"></IOPicker>\n      </div>\n    </div>\n  </div>\n</div>\n");

/***/ }),

/***/ "./node_modules/raw-loader/dist/cjs.js!./src/app/home/alerts/blocks/detections/detections.component.html":
/*!***************************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/home/alerts/blocks/detections/detections.component.html ***!
  \***************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("<div class=\"notification-line\">\n\n  <div class=\"header\">\n    <div class=\"toggle\">\n      <SliderField [change]=\"toggleEnable\" [value]=\"detections.enabled\"></SliderField>\n    </div>\n    <div class=\"logo\"><SvgIcon icon=\"person\"></SvgIcon></div>\n    <div class=\"alert\">Detections</div>\n    <div class=\"desc\">Send a notification when a detection occurred.</div>\n    <div class=\"actions\">\n      <div class=\"open-item\" (click)=\"open = !open\">\n        <SvgIcon icon=\"arrow-down-small-full\"></SvgIcon>\n      </div>\n    </div>\n  </div>\n\n  <div class=\"body\" *ngIf=\"open\">\n    <div class=\"container\">\n      <div class=\"left\">\n        <h2>Time of interest</h2>\n        <p class=\"description\">When a recording is made, during the below hour ranges, a notification will be send to all selected channels.</p>\n        <div class=\"duration\">\n          <ngx-slider (userChangeEnd)=\"changeDuration1($event)\" [(value)]=\"timeRange1Min\" [(highValue)]=\"timeRange1Max\" [options]=\"options\"></ngx-slider>\n          <ngx-slider (userChangeEnd)=\"changeDuration2($event)\" [(value)]=\"timeRange2Min\" [(highValue)]=\"timeRange2Max\" [options]=\"options\"></ngx-slider>\n        </div>\n        <h2>Notification Channels</h2>\n        <p class=\"description\">Select all the channels you would like to be notified on. If a recording is made, and all conditions are valid, a message will be send to the selected channels.</p>\n        <div class=\"all-toggle\">\n          <SliderField [change]=\"toggleChannels\" [value]=\"detections.channelsAll\"></SliderField>\n          <span *ngIf=\"detections.channelsAll\">All channels</span>\n          <span *ngIf=\"!detections.channelsAll\">Selected channels</span>\n        </div>\n        <ChannelsPicker [items]=\"channels\" [all]=\"detections.channelsAll\" [selected]=\"selectedChannels\" [onChange]=\"selectChannels\"></ChannelsPicker>\n      </div>\n      <div class=\"right\">\n        <h2>Monitored devices</h2>\n        <p class=\"description\">Select all the devices you would like to have monitored. As soon as a recording is made for one of the selected devices, you will receive a notification.</p>\n        <div class=\"all-toggle\">\n          <SliderField [change]=\"toggleDevices\" [value]=\"detections.devicesAll\"></SliderField>\n          <span *ngIf=\"detections.devicesAll\">All devices</span>\n          <span *ngIf=\"!detections.devicesAll\">Selected devices</span>\n        </div>\n        <div class=\"camera-picker-wrapper\">\n          <CameraPicker icon=\"camera\" [items]=\"cameras\" [all]=\"detections.devicesAll\" [selected]=\"selectedCameras\" [onChange]=\"selectCameras\"></CameraPicker>\n        </div>\n        <h2>Classifications <Badge title=\"gold\" type=\"gold\" matTooltip=\"This feature requires a gold subscription\" matTooltipPosition=\"above\"></Badge> </h2>\n        <p class=\"description\">Limit notifications by selecting a classification. If an object was detected in of your recordings it will send a notification.</p>\n        <div class=\"{{plan < levels.Gold && 'transparent'}}\">\n          <div class=\"all-toggle\">\n            <SliderField [change]=\"toggleClassifications\"  [disabled]=\"plan < levels.Gold\"  [value]=\"detections.classificationAll\"></SliderField>\n            <span *ngIf=\"detections.classificationAll\">All classifications</span>\n            <span *ngIf=\"!detections.classificationAll\">Selected classifications</span>\n          </div>\n          <div class=\"classification-picker-wrapper\">\n            <ClassificationPicker icon=\"\" [allowed]=\"plan >= levels.Gold\" [items]=\"classifications\" [all]=\"detections.classificationAll\" [selected]=\"plan >= levels.Gold ? selectedClassifications : []\" [onChange]=\"selectClassifications\"></ClassificationPicker>\n          </div>\n        </div>\n      </div>\n    </div>\n    <div class=\"actions-bar\">\n      <div class=\"left\">\n        <ButtonField (click)=\"open = !open\" action=\"cross-circle\" type=\"outlined\" text=\"Cancel\"></ButtonField>\n      </div>\n      <div class=\"right\">\n        <ButtonField (click)=\"save()\" action=\"save\" text=\"Save changes\"></ButtonField>\n      </div>\n    </div>\n  </div>\n\n</div>\n");

/***/ }),

/***/ "./node_modules/raw-loader/dist/cjs.js!./src/app/home/alerts/blocks/devices/devices.component.html":
/*!*********************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/home/alerts/blocks/devices/devices.component.html ***!
  \*********************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("<div class=\"notification-line\">\n\n  <div class=\"header\">\n    <div class=\"toggle\">\n      <SliderField [change]=\"toggleEnable\" [value]=\"devices.enabled\"></SliderField>\n    </div>\n    <div class=\"logo\"><SvgIcon icon=\"camera\"></SvgIcon></div>\n    <div class=\"alert\">Devices</div>\n    <div class=\"desc\" [ngClass]=\"{open:open}\">Monitor your devices. Know when they go offline or idle.</div>\n    <div class=\"actions\">\n      <div class=\"open-item\" (click)=\"open = !open\">\n        <SvgIcon icon=\"arrow-down-small-full\"></SvgIcon>\n      </div>\n    </div>\n  </div>\n\n  <div class=\"body\" *ngIf=\"open\">\n    <div class=\"container\">\n      <div class=\"left\">\n        <h2>Offline time</h2>\n        <p class=\"description\">When a selected devices goes offline or idle, for longer than <b>{{devices.duration}}</b> minutes, a notification is sent to all your selected/enabled channels.</p>\n        <div class=\"duration\">\n          <ngx-slider (userChangeEnd)=\"changeDuration($event)\" [(value)]=\"timeRange\" [options]=\"options\"></ngx-slider>\n        </div>\n        <h2>Notification Channels</h2>\n        <p class=\"description\">Select all the channels you would like to be notified on. If one of your selected devices go offline, a message will be send to the selected channels.</p>\n        <div class=\"all-toggle\">\n          <SliderField [change]=\"toggleChannels\" [value]=\"devices.channelsAll\"></SliderField>\n          <span *ngIf=\"devices.channelsAll\">All channels</span>\n          <span *ngIf=\"!devices.channelsAll\">Selected channels</span>\n        </div>\n        <ChannelsPicker [items]=\"channels\" [all]=\"devices.channelsAll\" [selected]=\"selectedChannels\" [onChange]=\"selectChannels\"></ChannelsPicker>\n      </div>\n      <div class=\"right\">\n        <h2>Monitored Devices</h2>\n        <p class=\"description\">Select all the devices you would like to have monitored. As soon as one of the selected devices go offline, you will receive a notification.</p>\n        <div class=\"all-toggle\">\n          <SliderField [change]=\"toggleDevices\" [value]=\"devices.devicesAll\"></SliderField>\n          <span *ngIf=\"devices.devicesAll\">All devices</span>\n          <span *ngIf=\"!devices.devicesAll\">Selected devices</span>\n        </div>\n        <CameraPicker icon=\"camera\" [items]=\"cameras\" [all]=\"devices.devicesAll\"  [selected]=\"selectedCameras\" [onChange]=\"selectCameras\"></CameraPicker>\n      </div>\n    </div>\n    <div class=\"actions-bar\">\n      <div class=\"left\">\n        <ButtonField (click)=\"open = !open\" action=\"cross-circle\" type=\"outlined\" text=\"Cancel\"></ButtonField>\n      </div>\n      <div class=\"right\">\n        <ButtonField (click)=\"save()\" action=\"save\" text=\"Save changes\"></ButtonField>\n      </div>\n    </div>\n  </div>\n\n</div>\n");

/***/ }),

/***/ "./node_modules/raw-loader/dist/cjs.js!./src/app/home/alerts/blocks/hightraffic/hightraffic.component.html":
/*!*****************************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/home/alerts/blocks/hightraffic/hightraffic.component.html ***!
  \*****************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("<div class=\"notification-line\">\n\n  <div class=\"header\">\n    <div class=\"toggle\">\n      <SliderField [change]=\"toggleEnable\" [value]=\"highupload.enabled\"></SliderField>\n    </div>\n    <div class=\"logo\">\n      <SvgIcon icon=\"high-upload\"></SvgIcon>\n    </div>\n    <div class=\"alert\">High upload</div>\n    <div class=\"desc\" [ngClass]=\"{open:open}\">Send a notification when a lot of data is being uploaded.</div>\n    <div class=\"actions\">\n      <div class=\"open-item\" (click)=\"open = !open\">\n        <SvgIcon icon=\"arrow-down-small-full\"></SvgIcon>\n      </div>\n    </div>\n  </div>\n\n  <div class=\"body\" *ngIf=\"open\">\n    <div class=\"container\">\n      <div class=\"left\">\n        <h2>Number of requests</h2>\n        <div class=\"duration\">\n          <p>When your account is uploading more than <b><span class=\"thr eshold\">{{highupload.requests}}</span> requests per 5min</b>, a notification is sent.</p>\n          <ngx-slider (userChangeEnd)=\"changeRequests($event)\" [(value)]=\"requests\" [options]=\"options\"></ngx-slider>\n        </div>\n        <h2>Notification Channels</h2>\n        <p class=\"description\">Select all the channels you would like to be notified on. If one of your selected devices is generating a lot of recordings, a message will be send to the selected channels.</p>\n        <div class=\"all-toggle\">\n          <SliderField [change]=\"toggleChannels\" [value]=\"highupload.channelsAll\"></SliderField>\n          <span *ngIf=\"highupload.channelsAll\">All channels</span>\n          <span *ngIf=\"!highupload.channelsAll\">Selected channels</span>\n        </div>\n        <ChannelsPicker [items]=\"channels\" [all]=\"highupload.channelsAll\" [selected]=\"selectedChannels\" [onChange]=\"selectChannels\"></ChannelsPicker>\n      </div>\n      <div class=\"right\">\n        <h2>Monitored devices</h2>\n        <p class=\"description\">Select all the devices you would like to have monitored. As soon as one of the selected devices generate a lot of recordings, you will receive a notification.</p>\n        <div class=\"all-toggle\">\n          <SliderField [change]=\"toggleDevices\" [value]=\"highupload.devicesAll\"></SliderField>\n          <span *ngIf=\"highupload.devicesAll\">All devices</span>\n          <span *ngIf=\"!highupload.devicesAll\">Selected devices</span>\n        </div>\n        <CameraPicker icon=\"camera\" [items]=\"cameras\" [all]=\"highupload.devicesAll\" [selected]=\"selectedCameras\" [onChange]=\"selectCameras\"></CameraPicker>\n      </div>\n    </div>\n    <div class=\"actions-bar\">\n      <div class=\"left\">\n        <ButtonField (click)=\"open = !open\" action=\"cross-circle\" type=\"outlined\" text=\"Cancel\"></ButtonField>\n      </div>\n      <div class=\"right\">\n        <ButtonField (click)=\"save()\" action=\"save\" text=\"Save changes\"></ButtonField>\n      </div>\n    </div>\n  </div>\n\n</div>\n");

/***/ }),

/***/ "./src/app/home/alerts/alerts.component.scss":
/*!***************************************************!*\
  !*** ./src/app/home/alerts/alerts.component.scss ***!
  \***************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("/*\n  Override SASS' handling of HSL(a) color functions, don't touch it and let CSS handle it itself.\n  This will enable the trick with variable alpha channels for CSS color variables (see below).\n*/\n/*\n  Function for defining (not only) vertical rhythm by multiplies of 12px\n    Examples:\n    width: size(2); (equals to \"width: 24px;\")\n    line-height: size(3); (equals to \"line-height: 36px;\")\n*/\n/*\n  Responsivity mixin for custom min-width styles\n    Examples:\n    @include break-from(450px) { ... }\n*/\n/*\n  Shared loading shimmer.\n  Keep size/radius/background-color in components so they can override per-use.\n*/\n:root {\n  /*\n    Usage:\n    - regular colors: \"color: var(--hub);\"\n    - transparent colors: \"color: hsla(var(--hub-hsl), 0.3);\" (mind the \"-hsl\" suffix in variable)\n  */\n  --hub: #84569f;\n  --hub-hsl: 278, 30%, 48%;\n  --hub-darker: hsl(278, 34%, 31%);\n  --hub-darker-hsl: 278, 34%, 31%;\n  --hub-transparent: hsla(278, 30%, 48%, 0.5);\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --enterprise: hsl(162, 24%, 38%);\n  --enterprise-hsl: 162, 24%, 38%;\n  --enterprise-darker: hsl(162, 26%, 26%);\n  --enterprise-darker-hsl: 162, 26%, 26%;\n  --vault: hsl(229, 25%, 45%);\n  --vault-hsl: 229, 25%, 45%;\n  --vault-darker: hsl(230, 28%, 31%);\n  --vault-darker-hsl: 230, 28%, 31%;\n  --secondary: hsl(0, 3%, 41%);\n  --secondary-hsl: 0, 3%, 41%;\n  --secondary-darker: hsl(0, 3%, 48%);\n  --secondary-darker-hsl: 0, 3%, 48%;\n  --text: hsl(0, 3%, 15%);\n  --text-hsl: 0, 3%, 15%;\n  --text-muted: hsl(0, 3%, 41%);\n  --text-muted-hsl: 0, 3%, 41%;\n  --text-light: hsl(0, 5%, 63%);\n  --text-light-hsl: 0, 5%, 63%;\n  --text-darker: hsl(0, 3%, 0%);\n  --card: hsl(0, 0%, 100%);\n  --card-hsl: 0, 0%, 100%;\n  --card-muted: hsl(0, 0%, 98%);\n  --card-muted-hsl: 0, 0%, 98%;\n  --card-transparent: hsla(0, 0%, 100%, 0.91);\n  --info: hsl(205, 74%, 53%);\n  --info-hsl: 205, 74%, 53%;\n  --info-darker: hsl(205, 71%, 41%);\n  --info-darker-hsl: 205, 71%, 41%;\n  --success: hsl(131, 31%, 52%);\n  --success-light: hsl(131, 100%, 90%);\n  --success-hsl: 131, 31%, 52%;\n  --success-darker: hsl(130, 35%, 39%);\n  --success-darker-hsl: 130, 35%, 39%;\n  --warning: hsl(47, 86%, 47%);\n  --warning-hsl: 47, 86%, 47%;\n  --alert: hsl(2, 58%, 48%);\n  --alert-darker: hsl(2, 63%, 36%);\n  --alert-darker-hsl: 2, 63%, 36%;\n  --alert-hsl: 2, 58%, 48%;\n  --gold: hsl(51, 100%, 48%);\n  --gold-darker: hsl(51, 100%, 36%);\n  --gold-darker-hsl: 51, 100%, 36%;\n  --gold-hsl: 51, 100%, 48%;\n  --bg: hsl(0, 5%, 93%);\n  --bg-hsl: 0, 5%, 93%;\n  --bg-muted: hsl(0, 4%, 89%);\n  --bg-muted-hsl: 0, 4%, 89%;\n  --bg-white: hsl(0, 0%, 100%);\n  --bg-white-hsl: 0, 0%, 100%;\n  --bg-active: hsla(0, 0%, 0%, 0.1);\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, #b255b4 58.33%, var(--oss) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, #b255b4 100%);\n  --border-gradient: linear-gradient(90deg, hsla(278, 30%, 48%, 1) 0%, rgb(241, 48, 41) 100%);\n  --device-active: hsla(131, 31%, 52%, 1);\n  --device-inactive: hsla(0, 3%, 41%, 1);\n  --device-idle: hsla(47, 86%, 47%, 1);\n  --device-motion: hsla(2, 58%, 48%, 1);\n  --marker: hsla(47, 86%, 47%, 1);\n  --link: var(--hub);\n  --media-controls: hsla(0, 0%, 100%, 1);\n  --media-controls-bg: hsla(0, 0%, 0%, 1);\n  --media-controls-bg-light: hsla(0, 0%, 0%, 0.7);\n  --media-bar-progress: hsla(0, 0%, 100%, 0.5);\n  --media-bar-hover: hsla(0, 0%, 100%, 0.8);\n  --media-bar-detection: hsla(278, 30%, 48%, 1);\n  --media-bar-detection-highlight: hsla(47, 86%, 47%, 1);\n  --radius: 4px;\n  --main-content-gutter: 24px;\n  --grid-columns: 1fr;\n}\n:root .game2reel {\n  --hub: hsl(49 100% 50%);\n  --hub-hsl: 49 100% 50%;\n  --hub-darker: hsl(49, 100%, 40%);\n  --hub-darker-hsl: 49, 100%, 40%;\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n}\n:root .wdc {\n  --hub: hsl(0 0% 50%);\n  --hub-hsl: 0 0% 50%;\n  --hub-darker: hsl(0, 0%, 0%);\n  --hub-darker-hsl: 0, 0%, 0%;\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n}\n@media only screen and (min-width: 769px) {\n  :root {\n    --main-content-gutter: 36px;\n  }\n}\n@media only screen and (min-width: 1216px) {\n  :root {\n    --main-content-gutter: 48px;\n  }\n}\nbody.dark-theme {\n  --text: hsl(0, 0%, 90%);\n  --text-hsl: 0, 0%, 90%;\n  --text-muted: hsl(0, 0%, 70%);\n  --text-muted-hsl: 0, 0%, 70%;\n  --text-light: hsl(0, 0%, 55%);\n  --text-light-hsl: 0, 0%, 55%;\n  --text-darker: hsl(0, 0%, 100%);\n  --card: hsl(0, 0%, 18%);\n  --card-hsl: 0, 0%, 18%;\n  --card-muted: hsl(0, 0%, 15%);\n  --card-muted-hsl: 0, 0%, 15%;\n  --card-transparent: hsla(0, 0%, 18%, 0.91);\n  --bg: hsl(0, 0%, 10%);\n  --bg-hsl: 0, 0%, 10%;\n  --bg-muted: hsl(0, 0%, 20%);\n  --bg-muted-hsl: 0, 0%, 20%;\n  --bg-white: hsl(0, 0%, 15%);\n  --bg-white-hsl: 0, 0%, 15%;\n  --bg-active: hsla(0, 0%, 100%, 0.1);\n  --link: hsl(0, 0%, 100%);\n}\nbody, .sidebar-panel, .block, .card, nav, header, .mat-card, .mat-dialog-container {\n  transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease;\n}\n/*\n  Usage:\n  @extend %box-shadow;\n*/\n.notifications .table .notification-line {\n  box-shadow: 0px 4px 34px rgba(0, 0, 0, 0.04), 0px 3px 4px rgba(0, 0, 0, 0.1);\n}\n.modal {\n  max-width: 1200px;\n}\n.modal p {\n  font-size: 15px;\n  color: var(--text-muted);\n}\n.notifications Breadcrumb {\n  display: block;\n}\n.notifications InfoBox {\n  margin-bottom: 24px;\n  display: grid;\n}\n.notifications Placeholder {\n  margin: 0 20px;\n}\n.notifications .camera-picker ul {\n  max-height: 300px;\n  overflow-y: auto;\n}\n.notifications .table .heading {\n  display: flex;\n  align-items: center;\n  flex: 1;\n  gap: 12px;\n}\n.notifications .table .end {\n  display: flex;\n  justify-content: flex-end;\n}\n.notifications .table .toggle {\n  flex: 0 0 32px;\n  display: flex;\n}\n.notifications .table .logo {\n  flex: 0 0 20px;\n  margin: 0 12px 0 24px;\n  display: flex;\n  justify-content: center;\n}\n.notifications .table .alert {\n  flex: 1 1 auto;\n  min-width: 36px;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n@media only screen and (min-width: 1024px) {\n  .notifications .table .alert {\n    flex: 0 1 220px;\n  }\n}\n.notifications .table .desc {\n  display: none;\n}\n@media only screen and (min-width: 1024px) {\n  .notifications .table .desc {\n    flex: 1 1 0;\n    min-width: 0;\n    display: block;\n    color: var(--text-light);\n    font-weight: normal;\n  }\n  .notifications .table .desc.opened {\n    color: var(--text-muted);\n  }\n}\n.notifications .table .controls {\n  display: flex;\n}\n@media only screen and (min-width: 1024px) {\n  .notifications .table .controls {\n    text-align: right;\n    flex: 0 0 180px;\n    justify-content: flex-end;\n  }\n}\n.notifications .table .notification-line {\n  background: var(--card-muted);\n  border-radius: var(--radius);\n  margin: 12px 0 0;\n  font-weight: 500;\n  font-size: 13px;\n  color: var(--text);\n  /*\n  video {\n    outline: 0;\n  }\n\n  .camera-picker-wrapper {\n    margin: 0 0 20px 0;\n  }\n  */\n}\n@media only screen and (min-width: 1024px) {\n  .notifications .table .notification-line {\n    font-size: 15px;\n  }\n}\n.notifications .table .notification-line .header {\n  display: flex;\n  align-items: center;\n  padding: 12px 24px;\n  gap: 12px;\n  line-height: 36px;\n  min-width: 0;\n}\n.notifications .table .notification-line .header .alert {\n  width: 0;\n}\n.notifications .table .notification-line .actions .open-item {\n  cursor: pointer;\n  padding: 0 12px;\n  margin-right: -12px;\n  text-align: center;\n}\n.notifications .table .notification-line .preview {\n  border-radius: 4px;\n  max-width: 150px;\n  width: 100%;\n}\n.notifications .table .notification-line .date {\n  color: var(--text-muted);\n}\n.notifications .table .notification-line .title {\n  color: var(--text-muted);\n}\n.notifications .table .notification-line .title .notes {\n  color: var(--text-light);\n}\n.notifications .table .notification-line .body .container {\n  border-top: 1px solid var(--bg-muted);\n  display: flex;\n  flex-direction: column;\n  padding: 0 24px 24px;\n}\n@media only screen and (min-width: 1024px) {\n  .notifications .table .notification-line .body .container {\n    flex-direction: row;\n  }\n}\n.notifications .table .notification-line .body .container h2 {\n  font-size: 17px;\n  line-height: 24px;\n  margin: 24px 0 12px;\n}\n.notifications .table .notification-line .body .container .left {\n  display: flex;\n  flex: 0.5;\n  flex-direction: column;\n  box-sizing: border-box;\n  border-radius: 4px;\n}\n.notifications .table .notification-line .body .container .left video {\n  width: 100%;\n  border-top-left-radius: 4px;\n  border-top-right-radius: 4px;\n}\n.notifications .table .notification-line .body .container .left .row {\n  display: flex;\n  flex: 1;\n  padding: 15px 20px;\n  font-size: 15px;\n  color: var(--text);\n  border-top: 1px solid var(--bg-muted);\n}\n.notifications .table .notification-line .body .container .left .row > div {\n  display: flex;\n  flex: 0.5;\n}\n.notifications .table .notification-line .body .container .left .row .title {\n  color: var(--text-muted);\n}\n.notifications .table .notification-line .body .container .right {\n  flex: 0.5;\n}\n@media only screen and (min-width: 1024px) {\n  .notifications .table .notification-line .body .container .right {\n    padding: 0 0 0 36px;\n  }\n}\n.notifications .table .notification-line .body .container .right div.box {\n  background: #fff;\n  border: 1px solid var(--bg-muted);\n  color: var(--text-muted);\n  box-sizing: border-box;\n  font-size: 15px;\n  border-radius: 4px;\n}\n.notifications .table .notification-line .body .container .right div.box .description, .notifications .table .notification-line .body .container .right div.box .row {\n  padding: 15px 20px;\n}\n.notifications .table .notification-line .body .container .right div.box .row {\n  display: flex;\n  flex: 1;\n  color: var(--text);\n  border-top: 1px solid var(--bg-muted);\n}\n.notifications .table .notification-line .body .container .right div.box .row > div {\n  display: flex;\n  flex: 0.5;\n}\n.notifications .table .notification-line .body .container .right div.box .row .title {\n  color: var(--text-muted);\n}\n.notifications .table .notification-line .duration {\n  background: var(--card);\n  border: 1px solid var(--bg-muted);\n  box-sizing: border-box;\n  border-radius: var(--radius);\n  padding: 12px 24px;\n}\n.notifications .table .notification-line .duration p {\n  font-size: 13px;\n  font-weight: 400;\n  color: var(--text-muted);\n  margin: 0 0 24px;\n}\n.notifications .table .notification-line .duration .ngx-slider .ngx-slider-pointer {\n  background-color: var(--hub);\n  outline: none;\n  width: 10px;\n  height: 10px;\n  top: -3px;\n}\n.notifications .table .notification-line .duration .ngx-slider .ngx-slider-selection {\n  background: var(--hub);\n}\n.notifications .table .notification-line .duration .ngx-slider .ngx-slider-bubble {\n  cursor: default;\n  bottom: 16px;\n  padding: 1px 3px 7px 3px;\n  font-size: 13px;\n}\n.notifications .table .notification-line .duration .ngx-slider .ngx-slider-tick {\n  text-align: center;\n  cursor: pointer;\n  width: 10px;\n  height: 10px;\n  background: transparent;\n  border-radius: 50%;\n  position: absolute;\n  top: 0;\n  left: 0;\n  margin-left: 11px;\n}\n.notifications .table .notification-line .duration .ngx-slider .ngx-slider-tick.ngx-slider-selected {\n  background: transparent;\n}\n.notifications .table .notification-line .duration .ngx-slider .ngx-slider-pointer.ngx-slider-active:after {\n  background-color: #fff;\n  outline: none;\n}\n.notifications .table .notification-line .duration .ngx-slider .ngx-slider-pointer:after {\n  display: none;\n}\n.notifications .table .notification-line .actions-bar {\n  display: flex;\n  background: var(--card);\n  padding: 12px 12px;\n  line-height: 36px;\n  border-top: 1px solid rgba(0, 0, 0, 0.07);\n  border-bottom-left-radius: 4px;\n  border-bottom-right-radius: 4px;\n}\n.notifications .table .notification-line .actions-bar .left {\n  display: flex;\n  flex: auto;\n}\n.notifications .table .notification-line .actions-bar .left BlockButton {\n  padding: 0 10px 0 0;\n}\n.notifications .table .notification-line .actions-bar .right {\n  display: flex;\n  flex: auto;\n  justify-content: flex-end;\n}\n.notifications .table .notification-line .actions-bar .right ButtonField {\n  padding: 0 0 0 10px;\n}\n.notifications .table .notification-line .actions-bar .download {\n  cursor: pointer;\n  text-decoration: none;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi9hcHAva2VyYmVyb3Mubmcvc3JjL3Njc3MvX2FwcC52YXJpYWJsZXMuc2NzcyIsInNyYy9hcHAvaG9tZS9hbGVydHMvYWxlcnRzLmNvbXBvbmVudC5zY3NzIiwiL2FwcC9rZXJiZXJvcy5uZy9zcmMvYXBwL2hvbWUvYWxlcnRzL2FsZXJ0cy5jb21wb25lbnQuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFHQTs7O0NBQUE7QUFNQTs7Ozs7Q0FBQTtBQTZDQTs7OztDQUFBO0FBU0E7OztDQUFBO0FBMkJBO0VBR0U7Ozs7R0FBQTtFQU9BLGNBQUE7RUFDQSx3QkFBQTtFQUNBLGdDQUFBO0VBQ0EsK0JBQUE7RUFDQSwyQ0FBQTtFQUNBLHVCQUFBO0VBQ0Esc0JBQUE7RUFDQSw4QkFBQTtFQUNBLDZCQUFBO0VBRUEsZ0NBQUE7RUFDQSwrQkFBQTtFQUNBLHVDQUFBO0VBQ0Esc0NBQUE7RUFDQSwyQkFBQTtFQUNBLDBCQUFBO0VBQ0Esa0NBQUE7RUFDQSxpQ0FBQTtFQUVBLDRCQUFBO0VBQ0EsMkJBQUE7RUFDQSxtQ0FBQTtFQUNBLGtDQUFBO0VBRUEsdUJBQUE7RUFDQSxzQkFBQTtFQUNBLDZCQUFBO0VBQ0EsNEJBQUE7RUFDQSw2QkFBQTtFQUNBLDRCQUFBO0VBQ0EsNkJBQUE7RUFFQSx3QkFBQTtFQUNBLHVCQUFBO0VBQ0EsNkJBQUE7RUFDQSw0QkFBQTtFQUNBLDJDQUFBO0VBRUEsMEJBQUE7RUFDQSx5QkFBQTtFQUNBLGlDQUFBO0VBQ0EsZ0NBQUE7RUFDQSw2QkFBQTtFQUNBLG9DQUFBO0VBQ0EsNEJBQUE7RUFDQSxvQ0FBQTtFQUNBLG1DQUFBO0VBQ0EsNEJBQUE7RUFDQSwyQkFBQTtFQUNBLHlCQUFBO0VBQ0EsZ0NBQUE7RUFDQSwrQkFBQTtFQUNBLHdCQUFBO0VBQ0EsMEJBQUE7RUFDQSxpQ0FBQTtFQUNBLGdDQUFBO0VBQ0EseUJBQUE7RUFFQSxxQkFBQTtFQUNBLG9CQUFBO0VBQ0EsMkJBQUE7RUFDQSwwQkFBQTtFQUNBLDRCQUFBO0VBQ0EsMkJBQUE7RUFDQSxpQ0FBQTtFQUVBLHdGQUFBO0VBQ0EsNEVBQUE7RUFFQSwyRkFBQTtFQUVBLHVDQUFBO0VBQ0Esc0NBQUE7RUFDQSxvQ0FBQTtFQUNBLHFDQUFBO0VBRUEsK0JBQUE7RUFFQSxrQkFBQTtFQUVBLHNDQUFBO0VBQ0EsdUNBQUE7RUFDQSwrQ0FBQTtFQUNBLDRDQUFBO0VBQ0EseUNBQUE7RUFDQSw2Q0FBQTtFQUNBLHNEQUFBO0VBbUNBLGFBQUE7RUFFQSwyQkFBQTtFQVFBLG1CQUFBO0FDaElGO0FEc0ZFO0VBQ0UsdUJBQUE7RUFDQSxzQkFBQTtFQUNBLGdDQUFBO0VBQ0EsK0JBQUE7RUFDQSx1QkFBQTtFQUNBLHNCQUFBO0VBQ0EsOEJBQUE7RUFDQSw2QkFBQTtFQUVBLCtFQUFBO0VBQ0Esc0ZBQUE7QUNyRko7QUR3RkU7RUFDRSxvQkFBQTtFQUNBLG1CQUFBO0VBQ0EsNEJBQUE7RUFDQSwyQkFBQTtFQUNBLHVCQUFBO0VBQ0Esc0JBQUE7RUFDQSw4QkFBQTtFQUNBLDZCQUFBO0VBRUEsK0VBQUE7RUFDQSxzRkFBQTtBQ3ZGSjtBRDVGSTtFQXVESjtJQXVJSSwyQkFBQTtFQzlGRjtBQUNGO0FEM0ZJO0VBaURKO0lBMElJLDJCQUFBO0VDNUZGO0FBQ0Y7QURvR0E7RUFDRSx1QkFBQTtFQUNBLHNCQUFBO0VBQ0EsNkJBQUE7RUFDQSw0QkFBQTtFQUNBLDZCQUFBO0VBQ0EsNEJBQUE7RUFDQSwrQkFBQTtFQUVBLHVCQUFBO0VBQ0Esc0JBQUE7RUFDQSw2QkFBQTtFQUNBLDRCQUFBO0VBQ0EsMENBQUE7RUFFQSxxQkFBQTtFQUNBLG9CQUFBO0VBQ0EsMkJBQUE7RUFDQSwwQkFBQTtFQUNBLDJCQUFBO0VBQ0EsMEJBQUE7RUFDQSxtQ0FBQTtFQUVBLHdCQUFBO0FDcEdGO0FEd0dBO0VBQ0UsK0VBQUE7QUNyR0Y7QUQwR0E7OztDQUFBO0FBaUJBO0VBQ0UsNEVBQUE7QUNwSEY7QUMxS0E7RUFDRSxpQkFBQTtBRDZLRjtBQzNLRTtFQUNFLGVBQUE7RUFDQSx3QkFBQTtBRDZLSjtBQ3ZLRTtFQUNFLGNBQUE7QUQwS0o7QUN2S0U7RUFDRSxtQkFBQTtFQUNBLGFBQUE7QUR5S0o7QUN0S0U7RUFDRSxjQUFBO0FEd0tKO0FDcktFO0VBQ0UsaUJBQUE7RUFDQSxnQkFBQTtBRHVLSjtBQ25LSTtFQUNFLGFBQUE7RUFDQSxtQkFBQTtFQUNBLE9BQUE7RUFDQSxTQUFBO0FEcUtOO0FDbktJO0VBQ0UsYUFBQTtFQUNBLHlCQUFBO0FEcUtOO0FDbktJO0VBQ0UsY0FBQTtFQUNBLGFBQUE7QURxS047QUNuS0k7RUFDRSxjQUFBO0VBQ0EscUJBQUE7RUFDQSxhQUFBO0VBQ0EsdUJBQUE7QURxS047QUNuS0k7RUFDRSxjQUFBO0VBQ0EsZUFBQTtFQUNBLGdCQUFBO0VBQ0EsdUJBQUE7RUFDQSxtQkFBQTtBRHFLTjtBRHhMSTtFRWNBO0lBT0ksZUFBQTtFRHVLTjtBQUNGO0FDcktJO0VBQ0UsYUFBQTtBRHVLTjtBRGhNSTtFRXdCQTtJQUdJLFdBQUE7SUFDQSxZQUFBO0lBQ0EsY0FBQTtJQUNBLHdCQUFBO0lBQ0EsbUJBQUE7RUR5S047RUN4S007SUFDRSx3QkFBQTtFRDBLUjtBQUNGO0FDdktJO0VBQ0UsYUFBQTtBRHlLTjtBRC9NSTtFRXFDQTtJQUdJLGlCQUFBO0lBQ0EsZUFBQTtJQUNBLHlCQUFBO0VEMktOO0FBQ0Y7QUN2S0k7RUFFRSw2QkFBQTtFQUNBLDRCQUFBO0VBQ0EsZ0JBQUE7RUFDQSxnQkFBQTtFQUNBLGVBQUE7RUFDQSxrQkFBQTtFQTJIQTs7Ozs7Ozs7R0FBQTtBRHNETjtBRHZPSTtFRStDQTtJQVFzQixlQUFBO0VEb0x4QjtBQUNGO0FDbkxNO0VBQ0UsYUFBQTtFQUNBLG1CQUFBO0VBQ0Esa0JBQUE7RUFDQSxTQUFBO0VBQ0EsaUJBQUE7RUFDQSxZQUFBO0FEcUxSO0FDbkxRO0VBQ0UsUUFBQTtBRHFMVjtBQ2hMUTtFQUNFLGVBQUE7RUFDQSxlQUFBO0VBQ0EsbUJBQUE7RUFDQSxrQkFBQTtBRGtMVjtBQzlLTTtFQUNFLGtCQUFBO0VBQ0EsZ0JBQUE7RUFDQSxXQUFBO0FEZ0xSO0FDN0tNO0VBQ0Usd0JBQUE7QUQrS1I7QUM1S007RUFDRSx3QkFBQTtBRDhLUjtBQzVLUTtFQUNFLHdCQUFBO0FEOEtWO0FDMUtNO0VBQ0UscUNBQUE7RUFDQSxhQUFBO0VBQ0Esc0JBQUE7RUFDQSxvQkFBQTtBRDRLUjtBRGpSSTtFRWlHRTtJQUtzQixtQkFBQTtFRCtLMUI7QUFDRjtBQzlLUTtFQUNFLGVBQUE7RUFDQSxpQkFBQTtFQUNBLG1CQUFBO0FEZ0xWO0FDN0tRO0VBQ0UsYUFBQTtFQUNBLFNBQUE7RUFDQSxzQkFBQTtFQUNBLHNCQUFBO0VBQ0Esa0JBQUE7QUQrS1Y7QUM3S1U7RUFDRSxXQUFBO0VBQ0EsMkJBQUE7RUFDQSw0QkFBQTtBRCtLWjtBQzVLVTtFQUNFLGFBQUE7RUFDQSxPQUFBO0VBQ0Esa0JBQUE7RUFDQSxlQUFBO0VBQ0Esa0JBQUE7RUFDQSxxQ0FBQTtBRDhLWjtBQzVLWTtFQUNFLGFBQUE7RUFDQSxTQUFBO0FEOEtkO0FDM0tZO0VBQ0Usd0JBQUE7QUQ2S2Q7QUN4S1E7RUFDRSxTQUFBO0FEMEtWO0FEelRJO0VFOElJO0lBRXNCLG1CQUFBO0VENks1QjtBQUNGO0FDNUtVO0VBQ0UsZ0JBQUE7RUFDQSxpQ0FBQTtFQUNBLHdCQUFBO0VBQ0Esc0JBQUE7RUFDQSxlQUFBO0VBQ0Esa0JBQUE7QUQ4S1o7QUM1S1k7RUFDRSxrQkFBQTtBRDhLZDtBQzNLWTtFQUNFLGFBQUE7RUFDQSxPQUFBO0VBQ0Esa0JBQUE7RUFDQSxxQ0FBQTtBRDZLZDtBQzNLYztFQUNFLGFBQUE7RUFDQSxTQUFBO0FENktoQjtBQzFLYztFQUNFLHdCQUFBO0FENEtoQjtBQzNKTTtFQUNFLHVCQUFBO0VBQ0EsaUNBQUE7RUFDQSxzQkFBQTtFQUNBLDRCQUFBO0VBQ0Esa0JBQUE7QUQ2SlI7QUM1SlE7RUFDRSxlQUFBO0VBQ0EsZ0JBQUE7RUFDQSx3QkFBQTtFQUNBLGdCQUFBO0FEOEpWO0FDM0pRO0VBQ0UsNEJBQUE7RUFDQSxhQUFBO0VBQ0EsV0FBQTtFQUNBLFlBQUE7RUFDQSxTQUFBO0FENkpWO0FDMUpRO0VBQ0Usc0JBQUE7QUQ0SlY7QUN6SlE7RUFDRSxlQUFBO0VBQ0EsWUFBQTtFQUNBLHdCQUFBO0VBQ0EsZUFBQTtBRDJKVjtBQ3hKUTtFQUNFLGtCQUFBO0VBQ0EsZUFBQTtFQUNBLFdBQUE7RUFDQSxZQUFBO0VBQ0EsdUJBQUE7RUFDQSxrQkFBQTtFQUNBLGtCQUFBO0VBQ0EsTUFBQTtFQUNBLE9BQUE7RUFDQSxpQkFBQTtBRDBKVjtBQ3hKUTtFQUNFLHVCQUFBO0FEMEpWO0FDdkpRO0VBQ0Usc0JBQUE7RUFDQSxhQUFBO0FEeUpWO0FDdEpRO0VBQ0UsYUFBQTtBRHdKVjtBQ3BKTTtFQUNFLGFBQUE7RUFDQSx1QkFBQTtFQUNBLGtCQUFBO0VBQ0EsaUJBQUE7RUFDQSx5Q0FBQTtFQUNBLDhCQUFBO0VBQ0EsK0JBQUE7QURzSlI7QUNySlE7RUFDRSxhQUFBO0VBQ0EsVUFBQTtBRHVKVjtBQ3RKVTtFQUNFLG1CQUFBO0FEd0paO0FDckpRO0VBQ0UsYUFBQTtFQUNBLFVBQUE7RUFDQSx5QkFBQTtBRHVKVjtBQ3RKVTtFQUNFLG1CQUFBO0FEd0paO0FDckpRO0VBQ0UsZUFBQTtFQUNBLHFCQUFBO0FEdUpWIiwiZmlsZSI6InNyYy9hcHAvaG9tZS9hbGVydHMvYWxlcnRzLmNvbXBvbmVudC5zY3NzIiwic291cmNlc0NvbnRlbnQiOlsiXG4vLyA9PT09PT09PT09IEZVTkNUSU9OUyAmIE1JWElOUyA9PT09PT09PT09IC8vXG5cbi8qXG4gIE92ZXJyaWRlIFNBU1MnIGhhbmRsaW5nIG9mIEhTTChhKSBjb2xvciBmdW5jdGlvbnMsIGRvbid0IHRvdWNoIGl0IGFuZCBsZXQgQ1NTIGhhbmRsZSBpdCBpdHNlbGYuXG4gIFRoaXMgd2lsbCBlbmFibGUgdGhlIHRyaWNrIHdpdGggdmFyaWFibGUgYWxwaGEgY2hhbm5lbHMgZm9yIENTUyBjb2xvciB2YXJpYWJsZXMgKHNlZSBiZWxvdykuXG4qL1xuQGZ1bmN0aW9uIGhzbGEoJGFyZ3MuLi4pIHsgQHJldHVybiAjeydoc2xhKCN7JGFyZ3N9KSd9OyB9XG5cbi8qXG4gIEZ1bmN0aW9uIGZvciBkZWZpbmluZyAobm90IG9ubHkpIHZlcnRpY2FsIHJoeXRobSBieSBtdWx0aXBsaWVzIG9mIDEycHhcbiAgICBFeGFtcGxlczpcbiAgICB3aWR0aDogc2l6ZSgyKTsgKGVxdWFscyB0byBcIndpZHRoOiAyNHB4O1wiKVxuICAgIGxpbmUtaGVpZ2h0OiBzaXplKDMpOyAoZXF1YWxzIHRvIFwibGluZS1oZWlnaHQ6IDM2cHg7XCIpXG4qL1xuQGZ1bmN0aW9uIHNpemUoJG11bHRpcGxpZXIpIHtcbiAgQHJldHVybiAkbXVsdGlwbGllciAqIDEycHg7XG59XG5cbi8vIEJ1bG1hIGJyZWFrcG9pbnRzXG4kZ2FwOiAzMnB4O1xuJG1vYmlsZTogNDgwcHg7XG4kdGFibGV0OiA3NjlweDtcbiRkZXNrdG9wOlx0OTYwcHggKyAoMiAqICRnYXApO1xuJHdpZGVzY3JlZW46XHQxMTUycHggKyAoMiAqICRnYXApO1xuJGZ1bGxoZDogMTM0NHB4ICsgKDIgKiAkZ2FwKTtcbiRzdXBlcndpZGU6IDE5MjBweCArICgyICogJGdhcCk7XG4kdWx0cmF3aWRlOiAyNDAwcHggKyAoMiAqICRnYXApO1xuXG4vLyBSZXNwb25zaXZlIG1peGluIChCdWxtYSdzKVxuQG1peGluIGJyZWFrKCRtZWRpYSkge1xuICBAaWYgJG1lZGlhID09IG0ge1xuICAgIEBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogJG1vYmlsZSkgeyBAY29udGVudDsgfVxuICB9XG4gIEBlbHNlIGlmICRtZWRpYSA9PSB0IHtcbiAgICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICR0YWJsZXQpIHsgQGNvbnRlbnQ7IH1cbiAgfVxuICBAZWxzZSBpZiAkbWVkaWEgPT0gZCB7XG4gICAgQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAkZGVza3RvcCkgeyBAY29udGVudDsgfVxuICB9XG4gIEBlbHNlIGlmICRtZWRpYSA9PSB3IHtcbiAgICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICR3aWRlc2NyZWVuKSB7IEBjb250ZW50OyB9XG4gIH1cbiAgQGVsc2UgaWYgJG1lZGlhID09IGYge1xuICAgIEBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogJGZ1bGxoZCkgeyBAY29udGVudDsgfVxuICB9XG4gIEBlbHNlIGlmICRtZWRpYSA9PSBzIHtcbiAgICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICRzdXBlcndpZGUpIHsgQGNvbnRlbnQ7IH1cbiAgfVxuICBAZWxzZSBpZiAkbWVkaWEgPT0gdSB7XG4gICAgQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAkdWx0cmF3aWRlKSB7IEBjb250ZW50OyB9XG4gIH1cbn1cblxuLypcbiAgUmVzcG9uc2l2aXR5IG1peGluIGZvciBjdXN0b20gbWluLXdpZHRoIHN0eWxlc1xuICAgIEV4YW1wbGVzOlxuICAgIEBpbmNsdWRlIGJyZWFrLWZyb20oNDUwcHgpIHsgLi4uIH1cbiovXG5AbWl4aW4gYnJlYWstZnJvbSgkc2l6ZSkge1xuICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICRzaXplKSB7IEBjb250ZW50OyB9XG59XG5cbi8qXG4gIFNoYXJlZCBsb2FkaW5nIHNoaW1tZXIuXG4gIEtlZXAgc2l6ZS9yYWRpdXMvYmFja2dyb3VuZC1jb2xvciBpbiBjb21wb25lbnRzIHNvIHRoZXkgY2FuIG92ZXJyaWRlIHBlci11c2UuXG4qL1xuQG1peGluIGxvYWRpbmctc2hpbW1lcihcbiAgJGR1cmF0aW9uOiAycyxcbiAgJHRpbWluZzogZWFzZS1pbi1vdXQsXG4gICRhbmdsZTogOTBkZWcsXG4gICRzdGFydDogaHNsYSh2YXIoLS1jYXJkLWhzbCksIDAuODIpLFxuICAkbWlkZGxlOiBoc2xhKHZhcigtLXRleHQtbGlnaHQtaHNsKSwgMC4xMiksXG4gICRlbmQ6IGhzbGEodmFyKC0tY2FyZC1oc2wpLCAwLjgyKSxcbiAgJGJhY2tncm91bmQtc2l6ZTogMjAwJSAxMDAlXG4pIHtcbiAgYmFja2dyb3VuZC1pbWFnZTogbGluZWFyLWdyYWRpZW50KFxuICAgICRhbmdsZSxcbiAgICAkc3RhcnQgMCUsXG4gICAgJG1pZGRsZSA1MCUsXG4gICAgJGVuZCAxMDAlXG4gICk7XG4gIGJhY2tncm91bmQtc2l6ZTogJGJhY2tncm91bmQtc2l6ZTtcbiAgYW5pbWF0aW9uOiBsb2FkaW5nLWFuaW1hdGlvbiAkZHVyYXRpb24gJHRpbWluZyBpbmZpbml0ZTtcbiAgd2lsbC1jaGFuZ2U6IGJhY2tncm91bmQtcG9zaXRpb247XG59XG5cblxuLy8gPT09PT09PT09PSBWQVJJQUJMRVMgPT09PT09PT09PSAvL1xuXG46cm9vdCB7XG5cbiAgLy8gLS0tLS0tLS0tLSBDT0xPUlMgLS0tLS0tLS0tLSAvL1xuICAvKlxuICAgIFVzYWdlOlxuICAgIC0gcmVndWxhciBjb2xvcnM6IFwiY29sb3I6IHZhcigtLWh1Yik7XCJcbiAgICAtIHRyYW5zcGFyZW50IGNvbG9yczogXCJjb2xvcjogaHNsYSh2YXIoLS1odWItaHNsKSwgMC4zKTtcIiAobWluZCB0aGUgXCItaHNsXCIgc3VmZml4IGluIHZhcmlhYmxlKVxuICAqL1xuXG4gIC8vIEhVQlxuICAtLWh1YjogIzg0NTY5ZjtcbiAgLS1odWItaHNsOiAyNzgsIDMwJSwgNDglO1xuICAtLWh1Yi1kYXJrZXI6IGhzbCgyNzgsIDM0JSwgMzElKTtcbiAgLS1odWItZGFya2VyLWhzbDogMjc4LCAzNCUsIDMxJTtcbiAgLS1odWItdHJhbnNwYXJlbnQ6IGhzbGEoMjc4LCAzMCUsIDQ4JSwgMC41KTtcbiAgLS1vc3M6IGhzbCgyLCA0OCUsIDM5JSk7XG4gIC0tb3NzLWhzbDogMiwgNDglLCAzOSU7XG4gIC0tb3NzLWRhcmtlcjogaHNsKDIsIDUyJSwgMjUlKTtcbiAgLS1vc3MtZGFya2VyLWhzbDogMiwgNTIlLCAyNSU7XG5cbiAgLS1lbnRlcnByaXNlOiBoc2woMTYyLCAyNCUsIDM4JSk7XG4gIC0tZW50ZXJwcmlzZS1oc2w6IDE2MiwgMjQlLCAzOCU7XG4gIC0tZW50ZXJwcmlzZS1kYXJrZXI6IGhzbCgxNjIsIDI2JSwgMjYlKTtcbiAgLS1lbnRlcnByaXNlLWRhcmtlci1oc2w6IDE2MiwgMjYlLCAyNiU7XG4gIC0tdmF1bHQ6IGhzbCgyMjksIDI1JSwgNDUlKTtcbiAgLS12YXVsdC1oc2w6IDIyOSwgMjUlLCA0NSU7XG4gIC0tdmF1bHQtZGFya2VyOiBoc2woMjMwLCAyOCUsIDMxJSk7XG4gIC0tdmF1bHQtZGFya2VyLWhzbDogMjMwLCAyOCUsIDMxJTtcblxuICAtLXNlY29uZGFyeTogaHNsKDAsIDMlLCA0MSUpO1xuICAtLXNlY29uZGFyeS1oc2w6IDAsIDMlLCA0MSU7XG4gIC0tc2Vjb25kYXJ5LWRhcmtlcjogaHNsKDAsIDMlLCA0OCUpO1xuICAtLXNlY29uZGFyeS1kYXJrZXItaHNsOiAwLCAzJSwgNDglO1xuXG4gIC0tdGV4dDogaHNsKDAsIDMlLCAxNSUpO1xuICAtLXRleHQtaHNsOiAwLCAzJSwgMTUlO1xuICAtLXRleHQtbXV0ZWQ6IGhzbCgwLCAzJSwgNDElKTtcbiAgLS10ZXh0LW11dGVkLWhzbDogMCwgMyUsIDQxJTtcbiAgLS10ZXh0LWxpZ2h0OiBoc2woMCwgNSUsIDYzJSk7XG4gIC0tdGV4dC1saWdodC1oc2w6IDAsIDUlLCA2MyU7XG4gIC0tdGV4dC1kYXJrZXI6IGhzbCgwLCAzJSwgMCUpO1xuXG4gIC0tY2FyZDogaHNsKDAsIDAlLCAxMDAlKTtcbiAgLS1jYXJkLWhzbDogMCwgMCUsIDEwMCU7XG4gIC0tY2FyZC1tdXRlZDogaHNsKDAsIDAlLCA5OCUpO1xuICAtLWNhcmQtbXV0ZWQtaHNsOiAwLCAwJSwgOTglO1xuICAtLWNhcmQtdHJhbnNwYXJlbnQ6IGhzbGEoMCwgMCUsIDEwMCUsIDAuOTEpO1xuXG4gIC0taW5mbzogaHNsKDIwNSwgNzQlLCA1MyUpO1xuICAtLWluZm8taHNsOiAyMDUsIDc0JSwgNTMlO1xuICAtLWluZm8tZGFya2VyOiBoc2woMjA1LCA3MSUsIDQxJSk7XG4gIC0taW5mby1kYXJrZXItaHNsOiAyMDUsIDcxJSwgNDElO1xuICAtLXN1Y2Nlc3M6IGhzbCgxMzEsIDMxJSwgNTIlKTtcbiAgLS1zdWNjZXNzLWxpZ2h0OiBoc2woMTMxLCAxMDAlLCA5MCUpO1xuICAtLXN1Y2Nlc3MtaHNsOiAxMzEsIDMxJSwgNTIlO1xuICAtLXN1Y2Nlc3MtZGFya2VyOiBoc2woMTMwLCAzNSUsIDM5JSk7XG4gIC0tc3VjY2Vzcy1kYXJrZXItaHNsOiAxMzAsIDM1JSwgMzklO1xuICAtLXdhcm5pbmc6IGhzbCg0NywgODYlLCA0NyUpO1xuICAtLXdhcm5pbmctaHNsOiA0NywgODYlLCA0NyU7XG4gIC0tYWxlcnQ6IGhzbCgyLCA1OCUsIDQ4JSk7XG4gIC0tYWxlcnQtZGFya2VyOiBoc2woMiwgNjMlLCAzNiUpO1xuICAtLWFsZXJ0LWRhcmtlci1oc2w6IDIsIDYzJSwgMzYlO1xuICAtLWFsZXJ0LWhzbDogMiwgNTglLCA0OCU7XG4gIC0tZ29sZDogaHNsKDUxLCAxMDAlLCA0OCUpO1xuICAtLWdvbGQtZGFya2VyOiBoc2woNTEsIDEwMCUsIDM2JSk7XG4gIC0tZ29sZC1kYXJrZXItaHNsOiA1MSwgMTAwJSwgMzYlO1xuICAtLWdvbGQtaHNsOiA1MSwgMTAwJSwgNDglO1xuXG4gIC0tYmc6IGhzbCgwLCA1JSwgOTMlKTtcbiAgLS1iZy1oc2w6IDAsIDUlLCA5MyU7XG4gIC0tYmctbXV0ZWQ6IGhzbCgwLCA0JSwgODklKTtcbiAgLS1iZy1tdXRlZC1oc2w6IDAsIDQlLCA4OSU7XG4gIC0tYmctd2hpdGU6IGhzbCgwLCAwJSwgMTAwJSk7XG4gIC0tYmctd2hpdGUtaHNsOiAwLCAwJSwgMTAwJTtcbiAgLS1iZy1hY3RpdmU6IGhzbGEoMCwgMCUsIDAlLCAwLjEpO1xuXG4gIC0tdXBwZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgI2IyNTViNCA1OC4zMyUsIHZhcigtLW9zcykgMTAwJSk7XG4gIC0tdXBwZXItZ3JhZGllbnQtbW9iaWxlOiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsICNiMjU1YjQgMTAwJSk7XG5cbiAgLS1ib3JkZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgaHNsYSgyNzgsIDMwJSwgNDglLCAxKSAwJSwgcmdiKDI0MSwgNDgsIDQxKSAxMDAlKTtcblxuICAtLWRldmljZS1hY3RpdmU6IGhzbGEoMTMxLCAzMSUsIDUyJSwgMSk7XG4gIC0tZGV2aWNlLWluYWN0aXZlOiBoc2xhKDAsIDMlLCA0MSUsIDEpO1xuICAtLWRldmljZS1pZGxlOiBoc2xhKDQ3LCA4NiUsIDQ3JSwgMSk7XG4gIC0tZGV2aWNlLW1vdGlvbjogaHNsYSgyLCA1OCUsIDQ4JSwgMSk7XG5cbiAgLS1tYXJrZXI6IGhzbGEoNDcsIDg2JSwgNDclLCAxKTtcblxuICAtLWxpbms6IHZhcigtLWh1Yik7XG5cbiAgLS1tZWRpYS1jb250cm9sczogaHNsYSgwLCAwJSwgMTAwJSwgMSk7XG4gIC0tbWVkaWEtY29udHJvbHMtYmc6IGhzbGEoMCwgMCUsIDAlLCAxKTtcbiAgLS1tZWRpYS1jb250cm9scy1iZy1saWdodDogaHNsYSgwLCAwJSwgMCUsIDAuNyk7XG4gIC0tbWVkaWEtYmFyLXByb2dyZXNzOiBoc2xhKDAsIDAlLCAxMDAlLCAwLjUpO1xuICAtLW1lZGlhLWJhci1ob3ZlcjogaHNsYSgwLCAwJSwgMTAwJSwgMC44KTtcbiAgLS1tZWRpYS1iYXItZGV0ZWN0aW9uOiBoc2xhKDI3OCwgMzAlLCA0OCUsIDEpO1xuICAtLW1lZGlhLWJhci1kZXRlY3Rpb24taGlnaGxpZ2h0OiBoc2xhKDQ3LCA4NiUsIDQ3JSwgMSk7XG5cbiAgLy8gR0FNRTJSRUVMXG4gIC5nYW1lMnJlZWwge1xuICAgIC0taHViOiBoc2woNDkgMTAwJSA1MCUpO1xuICAgIC0taHViLWhzbDogNDkgMTAwJSA1MCU7XG4gICAgLS1odWItZGFya2VyOiBoc2woNDksIDEwMCUsIDQwJSk7XG4gICAgLS1odWItZGFya2VyLWhzbDogNDksIDEwMCUsIDQwJTtcbiAgICAtLW9zczogaHNsKDIsIDQ4JSwgMzklKTtcbiAgICAtLW9zcy1oc2w6IDIsIDQ4JSwgMzklO1xuICAgIC0tb3NzLWRhcmtlcjogaHNsKDIsIDUyJSwgMjUlKTtcbiAgICAtLW9zcy1kYXJrZXItaHNsOiAyLCA1MiUsIDI1JTtcblxuICAgIC0tdXBwZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG4gICAgLS11cHBlci1ncmFkaWVudC1tb2JpbGU6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG4gIH1cblxuICAud2RjIHtcbiAgICAtLWh1YjogaHNsKDAgMCUgNTAlKTtcbiAgICAtLWh1Yi1oc2w6IDAgMCUgNTAlO1xuICAgIC0taHViLWRhcmtlcjogaHNsKDAsIDAlLCAwJSk7XG4gICAgLS1odWItZGFya2VyLWhzbDogMCwgMCUsIDAlO1xuICAgIC0tb3NzOiBoc2woMiwgNDglLCAzOSUpO1xuICAgIC0tb3NzLWhzbDogMiwgNDglLCAzOSU7XG4gICAgLS1vc3MtZGFya2VyOiBoc2woMiwgNTIlLCAyNSUpO1xuICAgIC0tb3NzLWRhcmtlci1oc2w6IDIsIDUyJSwgMjUlO1xuXG4gICAgLS11cHBlci1ncmFkaWVudDogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCB2YXIoLS1odWItZGFya2VyKSAxMDAlKTtcbiAgICAtLXVwcGVyLWdyYWRpZW50LW1vYmlsZTogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCB2YXIoLS1odWItZGFya2VyKSAxMDAlKTtcbiAgfVxuXG5cblxuICAvLyAtLS0tLS0tLS0tIFVJIC0tLS0tLS0tLS0gLy9cblxuICAtLXJhZGl1czogNHB4O1xuXG4gIC0tbWFpbi1jb250ZW50LWd1dHRlcjogMjRweDsgLy8gbWFyZ2lucyBiZXR3ZWVuIG1haW4gY29udGVudCBhbmQgc2lkZWJhci92aWV3cG9ydFxuICBAaW5jbHVkZSBicmVhayh0KSB7XG4gICAgLS1tYWluLWNvbnRlbnQtZ3V0dGVyOiAzNnB4O1xuICB9XG4gIEBpbmNsdWRlIGJyZWFrKHcpIHtcbiAgICAtLW1haW4tY29udGVudC1ndXR0ZXI6IDQ4cHg7XG4gIH1cblxuICAtLWdyaWQtY29sdW1uczogMWZyO1xuXG59XG5cbi8vID09PT09PT09PT0gREFSSyBUSEVNRSA9PT09PT09PT09IC8vXG5cbmJvZHkuZGFyay10aGVtZSB7XG4gIC0tdGV4dDogaHNsKDAsIDAlLCA5MCUpO1xuICAtLXRleHQtaHNsOiAwLCAwJSwgOTAlO1xuICAtLXRleHQtbXV0ZWQ6IGhzbCgwLCAwJSwgNzAlKTtcbiAgLS10ZXh0LW11dGVkLWhzbDogMCwgMCUsIDcwJTtcbiAgLS10ZXh0LWxpZ2h0OiBoc2woMCwgMCUsIDU1JSk7XG4gIC0tdGV4dC1saWdodC1oc2w6IDAsIDAlLCA1NSU7XG4gIC0tdGV4dC1kYXJrZXI6IGhzbCgwLCAwJSwgMTAwJSk7XG5cbiAgLS1jYXJkOiBoc2woMCwgMCUsIDE4JSk7XG4gIC0tY2FyZC1oc2w6IDAsIDAlLCAxOCU7XG4gIC0tY2FyZC1tdXRlZDogaHNsKDAsIDAlLCAxNSUpO1xuICAtLWNhcmQtbXV0ZWQtaHNsOiAwLCAwJSwgMTUlO1xuICAtLWNhcmQtdHJhbnNwYXJlbnQ6IGhzbGEoMCwgMCUsIDE4JSwgMC45MSk7XG5cbiAgLS1iZzogaHNsKDAsIDAlLCAxMCUpO1xuICAtLWJnLWhzbDogMCwgMCUsIDEwJTtcbiAgLS1iZy1tdXRlZDogaHNsKDAsIDAlLCAyMCUpO1xuICAtLWJnLW11dGVkLWhzbDogMCwgMCUsIDIwJTtcbiAgLS1iZy13aGl0ZTogaHNsKDAsIDAlLCAxNSUpO1xuICAtLWJnLXdoaXRlLWhzbDogMCwgMCUsIDE1JTtcbiAgLS1iZy1hY3RpdmU6IGhzbGEoMCwgMCUsIDEwMCUsIDAuMSk7XG5cbiAgLS1saW5rOiBoc2woMCwgMCUsIDEwMCUpO1xufVxuXG4vLyBUaGVtZSB0cmFuc2l0aW9uIGZvciBzbW9vdGggZGFyayBtb2RlIHN3aXRjaGluZ1xuYm9keSwgLnNpZGViYXItcGFuZWwsIC5ibG9jaywgLmNhcmQsIG5hdiwgaGVhZGVyLCAubWF0LWNhcmQsIC5tYXQtZGlhbG9nLWNvbnRhaW5lciB7XG4gIHRyYW5zaXRpb246IGJhY2tncm91bmQtY29sb3IgMC4zcyBlYXNlLCBjb2xvciAwLjNzIGVhc2UsIGJvcmRlci1jb2xvciAwLjNzIGVhc2U7XG59XG5cblxuLy8gPT09PT09PT09PSBQTEFDRUhPTERFUlMgPT09PT09PT09PSAvL1xuLypcbiAgVXNhZ2U6XG4gIEBleHRlbmQgJWJveC1zaGFkb3c7XG4qL1xuXG4lY2FyZC1oZWFkZXItc2hhZG93IHtcbiAgYm94LXNoYWRvdzogMCAxcHggMXB4IHJnYmEoMCwgMCwgMCwgMC4wNyk7XG59XG5cbiVjYXJkLWZvb3Rlci1zaGFkb3cge1xuICBib3gtc2hhZG93OiAwIC0xcHggMXB4IHJnYmEoMCwgMCwgMCwgMC4wNyk7XG59XG5cbiVib3gtc2hhZG93IHtcbiAgYm94LXNoYWRvdzogMHB4IDRweCA0cHggcmdiYSgwLCAwLCAwLCAwLjAzKTtcbn1cblxuJWJveC1zaGFkb3ctYmlnZ2VyIHtcbiAgYm94LXNoYWRvdzogMHB4IDRweCAzNHB4IHJnYmEoMCwgMCwgMCwgMC4wNCksIDBweCAzcHggNHB4IHJnYmEoMCwgMCwgMCwgMC4xKTtcbn1cblxuJW1vZGFsLXNoYWRvdyB7XG4gIGJveC1zaGFkb3c6IDBweCA0cHggMzRweCByZ2JhKDAsIDAsIDAsIDAuMjQpLCAwcHggM3B4IDRweCByZ2JhKDAsIDAsIDAsIDAuMik7XG59XG5cbiV0Zngge1xuICB0cmFuc2l0aW9uOiBhbGwgMC4xcztcbn1cblxuJXRleHQtZWxsaXBzaXMge1xuICBvdmVyZmxvdzogaGlkZGVuO1xuICB0ZXh0LW92ZXJmbG93OiBlbGxpcHNpcztcbiAgd2hpdGUtc3BhY2U6IG5vd3JhcDtcbn1cblxuLy8gTWl4aW4gZm9yIGNvbW1vbiBmbGV4IHN0eWxlc1xuQG1peGluIGZsZXgtc3BhY2Uge1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWJldHdlZW47XG59XG5cbkBtaXhpbiBmbGV4LWNlbnRlciB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGp1c3RpZnktY29udGVudDogY2VudGVyO1xufVxuXG4vLyBNaXhpbiBmb3IgYnV0dG9uIHN0eWxlc1xuQG1peGluIGJ1dHRvbi1zdHlsZXMoJGJnLWNvbG9yLCAkYm9yZGVyLWNvbG9yKSB7XG4gIHBhZGRpbmc6IHNpemUoMC4yNSkgc2l6ZSgxKTtcbiAgYm94LXNpemluZzogYm9yZGVyLWJveDtcbiAgYmFja2dyb3VuZC1jb2xvcjogJGJnLWNvbG9yO1xuICBjb2xvcjogdmFyKC0tY2FyZCk7XG4gIGJvcmRlci1yYWRpdXM6IHZhcigtLXJhZGl1cyk7XG4gIGJvcmRlci1ib3R0b206IDJweCBzb2xpZCAkYm9yZGVyLWNvbG9yO1xuICB0cmFuc2l0aW9uOiBiYWNrZ3JvdW5kLWNvbG9yIDAuM3M7XG4gIGN1cnNvcjogcG9pbnRlcjtcbn1cblxuLy8gTWl4aW4gZm9yIGljb24gc3R5bGVzXG5AbWl4aW4gaWNvbi1zdHlsZXMge1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgaGVpZ2h0OiBzaXplKDEpO1xuICB3aWR0aDogc2l6ZSgxKTtcbn1cblxuLy8gTWl4aW4gZm9yIGhvdmVyIHN0eWxlc1xuQG1peGluIGhvdmVyLXN0eWxlcygkYmctY29sb3IpIHtcbiAgJjpob3ZlciB7XG4gICAgYm9yZGVyOiAwO1xuICAgIGJhY2tncm91bmQtY29sb3I6ICRiZy1jb2xvcjtcbiAgfVxufVxuXG5AbWl4aW4gZWRpdC1idXR0b257XG4gIGNvbG9yOiB2YXIoLS1odWIpO1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgU3ZnSWNvbntcbiAgICBjdXJzb3I6IHBvaW50ZXI7XG4gICAgaGVpZ2h0OiBzaXplKDEuMjUpO1xuICAgIHdpZHRoOiBzaXplKDEuMjUpO1xuICAgICY6aG92ZXIsICYuLS1hY3RpdmV7XG4gICAgICBjb2xvcjogdmFyKC0taHViLWRhcmtlcik7XG4gICAgfVxuICB9XG59XG4iLCIvKlxuICBPdmVycmlkZSBTQVNTJyBoYW5kbGluZyBvZiBIU0woYSkgY29sb3IgZnVuY3Rpb25zLCBkb24ndCB0b3VjaCBpdCBhbmQgbGV0IENTUyBoYW5kbGUgaXQgaXRzZWxmLlxuICBUaGlzIHdpbGwgZW5hYmxlIHRoZSB0cmljayB3aXRoIHZhcmlhYmxlIGFscGhhIGNoYW5uZWxzIGZvciBDU1MgY29sb3IgdmFyaWFibGVzIChzZWUgYmVsb3cpLlxuKi9cbi8qXG4gIEZ1bmN0aW9uIGZvciBkZWZpbmluZyAobm90IG9ubHkpIHZlcnRpY2FsIHJoeXRobSBieSBtdWx0aXBsaWVzIG9mIDEycHhcbiAgICBFeGFtcGxlczpcbiAgICB3aWR0aDogc2l6ZSgyKTsgKGVxdWFscyB0byBcIndpZHRoOiAyNHB4O1wiKVxuICAgIGxpbmUtaGVpZ2h0OiBzaXplKDMpOyAoZXF1YWxzIHRvIFwibGluZS1oZWlnaHQ6IDM2cHg7XCIpXG4qL1xuLypcbiAgUmVzcG9uc2l2aXR5IG1peGluIGZvciBjdXN0b20gbWluLXdpZHRoIHN0eWxlc1xuICAgIEV4YW1wbGVzOlxuICAgIEBpbmNsdWRlIGJyZWFrLWZyb20oNDUwcHgpIHsgLi4uIH1cbiovXG4vKlxuICBTaGFyZWQgbG9hZGluZyBzaGltbWVyLlxuICBLZWVwIHNpemUvcmFkaXVzL2JhY2tncm91bmQtY29sb3IgaW4gY29tcG9uZW50cyBzbyB0aGV5IGNhbiBvdmVycmlkZSBwZXItdXNlLlxuKi9cbjpyb290IHtcbiAgLypcbiAgICBVc2FnZTpcbiAgICAtIHJlZ3VsYXIgY29sb3JzOiBcImNvbG9yOiB2YXIoLS1odWIpO1wiXG4gICAgLSB0cmFuc3BhcmVudCBjb2xvcnM6IFwiY29sb3I6IGhzbGEodmFyKC0taHViLWhzbCksIDAuMyk7XCIgKG1pbmQgdGhlIFwiLWhzbFwiIHN1ZmZpeCBpbiB2YXJpYWJsZSlcbiAgKi9cbiAgLS1odWI6ICM4NDU2OWY7XG4gIC0taHViLWhzbDogMjc4LCAzMCUsIDQ4JTtcbiAgLS1odWItZGFya2VyOiBoc2woMjc4LCAzNCUsIDMxJSk7XG4gIC0taHViLWRhcmtlci1oc2w6IDI3OCwgMzQlLCAzMSU7XG4gIC0taHViLXRyYW5zcGFyZW50OiBoc2xhKDI3OCwgMzAlLCA0OCUsIDAuNSk7XG4gIC0tb3NzOiBoc2woMiwgNDglLCAzOSUpO1xuICAtLW9zcy1oc2w6IDIsIDQ4JSwgMzklO1xuICAtLW9zcy1kYXJrZXI6IGhzbCgyLCA1MiUsIDI1JSk7XG4gIC0tb3NzLWRhcmtlci1oc2w6IDIsIDUyJSwgMjUlO1xuICAtLWVudGVycHJpc2U6IGhzbCgxNjIsIDI0JSwgMzglKTtcbiAgLS1lbnRlcnByaXNlLWhzbDogMTYyLCAyNCUsIDM4JTtcbiAgLS1lbnRlcnByaXNlLWRhcmtlcjogaHNsKDE2MiwgMjYlLCAyNiUpO1xuICAtLWVudGVycHJpc2UtZGFya2VyLWhzbDogMTYyLCAyNiUsIDI2JTtcbiAgLS12YXVsdDogaHNsKDIyOSwgMjUlLCA0NSUpO1xuICAtLXZhdWx0LWhzbDogMjI5LCAyNSUsIDQ1JTtcbiAgLS12YXVsdC1kYXJrZXI6IGhzbCgyMzAsIDI4JSwgMzElKTtcbiAgLS12YXVsdC1kYXJrZXItaHNsOiAyMzAsIDI4JSwgMzElO1xuICAtLXNlY29uZGFyeTogaHNsKDAsIDMlLCA0MSUpO1xuICAtLXNlY29uZGFyeS1oc2w6IDAsIDMlLCA0MSU7XG4gIC0tc2Vjb25kYXJ5LWRhcmtlcjogaHNsKDAsIDMlLCA0OCUpO1xuICAtLXNlY29uZGFyeS1kYXJrZXItaHNsOiAwLCAzJSwgNDglO1xuICAtLXRleHQ6IGhzbCgwLCAzJSwgMTUlKTtcbiAgLS10ZXh0LWhzbDogMCwgMyUsIDE1JTtcbiAgLS10ZXh0LW11dGVkOiBoc2woMCwgMyUsIDQxJSk7XG4gIC0tdGV4dC1tdXRlZC1oc2w6IDAsIDMlLCA0MSU7XG4gIC0tdGV4dC1saWdodDogaHNsKDAsIDUlLCA2MyUpO1xuICAtLXRleHQtbGlnaHQtaHNsOiAwLCA1JSwgNjMlO1xuICAtLXRleHQtZGFya2VyOiBoc2woMCwgMyUsIDAlKTtcbiAgLS1jYXJkOiBoc2woMCwgMCUsIDEwMCUpO1xuICAtLWNhcmQtaHNsOiAwLCAwJSwgMTAwJTtcbiAgLS1jYXJkLW11dGVkOiBoc2woMCwgMCUsIDk4JSk7XG4gIC0tY2FyZC1tdXRlZC1oc2w6IDAsIDAlLCA5OCU7XG4gIC0tY2FyZC10cmFuc3BhcmVudDogaHNsYSgwLCAwJSwgMTAwJSwgMC45MSk7XG4gIC0taW5mbzogaHNsKDIwNSwgNzQlLCA1MyUpO1xuICAtLWluZm8taHNsOiAyMDUsIDc0JSwgNTMlO1xuICAtLWluZm8tZGFya2VyOiBoc2woMjA1LCA3MSUsIDQxJSk7XG4gIC0taW5mby1kYXJrZXItaHNsOiAyMDUsIDcxJSwgNDElO1xuICAtLXN1Y2Nlc3M6IGhzbCgxMzEsIDMxJSwgNTIlKTtcbiAgLS1zdWNjZXNzLWxpZ2h0OiBoc2woMTMxLCAxMDAlLCA5MCUpO1xuICAtLXN1Y2Nlc3MtaHNsOiAxMzEsIDMxJSwgNTIlO1xuICAtLXN1Y2Nlc3MtZGFya2VyOiBoc2woMTMwLCAzNSUsIDM5JSk7XG4gIC0tc3VjY2Vzcy1kYXJrZXItaHNsOiAxMzAsIDM1JSwgMzklO1xuICAtLXdhcm5pbmc6IGhzbCg0NywgODYlLCA0NyUpO1xuICAtLXdhcm5pbmctaHNsOiA0NywgODYlLCA0NyU7XG4gIC0tYWxlcnQ6IGhzbCgyLCA1OCUsIDQ4JSk7XG4gIC0tYWxlcnQtZGFya2VyOiBoc2woMiwgNjMlLCAzNiUpO1xuICAtLWFsZXJ0LWRhcmtlci1oc2w6IDIsIDYzJSwgMzYlO1xuICAtLWFsZXJ0LWhzbDogMiwgNTglLCA0OCU7XG4gIC0tZ29sZDogaHNsKDUxLCAxMDAlLCA0OCUpO1xuICAtLWdvbGQtZGFya2VyOiBoc2woNTEsIDEwMCUsIDM2JSk7XG4gIC0tZ29sZC1kYXJrZXItaHNsOiA1MSwgMTAwJSwgMzYlO1xuICAtLWdvbGQtaHNsOiA1MSwgMTAwJSwgNDglO1xuICAtLWJnOiBoc2woMCwgNSUsIDkzJSk7XG4gIC0tYmctaHNsOiAwLCA1JSwgOTMlO1xuICAtLWJnLW11dGVkOiBoc2woMCwgNCUsIDg5JSk7XG4gIC0tYmctbXV0ZWQtaHNsOiAwLCA0JSwgODklO1xuICAtLWJnLXdoaXRlOiBoc2woMCwgMCUsIDEwMCUpO1xuICAtLWJnLXdoaXRlLWhzbDogMCwgMCUsIDEwMCU7XG4gIC0tYmctYWN0aXZlOiBoc2xhKDAsIDAlLCAwJSwgMC4xKTtcbiAgLS11cHBlci1ncmFkaWVudDogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCAjYjI1NWI0IDU4LjMzJSwgdmFyKC0tb3NzKSAxMDAlKTtcbiAgLS11cHBlci1ncmFkaWVudC1tb2JpbGU6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgI2IyNTViNCAxMDAlKTtcbiAgLS1ib3JkZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgaHNsYSgyNzgsIDMwJSwgNDglLCAxKSAwJSwgcmdiKDI0MSwgNDgsIDQxKSAxMDAlKTtcbiAgLS1kZXZpY2UtYWN0aXZlOiBoc2xhKDEzMSwgMzElLCA1MiUsIDEpO1xuICAtLWRldmljZS1pbmFjdGl2ZTogaHNsYSgwLCAzJSwgNDElLCAxKTtcbiAgLS1kZXZpY2UtaWRsZTogaHNsYSg0NywgODYlLCA0NyUsIDEpO1xuICAtLWRldmljZS1tb3Rpb246IGhzbGEoMiwgNTglLCA0OCUsIDEpO1xuICAtLW1hcmtlcjogaHNsYSg0NywgODYlLCA0NyUsIDEpO1xuICAtLWxpbms6IHZhcigtLWh1Yik7XG4gIC0tbWVkaWEtY29udHJvbHM6IGhzbGEoMCwgMCUsIDEwMCUsIDEpO1xuICAtLW1lZGlhLWNvbnRyb2xzLWJnOiBoc2xhKDAsIDAlLCAwJSwgMSk7XG4gIC0tbWVkaWEtY29udHJvbHMtYmctbGlnaHQ6IGhzbGEoMCwgMCUsIDAlLCAwLjcpO1xuICAtLW1lZGlhLWJhci1wcm9ncmVzczogaHNsYSgwLCAwJSwgMTAwJSwgMC41KTtcbiAgLS1tZWRpYS1iYXItaG92ZXI6IGhzbGEoMCwgMCUsIDEwMCUsIDAuOCk7XG4gIC0tbWVkaWEtYmFyLWRldGVjdGlvbjogaHNsYSgyNzgsIDMwJSwgNDglLCAxKTtcbiAgLS1tZWRpYS1iYXItZGV0ZWN0aW9uLWhpZ2hsaWdodDogaHNsYSg0NywgODYlLCA0NyUsIDEpO1xuICAtLXJhZGl1czogNHB4O1xuICAtLW1haW4tY29udGVudC1ndXR0ZXI6IDI0cHg7XG4gIC0tZ3JpZC1jb2x1bW5zOiAxZnI7XG59XG46cm9vdCAuZ2FtZTJyZWVsIHtcbiAgLS1odWI6IGhzbCg0OSAxMDAlIDUwJSk7XG4gIC0taHViLWhzbDogNDkgMTAwJSA1MCU7XG4gIC0taHViLWRhcmtlcjogaHNsKDQ5LCAxMDAlLCA0MCUpO1xuICAtLWh1Yi1kYXJrZXItaHNsOiA0OSwgMTAwJSwgNDAlO1xuICAtLW9zczogaHNsKDIsIDQ4JSwgMzklKTtcbiAgLS1vc3MtaHNsOiAyLCA0OCUsIDM5JTtcbiAgLS1vc3MtZGFya2VyOiBoc2woMiwgNTIlLCAyNSUpO1xuICAtLW9zcy1kYXJrZXItaHNsOiAyLCA1MiUsIDI1JTtcbiAgLS11cHBlci1ncmFkaWVudDogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCB2YXIoLS1odWItZGFya2VyKSAxMDAlKTtcbiAgLS11cHBlci1ncmFkaWVudC1tb2JpbGU6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG59XG46cm9vdCAud2RjIHtcbiAgLS1odWI6IGhzbCgwIDAlIDUwJSk7XG4gIC0taHViLWhzbDogMCAwJSA1MCU7XG4gIC0taHViLWRhcmtlcjogaHNsKDAsIDAlLCAwJSk7XG4gIC0taHViLWRhcmtlci1oc2w6IDAsIDAlLCAwJTtcbiAgLS1vc3M6IGhzbCgyLCA0OCUsIDM5JSk7XG4gIC0tb3NzLWhzbDogMiwgNDglLCAzOSU7XG4gIC0tb3NzLWRhcmtlcjogaHNsKDIsIDUyJSwgMjUlKTtcbiAgLS1vc3MtZGFya2VyLWhzbDogMiwgNTIlLCAyNSU7XG4gIC0tdXBwZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG4gIC0tdXBwZXItZ3JhZGllbnQtbW9iaWxlOiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsIHZhcigtLWh1Yi1kYXJrZXIpIDEwMCUpO1xufVxuQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiA3NjlweCkge1xuICA6cm9vdCB7XG4gICAgLS1tYWluLWNvbnRlbnQtZ3V0dGVyOiAzNnB4O1xuICB9XG59XG5AbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6IDEyMTZweCkge1xuICA6cm9vdCB7XG4gICAgLS1tYWluLWNvbnRlbnQtZ3V0dGVyOiA0OHB4O1xuICB9XG59XG5cbmJvZHkuZGFyay10aGVtZSB7XG4gIC0tdGV4dDogaHNsKDAsIDAlLCA5MCUpO1xuICAtLXRleHQtaHNsOiAwLCAwJSwgOTAlO1xuICAtLXRleHQtbXV0ZWQ6IGhzbCgwLCAwJSwgNzAlKTtcbiAgLS10ZXh0LW11dGVkLWhzbDogMCwgMCUsIDcwJTtcbiAgLS10ZXh0LWxpZ2h0OiBoc2woMCwgMCUsIDU1JSk7XG4gIC0tdGV4dC1saWdodC1oc2w6IDAsIDAlLCA1NSU7XG4gIC0tdGV4dC1kYXJrZXI6IGhzbCgwLCAwJSwgMTAwJSk7XG4gIC0tY2FyZDogaHNsKDAsIDAlLCAxOCUpO1xuICAtLWNhcmQtaHNsOiAwLCAwJSwgMTglO1xuICAtLWNhcmQtbXV0ZWQ6IGhzbCgwLCAwJSwgMTUlKTtcbiAgLS1jYXJkLW11dGVkLWhzbDogMCwgMCUsIDE1JTtcbiAgLS1jYXJkLXRyYW5zcGFyZW50OiBoc2xhKDAsIDAlLCAxOCUsIDAuOTEpO1xuICAtLWJnOiBoc2woMCwgMCUsIDEwJSk7XG4gIC0tYmctaHNsOiAwLCAwJSwgMTAlO1xuICAtLWJnLW11dGVkOiBoc2woMCwgMCUsIDIwJSk7XG4gIC0tYmctbXV0ZWQtaHNsOiAwLCAwJSwgMjAlO1xuICAtLWJnLXdoaXRlOiBoc2woMCwgMCUsIDE1JSk7XG4gIC0tYmctd2hpdGUtaHNsOiAwLCAwJSwgMTUlO1xuICAtLWJnLWFjdGl2ZTogaHNsYSgwLCAwJSwgMTAwJSwgMC4xKTtcbiAgLS1saW5rOiBoc2woMCwgMCUsIDEwMCUpO1xufVxuXG5ib2R5LCAuc2lkZWJhci1wYW5lbCwgLmJsb2NrLCAuY2FyZCwgbmF2LCBoZWFkZXIsIC5tYXQtY2FyZCwgLm1hdC1kaWFsb2ctY29udGFpbmVyIHtcbiAgdHJhbnNpdGlvbjogYmFja2dyb3VuZC1jb2xvciAwLjNzIGVhc2UsIGNvbG9yIDAuM3MgZWFzZSwgYm9yZGVyLWNvbG9yIDAuM3MgZWFzZTtcbn1cblxuLypcbiAgVXNhZ2U6XG4gIEBleHRlbmQgJWJveC1zaGFkb3c7XG4qL1xuLm5vdGlmaWNhdGlvbnMgLnRhYmxlIC5ub3RpZmljYXRpb24tbGluZSB7XG4gIGJveC1zaGFkb3c6IDBweCA0cHggMzRweCByZ2JhKDAsIDAsIDAsIDAuMDQpLCAwcHggM3B4IDRweCByZ2JhKDAsIDAsIDAsIDAuMSk7XG59XG5cbi5tb2RhbCB7XG4gIG1heC13aWR0aDogMTIwMHB4O1xufVxuLm1vZGFsIHAge1xuICBmb250LXNpemU6IDE1cHg7XG4gIGNvbG9yOiB2YXIoLS10ZXh0LW11dGVkKTtcbn1cblxuLm5vdGlmaWNhdGlvbnMgQnJlYWRjcnVtYiB7XG4gIGRpc3BsYXk6IGJsb2NrO1xufVxuLm5vdGlmaWNhdGlvbnMgSW5mb0JveCB7XG4gIG1hcmdpbi1ib3R0b206IDI0cHg7XG4gIGRpc3BsYXk6IGdyaWQ7XG59XG4ubm90aWZpY2F0aW9ucyBQbGFjZWhvbGRlciB7XG4gIG1hcmdpbjogMCAyMHB4O1xufVxuLm5vdGlmaWNhdGlvbnMgLmNhbWVyYS1waWNrZXIgdWwge1xuICBtYXgtaGVpZ2h0OiAzMDBweDtcbiAgb3ZlcmZsb3cteTogYXV0bztcbn1cbi5ub3RpZmljYXRpb25zIC50YWJsZSAuaGVhZGluZyB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGZsZXg6IDE7XG4gIGdhcDogMTJweDtcbn1cbi5ub3RpZmljYXRpb25zIC50YWJsZSAuZW5kIHtcbiAgZGlzcGxheTogZmxleDtcbiAganVzdGlmeS1jb250ZW50OiBmbGV4LWVuZDtcbn1cbi5ub3RpZmljYXRpb25zIC50YWJsZSAudG9nZ2xlIHtcbiAgZmxleDogMCAwIDMycHg7XG4gIGRpc3BsYXk6IGZsZXg7XG59XG4ubm90aWZpY2F0aW9ucyAudGFibGUgLmxvZ28ge1xuICBmbGV4OiAwIDAgMjBweDtcbiAgbWFyZ2luOiAwIDEycHggMCAyNHB4O1xuICBkaXNwbGF5OiBmbGV4O1xuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbn1cbi5ub3RpZmljYXRpb25zIC50YWJsZSAuYWxlcnQge1xuICBmbGV4OiAxIDEgYXV0bztcbiAgbWluLXdpZHRoOiAzNnB4O1xuICBvdmVyZmxvdzogaGlkZGVuO1xuICB0ZXh0LW92ZXJmbG93OiBlbGxpcHNpcztcbiAgd2hpdGUtc3BhY2U6IG5vd3JhcDtcbn1cbkBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogMTAyNHB4KSB7XG4gIC5ub3RpZmljYXRpb25zIC50YWJsZSAuYWxlcnQge1xuICAgIGZsZXg6IDAgMSAyMjBweDtcbiAgfVxufVxuLm5vdGlmaWNhdGlvbnMgLnRhYmxlIC5kZXNjIHtcbiAgZGlzcGxheTogbm9uZTtcbn1cbkBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogMTAyNHB4KSB7XG4gIC5ub3RpZmljYXRpb25zIC50YWJsZSAuZGVzYyB7XG4gICAgZmxleDogMSAxIDA7XG4gICAgbWluLXdpZHRoOiAwO1xuICAgIGRpc3BsYXk6IGJsb2NrO1xuICAgIGNvbG9yOiB2YXIoLS10ZXh0LWxpZ2h0KTtcbiAgICBmb250LXdlaWdodDogbm9ybWFsO1xuICB9XG4gIC5ub3RpZmljYXRpb25zIC50YWJsZSAuZGVzYy5vcGVuZWQge1xuICAgIGNvbG9yOiB2YXIoLS10ZXh0LW11dGVkKTtcbiAgfVxufVxuLm5vdGlmaWNhdGlvbnMgLnRhYmxlIC5jb250cm9scyB7XG4gIGRpc3BsYXk6IGZsZXg7XG59XG5AbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6IDEwMjRweCkge1xuICAubm90aWZpY2F0aW9ucyAudGFibGUgLmNvbnRyb2xzIHtcbiAgICB0ZXh0LWFsaWduOiByaWdodDtcbiAgICBmbGV4OiAwIDAgMTgwcHg7XG4gICAganVzdGlmeS1jb250ZW50OiBmbGV4LWVuZDtcbiAgfVxufVxuLm5vdGlmaWNhdGlvbnMgLnRhYmxlIC5ub3RpZmljYXRpb24tbGluZSB7XG4gIGJhY2tncm91bmQ6IHZhcigtLWNhcmQtbXV0ZWQpO1xuICBib3JkZXItcmFkaXVzOiB2YXIoLS1yYWRpdXMpO1xuICBtYXJnaW46IDEycHggMCAwO1xuICBmb250LXdlaWdodDogNTAwO1xuICBmb250LXNpemU6IDEzcHg7XG4gIGNvbG9yOiB2YXIoLS10ZXh0KTtcbiAgLypcbiAgdmlkZW8ge1xuICAgIG91dGxpbmU6IDA7XG4gIH1cblxuICAuY2FtZXJhLXBpY2tlci13cmFwcGVyIHtcbiAgICBtYXJnaW46IDAgMCAyMHB4IDA7XG4gIH1cbiAgKi9cbn1cbkBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogMTAyNHB4KSB7XG4gIC5ub3RpZmljYXRpb25zIC50YWJsZSAubm90aWZpY2F0aW9uLWxpbmUge1xuICAgIGZvbnQtc2l6ZTogMTVweDtcbiAgfVxufVxuLm5vdGlmaWNhdGlvbnMgLnRhYmxlIC5ub3RpZmljYXRpb24tbGluZSAuaGVhZGVyIHtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgcGFkZGluZzogMTJweCAyNHB4O1xuICBnYXA6IDEycHg7XG4gIGxpbmUtaGVpZ2h0OiAzNnB4O1xuICBtaW4td2lkdGg6IDA7XG59XG4ubm90aWZpY2F0aW9ucyAudGFibGUgLm5vdGlmaWNhdGlvbi1saW5lIC5oZWFkZXIgLmFsZXJ0IHtcbiAgd2lkdGg6IDA7XG59XG4ubm90aWZpY2F0aW9ucyAudGFibGUgLm5vdGlmaWNhdGlvbi1saW5lIC5hY3Rpb25zIC5vcGVuLWl0ZW0ge1xuICBjdXJzb3I6IHBvaW50ZXI7XG4gIHBhZGRpbmc6IDAgMTJweDtcbiAgbWFyZ2luLXJpZ2h0OiAtMTJweDtcbiAgdGV4dC1hbGlnbjogY2VudGVyO1xufVxuLm5vdGlmaWNhdGlvbnMgLnRhYmxlIC5ub3RpZmljYXRpb24tbGluZSAucHJldmlldyB7XG4gIGJvcmRlci1yYWRpdXM6IDRweDtcbiAgbWF4LXdpZHRoOiAxNTBweDtcbiAgd2lkdGg6IDEwMCU7XG59XG4ubm90aWZpY2F0aW9ucyAudGFibGUgLm5vdGlmaWNhdGlvbi1saW5lIC5kYXRlIHtcbiAgY29sb3I6IHZhcigtLXRleHQtbXV0ZWQpO1xufVxuLm5vdGlmaWNhdGlvbnMgLnRhYmxlIC5ub3RpZmljYXRpb24tbGluZSAudGl0bGUge1xuICBjb2xvcjogdmFyKC0tdGV4dC1tdXRlZCk7XG59XG4ubm90aWZpY2F0aW9ucyAudGFibGUgLm5vdGlmaWNhdGlvbi1saW5lIC50aXRsZSAubm90ZXMge1xuICBjb2xvcjogdmFyKC0tdGV4dC1saWdodCk7XG59XG4ubm90aWZpY2F0aW9ucyAudGFibGUgLm5vdGlmaWNhdGlvbi1saW5lIC5ib2R5IC5jb250YWluZXIge1xuICBib3JkZXItdG9wOiAxcHggc29saWQgdmFyKC0tYmctbXV0ZWQpO1xuICBkaXNwbGF5OiBmbGV4O1xuICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICBwYWRkaW5nOiAwIDI0cHggMjRweDtcbn1cbkBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogMTAyNHB4KSB7XG4gIC5ub3RpZmljYXRpb25zIC50YWJsZSAubm90aWZpY2F0aW9uLWxpbmUgLmJvZHkgLmNvbnRhaW5lciB7XG4gICAgZmxleC1kaXJlY3Rpb246IHJvdztcbiAgfVxufVxuLm5vdGlmaWNhdGlvbnMgLnRhYmxlIC5ub3RpZmljYXRpb24tbGluZSAuYm9keSAuY29udGFpbmVyIGgyIHtcbiAgZm9udC1zaXplOiAxN3B4O1xuICBsaW5lLWhlaWdodDogMjRweDtcbiAgbWFyZ2luOiAyNHB4IDAgMTJweDtcbn1cbi5ub3RpZmljYXRpb25zIC50YWJsZSAubm90aWZpY2F0aW9uLWxpbmUgLmJvZHkgLmNvbnRhaW5lciAubGVmdCB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGZsZXg6IDAuNTtcbiAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgYm94LXNpemluZzogYm9yZGVyLWJveDtcbiAgYm9yZGVyLXJhZGl1czogNHB4O1xufVxuLm5vdGlmaWNhdGlvbnMgLnRhYmxlIC5ub3RpZmljYXRpb24tbGluZSAuYm9keSAuY29udGFpbmVyIC5sZWZ0IHZpZGVvIHtcbiAgd2lkdGg6IDEwMCU7XG4gIGJvcmRlci10b3AtbGVmdC1yYWRpdXM6IDRweDtcbiAgYm9yZGVyLXRvcC1yaWdodC1yYWRpdXM6IDRweDtcbn1cbi5ub3RpZmljYXRpb25zIC50YWJsZSAubm90aWZpY2F0aW9uLWxpbmUgLmJvZHkgLmNvbnRhaW5lciAubGVmdCAucm93IHtcbiAgZGlzcGxheTogZmxleDtcbiAgZmxleDogMTtcbiAgcGFkZGluZzogMTVweCAyMHB4O1xuICBmb250LXNpemU6IDE1cHg7XG4gIGNvbG9yOiB2YXIoLS10ZXh0KTtcbiAgYm9yZGVyLXRvcDogMXB4IHNvbGlkIHZhcigtLWJnLW11dGVkKTtcbn1cbi5ub3RpZmljYXRpb25zIC50YWJsZSAubm90aWZpY2F0aW9uLWxpbmUgLmJvZHkgLmNvbnRhaW5lciAubGVmdCAucm93ID4gZGl2IHtcbiAgZGlzcGxheTogZmxleDtcbiAgZmxleDogMC41O1xufVxuLm5vdGlmaWNhdGlvbnMgLnRhYmxlIC5ub3RpZmljYXRpb24tbGluZSAuYm9keSAuY29udGFpbmVyIC5sZWZ0IC5yb3cgLnRpdGxlIHtcbiAgY29sb3I6IHZhcigtLXRleHQtbXV0ZWQpO1xufVxuLm5vdGlmaWNhdGlvbnMgLnRhYmxlIC5ub3RpZmljYXRpb24tbGluZSAuYm9keSAuY29udGFpbmVyIC5yaWdodCB7XG4gIGZsZXg6IDAuNTtcbn1cbkBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogMTAyNHB4KSB7XG4gIC5ub3RpZmljYXRpb25zIC50YWJsZSAubm90aWZpY2F0aW9uLWxpbmUgLmJvZHkgLmNvbnRhaW5lciAucmlnaHQge1xuICAgIHBhZGRpbmc6IDAgMCAwIDM2cHg7XG4gIH1cbn1cbi5ub3RpZmljYXRpb25zIC50YWJsZSAubm90aWZpY2F0aW9uLWxpbmUgLmJvZHkgLmNvbnRhaW5lciAucmlnaHQgZGl2LmJveCB7XG4gIGJhY2tncm91bmQ6ICNmZmY7XG4gIGJvcmRlcjogMXB4IHNvbGlkIHZhcigtLWJnLW11dGVkKTtcbiAgY29sb3I6IHZhcigtLXRleHQtbXV0ZWQpO1xuICBib3gtc2l6aW5nOiBib3JkZXItYm94O1xuICBmb250LXNpemU6IDE1cHg7XG4gIGJvcmRlci1yYWRpdXM6IDRweDtcbn1cbi5ub3RpZmljYXRpb25zIC50YWJsZSAubm90aWZpY2F0aW9uLWxpbmUgLmJvZHkgLmNvbnRhaW5lciAucmlnaHQgZGl2LmJveCAuZGVzY3JpcHRpb24sIC5ub3RpZmljYXRpb25zIC50YWJsZSAubm90aWZpY2F0aW9uLWxpbmUgLmJvZHkgLmNvbnRhaW5lciAucmlnaHQgZGl2LmJveCAucm93IHtcbiAgcGFkZGluZzogMTVweCAyMHB4O1xufVxuLm5vdGlmaWNhdGlvbnMgLnRhYmxlIC5ub3RpZmljYXRpb24tbGluZSAuYm9keSAuY29udGFpbmVyIC5yaWdodCBkaXYuYm94IC5yb3cge1xuICBkaXNwbGF5OiBmbGV4O1xuICBmbGV4OiAxO1xuICBjb2xvcjogdmFyKC0tdGV4dCk7XG4gIGJvcmRlci10b3A6IDFweCBzb2xpZCB2YXIoLS1iZy1tdXRlZCk7XG59XG4ubm90aWZpY2F0aW9ucyAudGFibGUgLm5vdGlmaWNhdGlvbi1saW5lIC5ib2R5IC5jb250YWluZXIgLnJpZ2h0IGRpdi5ib3ggLnJvdyA+IGRpdiB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGZsZXg6IDAuNTtcbn1cbi5ub3RpZmljYXRpb25zIC50YWJsZSAubm90aWZpY2F0aW9uLWxpbmUgLmJvZHkgLmNvbnRhaW5lciAucmlnaHQgZGl2LmJveCAucm93IC50aXRsZSB7XG4gIGNvbG9yOiB2YXIoLS10ZXh0LW11dGVkKTtcbn1cbi5ub3RpZmljYXRpb25zIC50YWJsZSAubm90aWZpY2F0aW9uLWxpbmUgLmR1cmF0aW9uIHtcbiAgYmFja2dyb3VuZDogdmFyKC0tY2FyZCk7XG4gIGJvcmRlcjogMXB4IHNvbGlkIHZhcigtLWJnLW11dGVkKTtcbiAgYm94LXNpemluZzogYm9yZGVyLWJveDtcbiAgYm9yZGVyLXJhZGl1czogdmFyKC0tcmFkaXVzKTtcbiAgcGFkZGluZzogMTJweCAyNHB4O1xufVxuLm5vdGlmaWNhdGlvbnMgLnRhYmxlIC5ub3RpZmljYXRpb24tbGluZSAuZHVyYXRpb24gcCB7XG4gIGZvbnQtc2l6ZTogMTNweDtcbiAgZm9udC13ZWlnaHQ6IDQwMDtcbiAgY29sb3I6IHZhcigtLXRleHQtbXV0ZWQpO1xuICBtYXJnaW46IDAgMCAyNHB4O1xufVxuLm5vdGlmaWNhdGlvbnMgLnRhYmxlIC5ub3RpZmljYXRpb24tbGluZSAuZHVyYXRpb24gLm5neC1zbGlkZXIgLm5neC1zbGlkZXItcG9pbnRlciB7XG4gIGJhY2tncm91bmQtY29sb3I6IHZhcigtLWh1Yik7XG4gIG91dGxpbmU6IG5vbmU7XG4gIHdpZHRoOiAxMHB4O1xuICBoZWlnaHQ6IDEwcHg7XG4gIHRvcDogLTNweDtcbn1cbi5ub3RpZmljYXRpb25zIC50YWJsZSAubm90aWZpY2F0aW9uLWxpbmUgLmR1cmF0aW9uIC5uZ3gtc2xpZGVyIC5uZ3gtc2xpZGVyLXNlbGVjdGlvbiB7XG4gIGJhY2tncm91bmQ6IHZhcigtLWh1Yik7XG59XG4ubm90aWZpY2F0aW9ucyAudGFibGUgLm5vdGlmaWNhdGlvbi1saW5lIC5kdXJhdGlvbiAubmd4LXNsaWRlciAubmd4LXNsaWRlci1idWJibGUge1xuICBjdXJzb3I6IGRlZmF1bHQ7XG4gIGJvdHRvbTogMTZweDtcbiAgcGFkZGluZzogMXB4IDNweCA3cHggM3B4O1xuICBmb250LXNpemU6IDEzcHg7XG59XG4ubm90aWZpY2F0aW9ucyAudGFibGUgLm5vdGlmaWNhdGlvbi1saW5lIC5kdXJhdGlvbiAubmd4LXNsaWRlciAubmd4LXNsaWRlci10aWNrIHtcbiAgdGV4dC1hbGlnbjogY2VudGVyO1xuICBjdXJzb3I6IHBvaW50ZXI7XG4gIHdpZHRoOiAxMHB4O1xuICBoZWlnaHQ6IDEwcHg7XG4gIGJhY2tncm91bmQ6IHRyYW5zcGFyZW50O1xuICBib3JkZXItcmFkaXVzOiA1MCU7XG4gIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgdG9wOiAwO1xuICBsZWZ0OiAwO1xuICBtYXJnaW4tbGVmdDogMTFweDtcbn1cbi5ub3RpZmljYXRpb25zIC50YWJsZSAubm90aWZpY2F0aW9uLWxpbmUgLmR1cmF0aW9uIC5uZ3gtc2xpZGVyIC5uZ3gtc2xpZGVyLXRpY2submd4LXNsaWRlci1zZWxlY3RlZCB7XG4gIGJhY2tncm91bmQ6IHRyYW5zcGFyZW50O1xufVxuLm5vdGlmaWNhdGlvbnMgLnRhYmxlIC5ub3RpZmljYXRpb24tbGluZSAuZHVyYXRpb24gLm5neC1zbGlkZXIgLm5neC1zbGlkZXItcG9pbnRlci5uZ3gtc2xpZGVyLWFjdGl2ZTphZnRlciB7XG4gIGJhY2tncm91bmQtY29sb3I6ICNmZmY7XG4gIG91dGxpbmU6IG5vbmU7XG59XG4ubm90aWZpY2F0aW9ucyAudGFibGUgLm5vdGlmaWNhdGlvbi1saW5lIC5kdXJhdGlvbiAubmd4LXNsaWRlciAubmd4LXNsaWRlci1wb2ludGVyOmFmdGVyIHtcbiAgZGlzcGxheTogbm9uZTtcbn1cbi5ub3RpZmljYXRpb25zIC50YWJsZSAubm90aWZpY2F0aW9uLWxpbmUgLmFjdGlvbnMtYmFyIHtcbiAgZGlzcGxheTogZmxleDtcbiAgYmFja2dyb3VuZDogdmFyKC0tY2FyZCk7XG4gIHBhZGRpbmc6IDEycHggMTJweDtcbiAgbGluZS1oZWlnaHQ6IDM2cHg7XG4gIGJvcmRlci10b3A6IDFweCBzb2xpZCByZ2JhKDAsIDAsIDAsIDAuMDcpO1xuICBib3JkZXItYm90dG9tLWxlZnQtcmFkaXVzOiA0cHg7XG4gIGJvcmRlci1ib3R0b20tcmlnaHQtcmFkaXVzOiA0cHg7XG59XG4ubm90aWZpY2F0aW9ucyAudGFibGUgLm5vdGlmaWNhdGlvbi1saW5lIC5hY3Rpb25zLWJhciAubGVmdCB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGZsZXg6IGF1dG87XG59XG4ubm90aWZpY2F0aW9ucyAudGFibGUgLm5vdGlmaWNhdGlvbi1saW5lIC5hY3Rpb25zLWJhciAubGVmdCBCbG9ja0J1dHRvbiB7XG4gIHBhZGRpbmc6IDAgMTBweCAwIDA7XG59XG4ubm90aWZpY2F0aW9ucyAudGFibGUgLm5vdGlmaWNhdGlvbi1saW5lIC5hY3Rpb25zLWJhciAucmlnaHQge1xuICBkaXNwbGF5OiBmbGV4O1xuICBmbGV4OiBhdXRvO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IGZsZXgtZW5kO1xufVxuLm5vdGlmaWNhdGlvbnMgLnRhYmxlIC5ub3RpZmljYXRpb24tbGluZSAuYWN0aW9ucy1iYXIgLnJpZ2h0IEJ1dHRvbkZpZWxkIHtcbiAgcGFkZGluZzogMCAwIDAgMTBweDtcbn1cbi5ub3RpZmljYXRpb25zIC50YWJsZSAubm90aWZpY2F0aW9uLWxpbmUgLmFjdGlvbnMtYmFyIC5kb3dubG9hZCB7XG4gIGN1cnNvcjogcG9pbnRlcjtcbiAgdGV4dC1kZWNvcmF0aW9uOiBub25lO1xufSIsIkBpbXBvcnQgXCIuLi8uLi8uLi9zY3NzL19hcHAudmFyaWFibGVzLnNjc3NcIjtcblxuLm1vZGFsIHtcbiAgbWF4LXdpZHRoOiAxMjAwcHg7XG5cbiAgcCB7XG4gICAgZm9udC1zaXplOiAxNXB4O1xuICAgIGNvbG9yOiB2YXIoLS10ZXh0LW11dGVkKTtcbiAgfVxufVxuXG4ubm90aWZpY2F0aW9ucyB7XG5cbiAgQnJlYWRjcnVtYiB7XG4gICAgZGlzcGxheTogYmxvY2s7XG4gIH1cblxuICBJbmZvQm94IHtcbiAgICBtYXJnaW4tYm90dG9tOiBzaXplKDIpO1xuICAgIGRpc3BsYXk6IGdyaWQ7XG4gIH1cblxuICBQbGFjZWhvbGRlciB7XG4gICAgbWFyZ2luOiAwIDIwcHg7XG4gIH1cblxuICAuY2FtZXJhLXBpY2tlciB1bCB7XG4gICAgbWF4LWhlaWdodDogMzAwcHg7XG4gICAgb3ZlcmZsb3cteTogYXV0bztcbiAgfVxuXG4gIC50YWJsZSB7XG4gICAgLmhlYWRpbmcgeyAvLyB0YWJsZSBoZWFkaW5nICggXCJzdGF0dXMgLyBhbGVydCAvIGRlc2NcIilcbiAgICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgICBhbGlnbi1pdGVtczogY2VudGVyO1xuICAgICAgZmxleDogMTtcbiAgICAgIGdhcDogc2l6ZSgxKTtcbiAgICB9XG4gICAgLmVuZCB7XG4gICAgICBkaXNwbGF5OiBmbGV4O1xuICAgICAganVzdGlmeS1jb250ZW50OiBmbGV4LWVuZDtcbiAgICB9XG4gICAgLnRvZ2dsZSB7IC8vIG9uL29mZlxuICAgICAgZmxleDogMCAwIDMycHg7XG4gICAgICBkaXNwbGF5OiBmbGV4O1xuICAgIH1cbiAgICAubG9nbyB7IC8vIGFsZXJ0IGljb25cbiAgICAgIGZsZXg6IDAgMCAyMHB4O1xuICAgICAgbWFyZ2luOiAwIHNpemUoMSkgMCBzaXplKDIpO1xuICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgIGp1c3RpZnktY29udGVudDogY2VudGVyO1xuICAgIH1cbiAgICAuYWxlcnQgeyAvLyBhbGVydCBuYW1lXG4gICAgICBmbGV4OiAxIDEgYXV0bztcbiAgICAgIG1pbi13aWR0aDogc2l6ZSgzKTtcbiAgICAgIG92ZXJmbG93OiBoaWRkZW47XG4gICAgICB0ZXh0LW92ZXJmbG93OiBlbGxpcHNpcztcbiAgICAgIHdoaXRlLXNwYWNlOiBub3dyYXA7XG4gICAgICBAaW5jbHVkZSBicmVhayhkKSB7XG4gICAgICAgIGZsZXg6IDAgMSAyMjBweDtcbiAgICAgIH1cbiAgICB9XG4gICAgLmRlc2MgeyAvLyBkZXNjXG4gICAgICBkaXNwbGF5OiBub25lO1xuICAgICAgQGluY2x1ZGUgYnJlYWsoZCkge1xuICAgICAgICBmbGV4OiAxIDEgMDtcbiAgICAgICAgbWluLXdpZHRoOiAwO1xuICAgICAgICBkaXNwbGF5OiBibG9jaztcbiAgICAgICAgY29sb3I6IHZhcigtLXRleHQtbGlnaHQpO1xuICAgICAgICBmb250LXdlaWdodDogbm9ybWFsO1xuICAgICAgICAmLm9wZW5lZCB7XG4gICAgICAgICAgY29sb3I6IHZhcigtLXRleHQtbXV0ZWQpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICAgIC5jb250cm9scyB7XG4gICAgICBkaXNwbGF5OiBmbGV4O1xuICAgICAgQGluY2x1ZGUgYnJlYWsoZCkge1xuICAgICAgICB0ZXh0LWFsaWduOiByaWdodDtcbiAgICAgICAgZmxleDogMCAwIDE4MHB4O1xuICAgICAgICBqdXN0aWZ5LWNvbnRlbnQ6IGZsZXgtZW5kO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFNpbmdsZSBub3RpZmljYXRpb24gY2FyZC9yb3cgbGluZVxuICAgIC5ub3RpZmljYXRpb24tbGluZSB7XG4gICAgICBAZXh0ZW5kICVib3gtc2hhZG93LWJpZ2dlcjtcbiAgICAgIGJhY2tncm91bmQ6IHZhcigtLWNhcmQtbXV0ZWQpO1xuICAgICAgYm9yZGVyLXJhZGl1czogdmFyKC0tcmFkaXVzKTtcbiAgICAgIG1hcmdpbjogc2l6ZSgxKSAwIDA7XG4gICAgICBmb250LXdlaWdodDogNTAwO1xuICAgICAgZm9udC1zaXplOiAxM3B4O1xuICAgICAgY29sb3I6IHZhcigtLXRleHQpO1xuICAgICAgQGluY2x1ZGUgYnJlYWsoZCkgeyBmb250LXNpemU6IDE1cHg7IH1cblxuICAgICAgLmhlYWRlciB7XG4gICAgICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICAgICAgIHBhZGRpbmc6IHNpemUoMSkgc2l6ZSgyKTtcbiAgICAgICAgZ2FwOiBzaXplKDEpO1xuICAgICAgICBsaW5lLWhlaWdodDogc2l6ZSgzKTtcbiAgICAgICAgbWluLXdpZHRoOiAwO1xuXG4gICAgICAgIC5hbGVydCB7XG4gICAgICAgICAgd2lkdGg6IDA7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgLmFjdGlvbnMge1xuICAgICAgICAub3Blbi1pdGVtIHsgLy8gYXJyb3cgdG9nZ2xlIGZvciBvcGVuaW5nXG4gICAgICAgICAgY3Vyc29yOiBwb2ludGVyO1xuICAgICAgICAgIHBhZGRpbmc6IDAgc2l6ZSgxKTtcbiAgICAgICAgICBtYXJnaW4tcmlnaHQ6IHNpemUoLTEpO1xuICAgICAgICAgIHRleHQtYWxpZ246IGNlbnRlcjtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICAucHJldmlldyB7XG4gICAgICAgIGJvcmRlci1yYWRpdXM6IDRweDtcbiAgICAgICAgbWF4LXdpZHRoOiAxNTBweDtcbiAgICAgICAgd2lkdGg6IDEwMCU7XG4gICAgICB9XG5cbiAgICAgIC5kYXRlIHtcbiAgICAgICAgY29sb3I6IHZhcigtLXRleHQtbXV0ZWQpO1xuICAgICAgfVxuXG4gICAgICAudGl0bGUge1xuICAgICAgICBjb2xvcjogdmFyKC0tdGV4dC1tdXRlZCk7XG5cbiAgICAgICAgLm5vdGVzIHtcbiAgICAgICAgICBjb2xvcjogdmFyKC0tdGV4dC1saWdodCk7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgLmJvZHkgLmNvbnRhaW5lciB7IC8vIGlubmVyIGNvbnRlbnQgY29udGFpbmVyXG4gICAgICAgIGJvcmRlci10b3A6IDFweCBzb2xpZCB2YXIoLS1iZy1tdXRlZCk7XG4gICAgICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gICAgICAgIHBhZGRpbmc6IDAgc2l6ZSgyKSBzaXplKDIpO1xuICAgICAgICBAaW5jbHVkZSBicmVhayhkKSB7IGZsZXgtZGlyZWN0aW9uOiByb3c7IH1cblxuICAgICAgICBoMiB7XG4gICAgICAgICAgZm9udC1zaXplOiAxN3B4O1xuICAgICAgICAgIGxpbmUtaGVpZ2h0OiBzaXplKDIpO1xuICAgICAgICAgIG1hcmdpbjogc2l6ZSgyKSAwIHNpemUoMSk7XG4gICAgICAgIH1cblxuICAgICAgICAubGVmdCB7XG4gICAgICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgICAgICBmbGV4OiAwLjU7XG4gICAgICAgICAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgICAgICAgICBib3gtc2l6aW5nOiBib3JkZXItYm94O1xuICAgICAgICAgIGJvcmRlci1yYWRpdXM6IDRweDtcblxuICAgICAgICAgIHZpZGVvIHtcbiAgICAgICAgICAgIHdpZHRoOiAxMDAlO1xuICAgICAgICAgICAgYm9yZGVyLXRvcC1sZWZ0LXJhZGl1czogNHB4O1xuICAgICAgICAgICAgYm9yZGVyLXRvcC1yaWdodC1yYWRpdXM6IDRweDtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICAucm93IHtcbiAgICAgICAgICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgICAgICAgICBmbGV4OiAxO1xuICAgICAgICAgICAgcGFkZGluZzogMTVweCAyMHB4O1xuICAgICAgICAgICAgZm9udC1zaXplOiAxNXB4O1xuICAgICAgICAgICAgY29sb3I6IHZhcigtLXRleHQpO1xuICAgICAgICAgICAgYm9yZGVyLXRvcDogMXB4IHNvbGlkIHZhcigtLWJnLW11dGVkKTtcblxuICAgICAgICAgICAgPiBkaXYge1xuICAgICAgICAgICAgICBkaXNwbGF5OiBmbGV4O1xuICAgICAgICAgICAgICBmbGV4OiAwLjU7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIC50aXRsZSB7XG4gICAgICAgICAgICAgIGNvbG9yOiB2YXIoLS10ZXh0LW11dGVkKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICAucmlnaHQge1xuICAgICAgICAgIGZsZXg6IDAuNTtcbiAgICAgICAgICBAaW5jbHVkZSBicmVhayhkKSB7IHBhZGRpbmc6IDAgMCAwIHNpemUoMyk7IH1cblxuICAgICAgICAgIGRpdi5ib3h7XG4gICAgICAgICAgICBiYWNrZ3JvdW5kOiAjZmZmO1xuICAgICAgICAgICAgYm9yZGVyOiAxcHggc29saWQgdmFyKC0tYmctbXV0ZWQpO1xuICAgICAgICAgICAgY29sb3I6IHZhcigtLXRleHQtbXV0ZWQpO1xuICAgICAgICAgICAgYm94LXNpemluZzogYm9yZGVyLWJveDtcbiAgICAgICAgICAgIGZvbnQtc2l6ZTogMTVweDtcbiAgICAgICAgICAgIGJvcmRlci1yYWRpdXM6IDRweDtcblxuICAgICAgICAgICAgLmRlc2NyaXB0aW9uLCAucm93IHtcbiAgICAgICAgICAgICAgcGFkZGluZzogMTVweCAyMHB4O1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAucm93IHtcbiAgICAgICAgICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgICAgICAgICAgZmxleDogMTtcbiAgICAgICAgICAgICAgY29sb3I6IHZhcigtLXRleHQpO1xuICAgICAgICAgICAgICBib3JkZXItdG9wOiAxcHggc29saWQgdmFyKC0tYmctbXV0ZWQpO1xuXG4gICAgICAgICAgICAgID4gZGl2IHtcbiAgICAgICAgICAgICAgICBkaXNwbGF5OiBmbGV4O1xuICAgICAgICAgICAgICAgIGZsZXg6IDAuNTtcbiAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgIC50aXRsZSB7XG4gICAgICAgICAgICAgICAgY29sb3I6IHZhcigtLXRleHQtbXV0ZWQpO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIC8qXG4gICAgICB2aWRlbyB7XG4gICAgICAgIG91dGxpbmU6IDA7XG4gICAgICB9XG5cbiAgICAgIC5jYW1lcmEtcGlja2VyLXdyYXBwZXIge1xuICAgICAgICBtYXJnaW46IDAgMCAyMHB4IDA7XG4gICAgICB9XG4gICAgICAqL1xuXG4gICAgICAuZHVyYXRpb24ge1xuICAgICAgICBiYWNrZ3JvdW5kOiB2YXIoLS1jYXJkKTtcbiAgICAgICAgYm9yZGVyOiAxcHggc29saWQgdmFyKC0tYmctbXV0ZWQpO1xuICAgICAgICBib3gtc2l6aW5nOiBib3JkZXItYm94O1xuICAgICAgICBib3JkZXItcmFkaXVzOiB2YXIoLS1yYWRpdXMpO1xuICAgICAgICBwYWRkaW5nOiBzaXplKDEpIHNpemUoMik7XG4gICAgICAgIHAge1xuICAgICAgICAgIGZvbnQtc2l6ZTogMTNweDtcbiAgICAgICAgICBmb250LXdlaWdodDogNDAwO1xuICAgICAgICAgIGNvbG9yOiB2YXIoLS10ZXh0LW11dGVkKTtcbiAgICAgICAgICBtYXJnaW46IDAgMCBzaXplKDIpO1xuICAgICAgICB9XG5cbiAgICAgICAgLm5neC1zbGlkZXIgLm5neC1zbGlkZXItcG9pbnRlciB7XG4gICAgICAgICAgYmFja2dyb3VuZC1jb2xvcjogdmFyKC0taHViKTtcbiAgICAgICAgICBvdXRsaW5lOiBub25lO1xuICAgICAgICAgIHdpZHRoOiAxMHB4O1xuICAgICAgICAgIGhlaWdodDogMTBweDtcbiAgICAgICAgICB0b3A6IC0zcHg7XG4gICAgICAgIH1cblxuICAgICAgICAubmd4LXNsaWRlciAubmd4LXNsaWRlci1zZWxlY3Rpb24ge1xuICAgICAgICAgIGJhY2tncm91bmQ6IHZhcigtLWh1Yik7XG4gICAgICAgIH1cblxuICAgICAgICAubmd4LXNsaWRlciAubmd4LXNsaWRlci1idWJibGUge1xuICAgICAgICAgIGN1cnNvcjogZGVmYXVsdDtcbiAgICAgICAgICBib3R0b206IDE2cHg7XG4gICAgICAgICAgcGFkZGluZzogMXB4IDNweCA3cHggM3B4O1xuICAgICAgICAgIGZvbnQtc2l6ZTogMTNweDtcbiAgICAgICAgfVxuXG4gICAgICAgIC5uZ3gtc2xpZGVyIC5uZ3gtc2xpZGVyLXRpY2sge1xuICAgICAgICAgIHRleHQtYWxpZ246IGNlbnRlcjtcbiAgICAgICAgICBjdXJzb3I6IHBvaW50ZXI7XG4gICAgICAgICAgd2lkdGg6IDEwcHg7XG4gICAgICAgICAgaGVpZ2h0OiAxMHB4O1xuICAgICAgICAgIGJhY2tncm91bmQ6IHRyYW5zcGFyZW50O1xuICAgICAgICAgIGJvcmRlci1yYWRpdXM6IDUwJTtcbiAgICAgICAgICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gICAgICAgICAgdG9wOiAwO1xuICAgICAgICAgIGxlZnQ6IDA7XG4gICAgICAgICAgbWFyZ2luLWxlZnQ6IDExcHg7XG4gICAgICAgIH1cbiAgICAgICAgLm5neC1zbGlkZXIgLm5neC1zbGlkZXItdGljay5uZ3gtc2xpZGVyLXNlbGVjdGVkIHtcbiAgICAgICAgICBiYWNrZ3JvdW5kOiB0cmFuc3BhcmVudDtcbiAgICAgICAgfVxuXG4gICAgICAgIC5uZ3gtc2xpZGVyIC5uZ3gtc2xpZGVyLXBvaW50ZXIubmd4LXNsaWRlci1hY3RpdmU6YWZ0ZXIge1xuICAgICAgICAgIGJhY2tncm91bmQtY29sb3I6ICNmZmY7XG4gICAgICAgICAgb3V0bGluZTogbm9uZTtcbiAgICAgICAgfVxuXG4gICAgICAgIC5uZ3gtc2xpZGVyIC5uZ3gtc2xpZGVyLXBvaW50ZXI6YWZ0ZXIge1xuICAgICAgICAgIGRpc3BsYXk6IG5vbmU7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgLmFjdGlvbnMtYmFyIHtcbiAgICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgICAgYmFja2dyb3VuZDogdmFyKC0tY2FyZCk7XG4gICAgICAgIHBhZGRpbmc6IHNpemUoMSkgc2l6ZSgxKTtcbiAgICAgICAgbGluZS1oZWlnaHQ6IHNpemUoMyk7XG4gICAgICAgIGJvcmRlci10b3A6IDFweCBzb2xpZCByZ2JhKDAsIDAsIDAsIDAuMDcpO1xuICAgICAgICBib3JkZXItYm90dG9tLWxlZnQtcmFkaXVzOiA0cHg7XG4gICAgICAgIGJvcmRlci1ib3R0b20tcmlnaHQtcmFkaXVzOiA0cHg7XG4gICAgICAgIC5sZWZ0IHtcbiAgICAgICAgICBkaXNwbGF5OiBmbGV4O1xuICAgICAgICAgIGZsZXg6IGF1dG87XG4gICAgICAgICAgQmxvY2tCdXR0b24ge1xuICAgICAgICAgICAgcGFkZGluZzogMCAxMHB4IDAgMDtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAgLnJpZ2h0IHtcbiAgICAgICAgICBkaXNwbGF5OiBmbGV4O1xuICAgICAgICAgIGZsZXg6IGF1dG87XG4gICAgICAgICAganVzdGlmeS1jb250ZW50OiBmbGV4LWVuZDtcbiAgICAgICAgICBCdXR0b25GaWVsZCB7XG4gICAgICAgICAgICBwYWRkaW5nOiAwIDAgMCAxMHB4O1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICAuZG93bmxvYWQge1xuICAgICAgICAgIGN1cnNvcjogcG9pbnRlcjtcbiAgICAgICAgICB0ZXh0LWRlY29yYXRpb246IG5vbmU7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgfVxuXG59XG4iXX0= */");

/***/ }),

/***/ "./src/app/home/alerts/alerts.component.ts":
/*!*************************************************!*\
  !*** ./src/app/home/alerts/alerts.component.ts ***!
  \*************************************************/
/*! exports provided: AlertsComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AlertsComponent", function() { return AlertsComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _ngrx_store__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @ngrx/store */ "./node_modules/@ngrx/store/fesm5/store.js");
/* harmony import */ var _store__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./store */ "./src/app/home/alerts/store/index.ts");
/* harmony import */ var _store_actions__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./store/actions */ "./src/app/home/alerts/store/actions.ts");
/* harmony import */ var _subscription_store__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../subscription/store */ "./src/app/home/subscription/store/index.ts");
/* harmony import */ var _environments_environment__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../../environments/environment */ "./src/environments/environment.ts");
/* harmony import */ var _devices_store__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../devices/store */ "./src/app/home/devices/store/index.ts");
/* harmony import */ var _io_store__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../io/store */ "./src/app/home/io/store/index.ts");
/* harmony import */ var _io_store_actions__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../io/store/actions */ "./src/app/home/io/store/actions.ts");
/* harmony import */ var _channels_store__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../channels/store */ "./src/app/home/channels/store/index.ts");
/* harmony import */ var _groups_store__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../groups/store */ "./src/app/home/groups/store/index.ts");
/* harmony import */ var _groups_store_actions__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../groups/store/actions */ "./src/app/home/groups/store/actions.ts");
/* harmony import */ var _sites_store__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../sites/store */ "./src/app/home/sites/store/index.ts");
/* harmony import */ var _sites_store_actions__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../sites/store/actions */ "./src/app/home/sites/store/actions.ts");
/* harmony import */ var _channels_store_actions__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../channels/store/actions */ "./src/app/home/channels/store/actions.ts");
/* harmony import */ var _store_actions__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../store/actions */ "./src/app/home/store/actions.ts");
/* harmony import */ var _login_store__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../login/store */ "./src/app/login/store/index.ts");
/* harmony import */ var _shared_logging_service__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../../shared/logging.service */ "./src/app/shared/logging.service.ts");
/* harmony import */ var _blocks_custom_alert_custom_alert_component__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ./blocks/custom-alert/custom-alert.component */ "./src/app/home/alerts/blocks/custom-alert/custom-alert.component.ts");
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! rxjs */ "./node_modules/rxjs/_esm5/index.js");
/* harmony import */ var _shared_subscription_info__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ../../shared/subscription.info */ "./src/app/shared/subscription.info.ts");






















var AlertsComponent = /** @class */ (function () {
    function AlertsComponent(store, log) {
        var _this = this;
        this.store = store;
        this.log = log;
        this.subscription$ = this.store.select(_subscription_store__WEBPACK_IMPORTED_MODULE_5__["getSubscription"]);
        this.user$ = this.store.select(_login_store__WEBPACK_IMPORTED_MODULE_17__["getUser"]);
        this.customAlerts$ = this.store.select(_store__WEBPACK_IMPORTED_MODULE_3__["getCustomAlerts"]);
        this.cameraAnalytics$ = this.store.select(_devices_store__WEBPACK_IMPORTED_MODULE_7__["getAnalytics"]);
        this.ios$ = this.store.select(_io_store__WEBPACK_IMPORTED_MODULE_8__["getIOs"]);
        this.channels$ = this.store.select(_channels_store__WEBPACK_IMPORTED_MODULE_10__["getChannels"]);
        this.channelTestingSubscription$ = this.store.select(_channels_store__WEBPACK_IMPORTED_MODULE_10__["getChannelTesting"]);
        this.cameraPickerItems = [];
        this.cameras$ = this.store.select(_devices_store__WEBPACK_IMPORTED_MODULE_7__["getCameras"]);
        this.onlineCamerasPerSite = [];
        this.groupPickerItems = [];
        this.groups$ = this.store.select(_groups_store__WEBPACK_IMPORTED_MODULE_11__["getGroups"]);
        this.sites$ = this.store.select(_sites_store__WEBPACK_IMPORTED_MODULE_13__["getSitesState"]);
        this.mode = ""; // "add", "edit"
        this.openAlert = false;
        this.openSuggest = false;
        this.suggestion = "";
        this.searchValue = "";
        this.selectedSorting = "";
        this.sortOptions = [];
        this.supportedNotifications = [
            'detections', 'cameras', 'hightraffic'
        ];
        this.filteredSupportedNotifications = [];
        this.isDemo = _environments_environment__WEBPACK_IMPORTED_MODULE_6__["environment"].demo;
        this.emptyAlert = {};
        this.deleteAlert = false;
        this.levels = _shared_subscription_info__WEBPACK_IMPORTED_MODULE_21__["Levels"];
        this.store.dispatch(new _sites_store_actions__WEBPACK_IMPORTED_MODULE_14__["RequestSites"]());
        this.store.dispatch(new _groups_store_actions__WEBPACK_IMPORTED_MODULE_12__["RequestGroups"]());
        this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_4__["RequestCustomAlert"]());
        this.userSubscription = this.user$.subscribe(function (user) {
            if (user) {
                _this.user = user;
            }
        });
        this.channelTestingSubscription = this.channelTestingSubscription$.subscribe(function (channelTesting) {
            _this.channelTesting = channelTesting;
        });
        this.channelsSubscription = this.channels$.subscribe(function (channels) {
            _this.channels = Object.assign({}, channels);
            _this.channels = Object.keys(_this.channels).map(function (c) {
                return {
                    value: c,
                    text: c,
                    enabled: _this.channels[c].enabled,
                    detail: _this.channels[c],
                };
            });
        });
        this.subscriptionSubscription = this.subscription$.subscribe(function (subscription) {
            var plan = subscription.plan;
            if (plan) {
                _this.plan = plan;
                _this.planLevel = plan["level"];
            }
            var credentials = subscription.credentials;
            if (credentials &&
                credentials.amazon_access_key_id !== "" &&
                _this.credentials != credentials &&
                plan &&
                plan["level"] >= _this.levels.Gold) {
                _this.credentials = credentials;
                _this.cloudKey = _this.credentials.amazon_access_key_id;
            }
        });
        this.customAlertsSubscription = this.customAlerts$.subscribe(function (customAlerts) {
            _this.customAlerts = customAlerts;
            if (_this.customAlerts && _this.customAlerts.length) {
                _this.myCustomAlerts = _this.customAlerts.filter(function (c) { return c.user_id == _this.user.id; });
                _this.allCustomAlerts = _this.customAlerts.filter(function (c) { return c.user_id != _this.user.id; });
            }
            else {
                _this.myCustomAlerts = [];
                _this.allCustomAlerts = [];
            }
        });
        var observableArray = [this.sites$, this.cameras$, this.ios$, this.groups$];
        this.sitesAndCamerasSubscription = Object(rxjs__WEBPACK_IMPORTED_MODULE_20__["combineLatest"])(observableArray).subscribe(function (results) {
            var sites = results[0];
            var cameras = results[1];
            var ios = results[2];
            var groups = results[3];
            // Setting the sites
            if (sites == null || !sites.sites) {
                sites = [];
            }
            else {
                sites = sites.sites;
            }
            // Setting the devices
            _this.cameras = cameras;
            if (_this.cameras) {
                _this.cameraPickerItems = _this.cameras.map(function (c) {
                    return {
                        text: c.name,
                        value: c.key,
                        detail: c
                    };
                });
            }
            // Provide the IOs with the camere name
            _this.ios = ios;
            if (!_this.ios) {
                _this.ios = [];
            }
            _this.ios.map(function (io) {
                var camera = _this.cameras.find(function (c) { return c.key === io.device; });
                if (camera) {
                    io.camera_name = camera.name;
                }
                return io;
            });
            // Setting the groups
            _this.groups = groups;
            if (_this.groups) {
                _this.groups = _this.groups.filter(function (g) { return g.group_type === "camera"; });
                _this.groupPickerItems = _this.groups.map(function (c) {
                    return {
                        text: c.name,
                        value: c.id,
                        devices: c.devices,
                    };
                });
            }
            // TODO This calculation should go on the backend
            _this.onlineCamerasPerSite = [];
            if (_this.sites) {
                _this.sites.map(function (s) {
                    var siteDevices = s.all_devices;
                    if (siteDevices) {
                        var online = _this.cameras.reduce(function (acc, c) {
                            if (siteDevices.includes(c.key) && c.active) {
                                return acc + 1;
                            }
                            return acc;
                        }, 0);
                        _this.onlineCamerasPerSite[s.id] = online;
                    }
                });
            }
        });
        this.log.Info("visit-alerts");
        this.onChangeSuggestion = this.onChangeSuggestion.bind(this);
        this.showSuggest = this.showSuggest.bind(this);
        this.closeSuggest = this.closeSuggest.bind(this);
        this.sendSuggestion = this.sendSuggestion.bind(this);
        this.searching = this.searching.bind(this);
        this.onChangeSort = this.onChangeSort.bind(this);
        this.openAddEditAlert = this.openAddEditAlert.bind(this);
        this.closeAddEditAlert = this.closeAddEditAlert.bind(this);
        this.showDeleteAlert = this.showDeleteAlert.bind(this);
        this.hideDeleteAlert = this.hideDeleteAlert.bind(this);
        this.closeAllModals = this.closeAllModals.bind(this);
        this.toggleEnable = this.toggleEnable.bind(this);
        this.createNewAlert = this.createNewAlert.bind(this);
    }
    AlertsComponent.prototype.ngOnInit = function () {
        var _this = this;
        this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_4__["RequestNotificationsSettings"]());
        this.store.dispatch(new _io_store_actions__WEBPACK_IMPORTED_MODULE_9__["RequestIOs"]({}));
        this.store.dispatch(new _channels_store_actions__WEBPACK_IMPORTED_MODULE_15__["RequestChannels"]());
        this.subscriptionSubscription = this.subscription$.subscribe(function (subscription) {
            _this.subscription = subscription;
        });
    };
    AlertsComponent.prototype.closeAllModals = function () {
        this.closeSuggest();
        this.closeAddEditAlert();
        this.hideDeleteAlert();
    };
    AlertsComponent.prototype.hasPendingAlertChanges = function () {
        return !!(this.customAlertChild && this.customAlertChild.hasUnsavedChanges());
    };
    AlertsComponent.prototype.onChangeSuggestion = function (value) {
        this.suggestion = value;
    };
    AlertsComponent.prototype.showSuggest = function () {
        this.openSuggest = true;
    };
    AlertsComponent.prototype.closeSuggest = function () {
        this.openSuggest = false;
    };
    AlertsComponent.prototype.UCfirst = function (string) {
        return string.charAt(0).toUpperCase() + string.slice(1);
    };
    AlertsComponent.prototype.trackAlerts = function (index, alert) {
        return alert.id;
    };
    AlertsComponent.prototype.sendSuggestion = function () {
        if (this.suggestion != "") {
            this.log.Action("send-alert-suggestion", { suggestion: this.suggestion });
            this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_16__["SendFeedback"]("Alert suggestion: " + this.suggestion));
            this.openSuggest = false;
            this.suggestion = "";
        }
    };
    AlertsComponent.prototype.addUpdateAlert = function () {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var success;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.customAlertChild.save()];
                    case 1:
                        success = _a.sent();
                        if (success) {
                            this.closeAddEditAlert();
                        }
                        return [2 /*return*/];
                }
            });
        });
    };
    AlertsComponent.prototype.createNewAlert = function () {
        this.openAddEditAlert(this.emptyAlert);
    };
    AlertsComponent.prototype.openAddEditAlert = function (customAlert) {
        this.openAlert = true;
        this.customAlert = customAlert;
    };
    AlertsComponent.prototype.closeAddEditAlert = function () {
        if (this.customAlertChild) {
            this.customAlertChild.resetUnsavedChanges();
        }
        this.openAlert = false;
        this.customAlert = {};
    };
    AlertsComponent.prototype.onChangeSort = function (sort) {
        this.selectedSorting = sort;
        //this.sortList();
    };
    AlertsComponent.prototype.toggleEnable = function (customAlert, enabled) {
        if (!this.isDemo) {
            this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_4__["ToggleCustomAlert"](customAlert.id, enabled));
        }
    };
    AlertsComponent.prototype.doDeleteAlert = function () {
        if (this.customAlert && this.customAlert.id) {
            this.log.Action("remove-alert", { site: this.customAlert.id });
            this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_4__["RemoveCustomAlert"](this.customAlert.id));
            this.deleteAlert = false;
        }
    };
    AlertsComponent.prototype.hideDeleteAlert = function () {
        this.deleteAlert = false;
    };
    AlertsComponent.prototype.showDeleteAlert = function (customAlert) {
        this.customAlert = customAlert;
        this.deleteAlert = true;
    };
    AlertsComponent.prototype.searching = function (value) {
        var _this = this;
        this.searchValue = value;
        this.log.Action("search-alert", { searchValue: this.searchValue });
        this.filteredSupportedNotifications = this.filteredSupportedNotifications.filter(function (x) {
            return !_this.searchValue || _this.searchValue === "" || x.includes(_this.searchValue) || x.toLowerCase().includes(_this.searchValue.toLowerCase());
        });
    };
    AlertsComponent.prototype.shouldRender = function (search, element) {
        return !this.searchValue || this.searchValue === "" || element.includes(this.searchValue) || element.toLowerCase().includes(this.searchValue.toLowerCase());
    };
    AlertsComponent.prototype.ngOnDestroy = function () {
        this.userSubscription.unsubscribe();
        this.subscriptionSubscription.unsubscribe();
        this.channelTestingSubscription.unsubscribe();
        this.channelsSubscription.unsubscribe();
        this.customAlertsSubscription.unsubscribe();
        this.sitesAndCamerasSubscription.unsubscribe();
    };
    AlertsComponent.ctorParameters = function () { return [
        { type: _ngrx_store__WEBPACK_IMPORTED_MODULE_2__["Store"] },
        { type: _shared_logging_service__WEBPACK_IMPORTED_MODULE_18__["LoggingService"] }
    ]; };
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ViewChild"])('customAlertChild', { static: true }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", _blocks_custom_alert_custom_alert_component__WEBPACK_IMPORTED_MODULE_19__["CustomAlertComponent"])
    ], AlertsComponent.prototype, "customAlertChild", void 0);
    AlertsComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
            template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! raw-loader!./alerts.component.html */ "./node_modules/raw-loader/dist/cjs.js!./src/app/home/alerts/alerts.component.html")).default,
            encapsulation: _angular_core__WEBPACK_IMPORTED_MODULE_1__["ViewEncapsulation"].None // @TODO: fix layout and remove View Encapsulation
            ,
            styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! ./alerts.component.scss */ "./src/app/home/alerts/alerts.component.scss")).default]
        }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:paramtypes", [_ngrx_store__WEBPACK_IMPORTED_MODULE_2__["Store"],
            _shared_logging_service__WEBPACK_IMPORTED_MODULE_18__["LoggingService"]])
    ], AlertsComponent);
    return AlertsComponent;
}());



/***/ }),

/***/ "./src/app/home/alerts/alerts.module.ts":
/*!**********************************************!*\
  !*** ./src/app/home/alerts/alerts.module.ts ***!
  \**********************************************/
/*! exports provided: AlertsModule */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AlertsModule", function() { return AlertsModule; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common */ "./node_modules/@angular/common/fesm5/common.js");
/* harmony import */ var _angular_material_card__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/material/card */ "./node_modules/@angular/material/esm5/card.es5.js");
/* harmony import */ var _angular_material_checkbox__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/material/checkbox */ "./node_modules/@angular/material/esm5/checkbox.es5.js");
/* harmony import */ var _angular_material_dialog__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/material/dialog */ "./node_modules/@angular/material/esm5/dialog.es5.js");
/* harmony import */ var _angular_material_form_field__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/material/form-field */ "./node_modules/@angular/material/esm5/form-field.es5.js");
/* harmony import */ var _angular_material_icon__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/material/icon */ "./node_modules/@angular/material/esm5/icon.es5.js");
/* harmony import */ var _angular_material_input__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/material/input */ "./node_modules/@angular/material/esm5/input.es5.js");
/* harmony import */ var _angular_material_slider__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/material/slider */ "./node_modules/@angular/material/esm5/slider.es5.js");
/* harmony import */ var _angular_material_tabs__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/material/tabs */ "./node_modules/@angular/material/esm5/tabs.es5.js");
/* harmony import */ var _angular_material_tooltip__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/material/tooltip */ "./node_modules/@angular/material/esm5/tooltip.es5.js");
/* harmony import */ var _alerts_routes__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./alerts.routes */ "./src/app/home/alerts/alerts.routes.ts");
/* harmony import */ var _shared_pipes_pipe_module__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../shared/pipes/pipe.module */ "./src/app/shared/pipes/pipe.module.ts");
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @angular/forms */ "./node_modules/@angular/forms/fesm5/forms.js");
/* harmony import */ var _angular_slider_ngx_slider__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @angular-slider/ngx-slider */ "./node_modules/@angular-slider/ngx-slider/fesm5/angular-slider-ngx-slider.js");
/* harmony import */ var _shared_widgets_widget_module__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../shared/widgets/widget.module */ "./src/app/shared/widgets/widget.module.ts");

















var AlertsModule = /** @class */ (function () {
    function AlertsModule() {
    }
    AlertsModule = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"])({
            imports: [
                _alerts_routes__WEBPACK_IMPORTED_MODULE_12__["AlertsRoutes"].getAppRoutes(),
                _angular_forms__WEBPACK_IMPORTED_MODULE_14__["FormsModule"],
                _angular_common__WEBPACK_IMPORTED_MODULE_2__["CommonModule"],
                _shared_pipes_pipe_module__WEBPACK_IMPORTED_MODULE_13__["PipeModule"],
                _angular_material_tooltip__WEBPACK_IMPORTED_MODULE_11__["MatTooltipModule"],
                _angular_material_dialog__WEBPACK_IMPORTED_MODULE_5__["MatDialogModule"],
                _angular_material_form_field__WEBPACK_IMPORTED_MODULE_6__["MatFormFieldModule"],
                _angular_material_tabs__WEBPACK_IMPORTED_MODULE_10__["MatTabsModule"],
                _angular_material_checkbox__WEBPACK_IMPORTED_MODULE_4__["MatCheckboxModule"],
                _angular_material_card__WEBPACK_IMPORTED_MODULE_3__["MatCardModule"],
                _angular_material_input__WEBPACK_IMPORTED_MODULE_8__["MatInputModule"],
                _angular_material_slider__WEBPACK_IMPORTED_MODULE_9__["MatSliderModule"],
                _angular_material_icon__WEBPACK_IMPORTED_MODULE_7__["MatIconModule"],
                _angular_forms__WEBPACK_IMPORTED_MODULE_14__["FormsModule"],
                _angular_forms__WEBPACK_IMPORTED_MODULE_14__["ReactiveFormsModule"],
                _angular_slider_ngx_slider__WEBPACK_IMPORTED_MODULE_15__["NgxSliderModule"],
                _shared_widgets_widget_module__WEBPACK_IMPORTED_MODULE_16__["WidgetModule"]
            ],
            entryComponents: _alerts_routes__WEBPACK_IMPORTED_MODULE_12__["AlertsRoutes"].getEntryComponents(),
            declarations: _alerts_routes__WEBPACK_IMPORTED_MODULE_12__["AlertsRoutes"].getDeclarations()
        })
    ], AlertsModule);
    return AlertsModule;
}());



/***/ }),

/***/ "./src/app/home/alerts/alerts.routes.ts":
/*!**********************************************!*\
  !*** ./src/app/home/alerts/alerts.routes.ts ***!
  \**********************************************/
/*! exports provided: AlertsRoutes */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AlertsRoutes", function() { return AlertsRoutes; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/router */ "./node_modules/@angular/router/fesm5/router.js");
/* harmony import */ var _alerts_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./alerts.component */ "./src/app/home/alerts/alerts.component.ts");
/* harmony import */ var _blocks_detections_detections_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./blocks/detections/detections.component */ "./src/app/home/alerts/blocks/detections/detections.component.ts");
/* harmony import */ var _blocks_hightraffic_hightraffic_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./blocks/hightraffic/hightraffic.component */ "./src/app/home/alerts/blocks/hightraffic/hightraffic.component.ts");
/* harmony import */ var _blocks_devices_devices_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./blocks/devices/devices.component */ "./src/app/home/alerts/blocks/devices/devices.component.ts");
/* harmony import */ var _blocks_custom_alert_custom_alert_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./blocks/custom-alert/custom-alert.component */ "./src/app/home/alerts/blocks/custom-alert/custom-alert.component.ts");







var AlertsRoutes = /** @class */ (function () {
    function AlertsRoutes() {
    }
    AlertsRoutes.getEntryComponents = function () {
        return [];
    };
    AlertsRoutes.getDeclarations = function () {
        return [
            _alerts_component__WEBPACK_IMPORTED_MODULE_2__["AlertsComponent"],
            _blocks_detections_detections_component__WEBPACK_IMPORTED_MODULE_3__["DetectionsComponent"],
            _blocks_devices_devices_component__WEBPACK_IMPORTED_MODULE_5__["DevicesComponent"],
            _blocks_hightraffic_hightraffic_component__WEBPACK_IMPORTED_MODULE_4__["HightrafficComponent"],
            _blocks_custom_alert_custom_alert_component__WEBPACK_IMPORTED_MODULE_6__["CustomAlertComponent"]
        ];
    };
    AlertsRoutes.getAppRoutes = function () {
        return _angular_router__WEBPACK_IMPORTED_MODULE_1__["RouterModule"].forChild([
            {
                path: '',
                component: _alerts_component__WEBPACK_IMPORTED_MODULE_2__["AlertsComponent"]
            },
        ]);
    };
    return AlertsRoutes;
}());

;


/***/ }),

/***/ "./src/app/home/alerts/blocks/custom-alert/custom-alert.component.scss":
/*!*****************************************************************************!*\
  !*** ./src/app/home/alerts/blocks/custom-alert/custom-alert.component.scss ***!
  \*****************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("/*\n  Override SASS' handling of HSL(a) color functions, don't touch it and let CSS handle it itself.\n  This will enable the trick with variable alpha channels for CSS color variables (see below).\n*/\n/*\n  Function for defining (not only) vertical rhythm by multiplies of 12px\n    Examples:\n    width: size(2); (equals to \"width: 24px;\")\n    line-height: size(3); (equals to \"line-height: 36px;\")\n*/\n/*\n  Responsivity mixin for custom min-width styles\n    Examples:\n    @include break-from(450px) { ... }\n*/\n/*\n  Shared loading shimmer.\n  Keep size/radius/background-color in components so they can override per-use.\n*/\n:root {\n  /*\n    Usage:\n    - regular colors: \"color: var(--hub);\"\n    - transparent colors: \"color: hsla(var(--hub-hsl), 0.3);\" (mind the \"-hsl\" suffix in variable)\n  */\n  --hub: #84569f;\n  --hub-hsl: 278, 30%, 48%;\n  --hub-darker: hsl(278, 34%, 31%);\n  --hub-darker-hsl: 278, 34%, 31%;\n  --hub-transparent: hsla(278, 30%, 48%, 0.5);\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --enterprise: hsl(162, 24%, 38%);\n  --enterprise-hsl: 162, 24%, 38%;\n  --enterprise-darker: hsl(162, 26%, 26%);\n  --enterprise-darker-hsl: 162, 26%, 26%;\n  --vault: hsl(229, 25%, 45%);\n  --vault-hsl: 229, 25%, 45%;\n  --vault-darker: hsl(230, 28%, 31%);\n  --vault-darker-hsl: 230, 28%, 31%;\n  --secondary: hsl(0, 3%, 41%);\n  --secondary-hsl: 0, 3%, 41%;\n  --secondary-darker: hsl(0, 3%, 48%);\n  --secondary-darker-hsl: 0, 3%, 48%;\n  --text: hsl(0, 3%, 15%);\n  --text-hsl: 0, 3%, 15%;\n  --text-muted: hsl(0, 3%, 41%);\n  --text-muted-hsl: 0, 3%, 41%;\n  --text-light: hsl(0, 5%, 63%);\n  --text-light-hsl: 0, 5%, 63%;\n  --text-darker: hsl(0, 3%, 0%);\n  --card: hsl(0, 0%, 100%);\n  --card-hsl: 0, 0%, 100%;\n  --card-muted: hsl(0, 0%, 98%);\n  --card-muted-hsl: 0, 0%, 98%;\n  --card-transparent: hsla(0, 0%, 100%, 0.91);\n  --info: hsl(205, 74%, 53%);\n  --info-hsl: 205, 74%, 53%;\n  --info-darker: hsl(205, 71%, 41%);\n  --info-darker-hsl: 205, 71%, 41%;\n  --success: hsl(131, 31%, 52%);\n  --success-light: hsl(131, 100%, 90%);\n  --success-hsl: 131, 31%, 52%;\n  --success-darker: hsl(130, 35%, 39%);\n  --success-darker-hsl: 130, 35%, 39%;\n  --warning: hsl(47, 86%, 47%);\n  --warning-hsl: 47, 86%, 47%;\n  --alert: hsl(2, 58%, 48%);\n  --alert-darker: hsl(2, 63%, 36%);\n  --alert-darker-hsl: 2, 63%, 36%;\n  --alert-hsl: 2, 58%, 48%;\n  --gold: hsl(51, 100%, 48%);\n  --gold-darker: hsl(51, 100%, 36%);\n  --gold-darker-hsl: 51, 100%, 36%;\n  --gold-hsl: 51, 100%, 48%;\n  --bg: hsl(0, 5%, 93%);\n  --bg-hsl: 0, 5%, 93%;\n  --bg-muted: hsl(0, 4%, 89%);\n  --bg-muted-hsl: 0, 4%, 89%;\n  --bg-white: hsl(0, 0%, 100%);\n  --bg-white-hsl: 0, 0%, 100%;\n  --bg-active: hsla(0, 0%, 0%, 0.1);\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, #b255b4 58.33%, var(--oss) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, #b255b4 100%);\n  --border-gradient: linear-gradient(90deg, hsla(278, 30%, 48%, 1) 0%, rgb(241, 48, 41) 100%);\n  --device-active: hsla(131, 31%, 52%, 1);\n  --device-inactive: hsla(0, 3%, 41%, 1);\n  --device-idle: hsla(47, 86%, 47%, 1);\n  --device-motion: hsla(2, 58%, 48%, 1);\n  --marker: hsla(47, 86%, 47%, 1);\n  --link: var(--hub);\n  --media-controls: hsla(0, 0%, 100%, 1);\n  --media-controls-bg: hsla(0, 0%, 0%, 1);\n  --media-controls-bg-light: hsla(0, 0%, 0%, 0.7);\n  --media-bar-progress: hsla(0, 0%, 100%, 0.5);\n  --media-bar-hover: hsla(0, 0%, 100%, 0.8);\n  --media-bar-detection: hsla(278, 30%, 48%, 1);\n  --media-bar-detection-highlight: hsla(47, 86%, 47%, 1);\n  --radius: 4px;\n  --main-content-gutter: 24px;\n  --grid-columns: 1fr;\n}\n:root .game2reel {\n  --hub: hsl(49 100% 50%);\n  --hub-hsl: 49 100% 50%;\n  --hub-darker: hsl(49, 100%, 40%);\n  --hub-darker-hsl: 49, 100%, 40%;\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n}\n:root .wdc {\n  --hub: hsl(0 0% 50%);\n  --hub-hsl: 0 0% 50%;\n  --hub-darker: hsl(0, 0%, 0%);\n  --hub-darker-hsl: 0, 0%, 0%;\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n}\n@media only screen and (min-width: 769px) {\n  :root {\n    --main-content-gutter: 36px;\n  }\n}\n@media only screen and (min-width: 1216px) {\n  :root {\n    --main-content-gutter: 48px;\n  }\n}\nbody.dark-theme {\n  --text: hsl(0, 0%, 90%);\n  --text-hsl: 0, 0%, 90%;\n  --text-muted: hsl(0, 0%, 70%);\n  --text-muted-hsl: 0, 0%, 70%;\n  --text-light: hsl(0, 0%, 55%);\n  --text-light-hsl: 0, 0%, 55%;\n  --text-darker: hsl(0, 0%, 100%);\n  --card: hsl(0, 0%, 18%);\n  --card-hsl: 0, 0%, 18%;\n  --card-muted: hsl(0, 0%, 15%);\n  --card-muted-hsl: 0, 0%, 15%;\n  --card-transparent: hsla(0, 0%, 18%, 0.91);\n  --bg: hsl(0, 0%, 10%);\n  --bg-hsl: 0, 0%, 10%;\n  --bg-muted: hsl(0, 0%, 20%);\n  --bg-muted-hsl: 0, 0%, 20%;\n  --bg-white: hsl(0, 0%, 15%);\n  --bg-white-hsl: 0, 0%, 15%;\n  --bg-active: hsla(0, 0%, 100%, 0.1);\n  --link: hsl(0, 0%, 100%);\n}\nbody, .sidebar-panel, .block, .card, nav, header, .mat-card, .mat-dialog-container {\n  transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease;\n}\n/*\n  Usage:\n  @extend %box-shadow;\n*/\n.custom-alert {\n  /*\n  video {\n    outline: 0;\n  }\n\n  .camera-picker-wrapper {\n    margin: 0 0 20px 0;\n  }\n  */\n}\n.custom-alert .all-toggle {\n  display: flex;\n  font-weight: normal;\n  color: var(--text-muted);\n}\n.custom-alert .all-toggle SliderField {\n  margin: 0 12px 24px 0;\n}\n.custom-alert .control-bar {\n  margin: -24px -24px 24px;\n  overflow-x: auto;\n}\n@media only screen and (min-width: 769px) {\n  .custom-alert .control-bar {\n    margin: -24px -36px 24px;\n  }\n}\n@media only screen and (min-width: 1216px) {\n  .custom-alert .control-bar {\n    padding: 0;\n    position: -webkit-sticky;\n    position: sticky;\n    top: 0;\n    z-index: 3;\n  }\n}\n@media only screen and (min-width: 769px) {\n  .custom-alert .grid-container {\n    --columns: 2;\n  }\n}\n.custom-alert .schedule-container {\n  display: flex;\n  flex-direction: column;\n  gap: 24px;\n}\n.custom-alert .schedule-container .slider-container {\n  display: flex;\n  align-items: center;\n  gap: 24px;\n}\n.custom-alert .permission-overview {\n  margin-top: 36px;\n}\n@media only screen and (min-width: 769px) {\n  .custom-alert .permission-overview {\n    margin: 0;\n  }\n}\n.custom-alert p {\n  margin: 0 0 24px;\n}\n.custom-alert .description {\n  font-size: 12px;\n  color: var(--text-muted);\n  font-weight: normal;\n  margin: 0 0 12px 0;\n}\n.custom-alert Badge {\n  display: flex;\n  float: right;\n}\n.custom-alert .transparent {\n  opacity: 0.3;\n}\n.custom-alert .channels-settings {\n  max-height: 445px;\n  overflow-y: auto;\n}\n.custom-alert .body .container {\n  display: flex;\n  flex-direction: column;\n  gap: 24px;\n}\n@media only screen and (min-width: 1024px) {\n  .custom-alert .body .container {\n    flex-direction: row;\n    gap: 36px;\n  }\n}\n.custom-alert .body .container h2 {\n  font-size: 17px;\n  line-height: 24px;\n  margin: 24px 0 12px;\n}\n.custom-alert .body .container .left {\n  display: flex;\n  flex: 1 1 0;\n  flex-direction: column;\n  box-sizing: border-box;\n  border-radius: 4px;\n}\n.custom-alert .body .container .left video {\n  width: 100%;\n  border-top-left-radius: 4px;\n  border-top-right-radius: 4px;\n}\n.custom-alert .body .container .left .row {\n  display: flex;\n  flex: 1;\n  padding: 15px 20px;\n  font-size: 15px;\n  color: var(--text);\n  border-top: 1px solid var(--bg-muted);\n}\n.custom-alert .body .container .left .row > div {\n  display: flex;\n  flex: 0.5;\n}\n.custom-alert .body .container .left .row .title {\n  color: var(--text-muted);\n}\n.custom-alert .body .container .right {\n  flex: 1 1 0;\n}\n@media only screen and (min-width: 1024px) {\n  .custom-alert .body .container .right {\n    padding: 0 0 0 36px;\n  }\n}\n.custom-alert .body .container .right div.box {\n  background: #fff;\n  border: 1px solid var(--bg-muted);\n  color: var(--text-muted);\n  box-sizing: border-box;\n  font-size: 15px;\n  border-radius: 4px;\n}\n.custom-alert .body .container .right div.box .description, .custom-alert .body .container .right div.box .row {\n  padding: 15px 20px;\n}\n.custom-alert .body .container .right div.box .row {\n  display: flex;\n  flex: 1;\n  color: var(--text);\n  border-top: 1px solid var(--bg-muted);\n}\n.custom-alert .body .container .right div.box .row > div {\n  display: flex;\n  flex: 0.5;\n}\n.custom-alert .body .container .right div.box .row .title {\n  color: var(--text-muted);\n}\n.custom-alert .duration {\n  background: var(--card);\n  border: 1px solid var(--bg-muted);\n  box-sizing: border-box;\n  border-radius: var(--radius);\n  padding: 12px 24px;\n}\n.custom-alert .duration + .duration {\n  margin-top: 12px;\n}\n.custom-alert .duration p {\n  font-size: 13px;\n  font-weight: 400;\n  color: var(--text-muted);\n  margin: 0 0 24px;\n}\n.custom-alert .duration .ngx-slider .ngx-slider-pointer {\n  background-color: var(--hub);\n  outline: none;\n  width: 10px;\n  height: 10px;\n  top: -3px;\n}\n.custom-alert .duration .ngx-slider .ngx-slider-selection {\n  background: var(--hub);\n}\n.custom-alert .duration .ngx-slider .ngx-slider-bubble {\n  cursor: default;\n  bottom: 16px;\n  padding: 1px 3px 7px 3px;\n  font-size: 13px;\n}\n.custom-alert .duration .ngx-slider .ngx-slider-tick {\n  text-align: center;\n  cursor: pointer;\n  width: 10px;\n  height: 10px;\n  background: transparent;\n  border-radius: 50%;\n  position: absolute;\n  top: 0;\n  left: 0;\n  margin-left: 11px;\n}\n.custom-alert .duration .ngx-slider .ngx-slider-tick.ngx-slider-selected {\n  background: transparent;\n}\n.custom-alert .duration .ngx-slider .ngx-slider-pointer.ngx-slider-active:after {\n  background-color: #fff;\n  outline: none;\n}\n.custom-alert .duration .ngx-slider .ngx-slider-pointer:after {\n  display: none;\n}\n.custom-alert label textarea.description-input {\n  width: 100%;\n  min-height: auto;\n  resize: none;\n  font-family: inherit;\n  line-height: 24px;\n  overflow-y: auto;\n}\n.custom-alert .actions-bar {\n  display: flex;\n  background: var(--card);\n  padding: 12px 12px;\n  line-height: 36px;\n  border-top: 1px solid rgba(0, 0, 0, 0.07);\n  border-bottom-left-radius: 4px;\n  border-bottom-right-radius: 4px;\n}\n.custom-alert .actions-bar .left {\n  display: flex;\n  flex: auto;\n}\n.custom-alert .actions-bar .left BlockButton {\n  padding: 0 10px 0 0;\n}\n.custom-alert .actions-bar .right {\n  display: flex;\n  flex: auto;\n  justify-content: flex-end;\n}\n.custom-alert .actions-bar .right ButtonField {\n  padding: 0 0 0 10px;\n}\n.custom-alert .actions-bar .download {\n  cursor: pointer;\n  text-decoration: none;\n}\n.modal {\n  width: min(90vw, 1200px) !important;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi9hcHAva2VyYmVyb3Mubmcvc3JjL3Njc3MvX2FwcC52YXJpYWJsZXMuc2NzcyIsInNyYy9hcHAvaG9tZS9hbGVydHMvYmxvY2tzL2N1c3RvbS1hbGVydC9jdXN0b20tYWxlcnQuY29tcG9uZW50LnNjc3MiLCIvYXBwL2tlcmJlcm9zLm5nL3NyYy9hcHAvaG9tZS9hbGVydHMvYmxvY2tzL2N1c3RvbS1hbGVydC9jdXN0b20tYWxlcnQuY29tcG9uZW50LnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBR0E7OztDQUFBO0FBTUE7Ozs7O0NBQUE7QUE2Q0E7Ozs7Q0FBQTtBQVNBOzs7Q0FBQTtBQTJCQTtFQUdFOzs7O0dBQUE7RUFPQSxjQUFBO0VBQ0Esd0JBQUE7RUFDQSxnQ0FBQTtFQUNBLCtCQUFBO0VBQ0EsMkNBQUE7RUFDQSx1QkFBQTtFQUNBLHNCQUFBO0VBQ0EsOEJBQUE7RUFDQSw2QkFBQTtFQUVBLGdDQUFBO0VBQ0EsK0JBQUE7RUFDQSx1Q0FBQTtFQUNBLHNDQUFBO0VBQ0EsMkJBQUE7RUFDQSwwQkFBQTtFQUNBLGtDQUFBO0VBQ0EsaUNBQUE7RUFFQSw0QkFBQTtFQUNBLDJCQUFBO0VBQ0EsbUNBQUE7RUFDQSxrQ0FBQTtFQUVBLHVCQUFBO0VBQ0Esc0JBQUE7RUFDQSw2QkFBQTtFQUNBLDRCQUFBO0VBQ0EsNkJBQUE7RUFDQSw0QkFBQTtFQUNBLDZCQUFBO0VBRUEsd0JBQUE7RUFDQSx1QkFBQTtFQUNBLDZCQUFBO0VBQ0EsNEJBQUE7RUFDQSwyQ0FBQTtFQUVBLDBCQUFBO0VBQ0EseUJBQUE7RUFDQSxpQ0FBQTtFQUNBLGdDQUFBO0VBQ0EsNkJBQUE7RUFDQSxvQ0FBQTtFQUNBLDRCQUFBO0VBQ0Esb0NBQUE7RUFDQSxtQ0FBQTtFQUNBLDRCQUFBO0VBQ0EsMkJBQUE7RUFDQSx5QkFBQTtFQUNBLGdDQUFBO0VBQ0EsK0JBQUE7RUFDQSx3QkFBQTtFQUNBLDBCQUFBO0VBQ0EsaUNBQUE7RUFDQSxnQ0FBQTtFQUNBLHlCQUFBO0VBRUEscUJBQUE7RUFDQSxvQkFBQTtFQUNBLDJCQUFBO0VBQ0EsMEJBQUE7RUFDQSw0QkFBQTtFQUNBLDJCQUFBO0VBQ0EsaUNBQUE7RUFFQSx3RkFBQTtFQUNBLDRFQUFBO0VBRUEsMkZBQUE7RUFFQSx1Q0FBQTtFQUNBLHNDQUFBO0VBQ0Esb0NBQUE7RUFDQSxxQ0FBQTtFQUVBLCtCQUFBO0VBRUEsa0JBQUE7RUFFQSxzQ0FBQTtFQUNBLHVDQUFBO0VBQ0EsK0NBQUE7RUFDQSw0Q0FBQTtFQUNBLHlDQUFBO0VBQ0EsNkNBQUE7RUFDQSxzREFBQTtFQW1DQSxhQUFBO0VBRUEsMkJBQUE7RUFRQSxtQkFBQTtBQ2hJRjtBRHNGRTtFQUNFLHVCQUFBO0VBQ0Esc0JBQUE7RUFDQSxnQ0FBQTtFQUNBLCtCQUFBO0VBQ0EsdUJBQUE7RUFDQSxzQkFBQTtFQUNBLDhCQUFBO0VBQ0EsNkJBQUE7RUFFQSwrRUFBQTtFQUNBLHNGQUFBO0FDckZKO0FEd0ZFO0VBQ0Usb0JBQUE7RUFDQSxtQkFBQTtFQUNBLDRCQUFBO0VBQ0EsMkJBQUE7RUFDQSx1QkFBQTtFQUNBLHNCQUFBO0VBQ0EsOEJBQUE7RUFDQSw2QkFBQTtFQUVBLCtFQUFBO0VBQ0Esc0ZBQUE7QUN2Rko7QUQ1Rkk7RUF1REo7SUF1SUksMkJBQUE7RUM5RkY7QUFDRjtBRDNGSTtFQWlESjtJQTBJSSwyQkFBQTtFQzVGRjtBQUNGO0FEb0dBO0VBQ0UsdUJBQUE7RUFDQSxzQkFBQTtFQUNBLDZCQUFBO0VBQ0EsNEJBQUE7RUFDQSw2QkFBQTtFQUNBLDRCQUFBO0VBQ0EsK0JBQUE7RUFFQSx1QkFBQTtFQUNBLHNCQUFBO0VBQ0EsNkJBQUE7RUFDQSw0QkFBQTtFQUNBLDBDQUFBO0VBRUEscUJBQUE7RUFDQSxvQkFBQTtFQUNBLDJCQUFBO0VBQ0EsMEJBQUE7RUFDQSwyQkFBQTtFQUNBLDBCQUFBO0VBQ0EsbUNBQUE7RUFFQSx3QkFBQTtBQ3BHRjtBRHdHQTtFQUNFLCtFQUFBO0FDckdGO0FEMEdBOzs7Q0FBQTtBRTVRQTtFQWdKRTs7Ozs7Ozs7R0FBQTtBRGtDRjtBQ2pMRTtFQUNFLGFBQUE7RUFDQSxtQkFBQTtFQUNBLHdCQUFBO0FEbUxKO0FDbExJO0VBQ0UscUJBQUE7QURvTE47QUNoTEU7RUFDRSx3QkFBQTtFQUNBLGdCQUFBO0FEa0xKO0FEN0pJO0VFdkJGO0lBR3NCLHdCQUFBO0VEcUx0QjtBQUNGO0FENUpJO0VFN0JGO0lBSXNCLFVBQUE7SUFBWSx3QkFBQTtJQUFBLGdCQUFBO0lBQWtCLE1BQUE7SUFBUSxVQUFBO0VENEw1RDtBQUNGO0FEMUtJO0VFaEJGO0lBQ3NCLFlBQUE7RUQ2THRCO0FBQ0Y7QUMzTEU7RUFDRSxhQUFBO0VBQ0Esc0JBQUE7RUFDQSxTQUFBO0FENkxKO0FDNUxJO0VBQ0UsYUFBQTtFQUNBLG1CQUFBO0VBQ0EsU0FBQTtBRDhMTjtBQzFMRTtFQUNFLGdCQUFBO0FENExKO0FENUxJO0VFREY7SUFFc0IsU0FBQTtFRCtMdEI7QUFDRjtBQzdMRTtFQUNFLGdCQUFBO0FEK0xKO0FDNUxFO0VBQ0UsZUFBQTtFQUNBLHdCQUFBO0VBQ0EsbUJBQUE7RUFDQSxrQkFBQTtBRDhMSjtBQzNMRTtFQUNFLGFBQUE7RUFDQSxZQUFBO0FENkxKO0FDMUxFO0VBQ0UsWUFBQTtBRDRMSjtBQ3pMRTtFQUNFLGlCQUFBO0VBQ0EsZ0JBQUE7QUQyTEo7QUN4TEU7RUFDRSxhQUFBO0VBQ0Esc0JBQUE7RUFDQSxTQUFBO0FEMExKO0FEdk5JO0VFMEJGO0lBS0ksbUJBQUE7SUFDQSxTQUFBO0VENExKO0FBQ0Y7QUMxTEk7RUFDRSxlQUFBO0VBQ0EsaUJBQUE7RUFDQSxtQkFBQTtBRDRMTjtBQ3pMSTtFQUNFLGFBQUE7RUFDQSxXQUFBO0VBQ0Esc0JBQUE7RUFDQSxzQkFBQTtFQUNBLGtCQUFBO0FEMkxOO0FDekxNO0VBQ0UsV0FBQTtFQUNBLDJCQUFBO0VBQ0EsNEJBQUE7QUQyTFI7QUN4TE07RUFDRSxhQUFBO0VBQ0EsT0FBQTtFQUNBLGtCQUFBO0VBQ0EsZUFBQTtFQUNBLGtCQUFBO0VBQ0EscUNBQUE7QUQwTFI7QUN4TFE7RUFDRSxhQUFBO0VBQ0EsU0FBQTtBRDBMVjtBQ3ZMUTtFQUNFLHdCQUFBO0FEeUxWO0FDcExJO0VBQ0UsV0FBQTtBRHNMTjtBRGhRSTtFRXlFQTtJQUVzQixtQkFBQTtFRHlMeEI7QUFDRjtBQ3hMTTtFQUNFLGdCQUFBO0VBQ0EsaUNBQUE7RUFDQSx3QkFBQTtFQUNBLHNCQUFBO0VBQ0EsZUFBQTtFQUNBLGtCQUFBO0FEMExSO0FDeExRO0VBQ0Usa0JBQUE7QUQwTFY7QUN2TFE7RUFDRSxhQUFBO0VBQ0EsT0FBQTtFQUNBLGtCQUFBO0VBQ0EscUNBQUE7QUR5TFY7QUN2TFU7RUFDRSxhQUFBO0VBQ0EsU0FBQTtBRHlMWjtBQ3RMVTtFQUNFLHdCQUFBO0FEd0xaO0FDdktFO0VBQ0UsdUJBQUE7RUFDQSxpQ0FBQTtFQUNBLHNCQUFBO0VBQ0EsNEJBQUE7RUFDQSxrQkFBQTtBRHlLSjtBQ3hLSTtFQUNFLGdCQUFBO0FEMEtOO0FDeEtJO0VBQ0UsZUFBQTtFQUNBLGdCQUFBO0VBQ0Esd0JBQUE7RUFDQSxnQkFBQTtBRDBLTjtBQ3ZLSTtFQUNFLDRCQUFBO0VBQ0EsYUFBQTtFQUNBLFdBQUE7RUFDQSxZQUFBO0VBQ0EsU0FBQTtBRHlLTjtBQ3RLSTtFQUNFLHNCQUFBO0FEd0tOO0FDcktJO0VBQ0UsZUFBQTtFQUNBLFlBQUE7RUFDQSx3QkFBQTtFQUNBLGVBQUE7QUR1S047QUNwS0k7RUFDRSxrQkFBQTtFQUNBLGVBQUE7RUFDQSxXQUFBO0VBQ0EsWUFBQTtFQUNBLHVCQUFBO0VBQ0Esa0JBQUE7RUFDQSxrQkFBQTtFQUNBLE1BQUE7RUFDQSxPQUFBO0VBQ0EsaUJBQUE7QURzS047QUNwS0k7RUFDRSx1QkFBQTtBRHNLTjtBQ25LSTtFQUNFLHNCQUFBO0VBQ0EsYUFBQTtBRHFLTjtBQ2xLSTtFQUNFLGFBQUE7QURvS047QUNoS0U7RUFDRSxXQUFBO0VBQ0EsZ0JBQUE7RUFDQSxZQUFBO0VBQ0Esb0JBQUE7RUFDQSxpQkFBQTtFQUNBLGdCQUFBO0FEa0tKO0FDL0pFO0VBQ0UsYUFBQTtFQUNBLHVCQUFBO0VBQ0Esa0JBQUE7RUFDQSxpQkFBQTtFQUNBLHlDQUFBO0VBQ0EsOEJBQUE7RUFDQSwrQkFBQTtBRGlLSjtBQ2hLSTtFQUNFLGFBQUE7RUFDQSxVQUFBO0FEa0tOO0FDaktNO0VBQ0UsbUJBQUE7QURtS1I7QUNoS0k7RUFDRSxhQUFBO0VBQ0EsVUFBQTtFQUNBLHlCQUFBO0FEa0tOO0FDaktNO0VBQ0UsbUJBQUE7QURtS1I7QUNoS0k7RUFDRSxlQUFBO0VBQ0EscUJBQUE7QURrS047QUM3SkE7RUFDRSxtQ0FBQTtBRGdLRiIsImZpbGUiOiJzcmMvYXBwL2hvbWUvYWxlcnRzL2Jsb2Nrcy9jdXN0b20tYWxlcnQvY3VzdG9tLWFsZXJ0LmNvbXBvbmVudC5zY3NzIiwic291cmNlc0NvbnRlbnQiOlsiXG4vLyA9PT09PT09PT09IEZVTkNUSU9OUyAmIE1JWElOUyA9PT09PT09PT09IC8vXG5cbi8qXG4gIE92ZXJyaWRlIFNBU1MnIGhhbmRsaW5nIG9mIEhTTChhKSBjb2xvciBmdW5jdGlvbnMsIGRvbid0IHRvdWNoIGl0IGFuZCBsZXQgQ1NTIGhhbmRsZSBpdCBpdHNlbGYuXG4gIFRoaXMgd2lsbCBlbmFibGUgdGhlIHRyaWNrIHdpdGggdmFyaWFibGUgYWxwaGEgY2hhbm5lbHMgZm9yIENTUyBjb2xvciB2YXJpYWJsZXMgKHNlZSBiZWxvdykuXG4qL1xuQGZ1bmN0aW9uIGhzbGEoJGFyZ3MuLi4pIHsgQHJldHVybiAjeydoc2xhKCN7JGFyZ3N9KSd9OyB9XG5cbi8qXG4gIEZ1bmN0aW9uIGZvciBkZWZpbmluZyAobm90IG9ubHkpIHZlcnRpY2FsIHJoeXRobSBieSBtdWx0aXBsaWVzIG9mIDEycHhcbiAgICBFeGFtcGxlczpcbiAgICB3aWR0aDogc2l6ZSgyKTsgKGVxdWFscyB0byBcIndpZHRoOiAyNHB4O1wiKVxuICAgIGxpbmUtaGVpZ2h0OiBzaXplKDMpOyAoZXF1YWxzIHRvIFwibGluZS1oZWlnaHQ6IDM2cHg7XCIpXG4qL1xuQGZ1bmN0aW9uIHNpemUoJG11bHRpcGxpZXIpIHtcbiAgQHJldHVybiAkbXVsdGlwbGllciAqIDEycHg7XG59XG5cbi8vIEJ1bG1hIGJyZWFrcG9pbnRzXG4kZ2FwOiAzMnB4O1xuJG1vYmlsZTogNDgwcHg7XG4kdGFibGV0OiA3NjlweDtcbiRkZXNrdG9wOlx0OTYwcHggKyAoMiAqICRnYXApO1xuJHdpZGVzY3JlZW46XHQxMTUycHggKyAoMiAqICRnYXApO1xuJGZ1bGxoZDogMTM0NHB4ICsgKDIgKiAkZ2FwKTtcbiRzdXBlcndpZGU6IDE5MjBweCArICgyICogJGdhcCk7XG4kdWx0cmF3aWRlOiAyNDAwcHggKyAoMiAqICRnYXApO1xuXG4vLyBSZXNwb25zaXZlIG1peGluIChCdWxtYSdzKVxuQG1peGluIGJyZWFrKCRtZWRpYSkge1xuICBAaWYgJG1lZGlhID09IG0ge1xuICAgIEBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogJG1vYmlsZSkgeyBAY29udGVudDsgfVxuICB9XG4gIEBlbHNlIGlmICRtZWRpYSA9PSB0IHtcbiAgICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICR0YWJsZXQpIHsgQGNvbnRlbnQ7IH1cbiAgfVxuICBAZWxzZSBpZiAkbWVkaWEgPT0gZCB7XG4gICAgQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAkZGVza3RvcCkgeyBAY29udGVudDsgfVxuICB9XG4gIEBlbHNlIGlmICRtZWRpYSA9PSB3IHtcbiAgICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICR3aWRlc2NyZWVuKSB7IEBjb250ZW50OyB9XG4gIH1cbiAgQGVsc2UgaWYgJG1lZGlhID09IGYge1xuICAgIEBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogJGZ1bGxoZCkgeyBAY29udGVudDsgfVxuICB9XG4gIEBlbHNlIGlmICRtZWRpYSA9PSBzIHtcbiAgICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICRzdXBlcndpZGUpIHsgQGNvbnRlbnQ7IH1cbiAgfVxuICBAZWxzZSBpZiAkbWVkaWEgPT0gdSB7XG4gICAgQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAkdWx0cmF3aWRlKSB7IEBjb250ZW50OyB9XG4gIH1cbn1cblxuLypcbiAgUmVzcG9uc2l2aXR5IG1peGluIGZvciBjdXN0b20gbWluLXdpZHRoIHN0eWxlc1xuICAgIEV4YW1wbGVzOlxuICAgIEBpbmNsdWRlIGJyZWFrLWZyb20oNDUwcHgpIHsgLi4uIH1cbiovXG5AbWl4aW4gYnJlYWstZnJvbSgkc2l6ZSkge1xuICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICRzaXplKSB7IEBjb250ZW50OyB9XG59XG5cbi8qXG4gIFNoYXJlZCBsb2FkaW5nIHNoaW1tZXIuXG4gIEtlZXAgc2l6ZS9yYWRpdXMvYmFja2dyb3VuZC1jb2xvciBpbiBjb21wb25lbnRzIHNvIHRoZXkgY2FuIG92ZXJyaWRlIHBlci11c2UuXG4qL1xuQG1peGluIGxvYWRpbmctc2hpbW1lcihcbiAgJGR1cmF0aW9uOiAycyxcbiAgJHRpbWluZzogZWFzZS1pbi1vdXQsXG4gICRhbmdsZTogOTBkZWcsXG4gICRzdGFydDogaHNsYSh2YXIoLS1jYXJkLWhzbCksIDAuODIpLFxuICAkbWlkZGxlOiBoc2xhKHZhcigtLXRleHQtbGlnaHQtaHNsKSwgMC4xMiksXG4gICRlbmQ6IGhzbGEodmFyKC0tY2FyZC1oc2wpLCAwLjgyKSxcbiAgJGJhY2tncm91bmQtc2l6ZTogMjAwJSAxMDAlXG4pIHtcbiAgYmFja2dyb3VuZC1pbWFnZTogbGluZWFyLWdyYWRpZW50KFxuICAgICRhbmdsZSxcbiAgICAkc3RhcnQgMCUsXG4gICAgJG1pZGRsZSA1MCUsXG4gICAgJGVuZCAxMDAlXG4gICk7XG4gIGJhY2tncm91bmQtc2l6ZTogJGJhY2tncm91bmQtc2l6ZTtcbiAgYW5pbWF0aW9uOiBsb2FkaW5nLWFuaW1hdGlvbiAkZHVyYXRpb24gJHRpbWluZyBpbmZpbml0ZTtcbiAgd2lsbC1jaGFuZ2U6IGJhY2tncm91bmQtcG9zaXRpb247XG59XG5cblxuLy8gPT09PT09PT09PSBWQVJJQUJMRVMgPT09PT09PT09PSAvL1xuXG46cm9vdCB7XG5cbiAgLy8gLS0tLS0tLS0tLSBDT0xPUlMgLS0tLS0tLS0tLSAvL1xuICAvKlxuICAgIFVzYWdlOlxuICAgIC0gcmVndWxhciBjb2xvcnM6IFwiY29sb3I6IHZhcigtLWh1Yik7XCJcbiAgICAtIHRyYW5zcGFyZW50IGNvbG9yczogXCJjb2xvcjogaHNsYSh2YXIoLS1odWItaHNsKSwgMC4zKTtcIiAobWluZCB0aGUgXCItaHNsXCIgc3VmZml4IGluIHZhcmlhYmxlKVxuICAqL1xuXG4gIC8vIEhVQlxuICAtLWh1YjogIzg0NTY5ZjtcbiAgLS1odWItaHNsOiAyNzgsIDMwJSwgNDglO1xuICAtLWh1Yi1kYXJrZXI6IGhzbCgyNzgsIDM0JSwgMzElKTtcbiAgLS1odWItZGFya2VyLWhzbDogMjc4LCAzNCUsIDMxJTtcbiAgLS1odWItdHJhbnNwYXJlbnQ6IGhzbGEoMjc4LCAzMCUsIDQ4JSwgMC41KTtcbiAgLS1vc3M6IGhzbCgyLCA0OCUsIDM5JSk7XG4gIC0tb3NzLWhzbDogMiwgNDglLCAzOSU7XG4gIC0tb3NzLWRhcmtlcjogaHNsKDIsIDUyJSwgMjUlKTtcbiAgLS1vc3MtZGFya2VyLWhzbDogMiwgNTIlLCAyNSU7XG5cbiAgLS1lbnRlcnByaXNlOiBoc2woMTYyLCAyNCUsIDM4JSk7XG4gIC0tZW50ZXJwcmlzZS1oc2w6IDE2MiwgMjQlLCAzOCU7XG4gIC0tZW50ZXJwcmlzZS1kYXJrZXI6IGhzbCgxNjIsIDI2JSwgMjYlKTtcbiAgLS1lbnRlcnByaXNlLWRhcmtlci1oc2w6IDE2MiwgMjYlLCAyNiU7XG4gIC0tdmF1bHQ6IGhzbCgyMjksIDI1JSwgNDUlKTtcbiAgLS12YXVsdC1oc2w6IDIyOSwgMjUlLCA0NSU7XG4gIC0tdmF1bHQtZGFya2VyOiBoc2woMjMwLCAyOCUsIDMxJSk7XG4gIC0tdmF1bHQtZGFya2VyLWhzbDogMjMwLCAyOCUsIDMxJTtcblxuICAtLXNlY29uZGFyeTogaHNsKDAsIDMlLCA0MSUpO1xuICAtLXNlY29uZGFyeS1oc2w6IDAsIDMlLCA0MSU7XG4gIC0tc2Vjb25kYXJ5LWRhcmtlcjogaHNsKDAsIDMlLCA0OCUpO1xuICAtLXNlY29uZGFyeS1kYXJrZXItaHNsOiAwLCAzJSwgNDglO1xuXG4gIC0tdGV4dDogaHNsKDAsIDMlLCAxNSUpO1xuICAtLXRleHQtaHNsOiAwLCAzJSwgMTUlO1xuICAtLXRleHQtbXV0ZWQ6IGhzbCgwLCAzJSwgNDElKTtcbiAgLS10ZXh0LW11dGVkLWhzbDogMCwgMyUsIDQxJTtcbiAgLS10ZXh0LWxpZ2h0OiBoc2woMCwgNSUsIDYzJSk7XG4gIC0tdGV4dC1saWdodC1oc2w6IDAsIDUlLCA2MyU7XG4gIC0tdGV4dC1kYXJrZXI6IGhzbCgwLCAzJSwgMCUpO1xuXG4gIC0tY2FyZDogaHNsKDAsIDAlLCAxMDAlKTtcbiAgLS1jYXJkLWhzbDogMCwgMCUsIDEwMCU7XG4gIC0tY2FyZC1tdXRlZDogaHNsKDAsIDAlLCA5OCUpO1xuICAtLWNhcmQtbXV0ZWQtaHNsOiAwLCAwJSwgOTglO1xuICAtLWNhcmQtdHJhbnNwYXJlbnQ6IGhzbGEoMCwgMCUsIDEwMCUsIDAuOTEpO1xuXG4gIC0taW5mbzogaHNsKDIwNSwgNzQlLCA1MyUpO1xuICAtLWluZm8taHNsOiAyMDUsIDc0JSwgNTMlO1xuICAtLWluZm8tZGFya2VyOiBoc2woMjA1LCA3MSUsIDQxJSk7XG4gIC0taW5mby1kYXJrZXItaHNsOiAyMDUsIDcxJSwgNDElO1xuICAtLXN1Y2Nlc3M6IGhzbCgxMzEsIDMxJSwgNTIlKTtcbiAgLS1zdWNjZXNzLWxpZ2h0OiBoc2woMTMxLCAxMDAlLCA5MCUpO1xuICAtLXN1Y2Nlc3MtaHNsOiAxMzEsIDMxJSwgNTIlO1xuICAtLXN1Y2Nlc3MtZGFya2VyOiBoc2woMTMwLCAzNSUsIDM5JSk7XG4gIC0tc3VjY2Vzcy1kYXJrZXItaHNsOiAxMzAsIDM1JSwgMzklO1xuICAtLXdhcm5pbmc6IGhzbCg0NywgODYlLCA0NyUpO1xuICAtLXdhcm5pbmctaHNsOiA0NywgODYlLCA0NyU7XG4gIC0tYWxlcnQ6IGhzbCgyLCA1OCUsIDQ4JSk7XG4gIC0tYWxlcnQtZGFya2VyOiBoc2woMiwgNjMlLCAzNiUpO1xuICAtLWFsZXJ0LWRhcmtlci1oc2w6IDIsIDYzJSwgMzYlO1xuICAtLWFsZXJ0LWhzbDogMiwgNTglLCA0OCU7XG4gIC0tZ29sZDogaHNsKDUxLCAxMDAlLCA0OCUpO1xuICAtLWdvbGQtZGFya2VyOiBoc2woNTEsIDEwMCUsIDM2JSk7XG4gIC0tZ29sZC1kYXJrZXItaHNsOiA1MSwgMTAwJSwgMzYlO1xuICAtLWdvbGQtaHNsOiA1MSwgMTAwJSwgNDglO1xuXG4gIC0tYmc6IGhzbCgwLCA1JSwgOTMlKTtcbiAgLS1iZy1oc2w6IDAsIDUlLCA5MyU7XG4gIC0tYmctbXV0ZWQ6IGhzbCgwLCA0JSwgODklKTtcbiAgLS1iZy1tdXRlZC1oc2w6IDAsIDQlLCA4OSU7XG4gIC0tYmctd2hpdGU6IGhzbCgwLCAwJSwgMTAwJSk7XG4gIC0tYmctd2hpdGUtaHNsOiAwLCAwJSwgMTAwJTtcbiAgLS1iZy1hY3RpdmU6IGhzbGEoMCwgMCUsIDAlLCAwLjEpO1xuXG4gIC0tdXBwZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgI2IyNTViNCA1OC4zMyUsIHZhcigtLW9zcykgMTAwJSk7XG4gIC0tdXBwZXItZ3JhZGllbnQtbW9iaWxlOiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsICNiMjU1YjQgMTAwJSk7XG5cbiAgLS1ib3JkZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgaHNsYSgyNzgsIDMwJSwgNDglLCAxKSAwJSwgcmdiKDI0MSwgNDgsIDQxKSAxMDAlKTtcblxuICAtLWRldmljZS1hY3RpdmU6IGhzbGEoMTMxLCAzMSUsIDUyJSwgMSk7XG4gIC0tZGV2aWNlLWluYWN0aXZlOiBoc2xhKDAsIDMlLCA0MSUsIDEpO1xuICAtLWRldmljZS1pZGxlOiBoc2xhKDQ3LCA4NiUsIDQ3JSwgMSk7XG4gIC0tZGV2aWNlLW1vdGlvbjogaHNsYSgyLCA1OCUsIDQ4JSwgMSk7XG5cbiAgLS1tYXJrZXI6IGhzbGEoNDcsIDg2JSwgNDclLCAxKTtcblxuICAtLWxpbms6IHZhcigtLWh1Yik7XG5cbiAgLS1tZWRpYS1jb250cm9sczogaHNsYSgwLCAwJSwgMTAwJSwgMSk7XG4gIC0tbWVkaWEtY29udHJvbHMtYmc6IGhzbGEoMCwgMCUsIDAlLCAxKTtcbiAgLS1tZWRpYS1jb250cm9scy1iZy1saWdodDogaHNsYSgwLCAwJSwgMCUsIDAuNyk7XG4gIC0tbWVkaWEtYmFyLXByb2dyZXNzOiBoc2xhKDAsIDAlLCAxMDAlLCAwLjUpO1xuICAtLW1lZGlhLWJhci1ob3ZlcjogaHNsYSgwLCAwJSwgMTAwJSwgMC44KTtcbiAgLS1tZWRpYS1iYXItZGV0ZWN0aW9uOiBoc2xhKDI3OCwgMzAlLCA0OCUsIDEpO1xuICAtLW1lZGlhLWJhci1kZXRlY3Rpb24taGlnaGxpZ2h0OiBoc2xhKDQ3LCA4NiUsIDQ3JSwgMSk7XG5cbiAgLy8gR0FNRTJSRUVMXG4gIC5nYW1lMnJlZWwge1xuICAgIC0taHViOiBoc2woNDkgMTAwJSA1MCUpO1xuICAgIC0taHViLWhzbDogNDkgMTAwJSA1MCU7XG4gICAgLS1odWItZGFya2VyOiBoc2woNDksIDEwMCUsIDQwJSk7XG4gICAgLS1odWItZGFya2VyLWhzbDogNDksIDEwMCUsIDQwJTtcbiAgICAtLW9zczogaHNsKDIsIDQ4JSwgMzklKTtcbiAgICAtLW9zcy1oc2w6IDIsIDQ4JSwgMzklO1xuICAgIC0tb3NzLWRhcmtlcjogaHNsKDIsIDUyJSwgMjUlKTtcbiAgICAtLW9zcy1kYXJrZXItaHNsOiAyLCA1MiUsIDI1JTtcblxuICAgIC0tdXBwZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG4gICAgLS11cHBlci1ncmFkaWVudC1tb2JpbGU6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG4gIH1cblxuICAud2RjIHtcbiAgICAtLWh1YjogaHNsKDAgMCUgNTAlKTtcbiAgICAtLWh1Yi1oc2w6IDAgMCUgNTAlO1xuICAgIC0taHViLWRhcmtlcjogaHNsKDAsIDAlLCAwJSk7XG4gICAgLS1odWItZGFya2VyLWhzbDogMCwgMCUsIDAlO1xuICAgIC0tb3NzOiBoc2woMiwgNDglLCAzOSUpO1xuICAgIC0tb3NzLWhzbDogMiwgNDglLCAzOSU7XG4gICAgLS1vc3MtZGFya2VyOiBoc2woMiwgNTIlLCAyNSUpO1xuICAgIC0tb3NzLWRhcmtlci1oc2w6IDIsIDUyJSwgMjUlO1xuXG4gICAgLS11cHBlci1ncmFkaWVudDogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCB2YXIoLS1odWItZGFya2VyKSAxMDAlKTtcbiAgICAtLXVwcGVyLWdyYWRpZW50LW1vYmlsZTogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCB2YXIoLS1odWItZGFya2VyKSAxMDAlKTtcbiAgfVxuXG5cblxuICAvLyAtLS0tLS0tLS0tIFVJIC0tLS0tLS0tLS0gLy9cblxuICAtLXJhZGl1czogNHB4O1xuXG4gIC0tbWFpbi1jb250ZW50LWd1dHRlcjogMjRweDsgLy8gbWFyZ2lucyBiZXR3ZWVuIG1haW4gY29udGVudCBhbmQgc2lkZWJhci92aWV3cG9ydFxuICBAaW5jbHVkZSBicmVhayh0KSB7XG4gICAgLS1tYWluLWNvbnRlbnQtZ3V0dGVyOiAzNnB4O1xuICB9XG4gIEBpbmNsdWRlIGJyZWFrKHcpIHtcbiAgICAtLW1haW4tY29udGVudC1ndXR0ZXI6IDQ4cHg7XG4gIH1cblxuICAtLWdyaWQtY29sdW1uczogMWZyO1xuXG59XG5cbi8vID09PT09PT09PT0gREFSSyBUSEVNRSA9PT09PT09PT09IC8vXG5cbmJvZHkuZGFyay10aGVtZSB7XG4gIC0tdGV4dDogaHNsKDAsIDAlLCA5MCUpO1xuICAtLXRleHQtaHNsOiAwLCAwJSwgOTAlO1xuICAtLXRleHQtbXV0ZWQ6IGhzbCgwLCAwJSwgNzAlKTtcbiAgLS10ZXh0LW11dGVkLWhzbDogMCwgMCUsIDcwJTtcbiAgLS10ZXh0LWxpZ2h0OiBoc2woMCwgMCUsIDU1JSk7XG4gIC0tdGV4dC1saWdodC1oc2w6IDAsIDAlLCA1NSU7XG4gIC0tdGV4dC1kYXJrZXI6IGhzbCgwLCAwJSwgMTAwJSk7XG5cbiAgLS1jYXJkOiBoc2woMCwgMCUsIDE4JSk7XG4gIC0tY2FyZC1oc2w6IDAsIDAlLCAxOCU7XG4gIC0tY2FyZC1tdXRlZDogaHNsKDAsIDAlLCAxNSUpO1xuICAtLWNhcmQtbXV0ZWQtaHNsOiAwLCAwJSwgMTUlO1xuICAtLWNhcmQtdHJhbnNwYXJlbnQ6IGhzbGEoMCwgMCUsIDE4JSwgMC45MSk7XG5cbiAgLS1iZzogaHNsKDAsIDAlLCAxMCUpO1xuICAtLWJnLWhzbDogMCwgMCUsIDEwJTtcbiAgLS1iZy1tdXRlZDogaHNsKDAsIDAlLCAyMCUpO1xuICAtLWJnLW11dGVkLWhzbDogMCwgMCUsIDIwJTtcbiAgLS1iZy13aGl0ZTogaHNsKDAsIDAlLCAxNSUpO1xuICAtLWJnLXdoaXRlLWhzbDogMCwgMCUsIDE1JTtcbiAgLS1iZy1hY3RpdmU6IGhzbGEoMCwgMCUsIDEwMCUsIDAuMSk7XG5cbiAgLS1saW5rOiBoc2woMCwgMCUsIDEwMCUpO1xufVxuXG4vLyBUaGVtZSB0cmFuc2l0aW9uIGZvciBzbW9vdGggZGFyayBtb2RlIHN3aXRjaGluZ1xuYm9keSwgLnNpZGViYXItcGFuZWwsIC5ibG9jaywgLmNhcmQsIG5hdiwgaGVhZGVyLCAubWF0LWNhcmQsIC5tYXQtZGlhbG9nLWNvbnRhaW5lciB7XG4gIHRyYW5zaXRpb246IGJhY2tncm91bmQtY29sb3IgMC4zcyBlYXNlLCBjb2xvciAwLjNzIGVhc2UsIGJvcmRlci1jb2xvciAwLjNzIGVhc2U7XG59XG5cblxuLy8gPT09PT09PT09PSBQTEFDRUhPTERFUlMgPT09PT09PT09PSAvL1xuLypcbiAgVXNhZ2U6XG4gIEBleHRlbmQgJWJveC1zaGFkb3c7XG4qL1xuXG4lY2FyZC1oZWFkZXItc2hhZG93IHtcbiAgYm94LXNoYWRvdzogMCAxcHggMXB4IHJnYmEoMCwgMCwgMCwgMC4wNyk7XG59XG5cbiVjYXJkLWZvb3Rlci1zaGFkb3cge1xuICBib3gtc2hhZG93OiAwIC0xcHggMXB4IHJnYmEoMCwgMCwgMCwgMC4wNyk7XG59XG5cbiVib3gtc2hhZG93IHtcbiAgYm94LXNoYWRvdzogMHB4IDRweCA0cHggcmdiYSgwLCAwLCAwLCAwLjAzKTtcbn1cblxuJWJveC1zaGFkb3ctYmlnZ2VyIHtcbiAgYm94LXNoYWRvdzogMHB4IDRweCAzNHB4IHJnYmEoMCwgMCwgMCwgMC4wNCksIDBweCAzcHggNHB4IHJnYmEoMCwgMCwgMCwgMC4xKTtcbn1cblxuJW1vZGFsLXNoYWRvdyB7XG4gIGJveC1zaGFkb3c6IDBweCA0cHggMzRweCByZ2JhKDAsIDAsIDAsIDAuMjQpLCAwcHggM3B4IDRweCByZ2JhKDAsIDAsIDAsIDAuMik7XG59XG5cbiV0Zngge1xuICB0cmFuc2l0aW9uOiBhbGwgMC4xcztcbn1cblxuJXRleHQtZWxsaXBzaXMge1xuICBvdmVyZmxvdzogaGlkZGVuO1xuICB0ZXh0LW92ZXJmbG93OiBlbGxpcHNpcztcbiAgd2hpdGUtc3BhY2U6IG5vd3JhcDtcbn1cblxuLy8gTWl4aW4gZm9yIGNvbW1vbiBmbGV4IHN0eWxlc1xuQG1peGluIGZsZXgtc3BhY2Uge1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWJldHdlZW47XG59XG5cbkBtaXhpbiBmbGV4LWNlbnRlciB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGp1c3RpZnktY29udGVudDogY2VudGVyO1xufVxuXG4vLyBNaXhpbiBmb3IgYnV0dG9uIHN0eWxlc1xuQG1peGluIGJ1dHRvbi1zdHlsZXMoJGJnLWNvbG9yLCAkYm9yZGVyLWNvbG9yKSB7XG4gIHBhZGRpbmc6IHNpemUoMC4yNSkgc2l6ZSgxKTtcbiAgYm94LXNpemluZzogYm9yZGVyLWJveDtcbiAgYmFja2dyb3VuZC1jb2xvcjogJGJnLWNvbG9yO1xuICBjb2xvcjogdmFyKC0tY2FyZCk7XG4gIGJvcmRlci1yYWRpdXM6IHZhcigtLXJhZGl1cyk7XG4gIGJvcmRlci1ib3R0b206IDJweCBzb2xpZCAkYm9yZGVyLWNvbG9yO1xuICB0cmFuc2l0aW9uOiBiYWNrZ3JvdW5kLWNvbG9yIDAuM3M7XG4gIGN1cnNvcjogcG9pbnRlcjtcbn1cblxuLy8gTWl4aW4gZm9yIGljb24gc3R5bGVzXG5AbWl4aW4gaWNvbi1zdHlsZXMge1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgaGVpZ2h0OiBzaXplKDEpO1xuICB3aWR0aDogc2l6ZSgxKTtcbn1cblxuLy8gTWl4aW4gZm9yIGhvdmVyIHN0eWxlc1xuQG1peGluIGhvdmVyLXN0eWxlcygkYmctY29sb3IpIHtcbiAgJjpob3ZlciB7XG4gICAgYm9yZGVyOiAwO1xuICAgIGJhY2tncm91bmQtY29sb3I6ICRiZy1jb2xvcjtcbiAgfVxufVxuXG5AbWl4aW4gZWRpdC1idXR0b257XG4gIGNvbG9yOiB2YXIoLS1odWIpO1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgU3ZnSWNvbntcbiAgICBjdXJzb3I6IHBvaW50ZXI7XG4gICAgaGVpZ2h0OiBzaXplKDEuMjUpO1xuICAgIHdpZHRoOiBzaXplKDEuMjUpO1xuICAgICY6aG92ZXIsICYuLS1hY3RpdmV7XG4gICAgICBjb2xvcjogdmFyKC0taHViLWRhcmtlcik7XG4gICAgfVxuICB9XG59XG4iLCIvKlxuICBPdmVycmlkZSBTQVNTJyBoYW5kbGluZyBvZiBIU0woYSkgY29sb3IgZnVuY3Rpb25zLCBkb24ndCB0b3VjaCBpdCBhbmQgbGV0IENTUyBoYW5kbGUgaXQgaXRzZWxmLlxuICBUaGlzIHdpbGwgZW5hYmxlIHRoZSB0cmljayB3aXRoIHZhcmlhYmxlIGFscGhhIGNoYW5uZWxzIGZvciBDU1MgY29sb3IgdmFyaWFibGVzIChzZWUgYmVsb3cpLlxuKi9cbi8qXG4gIEZ1bmN0aW9uIGZvciBkZWZpbmluZyAobm90IG9ubHkpIHZlcnRpY2FsIHJoeXRobSBieSBtdWx0aXBsaWVzIG9mIDEycHhcbiAgICBFeGFtcGxlczpcbiAgICB3aWR0aDogc2l6ZSgyKTsgKGVxdWFscyB0byBcIndpZHRoOiAyNHB4O1wiKVxuICAgIGxpbmUtaGVpZ2h0OiBzaXplKDMpOyAoZXF1YWxzIHRvIFwibGluZS1oZWlnaHQ6IDM2cHg7XCIpXG4qL1xuLypcbiAgUmVzcG9uc2l2aXR5IG1peGluIGZvciBjdXN0b20gbWluLXdpZHRoIHN0eWxlc1xuICAgIEV4YW1wbGVzOlxuICAgIEBpbmNsdWRlIGJyZWFrLWZyb20oNDUwcHgpIHsgLi4uIH1cbiovXG4vKlxuICBTaGFyZWQgbG9hZGluZyBzaGltbWVyLlxuICBLZWVwIHNpemUvcmFkaXVzL2JhY2tncm91bmQtY29sb3IgaW4gY29tcG9uZW50cyBzbyB0aGV5IGNhbiBvdmVycmlkZSBwZXItdXNlLlxuKi9cbjpyb290IHtcbiAgLypcbiAgICBVc2FnZTpcbiAgICAtIHJlZ3VsYXIgY29sb3JzOiBcImNvbG9yOiB2YXIoLS1odWIpO1wiXG4gICAgLSB0cmFuc3BhcmVudCBjb2xvcnM6IFwiY29sb3I6IGhzbGEodmFyKC0taHViLWhzbCksIDAuMyk7XCIgKG1pbmQgdGhlIFwiLWhzbFwiIHN1ZmZpeCBpbiB2YXJpYWJsZSlcbiAgKi9cbiAgLS1odWI6ICM4NDU2OWY7XG4gIC0taHViLWhzbDogMjc4LCAzMCUsIDQ4JTtcbiAgLS1odWItZGFya2VyOiBoc2woMjc4LCAzNCUsIDMxJSk7XG4gIC0taHViLWRhcmtlci1oc2w6IDI3OCwgMzQlLCAzMSU7XG4gIC0taHViLXRyYW5zcGFyZW50OiBoc2xhKDI3OCwgMzAlLCA0OCUsIDAuNSk7XG4gIC0tb3NzOiBoc2woMiwgNDglLCAzOSUpO1xuICAtLW9zcy1oc2w6IDIsIDQ4JSwgMzklO1xuICAtLW9zcy1kYXJrZXI6IGhzbCgyLCA1MiUsIDI1JSk7XG4gIC0tb3NzLWRhcmtlci1oc2w6IDIsIDUyJSwgMjUlO1xuICAtLWVudGVycHJpc2U6IGhzbCgxNjIsIDI0JSwgMzglKTtcbiAgLS1lbnRlcnByaXNlLWhzbDogMTYyLCAyNCUsIDM4JTtcbiAgLS1lbnRlcnByaXNlLWRhcmtlcjogaHNsKDE2MiwgMjYlLCAyNiUpO1xuICAtLWVudGVycHJpc2UtZGFya2VyLWhzbDogMTYyLCAyNiUsIDI2JTtcbiAgLS12YXVsdDogaHNsKDIyOSwgMjUlLCA0NSUpO1xuICAtLXZhdWx0LWhzbDogMjI5LCAyNSUsIDQ1JTtcbiAgLS12YXVsdC1kYXJrZXI6IGhzbCgyMzAsIDI4JSwgMzElKTtcbiAgLS12YXVsdC1kYXJrZXItaHNsOiAyMzAsIDI4JSwgMzElO1xuICAtLXNlY29uZGFyeTogaHNsKDAsIDMlLCA0MSUpO1xuICAtLXNlY29uZGFyeS1oc2w6IDAsIDMlLCA0MSU7XG4gIC0tc2Vjb25kYXJ5LWRhcmtlcjogaHNsKDAsIDMlLCA0OCUpO1xuICAtLXNlY29uZGFyeS1kYXJrZXItaHNsOiAwLCAzJSwgNDglO1xuICAtLXRleHQ6IGhzbCgwLCAzJSwgMTUlKTtcbiAgLS10ZXh0LWhzbDogMCwgMyUsIDE1JTtcbiAgLS10ZXh0LW11dGVkOiBoc2woMCwgMyUsIDQxJSk7XG4gIC0tdGV4dC1tdXRlZC1oc2w6IDAsIDMlLCA0MSU7XG4gIC0tdGV4dC1saWdodDogaHNsKDAsIDUlLCA2MyUpO1xuICAtLXRleHQtbGlnaHQtaHNsOiAwLCA1JSwgNjMlO1xuICAtLXRleHQtZGFya2VyOiBoc2woMCwgMyUsIDAlKTtcbiAgLS1jYXJkOiBoc2woMCwgMCUsIDEwMCUpO1xuICAtLWNhcmQtaHNsOiAwLCAwJSwgMTAwJTtcbiAgLS1jYXJkLW11dGVkOiBoc2woMCwgMCUsIDk4JSk7XG4gIC0tY2FyZC1tdXRlZC1oc2w6IDAsIDAlLCA5OCU7XG4gIC0tY2FyZC10cmFuc3BhcmVudDogaHNsYSgwLCAwJSwgMTAwJSwgMC45MSk7XG4gIC0taW5mbzogaHNsKDIwNSwgNzQlLCA1MyUpO1xuICAtLWluZm8taHNsOiAyMDUsIDc0JSwgNTMlO1xuICAtLWluZm8tZGFya2VyOiBoc2woMjA1LCA3MSUsIDQxJSk7XG4gIC0taW5mby1kYXJrZXItaHNsOiAyMDUsIDcxJSwgNDElO1xuICAtLXN1Y2Nlc3M6IGhzbCgxMzEsIDMxJSwgNTIlKTtcbiAgLS1zdWNjZXNzLWxpZ2h0OiBoc2woMTMxLCAxMDAlLCA5MCUpO1xuICAtLXN1Y2Nlc3MtaHNsOiAxMzEsIDMxJSwgNTIlO1xuICAtLXN1Y2Nlc3MtZGFya2VyOiBoc2woMTMwLCAzNSUsIDM5JSk7XG4gIC0tc3VjY2Vzcy1kYXJrZXItaHNsOiAxMzAsIDM1JSwgMzklO1xuICAtLXdhcm5pbmc6IGhzbCg0NywgODYlLCA0NyUpO1xuICAtLXdhcm5pbmctaHNsOiA0NywgODYlLCA0NyU7XG4gIC0tYWxlcnQ6IGhzbCgyLCA1OCUsIDQ4JSk7XG4gIC0tYWxlcnQtZGFya2VyOiBoc2woMiwgNjMlLCAzNiUpO1xuICAtLWFsZXJ0LWRhcmtlci1oc2w6IDIsIDYzJSwgMzYlO1xuICAtLWFsZXJ0LWhzbDogMiwgNTglLCA0OCU7XG4gIC0tZ29sZDogaHNsKDUxLCAxMDAlLCA0OCUpO1xuICAtLWdvbGQtZGFya2VyOiBoc2woNTEsIDEwMCUsIDM2JSk7XG4gIC0tZ29sZC1kYXJrZXItaHNsOiA1MSwgMTAwJSwgMzYlO1xuICAtLWdvbGQtaHNsOiA1MSwgMTAwJSwgNDglO1xuICAtLWJnOiBoc2woMCwgNSUsIDkzJSk7XG4gIC0tYmctaHNsOiAwLCA1JSwgOTMlO1xuICAtLWJnLW11dGVkOiBoc2woMCwgNCUsIDg5JSk7XG4gIC0tYmctbXV0ZWQtaHNsOiAwLCA0JSwgODklO1xuICAtLWJnLXdoaXRlOiBoc2woMCwgMCUsIDEwMCUpO1xuICAtLWJnLXdoaXRlLWhzbDogMCwgMCUsIDEwMCU7XG4gIC0tYmctYWN0aXZlOiBoc2xhKDAsIDAlLCAwJSwgMC4xKTtcbiAgLS11cHBlci1ncmFkaWVudDogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCAjYjI1NWI0IDU4LjMzJSwgdmFyKC0tb3NzKSAxMDAlKTtcbiAgLS11cHBlci1ncmFkaWVudC1tb2JpbGU6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgI2IyNTViNCAxMDAlKTtcbiAgLS1ib3JkZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgaHNsYSgyNzgsIDMwJSwgNDglLCAxKSAwJSwgcmdiKDI0MSwgNDgsIDQxKSAxMDAlKTtcbiAgLS1kZXZpY2UtYWN0aXZlOiBoc2xhKDEzMSwgMzElLCA1MiUsIDEpO1xuICAtLWRldmljZS1pbmFjdGl2ZTogaHNsYSgwLCAzJSwgNDElLCAxKTtcbiAgLS1kZXZpY2UtaWRsZTogaHNsYSg0NywgODYlLCA0NyUsIDEpO1xuICAtLWRldmljZS1tb3Rpb246IGhzbGEoMiwgNTglLCA0OCUsIDEpO1xuICAtLW1hcmtlcjogaHNsYSg0NywgODYlLCA0NyUsIDEpO1xuICAtLWxpbms6IHZhcigtLWh1Yik7XG4gIC0tbWVkaWEtY29udHJvbHM6IGhzbGEoMCwgMCUsIDEwMCUsIDEpO1xuICAtLW1lZGlhLWNvbnRyb2xzLWJnOiBoc2xhKDAsIDAlLCAwJSwgMSk7XG4gIC0tbWVkaWEtY29udHJvbHMtYmctbGlnaHQ6IGhzbGEoMCwgMCUsIDAlLCAwLjcpO1xuICAtLW1lZGlhLWJhci1wcm9ncmVzczogaHNsYSgwLCAwJSwgMTAwJSwgMC41KTtcbiAgLS1tZWRpYS1iYXItaG92ZXI6IGhzbGEoMCwgMCUsIDEwMCUsIDAuOCk7XG4gIC0tbWVkaWEtYmFyLWRldGVjdGlvbjogaHNsYSgyNzgsIDMwJSwgNDglLCAxKTtcbiAgLS1tZWRpYS1iYXItZGV0ZWN0aW9uLWhpZ2hsaWdodDogaHNsYSg0NywgODYlLCA0NyUsIDEpO1xuICAtLXJhZGl1czogNHB4O1xuICAtLW1haW4tY29udGVudC1ndXR0ZXI6IDI0cHg7XG4gIC0tZ3JpZC1jb2x1bW5zOiAxZnI7XG59XG46cm9vdCAuZ2FtZTJyZWVsIHtcbiAgLS1odWI6IGhzbCg0OSAxMDAlIDUwJSk7XG4gIC0taHViLWhzbDogNDkgMTAwJSA1MCU7XG4gIC0taHViLWRhcmtlcjogaHNsKDQ5LCAxMDAlLCA0MCUpO1xuICAtLWh1Yi1kYXJrZXItaHNsOiA0OSwgMTAwJSwgNDAlO1xuICAtLW9zczogaHNsKDIsIDQ4JSwgMzklKTtcbiAgLS1vc3MtaHNsOiAyLCA0OCUsIDM5JTtcbiAgLS1vc3MtZGFya2VyOiBoc2woMiwgNTIlLCAyNSUpO1xuICAtLW9zcy1kYXJrZXItaHNsOiAyLCA1MiUsIDI1JTtcbiAgLS11cHBlci1ncmFkaWVudDogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCB2YXIoLS1odWItZGFya2VyKSAxMDAlKTtcbiAgLS11cHBlci1ncmFkaWVudC1tb2JpbGU6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG59XG46cm9vdCAud2RjIHtcbiAgLS1odWI6IGhzbCgwIDAlIDUwJSk7XG4gIC0taHViLWhzbDogMCAwJSA1MCU7XG4gIC0taHViLWRhcmtlcjogaHNsKDAsIDAlLCAwJSk7XG4gIC0taHViLWRhcmtlci1oc2w6IDAsIDAlLCAwJTtcbiAgLS1vc3M6IGhzbCgyLCA0OCUsIDM5JSk7XG4gIC0tb3NzLWhzbDogMiwgNDglLCAzOSU7XG4gIC0tb3NzLWRhcmtlcjogaHNsKDIsIDUyJSwgMjUlKTtcbiAgLS1vc3MtZGFya2VyLWhzbDogMiwgNTIlLCAyNSU7XG4gIC0tdXBwZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG4gIC0tdXBwZXItZ3JhZGllbnQtbW9iaWxlOiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsIHZhcigtLWh1Yi1kYXJrZXIpIDEwMCUpO1xufVxuQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiA3NjlweCkge1xuICA6cm9vdCB7XG4gICAgLS1tYWluLWNvbnRlbnQtZ3V0dGVyOiAzNnB4O1xuICB9XG59XG5AbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6IDEyMTZweCkge1xuICA6cm9vdCB7XG4gICAgLS1tYWluLWNvbnRlbnQtZ3V0dGVyOiA0OHB4O1xuICB9XG59XG5cbmJvZHkuZGFyay10aGVtZSB7XG4gIC0tdGV4dDogaHNsKDAsIDAlLCA5MCUpO1xuICAtLXRleHQtaHNsOiAwLCAwJSwgOTAlO1xuICAtLXRleHQtbXV0ZWQ6IGhzbCgwLCAwJSwgNzAlKTtcbiAgLS10ZXh0LW11dGVkLWhzbDogMCwgMCUsIDcwJTtcbiAgLS10ZXh0LWxpZ2h0OiBoc2woMCwgMCUsIDU1JSk7XG4gIC0tdGV4dC1saWdodC1oc2w6IDAsIDAlLCA1NSU7XG4gIC0tdGV4dC1kYXJrZXI6IGhzbCgwLCAwJSwgMTAwJSk7XG4gIC0tY2FyZDogaHNsKDAsIDAlLCAxOCUpO1xuICAtLWNhcmQtaHNsOiAwLCAwJSwgMTglO1xuICAtLWNhcmQtbXV0ZWQ6IGhzbCgwLCAwJSwgMTUlKTtcbiAgLS1jYXJkLW11dGVkLWhzbDogMCwgMCUsIDE1JTtcbiAgLS1jYXJkLXRyYW5zcGFyZW50OiBoc2xhKDAsIDAlLCAxOCUsIDAuOTEpO1xuICAtLWJnOiBoc2woMCwgMCUsIDEwJSk7XG4gIC0tYmctaHNsOiAwLCAwJSwgMTAlO1xuICAtLWJnLW11dGVkOiBoc2woMCwgMCUsIDIwJSk7XG4gIC0tYmctbXV0ZWQtaHNsOiAwLCAwJSwgMjAlO1xuICAtLWJnLXdoaXRlOiBoc2woMCwgMCUsIDE1JSk7XG4gIC0tYmctd2hpdGUtaHNsOiAwLCAwJSwgMTUlO1xuICAtLWJnLWFjdGl2ZTogaHNsYSgwLCAwJSwgMTAwJSwgMC4xKTtcbiAgLS1saW5rOiBoc2woMCwgMCUsIDEwMCUpO1xufVxuXG5ib2R5LCAuc2lkZWJhci1wYW5lbCwgLmJsb2NrLCAuY2FyZCwgbmF2LCBoZWFkZXIsIC5tYXQtY2FyZCwgLm1hdC1kaWFsb2ctY29udGFpbmVyIHtcbiAgdHJhbnNpdGlvbjogYmFja2dyb3VuZC1jb2xvciAwLjNzIGVhc2UsIGNvbG9yIDAuM3MgZWFzZSwgYm9yZGVyLWNvbG9yIDAuM3MgZWFzZTtcbn1cblxuLypcbiAgVXNhZ2U6XG4gIEBleHRlbmQgJWJveC1zaGFkb3c7XG4qL1xuLmN1c3RvbS1hbGVydCB7XG4gIC8qXG4gIHZpZGVvIHtcbiAgICBvdXRsaW5lOiAwO1xuICB9XG5cbiAgLmNhbWVyYS1waWNrZXItd3JhcHBlciB7XG4gICAgbWFyZ2luOiAwIDAgMjBweCAwO1xuICB9XG4gICovXG59XG4uY3VzdG9tLWFsZXJ0IC5hbGwtdG9nZ2xlIHtcbiAgZGlzcGxheTogZmxleDtcbiAgZm9udC13ZWlnaHQ6IG5vcm1hbDtcbiAgY29sb3I6IHZhcigtLXRleHQtbXV0ZWQpO1xufVxuLmN1c3RvbS1hbGVydCAuYWxsLXRvZ2dsZSBTbGlkZXJGaWVsZCB7XG4gIG1hcmdpbjogMCAxMnB4IDI0cHggMDtcbn1cbi5jdXN0b20tYWxlcnQgLmNvbnRyb2wtYmFyIHtcbiAgbWFyZ2luOiAtMjRweCAtMjRweCAyNHB4O1xuICBvdmVyZmxvdy14OiBhdXRvO1xufVxuQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiA3NjlweCkge1xuICAuY3VzdG9tLWFsZXJ0IC5jb250cm9sLWJhciB7XG4gICAgbWFyZ2luOiAtMjRweCAtMzZweCAyNHB4O1xuICB9XG59XG5AbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6IDEyMTZweCkge1xuICAuY3VzdG9tLWFsZXJ0IC5jb250cm9sLWJhciB7XG4gICAgcGFkZGluZzogMDtcbiAgICBwb3NpdGlvbjogc3RpY2t5O1xuICAgIHRvcDogMDtcbiAgICB6LWluZGV4OiAzO1xuICB9XG59XG5AbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6IDc2OXB4KSB7XG4gIC5jdXN0b20tYWxlcnQgLmdyaWQtY29udGFpbmVyIHtcbiAgICAtLWNvbHVtbnM6IDI7XG4gIH1cbn1cbi5jdXN0b20tYWxlcnQgLnNjaGVkdWxlLWNvbnRhaW5lciB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gIGdhcDogMjRweDtcbn1cbi5jdXN0b20tYWxlcnQgLnNjaGVkdWxlLWNvbnRhaW5lciAuc2xpZGVyLWNvbnRhaW5lciB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGdhcDogMjRweDtcbn1cbi5jdXN0b20tYWxlcnQgLnBlcm1pc3Npb24tb3ZlcnZpZXcge1xuICBtYXJnaW4tdG9wOiAzNnB4O1xufVxuQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiA3NjlweCkge1xuICAuY3VzdG9tLWFsZXJ0IC5wZXJtaXNzaW9uLW92ZXJ2aWV3IHtcbiAgICBtYXJnaW46IDA7XG4gIH1cbn1cbi5jdXN0b20tYWxlcnQgcCB7XG4gIG1hcmdpbjogMCAwIDI0cHg7XG59XG4uY3VzdG9tLWFsZXJ0IC5kZXNjcmlwdGlvbiB7XG4gIGZvbnQtc2l6ZTogMTJweDtcbiAgY29sb3I6IHZhcigtLXRleHQtbXV0ZWQpO1xuICBmb250LXdlaWdodDogbm9ybWFsO1xuICBtYXJnaW46IDAgMCAxMnB4IDA7XG59XG4uY3VzdG9tLWFsZXJ0IEJhZGdlIHtcbiAgZGlzcGxheTogZmxleDtcbiAgZmxvYXQ6IHJpZ2h0O1xufVxuLmN1c3RvbS1hbGVydCAudHJhbnNwYXJlbnQge1xuICBvcGFjaXR5OiAwLjM7XG59XG4uY3VzdG9tLWFsZXJ0IC5jaGFubmVscy1zZXR0aW5ncyB7XG4gIG1heC1oZWlnaHQ6IDQ0NXB4O1xuICBvdmVyZmxvdy15OiBhdXRvO1xufVxuLmN1c3RvbS1hbGVydCAuYm9keSAuY29udGFpbmVyIHtcbiAgZGlzcGxheTogZmxleDtcbiAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgZ2FwOiAyNHB4O1xufVxuQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAxMDI0cHgpIHtcbiAgLmN1c3RvbS1hbGVydCAuYm9keSAuY29udGFpbmVyIHtcbiAgICBmbGV4LWRpcmVjdGlvbjogcm93O1xuICAgIGdhcDogMzZweDtcbiAgfVxufVxuLmN1c3RvbS1hbGVydCAuYm9keSAuY29udGFpbmVyIGgyIHtcbiAgZm9udC1zaXplOiAxN3B4O1xuICBsaW5lLWhlaWdodDogMjRweDtcbiAgbWFyZ2luOiAyNHB4IDAgMTJweDtcbn1cbi5jdXN0b20tYWxlcnQgLmJvZHkgLmNvbnRhaW5lciAubGVmdCB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGZsZXg6IDEgMSAwO1xuICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICBib3gtc2l6aW5nOiBib3JkZXItYm94O1xuICBib3JkZXItcmFkaXVzOiA0cHg7XG59XG4uY3VzdG9tLWFsZXJ0IC5ib2R5IC5jb250YWluZXIgLmxlZnQgdmlkZW8ge1xuICB3aWR0aDogMTAwJTtcbiAgYm9yZGVyLXRvcC1sZWZ0LXJhZGl1czogNHB4O1xuICBib3JkZXItdG9wLXJpZ2h0LXJhZGl1czogNHB4O1xufVxuLmN1c3RvbS1hbGVydCAuYm9keSAuY29udGFpbmVyIC5sZWZ0IC5yb3cge1xuICBkaXNwbGF5OiBmbGV4O1xuICBmbGV4OiAxO1xuICBwYWRkaW5nOiAxNXB4IDIwcHg7XG4gIGZvbnQtc2l6ZTogMTVweDtcbiAgY29sb3I6IHZhcigtLXRleHQpO1xuICBib3JkZXItdG9wOiAxcHggc29saWQgdmFyKC0tYmctbXV0ZWQpO1xufVxuLmN1c3RvbS1hbGVydCAuYm9keSAuY29udGFpbmVyIC5sZWZ0IC5yb3cgPiBkaXYge1xuICBkaXNwbGF5OiBmbGV4O1xuICBmbGV4OiAwLjU7XG59XG4uY3VzdG9tLWFsZXJ0IC5ib2R5IC5jb250YWluZXIgLmxlZnQgLnJvdyAudGl0bGUge1xuICBjb2xvcjogdmFyKC0tdGV4dC1tdXRlZCk7XG59XG4uY3VzdG9tLWFsZXJ0IC5ib2R5IC5jb250YWluZXIgLnJpZ2h0IHtcbiAgZmxleDogMSAxIDA7XG59XG5AbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6IDEwMjRweCkge1xuICAuY3VzdG9tLWFsZXJ0IC5ib2R5IC5jb250YWluZXIgLnJpZ2h0IHtcbiAgICBwYWRkaW5nOiAwIDAgMCAzNnB4O1xuICB9XG59XG4uY3VzdG9tLWFsZXJ0IC5ib2R5IC5jb250YWluZXIgLnJpZ2h0IGRpdi5ib3gge1xuICBiYWNrZ3JvdW5kOiAjZmZmO1xuICBib3JkZXI6IDFweCBzb2xpZCB2YXIoLS1iZy1tdXRlZCk7XG4gIGNvbG9yOiB2YXIoLS10ZXh0LW11dGVkKTtcbiAgYm94LXNpemluZzogYm9yZGVyLWJveDtcbiAgZm9udC1zaXplOiAxNXB4O1xuICBib3JkZXItcmFkaXVzOiA0cHg7XG59XG4uY3VzdG9tLWFsZXJ0IC5ib2R5IC5jb250YWluZXIgLnJpZ2h0IGRpdi5ib3ggLmRlc2NyaXB0aW9uLCAuY3VzdG9tLWFsZXJ0IC5ib2R5IC5jb250YWluZXIgLnJpZ2h0IGRpdi5ib3ggLnJvdyB7XG4gIHBhZGRpbmc6IDE1cHggMjBweDtcbn1cbi5jdXN0b20tYWxlcnQgLmJvZHkgLmNvbnRhaW5lciAucmlnaHQgZGl2LmJveCAucm93IHtcbiAgZGlzcGxheTogZmxleDtcbiAgZmxleDogMTtcbiAgY29sb3I6IHZhcigtLXRleHQpO1xuICBib3JkZXItdG9wOiAxcHggc29saWQgdmFyKC0tYmctbXV0ZWQpO1xufVxuLmN1c3RvbS1hbGVydCAuYm9keSAuY29udGFpbmVyIC5yaWdodCBkaXYuYm94IC5yb3cgPiBkaXYge1xuICBkaXNwbGF5OiBmbGV4O1xuICBmbGV4OiAwLjU7XG59XG4uY3VzdG9tLWFsZXJ0IC5ib2R5IC5jb250YWluZXIgLnJpZ2h0IGRpdi5ib3ggLnJvdyAudGl0bGUge1xuICBjb2xvcjogdmFyKC0tdGV4dC1tdXRlZCk7XG59XG4uY3VzdG9tLWFsZXJ0IC5kdXJhdGlvbiB7XG4gIGJhY2tncm91bmQ6IHZhcigtLWNhcmQpO1xuICBib3JkZXI6IDFweCBzb2xpZCB2YXIoLS1iZy1tdXRlZCk7XG4gIGJveC1zaXppbmc6IGJvcmRlci1ib3g7XG4gIGJvcmRlci1yYWRpdXM6IHZhcigtLXJhZGl1cyk7XG4gIHBhZGRpbmc6IDEycHggMjRweDtcbn1cbi5jdXN0b20tYWxlcnQgLmR1cmF0aW9uICsgLmR1cmF0aW9uIHtcbiAgbWFyZ2luLXRvcDogMTJweDtcbn1cbi5jdXN0b20tYWxlcnQgLmR1cmF0aW9uIHAge1xuICBmb250LXNpemU6IDEzcHg7XG4gIGZvbnQtd2VpZ2h0OiA0MDA7XG4gIGNvbG9yOiB2YXIoLS10ZXh0LW11dGVkKTtcbiAgbWFyZ2luOiAwIDAgMjRweDtcbn1cbi5jdXN0b20tYWxlcnQgLmR1cmF0aW9uIC5uZ3gtc2xpZGVyIC5uZ3gtc2xpZGVyLXBvaW50ZXIge1xuICBiYWNrZ3JvdW5kLWNvbG9yOiB2YXIoLS1odWIpO1xuICBvdXRsaW5lOiBub25lO1xuICB3aWR0aDogMTBweDtcbiAgaGVpZ2h0OiAxMHB4O1xuICB0b3A6IC0zcHg7XG59XG4uY3VzdG9tLWFsZXJ0IC5kdXJhdGlvbiAubmd4LXNsaWRlciAubmd4LXNsaWRlci1zZWxlY3Rpb24ge1xuICBiYWNrZ3JvdW5kOiB2YXIoLS1odWIpO1xufVxuLmN1c3RvbS1hbGVydCAuZHVyYXRpb24gLm5neC1zbGlkZXIgLm5neC1zbGlkZXItYnViYmxlIHtcbiAgY3Vyc29yOiBkZWZhdWx0O1xuICBib3R0b206IDE2cHg7XG4gIHBhZGRpbmc6IDFweCAzcHggN3B4IDNweDtcbiAgZm9udC1zaXplOiAxM3B4O1xufVxuLmN1c3RvbS1hbGVydCAuZHVyYXRpb24gLm5neC1zbGlkZXIgLm5neC1zbGlkZXItdGljayB7XG4gIHRleHQtYWxpZ246IGNlbnRlcjtcbiAgY3Vyc29yOiBwb2ludGVyO1xuICB3aWR0aDogMTBweDtcbiAgaGVpZ2h0OiAxMHB4O1xuICBiYWNrZ3JvdW5kOiB0cmFuc3BhcmVudDtcbiAgYm9yZGVyLXJhZGl1czogNTAlO1xuICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gIHRvcDogMDtcbiAgbGVmdDogMDtcbiAgbWFyZ2luLWxlZnQ6IDExcHg7XG59XG4uY3VzdG9tLWFsZXJ0IC5kdXJhdGlvbiAubmd4LXNsaWRlciAubmd4LXNsaWRlci10aWNrLm5neC1zbGlkZXItc2VsZWN0ZWQge1xuICBiYWNrZ3JvdW5kOiB0cmFuc3BhcmVudDtcbn1cbi5jdXN0b20tYWxlcnQgLmR1cmF0aW9uIC5uZ3gtc2xpZGVyIC5uZ3gtc2xpZGVyLXBvaW50ZXIubmd4LXNsaWRlci1hY3RpdmU6YWZ0ZXIge1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjZmZmO1xuICBvdXRsaW5lOiBub25lO1xufVxuLmN1c3RvbS1hbGVydCAuZHVyYXRpb24gLm5neC1zbGlkZXIgLm5neC1zbGlkZXItcG9pbnRlcjphZnRlciB7XG4gIGRpc3BsYXk6IG5vbmU7XG59XG4uY3VzdG9tLWFsZXJ0IGxhYmVsIHRleHRhcmVhLmRlc2NyaXB0aW9uLWlucHV0IHtcbiAgd2lkdGg6IDEwMCU7XG4gIG1pbi1oZWlnaHQ6IGF1dG87XG4gIHJlc2l6ZTogbm9uZTtcbiAgZm9udC1mYW1pbHk6IGluaGVyaXQ7XG4gIGxpbmUtaGVpZ2h0OiAyNHB4O1xuICBvdmVyZmxvdy15OiBhdXRvO1xufVxuLmN1c3RvbS1hbGVydCAuYWN0aW9ucy1iYXIge1xuICBkaXNwbGF5OiBmbGV4O1xuICBiYWNrZ3JvdW5kOiB2YXIoLS1jYXJkKTtcbiAgcGFkZGluZzogMTJweCAxMnB4O1xuICBsaW5lLWhlaWdodDogMzZweDtcbiAgYm9yZGVyLXRvcDogMXB4IHNvbGlkIHJnYmEoMCwgMCwgMCwgMC4wNyk7XG4gIGJvcmRlci1ib3R0b20tbGVmdC1yYWRpdXM6IDRweDtcbiAgYm9yZGVyLWJvdHRvbS1yaWdodC1yYWRpdXM6IDRweDtcbn1cbi5jdXN0b20tYWxlcnQgLmFjdGlvbnMtYmFyIC5sZWZ0IHtcbiAgZGlzcGxheTogZmxleDtcbiAgZmxleDogYXV0bztcbn1cbi5jdXN0b20tYWxlcnQgLmFjdGlvbnMtYmFyIC5sZWZ0IEJsb2NrQnV0dG9uIHtcbiAgcGFkZGluZzogMCAxMHB4IDAgMDtcbn1cbi5jdXN0b20tYWxlcnQgLmFjdGlvbnMtYmFyIC5yaWdodCB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGZsZXg6IGF1dG87XG4gIGp1c3RpZnktY29udGVudDogZmxleC1lbmQ7XG59XG4uY3VzdG9tLWFsZXJ0IC5hY3Rpb25zLWJhciAucmlnaHQgQnV0dG9uRmllbGQge1xuICBwYWRkaW5nOiAwIDAgMCAxMHB4O1xufVxuLmN1c3RvbS1hbGVydCAuYWN0aW9ucy1iYXIgLmRvd25sb2FkIHtcbiAgY3Vyc29yOiBwb2ludGVyO1xuICB0ZXh0LWRlY29yYXRpb246IG5vbmU7XG59XG5cbi5tb2RhbCB7XG4gIHdpZHRoOiBtaW4oOTB2dywgMTIwMHB4KSAhaW1wb3J0YW50O1xufSIsIkBpbXBvcnQgXCIuLi8uLi8uLi8uLi8uLi9zY3NzL19hcHAudmFyaWFibGVzLnNjc3NcIjtcblxuLmN1c3RvbS1hbGVydCB7XG4gIC5hbGwtdG9nZ2xlIHtcbiAgICBkaXNwbGF5OiBmbGV4O1xuICAgIGZvbnQtd2VpZ2h0OiBub3JtYWw7XG4gICAgY29sb3I6IHZhcigtLXRleHQtbXV0ZWQpO1xuICAgIFNsaWRlckZpZWxkIHtcbiAgICAgIG1hcmdpbjogIDAgc2l6ZSgxKSBzaXplKDIpIDA7XG4gICAgfVxuICB9XG5cbiAgLmNvbnRyb2wtYmFyIHtcbiAgICBtYXJnaW46IHNpemUoLTIpIHNpemUoLTIpIHNpemUoMik7XG4gICAgb3ZlcmZsb3cteDogYXV0bztcbiAgICBAaW5jbHVkZSBicmVhayh0KSB7IG1hcmdpbjogc2l6ZSgtMikgc2l6ZSgtMykgc2l6ZSgyKTsgfVxuICAgIEBpbmNsdWRlIGJyZWFrKHcpIHsgcGFkZGluZzogMDsgcG9zaXRpb246IHN0aWNreTsgdG9wOiAwOyB6LWluZGV4OiAzO31cbiAgfVxuXG4gIC5ncmlkLWNvbnRhaW5lciB7XG4gICAgQGluY2x1ZGUgYnJlYWsodCkgeyAtLWNvbHVtbnM6IDI7IH1cbiAgfVxuXG4gIC5zY2hlZHVsZS1jb250YWluZXIge1xuICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgICBnYXA6IHNpemUoMik7XG4gICAgLnNsaWRlci1jb250YWluZXIge1xuICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gICAgICBnYXA6IHNpemUoMik7XG4gICAgfVxuICB9XG5cbiAgLnBlcm1pc3Npb24tb3ZlcnZpZXcge1xuICAgIG1hcmdpbi10b3A6IHNpemUoMyk7XG4gICAgQGluY2x1ZGUgYnJlYWsodCkgeyBtYXJnaW46IDA7IH1cbiAgfVxuXG4gIHAge1xuICAgIG1hcmdpbjogMCAwIDI0cHg7XG4gIH1cbiAgXG4gIC5kZXNjcmlwdGlvbiB7XG4gICAgZm9udC1zaXplOiBzaXplKDEpO1xuICAgIGNvbG9yOiB2YXIoLS10ZXh0LW11dGVkKTtcbiAgICBmb250LXdlaWdodDogbm9ybWFsO1xuICAgIG1hcmdpbjogMCAwIHNpemUoMSkgMDtcbiAgfVxuXG4gIEJhZGdlIHtcbiAgICBkaXNwbGF5OiBmbGV4O1xuICAgIGZsb2F0OiByaWdodDtcbiAgfVxuXG4gIC50cmFuc3BhcmVudCB7XG4gICAgb3BhY2l0eTogMC4zO1xuICB9XG5cbiAgLmNoYW5uZWxzLXNldHRpbmdzIHtcbiAgICBtYXgtaGVpZ2h0OiA0NDVweDtcbiAgICBvdmVyZmxvdy15OiBhdXRvO1xuICB9XG5cbiAgLmJvZHkgLmNvbnRhaW5lciB7IC8vIGlubmVyIGNvbnRlbnQgY29udGFpbmVyXG4gICAgZGlzcGxheTogZmxleDtcbiAgICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICAgIGdhcDogc2l6ZSgyKTtcbiAgICBAaW5jbHVkZSBicmVhayhkKSB7XG4gICAgICBmbGV4LWRpcmVjdGlvbjogcm93O1xuICAgICAgZ2FwOiBzaXplKDMpO1xuICAgIH1cblxuICAgIGgyIHtcbiAgICAgIGZvbnQtc2l6ZTogMTdweDtcbiAgICAgIGxpbmUtaGVpZ2h0OiBzaXplKDIpO1xuICAgICAgbWFyZ2luOiBzaXplKDIpIDAgc2l6ZSgxKTtcbiAgICB9XG5cbiAgICAubGVmdCB7XG4gICAgICBkaXNwbGF5OiBmbGV4O1xuICAgICAgZmxleDogMSAxIDA7XG4gICAgICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICAgICAgYm94LXNpemluZzogYm9yZGVyLWJveDtcbiAgICAgIGJvcmRlci1yYWRpdXM6IDRweDtcblxuICAgICAgdmlkZW8ge1xuICAgICAgICB3aWR0aDogMTAwJTtcbiAgICAgICAgYm9yZGVyLXRvcC1sZWZ0LXJhZGl1czogNHB4O1xuICAgICAgICBib3JkZXItdG9wLXJpZ2h0LXJhZGl1czogNHB4O1xuICAgICAgfVxuXG4gICAgICAucm93IHtcbiAgICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgICAgZmxleDogMTtcbiAgICAgICAgcGFkZGluZzogMTVweCAyMHB4O1xuICAgICAgICBmb250LXNpemU6IDE1cHg7XG4gICAgICAgIGNvbG9yOiB2YXIoLS10ZXh0KTtcbiAgICAgICAgYm9yZGVyLXRvcDogMXB4IHNvbGlkIHZhcigtLWJnLW11dGVkKTtcblxuICAgICAgICA+IGRpdiB7XG4gICAgICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgICAgICBmbGV4OiAwLjU7XG4gICAgICAgIH1cblxuICAgICAgICAudGl0bGUge1xuICAgICAgICAgIGNvbG9yOiB2YXIoLS10ZXh0LW11dGVkKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIC5yaWdodCB7XG4gICAgICBmbGV4OiAxIDEgMDtcbiAgICAgIEBpbmNsdWRlIGJyZWFrKGQpIHsgcGFkZGluZzogMCAwIDAgc2l6ZSgzKTsgfVxuXG4gICAgICBkaXYuYm94e1xuICAgICAgICBiYWNrZ3JvdW5kOiAjZmZmO1xuICAgICAgICBib3JkZXI6IDFweCBzb2xpZCB2YXIoLS1iZy1tdXRlZCk7XG4gICAgICAgIGNvbG9yOiB2YXIoLS10ZXh0LW11dGVkKTtcbiAgICAgICAgYm94LXNpemluZzogYm9yZGVyLWJveDtcbiAgICAgICAgZm9udC1zaXplOiAxNXB4O1xuICAgICAgICBib3JkZXItcmFkaXVzOiA0cHg7XG5cbiAgICAgICAgLmRlc2NyaXB0aW9uLCAucm93IHtcbiAgICAgICAgICBwYWRkaW5nOiAxNXB4IDIwcHg7XG4gICAgICAgIH1cblxuICAgICAgICAucm93IHtcbiAgICAgICAgICBkaXNwbGF5OiBmbGV4O1xuICAgICAgICAgIGZsZXg6IDE7XG4gICAgICAgICAgY29sb3I6IHZhcigtLXRleHQpO1xuICAgICAgICAgIGJvcmRlci10b3A6IDFweCBzb2xpZCB2YXIoLS1iZy1tdXRlZCk7XG5cbiAgICAgICAgICA+IGRpdiB7XG4gICAgICAgICAgICBkaXNwbGF5OiBmbGV4O1xuICAgICAgICAgICAgZmxleDogMC41O1xuICAgICAgICAgIH1cblxuICAgICAgICAgIC50aXRsZSB7XG4gICAgICAgICAgICBjb2xvcjogdmFyKC0tdGV4dC1tdXRlZCk7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgLypcbiAgdmlkZW8ge1xuICAgIG91dGxpbmU6IDA7XG4gIH1cblxuICAuY2FtZXJhLXBpY2tlci13cmFwcGVyIHtcbiAgICBtYXJnaW46IDAgMCAyMHB4IDA7XG4gIH1cbiAgKi9cblxuICAuZHVyYXRpb24ge1xuICAgIGJhY2tncm91bmQ6IHZhcigtLWNhcmQpO1xuICAgIGJvcmRlcjogMXB4IHNvbGlkIHZhcigtLWJnLW11dGVkKTtcbiAgICBib3gtc2l6aW5nOiBib3JkZXItYm94O1xuICAgIGJvcmRlci1yYWRpdXM6IHZhcigtLXJhZGl1cyk7XG4gICAgcGFkZGluZzogc2l6ZSgxKSBzaXplKDIpO1xuICAgICYgKyAuZHVyYXRpb24ge1xuICAgICAgbWFyZ2luLXRvcDogc2l6ZSgxKTtcbiAgICB9XG4gICAgcCB7XG4gICAgICBmb250LXNpemU6IDEzcHg7XG4gICAgICBmb250LXdlaWdodDogNDAwO1xuICAgICAgY29sb3I6IHZhcigtLXRleHQtbXV0ZWQpO1xuICAgICAgbWFyZ2luOiAwIDAgc2l6ZSgyKTtcbiAgICB9XG5cbiAgICAubmd4LXNsaWRlciAubmd4LXNsaWRlci1wb2ludGVyIHtcbiAgICAgIGJhY2tncm91bmQtY29sb3I6IHZhcigtLWh1Yik7XG4gICAgICBvdXRsaW5lOiBub25lO1xuICAgICAgd2lkdGg6IDEwcHg7XG4gICAgICBoZWlnaHQ6IDEwcHg7XG4gICAgICB0b3A6IC0zcHg7XG4gICAgfVxuXG4gICAgLm5neC1zbGlkZXIgLm5neC1zbGlkZXItc2VsZWN0aW9uIHtcbiAgICAgIGJhY2tncm91bmQ6IHZhcigtLWh1Yik7XG4gICAgfVxuXG4gICAgLm5neC1zbGlkZXIgLm5neC1zbGlkZXItYnViYmxlIHtcbiAgICAgIGN1cnNvcjogZGVmYXVsdDtcbiAgICAgIGJvdHRvbTogMTZweDtcbiAgICAgIHBhZGRpbmc6IDFweCAzcHggN3B4IDNweDtcbiAgICAgIGZvbnQtc2l6ZTogMTNweDtcbiAgICB9XG5cbiAgICAubmd4LXNsaWRlciAubmd4LXNsaWRlci10aWNrIHtcbiAgICAgIHRleHQtYWxpZ246IGNlbnRlcjtcbiAgICAgIGN1cnNvcjogcG9pbnRlcjtcbiAgICAgIHdpZHRoOiAxMHB4O1xuICAgICAgaGVpZ2h0OiAxMHB4O1xuICAgICAgYmFja2dyb3VuZDogdHJhbnNwYXJlbnQ7XG4gICAgICBib3JkZXItcmFkaXVzOiA1MCU7XG4gICAgICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gICAgICB0b3A6IDA7XG4gICAgICBsZWZ0OiAwO1xuICAgICAgbWFyZ2luLWxlZnQ6IDExcHg7XG4gICAgfVxuICAgIC5uZ3gtc2xpZGVyIC5uZ3gtc2xpZGVyLXRpY2submd4LXNsaWRlci1zZWxlY3RlZCB7XG4gICAgICBiYWNrZ3JvdW5kOiB0cmFuc3BhcmVudDtcbiAgICB9XG5cbiAgICAubmd4LXNsaWRlciAubmd4LXNsaWRlci1wb2ludGVyLm5neC1zbGlkZXItYWN0aXZlOmFmdGVyIHtcbiAgICAgIGJhY2tncm91bmQtY29sb3I6ICNmZmY7XG4gICAgICBvdXRsaW5lOiBub25lO1xuICAgIH1cblxuICAgIC5uZ3gtc2xpZGVyIC5uZ3gtc2xpZGVyLXBvaW50ZXI6YWZ0ZXIge1xuICAgICAgZGlzcGxheTogbm9uZTtcbiAgICB9XG4gIH1cblxuICBsYWJlbCB0ZXh0YXJlYS5kZXNjcmlwdGlvbi1pbnB1dCB7XG4gICAgd2lkdGg6IDEwMCU7XG4gICAgbWluLWhlaWdodDogYXV0bztcbiAgICByZXNpemU6IG5vbmU7XG4gICAgZm9udC1mYW1pbHk6IGluaGVyaXQ7XG4gICAgbGluZS1oZWlnaHQ6IDI0cHg7XG4gICAgb3ZlcmZsb3cteTogYXV0bztcbiAgfVxuXG4gIC5hY3Rpb25zLWJhciB7XG4gICAgZGlzcGxheTogZmxleDtcbiAgICBiYWNrZ3JvdW5kOiB2YXIoLS1jYXJkKTtcbiAgICBwYWRkaW5nOiBzaXplKDEpIHNpemUoMSk7XG4gICAgbGluZS1oZWlnaHQ6IHNpemUoMyk7XG4gICAgYm9yZGVyLXRvcDogMXB4IHNvbGlkIHJnYmEoMCwgMCwgMCwgMC4wNyk7XG4gICAgYm9yZGVyLWJvdHRvbS1sZWZ0LXJhZGl1czogNHB4O1xuICAgIGJvcmRlci1ib3R0b20tcmlnaHQtcmFkaXVzOiA0cHg7XG4gICAgLmxlZnQge1xuICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgIGZsZXg6IGF1dG87XG4gICAgICBCbG9ja0J1dHRvbiB7XG4gICAgICAgIHBhZGRpbmc6IDAgMTBweCAwIDA7XG4gICAgICB9XG4gICAgfVxuICAgIC5yaWdodCB7XG4gICAgICBkaXNwbGF5OiBmbGV4O1xuICAgICAgZmxleDogYXV0bztcbiAgICAgIGp1c3RpZnktY29udGVudDogZmxleC1lbmQ7XG4gICAgICBCdXR0b25GaWVsZCB7XG4gICAgICAgIHBhZGRpbmc6IDAgMCAwIDEwcHg7XG4gICAgICB9XG4gICAgfVxuICAgIC5kb3dubG9hZCB7XG4gICAgICBjdXJzb3I6IHBvaW50ZXI7XG4gICAgICB0ZXh0LWRlY29yYXRpb246IG5vbmU7XG4gICAgfVxuICB9XG59XG5cbi5tb2RhbCB7XG4gIHdpZHRoOiBtaW4oOTB2dywgMTIwMHB4KSAhaW1wb3J0YW50O1xufVxuIl19 */");

/***/ }),

/***/ "./src/app/home/alerts/blocks/custom-alert/custom-alert.component.ts":
/*!***************************************************************************!*\
  !*** ./src/app/home/alerts/blocks/custom-alert/custom-alert.component.ts ***!
  \***************************************************************************/
/*! exports provided: CustomAlertComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "CustomAlertComponent", function() { return CustomAlertComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _ngrx_store__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @ngrx/store */ "./node_modules/@ngrx/store/fesm5/store.js");
/* harmony import */ var _store__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../store */ "./src/app/home/alerts/store/index.ts");
/* harmony import */ var _store_actions__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../store/actions */ "./src/app/home/alerts/store/actions.ts");
/* harmony import */ var _shared_subscription_info__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../../shared/subscription.info */ "./src/app/shared/subscription.info.ts");






var CustomAlertComponent = /** @class */ (function () {
    function CustomAlertComponent(store, actionsSubject) {
        this.store = store;
        this.actionsSubject = actionsSubject;
        this.cloudKey = "";
        this.timezone = "";
        this.detections$ = this.store.select(_store__WEBPACK_IMPORTED_MODULE_3__["getDetections"]);
        this.selectedTab = "information";
        this.title = "";
        this.description = "";
        this.timeAdvanced = true;
        this.timeRange1Min = 0;
        this.timeRange1Max = 24;
        this.timeRange2Min = 0;
        this.timeRange2Max = 24;
        this.timeRangesMonday = [];
        this.timeRangesTuesday = [];
        this.timeRangesWednesday = [];
        this.timeRangesThursday = [];
        this.timeRangesFriday = [];
        this.timeRangesSaturday = [];
        this.timeRangesSunday = [];
        this.inputsAND = false;
        this.inputList = [];
        this.outputList = [];
        this.enabled = false;
        this.generateMarker = false;
        this.generateWatchlistItem = false;
        this.devicesAll = false;
        this.countingDevicesAll = false;
        this.channelsAll = false;
        this.classificationAll = false;
        this.selectedCameras = [];
        this.selectedCountingCameras = [];
        this.selectedChannels = [];
        this.selectedClassifications = [];
        this.devicesList = [];
        this.countingDevicesList = [];
        this.channelsList = [];
        this.classificationList = [];
        this.classifications = [
            {
                value: "animal",
                text: "animal"
            },
            {
                value: "pedestrian",
                text: "pedestrian"
            },
            {
                value: "cyclist",
                text: "cyclist"
            },
            {
                value: "motorbike",
                text: "motorbike"
            },
            {
                value: "lorry",
                text: "lorry"
            },
            {
                value: "car",
                text: "car"
            },
            {
                value: "handbag",
                text: "handbag"
            },
            {
                value: "suitcase",
                text: "suitcase"
            },
            {
                value: "cell phone",
                text: "cell phone"
            },
        ];
        this.motionRegions = [];
        this.countingRegions = [];
        this.motionLines = [];
        this.countingLines = [];
        this.levels = _shared_subscription_info__WEBPACK_IMPORTED_MODULE_5__["Levels"];
        this.open = false;
        this.alertUpdated = false;
        this.alertInvalid = false;
        this.alertSubmitErrorMessage = "";
        this.saving = false;
        this.submitTimeoutMs = 15000;
        this.scheduleTimezone = "";
        this.email_email = "";
        this.slack_hook = "";
        this.slack_botname = "";
        this.pushbullet_apikey = "";
        this.telegram_token = "";
        this.telegram_channel = "";
        this.alexa_token = "";
        this.webhook_url = "";
        this.ifttt_token = "";
        this.sms_accountsid = "";
        this.sms_authtoken = "";
        this.sms_telfrom = "";
        this.sms_telto = "";
        this.pushover_apikey = "";
        this.pushover_sendto = "";
        this.initialStateSignature = "";
        this.selectCameras = this.selectCameras.bind(this);
        this.selectCountingCameras = this.selectCountingCameras.bind(this);
        this.selectChannels = this.selectChannels.bind(this);
        this.selectClassifications = this.selectClassifications.bind(this);
        this.toggleDevices = this.toggleDevices.bind(this);
        this.toggleChannels = this.toggleChannels.bind(this);
        this.toggleClassifications = this.toggleClassifications.bind(this);
        this.toggleGenerateMarker = this.toggleGenerateMarker.bind(this);
        this.toggleGenerateWatchlistItem = this.toggleGenerateWatchlistItem.bind(this);
        this.toggleANDInputs = this.toggleANDInputs.bind(this);
        this.emptyCustomAlert = this.emptyCustomAlert.bind(this);
        this.onAddRegion = this.onAddRegion.bind(this);
        this.onUpdateRegion = this.onUpdateRegion.bind(this);
        this.onDeleteRegion = this.onDeleteRegion.bind(this);
        this.setInputs = this.setInputs.bind(this);
        this.setOutputs = this.setOutputs.bind(this);
    }
    CustomAlertComponent.prototype.ngOnInit = function () {
        this.selectedCameras = [];
        this.selectedCountingCameras = [];
        this.selectedChannels = [];
        this.selectedClassifications = [];
        this.options = {
            floor: 0,
            ceil: 24,
            step: 1,
            minLimit: 0,
            maxLimit: 24,
            disabled: false,
            showTicks: true,
            minRange: 1,
            draggableRange: true,
            translate: function (value, label) {
                return value + "h";
            }
        };
        this.resetWeeklySchedule();
        this.initialStateSignature = this.createStateSignature();
    };
    CustomAlertComponent.prototype.ngOnChanges = function (changes) {
        if (changes) {
            if (changes.timezone) {
                this.scheduleTimezone = changes.timezone.currentValue || this.scheduleTimezone;
            }
            if (changes.customAlert) {
                this.selectedTab = "information";
                this.customAlert = changes.customAlert.currentValue;
                this.applyInitialState(this.customAlert);
                this.initialStateSignature = this.createStateSignature();
            }
            if (changes.cameras) {
                this.cameras = changes.cameras.currentValue;
            }
            if (changes.group) {
                this.groups = changes.groups.currentValue;
            }
            if (changes.sites) {
                this.sites = changes.sites.currentValue;
            }
            if (changes.ios) {
                this.ios = changes.ios.currentValue;
            }
            if (changes.channels) {
                this.channels = changes.channels.currentValue;
                // email
                this.channel_email = this.channels.find(function (c) { return c.text === 'email'; });
                if (this.channel_email) {
                    this.channel_email = this.channel_email.detail;
                }
                // slack
                this.channel_slack = this.channels.find(function (c) { return c.text === 'slack'; });
                if (this.channel_slack) {
                    this.channel_slack = this.channel_slack.detail;
                }
                // pushbullet
                this.channel_pushbullet = this.channels.find(function (c) { return c.text === 'pushbullet'; });
                if (this.channel_pushbullet) {
                    this.channel_pushbullet = this.channel_pushbullet.detail;
                }
                // telegram
                this.channel_telegram = this.channels.find(function (c) { return c.text === 'telegram'; });
                if (this.channel_telegram) {
                    this.channel_telegram = this.channel_telegram.detail;
                }
                // alexa
                this.channel_alexa = this.channels.find(function (c) { return c.text === 'alexa'; });
                if (this.channel_alexa) {
                    this.channel_alexa = this.channel_alexa.detail;
                }
                //webhook
                this.channel_webhook = this.channels.find(function (c) { return c.text === 'webhook'; });
                if (this.channel_webhook) {
                    this.channel_webhook = this.channel_webhook.detail;
                }
                //ifttt
                this.channel_ifttt = this.channels.find(function (c) { return c.text === 'ifttt'; });
                if (this.channel_ifttt) {
                    this.channel_ifttt = this.channel_ifttt.detail;
                }
                //sms
                this.channel_sms = this.channels.find(function (c) { return c.text === 'sms'; });
                if (this.channel_sms) {
                    this.channel_sms = this.channel_sms.detail;
                }
                //pushover
                this.channel_pushover = this.channels.find(function (c) { return c.text === 'pushover'; });
                if (this.channel_pushover) {
                    this.channel_pushover = this.channel_pushover.detail;
                }
            }
        }
    };
    CustomAlertComponent.prototype.emptyCustomAlert = function () {
        this.title = "";
        this.description = "";
        this.timeRange1Min = 0;
        this.timeRange1Max = 24;
        this.timeRange2Min = 0;
        this.timeRange2Max = 24;
        this.timeAdvanced = true;
        this.generateMarker = false;
        this.generateWatchlistItem = false;
        this.channelsAll = false;
        this.channelsList = [];
        this.devicesAll = false;
        this.devicesList = [];
        this.classificationAll = false;
        this.classificationList = [];
        this.selectedCameras = [];
        this.selectedCountingCameras = [];
        this.selectedChannels = [];
        this.selectedClassifications = [];
        this.inputList = [];
        this.outputList = [];
        this.inputsAND = false;
        this.email_email = "";
        this.slack_hook = "";
        this.slack_botname = "";
        this.pushbullet_apikey = "";
        this.telegram_token = "";
        this.telegram_channel = "";
        this.alexa_token = "";
        this.webhook_url = "";
        this.ifttt_token = "";
        this.sms_accountsid = "";
        this.sms_authtoken = "";
        this.sms_telfrom = "";
        this.sms_telto = "";
        this.pushover_apikey = "";
        this.pushover_sendto = "";
        this.motionRegions = [];
        this.countingRegions = [];
        this.countingDevicesList = [];
        this.countingLines = [];
        this.resetWeeklySchedule();
    };
    CustomAlertComponent.prototype.resetWeeklySchedule = function () {
        var fullDay = this.fullDaySegment();
        this.timeRangesMonday = [fullDay];
        this.timeRangesTuesday = [fullDay];
        this.timeRangesWednesday = [fullDay];
        this.timeRangesThursday = [fullDay];
        this.timeRangesFriday = [fullDay];
        this.timeRangesSaturday = [fullDay];
        this.timeRangesSunday = [fullDay];
    };
    CustomAlertComponent.prototype.setWeeklyScheduleFromAlert = function (alert) {
        var weekly = alert && Array.isArray(alert.weeklySchedule) ? alert.weeklySchedule : [];
        if (weekly.length > 0) {
            var firstTimezone = weekly[0] && weekly[0].timezone ? weekly[0].timezone : "";
            this.scheduleTimezone = this.timezone || firstTimezone || this.scheduleTimezone;
            this.applyWeeklySchedule(weekly);
            return;
        }
        var legacySegments = this.segmentsFromLegacyRanges(alert && typeof alert.timeRange1Min === 'number' ? alert.timeRange1Min : null, alert && typeof alert.timeRange1Max === 'number' ? alert.timeRange1Max : null, alert && typeof alert.timeRange2Min === 'number' ? alert.timeRange2Min : null, alert && typeof alert.timeRange2Max === 'number' ? alert.timeRange2Max : null);
        if (legacySegments.length === 0) {
            this.resetWeeklySchedule();
            return;
        }
        this.timeRangesMonday = legacySegments.map(function (seg) { return (tslib__WEBPACK_IMPORTED_MODULE_0__["__assign"]({}, seg)); });
        this.timeRangesTuesday = legacySegments.map(function (seg) { return (tslib__WEBPACK_IMPORTED_MODULE_0__["__assign"]({}, seg)); });
        this.timeRangesWednesday = legacySegments.map(function (seg) { return (tslib__WEBPACK_IMPORTED_MODULE_0__["__assign"]({}, seg)); });
        this.timeRangesThursday = legacySegments.map(function (seg) { return (tslib__WEBPACK_IMPORTED_MODULE_0__["__assign"]({}, seg)); });
        this.timeRangesFriday = legacySegments.map(function (seg) { return (tslib__WEBPACK_IMPORTED_MODULE_0__["__assign"]({}, seg)); });
        this.timeRangesSaturday = legacySegments.map(function (seg) { return (tslib__WEBPACK_IMPORTED_MODULE_0__["__assign"]({}, seg)); });
        this.timeRangesSunday = legacySegments.map(function (seg) { return (tslib__WEBPACK_IMPORTED_MODULE_0__["__assign"]({}, seg)); });
    };
    CustomAlertComponent.prototype.applyWeeklySchedule = function (weekly) {
        var _this = this;
        var dayMap = {
            Monday: [],
            Tuesday: [],
            Wednesday: [],
            Thursday: [],
            Friday: [],
            Saturday: [],
            Sunday: []
        };
        weekly.forEach(function (entry) {
            if (!entry || !entry.enabled) {
                return;
            }
            var dayKey = _this.weeklyDayToKey(entry.day);
            if (!dayKey) {
                return;
            }
            var segments = Array.isArray(entry.segments) ? entry.segments : [];
            segments.forEach(function (seg) {
                if (!seg || seg.start == null || seg.end == null) {
                    return;
                }
                var startMinutes = _this.snapMinutes(Math.round(seg.start / 60));
                var endMinutes = _this.snapMinutes(Math.round(seg.end / 60));
                if (startMinutes < endMinutes) {
                    dayMap[dayKey].push({ start: startMinutes, end: endMinutes });
                }
            });
        });
        this.timeRangesMonday = this.normalizeSegments(dayMap.Monday);
        this.timeRangesTuesday = this.normalizeSegments(dayMap.Tuesday);
        this.timeRangesWednesday = this.normalizeSegments(dayMap.Wednesday);
        this.timeRangesThursday = this.normalizeSegments(dayMap.Thursday);
        this.timeRangesFriday = this.normalizeSegments(dayMap.Friday);
        this.timeRangesSaturday = this.normalizeSegments(dayMap.Saturday);
        this.timeRangesSunday = this.normalizeSegments(dayMap.Sunday);
    };
    CustomAlertComponent.prototype.weeklyDayToKey = function (day) {
        switch (day) {
            case 1: return 'Monday';
            case 2: return 'Tuesday';
            case 3: return 'Wednesday';
            case 4: return 'Thursday';
            case 5: return 'Friday';
            case 6: return 'Saturday';
            case 0: return 'Sunday';
            default: return null;
        }
    };
    CustomAlertComponent.prototype.keyToWeeklyDay = function (key) {
        switch (key) {
            case 'Monday': return 1;
            case 'Tuesday': return 2;
            case 'Wednesday': return 3;
            case 'Thursday': return 4;
            case 'Friday': return 5;
            case 'Saturday': return 6;
            case 'Sunday': return 0;
            default: return 0;
        }
    };
    CustomAlertComponent.prototype.fullDaySegment = function () {
        return { start: 0, end: 1440 };
    };
    CustomAlertComponent.prototype.segmentsFromLegacyRanges = function (min1, max1, min2, max2) {
        var segments = [];
        if (this.isValidLegacyRange(min1, max1)) {
            segments.push(this.toLegacySegment(min1, max1));
        }
        if (this.isValidLegacyRange(min2, max2)) {
            var second = this.toLegacySegment(min2, max2);
            if (!segments.length || segments[0].start !== second.start || segments[0].end !== second.end) {
                segments.push(second);
            }
        }
        if (!segments.length) {
            return [];
        }
        return this.normalizeSegments(segments);
    };
    CustomAlertComponent.prototype.isValidLegacyRange = function (minHours, maxHours) {
        return typeof minHours === 'number' && typeof maxHours === 'number' && maxHours > minHours;
    };
    CustomAlertComponent.prototype.toLegacySegment = function (minHours, maxHours) {
        return {
            start: this.snapMinutes(this.toMinutes(minHours)),
            end: this.snapMinutes(this.toMinutes(maxHours))
        };
    };
    CustomAlertComponent.prototype.toMinutes = function (hours) {
        return Math.round(hours * 60);
    };
    CustomAlertComponent.prototype.toSeconds = function (minutes) {
        return Math.round(minutes * 60);
    };
    CustomAlertComponent.prototype.snapMinutes = function (minutes) {
        return Math.round(minutes / 15) * 15;
    };
    CustomAlertComponent.prototype.clampMinutes = function (minutes) {
        return Math.min(Math.max(minutes, 0), 1440);
    };
    CustomAlertComponent.prototype.normalizeSegments = function (segments) {
        var e_1, _a;
        var _this = this;
        var sorted = (segments || []).slice().sort(function (a, b) { return a.start - b.start; });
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
    CustomAlertComponent.prototype.buildWeeklySchedule = function () {
        var _this = this;
        var timezone = this.scheduleTimezone || this.timezone || "";
        var dayEntries = [
            { key: 'Monday', segments: this.timeRangesMonday },
            { key: 'Tuesday', segments: this.timeRangesTuesday },
            { key: 'Wednesday', segments: this.timeRangesWednesday },
            { key: 'Thursday', segments: this.timeRangesThursday },
            { key: 'Friday', segments: this.timeRangesFriday },
            { key: 'Saturday', segments: this.timeRangesSaturday },
            { key: 'Sunday', segments: this.timeRangesSunday }
        ];
        return dayEntries.map(function (entry) {
            var normalized = _this.normalizeSegments(entry.segments || []);
            return {
                day: _this.keyToWeeklyDay(entry.key),
                segments: normalized.map(function (seg) { return ({
                    start: _this.toSeconds(_this.clampMinutes(seg.start)),
                    end: _this.toSeconds(_this.clampMinutes(seg.end))
                }); }),
                enabled: normalized.length > 0,
                timezone: timezone
            };
        });
    };
    CustomAlertComponent.prototype.changeToggle = function (tab) {
        this.selectedTab = tab;
    };
    CustomAlertComponent.prototype.isSelected = function (tab) {
        return this.selectedTab == tab;
    };
    CustomAlertComponent.prototype.toggleDevices = function (status) {
        if (!this.isDemo) {
            this.devicesAll = status;
        }
    };
    CustomAlertComponent.prototype.toggleChannels = function (status) {
        if (!this.isDemo) {
            this.channelsAll = status;
        }
    };
    CustomAlertComponent.prototype.toggleClassifications = function (status) {
        if (!this.isDemo) {
            this.classificationAll = status;
        }
    };
    CustomAlertComponent.prototype.toggleGenerateMarker = function (status) {
        if (!this.isDemo) {
            this.generateMarker = status;
        }
    };
    CustomAlertComponent.prototype.toggleGenerateWatchlistItem = function (status) {
        if (!this.isDemo) {
            this.generateWatchlistItem = status;
        }
    };
    CustomAlertComponent.prototype.toggleANDInputs = function (status) {
        if (!this.isDemo) {
            this.inputsAND = status;
        }
    };
    CustomAlertComponent.prototype.selectChannels = function (channels) {
        this.channelsList = channels;
    };
    CustomAlertComponent.prototype.selectClassifications = function (classifications) {
        var selected = Array.isArray(classifications) ? classifications.slice() : [];
        this.selectedClassifications = selected;
        this.classificationList = selected;
    };
    CustomAlertComponent.prototype.setInputs = function (inputs) {
        this.inputList = inputs;
    };
    CustomAlertComponent.prototype.setOutputs = function (outputs) {
        this.outputList = outputs;
    };
    CustomAlertComponent.prototype.selectCameras = function (devices) {
        var _this = this;
        this.devicesList = devices.map(function (d) {
            var camera = _this.cameras.find(function (c) { return c.value === d; });
            if (camera) {
                return {
                    key: d,
                    name: camera.detail.name
                };
            }
            else {
                return null;
            }
        }).filter(function (d) { return d; });
    };
    CustomAlertComponent.prototype.selectCountingCameras = function (devices) {
        var _this = this;
        this.countingDevicesList = devices.map(function (d) {
            var camera = _this.cameras.find(function (c) { return c.value === d; });
            if (camera) {
                return {
                    key: d,
                    name: camera.detail.name
                };
            }
            else {
                return null;
            }
        }).filter(function (d) { return d; });
    };
    CustomAlertComponent.prototype.onAddRegion = function (type, device, id, normalized, width, height, direction, detectionType) {
        if (type === 'polygon') {
            detectionType = detectionType || 'motion'; // default for polygons is motion
            var polygonRegion = {
                id: id,
                device: device,
                width: width,
                height: height,
                regionPoints: normalized.regionPoints,
                direction: direction
            };
            if (detectionType === 'motion') {
                this.motionRegions.push(polygonRegion);
            }
            else if (detectionType === 'counting') {
                this.countingRegions.push(polygonRegion);
            }
        }
        else if (type === 'polyline') {
            detectionType = detectionType || 'counting'; // default for lines is counting
            var polylineRegion = {
                id: id,
                device: device,
                width: width,
                height: height,
                regionPoints: normalized.regionPoints,
                direction: direction
            };
            this.countingLines.push(polylineRegion);
        }
    };
    CustomAlertComponent.prototype.onUpdateRegion = function (type, device, id, normalized, width, height, direction, detectionType) {
        detectionType = detectionType || 'motion';
        if (type === 'polygon') {
            var updatedRegion_1 = {
                id: id,
                device: device,
                width: width,
                height: height,
                regionPoints: normalized.regionPoints,
                direction: direction
            };
            if (detectionType === 'motion') {
                this.motionRegions = this.motionRegions.map(function (r) { return r.id === id ? updatedRegion_1 : r; });
            }
            else if (detectionType === 'counting') {
                this.countingRegions = this.countingRegions.map(function (r) { return r.id === id ? updatedRegion_1 : r; });
            }
        }
        else if (type === 'polyline') {
            var updatedRegion_2 = {
                id: id,
                device: device,
                width: width,
                height: height,
                regionPoints: normalized.regionPoints,
                direction: direction
            };
            this.countingLines = this.countingLines.map(function (c) { return c.id === id ? updatedRegion_2 : c; });
        }
    };
    CustomAlertComponent.prototype.onDeleteRegion = function (type, device, id, normalized, width, height) {
        if (type === 'polygon') {
            this.motionRegions = this.motionRegions.filter(function (r) { return r.id !== id; });
            this.countingRegions = this.countingRegions.filter(function (r) { return r.id !== id; });
        }
        else if (type === 'polyline') {
            this.countingLines = this.countingLines.filter(function (r) { return r.id !== id; });
        }
    };
    CustomAlertComponent.prototype.save = function () {
        return tslib__WEBPACK_IMPORTED_MODULE_0__["__awaiter"](this, void 0, void 0, function () {
            var payload, submitRequestId, isEditMode, success;
            return tslib__WEBPACK_IMPORTED_MODULE_0__["__generator"](this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this.alertUpdated = true;
                        if (this.isDemo) {
                            return [2 /*return*/, false];
                        }
                        this.alertSubmitErrorMessage = "";
                        this.alertInvalid = false;
                        if (this.title === '' || this.description === '') {
                            this.alertInvalid = true;
                            this.selectedTab = "information";
                            return [2 /*return*/, false];
                        }
                        payload = {
                            title: this.title,
                            enabled: this.enabled,
                            description: this.description,
                            timeRange1Min: this.timeRange1Min,
                            timeRange1Max: this.timeRange1Max,
                            timeRange2Min: this.timeRange2Min,
                            timeRange2Max: this.timeRange2Max,
                            timeAdvanced: this.timeAdvanced,
                            weeklySchedule: this.buildWeeklySchedule(),
                            features: {
                                createMarker: this.generateMarker,
                                createWatchlistItem: this.generateWatchlistItem,
                            },
                            channelsAll: this.channelsAll,
                            channelsList: this.channelsList,
                            devicesAll: this.devicesAll,
                            devicesList: this.devicesList,
                            countingDevicesAll: this.countingDevicesAll,
                            countingDevicesList: this.countingDevicesList,
                            classificationAll: this.classificationAll,
                            classificationList: Array.isArray(this.classificationList) ? this.classificationList.slice() : [],
                            motionRegions: this.motionRegions,
                            countingRegions: this.countingRegions,
                            countingLines: this.countingLines,
                            inputList: this.inputList,
                            outputList: this.outputList,
                            inputsAND: this.inputsAND,
                            /* notification overriding */
                            email_email: this.email_email,
                            slack_hook: this.slack_hook,
                            slack_botname: this.slack_botname,
                            pushbullet_apikey: this.pushbullet_apikey,
                            telegram_token: this.telegram_token,
                            telegram_channel: this.telegram_channel,
                            alexa_token: this.alexa_token,
                            webhook_url: this.webhook_url,
                            ifttt_token: this.ifttt_token,
                            sms_accountsid: this.sms_accountsid,
                            sms_authtoken: this.sms_authtoken,
                            sms_telfrom: this.sms_telfrom,
                            sms_telto: this.sms_telto,
                            pushover_apikey: this.pushover_apikey,
                            pushover_sendto: this.pushover_sendto,
                        };
                        submitRequestId = this.createSubmitRequestId();
                        isEditMode = this.customAlert && this.customAlert.id;
                        this.saving = true;
                        if (isEditMode) {
                            this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_4__["UpdateCustomAlert"](payload, this.customAlert.id, submitRequestId));
                        }
                        else {
                            this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_4__["CreateCustomAlert"](payload, submitRequestId));
                        }
                        success = false;
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, , 3, 4]);
                        return [4 /*yield*/, this.waitForSubmitResult(isEditMode ? 'edit' : 'add', submitRequestId)];
                    case 2:
                        success = _a.sent();
                        return [3 /*break*/, 4];
                    case 3:
                        this.saving = false;
                        return [7 /*endfinally*/];
                    case 4:
                        if (success) {
                            this.emptyCustomAlert();
                            return [2 /*return*/, true];
                        }
                        this.selectedTab = "information";
                        return [2 /*return*/, false];
                }
            });
        });
    };
    CustomAlertComponent.prototype.createSubmitRequestId = function () {
        return "submit-" + Date.now() + "-" + Math.random().toString(36).slice(2, 10);
    };
    CustomAlertComponent.prototype.waitForSubmitResult = function (mode, submitRequestId) {
        var _this = this;
        var successType = mode === 'edit' ? _store_actions__WEBPACK_IMPORTED_MODULE_4__["UPDATE_CUSTOMALERT_SUCCESS"] : _store_actions__WEBPACK_IMPORTED_MODULE_4__["CREATE_CUSTOMALERT_SUCCESS"];
        var failureType = mode === 'edit' ? _store_actions__WEBPACK_IMPORTED_MODULE_4__["UPDATE_CUSTOMALERT_FAILURE"] : _store_actions__WEBPACK_IMPORTED_MODULE_4__["CREATE_CUSTOMALERT_FAILURE"];
        return new Promise(function (resolve) {
            var subscription = null;
            var timedOut = false;
            var finish = function (success) {
                if (timedOut) {
                    return;
                }
                timedOut = true;
                if (subscription) {
                    subscription.unsubscribe();
                }
                clearTimeout(timeout);
                resolve(success);
            };
            var timeout = window.setTimeout(function () {
                _this.alertSubmitErrorMessage = 'Unable to save alert due to a timeout. Please try again.';
                _this.selectedTab = "information";
                finish(false);
            }, _this.submitTimeoutMs);
            subscription = _this.actionsSubject.subscribe(function (action) {
                if (!action || !action.type) {
                    return;
                }
                if (action.requestId !== submitRequestId) {
                    return;
                }
                if (action.type === successType) {
                    _this.alertSubmitErrorMessage = "";
                    finish(true);
                    return;
                }
                if (action.type === failureType) {
                    var payload = action ? action.payload : null;
                    var errorCode = _this.extractErrorCode(payload);
                    var payloadText = _this.extractErrorText(payload);
                    var submitError = _this.classifySubmitError(errorCode, payloadText);
                    _this.alertSubmitErrorMessage = _this.mapSubmitErrorMessage(submitError, payloadText);
                    _this.selectedTab = "information";
                    finish(false);
                    return;
                }
            });
        });
    };
    CustomAlertComponent.prototype.extractErrorCode = function (payload) {
        if (!payload) {
            return "";
        }
        if (typeof payload === 'string') {
            return payload;
        }
        if (typeof payload.error_code === 'string') {
            return payload.error_code;
        }
        if (typeof payload.error === 'string') {
            return payload.error;
        }
        if (payload.error && typeof payload.error === 'object') {
            if (typeof payload.error.error_code === 'string') {
                return payload.error.error_code;
            }
            if (typeof payload.error.message === 'string' && typeof payload.error.ErrorCode === 'string') {
                return payload.error.ErrorCode;
            }
        }
        if (payload.error && payload.error.error && typeof payload.error.error.error_code === 'string') {
            return payload.error.error.error_code;
        }
        if (payload.meta_data && typeof payload.meta_data.error === 'string') {
            return payload.meta_data.error;
        }
        return "";
    };
    CustomAlertComponent.prototype.extractErrorText = function (payload) {
        if (!payload) {
            return "";
        }
        if (typeof payload === 'string') {
            return payload;
        }
        if (typeof payload.message === 'string') {
            return payload.message;
        }
        if (typeof payload.error === 'string') {
            return payload.error;
        }
        if (payload.error && typeof payload.error.message === 'string') {
            return payload.error.message;
        }
        if (payload.meta_data && typeof payload.meta_data.error === 'string') {
            return payload.meta_data.error;
        }
        try {
            return JSON.stringify(payload);
        }
        catch (_a) {
            return String(payload);
        }
    };
    CustomAlertComponent.prototype.classifySubmitError = function (errorCode, payloadText) {
        var lowered = ((errorCode || payloadText || "")).toLowerCase();
        if (!lowered) {
            return 'unknown';
        }
        if (lowered.indexOf('alert_not_found') >= 0 || lowered.indexOf('not found') >= 0) {
            return 'not_found';
        }
        if (lowered.indexOf('authentication_failed') >= 0 ||
            lowered.indexOf('forbidden') >= 0 ||
            lowered.indexOf('not_allowed') >= 0 ||
            lowered.indexOf('not authorized') >= 0) {
            return 'forbidden';
        }
        if (lowered.indexOf('missing') >= 0 ||
            lowered.indexOf('empty') >= 0 ||
            lowered.indexOf('binding_failed') >= 0) {
            return 'validation';
        }
        if (lowered.indexOf('alert_add_failed') >= 0 ||
            lowered.indexOf('alert_update_failed') >= 0 ||
            lowered.indexOf('wrong_while') >= 0 ||
            lowered.indexOf('database') >= 0) {
            return 'database';
        }
        return 'unknown';
    };
    CustomAlertComponent.prototype.mapSubmitErrorMessage = function (errorCode, payloadText) {
        switch (errorCode) {
            case 'not_found':
                return 'Could not save alert because it was not found.';
            case 'forbidden':
                return 'You do not have permission to edit this alert.';
            case 'validation':
                return 'Please provide a valid title and description to save the alert.';
            case 'database':
                return 'Unable to save alert due to a server error. Please try again.';
            default:
                return payloadText || 'Unable to save alert. Please try again.';
        }
    };
    CustomAlertComponent.prototype.resolveGenerateMarker = function (alert) {
        if (!alert) {
            return false;
        }
        var value = alert.features && alert.features.createMarker;
        return this.toBoolean(value);
    };
    CustomAlertComponent.prototype.resolveGenerateWatchlistItem = function (alert) {
        if (!alert) {
            return false;
        }
        var value = alert.features && alert.features.createWatchlistItem;
        return this.toBoolean(value);
    };
    CustomAlertComponent.prototype.toBoolean = function (value) {
        if (value === true || value === false) {
            return value;
        }
        if (typeof value === 'string') {
            return value.toLowerCase() === 'true';
        }
        if (typeof value === 'number') {
            return value === 1;
        }
        return false;
    };
    CustomAlertComponent.prototype.trackDevices = function (device) {
        return device.id;
    };
    CustomAlertComponent.prototype.hasUnsavedChanges = function () {
        return this.createStateSignature() !== this.initialStateSignature;
    };
    CustomAlertComponent.prototype.resetUnsavedChanges = function () {
        this.applyInitialState(this.customAlert);
        this.initialStateSignature = this.createStateSignature();
    };
    CustomAlertComponent.prototype.createStateSignature = function () {
        return JSON.stringify({
            title: this.title || "",
            description: this.description || "",
            enabled: !!this.enabled,
            generateMarker: !!this.generateMarker,
            generateWatchlistItem: !!this.generateWatchlistItem,
            devicesAll: !!this.devicesAll,
            countingDevicesAll: !!this.countingDevicesAll,
            channelsAll: !!this.channelsAll,
            classificationAll: !!this.classificationAll,
            selectedCameras: (this.selectedCameras || []).slice().sort(),
            selectedCountingCameras: (this.selectedCountingCameras || []).slice().sort(),
            selectedChannels: (this.selectedChannels || []).slice().sort(),
            selectedClassifications: (this.selectedClassifications || []).slice().sort(),
            inputList: this.inputList || [],
            outputList: this.outputList || [],
            inputsAND: !!this.inputsAND,
            timeAdvanced: !!this.timeAdvanced,
            timeRange1Min: this.timeRange1Min,
            timeRange1Max: this.timeRange1Max,
            timeRange2Min: this.timeRange2Min,
            timeRange2Max: this.timeRange2Max,
            timeRangesMonday: this.timeRangesMonday,
            timeRangesTuesday: this.timeRangesTuesday,
            timeRangesWednesday: this.timeRangesWednesday,
            timeRangesThursday: this.timeRangesThursday,
            timeRangesFriday: this.timeRangesFriday,
            timeRangesSaturday: this.timeRangesSaturday,
            timeRangesSunday: this.timeRangesSunday,
            motionRegions: this.motionRegions || [],
            countingRegions: this.countingRegions || [],
            motionLines: this.motionLines || [],
            countingLines: this.countingLines || [],
            email_email: this.email_email || "",
            slack_hook: this.slack_hook || "",
            slack_botname: this.slack_botname || "",
            pushbullet_apikey: this.pushbullet_apikey || "",
            telegram_token: this.telegram_token || "",
            telegram_channel: this.telegram_channel || "",
            alexa_token: this.alexa_token || "",
            webhook_url: this.webhook_url || "",
            ifttt_token: this.ifttt_token || "",
            sms_accountsid: this.sms_accountsid || "",
            sms_authtoken: this.sms_authtoken || "",
            sms_telfrom: this.sms_telfrom || "",
            sms_telto: this.sms_telto || "",
            pushover_apikey: this.pushover_apikey || "",
            pushover_sendto: this.pushover_sendto || "",
        });
    };
    CustomAlertComponent.prototype.applyInitialState = function (customAlert) {
        this.alertUpdated = false;
        this.alertInvalid = false;
        this.alertSubmitErrorMessage = "";
        this.saving = false;
        if (customAlert && (customAlert.id || customAlert._id)) {
            this.enabled = customAlert.enabled;
            this.title = customAlert.title;
            this.description = customAlert.description;
            this.timeRange1Min = customAlert.timeRange1Min;
            this.timeRange1Max = customAlert.timeRange1Max;
            this.timeRange2Min = customAlert.timeRange2Min;
            this.timeRange2Max = customAlert.timeRange2Max;
            this.timeAdvanced = customAlert.timeAdvanced;
            this.generateMarker = this.resolveGenerateMarker(customAlert);
            this.generateWatchlistItem = this.resolveGenerateWatchlistItem(customAlert);
            this.channelsAll = customAlert.channelsAll;
            this.channelsList = Array.isArray(customAlert.channelsList) ? customAlert.channelsList.slice() : [];
            this.devicesAll = customAlert.devicesAll;
            this.countingDevicesAll = customAlert.countingDevicesAll;
            this.devicesList = Array.isArray(customAlert.devicesList) ? customAlert.devicesList.slice() : [];
            this.countingDevicesList = Array.isArray(customAlert.countingDevicesList) ? customAlert.countingDevicesList.slice() : [];
            this.classificationAll = customAlert.classificationAll;
            this.classificationList = Array.isArray(customAlert.classificationList) ? customAlert.classificationList.slice() : [];
            this.selectedCameras = customAlert.devicesList && customAlert.devicesList.map(function (d) { return d.key; });
            this.selectedCountingCameras = customAlert.countingDevicesList && customAlert.countingDevicesList.map(function (d) { return d.key; });
            this.selectedChannels = this.channelsList.slice();
            this.selectedClassifications = this.classificationList.slice();
            this.inputList = Array.isArray(customAlert.inputList) ? customAlert.inputList.slice() : [];
            this.outputList = Array.isArray(customAlert.outputList) ? customAlert.outputList.slice() : [];
            this.inputsAND = customAlert.inputsAND;
            this.email_email = customAlert.email_email;
            this.slack_hook = customAlert.slack_hook;
            this.slack_botname = customAlert.slack_botname;
            this.pushbullet_apikey = customAlert.pushbullet_apikey;
            this.telegram_token = customAlert.telegram_token;
            this.telegram_channel = customAlert.telegram_channel;
            this.alexa_token = customAlert.alexa_token;
            this.webhook_url = customAlert.webhook_url;
            this.ifttt_token = customAlert.ifttt_token;
            this.sms_accountsid = customAlert.sms_accountsid;
            this.sms_authtoken = customAlert.sms_authtoken;
            this.sms_telfrom = customAlert.sms_telfrom;
            this.sms_telto = customAlert.sms_telto;
            this.pushover_apikey = customAlert.pushover_apikey;
            this.pushover_sendto = customAlert.pushover_sendto;
            this.motionRegions = customAlert.motionRegions ? customAlert.motionRegions : [];
            this.countingRegions = customAlert.countingRegions ? customAlert.countingRegions : [];
            this.countingLines = customAlert.countingLines ? customAlert.countingLines : [];
            this.setWeeklyScheduleFromAlert(customAlert);
            return;
        }
        this.emptyCustomAlert();
    };
    CustomAlertComponent.ctorParameters = function () { return [
        { type: _ngrx_store__WEBPACK_IMPORTED_MODULE_2__["Store"] },
        { type: _ngrx_store__WEBPACK_IMPORTED_MODULE_2__["ActionsSubject"] }
    ]; };
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])(),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", Object)
    ], CustomAlertComponent.prototype, "isDemo", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])(),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", Object)
    ], CustomAlertComponent.prototype, "customAlert", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])(),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", Object)
    ], CustomAlertComponent.prototype, "cameras", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])(),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", Object)
    ], CustomAlertComponent.prototype, "channels", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])(),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", Object)
    ], CustomAlertComponent.prototype, "ios", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])(),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", Object)
    ], CustomAlertComponent.prototype, "sites", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])(),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", Object)
    ], CustomAlertComponent.prototype, "groups", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])(),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", Object)
    ], CustomAlertComponent.prototype, "plan", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])(),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", String)
    ], CustomAlertComponent.prototype, "cloudKey", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])(),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", String)
    ], CustomAlertComponent.prototype, "timezone", void 0);
    CustomAlertComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
            selector: 'CustomAlert',
            template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! raw-loader!./custom-alert.component.html */ "./node_modules/raw-loader/dist/cjs.js!./src/app/home/alerts/blocks/custom-alert/custom-alert.component.html")).default,
            encapsulation: _angular_core__WEBPACK_IMPORTED_MODULE_1__["ViewEncapsulation"].None // @TODO: fix layout and remove View Encapsulation
            ,
            styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! ./custom-alert.component.scss */ "./src/app/home/alerts/blocks/custom-alert/custom-alert.component.scss")).default]
        }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:paramtypes", [_ngrx_store__WEBPACK_IMPORTED_MODULE_2__["Store"],
            _ngrx_store__WEBPACK_IMPORTED_MODULE_2__["ActionsSubject"]])
    ], CustomAlertComponent);
    return CustomAlertComponent;
}());



/***/ }),

/***/ "./src/app/home/alerts/blocks/detections/detections.component.scss":
/*!*************************************************************************!*\
  !*** ./src/app/home/alerts/blocks/detections/detections.component.scss ***!
  \*************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("/*\n  Override SASS' handling of HSL(a) color functions, don't touch it and let CSS handle it itself.\n  This will enable the trick with variable alpha channels for CSS color variables (see below).\n*/\n/*\n  Function for defining (not only) vertical rhythm by multiplies of 12px\n    Examples:\n    width: size(2); (equals to \"width: 24px;\")\n    line-height: size(3); (equals to \"line-height: 36px;\")\n*/\n/*\n  Responsivity mixin for custom min-width styles\n    Examples:\n    @include break-from(450px) { ... }\n*/\n/*\n  Shared loading shimmer.\n  Keep size/radius/background-color in components so they can override per-use.\n*/\n:root {\n  /*\n    Usage:\n    - regular colors: \"color: var(--hub);\"\n    - transparent colors: \"color: hsla(var(--hub-hsl), 0.3);\" (mind the \"-hsl\" suffix in variable)\n  */\n  --hub: #84569f;\n  --hub-hsl: 278, 30%, 48%;\n  --hub-darker: hsl(278, 34%, 31%);\n  --hub-darker-hsl: 278, 34%, 31%;\n  --hub-transparent: hsla(278, 30%, 48%, 0.5);\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --enterprise: hsl(162, 24%, 38%);\n  --enterprise-hsl: 162, 24%, 38%;\n  --enterprise-darker: hsl(162, 26%, 26%);\n  --enterprise-darker-hsl: 162, 26%, 26%;\n  --vault: hsl(229, 25%, 45%);\n  --vault-hsl: 229, 25%, 45%;\n  --vault-darker: hsl(230, 28%, 31%);\n  --vault-darker-hsl: 230, 28%, 31%;\n  --secondary: hsl(0, 3%, 41%);\n  --secondary-hsl: 0, 3%, 41%;\n  --secondary-darker: hsl(0, 3%, 48%);\n  --secondary-darker-hsl: 0, 3%, 48%;\n  --text: hsl(0, 3%, 15%);\n  --text-hsl: 0, 3%, 15%;\n  --text-muted: hsl(0, 3%, 41%);\n  --text-muted-hsl: 0, 3%, 41%;\n  --text-light: hsl(0, 5%, 63%);\n  --text-light-hsl: 0, 5%, 63%;\n  --text-darker: hsl(0, 3%, 0%);\n  --card: hsl(0, 0%, 100%);\n  --card-hsl: 0, 0%, 100%;\n  --card-muted: hsl(0, 0%, 98%);\n  --card-muted-hsl: 0, 0%, 98%;\n  --card-transparent: hsla(0, 0%, 100%, 0.91);\n  --info: hsl(205, 74%, 53%);\n  --info-hsl: 205, 74%, 53%;\n  --info-darker: hsl(205, 71%, 41%);\n  --info-darker-hsl: 205, 71%, 41%;\n  --success: hsl(131, 31%, 52%);\n  --success-light: hsl(131, 100%, 90%);\n  --success-hsl: 131, 31%, 52%;\n  --success-darker: hsl(130, 35%, 39%);\n  --success-darker-hsl: 130, 35%, 39%;\n  --warning: hsl(47, 86%, 47%);\n  --warning-hsl: 47, 86%, 47%;\n  --alert: hsl(2, 58%, 48%);\n  --alert-darker: hsl(2, 63%, 36%);\n  --alert-darker-hsl: 2, 63%, 36%;\n  --alert-hsl: 2, 58%, 48%;\n  --gold: hsl(51, 100%, 48%);\n  --gold-darker: hsl(51, 100%, 36%);\n  --gold-darker-hsl: 51, 100%, 36%;\n  --gold-hsl: 51, 100%, 48%;\n  --bg: hsl(0, 5%, 93%);\n  --bg-hsl: 0, 5%, 93%;\n  --bg-muted: hsl(0, 4%, 89%);\n  --bg-muted-hsl: 0, 4%, 89%;\n  --bg-white: hsl(0, 0%, 100%);\n  --bg-white-hsl: 0, 0%, 100%;\n  --bg-active: hsla(0, 0%, 0%, 0.1);\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, #b255b4 58.33%, var(--oss) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, #b255b4 100%);\n  --border-gradient: linear-gradient(90deg, hsla(278, 30%, 48%, 1) 0%, rgb(241, 48, 41) 100%);\n  --device-active: hsla(131, 31%, 52%, 1);\n  --device-inactive: hsla(0, 3%, 41%, 1);\n  --device-idle: hsla(47, 86%, 47%, 1);\n  --device-motion: hsla(2, 58%, 48%, 1);\n  --marker: hsla(47, 86%, 47%, 1);\n  --link: var(--hub);\n  --media-controls: hsla(0, 0%, 100%, 1);\n  --media-controls-bg: hsla(0, 0%, 0%, 1);\n  --media-controls-bg-light: hsla(0, 0%, 0%, 0.7);\n  --media-bar-progress: hsla(0, 0%, 100%, 0.5);\n  --media-bar-hover: hsla(0, 0%, 100%, 0.8);\n  --media-bar-detection: hsla(278, 30%, 48%, 1);\n  --media-bar-detection-highlight: hsla(47, 86%, 47%, 1);\n  --radius: 4px;\n  --main-content-gutter: 24px;\n  --grid-columns: 1fr;\n}\n:root .game2reel {\n  --hub: hsl(49 100% 50%);\n  --hub-hsl: 49 100% 50%;\n  --hub-darker: hsl(49, 100%, 40%);\n  --hub-darker-hsl: 49, 100%, 40%;\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n}\n:root .wdc {\n  --hub: hsl(0 0% 50%);\n  --hub-hsl: 0 0% 50%;\n  --hub-darker: hsl(0, 0%, 0%);\n  --hub-darker-hsl: 0, 0%, 0%;\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n}\n@media only screen and (min-width: 769px) {\n  :root {\n    --main-content-gutter: 36px;\n  }\n}\n@media only screen and (min-width: 1216px) {\n  :root {\n    --main-content-gutter: 48px;\n  }\n}\nbody.dark-theme {\n  --text: hsl(0, 0%, 90%);\n  --text-hsl: 0, 0%, 90%;\n  --text-muted: hsl(0, 0%, 70%);\n  --text-muted-hsl: 0, 0%, 70%;\n  --text-light: hsl(0, 0%, 55%);\n  --text-light-hsl: 0, 0%, 55%;\n  --text-darker: hsl(0, 0%, 100%);\n  --card: hsl(0, 0%, 18%);\n  --card-hsl: 0, 0%, 18%;\n  --card-muted: hsl(0, 0%, 15%);\n  --card-muted-hsl: 0, 0%, 15%;\n  --card-transparent: hsla(0, 0%, 18%, 0.91);\n  --bg: hsl(0, 0%, 10%);\n  --bg-hsl: 0, 0%, 10%;\n  --bg-muted: hsl(0, 0%, 20%);\n  --bg-muted-hsl: 0, 0%, 20%;\n  --bg-white: hsl(0, 0%, 15%);\n  --bg-white-hsl: 0, 0%, 15%;\n  --bg-active: hsla(0, 0%, 100%, 0.1);\n  --link: hsl(0, 0%, 100%);\n}\nbody, .sidebar-panel, .block, .card, nav, header, .mat-card, .mat-dialog-container {\n  transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease;\n}\n/*\n  Usage:\n  @extend %box-shadow;\n*/\n.all-toggle {\n  display: flex;\n  font-weight: normal;\n}\n.all-toggle SliderField {\n  margin: 0 12px 24px 0;\n}\n.description {\n  font-size: 12px;\n  color: var(--text-muted);\n  font-weight: normal;\n  margin: 0 0 12px 0;\n}\nBadge {\n  display: flex;\n  float: right;\n}\n.transparent {\n  opacity: 0.3;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi9hcHAva2VyYmVyb3Mubmcvc3JjL3Njc3MvX2FwcC52YXJpYWJsZXMuc2NzcyIsInNyYy9hcHAvaG9tZS9hbGVydHMvYmxvY2tzL2RldGVjdGlvbnMvZGV0ZWN0aW9ucy5jb21wb25lbnQuc2NzcyIsIi9hcHAva2VyYmVyb3Mubmcvc3JjL2FwcC9ob21lL2FsZXJ0cy9ibG9ja3MvZGV0ZWN0aW9ucy9kZXRlY3Rpb25zLmNvbXBvbmVudC5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUdBOzs7Q0FBQTtBQU1BOzs7OztDQUFBO0FBNkNBOzs7O0NBQUE7QUFTQTs7O0NBQUE7QUEyQkE7RUFHRTs7OztHQUFBO0VBT0EsY0FBQTtFQUNBLHdCQUFBO0VBQ0EsZ0NBQUE7RUFDQSwrQkFBQTtFQUNBLDJDQUFBO0VBQ0EsdUJBQUE7RUFDQSxzQkFBQTtFQUNBLDhCQUFBO0VBQ0EsNkJBQUE7RUFFQSxnQ0FBQTtFQUNBLCtCQUFBO0VBQ0EsdUNBQUE7RUFDQSxzQ0FBQTtFQUNBLDJCQUFBO0VBQ0EsMEJBQUE7RUFDQSxrQ0FBQTtFQUNBLGlDQUFBO0VBRUEsNEJBQUE7RUFDQSwyQkFBQTtFQUNBLG1DQUFBO0VBQ0Esa0NBQUE7RUFFQSx1QkFBQTtFQUNBLHNCQUFBO0VBQ0EsNkJBQUE7RUFDQSw0QkFBQTtFQUNBLDZCQUFBO0VBQ0EsNEJBQUE7RUFDQSw2QkFBQTtFQUVBLHdCQUFBO0VBQ0EsdUJBQUE7RUFDQSw2QkFBQTtFQUNBLDRCQUFBO0VBQ0EsMkNBQUE7RUFFQSwwQkFBQTtFQUNBLHlCQUFBO0VBQ0EsaUNBQUE7RUFDQSxnQ0FBQTtFQUNBLDZCQUFBO0VBQ0Esb0NBQUE7RUFDQSw0QkFBQTtFQUNBLG9DQUFBO0VBQ0EsbUNBQUE7RUFDQSw0QkFBQTtFQUNBLDJCQUFBO0VBQ0EseUJBQUE7RUFDQSxnQ0FBQTtFQUNBLCtCQUFBO0VBQ0Esd0JBQUE7RUFDQSwwQkFBQTtFQUNBLGlDQUFBO0VBQ0EsZ0NBQUE7RUFDQSx5QkFBQTtFQUVBLHFCQUFBO0VBQ0Esb0JBQUE7RUFDQSwyQkFBQTtFQUNBLDBCQUFBO0VBQ0EsNEJBQUE7RUFDQSwyQkFBQTtFQUNBLGlDQUFBO0VBRUEsd0ZBQUE7RUFDQSw0RUFBQTtFQUVBLDJGQUFBO0VBRUEsdUNBQUE7RUFDQSxzQ0FBQTtFQUNBLG9DQUFBO0VBQ0EscUNBQUE7RUFFQSwrQkFBQTtFQUVBLGtCQUFBO0VBRUEsc0NBQUE7RUFDQSx1Q0FBQTtFQUNBLCtDQUFBO0VBQ0EsNENBQUE7RUFDQSx5Q0FBQTtFQUNBLDZDQUFBO0VBQ0Esc0RBQUE7RUFtQ0EsYUFBQTtFQUVBLDJCQUFBO0VBUUEsbUJBQUE7QUNoSUY7QURzRkU7RUFDRSx1QkFBQTtFQUNBLHNCQUFBO0VBQ0EsZ0NBQUE7RUFDQSwrQkFBQTtFQUNBLHVCQUFBO0VBQ0Esc0JBQUE7RUFDQSw4QkFBQTtFQUNBLDZCQUFBO0VBRUEsK0VBQUE7RUFDQSxzRkFBQTtBQ3JGSjtBRHdGRTtFQUNFLG9CQUFBO0VBQ0EsbUJBQUE7RUFDQSw0QkFBQTtFQUNBLDJCQUFBO0VBQ0EsdUJBQUE7RUFDQSxzQkFBQTtFQUNBLDhCQUFBO0VBQ0EsNkJBQUE7RUFFQSwrRUFBQTtFQUNBLHNGQUFBO0FDdkZKO0FENUZJO0VBdURKO0lBdUlJLDJCQUFBO0VDOUZGO0FBQ0Y7QUQzRkk7RUFpREo7SUEwSUksMkJBQUE7RUM1RkY7QUFDRjtBRG9HQTtFQUNFLHVCQUFBO0VBQ0Esc0JBQUE7RUFDQSw2QkFBQTtFQUNBLDRCQUFBO0VBQ0EsNkJBQUE7RUFDQSw0QkFBQTtFQUNBLCtCQUFBO0VBRUEsdUJBQUE7RUFDQSxzQkFBQTtFQUNBLDZCQUFBO0VBQ0EsNEJBQUE7RUFDQSwwQ0FBQTtFQUVBLHFCQUFBO0VBQ0Esb0JBQUE7RUFDQSwyQkFBQTtFQUNBLDBCQUFBO0VBQ0EsMkJBQUE7RUFDQSwwQkFBQTtFQUNBLG1DQUFBO0VBRUEsd0JBQUE7QUNwR0Y7QUR3R0E7RUFDRSwrRUFBQTtBQ3JHRjtBRDBHQTs7O0NBQUE7QUU1UUE7RUFDRSxhQUFBO0VBQ0EsbUJBQUE7QUR5S0Y7QUN4S0U7RUFDRSxxQkFBQTtBRDBLSjtBQ3RLQTtFQUNFLGVBQUE7RUFDQSx3QkFBQTtFQUNBLG1CQUFBO0VBQ0Esa0JBQUE7QUR5S0Y7QUN0S0E7RUFDRSxhQUFBO0VBQ0EsWUFBQTtBRHlLRjtBQ3RLQTtFQUNFLFlBQUE7QUR5S0YiLCJmaWxlIjoic3JjL2FwcC9ob21lL2FsZXJ0cy9ibG9ja3MvZGV0ZWN0aW9ucy9kZXRlY3Rpb25zLmNvbXBvbmVudC5zY3NzIiwic291cmNlc0NvbnRlbnQiOlsiXG4vLyA9PT09PT09PT09IEZVTkNUSU9OUyAmIE1JWElOUyA9PT09PT09PT09IC8vXG5cbi8qXG4gIE92ZXJyaWRlIFNBU1MnIGhhbmRsaW5nIG9mIEhTTChhKSBjb2xvciBmdW5jdGlvbnMsIGRvbid0IHRvdWNoIGl0IGFuZCBsZXQgQ1NTIGhhbmRsZSBpdCBpdHNlbGYuXG4gIFRoaXMgd2lsbCBlbmFibGUgdGhlIHRyaWNrIHdpdGggdmFyaWFibGUgYWxwaGEgY2hhbm5lbHMgZm9yIENTUyBjb2xvciB2YXJpYWJsZXMgKHNlZSBiZWxvdykuXG4qL1xuQGZ1bmN0aW9uIGhzbGEoJGFyZ3MuLi4pIHsgQHJldHVybiAjeydoc2xhKCN7JGFyZ3N9KSd9OyB9XG5cbi8qXG4gIEZ1bmN0aW9uIGZvciBkZWZpbmluZyAobm90IG9ubHkpIHZlcnRpY2FsIHJoeXRobSBieSBtdWx0aXBsaWVzIG9mIDEycHhcbiAgICBFeGFtcGxlczpcbiAgICB3aWR0aDogc2l6ZSgyKTsgKGVxdWFscyB0byBcIndpZHRoOiAyNHB4O1wiKVxuICAgIGxpbmUtaGVpZ2h0OiBzaXplKDMpOyAoZXF1YWxzIHRvIFwibGluZS1oZWlnaHQ6IDM2cHg7XCIpXG4qL1xuQGZ1bmN0aW9uIHNpemUoJG11bHRpcGxpZXIpIHtcbiAgQHJldHVybiAkbXVsdGlwbGllciAqIDEycHg7XG59XG5cbi8vIEJ1bG1hIGJyZWFrcG9pbnRzXG4kZ2FwOiAzMnB4O1xuJG1vYmlsZTogNDgwcHg7XG4kdGFibGV0OiA3NjlweDtcbiRkZXNrdG9wOlx0OTYwcHggKyAoMiAqICRnYXApO1xuJHdpZGVzY3JlZW46XHQxMTUycHggKyAoMiAqICRnYXApO1xuJGZ1bGxoZDogMTM0NHB4ICsgKDIgKiAkZ2FwKTtcbiRzdXBlcndpZGU6IDE5MjBweCArICgyICogJGdhcCk7XG4kdWx0cmF3aWRlOiAyNDAwcHggKyAoMiAqICRnYXApO1xuXG4vLyBSZXNwb25zaXZlIG1peGluIChCdWxtYSdzKVxuQG1peGluIGJyZWFrKCRtZWRpYSkge1xuICBAaWYgJG1lZGlhID09IG0ge1xuICAgIEBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogJG1vYmlsZSkgeyBAY29udGVudDsgfVxuICB9XG4gIEBlbHNlIGlmICRtZWRpYSA9PSB0IHtcbiAgICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICR0YWJsZXQpIHsgQGNvbnRlbnQ7IH1cbiAgfVxuICBAZWxzZSBpZiAkbWVkaWEgPT0gZCB7XG4gICAgQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAkZGVza3RvcCkgeyBAY29udGVudDsgfVxuICB9XG4gIEBlbHNlIGlmICRtZWRpYSA9PSB3IHtcbiAgICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICR3aWRlc2NyZWVuKSB7IEBjb250ZW50OyB9XG4gIH1cbiAgQGVsc2UgaWYgJG1lZGlhID09IGYge1xuICAgIEBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogJGZ1bGxoZCkgeyBAY29udGVudDsgfVxuICB9XG4gIEBlbHNlIGlmICRtZWRpYSA9PSBzIHtcbiAgICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICRzdXBlcndpZGUpIHsgQGNvbnRlbnQ7IH1cbiAgfVxuICBAZWxzZSBpZiAkbWVkaWEgPT0gdSB7XG4gICAgQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAkdWx0cmF3aWRlKSB7IEBjb250ZW50OyB9XG4gIH1cbn1cblxuLypcbiAgUmVzcG9uc2l2aXR5IG1peGluIGZvciBjdXN0b20gbWluLXdpZHRoIHN0eWxlc1xuICAgIEV4YW1wbGVzOlxuICAgIEBpbmNsdWRlIGJyZWFrLWZyb20oNDUwcHgpIHsgLi4uIH1cbiovXG5AbWl4aW4gYnJlYWstZnJvbSgkc2l6ZSkge1xuICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICRzaXplKSB7IEBjb250ZW50OyB9XG59XG5cbi8qXG4gIFNoYXJlZCBsb2FkaW5nIHNoaW1tZXIuXG4gIEtlZXAgc2l6ZS9yYWRpdXMvYmFja2dyb3VuZC1jb2xvciBpbiBjb21wb25lbnRzIHNvIHRoZXkgY2FuIG92ZXJyaWRlIHBlci11c2UuXG4qL1xuQG1peGluIGxvYWRpbmctc2hpbW1lcihcbiAgJGR1cmF0aW9uOiAycyxcbiAgJHRpbWluZzogZWFzZS1pbi1vdXQsXG4gICRhbmdsZTogOTBkZWcsXG4gICRzdGFydDogaHNsYSh2YXIoLS1jYXJkLWhzbCksIDAuODIpLFxuICAkbWlkZGxlOiBoc2xhKHZhcigtLXRleHQtbGlnaHQtaHNsKSwgMC4xMiksXG4gICRlbmQ6IGhzbGEodmFyKC0tY2FyZC1oc2wpLCAwLjgyKSxcbiAgJGJhY2tncm91bmQtc2l6ZTogMjAwJSAxMDAlXG4pIHtcbiAgYmFja2dyb3VuZC1pbWFnZTogbGluZWFyLWdyYWRpZW50KFxuICAgICRhbmdsZSxcbiAgICAkc3RhcnQgMCUsXG4gICAgJG1pZGRsZSA1MCUsXG4gICAgJGVuZCAxMDAlXG4gICk7XG4gIGJhY2tncm91bmQtc2l6ZTogJGJhY2tncm91bmQtc2l6ZTtcbiAgYW5pbWF0aW9uOiBsb2FkaW5nLWFuaW1hdGlvbiAkZHVyYXRpb24gJHRpbWluZyBpbmZpbml0ZTtcbiAgd2lsbC1jaGFuZ2U6IGJhY2tncm91bmQtcG9zaXRpb247XG59XG5cblxuLy8gPT09PT09PT09PSBWQVJJQUJMRVMgPT09PT09PT09PSAvL1xuXG46cm9vdCB7XG5cbiAgLy8gLS0tLS0tLS0tLSBDT0xPUlMgLS0tLS0tLS0tLSAvL1xuICAvKlxuICAgIFVzYWdlOlxuICAgIC0gcmVndWxhciBjb2xvcnM6IFwiY29sb3I6IHZhcigtLWh1Yik7XCJcbiAgICAtIHRyYW5zcGFyZW50IGNvbG9yczogXCJjb2xvcjogaHNsYSh2YXIoLS1odWItaHNsKSwgMC4zKTtcIiAobWluZCB0aGUgXCItaHNsXCIgc3VmZml4IGluIHZhcmlhYmxlKVxuICAqL1xuXG4gIC8vIEhVQlxuICAtLWh1YjogIzg0NTY5ZjtcbiAgLS1odWItaHNsOiAyNzgsIDMwJSwgNDglO1xuICAtLWh1Yi1kYXJrZXI6IGhzbCgyNzgsIDM0JSwgMzElKTtcbiAgLS1odWItZGFya2VyLWhzbDogMjc4LCAzNCUsIDMxJTtcbiAgLS1odWItdHJhbnNwYXJlbnQ6IGhzbGEoMjc4LCAzMCUsIDQ4JSwgMC41KTtcbiAgLS1vc3M6IGhzbCgyLCA0OCUsIDM5JSk7XG4gIC0tb3NzLWhzbDogMiwgNDglLCAzOSU7XG4gIC0tb3NzLWRhcmtlcjogaHNsKDIsIDUyJSwgMjUlKTtcbiAgLS1vc3MtZGFya2VyLWhzbDogMiwgNTIlLCAyNSU7XG5cbiAgLS1lbnRlcnByaXNlOiBoc2woMTYyLCAyNCUsIDM4JSk7XG4gIC0tZW50ZXJwcmlzZS1oc2w6IDE2MiwgMjQlLCAzOCU7XG4gIC0tZW50ZXJwcmlzZS1kYXJrZXI6IGhzbCgxNjIsIDI2JSwgMjYlKTtcbiAgLS1lbnRlcnByaXNlLWRhcmtlci1oc2w6IDE2MiwgMjYlLCAyNiU7XG4gIC0tdmF1bHQ6IGhzbCgyMjksIDI1JSwgNDUlKTtcbiAgLS12YXVsdC1oc2w6IDIyOSwgMjUlLCA0NSU7XG4gIC0tdmF1bHQtZGFya2VyOiBoc2woMjMwLCAyOCUsIDMxJSk7XG4gIC0tdmF1bHQtZGFya2VyLWhzbDogMjMwLCAyOCUsIDMxJTtcblxuICAtLXNlY29uZGFyeTogaHNsKDAsIDMlLCA0MSUpO1xuICAtLXNlY29uZGFyeS1oc2w6IDAsIDMlLCA0MSU7XG4gIC0tc2Vjb25kYXJ5LWRhcmtlcjogaHNsKDAsIDMlLCA0OCUpO1xuICAtLXNlY29uZGFyeS1kYXJrZXItaHNsOiAwLCAzJSwgNDglO1xuXG4gIC0tdGV4dDogaHNsKDAsIDMlLCAxNSUpO1xuICAtLXRleHQtaHNsOiAwLCAzJSwgMTUlO1xuICAtLXRleHQtbXV0ZWQ6IGhzbCgwLCAzJSwgNDElKTtcbiAgLS10ZXh0LW11dGVkLWhzbDogMCwgMyUsIDQxJTtcbiAgLS10ZXh0LWxpZ2h0OiBoc2woMCwgNSUsIDYzJSk7XG4gIC0tdGV4dC1saWdodC1oc2w6IDAsIDUlLCA2MyU7XG4gIC0tdGV4dC1kYXJrZXI6IGhzbCgwLCAzJSwgMCUpO1xuXG4gIC0tY2FyZDogaHNsKDAsIDAlLCAxMDAlKTtcbiAgLS1jYXJkLWhzbDogMCwgMCUsIDEwMCU7XG4gIC0tY2FyZC1tdXRlZDogaHNsKDAsIDAlLCA5OCUpO1xuICAtLWNhcmQtbXV0ZWQtaHNsOiAwLCAwJSwgOTglO1xuICAtLWNhcmQtdHJhbnNwYXJlbnQ6IGhzbGEoMCwgMCUsIDEwMCUsIDAuOTEpO1xuXG4gIC0taW5mbzogaHNsKDIwNSwgNzQlLCA1MyUpO1xuICAtLWluZm8taHNsOiAyMDUsIDc0JSwgNTMlO1xuICAtLWluZm8tZGFya2VyOiBoc2woMjA1LCA3MSUsIDQxJSk7XG4gIC0taW5mby1kYXJrZXItaHNsOiAyMDUsIDcxJSwgNDElO1xuICAtLXN1Y2Nlc3M6IGhzbCgxMzEsIDMxJSwgNTIlKTtcbiAgLS1zdWNjZXNzLWxpZ2h0OiBoc2woMTMxLCAxMDAlLCA5MCUpO1xuICAtLXN1Y2Nlc3MtaHNsOiAxMzEsIDMxJSwgNTIlO1xuICAtLXN1Y2Nlc3MtZGFya2VyOiBoc2woMTMwLCAzNSUsIDM5JSk7XG4gIC0tc3VjY2Vzcy1kYXJrZXItaHNsOiAxMzAsIDM1JSwgMzklO1xuICAtLXdhcm5pbmc6IGhzbCg0NywgODYlLCA0NyUpO1xuICAtLXdhcm5pbmctaHNsOiA0NywgODYlLCA0NyU7XG4gIC0tYWxlcnQ6IGhzbCgyLCA1OCUsIDQ4JSk7XG4gIC0tYWxlcnQtZGFya2VyOiBoc2woMiwgNjMlLCAzNiUpO1xuICAtLWFsZXJ0LWRhcmtlci1oc2w6IDIsIDYzJSwgMzYlO1xuICAtLWFsZXJ0LWhzbDogMiwgNTglLCA0OCU7XG4gIC0tZ29sZDogaHNsKDUxLCAxMDAlLCA0OCUpO1xuICAtLWdvbGQtZGFya2VyOiBoc2woNTEsIDEwMCUsIDM2JSk7XG4gIC0tZ29sZC1kYXJrZXItaHNsOiA1MSwgMTAwJSwgMzYlO1xuICAtLWdvbGQtaHNsOiA1MSwgMTAwJSwgNDglO1xuXG4gIC0tYmc6IGhzbCgwLCA1JSwgOTMlKTtcbiAgLS1iZy1oc2w6IDAsIDUlLCA5MyU7XG4gIC0tYmctbXV0ZWQ6IGhzbCgwLCA0JSwgODklKTtcbiAgLS1iZy1tdXRlZC1oc2w6IDAsIDQlLCA4OSU7XG4gIC0tYmctd2hpdGU6IGhzbCgwLCAwJSwgMTAwJSk7XG4gIC0tYmctd2hpdGUtaHNsOiAwLCAwJSwgMTAwJTtcbiAgLS1iZy1hY3RpdmU6IGhzbGEoMCwgMCUsIDAlLCAwLjEpO1xuXG4gIC0tdXBwZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgI2IyNTViNCA1OC4zMyUsIHZhcigtLW9zcykgMTAwJSk7XG4gIC0tdXBwZXItZ3JhZGllbnQtbW9iaWxlOiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsICNiMjU1YjQgMTAwJSk7XG5cbiAgLS1ib3JkZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgaHNsYSgyNzgsIDMwJSwgNDglLCAxKSAwJSwgcmdiKDI0MSwgNDgsIDQxKSAxMDAlKTtcblxuICAtLWRldmljZS1hY3RpdmU6IGhzbGEoMTMxLCAzMSUsIDUyJSwgMSk7XG4gIC0tZGV2aWNlLWluYWN0aXZlOiBoc2xhKDAsIDMlLCA0MSUsIDEpO1xuICAtLWRldmljZS1pZGxlOiBoc2xhKDQ3LCA4NiUsIDQ3JSwgMSk7XG4gIC0tZGV2aWNlLW1vdGlvbjogaHNsYSgyLCA1OCUsIDQ4JSwgMSk7XG5cbiAgLS1tYXJrZXI6IGhzbGEoNDcsIDg2JSwgNDclLCAxKTtcblxuICAtLWxpbms6IHZhcigtLWh1Yik7XG5cbiAgLS1tZWRpYS1jb250cm9sczogaHNsYSgwLCAwJSwgMTAwJSwgMSk7XG4gIC0tbWVkaWEtY29udHJvbHMtYmc6IGhzbGEoMCwgMCUsIDAlLCAxKTtcbiAgLS1tZWRpYS1jb250cm9scy1iZy1saWdodDogaHNsYSgwLCAwJSwgMCUsIDAuNyk7XG4gIC0tbWVkaWEtYmFyLXByb2dyZXNzOiBoc2xhKDAsIDAlLCAxMDAlLCAwLjUpO1xuICAtLW1lZGlhLWJhci1ob3ZlcjogaHNsYSgwLCAwJSwgMTAwJSwgMC44KTtcbiAgLS1tZWRpYS1iYXItZGV0ZWN0aW9uOiBoc2xhKDI3OCwgMzAlLCA0OCUsIDEpO1xuICAtLW1lZGlhLWJhci1kZXRlY3Rpb24taGlnaGxpZ2h0OiBoc2xhKDQ3LCA4NiUsIDQ3JSwgMSk7XG5cbiAgLy8gR0FNRTJSRUVMXG4gIC5nYW1lMnJlZWwge1xuICAgIC0taHViOiBoc2woNDkgMTAwJSA1MCUpO1xuICAgIC0taHViLWhzbDogNDkgMTAwJSA1MCU7XG4gICAgLS1odWItZGFya2VyOiBoc2woNDksIDEwMCUsIDQwJSk7XG4gICAgLS1odWItZGFya2VyLWhzbDogNDksIDEwMCUsIDQwJTtcbiAgICAtLW9zczogaHNsKDIsIDQ4JSwgMzklKTtcbiAgICAtLW9zcy1oc2w6IDIsIDQ4JSwgMzklO1xuICAgIC0tb3NzLWRhcmtlcjogaHNsKDIsIDUyJSwgMjUlKTtcbiAgICAtLW9zcy1kYXJrZXItaHNsOiAyLCA1MiUsIDI1JTtcblxuICAgIC0tdXBwZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG4gICAgLS11cHBlci1ncmFkaWVudC1tb2JpbGU6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG4gIH1cblxuICAud2RjIHtcbiAgICAtLWh1YjogaHNsKDAgMCUgNTAlKTtcbiAgICAtLWh1Yi1oc2w6IDAgMCUgNTAlO1xuICAgIC0taHViLWRhcmtlcjogaHNsKDAsIDAlLCAwJSk7XG4gICAgLS1odWItZGFya2VyLWhzbDogMCwgMCUsIDAlO1xuICAgIC0tb3NzOiBoc2woMiwgNDglLCAzOSUpO1xuICAgIC0tb3NzLWhzbDogMiwgNDglLCAzOSU7XG4gICAgLS1vc3MtZGFya2VyOiBoc2woMiwgNTIlLCAyNSUpO1xuICAgIC0tb3NzLWRhcmtlci1oc2w6IDIsIDUyJSwgMjUlO1xuXG4gICAgLS11cHBlci1ncmFkaWVudDogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCB2YXIoLS1odWItZGFya2VyKSAxMDAlKTtcbiAgICAtLXVwcGVyLWdyYWRpZW50LW1vYmlsZTogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCB2YXIoLS1odWItZGFya2VyKSAxMDAlKTtcbiAgfVxuXG5cblxuICAvLyAtLS0tLS0tLS0tIFVJIC0tLS0tLS0tLS0gLy9cblxuICAtLXJhZGl1czogNHB4O1xuXG4gIC0tbWFpbi1jb250ZW50LWd1dHRlcjogMjRweDsgLy8gbWFyZ2lucyBiZXR3ZWVuIG1haW4gY29udGVudCBhbmQgc2lkZWJhci92aWV3cG9ydFxuICBAaW5jbHVkZSBicmVhayh0KSB7XG4gICAgLS1tYWluLWNvbnRlbnQtZ3V0dGVyOiAzNnB4O1xuICB9XG4gIEBpbmNsdWRlIGJyZWFrKHcpIHtcbiAgICAtLW1haW4tY29udGVudC1ndXR0ZXI6IDQ4cHg7XG4gIH1cblxuICAtLWdyaWQtY29sdW1uczogMWZyO1xuXG59XG5cbi8vID09PT09PT09PT0gREFSSyBUSEVNRSA9PT09PT09PT09IC8vXG5cbmJvZHkuZGFyay10aGVtZSB7XG4gIC0tdGV4dDogaHNsKDAsIDAlLCA5MCUpO1xuICAtLXRleHQtaHNsOiAwLCAwJSwgOTAlO1xuICAtLXRleHQtbXV0ZWQ6IGhzbCgwLCAwJSwgNzAlKTtcbiAgLS10ZXh0LW11dGVkLWhzbDogMCwgMCUsIDcwJTtcbiAgLS10ZXh0LWxpZ2h0OiBoc2woMCwgMCUsIDU1JSk7XG4gIC0tdGV4dC1saWdodC1oc2w6IDAsIDAlLCA1NSU7XG4gIC0tdGV4dC1kYXJrZXI6IGhzbCgwLCAwJSwgMTAwJSk7XG5cbiAgLS1jYXJkOiBoc2woMCwgMCUsIDE4JSk7XG4gIC0tY2FyZC1oc2w6IDAsIDAlLCAxOCU7XG4gIC0tY2FyZC1tdXRlZDogaHNsKDAsIDAlLCAxNSUpO1xuICAtLWNhcmQtbXV0ZWQtaHNsOiAwLCAwJSwgMTUlO1xuICAtLWNhcmQtdHJhbnNwYXJlbnQ6IGhzbGEoMCwgMCUsIDE4JSwgMC45MSk7XG5cbiAgLS1iZzogaHNsKDAsIDAlLCAxMCUpO1xuICAtLWJnLWhzbDogMCwgMCUsIDEwJTtcbiAgLS1iZy1tdXRlZDogaHNsKDAsIDAlLCAyMCUpO1xuICAtLWJnLW11dGVkLWhzbDogMCwgMCUsIDIwJTtcbiAgLS1iZy13aGl0ZTogaHNsKDAsIDAlLCAxNSUpO1xuICAtLWJnLXdoaXRlLWhzbDogMCwgMCUsIDE1JTtcbiAgLS1iZy1hY3RpdmU6IGhzbGEoMCwgMCUsIDEwMCUsIDAuMSk7XG5cbiAgLS1saW5rOiBoc2woMCwgMCUsIDEwMCUpO1xufVxuXG4vLyBUaGVtZSB0cmFuc2l0aW9uIGZvciBzbW9vdGggZGFyayBtb2RlIHN3aXRjaGluZ1xuYm9keSwgLnNpZGViYXItcGFuZWwsIC5ibG9jaywgLmNhcmQsIG5hdiwgaGVhZGVyLCAubWF0LWNhcmQsIC5tYXQtZGlhbG9nLWNvbnRhaW5lciB7XG4gIHRyYW5zaXRpb246IGJhY2tncm91bmQtY29sb3IgMC4zcyBlYXNlLCBjb2xvciAwLjNzIGVhc2UsIGJvcmRlci1jb2xvciAwLjNzIGVhc2U7XG59XG5cblxuLy8gPT09PT09PT09PSBQTEFDRUhPTERFUlMgPT09PT09PT09PSAvL1xuLypcbiAgVXNhZ2U6XG4gIEBleHRlbmQgJWJveC1zaGFkb3c7XG4qL1xuXG4lY2FyZC1oZWFkZXItc2hhZG93IHtcbiAgYm94LXNoYWRvdzogMCAxcHggMXB4IHJnYmEoMCwgMCwgMCwgMC4wNyk7XG59XG5cbiVjYXJkLWZvb3Rlci1zaGFkb3cge1xuICBib3gtc2hhZG93OiAwIC0xcHggMXB4IHJnYmEoMCwgMCwgMCwgMC4wNyk7XG59XG5cbiVib3gtc2hhZG93IHtcbiAgYm94LXNoYWRvdzogMHB4IDRweCA0cHggcmdiYSgwLCAwLCAwLCAwLjAzKTtcbn1cblxuJWJveC1zaGFkb3ctYmlnZ2VyIHtcbiAgYm94LXNoYWRvdzogMHB4IDRweCAzNHB4IHJnYmEoMCwgMCwgMCwgMC4wNCksIDBweCAzcHggNHB4IHJnYmEoMCwgMCwgMCwgMC4xKTtcbn1cblxuJW1vZGFsLXNoYWRvdyB7XG4gIGJveC1zaGFkb3c6IDBweCA0cHggMzRweCByZ2JhKDAsIDAsIDAsIDAuMjQpLCAwcHggM3B4IDRweCByZ2JhKDAsIDAsIDAsIDAuMik7XG59XG5cbiV0Zngge1xuICB0cmFuc2l0aW9uOiBhbGwgMC4xcztcbn1cblxuJXRleHQtZWxsaXBzaXMge1xuICBvdmVyZmxvdzogaGlkZGVuO1xuICB0ZXh0LW92ZXJmbG93OiBlbGxpcHNpcztcbiAgd2hpdGUtc3BhY2U6IG5vd3JhcDtcbn1cblxuLy8gTWl4aW4gZm9yIGNvbW1vbiBmbGV4IHN0eWxlc1xuQG1peGluIGZsZXgtc3BhY2Uge1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWJldHdlZW47XG59XG5cbkBtaXhpbiBmbGV4LWNlbnRlciB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGp1c3RpZnktY29udGVudDogY2VudGVyO1xufVxuXG4vLyBNaXhpbiBmb3IgYnV0dG9uIHN0eWxlc1xuQG1peGluIGJ1dHRvbi1zdHlsZXMoJGJnLWNvbG9yLCAkYm9yZGVyLWNvbG9yKSB7XG4gIHBhZGRpbmc6IHNpemUoMC4yNSkgc2l6ZSgxKTtcbiAgYm94LXNpemluZzogYm9yZGVyLWJveDtcbiAgYmFja2dyb3VuZC1jb2xvcjogJGJnLWNvbG9yO1xuICBjb2xvcjogdmFyKC0tY2FyZCk7XG4gIGJvcmRlci1yYWRpdXM6IHZhcigtLXJhZGl1cyk7XG4gIGJvcmRlci1ib3R0b206IDJweCBzb2xpZCAkYm9yZGVyLWNvbG9yO1xuICB0cmFuc2l0aW9uOiBiYWNrZ3JvdW5kLWNvbG9yIDAuM3M7XG4gIGN1cnNvcjogcG9pbnRlcjtcbn1cblxuLy8gTWl4aW4gZm9yIGljb24gc3R5bGVzXG5AbWl4aW4gaWNvbi1zdHlsZXMge1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgaGVpZ2h0OiBzaXplKDEpO1xuICB3aWR0aDogc2l6ZSgxKTtcbn1cblxuLy8gTWl4aW4gZm9yIGhvdmVyIHN0eWxlc1xuQG1peGluIGhvdmVyLXN0eWxlcygkYmctY29sb3IpIHtcbiAgJjpob3ZlciB7XG4gICAgYm9yZGVyOiAwO1xuICAgIGJhY2tncm91bmQtY29sb3I6ICRiZy1jb2xvcjtcbiAgfVxufVxuXG5AbWl4aW4gZWRpdC1idXR0b257XG4gIGNvbG9yOiB2YXIoLS1odWIpO1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgU3ZnSWNvbntcbiAgICBjdXJzb3I6IHBvaW50ZXI7XG4gICAgaGVpZ2h0OiBzaXplKDEuMjUpO1xuICAgIHdpZHRoOiBzaXplKDEuMjUpO1xuICAgICY6aG92ZXIsICYuLS1hY3RpdmV7XG4gICAgICBjb2xvcjogdmFyKC0taHViLWRhcmtlcik7XG4gICAgfVxuICB9XG59XG4iLCIvKlxuICBPdmVycmlkZSBTQVNTJyBoYW5kbGluZyBvZiBIU0woYSkgY29sb3IgZnVuY3Rpb25zLCBkb24ndCB0b3VjaCBpdCBhbmQgbGV0IENTUyBoYW5kbGUgaXQgaXRzZWxmLlxuICBUaGlzIHdpbGwgZW5hYmxlIHRoZSB0cmljayB3aXRoIHZhcmlhYmxlIGFscGhhIGNoYW5uZWxzIGZvciBDU1MgY29sb3IgdmFyaWFibGVzIChzZWUgYmVsb3cpLlxuKi9cbi8qXG4gIEZ1bmN0aW9uIGZvciBkZWZpbmluZyAobm90IG9ubHkpIHZlcnRpY2FsIHJoeXRobSBieSBtdWx0aXBsaWVzIG9mIDEycHhcbiAgICBFeGFtcGxlczpcbiAgICB3aWR0aDogc2l6ZSgyKTsgKGVxdWFscyB0byBcIndpZHRoOiAyNHB4O1wiKVxuICAgIGxpbmUtaGVpZ2h0OiBzaXplKDMpOyAoZXF1YWxzIHRvIFwibGluZS1oZWlnaHQ6IDM2cHg7XCIpXG4qL1xuLypcbiAgUmVzcG9uc2l2aXR5IG1peGluIGZvciBjdXN0b20gbWluLXdpZHRoIHN0eWxlc1xuICAgIEV4YW1wbGVzOlxuICAgIEBpbmNsdWRlIGJyZWFrLWZyb20oNDUwcHgpIHsgLi4uIH1cbiovXG4vKlxuICBTaGFyZWQgbG9hZGluZyBzaGltbWVyLlxuICBLZWVwIHNpemUvcmFkaXVzL2JhY2tncm91bmQtY29sb3IgaW4gY29tcG9uZW50cyBzbyB0aGV5IGNhbiBvdmVycmlkZSBwZXItdXNlLlxuKi9cbjpyb290IHtcbiAgLypcbiAgICBVc2FnZTpcbiAgICAtIHJlZ3VsYXIgY29sb3JzOiBcImNvbG9yOiB2YXIoLS1odWIpO1wiXG4gICAgLSB0cmFuc3BhcmVudCBjb2xvcnM6IFwiY29sb3I6IGhzbGEodmFyKC0taHViLWhzbCksIDAuMyk7XCIgKG1pbmQgdGhlIFwiLWhzbFwiIHN1ZmZpeCBpbiB2YXJpYWJsZSlcbiAgKi9cbiAgLS1odWI6ICM4NDU2OWY7XG4gIC0taHViLWhzbDogMjc4LCAzMCUsIDQ4JTtcbiAgLS1odWItZGFya2VyOiBoc2woMjc4LCAzNCUsIDMxJSk7XG4gIC0taHViLWRhcmtlci1oc2w6IDI3OCwgMzQlLCAzMSU7XG4gIC0taHViLXRyYW5zcGFyZW50OiBoc2xhKDI3OCwgMzAlLCA0OCUsIDAuNSk7XG4gIC0tb3NzOiBoc2woMiwgNDglLCAzOSUpO1xuICAtLW9zcy1oc2w6IDIsIDQ4JSwgMzklO1xuICAtLW9zcy1kYXJrZXI6IGhzbCgyLCA1MiUsIDI1JSk7XG4gIC0tb3NzLWRhcmtlci1oc2w6IDIsIDUyJSwgMjUlO1xuICAtLWVudGVycHJpc2U6IGhzbCgxNjIsIDI0JSwgMzglKTtcbiAgLS1lbnRlcnByaXNlLWhzbDogMTYyLCAyNCUsIDM4JTtcbiAgLS1lbnRlcnByaXNlLWRhcmtlcjogaHNsKDE2MiwgMjYlLCAyNiUpO1xuICAtLWVudGVycHJpc2UtZGFya2VyLWhzbDogMTYyLCAyNiUsIDI2JTtcbiAgLS12YXVsdDogaHNsKDIyOSwgMjUlLCA0NSUpO1xuICAtLXZhdWx0LWhzbDogMjI5LCAyNSUsIDQ1JTtcbiAgLS12YXVsdC1kYXJrZXI6IGhzbCgyMzAsIDI4JSwgMzElKTtcbiAgLS12YXVsdC1kYXJrZXItaHNsOiAyMzAsIDI4JSwgMzElO1xuICAtLXNlY29uZGFyeTogaHNsKDAsIDMlLCA0MSUpO1xuICAtLXNlY29uZGFyeS1oc2w6IDAsIDMlLCA0MSU7XG4gIC0tc2Vjb25kYXJ5LWRhcmtlcjogaHNsKDAsIDMlLCA0OCUpO1xuICAtLXNlY29uZGFyeS1kYXJrZXItaHNsOiAwLCAzJSwgNDglO1xuICAtLXRleHQ6IGhzbCgwLCAzJSwgMTUlKTtcbiAgLS10ZXh0LWhzbDogMCwgMyUsIDE1JTtcbiAgLS10ZXh0LW11dGVkOiBoc2woMCwgMyUsIDQxJSk7XG4gIC0tdGV4dC1tdXRlZC1oc2w6IDAsIDMlLCA0MSU7XG4gIC0tdGV4dC1saWdodDogaHNsKDAsIDUlLCA2MyUpO1xuICAtLXRleHQtbGlnaHQtaHNsOiAwLCA1JSwgNjMlO1xuICAtLXRleHQtZGFya2VyOiBoc2woMCwgMyUsIDAlKTtcbiAgLS1jYXJkOiBoc2woMCwgMCUsIDEwMCUpO1xuICAtLWNhcmQtaHNsOiAwLCAwJSwgMTAwJTtcbiAgLS1jYXJkLW11dGVkOiBoc2woMCwgMCUsIDk4JSk7XG4gIC0tY2FyZC1tdXRlZC1oc2w6IDAsIDAlLCA5OCU7XG4gIC0tY2FyZC10cmFuc3BhcmVudDogaHNsYSgwLCAwJSwgMTAwJSwgMC45MSk7XG4gIC0taW5mbzogaHNsKDIwNSwgNzQlLCA1MyUpO1xuICAtLWluZm8taHNsOiAyMDUsIDc0JSwgNTMlO1xuICAtLWluZm8tZGFya2VyOiBoc2woMjA1LCA3MSUsIDQxJSk7XG4gIC0taW5mby1kYXJrZXItaHNsOiAyMDUsIDcxJSwgNDElO1xuICAtLXN1Y2Nlc3M6IGhzbCgxMzEsIDMxJSwgNTIlKTtcbiAgLS1zdWNjZXNzLWxpZ2h0OiBoc2woMTMxLCAxMDAlLCA5MCUpO1xuICAtLXN1Y2Nlc3MtaHNsOiAxMzEsIDMxJSwgNTIlO1xuICAtLXN1Y2Nlc3MtZGFya2VyOiBoc2woMTMwLCAzNSUsIDM5JSk7XG4gIC0tc3VjY2Vzcy1kYXJrZXItaHNsOiAxMzAsIDM1JSwgMzklO1xuICAtLXdhcm5pbmc6IGhzbCg0NywgODYlLCA0NyUpO1xuICAtLXdhcm5pbmctaHNsOiA0NywgODYlLCA0NyU7XG4gIC0tYWxlcnQ6IGhzbCgyLCA1OCUsIDQ4JSk7XG4gIC0tYWxlcnQtZGFya2VyOiBoc2woMiwgNjMlLCAzNiUpO1xuICAtLWFsZXJ0LWRhcmtlci1oc2w6IDIsIDYzJSwgMzYlO1xuICAtLWFsZXJ0LWhzbDogMiwgNTglLCA0OCU7XG4gIC0tZ29sZDogaHNsKDUxLCAxMDAlLCA0OCUpO1xuICAtLWdvbGQtZGFya2VyOiBoc2woNTEsIDEwMCUsIDM2JSk7XG4gIC0tZ29sZC1kYXJrZXItaHNsOiA1MSwgMTAwJSwgMzYlO1xuICAtLWdvbGQtaHNsOiA1MSwgMTAwJSwgNDglO1xuICAtLWJnOiBoc2woMCwgNSUsIDkzJSk7XG4gIC0tYmctaHNsOiAwLCA1JSwgOTMlO1xuICAtLWJnLW11dGVkOiBoc2woMCwgNCUsIDg5JSk7XG4gIC0tYmctbXV0ZWQtaHNsOiAwLCA0JSwgODklO1xuICAtLWJnLXdoaXRlOiBoc2woMCwgMCUsIDEwMCUpO1xuICAtLWJnLXdoaXRlLWhzbDogMCwgMCUsIDEwMCU7XG4gIC0tYmctYWN0aXZlOiBoc2xhKDAsIDAlLCAwJSwgMC4xKTtcbiAgLS11cHBlci1ncmFkaWVudDogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCAjYjI1NWI0IDU4LjMzJSwgdmFyKC0tb3NzKSAxMDAlKTtcbiAgLS11cHBlci1ncmFkaWVudC1tb2JpbGU6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgI2IyNTViNCAxMDAlKTtcbiAgLS1ib3JkZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgaHNsYSgyNzgsIDMwJSwgNDglLCAxKSAwJSwgcmdiKDI0MSwgNDgsIDQxKSAxMDAlKTtcbiAgLS1kZXZpY2UtYWN0aXZlOiBoc2xhKDEzMSwgMzElLCA1MiUsIDEpO1xuICAtLWRldmljZS1pbmFjdGl2ZTogaHNsYSgwLCAzJSwgNDElLCAxKTtcbiAgLS1kZXZpY2UtaWRsZTogaHNsYSg0NywgODYlLCA0NyUsIDEpO1xuICAtLWRldmljZS1tb3Rpb246IGhzbGEoMiwgNTglLCA0OCUsIDEpO1xuICAtLW1hcmtlcjogaHNsYSg0NywgODYlLCA0NyUsIDEpO1xuICAtLWxpbms6IHZhcigtLWh1Yik7XG4gIC0tbWVkaWEtY29udHJvbHM6IGhzbGEoMCwgMCUsIDEwMCUsIDEpO1xuICAtLW1lZGlhLWNvbnRyb2xzLWJnOiBoc2xhKDAsIDAlLCAwJSwgMSk7XG4gIC0tbWVkaWEtY29udHJvbHMtYmctbGlnaHQ6IGhzbGEoMCwgMCUsIDAlLCAwLjcpO1xuICAtLW1lZGlhLWJhci1wcm9ncmVzczogaHNsYSgwLCAwJSwgMTAwJSwgMC41KTtcbiAgLS1tZWRpYS1iYXItaG92ZXI6IGhzbGEoMCwgMCUsIDEwMCUsIDAuOCk7XG4gIC0tbWVkaWEtYmFyLWRldGVjdGlvbjogaHNsYSgyNzgsIDMwJSwgNDglLCAxKTtcbiAgLS1tZWRpYS1iYXItZGV0ZWN0aW9uLWhpZ2hsaWdodDogaHNsYSg0NywgODYlLCA0NyUsIDEpO1xuICAtLXJhZGl1czogNHB4O1xuICAtLW1haW4tY29udGVudC1ndXR0ZXI6IDI0cHg7XG4gIC0tZ3JpZC1jb2x1bW5zOiAxZnI7XG59XG46cm9vdCAuZ2FtZTJyZWVsIHtcbiAgLS1odWI6IGhzbCg0OSAxMDAlIDUwJSk7XG4gIC0taHViLWhzbDogNDkgMTAwJSA1MCU7XG4gIC0taHViLWRhcmtlcjogaHNsKDQ5LCAxMDAlLCA0MCUpO1xuICAtLWh1Yi1kYXJrZXItaHNsOiA0OSwgMTAwJSwgNDAlO1xuICAtLW9zczogaHNsKDIsIDQ4JSwgMzklKTtcbiAgLS1vc3MtaHNsOiAyLCA0OCUsIDM5JTtcbiAgLS1vc3MtZGFya2VyOiBoc2woMiwgNTIlLCAyNSUpO1xuICAtLW9zcy1kYXJrZXItaHNsOiAyLCA1MiUsIDI1JTtcbiAgLS11cHBlci1ncmFkaWVudDogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCB2YXIoLS1odWItZGFya2VyKSAxMDAlKTtcbiAgLS11cHBlci1ncmFkaWVudC1tb2JpbGU6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG59XG46cm9vdCAud2RjIHtcbiAgLS1odWI6IGhzbCgwIDAlIDUwJSk7XG4gIC0taHViLWhzbDogMCAwJSA1MCU7XG4gIC0taHViLWRhcmtlcjogaHNsKDAsIDAlLCAwJSk7XG4gIC0taHViLWRhcmtlci1oc2w6IDAsIDAlLCAwJTtcbiAgLS1vc3M6IGhzbCgyLCA0OCUsIDM5JSk7XG4gIC0tb3NzLWhzbDogMiwgNDglLCAzOSU7XG4gIC0tb3NzLWRhcmtlcjogaHNsKDIsIDUyJSwgMjUlKTtcbiAgLS1vc3MtZGFya2VyLWhzbDogMiwgNTIlLCAyNSU7XG4gIC0tdXBwZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG4gIC0tdXBwZXItZ3JhZGllbnQtbW9iaWxlOiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsIHZhcigtLWh1Yi1kYXJrZXIpIDEwMCUpO1xufVxuQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiA3NjlweCkge1xuICA6cm9vdCB7XG4gICAgLS1tYWluLWNvbnRlbnQtZ3V0dGVyOiAzNnB4O1xuICB9XG59XG5AbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6IDEyMTZweCkge1xuICA6cm9vdCB7XG4gICAgLS1tYWluLWNvbnRlbnQtZ3V0dGVyOiA0OHB4O1xuICB9XG59XG5cbmJvZHkuZGFyay10aGVtZSB7XG4gIC0tdGV4dDogaHNsKDAsIDAlLCA5MCUpO1xuICAtLXRleHQtaHNsOiAwLCAwJSwgOTAlO1xuICAtLXRleHQtbXV0ZWQ6IGhzbCgwLCAwJSwgNzAlKTtcbiAgLS10ZXh0LW11dGVkLWhzbDogMCwgMCUsIDcwJTtcbiAgLS10ZXh0LWxpZ2h0OiBoc2woMCwgMCUsIDU1JSk7XG4gIC0tdGV4dC1saWdodC1oc2w6IDAsIDAlLCA1NSU7XG4gIC0tdGV4dC1kYXJrZXI6IGhzbCgwLCAwJSwgMTAwJSk7XG4gIC0tY2FyZDogaHNsKDAsIDAlLCAxOCUpO1xuICAtLWNhcmQtaHNsOiAwLCAwJSwgMTglO1xuICAtLWNhcmQtbXV0ZWQ6IGhzbCgwLCAwJSwgMTUlKTtcbiAgLS1jYXJkLW11dGVkLWhzbDogMCwgMCUsIDE1JTtcbiAgLS1jYXJkLXRyYW5zcGFyZW50OiBoc2xhKDAsIDAlLCAxOCUsIDAuOTEpO1xuICAtLWJnOiBoc2woMCwgMCUsIDEwJSk7XG4gIC0tYmctaHNsOiAwLCAwJSwgMTAlO1xuICAtLWJnLW11dGVkOiBoc2woMCwgMCUsIDIwJSk7XG4gIC0tYmctbXV0ZWQtaHNsOiAwLCAwJSwgMjAlO1xuICAtLWJnLXdoaXRlOiBoc2woMCwgMCUsIDE1JSk7XG4gIC0tYmctd2hpdGUtaHNsOiAwLCAwJSwgMTUlO1xuICAtLWJnLWFjdGl2ZTogaHNsYSgwLCAwJSwgMTAwJSwgMC4xKTtcbiAgLS1saW5rOiBoc2woMCwgMCUsIDEwMCUpO1xufVxuXG5ib2R5LCAuc2lkZWJhci1wYW5lbCwgLmJsb2NrLCAuY2FyZCwgbmF2LCBoZWFkZXIsIC5tYXQtY2FyZCwgLm1hdC1kaWFsb2ctY29udGFpbmVyIHtcbiAgdHJhbnNpdGlvbjogYmFja2dyb3VuZC1jb2xvciAwLjNzIGVhc2UsIGNvbG9yIDAuM3MgZWFzZSwgYm9yZGVyLWNvbG9yIDAuM3MgZWFzZTtcbn1cblxuLypcbiAgVXNhZ2U6XG4gIEBleHRlbmQgJWJveC1zaGFkb3c7XG4qL1xuLmFsbC10b2dnbGUge1xuICBkaXNwbGF5OiBmbGV4O1xuICBmb250LXdlaWdodDogbm9ybWFsO1xufVxuLmFsbC10b2dnbGUgU2xpZGVyRmllbGQge1xuICBtYXJnaW46IDAgMTJweCAyNHB4IDA7XG59XG5cbi5kZXNjcmlwdGlvbiB7XG4gIGZvbnQtc2l6ZTogMTJweDtcbiAgY29sb3I6IHZhcigtLXRleHQtbXV0ZWQpO1xuICBmb250LXdlaWdodDogbm9ybWFsO1xuICBtYXJnaW46IDAgMCAxMnB4IDA7XG59XG5cbkJhZGdlIHtcbiAgZGlzcGxheTogZmxleDtcbiAgZmxvYXQ6IHJpZ2h0O1xufVxuXG4udHJhbnNwYXJlbnQge1xuICBvcGFjaXR5OiAwLjM7XG59IiwiQGltcG9ydCBcIi4uLy4uLy4uLy4uLy4uL3Njc3MvX2FwcC52YXJpYWJsZXMuc2Nzc1wiO1xuXG4uYWxsLXRvZ2dsZSB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGZvbnQtd2VpZ2h0OiBub3JtYWw7XG4gIFNsaWRlckZpZWxkIHtcbiAgICBtYXJnaW46ICAwIHNpemUoMSkgc2l6ZSgyKSAwO1xuICB9XG59XG5cbi5kZXNjcmlwdGlvbiB7XG4gIGZvbnQtc2l6ZTogc2l6ZSgxKTtcbiAgY29sb3I6IHZhcigtLXRleHQtbXV0ZWQpO1xuICBmb250LXdlaWdodDogbm9ybWFsO1xuICBtYXJnaW46IDAgMCBzaXplKDEpIDA7XG59XG5cbkJhZGdlIHtcbiAgZGlzcGxheTogZmxleDtcbiAgZmxvYXQ6IHJpZ2h0O1xufVxuXG4udHJhbnNwYXJlbnQge1xuICBvcGFjaXR5OiAwLjM7XG59XG4iXX0= */");

/***/ }),

/***/ "./src/app/home/alerts/blocks/detections/detections.component.ts":
/*!***********************************************************************!*\
  !*** ./src/app/home/alerts/blocks/detections/detections.component.ts ***!
  \***********************************************************************/
/*! exports provided: DetectionsComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "DetectionsComponent", function() { return DetectionsComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _ngrx_store__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @ngrx/store */ "./node_modules/@ngrx/store/fesm5/store.js");
/* harmony import */ var _store__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../store */ "./src/app/home/alerts/store/index.ts");
/* harmony import */ var _store_actions__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../store/actions */ "./src/app/home/alerts/store/actions.ts");
/* harmony import */ var _shared_subscription_info__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../../shared/subscription.info */ "./src/app/shared/subscription.info.ts");






var DetectionsComponent = /** @class */ (function () {
    function DetectionsComponent(store) {
        this.store = store;
        this.detections$ = this.store.select(_store__WEBPACK_IMPORTED_MODULE_3__["getDetections"]);
        this.selectedCameras = [];
        this.selectedChannels = [];
        this.selectedClassifications = [];
        this.classifications = [
            { text: "pedestrian", value: "pedestrian" },
            { text: "cyclist", value: "cyclist" },
            { text: "animal", value: "animal" },
            { text: "car", value: "car" },
        ];
        this.levels = _shared_subscription_info__WEBPACK_IMPORTED_MODULE_5__["Levels"];
        this.open = false;
        this.timeRange1Min = 0;
        this.timeRange1Max = 24;
        this.timeRange2Min = 0;
        this.timeRange2Max = 24;
        this.options = {
            floor: 0,
            ceil: 24,
            step: 1,
            disabled: false,
            showTicks: true,
            draggableRange: true,
            translate: function (value, label) {
                return value + "h";
            }
        };
        this.toggleEnable = this.toggleEnable.bind(this);
        this.selectCameras = this.selectCameras.bind(this);
        this.selectChannels = this.selectChannels.bind(this);
        this.selectClassifications = this.selectClassifications.bind(this);
        this.toggleDevices = this.toggleDevices.bind(this);
        this.toggleChannels = this.toggleChannels.bind(this);
        this.toggleClassifications = this.toggleClassifications.bind(this);
        this.changeDuration1 = this.changeDuration1.bind(this);
        this.changeDuration2 = this.changeDuration2.bind(this);
    }
    DetectionsComponent.prototype.ngOnInit = function () {
        var _this = this;
        this.detectionsSubscription = this.detections$.subscribe(function (detections) {
            _this.detections = Object.assign({}, detections);
            _this.selectedCameras = [];
            _this.selectedChannels = [];
            _this.selectedClassifications = [];
            _this.timeRange1Min = _this.detections.timeRange1Min;
            _this.timeRange1Max = _this.detections.timeRange1Max;
            _this.timeRange2Min = _this.detections.timeRange2Min;
            _this.timeRange2Max = _this.detections.timeRange2Max;
            if (!_this.detections.devicesList) {
                _this.detections.devicesList = [];
            }
            if (!_this.detections.channelsList) {
                _this.detections.channelsList = [];
            }
            if (!_this.detections.classificationList) {
                _this.detections.classificationList = [];
            }
            if (_this.detections.devicesList) {
                _this.selectedCameras = _this.detections.devicesList ? _this.detections.devicesList.map(function (c) {
                    return c.key;
                }) : [];
                _this.selectedChannels = _this.detections.channelsList ? _this.detections.channelsList : [];
                _this.selectedClassifications = _this.detections.classificationList ? _this.detections.classificationList : [];
            }
        });
    };
    DetectionsComponent.prototype.changeDuration1 = function (event) {
        if (!this.isDemo) {
            this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_4__["UpdateNotificationsSettings"]({
                type: 'detections',
                payload: {
                    timeRange1Min: event.value,
                    timeRange1Max: event.highValue
                }
            }));
        }
    };
    DetectionsComponent.prototype.changeDuration2 = function (event) {
        if (!this.isDemo) {
            this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_4__["UpdateNotificationsSettings"]({
                type: 'detections',
                payload: {
                    timeRange2Min: event.value,
                    timeRange2Max: event.highValue
                }
            }));
        }
    };
    DetectionsComponent.prototype.toggleEnable = function (status) {
        if (!this.isDemo) {
            this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_4__["UpdateNotificationsSettings"]({
                type: 'detections',
                payload: {
                    enabled: status
                }
            }));
        }
    };
    DetectionsComponent.prototype.toggleDevices = function (status) {
        if (!this.isDemo) {
            this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_4__["UpdateNotificationsSettings"]({
                type: 'detections',
                payload: {
                    devicesAll: status
                }
            }));
        }
    };
    DetectionsComponent.prototype.toggleChannels = function (status) {
        if (!this.isDemo) {
            this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_4__["UpdateNotificationsSettings"]({
                type: 'detections',
                payload: {
                    channelsAll: status
                }
            }));
        }
    };
    DetectionsComponent.prototype.toggleClassifications = function (status) {
        if (!this.isDemo) {
            this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_4__["UpdateNotificationsSettings"]({
                type: 'detections',
                payload: {
                    classificationAll: status
                }
            }));
        }
    };
    DetectionsComponent.prototype.selectCameras = function (cameras) {
        this.detections.devicesList = cameras.map(function (c) {
            return { key: c };
        });
    };
    DetectionsComponent.prototype.selectChannels = function (channels) {
        this.detections.channelsList = channels;
    };
    DetectionsComponent.prototype.selectClassifications = function (classifications) {
        this.detections.classificationList = classifications;
    };
    DetectionsComponent.prototype.save = function () {
        if (!this.isDemo) {
            this.detections.timeAdvanced = true; // should be modified TODO.
            this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_4__["UpdateNotificationsSettings"]({
                type: 'detections',
                payload: tslib__WEBPACK_IMPORTED_MODULE_0__["__assign"]({}, this.detections, { timeRange1Min: this.timeRange1Min, timeRange1Max: this.timeRange1Max, timeRange2Min: this.timeRange2Min, timeRange2Max: this.timeRange2Max })
            }));
            this.open = !this.open;
        }
    };
    DetectionsComponent.prototype.ngOnDestroy = function () {
        this.detectionsSubscription.unsubscribe();
    };
    DetectionsComponent.ctorParameters = function () { return [
        { type: _ngrx_store__WEBPACK_IMPORTED_MODULE_2__["Store"] }
    ]; };
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])(),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", Object)
    ], DetectionsComponent.prototype, "isDemo", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])(),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", Object)
    ], DetectionsComponent.prototype, "cameras", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])(),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", Object)
    ], DetectionsComponent.prototype, "channels", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])(),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", Object)
    ], DetectionsComponent.prototype, "plan", void 0);
    DetectionsComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
            selector: 'Detections',
            template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! raw-loader!./detections.component.html */ "./node_modules/raw-loader/dist/cjs.js!./src/app/home/alerts/blocks/detections/detections.component.html")).default,
            styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! ./detections.component.scss */ "./src/app/home/alerts/blocks/detections/detections.component.scss")).default]
        }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:paramtypes", [_ngrx_store__WEBPACK_IMPORTED_MODULE_2__["Store"]])
    ], DetectionsComponent);
    return DetectionsComponent;
}());



/***/ }),

/***/ "./src/app/home/alerts/blocks/devices/devices.component.scss":
/*!*******************************************************************!*\
  !*** ./src/app/home/alerts/blocks/devices/devices.component.scss ***!
  \*******************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("/*\n  Override SASS' handling of HSL(a) color functions, don't touch it and let CSS handle it itself.\n  This will enable the trick with variable alpha channels for CSS color variables (see below).\n*/\n/*\n  Function for defining (not only) vertical rhythm by multiplies of 12px\n    Examples:\n    width: size(2); (equals to \"width: 24px;\")\n    line-height: size(3); (equals to \"line-height: 36px;\")\n*/\n/*\n  Responsivity mixin for custom min-width styles\n    Examples:\n    @include break-from(450px) { ... }\n*/\n/*\n  Shared loading shimmer.\n  Keep size/radius/background-color in components so they can override per-use.\n*/\n:root {\n  /*\n    Usage:\n    - regular colors: \"color: var(--hub);\"\n    - transparent colors: \"color: hsla(var(--hub-hsl), 0.3);\" (mind the \"-hsl\" suffix in variable)\n  */\n  --hub: #84569f;\n  --hub-hsl: 278, 30%, 48%;\n  --hub-darker: hsl(278, 34%, 31%);\n  --hub-darker-hsl: 278, 34%, 31%;\n  --hub-transparent: hsla(278, 30%, 48%, 0.5);\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --enterprise: hsl(162, 24%, 38%);\n  --enterprise-hsl: 162, 24%, 38%;\n  --enterprise-darker: hsl(162, 26%, 26%);\n  --enterprise-darker-hsl: 162, 26%, 26%;\n  --vault: hsl(229, 25%, 45%);\n  --vault-hsl: 229, 25%, 45%;\n  --vault-darker: hsl(230, 28%, 31%);\n  --vault-darker-hsl: 230, 28%, 31%;\n  --secondary: hsl(0, 3%, 41%);\n  --secondary-hsl: 0, 3%, 41%;\n  --secondary-darker: hsl(0, 3%, 48%);\n  --secondary-darker-hsl: 0, 3%, 48%;\n  --text: hsl(0, 3%, 15%);\n  --text-hsl: 0, 3%, 15%;\n  --text-muted: hsl(0, 3%, 41%);\n  --text-muted-hsl: 0, 3%, 41%;\n  --text-light: hsl(0, 5%, 63%);\n  --text-light-hsl: 0, 5%, 63%;\n  --text-darker: hsl(0, 3%, 0%);\n  --card: hsl(0, 0%, 100%);\n  --card-hsl: 0, 0%, 100%;\n  --card-muted: hsl(0, 0%, 98%);\n  --card-muted-hsl: 0, 0%, 98%;\n  --card-transparent: hsla(0, 0%, 100%, 0.91);\n  --info: hsl(205, 74%, 53%);\n  --info-hsl: 205, 74%, 53%;\n  --info-darker: hsl(205, 71%, 41%);\n  --info-darker-hsl: 205, 71%, 41%;\n  --success: hsl(131, 31%, 52%);\n  --success-light: hsl(131, 100%, 90%);\n  --success-hsl: 131, 31%, 52%;\n  --success-darker: hsl(130, 35%, 39%);\n  --success-darker-hsl: 130, 35%, 39%;\n  --warning: hsl(47, 86%, 47%);\n  --warning-hsl: 47, 86%, 47%;\n  --alert: hsl(2, 58%, 48%);\n  --alert-darker: hsl(2, 63%, 36%);\n  --alert-darker-hsl: 2, 63%, 36%;\n  --alert-hsl: 2, 58%, 48%;\n  --gold: hsl(51, 100%, 48%);\n  --gold-darker: hsl(51, 100%, 36%);\n  --gold-darker-hsl: 51, 100%, 36%;\n  --gold-hsl: 51, 100%, 48%;\n  --bg: hsl(0, 5%, 93%);\n  --bg-hsl: 0, 5%, 93%;\n  --bg-muted: hsl(0, 4%, 89%);\n  --bg-muted-hsl: 0, 4%, 89%;\n  --bg-white: hsl(0, 0%, 100%);\n  --bg-white-hsl: 0, 0%, 100%;\n  --bg-active: hsla(0, 0%, 0%, 0.1);\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, #b255b4 58.33%, var(--oss) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, #b255b4 100%);\n  --border-gradient: linear-gradient(90deg, hsla(278, 30%, 48%, 1) 0%, rgb(241, 48, 41) 100%);\n  --device-active: hsla(131, 31%, 52%, 1);\n  --device-inactive: hsla(0, 3%, 41%, 1);\n  --device-idle: hsla(47, 86%, 47%, 1);\n  --device-motion: hsla(2, 58%, 48%, 1);\n  --marker: hsla(47, 86%, 47%, 1);\n  --link: var(--hub);\n  --media-controls: hsla(0, 0%, 100%, 1);\n  --media-controls-bg: hsla(0, 0%, 0%, 1);\n  --media-controls-bg-light: hsla(0, 0%, 0%, 0.7);\n  --media-bar-progress: hsla(0, 0%, 100%, 0.5);\n  --media-bar-hover: hsla(0, 0%, 100%, 0.8);\n  --media-bar-detection: hsla(278, 30%, 48%, 1);\n  --media-bar-detection-highlight: hsla(47, 86%, 47%, 1);\n  --radius: 4px;\n  --main-content-gutter: 24px;\n  --grid-columns: 1fr;\n}\n:root .game2reel {\n  --hub: hsl(49 100% 50%);\n  --hub-hsl: 49 100% 50%;\n  --hub-darker: hsl(49, 100%, 40%);\n  --hub-darker-hsl: 49, 100%, 40%;\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n}\n:root .wdc {\n  --hub: hsl(0 0% 50%);\n  --hub-hsl: 0 0% 50%;\n  --hub-darker: hsl(0, 0%, 0%);\n  --hub-darker-hsl: 0, 0%, 0%;\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n}\n@media only screen and (min-width: 769px) {\n  :root {\n    --main-content-gutter: 36px;\n  }\n}\n@media only screen and (min-width: 1216px) {\n  :root {\n    --main-content-gutter: 48px;\n  }\n}\nbody.dark-theme {\n  --text: hsl(0, 0%, 90%);\n  --text-hsl: 0, 0%, 90%;\n  --text-muted: hsl(0, 0%, 70%);\n  --text-muted-hsl: 0, 0%, 70%;\n  --text-light: hsl(0, 0%, 55%);\n  --text-light-hsl: 0, 0%, 55%;\n  --text-darker: hsl(0, 0%, 100%);\n  --card: hsl(0, 0%, 18%);\n  --card-hsl: 0, 0%, 18%;\n  --card-muted: hsl(0, 0%, 15%);\n  --card-muted-hsl: 0, 0%, 15%;\n  --card-transparent: hsla(0, 0%, 18%, 0.91);\n  --bg: hsl(0, 0%, 10%);\n  --bg-hsl: 0, 0%, 10%;\n  --bg-muted: hsl(0, 0%, 20%);\n  --bg-muted-hsl: 0, 0%, 20%;\n  --bg-white: hsl(0, 0%, 15%);\n  --bg-white-hsl: 0, 0%, 15%;\n  --bg-active: hsla(0, 0%, 100%, 0.1);\n  --link: hsl(0, 0%, 100%);\n}\nbody, .sidebar-panel, .block, .card, nav, header, .mat-card, .mat-dialog-container {\n  transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease;\n}\n/*\n  Usage:\n  @extend %box-shadow;\n*/\n.disabled {\n  opacity: 0.4;\n}\n.gold-subscription {\n  text-align: center;\n  display: table;\n  background: #f0c54c;\n  color: #fff;\n  padding: 3px 8px 4px;\n  border-radius: 4px;\n  margin: 0 auto;\n}\n.all-toggle {\n  display: flex;\n  font-weight: normal;\n}\n.all-toggle SliderField {\n  margin: 0 12px 24px 0;\n}\n.description {\n  font-size: 12px;\n  color: var(--text-muted);\n  font-weight: normal;\n  margin: 0 0 12px 0;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi9hcHAva2VyYmVyb3Mubmcvc3JjL3Njc3MvX2FwcC52YXJpYWJsZXMuc2NzcyIsInNyYy9hcHAvaG9tZS9hbGVydHMvYmxvY2tzL2RldmljZXMvZGV2aWNlcy5jb21wb25lbnQuc2NzcyIsIi9hcHAva2VyYmVyb3Mubmcvc3JjL2FwcC9ob21lL2FsZXJ0cy9ibG9ja3MvZGV2aWNlcy9kZXZpY2VzLmNvbXBvbmVudC5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUdBOzs7Q0FBQTtBQU1BOzs7OztDQUFBO0FBNkNBOzs7O0NBQUE7QUFTQTs7O0NBQUE7QUEyQkE7RUFHRTs7OztHQUFBO0VBT0EsY0FBQTtFQUNBLHdCQUFBO0VBQ0EsZ0NBQUE7RUFDQSwrQkFBQTtFQUNBLDJDQUFBO0VBQ0EsdUJBQUE7RUFDQSxzQkFBQTtFQUNBLDhCQUFBO0VBQ0EsNkJBQUE7RUFFQSxnQ0FBQTtFQUNBLCtCQUFBO0VBQ0EsdUNBQUE7RUFDQSxzQ0FBQTtFQUNBLDJCQUFBO0VBQ0EsMEJBQUE7RUFDQSxrQ0FBQTtFQUNBLGlDQUFBO0VBRUEsNEJBQUE7RUFDQSwyQkFBQTtFQUNBLG1DQUFBO0VBQ0Esa0NBQUE7RUFFQSx1QkFBQTtFQUNBLHNCQUFBO0VBQ0EsNkJBQUE7RUFDQSw0QkFBQTtFQUNBLDZCQUFBO0VBQ0EsNEJBQUE7RUFDQSw2QkFBQTtFQUVBLHdCQUFBO0VBQ0EsdUJBQUE7RUFDQSw2QkFBQTtFQUNBLDRCQUFBO0VBQ0EsMkNBQUE7RUFFQSwwQkFBQTtFQUNBLHlCQUFBO0VBQ0EsaUNBQUE7RUFDQSxnQ0FBQTtFQUNBLDZCQUFBO0VBQ0Esb0NBQUE7RUFDQSw0QkFBQTtFQUNBLG9DQUFBO0VBQ0EsbUNBQUE7RUFDQSw0QkFBQTtFQUNBLDJCQUFBO0VBQ0EseUJBQUE7RUFDQSxnQ0FBQTtFQUNBLCtCQUFBO0VBQ0Esd0JBQUE7RUFDQSwwQkFBQTtFQUNBLGlDQUFBO0VBQ0EsZ0NBQUE7RUFDQSx5QkFBQTtFQUVBLHFCQUFBO0VBQ0Esb0JBQUE7RUFDQSwyQkFBQTtFQUNBLDBCQUFBO0VBQ0EsNEJBQUE7RUFDQSwyQkFBQTtFQUNBLGlDQUFBO0VBRUEsd0ZBQUE7RUFDQSw0RUFBQTtFQUVBLDJGQUFBO0VBRUEsdUNBQUE7RUFDQSxzQ0FBQTtFQUNBLG9DQUFBO0VBQ0EscUNBQUE7RUFFQSwrQkFBQTtFQUVBLGtCQUFBO0VBRUEsc0NBQUE7RUFDQSx1Q0FBQTtFQUNBLCtDQUFBO0VBQ0EsNENBQUE7RUFDQSx5Q0FBQTtFQUNBLDZDQUFBO0VBQ0Esc0RBQUE7RUFtQ0EsYUFBQTtFQUVBLDJCQUFBO0VBUUEsbUJBQUE7QUNoSUY7QURzRkU7RUFDRSx1QkFBQTtFQUNBLHNCQUFBO0VBQ0EsZ0NBQUE7RUFDQSwrQkFBQTtFQUNBLHVCQUFBO0VBQ0Esc0JBQUE7RUFDQSw4QkFBQTtFQUNBLDZCQUFBO0VBRUEsK0VBQUE7RUFDQSxzRkFBQTtBQ3JGSjtBRHdGRTtFQUNFLG9CQUFBO0VBQ0EsbUJBQUE7RUFDQSw0QkFBQTtFQUNBLDJCQUFBO0VBQ0EsdUJBQUE7RUFDQSxzQkFBQTtFQUNBLDhCQUFBO0VBQ0EsNkJBQUE7RUFFQSwrRUFBQTtFQUNBLHNGQUFBO0FDdkZKO0FENUZJO0VBdURKO0lBdUlJLDJCQUFBO0VDOUZGO0FBQ0Y7QUQzRkk7RUFpREo7SUEwSUksMkJBQUE7RUM1RkY7QUFDRjtBRG9HQTtFQUNFLHVCQUFBO0VBQ0Esc0JBQUE7RUFDQSw2QkFBQTtFQUNBLDRCQUFBO0VBQ0EsNkJBQUE7RUFDQSw0QkFBQTtFQUNBLCtCQUFBO0VBRUEsdUJBQUE7RUFDQSxzQkFBQTtFQUNBLDZCQUFBO0VBQ0EsNEJBQUE7RUFDQSwwQ0FBQTtFQUVBLHFCQUFBO0VBQ0Esb0JBQUE7RUFDQSwyQkFBQTtFQUNBLDBCQUFBO0VBQ0EsMkJBQUE7RUFDQSwwQkFBQTtFQUNBLG1DQUFBO0VBRUEsd0JBQUE7QUNwR0Y7QUR3R0E7RUFDRSwrRUFBQTtBQ3JHRjtBRDBHQTs7O0NBQUE7QUU1UUE7RUFDRSxZQUFBO0FEeUtGO0FDdEtBO0VBQ0Usa0JBQUE7RUFDQSxjQUFBO0VBQ0EsbUJBQUE7RUFDQSxXQUFBO0VBQ0Esb0JBQUE7RUFDQSxrQkFBQTtFQUNBLGNBQUE7QUR5S0Y7QUN0S0E7RUFDRSxhQUFBO0VBQ0EsbUJBQUE7QUR5S0Y7QUN4S0U7RUFDRSxxQkFBQTtBRDBLSjtBQ3RLQTtFQUNFLGVBQUE7RUFDQSx3QkFBQTtFQUNBLG1CQUFBO0VBQ0Esa0JBQUE7QUR5S0YiLCJmaWxlIjoic3JjL2FwcC9ob21lL2FsZXJ0cy9ibG9ja3MvZGV2aWNlcy9kZXZpY2VzLmNvbXBvbmVudC5zY3NzIiwic291cmNlc0NvbnRlbnQiOlsiXG4vLyA9PT09PT09PT09IEZVTkNUSU9OUyAmIE1JWElOUyA9PT09PT09PT09IC8vXG5cbi8qXG4gIE92ZXJyaWRlIFNBU1MnIGhhbmRsaW5nIG9mIEhTTChhKSBjb2xvciBmdW5jdGlvbnMsIGRvbid0IHRvdWNoIGl0IGFuZCBsZXQgQ1NTIGhhbmRsZSBpdCBpdHNlbGYuXG4gIFRoaXMgd2lsbCBlbmFibGUgdGhlIHRyaWNrIHdpdGggdmFyaWFibGUgYWxwaGEgY2hhbm5lbHMgZm9yIENTUyBjb2xvciB2YXJpYWJsZXMgKHNlZSBiZWxvdykuXG4qL1xuQGZ1bmN0aW9uIGhzbGEoJGFyZ3MuLi4pIHsgQHJldHVybiAjeydoc2xhKCN7JGFyZ3N9KSd9OyB9XG5cbi8qXG4gIEZ1bmN0aW9uIGZvciBkZWZpbmluZyAobm90IG9ubHkpIHZlcnRpY2FsIHJoeXRobSBieSBtdWx0aXBsaWVzIG9mIDEycHhcbiAgICBFeGFtcGxlczpcbiAgICB3aWR0aDogc2l6ZSgyKTsgKGVxdWFscyB0byBcIndpZHRoOiAyNHB4O1wiKVxuICAgIGxpbmUtaGVpZ2h0OiBzaXplKDMpOyAoZXF1YWxzIHRvIFwibGluZS1oZWlnaHQ6IDM2cHg7XCIpXG4qL1xuQGZ1bmN0aW9uIHNpemUoJG11bHRpcGxpZXIpIHtcbiAgQHJldHVybiAkbXVsdGlwbGllciAqIDEycHg7XG59XG5cbi8vIEJ1bG1hIGJyZWFrcG9pbnRzXG4kZ2FwOiAzMnB4O1xuJG1vYmlsZTogNDgwcHg7XG4kdGFibGV0OiA3NjlweDtcbiRkZXNrdG9wOlx0OTYwcHggKyAoMiAqICRnYXApO1xuJHdpZGVzY3JlZW46XHQxMTUycHggKyAoMiAqICRnYXApO1xuJGZ1bGxoZDogMTM0NHB4ICsgKDIgKiAkZ2FwKTtcbiRzdXBlcndpZGU6IDE5MjBweCArICgyICogJGdhcCk7XG4kdWx0cmF3aWRlOiAyNDAwcHggKyAoMiAqICRnYXApO1xuXG4vLyBSZXNwb25zaXZlIG1peGluIChCdWxtYSdzKVxuQG1peGluIGJyZWFrKCRtZWRpYSkge1xuICBAaWYgJG1lZGlhID09IG0ge1xuICAgIEBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogJG1vYmlsZSkgeyBAY29udGVudDsgfVxuICB9XG4gIEBlbHNlIGlmICRtZWRpYSA9PSB0IHtcbiAgICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICR0YWJsZXQpIHsgQGNvbnRlbnQ7IH1cbiAgfVxuICBAZWxzZSBpZiAkbWVkaWEgPT0gZCB7XG4gICAgQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAkZGVza3RvcCkgeyBAY29udGVudDsgfVxuICB9XG4gIEBlbHNlIGlmICRtZWRpYSA9PSB3IHtcbiAgICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICR3aWRlc2NyZWVuKSB7IEBjb250ZW50OyB9XG4gIH1cbiAgQGVsc2UgaWYgJG1lZGlhID09IGYge1xuICAgIEBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogJGZ1bGxoZCkgeyBAY29udGVudDsgfVxuICB9XG4gIEBlbHNlIGlmICRtZWRpYSA9PSBzIHtcbiAgICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICRzdXBlcndpZGUpIHsgQGNvbnRlbnQ7IH1cbiAgfVxuICBAZWxzZSBpZiAkbWVkaWEgPT0gdSB7XG4gICAgQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAkdWx0cmF3aWRlKSB7IEBjb250ZW50OyB9XG4gIH1cbn1cblxuLypcbiAgUmVzcG9uc2l2aXR5IG1peGluIGZvciBjdXN0b20gbWluLXdpZHRoIHN0eWxlc1xuICAgIEV4YW1wbGVzOlxuICAgIEBpbmNsdWRlIGJyZWFrLWZyb20oNDUwcHgpIHsgLi4uIH1cbiovXG5AbWl4aW4gYnJlYWstZnJvbSgkc2l6ZSkge1xuICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICRzaXplKSB7IEBjb250ZW50OyB9XG59XG5cbi8qXG4gIFNoYXJlZCBsb2FkaW5nIHNoaW1tZXIuXG4gIEtlZXAgc2l6ZS9yYWRpdXMvYmFja2dyb3VuZC1jb2xvciBpbiBjb21wb25lbnRzIHNvIHRoZXkgY2FuIG92ZXJyaWRlIHBlci11c2UuXG4qL1xuQG1peGluIGxvYWRpbmctc2hpbW1lcihcbiAgJGR1cmF0aW9uOiAycyxcbiAgJHRpbWluZzogZWFzZS1pbi1vdXQsXG4gICRhbmdsZTogOTBkZWcsXG4gICRzdGFydDogaHNsYSh2YXIoLS1jYXJkLWhzbCksIDAuODIpLFxuICAkbWlkZGxlOiBoc2xhKHZhcigtLXRleHQtbGlnaHQtaHNsKSwgMC4xMiksXG4gICRlbmQ6IGhzbGEodmFyKC0tY2FyZC1oc2wpLCAwLjgyKSxcbiAgJGJhY2tncm91bmQtc2l6ZTogMjAwJSAxMDAlXG4pIHtcbiAgYmFja2dyb3VuZC1pbWFnZTogbGluZWFyLWdyYWRpZW50KFxuICAgICRhbmdsZSxcbiAgICAkc3RhcnQgMCUsXG4gICAgJG1pZGRsZSA1MCUsXG4gICAgJGVuZCAxMDAlXG4gICk7XG4gIGJhY2tncm91bmQtc2l6ZTogJGJhY2tncm91bmQtc2l6ZTtcbiAgYW5pbWF0aW9uOiBsb2FkaW5nLWFuaW1hdGlvbiAkZHVyYXRpb24gJHRpbWluZyBpbmZpbml0ZTtcbiAgd2lsbC1jaGFuZ2U6IGJhY2tncm91bmQtcG9zaXRpb247XG59XG5cblxuLy8gPT09PT09PT09PSBWQVJJQUJMRVMgPT09PT09PT09PSAvL1xuXG46cm9vdCB7XG5cbiAgLy8gLS0tLS0tLS0tLSBDT0xPUlMgLS0tLS0tLS0tLSAvL1xuICAvKlxuICAgIFVzYWdlOlxuICAgIC0gcmVndWxhciBjb2xvcnM6IFwiY29sb3I6IHZhcigtLWh1Yik7XCJcbiAgICAtIHRyYW5zcGFyZW50IGNvbG9yczogXCJjb2xvcjogaHNsYSh2YXIoLS1odWItaHNsKSwgMC4zKTtcIiAobWluZCB0aGUgXCItaHNsXCIgc3VmZml4IGluIHZhcmlhYmxlKVxuICAqL1xuXG4gIC8vIEhVQlxuICAtLWh1YjogIzg0NTY5ZjtcbiAgLS1odWItaHNsOiAyNzgsIDMwJSwgNDglO1xuICAtLWh1Yi1kYXJrZXI6IGhzbCgyNzgsIDM0JSwgMzElKTtcbiAgLS1odWItZGFya2VyLWhzbDogMjc4LCAzNCUsIDMxJTtcbiAgLS1odWItdHJhbnNwYXJlbnQ6IGhzbGEoMjc4LCAzMCUsIDQ4JSwgMC41KTtcbiAgLS1vc3M6IGhzbCgyLCA0OCUsIDM5JSk7XG4gIC0tb3NzLWhzbDogMiwgNDglLCAzOSU7XG4gIC0tb3NzLWRhcmtlcjogaHNsKDIsIDUyJSwgMjUlKTtcbiAgLS1vc3MtZGFya2VyLWhzbDogMiwgNTIlLCAyNSU7XG5cbiAgLS1lbnRlcnByaXNlOiBoc2woMTYyLCAyNCUsIDM4JSk7XG4gIC0tZW50ZXJwcmlzZS1oc2w6IDE2MiwgMjQlLCAzOCU7XG4gIC0tZW50ZXJwcmlzZS1kYXJrZXI6IGhzbCgxNjIsIDI2JSwgMjYlKTtcbiAgLS1lbnRlcnByaXNlLWRhcmtlci1oc2w6IDE2MiwgMjYlLCAyNiU7XG4gIC0tdmF1bHQ6IGhzbCgyMjksIDI1JSwgNDUlKTtcbiAgLS12YXVsdC1oc2w6IDIyOSwgMjUlLCA0NSU7XG4gIC0tdmF1bHQtZGFya2VyOiBoc2woMjMwLCAyOCUsIDMxJSk7XG4gIC0tdmF1bHQtZGFya2VyLWhzbDogMjMwLCAyOCUsIDMxJTtcblxuICAtLXNlY29uZGFyeTogaHNsKDAsIDMlLCA0MSUpO1xuICAtLXNlY29uZGFyeS1oc2w6IDAsIDMlLCA0MSU7XG4gIC0tc2Vjb25kYXJ5LWRhcmtlcjogaHNsKDAsIDMlLCA0OCUpO1xuICAtLXNlY29uZGFyeS1kYXJrZXItaHNsOiAwLCAzJSwgNDglO1xuXG4gIC0tdGV4dDogaHNsKDAsIDMlLCAxNSUpO1xuICAtLXRleHQtaHNsOiAwLCAzJSwgMTUlO1xuICAtLXRleHQtbXV0ZWQ6IGhzbCgwLCAzJSwgNDElKTtcbiAgLS10ZXh0LW11dGVkLWhzbDogMCwgMyUsIDQxJTtcbiAgLS10ZXh0LWxpZ2h0OiBoc2woMCwgNSUsIDYzJSk7XG4gIC0tdGV4dC1saWdodC1oc2w6IDAsIDUlLCA2MyU7XG4gIC0tdGV4dC1kYXJrZXI6IGhzbCgwLCAzJSwgMCUpO1xuXG4gIC0tY2FyZDogaHNsKDAsIDAlLCAxMDAlKTtcbiAgLS1jYXJkLWhzbDogMCwgMCUsIDEwMCU7XG4gIC0tY2FyZC1tdXRlZDogaHNsKDAsIDAlLCA5OCUpO1xuICAtLWNhcmQtbXV0ZWQtaHNsOiAwLCAwJSwgOTglO1xuICAtLWNhcmQtdHJhbnNwYXJlbnQ6IGhzbGEoMCwgMCUsIDEwMCUsIDAuOTEpO1xuXG4gIC0taW5mbzogaHNsKDIwNSwgNzQlLCA1MyUpO1xuICAtLWluZm8taHNsOiAyMDUsIDc0JSwgNTMlO1xuICAtLWluZm8tZGFya2VyOiBoc2woMjA1LCA3MSUsIDQxJSk7XG4gIC0taW5mby1kYXJrZXItaHNsOiAyMDUsIDcxJSwgNDElO1xuICAtLXN1Y2Nlc3M6IGhzbCgxMzEsIDMxJSwgNTIlKTtcbiAgLS1zdWNjZXNzLWxpZ2h0OiBoc2woMTMxLCAxMDAlLCA5MCUpO1xuICAtLXN1Y2Nlc3MtaHNsOiAxMzEsIDMxJSwgNTIlO1xuICAtLXN1Y2Nlc3MtZGFya2VyOiBoc2woMTMwLCAzNSUsIDM5JSk7XG4gIC0tc3VjY2Vzcy1kYXJrZXItaHNsOiAxMzAsIDM1JSwgMzklO1xuICAtLXdhcm5pbmc6IGhzbCg0NywgODYlLCA0NyUpO1xuICAtLXdhcm5pbmctaHNsOiA0NywgODYlLCA0NyU7XG4gIC0tYWxlcnQ6IGhzbCgyLCA1OCUsIDQ4JSk7XG4gIC0tYWxlcnQtZGFya2VyOiBoc2woMiwgNjMlLCAzNiUpO1xuICAtLWFsZXJ0LWRhcmtlci1oc2w6IDIsIDYzJSwgMzYlO1xuICAtLWFsZXJ0LWhzbDogMiwgNTglLCA0OCU7XG4gIC0tZ29sZDogaHNsKDUxLCAxMDAlLCA0OCUpO1xuICAtLWdvbGQtZGFya2VyOiBoc2woNTEsIDEwMCUsIDM2JSk7XG4gIC0tZ29sZC1kYXJrZXItaHNsOiA1MSwgMTAwJSwgMzYlO1xuICAtLWdvbGQtaHNsOiA1MSwgMTAwJSwgNDglO1xuXG4gIC0tYmc6IGhzbCgwLCA1JSwgOTMlKTtcbiAgLS1iZy1oc2w6IDAsIDUlLCA5MyU7XG4gIC0tYmctbXV0ZWQ6IGhzbCgwLCA0JSwgODklKTtcbiAgLS1iZy1tdXRlZC1oc2w6IDAsIDQlLCA4OSU7XG4gIC0tYmctd2hpdGU6IGhzbCgwLCAwJSwgMTAwJSk7XG4gIC0tYmctd2hpdGUtaHNsOiAwLCAwJSwgMTAwJTtcbiAgLS1iZy1hY3RpdmU6IGhzbGEoMCwgMCUsIDAlLCAwLjEpO1xuXG4gIC0tdXBwZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgI2IyNTViNCA1OC4zMyUsIHZhcigtLW9zcykgMTAwJSk7XG4gIC0tdXBwZXItZ3JhZGllbnQtbW9iaWxlOiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsICNiMjU1YjQgMTAwJSk7XG5cbiAgLS1ib3JkZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgaHNsYSgyNzgsIDMwJSwgNDglLCAxKSAwJSwgcmdiKDI0MSwgNDgsIDQxKSAxMDAlKTtcblxuICAtLWRldmljZS1hY3RpdmU6IGhzbGEoMTMxLCAzMSUsIDUyJSwgMSk7XG4gIC0tZGV2aWNlLWluYWN0aXZlOiBoc2xhKDAsIDMlLCA0MSUsIDEpO1xuICAtLWRldmljZS1pZGxlOiBoc2xhKDQ3LCA4NiUsIDQ3JSwgMSk7XG4gIC0tZGV2aWNlLW1vdGlvbjogaHNsYSgyLCA1OCUsIDQ4JSwgMSk7XG5cbiAgLS1tYXJrZXI6IGhzbGEoNDcsIDg2JSwgNDclLCAxKTtcblxuICAtLWxpbms6IHZhcigtLWh1Yik7XG5cbiAgLS1tZWRpYS1jb250cm9sczogaHNsYSgwLCAwJSwgMTAwJSwgMSk7XG4gIC0tbWVkaWEtY29udHJvbHMtYmc6IGhzbGEoMCwgMCUsIDAlLCAxKTtcbiAgLS1tZWRpYS1jb250cm9scy1iZy1saWdodDogaHNsYSgwLCAwJSwgMCUsIDAuNyk7XG4gIC0tbWVkaWEtYmFyLXByb2dyZXNzOiBoc2xhKDAsIDAlLCAxMDAlLCAwLjUpO1xuICAtLW1lZGlhLWJhci1ob3ZlcjogaHNsYSgwLCAwJSwgMTAwJSwgMC44KTtcbiAgLS1tZWRpYS1iYXItZGV0ZWN0aW9uOiBoc2xhKDI3OCwgMzAlLCA0OCUsIDEpO1xuICAtLW1lZGlhLWJhci1kZXRlY3Rpb24taGlnaGxpZ2h0OiBoc2xhKDQ3LCA4NiUsIDQ3JSwgMSk7XG5cbiAgLy8gR0FNRTJSRUVMXG4gIC5nYW1lMnJlZWwge1xuICAgIC0taHViOiBoc2woNDkgMTAwJSA1MCUpO1xuICAgIC0taHViLWhzbDogNDkgMTAwJSA1MCU7XG4gICAgLS1odWItZGFya2VyOiBoc2woNDksIDEwMCUsIDQwJSk7XG4gICAgLS1odWItZGFya2VyLWhzbDogNDksIDEwMCUsIDQwJTtcbiAgICAtLW9zczogaHNsKDIsIDQ4JSwgMzklKTtcbiAgICAtLW9zcy1oc2w6IDIsIDQ4JSwgMzklO1xuICAgIC0tb3NzLWRhcmtlcjogaHNsKDIsIDUyJSwgMjUlKTtcbiAgICAtLW9zcy1kYXJrZXItaHNsOiAyLCA1MiUsIDI1JTtcblxuICAgIC0tdXBwZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG4gICAgLS11cHBlci1ncmFkaWVudC1tb2JpbGU6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG4gIH1cblxuICAud2RjIHtcbiAgICAtLWh1YjogaHNsKDAgMCUgNTAlKTtcbiAgICAtLWh1Yi1oc2w6IDAgMCUgNTAlO1xuICAgIC0taHViLWRhcmtlcjogaHNsKDAsIDAlLCAwJSk7XG4gICAgLS1odWItZGFya2VyLWhzbDogMCwgMCUsIDAlO1xuICAgIC0tb3NzOiBoc2woMiwgNDglLCAzOSUpO1xuICAgIC0tb3NzLWhzbDogMiwgNDglLCAzOSU7XG4gICAgLS1vc3MtZGFya2VyOiBoc2woMiwgNTIlLCAyNSUpO1xuICAgIC0tb3NzLWRhcmtlci1oc2w6IDIsIDUyJSwgMjUlO1xuXG4gICAgLS11cHBlci1ncmFkaWVudDogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCB2YXIoLS1odWItZGFya2VyKSAxMDAlKTtcbiAgICAtLXVwcGVyLWdyYWRpZW50LW1vYmlsZTogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCB2YXIoLS1odWItZGFya2VyKSAxMDAlKTtcbiAgfVxuXG5cblxuICAvLyAtLS0tLS0tLS0tIFVJIC0tLS0tLS0tLS0gLy9cblxuICAtLXJhZGl1czogNHB4O1xuXG4gIC0tbWFpbi1jb250ZW50LWd1dHRlcjogMjRweDsgLy8gbWFyZ2lucyBiZXR3ZWVuIG1haW4gY29udGVudCBhbmQgc2lkZWJhci92aWV3cG9ydFxuICBAaW5jbHVkZSBicmVhayh0KSB7XG4gICAgLS1tYWluLWNvbnRlbnQtZ3V0dGVyOiAzNnB4O1xuICB9XG4gIEBpbmNsdWRlIGJyZWFrKHcpIHtcbiAgICAtLW1haW4tY29udGVudC1ndXR0ZXI6IDQ4cHg7XG4gIH1cblxuICAtLWdyaWQtY29sdW1uczogMWZyO1xuXG59XG5cbi8vID09PT09PT09PT0gREFSSyBUSEVNRSA9PT09PT09PT09IC8vXG5cbmJvZHkuZGFyay10aGVtZSB7XG4gIC0tdGV4dDogaHNsKDAsIDAlLCA5MCUpO1xuICAtLXRleHQtaHNsOiAwLCAwJSwgOTAlO1xuICAtLXRleHQtbXV0ZWQ6IGhzbCgwLCAwJSwgNzAlKTtcbiAgLS10ZXh0LW11dGVkLWhzbDogMCwgMCUsIDcwJTtcbiAgLS10ZXh0LWxpZ2h0OiBoc2woMCwgMCUsIDU1JSk7XG4gIC0tdGV4dC1saWdodC1oc2w6IDAsIDAlLCA1NSU7XG4gIC0tdGV4dC1kYXJrZXI6IGhzbCgwLCAwJSwgMTAwJSk7XG5cbiAgLS1jYXJkOiBoc2woMCwgMCUsIDE4JSk7XG4gIC0tY2FyZC1oc2w6IDAsIDAlLCAxOCU7XG4gIC0tY2FyZC1tdXRlZDogaHNsKDAsIDAlLCAxNSUpO1xuICAtLWNhcmQtbXV0ZWQtaHNsOiAwLCAwJSwgMTUlO1xuICAtLWNhcmQtdHJhbnNwYXJlbnQ6IGhzbGEoMCwgMCUsIDE4JSwgMC45MSk7XG5cbiAgLS1iZzogaHNsKDAsIDAlLCAxMCUpO1xuICAtLWJnLWhzbDogMCwgMCUsIDEwJTtcbiAgLS1iZy1tdXRlZDogaHNsKDAsIDAlLCAyMCUpO1xuICAtLWJnLW11dGVkLWhzbDogMCwgMCUsIDIwJTtcbiAgLS1iZy13aGl0ZTogaHNsKDAsIDAlLCAxNSUpO1xuICAtLWJnLXdoaXRlLWhzbDogMCwgMCUsIDE1JTtcbiAgLS1iZy1hY3RpdmU6IGhzbGEoMCwgMCUsIDEwMCUsIDAuMSk7XG5cbiAgLS1saW5rOiBoc2woMCwgMCUsIDEwMCUpO1xufVxuXG4vLyBUaGVtZSB0cmFuc2l0aW9uIGZvciBzbW9vdGggZGFyayBtb2RlIHN3aXRjaGluZ1xuYm9keSwgLnNpZGViYXItcGFuZWwsIC5ibG9jaywgLmNhcmQsIG5hdiwgaGVhZGVyLCAubWF0LWNhcmQsIC5tYXQtZGlhbG9nLWNvbnRhaW5lciB7XG4gIHRyYW5zaXRpb246IGJhY2tncm91bmQtY29sb3IgMC4zcyBlYXNlLCBjb2xvciAwLjNzIGVhc2UsIGJvcmRlci1jb2xvciAwLjNzIGVhc2U7XG59XG5cblxuLy8gPT09PT09PT09PSBQTEFDRUhPTERFUlMgPT09PT09PT09PSAvL1xuLypcbiAgVXNhZ2U6XG4gIEBleHRlbmQgJWJveC1zaGFkb3c7XG4qL1xuXG4lY2FyZC1oZWFkZXItc2hhZG93IHtcbiAgYm94LXNoYWRvdzogMCAxcHggMXB4IHJnYmEoMCwgMCwgMCwgMC4wNyk7XG59XG5cbiVjYXJkLWZvb3Rlci1zaGFkb3cge1xuICBib3gtc2hhZG93OiAwIC0xcHggMXB4IHJnYmEoMCwgMCwgMCwgMC4wNyk7XG59XG5cbiVib3gtc2hhZG93IHtcbiAgYm94LXNoYWRvdzogMHB4IDRweCA0cHggcmdiYSgwLCAwLCAwLCAwLjAzKTtcbn1cblxuJWJveC1zaGFkb3ctYmlnZ2VyIHtcbiAgYm94LXNoYWRvdzogMHB4IDRweCAzNHB4IHJnYmEoMCwgMCwgMCwgMC4wNCksIDBweCAzcHggNHB4IHJnYmEoMCwgMCwgMCwgMC4xKTtcbn1cblxuJW1vZGFsLXNoYWRvdyB7XG4gIGJveC1zaGFkb3c6IDBweCA0cHggMzRweCByZ2JhKDAsIDAsIDAsIDAuMjQpLCAwcHggM3B4IDRweCByZ2JhKDAsIDAsIDAsIDAuMik7XG59XG5cbiV0Zngge1xuICB0cmFuc2l0aW9uOiBhbGwgMC4xcztcbn1cblxuJXRleHQtZWxsaXBzaXMge1xuICBvdmVyZmxvdzogaGlkZGVuO1xuICB0ZXh0LW92ZXJmbG93OiBlbGxpcHNpcztcbiAgd2hpdGUtc3BhY2U6IG5vd3JhcDtcbn1cblxuLy8gTWl4aW4gZm9yIGNvbW1vbiBmbGV4IHN0eWxlc1xuQG1peGluIGZsZXgtc3BhY2Uge1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWJldHdlZW47XG59XG5cbkBtaXhpbiBmbGV4LWNlbnRlciB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGp1c3RpZnktY29udGVudDogY2VudGVyO1xufVxuXG4vLyBNaXhpbiBmb3IgYnV0dG9uIHN0eWxlc1xuQG1peGluIGJ1dHRvbi1zdHlsZXMoJGJnLWNvbG9yLCAkYm9yZGVyLWNvbG9yKSB7XG4gIHBhZGRpbmc6IHNpemUoMC4yNSkgc2l6ZSgxKTtcbiAgYm94LXNpemluZzogYm9yZGVyLWJveDtcbiAgYmFja2dyb3VuZC1jb2xvcjogJGJnLWNvbG9yO1xuICBjb2xvcjogdmFyKC0tY2FyZCk7XG4gIGJvcmRlci1yYWRpdXM6IHZhcigtLXJhZGl1cyk7XG4gIGJvcmRlci1ib3R0b206IDJweCBzb2xpZCAkYm9yZGVyLWNvbG9yO1xuICB0cmFuc2l0aW9uOiBiYWNrZ3JvdW5kLWNvbG9yIDAuM3M7XG4gIGN1cnNvcjogcG9pbnRlcjtcbn1cblxuLy8gTWl4aW4gZm9yIGljb24gc3R5bGVzXG5AbWl4aW4gaWNvbi1zdHlsZXMge1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgaGVpZ2h0OiBzaXplKDEpO1xuICB3aWR0aDogc2l6ZSgxKTtcbn1cblxuLy8gTWl4aW4gZm9yIGhvdmVyIHN0eWxlc1xuQG1peGluIGhvdmVyLXN0eWxlcygkYmctY29sb3IpIHtcbiAgJjpob3ZlciB7XG4gICAgYm9yZGVyOiAwO1xuICAgIGJhY2tncm91bmQtY29sb3I6ICRiZy1jb2xvcjtcbiAgfVxufVxuXG5AbWl4aW4gZWRpdC1idXR0b257XG4gIGNvbG9yOiB2YXIoLS1odWIpO1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgU3ZnSWNvbntcbiAgICBjdXJzb3I6IHBvaW50ZXI7XG4gICAgaGVpZ2h0OiBzaXplKDEuMjUpO1xuICAgIHdpZHRoOiBzaXplKDEuMjUpO1xuICAgICY6aG92ZXIsICYuLS1hY3RpdmV7XG4gICAgICBjb2xvcjogdmFyKC0taHViLWRhcmtlcik7XG4gICAgfVxuICB9XG59XG4iLCIvKlxuICBPdmVycmlkZSBTQVNTJyBoYW5kbGluZyBvZiBIU0woYSkgY29sb3IgZnVuY3Rpb25zLCBkb24ndCB0b3VjaCBpdCBhbmQgbGV0IENTUyBoYW5kbGUgaXQgaXRzZWxmLlxuICBUaGlzIHdpbGwgZW5hYmxlIHRoZSB0cmljayB3aXRoIHZhcmlhYmxlIGFscGhhIGNoYW5uZWxzIGZvciBDU1MgY29sb3IgdmFyaWFibGVzIChzZWUgYmVsb3cpLlxuKi9cbi8qXG4gIEZ1bmN0aW9uIGZvciBkZWZpbmluZyAobm90IG9ubHkpIHZlcnRpY2FsIHJoeXRobSBieSBtdWx0aXBsaWVzIG9mIDEycHhcbiAgICBFeGFtcGxlczpcbiAgICB3aWR0aDogc2l6ZSgyKTsgKGVxdWFscyB0byBcIndpZHRoOiAyNHB4O1wiKVxuICAgIGxpbmUtaGVpZ2h0OiBzaXplKDMpOyAoZXF1YWxzIHRvIFwibGluZS1oZWlnaHQ6IDM2cHg7XCIpXG4qL1xuLypcbiAgUmVzcG9uc2l2aXR5IG1peGluIGZvciBjdXN0b20gbWluLXdpZHRoIHN0eWxlc1xuICAgIEV4YW1wbGVzOlxuICAgIEBpbmNsdWRlIGJyZWFrLWZyb20oNDUwcHgpIHsgLi4uIH1cbiovXG4vKlxuICBTaGFyZWQgbG9hZGluZyBzaGltbWVyLlxuICBLZWVwIHNpemUvcmFkaXVzL2JhY2tncm91bmQtY29sb3IgaW4gY29tcG9uZW50cyBzbyB0aGV5IGNhbiBvdmVycmlkZSBwZXItdXNlLlxuKi9cbjpyb290IHtcbiAgLypcbiAgICBVc2FnZTpcbiAgICAtIHJlZ3VsYXIgY29sb3JzOiBcImNvbG9yOiB2YXIoLS1odWIpO1wiXG4gICAgLSB0cmFuc3BhcmVudCBjb2xvcnM6IFwiY29sb3I6IGhzbGEodmFyKC0taHViLWhzbCksIDAuMyk7XCIgKG1pbmQgdGhlIFwiLWhzbFwiIHN1ZmZpeCBpbiB2YXJpYWJsZSlcbiAgKi9cbiAgLS1odWI6ICM4NDU2OWY7XG4gIC0taHViLWhzbDogMjc4LCAzMCUsIDQ4JTtcbiAgLS1odWItZGFya2VyOiBoc2woMjc4LCAzNCUsIDMxJSk7XG4gIC0taHViLWRhcmtlci1oc2w6IDI3OCwgMzQlLCAzMSU7XG4gIC0taHViLXRyYW5zcGFyZW50OiBoc2xhKDI3OCwgMzAlLCA0OCUsIDAuNSk7XG4gIC0tb3NzOiBoc2woMiwgNDglLCAzOSUpO1xuICAtLW9zcy1oc2w6IDIsIDQ4JSwgMzklO1xuICAtLW9zcy1kYXJrZXI6IGhzbCgyLCA1MiUsIDI1JSk7XG4gIC0tb3NzLWRhcmtlci1oc2w6IDIsIDUyJSwgMjUlO1xuICAtLWVudGVycHJpc2U6IGhzbCgxNjIsIDI0JSwgMzglKTtcbiAgLS1lbnRlcnByaXNlLWhzbDogMTYyLCAyNCUsIDM4JTtcbiAgLS1lbnRlcnByaXNlLWRhcmtlcjogaHNsKDE2MiwgMjYlLCAyNiUpO1xuICAtLWVudGVycHJpc2UtZGFya2VyLWhzbDogMTYyLCAyNiUsIDI2JTtcbiAgLS12YXVsdDogaHNsKDIyOSwgMjUlLCA0NSUpO1xuICAtLXZhdWx0LWhzbDogMjI5LCAyNSUsIDQ1JTtcbiAgLS12YXVsdC1kYXJrZXI6IGhzbCgyMzAsIDI4JSwgMzElKTtcbiAgLS12YXVsdC1kYXJrZXItaHNsOiAyMzAsIDI4JSwgMzElO1xuICAtLXNlY29uZGFyeTogaHNsKDAsIDMlLCA0MSUpO1xuICAtLXNlY29uZGFyeS1oc2w6IDAsIDMlLCA0MSU7XG4gIC0tc2Vjb25kYXJ5LWRhcmtlcjogaHNsKDAsIDMlLCA0OCUpO1xuICAtLXNlY29uZGFyeS1kYXJrZXItaHNsOiAwLCAzJSwgNDglO1xuICAtLXRleHQ6IGhzbCgwLCAzJSwgMTUlKTtcbiAgLS10ZXh0LWhzbDogMCwgMyUsIDE1JTtcbiAgLS10ZXh0LW11dGVkOiBoc2woMCwgMyUsIDQxJSk7XG4gIC0tdGV4dC1tdXRlZC1oc2w6IDAsIDMlLCA0MSU7XG4gIC0tdGV4dC1saWdodDogaHNsKDAsIDUlLCA2MyUpO1xuICAtLXRleHQtbGlnaHQtaHNsOiAwLCA1JSwgNjMlO1xuICAtLXRleHQtZGFya2VyOiBoc2woMCwgMyUsIDAlKTtcbiAgLS1jYXJkOiBoc2woMCwgMCUsIDEwMCUpO1xuICAtLWNhcmQtaHNsOiAwLCAwJSwgMTAwJTtcbiAgLS1jYXJkLW11dGVkOiBoc2woMCwgMCUsIDk4JSk7XG4gIC0tY2FyZC1tdXRlZC1oc2w6IDAsIDAlLCA5OCU7XG4gIC0tY2FyZC10cmFuc3BhcmVudDogaHNsYSgwLCAwJSwgMTAwJSwgMC45MSk7XG4gIC0taW5mbzogaHNsKDIwNSwgNzQlLCA1MyUpO1xuICAtLWluZm8taHNsOiAyMDUsIDc0JSwgNTMlO1xuICAtLWluZm8tZGFya2VyOiBoc2woMjA1LCA3MSUsIDQxJSk7XG4gIC0taW5mby1kYXJrZXItaHNsOiAyMDUsIDcxJSwgNDElO1xuICAtLXN1Y2Nlc3M6IGhzbCgxMzEsIDMxJSwgNTIlKTtcbiAgLS1zdWNjZXNzLWxpZ2h0OiBoc2woMTMxLCAxMDAlLCA5MCUpO1xuICAtLXN1Y2Nlc3MtaHNsOiAxMzEsIDMxJSwgNTIlO1xuICAtLXN1Y2Nlc3MtZGFya2VyOiBoc2woMTMwLCAzNSUsIDM5JSk7XG4gIC0tc3VjY2Vzcy1kYXJrZXItaHNsOiAxMzAsIDM1JSwgMzklO1xuICAtLXdhcm5pbmc6IGhzbCg0NywgODYlLCA0NyUpO1xuICAtLXdhcm5pbmctaHNsOiA0NywgODYlLCA0NyU7XG4gIC0tYWxlcnQ6IGhzbCgyLCA1OCUsIDQ4JSk7XG4gIC0tYWxlcnQtZGFya2VyOiBoc2woMiwgNjMlLCAzNiUpO1xuICAtLWFsZXJ0LWRhcmtlci1oc2w6IDIsIDYzJSwgMzYlO1xuICAtLWFsZXJ0LWhzbDogMiwgNTglLCA0OCU7XG4gIC0tZ29sZDogaHNsKDUxLCAxMDAlLCA0OCUpO1xuICAtLWdvbGQtZGFya2VyOiBoc2woNTEsIDEwMCUsIDM2JSk7XG4gIC0tZ29sZC1kYXJrZXItaHNsOiA1MSwgMTAwJSwgMzYlO1xuICAtLWdvbGQtaHNsOiA1MSwgMTAwJSwgNDglO1xuICAtLWJnOiBoc2woMCwgNSUsIDkzJSk7XG4gIC0tYmctaHNsOiAwLCA1JSwgOTMlO1xuICAtLWJnLW11dGVkOiBoc2woMCwgNCUsIDg5JSk7XG4gIC0tYmctbXV0ZWQtaHNsOiAwLCA0JSwgODklO1xuICAtLWJnLXdoaXRlOiBoc2woMCwgMCUsIDEwMCUpO1xuICAtLWJnLXdoaXRlLWhzbDogMCwgMCUsIDEwMCU7XG4gIC0tYmctYWN0aXZlOiBoc2xhKDAsIDAlLCAwJSwgMC4xKTtcbiAgLS11cHBlci1ncmFkaWVudDogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCAjYjI1NWI0IDU4LjMzJSwgdmFyKC0tb3NzKSAxMDAlKTtcbiAgLS11cHBlci1ncmFkaWVudC1tb2JpbGU6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgI2IyNTViNCAxMDAlKTtcbiAgLS1ib3JkZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgaHNsYSgyNzgsIDMwJSwgNDglLCAxKSAwJSwgcmdiKDI0MSwgNDgsIDQxKSAxMDAlKTtcbiAgLS1kZXZpY2UtYWN0aXZlOiBoc2xhKDEzMSwgMzElLCA1MiUsIDEpO1xuICAtLWRldmljZS1pbmFjdGl2ZTogaHNsYSgwLCAzJSwgNDElLCAxKTtcbiAgLS1kZXZpY2UtaWRsZTogaHNsYSg0NywgODYlLCA0NyUsIDEpO1xuICAtLWRldmljZS1tb3Rpb246IGhzbGEoMiwgNTglLCA0OCUsIDEpO1xuICAtLW1hcmtlcjogaHNsYSg0NywgODYlLCA0NyUsIDEpO1xuICAtLWxpbms6IHZhcigtLWh1Yik7XG4gIC0tbWVkaWEtY29udHJvbHM6IGhzbGEoMCwgMCUsIDEwMCUsIDEpO1xuICAtLW1lZGlhLWNvbnRyb2xzLWJnOiBoc2xhKDAsIDAlLCAwJSwgMSk7XG4gIC0tbWVkaWEtY29udHJvbHMtYmctbGlnaHQ6IGhzbGEoMCwgMCUsIDAlLCAwLjcpO1xuICAtLW1lZGlhLWJhci1wcm9ncmVzczogaHNsYSgwLCAwJSwgMTAwJSwgMC41KTtcbiAgLS1tZWRpYS1iYXItaG92ZXI6IGhzbGEoMCwgMCUsIDEwMCUsIDAuOCk7XG4gIC0tbWVkaWEtYmFyLWRldGVjdGlvbjogaHNsYSgyNzgsIDMwJSwgNDglLCAxKTtcbiAgLS1tZWRpYS1iYXItZGV0ZWN0aW9uLWhpZ2hsaWdodDogaHNsYSg0NywgODYlLCA0NyUsIDEpO1xuICAtLXJhZGl1czogNHB4O1xuICAtLW1haW4tY29udGVudC1ndXR0ZXI6IDI0cHg7XG4gIC0tZ3JpZC1jb2x1bW5zOiAxZnI7XG59XG46cm9vdCAuZ2FtZTJyZWVsIHtcbiAgLS1odWI6IGhzbCg0OSAxMDAlIDUwJSk7XG4gIC0taHViLWhzbDogNDkgMTAwJSA1MCU7XG4gIC0taHViLWRhcmtlcjogaHNsKDQ5LCAxMDAlLCA0MCUpO1xuICAtLWh1Yi1kYXJrZXItaHNsOiA0OSwgMTAwJSwgNDAlO1xuICAtLW9zczogaHNsKDIsIDQ4JSwgMzklKTtcbiAgLS1vc3MtaHNsOiAyLCA0OCUsIDM5JTtcbiAgLS1vc3MtZGFya2VyOiBoc2woMiwgNTIlLCAyNSUpO1xuICAtLW9zcy1kYXJrZXItaHNsOiAyLCA1MiUsIDI1JTtcbiAgLS11cHBlci1ncmFkaWVudDogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCB2YXIoLS1odWItZGFya2VyKSAxMDAlKTtcbiAgLS11cHBlci1ncmFkaWVudC1tb2JpbGU6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG59XG46cm9vdCAud2RjIHtcbiAgLS1odWI6IGhzbCgwIDAlIDUwJSk7XG4gIC0taHViLWhzbDogMCAwJSA1MCU7XG4gIC0taHViLWRhcmtlcjogaHNsKDAsIDAlLCAwJSk7XG4gIC0taHViLWRhcmtlci1oc2w6IDAsIDAlLCAwJTtcbiAgLS1vc3M6IGhzbCgyLCA0OCUsIDM5JSk7XG4gIC0tb3NzLWhzbDogMiwgNDglLCAzOSU7XG4gIC0tb3NzLWRhcmtlcjogaHNsKDIsIDUyJSwgMjUlKTtcbiAgLS1vc3MtZGFya2VyLWhzbDogMiwgNTIlLCAyNSU7XG4gIC0tdXBwZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG4gIC0tdXBwZXItZ3JhZGllbnQtbW9iaWxlOiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsIHZhcigtLWh1Yi1kYXJrZXIpIDEwMCUpO1xufVxuQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiA3NjlweCkge1xuICA6cm9vdCB7XG4gICAgLS1tYWluLWNvbnRlbnQtZ3V0dGVyOiAzNnB4O1xuICB9XG59XG5AbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6IDEyMTZweCkge1xuICA6cm9vdCB7XG4gICAgLS1tYWluLWNvbnRlbnQtZ3V0dGVyOiA0OHB4O1xuICB9XG59XG5cbmJvZHkuZGFyay10aGVtZSB7XG4gIC0tdGV4dDogaHNsKDAsIDAlLCA5MCUpO1xuICAtLXRleHQtaHNsOiAwLCAwJSwgOTAlO1xuICAtLXRleHQtbXV0ZWQ6IGhzbCgwLCAwJSwgNzAlKTtcbiAgLS10ZXh0LW11dGVkLWhzbDogMCwgMCUsIDcwJTtcbiAgLS10ZXh0LWxpZ2h0OiBoc2woMCwgMCUsIDU1JSk7XG4gIC0tdGV4dC1saWdodC1oc2w6IDAsIDAlLCA1NSU7XG4gIC0tdGV4dC1kYXJrZXI6IGhzbCgwLCAwJSwgMTAwJSk7XG4gIC0tY2FyZDogaHNsKDAsIDAlLCAxOCUpO1xuICAtLWNhcmQtaHNsOiAwLCAwJSwgMTglO1xuICAtLWNhcmQtbXV0ZWQ6IGhzbCgwLCAwJSwgMTUlKTtcbiAgLS1jYXJkLW11dGVkLWhzbDogMCwgMCUsIDE1JTtcbiAgLS1jYXJkLXRyYW5zcGFyZW50OiBoc2xhKDAsIDAlLCAxOCUsIDAuOTEpO1xuICAtLWJnOiBoc2woMCwgMCUsIDEwJSk7XG4gIC0tYmctaHNsOiAwLCAwJSwgMTAlO1xuICAtLWJnLW11dGVkOiBoc2woMCwgMCUsIDIwJSk7XG4gIC0tYmctbXV0ZWQtaHNsOiAwLCAwJSwgMjAlO1xuICAtLWJnLXdoaXRlOiBoc2woMCwgMCUsIDE1JSk7XG4gIC0tYmctd2hpdGUtaHNsOiAwLCAwJSwgMTUlO1xuICAtLWJnLWFjdGl2ZTogaHNsYSgwLCAwJSwgMTAwJSwgMC4xKTtcbiAgLS1saW5rOiBoc2woMCwgMCUsIDEwMCUpO1xufVxuXG5ib2R5LCAuc2lkZWJhci1wYW5lbCwgLmJsb2NrLCAuY2FyZCwgbmF2LCBoZWFkZXIsIC5tYXQtY2FyZCwgLm1hdC1kaWFsb2ctY29udGFpbmVyIHtcbiAgdHJhbnNpdGlvbjogYmFja2dyb3VuZC1jb2xvciAwLjNzIGVhc2UsIGNvbG9yIDAuM3MgZWFzZSwgYm9yZGVyLWNvbG9yIDAuM3MgZWFzZTtcbn1cblxuLypcbiAgVXNhZ2U6XG4gIEBleHRlbmQgJWJveC1zaGFkb3c7XG4qL1xuLmRpc2FibGVkIHtcbiAgb3BhY2l0eTogMC40O1xufVxuXG4uZ29sZC1zdWJzY3JpcHRpb24ge1xuICB0ZXh0LWFsaWduOiBjZW50ZXI7XG4gIGRpc3BsYXk6IHRhYmxlO1xuICBiYWNrZ3JvdW5kOiAjZjBjNTRjO1xuICBjb2xvcjogI2ZmZjtcbiAgcGFkZGluZzogM3B4IDhweCA0cHg7XG4gIGJvcmRlci1yYWRpdXM6IDRweDtcbiAgbWFyZ2luOiAwIGF1dG87XG59XG5cbi5hbGwtdG9nZ2xlIHtcbiAgZGlzcGxheTogZmxleDtcbiAgZm9udC13ZWlnaHQ6IG5vcm1hbDtcbn1cbi5hbGwtdG9nZ2xlIFNsaWRlckZpZWxkIHtcbiAgbWFyZ2luOiAwIDEycHggMjRweCAwO1xufVxuXG4uZGVzY3JpcHRpb24ge1xuICBmb250LXNpemU6IDEycHg7XG4gIGNvbG9yOiB2YXIoLS10ZXh0LW11dGVkKTtcbiAgZm9udC13ZWlnaHQ6IG5vcm1hbDtcbiAgbWFyZ2luOiAwIDAgMTJweCAwO1xufSIsIkBpbXBvcnQgXCIuLi8uLi8uLi8uLi8uLi9zY3NzL19hcHAudmFyaWFibGVzLnNjc3NcIjtcblxuLmRpc2FibGVkIHtcbiAgb3BhY2l0eTogMC40O1xufVxuXG4uZ29sZC1zdWJzY3JpcHRpb24ge1xuICB0ZXh0LWFsaWduOiBjZW50ZXI7XG4gIGRpc3BsYXk6IHRhYmxlO1xuICBiYWNrZ3JvdW5kOiAjZjBjNTRjO1xuICBjb2xvcjogI2ZmZjtcbiAgcGFkZGluZzogM3B4IDhweCA0cHg7XG4gIGJvcmRlci1yYWRpdXM6IDRweDtcbiAgbWFyZ2luOiAwIGF1dG87XG59XG5cbi5hbGwtdG9nZ2xlIHtcbiAgZGlzcGxheTogZmxleDtcbiAgZm9udC13ZWlnaHQ6IG5vcm1hbDtcbiAgU2xpZGVyRmllbGQge1xuICAgIG1hcmdpbjogIDAgc2l6ZSgxKSBzaXplKDIpIDA7XG4gIH1cbn1cblxuLmRlc2NyaXB0aW9uIHtcbiAgZm9udC1zaXplOiBzaXplKDEpO1xuICBjb2xvcjogdmFyKC0tdGV4dC1tdXRlZCk7XG4gIGZvbnQtd2VpZ2h0OiBub3JtYWw7XG4gIG1hcmdpbjogMCAwIHNpemUoMSkgMDtcbn1cbiJdfQ== */");

/***/ }),

/***/ "./src/app/home/alerts/blocks/devices/devices.component.ts":
/*!*****************************************************************!*\
  !*** ./src/app/home/alerts/blocks/devices/devices.component.ts ***!
  \*****************************************************************/
/*! exports provided: DevicesComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "DevicesComponent", function() { return DevicesComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_material_dialog__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/material/dialog */ "./node_modules/@angular/material/esm5/dialog.es5.js");
/* harmony import */ var _ngrx_store__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @ngrx/store */ "./node_modules/@ngrx/store/fesm5/store.js");
/* harmony import */ var _store__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../store */ "./src/app/home/alerts/store/index.ts");
/* harmony import */ var _store_actions__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../store/actions */ "./src/app/home/alerts/store/actions.ts");
/* harmony import */ var _subscription_store__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../../subscription/store */ "./src/app/home/subscription/store/index.ts");
/* harmony import */ var _shared_subscription_info__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../../../shared/subscription.info */ "./src/app/shared/subscription.info.ts");








var DevicesComponent = /** @class */ (function () {
    function DevicesComponent(dialog, store) {
        this.dialog = dialog;
        this.store = store;
        this.showSettings = false;
        this.devices$ = this.store.select(_store__WEBPACK_IMPORTED_MODULE_4__["getDevices"]);
        this.open = false;
        this.subscription$ = this.store.select(_subscription_store__WEBPACK_IMPORTED_MODULE_6__["getSubscription"]);
        this.levels = _shared_subscription_info__WEBPACK_IMPORTED_MODULE_7__["Levels"];
        this.timeRange = 0;
        this.selectedCameras = [];
        this.selectedChannels = [];
        this.options = {
            floor: 0,
            ceil: 300,
            step: 1,
            disabled: false,
            showTicks: true,
            draggableRange: true,
        };
        this.selectCameras = this.selectCameras.bind(this);
        this.selectChannels = this.selectChannels.bind(this);
        this.toggleEnable = this.toggleEnable.bind(this);
        this.toggleDevices = this.toggleDevices.bind(this);
        this.toggleChannels = this.toggleChannels.bind(this);
        this.toggleClassifications = this.toggleClassifications.bind(this);
        this.changeDuration = this.changeDuration.bind(this);
    }
    DevicesComponent.prototype.ngOnInit = function () {
        var _this = this;
        this.devicesSubscription = this.devices$.subscribe(function (devices) {
            _this.devices = Object.assign({}, devices);
            _this.selectedCameras = [];
            _this.selectedChannels = [];
            if (!_this.devices.devicesList) {
                _this.devices.devicesList = [];
            }
            if (!_this.devices.channelsList) {
                _this.devices.channelsList = [];
            }
            _this.timeRange = _this.devices.duration;
            if (_this.devices) {
                _this.selectedCameras = _this.devices.devicesList ? _this.devices.devicesList.map(function (c) {
                    return c.key;
                }) : [];
                _this.selectedChannels = _this.devices.channelsList ? _this.devices.channelsList : [];
            }
        });
        this.subscriptionSubscription = this.subscription$.subscribe(function (subscription) {
            _this.subscription = subscription;
        });
    };
    DevicesComponent.prototype.changeDuration = function (event) {
        if (!this.isDemo) {
            this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_5__["UpdateNotificationsSettings"]({
                type: 'devices',
                payload: {
                    duration: event.value
                }
            }));
        }
    };
    DevicesComponent.prototype.toggleEnable = function (status) {
        if (!this.isDemo) {
            this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_5__["UpdateNotificationsSettings"]({
                type: 'devices',
                payload: {
                    enabled: status
                }
            }));
        }
    };
    DevicesComponent.prototype.toggleDevices = function (status) {
        if (!this.isDemo) {
            this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_5__["UpdateNotificationsSettings"]({
                type: 'devices',
                payload: {
                    devicesAll: status
                }
            }));
        }
    };
    DevicesComponent.prototype.toggleChannels = function (status) {
        if (!this.isDemo) {
            this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_5__["UpdateNotificationsSettings"]({
                type: 'devices',
                payload: {
                    channelsAll: status
                }
            }));
        }
    };
    DevicesComponent.prototype.toggleClassifications = function (status) {
        if (!this.isDemo) {
            this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_5__["UpdateNotificationsSettings"]({
                type: 'devices',
                payload: {
                    classificationAll: status
                }
            }));
        }
    };
    DevicesComponent.prototype.save = function () {
        if (!this.isDemo) {
            this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_5__["UpdateNotificationsSettings"]({
                type: 'devices',
                payload: tslib__WEBPACK_IMPORTED_MODULE_0__["__assign"]({}, this.devices)
            }));
            this.open = !this.open;
        }
    };
    DevicesComponent.prototype.selectCameras = function (cameras) {
        this.devices.devicesList = cameras.map(function (c) {
            return { key: c };
        });
    };
    DevicesComponent.prototype.selectChannels = function (channels) {
        this.devices.channelsList = channels;
    };
    DevicesComponent.prototype.ngOnDestroy = function () {
        this.subscriptionSubscription.unsubscribe();
        this.devicesSubscription.unsubscribe();
    };
    DevicesComponent.ctorParameters = function () { return [
        { type: _angular_material_dialog__WEBPACK_IMPORTED_MODULE_2__["MatDialog"] },
        { type: _ngrx_store__WEBPACK_IMPORTED_MODULE_3__["Store"] }
    ]; };
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])(),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", Object)
    ], DevicesComponent.prototype, "isDemo", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])(),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", Object)
    ], DevicesComponent.prototype, "cameras", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])(),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", Object)
    ], DevicesComponent.prototype, "channels", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])(),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", Object)
    ], DevicesComponent.prototype, "plan", void 0);
    DevicesComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
            selector: 'Devices',
            template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! raw-loader!./devices.component.html */ "./node_modules/raw-loader/dist/cjs.js!./src/app/home/alerts/blocks/devices/devices.component.html")).default,
            styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! ./devices.component.scss */ "./src/app/home/alerts/blocks/devices/devices.component.scss")).default]
        }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:paramtypes", [_angular_material_dialog__WEBPACK_IMPORTED_MODULE_2__["MatDialog"],
            _ngrx_store__WEBPACK_IMPORTED_MODULE_3__["Store"]])
    ], DevicesComponent);
    return DevicesComponent;
}());



/***/ }),

/***/ "./src/app/home/alerts/blocks/hightraffic/hightraffic.component.scss":
/*!***************************************************************************!*\
  !*** ./src/app/home/alerts/blocks/hightraffic/hightraffic.component.scss ***!
  \***************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("/*\n  Override SASS' handling of HSL(a) color functions, don't touch it and let CSS handle it itself.\n  This will enable the trick with variable alpha channels for CSS color variables (see below).\n*/\n/*\n  Function for defining (not only) vertical rhythm by multiplies of 12px\n    Examples:\n    width: size(2); (equals to \"width: 24px;\")\n    line-height: size(3); (equals to \"line-height: 36px;\")\n*/\n/*\n  Responsivity mixin for custom min-width styles\n    Examples:\n    @include break-from(450px) { ... }\n*/\n/*\n  Shared loading shimmer.\n  Keep size/radius/background-color in components so they can override per-use.\n*/\n:root {\n  /*\n    Usage:\n    - regular colors: \"color: var(--hub);\"\n    - transparent colors: \"color: hsla(var(--hub-hsl), 0.3);\" (mind the \"-hsl\" suffix in variable)\n  */\n  --hub: #84569f;\n  --hub-hsl: 278, 30%, 48%;\n  --hub-darker: hsl(278, 34%, 31%);\n  --hub-darker-hsl: 278, 34%, 31%;\n  --hub-transparent: hsla(278, 30%, 48%, 0.5);\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --enterprise: hsl(162, 24%, 38%);\n  --enterprise-hsl: 162, 24%, 38%;\n  --enterprise-darker: hsl(162, 26%, 26%);\n  --enterprise-darker-hsl: 162, 26%, 26%;\n  --vault: hsl(229, 25%, 45%);\n  --vault-hsl: 229, 25%, 45%;\n  --vault-darker: hsl(230, 28%, 31%);\n  --vault-darker-hsl: 230, 28%, 31%;\n  --secondary: hsl(0, 3%, 41%);\n  --secondary-hsl: 0, 3%, 41%;\n  --secondary-darker: hsl(0, 3%, 48%);\n  --secondary-darker-hsl: 0, 3%, 48%;\n  --text: hsl(0, 3%, 15%);\n  --text-hsl: 0, 3%, 15%;\n  --text-muted: hsl(0, 3%, 41%);\n  --text-muted-hsl: 0, 3%, 41%;\n  --text-light: hsl(0, 5%, 63%);\n  --text-light-hsl: 0, 5%, 63%;\n  --text-darker: hsl(0, 3%, 0%);\n  --card: hsl(0, 0%, 100%);\n  --card-hsl: 0, 0%, 100%;\n  --card-muted: hsl(0, 0%, 98%);\n  --card-muted-hsl: 0, 0%, 98%;\n  --card-transparent: hsla(0, 0%, 100%, 0.91);\n  --info: hsl(205, 74%, 53%);\n  --info-hsl: 205, 74%, 53%;\n  --info-darker: hsl(205, 71%, 41%);\n  --info-darker-hsl: 205, 71%, 41%;\n  --success: hsl(131, 31%, 52%);\n  --success-light: hsl(131, 100%, 90%);\n  --success-hsl: 131, 31%, 52%;\n  --success-darker: hsl(130, 35%, 39%);\n  --success-darker-hsl: 130, 35%, 39%;\n  --warning: hsl(47, 86%, 47%);\n  --warning-hsl: 47, 86%, 47%;\n  --alert: hsl(2, 58%, 48%);\n  --alert-darker: hsl(2, 63%, 36%);\n  --alert-darker-hsl: 2, 63%, 36%;\n  --alert-hsl: 2, 58%, 48%;\n  --gold: hsl(51, 100%, 48%);\n  --gold-darker: hsl(51, 100%, 36%);\n  --gold-darker-hsl: 51, 100%, 36%;\n  --gold-hsl: 51, 100%, 48%;\n  --bg: hsl(0, 5%, 93%);\n  --bg-hsl: 0, 5%, 93%;\n  --bg-muted: hsl(0, 4%, 89%);\n  --bg-muted-hsl: 0, 4%, 89%;\n  --bg-white: hsl(0, 0%, 100%);\n  --bg-white-hsl: 0, 0%, 100%;\n  --bg-active: hsla(0, 0%, 0%, 0.1);\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, #b255b4 58.33%, var(--oss) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, #b255b4 100%);\n  --border-gradient: linear-gradient(90deg, hsla(278, 30%, 48%, 1) 0%, rgb(241, 48, 41) 100%);\n  --device-active: hsla(131, 31%, 52%, 1);\n  --device-inactive: hsla(0, 3%, 41%, 1);\n  --device-idle: hsla(47, 86%, 47%, 1);\n  --device-motion: hsla(2, 58%, 48%, 1);\n  --marker: hsla(47, 86%, 47%, 1);\n  --link: var(--hub);\n  --media-controls: hsla(0, 0%, 100%, 1);\n  --media-controls-bg: hsla(0, 0%, 0%, 1);\n  --media-controls-bg-light: hsla(0, 0%, 0%, 0.7);\n  --media-bar-progress: hsla(0, 0%, 100%, 0.5);\n  --media-bar-hover: hsla(0, 0%, 100%, 0.8);\n  --media-bar-detection: hsla(278, 30%, 48%, 1);\n  --media-bar-detection-highlight: hsla(47, 86%, 47%, 1);\n  --radius: 4px;\n  --main-content-gutter: 24px;\n  --grid-columns: 1fr;\n}\n:root .game2reel {\n  --hub: hsl(49 100% 50%);\n  --hub-hsl: 49 100% 50%;\n  --hub-darker: hsl(49, 100%, 40%);\n  --hub-darker-hsl: 49, 100%, 40%;\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n}\n:root .wdc {\n  --hub: hsl(0 0% 50%);\n  --hub-hsl: 0 0% 50%;\n  --hub-darker: hsl(0, 0%, 0%);\n  --hub-darker-hsl: 0, 0%, 0%;\n  --oss: hsl(2, 48%, 39%);\n  --oss-hsl: 2, 48%, 39%;\n  --oss-darker: hsl(2, 52%, 25%);\n  --oss-darker-hsl: 2, 52%, 25%;\n  --upper-gradient: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n  --upper-gradient-mobile: linear-gradient(90deg, var(--hub) 0%, var(--hub-darker) 100%);\n}\n@media only screen and (min-width: 769px) {\n  :root {\n    --main-content-gutter: 36px;\n  }\n}\n@media only screen and (min-width: 1216px) {\n  :root {\n    --main-content-gutter: 48px;\n  }\n}\nbody.dark-theme {\n  --text: hsl(0, 0%, 90%);\n  --text-hsl: 0, 0%, 90%;\n  --text-muted: hsl(0, 0%, 70%);\n  --text-muted-hsl: 0, 0%, 70%;\n  --text-light: hsl(0, 0%, 55%);\n  --text-light-hsl: 0, 0%, 55%;\n  --text-darker: hsl(0, 0%, 100%);\n  --card: hsl(0, 0%, 18%);\n  --card-hsl: 0, 0%, 18%;\n  --card-muted: hsl(0, 0%, 15%);\n  --card-muted-hsl: 0, 0%, 15%;\n  --card-transparent: hsla(0, 0%, 18%, 0.91);\n  --bg: hsl(0, 0%, 10%);\n  --bg-hsl: 0, 0%, 10%;\n  --bg-muted: hsl(0, 0%, 20%);\n  --bg-muted-hsl: 0, 0%, 20%;\n  --bg-white: hsl(0, 0%, 15%);\n  --bg-white-hsl: 0, 0%, 15%;\n  --bg-active: hsla(0, 0%, 100%, 0.1);\n  --link: hsl(0, 0%, 100%);\n}\nbody, .sidebar-panel, .block, .card, nav, header, .mat-card, .mat-dialog-container {\n  transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease;\n}\n/*\n  Usage:\n  @extend %box-shadow;\n*/\n.all-toggle {\n  display: flex;\n  font-weight: normal;\n}\n.all-toggle SliderField {\n  margin: 0 12px 24px 0;\n}\n.description {\n  font-size: 12px;\n  color: var(--text-muted);\n  font-weight: normal;\n  margin: 0 0 12px 0;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi9hcHAva2VyYmVyb3Mubmcvc3JjL3Njc3MvX2FwcC52YXJpYWJsZXMuc2NzcyIsInNyYy9hcHAvaG9tZS9hbGVydHMvYmxvY2tzL2hpZ2h0cmFmZmljL2hpZ2h0cmFmZmljLmNvbXBvbmVudC5zY3NzIiwiL2FwcC9rZXJiZXJvcy5uZy9zcmMvYXBwL2hvbWUvYWxlcnRzL2Jsb2Nrcy9oaWdodHJhZmZpYy9oaWdodHJhZmZpYy5jb21wb25lbnQuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFHQTs7O0NBQUE7QUFNQTs7Ozs7Q0FBQTtBQTZDQTs7OztDQUFBO0FBU0E7OztDQUFBO0FBMkJBO0VBR0U7Ozs7R0FBQTtFQU9BLGNBQUE7RUFDQSx3QkFBQTtFQUNBLGdDQUFBO0VBQ0EsK0JBQUE7RUFDQSwyQ0FBQTtFQUNBLHVCQUFBO0VBQ0Esc0JBQUE7RUFDQSw4QkFBQTtFQUNBLDZCQUFBO0VBRUEsZ0NBQUE7RUFDQSwrQkFBQTtFQUNBLHVDQUFBO0VBQ0Esc0NBQUE7RUFDQSwyQkFBQTtFQUNBLDBCQUFBO0VBQ0Esa0NBQUE7RUFDQSxpQ0FBQTtFQUVBLDRCQUFBO0VBQ0EsMkJBQUE7RUFDQSxtQ0FBQTtFQUNBLGtDQUFBO0VBRUEsdUJBQUE7RUFDQSxzQkFBQTtFQUNBLDZCQUFBO0VBQ0EsNEJBQUE7RUFDQSw2QkFBQTtFQUNBLDRCQUFBO0VBQ0EsNkJBQUE7RUFFQSx3QkFBQTtFQUNBLHVCQUFBO0VBQ0EsNkJBQUE7RUFDQSw0QkFBQTtFQUNBLDJDQUFBO0VBRUEsMEJBQUE7RUFDQSx5QkFBQTtFQUNBLGlDQUFBO0VBQ0EsZ0NBQUE7RUFDQSw2QkFBQTtFQUNBLG9DQUFBO0VBQ0EsNEJBQUE7RUFDQSxvQ0FBQTtFQUNBLG1DQUFBO0VBQ0EsNEJBQUE7RUFDQSwyQkFBQTtFQUNBLHlCQUFBO0VBQ0EsZ0NBQUE7RUFDQSwrQkFBQTtFQUNBLHdCQUFBO0VBQ0EsMEJBQUE7RUFDQSxpQ0FBQTtFQUNBLGdDQUFBO0VBQ0EseUJBQUE7RUFFQSxxQkFBQTtFQUNBLG9CQUFBO0VBQ0EsMkJBQUE7RUFDQSwwQkFBQTtFQUNBLDRCQUFBO0VBQ0EsMkJBQUE7RUFDQSxpQ0FBQTtFQUVBLHdGQUFBO0VBQ0EsNEVBQUE7RUFFQSwyRkFBQTtFQUVBLHVDQUFBO0VBQ0Esc0NBQUE7RUFDQSxvQ0FBQTtFQUNBLHFDQUFBO0VBRUEsK0JBQUE7RUFFQSxrQkFBQTtFQUVBLHNDQUFBO0VBQ0EsdUNBQUE7RUFDQSwrQ0FBQTtFQUNBLDRDQUFBO0VBQ0EseUNBQUE7RUFDQSw2Q0FBQTtFQUNBLHNEQUFBO0VBbUNBLGFBQUE7RUFFQSwyQkFBQTtFQVFBLG1CQUFBO0FDaElGO0FEc0ZFO0VBQ0UsdUJBQUE7RUFDQSxzQkFBQTtFQUNBLGdDQUFBO0VBQ0EsK0JBQUE7RUFDQSx1QkFBQTtFQUNBLHNCQUFBO0VBQ0EsOEJBQUE7RUFDQSw2QkFBQTtFQUVBLCtFQUFBO0VBQ0Esc0ZBQUE7QUNyRko7QUR3RkU7RUFDRSxvQkFBQTtFQUNBLG1CQUFBO0VBQ0EsNEJBQUE7RUFDQSwyQkFBQTtFQUNBLHVCQUFBO0VBQ0Esc0JBQUE7RUFDQSw4QkFBQTtFQUNBLDZCQUFBO0VBRUEsK0VBQUE7RUFDQSxzRkFBQTtBQ3ZGSjtBRDVGSTtFQXVESjtJQXVJSSwyQkFBQTtFQzlGRjtBQUNGO0FEM0ZJO0VBaURKO0lBMElJLDJCQUFBO0VDNUZGO0FBQ0Y7QURvR0E7RUFDRSx1QkFBQTtFQUNBLHNCQUFBO0VBQ0EsNkJBQUE7RUFDQSw0QkFBQTtFQUNBLDZCQUFBO0VBQ0EsNEJBQUE7RUFDQSwrQkFBQTtFQUVBLHVCQUFBO0VBQ0Esc0JBQUE7RUFDQSw2QkFBQTtFQUNBLDRCQUFBO0VBQ0EsMENBQUE7RUFFQSxxQkFBQTtFQUNBLG9CQUFBO0VBQ0EsMkJBQUE7RUFDQSwwQkFBQTtFQUNBLDJCQUFBO0VBQ0EsMEJBQUE7RUFDQSxtQ0FBQTtFQUVBLHdCQUFBO0FDcEdGO0FEd0dBO0VBQ0UsK0VBQUE7QUNyR0Y7QUQwR0E7OztDQUFBO0FFNVFBO0VBQ0UsYUFBQTtFQUNBLG1CQUFBO0FEeUtGO0FDeEtFO0VBQ0UscUJBQUE7QUQwS0o7QUN0S0E7RUFDRSxlQUFBO0VBQ0Esd0JBQUE7RUFDQSxtQkFBQTtFQUNBLGtCQUFBO0FEeUtGIiwiZmlsZSI6InNyYy9hcHAvaG9tZS9hbGVydHMvYmxvY2tzL2hpZ2h0cmFmZmljL2hpZ2h0cmFmZmljLmNvbXBvbmVudC5zY3NzIiwic291cmNlc0NvbnRlbnQiOlsiXG4vLyA9PT09PT09PT09IEZVTkNUSU9OUyAmIE1JWElOUyA9PT09PT09PT09IC8vXG5cbi8qXG4gIE92ZXJyaWRlIFNBU1MnIGhhbmRsaW5nIG9mIEhTTChhKSBjb2xvciBmdW5jdGlvbnMsIGRvbid0IHRvdWNoIGl0IGFuZCBsZXQgQ1NTIGhhbmRsZSBpdCBpdHNlbGYuXG4gIFRoaXMgd2lsbCBlbmFibGUgdGhlIHRyaWNrIHdpdGggdmFyaWFibGUgYWxwaGEgY2hhbm5lbHMgZm9yIENTUyBjb2xvciB2YXJpYWJsZXMgKHNlZSBiZWxvdykuXG4qL1xuQGZ1bmN0aW9uIGhzbGEoJGFyZ3MuLi4pIHsgQHJldHVybiAjeydoc2xhKCN7JGFyZ3N9KSd9OyB9XG5cbi8qXG4gIEZ1bmN0aW9uIGZvciBkZWZpbmluZyAobm90IG9ubHkpIHZlcnRpY2FsIHJoeXRobSBieSBtdWx0aXBsaWVzIG9mIDEycHhcbiAgICBFeGFtcGxlczpcbiAgICB3aWR0aDogc2l6ZSgyKTsgKGVxdWFscyB0byBcIndpZHRoOiAyNHB4O1wiKVxuICAgIGxpbmUtaGVpZ2h0OiBzaXplKDMpOyAoZXF1YWxzIHRvIFwibGluZS1oZWlnaHQ6IDM2cHg7XCIpXG4qL1xuQGZ1bmN0aW9uIHNpemUoJG11bHRpcGxpZXIpIHtcbiAgQHJldHVybiAkbXVsdGlwbGllciAqIDEycHg7XG59XG5cbi8vIEJ1bG1hIGJyZWFrcG9pbnRzXG4kZ2FwOiAzMnB4O1xuJG1vYmlsZTogNDgwcHg7XG4kdGFibGV0OiA3NjlweDtcbiRkZXNrdG9wOlx0OTYwcHggKyAoMiAqICRnYXApO1xuJHdpZGVzY3JlZW46XHQxMTUycHggKyAoMiAqICRnYXApO1xuJGZ1bGxoZDogMTM0NHB4ICsgKDIgKiAkZ2FwKTtcbiRzdXBlcndpZGU6IDE5MjBweCArICgyICogJGdhcCk7XG4kdWx0cmF3aWRlOiAyNDAwcHggKyAoMiAqICRnYXApO1xuXG4vLyBSZXNwb25zaXZlIG1peGluIChCdWxtYSdzKVxuQG1peGluIGJyZWFrKCRtZWRpYSkge1xuICBAaWYgJG1lZGlhID09IG0ge1xuICAgIEBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogJG1vYmlsZSkgeyBAY29udGVudDsgfVxuICB9XG4gIEBlbHNlIGlmICRtZWRpYSA9PSB0IHtcbiAgICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICR0YWJsZXQpIHsgQGNvbnRlbnQ7IH1cbiAgfVxuICBAZWxzZSBpZiAkbWVkaWEgPT0gZCB7XG4gICAgQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAkZGVza3RvcCkgeyBAY29udGVudDsgfVxuICB9XG4gIEBlbHNlIGlmICRtZWRpYSA9PSB3IHtcbiAgICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICR3aWRlc2NyZWVuKSB7IEBjb250ZW50OyB9XG4gIH1cbiAgQGVsc2UgaWYgJG1lZGlhID09IGYge1xuICAgIEBtZWRpYSBvbmx5IHNjcmVlbiBhbmQgKG1pbi13aWR0aDogJGZ1bGxoZCkgeyBAY29udGVudDsgfVxuICB9XG4gIEBlbHNlIGlmICRtZWRpYSA9PSBzIHtcbiAgICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICRzdXBlcndpZGUpIHsgQGNvbnRlbnQ7IH1cbiAgfVxuICBAZWxzZSBpZiAkbWVkaWEgPT0gdSB7XG4gICAgQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiAkdWx0cmF3aWRlKSB7IEBjb250ZW50OyB9XG4gIH1cbn1cblxuLypcbiAgUmVzcG9uc2l2aXR5IG1peGluIGZvciBjdXN0b20gbWluLXdpZHRoIHN0eWxlc1xuICAgIEV4YW1wbGVzOlxuICAgIEBpbmNsdWRlIGJyZWFrLWZyb20oNDUwcHgpIHsgLi4uIH1cbiovXG5AbWl4aW4gYnJlYWstZnJvbSgkc2l6ZSkge1xuICBAbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6ICRzaXplKSB7IEBjb250ZW50OyB9XG59XG5cbi8qXG4gIFNoYXJlZCBsb2FkaW5nIHNoaW1tZXIuXG4gIEtlZXAgc2l6ZS9yYWRpdXMvYmFja2dyb3VuZC1jb2xvciBpbiBjb21wb25lbnRzIHNvIHRoZXkgY2FuIG92ZXJyaWRlIHBlci11c2UuXG4qL1xuQG1peGluIGxvYWRpbmctc2hpbW1lcihcbiAgJGR1cmF0aW9uOiAycyxcbiAgJHRpbWluZzogZWFzZS1pbi1vdXQsXG4gICRhbmdsZTogOTBkZWcsXG4gICRzdGFydDogaHNsYSh2YXIoLS1jYXJkLWhzbCksIDAuODIpLFxuICAkbWlkZGxlOiBoc2xhKHZhcigtLXRleHQtbGlnaHQtaHNsKSwgMC4xMiksXG4gICRlbmQ6IGhzbGEodmFyKC0tY2FyZC1oc2wpLCAwLjgyKSxcbiAgJGJhY2tncm91bmQtc2l6ZTogMjAwJSAxMDAlXG4pIHtcbiAgYmFja2dyb3VuZC1pbWFnZTogbGluZWFyLWdyYWRpZW50KFxuICAgICRhbmdsZSxcbiAgICAkc3RhcnQgMCUsXG4gICAgJG1pZGRsZSA1MCUsXG4gICAgJGVuZCAxMDAlXG4gICk7XG4gIGJhY2tncm91bmQtc2l6ZTogJGJhY2tncm91bmQtc2l6ZTtcbiAgYW5pbWF0aW9uOiBsb2FkaW5nLWFuaW1hdGlvbiAkZHVyYXRpb24gJHRpbWluZyBpbmZpbml0ZTtcbiAgd2lsbC1jaGFuZ2U6IGJhY2tncm91bmQtcG9zaXRpb247XG59XG5cblxuLy8gPT09PT09PT09PSBWQVJJQUJMRVMgPT09PT09PT09PSAvL1xuXG46cm9vdCB7XG5cbiAgLy8gLS0tLS0tLS0tLSBDT0xPUlMgLS0tLS0tLS0tLSAvL1xuICAvKlxuICAgIFVzYWdlOlxuICAgIC0gcmVndWxhciBjb2xvcnM6IFwiY29sb3I6IHZhcigtLWh1Yik7XCJcbiAgICAtIHRyYW5zcGFyZW50IGNvbG9yczogXCJjb2xvcjogaHNsYSh2YXIoLS1odWItaHNsKSwgMC4zKTtcIiAobWluZCB0aGUgXCItaHNsXCIgc3VmZml4IGluIHZhcmlhYmxlKVxuICAqL1xuXG4gIC8vIEhVQlxuICAtLWh1YjogIzg0NTY5ZjtcbiAgLS1odWItaHNsOiAyNzgsIDMwJSwgNDglO1xuICAtLWh1Yi1kYXJrZXI6IGhzbCgyNzgsIDM0JSwgMzElKTtcbiAgLS1odWItZGFya2VyLWhzbDogMjc4LCAzNCUsIDMxJTtcbiAgLS1odWItdHJhbnNwYXJlbnQ6IGhzbGEoMjc4LCAzMCUsIDQ4JSwgMC41KTtcbiAgLS1vc3M6IGhzbCgyLCA0OCUsIDM5JSk7XG4gIC0tb3NzLWhzbDogMiwgNDglLCAzOSU7XG4gIC0tb3NzLWRhcmtlcjogaHNsKDIsIDUyJSwgMjUlKTtcbiAgLS1vc3MtZGFya2VyLWhzbDogMiwgNTIlLCAyNSU7XG5cbiAgLS1lbnRlcnByaXNlOiBoc2woMTYyLCAyNCUsIDM4JSk7XG4gIC0tZW50ZXJwcmlzZS1oc2w6IDE2MiwgMjQlLCAzOCU7XG4gIC0tZW50ZXJwcmlzZS1kYXJrZXI6IGhzbCgxNjIsIDI2JSwgMjYlKTtcbiAgLS1lbnRlcnByaXNlLWRhcmtlci1oc2w6IDE2MiwgMjYlLCAyNiU7XG4gIC0tdmF1bHQ6IGhzbCgyMjksIDI1JSwgNDUlKTtcbiAgLS12YXVsdC1oc2w6IDIyOSwgMjUlLCA0NSU7XG4gIC0tdmF1bHQtZGFya2VyOiBoc2woMjMwLCAyOCUsIDMxJSk7XG4gIC0tdmF1bHQtZGFya2VyLWhzbDogMjMwLCAyOCUsIDMxJTtcblxuICAtLXNlY29uZGFyeTogaHNsKDAsIDMlLCA0MSUpO1xuICAtLXNlY29uZGFyeS1oc2w6IDAsIDMlLCA0MSU7XG4gIC0tc2Vjb25kYXJ5LWRhcmtlcjogaHNsKDAsIDMlLCA0OCUpO1xuICAtLXNlY29uZGFyeS1kYXJrZXItaHNsOiAwLCAzJSwgNDglO1xuXG4gIC0tdGV4dDogaHNsKDAsIDMlLCAxNSUpO1xuICAtLXRleHQtaHNsOiAwLCAzJSwgMTUlO1xuICAtLXRleHQtbXV0ZWQ6IGhzbCgwLCAzJSwgNDElKTtcbiAgLS10ZXh0LW11dGVkLWhzbDogMCwgMyUsIDQxJTtcbiAgLS10ZXh0LWxpZ2h0OiBoc2woMCwgNSUsIDYzJSk7XG4gIC0tdGV4dC1saWdodC1oc2w6IDAsIDUlLCA2MyU7XG4gIC0tdGV4dC1kYXJrZXI6IGhzbCgwLCAzJSwgMCUpO1xuXG4gIC0tY2FyZDogaHNsKDAsIDAlLCAxMDAlKTtcbiAgLS1jYXJkLWhzbDogMCwgMCUsIDEwMCU7XG4gIC0tY2FyZC1tdXRlZDogaHNsKDAsIDAlLCA5OCUpO1xuICAtLWNhcmQtbXV0ZWQtaHNsOiAwLCAwJSwgOTglO1xuICAtLWNhcmQtdHJhbnNwYXJlbnQ6IGhzbGEoMCwgMCUsIDEwMCUsIDAuOTEpO1xuXG4gIC0taW5mbzogaHNsKDIwNSwgNzQlLCA1MyUpO1xuICAtLWluZm8taHNsOiAyMDUsIDc0JSwgNTMlO1xuICAtLWluZm8tZGFya2VyOiBoc2woMjA1LCA3MSUsIDQxJSk7XG4gIC0taW5mby1kYXJrZXItaHNsOiAyMDUsIDcxJSwgNDElO1xuICAtLXN1Y2Nlc3M6IGhzbCgxMzEsIDMxJSwgNTIlKTtcbiAgLS1zdWNjZXNzLWxpZ2h0OiBoc2woMTMxLCAxMDAlLCA5MCUpO1xuICAtLXN1Y2Nlc3MtaHNsOiAxMzEsIDMxJSwgNTIlO1xuICAtLXN1Y2Nlc3MtZGFya2VyOiBoc2woMTMwLCAzNSUsIDM5JSk7XG4gIC0tc3VjY2Vzcy1kYXJrZXItaHNsOiAxMzAsIDM1JSwgMzklO1xuICAtLXdhcm5pbmc6IGhzbCg0NywgODYlLCA0NyUpO1xuICAtLXdhcm5pbmctaHNsOiA0NywgODYlLCA0NyU7XG4gIC0tYWxlcnQ6IGhzbCgyLCA1OCUsIDQ4JSk7XG4gIC0tYWxlcnQtZGFya2VyOiBoc2woMiwgNjMlLCAzNiUpO1xuICAtLWFsZXJ0LWRhcmtlci1oc2w6IDIsIDYzJSwgMzYlO1xuICAtLWFsZXJ0LWhzbDogMiwgNTglLCA0OCU7XG4gIC0tZ29sZDogaHNsKDUxLCAxMDAlLCA0OCUpO1xuICAtLWdvbGQtZGFya2VyOiBoc2woNTEsIDEwMCUsIDM2JSk7XG4gIC0tZ29sZC1kYXJrZXItaHNsOiA1MSwgMTAwJSwgMzYlO1xuICAtLWdvbGQtaHNsOiA1MSwgMTAwJSwgNDglO1xuXG4gIC0tYmc6IGhzbCgwLCA1JSwgOTMlKTtcbiAgLS1iZy1oc2w6IDAsIDUlLCA5MyU7XG4gIC0tYmctbXV0ZWQ6IGhzbCgwLCA0JSwgODklKTtcbiAgLS1iZy1tdXRlZC1oc2w6IDAsIDQlLCA4OSU7XG4gIC0tYmctd2hpdGU6IGhzbCgwLCAwJSwgMTAwJSk7XG4gIC0tYmctd2hpdGUtaHNsOiAwLCAwJSwgMTAwJTtcbiAgLS1iZy1hY3RpdmU6IGhzbGEoMCwgMCUsIDAlLCAwLjEpO1xuXG4gIC0tdXBwZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgI2IyNTViNCA1OC4zMyUsIHZhcigtLW9zcykgMTAwJSk7XG4gIC0tdXBwZXItZ3JhZGllbnQtbW9iaWxlOiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsICNiMjU1YjQgMTAwJSk7XG5cbiAgLS1ib3JkZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgaHNsYSgyNzgsIDMwJSwgNDglLCAxKSAwJSwgcmdiKDI0MSwgNDgsIDQxKSAxMDAlKTtcblxuICAtLWRldmljZS1hY3RpdmU6IGhzbGEoMTMxLCAzMSUsIDUyJSwgMSk7XG4gIC0tZGV2aWNlLWluYWN0aXZlOiBoc2xhKDAsIDMlLCA0MSUsIDEpO1xuICAtLWRldmljZS1pZGxlOiBoc2xhKDQ3LCA4NiUsIDQ3JSwgMSk7XG4gIC0tZGV2aWNlLW1vdGlvbjogaHNsYSgyLCA1OCUsIDQ4JSwgMSk7XG5cbiAgLS1tYXJrZXI6IGhzbGEoNDcsIDg2JSwgNDclLCAxKTtcblxuICAtLWxpbms6IHZhcigtLWh1Yik7XG5cbiAgLS1tZWRpYS1jb250cm9sczogaHNsYSgwLCAwJSwgMTAwJSwgMSk7XG4gIC0tbWVkaWEtY29udHJvbHMtYmc6IGhzbGEoMCwgMCUsIDAlLCAxKTtcbiAgLS1tZWRpYS1jb250cm9scy1iZy1saWdodDogaHNsYSgwLCAwJSwgMCUsIDAuNyk7XG4gIC0tbWVkaWEtYmFyLXByb2dyZXNzOiBoc2xhKDAsIDAlLCAxMDAlLCAwLjUpO1xuICAtLW1lZGlhLWJhci1ob3ZlcjogaHNsYSgwLCAwJSwgMTAwJSwgMC44KTtcbiAgLS1tZWRpYS1iYXItZGV0ZWN0aW9uOiBoc2xhKDI3OCwgMzAlLCA0OCUsIDEpO1xuICAtLW1lZGlhLWJhci1kZXRlY3Rpb24taGlnaGxpZ2h0OiBoc2xhKDQ3LCA4NiUsIDQ3JSwgMSk7XG5cbiAgLy8gR0FNRTJSRUVMXG4gIC5nYW1lMnJlZWwge1xuICAgIC0taHViOiBoc2woNDkgMTAwJSA1MCUpO1xuICAgIC0taHViLWhzbDogNDkgMTAwJSA1MCU7XG4gICAgLS1odWItZGFya2VyOiBoc2woNDksIDEwMCUsIDQwJSk7XG4gICAgLS1odWItZGFya2VyLWhzbDogNDksIDEwMCUsIDQwJTtcbiAgICAtLW9zczogaHNsKDIsIDQ4JSwgMzklKTtcbiAgICAtLW9zcy1oc2w6IDIsIDQ4JSwgMzklO1xuICAgIC0tb3NzLWRhcmtlcjogaHNsKDIsIDUyJSwgMjUlKTtcbiAgICAtLW9zcy1kYXJrZXItaHNsOiAyLCA1MiUsIDI1JTtcblxuICAgIC0tdXBwZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG4gICAgLS11cHBlci1ncmFkaWVudC1tb2JpbGU6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG4gIH1cblxuICAud2RjIHtcbiAgICAtLWh1YjogaHNsKDAgMCUgNTAlKTtcbiAgICAtLWh1Yi1oc2w6IDAgMCUgNTAlO1xuICAgIC0taHViLWRhcmtlcjogaHNsKDAsIDAlLCAwJSk7XG4gICAgLS1odWItZGFya2VyLWhzbDogMCwgMCUsIDAlO1xuICAgIC0tb3NzOiBoc2woMiwgNDglLCAzOSUpO1xuICAgIC0tb3NzLWhzbDogMiwgNDglLCAzOSU7XG4gICAgLS1vc3MtZGFya2VyOiBoc2woMiwgNTIlLCAyNSUpO1xuICAgIC0tb3NzLWRhcmtlci1oc2w6IDIsIDUyJSwgMjUlO1xuXG4gICAgLS11cHBlci1ncmFkaWVudDogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCB2YXIoLS1odWItZGFya2VyKSAxMDAlKTtcbiAgICAtLXVwcGVyLWdyYWRpZW50LW1vYmlsZTogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCB2YXIoLS1odWItZGFya2VyKSAxMDAlKTtcbiAgfVxuXG5cblxuICAvLyAtLS0tLS0tLS0tIFVJIC0tLS0tLS0tLS0gLy9cblxuICAtLXJhZGl1czogNHB4O1xuXG4gIC0tbWFpbi1jb250ZW50LWd1dHRlcjogMjRweDsgLy8gbWFyZ2lucyBiZXR3ZWVuIG1haW4gY29udGVudCBhbmQgc2lkZWJhci92aWV3cG9ydFxuICBAaW5jbHVkZSBicmVhayh0KSB7XG4gICAgLS1tYWluLWNvbnRlbnQtZ3V0dGVyOiAzNnB4O1xuICB9XG4gIEBpbmNsdWRlIGJyZWFrKHcpIHtcbiAgICAtLW1haW4tY29udGVudC1ndXR0ZXI6IDQ4cHg7XG4gIH1cblxuICAtLWdyaWQtY29sdW1uczogMWZyO1xuXG59XG5cbi8vID09PT09PT09PT0gREFSSyBUSEVNRSA9PT09PT09PT09IC8vXG5cbmJvZHkuZGFyay10aGVtZSB7XG4gIC0tdGV4dDogaHNsKDAsIDAlLCA5MCUpO1xuICAtLXRleHQtaHNsOiAwLCAwJSwgOTAlO1xuICAtLXRleHQtbXV0ZWQ6IGhzbCgwLCAwJSwgNzAlKTtcbiAgLS10ZXh0LW11dGVkLWhzbDogMCwgMCUsIDcwJTtcbiAgLS10ZXh0LWxpZ2h0OiBoc2woMCwgMCUsIDU1JSk7XG4gIC0tdGV4dC1saWdodC1oc2w6IDAsIDAlLCA1NSU7XG4gIC0tdGV4dC1kYXJrZXI6IGhzbCgwLCAwJSwgMTAwJSk7XG5cbiAgLS1jYXJkOiBoc2woMCwgMCUsIDE4JSk7XG4gIC0tY2FyZC1oc2w6IDAsIDAlLCAxOCU7XG4gIC0tY2FyZC1tdXRlZDogaHNsKDAsIDAlLCAxNSUpO1xuICAtLWNhcmQtbXV0ZWQtaHNsOiAwLCAwJSwgMTUlO1xuICAtLWNhcmQtdHJhbnNwYXJlbnQ6IGhzbGEoMCwgMCUsIDE4JSwgMC45MSk7XG5cbiAgLS1iZzogaHNsKDAsIDAlLCAxMCUpO1xuICAtLWJnLWhzbDogMCwgMCUsIDEwJTtcbiAgLS1iZy1tdXRlZDogaHNsKDAsIDAlLCAyMCUpO1xuICAtLWJnLW11dGVkLWhzbDogMCwgMCUsIDIwJTtcbiAgLS1iZy13aGl0ZTogaHNsKDAsIDAlLCAxNSUpO1xuICAtLWJnLXdoaXRlLWhzbDogMCwgMCUsIDE1JTtcbiAgLS1iZy1hY3RpdmU6IGhzbGEoMCwgMCUsIDEwMCUsIDAuMSk7XG5cbiAgLS1saW5rOiBoc2woMCwgMCUsIDEwMCUpO1xufVxuXG4vLyBUaGVtZSB0cmFuc2l0aW9uIGZvciBzbW9vdGggZGFyayBtb2RlIHN3aXRjaGluZ1xuYm9keSwgLnNpZGViYXItcGFuZWwsIC5ibG9jaywgLmNhcmQsIG5hdiwgaGVhZGVyLCAubWF0LWNhcmQsIC5tYXQtZGlhbG9nLWNvbnRhaW5lciB7XG4gIHRyYW5zaXRpb246IGJhY2tncm91bmQtY29sb3IgMC4zcyBlYXNlLCBjb2xvciAwLjNzIGVhc2UsIGJvcmRlci1jb2xvciAwLjNzIGVhc2U7XG59XG5cblxuLy8gPT09PT09PT09PSBQTEFDRUhPTERFUlMgPT09PT09PT09PSAvL1xuLypcbiAgVXNhZ2U6XG4gIEBleHRlbmQgJWJveC1zaGFkb3c7XG4qL1xuXG4lY2FyZC1oZWFkZXItc2hhZG93IHtcbiAgYm94LXNoYWRvdzogMCAxcHggMXB4IHJnYmEoMCwgMCwgMCwgMC4wNyk7XG59XG5cbiVjYXJkLWZvb3Rlci1zaGFkb3cge1xuICBib3gtc2hhZG93OiAwIC0xcHggMXB4IHJnYmEoMCwgMCwgMCwgMC4wNyk7XG59XG5cbiVib3gtc2hhZG93IHtcbiAgYm94LXNoYWRvdzogMHB4IDRweCA0cHggcmdiYSgwLCAwLCAwLCAwLjAzKTtcbn1cblxuJWJveC1zaGFkb3ctYmlnZ2VyIHtcbiAgYm94LXNoYWRvdzogMHB4IDRweCAzNHB4IHJnYmEoMCwgMCwgMCwgMC4wNCksIDBweCAzcHggNHB4IHJnYmEoMCwgMCwgMCwgMC4xKTtcbn1cblxuJW1vZGFsLXNoYWRvdyB7XG4gIGJveC1zaGFkb3c6IDBweCA0cHggMzRweCByZ2JhKDAsIDAsIDAsIDAuMjQpLCAwcHggM3B4IDRweCByZ2JhKDAsIDAsIDAsIDAuMik7XG59XG5cbiV0Zngge1xuICB0cmFuc2l0aW9uOiBhbGwgMC4xcztcbn1cblxuJXRleHQtZWxsaXBzaXMge1xuICBvdmVyZmxvdzogaGlkZGVuO1xuICB0ZXh0LW92ZXJmbG93OiBlbGxpcHNpcztcbiAgd2hpdGUtc3BhY2U6IG5vd3JhcDtcbn1cblxuLy8gTWl4aW4gZm9yIGNvbW1vbiBmbGV4IHN0eWxlc1xuQG1peGluIGZsZXgtc3BhY2Uge1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWJldHdlZW47XG59XG5cbkBtaXhpbiBmbGV4LWNlbnRlciB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGp1c3RpZnktY29udGVudDogY2VudGVyO1xufVxuXG4vLyBNaXhpbiBmb3IgYnV0dG9uIHN0eWxlc1xuQG1peGluIGJ1dHRvbi1zdHlsZXMoJGJnLWNvbG9yLCAkYm9yZGVyLWNvbG9yKSB7XG4gIHBhZGRpbmc6IHNpemUoMC4yNSkgc2l6ZSgxKTtcbiAgYm94LXNpemluZzogYm9yZGVyLWJveDtcbiAgYmFja2dyb3VuZC1jb2xvcjogJGJnLWNvbG9yO1xuICBjb2xvcjogdmFyKC0tY2FyZCk7XG4gIGJvcmRlci1yYWRpdXM6IHZhcigtLXJhZGl1cyk7XG4gIGJvcmRlci1ib3R0b206IDJweCBzb2xpZCAkYm9yZGVyLWNvbG9yO1xuICB0cmFuc2l0aW9uOiBiYWNrZ3JvdW5kLWNvbG9yIDAuM3M7XG4gIGN1cnNvcjogcG9pbnRlcjtcbn1cblxuLy8gTWl4aW4gZm9yIGljb24gc3R5bGVzXG5AbWl4aW4gaWNvbi1zdHlsZXMge1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgaGVpZ2h0OiBzaXplKDEpO1xuICB3aWR0aDogc2l6ZSgxKTtcbn1cblxuLy8gTWl4aW4gZm9yIGhvdmVyIHN0eWxlc1xuQG1peGluIGhvdmVyLXN0eWxlcygkYmctY29sb3IpIHtcbiAgJjpob3ZlciB7XG4gICAgYm9yZGVyOiAwO1xuICAgIGJhY2tncm91bmQtY29sb3I6ICRiZy1jb2xvcjtcbiAgfVxufVxuXG5AbWl4aW4gZWRpdC1idXR0b257XG4gIGNvbG9yOiB2YXIoLS1odWIpO1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgU3ZnSWNvbntcbiAgICBjdXJzb3I6IHBvaW50ZXI7XG4gICAgaGVpZ2h0OiBzaXplKDEuMjUpO1xuICAgIHdpZHRoOiBzaXplKDEuMjUpO1xuICAgICY6aG92ZXIsICYuLS1hY3RpdmV7XG4gICAgICBjb2xvcjogdmFyKC0taHViLWRhcmtlcik7XG4gICAgfVxuICB9XG59XG4iLCIvKlxuICBPdmVycmlkZSBTQVNTJyBoYW5kbGluZyBvZiBIU0woYSkgY29sb3IgZnVuY3Rpb25zLCBkb24ndCB0b3VjaCBpdCBhbmQgbGV0IENTUyBoYW5kbGUgaXQgaXRzZWxmLlxuICBUaGlzIHdpbGwgZW5hYmxlIHRoZSB0cmljayB3aXRoIHZhcmlhYmxlIGFscGhhIGNoYW5uZWxzIGZvciBDU1MgY29sb3IgdmFyaWFibGVzIChzZWUgYmVsb3cpLlxuKi9cbi8qXG4gIEZ1bmN0aW9uIGZvciBkZWZpbmluZyAobm90IG9ubHkpIHZlcnRpY2FsIHJoeXRobSBieSBtdWx0aXBsaWVzIG9mIDEycHhcbiAgICBFeGFtcGxlczpcbiAgICB3aWR0aDogc2l6ZSgyKTsgKGVxdWFscyB0byBcIndpZHRoOiAyNHB4O1wiKVxuICAgIGxpbmUtaGVpZ2h0OiBzaXplKDMpOyAoZXF1YWxzIHRvIFwibGluZS1oZWlnaHQ6IDM2cHg7XCIpXG4qL1xuLypcbiAgUmVzcG9uc2l2aXR5IG1peGluIGZvciBjdXN0b20gbWluLXdpZHRoIHN0eWxlc1xuICAgIEV4YW1wbGVzOlxuICAgIEBpbmNsdWRlIGJyZWFrLWZyb20oNDUwcHgpIHsgLi4uIH1cbiovXG4vKlxuICBTaGFyZWQgbG9hZGluZyBzaGltbWVyLlxuICBLZWVwIHNpemUvcmFkaXVzL2JhY2tncm91bmQtY29sb3IgaW4gY29tcG9uZW50cyBzbyB0aGV5IGNhbiBvdmVycmlkZSBwZXItdXNlLlxuKi9cbjpyb290IHtcbiAgLypcbiAgICBVc2FnZTpcbiAgICAtIHJlZ3VsYXIgY29sb3JzOiBcImNvbG9yOiB2YXIoLS1odWIpO1wiXG4gICAgLSB0cmFuc3BhcmVudCBjb2xvcnM6IFwiY29sb3I6IGhzbGEodmFyKC0taHViLWhzbCksIDAuMyk7XCIgKG1pbmQgdGhlIFwiLWhzbFwiIHN1ZmZpeCBpbiB2YXJpYWJsZSlcbiAgKi9cbiAgLS1odWI6ICM4NDU2OWY7XG4gIC0taHViLWhzbDogMjc4LCAzMCUsIDQ4JTtcbiAgLS1odWItZGFya2VyOiBoc2woMjc4LCAzNCUsIDMxJSk7XG4gIC0taHViLWRhcmtlci1oc2w6IDI3OCwgMzQlLCAzMSU7XG4gIC0taHViLXRyYW5zcGFyZW50OiBoc2xhKDI3OCwgMzAlLCA0OCUsIDAuNSk7XG4gIC0tb3NzOiBoc2woMiwgNDglLCAzOSUpO1xuICAtLW9zcy1oc2w6IDIsIDQ4JSwgMzklO1xuICAtLW9zcy1kYXJrZXI6IGhzbCgyLCA1MiUsIDI1JSk7XG4gIC0tb3NzLWRhcmtlci1oc2w6IDIsIDUyJSwgMjUlO1xuICAtLWVudGVycHJpc2U6IGhzbCgxNjIsIDI0JSwgMzglKTtcbiAgLS1lbnRlcnByaXNlLWhzbDogMTYyLCAyNCUsIDM4JTtcbiAgLS1lbnRlcnByaXNlLWRhcmtlcjogaHNsKDE2MiwgMjYlLCAyNiUpO1xuICAtLWVudGVycHJpc2UtZGFya2VyLWhzbDogMTYyLCAyNiUsIDI2JTtcbiAgLS12YXVsdDogaHNsKDIyOSwgMjUlLCA0NSUpO1xuICAtLXZhdWx0LWhzbDogMjI5LCAyNSUsIDQ1JTtcbiAgLS12YXVsdC1kYXJrZXI6IGhzbCgyMzAsIDI4JSwgMzElKTtcbiAgLS12YXVsdC1kYXJrZXItaHNsOiAyMzAsIDI4JSwgMzElO1xuICAtLXNlY29uZGFyeTogaHNsKDAsIDMlLCA0MSUpO1xuICAtLXNlY29uZGFyeS1oc2w6IDAsIDMlLCA0MSU7XG4gIC0tc2Vjb25kYXJ5LWRhcmtlcjogaHNsKDAsIDMlLCA0OCUpO1xuICAtLXNlY29uZGFyeS1kYXJrZXItaHNsOiAwLCAzJSwgNDglO1xuICAtLXRleHQ6IGhzbCgwLCAzJSwgMTUlKTtcbiAgLS10ZXh0LWhzbDogMCwgMyUsIDE1JTtcbiAgLS10ZXh0LW11dGVkOiBoc2woMCwgMyUsIDQxJSk7XG4gIC0tdGV4dC1tdXRlZC1oc2w6IDAsIDMlLCA0MSU7XG4gIC0tdGV4dC1saWdodDogaHNsKDAsIDUlLCA2MyUpO1xuICAtLXRleHQtbGlnaHQtaHNsOiAwLCA1JSwgNjMlO1xuICAtLXRleHQtZGFya2VyOiBoc2woMCwgMyUsIDAlKTtcbiAgLS1jYXJkOiBoc2woMCwgMCUsIDEwMCUpO1xuICAtLWNhcmQtaHNsOiAwLCAwJSwgMTAwJTtcbiAgLS1jYXJkLW11dGVkOiBoc2woMCwgMCUsIDk4JSk7XG4gIC0tY2FyZC1tdXRlZC1oc2w6IDAsIDAlLCA5OCU7XG4gIC0tY2FyZC10cmFuc3BhcmVudDogaHNsYSgwLCAwJSwgMTAwJSwgMC45MSk7XG4gIC0taW5mbzogaHNsKDIwNSwgNzQlLCA1MyUpO1xuICAtLWluZm8taHNsOiAyMDUsIDc0JSwgNTMlO1xuICAtLWluZm8tZGFya2VyOiBoc2woMjA1LCA3MSUsIDQxJSk7XG4gIC0taW5mby1kYXJrZXItaHNsOiAyMDUsIDcxJSwgNDElO1xuICAtLXN1Y2Nlc3M6IGhzbCgxMzEsIDMxJSwgNTIlKTtcbiAgLS1zdWNjZXNzLWxpZ2h0OiBoc2woMTMxLCAxMDAlLCA5MCUpO1xuICAtLXN1Y2Nlc3MtaHNsOiAxMzEsIDMxJSwgNTIlO1xuICAtLXN1Y2Nlc3MtZGFya2VyOiBoc2woMTMwLCAzNSUsIDM5JSk7XG4gIC0tc3VjY2Vzcy1kYXJrZXItaHNsOiAxMzAsIDM1JSwgMzklO1xuICAtLXdhcm5pbmc6IGhzbCg0NywgODYlLCA0NyUpO1xuICAtLXdhcm5pbmctaHNsOiA0NywgODYlLCA0NyU7XG4gIC0tYWxlcnQ6IGhzbCgyLCA1OCUsIDQ4JSk7XG4gIC0tYWxlcnQtZGFya2VyOiBoc2woMiwgNjMlLCAzNiUpO1xuICAtLWFsZXJ0LWRhcmtlci1oc2w6IDIsIDYzJSwgMzYlO1xuICAtLWFsZXJ0LWhzbDogMiwgNTglLCA0OCU7XG4gIC0tZ29sZDogaHNsKDUxLCAxMDAlLCA0OCUpO1xuICAtLWdvbGQtZGFya2VyOiBoc2woNTEsIDEwMCUsIDM2JSk7XG4gIC0tZ29sZC1kYXJrZXItaHNsOiA1MSwgMTAwJSwgMzYlO1xuICAtLWdvbGQtaHNsOiA1MSwgMTAwJSwgNDglO1xuICAtLWJnOiBoc2woMCwgNSUsIDkzJSk7XG4gIC0tYmctaHNsOiAwLCA1JSwgOTMlO1xuICAtLWJnLW11dGVkOiBoc2woMCwgNCUsIDg5JSk7XG4gIC0tYmctbXV0ZWQtaHNsOiAwLCA0JSwgODklO1xuICAtLWJnLXdoaXRlOiBoc2woMCwgMCUsIDEwMCUpO1xuICAtLWJnLXdoaXRlLWhzbDogMCwgMCUsIDEwMCU7XG4gIC0tYmctYWN0aXZlOiBoc2xhKDAsIDAlLCAwJSwgMC4xKTtcbiAgLS11cHBlci1ncmFkaWVudDogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCAjYjI1NWI0IDU4LjMzJSwgdmFyKC0tb3NzKSAxMDAlKTtcbiAgLS11cHBlci1ncmFkaWVudC1tb2JpbGU6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgI2IyNTViNCAxMDAlKTtcbiAgLS1ib3JkZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgaHNsYSgyNzgsIDMwJSwgNDglLCAxKSAwJSwgcmdiKDI0MSwgNDgsIDQxKSAxMDAlKTtcbiAgLS1kZXZpY2UtYWN0aXZlOiBoc2xhKDEzMSwgMzElLCA1MiUsIDEpO1xuICAtLWRldmljZS1pbmFjdGl2ZTogaHNsYSgwLCAzJSwgNDElLCAxKTtcbiAgLS1kZXZpY2UtaWRsZTogaHNsYSg0NywgODYlLCA0NyUsIDEpO1xuICAtLWRldmljZS1tb3Rpb246IGhzbGEoMiwgNTglLCA0OCUsIDEpO1xuICAtLW1hcmtlcjogaHNsYSg0NywgODYlLCA0NyUsIDEpO1xuICAtLWxpbms6IHZhcigtLWh1Yik7XG4gIC0tbWVkaWEtY29udHJvbHM6IGhzbGEoMCwgMCUsIDEwMCUsIDEpO1xuICAtLW1lZGlhLWNvbnRyb2xzLWJnOiBoc2xhKDAsIDAlLCAwJSwgMSk7XG4gIC0tbWVkaWEtY29udHJvbHMtYmctbGlnaHQ6IGhzbGEoMCwgMCUsIDAlLCAwLjcpO1xuICAtLW1lZGlhLWJhci1wcm9ncmVzczogaHNsYSgwLCAwJSwgMTAwJSwgMC41KTtcbiAgLS1tZWRpYS1iYXItaG92ZXI6IGhzbGEoMCwgMCUsIDEwMCUsIDAuOCk7XG4gIC0tbWVkaWEtYmFyLWRldGVjdGlvbjogaHNsYSgyNzgsIDMwJSwgNDglLCAxKTtcbiAgLS1tZWRpYS1iYXItZGV0ZWN0aW9uLWhpZ2hsaWdodDogaHNsYSg0NywgODYlLCA0NyUsIDEpO1xuICAtLXJhZGl1czogNHB4O1xuICAtLW1haW4tY29udGVudC1ndXR0ZXI6IDI0cHg7XG4gIC0tZ3JpZC1jb2x1bW5zOiAxZnI7XG59XG46cm9vdCAuZ2FtZTJyZWVsIHtcbiAgLS1odWI6IGhzbCg0OSAxMDAlIDUwJSk7XG4gIC0taHViLWhzbDogNDkgMTAwJSA1MCU7XG4gIC0taHViLWRhcmtlcjogaHNsKDQ5LCAxMDAlLCA0MCUpO1xuICAtLWh1Yi1kYXJrZXItaHNsOiA0OSwgMTAwJSwgNDAlO1xuICAtLW9zczogaHNsKDIsIDQ4JSwgMzklKTtcbiAgLS1vc3MtaHNsOiAyLCA0OCUsIDM5JTtcbiAgLS1vc3MtZGFya2VyOiBoc2woMiwgNTIlLCAyNSUpO1xuICAtLW9zcy1kYXJrZXItaHNsOiAyLCA1MiUsIDI1JTtcbiAgLS11cHBlci1ncmFkaWVudDogbGluZWFyLWdyYWRpZW50KDkwZGVnLCB2YXIoLS1odWIpIDAlLCB2YXIoLS1odWItZGFya2VyKSAxMDAlKTtcbiAgLS11cHBlci1ncmFkaWVudC1tb2JpbGU6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG59XG46cm9vdCAud2RjIHtcbiAgLS1odWI6IGhzbCgwIDAlIDUwJSk7XG4gIC0taHViLWhzbDogMCAwJSA1MCU7XG4gIC0taHViLWRhcmtlcjogaHNsKDAsIDAlLCAwJSk7XG4gIC0taHViLWRhcmtlci1oc2w6IDAsIDAlLCAwJTtcbiAgLS1vc3M6IGhzbCgyLCA0OCUsIDM5JSk7XG4gIC0tb3NzLWhzbDogMiwgNDglLCAzOSU7XG4gIC0tb3NzLWRhcmtlcjogaHNsKDIsIDUyJSwgMjUlKTtcbiAgLS1vc3MtZGFya2VyLWhzbDogMiwgNTIlLCAyNSU7XG4gIC0tdXBwZXItZ3JhZGllbnQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgdmFyKC0taHViKSAwJSwgdmFyKC0taHViLWRhcmtlcikgMTAwJSk7XG4gIC0tdXBwZXItZ3JhZGllbnQtbW9iaWxlOiBsaW5lYXItZ3JhZGllbnQoOTBkZWcsIHZhcigtLWh1YikgMCUsIHZhcigtLWh1Yi1kYXJrZXIpIDEwMCUpO1xufVxuQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWluLXdpZHRoOiA3NjlweCkge1xuICA6cm9vdCB7XG4gICAgLS1tYWluLWNvbnRlbnQtZ3V0dGVyOiAzNnB4O1xuICB9XG59XG5AbWVkaWEgb25seSBzY3JlZW4gYW5kIChtaW4td2lkdGg6IDEyMTZweCkge1xuICA6cm9vdCB7XG4gICAgLS1tYWluLWNvbnRlbnQtZ3V0dGVyOiA0OHB4O1xuICB9XG59XG5cbmJvZHkuZGFyay10aGVtZSB7XG4gIC0tdGV4dDogaHNsKDAsIDAlLCA5MCUpO1xuICAtLXRleHQtaHNsOiAwLCAwJSwgOTAlO1xuICAtLXRleHQtbXV0ZWQ6IGhzbCgwLCAwJSwgNzAlKTtcbiAgLS10ZXh0LW11dGVkLWhzbDogMCwgMCUsIDcwJTtcbiAgLS10ZXh0LWxpZ2h0OiBoc2woMCwgMCUsIDU1JSk7XG4gIC0tdGV4dC1saWdodC1oc2w6IDAsIDAlLCA1NSU7XG4gIC0tdGV4dC1kYXJrZXI6IGhzbCgwLCAwJSwgMTAwJSk7XG4gIC0tY2FyZDogaHNsKDAsIDAlLCAxOCUpO1xuICAtLWNhcmQtaHNsOiAwLCAwJSwgMTglO1xuICAtLWNhcmQtbXV0ZWQ6IGhzbCgwLCAwJSwgMTUlKTtcbiAgLS1jYXJkLW11dGVkLWhzbDogMCwgMCUsIDE1JTtcbiAgLS1jYXJkLXRyYW5zcGFyZW50OiBoc2xhKDAsIDAlLCAxOCUsIDAuOTEpO1xuICAtLWJnOiBoc2woMCwgMCUsIDEwJSk7XG4gIC0tYmctaHNsOiAwLCAwJSwgMTAlO1xuICAtLWJnLW11dGVkOiBoc2woMCwgMCUsIDIwJSk7XG4gIC0tYmctbXV0ZWQtaHNsOiAwLCAwJSwgMjAlO1xuICAtLWJnLXdoaXRlOiBoc2woMCwgMCUsIDE1JSk7XG4gIC0tYmctd2hpdGUtaHNsOiAwLCAwJSwgMTUlO1xuICAtLWJnLWFjdGl2ZTogaHNsYSgwLCAwJSwgMTAwJSwgMC4xKTtcbiAgLS1saW5rOiBoc2woMCwgMCUsIDEwMCUpO1xufVxuXG5ib2R5LCAuc2lkZWJhci1wYW5lbCwgLmJsb2NrLCAuY2FyZCwgbmF2LCBoZWFkZXIsIC5tYXQtY2FyZCwgLm1hdC1kaWFsb2ctY29udGFpbmVyIHtcbiAgdHJhbnNpdGlvbjogYmFja2dyb3VuZC1jb2xvciAwLjNzIGVhc2UsIGNvbG9yIDAuM3MgZWFzZSwgYm9yZGVyLWNvbG9yIDAuM3MgZWFzZTtcbn1cblxuLypcbiAgVXNhZ2U6XG4gIEBleHRlbmQgJWJveC1zaGFkb3c7XG4qL1xuLmFsbC10b2dnbGUge1xuICBkaXNwbGF5OiBmbGV4O1xuICBmb250LXdlaWdodDogbm9ybWFsO1xufVxuLmFsbC10b2dnbGUgU2xpZGVyRmllbGQge1xuICBtYXJnaW46IDAgMTJweCAyNHB4IDA7XG59XG5cbi5kZXNjcmlwdGlvbiB7XG4gIGZvbnQtc2l6ZTogMTJweDtcbiAgY29sb3I6IHZhcigtLXRleHQtbXV0ZWQpO1xuICBmb250LXdlaWdodDogbm9ybWFsO1xuICBtYXJnaW46IDAgMCAxMnB4IDA7XG59IiwiQGltcG9ydCBcIi4uLy4uLy4uLy4uLy4uL3Njc3MvX2FwcC52YXJpYWJsZXMuc2Nzc1wiO1xuXG4uYWxsLXRvZ2dsZSB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGZvbnQtd2VpZ2h0OiBub3JtYWw7XG4gIFNsaWRlckZpZWxkIHtcbiAgICBtYXJnaW46ICAwIHNpemUoMSkgc2l6ZSgyKSAwO1xuICB9XG59XG5cbi5kZXNjcmlwdGlvbiB7XG4gIGZvbnQtc2l6ZTogc2l6ZSgxKTtcbiAgY29sb3I6IHZhcigtLXRleHQtbXV0ZWQpO1xuICBmb250LXdlaWdodDogbm9ybWFsO1xuICBtYXJnaW46IDAgMCBzaXplKDEpIDA7XG59XG4iXX0= */");

/***/ }),

/***/ "./src/app/home/alerts/blocks/hightraffic/hightraffic.component.ts":
/*!*************************************************************************!*\
  !*** ./src/app/home/alerts/blocks/hightraffic/hightraffic.component.ts ***!
  \*************************************************************************/
/*! exports provided: HightrafficComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "HightrafficComponent", function() { return HightrafficComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _ngrx_store__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @ngrx/store */ "./node_modules/@ngrx/store/fesm5/store.js");
/* harmony import */ var _store__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../store */ "./src/app/home/alerts/store/index.ts");
/* harmony import */ var _store_actions__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../store/actions */ "./src/app/home/alerts/store/actions.ts");





var HightrafficComponent = /** @class */ (function () {
    function HightrafficComponent(store) {
        this.store = store;
        this.highupload$ = this.store.select(_store__WEBPACK_IMPORTED_MODULE_3__["getHighUpload"]);
        this.selectedCameras = [];
        this.selectedChannels = [];
        this.open = false;
        this.requests = 10;
        this.options = {
            floor: 0,
            ceil: 300,
            step: 1,
            disabled: false,
            showTicks: true,
            draggableRange: true,
        };
        this.selectCameras = this.selectCameras.bind(this);
        this.selectChannels = this.selectChannels.bind(this);
        this.toggleEnable = this.toggleEnable.bind(this);
        this.toggleDevices = this.toggleDevices.bind(this);
        this.toggleChannels = this.toggleChannels.bind(this);
        this.toggleClassifications = this.toggleClassifications.bind(this);
        this.changeRequests = this.changeRequests.bind(this);
    }
    HightrafficComponent.prototype.ngOnInit = function () {
        var _this = this;
        this.highuploadSubscription = this.highupload$.subscribe(function (highupload) {
            _this.highupload = Object.assign({}, highupload);
            _this.selectedCameras = [];
            _this.selectedChannels = [];
            if (!_this.highupload.devicesList) {
                _this.highupload.devicesList = [];
            }
            if (!_this.highupload.channelsList) {
                _this.highupload.channelsList = [];
            }
            _this.requests = _this.highupload.requests;
            if (_this.highupload) {
                _this.selectedCameras = _this.highupload.devicesList ? _this.highupload.devicesList.map(function (c) {
                    return c.key;
                }) : [];
                _this.selectedChannels = _this.highupload.channelsList ? _this.highupload.channelsList : [];
            }
        });
    };
    HightrafficComponent.prototype.changeRequests = function (event) {
        if (!this.isDemo) {
            this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_4__["UpdateNotificationsSettings"]({
                type: 'highupload',
                payload: {
                    requests: event.value
                }
            }));
        }
    };
    HightrafficComponent.prototype.toggleEnable = function (status) {
        if (!this.isDemo) {
            this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_4__["UpdateNotificationsSettings"]({
                type: 'highupload',
                payload: {
                    enabled: status
                }
            }));
        }
    };
    HightrafficComponent.prototype.toggleDevices = function (status) {
        if (!this.isDemo) {
            this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_4__["UpdateNotificationsSettings"]({
                type: 'highupload',
                payload: {
                    devicesAll: status
                }
            }));
        }
    };
    HightrafficComponent.prototype.toggleChannels = function (status) {
        if (!this.isDemo) {
            this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_4__["UpdateNotificationsSettings"]({
                type: 'highupload',
                payload: {
                    channelsAll: status
                }
            }));
        }
    };
    HightrafficComponent.prototype.toggleClassifications = function (status) {
        if (!this.isDemo) {
            this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_4__["UpdateNotificationsSettings"]({
                type: 'highupload',
                payload: {
                    classificationAll: status
                }
            }));
        }
    };
    HightrafficComponent.prototype.save = function () {
        if (!this.isDemo) {
            this.store.dispatch(new _store_actions__WEBPACK_IMPORTED_MODULE_4__["UpdateNotificationsSettings"]({
                type: 'highupload',
                payload: tslib__WEBPACK_IMPORTED_MODULE_0__["__assign"]({}, this.highupload)
            }));
            this.open = !this.open;
        }
    };
    HightrafficComponent.prototype.selectCameras = function (cameras) {
        this.highupload.devicesList = cameras.map(function (c) {
            return { key: c };
        });
    };
    HightrafficComponent.prototype.selectChannels = function (channels) {
        this.highupload.channelsList = channels;
    };
    HightrafficComponent.prototype.ngOnDestroy = function () {
        this.highuploadSubscription.unsubscribe();
    };
    HightrafficComponent.ctorParameters = function () { return [
        { type: _ngrx_store__WEBPACK_IMPORTED_MODULE_2__["Store"] }
    ]; };
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])(),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", Object)
    ], HightrafficComponent.prototype, "isDemo", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])(),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", Object)
    ], HightrafficComponent.prototype, "cameras", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])(),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", Object)
    ], HightrafficComponent.prototype, "channels", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])(),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:type", Object)
    ], HightrafficComponent.prototype, "plan", void 0);
    HightrafficComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
            selector: 'Hightraffic',
            template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! raw-loader!./hightraffic.component.html */ "./node_modules/raw-loader/dist/cjs.js!./src/app/home/alerts/blocks/hightraffic/hightraffic.component.html")).default,
            styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! ./hightraffic.component.scss */ "./src/app/home/alerts/blocks/hightraffic/hightraffic.component.scss")).default]
        }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__metadata"]("design:paramtypes", [_ngrx_store__WEBPACK_IMPORTED_MODULE_2__["Store"]])
    ], HightrafficComponent);
    return HightrafficComponent;
}());



/***/ })

}]);
//# sourceMappingURL=alerts-alerts-module.js.map