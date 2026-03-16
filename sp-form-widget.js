//#region \0rolldown/runtime.js
var e = Object.create, t = Object.defineProperty, n = Object.getOwnPropertyDescriptor, r = Object.getOwnPropertyNames, i = Object.getPrototypeOf, a = Object.prototype.hasOwnProperty, o = (e, t) => () => (t || e((t = { exports: {} }).exports, t), t.exports), s = (e, i, o, s) => {
	if (i && typeof i == "object" || typeof i == "function") for (var c = r(i), l = 0, u = c.length, d; l < u; l++) d = c[l], !a.call(e, d) && d !== o && t(e, d, {
		get: ((e) => i[e]).bind(null, d),
		enumerable: !(s = n(i, d)) || s.enumerable
	});
	return e;
}, c = (n, r, a) => (a = n == null ? {} : e(i(n)), s(r || !n || !n.__esModule ? t(a, "default", {
	value: n,
	enumerable: !0
}) : a, n)), l = /* @__PURE__ */ o(((e) => {
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), i = Symbol.for("react.strict_mode"), a = Symbol.for("react.profiler"), o = Symbol.for("react.consumer"), s = Symbol.for("react.context"), c = Symbol.for("react.forward_ref"), l = Symbol.for("react.suspense"), u = Symbol.for("react.memo"), d = Symbol.for("react.lazy"), f = Symbol.for("react.activity"), p = Symbol.iterator;
	function m(e) {
		return typeof e != "object" || !e ? null : (e = p && e[p] || e["@@iterator"], typeof e == "function" ? e : null);
	}
	var h = {
		isMounted: function() {
			return !1;
		},
		enqueueForceUpdate: function() {},
		enqueueReplaceState: function() {},
		enqueueSetState: function() {}
	}, g = Object.assign, _ = {};
	function v(e, t, n) {
		this.props = e, this.context = t, this.refs = _, this.updater = n || h;
	}
	v.prototype.isReactComponent = {}, v.prototype.setState = function(e, t) {
		if (typeof e != "object" && typeof e != "function" && e != null) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
		this.updater.enqueueSetState(this, e, t, "setState");
	}, v.prototype.forceUpdate = function(e) {
		this.updater.enqueueForceUpdate(this, e, "forceUpdate");
	};
	function y() {}
	y.prototype = v.prototype;
	function b(e, t, n) {
		this.props = e, this.context = t, this.refs = _, this.updater = n || h;
	}
	var x = b.prototype = new y();
	x.constructor = b, g(x, v.prototype), x.isPureReactComponent = !0;
	var S = Array.isArray;
	function C() {}
	var w = {
		H: null,
		A: null,
		T: null,
		S: null
	}, ee = Object.prototype.hasOwnProperty;
	function te(e, n, r) {
		var i = r.ref;
		return {
			$$typeof: t,
			type: e,
			key: n,
			ref: i === void 0 ? null : i,
			props: r
		};
	}
	function ne(e, t) {
		return te(e.type, t, e.props);
	}
	function T(e) {
		return typeof e == "object" && !!e && e.$$typeof === t;
	}
	function re(e) {
		var t = {
			"=": "=0",
			":": "=2"
		};
		return "$" + e.replace(/[=:]/g, function(e) {
			return t[e];
		});
	}
	var ie = /\/+/g;
	function ae(e, t) {
		return typeof e == "object" && e && e.key != null ? re("" + e.key) : t.toString(36);
	}
	function oe(e) {
		switch (e.status) {
			case "fulfilled": return e.value;
			case "rejected": throw e.reason;
			default: switch (typeof e.status == "string" ? e.then(C, C) : (e.status = "pending", e.then(function(t) {
				e.status === "pending" && (e.status = "fulfilled", e.value = t);
			}, function(t) {
				e.status === "pending" && (e.status = "rejected", e.reason = t);
			})), e.status) {
				case "fulfilled": return e.value;
				case "rejected": throw e.reason;
			}
		}
		throw e;
	}
	function se(e, r, i, a, o) {
		var s = typeof e;
		(s === "undefined" || s === "boolean") && (e = null);
		var c = !1;
		if (e === null) c = !0;
		else switch (s) {
			case "bigint":
			case "string":
			case "number":
				c = !0;
				break;
			case "object": switch (e.$$typeof) {
				case t:
				case n:
					c = !0;
					break;
				case d: return c = e._init, se(c(e._payload), r, i, a, o);
			}
		}
		if (c) return o = o(e), c = a === "" ? "." + ae(e, 0) : a, S(o) ? (i = "", c != null && (i = c.replace(ie, "$&/") + "/"), se(o, r, i, "", function(e) {
			return e;
		})) : o != null && (T(o) && (o = ne(o, i + (o.key == null || e && e.key === o.key ? "" : ("" + o.key).replace(ie, "$&/") + "/") + c)), r.push(o)), 1;
		c = 0;
		var l = a === "" ? "." : a + ":";
		if (S(e)) for (var u = 0; u < e.length; u++) a = e[u], s = l + ae(a, u), c += se(a, r, i, s, o);
		else if (u = m(e), typeof u == "function") for (e = u.call(e), u = 0; !(a = e.next()).done;) a = a.value, s = l + ae(a, u++), c += se(a, r, i, s, o);
		else if (s === "object") {
			if (typeof e.then == "function") return se(oe(e), r, i, a, o);
			throw r = String(e), Error("Objects are not valid as a React child (found: " + (r === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : r) + "). If you meant to render a collection of children, use an array instead.");
		}
		return c;
	}
	function ce(e, t, n) {
		if (e == null) return e;
		var r = [], i = 0;
		return se(e, r, "", "", function(e) {
			return t.call(n, e, i++);
		}), r;
	}
	function le(e) {
		if (e._status === -1) {
			var t = e._result;
			t = t(), t.then(function(t) {
				(e._status === 0 || e._status === -1) && (e._status = 1, e._result = t);
			}, function(t) {
				(e._status === 0 || e._status === -1) && (e._status = 2, e._result = t);
			}), e._status === -1 && (e._status = 0, e._result = t);
		}
		if (e._status === 1) return e._result.default;
		throw e._result;
	}
	var E = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == "object" && typeof process.emit == "function") {
			process.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	}, D = {
		map: ce,
		forEach: function(e, t, n) {
			ce(e, function() {
				t.apply(this, arguments);
			}, n);
		},
		count: function(e) {
			var t = 0;
			return ce(e, function() {
				t++;
			}), t;
		},
		toArray: function(e) {
			return ce(e, function(e) {
				return e;
			}) || [];
		},
		only: function(e) {
			if (!T(e)) throw Error("React.Children.only expected to receive a single React element child.");
			return e;
		}
	};
	e.Activity = f, e.Children = D, e.Component = v, e.Fragment = r, e.Profiler = a, e.PureComponent = b, e.StrictMode = i, e.Suspense = l, e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = w, e.__COMPILER_RUNTIME = {
		__proto__: null,
		c: function(e) {
			return w.H.useMemoCache(e);
		}
	}, e.cache = function(e) {
		return function() {
			return e.apply(null, arguments);
		};
	}, e.cacheSignal = function() {
		return null;
	}, e.cloneElement = function(e, t, n) {
		if (e == null) throw Error("The argument must be a React element, but you passed " + e + ".");
		var r = g({}, e.props), i = e.key;
		if (t != null) for (a in t.key !== void 0 && (i = "" + t.key), t) !ee.call(t, a) || a === "key" || a === "__self" || a === "__source" || a === "ref" && t.ref === void 0 || (r[a] = t[a]);
		var a = arguments.length - 2;
		if (a === 1) r.children = n;
		else if (1 < a) {
			for (var o = Array(a), s = 0; s < a; s++) o[s] = arguments[s + 2];
			r.children = o;
		}
		return te(e.type, i, r);
	}, e.createContext = function(e) {
		return e = {
			$$typeof: s,
			_currentValue: e,
			_currentValue2: e,
			_threadCount: 0,
			Provider: null,
			Consumer: null
		}, e.Provider = e, e.Consumer = {
			$$typeof: o,
			_context: e
		}, e;
	}, e.createElement = function(e, t, n) {
		var r, i = {}, a = null;
		if (t != null) for (r in t.key !== void 0 && (a = "" + t.key), t) ee.call(t, r) && r !== "key" && r !== "__self" && r !== "__source" && (i[r] = t[r]);
		var o = arguments.length - 2;
		if (o === 1) i.children = n;
		else if (1 < o) {
			for (var s = Array(o), c = 0; c < o; c++) s[c] = arguments[c + 2];
			i.children = s;
		}
		if (e && e.defaultProps) for (r in o = e.defaultProps, o) i[r] === void 0 && (i[r] = o[r]);
		return te(e, a, i);
	}, e.createRef = function() {
		return { current: null };
	}, e.forwardRef = function(e) {
		return {
			$$typeof: c,
			render: e
		};
	}, e.isValidElement = T, e.lazy = function(e) {
		return {
			$$typeof: d,
			_payload: {
				_status: -1,
				_result: e
			},
			_init: le
		};
	}, e.memo = function(e, t) {
		return {
			$$typeof: u,
			type: e,
			compare: t === void 0 ? null : t
		};
	}, e.startTransition = function(e) {
		var t = w.T, n = {};
		w.T = n;
		try {
			var r = e(), i = w.S;
			i !== null && i(n, r), typeof r == "object" && r && typeof r.then == "function" && r.then(C, E);
		} catch (e) {
			E(e);
		} finally {
			t !== null && n.types !== null && (t.types = n.types), w.T = t;
		}
	}, e.unstable_useCacheRefresh = function() {
		return w.H.useCacheRefresh();
	}, e.use = function(e) {
		return w.H.use(e);
	}, e.useActionState = function(e, t, n) {
		return w.H.useActionState(e, t, n);
	}, e.useCallback = function(e, t) {
		return w.H.useCallback(e, t);
	}, e.useContext = function(e) {
		return w.H.useContext(e);
	}, e.useDebugValue = function() {}, e.useDeferredValue = function(e, t) {
		return w.H.useDeferredValue(e, t);
	}, e.useEffect = function(e, t) {
		return w.H.useEffect(e, t);
	}, e.useEffectEvent = function(e) {
		return w.H.useEffectEvent(e);
	}, e.useId = function() {
		return w.H.useId();
	}, e.useImperativeHandle = function(e, t, n) {
		return w.H.useImperativeHandle(e, t, n);
	}, e.useInsertionEffect = function(e, t) {
		return w.H.useInsertionEffect(e, t);
	}, e.useLayoutEffect = function(e, t) {
		return w.H.useLayoutEffect(e, t);
	}, e.useMemo = function(e, t) {
		return w.H.useMemo(e, t);
	}, e.useOptimistic = function(e, t) {
		return w.H.useOptimistic(e, t);
	}, e.useReducer = function(e, t, n) {
		return w.H.useReducer(e, t, n);
	}, e.useRef = function(e) {
		return w.H.useRef(e);
	}, e.useState = function(e) {
		return w.H.useState(e);
	}, e.useSyncExternalStore = function(e, t, n) {
		return w.H.useSyncExternalStore(e, t, n);
	}, e.useTransition = function() {
		return w.H.useTransition();
	}, e.version = "19.2.4";
})), u = /* @__PURE__ */ o(((e, t) => {
	t.exports = l();
})), d = /* @__PURE__ */ o(((e) => {
	function t(e, t) {
		var n = e.length;
		e.push(t);
		a: for (; 0 < n;) {
			var r = n - 1 >>> 1, a = e[r];
			if (0 < i(a, t)) e[r] = t, e[n] = a, n = r;
			else break a;
		}
	}
	function n(e) {
		return e.length === 0 ? null : e[0];
	}
	function r(e) {
		if (e.length === 0) return null;
		var t = e[0], n = e.pop();
		if (n !== t) {
			e[0] = n;
			a: for (var r = 0, a = e.length, o = a >>> 1; r < o;) {
				var s = 2 * (r + 1) - 1, c = e[s], l = s + 1, u = e[l];
				if (0 > i(c, n)) l < a && 0 > i(u, c) ? (e[r] = u, e[l] = n, r = l) : (e[r] = c, e[s] = n, r = s);
				else if (l < a && 0 > i(u, n)) e[r] = u, e[l] = n, r = l;
				else break a;
			}
		}
		return t;
	}
	function i(e, t) {
		var n = e.sortIndex - t.sortIndex;
		return n === 0 ? e.id - t.id : n;
	}
	if (e.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
		var a = performance;
		e.unstable_now = function() {
			return a.now();
		};
	} else {
		var o = Date, s = o.now();
		e.unstable_now = function() {
			return o.now() - s;
		};
	}
	var c = [], l = [], u = 1, d = null, f = 3, p = !1, m = !1, h = !1, g = !1, _ = typeof setTimeout == "function" ? setTimeout : null, v = typeof clearTimeout == "function" ? clearTimeout : null, y = typeof setImmediate < "u" ? setImmediate : null;
	function b(e) {
		for (var i = n(l); i !== null;) {
			if (i.callback === null) r(l);
			else if (i.startTime <= e) r(l), i.sortIndex = i.expirationTime, t(c, i);
			else break;
			i = n(l);
		}
	}
	function x(e) {
		if (h = !1, b(e), !m) if (n(c) !== null) m = !0, S || (S = !0, T());
		else {
			var t = n(l);
			t !== null && ae(x, t.startTime - e);
		}
	}
	var S = !1, C = -1, w = 5, ee = -1;
	function te() {
		return g ? !0 : !(e.unstable_now() - ee < w);
	}
	function ne() {
		if (g = !1, S) {
			var t = e.unstable_now();
			ee = t;
			var i = !0;
			try {
				a: {
					m = !1, h && (h = !1, v(C), C = -1), p = !0;
					var a = f;
					try {
						b: {
							for (b(t), d = n(c); d !== null && !(d.expirationTime > t && te());) {
								var o = d.callback;
								if (typeof o == "function") {
									d.callback = null, f = d.priorityLevel;
									var s = o(d.expirationTime <= t);
									if (t = e.unstable_now(), typeof s == "function") {
										d.callback = s, b(t), i = !0;
										break b;
									}
									d === n(c) && r(c), b(t);
								} else r(c);
								d = n(c);
							}
							if (d !== null) i = !0;
							else {
								var u = n(l);
								u !== null && ae(x, u.startTime - t), i = !1;
							}
						}
						break a;
					} finally {
						d = null, f = a, p = !1;
					}
					i = void 0;
				}
			} finally {
				i ? T() : S = !1;
			}
		}
	}
	var T;
	if (typeof y == "function") T = function() {
		y(ne);
	};
	else if (typeof MessageChannel < "u") {
		var re = new MessageChannel(), ie = re.port2;
		re.port1.onmessage = ne, T = function() {
			ie.postMessage(null);
		};
	} else T = function() {
		_(ne, 0);
	};
	function ae(t, n) {
		C = _(function() {
			t(e.unstable_now());
		}, n);
	}
	e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(e) {
		e.callback = null;
	}, e.unstable_forceFrameRate = function(e) {
		0 > e || 125 < e ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : w = 0 < e ? Math.floor(1e3 / e) : 5;
	}, e.unstable_getCurrentPriorityLevel = function() {
		return f;
	}, e.unstable_next = function(e) {
		switch (f) {
			case 1:
			case 2:
			case 3:
				var t = 3;
				break;
			default: t = f;
		}
		var n = f;
		f = t;
		try {
			return e();
		} finally {
			f = n;
		}
	}, e.unstable_requestPaint = function() {
		g = !0;
	}, e.unstable_runWithPriority = function(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 3:
			case 4:
			case 5: break;
			default: e = 3;
		}
		var n = f;
		f = e;
		try {
			return t();
		} finally {
			f = n;
		}
	}, e.unstable_scheduleCallback = function(r, i, a) {
		var o = e.unstable_now();
		switch (typeof a == "object" && a ? (a = a.delay, a = typeof a == "number" && 0 < a ? o + a : o) : a = o, r) {
			case 1:
				var s = -1;
				break;
			case 2:
				s = 250;
				break;
			case 5:
				s = 1073741823;
				break;
			case 4:
				s = 1e4;
				break;
			default: s = 5e3;
		}
		return s = a + s, r = {
			id: u++,
			callback: i,
			priorityLevel: r,
			startTime: a,
			expirationTime: s,
			sortIndex: -1
		}, a > o ? (r.sortIndex = a, t(l, r), n(c) === null && r === n(l) && (h ? (v(C), C = -1) : h = !0, ae(x, a - o))) : (r.sortIndex = s, t(c, r), m || p || (m = !0, S || (S = !0, T()))), r;
	}, e.unstable_shouldYield = te, e.unstable_wrapCallback = function(e) {
		var t = f;
		return function() {
			var n = f;
			f = t;
			try {
				return e.apply(this, arguments);
			} finally {
				f = n;
			}
		};
	};
})), f = /* @__PURE__ */ o(((e, t) => {
	t.exports = d();
})), p = /* @__PURE__ */ o(((e) => {
	var t = u();
	function n(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function r() {}
	var i = {
		d: {
			f: r,
			r: function() {
				throw Error(n(522));
			},
			D: r,
			C: r,
			L: r,
			m: r,
			X: r,
			S: r,
			M: r
		},
		p: 0,
		findDOMNode: null
	}, a = Symbol.for("react.portal");
	function o(e, t, n) {
		var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
		return {
			$$typeof: a,
			key: r == null ? null : "" + r,
			children: e,
			containerInfo: t,
			implementation: n
		};
	}
	var s = t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
	function c(e, t) {
		if (e === "font") return "";
		if (typeof t == "string") return t === "use-credentials" ? t : "";
	}
	e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = i, e.createPortal = function(e, t) {
		var r = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
		if (!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11) throw Error(n(299));
		return o(e, t, null, r);
	}, e.flushSync = function(e) {
		var t = s.T, n = i.p;
		try {
			if (s.T = null, i.p = 2, e) return e();
		} finally {
			s.T = t, i.p = n, i.d.f();
		}
	}, e.preconnect = function(e, t) {
		typeof e == "string" && (t ? (t = t.crossOrigin, t = typeof t == "string" ? t === "use-credentials" ? t : "" : void 0) : t = null, i.d.C(e, t));
	}, e.prefetchDNS = function(e) {
		typeof e == "string" && i.d.D(e);
	}, e.preinit = function(e, t) {
		if (typeof e == "string" && t && typeof t.as == "string") {
			var n = t.as, r = c(n, t.crossOrigin), a = typeof t.integrity == "string" ? t.integrity : void 0, o = typeof t.fetchPriority == "string" ? t.fetchPriority : void 0;
			n === "style" ? i.d.S(e, typeof t.precedence == "string" ? t.precedence : void 0, {
				crossOrigin: r,
				integrity: a,
				fetchPriority: o
			}) : n === "script" && i.d.X(e, {
				crossOrigin: r,
				integrity: a,
				fetchPriority: o,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0
			});
		}
	}, e.preinitModule = function(e, t) {
		if (typeof e == "string") if (typeof t == "object" && t) {
			if (t.as == null || t.as === "script") {
				var n = c(t.as, t.crossOrigin);
				i.d.M(e, {
					crossOrigin: n,
					integrity: typeof t.integrity == "string" ? t.integrity : void 0,
					nonce: typeof t.nonce == "string" ? t.nonce : void 0
				});
			}
		} else t ?? i.d.M(e);
	}, e.preload = function(e, t) {
		if (typeof e == "string" && typeof t == "object" && t && typeof t.as == "string") {
			var n = t.as, r = c(n, t.crossOrigin);
			i.d.L(e, n, {
				crossOrigin: r,
				integrity: typeof t.integrity == "string" ? t.integrity : void 0,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0,
				type: typeof t.type == "string" ? t.type : void 0,
				fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0,
				referrerPolicy: typeof t.referrerPolicy == "string" ? t.referrerPolicy : void 0,
				imageSrcSet: typeof t.imageSrcSet == "string" ? t.imageSrcSet : void 0,
				imageSizes: typeof t.imageSizes == "string" ? t.imageSizes : void 0,
				media: typeof t.media == "string" ? t.media : void 0
			});
		}
	}, e.preloadModule = function(e, t) {
		if (typeof e == "string") if (t) {
			var n = c(t.as, t.crossOrigin);
			i.d.m(e, {
				as: typeof t.as == "string" && t.as !== "script" ? t.as : void 0,
				crossOrigin: n,
				integrity: typeof t.integrity == "string" ? t.integrity : void 0
			});
		} else i.d.m(e);
	}, e.requestFormReset = function(e) {
		i.d.r(e);
	}, e.unstable_batchedUpdates = function(e, t) {
		return e(t);
	}, e.useFormState = function(e, t, n) {
		return s.H.useFormState(e, t, n);
	}, e.useFormStatus = function() {
		return s.H.useHostTransitionStatus();
	}, e.version = "19.2.4";
})), m = /* @__PURE__ */ o(((e, t) => {
	function n() {
		if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = p();
})), h = /* @__PURE__ */ o(((e) => {
	var t = f(), n = u(), r = m();
	function i(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function a(e) {
		return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
	}
	function o(e) {
		var t = e, n = e;
		if (e.alternate) for (; t.return;) t = t.return;
		else {
			e = t;
			do
				t = e, t.flags & 4098 && (n = t.return), e = t.return;
			while (e);
		}
		return t.tag === 3 ? n : null;
	}
	function s(e) {
		if (e.tag === 13) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
		}
		return null;
	}
	function c(e) {
		if (e.tag === 31) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
		}
		return null;
	}
	function l(e) {
		if (o(e) !== e) throw Error(i(188));
	}
	function d(e) {
		var t = e.alternate;
		if (!t) {
			if (t = o(e), t === null) throw Error(i(188));
			return t === e ? e : null;
		}
		for (var n = e, r = t;;) {
			var a = n.return;
			if (a === null) break;
			var s = a.alternate;
			if (s === null) {
				if (r = a.return, r !== null) {
					n = r;
					continue;
				}
				break;
			}
			if (a.child === s.child) {
				for (s = a.child; s;) {
					if (s === n) return l(a), e;
					if (s === r) return l(a), t;
					s = s.sibling;
				}
				throw Error(i(188));
			}
			if (n.return !== r.return) n = a, r = s;
			else {
				for (var c = !1, u = a.child; u;) {
					if (u === n) {
						c = !0, n = a, r = s;
						break;
					}
					if (u === r) {
						c = !0, r = a, n = s;
						break;
					}
					u = u.sibling;
				}
				if (!c) {
					for (u = s.child; u;) {
						if (u === n) {
							c = !0, n = s, r = a;
							break;
						}
						if (u === r) {
							c = !0, r = s, n = a;
							break;
						}
						u = u.sibling;
					}
					if (!c) throw Error(i(189));
				}
			}
			if (n.alternate !== r) throw Error(i(190));
		}
		if (n.tag !== 3) throw Error(i(188));
		return n.stateNode.current === n ? e : t;
	}
	function p(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e;
		for (e = e.child; e !== null;) {
			if (t = p(e), t !== null) return t;
			e = e.sibling;
		}
		return null;
	}
	var h = Object.assign, g = Symbol.for("react.element"), _ = Symbol.for("react.transitional.element"), v = Symbol.for("react.portal"), y = Symbol.for("react.fragment"), b = Symbol.for("react.strict_mode"), x = Symbol.for("react.profiler"), S = Symbol.for("react.consumer"), C = Symbol.for("react.context"), w = Symbol.for("react.forward_ref"), ee = Symbol.for("react.suspense"), te = Symbol.for("react.suspense_list"), ne = Symbol.for("react.memo"), T = Symbol.for("react.lazy"), re = Symbol.for("react.activity"), ie = Symbol.for("react.memo_cache_sentinel"), ae = Symbol.iterator;
	function oe(e) {
		return typeof e != "object" || !e ? null : (e = ae && e[ae] || e["@@iterator"], typeof e == "function" ? e : null);
	}
	var se = Symbol.for("react.client.reference");
	function ce(e) {
		if (e == null) return null;
		if (typeof e == "function") return e.$$typeof === se ? null : e.displayName || e.name || null;
		if (typeof e == "string") return e;
		switch (e) {
			case y: return "Fragment";
			case x: return "Profiler";
			case b: return "StrictMode";
			case ee: return "Suspense";
			case te: return "SuspenseList";
			case re: return "Activity";
		}
		if (typeof e == "object") switch (e.$$typeof) {
			case v: return "Portal";
			case C: return e.displayName || "Context";
			case S: return (e._context.displayName || "Context") + ".Consumer";
			case w:
				var t = e.render;
				return e = e.displayName, e ||= (e = t.displayName || t.name || "", e === "" ? "ForwardRef" : "ForwardRef(" + e + ")"), e;
			case ne: return t = e.displayName || null, t === null ? ce(e.type) || "Memo" : t;
			case T:
				t = e._payload, e = e._init;
				try {
					return ce(e(t));
				} catch {}
		}
		return null;
	}
	var le = Array.isArray, E = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, D = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ue = {
		pending: !1,
		data: null,
		method: null,
		action: null
	}, de = [], fe = -1;
	function pe(e) {
		return { current: e };
	}
	function me(e) {
		0 > fe || (e.current = de[fe], de[fe] = null, fe--);
	}
	function O(e, t) {
		fe++, de[fe] = e.current, e.current = t;
	}
	var he = pe(null), ge = pe(null), _e = pe(null), ve = pe(null);
	function ye(e, t) {
		switch (O(_e, t), O(ge, e), O(he, null), t.nodeType) {
			case 9:
			case 11:
				e = (e = t.documentElement) && (e = e.namespaceURI) ? Hd(e) : 0;
				break;
			default: if (e = t.tagName, t = t.namespaceURI) t = Hd(t), e = Ud(t, e);
			else switch (e) {
				case "svg":
					e = 1;
					break;
				case "math":
					e = 2;
					break;
				default: e = 0;
			}
		}
		me(he), O(he, e);
	}
	function be() {
		me(he), me(ge), me(_e);
	}
	function xe(e) {
		e.memoizedState !== null && O(ve, e);
		var t = he.current, n = Ud(t, e.type);
		t !== n && (O(ge, e), O(he, n));
	}
	function Se(e) {
		ge.current === e && (me(he), me(ge)), ve.current === e && (me(ve), $f._currentValue = ue);
	}
	var Ce, we;
	function Te(e) {
		if (Ce === void 0) try {
			throw Error();
		} catch (e) {
			var t = e.stack.trim().match(/\n( *(at )?)/);
			Ce = t && t[1] || "", we = -1 < e.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
		}
		return "\n" + Ce + e + we;
	}
	var Ee = !1;
	function De(e, t) {
		if (!e || Ee) return "";
		Ee = !0;
		var n = Error.prepareStackTrace;
		Error.prepareStackTrace = void 0;
		try {
			var r = { DetermineComponentFrameRoot: function() {
				try {
					if (t) {
						var n = function() {
							throw Error();
						};
						if (Object.defineProperty(n.prototype, "props", { set: function() {
							throw Error();
						} }), typeof Reflect == "object" && Reflect.construct) {
							try {
								Reflect.construct(n, []);
							} catch (e) {
								var r = e;
							}
							Reflect.construct(e, [], n);
						} else {
							try {
								n.call();
							} catch (e) {
								r = e;
							}
							e.call(n.prototype);
						}
					} else {
						try {
							throw Error();
						} catch (e) {
							r = e;
						}
						(n = e()) && typeof n.catch == "function" && n.catch(function() {});
					}
				} catch (e) {
					if (e && r && typeof e.stack == "string") return [e.stack, r.stack];
				}
				return [null, null];
			} };
			r.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
			var i = Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot, "name");
			i && i.configurable && Object.defineProperty(r.DetermineComponentFrameRoot, "name", { value: "DetermineComponentFrameRoot" });
			var a = r.DetermineComponentFrameRoot(), o = a[0], s = a[1];
			if (o && s) {
				var c = o.split("\n"), l = s.split("\n");
				for (i = r = 0; r < c.length && !c[r].includes("DetermineComponentFrameRoot");) r++;
				for (; i < l.length && !l[i].includes("DetermineComponentFrameRoot");) i++;
				if (r === c.length || i === l.length) for (r = c.length - 1, i = l.length - 1; 1 <= r && 0 <= i && c[r] !== l[i];) i--;
				for (; 1 <= r && 0 <= i; r--, i--) if (c[r] !== l[i]) {
					if (r !== 1 || i !== 1) do
						if (r--, i--, 0 > i || c[r] !== l[i]) {
							var u = "\n" + c[r].replace(" at new ", " at ");
							return e.displayName && u.includes("<anonymous>") && (u = u.replace("<anonymous>", e.displayName)), u;
						}
					while (1 <= r && 0 <= i);
					break;
				}
			}
		} finally {
			Ee = !1, Error.prepareStackTrace = n;
		}
		return (n = e ? e.displayName || e.name : "") ? Te(n) : "";
	}
	function Oe(e, t) {
		switch (e.tag) {
			case 26:
			case 27:
			case 5: return Te(e.type);
			case 16: return Te("Lazy");
			case 13: return e.child !== t && t !== null ? Te("Suspense Fallback") : Te("Suspense");
			case 19: return Te("SuspenseList");
			case 0:
			case 15: return De(e.type, !1);
			case 11: return De(e.type.render, !1);
			case 1: return De(e.type, !0);
			case 31: return Te("Activity");
			default: return "";
		}
	}
	function ke(e) {
		try {
			var t = "", n = null;
			do
				t += Oe(e, n), n = e, e = e.return;
			while (e);
			return t;
		} catch (e) {
			return "\nError generating stack: " + e.message + "\n" + e.stack;
		}
	}
	var Ae = Object.prototype.hasOwnProperty, je = t.unstable_scheduleCallback, Me = t.unstable_cancelCallback, Ne = t.unstable_shouldYield, Pe = t.unstable_requestPaint, Fe = t.unstable_now, Ie = t.unstable_getCurrentPriorityLevel, Le = t.unstable_ImmediatePriority, Re = t.unstable_UserBlockingPriority, ze = t.unstable_NormalPriority, Be = t.unstable_LowPriority, Ve = t.unstable_IdlePriority, He = t.log, Ue = t.unstable_setDisableYieldValue, We = null, Ge = null;
	function k(e) {
		if (typeof He == "function" && Ue(e), Ge && typeof Ge.setStrictMode == "function") try {
			Ge.setStrictMode(We, e);
		} catch {}
	}
	var Ke = Math.clz32 ? Math.clz32 : Ye, qe = Math.log, Je = Math.LN2;
	function Ye(e) {
		return e >>>= 0, e === 0 ? 32 : 31 - (qe(e) / Je | 0) | 0;
	}
	var Xe = 256, Ze = 262144, Qe = 4194304;
	function $e(e) {
		var t = e & 42;
		if (t !== 0) return t;
		switch (e & -e) {
			case 1: return 1;
			case 2: return 2;
			case 4: return 4;
			case 8: return 8;
			case 16: return 16;
			case 32: return 32;
			case 64: return 64;
			case 128: return 128;
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072: return e & 261888;
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return e & 3932160;
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432: return e & 62914560;
			case 67108864: return 67108864;
			case 134217728: return 134217728;
			case 268435456: return 268435456;
			case 536870912: return 536870912;
			case 1073741824: return 0;
			default: return e;
		}
	}
	function et(e, t, n) {
		var r = e.pendingLanes;
		if (r === 0) return 0;
		var i = 0, a = e.suspendedLanes, o = e.pingedLanes;
		e = e.warmLanes;
		var s = r & 134217727;
		return s === 0 ? (s = r & ~a, s === 0 ? o === 0 ? n || (n = r & ~e, n !== 0 && (i = $e(n))) : i = $e(o) : i = $e(s)) : (r = s & ~a, r === 0 ? (o &= s, o === 0 ? n || (n = s & ~e, n !== 0 && (i = $e(n))) : i = $e(o)) : i = $e(r)), i === 0 ? 0 : t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, n = t & -t, a >= n || a === 32 && n & 4194048) ? t : i;
	}
	function tt(e, t) {
		return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
	}
	function nt(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 4:
			case 8:
			case 64: return t + 250;
			case 16:
			case 32:
			case 128:
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072:
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return t + 5e3;
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432: return -1;
			case 67108864:
			case 134217728:
			case 268435456:
			case 536870912:
			case 1073741824: return -1;
			default: return -1;
		}
	}
	function rt() {
		var e = Qe;
		return Qe <<= 1, !(Qe & 62914560) && (Qe = 4194304), e;
	}
	function it(e) {
		for (var t = [], n = 0; 31 > n; n++) t.push(e);
		return t;
	}
	function at(e, t) {
		e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
	}
	function ot(e, t, n, r, i, a) {
		var o = e.pendingLanes;
		e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
		var s = e.entanglements, c = e.expirationTimes, l = e.hiddenUpdates;
		for (n = o & ~n; 0 < n;) {
			var u = 31 - Ke(n), d = 1 << u;
			s[u] = 0, c[u] = -1;
			var f = l[u];
			if (f !== null) for (l[u] = null, u = 0; u < f.length; u++) {
				var p = f[u];
				p !== null && (p.lane &= -536870913);
			}
			n &= ~d;
		}
		r !== 0 && st(e, r, 0), a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t));
	}
	function st(e, t, n) {
		e.pendingLanes |= t, e.suspendedLanes &= ~t;
		var r = 31 - Ke(t);
		e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 1073741824 | n & 261930;
	}
	function ct(e, t) {
		var n = e.entangledLanes |= t;
		for (e = e.entanglements; n;) {
			var r = 31 - Ke(n), i = 1 << r;
			i & t | e[r] & t && (e[r] |= t), n &= ~i;
		}
	}
	function lt(e, t) {
		var n = t & -t;
		return n = n & 42 ? 1 : ut(n), (n & (e.suspendedLanes | t)) === 0 ? n : 0;
	}
	function ut(e) {
		switch (e) {
			case 2:
				e = 1;
				break;
			case 8:
				e = 4;
				break;
			case 32:
				e = 16;
				break;
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072:
			case 262144:
			case 524288:
			case 1048576:
			case 2097152:
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432:
				e = 128;
				break;
			case 268435456:
				e = 134217728;
				break;
			default: e = 0;
		}
		return e;
	}
	function dt(e) {
		return e &= -e, 2 < e ? 8 < e ? e & 134217727 ? 32 : 268435456 : 8 : 2;
	}
	function ft() {
		var e = D.p;
		return e === 0 ? (e = window.event, e === void 0 ? 32 : hp(e.type)) : e;
	}
	function pt(e, t) {
		var n = D.p;
		try {
			return D.p = e, t();
		} finally {
			D.p = n;
		}
	}
	var mt = Math.random().toString(36).slice(2), ht = "__reactFiber$" + mt, gt = "__reactProps$" + mt, _t = "__reactContainer$" + mt, vt = "__reactEvents$" + mt, A = "__reactListeners$" + mt, yt = "__reactHandles$" + mt, bt = "__reactResources$" + mt, xt = "__reactMarker$" + mt;
	function St(e) {
		delete e[ht], delete e[gt], delete e[vt], delete e[A], delete e[yt];
	}
	function Ct(e) {
		var t = e[ht];
		if (t) return t;
		for (var n = e.parentNode; n;) {
			if (t = n[_t] || n[ht]) {
				if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = ff(e); e !== null;) {
					if (n = e[ht]) return n;
					e = ff(e);
				}
				return t;
			}
			e = n, n = e.parentNode;
		}
		return null;
	}
	function wt(e) {
		if (e = e[ht] || e[_t]) {
			var t = e.tag;
			if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) return e;
		}
		return null;
	}
	function Tt(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
		throw Error(i(33));
	}
	function Et(e) {
		var t = e[bt];
		return t ||= e[bt] = {
			hoistableStyles: /* @__PURE__ */ new Map(),
			hoistableScripts: /* @__PURE__ */ new Map()
		}, t;
	}
	function Dt(e) {
		e[xt] = !0;
	}
	var Ot = /* @__PURE__ */ new Set(), kt = {};
	function At(e, t) {
		jt(e, t), jt(e + "Capture", t);
	}
	function jt(e, t) {
		for (kt[e] = t, e = 0; e < t.length; e++) Ot.add(t[e]);
	}
	var Mt = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), Nt = {}, Pt = {};
	function Ft(e) {
		return Ae.call(Pt, e) ? !0 : Ae.call(Nt, e) ? !1 : Mt.test(e) ? Pt[e] = !0 : (Nt[e] = !0, !1);
	}
	function It(e, t, n) {
		if (Ft(t)) if (n === null) e.removeAttribute(t);
		else {
			switch (typeof n) {
				case "undefined":
				case "function":
				case "symbol":
					e.removeAttribute(t);
					return;
				case "boolean":
					var r = t.toLowerCase().slice(0, 5);
					if (r !== "data-" && r !== "aria-") {
						e.removeAttribute(t);
						return;
					}
			}
			e.setAttribute(t, "" + n);
		}
	}
	function Lt(e, t, n) {
		if (n === null) e.removeAttribute(t);
		else {
			switch (typeof n) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(t);
					return;
			}
			e.setAttribute(t, "" + n);
		}
	}
	function Rt(e, t, n, r) {
		if (r === null) e.removeAttribute(n);
		else {
			switch (typeof r) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(n);
					return;
			}
			e.setAttributeNS(t, n, "" + r);
		}
	}
	function zt(e) {
		switch (typeof e) {
			case "bigint":
			case "boolean":
			case "number":
			case "string":
			case "undefined": return e;
			case "object": return e;
			default: return "";
		}
	}
	function Bt(e) {
		var t = e.type;
		return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
	}
	function Vt(e, t, n) {
		var r = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
		if (!e.hasOwnProperty(t) && r !== void 0 && typeof r.get == "function" && typeof r.set == "function") {
			var i = r.get, a = r.set;
			return Object.defineProperty(e, t, {
				configurable: !0,
				get: function() {
					return i.call(this);
				},
				set: function(e) {
					n = "" + e, a.call(this, e);
				}
			}), Object.defineProperty(e, t, { enumerable: r.enumerable }), {
				getValue: function() {
					return n;
				},
				setValue: function(e) {
					n = "" + e;
				},
				stopTracking: function() {
					e._valueTracker = null, delete e[t];
				}
			};
		}
	}
	function Ht(e) {
		if (!e._valueTracker) {
			var t = Bt(e) ? "checked" : "value";
			e._valueTracker = Vt(e, t, "" + e[t]);
		}
	}
	function Ut(e) {
		if (!e) return !1;
		var t = e._valueTracker;
		if (!t) return !0;
		var n = t.getValue(), r = "";
		return e && (r = Bt(e) ? e.checked ? "true" : "false" : e.value), e = r, e === n ? !1 : (t.setValue(e), !0);
	}
	function Wt(e) {
		if (e ||= typeof document < "u" ? document : void 0, e === void 0) return null;
		try {
			return e.activeElement || e.body;
		} catch {
			return e.body;
		}
	}
	var Gt = /[\n"\\]/g;
	function Kt(e) {
		return e.replace(Gt, function(e) {
			return "\\" + e.charCodeAt(0).toString(16) + " ";
		});
	}
	function qt(e, t, n, r, i, a, o, s) {
		e.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? e.type = o : e.removeAttribute("type"), t == null ? o !== "submit" && o !== "reset" || e.removeAttribute("value") : o === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + zt(t)) : e.value !== "" + zt(t) && (e.value = "" + zt(t)), t == null ? n == null ? r != null && e.removeAttribute("value") : Yt(e, o, zt(n)) : Yt(e, o, zt(t)), i == null && a != null && (e.defaultChecked = !!a), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.name = "" + zt(s) : e.removeAttribute("name");
	}
	function Jt(e, t, n, r, i, a, o, s) {
		if (a != null && typeof a != "function" && typeof a != "symbol" && typeof a != "boolean" && (e.type = a), t != null || n != null) {
			if (!(a !== "submit" && a !== "reset" || t != null)) {
				Ht(e);
				return;
			}
			n = n == null ? "" : "" + zt(n), t = t == null ? n : "" + zt(t), s || t === e.value || (e.value = t), e.defaultValue = t;
		}
		r ??= i, r = typeof r != "function" && typeof r != "symbol" && !!r, e.checked = s ? e.checked : !!r, e.defaultChecked = !!r, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.name = o), Ht(e);
	}
	function Yt(e, t, n) {
		t === "number" && Wt(e.ownerDocument) === e || e.defaultValue === "" + n || (e.defaultValue = "" + n);
	}
	function Xt(e, t, n, r) {
		if (e = e.options, t) {
			t = {};
			for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
			for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
		} else {
			for (n = "" + zt(n), t = null, i = 0; i < e.length; i++) {
				if (e[i].value === n) {
					e[i].selected = !0, r && (e[i].defaultSelected = !0);
					return;
				}
				t !== null || e[i].disabled || (t = e[i]);
			}
			t !== null && (t.selected = !0);
		}
	}
	function Zt(e, t, n) {
		if (t != null && (t = "" + zt(t), t !== e.value && (e.value = t), n == null)) {
			e.defaultValue !== t && (e.defaultValue = t);
			return;
		}
		e.defaultValue = n == null ? "" : "" + zt(n);
	}
	function Qt(e, t, n, r) {
		if (t == null) {
			if (r != null) {
				if (n != null) throw Error(i(92));
				if (le(r)) {
					if (1 < r.length) throw Error(i(93));
					r = r[0];
				}
				n = r;
			}
			n ??= "", t = n;
		}
		n = zt(t), e.defaultValue = n, r = e.textContent, r === n && r !== "" && r !== null && (e.value = r), Ht(e);
	}
	function $t(e, t) {
		if (t) {
			var n = e.firstChild;
			if (n && n === e.lastChild && n.nodeType === 3) {
				n.nodeValue = t;
				return;
			}
		}
		e.textContent = t;
	}
	var en = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
	function tn(e, t, n) {
		var r = t.indexOf("--") === 0;
		n == null || typeof n == "boolean" || n === "" ? r ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : r ? e.setProperty(t, n) : typeof n != "number" || n === 0 || en.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
	}
	function nn(e, t, n) {
		if (t != null && typeof t != "object") throw Error(i(62));
		if (e = e.style, n != null) {
			for (var r in n) !n.hasOwnProperty(r) || t != null && t.hasOwnProperty(r) || (r.indexOf("--") === 0 ? e.setProperty(r, "") : r === "float" ? e.cssFloat = "" : e[r] = "");
			for (var a in t) r = t[a], t.hasOwnProperty(a) && n[a] !== r && tn(e, a, r);
		} else for (var o in t) t.hasOwnProperty(o) && tn(e, o, t[o]);
	}
	function rn(e) {
		if (e.indexOf("-") === -1) return !1;
		switch (e) {
			case "annotation-xml":
			case "color-profile":
			case "font-face":
			case "font-face-src":
			case "font-face-uri":
			case "font-face-format":
			case "font-face-name":
			case "missing-glyph": return !1;
			default: return !0;
		}
	}
	var an = new Map([
		["acceptCharset", "accept-charset"],
		["htmlFor", "for"],
		["httpEquiv", "http-equiv"],
		["crossOrigin", "crossorigin"],
		["accentHeight", "accent-height"],
		["alignmentBaseline", "alignment-baseline"],
		["arabicForm", "arabic-form"],
		["baselineShift", "baseline-shift"],
		["capHeight", "cap-height"],
		["clipPath", "clip-path"],
		["clipRule", "clip-rule"],
		["colorInterpolation", "color-interpolation"],
		["colorInterpolationFilters", "color-interpolation-filters"],
		["colorProfile", "color-profile"],
		["colorRendering", "color-rendering"],
		["dominantBaseline", "dominant-baseline"],
		["enableBackground", "enable-background"],
		["fillOpacity", "fill-opacity"],
		["fillRule", "fill-rule"],
		["floodColor", "flood-color"],
		["floodOpacity", "flood-opacity"],
		["fontFamily", "font-family"],
		["fontSize", "font-size"],
		["fontSizeAdjust", "font-size-adjust"],
		["fontStretch", "font-stretch"],
		["fontStyle", "font-style"],
		["fontVariant", "font-variant"],
		["fontWeight", "font-weight"],
		["glyphName", "glyph-name"],
		["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
		["glyphOrientationVertical", "glyph-orientation-vertical"],
		["horizAdvX", "horiz-adv-x"],
		["horizOriginX", "horiz-origin-x"],
		["imageRendering", "image-rendering"],
		["letterSpacing", "letter-spacing"],
		["lightingColor", "lighting-color"],
		["markerEnd", "marker-end"],
		["markerMid", "marker-mid"],
		["markerStart", "marker-start"],
		["overlinePosition", "overline-position"],
		["overlineThickness", "overline-thickness"],
		["paintOrder", "paint-order"],
		["panose-1", "panose-1"],
		["pointerEvents", "pointer-events"],
		["renderingIntent", "rendering-intent"],
		["shapeRendering", "shape-rendering"],
		["stopColor", "stop-color"],
		["stopOpacity", "stop-opacity"],
		["strikethroughPosition", "strikethrough-position"],
		["strikethroughThickness", "strikethrough-thickness"],
		["strokeDasharray", "stroke-dasharray"],
		["strokeDashoffset", "stroke-dashoffset"],
		["strokeLinecap", "stroke-linecap"],
		["strokeLinejoin", "stroke-linejoin"],
		["strokeMiterlimit", "stroke-miterlimit"],
		["strokeOpacity", "stroke-opacity"],
		["strokeWidth", "stroke-width"],
		["textAnchor", "text-anchor"],
		["textDecoration", "text-decoration"],
		["textRendering", "text-rendering"],
		["transformOrigin", "transform-origin"],
		["underlinePosition", "underline-position"],
		["underlineThickness", "underline-thickness"],
		["unicodeBidi", "unicode-bidi"],
		["unicodeRange", "unicode-range"],
		["unitsPerEm", "units-per-em"],
		["vAlphabetic", "v-alphabetic"],
		["vHanging", "v-hanging"],
		["vIdeographic", "v-ideographic"],
		["vMathematical", "v-mathematical"],
		["vectorEffect", "vector-effect"],
		["vertAdvY", "vert-adv-y"],
		["vertOriginX", "vert-origin-x"],
		["vertOriginY", "vert-origin-y"],
		["wordSpacing", "word-spacing"],
		["writingMode", "writing-mode"],
		["xmlnsXlink", "xmlns:xlink"],
		["xHeight", "x-height"]
	]), on = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
	function sn(e) {
		return on.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
	}
	function cn() {}
	var ln = null;
	function un(e) {
		return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
	}
	var dn = null, fn = null;
	function pn(e) {
		var t = wt(e);
		if (t && (e = t.stateNode)) {
			var n = e[gt] || null;
			a: switch (e = t.stateNode, t.type) {
				case "input":
					if (qt(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name), t = n.name, n.type === "radio" && t != null) {
						for (n = e; n.parentNode;) n = n.parentNode;
						for (n = n.querySelectorAll("input[name=\"" + Kt("" + t) + "\"][type=\"radio\"]"), t = 0; t < n.length; t++) {
							var r = n[t];
							if (r !== e && r.form === e.form) {
								var a = r[gt] || null;
								if (!a) throw Error(i(90));
								qt(r, a.value, a.defaultValue, a.defaultValue, a.checked, a.defaultChecked, a.type, a.name);
							}
						}
						for (t = 0; t < n.length; t++) r = n[t], r.form === e.form && Ut(r);
					}
					break a;
				case "textarea":
					Zt(e, n.value, n.defaultValue);
					break a;
				case "select": t = n.value, t != null && Xt(e, !!n.multiple, t, !1);
			}
		}
	}
	var mn = !1;
	function hn(e, t, n) {
		if (mn) return e(t, n);
		mn = !0;
		try {
			return e(t);
		} finally {
			if (mn = !1, (dn !== null || fn !== null) && (xu(), dn && (t = dn, e = fn, fn = dn = null, pn(t), e))) for (t = 0; t < e.length; t++) pn(e[t]);
		}
	}
	function gn(e, t) {
		var n = e.stateNode;
		if (n === null) return null;
		var r = n[gt] || null;
		if (r === null) return null;
		n = r[t];
		a: switch (t) {
			case "onClick":
			case "onClickCapture":
			case "onDoubleClick":
			case "onDoubleClickCapture":
			case "onMouseDown":
			case "onMouseDownCapture":
			case "onMouseMove":
			case "onMouseMoveCapture":
			case "onMouseUp":
			case "onMouseUpCapture":
			case "onMouseEnter":
				(r = !r.disabled) || (e = e.type, r = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !r;
				break a;
			default: e = !1;
		}
		if (e) return null;
		if (n && typeof n != "function") throw Error(i(231, t, typeof n));
		return n;
	}
	var _n = !(typeof window > "u" || window.document === void 0 || window.document.createElement === void 0), vn = !1;
	if (_n) try {
		var yn = {};
		Object.defineProperty(yn, "passive", { get: function() {
			vn = !0;
		} }), window.addEventListener("test", yn, yn), window.removeEventListener("test", yn, yn);
	} catch {
		vn = !1;
	}
	var bn = null, xn = null, Sn = null;
	function Cn() {
		if (Sn) return Sn;
		var e, t = xn, n = t.length, r, i = "value" in bn ? bn.value : bn.textContent, a = i.length;
		for (e = 0; e < n && t[e] === i[e]; e++);
		var o = n - e;
		for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
		return Sn = i.slice(e, 1 < r ? 1 - r : void 0);
	}
	function wn(e) {
		var t = e.keyCode;
		return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
	}
	function Tn() {
		return !0;
	}
	function En() {
		return !1;
	}
	function Dn(e) {
		function t(t, n, r, i, a) {
			for (var o in this._reactName = t, this._targetInst = r, this.type = n, this.nativeEvent = i, this.target = a, this.currentTarget = null, e) e.hasOwnProperty(o) && (t = e[o], this[o] = t ? t(i) : i[o]);
			return this.isDefaultPrevented = (i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented) ? Tn : En, this.isPropagationStopped = En, this;
		}
		return h(t.prototype, {
			preventDefault: function() {
				this.defaultPrevented = !0;
				var e = this.nativeEvent;
				e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = Tn);
			},
			stopPropagation: function() {
				var e = this.nativeEvent;
				e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = Tn);
			},
			persist: function() {},
			isPersistent: Tn
		}), t;
	}
	var On = {
		eventPhase: 0,
		bubbles: 0,
		cancelable: 0,
		timeStamp: function(e) {
			return e.timeStamp || Date.now();
		},
		defaultPrevented: 0,
		isTrusted: 0
	}, kn = Dn(On), An = h({}, On, {
		view: 0,
		detail: 0
	}), jn = Dn(An), Mn, Nn, Pn, Fn = h({}, An, {
		screenX: 0,
		screenY: 0,
		clientX: 0,
		clientY: 0,
		pageX: 0,
		pageY: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		getModifierState: Kn,
		button: 0,
		buttons: 0,
		relatedTarget: function(e) {
			return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
		},
		movementX: function(e) {
			return "movementX" in e ? e.movementX : (e !== Pn && (Pn && e.type === "mousemove" ? (Mn = e.screenX - Pn.screenX, Nn = e.screenY - Pn.screenY) : Nn = Mn = 0, Pn = e), Mn);
		},
		movementY: function(e) {
			return "movementY" in e ? e.movementY : Nn;
		}
	}), In = Dn(Fn), Ln = Dn(h({}, Fn, { dataTransfer: 0 })), Rn = Dn(h({}, An, { relatedTarget: 0 })), zn = Dn(h({}, On, {
		animationName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), Bn = Dn(h({}, On, { clipboardData: function(e) {
		return "clipboardData" in e ? e.clipboardData : window.clipboardData;
	} })), Vn = Dn(h({}, On, { data: 0 })), Hn = {
		Esc: "Escape",
		Spacebar: " ",
		Left: "ArrowLeft",
		Up: "ArrowUp",
		Right: "ArrowRight",
		Down: "ArrowDown",
		Del: "Delete",
		Win: "OS",
		Menu: "ContextMenu",
		Apps: "ContextMenu",
		Scroll: "ScrollLock",
		MozPrintableKey: "Unidentified"
	}, Un = {
		8: "Backspace",
		9: "Tab",
		12: "Clear",
		13: "Enter",
		16: "Shift",
		17: "Control",
		18: "Alt",
		19: "Pause",
		20: "CapsLock",
		27: "Escape",
		32: " ",
		33: "PageUp",
		34: "PageDown",
		35: "End",
		36: "Home",
		37: "ArrowLeft",
		38: "ArrowUp",
		39: "ArrowRight",
		40: "ArrowDown",
		45: "Insert",
		46: "Delete",
		112: "F1",
		113: "F2",
		114: "F3",
		115: "F4",
		116: "F5",
		117: "F6",
		118: "F7",
		119: "F8",
		120: "F9",
		121: "F10",
		122: "F11",
		123: "F12",
		144: "NumLock",
		145: "ScrollLock",
		224: "Meta"
	}, Wn = {
		Alt: "altKey",
		Control: "ctrlKey",
		Meta: "metaKey",
		Shift: "shiftKey"
	};
	function Gn(e) {
		var t = this.nativeEvent;
		return t.getModifierState ? t.getModifierState(e) : (e = Wn[e]) ? !!t[e] : !1;
	}
	function Kn() {
		return Gn;
	}
	var qn = Dn(h({}, An, {
		key: function(e) {
			if (e.key) {
				var t = Hn[e.key] || e.key;
				if (t !== "Unidentified") return t;
			}
			return e.type === "keypress" ? (e = wn(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Un[e.keyCode] || "Unidentified" : "";
		},
		code: 0,
		location: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		repeat: 0,
		locale: 0,
		getModifierState: Kn,
		charCode: function(e) {
			return e.type === "keypress" ? wn(e) : 0;
		},
		keyCode: function(e) {
			return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		},
		which: function(e) {
			return e.type === "keypress" ? wn(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		}
	})), Jn = Dn(h({}, Fn, {
		pointerId: 0,
		width: 0,
		height: 0,
		pressure: 0,
		tangentialPressure: 0,
		tiltX: 0,
		tiltY: 0,
		twist: 0,
		pointerType: 0,
		isPrimary: 0
	})), Yn = Dn(h({}, An, {
		touches: 0,
		targetTouches: 0,
		changedTouches: 0,
		altKey: 0,
		metaKey: 0,
		ctrlKey: 0,
		shiftKey: 0,
		getModifierState: Kn
	})), Xn = Dn(h({}, On, {
		propertyName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), Zn = Dn(h({}, Fn, {
		deltaX: function(e) {
			return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
		},
		deltaY: function(e) {
			return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
		},
		deltaZ: 0,
		deltaMode: 0
	})), Qn = Dn(h({}, On, {
		newState: 0,
		oldState: 0
	})), $n = [
		9,
		13,
		27,
		32
	], er = _n && "CompositionEvent" in window, tr = null;
	_n && "documentMode" in document && (tr = document.documentMode);
	var nr = _n && "TextEvent" in window && !tr, rr = _n && (!er || tr && 8 < tr && 11 >= tr), ir = " ", ar = !1;
	function or(e, t) {
		switch (e) {
			case "keyup": return $n.indexOf(t.keyCode) !== -1;
			case "keydown": return t.keyCode !== 229;
			case "keypress":
			case "mousedown":
			case "focusout": return !0;
			default: return !1;
		}
	}
	function sr(e) {
		return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
	}
	var cr = !1;
	function lr(e, t) {
		switch (e) {
			case "compositionend": return sr(t);
			case "keypress": return t.which === 32 ? (ar = !0, ir) : null;
			case "textInput": return e = t.data, e === ir && ar ? null : e;
			default: return null;
		}
	}
	function ur(e, t) {
		if (cr) return e === "compositionend" || !er && or(e, t) ? (e = Cn(), Sn = xn = bn = null, cr = !1, e) : null;
		switch (e) {
			case "paste": return null;
			case "keypress":
				if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
					if (t.char && 1 < t.char.length) return t.char;
					if (t.which) return String.fromCharCode(t.which);
				}
				return null;
			case "compositionend": return rr && t.locale !== "ko" ? null : t.data;
			default: return null;
		}
	}
	var dr = {
		color: !0,
		date: !0,
		datetime: !0,
		"datetime-local": !0,
		email: !0,
		month: !0,
		number: !0,
		password: !0,
		range: !0,
		search: !0,
		tel: !0,
		text: !0,
		time: !0,
		url: !0,
		week: !0
	};
	function fr(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t === "input" ? !!dr[e.type] : t === "textarea";
	}
	function pr(e, t, n, r) {
		dn ? fn ? fn.push(r) : fn = [r] : dn = r, t = Dd(t, "onChange"), 0 < t.length && (n = new kn("onChange", "change", null, n, r), e.push({
			event: n,
			listeners: t
		}));
	}
	var mr = null, hr = null;
	function gr(e) {
		bd(e, 0);
	}
	function _r(e) {
		if (Ut(Tt(e))) return e;
	}
	function vr(e, t) {
		if (e === "change") return t;
	}
	var yr = !1;
	if (_n) {
		var br;
		if (_n) {
			var xr = "oninput" in document;
			if (!xr) {
				var Sr = document.createElement("div");
				Sr.setAttribute("oninput", "return;"), xr = typeof Sr.oninput == "function";
			}
			br = xr;
		} else br = !1;
		yr = br && (!document.documentMode || 9 < document.documentMode);
	}
	function Cr() {
		mr && (mr.detachEvent("onpropertychange", wr), hr = mr = null);
	}
	function wr(e) {
		if (e.propertyName === "value" && _r(hr)) {
			var t = [];
			pr(t, hr, e, un(e)), hn(gr, t);
		}
	}
	function Tr(e, t, n) {
		e === "focusin" ? (Cr(), mr = t, hr = n, mr.attachEvent("onpropertychange", wr)) : e === "focusout" && Cr();
	}
	function Er(e) {
		if (e === "selectionchange" || e === "keyup" || e === "keydown") return _r(hr);
	}
	function Dr(e, t) {
		if (e === "click") return _r(t);
	}
	function Or(e, t) {
		if (e === "input" || e === "change") return _r(t);
	}
	function kr(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var j = typeof Object.is == "function" ? Object.is : kr;
	function Ar(e, t) {
		if (j(e, t)) return !0;
		if (typeof e != "object" || !e || typeof t != "object" || !t) return !1;
		var n = Object.keys(e), r = Object.keys(t);
		if (n.length !== r.length) return !1;
		for (r = 0; r < n.length; r++) {
			var i = n[r];
			if (!Ae.call(t, i) || !j(e[i], t[i])) return !1;
		}
		return !0;
	}
	function jr(e) {
		for (; e && e.firstChild;) e = e.firstChild;
		return e;
	}
	function Mr(e, t) {
		var n = jr(e);
		e = 0;
		for (var r; n;) {
			if (n.nodeType === 3) {
				if (r = e + n.textContent.length, e <= t && r >= t) return {
					node: n,
					offset: t - e
				};
				e = r;
			}
			a: {
				for (; n;) {
					if (n.nextSibling) {
						n = n.nextSibling;
						break a;
					}
					n = n.parentNode;
				}
				n = void 0;
			}
			n = jr(n);
		}
	}
	function Nr(e, t) {
		return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Nr(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
	}
	function Pr(e) {
		e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
		for (var t = Wt(e.document); t instanceof e.HTMLIFrameElement;) {
			try {
				var n = typeof t.contentWindow.location.href == "string";
			} catch {
				n = !1;
			}
			if (n) e = t.contentWindow;
			else break;
			t = Wt(e.document);
		}
		return t;
	}
	function Fr(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
	}
	var Ir = _n && "documentMode" in document && 11 >= document.documentMode, Lr = null, M = null, Rr = null, zr = !1;
	function Br(e, t, n) {
		var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
		zr || Lr == null || Lr !== Wt(r) || (r = Lr, "selectionStart" in r && Fr(r) ? r = {
			start: r.selectionStart,
			end: r.selectionEnd
		} : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
			anchorNode: r.anchorNode,
			anchorOffset: r.anchorOffset,
			focusNode: r.focusNode,
			focusOffset: r.focusOffset
		}), Rr && Ar(Rr, r) || (Rr = r, r = Dd(M, "onSelect"), 0 < r.length && (t = new kn("onSelect", "select", null, t, n), e.push({
			event: t,
			listeners: r
		}), t.target = Lr)));
	}
	function Vr(e, t) {
		var n = {};
		return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
	}
	var Hr = {
		animationend: Vr("Animation", "AnimationEnd"),
		animationiteration: Vr("Animation", "AnimationIteration"),
		animationstart: Vr("Animation", "AnimationStart"),
		transitionrun: Vr("Transition", "TransitionRun"),
		transitionstart: Vr("Transition", "TransitionStart"),
		transitioncancel: Vr("Transition", "TransitionCancel"),
		transitionend: Vr("Transition", "TransitionEnd")
	}, Ur = {}, Wr = {};
	_n && (Wr = document.createElement("div").style, "AnimationEvent" in window || (delete Hr.animationend.animation, delete Hr.animationiteration.animation, delete Hr.animationstart.animation), "TransitionEvent" in window || delete Hr.transitionend.transition);
	function N(e) {
		if (Ur[e]) return Ur[e];
		if (!Hr[e]) return e;
		var t = Hr[e], n;
		for (n in t) if (t.hasOwnProperty(n) && n in Wr) return Ur[e] = t[n];
		return e;
	}
	var Gr = N("animationend"), Kr = N("animationiteration"), qr = N("animationstart"), Jr = N("transitionrun"), Yr = N("transitionstart"), P = N("transitioncancel"), Xr = N("transitionend"), Zr = /* @__PURE__ */ new Map(), Qr = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
	Qr.push("scrollEnd");
	function $r(e, t) {
		Zr.set(e, t), At(t, [e]);
	}
	var ei = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == "object" && typeof process.emit == "function") {
			process.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	}, ti = [], ni = 0, ri = 0;
	function ii() {
		for (var e = ni, t = ri = ni = 0; t < e;) {
			var n = ti[t];
			ti[t++] = null;
			var r = ti[t];
			ti[t++] = null;
			var i = ti[t];
			ti[t++] = null;
			var a = ti[t];
			if (ti[t++] = null, r !== null && i !== null) {
				var o = r.pending;
				o === null ? i.next = i : (i.next = o.next, o.next = i), r.pending = i;
			}
			a !== 0 && ci(n, i, a);
		}
	}
	function ai(e, t, n, r) {
		ti[ni++] = e, ti[ni++] = t, ti[ni++] = n, ti[ni++] = r, ri |= r, e.lanes |= r, e = e.alternate, e !== null && (e.lanes |= r);
	}
	function oi(e, t, n, r) {
		return ai(e, t, n, r), li(e);
	}
	function si(e, t) {
		return ai(e, null, null, t), li(e);
	}
	function ci(e, t, n) {
		e.lanes |= n;
		var r = e.alternate;
		r !== null && (r.lanes |= n);
		for (var i = !1, a = e.return; a !== null;) a.childLanes |= n, r = a.alternate, r !== null && (r.childLanes |= n), a.tag === 22 && (e = a.stateNode, e === null || e._visibility & 1 || (i = !0)), e = a, a = a.return;
		return e.tag === 3 ? (a = e.stateNode, i && t !== null && (i = 31 - Ke(n), e = a.hiddenUpdates, r = e[i], r === null ? e[i] = [t] : r.push(t), t.lane = n | 536870912), a) : null;
	}
	function li(e) {
		if (50 < fu) throw fu = 0, pu = null, Error(i(185));
		for (var t = e.return; t !== null;) e = t, t = e.return;
		return e.tag === 3 ? e.stateNode : null;
	}
	var ui = {};
	function di(e, t, n, r) {
		this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
	}
	function fi(e, t, n, r) {
		return new di(e, t, n, r);
	}
	function pi(e) {
		return e = e.prototype, !(!e || !e.isReactComponent);
	}
	function mi(e, t) {
		var n = e.alternate;
		return n === null ? (n = fi(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 65011712, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
	}
	function hi(e, t) {
		e.flags &= 65011714;
		var n = e.alternate;
		return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}), e;
	}
	function gi(e, t, n, r, a, o) {
		var s = 0;
		if (r = e, typeof e == "function") pi(e) && (s = 1);
		else if (typeof e == "string") s = Wf(e, n, he.current) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
		else a: switch (e) {
			case re: return e = fi(31, n, t, a), e.elementType = re, e.lanes = o, e;
			case y: return _i(n.children, a, o, t);
			case b:
				s = 8, a |= 24;
				break;
			case x: return e = fi(12, n, t, a | 2), e.elementType = x, e.lanes = o, e;
			case ee: return e = fi(13, n, t, a), e.elementType = ee, e.lanes = o, e;
			case te: return e = fi(19, n, t, a), e.elementType = te, e.lanes = o, e;
			default:
				if (typeof e == "object" && e) switch (e.$$typeof) {
					case C:
						s = 10;
						break a;
					case S:
						s = 9;
						break a;
					case w:
						s = 11;
						break a;
					case ne:
						s = 14;
						break a;
					case T:
						s = 16, r = null;
						break a;
				}
				s = 29, n = Error(i(130, e === null ? "null" : typeof e, "")), r = null;
		}
		return t = fi(s, n, t, a), t.elementType = e, t.type = r, t.lanes = o, t;
	}
	function _i(e, t, n, r) {
		return e = fi(7, e, r, t), e.lanes = n, e;
	}
	function vi(e, t, n) {
		return e = fi(6, e, null, t), e.lanes = n, e;
	}
	function yi(e) {
		var t = fi(18, null, null, 0);
		return t.stateNode = e, t;
	}
	function bi(e, t, n) {
		return t = fi(4, e.children === null ? [] : e.children, e.key, t), t.lanes = n, t.stateNode = {
			containerInfo: e.containerInfo,
			pendingChildren: null,
			implementation: e.implementation
		}, t;
	}
	var xi = /* @__PURE__ */ new WeakMap();
	function Si(e, t) {
		if (typeof e == "object" && e) {
			var n = xi.get(e);
			return n === void 0 ? (t = {
				value: e,
				source: t,
				stack: ke(t)
			}, xi.set(e, t), t) : n;
		}
		return {
			value: e,
			source: t,
			stack: ke(t)
		};
	}
	var Ci = [], wi = 0, Ti = null, Ei = 0, Di = [], Oi = 0, ki = null, Ai = 1, ji = "";
	function Mi(e, t) {
		Ci[wi++] = Ei, Ci[wi++] = Ti, Ti = e, Ei = t;
	}
	function Ni(e, t, n) {
		Di[Oi++] = Ai, Di[Oi++] = ji, Di[Oi++] = ki, ki = e;
		var r = Ai;
		e = ji;
		var i = 32 - Ke(r) - 1;
		r &= ~(1 << i), n += 1;
		var a = 32 - Ke(t) + i;
		if (30 < a) {
			var o = i - i % 5;
			a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, Ai = 1 << 32 - Ke(t) + i | n << i | r, ji = a + e;
		} else Ai = 1 << a | n << i | r, ji = e;
	}
	function Pi(e) {
		e.return !== null && (Mi(e, 1), Ni(e, 1, 0));
	}
	function Fi(e) {
		for (; e === Ti;) Ti = Ci[--wi], Ci[wi] = null, Ei = Ci[--wi], Ci[wi] = null;
		for (; e === ki;) ki = Di[--Oi], Di[Oi] = null, ji = Di[--Oi], Di[Oi] = null, Ai = Di[--Oi], Di[Oi] = null;
	}
	function Ii(e, t) {
		Di[Oi++] = Ai, Di[Oi++] = ji, Di[Oi++] = ki, Ai = t.id, ji = t.overflow, ki = e;
	}
	var F = null, I = null, L = !1, Li = null, Ri = !1, zi = Error(i(519));
	function Bi(e) {
		throw Ki(Si(Error(i(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", "")), e)), zi;
	}
	function Vi(e) {
		var t = e.stateNode, n = e.type, r = e.memoizedProps;
		switch (t[ht] = e, t[gt] = r, n) {
			case "dialog":
				Z("cancel", t), Z("close", t);
				break;
			case "iframe":
			case "object":
			case "embed":
				Z("load", t);
				break;
			case "video":
			case "audio":
				for (n = 0; n < vd.length; n++) Z(vd[n], t);
				break;
			case "source":
				Z("error", t);
				break;
			case "img":
			case "image":
			case "link":
				Z("error", t), Z("load", t);
				break;
			case "details":
				Z("toggle", t);
				break;
			case "input":
				Z("invalid", t), Jt(t, r.value, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name, !0);
				break;
			case "select":
				Z("invalid", t);
				break;
			case "textarea": Z("invalid", t), Qt(t, r.value, r.defaultValue, r.children);
		}
		n = r.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || !0 === r.suppressHydrationWarning || Nd(t.textContent, n) ? (r.popover != null && (Z("beforetoggle", t), Z("toggle", t)), r.onScroll != null && Z("scroll", t), r.onScrollEnd != null && Z("scrollend", t), r.onClick != null && (t.onclick = cn), t = !0) : t = !1, t || Bi(e, !0);
	}
	function Hi(e) {
		for (F = e.return; F;) switch (F.tag) {
			case 5:
			case 31:
			case 13:
				Ri = !1;
				return;
			case 27:
			case 3:
				Ri = !0;
				return;
			default: F = F.return;
		}
	}
	function Ui(e) {
		if (e !== F) return !1;
		if (!L) return Hi(e), L = !0, !1;
		var t = e.tag, n;
		if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = !(n !== "form" && n !== "button") || Wd(e.type, e.memoizedProps)), n = !n), n && I && Bi(e), Hi(e), t === 13) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(317));
			I = df(e);
		} else if (t === 31) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(317));
			I = df(e);
		} else t === 27 ? (t = I, Qd(e.type) ? (e = uf, uf = null, I = e) : I = t) : I = F ? lf(e.stateNode.nextSibling) : null;
		return !0;
	}
	function Wi() {
		I = F = null, L = !1;
	}
	function Gi() {
		var e = Li;
		return e !== null && (Ql === null ? Ql = e : Ql.push.apply(Ql, e), Li = null), e;
	}
	function Ki(e) {
		Li === null ? Li = [e] : Li.push(e);
	}
	var qi = pe(null), Ji = null, Yi = null;
	function Xi(e, t, n) {
		O(qi, t._currentValue), t._currentValue = n;
	}
	function Zi(e) {
		e._currentValue = qi.current, me(qi);
	}
	function Qi(e, t, n) {
		for (; e !== null;) {
			var r = e.alternate;
			if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
			e = e.return;
		}
	}
	function $i(e, t, n, r) {
		var a = e.child;
		for (a !== null && (a.return = e); a !== null;) {
			var o = a.dependencies;
			if (o !== null) {
				var s = a.child;
				o = o.firstContext;
				a: for (; o !== null;) {
					var c = o;
					o = a;
					for (var l = 0; l < t.length; l++) if (c.context === t[l]) {
						o.lanes |= n, c = o.alternate, c !== null && (c.lanes |= n), Qi(o.return, n, e), r || (s = null);
						break a;
					}
					o = c.next;
				}
			} else if (a.tag === 18) {
				if (s = a.return, s === null) throw Error(i(341));
				s.lanes |= n, o = s.alternate, o !== null && (o.lanes |= n), Qi(s, n, e), s = null;
			} else s = a.child;
			if (s !== null) s.return = a;
			else for (s = a; s !== null;) {
				if (s === e) {
					s = null;
					break;
				}
				if (a = s.sibling, a !== null) {
					a.return = s.return, s = a;
					break;
				}
				s = s.return;
			}
			a = s;
		}
	}
	function ea(e, t, n, r) {
		e = null;
		for (var a = t, o = !1; a !== null;) {
			if (!o) {
				if (a.flags & 524288) o = !0;
				else if (a.flags & 262144) break;
			}
			if (a.tag === 10) {
				var s = a.alternate;
				if (s === null) throw Error(i(387));
				if (s = s.memoizedProps, s !== null) {
					var c = a.type;
					j(a.pendingProps.value, s.value) || (e === null ? e = [c] : e.push(c));
				}
			} else if (a === ve.current) {
				if (s = a.alternate, s === null) throw Error(i(387));
				s.memoizedState.memoizedState !== a.memoizedState.memoizedState && (e === null ? e = [$f] : e.push($f));
			}
			a = a.return;
		}
		e !== null && $i(t, e, n, r), t.flags |= 262144;
	}
	function ta(e) {
		for (e = e.firstContext; e !== null;) {
			if (!j(e.context._currentValue, e.memoizedValue)) return !0;
			e = e.next;
		}
		return !1;
	}
	function na(e) {
		Ji = e, Yi = null, e = e.dependencies, e !== null && (e.firstContext = null);
	}
	function ra(e) {
		return aa(Ji, e);
	}
	function ia(e, t) {
		return Ji === null && na(e), aa(e, t);
	}
	function aa(e, t) {
		var n = t._currentValue;
		if (t = {
			context: t,
			memoizedValue: n,
			next: null
		}, Yi === null) {
			if (e === null) throw Error(i(308));
			Yi = t, e.dependencies = {
				lanes: 0,
				firstContext: t
			}, e.flags |= 524288;
		} else Yi = Yi.next = t;
		return n;
	}
	var oa = typeof AbortController < "u" ? AbortController : function() {
		var e = [], t = this.signal = {
			aborted: !1,
			addEventListener: function(t, n) {
				e.push(n);
			}
		};
		this.abort = function() {
			t.aborted = !0, e.forEach(function(e) {
				return e();
			});
		};
	}, sa = t.unstable_scheduleCallback, ca = t.unstable_NormalPriority, la = {
		$$typeof: C,
		Consumer: null,
		Provider: null,
		_currentValue: null,
		_currentValue2: null,
		_threadCount: 0
	};
	function ua() {
		return {
			controller: new oa(),
			data: /* @__PURE__ */ new Map(),
			refCount: 0
		};
	}
	function da(e) {
		e.refCount--, e.refCount === 0 && sa(ca, function() {
			e.controller.abort();
		});
	}
	var fa = null, pa = 0, ma = 0, ha = null;
	function ga(e, t) {
		if (fa === null) {
			var n = fa = [];
			pa = 0, ma = fd(), ha = {
				status: "pending",
				value: void 0,
				then: function(e) {
					n.push(e);
				}
			};
		}
		return pa++, t.then(_a, _a), t;
	}
	function _a() {
		if (--pa === 0 && fa !== null) {
			ha !== null && (ha.status = "fulfilled");
			var e = fa;
			fa = null, ma = 0, ha = null;
			for (var t = 0; t < e.length; t++) (0, e[t])();
		}
	}
	function va(e, t) {
		var n = [], r = {
			status: "pending",
			value: null,
			reason: null,
			then: function(e) {
				n.push(e);
			}
		};
		return e.then(function() {
			r.status = "fulfilled", r.value = t;
			for (var e = 0; e < n.length; e++) (0, n[e])(t);
		}, function(e) {
			for (r.status = "rejected", r.reason = e, e = 0; e < n.length; e++) (0, n[e])(void 0);
		}), r;
	}
	var ya = E.S;
	E.S = function(e, t) {
		tu = Fe(), typeof t == "object" && t && typeof t.then == "function" && ga(e, t), ya !== null && ya(e, t);
	};
	var ba = pe(null);
	function xa() {
		var e = ba.current;
		return e === null ? K.pooledCache : e;
	}
	function Sa(e, t) {
		t === null ? O(ba, ba.current) : O(ba, t.pool);
	}
	function Ca() {
		var e = xa();
		return e === null ? null : {
			parent: la._currentValue,
			pool: e
		};
	}
	var wa = Error(i(460)), R = Error(i(474)), Ta = Error(i(542)), Ea = { then: function() {} };
	function Da(e) {
		return e = e.status, e === "fulfilled" || e === "rejected";
	}
	function z(e, t, n) {
		switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(cn, cn), t = n), t.status) {
			case "fulfilled": return t.value;
			case "rejected": throw e = t.reason, ja(e), e;
			default:
				if (typeof t.status == "string") t.then(cn, cn);
				else {
					if (e = K, e !== null && 100 < e.shellSuspendCounter) throw Error(i(482));
					e = t, e.status = "pending", e.then(function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "fulfilled", n.value = e;
						}
					}, function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "rejected", n.reason = e;
						}
					});
				}
				switch (t.status) {
					case "fulfilled": return t.value;
					case "rejected": throw e = t.reason, ja(e), e;
				}
				throw ka = t, wa;
		}
	}
	function Oa(e) {
		try {
			var t = e._init;
			return t(e._payload);
		} catch (e) {
			throw typeof e == "object" && e && typeof e.then == "function" ? (ka = e, wa) : e;
		}
	}
	var ka = null;
	function Aa() {
		if (ka === null) throw Error(i(459));
		var e = ka;
		return ka = null, e;
	}
	function ja(e) {
		if (e === wa || e === Ta) throw Error(i(483));
	}
	var Ma = null, Na = 0;
	function Pa(e) {
		var t = Na;
		return Na += 1, Ma === null && (Ma = []), z(Ma, e, t);
	}
	function Fa(e, t) {
		t = t.props.ref, e.ref = t === void 0 ? null : t;
	}
	function Ia(e, t) {
		throw t.$$typeof === g ? Error(i(525)) : (e = Object.prototype.toString.call(t), Error(i(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e)));
	}
	function La(e) {
		function t(t, n) {
			if (e) {
				var r = t.deletions;
				r === null ? (t.deletions = [n], t.flags |= 16) : r.push(n);
			}
		}
		function n(n, r) {
			if (!e) return null;
			for (; r !== null;) t(n, r), r = r.sibling;
			return null;
		}
		function r(e) {
			for (var t = /* @__PURE__ */ new Map(); e !== null;) e.key === null ? t.set(e.index, e) : t.set(e.key, e), e = e.sibling;
			return t;
		}
		function a(e, t) {
			return e = mi(e, t), e.index = 0, e.sibling = null, e;
		}
		function o(t, n, r) {
			return t.index = r, e ? (r = t.alternate, r === null ? (t.flags |= 67108866, n) : (r = r.index, r < n ? (t.flags |= 67108866, n) : r)) : (t.flags |= 1048576, n);
		}
		function s(t) {
			return e && t.alternate === null && (t.flags |= 67108866), t;
		}
		function c(e, t, n, r) {
			return t === null || t.tag !== 6 ? (t = vi(n, e.mode, r), t.return = e, t) : (t = a(t, n), t.return = e, t);
		}
		function l(e, t, n, r) {
			var i = n.type;
			return i === y ? d(e, t, n.props.children, r, n.key) : t !== null && (t.elementType === i || typeof i == "object" && i && i.$$typeof === T && Oa(i) === t.type) ? (t = a(t, n.props), Fa(t, n), t.return = e, t) : (t = gi(n.type, n.key, n.props, null, e.mode, r), Fa(t, n), t.return = e, t);
		}
		function u(e, t, n, r) {
			return t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? (t = bi(n, e.mode, r), t.return = e, t) : (t = a(t, n.children || []), t.return = e, t);
		}
		function d(e, t, n, r, i) {
			return t === null || t.tag !== 7 ? (t = _i(n, e.mode, r, i), t.return = e, t) : (t = a(t, n), t.return = e, t);
		}
		function f(e, t, n) {
			if (typeof t == "string" && t !== "" || typeof t == "number" || typeof t == "bigint") return t = vi("" + t, e.mode, n), t.return = e, t;
			if (typeof t == "object" && t) {
				switch (t.$$typeof) {
					case _: return n = gi(t.type, t.key, t.props, null, e.mode, n), Fa(n, t), n.return = e, n;
					case v: return t = bi(t, e.mode, n), t.return = e, t;
					case T: return t = Oa(t), f(e, t, n);
				}
				if (le(t) || oe(t)) return t = _i(t, e.mode, n, null), t.return = e, t;
				if (typeof t.then == "function") return f(e, Pa(t), n);
				if (t.$$typeof === C) return f(e, ia(e, t), n);
				Ia(e, t);
			}
			return null;
		}
		function p(e, t, n, r) {
			var i = t === null ? null : t.key;
			if (typeof n == "string" && n !== "" || typeof n == "number" || typeof n == "bigint") return i === null ? c(e, t, "" + n, r) : null;
			if (typeof n == "object" && n) {
				switch (n.$$typeof) {
					case _: return n.key === i ? l(e, t, n, r) : null;
					case v: return n.key === i ? u(e, t, n, r) : null;
					case T: return n = Oa(n), p(e, t, n, r);
				}
				if (le(n) || oe(n)) return i === null ? d(e, t, n, r, null) : null;
				if (typeof n.then == "function") return p(e, t, Pa(n), r);
				if (n.$$typeof === C) return p(e, t, ia(e, n), r);
				Ia(e, n);
			}
			return null;
		}
		function m(e, t, n, r, i) {
			if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint") return e = e.get(n) || null, c(t, e, "" + r, i);
			if (typeof r == "object" && r) {
				switch (r.$$typeof) {
					case _: return e = e.get(r.key === null ? n : r.key) || null, l(t, e, r, i);
					case v: return e = e.get(r.key === null ? n : r.key) || null, u(t, e, r, i);
					case T: return r = Oa(r), m(e, t, n, r, i);
				}
				if (le(r) || oe(r)) return e = e.get(n) || null, d(t, e, r, i, null);
				if (typeof r.then == "function") return m(e, t, n, Pa(r), i);
				if (r.$$typeof === C) return m(e, t, n, ia(t, r), i);
				Ia(t, r);
			}
			return null;
		}
		function h(i, a, s, c) {
			for (var l = null, u = null, d = a, h = a = 0, g = null; d !== null && h < s.length; h++) {
				d.index > h ? (g = d, d = null) : g = d.sibling;
				var _ = p(i, d, s[h], c);
				if (_ === null) {
					d === null && (d = g);
					break;
				}
				e && d && _.alternate === null && t(i, d), a = o(_, a, h), u === null ? l = _ : u.sibling = _, u = _, d = g;
			}
			if (h === s.length) return n(i, d), L && Mi(i, h), l;
			if (d === null) {
				for (; h < s.length; h++) d = f(i, s[h], c), d !== null && (a = o(d, a, h), u === null ? l = d : u.sibling = d, u = d);
				return L && Mi(i, h), l;
			}
			for (d = r(d); h < s.length; h++) g = m(d, i, h, s[h], c), g !== null && (e && g.alternate !== null && d.delete(g.key === null ? h : g.key), a = o(g, a, h), u === null ? l = g : u.sibling = g, u = g);
			return e && d.forEach(function(e) {
				return t(i, e);
			}), L && Mi(i, h), l;
		}
		function g(a, s, c, l) {
			if (c == null) throw Error(i(151));
			for (var u = null, d = null, h = s, g = s = 0, _ = null, v = c.next(); h !== null && !v.done; g++, v = c.next()) {
				h.index > g ? (_ = h, h = null) : _ = h.sibling;
				var y = p(a, h, v.value, l);
				if (y === null) {
					h === null && (h = _);
					break;
				}
				e && h && y.alternate === null && t(a, h), s = o(y, s, g), d === null ? u = y : d.sibling = y, d = y, h = _;
			}
			if (v.done) return n(a, h), L && Mi(a, g), u;
			if (h === null) {
				for (; !v.done; g++, v = c.next()) v = f(a, v.value, l), v !== null && (s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
				return L && Mi(a, g), u;
			}
			for (h = r(h); !v.done; g++, v = c.next()) v = m(h, a, g, v.value, l), v !== null && (e && v.alternate !== null && h.delete(v.key === null ? g : v.key), s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
			return e && h.forEach(function(e) {
				return t(a, e);
			}), L && Mi(a, g), u;
		}
		function b(e, r, o, c) {
			if (typeof o == "object" && o && o.type === y && o.key === null && (o = o.props.children), typeof o == "object" && o) {
				switch (o.$$typeof) {
					case _:
						a: {
							for (var l = o.key; r !== null;) {
								if (r.key === l) {
									if (l = o.type, l === y) {
										if (r.tag === 7) {
											n(e, r.sibling), c = a(r, o.props.children), c.return = e, e = c;
											break a;
										}
									} else if (r.elementType === l || typeof l == "object" && l && l.$$typeof === T && Oa(l) === r.type) {
										n(e, r.sibling), c = a(r, o.props), Fa(c, o), c.return = e, e = c;
										break a;
									}
									n(e, r);
									break;
								} else t(e, r);
								r = r.sibling;
							}
							o.type === y ? (c = _i(o.props.children, e.mode, c, o.key), c.return = e, e = c) : (c = gi(o.type, o.key, o.props, null, e.mode, c), Fa(c, o), c.return = e, e = c);
						}
						return s(e);
					case v:
						a: {
							for (l = o.key; r !== null;) {
								if (r.key === l) if (r.tag === 4 && r.stateNode.containerInfo === o.containerInfo && r.stateNode.implementation === o.implementation) {
									n(e, r.sibling), c = a(r, o.children || []), c.return = e, e = c;
									break a;
								} else {
									n(e, r);
									break;
								}
								else t(e, r);
								r = r.sibling;
							}
							c = bi(o, e.mode, c), c.return = e, e = c;
						}
						return s(e);
					case T: return o = Oa(o), b(e, r, o, c);
				}
				if (le(o)) return h(e, r, o, c);
				if (oe(o)) {
					if (l = oe(o), typeof l != "function") throw Error(i(150));
					return o = l.call(o), g(e, r, o, c);
				}
				if (typeof o.then == "function") return b(e, r, Pa(o), c);
				if (o.$$typeof === C) return b(e, r, ia(e, o), c);
				Ia(e, o);
			}
			return typeof o == "string" && o !== "" || typeof o == "number" || typeof o == "bigint" ? (o = "" + o, r !== null && r.tag === 6 ? (n(e, r.sibling), c = a(r, o), c.return = e, e = c) : (n(e, r), c = vi(o, e.mode, c), c.return = e, e = c), s(e)) : n(e, r);
		}
		return function(e, t, n, r) {
			try {
				Na = 0;
				var i = b(e, t, n, r);
				return Ma = null, i;
			} catch (t) {
				if (t === wa || t === Ta) throw t;
				var a = fi(29, t, null, e.mode);
				return a.lanes = r, a.return = e, a;
			}
		};
	}
	var Ra = La(!0), za = La(!1), Ba = !1;
	function Va(e) {
		e.updateQueue = {
			baseState: e.memoizedState,
			firstBaseUpdate: null,
			lastBaseUpdate: null,
			shared: {
				pending: null,
				lanes: 0,
				hiddenCallbacks: null
			},
			callbacks: null
		};
	}
	function Ha(e, t) {
		e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
			baseState: e.baseState,
			firstBaseUpdate: e.firstBaseUpdate,
			lastBaseUpdate: e.lastBaseUpdate,
			shared: e.shared,
			callbacks: null
		});
	}
	function Ua(e) {
		return {
			lane: e,
			tag: 0,
			payload: null,
			callback: null,
			next: null
		};
	}
	function Wa(e, t, n) {
		var r = e.updateQueue;
		if (r === null) return null;
		if (r = r.shared, G & 2) {
			var i = r.pending;
			return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, t = li(e), ci(e, null, n), t;
		}
		return ai(e, r, t, n), li(e);
	}
	function Ga(e, t, n) {
		if (t = t.updateQueue, t !== null && (t = t.shared, n & 4194048)) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, ct(e, n);
		}
	}
	function Ka(e, t) {
		var n = e.updateQueue, r = e.alternate;
		if (r !== null && (r = r.updateQueue, n === r)) {
			var i = null, a = null;
			if (n = n.firstBaseUpdate, n !== null) {
				do {
					var o = {
						lane: n.lane,
						tag: n.tag,
						payload: n.payload,
						callback: null,
						next: null
					};
					a === null ? i = a = o : a = a.next = o, n = n.next;
				} while (n !== null);
				a === null ? i = a = t : a = a.next = t;
			} else i = a = t;
			n = {
				baseState: r.baseState,
				firstBaseUpdate: i,
				lastBaseUpdate: a,
				shared: r.shared,
				callbacks: r.callbacks
			}, e.updateQueue = n;
			return;
		}
		e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
	}
	var qa = !1;
	function Ja() {
		if (qa) {
			var e = ha;
			if (e !== null) throw e;
		}
	}
	function Ya(e, t, n, r) {
		qa = !1;
		var i = e.updateQueue;
		Ba = !1;
		var a = i.firstBaseUpdate, o = i.lastBaseUpdate, s = i.shared.pending;
		if (s !== null) {
			i.shared.pending = null;
			var c = s, l = c.next;
			c.next = null, o === null ? a = l : o.next = l, o = c;
			var u = e.alternate;
			u !== null && (u = u.updateQueue, s = u.lastBaseUpdate, s !== o && (s === null ? u.firstBaseUpdate = l : s.next = l, u.lastBaseUpdate = c));
		}
		if (a !== null) {
			var d = i.baseState;
			o = 0, u = l = c = null, s = a;
			do {
				var f = s.lane & -536870913, p = f !== s.lane;
				if (p ? (J & f) === f : (r & f) === f) {
					f !== 0 && f === ma && (qa = !0), u !== null && (u = u.next = {
						lane: 0,
						tag: s.tag,
						payload: s.payload,
						callback: null,
						next: null
					});
					a: {
						var m = e, g = s;
						f = t;
						var _ = n;
						switch (g.tag) {
							case 1:
								if (m = g.payload, typeof m == "function") {
									d = m.call(_, d, f);
									break a;
								}
								d = m;
								break a;
							case 3: m.flags = m.flags & -65537 | 128;
							case 0:
								if (m = g.payload, f = typeof m == "function" ? m.call(_, d, f) : m, f == null) break a;
								d = h({}, d, f);
								break a;
							case 2: Ba = !0;
						}
					}
					f = s.callback, f !== null && (e.flags |= 64, p && (e.flags |= 8192), p = i.callbacks, p === null ? i.callbacks = [f] : p.push(f));
				} else p = {
					lane: f,
					tag: s.tag,
					payload: s.payload,
					callback: s.callback,
					next: null
				}, u === null ? (l = u = p, c = d) : u = u.next = p, o |= f;
				if (s = s.next, s === null) {
					if (s = i.shared.pending, s === null) break;
					p = s, s = p.next, p.next = null, i.lastBaseUpdate = p, i.shared.pending = null;
				}
			} while (1);
			u === null && (c = d), i.baseState = c, i.firstBaseUpdate = l, i.lastBaseUpdate = u, a === null && (i.shared.lanes = 0), Kl |= o, e.lanes = o, e.memoizedState = d;
		}
	}
	function Xa(e, t) {
		if (typeof e != "function") throw Error(i(191, e));
		e.call(t);
	}
	function Za(e, t) {
		var n = e.callbacks;
		if (n !== null) for (e.callbacks = null, e = 0; e < n.length; e++) Xa(n[e], t);
	}
	var Qa = pe(null), $a = pe(0);
	function eo(e, t) {
		e = Wl, O($a, e), O(Qa, t), Wl = e | t.baseLanes;
	}
	function to() {
		O($a, Wl), O(Qa, Qa.current);
	}
	function no() {
		Wl = $a.current, me(Qa), me($a);
	}
	var ro = pe(null), io = null;
	function ao(e) {
		var t = e.alternate;
		O(uo, uo.current & 1), O(ro, e), io === null && (t === null || Qa.current !== null || t.memoizedState !== null) && (io = e);
	}
	function oo(e) {
		O(uo, uo.current), O(ro, e), io === null && (io = e);
	}
	function so(e) {
		e.tag === 22 ? (O(uo, uo.current), O(ro, e), io === null && (io = e)) : co(e);
	}
	function co() {
		O(uo, uo.current), O(ro, ro.current);
	}
	function lo(e) {
		me(ro), io === e && (io = null), me(uo);
	}
	var uo = pe(0);
	function fo(e) {
		for (var t = e; t !== null;) {
			if (t.tag === 13) {
				var n = t.memoizedState;
				if (n !== null && (n = n.dehydrated, n === null || of(n) || sf(n))) return t;
			} else if (t.tag === 19 && (t.memoizedProps.revealOrder === "forwards" || t.memoizedProps.revealOrder === "backwards" || t.memoizedProps.revealOrder === "unstable_legacy-backwards" || t.memoizedProps.revealOrder === "together")) {
				if (t.flags & 128) return t;
			} else if (t.child !== null) {
				t.child.return = t, t = t.child;
				continue;
			}
			if (t === e) break;
			for (; t.sibling === null;) {
				if (t.return === null || t.return === e) return null;
				t = t.return;
			}
			t.sibling.return = t.return, t = t.sibling;
		}
		return null;
	}
	var po = 0, B = null, V = null, mo = null, ho = !1, H = !1, go = !1, _o = 0, vo = 0, yo = null, bo = 0;
	function xo() {
		throw Error(i(321));
	}
	function So(e, t) {
		if (t === null) return !1;
		for (var n = 0; n < t.length && n < e.length; n++) if (!j(e[n], t[n])) return !1;
		return !0;
	}
	function Co(e, t, n, r, i, a) {
		return po = a, B = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, E.H = e === null || e.memoizedState === null ? Bs : Vs, go = !1, a = n(r, i), go = !1, H && (a = To(t, n, r, i)), wo(e), a;
	}
	function wo(e) {
		E.H = zs;
		var t = V !== null && V.next !== null;
		if (po = 0, mo = V = B = null, ho = !1, vo = 0, yo = null, t) throw Error(i(300));
		e === null || nc || (e = e.dependencies, e !== null && ta(e) && (nc = !0));
	}
	function To(e, t, n, r) {
		B = e;
		var a = 0;
		do {
			if (H && (yo = null), vo = 0, H = !1, 25 <= a) throw Error(i(301));
			if (a += 1, mo = V = null, e.updateQueue != null) {
				var o = e.updateQueue;
				o.lastEffect = null, o.events = null, o.stores = null, o.memoCache != null && (o.memoCache.index = 0);
			}
			E.H = Hs, o = t(n, r);
		} while (H);
		return o;
	}
	function Eo() {
		var e = E.H, t = e.useState()[0];
		return t = typeof t.then == "function" ? No(t) : t, e = e.useState()[0], (V === null ? null : V.memoizedState) !== e && (B.flags |= 1024), t;
	}
	function Do() {
		var e = _o !== 0;
		return _o = 0, e;
	}
	function Oo(e, t, n) {
		t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
	}
	function ko(e) {
		if (ho) {
			for (e = e.memoizedState; e !== null;) {
				var t = e.queue;
				t !== null && (t.pending = null), e = e.next;
			}
			ho = !1;
		}
		po = 0, mo = V = B = null, H = !1, vo = _o = 0, yo = null;
	}
	function Ao() {
		var e = {
			memoizedState: null,
			baseState: null,
			baseQueue: null,
			queue: null,
			next: null
		};
		return mo === null ? B.memoizedState = mo = e : mo = mo.next = e, mo;
	}
	function jo() {
		if (V === null) {
			var e = B.alternate;
			e = e === null ? null : e.memoizedState;
		} else e = V.next;
		var t = mo === null ? B.memoizedState : mo.next;
		if (t !== null) mo = t, V = e;
		else {
			if (e === null) throw B.alternate === null ? Error(i(467)) : Error(i(310));
			V = e, e = {
				memoizedState: V.memoizedState,
				baseState: V.baseState,
				baseQueue: V.baseQueue,
				queue: V.queue,
				next: null
			}, mo === null ? B.memoizedState = mo = e : mo = mo.next = e;
		}
		return mo;
	}
	function Mo() {
		return {
			lastEffect: null,
			events: null,
			stores: null,
			memoCache: null
		};
	}
	function No(e) {
		var t = vo;
		return vo += 1, yo === null && (yo = []), e = z(yo, e, t), t = B, (mo === null ? t.memoizedState : mo.next) === null && (t = t.alternate, E.H = t === null || t.memoizedState === null ? Bs : Vs), e;
	}
	function Po(e) {
		if (typeof e == "object" && e) {
			if (typeof e.then == "function") return No(e);
			if (e.$$typeof === C) return ra(e);
		}
		throw Error(i(438, String(e)));
	}
	function Fo(e) {
		var t = null, n = B.updateQueue;
		if (n !== null && (t = n.memoCache), t == null) {
			var r = B.alternate;
			r !== null && (r = r.updateQueue, r !== null && (r = r.memoCache, r != null && (t = {
				data: r.data.map(function(e) {
					return e.slice();
				}),
				index: 0
			})));
		}
		if (t ??= {
			data: [],
			index: 0
		}, n === null && (n = Mo(), B.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0) for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = ie;
		return t.index++, n;
	}
	function Io(e, t) {
		return typeof t == "function" ? t(e) : t;
	}
	function Lo(e) {
		return Ro(jo(), V, e);
	}
	function Ro(e, t, n) {
		var r = e.queue;
		if (r === null) throw Error(i(311));
		r.lastRenderedReducer = n;
		var a = e.baseQueue, o = r.pending;
		if (o !== null) {
			if (a !== null) {
				var s = a.next;
				a.next = o.next, o.next = s;
			}
			t.baseQueue = a = o, r.pending = null;
		}
		if (o = e.baseState, a === null) e.memoizedState = o;
		else {
			t = a.next;
			var c = s = null, l = null, u = t, d = !1;
			do {
				var f = u.lane & -536870913;
				if (f === u.lane ? (po & f) === f : (J & f) === f) {
					var p = u.revertLane;
					if (p === 0) l !== null && (l = l.next = {
						lane: 0,
						revertLane: 0,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}), f === ma && (d = !0);
					else if ((po & p) === p) {
						u = u.next, p === ma && (d = !0);
						continue;
					} else f = {
						lane: 0,
						revertLane: u.revertLane,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}, l === null ? (c = l = f, s = o) : l = l.next = f, B.lanes |= p, Kl |= p;
					f = u.action, go && n(o, f), o = u.hasEagerState ? u.eagerState : n(o, f);
				} else p = {
					lane: f,
					revertLane: u.revertLane,
					gesture: u.gesture,
					action: u.action,
					hasEagerState: u.hasEagerState,
					eagerState: u.eagerState,
					next: null
				}, l === null ? (c = l = p, s = o) : l = l.next = p, B.lanes |= f, Kl |= f;
				u = u.next;
			} while (u !== null && u !== t);
			if (l === null ? s = o : l.next = c, !j(o, e.memoizedState) && (nc = !0, d && (n = ha, n !== null))) throw n;
			e.memoizedState = o, e.baseState = s, e.baseQueue = l, r.lastRenderedState = o;
		}
		return a === null && (r.lanes = 0), [e.memoizedState, r.dispatch];
	}
	function zo(e) {
		var t = jo(), n = t.queue;
		if (n === null) throw Error(i(311));
		n.lastRenderedReducer = e;
		var r = n.dispatch, a = n.pending, o = t.memoizedState;
		if (a !== null) {
			n.pending = null;
			var s = a = a.next;
			do
				o = e(o, s.action), s = s.next;
			while (s !== a);
			j(o, t.memoizedState) || (nc = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
		}
		return [o, r];
	}
	function Bo(e, t, n) {
		var r = B, a = jo(), o = L;
		if (o) {
			if (n === void 0) throw Error(i(407));
			n = n();
		} else n = t();
		var s = !j((V || a).memoizedState, n);
		if (s && (a.memoizedState = n, nc = !0), a = a.queue, ds(Uo.bind(null, r, a, e), [e]), a.getSnapshot !== t || s || mo !== null && mo.memoizedState.tag & 1) {
			if (r.flags |= 2048, os(9, { destroy: void 0 }, Ho.bind(null, r, a, n, t), null), K === null) throw Error(i(349));
			o || po & 127 || Vo(r, t, n);
		}
		return n;
	}
	function Vo(e, t, n) {
		e.flags |= 16384, e = {
			getSnapshot: t,
			value: n
		}, t = B.updateQueue, t === null ? (t = Mo(), B.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
	}
	function Ho(e, t, n, r) {
		t.value = n, t.getSnapshot = r, Wo(t) && Go(e);
	}
	function Uo(e, t, n) {
		return n(function() {
			Wo(t) && Go(e);
		});
	}
	function Wo(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var n = t();
			return !j(e, n);
		} catch {
			return !0;
		}
	}
	function Go(e) {
		var t = si(e, 2);
		t !== null && gu(t, e, 2);
	}
	function Ko(e) {
		var t = Ao();
		if (typeof e == "function") {
			var n = e;
			if (e = n(), go) {
				k(!0);
				try {
					n();
				} finally {
					k(!1);
				}
			}
		}
		return t.memoizedState = t.baseState = e, t.queue = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: Io,
			lastRenderedState: e
		}, t;
	}
	function qo(e, t, n, r) {
		return e.baseState = n, Ro(e, V, typeof r == "function" ? r : Io);
	}
	function Jo(e, t, n, r, a) {
		if (Is(e)) throw Error(i(485));
		if (e = t.action, e !== null) {
			var o = {
				payload: a,
				action: e,
				next: null,
				isTransition: !0,
				status: "pending",
				value: null,
				reason: null,
				listeners: [],
				then: function(e) {
					o.listeners.push(e);
				}
			};
			E.T === null ? o.isTransition = !1 : n(!0), r(o), n = t.pending, n === null ? (o.next = t.pending = o, Yo(t, o)) : (o.next = n.next, t.pending = n.next = o);
		}
	}
	function Yo(e, t) {
		var n = t.action, r = t.payload, i = e.state;
		if (t.isTransition) {
			var a = E.T, o = {};
			E.T = o;
			try {
				var s = n(i, r), c = E.S;
				c !== null && c(o, s), Xo(e, t, s);
			} catch (n) {
				Qo(e, t, n);
			} finally {
				a !== null && o.types !== null && (a.types = o.types), E.T = a;
			}
		} else try {
			a = n(i, r), Xo(e, t, a);
		} catch (n) {
			Qo(e, t, n);
		}
	}
	function Xo(e, t, n) {
		typeof n == "object" && n && typeof n.then == "function" ? n.then(function(n) {
			Zo(e, t, n);
		}, function(n) {
			return Qo(e, t, n);
		}) : Zo(e, t, n);
	}
	function Zo(e, t, n) {
		t.status = "fulfilled", t.value = n, $o(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, Yo(e, n)));
	}
	function Qo(e, t, n) {
		var r = e.pending;
		if (e.pending = null, r !== null) {
			r = r.next;
			do
				t.status = "rejected", t.reason = n, $o(t), t = t.next;
			while (t !== r);
		}
		e.action = null;
	}
	function $o(e) {
		e = e.listeners;
		for (var t = 0; t < e.length; t++) (0, e[t])();
	}
	function es(e, t) {
		return t;
	}
	function ts(e, t) {
		if (L) {
			var n = K.formState;
			if (n !== null) {
				a: {
					var r = B;
					if (L) {
						if (I) {
							b: {
								for (var i = I, a = Ri; i.nodeType !== 8;) {
									if (!a) {
										i = null;
										break b;
									}
									if (i = lf(i.nextSibling), i === null) {
										i = null;
										break b;
									}
								}
								a = i.data, i = a === "F!" || a === "F" ? i : null;
							}
							if (i) {
								I = lf(i.nextSibling), r = i.data === "F!";
								break a;
							}
						}
						Bi(r);
					}
					r = !1;
				}
				r && (t = n[0]);
			}
		}
		return n = Ao(), n.memoizedState = n.baseState = t, r = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: es,
			lastRenderedState: t
		}, n.queue = r, n = Ns.bind(null, B, r), r.dispatch = n, r = Ko(!1), a = Fs.bind(null, B, !1, r.queue), r = Ao(), i = {
			state: t,
			dispatch: null,
			action: e,
			pending: null
		}, r.queue = i, n = Jo.bind(null, B, i, a, n), i.dispatch = n, r.memoizedState = e, [
			t,
			n,
			!1
		];
	}
	function ns(e) {
		return rs(jo(), V, e);
	}
	function rs(e, t, n) {
		if (t = Ro(e, t, es)[0], e = Lo(Io)[0], typeof t == "object" && t && typeof t.then == "function") try {
			var r = No(t);
		} catch (e) {
			throw e === wa ? Ta : e;
		}
		else r = t;
		t = jo();
		var i = t.queue, a = i.dispatch;
		return n !== t.memoizedState && (B.flags |= 2048, os(9, { destroy: void 0 }, is.bind(null, i, n), null)), [
			r,
			a,
			e
		];
	}
	function is(e, t) {
		e.action = t;
	}
	function as(e) {
		var t = jo(), n = V;
		if (n !== null) return rs(t, n, e);
		jo(), t = t.memoizedState, n = jo();
		var r = n.queue.dispatch;
		return n.memoizedState = e, [
			t,
			r,
			!1
		];
	}
	function os(e, t, n, r) {
		return e = {
			tag: e,
			create: n,
			deps: r,
			inst: t,
			next: null
		}, t = B.updateQueue, t === null && (t = Mo(), B.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e;
	}
	function ss() {
		return jo().memoizedState;
	}
	function cs(e, t, n, r) {
		var i = Ao();
		B.flags |= e, i.memoizedState = os(1 | t, { destroy: void 0 }, n, r === void 0 ? null : r);
	}
	function ls(e, t, n, r) {
		var i = jo();
		r = r === void 0 ? null : r;
		var a = i.memoizedState.inst;
		V !== null && r !== null && So(r, V.memoizedState.deps) ? i.memoizedState = os(t, a, n, r) : (B.flags |= e, i.memoizedState = os(1 | t, a, n, r));
	}
	function us(e, t) {
		cs(8390656, 8, e, t);
	}
	function ds(e, t) {
		ls(2048, 8, e, t);
	}
	function fs(e) {
		B.flags |= 4;
		var t = B.updateQueue;
		if (t === null) t = Mo(), B.updateQueue = t, t.events = [e];
		else {
			var n = t.events;
			n === null ? t.events = [e] : n.push(e);
		}
	}
	function ps(e) {
		var t = jo().memoizedState;
		return fs({
			ref: t,
			nextImpl: e
		}), function() {
			if (G & 2) throw Error(i(440));
			return t.impl.apply(void 0, arguments);
		};
	}
	function ms(e, t) {
		return ls(4, 2, e, t);
	}
	function hs(e, t) {
		return ls(4, 4, e, t);
	}
	function gs(e, t) {
		if (typeof t == "function") {
			e = e();
			var n = t(e);
			return function() {
				typeof n == "function" ? n() : t(null);
			};
		}
		if (t != null) return e = e(), t.current = e, function() {
			t.current = null;
		};
	}
	function _s(e, t, n) {
		n = n == null ? null : n.concat([e]), ls(4, 4, gs.bind(null, t, e), n);
	}
	function vs() {}
	function ys(e, t) {
		var n = jo();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		return t !== null && So(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
	}
	function bs(e, t) {
		var n = jo();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		if (t !== null && So(t, r[1])) return r[0];
		if (r = e(), go) {
			k(!0);
			try {
				e();
			} finally {
				k(!1);
			}
		}
		return n.memoizedState = [r, t], r;
	}
	function xs(e, t, n) {
		return n === void 0 || po & 1073741824 && !(J & 261930) ? e.memoizedState = t : (e.memoizedState = n, e = hu(), B.lanes |= e, Kl |= e, n);
	}
	function Ss(e, t, n, r) {
		return j(n, t) ? n : Qa.current === null ? !(po & 42) || po & 1073741824 && !(J & 261930) ? (nc = !0, e.memoizedState = n) : (e = hu(), B.lanes |= e, Kl |= e, t) : (e = xs(e, n, r), j(e, t) || (nc = !0), e);
	}
	function Cs(e, t, n, r, i) {
		var a = D.p;
		D.p = a !== 0 && 8 > a ? a : 8;
		var o = E.T, s = {};
		E.T = s, Fs(e, !1, t, n);
		try {
			var c = i(), l = E.S;
			l !== null && l(s, c), typeof c == "object" && c && typeof c.then == "function" ? Ps(e, t, va(c, r), mu(e)) : Ps(e, t, r, mu(e));
		} catch (n) {
			Ps(e, t, {
				then: function() {},
				status: "rejected",
				reason: n
			}, mu());
		} finally {
			D.p = a, o !== null && s.types !== null && (o.types = s.types), E.T = o;
		}
	}
	function ws() {}
	function Ts(e, t, n, r) {
		if (e.tag !== 5) throw Error(i(476));
		var a = Es(e).queue;
		Cs(e, a, t, ue, n === null ? ws : function() {
			return Ds(e), n(r);
		});
	}
	function Es(e) {
		var t = e.memoizedState;
		if (t !== null) return t;
		t = {
			memoizedState: ue,
			baseState: ue,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: Io,
				lastRenderedState: ue
			},
			next: null
		};
		var n = {};
		return t.next = {
			memoizedState: n,
			baseState: n,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: Io,
				lastRenderedState: n
			},
			next: null
		}, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
	}
	function Ds(e) {
		var t = Es(e);
		t.next === null && (t = e.alternate.memoizedState), Ps(e, t.next.queue, {}, mu());
	}
	function Os() {
		return ra($f);
	}
	function ks() {
		return jo().memoizedState;
	}
	function As() {
		return jo().memoizedState;
	}
	function js(e) {
		for (var t = e.return; t !== null;) {
			switch (t.tag) {
				case 24:
				case 3:
					var n = mu();
					e = Ua(n);
					var r = Wa(t, e, n);
					r !== null && (gu(r, t, n), Ga(r, t, n)), t = { cache: ua() }, e.payload = t;
					return;
			}
			t = t.return;
		}
	}
	function Ms(e, t, n) {
		var r = mu();
		n = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, Is(e) ? Ls(t, n) : (n = oi(e, t, n, r), n !== null && (gu(n, e, r), Rs(n, t, r)));
	}
	function Ns(e, t, n) {
		Ps(e, t, n, mu());
	}
	function Ps(e, t, n, r) {
		var i = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		};
		if (Is(e)) Ls(t, i);
		else {
			var a = e.alternate;
			if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer, a !== null)) try {
				var o = t.lastRenderedState, s = a(o, n);
				if (i.hasEagerState = !0, i.eagerState = s, j(s, o)) return ai(e, t, i, 0), K === null && ii(), !1;
			} catch {}
			if (n = oi(e, t, i, r), n !== null) return gu(n, e, r), Rs(n, t, r), !0;
		}
		return !1;
	}
	function Fs(e, t, n, r) {
		if (r = {
			lane: 2,
			revertLane: fd(),
			gesture: null,
			action: r,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, Is(e)) {
			if (t) throw Error(i(479));
		} else t = oi(e, n, r, 2), t !== null && gu(t, e, 2);
	}
	function Is(e) {
		var t = e.alternate;
		return e === B || t !== null && t === B;
	}
	function Ls(e, t) {
		H = ho = !0;
		var n = e.pending;
		n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
	}
	function Rs(e, t, n) {
		if (n & 4194048) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, ct(e, n);
		}
	}
	var zs = {
		readContext: ra,
		use: Po,
		useCallback: xo,
		useContext: xo,
		useEffect: xo,
		useImperativeHandle: xo,
		useLayoutEffect: xo,
		useInsertionEffect: xo,
		useMemo: xo,
		useReducer: xo,
		useRef: xo,
		useState: xo,
		useDebugValue: xo,
		useDeferredValue: xo,
		useTransition: xo,
		useSyncExternalStore: xo,
		useId: xo,
		useHostTransitionStatus: xo,
		useFormState: xo,
		useActionState: xo,
		useOptimistic: xo,
		useMemoCache: xo,
		useCacheRefresh: xo
	};
	zs.useEffectEvent = xo;
	var Bs = {
		readContext: ra,
		use: Po,
		useCallback: function(e, t) {
			return Ao().memoizedState = [e, t === void 0 ? null : t], e;
		},
		useContext: ra,
		useEffect: us,
		useImperativeHandle: function(e, t, n) {
			n = n == null ? null : n.concat([e]), cs(4194308, 4, gs.bind(null, t, e), n);
		},
		useLayoutEffect: function(e, t) {
			return cs(4194308, 4, e, t);
		},
		useInsertionEffect: function(e, t) {
			cs(4, 2, e, t);
		},
		useMemo: function(e, t) {
			var n = Ao();
			t = t === void 0 ? null : t;
			var r = e();
			if (go) {
				k(!0);
				try {
					e();
				} finally {
					k(!1);
				}
			}
			return n.memoizedState = [r, t], r;
		},
		useReducer: function(e, t, n) {
			var r = Ao();
			if (n !== void 0) {
				var i = n(t);
				if (go) {
					k(!0);
					try {
						n(t);
					} finally {
						k(!1);
					}
				}
			} else i = t;
			return r.memoizedState = r.baseState = i, e = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: e,
				lastRenderedState: i
			}, r.queue = e, e = e.dispatch = Ms.bind(null, B, e), [r.memoizedState, e];
		},
		useRef: function(e) {
			var t = Ao();
			return e = { current: e }, t.memoizedState = e;
		},
		useState: function(e) {
			e = Ko(e);
			var t = e.queue, n = Ns.bind(null, B, t);
			return t.dispatch = n, [e.memoizedState, n];
		},
		useDebugValue: vs,
		useDeferredValue: function(e, t) {
			return xs(Ao(), e, t);
		},
		useTransition: function() {
			var e = Ko(!1);
			return e = Cs.bind(null, B, e.queue, !0, !1), Ao().memoizedState = e, [!1, e];
		},
		useSyncExternalStore: function(e, t, n) {
			var r = B, a = Ao();
			if (L) {
				if (n === void 0) throw Error(i(407));
				n = n();
			} else {
				if (n = t(), K === null) throw Error(i(349));
				J & 127 || Vo(r, t, n);
			}
			a.memoizedState = n;
			var o = {
				value: n,
				getSnapshot: t
			};
			return a.queue = o, us(Uo.bind(null, r, o, e), [e]), r.flags |= 2048, os(9, { destroy: void 0 }, Ho.bind(null, r, o, n, t), null), n;
		},
		useId: function() {
			var e = Ao(), t = K.identifierPrefix;
			if (L) {
				var n = ji, r = Ai;
				n = (r & ~(1 << 32 - Ke(r) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = _o++, 0 < n && (t += "H" + n.toString(32)), t += "_";
			} else n = bo++, t = "_" + t + "r_" + n.toString(32) + "_";
			return e.memoizedState = t;
		},
		useHostTransitionStatus: Os,
		useFormState: ts,
		useActionState: ts,
		useOptimistic: function(e) {
			var t = Ao();
			t.memoizedState = t.baseState = e;
			var n = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: null,
				lastRenderedState: null
			};
			return t.queue = n, t = Fs.bind(null, B, !0, n), n.dispatch = t, [e, t];
		},
		useMemoCache: Fo,
		useCacheRefresh: function() {
			return Ao().memoizedState = js.bind(null, B);
		},
		useEffectEvent: function(e) {
			var t = Ao(), n = { impl: e };
			return t.memoizedState = n, function() {
				if (G & 2) throw Error(i(440));
				return n.impl.apply(void 0, arguments);
			};
		}
	}, Vs = {
		readContext: ra,
		use: Po,
		useCallback: ys,
		useContext: ra,
		useEffect: ds,
		useImperativeHandle: _s,
		useInsertionEffect: ms,
		useLayoutEffect: hs,
		useMemo: bs,
		useReducer: Lo,
		useRef: ss,
		useState: function() {
			return Lo(Io);
		},
		useDebugValue: vs,
		useDeferredValue: function(e, t) {
			return Ss(jo(), V.memoizedState, e, t);
		},
		useTransition: function() {
			var e = Lo(Io)[0], t = jo().memoizedState;
			return [typeof e == "boolean" ? e : No(e), t];
		},
		useSyncExternalStore: Bo,
		useId: ks,
		useHostTransitionStatus: Os,
		useFormState: ns,
		useActionState: ns,
		useOptimistic: function(e, t) {
			return qo(jo(), V, e, t);
		},
		useMemoCache: Fo,
		useCacheRefresh: As
	};
	Vs.useEffectEvent = ps;
	var Hs = {
		readContext: ra,
		use: Po,
		useCallback: ys,
		useContext: ra,
		useEffect: ds,
		useImperativeHandle: _s,
		useInsertionEffect: ms,
		useLayoutEffect: hs,
		useMemo: bs,
		useReducer: zo,
		useRef: ss,
		useState: function() {
			return zo(Io);
		},
		useDebugValue: vs,
		useDeferredValue: function(e, t) {
			var n = jo();
			return V === null ? xs(n, e, t) : Ss(n, V.memoizedState, e, t);
		},
		useTransition: function() {
			var e = zo(Io)[0], t = jo().memoizedState;
			return [typeof e == "boolean" ? e : No(e), t];
		},
		useSyncExternalStore: Bo,
		useId: ks,
		useHostTransitionStatus: Os,
		useFormState: as,
		useActionState: as,
		useOptimistic: function(e, t) {
			var n = jo();
			return V === null ? (n.baseState = e, [e, n.queue.dispatch]) : qo(n, V, e, t);
		},
		useMemoCache: Fo,
		useCacheRefresh: As
	};
	Hs.useEffectEvent = ps;
	function Us(e, t, n, r) {
		t = e.memoizedState, n = n(r, t), n = n == null ? t : h({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
	}
	var U = {
		enqueueSetState: function(e, t, n) {
			e = e._reactInternals;
			var r = mu(), i = Ua(r);
			i.payload = t, n != null && (i.callback = n), t = Wa(e, i, r), t !== null && (gu(t, e, r), Ga(t, e, r));
		},
		enqueueReplaceState: function(e, t, n) {
			e = e._reactInternals;
			var r = mu(), i = Ua(r);
			i.tag = 1, i.payload = t, n != null && (i.callback = n), t = Wa(e, i, r), t !== null && (gu(t, e, r), Ga(t, e, r));
		},
		enqueueForceUpdate: function(e, t) {
			e = e._reactInternals;
			var n = mu(), r = Ua(n);
			r.tag = 2, t != null && (r.callback = t), t = Wa(e, r, n), t !== null && (gu(t, e, n), Ga(t, e, n));
		}
	};
	function Ws(e, t, n, r, i, a, o) {
		return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, a, o) : t.prototype && t.prototype.isPureReactComponent ? !Ar(n, r) || !Ar(i, a) : !0;
	}
	function Gs(e, t, n, r) {
		e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && U.enqueueReplaceState(t, t.state, null);
	}
	function W(e, t) {
		var n = t;
		if ("ref" in t) for (var r in n = {}, t) r !== "ref" && (n[r] = t[r]);
		if (e = e.defaultProps) for (var i in n === t && (n = h({}, n)), e) n[i] === void 0 && (n[i] = e[i]);
		return n;
	}
	function Ks(e) {
		ei(e);
	}
	function qs(e) {
		console.error(e);
	}
	function Js(e) {
		ei(e);
	}
	function Ys(e, t) {
		try {
			var n = e.onUncaughtError;
			n(t.value, { componentStack: t.stack });
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function Xs(e, t, n) {
		try {
			var r = e.onCaughtError;
			r(n.value, {
				componentStack: n.stack,
				errorBoundary: t.tag === 1 ? t.stateNode : null
			});
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function Zs(e, t, n) {
		return n = Ua(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
			Ys(e, t);
		}, n;
	}
	function Qs(e) {
		return e = Ua(e), e.tag = 3, e;
	}
	function $s(e, t, n, r) {
		var i = n.type.getDerivedStateFromError;
		if (typeof i == "function") {
			var a = r.value;
			e.payload = function() {
				return i(a);
			}, e.callback = function() {
				Xs(t, n, r);
			};
		}
		var o = n.stateNode;
		o !== null && typeof o.componentDidCatch == "function" && (e.callback = function() {
			Xs(t, n, r), typeof i != "function" && (iu === null ? iu = new Set([this]) : iu.add(this));
			var e = r.stack;
			this.componentDidCatch(r.value, { componentStack: e === null ? "" : e });
		});
	}
	function ec(e, t, n, r, a) {
		if (n.flags |= 32768, typeof r == "object" && r && typeof r.then == "function") {
			if (t = n.alternate, t !== null && ea(t, n, a, !0), n = ro.current, n !== null) {
				switch (n.tag) {
					case 31:
					case 13: return io === null ? Ou() : n.alternate === null && Gl === 0 && (Gl = 3), n.flags &= -257, n.flags |= 65536, n.lanes = a, r === Ea ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = new Set([r]) : t.add(r), Ku(e, r, a)), !1;
					case 22: return n.flags |= 65536, r === Ea ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
						transitions: null,
						markerInstances: null,
						retryQueue: new Set([r])
					}, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = new Set([r]) : n.add(r)), Ku(e, r, a)), !1;
				}
				throw Error(i(435, n.tag));
			}
			return Ku(e, r, a), Ou(), !1;
		}
		if (L) return t = ro.current, t === null ? (r !== zi && (t = Error(i(423), { cause: r }), Ki(Si(t, n))), e = e.current.alternate, e.flags |= 65536, a &= -a, e.lanes |= a, r = Si(r, n), a = Zs(e.stateNode, r, a), Ka(e, a), Gl !== 4 && (Gl = 2)) : (!(t.flags & 65536) && (t.flags |= 256), t.flags |= 65536, t.lanes = a, r !== zi && (e = Error(i(422), { cause: r }), Ki(Si(e, n)))), !1;
		var o = Error(i(520), { cause: r });
		if (o = Si(o, n), Zl === null ? Zl = [o] : Zl.push(o), Gl !== 4 && (Gl = 2), t === null) return !0;
		r = Si(r, n), n = t;
		do {
			switch (n.tag) {
				case 3: return n.flags |= 65536, e = a & -a, n.lanes |= e, e = Zs(n.stateNode, r, e), Ka(n, e), !1;
				case 1: if (t = n.type, o = n.stateNode, !(n.flags & 128) && (typeof t.getDerivedStateFromError == "function" || o !== null && typeof o.componentDidCatch == "function" && (iu === null || !iu.has(o)))) return n.flags |= 65536, a &= -a, n.lanes |= a, a = Qs(a), $s(a, e, n, r), Ka(n, a), !1;
			}
			n = n.return;
		} while (n !== null);
		return !1;
	}
	var tc = Error(i(461)), nc = !1;
	function rc(e, t, n, r) {
		t.child = e === null ? za(t, null, n, r) : Ra(t, e.child, n, r);
	}
	function ic(e, t, n, r, i) {
		n = n.render;
		var a = t.ref;
		if ("ref" in r) {
			var o = {};
			for (var s in r) s !== "ref" && (o[s] = r[s]);
		} else o = r;
		return na(t), r = Co(e, t, n, o, a, i), s = Do(), e !== null && !nc ? (Oo(e, t, i), Oc(e, t, i)) : (L && s && Pi(t), t.flags |= 1, rc(e, t, r, i), t.child);
	}
	function ac(e, t, n, r, i) {
		if (e === null) {
			var a = n.type;
			return typeof a == "function" && !pi(a) && a.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = a, oc(e, t, a, r, i)) : (e = gi(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
		}
		if (a = e.child, !kc(e, i)) {
			var o = a.memoizedProps;
			if (n = n.compare, n = n === null ? Ar : n, n(o, r) && e.ref === t.ref) return Oc(e, t, i);
		}
		return t.flags |= 1, e = mi(a, r), e.ref = t.ref, e.return = t, t.child = e;
	}
	function oc(e, t, n, r, i) {
		if (e !== null) {
			var a = e.memoizedProps;
			if (Ar(a, r) && e.ref === t.ref) if (nc = !1, t.pendingProps = r = a, kc(e, i)) e.flags & 131072 && (nc = !0);
			else return t.lanes = e.lanes, Oc(e, t, i);
		}
		return mc(e, t, n, r, i);
	}
	function sc(e, t, n, r) {
		var i = r.children, a = e === null ? null : e.memoizedState;
		if (e === null && t.stateNode === null && (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), r.mode === "hidden") {
			if (t.flags & 128) {
				if (a = a === null ? n : a.baseLanes | n, e !== null) {
					for (r = t.child = e.child, i = 0; r !== null;) i = i | r.lanes | r.childLanes, r = r.sibling;
					r = i & ~a;
				} else r = 0, t.child = null;
				return lc(e, t, a, n, r);
			}
			if (n & 536870912) t.memoizedState = {
				baseLanes: 0,
				cachePool: null
			}, e !== null && Sa(t, a === null ? null : a.cachePool), a === null ? to() : eo(t, a), so(t);
			else return r = t.lanes = 536870912, lc(e, t, a === null ? n : a.baseLanes | n, n, r);
		} else a === null ? (e !== null && Sa(t, null), to(), co(t)) : (Sa(t, a.cachePool), eo(t, a), co(t), t.memoizedState = null);
		return rc(e, t, i, n), t.child;
	}
	function cc(e, t) {
		return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), t.sibling;
	}
	function lc(e, t, n, r, i) {
		var a = xa();
		return a = a === null ? null : {
			parent: la._currentValue,
			pool: a
		}, t.memoizedState = {
			baseLanes: n,
			cachePool: a
		}, e !== null && Sa(t, null), to(), so(t), e !== null && ea(e, t, r, !0), t.childLanes = i, null;
	}
	function uc(e, t) {
		return t = Cc({
			mode: t.mode,
			children: t.children
		}, e.mode), t.ref = e.ref, e.child = t, t.return = e, t;
	}
	function dc(e, t, n) {
		return Ra(t, e.child, null, n), e = uc(t, t.pendingProps), e.flags |= 2, lo(t), t.memoizedState = null, e;
	}
	function fc(e, t, n) {
		var r = t.pendingProps, a = (t.flags & 128) != 0;
		if (t.flags &= -129, e === null) {
			if (L) {
				if (r.mode === "hidden") return e = uc(t, r), t.lanes = 536870912, cc(null, e);
				if (oo(t), (e = I) ? (e = af(e, Ri), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: ki === null ? null : {
						id: Ai,
						overflow: ji
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = yi(e), n.return = t, t.child = n, F = t, I = null)) : e = null, e === null) throw Bi(t);
				return t.lanes = 536870912, null;
			}
			return uc(t, r);
		}
		var o = e.memoizedState;
		if (o !== null) {
			var s = o.dehydrated;
			if (oo(t), a) if (t.flags & 256) t.flags &= -257, t = dc(e, t, n);
			else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;
			else throw Error(i(558));
			else if (nc || ea(e, t, n, !1), a = (n & e.childLanes) !== 0, nc || a) {
				if (r = K, r !== null && (s = lt(r, n), s !== 0 && s !== o.retryLane)) throw o.retryLane = s, si(e, s), gu(r, e, s), tc;
				Ou(), t = dc(e, t, n);
			} else e = o.treeContext, I = lf(s.nextSibling), F = t, L = !0, Li = null, Ri = !1, e !== null && Ii(t, e), t = uc(t, r), t.flags |= 4096;
			return t;
		}
		return e = mi(e.child, {
			mode: r.mode,
			children: r.children
		}), e.ref = t.ref, t.child = e, e.return = t, e;
	}
	function pc(e, t) {
		var n = t.ref;
		if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
		else {
			if (typeof n != "function" && typeof n != "object") throw Error(i(284));
			(e === null || e.ref !== n) && (t.flags |= 4194816);
		}
	}
	function mc(e, t, n, r, i) {
		return na(t), n = Co(e, t, n, r, void 0, i), r = Do(), e !== null && !nc ? (Oo(e, t, i), Oc(e, t, i)) : (L && r && Pi(t), t.flags |= 1, rc(e, t, n, i), t.child);
	}
	function hc(e, t, n, r, i, a) {
		return na(t), t.updateQueue = null, n = To(t, r, n, i), wo(e), r = Do(), e !== null && !nc ? (Oo(e, t, a), Oc(e, t, a)) : (L && r && Pi(t), t.flags |= 1, rc(e, t, n, a), t.child);
	}
	function gc(e, t, n, r, i) {
		if (na(t), t.stateNode === null) {
			var a = ui, o = n.contextType;
			typeof o == "object" && o && (a = ra(o)), a = new n(r, a), t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, a.updater = U, t.stateNode = a, a._reactInternals = t, a = t.stateNode, a.props = r, a.state = t.memoizedState, a.refs = {}, Va(t), o = n.contextType, a.context = typeof o == "object" && o ? ra(o) : ui, a.state = t.memoizedState, o = n.getDerivedStateFromProps, typeof o == "function" && (Us(t, n, o, r), a.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (o = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), o !== a.state && U.enqueueReplaceState(a, a.state, null), Ya(t, r, a, i), Ja(), a.state = t.memoizedState), typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !0;
		} else if (e === null) {
			a = t.stateNode;
			var s = t.memoizedProps, c = W(n, s);
			a.props = c;
			var l = a.context, u = n.contextType;
			o = ui, typeof u == "object" && u && (o = ra(u));
			var d = n.getDerivedStateFromProps;
			u = typeof d == "function" || typeof a.getSnapshotBeforeUpdate == "function", s = t.pendingProps !== s, u || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (s || l !== o) && Gs(t, a, r, o), Ba = !1;
			var f = t.memoizedState;
			a.state = f, Ya(t, r, a, i), Ja(), l = t.memoizedState, s || f !== l || Ba ? (typeof d == "function" && (Us(t, n, d, r), l = t.memoizedState), (c = Ba || Ws(t, n, c, r, f, l, o)) ? (u || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = l), a.props = r, a.state = l, a.context = o, r = c) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
		} else {
			a = t.stateNode, Ha(e, t), o = t.memoizedProps, u = W(n, o), a.props = u, d = t.pendingProps, f = a.context, l = n.contextType, c = ui, typeof l == "object" && l && (c = ra(l)), s = n.getDerivedStateFromProps, (l = typeof s == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (o !== d || f !== c) && Gs(t, a, r, c), Ba = !1, f = t.memoizedState, a.state = f, Ya(t, r, a, i), Ja();
			var p = t.memoizedState;
			o !== d || f !== p || Ba || e !== null && e.dependencies !== null && ta(e.dependencies) ? (typeof s == "function" && (Us(t, n, s, r), p = t.memoizedState), (u = Ba || Ws(t, n, u, r, f, p, c) || e !== null && e.dependencies !== null && ta(e.dependencies)) ? (l || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, p, c), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, p, c)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = p), a.props = r, a.state = p, a.context = c, r = u) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1);
		}
		return a = r, pc(e, t), r = (t.flags & 128) != 0, a || r ? (a = t.stateNode, n = r && typeof n.getDerivedStateFromError != "function" ? null : a.render(), t.flags |= 1, e !== null && r ? (t.child = Ra(t, e.child, null, i), t.child = Ra(t, null, n, i)) : rc(e, t, n, i), t.memoizedState = a.state, e = t.child) : e = Oc(e, t, i), e;
	}
	function _c(e, t, n, r) {
		return Wi(), t.flags |= 256, rc(e, t, n, r), t.child;
	}
	var vc = {
		dehydrated: null,
		treeContext: null,
		retryLane: 0,
		hydrationErrors: null
	};
	function yc(e) {
		return {
			baseLanes: e,
			cachePool: Ca()
		};
	}
	function bc(e, t, n) {
		return e = e === null ? 0 : e.childLanes & ~n, t && (e |= Yl), e;
	}
	function xc(e, t, n) {
		var r = t.pendingProps, a = !1, o = (t.flags & 128) != 0, s;
		if ((s = o) || (s = e !== null && e.memoizedState === null ? !1 : (uo.current & 2) != 0), s && (a = !0, t.flags &= -129), s = (t.flags & 32) != 0, t.flags &= -33, e === null) {
			if (L) {
				if (a ? ao(t) : co(t), (e = I) ? (e = af(e, Ri), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: ki === null ? null : {
						id: Ai,
						overflow: ji
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = yi(e), n.return = t, t.child = n, F = t, I = null)) : e = null, e === null) throw Bi(t);
				return sf(e) ? t.lanes = 32 : t.lanes = 536870912, null;
			}
			var c = r.children;
			return r = r.fallback, a ? (co(t), a = t.mode, c = Cc({
				mode: "hidden",
				children: c
			}, a), r = _i(r, a, n, null), c.return = t, r.return = t, c.sibling = r, t.child = c, r = t.child, r.memoizedState = yc(n), r.childLanes = bc(e, s, n), t.memoizedState = vc, cc(null, r)) : (ao(t), Sc(t, c));
		}
		var l = e.memoizedState;
		if (l !== null && (c = l.dehydrated, c !== null)) {
			if (o) t.flags & 256 ? (ao(t), t.flags &= -257, t = wc(e, t, n)) : t.memoizedState === null ? (co(t), c = r.fallback, a = t.mode, r = Cc({
				mode: "visible",
				children: r.children
			}, a), c = _i(c, a, n, null), c.flags |= 2, r.return = t, c.return = t, r.sibling = c, t.child = r, Ra(t, e.child, null, n), r = t.child, r.memoizedState = yc(n), r.childLanes = bc(e, s, n), t.memoizedState = vc, t = cc(null, r)) : (co(t), t.child = e.child, t.flags |= 128, t = null);
			else if (ao(t), sf(c)) {
				if (s = c.nextSibling && c.nextSibling.dataset, s) var u = s.dgst;
				s = u, r = Error(i(419)), r.stack = "", r.digest = s, Ki({
					value: r,
					source: null,
					stack: null
				}), t = wc(e, t, n);
			} else if (nc || ea(e, t, n, !1), s = (n & e.childLanes) !== 0, nc || s) {
				if (s = K, s !== null && (r = lt(s, n), r !== 0 && r !== l.retryLane)) throw l.retryLane = r, si(e, r), gu(s, e, r), tc;
				of(c) || Ou(), t = wc(e, t, n);
			} else of(c) ? (t.flags |= 192, t.child = e.child, t = null) : (e = l.treeContext, I = lf(c.nextSibling), F = t, L = !0, Li = null, Ri = !1, e !== null && Ii(t, e), t = Sc(t, r.children), t.flags |= 4096);
			return t;
		}
		return a ? (co(t), c = r.fallback, a = t.mode, l = e.child, u = l.sibling, r = mi(l, {
			mode: "hidden",
			children: r.children
		}), r.subtreeFlags = l.subtreeFlags & 65011712, u === null ? (c = _i(c, a, n, null), c.flags |= 2) : c = mi(u, c), c.return = t, r.return = t, r.sibling = c, t.child = r, cc(null, r), r = t.child, c = e.child.memoizedState, c === null ? c = yc(n) : (a = c.cachePool, a === null ? a = Ca() : (l = la._currentValue, a = a.parent === l ? a : {
			parent: l,
			pool: l
		}), c = {
			baseLanes: c.baseLanes | n,
			cachePool: a
		}), r.memoizedState = c, r.childLanes = bc(e, s, n), t.memoizedState = vc, cc(e.child, r)) : (ao(t), n = e.child, e = n.sibling, n = mi(n, {
			mode: "visible",
			children: r.children
		}), n.return = t, n.sibling = null, e !== null && (s = t.deletions, s === null ? (t.deletions = [e], t.flags |= 16) : s.push(e)), t.child = n, t.memoizedState = null, n);
	}
	function Sc(e, t) {
		return t = Cc({
			mode: "visible",
			children: t
		}, e.mode), t.return = e, e.child = t;
	}
	function Cc(e, t) {
		return e = fi(22, e, null, t), e.lanes = 0, e;
	}
	function wc(e, t, n) {
		return Ra(t, e.child, null, n), e = Sc(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
	}
	function Tc(e, t, n) {
		e.lanes |= t;
		var r = e.alternate;
		r !== null && (r.lanes |= t), Qi(e.return, t, n);
	}
	function Ec(e, t, n, r, i, a) {
		var o = e.memoizedState;
		o === null ? e.memoizedState = {
			isBackwards: t,
			rendering: null,
			renderingStartTime: 0,
			last: r,
			tail: n,
			tailMode: i,
			treeForkCount: a
		} : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = i, o.treeForkCount = a);
	}
	function Dc(e, t, n) {
		var r = t.pendingProps, i = r.revealOrder, a = r.tail;
		r = r.children;
		var o = uo.current, s = (o & 2) != 0;
		if (s ? (o = o & 1 | 2, t.flags |= 128) : o &= 1, O(uo, o), rc(e, t, r, n), r = L ? Ei : 0, !s && e !== null && e.flags & 128) a: for (e = t.child; e !== null;) {
			if (e.tag === 13) e.memoizedState !== null && Tc(e, n, t);
			else if (e.tag === 19) Tc(e, n, t);
			else if (e.child !== null) {
				e.child.return = e, e = e.child;
				continue;
			}
			if (e === t) break a;
			for (; e.sibling === null;) {
				if (e.return === null || e.return === t) break a;
				e = e.return;
			}
			e.sibling.return = e.return, e = e.sibling;
		}
		switch (i) {
			case "forwards":
				for (n = t.child, i = null; n !== null;) e = n.alternate, e !== null && fo(e) === null && (i = n), n = n.sibling;
				n = i, n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), Ec(t, !1, i, n, a, r);
				break;
			case "backwards":
			case "unstable_legacy-backwards":
				for (n = null, i = t.child, t.child = null; i !== null;) {
					if (e = i.alternate, e !== null && fo(e) === null) {
						t.child = i;
						break;
					}
					e = i.sibling, i.sibling = n, n = i, i = e;
				}
				Ec(t, !0, n, null, a, r);
				break;
			case "together":
				Ec(t, !1, null, null, void 0, r);
				break;
			default: t.memoizedState = null;
		}
		return t.child;
	}
	function Oc(e, t, n) {
		if (e !== null && (t.dependencies = e.dependencies), Kl |= t.lanes, (n & t.childLanes) === 0) if (e !== null) {
			if (ea(e, t, n, !1), (n & t.childLanes) === 0) return null;
		} else return null;
		if (e !== null && t.child !== e.child) throw Error(i(153));
		if (t.child !== null) {
			for (e = t.child, n = mi(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = mi(e, e.pendingProps), n.return = t;
			n.sibling = null;
		}
		return t.child;
	}
	function kc(e, t) {
		return (e.lanes & t) === 0 ? (e = e.dependencies, !!(e !== null && ta(e))) : !0;
	}
	function Ac(e, t, n) {
		switch (t.tag) {
			case 3:
				ye(t, t.stateNode.containerInfo), Xi(t, la, e.memoizedState.cache), Wi();
				break;
			case 27:
			case 5:
				xe(t);
				break;
			case 4:
				ye(t, t.stateNode.containerInfo);
				break;
			case 10:
				Xi(t, t.type, t.memoizedProps.value);
				break;
			case 31:
				if (t.memoizedState !== null) return t.flags |= 128, oo(t), null;
				break;
			case 13:
				var r = t.memoizedState;
				if (r !== null) return r.dehydrated === null ? (n & t.child.childLanes) === 0 ? (ao(t), e = Oc(e, t, n), e === null ? null : e.sibling) : xc(e, t, n) : (ao(t), t.flags |= 128, null);
				ao(t);
				break;
			case 19:
				var i = (e.flags & 128) != 0;
				if (r = (n & t.childLanes) !== 0, r ||= (ea(e, t, n, !1), (n & t.childLanes) !== 0), i) {
					if (r) return Dc(e, t, n);
					t.flags |= 128;
				}
				if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), O(uo, uo.current), r) break;
				return null;
			case 22: return t.lanes = 0, sc(e, t, n, t.pendingProps);
			case 24: Xi(t, la, e.memoizedState.cache);
		}
		return Oc(e, t, n);
	}
	function jc(e, t, n) {
		if (e !== null) if (e.memoizedProps !== t.pendingProps) nc = !0;
		else {
			if (!kc(e, n) && !(t.flags & 128)) return nc = !1, Ac(e, t, n);
			nc = !!(e.flags & 131072);
		}
		else nc = !1, L && t.flags & 1048576 && Ni(t, Ei, t.index);
		switch (t.lanes = 0, t.tag) {
			case 16:
				a: {
					var r = t.pendingProps;
					if (e = Oa(t.elementType), t.type = e, typeof e == "function") pi(e) ? (r = W(e, r), t.tag = 1, t = gc(null, t, e, r, n)) : (t.tag = 0, t = mc(null, t, e, r, n));
					else {
						if (e != null) {
							var a = e.$$typeof;
							if (a === w) {
								t.tag = 11, t = ic(null, t, e, r, n);
								break a;
							} else if (a === ne) {
								t.tag = 14, t = ac(null, t, e, r, n);
								break a;
							}
						}
						throw t = ce(e) || e, Error(i(306, t, ""));
					}
				}
				return t;
			case 0: return mc(e, t, t.type, t.pendingProps, n);
			case 1: return r = t.type, a = W(r, t.pendingProps), gc(e, t, r, a, n);
			case 3:
				a: {
					if (ye(t, t.stateNode.containerInfo), e === null) throw Error(i(387));
					r = t.pendingProps;
					var o = t.memoizedState;
					a = o.element, Ha(e, t), Ya(t, r, null, n);
					var s = t.memoizedState;
					if (r = s.cache, Xi(t, la, r), r !== o.cache && $i(t, [la], n, !0), Ja(), r = s.element, o.isDehydrated) if (o = {
						element: r,
						isDehydrated: !1,
						cache: s.cache
					}, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
						t = _c(e, t, r, n);
						break a;
					} else if (r !== a) {
						a = Si(Error(i(424)), t), Ki(a), t = _c(e, t, r, n);
						break a;
					} else {
						switch (e = t.stateNode.containerInfo, e.nodeType) {
							case 9:
								e = e.body;
								break;
							default: e = e.nodeName === "HTML" ? e.ownerDocument.body : e;
						}
						for (I = lf(e.firstChild), F = t, L = !0, Li = null, Ri = !0, n = za(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 4096, n = n.sibling;
					}
					else {
						if (Wi(), r === a) {
							t = Oc(e, t, n);
							break a;
						}
						rc(e, t, r, n);
					}
					t = t.child;
				}
				return t;
			case 26: return pc(e, t), e === null ? (n = Af(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : L || (n = t.type, e = t.pendingProps, r = Vd(_e.current).createElement(n), r[ht] = t, r[gt] = e, Fd(r, n, e), Dt(r), t.stateNode = r) : t.memoizedState = Af(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
			case 27: return xe(t), e === null && L && (r = t.stateNode = pf(t.type, t.pendingProps, _e.current), F = t, Ri = !0, a = I, Qd(t.type) ? (uf = a, I = lf(r.firstChild)) : I = a), rc(e, t, t.pendingProps.children, n), pc(e, t), e === null && (t.flags |= 4194304), t.child;
			case 5: return e === null && L && ((a = r = I) && (r = nf(r, t.type, t.pendingProps, Ri), r === null ? a = !1 : (t.stateNode = r, F = t, I = lf(r.firstChild), Ri = !1, a = !0)), a || Bi(t)), xe(t), a = t.type, o = t.pendingProps, s = e === null ? null : e.memoizedProps, r = o.children, Wd(a, o) ? r = null : s !== null && Wd(a, s) && (t.flags |= 32), t.memoizedState !== null && (a = Co(e, t, Eo, null, null, n), $f._currentValue = a), pc(e, t), rc(e, t, r, n), t.child;
			case 6: return e === null && L && ((e = n = I) && (n = rf(n, t.pendingProps, Ri), n === null ? e = !1 : (t.stateNode = n, F = t, I = null, e = !0)), e || Bi(t)), null;
			case 13: return xc(e, t, n);
			case 4: return ye(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = Ra(t, null, r, n) : rc(e, t, r, n), t.child;
			case 11: return ic(e, t, t.type, t.pendingProps, n);
			case 7: return rc(e, t, t.pendingProps, n), t.child;
			case 8: return rc(e, t, t.pendingProps.children, n), t.child;
			case 12: return rc(e, t, t.pendingProps.children, n), t.child;
			case 10: return r = t.pendingProps, Xi(t, t.type, r.value), rc(e, t, r.children, n), t.child;
			case 9: return a = t.type._context, r = t.pendingProps.children, na(t), a = ra(a), r = r(a), t.flags |= 1, rc(e, t, r, n), t.child;
			case 14: return ac(e, t, t.type, t.pendingProps, n);
			case 15: return oc(e, t, t.type, t.pendingProps, n);
			case 19: return Dc(e, t, n);
			case 31: return fc(e, t, n);
			case 22: return sc(e, t, n, t.pendingProps);
			case 24: return na(t), r = ra(la), e === null ? (a = xa(), a === null && (a = K, o = ua(), a.pooledCache = o, o.refCount++, o !== null && (a.pooledCacheLanes |= n), a = o), t.memoizedState = {
				parent: r,
				cache: a
			}, Va(t), Xi(t, la, a)) : ((e.lanes & n) !== 0 && (Ha(e, t), Ya(t, null, null, n), Ja()), a = e.memoizedState, o = t.memoizedState, a.parent === r ? (r = o.cache, Xi(t, la, r), r !== a.cache && $i(t, [la], n, !0)) : (a = {
				parent: r,
				cache: r
			}, t.memoizedState = a, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = a), Xi(t, la, r))), rc(e, t, t.pendingProps.children, n), t.child;
			case 29: throw t.pendingProps;
		}
		throw Error(i(156, t.tag));
	}
	function Mc(e) {
		e.flags |= 4;
	}
	function Nc(e, t, n, r, i) {
		if ((t = (e.mode & 32) != 0) && (t = !1), t) {
			if (e.flags |= 16777216, (i & 335544128) === i) if (e.stateNode.complete) e.flags |= 8192;
			else if (Tu()) e.flags |= 8192;
			else throw ka = Ea, R;
		} else e.flags &= -16777217;
	}
	function Pc(e, t) {
		if (t.type !== "stylesheet" || t.state.loading & 4) e.flags &= -16777217;
		else if (e.flags |= 16777216, !Gf(t)) if (Tu()) e.flags |= 8192;
		else throw ka = Ea, R;
	}
	function Fc(e, t) {
		t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag === 22 ? 536870912 : rt(), e.lanes |= t, Xl |= t);
	}
	function Ic(e, t) {
		if (!L) switch (e.tailMode) {
			case "hidden":
				t = e.tail;
				for (var n = null; t !== null;) t.alternate !== null && (n = t), t = t.sibling;
				n === null ? e.tail = null : n.sibling = null;
				break;
			case "collapsed":
				n = e.tail;
				for (var r = null; n !== null;) n.alternate !== null && (r = n), n = n.sibling;
				r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
		}
	}
	function Lc(e) {
		var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
		if (t) for (var i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 65011712, r |= i.flags & 65011712, i.return = e, i = i.sibling;
		else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
		return e.subtreeFlags |= r, e.childLanes = n, t;
	}
	function Rc(e, t, n) {
		var r = t.pendingProps;
		switch (Fi(t), t.tag) {
			case 16:
			case 15:
			case 0:
			case 11:
			case 7:
			case 8:
			case 12:
			case 9:
			case 14: return Lc(t), null;
			case 1: return Lc(t), null;
			case 3: return n = t.stateNode, r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), Zi(la), be(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (Ui(t) ? Mc(t) : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, Gi())), Lc(t), null;
			case 26:
				var a = t.type, o = t.memoizedState;
				return e === null ? (Mc(t), o === null ? (Lc(t), Nc(t, a, null, r, n)) : (Lc(t), Pc(t, o))) : o ? o === e.memoizedState ? (Lc(t), t.flags &= -16777217) : (Mc(t), Lc(t), Pc(t, o)) : (e = e.memoizedProps, e !== r && Mc(t), Lc(t), Nc(t, a, e, r, n)), null;
			case 27:
				if (Se(t), n = _e.current, a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && Mc(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return Lc(t), null;
					}
					e = he.current, Ui(t) ? Vi(t, e) : (e = pf(a, r, n), t.stateNode = e, Mc(t));
				}
				return Lc(t), null;
			case 5:
				if (Se(t), a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && Mc(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return Lc(t), null;
					}
					if (o = he.current, Ui(t)) Vi(t, o);
					else {
						var s = Vd(_e.current);
						switch (o) {
							case 1:
								o = s.createElementNS("http://www.w3.org/2000/svg", a);
								break;
							case 2:
								o = s.createElementNS("http://www.w3.org/1998/Math/MathML", a);
								break;
							default: switch (a) {
								case "svg":
									o = s.createElementNS("http://www.w3.org/2000/svg", a);
									break;
								case "math":
									o = s.createElementNS("http://www.w3.org/1998/Math/MathML", a);
									break;
								case "script":
									o = s.createElement("div"), o.innerHTML = "<script><\/script>", o = o.removeChild(o.firstChild);
									break;
								case "select":
									o = typeof r.is == "string" ? s.createElement("select", { is: r.is }) : s.createElement("select"), r.multiple ? o.multiple = !0 : r.size && (o.size = r.size);
									break;
								default: o = typeof r.is == "string" ? s.createElement(a, { is: r.is }) : s.createElement(a);
							}
						}
						o[ht] = t, o[gt] = r;
						a: for (s = t.child; s !== null;) {
							if (s.tag === 5 || s.tag === 6) o.appendChild(s.stateNode);
							else if (s.tag !== 4 && s.tag !== 27 && s.child !== null) {
								s.child.return = s, s = s.child;
								continue;
							}
							if (s === t) break a;
							for (; s.sibling === null;) {
								if (s.return === null || s.return === t) break a;
								s = s.return;
							}
							s.sibling.return = s.return, s = s.sibling;
						}
						t.stateNode = o;
						a: switch (Fd(o, a, r), a) {
							case "button":
							case "input":
							case "select":
							case "textarea":
								r = !!r.autoFocus;
								break a;
							case "img":
								r = !0;
								break a;
							default: r = !1;
						}
						r && Mc(t);
					}
				}
				return Lc(t), Nc(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n), null;
			case 6:
				if (e && t.stateNode != null) e.memoizedProps !== r && Mc(t);
				else {
					if (typeof r != "string" && t.stateNode === null) throw Error(i(166));
					if (e = _e.current, Ui(t)) {
						if (e = t.stateNode, n = t.memoizedProps, r = null, a = F, a !== null) switch (a.tag) {
							case 27:
							case 5: r = a.memoizedProps;
						}
						e[ht] = t, e = !!(e.nodeValue === n || r !== null && !0 === r.suppressHydrationWarning || Nd(e.nodeValue, n)), e || Bi(t, !0);
					} else e = Vd(e).createTextNode(r), e[ht] = t, t.stateNode = e;
				}
				return Lc(t), null;
			case 31:
				if (n = t.memoizedState, e === null || e.memoizedState !== null) {
					if (r = Ui(t), n !== null) {
						if (e === null) {
							if (!r) throw Error(i(318));
							if (e = t.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(557));
							e[ht] = t;
						} else Wi(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						Lc(t), e = !1;
					} else n = Gi(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
					if (!e) return t.flags & 256 ? (lo(t), t) : (lo(t), null);
					if (t.flags & 128) throw Error(i(558));
				}
				return Lc(t), null;
			case 13:
				if (r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
					if (a = Ui(t), r !== null && r.dehydrated !== null) {
						if (e === null) {
							if (!a) throw Error(i(318));
							if (a = t.memoizedState, a = a === null ? null : a.dehydrated, !a) throw Error(i(317));
							a[ht] = t;
						} else Wi(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						Lc(t), a = !1;
					} else a = Gi(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), a = !0;
					if (!a) return t.flags & 256 ? (lo(t), t) : (lo(t), null);
				}
				return lo(t), t.flags & 128 ? (t.lanes = n, t) : (n = r !== null, e = e !== null && e.memoizedState !== null, n && (r = t.child, a = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (a = r.alternate.memoizedState.cachePool.pool), o = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (o = r.memoizedState.cachePool.pool), o !== a && (r.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), Fc(t, t.updateQueue), Lc(t), null);
			case 4: return be(), e === null && Cd(t.stateNode.containerInfo), Lc(t), null;
			case 10: return Zi(t.type), Lc(t), null;
			case 19:
				if (me(uo), r = t.memoizedState, r === null) return Lc(t), null;
				if (a = (t.flags & 128) != 0, o = r.rendering, o === null) if (a) Ic(r, !1);
				else {
					if (Gl !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null;) {
						if (o = fo(e), o !== null) {
							for (t.flags |= 128, Ic(r, !1), e = o.updateQueue, t.updateQueue = e, Fc(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null;) hi(n, e), n = n.sibling;
							return O(uo, uo.current & 1 | 2), L && Mi(t, r.treeForkCount), t.child;
						}
						e = e.sibling;
					}
					r.tail !== null && Fe() > nu && (t.flags |= 128, a = !0, Ic(r, !1), t.lanes = 4194304);
				}
				else {
					if (!a) if (e = fo(o), e !== null) {
						if (t.flags |= 128, a = !0, e = e.updateQueue, t.updateQueue = e, Fc(t, e), Ic(r, !0), r.tail === null && r.tailMode === "hidden" && !o.alternate && !L) return Lc(t), null;
					} else 2 * Fe() - r.renderingStartTime > nu && n !== 536870912 && (t.flags |= 128, a = !0, Ic(r, !1), t.lanes = 4194304);
					r.isBackwards ? (o.sibling = t.child, t.child = o) : (e = r.last, e === null ? t.child = o : e.sibling = o, r.last = o);
				}
				return r.tail === null ? (Lc(t), null) : (e = r.tail, r.rendering = e, r.tail = e.sibling, r.renderingStartTime = Fe(), e.sibling = null, n = uo.current, O(uo, a ? n & 1 | 2 : n & 1), L && Mi(t, r.treeForkCount), e);
			case 22:
			case 23: return lo(t), no(), r = t.memoizedState !== null, e === null ? r && (t.flags |= 8192) : e.memoizedState !== null !== r && (t.flags |= 8192), r ? n & 536870912 && !(t.flags & 128) && (Lc(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Lc(t), n = t.updateQueue, n !== null && Fc(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), r = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (r = t.memoizedState.cachePool.pool), r !== n && (t.flags |= 2048), e !== null && me(ba), null;
			case 24: return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), Zi(la), Lc(t), null;
			case 25: return null;
			case 30: return null;
		}
		throw Error(i(156, t.tag));
	}
	function zc(e, t) {
		switch (Fi(t), t.tag) {
			case 1: return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 3: return Zi(la), be(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
			case 26:
			case 27:
			case 5: return Se(t), null;
			case 31:
				if (t.memoizedState !== null) {
					if (lo(t), t.alternate === null) throw Error(i(340));
					Wi();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 13:
				if (lo(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
					if (t.alternate === null) throw Error(i(340));
					Wi();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 19: return me(uo), null;
			case 4: return be(), null;
			case 10: return Zi(t.type), null;
			case 22:
			case 23: return lo(t), no(), e !== null && me(ba), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 24: return Zi(la), null;
			case 25: return null;
			default: return null;
		}
	}
	function Bc(e, t) {
		switch (Fi(t), t.tag) {
			case 3:
				Zi(la), be();
				break;
			case 26:
			case 27:
			case 5:
				Se(t);
				break;
			case 4:
				be();
				break;
			case 31:
				t.memoizedState !== null && lo(t);
				break;
			case 13:
				lo(t);
				break;
			case 19:
				me(uo);
				break;
			case 10:
				Zi(t.type);
				break;
			case 22:
			case 23:
				lo(t), no(), e !== null && me(ba);
				break;
			case 24: Zi(la);
		}
	}
	function Vc(e, t) {
		try {
			var n = t.updateQueue, r = n === null ? null : n.lastEffect;
			if (r !== null) {
				var i = r.next;
				n = i;
				do {
					if ((n.tag & e) === e) {
						r = void 0;
						var a = n.create, o = n.inst;
						r = a(), o.destroy = r;
					}
					n = n.next;
				} while (n !== i);
			}
		} catch (e) {
			X(t, t.return, e);
		}
	}
	function Hc(e, t, n) {
		try {
			var r = t.updateQueue, i = r === null ? null : r.lastEffect;
			if (i !== null) {
				var a = i.next;
				r = a;
				do {
					if ((r.tag & e) === e) {
						var o = r.inst, s = o.destroy;
						if (s !== void 0) {
							o.destroy = void 0, i = t;
							var c = n, l = s;
							try {
								l();
							} catch (e) {
								X(i, c, e);
							}
						}
					}
					r = r.next;
				} while (r !== a);
			}
		} catch (e) {
			X(t, t.return, e);
		}
	}
	function Uc(e) {
		var t = e.updateQueue;
		if (t !== null) {
			var n = e.stateNode;
			try {
				Za(t, n);
			} catch (t) {
				X(e, e.return, t);
			}
		}
	}
	function Wc(e, t, n) {
		n.props = W(e.type, e.memoizedProps), n.state = e.memoizedState;
		try {
			n.componentWillUnmount();
		} catch (n) {
			X(e, t, n);
		}
	}
	function Gc(e, t) {
		try {
			var n = e.ref;
			if (n !== null) {
				switch (e.tag) {
					case 26:
					case 27:
					case 5:
						var r = e.stateNode;
						break;
					case 30:
						r = e.stateNode;
						break;
					default: r = e.stateNode;
				}
				typeof n == "function" ? e.refCleanup = n(r) : n.current = r;
			}
		} catch (n) {
			X(e, t, n);
		}
	}
	function Kc(e, t) {
		var n = e.ref, r = e.refCleanup;
		if (n !== null) if (typeof r == "function") try {
			r();
		} catch (n) {
			X(e, t, n);
		} finally {
			e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
		}
		else if (typeof n == "function") try {
			n(null);
		} catch (n) {
			X(e, t, n);
		}
		else n.current = null;
	}
	function qc(e) {
		var t = e.type, n = e.memoizedProps, r = e.stateNode;
		try {
			a: switch (t) {
				case "button":
				case "input":
				case "select":
				case "textarea":
					n.autoFocus && r.focus();
					break a;
				case "img": n.src ? r.src = n.src : n.srcSet && (r.srcset = n.srcSet);
			}
		} catch (t) {
			X(e, e.return, t);
		}
	}
	function Jc(e, t, n) {
		try {
			var r = e.stateNode;
			Id(r, e.type, n, t), r[gt] = t;
		} catch (t) {
			X(e, e.return, t);
		}
	}
	function Yc(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Qd(e.type) || e.tag === 4;
	}
	function Xc(e) {
		a: for (;;) {
			for (; e.sibling === null;) {
				if (e.return === null || Yc(e.return)) return null;
				e = e.return;
			}
			for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
				if (e.tag === 27 && Qd(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue a;
				e.child.return = e, e = e.child;
			}
			if (!(e.flags & 2)) return e.stateNode;
		}
	}
	function Zc(e, t, n) {
		var r = e.tag;
		if (r === 5 || r === 6) e = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(e, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(e), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = cn));
		else if (r !== 4 && (r === 27 && Qd(e.type) && (n = e.stateNode, t = null), e = e.child, e !== null)) for (Zc(e, t, n), e = e.sibling; e !== null;) Zc(e, t, n), e = e.sibling;
	}
	function Qc(e, t, n) {
		var r = e.tag;
		if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
		else if (r !== 4 && (r === 27 && Qd(e.type) && (n = e.stateNode), e = e.child, e !== null)) for (Qc(e, t, n), e = e.sibling; e !== null;) Qc(e, t, n), e = e.sibling;
	}
	function $c(e) {
		var t = e.stateNode, n = e.memoizedProps;
		try {
			for (var r = e.type, i = t.attributes; i.length;) t.removeAttributeNode(i[0]);
			Fd(t, r, n), t[ht] = e, t[gt] = n;
		} catch (t) {
			X(e, e.return, t);
		}
	}
	var el = !1, tl = !1, nl = !1, rl = typeof WeakSet == "function" ? WeakSet : Set, il = null;
	function al(e, t) {
		if (e = e.containerInfo, zd = cp, e = Pr(e), Fr(e)) {
			if ("selectionStart" in e) var n = {
				start: e.selectionStart,
				end: e.selectionEnd
			};
			else a: {
				n = (n = e.ownerDocument) && n.defaultView || window;
				var r = n.getSelection && n.getSelection();
				if (r && r.rangeCount !== 0) {
					n = r.anchorNode;
					var a = r.anchorOffset, o = r.focusNode;
					r = r.focusOffset;
					try {
						n.nodeType, o.nodeType;
					} catch {
						n = null;
						break a;
					}
					var s = 0, c = -1, l = -1, u = 0, d = 0, f = e, p = null;
					b: for (;;) {
						for (var m; f !== n || a !== 0 && f.nodeType !== 3 || (c = s + a), f !== o || r !== 0 && f.nodeType !== 3 || (l = s + r), f.nodeType === 3 && (s += f.nodeValue.length), (m = f.firstChild) !== null;) p = f, f = m;
						for (;;) {
							if (f === e) break b;
							if (p === n && ++u === a && (c = s), p === o && ++d === r && (l = s), (m = f.nextSibling) !== null) break;
							f = p, p = f.parentNode;
						}
						f = m;
					}
					n = c === -1 || l === -1 ? null : {
						start: c,
						end: l
					};
				} else n = null;
			}
			n ||= {
				start: 0,
				end: 0
			};
		} else n = null;
		for (Bd = {
			focusedElem: e,
			selectionRange: n
		}, cp = !1, il = t; il !== null;) if (t = il, e = t.child, t.subtreeFlags & 1028 && e !== null) e.return = t, il = e;
		else for (; il !== null;) {
			switch (t = il, o = t.alternate, e = t.flags, t.tag) {
				case 0:
					if (e & 4 && (e = t.updateQueue, e = e === null ? null : e.events, e !== null)) for (n = 0; n < e.length; n++) a = e[n], a.ref.impl = a.nextImpl;
					break;
				case 11:
				case 15: break;
				case 1:
					if (e & 1024 && o !== null) {
						e = void 0, n = t, a = o.memoizedProps, o = o.memoizedState, r = n.stateNode;
						try {
							var h = W(n.type, a);
							e = r.getSnapshotBeforeUpdate(h, o), r.__reactInternalSnapshotBeforeUpdate = e;
						} catch (e) {
							X(n, n.return, e);
						}
					}
					break;
				case 3:
					if (e & 1024) {
						if (e = t.stateNode.containerInfo, n = e.nodeType, n === 9) tf(e);
						else if (n === 1) switch (e.nodeName) {
							case "HEAD":
							case "HTML":
							case "BODY":
								tf(e);
								break;
							default: e.textContent = "";
						}
					}
					break;
				case 5:
				case 26:
				case 27:
				case 6:
				case 4:
				case 17: break;
				default: if (e & 1024) throw Error(i(163));
			}
			if (e = t.sibling, e !== null) {
				e.return = t.return, il = e;
				break;
			}
			il = t.return;
		}
	}
	function ol(e, t, n) {
		var r = n.flags;
		switch (n.tag) {
			case 0:
			case 11:
			case 15:
				xl(e, n), r & 4 && Vc(5, n);
				break;
			case 1:
				if (xl(e, n), r & 4) if (e = n.stateNode, t === null) try {
					e.componentDidMount();
				} catch (e) {
					X(n, n.return, e);
				}
				else {
					var i = W(n.type, t.memoizedProps);
					t = t.memoizedState;
					try {
						e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate);
					} catch (e) {
						X(n, n.return, e);
					}
				}
				r & 64 && Uc(n), r & 512 && Gc(n, n.return);
				break;
			case 3:
				if (xl(e, n), r & 64 && (e = n.updateQueue, e !== null)) {
					if (t = null, n.child !== null) switch (n.child.tag) {
						case 27:
						case 5:
							t = n.child.stateNode;
							break;
						case 1: t = n.child.stateNode;
					}
					try {
						Za(e, t);
					} catch (e) {
						X(n, n.return, e);
					}
				}
				break;
			case 27: t === null && r & 4 && $c(n);
			case 26:
			case 5:
				xl(e, n), t === null && r & 4 && qc(n), r & 512 && Gc(n, n.return);
				break;
			case 12:
				xl(e, n);
				break;
			case 31:
				xl(e, n), r & 4 && fl(e, n);
				break;
			case 13:
				xl(e, n), r & 4 && pl(e, n), r & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = Yu.bind(null, n), cf(e, n))));
				break;
			case 22:
				if (r = n.memoizedState !== null || el, !r) {
					t = t !== null && t.memoizedState !== null || tl, i = el;
					var a = tl;
					el = r, (tl = t) && !a ? Cl(e, n, (n.subtreeFlags & 8772) != 0) : xl(e, n), el = i, tl = a;
				}
				break;
			case 30: break;
			default: xl(e, n);
		}
	}
	function sl(e) {
		var t = e.alternate;
		t !== null && (e.alternate = null, sl(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && St(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
	}
	var cl = null, ll = !1;
	function ul(e, t, n) {
		for (n = n.child; n !== null;) dl(e, t, n), n = n.sibling;
	}
	function dl(e, t, n) {
		if (Ge && typeof Ge.onCommitFiberUnmount == "function") try {
			Ge.onCommitFiberUnmount(We, n);
		} catch {}
		switch (n.tag) {
			case 26:
				tl || Kc(n, t), ul(e, t, n), n.memoizedState ? n.memoizedState.count-- : n.stateNode && (n = n.stateNode, n.parentNode.removeChild(n));
				break;
			case 27:
				tl || Kc(n, t);
				var r = cl, i = ll;
				Qd(n.type) && (cl = n.stateNode, ll = !1), ul(e, t, n), mf(n.stateNode), cl = r, ll = i;
				break;
			case 5: tl || Kc(n, t);
			case 6:
				if (r = cl, i = ll, cl = null, ul(e, t, n), cl = r, ll = i, cl !== null) if (ll) try {
					(cl.nodeType === 9 ? cl.body : cl.nodeName === "HTML" ? cl.ownerDocument.body : cl).removeChild(n.stateNode);
				} catch (e) {
					X(n, t, e);
				}
				else try {
					cl.removeChild(n.stateNode);
				} catch (e) {
					X(n, t, e);
				}
				break;
			case 18:
				cl !== null && (ll ? (e = cl, $d(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, n.stateNode), Pp(e)) : $d(cl, n.stateNode));
				break;
			case 4:
				r = cl, i = ll, cl = n.stateNode.containerInfo, ll = !0, ul(e, t, n), cl = r, ll = i;
				break;
			case 0:
			case 11:
			case 14:
			case 15:
				Hc(2, n, t), tl || Hc(4, n, t), ul(e, t, n);
				break;
			case 1:
				tl || (Kc(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function" && Wc(n, t, r)), ul(e, t, n);
				break;
			case 21:
				ul(e, t, n);
				break;
			case 22:
				tl = (r = tl) || n.memoizedState !== null, ul(e, t, n), tl = r;
				break;
			default: ul(e, t, n);
		}
	}
	function fl(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
			e = e.dehydrated;
			try {
				Pp(e);
			} catch (e) {
				X(t, t.return, e);
			}
		}
	}
	function pl(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null)))) try {
			Pp(e);
		} catch (e) {
			X(t, t.return, e);
		}
	}
	function ml(e) {
		switch (e.tag) {
			case 31:
			case 13:
			case 19:
				var t = e.stateNode;
				return t === null && (t = e.stateNode = new rl()), t;
			case 22: return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new rl()), t;
			default: throw Error(i(435, e.tag));
		}
	}
	function hl(e, t) {
		var n = ml(e);
		t.forEach(function(t) {
			if (!n.has(t)) {
				n.add(t);
				var r = Xu.bind(null, e, t);
				t.then(r, r);
			}
		});
	}
	function gl(e, t) {
		var n = t.deletions;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var a = n[r], o = e, s = t, c = s;
			a: for (; c !== null;) {
				switch (c.tag) {
					case 27:
						if (Qd(c.type)) {
							cl = c.stateNode, ll = !1;
							break a;
						}
						break;
					case 5:
						cl = c.stateNode, ll = !1;
						break a;
					case 3:
					case 4:
						cl = c.stateNode.containerInfo, ll = !0;
						break a;
				}
				c = c.return;
			}
			if (cl === null) throw Error(i(160));
			dl(o, s, a), cl = null, ll = !1, o = a.alternate, o !== null && (o.return = null), a.return = null;
		}
		if (t.subtreeFlags & 13886) for (t = t.child; t !== null;) vl(t, e), t = t.sibling;
	}
	var _l = null;
	function vl(e, t) {
		var n = e.alternate, r = e.flags;
		switch (e.tag) {
			case 0:
			case 11:
			case 14:
			case 15:
				gl(t, e), yl(e), r & 4 && (Hc(3, e, e.return), Vc(3, e), Hc(5, e, e.return));
				break;
			case 1:
				gl(t, e), yl(e), r & 512 && (tl || n === null || Kc(n, n.return)), r & 64 && el && (e = e.updateQueue, e !== null && (r = e.callbacks, r !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? r : n.concat(r))));
				break;
			case 26:
				var a = _l;
				if (gl(t, e), yl(e), r & 512 && (tl || n === null || Kc(n, n.return)), r & 4) {
					var o = n === null ? null : n.memoizedState;
					if (r = e.memoizedState, n === null) if (r === null) if (e.stateNode === null) {
						a: {
							r = e.type, n = e.memoizedProps, a = a.ownerDocument || a;
							b: switch (r) {
								case "title":
									o = a.getElementsByTagName("title")[0], (!o || o[xt] || o[ht] || o.namespaceURI === "http://www.w3.org/2000/svg" || o.hasAttribute("itemprop")) && (o = a.createElement(r), a.head.insertBefore(o, a.querySelector("head > title"))), Fd(o, r, n), o[ht] = e, Dt(o), r = o;
									break a;
								case "link":
									var s = Hf("link", "href", a).get(r + (n.href || ""));
									if (s) {
										for (var c = 0; c < s.length; c++) if (o = s[c], o.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && o.getAttribute("rel") === (n.rel == null ? null : n.rel) && o.getAttribute("title") === (n.title == null ? null : n.title) && o.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
											s.splice(c, 1);
											break b;
										}
									}
									o = a.createElement(r), Fd(o, r, n), a.head.appendChild(o);
									break;
								case "meta":
									if (s = Hf("meta", "content", a).get(r + (n.content || ""))) {
										for (c = 0; c < s.length; c++) if (o = s[c], o.getAttribute("content") === (n.content == null ? null : "" + n.content) && o.getAttribute("name") === (n.name == null ? null : n.name) && o.getAttribute("property") === (n.property == null ? null : n.property) && o.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && o.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
											s.splice(c, 1);
											break b;
										}
									}
									o = a.createElement(r), Fd(o, r, n), a.head.appendChild(o);
									break;
								default: throw Error(i(468, r));
							}
							o[ht] = e, Dt(o), r = o;
						}
						e.stateNode = r;
					} else Uf(a, e.type, e.stateNode);
					else e.stateNode = Lf(a, r, e.memoizedProps);
					else o === r ? r === null && e.stateNode !== null && Jc(e, e.memoizedProps, n.memoizedProps) : (o === null ? n.stateNode !== null && (n = n.stateNode, n.parentNode.removeChild(n)) : o.count--, r === null ? Uf(a, e.type, e.stateNode) : Lf(a, r, e.memoizedProps));
				}
				break;
			case 27:
				gl(t, e), yl(e), r & 512 && (tl || n === null || Kc(n, n.return)), n !== null && r & 4 && Jc(e, e.memoizedProps, n.memoizedProps);
				break;
			case 5:
				if (gl(t, e), yl(e), r & 512 && (tl || n === null || Kc(n, n.return)), e.flags & 32) {
					a = e.stateNode;
					try {
						$t(a, "");
					} catch (t) {
						X(e, e.return, t);
					}
				}
				r & 4 && e.stateNode != null && (a = e.memoizedProps, Jc(e, a, n === null ? a : n.memoizedProps)), r & 1024 && (nl = !0);
				break;
			case 6:
				if (gl(t, e), yl(e), r & 4) {
					if (e.stateNode === null) throw Error(i(162));
					r = e.memoizedProps, n = e.stateNode;
					try {
						n.nodeValue = r;
					} catch (t) {
						X(e, e.return, t);
					}
				}
				break;
			case 3:
				if (Vf = null, a = _l, _l = _f(t.containerInfo), gl(t, e), _l = a, yl(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
					Pp(t.containerInfo);
				} catch (t) {
					X(e, e.return, t);
				}
				nl && (nl = !1, bl(e));
				break;
			case 4:
				r = _l, _l = _f(e.stateNode.containerInfo), gl(t, e), yl(e), _l = r;
				break;
			case 12:
				gl(t, e), yl(e);
				break;
			case 31:
				gl(t, e), yl(e), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, hl(e, r)));
				break;
			case 13:
				gl(t, e), yl(e), e.child.flags & 8192 && e.memoizedState !== null != (n !== null && n.memoizedState !== null) && (eu = Fe()), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, hl(e, r)));
				break;
			case 22:
				a = e.memoizedState !== null;
				var l = n !== null && n.memoizedState !== null, u = el, d = tl;
				if (el = u || a, tl = d || l, gl(t, e), tl = d, el = u, yl(e), r & 8192) a: for (t = e.stateNode, t._visibility = a ? t._visibility & -2 : t._visibility | 1, a && (n === null || l || el || tl || Sl(e)), n = null, t = e;;) {
					if (t.tag === 5 || t.tag === 26) {
						if (n === null) {
							l = n = t;
							try {
								if (o = l.stateNode, a) s = o.style, typeof s.setProperty == "function" ? s.setProperty("display", "none", "important") : s.display = "none";
								else {
									c = l.stateNode;
									var f = l.memoizedProps.style, p = f != null && f.hasOwnProperty("display") ? f.display : null;
									c.style.display = p == null || typeof p == "boolean" ? "" : ("" + p).trim();
								}
							} catch (e) {
								X(l, l.return, e);
							}
						}
					} else if (t.tag === 6) {
						if (n === null) {
							l = t;
							try {
								l.stateNode.nodeValue = a ? "" : l.memoizedProps;
							} catch (e) {
								X(l, l.return, e);
							}
						}
					} else if (t.tag === 18) {
						if (n === null) {
							l = t;
							try {
								var m = l.stateNode;
								a ? ef(m, !0) : ef(l.stateNode, !1);
							} catch (e) {
								X(l, l.return, e);
							}
						}
					} else if ((t.tag !== 22 && t.tag !== 23 || t.memoizedState === null || t === e) && t.child !== null) {
						t.child.return = t, t = t.child;
						continue;
					}
					if (t === e) break a;
					for (; t.sibling === null;) {
						if (t.return === null || t.return === e) break a;
						n === t && (n = null), t = t.return;
					}
					n === t && (n = null), t.sibling.return = t.return, t = t.sibling;
				}
				r & 4 && (r = e.updateQueue, r !== null && (n = r.retryQueue, n !== null && (r.retryQueue = null, hl(e, n))));
				break;
			case 19:
				gl(t, e), yl(e), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, hl(e, r)));
				break;
			case 30: break;
			case 21: break;
			default: gl(t, e), yl(e);
		}
	}
	function yl(e) {
		var t = e.flags;
		if (t & 2) {
			try {
				for (var n, r = e.return; r !== null;) {
					if (Yc(r)) {
						n = r;
						break;
					}
					r = r.return;
				}
				if (n == null) throw Error(i(160));
				switch (n.tag) {
					case 27:
						var a = n.stateNode;
						Qc(e, Xc(e), a);
						break;
					case 5:
						var o = n.stateNode;
						n.flags & 32 && ($t(o, ""), n.flags &= -33), Qc(e, Xc(e), o);
						break;
					case 3:
					case 4:
						var s = n.stateNode.containerInfo;
						Zc(e, Xc(e), s);
						break;
					default: throw Error(i(161));
				}
			} catch (t) {
				X(e, e.return, t);
			}
			e.flags &= -3;
		}
		t & 4096 && (e.flags &= -4097);
	}
	function bl(e) {
		if (e.subtreeFlags & 1024) for (e = e.child; e !== null;) {
			var t = e;
			bl(t), t.tag === 5 && t.flags & 1024 && t.stateNode.reset(), e = e.sibling;
		}
	}
	function xl(e, t) {
		if (t.subtreeFlags & 8772) for (t = t.child; t !== null;) ol(e, t.alternate, t), t = t.sibling;
	}
	function Sl(e) {
		for (e = e.child; e !== null;) {
			var t = e;
			switch (t.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					Hc(4, t, t.return), Sl(t);
					break;
				case 1:
					Kc(t, t.return);
					var n = t.stateNode;
					typeof n.componentWillUnmount == "function" && Wc(t, t.return, n), Sl(t);
					break;
				case 27: mf(t.stateNode);
				case 26:
				case 5:
					Kc(t, t.return), Sl(t);
					break;
				case 22:
					t.memoizedState === null && Sl(t);
					break;
				case 30:
					Sl(t);
					break;
				default: Sl(t);
			}
			e = e.sibling;
		}
	}
	function Cl(e, t, n) {
		for (n &&= (t.subtreeFlags & 8772) != 0, t = t.child; t !== null;) {
			var r = t.alternate, i = e, a = t, o = a.flags;
			switch (a.tag) {
				case 0:
				case 11:
				case 15:
					Cl(i, a, n), Vc(4, a);
					break;
				case 1:
					if (Cl(i, a, n), r = a, i = r.stateNode, typeof i.componentDidMount == "function") try {
						i.componentDidMount();
					} catch (e) {
						X(r, r.return, e);
					}
					if (r = a, i = r.updateQueue, i !== null) {
						var s = r.stateNode;
						try {
							var c = i.shared.hiddenCallbacks;
							if (c !== null) for (i.shared.hiddenCallbacks = null, i = 0; i < c.length; i++) Xa(c[i], s);
						} catch (e) {
							X(r, r.return, e);
						}
					}
					n && o & 64 && Uc(a), Gc(a, a.return);
					break;
				case 27: $c(a);
				case 26:
				case 5:
					Cl(i, a, n), n && r === null && o & 4 && qc(a), Gc(a, a.return);
					break;
				case 12:
					Cl(i, a, n);
					break;
				case 31:
					Cl(i, a, n), n && o & 4 && fl(i, a);
					break;
				case 13:
					Cl(i, a, n), n && o & 4 && pl(i, a);
					break;
				case 22:
					a.memoizedState === null && Cl(i, a, n), Gc(a, a.return);
					break;
				case 30: break;
				default: Cl(i, a, n);
			}
			t = t.sibling;
		}
	}
	function wl(e, t) {
		var n = null;
		e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && da(n));
	}
	function Tl(e, t) {
		e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && da(e));
	}
	function El(e, t, n, r) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) Dl(e, t, n, r), t = t.sibling;
	}
	function Dl(e, t, n, r) {
		var i = t.flags;
		switch (t.tag) {
			case 0:
			case 11:
			case 15:
				El(e, t, n, r), i & 2048 && Vc(9, t);
				break;
			case 1:
				El(e, t, n, r);
				break;
			case 3:
				El(e, t, n, r), i & 2048 && (e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && da(e)));
				break;
			case 12:
				if (i & 2048) {
					El(e, t, n, r), e = t.stateNode;
					try {
						var a = t.memoizedProps, o = a.id, s = a.onPostCommit;
						typeof s == "function" && s(o, t.alternate === null ? "mount" : "update", e.passiveEffectDuration, -0);
					} catch (e) {
						X(t, t.return, e);
					}
				} else El(e, t, n, r);
				break;
			case 31:
				El(e, t, n, r);
				break;
			case 13:
				El(e, t, n, r);
				break;
			case 23: break;
			case 22:
				a = t.stateNode, o = t.alternate, t.memoizedState === null ? a._visibility & 2 ? El(e, t, n, r) : (a._visibility |= 2, Ol(e, t, n, r, (t.subtreeFlags & 10256) != 0 || !1)) : a._visibility & 2 ? El(e, t, n, r) : kl(e, t), i & 2048 && wl(o, t);
				break;
			case 24:
				El(e, t, n, r), i & 2048 && Tl(t.alternate, t);
				break;
			default: El(e, t, n, r);
		}
	}
	function Ol(e, t, n, r, i) {
		for (i &&= (t.subtreeFlags & 10256) != 0 || !1, t = t.child; t !== null;) {
			var a = e, o = t, s = n, c = r, l = o.flags;
			switch (o.tag) {
				case 0:
				case 11:
				case 15:
					Ol(a, o, s, c, i), Vc(8, o);
					break;
				case 23: break;
				case 22:
					var u = o.stateNode;
					o.memoizedState === null ? (u._visibility |= 2, Ol(a, o, s, c, i)) : u._visibility & 2 ? Ol(a, o, s, c, i) : kl(a, o), i && l & 2048 && wl(o.alternate, o);
					break;
				case 24:
					Ol(a, o, s, c, i), i && l & 2048 && Tl(o.alternate, o);
					break;
				default: Ol(a, o, s, c, i);
			}
			t = t.sibling;
		}
	}
	function kl(e, t) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) {
			var n = e, r = t, i = r.flags;
			switch (r.tag) {
				case 22:
					kl(n, r), i & 2048 && wl(r.alternate, r);
					break;
				case 24:
					kl(n, r), i & 2048 && Tl(r.alternate, r);
					break;
				default: kl(n, r);
			}
			t = t.sibling;
		}
	}
	var Al = 8192;
	function jl(e, t, n) {
		if (e.subtreeFlags & Al) for (e = e.child; e !== null;) Ml(e, t, n), e = e.sibling;
	}
	function Ml(e, t, n) {
		switch (e.tag) {
			case 26:
				jl(e, t, n), e.flags & Al && e.memoizedState !== null && Kf(n, _l, e.memoizedState, e.memoizedProps);
				break;
			case 5:
				jl(e, t, n);
				break;
			case 3:
			case 4:
				var r = _l;
				_l = _f(e.stateNode.containerInfo), jl(e, t, n), _l = r;
				break;
			case 22:
				e.memoizedState === null && (r = e.alternate, r !== null && r.memoizedState !== null ? (r = Al, Al = 16777216, jl(e, t, n), Al = r) : jl(e, t, n));
				break;
			default: jl(e, t, n);
		}
	}
	function Nl(e) {
		var t = e.alternate;
		if (t !== null && (e = t.child, e !== null)) {
			t.child = null;
			do
				t = e.sibling, e.sibling = null, e = t;
			while (e !== null);
		}
	}
	function Pl(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				il = r, Ll(r, e);
			}
			Nl(e);
		}
		if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) Fl(e), e = e.sibling;
	}
	function Fl(e) {
		switch (e.tag) {
			case 0:
			case 11:
			case 15:
				Pl(e), e.flags & 2048 && Hc(9, e, e.return);
				break;
			case 3:
				Pl(e);
				break;
			case 12:
				Pl(e);
				break;
			case 22:
				var t = e.stateNode;
				e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, Il(e)) : Pl(e);
				break;
			default: Pl(e);
		}
	}
	function Il(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				il = r, Ll(r, e);
			}
			Nl(e);
		}
		for (e = e.child; e !== null;) {
			switch (t = e, t.tag) {
				case 0:
				case 11:
				case 15:
					Hc(8, t, t.return), Il(t);
					break;
				case 22:
					n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, Il(t));
					break;
				default: Il(t);
			}
			e = e.sibling;
		}
	}
	function Ll(e, t) {
		for (; il !== null;) {
			var n = il;
			switch (n.tag) {
				case 0:
				case 11:
				case 15:
					Hc(8, n, t);
					break;
				case 23:
				case 22:
					if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
						var r = n.memoizedState.cachePool.pool;
						r != null && r.refCount++;
					}
					break;
				case 24: da(n.memoizedState.cache);
			}
			if (r = n.child, r !== null) r.return = n, il = r;
			else a: for (n = e; il !== null;) {
				r = il;
				var i = r.sibling, a = r.return;
				if (sl(r), r === n) {
					il = null;
					break a;
				}
				if (i !== null) {
					i.return = a, il = i;
					break a;
				}
				il = a;
			}
		}
	}
	var Rl = {
		getCacheForType: function(e) {
			var t = ra(la), n = t.data.get(e);
			return n === void 0 && (n = e(), t.data.set(e, n)), n;
		},
		cacheSignal: function() {
			return ra(la).controller.signal;
		}
	}, zl = typeof WeakMap == "function" ? WeakMap : Map, G = 0, K = null, q = null, J = 0, Y = 0, Bl = null, Vl = !1, Hl = !1, Ul = !1, Wl = 0, Gl = 0, Kl = 0, ql = 0, Jl = 0, Yl = 0, Xl = 0, Zl = null, Ql = null, $l = !1, eu = 0, tu = 0, nu = Infinity, ru = null, iu = null, au = 0, ou = null, su = null, cu = 0, lu = 0, uu = null, du = null, fu = 0, pu = null;
	function mu() {
		return G & 2 && J !== 0 ? J & -J : E.T === null ? ft() : fd();
	}
	function hu() {
		if (Yl === 0) if (!(J & 536870912) || L) {
			var e = Ze;
			Ze <<= 1, !(Ze & 3932160) && (Ze = 262144), Yl = e;
		} else Yl = 536870912;
		return e = ro.current, e !== null && (e.flags |= 32), Yl;
	}
	function gu(e, t, n) {
		(e === K && (Y === 2 || Y === 9) || e.cancelPendingCommit !== null) && (Cu(e, 0), bu(e, J, Yl, !1)), at(e, n), (!(G & 2) || e !== K) && (e === K && (!(G & 2) && (ql |= n), Gl === 4 && bu(e, J, Yl, !1)), id(e));
	}
	function _u(e, t, n) {
		if (G & 6) throw Error(i(327));
		var r = !n && (t & 127) == 0 && (t & e.expiredLanes) === 0 || tt(e, t), a = r ? ju(e, t) : ku(e, t, !0), o = r;
		do {
			if (a === 0) {
				Hl && !r && bu(e, t, 0, !1);
				break;
			} else {
				if (n = e.current.alternate, o && !yu(n)) {
					a = ku(e, t, !1), o = !1;
					continue;
				}
				if (a === 2) {
					if (o = t, e.errorRecoveryDisabledLanes & o) var s = 0;
					else s = e.pendingLanes & -536870913, s = s === 0 ? s & 536870912 ? 536870912 : 0 : s;
					if (s !== 0) {
						t = s;
						a: {
							var c = e;
							a = Zl;
							var l = c.current.memoizedState.isDehydrated;
							if (l && (Cu(c, s).flags |= 256), s = ku(c, s, !1), s !== 2) {
								if (Ul && !l) {
									c.errorRecoveryDisabledLanes |= o, ql |= o, a = 4;
									break a;
								}
								o = Ql, Ql = a, o !== null && (Ql === null ? Ql = o : Ql.push.apply(Ql, o));
							}
							a = s;
						}
						if (o = !1, a !== 2) continue;
					}
				}
				if (a === 1) {
					Cu(e, 0), bu(e, t, 0, !0);
					break;
				}
				a: {
					switch (r = e, o = a, o) {
						case 0:
						case 1: throw Error(i(345));
						case 4: if ((t & 4194048) !== t) break;
						case 6:
							bu(r, t, Yl, !Vl);
							break a;
						case 2:
							Ql = null;
							break;
						case 3:
						case 5: break;
						default: throw Error(i(329));
					}
					if ((t & 62914560) === t && (a = eu + 300 - Fe(), 10 < a)) {
						if (bu(r, t, Yl, !Vl), et(r, 0, !0) !== 0) break a;
						cu = t, r.timeoutHandle = qd(vu.bind(null, r, n, Ql, ru, $l, t, Yl, ql, Xl, Vl, o, "Throttled", -0, 0), a);
						break a;
					}
					vu(r, n, Ql, ru, $l, t, Yl, ql, Xl, Vl, o, null, -0, 0);
				}
			}
			break;
		} while (1);
		id(e);
	}
	function vu(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
		if (e.timeoutHandle = -1, d = t.subtreeFlags, d & 8192 || (d & 16785408) == 16785408) {
			d = {
				stylesheets: null,
				count: 0,
				imgCount: 0,
				imgBytes: 0,
				suspenseyImages: [],
				waitingForImages: !0,
				waitingForViewTransition: !1,
				unsuspend: cn
			}, Ml(t, a, d);
			var m = (a & 62914560) === a ? eu - Fe() : (a & 4194048) === a ? tu - Fe() : 0;
			if (m = Jf(d, m), m !== null) {
				cu = a, e.cancelPendingCommit = m(Ru.bind(null, e, t, a, n, r, i, o, s, c, u, d, null, f, p)), bu(e, a, o, !l);
				return;
			}
		}
		Ru(e, t, a, n, r, i, o, s, c);
	}
	function yu(e) {
		for (var t = e;;) {
			var n = t.tag;
			if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null))) for (var r = 0; r < n.length; r++) {
				var i = n[r], a = i.getSnapshot;
				i = i.value;
				try {
					if (!j(a(), i)) return !1;
				} catch {
					return !1;
				}
			}
			if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
			else {
				if (t === e) break;
				for (; t.sibling === null;) {
					if (t.return === null || t.return === e) return !0;
					t = t.return;
				}
				t.sibling.return = t.return, t = t.sibling;
			}
		}
		return !0;
	}
	function bu(e, t, n, r) {
		t &= ~Jl, t &= ~ql, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
		for (var i = t; 0 < i;) {
			var a = 31 - Ke(i), o = 1 << a;
			r[a] = -1, i &= ~o;
		}
		n !== 0 && st(e, n, t);
	}
	function xu() {
		return G & 6 ? !0 : (ad(0, !1), !1);
	}
	function Su() {
		if (q !== null) {
			if (Y === 0) var e = q.return;
			else e = q, Yi = Ji = null, ko(e), Ma = null, Na = 0, e = q;
			for (; e !== null;) Bc(e.alternate, e), e = e.return;
			q = null;
		}
	}
	function Cu(e, t) {
		var n = e.timeoutHandle;
		n !== -1 && (e.timeoutHandle = -1, Jd(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), cu = 0, Su(), K = e, q = n = mi(e.current, null), J = t, Y = 0, Bl = null, Vl = !1, Hl = tt(e, t), Ul = !1, Xl = Yl = Jl = ql = Kl = Gl = 0, Ql = Zl = null, $l = !1, t & 8 && (t |= t & 32);
		var r = e.entangledLanes;
		if (r !== 0) for (e = e.entanglements, r &= t; 0 < r;) {
			var i = 31 - Ke(r), a = 1 << i;
			t |= e[i], r &= ~a;
		}
		return Wl = t, ii(), n;
	}
	function wu(e, t) {
		B = null, E.H = zs, t === wa || t === Ta ? (t = Aa(), Y = 3) : t === R ? (t = Aa(), Y = 4) : Y = t === tc ? 8 : typeof t == "object" && t && typeof t.then == "function" ? 6 : 1, Bl = t, q === null && (Gl = 1, Ys(e, Si(t, e.current)));
	}
	function Tu() {
		var e = ro.current;
		return e === null ? !0 : (J & 4194048) === J ? io === null : (J & 62914560) === J || J & 536870912 ? e === io : !1;
	}
	function Eu() {
		var e = E.H;
		return E.H = zs, e === null ? zs : e;
	}
	function Du() {
		var e = E.A;
		return E.A = Rl, e;
	}
	function Ou() {
		Gl = 4, Vl || (J & 4194048) !== J && ro.current !== null || (Hl = !0), !(Kl & 134217727) && !(ql & 134217727) || K === null || bu(K, J, Yl, !1);
	}
	function ku(e, t, n) {
		var r = G;
		G |= 2;
		var i = Eu(), a = Du();
		(K !== e || J !== t) && (ru = null, Cu(e, t)), t = !1;
		var o = Gl;
		a: do
			try {
				if (Y !== 0 && q !== null) {
					var s = q, c = Bl;
					switch (Y) {
						case 8:
							Su(), o = 6;
							break a;
						case 3:
						case 2:
						case 9:
						case 6:
							ro.current === null && (t = !0);
							var l = Y;
							if (Y = 0, Bl = null, Fu(e, s, c, l), n && Hl) {
								o = 0;
								break a;
							}
							break;
						default: l = Y, Y = 0, Bl = null, Fu(e, s, c, l);
					}
				}
				Au(), o = Gl;
				break;
			} catch (t) {
				wu(e, t);
			}
		while (1);
		return t && e.shellSuspendCounter++, Yi = Ji = null, G = r, E.H = i, E.A = a, q === null && (K = null, J = 0, ii()), o;
	}
	function Au() {
		for (; q !== null;) Nu(q);
	}
	function ju(e, t) {
		var n = G;
		G |= 2;
		var r = Eu(), a = Du();
		K !== e || J !== t ? (ru = null, nu = Fe() + 500, Cu(e, t)) : Hl = tt(e, t);
		a: do
			try {
				if (Y !== 0 && q !== null) {
					t = q;
					var o = Bl;
					b: switch (Y) {
						case 1:
							Y = 0, Bl = null, Fu(e, t, o, 1);
							break;
						case 2:
						case 9:
							if (Da(o)) {
								Y = 0, Bl = null, Pu(t);
								break;
							}
							t = function() {
								Y !== 2 && Y !== 9 || K !== e || (Y = 7), id(e);
							}, o.then(t, t);
							break a;
						case 3:
							Y = 7;
							break a;
						case 4:
							Y = 5;
							break a;
						case 7:
							Da(o) ? (Y = 0, Bl = null, Pu(t)) : (Y = 0, Bl = null, Fu(e, t, o, 7));
							break;
						case 5:
							var s = null;
							switch (q.tag) {
								case 26: s = q.memoizedState;
								case 5:
								case 27:
									var c = q;
									if (s ? Gf(s) : c.stateNode.complete) {
										Y = 0, Bl = null;
										var l = c.sibling;
										if (l !== null) q = l;
										else {
											var u = c.return;
											u === null ? q = null : (q = u, Iu(u));
										}
										break b;
									}
							}
							Y = 0, Bl = null, Fu(e, t, o, 5);
							break;
						case 6:
							Y = 0, Bl = null, Fu(e, t, o, 6);
							break;
						case 8:
							Su(), Gl = 6;
							break a;
						default: throw Error(i(462));
					}
				}
				Mu();
				break;
			} catch (t) {
				wu(e, t);
			}
		while (1);
		return Yi = Ji = null, E.H = r, E.A = a, G = n, q === null ? (K = null, J = 0, ii(), Gl) : 0;
	}
	function Mu() {
		for (; q !== null && !Ne();) Nu(q);
	}
	function Nu(e) {
		var t = jc(e.alternate, e, Wl);
		e.memoizedProps = e.pendingProps, t === null ? Iu(e) : q = t;
	}
	function Pu(e) {
		var t = e, n = t.alternate;
		switch (t.tag) {
			case 15:
			case 0:
				t = hc(n, t, t.pendingProps, t.type, void 0, J);
				break;
			case 11:
				t = hc(n, t, t.pendingProps, t.type.render, t.ref, J);
				break;
			case 5: ko(t);
			default: Bc(n, t), t = q = hi(t, Wl), t = jc(n, t, Wl);
		}
		e.memoizedProps = e.pendingProps, t === null ? Iu(e) : q = t;
	}
	function Fu(e, t, n, r) {
		Yi = Ji = null, ko(t), Ma = null, Na = 0;
		var i = t.return;
		try {
			if (ec(e, i, t, n, J)) {
				Gl = 1, Ys(e, Si(n, e.current)), q = null;
				return;
			}
		} catch (t) {
			if (i !== null) throw q = i, t;
			Gl = 1, Ys(e, Si(n, e.current)), q = null;
			return;
		}
		t.flags & 32768 ? (L || r === 1 ? e = !0 : Hl || J & 536870912 ? e = !1 : (Vl = e = !0, (r === 2 || r === 9 || r === 3 || r === 6) && (r = ro.current, r !== null && r.tag === 13 && (r.flags |= 16384))), Lu(t, e)) : Iu(t);
	}
	function Iu(e) {
		var t = e;
		do {
			if (t.flags & 32768) {
				Lu(t, Vl);
				return;
			}
			e = t.return;
			var n = Rc(t.alternate, t, Wl);
			if (n !== null) {
				q = n;
				return;
			}
			if (t = t.sibling, t !== null) {
				q = t;
				return;
			}
			q = t = e;
		} while (t !== null);
		Gl === 0 && (Gl = 5);
	}
	function Lu(e, t) {
		do {
			var n = zc(e.alternate, e);
			if (n !== null) {
				n.flags &= 32767, q = n;
				return;
			}
			if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
				q = e;
				return;
			}
			q = e = n;
		} while (e !== null);
		Gl = 6, q = null;
	}
	function Ru(e, t, n, r, a, o, s, c, l) {
		e.cancelPendingCommit = null;
		do
			Uu();
		while (au !== 0);
		if (G & 6) throw Error(i(327));
		if (t !== null) {
			if (t === e.current) throw Error(i(177));
			if (o = t.lanes | t.childLanes, o |= ri, ot(e, n, o, s, c, l), e === K && (q = K = null, J = 0), su = t, ou = e, cu = n, lu = o, uu = a, du = r, t.subtreeFlags & 10256 || t.flags & 10256 ? (e.callbackNode = null, e.callbackPriority = 0, Zu(ze, function() {
				return Wu(), null;
			})) : (e.callbackNode = null, e.callbackPriority = 0), r = (t.flags & 13878) != 0, t.subtreeFlags & 13878 || r) {
				r = E.T, E.T = null, a = D.p, D.p = 2, s = G, G |= 4;
				try {
					al(e, t, n);
				} finally {
					G = s, D.p = a, E.T = r;
				}
			}
			au = 1, zu(), Bu(), Vu();
		}
	}
	function zu() {
		if (au === 1) {
			au = 0;
			var e = ou, t = su, n = (t.flags & 13878) != 0;
			if (t.subtreeFlags & 13878 || n) {
				n = E.T, E.T = null;
				var r = D.p;
				D.p = 2;
				var i = G;
				G |= 4;
				try {
					vl(t, e);
					var a = Bd, o = Pr(e.containerInfo), s = a.focusedElem, c = a.selectionRange;
					if (o !== s && s && s.ownerDocument && Nr(s.ownerDocument.documentElement, s)) {
						if (c !== null && Fr(s)) {
							var l = c.start, u = c.end;
							if (u === void 0 && (u = l), "selectionStart" in s) s.selectionStart = l, s.selectionEnd = Math.min(u, s.value.length);
							else {
								var d = s.ownerDocument || document, f = d && d.defaultView || window;
								if (f.getSelection) {
									var p = f.getSelection(), m = s.textContent.length, h = Math.min(c.start, m), g = c.end === void 0 ? h : Math.min(c.end, m);
									!p.extend && h > g && (o = g, g = h, h = o);
									var _ = Mr(s, h), v = Mr(s, g);
									if (_ && v && (p.rangeCount !== 1 || p.anchorNode !== _.node || p.anchorOffset !== _.offset || p.focusNode !== v.node || p.focusOffset !== v.offset)) {
										var y = d.createRange();
										y.setStart(_.node, _.offset), p.removeAllRanges(), h > g ? (p.addRange(y), p.extend(v.node, v.offset)) : (y.setEnd(v.node, v.offset), p.addRange(y));
									}
								}
							}
						}
						for (d = [], p = s; p = p.parentNode;) p.nodeType === 1 && d.push({
							element: p,
							left: p.scrollLeft,
							top: p.scrollTop
						});
						for (typeof s.focus == "function" && s.focus(), s = 0; s < d.length; s++) {
							var b = d[s];
							b.element.scrollLeft = b.left, b.element.scrollTop = b.top;
						}
					}
					cp = !!zd, Bd = zd = null;
				} finally {
					G = i, D.p = r, E.T = n;
				}
			}
			e.current = t, au = 2;
		}
	}
	function Bu() {
		if (au === 2) {
			au = 0;
			var e = ou, t = su, n = (t.flags & 8772) != 0;
			if (t.subtreeFlags & 8772 || n) {
				n = E.T, E.T = null;
				var r = D.p;
				D.p = 2;
				var i = G;
				G |= 4;
				try {
					ol(e, t.alternate, t);
				} finally {
					G = i, D.p = r, E.T = n;
				}
			}
			au = 3;
		}
	}
	function Vu() {
		if (au === 4 || au === 3) {
			au = 0, Pe();
			var e = ou, t = su, n = cu, r = du;
			t.subtreeFlags & 10256 || t.flags & 10256 ? au = 5 : (au = 0, su = ou = null, Hu(e, e.pendingLanes));
			var i = e.pendingLanes;
			if (i === 0 && (iu = null), dt(n), t = t.stateNode, Ge && typeof Ge.onCommitFiberRoot == "function") try {
				Ge.onCommitFiberRoot(We, t, void 0, (t.current.flags & 128) == 128);
			} catch {}
			if (r !== null) {
				t = E.T, i = D.p, D.p = 2, E.T = null;
				try {
					for (var a = e.onRecoverableError, o = 0; o < r.length; o++) {
						var s = r[o];
						a(s.value, { componentStack: s.stack });
					}
				} finally {
					E.T = t, D.p = i;
				}
			}
			cu & 3 && Uu(), id(e), i = e.pendingLanes, n & 261930 && i & 42 ? e === pu ? fu++ : (fu = 0, pu = e) : fu = 0, ad(0, !1);
		}
	}
	function Hu(e, t) {
		(e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, da(t)));
	}
	function Uu() {
		return zu(), Bu(), Vu(), Wu();
	}
	function Wu() {
		if (au !== 5) return !1;
		var e = ou, t = lu;
		lu = 0;
		var n = dt(cu), r = E.T, a = D.p;
		try {
			D.p = 32 > n ? 32 : n, E.T = null, n = uu, uu = null;
			var o = ou, s = cu;
			if (au = 0, su = ou = null, cu = 0, G & 6) throw Error(i(331));
			var c = G;
			if (G |= 4, Fl(o.current), Dl(o, o.current, s, n), G = c, ad(0, !1), Ge && typeof Ge.onPostCommitFiberRoot == "function") try {
				Ge.onPostCommitFiberRoot(We, o);
			} catch {}
			return !0;
		} finally {
			D.p = a, E.T = r, Hu(e, t);
		}
	}
	function Gu(e, t, n) {
		t = Si(n, t), t = Zs(e.stateNode, t, 2), e = Wa(e, t, 2), e !== null && (at(e, 2), id(e));
	}
	function X(e, t, n) {
		if (e.tag === 3) Gu(e, e, n);
		else for (; t !== null;) {
			if (t.tag === 3) {
				Gu(t, e, n);
				break;
			} else if (t.tag === 1) {
				var r = t.stateNode;
				if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (iu === null || !iu.has(r))) {
					e = Si(n, e), n = Qs(2), r = Wa(t, n, 2), r !== null && ($s(n, r, t, e), at(r, 2), id(r));
					break;
				}
			}
			t = t.return;
		}
	}
	function Ku(e, t, n) {
		var r = e.pingCache;
		if (r === null) {
			r = e.pingCache = new zl();
			var i = /* @__PURE__ */ new Set();
			r.set(t, i);
		} else i = r.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
		i.has(n) || (Ul = !0, i.add(n), e = qu.bind(null, e, t, n), t.then(e, e));
	}
	function qu(e, t, n) {
		var r = e.pingCache;
		r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, K === e && (J & n) === n && (Gl === 4 || Gl === 3 && (J & 62914560) === J && 300 > Fe() - eu ? !(G & 2) && Cu(e, 0) : Jl |= n, Xl === J && (Xl = 0)), id(e);
	}
	function Ju(e, t) {
		t === 0 && (t = rt()), e = si(e, t), e !== null && (at(e, t), id(e));
	}
	function Yu(e) {
		var t = e.memoizedState, n = 0;
		t !== null && (n = t.retryLane), Ju(e, n);
	}
	function Xu(e, t) {
		var n = 0;
		switch (e.tag) {
			case 31:
			case 13:
				var r = e.stateNode, a = e.memoizedState;
				a !== null && (n = a.retryLane);
				break;
			case 19:
				r = e.stateNode;
				break;
			case 22:
				r = e.stateNode._retryCache;
				break;
			default: throw Error(i(314));
		}
		r !== null && r.delete(t), Ju(e, n);
	}
	function Zu(e, t) {
		return je(e, t);
	}
	var Qu = null, $u = null, ed = !1, td = !1, nd = !1, rd = 0;
	function id(e) {
		e !== $u && e.next === null && ($u === null ? Qu = $u = e : $u = $u.next = e), td = !0, ed || (ed = !0, dd());
	}
	function ad(e, t) {
		if (!nd && td) {
			nd = !0;
			do
				for (var n = !1, r = Qu; r !== null;) {
					if (!t) if (e !== 0) {
						var i = r.pendingLanes;
						if (i === 0) var a = 0;
						else {
							var o = r.suspendedLanes, s = r.pingedLanes;
							a = (1 << 31 - Ke(42 | e) + 1) - 1, a &= i & ~(o & ~s), a = a & 201326741 ? a & 201326741 | 1 : a ? a | 2 : 0;
						}
						a !== 0 && (n = !0, ud(r, a));
					} else a = J, a = et(r, r === K ? a : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== -1), !(a & 3) || tt(r, a) || (n = !0, ud(r, a));
					r = r.next;
				}
			while (n);
			nd = !1;
		}
	}
	function od() {
		sd();
	}
	function sd() {
		td = ed = !1;
		var e = 0;
		rd !== 0 && Kd() && (e = rd);
		for (var t = Fe(), n = null, r = Qu; r !== null;) {
			var i = r.next, a = cd(r, t);
			a === 0 ? (r.next = null, n === null ? Qu = i : n.next = i, i === null && ($u = n)) : (n = r, (e !== 0 || a & 3) && (td = !0)), r = i;
		}
		au !== 0 && au !== 5 || ad(e, !1), rd !== 0 && (rd = 0);
	}
	function cd(e, t) {
		for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes & -62914561; 0 < a;) {
			var o = 31 - Ke(a), s = 1 << o, c = i[o];
			c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = nt(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
		}
		if (t = K, n = J, n = et(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r = e.callbackNode, n === 0 || e === t && (Y === 2 || Y === 9) || e.cancelPendingCommit !== null) return r !== null && r !== null && Me(r), e.callbackNode = null, e.callbackPriority = 0;
		if (!(n & 3) || tt(e, n)) {
			if (t = n & -n, t === e.callbackPriority) return t;
			switch (r !== null && Me(r), dt(n)) {
				case 2:
				case 8:
					n = Re;
					break;
				case 32:
					n = ze;
					break;
				case 268435456:
					n = Ve;
					break;
				default: n = ze;
			}
			return r = ld.bind(null, e), n = je(n, r), e.callbackPriority = t, e.callbackNode = n, t;
		}
		return r !== null && r !== null && Me(r), e.callbackPriority = 2, e.callbackNode = null, 2;
	}
	function ld(e, t) {
		if (au !== 0 && au !== 5) return e.callbackNode = null, e.callbackPriority = 0, null;
		var n = e.callbackNode;
		if (Uu() && e.callbackNode !== n) return null;
		var r = J;
		return r = et(e, e === K ? r : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r === 0 ? null : (_u(e, r, t), cd(e, Fe()), e.callbackNode != null && e.callbackNode === n ? ld.bind(null, e) : null);
	}
	function ud(e, t) {
		if (Uu()) return null;
		_u(e, t, !0);
	}
	function dd() {
		Xd(function() {
			G & 6 ? je(Le, od) : sd();
		});
	}
	function fd() {
		if (rd === 0) {
			var e = ma;
			e === 0 && (e = Xe, Xe <<= 1, !(Xe & 261888) && (Xe = 256)), rd = e;
		}
		return rd;
	}
	function pd(e) {
		return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : sn("" + e);
	}
	function md(e, t) {
		var n = t.ownerDocument.createElement("input");
		return n.name = t.name, n.value = t.value, e.id && n.setAttribute("form", e.id), t.parentNode.insertBefore(n, t), e = new FormData(e), n.parentNode.removeChild(n), e;
	}
	function hd(e, t, n, r, i) {
		if (t === "submit" && n && n.stateNode === i) {
			var a = pd((i[gt] || null).action), o = r.submitter;
			o && (t = (t = o[gt] || null) ? pd(t.formAction) : o.getAttribute("formAction"), t !== null && (a = t, o = null));
			var s = new kn("action", "action", null, r, i);
			e.push({
				event: s,
				listeners: [{
					instance: null,
					listener: function() {
						if (r.defaultPrevented) {
							if (rd !== 0) {
								var e = o ? md(i, o) : new FormData(i);
								Ts(n, {
									pending: !0,
									data: e,
									method: i.method,
									action: a
								}, null, e);
							}
						} else typeof a == "function" && (s.preventDefault(), e = o ? md(i, o) : new FormData(i), Ts(n, {
							pending: !0,
							data: e,
							method: i.method,
							action: a
						}, a, e));
					},
					currentTarget: i
				}]
			});
		}
	}
	for (var gd = 0; gd < Qr.length; gd++) {
		var _d = Qr[gd];
		$r(_d.toLowerCase(), "on" + (_d[0].toUpperCase() + _d.slice(1)));
	}
	$r(Gr, "onAnimationEnd"), $r(Kr, "onAnimationIteration"), $r(qr, "onAnimationStart"), $r("dblclick", "onDoubleClick"), $r("focusin", "onFocus"), $r("focusout", "onBlur"), $r(Jr, "onTransitionRun"), $r(Yr, "onTransitionStart"), $r(P, "onTransitionCancel"), $r(Xr, "onTransitionEnd"), jt("onMouseEnter", ["mouseout", "mouseover"]), jt("onMouseLeave", ["mouseout", "mouseover"]), jt("onPointerEnter", ["pointerout", "pointerover"]), jt("onPointerLeave", ["pointerout", "pointerover"]), At("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), At("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), At("onBeforeInput", [
		"compositionend",
		"keypress",
		"textInput",
		"paste"
	]), At("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), At("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), At("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
	var vd = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), yd = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(vd));
	function bd(e, t) {
		t = (t & 4) != 0;
		for (var n = 0; n < e.length; n++) {
			var r = e[n], i = r.event;
			r = r.listeners;
			a: {
				var a = void 0;
				if (t) for (var o = r.length - 1; 0 <= o; o--) {
					var s = r[o], c = s.instance, l = s.currentTarget;
					if (s = s.listener, c !== a && i.isPropagationStopped()) break a;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						ei(e);
					}
					i.currentTarget = null, a = c;
				}
				else for (o = 0; o < r.length; o++) {
					if (s = r[o], c = s.instance, l = s.currentTarget, s = s.listener, c !== a && i.isPropagationStopped()) break a;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						ei(e);
					}
					i.currentTarget = null, a = c;
				}
			}
		}
	}
	function Z(e, t) {
		var n = t[vt];
		n === void 0 && (n = t[vt] = /* @__PURE__ */ new Set());
		var r = e + "__bubble";
		n.has(r) || (wd(t, e, 2, !1), n.add(r));
	}
	function xd(e, t, n) {
		var r = 0;
		t && (r |= 4), wd(n, e, r, t);
	}
	var Sd = "_reactListening" + Math.random().toString(36).slice(2);
	function Cd(e) {
		if (!e[Sd]) {
			e[Sd] = !0, Ot.forEach(function(t) {
				t !== "selectionchange" && (yd.has(t) || xd(t, !1, e), xd(t, !0, e));
			});
			var t = e.nodeType === 9 ? e : e.ownerDocument;
			t === null || t[Sd] || (t[Sd] = !0, xd("selectionchange", !1, t));
		}
	}
	function wd(e, t, n, r) {
		switch (hp(t)) {
			case 2:
				var i = lp;
				break;
			case 8:
				i = up;
				break;
			default: i = dp;
		}
		n = i.bind(null, t, n, e), i = void 0, !vn || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i === void 0 ? e.addEventListener(t, n, !0) : e.addEventListener(t, n, {
			capture: !0,
			passive: i
		}) : i === void 0 ? e.addEventListener(t, n, !1) : e.addEventListener(t, n, { passive: i });
	}
	function Td(e, t, n, r, i) {
		var a = r;
		if (!(t & 1) && !(t & 2) && r !== null) a: for (;;) {
			if (r === null) return;
			var s = r.tag;
			if (s === 3 || s === 4) {
				var c = r.stateNode.containerInfo;
				if (c === i) break;
				if (s === 4) for (s = r.return; s !== null;) {
					var l = s.tag;
					if ((l === 3 || l === 4) && s.stateNode.containerInfo === i) return;
					s = s.return;
				}
				for (; c !== null;) {
					if (s = Ct(c), s === null) return;
					if (l = s.tag, l === 5 || l === 6 || l === 26 || l === 27) {
						r = a = s;
						continue a;
					}
					c = c.parentNode;
				}
			}
			r = r.return;
		}
		hn(function() {
			var r = a, i = un(n), s = [];
			a: {
				var c = Zr.get(e);
				if (c !== void 0) {
					var l = kn, u = e;
					switch (e) {
						case "keypress": if (wn(n) === 0) break a;
						case "keydown":
						case "keyup":
							l = qn;
							break;
						case "focusin":
							u = "focus", l = Rn;
							break;
						case "focusout":
							u = "blur", l = Rn;
							break;
						case "beforeblur":
						case "afterblur":
							l = Rn;
							break;
						case "click": if (n.button === 2) break a;
						case "auxclick":
						case "dblclick":
						case "mousedown":
						case "mousemove":
						case "mouseup":
						case "mouseout":
						case "mouseover":
						case "contextmenu":
							l = In;
							break;
						case "drag":
						case "dragend":
						case "dragenter":
						case "dragexit":
						case "dragleave":
						case "dragover":
						case "dragstart":
						case "drop":
							l = Ln;
							break;
						case "touchcancel":
						case "touchend":
						case "touchmove":
						case "touchstart":
							l = Yn;
							break;
						case Gr:
						case Kr:
						case qr:
							l = zn;
							break;
						case Xr:
							l = Xn;
							break;
						case "scroll":
						case "scrollend":
							l = jn;
							break;
						case "wheel":
							l = Zn;
							break;
						case "copy":
						case "cut":
						case "paste":
							l = Bn;
							break;
						case "gotpointercapture":
						case "lostpointercapture":
						case "pointercancel":
						case "pointerdown":
						case "pointermove":
						case "pointerout":
						case "pointerover":
						case "pointerup":
							l = Jn;
							break;
						case "toggle":
						case "beforetoggle": l = Qn;
					}
					var d = (t & 4) != 0, f = !d && (e === "scroll" || e === "scrollend"), p = d ? c === null ? null : c + "Capture" : c;
					d = [];
					for (var m = r, h; m !== null;) {
						var g = m;
						if (h = g.stateNode, g = g.tag, g !== 5 && g !== 26 && g !== 27 || h === null || p === null || (g = gn(m, p), g != null && d.push(Ed(m, g, h))), f) break;
						m = m.return;
					}
					0 < d.length && (c = new l(c, u, null, n, i), s.push({
						event: c,
						listeners: d
					}));
				}
			}
			if (!(t & 7)) {
				a: {
					if (c = e === "mouseover" || e === "pointerover", l = e === "mouseout" || e === "pointerout", c && n !== ln && (u = n.relatedTarget || n.fromElement) && (Ct(u) || u[_t])) break a;
					if ((l || c) && (c = i.window === i ? i : (c = i.ownerDocument) ? c.defaultView || c.parentWindow : window, l ? (u = n.relatedTarget || n.toElement, l = r, u = u ? Ct(u) : null, u !== null && (f = o(u), d = u.tag, u !== f || d !== 5 && d !== 27 && d !== 6) && (u = null)) : (l = null, u = r), l !== u)) {
						if (d = In, g = "onMouseLeave", p = "onMouseEnter", m = "mouse", (e === "pointerout" || e === "pointerover") && (d = Jn, g = "onPointerLeave", p = "onPointerEnter", m = "pointer"), f = l == null ? c : Tt(l), h = u == null ? c : Tt(u), c = new d(g, m + "leave", l, n, i), c.target = f, c.relatedTarget = h, g = null, Ct(i) === r && (d = new d(p, m + "enter", u, n, i), d.target = h, d.relatedTarget = f, g = d), f = g, l && u) b: {
							for (d = Od, p = l, m = u, h = 0, g = p; g; g = d(g)) h++;
							g = 0;
							for (var _ = m; _; _ = d(_)) g++;
							for (; 0 < h - g;) p = d(p), h--;
							for (; 0 < g - h;) m = d(m), g--;
							for (; h--;) {
								if (p === m || m !== null && p === m.alternate) {
									d = p;
									break b;
								}
								p = d(p), m = d(m);
							}
							d = null;
						}
						else d = null;
						l !== null && kd(s, c, l, d, !1), u !== null && f !== null && kd(s, f, u, d, !0);
					}
				}
				a: {
					if (c = r ? Tt(r) : window, l = c.nodeName && c.nodeName.toLowerCase(), l === "select" || l === "input" && c.type === "file") var v = vr;
					else if (fr(c)) if (yr) v = Or;
					else {
						v = Er;
						var y = Tr;
					}
					else l = c.nodeName, !l || l.toLowerCase() !== "input" || c.type !== "checkbox" && c.type !== "radio" ? r && rn(r.elementType) && (v = vr) : v = Dr;
					if (v &&= v(e, r)) {
						pr(s, v, n, i);
						break a;
					}
					y && y(e, c, r), e === "focusout" && r && c.type === "number" && r.memoizedProps.value != null && Yt(c, "number", c.value);
				}
				switch (y = r ? Tt(r) : window, e) {
					case "focusin":
						(fr(y) || y.contentEditable === "true") && (Lr = y, M = r, Rr = null);
						break;
					case "focusout":
						Rr = M = Lr = null;
						break;
					case "mousedown":
						zr = !0;
						break;
					case "contextmenu":
					case "mouseup":
					case "dragend":
						zr = !1, Br(s, n, i);
						break;
					case "selectionchange": if (Ir) break;
					case "keydown":
					case "keyup": Br(s, n, i);
				}
				var b;
				if (er) b: {
					switch (e) {
						case "compositionstart":
							var x = "onCompositionStart";
							break b;
						case "compositionend":
							x = "onCompositionEnd";
							break b;
						case "compositionupdate":
							x = "onCompositionUpdate";
							break b;
					}
					x = void 0;
				}
				else cr ? or(e, n) && (x = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (x = "onCompositionStart");
				x && (rr && n.locale !== "ko" && (cr || x !== "onCompositionStart" ? x === "onCompositionEnd" && cr && (b = Cn()) : (bn = i, xn = "value" in bn ? bn.value : bn.textContent, cr = !0)), y = Dd(r, x), 0 < y.length && (x = new Vn(x, e, null, n, i), s.push({
					event: x,
					listeners: y
				}), b ? x.data = b : (b = sr(n), b !== null && (x.data = b)))), (b = nr ? lr(e, n) : ur(e, n)) && (x = Dd(r, "onBeforeInput"), 0 < x.length && (y = new Vn("onBeforeInput", "beforeinput", null, n, i), s.push({
					event: y,
					listeners: x
				}), y.data = b)), hd(s, e, r, n, i);
			}
			bd(s, t);
		});
	}
	function Ed(e, t, n) {
		return {
			instance: e,
			listener: t,
			currentTarget: n
		};
	}
	function Dd(e, t) {
		for (var n = t + "Capture", r = []; e !== null;) {
			var i = e, a = i.stateNode;
			if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || a === null || (i = gn(e, n), i != null && r.unshift(Ed(e, i, a)), i = gn(e, t), i != null && r.push(Ed(e, i, a))), e.tag === 3) return r;
			e = e.return;
		}
		return [];
	}
	function Od(e) {
		if (e === null) return null;
		do
			e = e.return;
		while (e && e.tag !== 5 && e.tag !== 27);
		return e || null;
	}
	function kd(e, t, n, r, i) {
		for (var a = t._reactName, o = []; n !== null && n !== r;) {
			var s = n, c = s.alternate, l = s.stateNode;
			if (s = s.tag, c !== null && c === r) break;
			s !== 5 && s !== 26 && s !== 27 || l === null || (c = l, i ? (l = gn(n, a), l != null && o.unshift(Ed(n, l, c))) : i || (l = gn(n, a), l != null && o.push(Ed(n, l, c)))), n = n.return;
		}
		o.length !== 0 && e.push({
			event: t,
			listeners: o
		});
	}
	var Ad = /\r\n?/g, jd = /\u0000|\uFFFD/g;
	function Md(e) {
		return (typeof e == "string" ? e : "" + e).replace(Ad, "\n").replace(jd, "");
	}
	function Nd(e, t) {
		return t = Md(t), Md(e) === t;
	}
	function Q(e, t, n, r, a, o) {
		switch (n) {
			case "children":
				typeof r == "string" ? t === "body" || t === "textarea" && r === "" || $t(e, r) : (typeof r == "number" || typeof r == "bigint") && t !== "body" && $t(e, "" + r);
				break;
			case "className":
				Lt(e, "class", r);
				break;
			case "tabIndex":
				Lt(e, "tabindex", r);
				break;
			case "dir":
			case "role":
			case "viewBox":
			case "width":
			case "height":
				Lt(e, n, r);
				break;
			case "style":
				nn(e, r, o);
				break;
			case "data": if (t !== "object") {
				Lt(e, "data", r);
				break;
			}
			case "src":
			case "href":
				if (r === "" && (t !== "a" || n !== "href")) {
					e.removeAttribute(n);
					break;
				}
				if (r == null || typeof r == "function" || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = sn("" + r), e.setAttribute(n, r);
				break;
			case "action":
			case "formAction":
				if (typeof r == "function") {
					e.setAttribute(n, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
					break;
				} else typeof o == "function" && (n === "formAction" ? (t !== "input" && Q(e, t, "name", a.name, a, null), Q(e, t, "formEncType", a.formEncType, a, null), Q(e, t, "formMethod", a.formMethod, a, null), Q(e, t, "formTarget", a.formTarget, a, null)) : (Q(e, t, "encType", a.encType, a, null), Q(e, t, "method", a.method, a, null), Q(e, t, "target", a.target, a, null)));
				if (r == null || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = sn("" + r), e.setAttribute(n, r);
				break;
			case "onClick":
				r != null && (e.onclick = cn);
				break;
			case "onScroll":
				r != null && Z("scroll", e);
				break;
			case "onScrollEnd":
				r != null && Z("scrollend", e);
				break;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(i(61));
					if (n = r.__html, n != null) {
						if (a.children != null) throw Error(i(60));
						e.innerHTML = n;
					}
				}
				break;
			case "multiple":
				e.multiple = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "muted":
				e.muted = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "defaultValue":
			case "defaultChecked":
			case "innerHTML":
			case "ref": break;
			case "autoFocus": break;
			case "xlinkHref":
				if (r == null || typeof r == "function" || typeof r == "boolean" || typeof r == "symbol") {
					e.removeAttribute("xlink:href");
					break;
				}
				n = sn("" + r), e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n);
				break;
			case "contentEditable":
			case "spellCheck":
			case "draggable":
			case "value":
			case "autoReverse":
			case "externalResourcesRequired":
			case "focusable":
			case "preserveAlpha":
				r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, "" + r) : e.removeAttribute(n);
				break;
			case "inert":
			case "allowFullScreen":
			case "async":
			case "autoPlay":
			case "controls":
			case "default":
			case "defer":
			case "disabled":
			case "disablePictureInPicture":
			case "disableRemotePlayback":
			case "formNoValidate":
			case "hidden":
			case "loop":
			case "noModule":
			case "noValidate":
			case "open":
			case "playsInline":
			case "readOnly":
			case "required":
			case "reversed":
			case "scoped":
			case "seamless":
			case "itemScope":
				r && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, "") : e.removeAttribute(n);
				break;
			case "capture":
			case "download":
				!0 === r ? e.setAttribute(n, "") : !1 !== r && r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "cols":
			case "rows":
			case "size":
			case "span":
				r != null && typeof r != "function" && typeof r != "symbol" && !isNaN(r) && 1 <= r ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "rowSpan":
			case "start":
				r == null || typeof r == "function" || typeof r == "symbol" || isNaN(r) ? e.removeAttribute(n) : e.setAttribute(n, r);
				break;
			case "popover":
				Z("beforetoggle", e), Z("toggle", e), It(e, "popover", r);
				break;
			case "xlinkActuate":
				Rt(e, "http://www.w3.org/1999/xlink", "xlink:actuate", r);
				break;
			case "xlinkArcrole":
				Rt(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", r);
				break;
			case "xlinkRole":
				Rt(e, "http://www.w3.org/1999/xlink", "xlink:role", r);
				break;
			case "xlinkShow":
				Rt(e, "http://www.w3.org/1999/xlink", "xlink:show", r);
				break;
			case "xlinkTitle":
				Rt(e, "http://www.w3.org/1999/xlink", "xlink:title", r);
				break;
			case "xlinkType":
				Rt(e, "http://www.w3.org/1999/xlink", "xlink:type", r);
				break;
			case "xmlBase":
				Rt(e, "http://www.w3.org/XML/1998/namespace", "xml:base", r);
				break;
			case "xmlLang":
				Rt(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", r);
				break;
			case "xmlSpace":
				Rt(e, "http://www.w3.org/XML/1998/namespace", "xml:space", r);
				break;
			case "is":
				It(e, "is", r);
				break;
			case "innerText":
			case "textContent": break;
			default: (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") && (n = an.get(n) || n, It(e, n, r));
		}
	}
	function Pd(e, t, n, r, a, o) {
		switch (n) {
			case "style":
				nn(e, r, o);
				break;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(i(61));
					if (n = r.__html, n != null) {
						if (a.children != null) throw Error(i(60));
						e.innerHTML = n;
					}
				}
				break;
			case "children":
				typeof r == "string" ? $t(e, r) : (typeof r == "number" || typeof r == "bigint") && $t(e, "" + r);
				break;
			case "onScroll":
				r != null && Z("scroll", e);
				break;
			case "onScrollEnd":
				r != null && Z("scrollend", e);
				break;
			case "onClick":
				r != null && (e.onclick = cn);
				break;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "innerHTML":
			case "ref": break;
			case "innerText":
			case "textContent": break;
			default: if (!kt.hasOwnProperty(n)) a: {
				if (n[0] === "o" && n[1] === "n" && (a = n.endsWith("Capture"), t = n.slice(2, a ? n.length - 7 : void 0), o = e[gt] || null, o = o == null ? null : o[n], typeof o == "function" && e.removeEventListener(t, o, a), typeof r == "function")) {
					typeof o != "function" && o !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(t, r, a);
					break a;
				}
				n in e ? e[n] = r : !0 === r ? e.setAttribute(n, "") : It(e, n, r);
			}
		}
	}
	function Fd(e, t, n) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "img":
				Z("error", e), Z("load", e);
				var r = !1, a = !1, o;
				for (o in n) if (n.hasOwnProperty(o)) {
					var s = n[o];
					if (s != null) switch (o) {
						case "src":
							r = !0;
							break;
						case "srcSet":
							a = !0;
							break;
						case "children":
						case "dangerouslySetInnerHTML": throw Error(i(137, t));
						default: Q(e, t, o, s, n, null);
					}
				}
				a && Q(e, t, "srcSet", n.srcSet, n, null), r && Q(e, t, "src", n.src, n, null);
				return;
			case "input":
				Z("invalid", e);
				var c = o = s = a = null, l = null, u = null;
				for (r in n) if (n.hasOwnProperty(r)) {
					var d = n[r];
					if (d != null) switch (r) {
						case "name":
							a = d;
							break;
						case "type":
							s = d;
							break;
						case "checked":
							l = d;
							break;
						case "defaultChecked":
							u = d;
							break;
						case "value":
							o = d;
							break;
						case "defaultValue":
							c = d;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (d != null) throw Error(i(137, t));
							break;
						default: Q(e, t, r, d, n, null);
					}
				}
				Jt(e, o, c, l, u, s, a, !1);
				return;
			case "select":
				for (a in Z("invalid", e), r = s = o = null, n) if (n.hasOwnProperty(a) && (c = n[a], c != null)) switch (a) {
					case "value":
						o = c;
						break;
					case "defaultValue":
						s = c;
						break;
					case "multiple": r = c;
					default: Q(e, t, a, c, n, null);
				}
				t = o, n = s, e.multiple = !!r, t == null ? n != null && Xt(e, !!r, n, !0) : Xt(e, !!r, t, !1);
				return;
			case "textarea":
				for (s in Z("invalid", e), o = a = r = null, n) if (n.hasOwnProperty(s) && (c = n[s], c != null)) switch (s) {
					case "value":
						r = c;
						break;
					case "defaultValue":
						a = c;
						break;
					case "children":
						o = c;
						break;
					case "dangerouslySetInnerHTML":
						if (c != null) throw Error(i(91));
						break;
					default: Q(e, t, s, c, n, null);
				}
				Qt(e, r, a, o);
				return;
			case "option":
				for (l in n) if (n.hasOwnProperty(l) && (r = n[l], r != null)) switch (l) {
					case "selected":
						e.selected = r && typeof r != "function" && typeof r != "symbol";
						break;
					default: Q(e, t, l, r, n, null);
				}
				return;
			case "dialog":
				Z("beforetoggle", e), Z("toggle", e), Z("cancel", e), Z("close", e);
				break;
			case "iframe":
			case "object":
				Z("load", e);
				break;
			case "video":
			case "audio":
				for (r = 0; r < vd.length; r++) Z(vd[r], e);
				break;
			case "image":
				Z("error", e), Z("load", e);
				break;
			case "details":
				Z("toggle", e);
				break;
			case "embed":
			case "source":
			case "link": Z("error", e), Z("load", e);
			case "area":
			case "base":
			case "br":
			case "col":
			case "hr":
			case "keygen":
			case "meta":
			case "param":
			case "track":
			case "wbr":
			case "menuitem":
				for (u in n) if (n.hasOwnProperty(u) && (r = n[u], r != null)) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML": throw Error(i(137, t));
					default: Q(e, t, u, r, n, null);
				}
				return;
			default: if (rn(t)) {
				for (d in n) n.hasOwnProperty(d) && (r = n[d], r !== void 0 && Pd(e, t, d, r, n, void 0));
				return;
			}
		}
		for (c in n) n.hasOwnProperty(c) && (r = n[c], r != null && Q(e, t, c, r, n, null));
	}
	function Id(e, t, n, r) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "input":
				var a = null, o = null, s = null, c = null, l = null, u = null, d = null;
				for (m in n) {
					var f = n[m];
					if (n.hasOwnProperty(m) && f != null) switch (m) {
						case "checked": break;
						case "value": break;
						case "defaultValue": l = f;
						default: r.hasOwnProperty(m) || Q(e, t, m, null, r, f);
					}
				}
				for (var p in r) {
					var m = r[p];
					if (f = n[p], r.hasOwnProperty(p) && (m != null || f != null)) switch (p) {
						case "type":
							o = m;
							break;
						case "name":
							a = m;
							break;
						case "checked":
							u = m;
							break;
						case "defaultChecked":
							d = m;
							break;
						case "value":
							s = m;
							break;
						case "defaultValue":
							c = m;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (m != null) throw Error(i(137, t));
							break;
						default: m !== f && Q(e, t, p, m, r, f);
					}
				}
				qt(e, s, c, l, u, d, o, a);
				return;
			case "select":
				for (o in m = s = c = p = null, n) if (l = n[o], n.hasOwnProperty(o) && l != null) switch (o) {
					case "value": break;
					case "multiple": m = l;
					default: r.hasOwnProperty(o) || Q(e, t, o, null, r, l);
				}
				for (a in r) if (o = r[a], l = n[a], r.hasOwnProperty(a) && (o != null || l != null)) switch (a) {
					case "value":
						p = o;
						break;
					case "defaultValue":
						c = o;
						break;
					case "multiple": s = o;
					default: o !== l && Q(e, t, a, o, r, l);
				}
				t = c, n = s, r = m, p == null ? !!r != !!n && (t == null ? Xt(e, !!n, n ? [] : "", !1) : Xt(e, !!n, t, !0)) : Xt(e, !!n, p, !1);
				return;
			case "textarea":
				for (c in m = p = null, n) if (a = n[c], n.hasOwnProperty(c) && a != null && !r.hasOwnProperty(c)) switch (c) {
					case "value": break;
					case "children": break;
					default: Q(e, t, c, null, r, a);
				}
				for (s in r) if (a = r[s], o = n[s], r.hasOwnProperty(s) && (a != null || o != null)) switch (s) {
					case "value":
						p = a;
						break;
					case "defaultValue":
						m = a;
						break;
					case "children": break;
					case "dangerouslySetInnerHTML":
						if (a != null) throw Error(i(91));
						break;
					default: a !== o && Q(e, t, s, a, r, o);
				}
				Zt(e, p, m);
				return;
			case "option":
				for (var h in n) if (p = n[h], n.hasOwnProperty(h) && p != null && !r.hasOwnProperty(h)) switch (h) {
					case "selected":
						e.selected = !1;
						break;
					default: Q(e, t, h, null, r, p);
				}
				for (l in r) if (p = r[l], m = n[l], r.hasOwnProperty(l) && p !== m && (p != null || m != null)) switch (l) {
					case "selected":
						e.selected = p && typeof p != "function" && typeof p != "symbol";
						break;
					default: Q(e, t, l, p, r, m);
				}
				return;
			case "img":
			case "link":
			case "area":
			case "base":
			case "br":
			case "col":
			case "embed":
			case "hr":
			case "keygen":
			case "meta":
			case "param":
			case "source":
			case "track":
			case "wbr":
			case "menuitem":
				for (var g in n) p = n[g], n.hasOwnProperty(g) && p != null && !r.hasOwnProperty(g) && Q(e, t, g, null, r, p);
				for (u in r) if (p = r[u], m = n[u], r.hasOwnProperty(u) && p !== m && (p != null || m != null)) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML":
						if (p != null) throw Error(i(137, t));
						break;
					default: Q(e, t, u, p, r, m);
				}
				return;
			default: if (rn(t)) {
				for (var _ in n) p = n[_], n.hasOwnProperty(_) && p !== void 0 && !r.hasOwnProperty(_) && Pd(e, t, _, void 0, r, p);
				for (d in r) p = r[d], m = n[d], !r.hasOwnProperty(d) || p === m || p === void 0 && m === void 0 || Pd(e, t, d, p, r, m);
				return;
			}
		}
		for (var v in n) p = n[v], n.hasOwnProperty(v) && p != null && !r.hasOwnProperty(v) && Q(e, t, v, null, r, p);
		for (f in r) p = r[f], m = n[f], !r.hasOwnProperty(f) || p === m || p == null && m == null || Q(e, t, f, p, r, m);
	}
	function Ld(e) {
		switch (e) {
			case "css":
			case "script":
			case "font":
			case "img":
			case "image":
			case "input":
			case "link": return !0;
			default: return !1;
		}
	}
	function Rd() {
		if (typeof performance.getEntriesByType == "function") {
			for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), r = 0; r < n.length; r++) {
				var i = n[r], a = i.transferSize, o = i.initiatorType, s = i.duration;
				if (a && s && Ld(o)) {
					for (o = 0, s = i.responseEnd, r += 1; r < n.length; r++) {
						var c = n[r], l = c.startTime;
						if (l > s) break;
						var u = c.transferSize, d = c.initiatorType;
						u && Ld(d) && (c = c.responseEnd, o += u * (c < s ? 1 : (s - l) / (c - l)));
					}
					if (--r, t += 8 * (a + o) / (i.duration / 1e3), e++, 10 < e) break;
				}
			}
			if (0 < e) return t / e / 1e6;
		}
		return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
	}
	var zd = null, Bd = null;
	function Vd(e) {
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	function Hd(e) {
		switch (e) {
			case "http://www.w3.org/2000/svg": return 1;
			case "http://www.w3.org/1998/Math/MathML": return 2;
			default: return 0;
		}
	}
	function Ud(e, t) {
		if (e === 0) switch (t) {
			case "svg": return 1;
			case "math": return 2;
			default: return 0;
		}
		return e === 1 && t === "foreignObject" ? 0 : e;
	}
	function Wd(e, t) {
		return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
	}
	var Gd = null;
	function Kd() {
		var e = window.event;
		return e && e.type === "popstate" ? e === Gd ? !1 : (Gd = e, !0) : (Gd = null, !1);
	}
	var qd = typeof setTimeout == "function" ? setTimeout : void 0, Jd = typeof clearTimeout == "function" ? clearTimeout : void 0, Yd = typeof Promise == "function" ? Promise : void 0, Xd = typeof queueMicrotask == "function" ? queueMicrotask : Yd === void 0 ? qd : function(e) {
		return Yd.resolve(null).then(e).catch(Zd);
	};
	function Zd(e) {
		setTimeout(function() {
			throw e;
		});
	}
	function Qd(e) {
		return e === "head";
	}
	function $d(e, t) {
		var n = t, r = 0;
		do {
			var i = n.nextSibling;
			if (e.removeChild(n), i && i.nodeType === 8) if (n = i.data, n === "/$" || n === "/&") {
				if (r === 0) {
					e.removeChild(i), Pp(t);
					return;
				}
				r--;
			} else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&") r++;
			else if (n === "html") mf(e.ownerDocument.documentElement);
			else if (n === "head") {
				n = e.ownerDocument.head, mf(n);
				for (var a = n.firstChild; a;) {
					var o = a.nextSibling, s = a.nodeName;
					a[xt] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && a.rel.toLowerCase() === "stylesheet" || n.removeChild(a), a = o;
				}
			} else n === "body" && mf(e.ownerDocument.body);
			n = i;
		} while (n);
		Pp(t);
	}
	function ef(e, t) {
		var n = e;
		e = 0;
		do {
			var r = n.nextSibling;
			if (n.nodeType === 1 ? t ? (n._stashedDisplay = n.style.display, n.style.display = "none") : (n.style.display = n._stashedDisplay || "", n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (t ? (n._stashedText = n.nodeValue, n.nodeValue = "") : n.nodeValue = n._stashedText || ""), r && r.nodeType === 8) if (n = r.data, n === "/$") {
				if (e === 0) break;
				e--;
			} else n !== "$" && n !== "$?" && n !== "$~" && n !== "$!" || e++;
			n = r;
		} while (n);
	}
	function tf(e) {
		var t = e.firstChild;
		for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
			var n = t;
			switch (t = t.nextSibling, n.nodeName) {
				case "HTML":
				case "HEAD":
				case "BODY":
					tf(n), St(n);
					continue;
				case "SCRIPT":
				case "STYLE": continue;
				case "LINK": if (n.rel.toLowerCase() === "stylesheet") continue;
			}
			e.removeChild(n);
		}
	}
	function nf(e, t, n, r) {
		for (; e.nodeType === 1;) {
			var i = n;
			if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
				if (!r && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
			} else if (!r) if (t === "input" && e.type === "hidden") {
				var a = i.name == null ? null : "" + i.name;
				if (i.type === "hidden" && e.getAttribute("name") === a) return e;
			} else return e;
			else if (!e[xt]) switch (t) {
				case "meta":
					if (!e.hasAttribute("itemprop")) break;
					return e;
				case "link":
					if (a = e.getAttribute("rel"), a === "stylesheet" && e.hasAttribute("data-precedence") || a !== i.rel || e.getAttribute("href") !== (i.href == null || i.href === "" ? null : i.href) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin) || e.getAttribute("title") !== (i.title == null ? null : i.title)) break;
					return e;
				case "style":
					if (e.hasAttribute("data-precedence")) break;
					return e;
				case "script":
					if (a = e.getAttribute("src"), (a !== (i.src == null ? null : i.src) || e.getAttribute("type") !== (i.type == null ? null : i.type) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin)) && a && e.hasAttribute("async") && !e.hasAttribute("itemprop")) break;
					return e;
				default: return e;
			}
			if (e = lf(e.nextSibling), e === null) break;
		}
		return null;
	}
	function rf(e, t, n) {
		if (t === "") return null;
		for (; e.nodeType !== 3;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = lf(e.nextSibling), e === null)) return null;
		return e;
	}
	function af(e, t) {
		for (; e.nodeType !== 8;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = lf(e.nextSibling), e === null)) return null;
		return e;
	}
	function of(e) {
		return e.data === "$?" || e.data === "$~";
	}
	function sf(e) {
		return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
	}
	function cf(e, t) {
		var n = e.ownerDocument;
		if (e.data === "$~") e._reactRetry = t;
		else if (e.data !== "$?" || n.readyState !== "loading") t();
		else {
			var r = function() {
				t(), n.removeEventListener("DOMContentLoaded", r);
			};
			n.addEventListener("DOMContentLoaded", r), e._reactRetry = r;
		}
	}
	function lf(e) {
		for (; e != null; e = e.nextSibling) {
			var t = e.nodeType;
			if (t === 1 || t === 3) break;
			if (t === 8) {
				if (t = e.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F") break;
				if (t === "/$" || t === "/&") return null;
			}
		}
		return e;
	}
	var uf = null;
	function df(e) {
		e = e.nextSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "/$" || n === "/&") {
					if (t === 0) return lf(e.nextSibling);
					t--;
				} else n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++;
			}
			e = e.nextSibling;
		}
		return null;
	}
	function ff(e) {
		e = e.previousSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&") {
					if (t === 0) return e;
					t--;
				} else n !== "/$" && n !== "/&" || t++;
			}
			e = e.previousSibling;
		}
		return null;
	}
	function pf(e, t, n) {
		switch (t = Vd(n), e) {
			case "html":
				if (e = t.documentElement, !e) throw Error(i(452));
				return e;
			case "head":
				if (e = t.head, !e) throw Error(i(453));
				return e;
			case "body":
				if (e = t.body, !e) throw Error(i(454));
				return e;
			default: throw Error(i(451));
		}
	}
	function mf(e) {
		for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
		St(e);
	}
	var hf = /* @__PURE__ */ new Map(), gf = /* @__PURE__ */ new Set();
	function _f(e) {
		return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument;
	}
	var vf = D.d;
	D.d = {
		f: yf,
		r: bf,
		D: Cf,
		C: wf,
		L: Tf,
		m: Ef,
		X: Of,
		S: Df,
		M: kf
	};
	function yf() {
		var e = vf.f(), t = xu();
		return e || t;
	}
	function bf(e) {
		var t = wt(e);
		t !== null && t.tag === 5 && t.type === "form" ? Ds(t) : vf.r(e);
	}
	var xf = typeof document > "u" ? null : document;
	function Sf(e, t, n) {
		var r = xf;
		if (r && typeof t == "string" && t) {
			var i = Kt(t);
			i = "link[rel=\"" + e + "\"][href=\"" + i + "\"]", typeof n == "string" && (i += "[crossorigin=\"" + n + "\"]"), gf.has(i) || (gf.add(i), e = {
				rel: e,
				crossOrigin: n,
				href: t
			}, r.querySelector(i) === null && (t = r.createElement("link"), Fd(t, "link", e), Dt(t), r.head.appendChild(t)));
		}
	}
	function Cf(e) {
		vf.D(e), Sf("dns-prefetch", e, null);
	}
	function wf(e, t) {
		vf.C(e, t), Sf("preconnect", e, t);
	}
	function Tf(e, t, n) {
		vf.L(e, t, n);
		var r = xf;
		if (r && e && t) {
			var i = "link[rel=\"preload\"][as=\"" + Kt(t) + "\"]";
			t === "image" && n && n.imageSrcSet ? (i += "[imagesrcset=\"" + Kt(n.imageSrcSet) + "\"]", typeof n.imageSizes == "string" && (i += "[imagesizes=\"" + Kt(n.imageSizes) + "\"]")) : i += "[href=\"" + Kt(e) + "\"]";
			var a = i;
			switch (t) {
				case "style":
					a = jf(e);
					break;
				case "script": a = Ff(e);
			}
			hf.has(a) || (e = h({
				rel: "preload",
				href: t === "image" && n && n.imageSrcSet ? void 0 : e,
				as: t
			}, n), hf.set(a, e), r.querySelector(i) !== null || t === "style" && r.querySelector(Mf(a)) || t === "script" && r.querySelector(If(a)) || (t = r.createElement("link"), Fd(t, "link", e), Dt(t), r.head.appendChild(t)));
		}
	}
	function Ef(e, t) {
		vf.m(e, t);
		var n = xf;
		if (n && e) {
			var r = t && typeof t.as == "string" ? t.as : "script", i = "link[rel=\"modulepreload\"][as=\"" + Kt(r) + "\"][href=\"" + Kt(e) + "\"]", a = i;
			switch (r) {
				case "audioworklet":
				case "paintworklet":
				case "serviceworker":
				case "sharedworker":
				case "worker":
				case "script": a = Ff(e);
			}
			if (!hf.has(a) && (e = h({
				rel: "modulepreload",
				href: e
			}, t), hf.set(a, e), n.querySelector(i) === null)) {
				switch (r) {
					case "audioworklet":
					case "paintworklet":
					case "serviceworker":
					case "sharedworker":
					case "worker":
					case "script": if (n.querySelector(If(a))) return;
				}
				r = n.createElement("link"), Fd(r, "link", e), Dt(r), n.head.appendChild(r);
			}
		}
	}
	function Df(e, t, n) {
		vf.S(e, t, n);
		var r = xf;
		if (r && e) {
			var i = Et(r).hoistableStyles, a = jf(e);
			t ||= "default";
			var o = i.get(a);
			if (!o) {
				var s = {
					loading: 0,
					preload: null
				};
				if (o = r.querySelector(Mf(a))) s.loading = 5;
				else {
					e = h({
						rel: "stylesheet",
						href: e,
						"data-precedence": t
					}, n), (n = hf.get(a)) && zf(e, n);
					var c = o = r.createElement("link");
					Dt(c), Fd(c, "link", e), c._p = new Promise(function(e, t) {
						c.onload = e, c.onerror = t;
					}), c.addEventListener("load", function() {
						s.loading |= 1;
					}), c.addEventListener("error", function() {
						s.loading |= 2;
					}), s.loading |= 4, Rf(o, t, r);
				}
				o = {
					type: "stylesheet",
					instance: o,
					count: 1,
					state: s
				}, i.set(a, o);
			}
		}
	}
	function Of(e, t) {
		vf.X(e, t);
		var n = xf;
		if (n && e) {
			var r = Et(n).hoistableScripts, i = Ff(e), a = r.get(i);
			a || (a = n.querySelector(If(i)), a || (e = h({
				src: e,
				async: !0
			}, t), (t = hf.get(i)) && Bf(e, t), a = n.createElement("script"), Dt(a), Fd(a, "link", e), n.head.appendChild(a)), a = {
				type: "script",
				instance: a,
				count: 1,
				state: null
			}, r.set(i, a));
		}
	}
	function kf(e, t) {
		vf.M(e, t);
		var n = xf;
		if (n && e) {
			var r = Et(n).hoistableScripts, i = Ff(e), a = r.get(i);
			a || (a = n.querySelector(If(i)), a || (e = h({
				src: e,
				async: !0,
				type: "module"
			}, t), (t = hf.get(i)) && Bf(e, t), a = n.createElement("script"), Dt(a), Fd(a, "link", e), n.head.appendChild(a)), a = {
				type: "script",
				instance: a,
				count: 1,
				state: null
			}, r.set(i, a));
		}
	}
	function Af(e, t, n, r) {
		var a = (a = _e.current) ? _f(a) : null;
		if (!a) throw Error(i(446));
		switch (e) {
			case "meta":
			case "title": return null;
			case "style": return typeof n.precedence == "string" && typeof n.href == "string" ? (t = jf(n.href), n = Et(a).hoistableStyles, r = n.get(t), r || (r = {
				type: "style",
				instance: null,
				count: 0,
				state: null
			}, n.set(t, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			case "link":
				if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
					e = jf(n.href);
					var o = Et(a).hoistableStyles, s = o.get(e);
					if (s || (a = a.ownerDocument || a, s = {
						type: "stylesheet",
						instance: null,
						count: 0,
						state: {
							loading: 0,
							preload: null
						}
					}, o.set(e, s), (o = a.querySelector(Mf(e))) && !o._p && (s.instance = o, s.state.loading = 5), hf.has(e) || (n = {
						rel: "preload",
						as: "style",
						href: n.href,
						crossOrigin: n.crossOrigin,
						integrity: n.integrity,
						media: n.media,
						hrefLang: n.hrefLang,
						referrerPolicy: n.referrerPolicy
					}, hf.set(e, n), o || Pf(a, e, n, s.state))), t && r === null) throw Error(i(528, ""));
					return s;
				}
				if (t && r !== null) throw Error(i(529, ""));
				return null;
			case "script": return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (t = Ff(n), n = Et(a).hoistableScripts, r = n.get(t), r || (r = {
				type: "script",
				instance: null,
				count: 0,
				state: null
			}, n.set(t, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			default: throw Error(i(444, e));
		}
	}
	function jf(e) {
		return "href=\"" + Kt(e) + "\"";
	}
	function Mf(e) {
		return "link[rel=\"stylesheet\"][" + e + "]";
	}
	function Nf(e) {
		return h({}, e, {
			"data-precedence": e.precedence,
			precedence: null
		});
	}
	function Pf(e, t, n, r) {
		e.querySelector("link[rel=\"preload\"][as=\"style\"][" + t + "]") ? r.loading = 1 : (t = e.createElement("link"), r.preload = t, t.addEventListener("load", function() {
			return r.loading |= 1;
		}), t.addEventListener("error", function() {
			return r.loading |= 2;
		}), Fd(t, "link", n), Dt(t), e.head.appendChild(t));
	}
	function Ff(e) {
		return "[src=\"" + Kt(e) + "\"]";
	}
	function If(e) {
		return "script[async]" + e;
	}
	function Lf(e, t, n) {
		if (t.count++, t.instance === null) switch (t.type) {
			case "style":
				var r = e.querySelector("style[data-href~=\"" + Kt(n.href) + "\"]");
				if (r) return t.instance = r, Dt(r), r;
				var a = h({}, n, {
					"data-href": n.href,
					"data-precedence": n.precedence,
					href: null,
					precedence: null
				});
				return r = (e.ownerDocument || e).createElement("style"), Dt(r), Fd(r, "style", a), Rf(r, n.precedence, e), t.instance = r;
			case "stylesheet":
				a = jf(n.href);
				var o = e.querySelector(Mf(a));
				if (o) return t.state.loading |= 4, t.instance = o, Dt(o), o;
				r = Nf(n), (a = hf.get(a)) && zf(r, a), o = (e.ownerDocument || e).createElement("link"), Dt(o);
				var s = o;
				return s._p = new Promise(function(e, t) {
					s.onload = e, s.onerror = t;
				}), Fd(o, "link", r), t.state.loading |= 4, Rf(o, n.precedence, e), t.instance = o;
			case "script": return o = Ff(n.src), (a = e.querySelector(If(o))) ? (t.instance = a, Dt(a), a) : (r = n, (a = hf.get(o)) && (r = h({}, n), Bf(r, a)), e = e.ownerDocument || e, a = e.createElement("script"), Dt(a), Fd(a, "link", r), e.head.appendChild(a), t.instance = a);
			case "void": return null;
			default: throw Error(i(443, t.type));
		}
		else t.type === "stylesheet" && !(t.state.loading & 4) && (r = t.instance, t.state.loading |= 4, Rf(r, n.precedence, e));
		return t.instance;
	}
	function Rf(e, t, n) {
		for (var r = n.querySelectorAll("link[rel=\"stylesheet\"][data-precedence],style[data-precedence]"), i = r.length ? r[r.length - 1] : null, a = i, o = 0; o < r.length; o++) {
			var s = r[o];
			if (s.dataset.precedence === t) a = s;
			else if (a !== i) break;
		}
		a ? a.parentNode.insertBefore(e, a.nextSibling) : (t = n.nodeType === 9 ? n.head : n, t.insertBefore(e, t.firstChild));
	}
	function zf(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.title ??= t.title;
	}
	function Bf(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.integrity ??= t.integrity;
	}
	var Vf = null;
	function Hf(e, t, n) {
		if (Vf === null) {
			var r = /* @__PURE__ */ new Map(), i = Vf = /* @__PURE__ */ new Map();
			i.set(n, r);
		} else i = Vf, r = i.get(n), r || (r = /* @__PURE__ */ new Map(), i.set(n, r));
		if (r.has(e)) return r;
		for (r.set(e, null), n = n.getElementsByTagName(e), i = 0; i < n.length; i++) {
			var a = n[i];
			if (!(a[xt] || a[ht] || e === "link" && a.getAttribute("rel") === "stylesheet") && a.namespaceURI !== "http://www.w3.org/2000/svg") {
				var o = a.getAttribute(t) || "";
				o = e + o;
				var s = r.get(o);
				s ? s.push(a) : r.set(o, [a]);
			}
		}
		return r;
	}
	function Uf(e, t, n) {
		e = e.ownerDocument || e, e.head.insertBefore(n, t === "title" ? e.querySelector("head > title") : null);
	}
	function Wf(e, t, n) {
		if (n === 1 || t.itemProp != null) return !1;
		switch (e) {
			case "meta":
			case "title": return !0;
			case "style":
				if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "") break;
				return !0;
			case "link":
				if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError) break;
				switch (t.rel) {
					case "stylesheet": return e = t.disabled, typeof t.precedence == "string" && e == null;
					default: return !0;
				}
			case "script": if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string") return !0;
		}
		return !1;
	}
	function Gf(e) {
		return !(e.type === "stylesheet" && !(e.state.loading & 3));
	}
	function Kf(e, t, n, r) {
		if (n.type === "stylesheet" && (typeof r.media != "string" || !1 !== matchMedia(r.media).matches) && !(n.state.loading & 4)) {
			if (n.instance === null) {
				var i = jf(r.href), a = t.querySelector(Mf(i));
				if (a) {
					t = a._p, typeof t == "object" && t && typeof t.then == "function" && (e.count++, e = Yf.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = a, Dt(a);
					return;
				}
				a = t.ownerDocument || t, r = Nf(r), (i = hf.get(i)) && zf(r, i), a = a.createElement("link"), Dt(a);
				var o = a;
				o._p = new Promise(function(e, t) {
					o.onload = e, o.onerror = t;
				}), Fd(a, "link", r), n.instance = a;
			}
			e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && !(n.state.loading & 3) && (e.count++, n = Yf.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
		}
	}
	var qf = 0;
	function Jf(e, t) {
		return e.stylesheets && e.count === 0 && Zf(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
			var r = setTimeout(function() {
				if (e.stylesheets && Zf(e, e.stylesheets), e.unsuspend) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}, 6e4 + t);
			0 < e.imgBytes && qf === 0 && (qf = 62500 * Rd());
			var i = setTimeout(function() {
				if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && Zf(e, e.stylesheets), e.unsuspend)) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}, (e.imgBytes > qf ? 50 : 800) + t);
			return e.unsuspend = n, function() {
				e.unsuspend = null, clearTimeout(r), clearTimeout(i);
			};
		} : null;
	}
	function Yf() {
		if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
			if (this.stylesheets) Zf(this, this.stylesheets);
			else if (this.unsuspend) {
				var e = this.unsuspend;
				this.unsuspend = null, e();
			}
		}
	}
	var Xf = null;
	function Zf(e, t) {
		e.stylesheets = null, e.unsuspend !== null && (e.count++, Xf = /* @__PURE__ */ new Map(), t.forEach(Qf, e), Xf = null, Yf.call(e));
	}
	function Qf(e, t) {
		if (!(t.state.loading & 4)) {
			var n = Xf.get(e);
			if (n) var r = n.get(null);
			else {
				n = /* @__PURE__ */ new Map(), Xf.set(e, n);
				for (var i = e.querySelectorAll("link[data-precedence],style[data-precedence]"), a = 0; a < i.length; a++) {
					var o = i[a];
					(o.nodeName === "LINK" || o.getAttribute("media") !== "not all") && (n.set(o.dataset.precedence, o), r = o);
				}
				r && n.set(null, r);
			}
			i = t.instance, o = i.getAttribute("data-precedence"), a = n.get(o) || r, a === r && n.set(null, i), n.set(o, i), this.count++, r = Yf.bind(this), i.addEventListener("load", r), i.addEventListener("error", r), a ? a.parentNode.insertBefore(i, a.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(i, e.firstChild)), t.state.loading |= 4;
		}
	}
	var $f = {
		$$typeof: C,
		Provider: null,
		Consumer: null,
		_currentValue: ue,
		_currentValue2: ue,
		_threadCount: 0
	};
	function ep(e, t, n, r, i, a, o, s, c) {
		this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = it(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = it(0), this.hiddenUpdates = it(null), this.identifierPrefix = r, this.onUncaughtError = i, this.onCaughtError = a, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.incompleteTransitions = /* @__PURE__ */ new Map();
	}
	function tp(e, t, n, r, i, a, o, s, c, l, u, d) {
		return e = new ep(e, t, n, o, c, l, u, d, s), t = 1, !0 === a && (t |= 24), a = fi(3, null, null, t), e.current = a, a.stateNode = e, t = ua(), t.refCount++, e.pooledCache = t, t.refCount++, a.memoizedState = {
			element: r,
			isDehydrated: n,
			cache: t
		}, Va(a), e;
	}
	function np(e) {
		return e ? (e = ui, e) : ui;
	}
	function rp(e, t, n, r, i, a) {
		i = np(i), r.context === null ? r.context = i : r.pendingContext = i, r = Ua(t), r.payload = { element: n }, a = a === void 0 ? null : a, a !== null && (r.callback = a), n = Wa(e, r, t), n !== null && (gu(n, e, t), Ga(n, e, t));
	}
	function ip(e, t) {
		if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
			var n = e.retryLane;
			e.retryLane = n !== 0 && n < t ? n : t;
		}
	}
	function ap(e, t) {
		ip(e, t), (e = e.alternate) && ip(e, t);
	}
	function op(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = si(e, 67108864);
			t !== null && gu(t, e, 67108864), ap(e, 67108864);
		}
	}
	function sp(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = mu();
			t = ut(t);
			var n = si(e, t);
			n !== null && gu(n, e, t), ap(e, t);
		}
	}
	var cp = !0;
	function lp(e, t, n, r) {
		var i = E.T;
		E.T = null;
		var a = D.p;
		try {
			D.p = 2, dp(e, t, n, r);
		} finally {
			D.p = a, E.T = i;
		}
	}
	function up(e, t, n, r) {
		var i = E.T;
		E.T = null;
		var a = D.p;
		try {
			D.p = 8, dp(e, t, n, r);
		} finally {
			D.p = a, E.T = i;
		}
	}
	function dp(e, t, n, r) {
		if (cp) {
			var i = fp(r);
			if (i === null) Td(e, t, r, pp, n), wp(e, r);
			else if (Ep(i, e, t, n, r)) r.stopPropagation();
			else if (wp(e, r), t & 4 && -1 < Cp.indexOf(e)) {
				for (; i !== null;) {
					var a = wt(i);
					if (a !== null) switch (a.tag) {
						case 3:
							if (a = a.stateNode, a.current.memoizedState.isDehydrated) {
								var o = $e(a.pendingLanes);
								if (o !== 0) {
									var s = a;
									for (s.pendingLanes |= 2, s.entangledLanes |= 2; o;) {
										var c = 1 << 31 - Ke(o);
										s.entanglements[1] |= c, o &= ~c;
									}
									id(a), !(G & 6) && (nu = Fe() + 500, ad(0, !1));
								}
							}
							break;
						case 31:
						case 13: s = si(a, 2), s !== null && gu(s, a, 2), xu(), ap(a, 2);
					}
					if (a = fp(r), a === null && Td(e, t, r, pp, n), a === i) break;
					i = a;
				}
				i !== null && r.stopPropagation();
			} else Td(e, t, r, null, n);
		}
	}
	function fp(e) {
		return e = un(e), mp(e);
	}
	var pp = null;
	function mp(e) {
		if (pp = null, e = Ct(e), e !== null) {
			var t = o(e);
			if (t === null) e = null;
			else {
				var n = t.tag;
				if (n === 13) {
					if (e = s(t), e !== null) return e;
					e = null;
				} else if (n === 31) {
					if (e = c(t), e !== null) return e;
					e = null;
				} else if (n === 3) {
					if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
					e = null;
				} else t !== e && (e = null);
			}
		}
		return pp = e, null;
	}
	function hp(e) {
		switch (e) {
			case "beforetoggle":
			case "cancel":
			case "click":
			case "close":
			case "contextmenu":
			case "copy":
			case "cut":
			case "auxclick":
			case "dblclick":
			case "dragend":
			case "dragstart":
			case "drop":
			case "focusin":
			case "focusout":
			case "input":
			case "invalid":
			case "keydown":
			case "keypress":
			case "keyup":
			case "mousedown":
			case "mouseup":
			case "paste":
			case "pause":
			case "play":
			case "pointercancel":
			case "pointerdown":
			case "pointerup":
			case "ratechange":
			case "reset":
			case "resize":
			case "seeked":
			case "submit":
			case "toggle":
			case "touchcancel":
			case "touchend":
			case "touchstart":
			case "volumechange":
			case "change":
			case "selectionchange":
			case "textInput":
			case "compositionstart":
			case "compositionend":
			case "compositionupdate":
			case "beforeblur":
			case "afterblur":
			case "beforeinput":
			case "blur":
			case "fullscreenchange":
			case "focus":
			case "hashchange":
			case "popstate":
			case "select":
			case "selectstart": return 2;
			case "drag":
			case "dragenter":
			case "dragexit":
			case "dragleave":
			case "dragover":
			case "mousemove":
			case "mouseout":
			case "mouseover":
			case "pointermove":
			case "pointerout":
			case "pointerover":
			case "scroll":
			case "touchmove":
			case "wheel":
			case "mouseenter":
			case "mouseleave":
			case "pointerenter":
			case "pointerleave": return 8;
			case "message": switch (Ie()) {
				case Le: return 2;
				case Re: return 8;
				case ze:
				case Be: return 32;
				case Ve: return 268435456;
				default: return 32;
			}
			default: return 32;
		}
	}
	var gp = !1, _p = null, vp = null, yp = null, bp = /* @__PURE__ */ new Map(), xp = /* @__PURE__ */ new Map(), Sp = [], Cp = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
	function wp(e, t) {
		switch (e) {
			case "focusin":
			case "focusout":
				_p = null;
				break;
			case "dragenter":
			case "dragleave":
				vp = null;
				break;
			case "mouseover":
			case "mouseout":
				yp = null;
				break;
			case "pointerover":
			case "pointerout":
				bp.delete(t.pointerId);
				break;
			case "gotpointercapture":
			case "lostpointercapture": xp.delete(t.pointerId);
		}
	}
	function Tp(e, t, n, r, i, a) {
		return e === null || e.nativeEvent !== a ? (e = {
			blockedOn: t,
			domEventName: n,
			eventSystemFlags: r,
			nativeEvent: a,
			targetContainers: [i]
		}, t !== null && (t = wt(t), t !== null && op(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
	}
	function Ep(e, t, n, r, i) {
		switch (t) {
			case "focusin": return _p = Tp(_p, e, t, n, r, i), !0;
			case "dragenter": return vp = Tp(vp, e, t, n, r, i), !0;
			case "mouseover": return yp = Tp(yp, e, t, n, r, i), !0;
			case "pointerover":
				var a = i.pointerId;
				return bp.set(a, Tp(bp.get(a) || null, e, t, n, r, i)), !0;
			case "gotpointercapture": return a = i.pointerId, xp.set(a, Tp(xp.get(a) || null, e, t, n, r, i)), !0;
		}
		return !1;
	}
	function Dp(e) {
		var t = Ct(e.target);
		if (t !== null) {
			var n = o(t);
			if (n !== null) {
				if (t = n.tag, t === 13) {
					if (t = s(n), t !== null) {
						e.blockedOn = t, pt(e.priority, function() {
							sp(n);
						});
						return;
					}
				} else if (t === 31) {
					if (t = c(n), t !== null) {
						e.blockedOn = t, pt(e.priority, function() {
							sp(n);
						});
						return;
					}
				} else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
					e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
					return;
				}
			}
		}
		e.blockedOn = null;
	}
	function Op(e) {
		if (e.blockedOn !== null) return !1;
		for (var t = e.targetContainers; 0 < t.length;) {
			var n = fp(e.nativeEvent);
			if (n === null) {
				n = e.nativeEvent;
				var r = new n.constructor(n.type, n);
				ln = r, n.target.dispatchEvent(r), ln = null;
			} else return t = wt(n), t !== null && op(t), e.blockedOn = n, !1;
			t.shift();
		}
		return !0;
	}
	function kp(e, t, n) {
		Op(e) && n.delete(t);
	}
	function Ap() {
		gp = !1, _p !== null && Op(_p) && (_p = null), vp !== null && Op(vp) && (vp = null), yp !== null && Op(yp) && (yp = null), bp.forEach(kp), xp.forEach(kp);
	}
	function jp(e, n) {
		e.blockedOn === n && (e.blockedOn = null, gp || (gp = !0, t.unstable_scheduleCallback(t.unstable_NormalPriority, Ap)));
	}
	var Mp = null;
	function Np(e) {
		Mp !== e && (Mp = e, t.unstable_scheduleCallback(t.unstable_NormalPriority, function() {
			Mp === e && (Mp = null);
			for (var t = 0; t < e.length; t += 3) {
				var n = e[t], r = e[t + 1], i = e[t + 2];
				if (typeof r != "function") {
					if (mp(r || n) === null) continue;
					break;
				}
				var a = wt(n);
				a !== null && (e.splice(t, 3), t -= 3, Ts(a, {
					pending: !0,
					data: i,
					method: n.method,
					action: r
				}, r, i));
			}
		}));
	}
	function Pp(e) {
		function t(t) {
			return jp(t, e);
		}
		_p !== null && jp(_p, e), vp !== null && jp(vp, e), yp !== null && jp(yp, e), bp.forEach(t), xp.forEach(t);
		for (var n = 0; n < Sp.length; n++) {
			var r = Sp[n];
			r.blockedOn === e && (r.blockedOn = null);
		}
		for (; 0 < Sp.length && (n = Sp[0], n.blockedOn === null);) Dp(n), n.blockedOn === null && Sp.shift();
		if (n = (e.ownerDocument || e).$$reactFormReplay, n != null) for (r = 0; r < n.length; r += 3) {
			var i = n[r], a = n[r + 1], o = i[gt] || null;
			if (typeof a == "function") o || Np(n);
			else if (o) {
				var s = null;
				if (a && a.hasAttribute("formAction")) {
					if (i = a, o = a[gt] || null) s = o.formAction;
					else if (mp(i) !== null) continue;
				} else s = o.action;
				typeof s == "function" ? n[r + 1] = s : (n.splice(r, 3), r -= 3), Np(n);
			}
		}
	}
	function Fp() {
		function e(e) {
			e.canIntercept && e.info === "react-transition" && e.intercept({
				handler: function() {
					return new Promise(function(e) {
						return i = e;
					});
				},
				focusReset: "manual",
				scroll: "manual"
			});
		}
		function t() {
			i !== null && (i(), i = null), r || setTimeout(n, 20);
		}
		function n() {
			if (!r && !navigation.transition) {
				var e = navigation.currentEntry;
				e && e.url != null && navigation.navigate(e.url, {
					state: e.getState(),
					info: "react-transition",
					history: "replace"
				});
			}
		}
		if (typeof navigation == "object") {
			var r = !1, i = null;
			return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(n, 100), function() {
				r = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), i !== null && (i(), i = null);
			};
		}
	}
	function Ip(e) {
		this._internalRoot = e;
	}
	Lp.prototype.render = Ip.prototype.render = function(e) {
		var t = this._internalRoot;
		if (t === null) throw Error(i(409));
		var n = t.current;
		rp(n, mu(), e, t, null, null);
	}, Lp.prototype.unmount = Ip.prototype.unmount = function() {
		var e = this._internalRoot;
		if (e !== null) {
			this._internalRoot = null;
			var t = e.containerInfo;
			rp(e.current, 2, null, e, null, null), xu(), t[_t] = null;
		}
	};
	function Lp(e) {
		this._internalRoot = e;
	}
	Lp.prototype.unstable_scheduleHydration = function(e) {
		if (e) {
			var t = ft();
			e = {
				blockedOn: null,
				target: e,
				priority: t
			};
			for (var n = 0; n < Sp.length && t !== 0 && t < Sp[n].priority; n++);
			Sp.splice(n, 0, e), n === 0 && Dp(e);
		}
	};
	var Rp = n.version;
	if (Rp !== "19.2.4") throw Error(i(527, Rp, "19.2.4"));
	D.findDOMNode = function(e) {
		var t = e._reactInternals;
		if (t === void 0) throw typeof e.render == "function" ? Error(i(188)) : (e = Object.keys(e).join(","), Error(i(268, e)));
		return e = d(t), e = e === null ? null : p(e), e = e === null ? null : e.stateNode, e;
	};
	var zp = {
		bundleType: 0,
		version: "19.2.4",
		rendererPackageName: "react-dom",
		currentDispatcherRef: E,
		reconcilerVersion: "19.2.4"
	};
	if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
		var Bp = __REACT_DEVTOOLS_GLOBAL_HOOK__;
		if (!Bp.isDisabled && Bp.supportsFiber) try {
			We = Bp.inject(zp), Ge = Bp;
		} catch {}
	}
	e.createRoot = function(e, t) {
		if (!a(e)) throw Error(i(299));
		var n = !1, r = "", o = Ks, s = qs, c = Js;
		return t != null && (!0 === t.unstable_strictMode && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onUncaughtError !== void 0 && (o = t.onUncaughtError), t.onCaughtError !== void 0 && (s = t.onCaughtError), t.onRecoverableError !== void 0 && (c = t.onRecoverableError)), t = tp(e, 1, !1, null, null, n, r, null, o, s, c, Fp), e[_t] = t.current, Cd(e), new Ip(t);
	};
})), g = /* @__PURE__ */ o(((e, t) => {
	function n() {
		if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = h();
})), _ = [
	"Top",
	"Right",
	"Bottom",
	"Left"
];
function v(e, t, ...n) {
	let [r, i = r, a = r, o = i] = n, s = [
		r,
		i,
		a,
		o
	], c = {};
	for (let n = 0; n < s.length; n += 1) if (s[n] || s[n] === 0) {
		let r = e + _[n] + t;
		c[r] = s[n];
	}
	return c;
}
//#endregion
//#region node_modules/@griffel/core/shorthands/borderWidth.esm.js
function y(...e) {
	return v("border", "Width", ...e);
}
//#endregion
//#region node_modules/@griffel/core/shorthands/borderStyle.esm.js
function b(...e) {
	return v("border", "Style", ...e);
}
//#endregion
//#region node_modules/@griffel/core/shorthands/borderColor.esm.js
function x(...e) {
	return v("border", "Color", ...e);
}
//#endregion
//#region node_modules/@griffel/core/shorthands/utils.esm.js
var S = [
	"none",
	"hidden",
	"dotted",
	"dashed",
	"solid",
	"double",
	"groove",
	"ridge",
	"inset",
	"outset"
];
function C(e) {
	return S.includes(e);
}
//#endregion
//#region node_modules/@griffel/core/shorthands/border.esm.js
function w(...e) {
	return C(e[0]) ? Object.assign({}, b(e[0]), e[1] && y(e[1]), e[2] && x(e[2])) : Object.assign({}, y(e[0]), e[1] && b(e[1]), e[2] && x(e[2]));
}
//#endregion
//#region node_modules/@griffel/core/shorthands/borderLeft.esm.js
function ee(...e) {
	return C(e[0]) ? Object.assign({ borderLeftStyle: e[0] }, e[1] && { borderLeftWidth: e[1] }, e[2] && { borderLeftColor: e[2] }) : Object.assign({ borderLeftWidth: e[0] }, e[1] && { borderLeftStyle: e[1] }, e[2] && { borderLeftColor: e[2] });
}
//#endregion
//#region node_modules/@griffel/core/shorthands/borderBottom.esm.js
function te(...e) {
	return C(e[0]) ? Object.assign({ borderBottomStyle: e[0] }, e[1] && { borderBottomWidth: e[1] }, e[2] && { borderBottomColor: e[2] }) : Object.assign({ borderBottomWidth: e[0] }, e[1] && { borderBottomStyle: e[1] }, e[2] && { borderBottomColor: e[2] });
}
//#endregion
//#region node_modules/@griffel/core/shorthands/borderRight.esm.js
function ne(...e) {
	return C(e[0]) ? Object.assign({ borderRightStyle: e[0] }, e[1] && { borderRightWidth: e[1] }, e[2] && { borderRightColor: e[2] }) : Object.assign({ borderRightWidth: e[0] }, e[1] && { borderRightStyle: e[1] }, e[2] && { borderRightColor: e[2] });
}
//#endregion
//#region node_modules/@griffel/core/shorthands/borderTop.esm.js
function T(...e) {
	return C(e[0]) ? Object.assign({ borderTopStyle: e[0] }, e[1] && { borderTopWidth: e[1] }, e[2] && { borderTopColor: e[2] }) : Object.assign({ borderTopWidth: e[0] }, e[1] && { borderTopStyle: e[1] }, e[2] && { borderTopColor: e[2] });
}
//#endregion
//#region node_modules/@griffel/core/shorthands/borderRadius.esm.js
function re(e, t = e, n = e, r = t) {
	return {
		borderBottomRightRadius: n,
		borderBottomLeftRadius: r,
		borderTopRightRadius: t,
		borderTopLeftRadius: e
	};
}
//#endregion
//#region node_modules/@griffel/core/shorthands/flex.esm.js
var ie = (e) => typeof e == "string" && /(\d+(\w+|%))/.test(e), ae = (e) => typeof e == "number" && !Number.isNaN(e), oe = (e) => e === "initial", se = (e) => e === "auto", ce = (e) => e === "none", le = [
	"content",
	"fit-content",
	"max-content",
	"min-content"
], E = (e) => le.some((t) => e === t) || ie(e);
function D(...e) {
	let t = e.length === 1, n = e.length === 2, r = e.length === 3;
	if (t) {
		let [t] = e;
		if (oe(t)) return {
			flexGrow: 0,
			flexShrink: 1,
			flexBasis: "auto"
		};
		if (se(t)) return {
			flexGrow: 1,
			flexShrink: 1,
			flexBasis: "auto"
		};
		if (ce(t)) return {
			flexGrow: 0,
			flexShrink: 0,
			flexBasis: "auto"
		};
		if (ae(t)) return {
			flexGrow: t,
			flexShrink: 1,
			flexBasis: 0
		};
		if (E(t)) return {
			flexGrow: 1,
			flexShrink: 1,
			flexBasis: t
		};
	}
	if (n) {
		let [t, n] = e;
		if (ae(n)) return {
			flexGrow: t,
			flexShrink: n,
			flexBasis: 0
		};
		if (E(n)) return {
			flexGrow: t,
			flexShrink: 1,
			flexBasis: n
		};
	}
	if (r) {
		let [t, n, r] = e;
		if (ae(t) && ae(n) && (se(r) || E(r))) return {
			flexGrow: t,
			flexShrink: n,
			flexBasis: r
		};
	}
	return {};
}
//#endregion
//#region node_modules/@griffel/core/shorthands/gap.esm.js
function ue(e, t = e) {
	return {
		columnGap: e,
		rowGap: t
	};
}
//#endregion
//#region node_modules/@griffel/core/shorthands/gridArea.esm.js
var de = /var\(.*\)/gi;
function fe(e) {
	return e === void 0 || typeof e == "number" || typeof e == "string" && !de.test(e);
}
var pe = /^[a-zA-Z0-9\-_\\#;]+$/, me = /^-moz-initial$|^auto$|^initial$|^inherit$|^revert$|^unset$|^span \d+$|^\d.*/;
function O(e) {
	return e !== void 0 && typeof e == "string" && pe.test(e) && !me.test(e);
}
function he(...e) {
	if (e.some((e) => !fe(e))) return {};
	let t = e[0] === void 0 ? "auto" : e[0], n = e[1] === void 0 ? O(t) ? t : "auto" : e[1];
	return {
		gridRowStart: t,
		gridColumnStart: n,
		gridRowEnd: e[2] === void 0 ? O(t) ? t : "auto" : e[2],
		gridColumnEnd: e[3] === void 0 ? O(n) ? n : "auto" : e[3]
	};
}
//#endregion
//#region node_modules/@griffel/core/shorthands/margin.esm.js
function ge(...e) {
	return v("margin", "", ...e);
}
//#endregion
//#region node_modules/@griffel/core/shorthands/marginBlock.esm.js
function _e(e, t = e) {
	return {
		marginBlockStart: e,
		marginBlockEnd: t
	};
}
//#endregion
//#region node_modules/@griffel/core/shorthands/marginInline.esm.js
function ve(e, t = e) {
	return {
		marginInlineStart: e,
		marginInlineEnd: t
	};
}
//#endregion
//#region node_modules/@griffel/core/shorthands/padding.esm.js
function ye(...e) {
	return v("padding", "", ...e);
}
//#endregion
//#region node_modules/@griffel/core/shorthands/paddingBlock.esm.js
function be(e, t = e) {
	return {
		paddingBlockStart: e,
		paddingBlockEnd: t
	};
}
//#endregion
//#region node_modules/@griffel/core/shorthands/paddingInline.esm.js
function xe(e, t = e) {
	return {
		paddingInlineStart: e,
		paddingInlineEnd: t
	};
}
//#endregion
//#region node_modules/@griffel/core/shorthands/overflow.esm.js
function Se(e, t = e) {
	return {
		overflowX: e,
		overflowY: t
	};
}
//#endregion
//#region node_modules/@griffel/core/shorthands/inset.esm.js
function Ce(...e) {
	let [t, n = t, r = t, i = n] = e;
	return {
		top: t,
		right: n,
		bottom: r,
		left: i
	};
}
//#endregion
//#region node_modules/@griffel/core/shorthands/outline.esm.js
function we(e, t, n) {
	return Object.assign({ outlineWidth: e }, t && { outlineStyle: t }, n && { outlineColor: n });
}
//#endregion
//#region node_modules/@griffel/core/shorthands/transition.esm.js
function Te(...e) {
	return De(e) ? {
		transitionDelay: e[0],
		transitionDuration: e[0],
		transitionProperty: e[0],
		transitionTimingFunction: e[0]
	} : Oe(e).reduce((e, [t, n = "0s", r = "0s", i = "ease"], a) => (a === 0 ? (e.transitionProperty = t, e.transitionDuration = n, e.transitionDelay = r, e.transitionTimingFunction = i) : (e.transitionProperty += `, ${t}`, e.transitionDuration += `, ${n}`, e.transitionDelay += `, ${r}`, e.transitionTimingFunction += `, ${i}`), e), {});
}
var Ee = [
	"-moz-initial",
	"inherit",
	"initial",
	"revert",
	"unset"
];
function De(e) {
	return e.length === 1 && Ee.includes(e[0]);
}
function Oe(e) {
	return e.length === 1 && Array.isArray(e[0]) ? e[0] : [e];
}
//#endregion
//#region node_modules/@griffel/core/shorthands/textDecoration.esm.js
function ke(e, ...t) {
	if (t.length === 0) return je(e) ? { textDecorationStyle: e } : { textDecorationLine: e };
	let [n, r, i] = t;
	return Object.assign({ textDecorationLine: e }, n && { textDecorationStyle: n }, r && { textDecorationColor: r }, i && { textDecorationThickness: i });
}
var Ae = [
	"dashed",
	"dotted",
	"double",
	"solid",
	"wavy"
];
function je(e) {
	return Ae.includes(e);
}
//#endregion
//#region node_modules/@griffel/core/constants.esm.js
var Me = typeof window > "u" ? global : window, Ne = "@griffel/";
function Pe(e, t) {
	return Me[Symbol.for(Ne + e)] || (Me[Symbol.for(Ne + e)] = t), Me[Symbol.for(Ne + e)];
}
var Fe = /* @__PURE__ */ Pe("DEFINITION_LOOKUP_TABLE", {}), Ie = "data-make-styles-bucket", Le = "data-priority", Re = {
	all: 1,
	borderColor: 1,
	borderStyle: 1,
	borderWidth: 1,
	borderBlock: 1,
	borderBlockEnd: 1,
	borderBlockStart: 1,
	borderInline: 1,
	borderInlineEnd: 1,
	borderInlineStart: 1
}, ze = "DO_NOT_USE_DIRECTLY: @griffel/reset-value";
//#endregion
//#region node_modules/@emotion/hash/dist/emotion-hash.esm.js
function Be(e) {
	for (var t = 0, n, r = 0, i = e.length; i >= 4; ++r, i -= 4) n = e.charCodeAt(r) & 255 | (e.charCodeAt(++r) & 255) << 8 | (e.charCodeAt(++r) & 255) << 16 | (e.charCodeAt(++r) & 255) << 24, n = (n & 65535) * 1540483477 + ((n >>> 16) * 59797 << 16), n ^= n >>> 24, t = (n & 65535) * 1540483477 + ((n >>> 16) * 59797 << 16) ^ (t & 65535) * 1540483477 + ((t >>> 16) * 59797 << 16);
	switch (i) {
		case 3: t ^= (e.charCodeAt(r + 2) & 255) << 16;
		case 2: t ^= (e.charCodeAt(r + 1) & 255) << 8;
		case 1: t ^= e.charCodeAt(r) & 255, t = (t & 65535) * 1540483477 + ((t >>> 16) * 59797 << 16);
	}
	return t ^= t >>> 13, t = (t & 65535) * 1540483477 + ((t >>> 16) * 59797 << 16), ((t ^ t >>> 15) >>> 0).toString(36);
}
//#endregion
//#region node_modules/@griffel/core/runtime/utils/hashSequence.esm.js
function Ve(e) {
	let t = e.length;
	if (t === 7) return e;
	for (let n = t; n < 7; n++) e += "0";
	return e;
}
function He(e, t, n = []) {
	return "___" + Ve(Be(e + t));
}
//#endregion
//#region node_modules/@griffel/core/runtime/reduceToClassNameForSlots.esm.js
function Ue(e, t) {
	let n = "", r = "";
	for (let i in e) {
		let a = e[i];
		if (a === 0) {
			r += i + " ";
			continue;
		}
		let o = Array.isArray(a), s = t === "rtl" ? (o ? a[1] : a) + " " : (o ? a[0] : a) + " ";
		n += s, r += s;
	}
	return [n.slice(0, -1), r.slice(0, -1)];
}
function We(e, t) {
	let n = {};
	for (let r in e) {
		let [i, a] = Ue(e[r], t);
		if (a === "") {
			n[r] = "";
			continue;
		}
		let o = He(a, t), s = o + (i === "" ? "" : " " + i);
		Fe[o] = [e[r], t], n[r] = s;
	}
	return n;
}
//#endregion
//#region node_modules/@griffel/core/mergeClasses.esm.js
var Ge = {};
function k() {
	let e = null, t = "", n = "", r = Array(arguments.length);
	for (let e = 0; e < arguments.length; e++) {
		let i = arguments[e];
		if (typeof i == "string" && i !== "") {
			let a = i.indexOf("___");
			if (a === -1) t += i + " ";
			else {
				let o = i.substr(a, 10);
				a > 0 && (t += i.slice(0, a)), n += o, r[e] = o;
			}
		}
	}
	if (n === "") return t.slice(0, -1);
	let i = Ge[n];
	if (i !== void 0) return t + i;
	let a = [];
	for (let t = 0; t < arguments.length; t++) {
		let n = r[t];
		if (n) {
			let t = Fe[n];
			t && (a.push(t[0]), e = t[1]);
		}
	}
	let o = Object.assign.apply(Object, [{}].concat(a)), [s, c] = Ue(o, e), l = He(c, e, r), u = l + " " + s;
	return Ge[n] = u, Fe[l] = [o, e], t + u;
}
//#endregion
//#region node_modules/@griffel/core/runtime/utils/normalizeCSSBucketEntry.esm.js
function Ke(e) {
	return Array.isArray(e) ? e : [e];
}
//#endregion
//#region node_modules/@griffel/core/renderer/createIsomorphicStyleSheet.esm.js
function qe(e, t, n, r) {
	let i = [];
	if (r[Ie] = t, r[Le] = String(n), e) for (let t in r) e.setAttribute(t, r[t]);
	function a(t) {
		return e?.sheet ? e.sheet.insertRule(t, e.sheet.cssRules.length) : i.push(t);
	}
	return {
		elementAttributes: r,
		insertRule: a,
		element: e,
		bucketName: t,
		cssRules() {
			return e?.sheet ? Array.from(e.sheet.cssRules).map((e) => e.cssText) : i;
		}
	};
}
var Je = /* @__PURE__ */ [
	"r",
	"d",
	"l",
	"v",
	"w",
	"f",
	"i",
	"h",
	"a",
	"s",
	"k",
	"t",
	"m",
	"c"
].reduce((e, t, n) => (e[t] = n, e), {});
function Ye(e, t, n) {
	return (e === "m" ? e + t : e) + n;
}
function Xe(e, t, n, r, i = {}) {
	let a = e === "m", o = i.m ?? "0", s = i.p ?? 0, c = Ye(e, o, s);
	if (!r.stylesheets[c]) {
		let l = t && t.createElement("style"), u = qe(l, e, s, Object.assign({}, r.styleElementAttributes, a && { media: o }));
		r.stylesheets[c] = u, t?.head && l && t.head.insertBefore(l, Qe(t, n, e, r, i));
	}
	return r.stylesheets[c];
}
function Ze(e, t, n) {
	return t + (n.m ?? "") === e.getAttribute(Ie) + (e.media ?? "");
}
function Qe(e, t, n, r, i = {}) {
	let a = Je[n], o = i.m ?? "", s = i.p ?? 0, c = (e) => a - Je[e.getAttribute(Ie)], l = e.head.querySelectorAll(`[${Ie}]`);
	if (n === "m") {
		let t = e.head.querySelectorAll(`[${Ie}="${n}"]`);
		t.length && (l = t, c = (e) => r.compareMediaQueries(o, e.media));
	}
	let u = (e) => Ze(e, n, i) ? s - Number(e.getAttribute("data-priority")) : c(e), d = l.length, f = d - 1;
	for (; f >= 0;) {
		let e = l.item(f);
		if (u(e) > 0) return e.nextSibling;
		f--;
	}
	return d > 0 ? l.item(0) : t ? t.nextSibling : null;
}
//#endregion
//#region node_modules/@griffel/core/renderer/safeInsertRule.esm.js
`${/* @__PURE__ */ [
	"-moz-placeholder",
	"-moz-focus-inner",
	"-moz-focusring",
	"-ms-input-placeholder",
	"-moz-read-write",
	"-moz-read-only"
].join("|")}`;
function $e(e, t) {
	try {
		e.insertRule(t);
	} catch {}
}
//#endregion
//#region node_modules/@griffel/core/renderer/createDOMRenderer.esm.js
var et = 0, tt = (e, t) => e < t ? -1 : e > t ? 1 : 0;
function nt(e = typeof document > "u" ? void 0 : document, t = {}) {
	let { classNameHashSalt: n, unstable_filterCSSRule: r, insertionPoint: i, styleElementAttributes: a, compareMediaQueries: o = tt } = t, s = {
		classNameHashSalt: n,
		insertionCache: {},
		stylesheets: {},
		styleElementAttributes: Object.freeze(a),
		compareMediaQueries: o,
		id: `d${et++}`,
		insertCSSRules(t) {
			for (let n in t) {
				let a = t[n];
				for (let t = 0, o = a.length; t < o; t++) {
					let [o, c] = Ke(a[t]), l = Xe(n, e, i || null, s, c);
					s.insertionCache[o] || (s.insertionCache[o] = n, r ? r(o) && $e(l, o) : $e(l, o));
				}
			}
		}
	};
	return s;
}
//#endregion
//#region node_modules/@griffel/core/insertionFactory.esm.js
var rt = () => {
	let e = {};
	return function(t, n) {
		e[t.id] === void 0 && (t.insertCSSRules(n), e[t.id] = !0);
	};
};
//#endregion
//#region node_modules/rtl-css-js/dist/esm/convert-9768a965.js
function it(e) {
	return e.reduce(function(e, t) {
		var n = t[0], r = t[1];
		return e[n] = r, e[r] = n, e;
	}, {});
}
function at(e) {
	return typeof e == "boolean";
}
function ot(e) {
	return typeof e == "function";
}
function st(e) {
	return typeof e == "number";
}
function ct(e) {
	return e == null;
}
function lt(e) {
	return e && typeof e == "object";
}
function ut(e) {
	return typeof e == "string";
}
function dt(e, t) {
	return e.indexOf(t) !== -1;
}
function ft(e) {
	return parseFloat(e) === 0 ? e : e[0] === "-" ? e.slice(1) : "-" + e;
}
function pt(e, t, n, r) {
	return t + ft(n) + r;
}
function mt(e) {
	var t = e.indexOf(".");
	if (t === -1) e = 100 - parseFloat(e) + "%";
	else {
		var n = e.length - t - 2;
		e = 100 - parseFloat(e), e = e.toFixed(n) + "%";
	}
	return e;
}
function ht(e) {
	return e.replace(/ +/g, " ").split(" ").map(function(e) {
		return e.trim();
	}).filter(Boolean).reduce(function(e, t) {
		var n = e.list, r = e.state, i = (t.match(/\(/g) || []).length, a = (t.match(/\)/g) || []).length;
		return r.parensDepth > 0 ? n[n.length - 1] = n[n.length - 1] + " " + t : n.push(t), r.parensDepth += i - a, {
			list: n,
			state: r
		};
	}, {
		list: [],
		state: { parensDepth: 0 }
	}).list;
}
function gt(e) {
	var t = ht(e);
	if (t.length <= 3 || t.length > 4) return e;
	var n = t[0], r = t[1], i = t[2];
	return [
		n,
		t[3],
		i,
		r
	].join(" ");
}
function _t(e) {
	return !at(e) && !ct(e);
}
function vt(e) {
	for (var t = [], n = 0, r = 0, i = !1; r < e.length;) !i && e[r] === "," ? (t.push(e.substring(n, r).trim()), r++, n = r) : e[r] === "(" ? (i = !0, r++) : (e[r] === ")" && (i = !1), r++);
	return n != r && t.push(e.substring(n, r + 1)), t;
}
var A = {
	padding: function(e) {
		var t = e.value;
		return st(t) ? t : gt(t);
	},
	textShadow: function(e) {
		var t = e.value;
		return vt(t).map(function(e) {
			return e.replace(/(^|\s)(-*)([.|\d]+)/, function(e, t, n, r) {
				if (r === "0") return e;
				var i = n === "" ? "-" : "";
				return "" + t + i + r;
			});
		}).join(",");
	},
	borderColor: function(e) {
		var t = e.value;
		return gt(t);
	},
	borderRadius: function(e) {
		var t = e.value;
		if (st(t)) return t;
		if (dt(t, "/")) {
			var n = t.split("/"), r = n[0], i = n[1], a = A.borderRadius({ value: r.trim() }), o = A.borderRadius({ value: i.trim() });
			return a + " / " + o;
		}
		var s = ht(t);
		switch (s.length) {
			case 2: return s.reverse().join(" ");
			case 4:
				var c = s[0], l = s[1], u = s[2];
				return [
					l,
					c,
					s[3],
					u
				].join(" ");
			default: return t;
		}
	},
	background: function(e) {
		var t = e.value, n = e.valuesToConvert, r = e.isRtl, i = e.bgImgDirectionRegex, a = e.bgPosDirectionRegex;
		if (st(t)) return t;
		var o = t.replace(/(url\(.*?\))|(rgba?\(.*?\))|(hsl\(.*?\))|(#[a-fA-F0-9]+)|((^| )(\D)+( |$))/g, "").trim();
		return t = t.replace(o, A.backgroundPosition({
			value: o,
			valuesToConvert: n,
			isRtl: r,
			bgPosDirectionRegex: a
		})), A.backgroundImage({
			value: t,
			valuesToConvert: n,
			bgImgDirectionRegex: i
		});
	},
	backgroundImage: function(e) {
		var t = e.value, n = e.valuesToConvert, r = e.bgImgDirectionRegex;
		return !dt(t, "url(") && !dt(t, "linear-gradient(") ? t : t.replace(r, function(e, t, r) {
			return e.replace(r, n[r]);
		});
	},
	backgroundPosition: function(e) {
		var t = e.value, n = e.valuesToConvert, r = e.isRtl, i = e.bgPosDirectionRegex;
		return t.replace(r ? /^((-|\d|\.)+%)/ : null, function(e, t) {
			return mt(t);
		}).replace(i, function(e) {
			return n[e];
		});
	},
	backgroundPositionX: function(e) {
		var t = e.value, n = e.valuesToConvert, r = e.isRtl, i = e.bgPosDirectionRegex;
		return st(t) ? t : A.backgroundPosition({
			value: t,
			valuesToConvert: n,
			isRtl: r,
			bgPosDirectionRegex: i
		});
	},
	transition: function(e) {
		var t = e.value, n = e.propertiesToConvert;
		return t.split(/,\s*/g).map(function(e) {
			var t = e.split(" ");
			return t[0] = n[t[0]] || t[0], t.join(" ");
		}).join(", ");
	},
	transitionProperty: function(e) {
		var t = e.value, n = e.propertiesToConvert;
		return t.split(/,\s*/g).map(function(e) {
			return n[e] || e;
		}).join(", ");
	},
	transform: function(e) {
		var t = e.value, n = "[^\\u0020-\\u007e]", r = "(?:(?:(?:\\[0-9a-f]{1,6})(?:\\r\\n|\\s)?)|\\\\[^\\r\\n\\f0-9a-f])", i = "((?:-?" + ("(?:[0-9]*\\.[0-9]+|[0-9]+)(?:\\s*(?:em|ex|px|cm|mm|in|pt|pc|deg|rad|grad|ms|s|hz|khz|%)|" + ("-?" + ("(?:[_a-z]|" + n + "|" + r + ")") + ("(?:[_a-z0-9-]|" + n + "|" + r + ")") + "*") + ")?") + ")|(?:inherit|auto))", a = RegExp("(translateX\\s*\\(\\s*)" + i + "(\\s*\\))", "gi"), o = RegExp("(translate\\s*\\(\\s*)" + i + "((?:\\s*,\\s*" + i + "){0,1}\\s*\\))", "gi"), s = RegExp("(translate3d\\s*\\(\\s*)" + i + "((?:\\s*,\\s*" + i + "){0,2}\\s*\\))", "gi"), c = RegExp("(rotate[ZY]?\\s*\\(\\s*)" + i + "(\\s*\\))", "gi");
		return t.replace(a, pt).replace(o, pt).replace(s, pt).replace(c, pt);
	}
};
A.objectPosition = A.backgroundPosition, A.margin = A.padding, A.borderWidth = A.padding, A.boxShadow = A.textShadow, A.webkitBoxShadow = A.boxShadow, A.mozBoxShadow = A.boxShadow, A.WebkitBoxShadow = A.boxShadow, A.MozBoxShadow = A.boxShadow, A.borderStyle = A.borderColor, A.webkitTransform = A.transform, A.mozTransform = A.transform, A.WebkitTransform = A.transform, A.MozTransform = A.transform, A.transformOrigin = A.backgroundPosition, A.webkitTransformOrigin = A.transformOrigin, A.mozTransformOrigin = A.transformOrigin, A.WebkitTransformOrigin = A.transformOrigin, A.MozTransformOrigin = A.transformOrigin, A.webkitTransition = A.transition, A.mozTransition = A.transition, A.WebkitTransition = A.transition, A.MozTransition = A.transition, A.webkitTransitionProperty = A.transitionProperty, A.mozTransitionProperty = A.transitionProperty, A.WebkitTransitionProperty = A.transitionProperty, A.MozTransitionProperty = A.transitionProperty, A["text-shadow"] = A.textShadow, A["border-color"] = A.borderColor, A["border-radius"] = A.borderRadius, A["background-image"] = A.backgroundImage, A["background-position"] = A.backgroundPosition, A["background-position-x"] = A.backgroundPositionX, A["object-position"] = A.objectPosition, A["border-width"] = A.padding, A["box-shadow"] = A.textShadow, A["-webkit-box-shadow"] = A.textShadow, A["-moz-box-shadow"] = A.textShadow, A["border-style"] = A.borderColor, A["-webkit-transform"] = A.transform, A["-moz-transform"] = A.transform, A["transform-origin"] = A.transformOrigin, A["-webkit-transform-origin"] = A.transformOrigin, A["-moz-transform-origin"] = A.transformOrigin, A["-webkit-transition"] = A.transition, A["-moz-transition"] = A.transition, A["transition-property"] = A.transitionProperty, A["-webkit-transition-property"] = A.transitionProperty, A["-moz-transition-property"] = A.transitionProperty;
var yt = it([
	["paddingLeft", "paddingRight"],
	["marginLeft", "marginRight"],
	["left", "right"],
	["borderLeft", "borderRight"],
	["borderLeftColor", "borderRightColor"],
	["borderLeftStyle", "borderRightStyle"],
	["borderLeftWidth", "borderRightWidth"],
	["borderTopLeftRadius", "borderTopRightRadius"],
	["borderBottomLeftRadius", "borderBottomRightRadius"],
	["padding-left", "padding-right"],
	["margin-left", "margin-right"],
	["border-left", "border-right"],
	["border-left-color", "border-right-color"],
	["border-left-style", "border-right-style"],
	["border-left-width", "border-right-width"],
	["border-top-left-radius", "border-top-right-radius"],
	["border-bottom-left-radius", "border-bottom-right-radius"]
]), bt = ["content"], xt = it([
	["ltr", "rtl"],
	["left", "right"],
	["w-resize", "e-resize"],
	["sw-resize", "se-resize"],
	["nw-resize", "ne-resize"]
]), St = /* @__PURE__ */ RegExp("(^|\\W|_)((ltr)|(rtl)|(left)|(right))(\\W|_|$)", "g"), Ct = /* @__PURE__ */ RegExp("(left)|(right)");
function wt(e) {
	return Object.keys(e).reduce(function(t, n) {
		var r = e[n];
		if (ut(r) && (r = r.trim()), dt(bt, n)) return t[n] = r, t;
		var i = Tt(n, r), a = i.key;
		return t[a] = i.value, t;
	}, Array.isArray(e) ? [] : {});
}
function Tt(e, t) {
	var n = /\/\*\s?@noflip\s?\*\//.test(t), r = n ? e : Et(e);
	return {
		key: r,
		value: n ? t : Dt(r, t)
	};
}
function Et(e) {
	return yt[e] || e;
}
function Dt(e, t) {
	if (!_t(t)) return t;
	if (lt(t)) return wt(t);
	var n = st(t), r = ot(t), i = n || r ? t : t.replace(/ !important.*?$/, ""), a = !n && i.length !== t.length, o = A[e], s = o ? o({
		value: i,
		valuesToConvert: xt,
		propertiesToConvert: yt,
		isRtl: !0,
		bgImgDirectionRegex: St,
		bgPosDirectionRegex: Ct
	}) : xt[i] || i;
	return a ? s + " !important" : s;
}
//#endregion
//#region node_modules/@griffel/core/runtime/utils/hyphenateProperty.esm.js
var Ot = /[A-Z]/g, kt = /^ms-/, At = {};
function jt(e) {
	return "-" + e.toLowerCase();
}
function Mt(e) {
	if (Object.prototype.hasOwnProperty.call(At, e)) return At[e];
	if (e.substr(0, 2) === "--") return e;
	let t = e.replace(Ot, jt);
	return At[e] = kt.test(t) ? "-" + t : t;
}
//#endregion
//#region node_modules/@griffel/core/runtime/utils/normalizeNestedProperty.esm.js
function Nt(e) {
	return e.charAt(0) === "&" ? e.slice(1) : e;
}
//#endregion
//#region node_modules/stylis/src/Enum.js
var Pt = "-moz-", Ft = "-webkit-", It = "comm", Lt = "rule", Rt = "decl", zt = "@media", Bt = "@import", Vt = "@supports", Ht = "@namespace", Ut = "@keyframes", Wt = "@layer", Gt = Math.abs, Kt = String.fromCharCode, qt = Object.assign;
function Jt(e, t) {
	return $t(e, 0) ^ 45 ? (((t << 2 ^ $t(e, 0)) << 2 ^ $t(e, 1)) << 2 ^ $t(e, 2)) << 2 ^ $t(e, 3) : 0;
}
function Yt(e) {
	return e.trim();
}
function Xt(e, t) {
	return (e = t.exec(e)) ? e[0] : e;
}
function Zt(e, t, n) {
	return e.replace(t, n);
}
function Qt(e, t, n) {
	return e.indexOf(t, n);
}
function $t(e, t) {
	return e.charCodeAt(t) | 0;
}
function en(e, t, n) {
	return e.slice(t, n);
}
function tn(e) {
	return e.length;
}
function nn(e) {
	return e.length;
}
function rn(e, t) {
	return t.push(e), e;
}
function an(e, t) {
	return e.map(t).join("");
}
//#endregion
//#region node_modules/stylis/src/Tokenizer.js
var on = 1, sn = 1, cn = 0, ln = 0, un = 0, dn = "";
function fn(e, t, n, r, i, a, o, s) {
	return {
		value: e,
		root: t,
		parent: n,
		type: r,
		props: i,
		children: a,
		line: on,
		column: sn,
		length: o,
		return: "",
		siblings: s
	};
}
function pn(e, t) {
	return qt(fn("", null, null, "", null, null, 0, e.siblings), e, { length: -e.length }, t);
}
function mn() {
	return un;
}
function hn() {
	return un = ln > 0 ? $t(dn, --ln) : 0, sn--, un === 10 && (sn = 1, on--), un;
}
function gn() {
	return un = ln < cn ? $t(dn, ln++) : 0, sn++, un === 10 && (sn = 1, on++), un;
}
function _n() {
	return $t(dn, ln);
}
function vn() {
	return ln;
}
function yn(e, t) {
	return en(dn, e, t);
}
function bn(e) {
	switch (e) {
		case 0:
		case 9:
		case 10:
		case 13:
		case 32: return 5;
		case 33:
		case 43:
		case 44:
		case 47:
		case 62:
		case 64:
		case 126:
		case 59:
		case 123:
		case 125: return 4;
		case 58: return 3;
		case 34:
		case 39:
		case 40:
		case 91: return 2;
		case 41:
		case 93: return 1;
	}
	return 0;
}
function xn(e) {
	return on = sn = 1, cn = tn(dn = e), ln = 0, [];
}
function Sn(e) {
	return dn = "", e;
}
function Cn(e) {
	return Yt(yn(ln - 1, On(e === 91 ? e + 2 : e === 40 ? e + 1 : e)));
}
function wn(e) {
	return Sn(En(xn(e)));
}
function Tn(e) {
	for (; (un = _n()) && un < 33;) gn();
	return bn(e) > 2 || bn(un) > 3 ? "" : " ";
}
function En(e) {
	for (; gn();) switch (bn(un)) {
		case 0:
			rn(An(ln - 1), e);
			break;
		case 2:
			rn(Cn(un), e);
			break;
		default: rn(Kt(un), e);
	}
	return e;
}
function Dn(e, t) {
	for (; --t && gn() && !(un < 48 || un > 102 || un > 57 && un < 65 || un > 70 && un < 97););
	return yn(e, vn() + (t < 6 && _n() == 32 && gn() == 32));
}
function On(e) {
	for (; gn();) switch (un) {
		case e: return ln;
		case 34:
		case 39:
			e !== 34 && e !== 39 && On(un);
			break;
		case 40:
			e === 41 && On(e);
			break;
		case 92:
			gn();
			break;
	}
	return ln;
}
function kn(e, t) {
	for (; gn() && e + un !== 57 && !(e + un === 84 && _n() === 47););
	return "/*" + yn(t, ln - 1) + "*" + Kt(e === 47 ? e : gn());
}
function An(e) {
	for (; !bn(_n());) gn();
	return yn(e, ln);
}
//#endregion
//#region node_modules/stylis/src/Parser.js
function jn(e) {
	return Sn(Mn("", null, null, null, [""], e = xn(e), 0, [0], e));
}
function Mn(e, t, n, r, i, a, o, s, c) {
	for (var l = 0, u = 0, d = o, f = 0, p = 0, m = 0, h = 1, g = 1, _ = 1, v = 0, y = "", b = i, x = a, S = r, C = y; g;) switch (m = v, v = gn()) {
		case 40: if (m != 108 && $t(C, d - 1) == 58) {
			Qt(C += Zt(Cn(v), "&", "&\f"), "&\f", Gt(l ? s[l - 1] : 0)) != -1 && (_ = -1);
			break;
		}
		case 34:
		case 39:
		case 91:
			C += Cn(v);
			break;
		case 9:
		case 10:
		case 13:
		case 32:
			C += Tn(m);
			break;
		case 92:
			C += Dn(vn() - 1, 7);
			continue;
		case 47:
			switch (_n()) {
				case 42:
				case 47:
					rn(Pn(kn(gn(), vn()), t, n, c), c), (bn(m || 1) == 5 || bn(_n() || 1) == 5) && tn(C) && en(C, -1, void 0) !== " " && (C += " ");
					break;
				default: C += "/";
			}
			break;
		case 123 * h: s[l++] = tn(C) * _;
		case 125 * h:
		case 59:
		case 0:
			switch (v) {
				case 0:
				case 125: g = 0;
				case 59 + u:
					_ == -1 && (C = Zt(C, /\f/g, "")), p > 0 && (tn(C) - d || h === 0 && m === 47) && rn(p > 32 ? Fn(C + ";", r, n, d - 1, c) : Fn(Zt(C, " ", "") + ";", r, n, d - 2, c), c);
					break;
				case 59: C += ";";
				default: if (rn(S = Nn(C, t, n, l, u, i, s, y, b = [], x = [], d, a), a), v === 123) if (u === 0) Mn(C, t, S, S, b, a, d, s, x);
				else {
					switch (f) {
						case 99: if ($t(C, 3) === 110) break;
						case 108: if ($t(C, 2) === 97) break;
						default: u = 0;
						case 100:
						case 109:
						case 115:
					}
					u ? Mn(e, S, S, r && rn(Nn(e, S, S, 0, 0, i, s, y, i, b = [], d, x), x), i, x, d, s, r ? b : x) : Mn(C, S, S, S, [""], x, 0, s, x);
				}
			}
			l = u = p = 0, h = _ = 1, y = C = "", d = o;
			break;
		case 58: d = 1 + tn(C), p = m;
		default:
			if (h < 1) {
				if (v == 123) --h;
				else if (v == 125 && h++ == 0 && hn() == 125) continue;
			}
			switch (C += Kt(v), v * h) {
				case 38:
					_ = u > 0 ? 1 : (C += "\f", -1);
					break;
				case 44:
					s[l++] = (tn(C) - 1) * _, _ = 1;
					break;
				case 64:
					_n() === 45 && (C += Cn(gn())), f = _n(), u = d = tn(y = C += An(vn())), v++;
					break;
				case 45: m === 45 && tn(C) == 2 && (h = 0);
			}
	}
	return a;
}
function Nn(e, t, n, r, i, a, o, s, c, l, u, d) {
	for (var f = i - 1, p = i === 0 ? a : [""], m = nn(p), h = 0, g = 0, _ = 0; h < r; ++h) for (var v = 0, y = en(e, f + 1, f = Gt(g = o[h])), b = e; v < m; ++v) (b = Yt(g > 0 ? p[v] + " " + y : Zt(y, /&\f/g, p[v]))) && (c[_++] = b);
	return fn(e, t, n, i === 0 ? Lt : s, c, l, u, d);
}
function Pn(e, t, n, r) {
	return fn(e, t, n, It, Kt(mn()), en(e, 2, -2), 0, r);
}
function Fn(e, t, n, r, i) {
	return fn(e, t, n, Rt, en(e, 0, r), en(e, r + 1, -1), r, i);
}
//#endregion
//#region node_modules/stylis/src/Serializer.js
function In(e, t) {
	for (var n = "", r = 0; r < e.length; r++) n += t(e[r], r, e, t) || "";
	return n;
}
function Ln(e, t, n, r) {
	switch (e.type) {
		case Wt: if (e.children.length) break;
		case Bt:
		case Ht:
		case Rt: return e.return = e.return || e.value;
		case It: return "";
		case Ut: return e.return = e.value + "{" + In(e.children, r) + "}";
		case Lt: if (!tn(e.value = e.props.join(","))) return "";
	}
	return tn(n = In(e.children, r)) ? e.return = e.value + "{" + n + "}" : "";
}
//#endregion
//#region node_modules/stylis/src/Middleware.js
function Rn(e) {
	var t = nn(e);
	return function(n, r, i, a) {
		for (var o = "", s = 0; s < t; s++) o += e[s](n, r, i, a) || "";
		return o;
	};
}
function zn(e) {
	return function(t) {
		t.root || (t = t.return) && e(t);
	};
}
//#endregion
//#region node_modules/@griffel/core/runtime/stylis/globalPlugin.esm.js
var Bn = (e) => {
	switch (e.type) {
		case Lt:
			if (typeof e.props == "string") return;
			e.props = e.props.map((e) => e.indexOf(":global(") === -1 ? e : wn(e).reduce((e, t, n, r) => {
				if (t === "") return e;
				if (t === ":" && r[n + 1] === "global") {
					let t = r[n + 2].slice(1, -1) + " ";
					return e.unshift(t), r[n + 1] = "", r[n + 2] = "", e;
				}
				return e.push(t), e;
			}, []).join(""));
	}
};
//#endregion
//#region node_modules/@griffel/core/runtime/stylis/prefixerPlugin.esm.js
function Vn(e, t, n) {
	switch (Jt(e, t)) {
		case 5103: return Ft + "print-" + e + e;
		case 3191:
		case 6645:
		case 3005:
		case 6391:
		case 5879:
		case 5623:
		case 6135:
		case 4599:
		case 4855: return Ft + e + e;
		case 4215:
			if ($t(e, 9) === 102 || $t(e, t + 1) === 116) return Ft + e + e;
			break;
		case 4789: return Pt + e + e;
		case 5349:
		case 4246:
		case 6968: return Ft + e + Pt + e + e;
		case 6187: if (!Xt(e, /grab/)) return Zt(Zt(Zt(e, /(zoom-|grab)/, Ft + "$1"), /(image-set)/, Ft + "$1"), e, "") + e;
		case 5495:
		case 3959: return Zt(e, /(image-set\([^]*)/, Ft + "$1$`$1");
		case 4095:
		case 3583:
		case 4068:
		case 2532: return Zt(e, /(.+)-inline(.+)/, Ft + "$1$2") + e;
		case 8116:
		case 7059:
		case 5753:
		case 5535:
		case 5445:
		case 5701:
		case 4933:
		case 4677:
		case 5533:
		case 5789:
		case 5021:
		case 4765:
			if (tn(e) - 1 - t > 6) switch ($t(e, t + 1)) {
				case 102: if ($t(e, t + 3) === 108) return Zt(e, /(.+:)(.+)-([^]+)/, "$1" + Ft + "$2-$3$1" + Pt + ($t(e, t + 3) == 108 ? "$3" : "$2-$3")) + e;
				case 115: return ~Qt(e, "stretch") ? Vn(Zt(e, "stretch", "fill-available"), t) + e : e;
			}
			break;
	}
	return e;
}
function Hn(e, t, n, r) {
	if (e.length > -1 && !e.return) switch (e.type) {
		case Rt:
			e.return = Vn(e.value, e.length);
			return;
		case Lt: if (e.length) return an(e.props, function(t) {
			switch (Xt(t, /(::plac\w+|:read-\w+)/)) {
				case ":read-only":
				case ":read-write": return In([pn(e, { props: [Zt(t, /:(read-\w+)/, ":" + Pt + "$1")] })], r);
				case "::placeholder": return In([pn(e, { props: [Zt(t, /:(plac\w+)/, ":" + Ft + "input-$1")] }), pn(e, { props: [Zt(t, /:(plac\w+)/, ":" + Pt + "$1")] })], r);
			}
			return "";
		});
	}
}
//#endregion
//#region node_modules/@griffel/core/runtime/stylis/isAtRuleElement.esm.js
function Un(e) {
	switch (e.type) {
		case "@container":
		case zt:
		case Vt:
		case Wt: return !0;
	}
	return !1;
}
//#endregion
//#region node_modules/@griffel/core/runtime/stylis/sortClassesInAtRulesPlugin.esm.js
var Wn = (e) => {
	Un(e) && Array.isArray(e.children) && e.children.sort((e, t) => e.props[0] > t.props[0] ? 1 : -1);
};
//#endregion
//#region node_modules/@griffel/core/runtime/compileCSSRules.esm.js
function Gn() {}
function Kn(e, t) {
	let n = [];
	return In(jn(e), Rn([
		Bn,
		t ? Wn : Gn,
		Hn,
		Ln,
		zn((e) => n.push(e))
	])), n;
}
//#endregion
//#region node_modules/@griffel/core/runtime/compileAtomicCSSRule.esm.js
var qn = /,( *[^ &])/g;
function Jn(e) {
	return "&" + Nt(e.replace(qn, ",&$1"));
}
function Yn(e, t, n) {
	let r = t;
	return n.length > 0 && (r = n.reduceRight((e, t) => `${Jn(t)} { ${e} }`, t)), `${e}{${r}}`;
}
function Xn(e, t) {
	let { className: n, selectors: r, property: i, rtlClassName: a, rtlProperty: o, rtlValue: s, value: c } = e, { container: l, layer: u, media: d, supports: f } = t, p = Yn(`.${n}`, Array.isArray(c) ? `${c.map((e) => `${Mt(i)}: ${e}`).join(";")};` : `${Mt(i)}: ${c};`, r);
	if (o && a) {
		let e = `.${a}`, t = Array.isArray(s) ? `${s.map((e) => `${Mt(o)}: ${e}`).join(";")};` : `${Mt(o)}: ${s};`;
		p += Yn(e, t, r);
	}
	return d && (p = `@media ${d} { ${p} }`), u && (p = `@layer ${u} { ${p} }`), f && (p = `@supports ${f} { ${p} }`), l && (p = `@container ${l} { ${p} }`), Kn(p, !0);
}
//#endregion
//#region node_modules/@griffel/core/runtime/utils/cssifyObject.esm.js
function Zn(e) {
	let t = "";
	for (let n in e) {
		let r = e[n];
		if (typeof r == "string" || typeof r == "number") {
			t += Mt(n) + ":" + r + ";";
			continue;
		}
		if (Array.isArray(r)) for (let e of r) t += Mt(n) + ":" + e + ";";
	}
	return t;
}
//#endregion
//#region node_modules/@griffel/core/runtime/compileKeyframeCSS.esm.js
function Qn(e) {
	let t = "";
	for (let n in e) t += `${n}{${Zn(e[n])}}`;
	return t;
}
function $n(e, t) {
	let n = `@keyframes ${e} {${t}}`, r = [];
	return In(jn(n), Rn([
		Ln,
		Hn,
		zn((e) => r.push(e))
	])), r;
}
//#endregion
//#region node_modules/@griffel/core/runtime/shorthands.esm.js
var er = {
	animation: [-1, [
		"animationDelay",
		"animationDirection",
		"animationDuration",
		"animationFillMode",
		"animationIterationCount",
		"animationName",
		"animationPlayState",
		"animationTimeline",
		"animationTimingFunction"
	]],
	animationRange: [-1, ["animationRangeEnd", "animationRangeStart"]],
	background: [-2, [
		"backgroundAttachment",
		"backgroundClip",
		"backgroundColor",
		"backgroundImage",
		"backgroundOrigin",
		"backgroundPosition",
		"backgroundPositionX",
		"backgroundPositionY",
		"backgroundRepeat",
		"backgroundSize"
	]],
	backgroundPosition: [-1, ["backgroundPositionX", "backgroundPositionY"]],
	border: [-2, [
		"borderBottom",
		"borderBottomColor",
		"borderBottomStyle",
		"borderBottomWidth",
		"borderLeft",
		"borderLeftColor",
		"borderLeftStyle",
		"borderLeftWidth",
		"borderRight",
		"borderRightColor",
		"borderRightStyle",
		"borderRightWidth",
		"borderTop",
		"borderTopColor",
		"borderTopStyle",
		"borderTopWidth"
	]],
	borderBottom: [-1, [
		"borderBottomColor",
		"borderBottomStyle",
		"borderBottomWidth"
	]],
	borderImage: [-1, [
		"borderImageOutset",
		"borderImageRepeat",
		"borderImageSlice",
		"borderImageSource",
		"borderImageWidth"
	]],
	borderLeft: [-1, [
		"borderLeftColor",
		"borderLeftStyle",
		"borderLeftWidth"
	]],
	borderRadius: [-1, [
		"borderBottomLeftRadius",
		"borderBottomRightRadius",
		"borderTopLeftRadius",
		"borderTopRightRadius"
	]],
	borderRight: [-1, [
		"borderRightColor",
		"borderRightStyle",
		"borderRightWidth"
	]],
	borderTop: [-1, [
		"borderTopColor",
		"borderTopStyle",
		"borderTopWidth"
	]],
	caret: [-1, ["caretColor", "caretShape"]],
	columnRule: [-1, [
		"columnRuleColor",
		"columnRuleStyle",
		"columnRuleWidth"
	]],
	columns: [-1, ["columnCount", "columnWidth"]],
	containIntrinsicSize: [-1, ["containIntrinsicHeight", "containIntrinsicWidth"]],
	container: [-1, ["containerName", "containerType"]],
	flex: [-1, [
		"flexBasis",
		"flexGrow",
		"flexShrink"
	]],
	flexFlow: [-1, ["flexDirection", "flexWrap"]],
	font: [-1, [
		"fontFamily",
		"fontSize",
		"fontStretch",
		"fontStyle",
		"fontVariant",
		"fontWeight",
		"lineHeight"
	]],
	gap: [-1, ["columnGap", "rowGap"]],
	grid: [-1, [
		"columnGap",
		"gridAutoColumns",
		"gridAutoFlow",
		"gridAutoRows",
		"gridColumnGap",
		"gridRowGap",
		"gridTemplateAreas",
		"gridTemplateColumns",
		"gridTemplateRows",
		"rowGap"
	]],
	gridArea: [-1, [
		"gridColumnEnd",
		"gridColumnStart",
		"gridRowEnd",
		"gridRowStart"
	]],
	gridColumn: [-1, ["gridColumnEnd", "gridColumnStart"]],
	gridRow: [-1, ["gridRowEnd", "gridRowStart"]],
	gridTemplate: [-1, [
		"gridTemplateAreas",
		"gridTemplateColumns",
		"gridTemplateRows"
	]],
	inset: [-1, [
		"bottom",
		"left",
		"right",
		"top"
	]],
	insetBlock: [-1, ["insetBlockEnd", "insetBlockStart"]],
	insetInline: [-1, ["insetInlineEnd", "insetInlineStart"]],
	listStyle: [-1, [
		"listStyleImage",
		"listStylePosition",
		"listStyleType"
	]],
	margin: [-1, [
		"marginBottom",
		"marginLeft",
		"marginRight",
		"marginTop"
	]],
	marginBlock: [-1, ["marginBlockEnd", "marginBlockStart"]],
	marginInline: [-1, ["marginInlineEnd", "marginInlineStart"]],
	mask: [-1, [
		"maskClip",
		"maskComposite",
		"maskImage",
		"maskMode",
		"maskOrigin",
		"maskPosition",
		"maskRepeat",
		"maskSize"
	]],
	maskBorder: [-1, [
		"maskBorderMode",
		"maskBorderOutset",
		"maskBorderRepeat",
		"maskBorderSlice",
		"maskBorderSource",
		"maskBorderWidth"
	]],
	offset: [-1, [
		"offsetAnchor",
		"offsetDistance",
		"offsetPath",
		"offsetPosition",
		"offsetRotate"
	]],
	outline: [-1, [
		"outlineColor",
		"outlineStyle",
		"outlineWidth"
	]],
	overflow: [-1, ["overflowX", "overflowY"]],
	overscrollBehavior: [-1, ["overscrollBehaviorX", "overscrollBehaviorY"]],
	padding: [-1, [
		"paddingBottom",
		"paddingLeft",
		"paddingRight",
		"paddingTop"
	]],
	paddingBlock: [-1, ["paddingBlockEnd", "paddingBlockStart"]],
	paddingInline: [-1, ["paddingInlineEnd", "paddingInlineStart"]],
	placeContent: [-1, ["alignContent", "justifyContent"]],
	placeItems: [-1, ["alignItems", "justifyItems"]],
	placeSelf: [-1, ["alignSelf", "justifySelf"]],
	scrollMargin: [-1, [
		"scrollMarginBottom",
		"scrollMarginLeft",
		"scrollMarginRight",
		"scrollMarginTop"
	]],
	scrollMarginBlock: [-1, ["scrollMarginBlockEnd", "scrollMarginBlockStart"]],
	scrollMarginInline: [-1, ["scrollMarginInlineEnd", "scrollMarginInlineStart"]],
	scrollPadding: [-1, [
		"scrollPaddingBottom",
		"scrollPaddingLeft",
		"scrollPaddingRight",
		"scrollPaddingTop"
	]],
	scrollPaddingBlock: [-1, ["scrollPaddingBlockEnd", "scrollPaddingBlockStart"]],
	scrollPaddingInline: [-1, ["scrollPaddingInlineEnd", "scrollPaddingInlineStart"]],
	scrollTimeline: [-1, ["scrollTimelineAxis", "scrollTimelineName"]],
	textDecoration: [-1, [
		"textDecorationColor",
		"textDecorationLine",
		"textDecorationStyle",
		"textDecorationThickness"
	]],
	textEmphasis: [-1, ["textEmphasisColor", "textEmphasisStyle"]],
	transition: [-1, [
		"transitionBehavior",
		"transitionDelay",
		"transitionDuration",
		"transitionProperty",
		"transitionTimingFunction"
	]],
	viewTimeline: [-1, ["viewTimelineAxis", "viewTimelineName"]]
};
//#endregion
//#region node_modules/@griffel/core/runtime/utils/generateCombinedMediaQuery.esm.js
function tr(e, t) {
	return e.length === 0 ? t : `${e} and ${t}`;
}
//#endregion
//#region node_modules/@griffel/core/runtime/utils/isMediaQuerySelector.esm.js
function nr(e) {
	return e.substr(0, 6) === "@media";
}
//#endregion
//#region node_modules/@griffel/core/runtime/utils/isLayerSelector.esm.js
function rr(e) {
	return e.substr(0, 6) === "@layer";
}
//#endregion
//#region node_modules/@griffel/core/runtime/utils/isNestedSelector.esm.js
var ir = /^(:|\[|>|&)/;
function ar(e) {
	return ir.test(e);
}
//#endregion
//#region node_modules/@griffel/core/runtime/utils/isSupportQuerySelector.esm.js
function or(e) {
	return e.substr(0, 9) === "@supports";
}
//#endregion
//#region node_modules/@griffel/core/runtime/utils/isContainerQuerySelector.esm.js
function sr(e) {
	return e.substring(0, 10) === "@container";
}
//#endregion
//#region node_modules/@griffel/core/runtime/utils/isObject.esm.js
function cr(e) {
	return typeof e == "object" && !!e && Array.isArray(e) === !1;
}
//#endregion
//#region node_modules/@griffel/core/runtime/getStyleBucketName.esm.js
var lr = {
	"us-w": "w",
	"us-v": "i",
	nk: "l",
	si: "v",
	cu: "f",
	ve: "h",
	ti: "a"
};
function ur(e, t) {
	if (t.media) return "m";
	if (t.layer || t.supports) return "t";
	if (t.container) return "c";
	if (e.length > 0) {
		let t = e[0].trim();
		if (t.charCodeAt(0) === 58) return lr[t.slice(4, 8)] || lr[t.slice(3, 5)] || "d";
	}
	return "d";
}
//#endregion
//#region node_modules/@griffel/core/runtime/utils/hashPropertyKey.esm.js
function dr(e, t) {
	return e && t + e;
}
function fr(e) {
	return dr(e.container, "c") + dr(e.media, "m") + dr(e.layer, "l") + dr(e.supports, "s");
}
function pr(e, t, n) {
	let r = Be(e + fr(n) + t), i = r.charCodeAt(0);
	return i >= 48 && i <= 57 ? String.fromCharCode(i + 17) + r.slice(1) : r;
}
//#endregion
//#region node_modules/@griffel/core/runtime/utils/hashClassName.esm.js
function mr({ property: e, selector: t, salt: n, value: r }, i) {
	return "f" + Be(n + t + fr(i) + e + r.trim());
}
//#endregion
//#region node_modules/@griffel/core/runtime/utils/isResetValue.esm.js
function hr(e) {
	return e === ze;
}
//#endregion
//#region node_modules/@griffel/core/runtime/utils/trimSelector.esm.js
function gr(e) {
	return e.replace(/>\s+/g, ">");
}
//#endregion
//#region node_modules/@griffel/core/runtime/warnings/warnAboutUnsupportedProperties.esm.js
function _r(e, t) {
	[
		`@griffel/react: You are using unsupported shorthand CSS property "${e}". Please check your "makeStyles" calls, there *should not* be following:`,
		" ".repeat(2) + "makeStyles({",
		" ".repeat(4) + `[slot]: { ${e}: "${t}" }`,
		" ".repeat(2) + "})",
		"",
		"Learn why CSS shorthands are not supported: https://aka.ms/griffel-css-shorthands"
	].join("\n");
}
//#endregion
//#region node_modules/@griffel/core/runtime/resolveStyleRules.esm.js
function vr(e) {
	return er[e];
}
function yr(e) {
	return e?.[0] ?? 0;
}
function br(e, t, n, r) {
	e[t] = r ? [n, r] : n;
}
function xr(e, t) {
	return t.length > 0 ? [e, Object.fromEntries(t)] : e;
}
function Sr(e, t, n, r, i, a) {
	let o = [];
	a !== 0 && o.push(["p", a]), t === "m" && i && o.push(["m", i]), e[t] ?? (e[t] = []), n && e[t].push(xr(n, o)), r && e[t].push(xr(r, o));
}
function Cr(e, t = "", n = [], r = {
	container: "",
	layer: "",
	media: "",
	supports: ""
}, i = {}, a = {}, o) {
	for (let s in e) {
		if (Re.hasOwnProperty(s)) {
			_r(s, e[s]);
			continue;
		}
		let c = e[s];
		if (c != null) {
			if (hr(c)) {
				br(i, pr(gr(n.join("")), s, r), 0, void 0);
				continue;
			}
			if (typeof c == "string" || typeof c == "number") {
				let e = gr(n.join("")), l = vr(s);
				if (l) {
					let e = l[1];
					Cr(Object.fromEntries(e.map((e) => [e, ze])), t, n, r, i, a);
				}
				let u = pr(e, s, r), d = mr({
					value: c.toString(),
					salt: t,
					selector: e,
					property: s
				}, r), f = o && {
					key: s,
					value: o
				} || Tt(s, c), p = f.key !== s || f.value !== c, m = p ? mr({
					value: f.value.toString(),
					property: f.key,
					salt: t,
					selector: e
				}, r) : void 0, h = p ? {
					rtlClassName: m,
					rtlProperty: f.key,
					rtlValue: f.value
				} : void 0, g = ur(n, r), [_, v] = Xn(Object.assign({
					className: d,
					selectors: n,
					property: s,
					value: c
				}, h), r);
				br(i, u, d, m), Sr(a, g, _, v, r.media, yr(l));
			} else if (s === "animationName") {
				let e = Array.isArray(c) ? c : [c], o = [], s = [];
				for (let t of e) {
					let e = Qn(t), n = Qn(wt(t)), i = "f" + Be(e), c, l = $n(i, e), u = [];
					e === n ? c = i : (c = "f" + Be(n), u = $n(c, n));
					for (let e = 0; e < l.length; e++) Sr(a, "k", l[e], u[e], r.media, 0);
					o.push(i), s.push(c);
				}
				Cr({ animationName: o.join(", ") }, t, n, r, i, a, s.join(", "));
			} else if (Array.isArray(c)) {
				if (c.length === 0) continue;
				let e = gr(n.join("")), o = vr(s);
				if (o) {
					let e = o[1];
					Cr(Object.fromEntries(e.map((e) => [e, ze])), t, n, r, i, a);
				}
				let l = pr(e, s, r), u = mr({
					value: c.map((e) => (e ?? "").toString()).join(";"),
					salt: t,
					selector: e,
					property: s
				}, r), d = c.map((e) => Tt(s, e));
				if (d.some((e) => e.key !== d[0].key)) continue;
				let f = d[0].key !== s || d.some((e, t) => e.value !== c[t]), p = f ? mr({
					value: d.map((e) => (e?.value ?? "").toString()).join(";"),
					salt: t,
					property: d[0].key,
					selector: e
				}, r) : void 0, m = f ? {
					rtlClassName: p,
					rtlProperty: d[0].key,
					rtlValue: d.map((e) => e.value)
				} : void 0, h = ur(n, r), [g, _] = Xn(Object.assign({
					className: u,
					selectors: n,
					property: s,
					value: c
				}, m), r);
				br(i, l, u, p), Sr(a, h, g, _, r.media, yr(o));
			} else if (cr(c)) {
				if (ar(s)) Cr(c, t, n.concat(Nt(s)), r, i, a);
				else if (nr(s)) {
					let e = tr(r.media, s.slice(6).trim());
					Cr(c, t, n, Object.assign({}, r, { media: e }), i, a);
				} else if (rr(s)) {
					let e = (r.layer ? `${r.layer}.` : "") + s.slice(6).trim();
					Cr(c, t, n, Object.assign({}, r, { layer: e }), i, a);
				} else if (or(s)) {
					let e = tr(r.supports, s.slice(9).trim());
					Cr(c, t, n, Object.assign({}, r, { supports: e }), i, a);
				} else if (sr(s)) {
					let e = s.slice(10).trim();
					Cr(c, t, n, Object.assign({}, r, { container: e }), i, a);
				}
			}
		}
	}
	return [i, a];
}
//#endregion
//#region node_modules/@griffel/core/resolveStyleRulesForSlots.esm.js
function wr(e, t = "") {
	let n = {}, r = {};
	for (let i in e) {
		let a = e[i], [o, s] = Cr(a, t);
		n[i] = o, Object.keys(s).forEach((e) => {
			r[e] = (r[e] || []).concat(s[e]);
		});
	}
	return [n, r];
}
//#endregion
//#region node_modules/@griffel/core/makeStyles.esm.js
function Tr(e, t = rt) {
	let n = t(), r = null, i = null, a = null, o = null;
	function s(t) {
		let { dir: s, renderer: c } = t;
		r === null && ([r, i] = wr(e, c.classNameHashSalt));
		let l = s === "ltr";
		return l ? a === null && (a = We(r, s)) : o === null && (o = We(r, s)), n(c, i), l ? a : o;
	}
	return s;
}
//#endregion
//#region node_modules/@griffel/core/__styles.esm.js
function Er(e, t, n = rt) {
	let r = n(), i = null, a = null;
	function o(n) {
		let { dir: o, renderer: s } = n, c = o === "ltr";
		return c ? i === null && (i = We(e, o)) : a === null && (a = We(e, o)), r(s, t), c ? i : a;
	}
	return o;
}
//#endregion
//#region node_modules/@griffel/core/__resetStyles.esm.js
function Dr(e, t, n, r = rt) {
	let i = r();
	function a(r) {
		let { dir: a, renderer: o } = r, s = a === "ltr" ? e : t || e;
		return i(o, Array.isArray(n) ? { r: n } : n), s;
	}
	return a;
}
//#endregion
//#region node_modules/@griffel/core/index.esm.js
var Or = {
	border: w,
	borderLeft: ee,
	borderBottom: te,
	borderRight: ne,
	borderTop: T,
	borderColor: x,
	borderStyle: b,
	borderRadius: re,
	borderWidth: y,
	flex: D,
	gap: ue,
	gridArea: he,
	margin: ge,
	marginBlock: _e,
	marginInline: ve,
	padding: ye,
	paddingBlock: be,
	paddingInline: xe,
	overflow: Se,
	inset: Ce,
	outline: we,
	transition: Te,
	textDecoration: ke
};
//#endregion
//#region node_modules/@griffel/react/utils/canUseDOM.esm.js
function kr() {
	return typeof window < "u" && !!(window.document && window.document.createElement);
}
//#endregion
//#region node_modules/@griffel/react/useInsertionEffect.esm.js
var j = /* @__PURE__ */ c(u()), Ar = j.useInsertionEffect ? j.useInsertionEffect : void 0, jr = () => {
	let e = {};
	return function(t, n) {
		if (Ar && kr()) {
			Ar(() => {
				t.insertCSSRules(n);
			}, [t, n]);
			return;
		}
		e[t.id] === void 0 && (t.insertCSSRules(n), e[t.id] = !0);
	};
}, Mr = /* @__PURE__ */ j.createContext(/* @__PURE__ */ nt());
function Nr() {
	return j.useContext(Mr);
}
//#endregion
//#region node_modules/@griffel/react/TextDirectionContext.esm.js
var Pr = /* @__PURE__ */ j.createContext("ltr"), Fr = ({ children: e, dir: t }) => /* @__PURE__ */ j.createElement(Pr.Provider, { value: t }, e);
function Ir() {
	return j.useContext(Pr);
}
//#endregion
//#region node_modules/@griffel/react/makeStyles.esm.js
function Lr(e) {
	let t = Tr(e, jr);
	return function() {
		return t({
			dir: Ir(),
			renderer: Nr()
		});
	};
}
//#endregion
//#region node_modules/@griffel/react/__styles.esm.js
function M(e, t) {
	let n = Er(e, t, jr);
	return function() {
		return n({
			dir: Ir(),
			renderer: Nr()
		});
	};
}
//#endregion
//#region node_modules/@griffel/react/__resetStyles.esm.js
function Rr(e, t, n) {
	let r = Dr(e, t, n, jr);
	return function() {
		return r({
			dir: Ir(),
			renderer: Nr()
		});
	};
}
//#endregion
//#region node_modules/@fluentui/react-provider/lib/components/FluentProvider/createCSSRuleFromTheme.js
var zr = {
	"<": "\\3C ",
	">": "\\3E "
};
function Br(e) {
	return e.replace(/[<>]/g, (e) => zr[e]);
}
function Vr(e, t) {
	return t ? `${e} { ${Br(Object.keys(t).reduce((e, n) => `${e}--${n}: ${t[n]}; `, ""))} }` : `${e} {}`;
}
//#endregion
//#region node_modules/@fluentui/react-utilities/lib/compose/constants.js
var Hr = Symbol.for("fui.slotRenderFunction"), Ur = Symbol.for("fui.slotElementType"), Wr = Symbol.for("fui.slotClassNameProp");
//#endregion
//#region node_modules/@fluentui/react-utilities/lib/compose/slot.js
function N(e, t) {
	let { defaultProps: n, elementType: r } = t, i = Kr(e), a = {
		...n,
		...i,
		[Ur]: r,
		[Wr]: i?.className || n?.className
	};
	return i && typeof i.children == "function" && (a[Hr] = i.children, a.children = n?.children), a;
}
function Gr(e, t) {
	if (!(e === null || e === void 0 && !t.renderByDefault)) return N(e, t);
}
function Kr(e) {
	return typeof e == "string" || typeof e == "number" || qr(e) || j.isValidElement(e) ? { children: e } : e;
}
var qr = (e) => typeof e == "object" && !!e && Symbol.iterator in e;
//#endregion
//#region node_modules/@fluentui/react-utilities/lib/compose/isResolvedShorthand.js
function Jr(e) {
	return typeof e == "object" && !!e && !Array.isArray(e) && !j.isValidElement(e);
}
//#endregion
//#region node_modules/@fluentui/react-utilities/lib/compose/isSlot.js
function Yr(e) {
	return !!e?.hasOwnProperty(Ur);
}
//#endregion
//#region node_modules/@fluentui/react-utilities/lib/utils/properties.js
var P = (...e) => {
	let t = {};
	for (let n of e) {
		let e = Array.isArray(n) ? n : Object.keys(n);
		for (let n of e) t[n] = 1;
	}
	return t;
}, Xr = P(/* @__PURE__ */ "onAuxClick.onAnimationEnd.onAnimationStart.onCopy.onCut.onPaste.onCompositionEnd.onCompositionStart.onCompositionUpdate.onFocus.onFocusCapture.onBlur.onBlurCapture.onChange.onInput.onSubmit.onLoad.onError.onKeyDown.onKeyDownCapture.onKeyPress.onKeyUp.onAbort.onCanPlay.onCanPlayThrough.onDurationChange.onEmptied.onEncrypted.onEnded.onLoadedData.onLoadedMetadata.onLoadStart.onPause.onPlay.onPlaying.onProgress.onRateChange.onSeeked.onSeeking.onStalled.onSuspend.onTimeUpdate.onVolumeChange.onWaiting.onClick.onClickCapture.onContextMenu.onDoubleClick.onDrag.onDragEnd.onDragEnter.onDragExit.onDragLeave.onDragOver.onDragStart.onDrop.onMouseDown.onMouseDownCapture.onMouseEnter.onMouseLeave.onMouseMove.onMouseOut.onMouseOver.onMouseUp.onMouseUpCapture.onSelect.onTouchCancel.onTouchEnd.onTouchMove.onTouchStart.onScroll.onWheel.onPointerCancel.onPointerDown.onPointerEnter.onPointerLeave.onPointerMove.onPointerOut.onPointerOver.onPointerUp.onGotPointerCapture.onLostPointerCapture".split(".")), Zr = P(P([
	"accessKey",
	"children",
	"className",
	"contentEditable",
	"dir",
	"draggable",
	"hidden",
	"htmlFor",
	"id",
	"lang",
	"popover",
	"focusgroup",
	"ref",
	"role",
	"style",
	"tabIndex",
	"title",
	"translate",
	"spellCheck",
	"name"
]), Xr, P([
	"itemID",
	"itemProp",
	"itemRef",
	"itemScope",
	"itemType"
])), Qr = P(Zr, ["form"]), $r = P(Zr, [
	"height",
	"loop",
	"muted",
	"preload",
	"src",
	"width"
]), ei = P($r, ["poster"]), ti = P(Zr, ["start"]), ni = P(Zr, ["value"]), ri = P(Zr, [
	"download",
	"href",
	"hrefLang",
	"media",
	"referrerPolicy",
	"rel",
	"target",
	"type"
]), ii = P(Zr, ["dateTime"]), ai = P(Zr, [
	"autoFocus",
	"disabled",
	"form",
	"formAction",
	"formEncType",
	"formMethod",
	"formNoValidate",
	"formTarget",
	"popoverTarget",
	"popoverTargetAction",
	"type",
	"value"
]), oi = P(ai, /* @__PURE__ */ "accept.alt.autoCorrect.autoCapitalize.autoComplete.checked.dirname.form.height.inputMode.list.max.maxLength.min.minLength.multiple.pattern.placeholder.readOnly.required.src.step.size.type.value.width".split(".")), si = P(ai, [
	"autoCapitalize",
	"cols",
	"dirname",
	"form",
	"maxLength",
	"placeholder",
	"readOnly",
	"required",
	"rows",
	"wrap"
]), ci = P(ai, [
	"form",
	"multiple",
	"required"
]), li = P(Zr, ["selected", "value"]), ui = P(Zr, ["cellPadding", "cellSpacing"]), di = Zr, fi = P(Zr, [
	"colSpan",
	"rowSpan",
	"scope"
]), pi = P(Zr, [
	"colSpan",
	"headers",
	"rowSpan",
	"scope"
]), mi = P(Zr, ["span"]), hi = P(Zr, ["span"]), gi = P(Zr, ["disabled", "form"]), _i = P(Zr, [
	"acceptCharset",
	"action",
	"encType",
	"encType",
	"method",
	"noValidate",
	"target"
]), vi = P(Zr, [
	"allow",
	"allowFullScreen",
	"allowPaymentRequest",
	"allowTransparency",
	"csp",
	"height",
	"importance",
	"referrerPolicy",
	"sandbox",
	"src",
	"srcDoc",
	"width"
]), yi = P(Zr, [
	"alt",
	"crossOrigin",
	"height",
	"src",
	"srcSet",
	"useMap",
	"width"
]), bi = P(Zr, [
	"open",
	"onCancel",
	"onClose"
]);
function xi(e, t, n) {
	let r = Array.isArray(t), i = {}, a = Object.keys(e);
	for (let o of a) (!r && t[o] || r && t.indexOf(o) >= 0 || o.indexOf("data-") === 0 || o.indexOf("aria-") === 0) && (!n || n?.indexOf(o) === -1) && (i[o] = e[o]);
	return i;
}
//#endregion
//#region node_modules/@fluentui/react-utilities/lib/utils/getNativeElementProps.js
var Si = {
	label: Qr,
	audio: $r,
	video: ei,
	ol: ti,
	li: ni,
	a: ri,
	button: ai,
	input: oi,
	textarea: si,
	select: ci,
	option: li,
	table: ui,
	tr: di,
	th: fi,
	td: pi,
	colGroup: mi,
	col: hi,
	fieldset: gi,
	form: _i,
	iframe: vi,
	img: yi,
	time: ii,
	dialog: bi
};
function Ci(e, t, n) {
	let r = e && Si[e] || Zr;
	return r.as = 1, xi(t, r, n);
}
var wi = ({ primarySlotTagName: e, props: t, excludedPropNames: n }) => ({
	root: {
		style: t.style,
		className: t.className
	},
	primary: Ci(e, t, [
		...n || [],
		"style",
		"className"
	])
}), Ti = (e, t, n) => Ci(t.as ?? e, t, n);
//#endregion
//#region node_modules/@fluentui/react-utilities/lib/hooks/useBrowserTimer.js
function Ei(e, t) {
	let n = j.useRef(void 0), r = j.useCallback((r, i) => (n.current !== void 0 && t(n.current), n.current = e(r, i), n.current), [t, e]), i = j.useCallback(() => {
		n.current !== void 0 && (t(n.current), n.current = void 0);
	}, [t]);
	return j.useEffect(() => i, [i]), [r, i];
}
//#endregion
//#region node_modules/@fluentui/react-shared-contexts/lib/ThemeContext/ThemeContext.js
var Di = j.createContext(void 0), Oi = Di.Provider, ki = j.createContext(void 0), Ai = "", ji = ki.Provider;
function Mi() {
	return j.useContext(ki) ?? Ai;
}
var Ni = j.createContext(void 0).Provider, Pi = j.createContext(void 0), Fi = {
	targetDocument: typeof document == "object" ? document : void 0,
	dir: "ltr"
}, Ii = Pi.Provider;
function F() {
	return j.useContext(Pi) ?? Fi;
}
//#endregion
//#region node_modules/@fluentui/react-shared-contexts/lib/OverridesContext/OverridesContext.js
var I = j.createContext(void 0), L = I.Provider;
function Li() {
	return j.useContext(I) ?? {};
}
//#endregion
//#region node_modules/@fluentui/react-shared-contexts/lib/CustomStyleHooksContext/CustomStyleHooksContext.js
var Ri = j.createContext(void 0), zi = () => {}, Bi = Ri.Provider, Vi = (e) => j.useContext(Ri)?.[e] ?? zi, Hi = j.createContext(void 0);
Hi.Provider;
function Ui() {
	return j.useContext(Hi);
}
//#endregion
//#region node_modules/@fluentui/react-shared-contexts/lib/AnnounceContext/AnnounceContext.js
var Wi = j.createContext(void 0);
Wi.Provider;
function Gi() {
	return j.useContext(Wi) ?? { announce: () => void 0 };
}
//#endregion
//#region node_modules/@fluentui/react-utilities/lib/hooks/useControllableState.js
function Ki(e) {
	return typeof e == "function";
}
var qi = (e) => {
	"use no memo";
	let [t, n] = j.useState(() => e.defaultState === void 0 ? e.initialState : Ji(e.defaultState) ? e.defaultState() : e.defaultState), r = j.useRef(e.state);
	j.useEffect(() => {
		r.current = e.state;
	}, [e.state]);
	let i = j.useCallback((e) => {
		Ki(e) && e(r.current);
	}, []);
	return Yi(e.state) ? [e.state, i] : [t, n];
};
function Ji(e) {
	return typeof e == "function";
}
var Yi = (e) => {
	"use no memo";
	let [t] = j.useState(() => e !== void 0);
	return t;
};
//#endregion
//#region node_modules/@fluentui/react-utilities/lib/ssr/canUseDOM.js
function Xi() {
	return typeof window < "u" && !!(window.document && window.document.createElement);
}
//#endregion
//#region node_modules/@fluentui/react-utilities/lib/ssr/SSRContext.js
var Zi = { current: 0 }, Qi = /* @__PURE__ */ j.createContext(void 0);
function $i() {
	return j.useContext(Qi) ?? Zi;
}
//#endregion
//#region node_modules/@fluentui/react-utilities/lib/hooks/useIsomorphicLayoutEffect.js
var ea = Xi() ? j.useLayoutEffect : j.useEffect, ta = (e) => {
	let t = j.useRef(() => {
		throw Error("Cannot call an event handler while rendering");
	});
	return ea(() => {
		t.current = e;
	}, [e]), j.useCallback((...e) => {
		let n = t.current;
		return n(...e);
	}, [t]);
};
//#endregion
//#region node_modules/@fluentui/react-utilities/lib/hooks/useFirstMount.js
function na() {
	let e = j.useRef(!0);
	return j.useEffect(() => {
		e.current &&= !1;
	}, []), e.current;
}
//#endregion
//#region node_modules/@fluentui/react-utilities/lib/hooks/useId.js
var ra = j.createContext(void 0);
ra.Provider;
function ia() {
	return j.useContext(ra) || "";
}
function aa(e = "fui-", t) {
	"use no memo";
	let n = $i(), r = ia(), i = j.useId;
	if (i) {
		let n = i(), a = j.useMemo(() => n.replace(/:/g, ""), [n]);
		return t || `${r}${e}${a}`;
	}
	return j.useMemo(() => t || `${r}${e}${++n.current}`, [
		r,
		e,
		t,
		n
	]);
}
//#endregion
//#region node_modules/@fluentui/react-utilities/lib/hooks/useMergedRefs.js
function oa(...e) {
	"use no memo";
	let t = j.useCallback((n) => {
		t.current = n;
		for (let t of e) typeof t == "function" ? t(n) : t && (t.current = n);
	}, [...e]);
	return t;
}
//#endregion
//#region node_modules/@fluentui/react-utilities/lib/hooks/useOnClickOutside.js
var sa = (e, t) => !!e?.contains(t), ca = (e) => {
	let { targetDocument: t } = F(), n = t?.defaultView, { refs: r, callback: i, element: a, disabled: o, disabledFocusOnIframe: s, contains: c = sa } = e, l = j.useRef(void 0);
	da({
		element: a,
		disabled: s || o,
		callback: i,
		refs: r,
		contains: c
	});
	let u = j.useRef(!1), d = ta((e) => {
		if (u.current) {
			u.current = !1;
			return;
		}
		let t = e.composedPath()[0];
		r.every((e) => !c(e.current || null, t)) && !o && i(e);
	}), f = ta((e) => {
		u.current = r.some((t) => c(t.current || null, e.target));
	});
	j.useEffect(() => {
		if (o) return;
		let e = la(n), t = (t) => {
			if (t === e) {
				e = void 0;
				return;
			}
			d(t);
		};
		return a?.addEventListener("click", t, !0), a?.addEventListener("touchstart", t, !0), a?.addEventListener("contextmenu", t, !0), a?.addEventListener("mousedown", f, !0), l.current = n?.setTimeout(() => {
			e = void 0;
		}, 1), () => {
			a?.removeEventListener("click", t, !0), a?.removeEventListener("touchstart", t, !0), a?.removeEventListener("contextmenu", t, !0), a?.removeEventListener("mousedown", f, !0), n?.clearTimeout(l.current), e = void 0;
		};
	}, [
		d,
		a,
		o,
		f,
		n
	]);
}, la = (e) => {
	if (e) return typeof e.window == "object" && e.window === e ? e.event : e.ownerDocument?.defaultView?.event ?? void 0;
}, ua = "fuiframefocus", da = (e) => {
	let { disabled: t, element: n, callback: r, contains: i = sa, pollDuration: a = 100, refs: o } = e, s = j.useRef(void 0), c = ta((e) => {
		o.every((t) => !i(t.current || null, e.target)) && !t && r(e);
	});
	j.useEffect(() => {
		if (!t) return n?.addEventListener(ua, c, !0), () => {
			n?.removeEventListener(ua, c, !0);
		};
	}, [
		n,
		t,
		c
	]), j.useEffect(() => {
		if (!t) return s.current = n?.defaultView?.setInterval(() => {
			let e = n?.activeElement;
			if (e?.tagName === "IFRAME" || e?.tagName === "WEBVIEW") {
				let t = new CustomEvent(ua, { bubbles: !0 });
				e.dispatchEvent(t);
			}
		}, a), () => {
			var e;
			n == null || (e = n.defaultView) == null || e.clearInterval(s.current);
		};
	}, [
		n,
		t,
		a
	]);
}, fa = (e) => -1, pa = (e) => void 0;
function ma() {
	let { targetDocument: e } = F(), t = e?.defaultView;
	return Ei(t ? t.setTimeout : fa, t ? t.clearTimeout : pa);
}
//#endregion
//#region node_modules/@fluentui/react-utilities/lib/utils/mergeCallbacks.js
function ha(e, t) {
	return (...n) => {
		e?.(...n), t?.(...n);
	};
}
//#endregion
//#region node_modules/@fluentui/react-utilities/lib/utils/isHTMLElement.js
function ga(e, t) {
	let n = e;
	return !!(n != null && n.ownerDocument?.defaultView && n instanceof n.ownerDocument.defaultView[t?.constructorName ?? "HTMLElement"]);
}
//#endregion
//#region node_modules/@fluentui/react-utilities/lib/virtualParent/isVirtualElement.js
function _a(e) {
	return e && !!e._virtual;
}
//#endregion
//#region node_modules/@fluentui/react-utilities/lib/virtualParent/getParent.js
function va(e) {
	return _a(e) && e._virtual.parent || null;
}
function ya(e, t = {}) {
	if (!e) return null;
	if (!t.skipVirtual) {
		let t = va(e);
		if (t) return t;
	}
	let n = e.parentNode;
	return n && n.nodeType === 11 ? n.host : n;
}
//#endregion
//#region node_modules/@fluentui/react-utilities/lib/virtualParent/setVirtualParent.js
function ba(e, t) {
	e && Object.assign(e, { _virtual: { parent: t } });
}
//#endregion
//#region node_modules/@fluentui/react-jsx-runtime/lib/utils/createCompatSlotComponent.js
function xa(e, t) {
	return {
		...t,
		[Ur]: e
	};
}
//#endregion
//#region node_modules/@fluentui/react-jsx-runtime/lib/jsx/createJSX.js
function Sa(e, t) {
	return function(n, r, i, a, o) {
		return Yr(r) ? t(xa(n, r), null, i, a, o) : Yr(n) ? t(n, r, i, a, o) : e(n, r, i, a, o);
	};
}
//#endregion
//#region node_modules/@fluentui/react-jsx-runtime/lib/utils/getMetadataFromSlotComponent.js
function Ca(e) {
	let { as: t, [Wr]: n, [Ur]: r, [Hr]: i, ...a } = e, o = a, s = typeof r == "string" ? t ?? r : r;
	return typeof s != "string" && t && (o.as = t), {
		elementType: s,
		props: o,
		renderFunction: i
	};
}
//#endregion
//#region node_modules/react/cjs/react-jsx-runtime.production.js
var wa = /* @__PURE__ */ o(((e) => {
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.fragment");
	function r(e, n, r) {
		var i = null;
		if (r !== void 0 && (i = "" + r), n.key !== void 0 && (i = "" + n.key), "key" in n) for (var a in r = {}, n) a !== "key" && (r[a] = n[a]);
		else r = n;
		return n = r.ref, {
			$$typeof: t,
			type: e,
			key: i,
			ref: n === void 0 ? null : n,
			props: r
		};
	}
	e.Fragment = n, e.jsx = r, e.jsxs = r;
})), R = /* @__PURE__ */ c((/* @__PURE__ */ o(((e, t) => {
	t.exports = wa();
})))()), Ta = R, Ea = (e, t, n) => {
	let { elementType: r, renderFunction: i, props: a } = Ca(e), o = {
		...a,
		...t
	};
	return i ? Ta.jsx(j.Fragment, { children: i(r, o) }, n) : Ta.jsx(r, o, n);
}, Da = (e, t, n) => {
	let { elementType: r, renderFunction: i, props: a } = Ca(e), o = {
		...a,
		...t
	};
	return i ? Ta.jsx(j.Fragment, { children: i(r, {
		...o,
		children: Ta.jsxs(j.Fragment, { children: o.children }, void 0)
	}) }, n) : Ta.jsxs(r, o, n);
}, z = Sa(Ta.jsx, Ea), Oa = Sa(Ta.jsxs, Da), ka = j.createContext(void 0), Aa = {}, ja = ka.Provider, Ma = () => j.useContext(ka) ?? Aa, Na = (e, t) => /* @__PURE__ */ z(Ii, {
	value: t.provider,
	children: /* @__PURE__ */ z(Oi, {
		value: t.theme,
		children: /* @__PURE__ */ z(ji, {
			value: t.themeClassName,
			children: /* @__PURE__ */ z(Bi, {
				value: t.customStyleHooks_unstable,
				children: /* @__PURE__ */ z(Ni, {
					value: t.tooltip,
					children: /* @__PURE__ */ z(Fr, {
						dir: t.textDirection,
						children: /* @__PURE__ */ z(ja, {
							value: t.iconDirection,
							children: /* @__PURE__ */ z(L, {
								value: t.overrides_unstable,
								children: /* @__PURE__ */ Oa(e.root, { children: [Xi() ? null : /* @__PURE__ */ z("style", {
									dangerouslySetInnerHTML: { __html: e.serverStyleProps.cssRule },
									...e.serverStyleProps.attributes
								}), e.root.children] })
							})
						})
					})
				})
			})
		})
	})
}), Pa = typeof WeakRef < "u", Fa = class {
	constructor(e) {
		Pa && typeof e == "object" ? this._weakRef = new WeakRef(e) : this._instance = e;
	}
	deref() {
		let e;
		return this._weakRef ? (e = this._weakRef?.deref(), e || delete this._weakRef) : (e = this._instance, (e?.isDisposed)?.call(e) && delete this._instance), e;
	}
}, Ia = "keyborg:focusin", La = "keyborg:focusout";
function Ra(e) {
	let t = e.HTMLElement, n = t.prototype.focus, r = !1;
	return t.prototype.focus = function() {
		r = !0;
	}, e.document.createElement("button").focus(), t.prototype.focus = n, r;
}
var za = !1;
function Ba(e) {
	let t = e.focus;
	t.__keyborgNativeFocus ? t.__keyborgNativeFocus.call(e) : e.focus();
}
function Va(e) {
	let t = e;
	za ||= Ra(t);
	let n = t.HTMLElement.prototype.focus;
	if (n.__keyborgNativeFocus) return;
	t.HTMLElement.prototype.focus = c;
	let r = /* @__PURE__ */ new Set(), i = (e) => {
		let t = e.target;
		if (!t) return;
		let n = new CustomEvent(La, {
			cancelable: !0,
			bubbles: !0,
			composed: !0,
			detail: { originalEvent: e }
		});
		t.dispatchEvent(n);
	}, a = (e) => {
		let t = e.target;
		if (!t) return;
		let n = e.composedPath()[0], s = /* @__PURE__ */ new Set();
		for (; n;) n.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? (s.add(n), n = n.host) : n = n.parentNode;
		for (let e of r) {
			let t = e.deref();
			(!t || !s.has(t)) && (r.delete(e), t && (t.removeEventListener("focusin", a, !0), t.removeEventListener("focusout", i, !0)));
		}
		o(t, e.relatedTarget || void 0);
	}, o = (e, t, n) => {
		let o = e.shadowRoot;
		if (o) {
			for (let e of r) if (e.deref() === o) return;
			o.addEventListener("focusin", a, !0), o.addEventListener("focusout", i, !0), r.add(new Fa(o));
			return;
		}
		let c = {
			relatedTarget: t,
			originalEvent: n
		}, l = new CustomEvent(Ia, {
			cancelable: !0,
			bubbles: !0,
			composed: !0,
			detail: c
		});
		l.details = c, (za || s.lastFocusedProgrammatically) && (c.isFocusedProgrammatically = e === s.lastFocusedProgrammatically?.deref(), s.lastFocusedProgrammatically = void 0), e.dispatchEvent(l);
	}, s = t.__keyborgData = {
		focusInHandler: a,
		focusOutHandler: i,
		shadowTargets: r
	};
	t.document.addEventListener("focusin", t.__keyborgData.focusInHandler, !0), t.document.addEventListener("focusout", t.__keyborgData.focusOutHandler, !0);
	function c() {
		let e = t.__keyborgData;
		return e && (e.lastFocusedProgrammatically = new Fa(this)), n.apply(this, arguments);
	}
	let l = t.document.activeElement;
	for (; l && l.shadowRoot;) o(l), l = l.shadowRoot.activeElement;
	c.__keyborgNativeFocus = n;
}
function Ha(e) {
	let t = e, n = t.HTMLElement.prototype, r = n.focus.__keyborgNativeFocus, i = t.__keyborgData;
	if (i) {
		t.document.removeEventListener("focusin", i.focusInHandler, !0), t.document.removeEventListener("focusout", i.focusOutHandler, !0);
		for (let e of i.shadowTargets) {
			let t = e.deref();
			t && (t.removeEventListener("focusin", i.focusInHandler, !0), t.removeEventListener("focusout", i.focusOutHandler, !0));
		}
		i.shadowTargets.clear(), delete t.__keyborgData;
	}
	r && (n.focus = r);
}
var Ua = 500, Wa = 0, Ga = class {
	constructor(e, t) {
		this._isNavigatingWithKeyboard_DO_NOT_USE = !1, this._onFocusIn = (e) => {
			if (this._isMouseOrTouchUsedTimer || this.isNavigatingWithKeyboard) return;
			let t = e.detail;
			t.relatedTarget && (t.isFocusedProgrammatically || t.isFocusedProgrammatically === void 0 || (this.isNavigatingWithKeyboard = !0));
		}, this._onMouseDown = (e) => {
			e.buttons === 0 || e.clientX === 0 && e.clientY === 0 && e.screenX === 0 && e.screenY === 0 || this._onMouseOrTouch();
		}, this._onMouseOrTouch = () => {
			let e = this._win;
			e && (this._isMouseOrTouchUsedTimer && e.clearTimeout(this._isMouseOrTouchUsedTimer), this._isMouseOrTouchUsedTimer = e.setTimeout(() => {
				delete this._isMouseOrTouchUsedTimer;
			}, 1e3)), this.isNavigatingWithKeyboard = !1;
		}, this._onKeyDown = (e) => {
			this.isNavigatingWithKeyboard ? this._shouldDismissKeyboardNavigation(e) && this._scheduleDismiss() : this._shouldTriggerKeyboardNavigation(e) && (this.isNavigatingWithKeyboard = !0);
		}, this.id = "c" + ++Wa, this._win = e;
		let n = e.document;
		if (t) {
			let e = t.triggerKeys, n = t.dismissKeys;
			e?.length && (this._triggerKeys = new Set(e)), n?.length && (this._dismissKeys = new Set(n));
		}
		n.addEventListener(Ia, this._onFocusIn, !0), n.addEventListener("mousedown", this._onMouseDown, !0), e.addEventListener("keydown", this._onKeyDown, !0), n.addEventListener("touchstart", this._onMouseOrTouch, !0), n.addEventListener("touchend", this._onMouseOrTouch, !0), n.addEventListener("touchcancel", this._onMouseOrTouch, !0), Va(e);
	}
	get isNavigatingWithKeyboard() {
		return this._isNavigatingWithKeyboard_DO_NOT_USE;
	}
	set isNavigatingWithKeyboard(e) {
		this._isNavigatingWithKeyboard_DO_NOT_USE !== e && (this._isNavigatingWithKeyboard_DO_NOT_USE = e, this.update());
	}
	dispose() {
		let e = this._win;
		if (e) {
			this._isMouseOrTouchUsedTimer &&= (e.clearTimeout(this._isMouseOrTouchUsedTimer), void 0), this._dismissTimer &&= (e.clearTimeout(this._dismissTimer), void 0), Ha(e);
			let t = e.document;
			t.removeEventListener(Ia, this._onFocusIn, !0), t.removeEventListener("mousedown", this._onMouseDown, !0), e.removeEventListener("keydown", this._onKeyDown, !0), t.removeEventListener("touchstart", this._onMouseOrTouch, !0), t.removeEventListener("touchend", this._onMouseOrTouch, !0), t.removeEventListener("touchcancel", this._onMouseOrTouch, !0), delete this._win;
		}
	}
	isDisposed() {
		return !!this._win;
	}
	update() {
		let e = this._win?.__keyborg?.refs;
		if (e) for (let t of Object.keys(e)) Ka.update(e[t], this.isNavigatingWithKeyboard);
	}
	_shouldTriggerKeyboardNavigation(e) {
		if (e.key === "Tab") return !0;
		let t = this._win?.document.activeElement, n = !this._triggerKeys || this._triggerKeys.has(e.keyCode), r = t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable);
		return n && !r;
	}
	_shouldDismissKeyboardNavigation(e) {
		return this._dismissKeys?.has(e.keyCode);
	}
	_scheduleDismiss() {
		let e = this._win;
		if (e) {
			this._dismissTimer &&= (e.clearTimeout(this._dismissTimer), void 0);
			let t = e.document.activeElement;
			this._dismissTimer = e.setTimeout(() => {
				this._dismissTimer = void 0;
				let n = e.document.activeElement;
				t && n && t === n && (this.isNavigatingWithKeyboard = !1);
			}, Ua);
		}
	}
}, Ka = class e {
	constructor(e, t) {
		this._cb = [], this._id = "k" + ++Wa, this._win = e;
		let n = e.__keyborg;
		n ? (this._core = n.core, n.refs[this._id] = this) : (this._core = new Ga(e, t), e.__keyborg = {
			core: this._core,
			refs: { [this._id]: this }
		});
	}
	static create(t, n) {
		return new e(t, n);
	}
	static dispose(e) {
		e.dispose();
	}
	static update(e, t) {
		e._cb.forEach((e) => e(t));
	}
	dispose() {
		let e = this._win?.__keyborg;
		e?.refs[this._id] && (delete e.refs[this._id], Object.keys(e.refs).length === 0 && (e.core.dispose(), delete this._win.__keyborg)), this._cb = [], delete this._core, delete this._win;
	}
	isNavigatingWithKeyboard() {
		return !!this._core?.isNavigatingWithKeyboard;
	}
	subscribe(e) {
		this._cb.push(e);
	}
	unsubscribe(e) {
		let t = this._cb.indexOf(e);
		t >= 0 && this._cb.splice(t, 1);
	}
	setVal(e) {
		this._core && (this._core.isNavigatingWithKeyboard = e);
	}
};
function qa(e, t) {
	return Ka.create(e, t);
}
function Ja(e) {
	Ka.dispose(e);
}
//#endregion
//#region node_modules/tabster/dist/tabster.esm.js
var Ya = "data-tabster", Xa = "data-tabster-dummy", Za = `:is(${/* @__PURE__ */ [
	"a[href]",
	"button",
	"input",
	"select",
	"textarea",
	"*[tabindex]",
	"*[contenteditable]",
	"details > summary",
	"audio[controls]",
	"video[controls]"
].join(", ")}):not(:disabled)`, Qa = {
	EscapeGroupper: 1,
	Restorer: 2,
	Deloser: 3
}, $a = {
	Unlimited: 0,
	Limited: 1,
	LimitedTrapFocus: 2
}, eo = {
	Enter: 1,
	Escape: 2
}, to = {
	Auto: 0,
	Inside: 1,
	Outside: 2
};
function no(e, t) {
	return e.storageEntry(t)?.tabster;
}
function ro(e, t, n) {
	let r = n || e._noop ? void 0 : t.getAttribute(Ya), i = e.storageEntry(t), a;
	if (r) if (r !== i?.attr?.string) try {
		let e = JSON.parse(r);
		if (typeof e != "object") throw Error(`Value is not a JSON object, got '${r}'.`);
		a = {
			string: r,
			object: e
		};
	} catch {}
	else return;
	else if (!i) return;
	i ||= e.storageEntry(t, !0), i.tabster ||= {};
	let o = i.tabster || {}, s = i.attr?.object || {}, c = a?.object || {};
	for (let n of Object.keys(s)) if (!c[n]) {
		if (n === "root") {
			let t = o[n];
			t && e.root.onRoot(t, !0);
		}
		switch (n) {
			case "deloser":
			case "root":
			case "groupper":
			case "modalizer":
			case "restorer":
			case "mover":
				let r = o[n];
				r && (r.dispose(), delete o[n]);
				break;
			case "observed":
				delete o[n], e.observedElement && e.observedElement.onObservedElementUpdate(t);
				break;
			case "focusable":
			case "outline":
			case "uncontrolled":
			case "sys":
				delete o[n];
				break;
		}
	}
	for (let n of Object.keys(c)) {
		let r = c.sys;
		switch (n) {
			case "deloser":
				o.deloser ? o.deloser.setProps(c.deloser) : e.deloser && (o.deloser = e.deloser.createDeloser(t, c.deloser));
				break;
			case "root":
				o.root ? o.root.setProps(c.root) : o.root = e.root.createRoot(t, c.root, r), e.root.onRoot(o.root);
				break;
			case "modalizer":
				{
					let n, i = e.modalizer;
					if (o.modalizer) {
						let e = c.modalizer, t = e.id;
						t && s?.modalizer?.id !== t ? (o.modalizer.dispose(), n = e) : o.modalizer.setProps(e);
					} else i && (n = c.modalizer);
					i && n && (o.modalizer = i.createModalizer(t, n, r));
				}
				break;
			case "restorer":
				o.restorer ? o.restorer.setProps(c.restorer) : e.restorer && c.restorer && (o.restorer = e.restorer.createRestorer(t, c.restorer));
				break;
			case "focusable":
				o.focusable = c.focusable;
				break;
			case "groupper":
				o.groupper ? o.groupper.setProps(c.groupper) : e.groupper && (o.groupper = e.groupper.createGroupper(t, c.groupper, r));
				break;
			case "mover":
				o.mover ? o.mover.setProps(c.mover) : e.mover && (o.mover = e.mover.createMover(t, c.mover, r));
				break;
			case "observed":
				e.observedElement && (o.observed = c.observed, e.observedElement.onObservedElementUpdate(t));
				break;
			case "uncontrolled":
				o.uncontrolled = c.uncontrolled;
				break;
			case "outline":
				e.outline && (o.outline = c.outline);
				break;
			case "sys":
				o.sys = c.sys;
				break;
			default: console.error(`Unknown key '${n}' in data-tabster attribute value.`);
		}
	}
	a ? i.attr = a : (Object.keys(o).length === 0 && (delete i.tabster, delete i.attr), e.storageEntry(t, !1));
}
var io = "tabster:focusin", ao = "tabster:focusout", oo = "tabster:movefocus", so = "tabster:groupper:movefocus", co = "tabster:root:focus", lo = "tabster:root:blur", uo = typeof CustomEvent < "u" ? CustomEvent : function() {}, fo = class extends uo {
	constructor(e, t) {
		super(e, {
			bubbles: !0,
			cancelable: !0,
			composed: !0,
			detail: t
		}), this.details = t;
	}
}, po = class extends fo {
	constructor(e) {
		super(io, e);
	}
}, B = class extends fo {
	constructor(e) {
		super(ao, e);
	}
}, V = class extends fo {
	constructor(e) {
		super(oo, e);
	}
}, mo = class extends fo {
	constructor(e) {
		super(co, e);
	}
}, ho = class extends fo {
	constructor(e) {
		super(lo, e);
	}
}, H = {
	createMutationObserver: (e) => new MutationObserver(e),
	createTreeWalker: (e, t, n, r) => e.createTreeWalker(t, n, r),
	getParentNode: (e) => e ? e.parentNode : null,
	getParentElement: (e) => e ? e.parentElement : null,
	nodeContains: (e, t) => !!(t && e?.contains(t)),
	getActiveElement: (e) => e.activeElement,
	querySelector: (e, t) => e.querySelector(t),
	querySelectorAll: (e, t) => Array.prototype.slice.call(e.querySelectorAll(t), 0),
	getElementById: (e, t) => e.getElementById(t),
	getFirstChild: (e) => e?.firstChild || null,
	getLastChild: (e) => e?.lastChild || null,
	getNextSibling: (e) => e?.nextSibling || null,
	getPreviousSibling: (e) => e?.previousSibling || null,
	getFirstElementChild: (e) => e?.firstElementChild || null,
	getLastElementChild: (e) => e?.lastElementChild || null,
	getNextElementSibling: (e) => e?.nextElementSibling || null,
	getPreviousElementSibling: (e) => e?.previousElementSibling || null,
	appendChild: (e, t) => e.appendChild(t),
	insertBefore: (e, t, n) => e.insertBefore(t, n),
	getSelection: (e) => e.ownerDocument?.getSelection() || null,
	getElementsByName: (e, t) => e.ownerDocument.getElementsByName(t)
};
function go(e) {
	for (let t of Object.keys(e)) H[t] = e[t];
}
var _o, vo = 0;
try {
	document.createTreeWalker(document, NodeFilter.SHOW_ELEMENT), _o = !1;
} catch {
	_o = !0;
}
var yo = 100;
function bo(e) {
	let t = e(), n = t.__tabsterInstanceContext;
	return n || (n = {
		elementByUId: {},
		basics: {
			Promise: t.Promise || void 0,
			WeakRef: t.WeakRef || void 0
		},
		containerBoundingRectCache: {},
		lastContainerBoundingRectCacheId: 0,
		fakeWeakRefs: [],
		fakeWeakRefsStarted: !1
	}, t.__tabsterInstanceContext = n), n;
}
function xo(e) {
	let t = e.__tabsterInstanceContext;
	t && (t.elementByUId = {}, delete t.WeakRef, t.containerBoundingRectCache = {}, t.containerBoundingRectCacheTimer && e.clearTimeout(t.containerBoundingRectCacheTimer), t.fakeWeakRefsTimer && e.clearTimeout(t.fakeWeakRefsTimer), t.fakeWeakRefs = [], delete e.__tabsterInstanceContext);
}
function So(e) {
	return new (e.__tabsterInstanceContext?.basics.WeakMap || WeakMap)();
}
function Co(e) {
	return !!e.querySelector(Za);
}
var wo = class {
	constructor(e) {
		this._target = e;
	}
	deref() {
		return this._target;
	}
	static cleanup(e, t) {
		return e._target ? t || !Fo(e._target.ownerDocument, e._target) ? (delete e._target, !0) : !1 : !0;
	}
}, To = class {
	constructor(e, t, n) {
		let r = bo(e), i;
		r.WeakRef ? i = new r.WeakRef(t) : (i = new wo(t), r.fakeWeakRefs.push(i)), this._ref = i, this._data = n;
	}
	get() {
		let e = this._ref, t;
		return e && (t = e.deref(), t || delete this._ref), t;
	}
	getData() {
		return this._data;
	}
};
function Eo(e, t) {
	let n = bo(e);
	n.fakeWeakRefs = n.fakeWeakRefs.filter((e) => !wo.cleanup(e, t));
}
function Do(e) {
	let t = bo(e);
	t.fakeWeakRefsStarted || (t.fakeWeakRefsStarted = !0, t.WeakRef = Lo(t)), t.fakeWeakRefsTimer ||= e().setTimeout(() => {
		t.fakeWeakRefsTimer = void 0, Eo(e), Do(e);
	}, 120 * 1e3);
}
function Oo(e) {
	let t = bo(e);
	t.fakeWeakRefsStarted = !1, t.fakeWeakRefsTimer && (e().clearTimeout(t.fakeWeakRefsTimer), t.fakeWeakRefsTimer = void 0, t.fakeWeakRefs = []);
}
function ko(e, t, n) {
	if (t.nodeType !== Node.ELEMENT_NODE) return;
	let r = _o ? n : { acceptNode: n };
	return H.createTreeWalker(e, t, NodeFilter.SHOW_ELEMENT, r, !1);
}
function Ao(e) {
	e.__shouldIgnoreFocus = !0;
}
function jo(e) {
	return !!e.__shouldIgnoreFocus;
}
function Mo(e) {
	let t = new Uint32Array(4);
	if (e.crypto && e.crypto.getRandomValues) e.crypto.getRandomValues(t);
	else if (e.msCrypto && e.msCrypto.getRandomValues) e.msCrypto.getRandomValues(t);
	else for (let e = 0; e < t.length; e++) t[e] = 4294967295 * Math.random();
	let n = [];
	for (let e = 0; e < t.length; e++) n.push(t[e].toString(36));
	return n.push("|"), n.push((++vo).toString(36)), n.push("|"), n.push(Date.now().toString(36)), n.join("");
}
function No(e, t) {
	let n = bo(e), r = t.__tabsterElementUID;
	return r ||= t.__tabsterElementUID = Mo(e()), !n.elementByUId[r] && Fo(t.ownerDocument, t) && (n.elementByUId[r] = new To(e, t)), r;
}
function Po(e, t) {
	let n = bo(e);
	for (let e of Object.keys(n.elementByUId)) {
		let r = n.elementByUId[e], i = r && r.get();
		i && t && !H.nodeContains(t, i) || delete n.elementByUId[e];
	}
}
function Fo(e, t) {
	return H.nodeContains(e?.body, t);
}
function Io(e, t) {
	let n = e.matches || e.matchesSelector || e.msMatchesSelector || e.webkitMatchesSelector;
	return n && n.call(e, t);
}
function Lo(e) {
	return e.basics.WeakRef;
}
var Ro = 0, zo = class {
	constructor(e, t, n) {
		let r = e.getWindow;
		this._tabster = e, this._element = new To(r, t), this._props = { ...n }, this.id = "i" + ++Ro;
	}
	getElement() {
		return this._element.get();
	}
	getProps() {
		return this._props;
	}
	setProps(e) {
		this._props = { ...e };
	}
}, Bo = class {
	constructor(e, t, n, r, i) {
		this._focusIn = (e) => {
			if (this._fixedTarget) {
				let e = this._fixedTarget.get();
				e && Ba(e);
				return;
			}
			let t = this.input;
			if (this.onFocusIn && t) {
				let n = e.relatedTarget;
				this.onFocusIn(this, this._isBackward(!0, t, n), n);
			}
		}, this._focusOut = (e) => {
			if (this._fixedTarget) return;
			this.useDefaultAction = !1;
			let t = this.input;
			if (this.onFocusOut && t) {
				let n = e.relatedTarget;
				this.onFocusOut(this, this._isBackward(!1, t, n), n);
			}
		};
		let a = e(), o = a.document.createElement("i");
		o.tabIndex = 0, o.setAttribute("role", "none"), o.setAttribute(Xa, ""), o.setAttribute("aria-hidden", "true");
		let s = o.style;
		s.position = "fixed", s.width = s.height = "1px", s.opacity = "0.001", s.zIndex = "-1", s.setProperty("content-visibility", "hidden"), Ao(o), this.input = o, this.isFirst = n.isFirst, this.isOutside = t, this._isPhantom = n.isPhantom ?? !1, this._fixedTarget = i, o.addEventListener("focusin", this._focusIn), o.addEventListener("focusout", this._focusOut), o.__tabsterDummyContainer = r, this._isPhantom && (this._disposeTimer = a.setTimeout(() => {
			delete this._disposeTimer, this.dispose();
		}, 0), this._clearDisposeTimeout = () => {
			this._disposeTimer && (a.clearTimeout(this._disposeTimer), delete this._disposeTimer), delete this._clearDisposeTimeout;
		});
	}
	dispose() {
		var e;
		this._clearDisposeTimeout && this._clearDisposeTimeout();
		let t = this.input;
		t && (delete this._fixedTarget, delete this.onFocusIn, delete this.onFocusOut, delete this.input, t.removeEventListener("focusin", this._focusIn), t.removeEventListener("focusout", this._focusOut), delete t.__tabsterDummyContainer, (e = H.getParentNode(t)) == null || e.removeChild(t));
	}
	setTopLeft(e, t) {
		let n = this.input?.style;
		n && (n.top = `${e}px`, n.left = `${t}px`);
	}
	_isBackward(e, t, n) {
		return e && !n ? !this.isFirst : !!(n && t.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_FOLLOWING);
	}
}, Vo = {
	Root: 1,
	Modalizer: 2,
	Mover: 3,
	Groupper: 4
}, Ho = class {
	constructor(e, t, n, r, i, a) {
		this._element = t, this._instance = new Wo(e, t, this, n, r, i, a);
	}
	_setHandlers(e, t) {
		this._onFocusIn = e, this._onFocusOut = t;
	}
	moveOut(e) {
		var t;
		(t = this._instance) == null || t.moveOut(e);
	}
	moveOutWithDefaultAction(e, t) {
		var n;
		(n = this._instance) == null || n.moveOutWithDefaultAction(e, t);
	}
	getHandler(e) {
		return e ? this._onFocusIn : this._onFocusOut;
	}
	setTabbable(e) {
		var t;
		(t = this._instance) == null || t.setTabbable(this, e);
	}
	dispose() {
		this._instance && (this._instance.dispose(this), delete this._instance), delete this._onFocusIn, delete this._onFocusOut;
	}
	static moveWithPhantomDummy(e, t, n, r, i) {
		let a = new Bo(e.getWindow, !0, {
			isPhantom: !0,
			isFirst: !0
		}).input;
		if (a) {
			let o, s;
			if (t.tagName === "BODY") o = t, s = n && r || !n && !r ? H.getFirstElementChild(t) : null;
			else {
				n && (!r || r && !e.focusable.isFocusable(t, !1, !0, !0)) ? (o = t, s = r ? t.firstElementChild : null) : (o = H.getParentElement(t), s = n && r || !n && !r ? t : H.getNextElementSibling(t));
				let i, a;
				do
					i = n && r || !n && !r ? H.getPreviousElementSibling(s) : s, a = Xo(i), a === t ? s = n && r || !n && !r ? i : H.getNextElementSibling(i) : a = null;
				while (a);
			}
			o?.dispatchEvent(new V({
				by: "root",
				owner: o,
				next: null,
				relatedEvent: i
			})) && (H.insertBefore(o, a, s), Ba(a));
		}
	}
	static addPhantomDummyWithTarget(e, t, n, r) {
		let i = new Bo(e.getWindow, !0, {
			isPhantom: !0,
			isFirst: !0
		}, void 0, new To(e.getWindow, r)).input;
		if (i) {
			let e, r;
			Co(t) && !n ? (e = t, r = H.getFirstElementChild(t)) : (e = H.getParentElement(t), r = n ? t : H.getNextElementSibling(t)), e && H.insertBefore(e, i, r);
		}
	}
}, Uo = class {
	constructor(e) {
		this._updateQueue = /* @__PURE__ */ new Set(), this._lastUpdateQueueTime = 0, this._changedParents = /* @__PURE__ */ new WeakSet(), this._dummyElements = [], this._dummyCallbacks = /* @__PURE__ */ new WeakMap(), this._domChanged = (e) => {
			this._changedParents.has(e) || (this._changedParents.add(e), !this._updateDummyInputsTimer && (this._updateDummyInputsTimer = this._win?.call(this).setTimeout(() => {
				delete this._updateDummyInputsTimer;
				for (let e of this._dummyElements) {
					let t = e.get();
					if (t) {
						let e = this._dummyCallbacks.get(t);
						if (e) {
							let n = H.getParentNode(t);
							(!n || this._changedParents.has(n)) && e();
						}
					}
				}
				this._changedParents = /* @__PURE__ */ new WeakSet();
			}, yo)));
		}, this._win = e;
	}
	add(e, t) {
		!this._dummyCallbacks.has(e) && this._win && (this._dummyElements.push(new To(this._win, e)), this._dummyCallbacks.set(e, t), this.domChanged = this._domChanged);
	}
	remove(e) {
		this._dummyElements = this._dummyElements.filter((t) => {
			let n = t.get();
			return n && n !== e;
		}), this._dummyCallbacks.delete(e), this._dummyElements.length === 0 && delete this.domChanged;
	}
	dispose() {
		let e = this._win?.call(this);
		this._updateTimer && (e?.clearTimeout(this._updateTimer), delete this._updateTimer), this._updateDummyInputsTimer && (e?.clearTimeout(this._updateDummyInputsTimer), delete this._updateDummyInputsTimer), this._changedParents = /* @__PURE__ */ new WeakSet(), this._dummyCallbacks = /* @__PURE__ */ new WeakMap(), this._dummyElements = [], this._updateQueue.clear(), delete this.domChanged, delete this._win;
	}
	updatePositions(e) {
		this._win && (this._updateQueue.add(e), this._lastUpdateQueueTime = Date.now(), this._scheduledUpdatePositions());
	}
	_scheduledUpdatePositions() {
		this._updateTimer ||= this._win?.call(this).setTimeout(() => {
			if (delete this._updateTimer, this._lastUpdateQueueTime + yo <= Date.now()) {
				let e = /* @__PURE__ */ new Map(), t = [];
				for (let n of this._updateQueue) t.push(n(e));
				this._updateQueue.clear();
				for (let e of t) e();
				e.clear();
			} else this._scheduledUpdatePositions();
		}, yo);
	}
}, Wo = class {
	constructor(e, t, n, r, i, a, o) {
		this._wrappers = [], this._isOutside = !1, this._transformElements = /* @__PURE__ */ new Set(), this._onFocusIn = (e, t, n) => {
			this._onFocus(!0, e, t, n);
		}, this._onFocusOut = (e, t, n) => {
			this._onFocus(!1, e, t, n);
		}, this.moveOut = (e) => {
			let t = this._firstDummy, n = this._lastDummy;
			if (t && n) {
				this._ensurePosition();
				let r = t.input, i = n.input, a = this._element?.get();
				if (r && i && a) {
					let t;
					e ? (r.tabIndex = 0, t = r) : (i.tabIndex = 0, t = i), t && Ba(t);
				}
			}
		}, this.moveOutWithDefaultAction = (e, t) => {
			let n = this._firstDummy, r = this._lastDummy;
			if (n && r) {
				this._ensurePosition();
				let i = n.input, a = r.input, o = this._element?.get();
				if (i && a && o) {
					let s;
					e ? !n.isOutside && this._tabster.focusable.isFocusable(o, !0, !0, !0) ? s = o : (n.useDefaultAction = !0, i.tabIndex = 0, s = i) : (r.useDefaultAction = !0, a.tabIndex = 0, s = a), s && o.dispatchEvent(new V({
						by: "root",
						owner: o,
						next: null,
						relatedEvent: t
					})) && Ba(s);
				}
			}
		}, this.setTabbable = (e, t) => {
			for (let n of this._wrappers) if (n.manager === e) {
				n.tabbable = t;
				break;
			}
			let n = this._getCurrent();
			if (n) {
				let e = n.tabbable ? 0 : -1, t = this._firstDummy?.input;
				t && (t.tabIndex = e), t = this._lastDummy?.input, t && (t.tabIndex = e);
			}
		}, this._addDummyInputs = () => {
			this._addTimer ||= this._getWindow().setTimeout(() => {
				delete this._addTimer, this._ensurePosition(), this._addTransformOffsets();
			}, 0);
		}, this._addTransformOffsets = () => {
			this._tabster._dummyObserver.updatePositions(this._computeTransformOffsets);
		}, this._computeTransformOffsets = (e) => {
			let t = this._firstDummy?.input || this._lastDummy?.input, n = this._transformElements, r = /* @__PURE__ */ new Set(), i = 0, a = 0, o = this._getWindow();
			for (let s = t; s && s.nodeType === Node.ELEMENT_NODE; s = H.getParentElement(s)) {
				let t = e.get(s);
				if (t === void 0) {
					let n = o.getComputedStyle(s).transform;
					n && n !== "none" && (t = {
						scrollTop: s.scrollTop,
						scrollLeft: s.scrollLeft
					}), e.set(s, t || null);
				}
				t && (r.add(s), n.has(s) || s.addEventListener("scroll", this._addTransformOffsets), i += t.scrollTop, a += t.scrollLeft);
			}
			for (let e of n) r.has(e) || e.removeEventListener("scroll", this._addTransformOffsets);
			return this._transformElements = r, () => {
				var e, t;
				(e = this._firstDummy) == null || e.setTopLeft(i, a), (t = this._lastDummy) == null || t.setTopLeft(i, a);
			};
		};
		let s = t.get();
		if (!s) throw Error("No element");
		this._tabster = e, this._getWindow = e.getWindow, this._callForDefaultAction = o;
		let c = s.__tabsterDummy;
		if ((c || this)._wrappers.push({
			manager: n,
			priority: r,
			tabbable: !0
		}), c) return c;
		s.__tabsterDummy = this;
		let l = i?.dummyInputsPosition, u = s.tagName;
		this._isOutside = l ? l === to.Outside : (a || u === "UL" || u === "OL" || u === "TABLE") && !(u === "LI" || u === "TD" || u === "TH"), this._firstDummy = new Bo(this._getWindow, this._isOutside, { isFirst: !0 }, t), this._lastDummy = new Bo(this._getWindow, this._isOutside, { isFirst: !1 }, t);
		let d = this._firstDummy.input;
		d && e._dummyObserver.add(d, this._addDummyInputs), this._firstDummy.onFocusIn = this._onFocusIn, this._firstDummy.onFocusOut = this._onFocusOut, this._lastDummy.onFocusIn = this._onFocusIn, this._lastDummy.onFocusOut = this._onFocusOut, this._element = t, this._addDummyInputs();
	}
	dispose(e, t) {
		var n, r;
		if ((this._wrappers = this._wrappers.filter((n) => n.manager !== e && !t)).length === 0) {
			delete (this._element?.get()).__tabsterDummy;
			for (let e of this._transformElements) e.removeEventListener("scroll", this._addTransformOffsets);
			this._transformElements.clear();
			let e = this._getWindow();
			this._addTimer && (e.clearTimeout(this._addTimer), delete this._addTimer);
			let t = this._firstDummy?.input;
			t && this._tabster._dummyObserver.remove(t), (n = this._firstDummy) == null || n.dispose(), (r = this._lastDummy) == null || r.dispose();
		}
	}
	_onFocus(e, t, n, r) {
		var i;
		let a = this._getCurrent();
		a && (!t.useDefaultAction || this._callForDefaultAction) && ((i = a.manager.getHandler(e)) == null || i(t, n, r));
	}
	_getCurrent() {
		return this._wrappers.sort((e, t) => e.tabbable === t.tabbable ? e.priority - t.priority : e.tabbable ? -1 : 1), this._wrappers[0];
	}
	_ensurePosition() {
		let e = this._element?.get(), t = this._firstDummy?.input, n = this._lastDummy?.input;
		if (!(!e || !t || !n)) if (this._isOutside) {
			let r = H.getParentNode(e);
			if (r) {
				let i = H.getNextSibling(e);
				i !== n && H.insertBefore(r, n, i), H.getPreviousElementSibling(e) !== t && H.insertBefore(r, t, e);
			}
		} else {
			H.getLastElementChild(e) !== n && H.appendChild(e, n);
			let r = H.getFirstElementChild(e);
			r && r !== t && r.parentNode && H.insertBefore(r.parentNode, t, r);
		}
	}
};
function Go(e) {
	let t = null;
	for (let n = H.getLastElementChild(e); n; n = H.getLastElementChild(n)) t = n;
	return t || void 0;
}
function Ko(e, t) {
	let n = e, r = null;
	for (; n && !r;) r = t ? H.getPreviousElementSibling(n) : H.getNextElementSibling(n), n = H.getParentElement(n);
	return r || void 0;
}
function qo(e) {
	let t = e.ownerDocument, n = t.defaultView?.getComputedStyle(e);
	return e.offsetParent === null && t.body !== e && n?.position !== "fixed" || n?.visibility === "hidden" || n?.position === "fixed" && (n.display === "none" || e.parentElement?.offsetParent === null && t.body !== e.parentElement);
}
function Jo(e) {
	return e.tagName === "INPUT" && !!e.name && e.type === "radio";
}
function Yo(e) {
	if (!Jo(e)) return;
	let t = e.name, n = Array.from(H.getElementsByName(e, t)), r;
	return n = n.filter((e) => Jo(e) ? (e.checked && (r = e), !0) : !1), {
		name: t,
		buttons: new Set(n),
		checked: r
	};
}
function Xo(e) {
	return (e?.__tabsterDummyContainer)?.get() || null;
}
function Zo(e, t) {
	let n = JSON.stringify(e);
	return t === !0 ? n : { [Ya]: n };
}
function Qo(e, t) {
	for (let n of Object.keys(t)) {
		let r = t[n];
		r ? e[n] = r : delete e[n];
	}
}
function $o(e, t, n) {
	let r;
	if (n) {
		let t = e.getAttribute(Ya);
		if (t) try {
			r = JSON.parse(t);
		} catch {}
	}
	r ||= {}, Qo(r, t), Object.keys(r).length > 0 ? e.setAttribute(Ya, Zo(r, !0)) : e.removeAttribute(Ya);
}
var es = class extends Ho {
	constructor(e, t, n, r) {
		super(e, t, Vo.Root, r, void 0, !0), this._onDummyInputFocus = (e) => {
			var t;
			if (e.useDefaultAction) this._setFocused(!1);
			else {
				this._tabster.keyboardNavigation.setNavigatingWithKeyboard(!0);
				let n = this._element.get();
				if (n) {
					this._setFocused(!0);
					let t = this._tabster.focusedElement.getFirstOrLastTabbable(e.isFirst, {
						container: n,
						ignoreAccessibility: !0
					});
					if (t) {
						Ba(t);
						return;
					}
				}
				(t = e.input) == null || t.blur();
			}
		}, this._setHandlers(this._onDummyInputFocus), this._tabster = e, this._setFocused = n;
	}
}, ts = class extends zo {
	constructor(e, t, n, r, i) {
		super(e, t, r), this._isFocused = !1, this._setFocused = (e) => {
			var t;
			if (this._setFocusedTimer && (this._tabster.getWindow().clearTimeout(this._setFocusedTimer), delete this._setFocusedTimer), this._isFocused === e) return;
			let n = this._element.get();
			n && (e ? (this._isFocused = !0, (t = this._dummyManager) == null || t.setTabbable(!1), n.dispatchEvent(new mo({ element: n }))) : this._setFocusedTimer = this._tabster.getWindow().setTimeout(() => {
				var e;
				delete this._setFocusedTimer, this._isFocused = !1, (e = this._dummyManager) == null || e.setTabbable(!0), n.dispatchEvent(new ho({ element: n }));
			}, 0));
		}, this._onFocusIn = (e) => {
			let t = this._tabster.getParent, n = this._element.get(), r = e.composedPath()[0];
			do {
				if (r === n) {
					this._setFocused(!0);
					return;
				}
				r &&= t(r);
			} while (r);
		}, this._onFocusOut = () => {
			this._setFocused(!1);
		}, this._onDispose = n;
		let a = e.getWindow;
		this.uid = No(a, t), this._sys = i, (e.controlTab || e.rootDummyInputs) && this.addDummyInputs();
		let o = a().document;
		o.addEventListener(Ia, this._onFocusIn), o.addEventListener(La, this._onFocusOut), this._add();
	}
	addDummyInputs() {
		this._dummyManager ||= new es(this._tabster, this._element, this._setFocused, this._sys);
	}
	dispose() {
		var e;
		this._onDispose(this);
		let t = this._tabster.getWindow(), n = t.document;
		n.removeEventListener(Ia, this._onFocusIn), n.removeEventListener(La, this._onFocusOut), this._setFocusedTimer && (t.clearTimeout(this._setFocusedTimer), delete this._setFocusedTimer), (e = this._dummyManager) == null || e.dispose(), this._remove();
	}
	moveOutWithDefaultAction(e, t) {
		let n = this._dummyManager;
		if (n) n.moveOutWithDefaultAction(e, t);
		else {
			let n = this.getElement();
			n && es.moveWithPhantomDummy(this._tabster, n, !0, e, t);
		}
	}
	_add() {}
	_remove() {}
}, ns = class {
	constructor(e, t) {
		this._autoRootWaiting = !1, this._roots = {}, this._forceDummy = !1, this.rootById = {}, this._autoRootCreate = () => {
			let e = this._win().document, t = e.body;
			if (t) {
				this._autoRootUnwait(e);
				let n = this._autoRoot;
				if (n) return $o(t, { root: n }, !0), ro(this._tabster, t), no(this._tabster, t)?.root;
			} else this._autoRootWaiting || (this._autoRootWaiting = !0, e.addEventListener("readystatechange", this._autoRootCreate));
		}, this._onRootDispose = (e) => {
			delete this._roots[e.id];
		}, this._tabster = e, this._win = e.getWindow, this._autoRoot = t, e.queueInit(() => {
			this._autoRoot && this._autoRootCreate();
		});
	}
	_autoRootUnwait(e) {
		e.removeEventListener("readystatechange", this._autoRootCreate), this._autoRootWaiting = !1;
	}
	dispose() {
		let e = this._win();
		this._autoRootUnwait(e.document), delete this._autoRoot, Object.keys(this._roots).forEach((e) => {
			this._roots[e] && (this._roots[e].dispose(), delete this._roots[e]);
		}), this.rootById = {};
	}
	createRoot(e, t, n) {
		let r = new ts(this._tabster, e, this._onRootDispose, t, n);
		return this._roots[r.id] = r, this._forceDummy && r.addDummyInputs(), r;
	}
	addDummyInputs() {
		this._forceDummy = !0;
		let e = this._roots;
		for (let t of Object.keys(e)) e[t].addDummyInputs();
	}
	static getRootByUId(e, t) {
		let n = e().__tabsterInstance;
		return n && n.root.rootById[t];
	}
	static getTabsterContext(e, t, n = {}) {
		if (!t.ownerDocument) return;
		let { checkRtl: r, referenceElement: i } = n, a = e.getParent;
		e.drainInitQueue();
		let o, s, c, l, u = !1, d, f, p, m, h = i || t, g = {};
		for (; h && (!o || r);) {
			let n = no(e, h);
			if (r && p === void 0) {
				let e = h.dir;
				e && (p = e.toLowerCase() === "rtl");
			}
			if (!n) {
				h = a(h);
				continue;
			}
			let i = h.tagName;
			(n.uncontrolled || i === "IFRAME" || i === "WEBVIEW") && e.focusable.isVisible(h) && (m = h), !l && n.focusable?.excludeFromMover && !c && (u = !0);
			let _ = n.modalizer, v = n.groupper, y = n.mover;
			!s && _ && (s = _), !c && v && (!s || _) && (s ? (!v.isActive() && v.getProps().tabbability && s.userId !== e.modalizer?.activeId && (s = void 0, c = v), f = v) : c = v), !l && y && (!s || _) && (!v || h !== t) && h.contains(t) && (l = y, d = !!c && c !== v), n.root && (o = n.root), n.focusable?.ignoreKeydown && Object.assign(g, n.focusable.ignoreKeydown), h = a(h);
		}
		if (!o) {
			let n = e.root;
			n._autoRoot && t.ownerDocument?.body && (o = n._autoRootCreate());
		}
		return c && !l && (d = !0), o ? {
			root: o,
			modalizer: s,
			groupper: c,
			mover: l,
			groupperBeforeMover: d,
			modalizerInGroupper: f,
			rtl: r ? !!p : void 0,
			uncontrolled: m,
			excludedFromMover: u,
			ignoreKeydown: (e) => !!g[e.key]
		} : void 0;
	}
	static getRoot(e, t) {
		let n = e.getParent;
		for (let r = t; r; r = n(r)) {
			let t = no(e, r)?.root;
			if (t) return t;
		}
	}
	onRoot(e, t) {
		t ? delete this.rootById[e.uid] : this.rootById[e.uid] = e;
	}
}, rs = class {
	constructor() {
		this._callbacks = [];
	}
	dispose() {
		this._callbacks = [], delete this._val;
	}
	subscribe(e) {
		let t = this._callbacks;
		t.indexOf(e) < 0 && t.push(e);
	}
	subscribeFirst(e) {
		let t = this._callbacks, n = t.indexOf(e);
		n >= 0 && t.splice(n, 1), t.unshift(e);
	}
	unsubscribe(e) {
		let t = this._callbacks.indexOf(e);
		t >= 0 && this._callbacks.splice(t, 1);
	}
	setVal(e, t) {
		this._val !== e && (this._val = e, this._callCallbacks(e, t));
	}
	getVal() {
		return this._val;
	}
	trigger(e, t) {
		this._callCallbacks(e, t);
	}
	_callCallbacks(e, t) {
		this._callbacks.forEach((n) => n(e, t));
	}
}, is = class {
	constructor(e) {
		this._tabster = e;
	}
	dispose() {}
	getProps(e) {
		let t = no(this._tabster, e);
		return t && t.focusable || {};
	}
	isFocusable(e, t, n, r) {
		return Io(e, Za) && (t || e.tabIndex !== -1) ? (n || this.isVisible(e)) && (r || this.isAccessible(e)) : !1;
	}
	isVisible(e) {
		if (!e.ownerDocument || e.nodeType !== Node.ELEMENT_NODE || qo(e)) return !1;
		let t = e.ownerDocument.body.getBoundingClientRect();
		return !(t.width === 0 && t.height === 0);
	}
	isAccessible(e) {
		for (let t = e; t; t = H.getParentElement(t)) {
			let e = no(this._tabster, t);
			if (this._isHidden(t) || !e?.focusable?.ignoreAriaDisabled && this._isDisabled(t)) return !1;
		}
		return !0;
	}
	_isDisabled(e) {
		return e.hasAttribute("disabled");
	}
	_isHidden(e) {
		let t = e.getAttribute("aria-hidden");
		return !!(t && t.toLowerCase() === "true" && !this._tabster.modalizer?.isAugmented(e));
	}
	findFirst(e, t) {
		return this.findElement({ ...e }, t);
	}
	findLast(e, t) {
		return this.findElement({
			isBackward: !0,
			...e
		}, t);
	}
	findNext(e, t) {
		return this.findElement({ ...e }, t);
	}
	findPrev(e, t) {
		return this.findElement({
			...e,
			isBackward: !0
		}, t);
	}
	findDefault(e, t) {
		return this.findElement({
			...e,
			acceptCondition: (t) => this.isFocusable(t, e.includeProgrammaticallyFocusable) && !!this.getProps(t).isDefault
		}, t) || null;
	}
	findAll(e) {
		return this._findElements(!0, e) || [];
	}
	findElement(e, t) {
		let n = this._findElements(!1, e, t);
		return n && n[0];
	}
	_findElements(e, t, n) {
		let { container: r, currentElement: i = null, includeProgrammaticallyFocusable: a, useActiveModalizer: o, ignoreAccessibility: s, modalizerId: c, isBackward: l, onElement: u } = t;
		n ||= {};
		let d = [], { acceptCondition: f } = t, p = !!f;
		if (!r) return null;
		f ||= (e) => this.isFocusable(e, a, !1, s);
		let m = {
			container: r,
			modalizerUserId: c === void 0 && o ? this._tabster.modalizer?.activeId : c || ns.getTabsterContext(this._tabster, r)?.modalizer?.userId,
			from: i || r,
			isBackward: l,
			isFindAll: e,
			acceptCondition: f,
			hasCustomCondition: p,
			includeProgrammaticallyFocusable: a,
			ignoreAccessibility: s,
			cachedGrouppers: {},
			cachedRadioGroups: {}
		}, h = ko(r.ownerDocument, r, (e) => this._acceptElement(e, m));
		if (!h) return null;
		let g = (t) => {
			let r = m.foundElement ?? m.foundBackward;
			return r && d.push(r), e ? r && (m.found = !1, delete m.foundElement, delete m.foundBackward, delete m.fromCtx, m.from = r, u && !u(r)) ? !1 : !!(r || t) : (r && n && (n.uncontrolled = ns.getTabsterContext(this._tabster, r)?.uncontrolled), !!(t && !r));
		};
		if (i || (n.outOfDOMOrder = !0), i && H.nodeContains(r, i)) h.currentNode = i;
		else if (l) {
			let e = Go(r);
			if (!e) return null;
			if (this._acceptElement(e, m) === NodeFilter.FILTER_ACCEPT && !g(!0)) return m.skippedFocusable && (n.outOfDOMOrder = !0), d;
			h.currentNode = e;
		}
		do
			l ? h.previousNode() : h.nextNode();
		while (g());
		return m.skippedFocusable && (n.outOfDOMOrder = !0), d.length ? d : null;
	}
	_acceptElement(e, t) {
		if (t.found) return NodeFilter.FILTER_ACCEPT;
		let n = t.foundBackward;
		if (n && (e === n || !H.nodeContains(n, e))) return t.found = !0, t.foundElement = n, NodeFilter.FILTER_ACCEPT;
		let r = t.container;
		if (e === r) return NodeFilter.FILTER_SKIP;
		if (!H.nodeContains(r, e) || Xo(e) || H.nodeContains(t.rejectElementsFrom, e)) return NodeFilter.FILTER_REJECT;
		let i = t.currentCtx = ns.getTabsterContext(this._tabster, e);
		if (!i) return NodeFilter.FILTER_SKIP;
		if (jo(e)) return this.isFocusable(e, void 0, !0, !0) && (t.skippedFocusable = !0), NodeFilter.FILTER_SKIP;
		if (!t.hasCustomCondition && (e.tagName === "IFRAME" || e.tagName === "WEBVIEW")) return this.isVisible(e) && i.modalizer?.userId === this._tabster.modalizer?.activeId ? (t.found = !0, t.rejectElementsFrom = t.foundElement = e, NodeFilter.FILTER_ACCEPT) : NodeFilter.FILTER_REJECT;
		if (!t.ignoreAccessibility && !this.isAccessible(e)) return this.isFocusable(e, !1, !0, !0) && (t.skippedFocusable = !0), NodeFilter.FILTER_REJECT;
		let a, o = t.fromCtx;
		o ||= t.fromCtx = ns.getTabsterContext(this._tabster, t.from);
		let s = o?.mover, c = i.groupper, l = i.mover;
		if (a = this._tabster.modalizer?.acceptElement(e, t), a !== void 0 && (t.skippedFocusable = !0), a === void 0 && (c || l || s)) {
			let n = c?.getElement(), i = s?.getElement(), o = l?.getElement();
			if (o && H.nodeContains(i, o) && H.nodeContains(r, i) && (!n || !l || H.nodeContains(i, n)) && (l = s, o = i), n) {
				if (n === r || !H.nodeContains(r, n)) c = void 0;
				else if (!H.nodeContains(n, e)) return NodeFilter.FILTER_REJECT;
			}
			if (o) {
				if (!H.nodeContains(r, o)) l = void 0;
				else if (!H.nodeContains(o, e)) return NodeFilter.FILTER_REJECT;
			}
			c && l && (o && n && !H.nodeContains(n, o) ? l = void 0 : c = void 0), c && (a = c.acceptElement(e, t)), l && (a = l.acceptElement(e, t));
		}
		if (a === void 0 && (a = t.acceptCondition(e) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP, a === NodeFilter.FILTER_SKIP && this.isFocusable(e, !1, !0, !0) && (t.skippedFocusable = !0)), a === NodeFilter.FILTER_ACCEPT && !t.found) {
			if (!t.isFindAll && Jo(e) && !e.checked) {
				let n = e.name, r = t.cachedRadioGroups[n];
				if (r || (r = Yo(e), r && (t.cachedRadioGroups[n] = r)), r?.checked && r.checked !== e) return NodeFilter.FILTER_SKIP;
			}
			t.isBackward ? (t.foundBackward = e, a = NodeFilter.FILTER_SKIP) : (t.found = !0, t.foundElement = e);
		}
		return a;
	}
}, as = {
	Tab: "Tab",
	Enter: "Enter",
	Escape: "Escape",
	PageUp: "PageUp",
	PageDown: "PageDown",
	End: "End",
	Home: "Home",
	ArrowLeft: "ArrowLeft",
	ArrowUp: "ArrowUp",
	ArrowRight: "ArrowRight",
	ArrowDown: "ArrowDown"
};
function os(e, t) {
	let n = e.getParent, r = t;
	do {
		let t = no(e, r)?.uncontrolled;
		if (t && e.uncontrolled.isUncontrolledCompletely(r, !!t.completely)) return r;
		r = n(r);
	} while (r);
}
var ss = {
	[Qa.Restorer]: 0,
	[Qa.Deloser]: 1,
	[Qa.EscapeGroupper]: 2
}, cs = class e extends rs {
	constructor(t, n) {
		super(), this._init = () => {
			let e = this._win(), t = e.document;
			t.addEventListener(Ia, this._onFocusIn, !0), t.addEventListener(La, this._onFocusOut, !0), e.addEventListener("keydown", this._onKeyDown, !0);
			let n = H.getActiveElement(t);
			n && n !== t.body && this._setFocusedElement(n), this.subscribe(this._onChanged);
		}, this._onFocusIn = (e) => {
			let t = e.composedPath()[0];
			t && this._setFocusedElement(t, e.detail.relatedTarget, e.detail.isFocusedProgrammatically);
		}, this._onFocusOut = (e) => {
			this._setFocusedElement(void 0, e.detail?.originalEvent.relatedTarget);
		}, this._validateFocusedElement = (e) => {}, this._onKeyDown = (t) => {
			if (t.key !== as.Tab || t.ctrlKey) return;
			let n = this.getVal();
			if (!n || !n.ownerDocument || n.contentEditable === "true") return;
			let r = this._tabster, i = r.controlTab, a = ns.getTabsterContext(r, n);
			if (!a || a.ignoreKeydown(t)) return;
			let o = t.shiftKey, s = e.findNextTabbable(r, a, void 0, n, void 0, o, !0), c = a.root.getElement();
			if (!c) return;
			let l = s?.element, u = os(r, n);
			if (l) {
				let e = s.uncontrolled;
				if (a.uncontrolled || H.nodeContains(e, n)) {
					if (!s.outOfDOMOrder && e === a.uncontrolled || u && !H.nodeContains(u, l)) return;
					Ho.addPhantomDummyWithTarget(r, n, o, l);
					return;
				}
				if (e && r.focusable.isVisible(e) || l.tagName === "IFRAME" && r.focusable.isVisible(l)) {
					c.dispatchEvent(new V({
						by: "root",
						owner: c,
						next: l,
						relatedEvent: t
					})) && Ho.moveWithPhantomDummy(r, e ?? l, !1, o, t);
					return;
				}
				(i || s?.outOfDOMOrder) && c.dispatchEvent(new V({
					by: "root",
					owner: c,
					next: l,
					relatedEvent: t
				})) && (t.preventDefault(), t.stopImmediatePropagation(), Ba(l));
			} else !u && c.dispatchEvent(new V({
				by: "root",
				owner: c,
				next: null,
				relatedEvent: t
			})) && a.root.moveOutWithDefaultAction(o, t);
		}, this._onChanged = (e, t) => {
			if (e) e.dispatchEvent(new po(t));
			else {
				let e = this._lastVal?.get();
				if (e) {
					let n = { ...t }, r = ns.getTabsterContext(this._tabster, e)?.modalizer?.userId;
					r && (n.modalizerId = r), e.dispatchEvent(new B(n));
				}
			}
		}, this._tabster = t, this._win = n, t.queueInit(this._init);
	}
	dispose() {
		super.dispose();
		let t = this._win(), n = t.document;
		n.removeEventListener(Ia, this._onFocusIn, !0), n.removeEventListener(La, this._onFocusOut, !0), t.removeEventListener("keydown", this._onKeyDown, !0), this.unsubscribe(this._onChanged);
		let r = this._asyncFocus;
		r && (t.clearTimeout(r.timeout), delete this._asyncFocus), delete e._lastResetElement, delete this._nextVal, delete this._lastVal;
	}
	static forgetMemorized(t, n) {
		let r = e._lastResetElement, i = r && r.get();
		i && H.nodeContains(n, i) && delete e._lastResetElement, i = (t._nextVal?.element)?.get(), i && H.nodeContains(n, i) && delete t._nextVal, r = t._lastVal, i = r && r.get(), i && H.nodeContains(n, i) && delete t._lastVal;
	}
	getFocusedElement() {
		return this.getVal();
	}
	getLastFocusedElement() {
		let e = this._lastVal?.get();
		return (!e || e && !Fo(e.ownerDocument, e)) && (this._lastVal = e = void 0), e;
	}
	focus(e, t, n, r) {
		return this._tabster.focusable.isFocusable(e, t, !1, n) ? (e.focus({ preventScroll: r }), !0) : !1;
	}
	focusDefault(e) {
		let t = this._tabster.focusable.findDefault({ container: e });
		return t ? (this._tabster.focusedElement.focus(t), !0) : !1;
	}
	getFirstOrLastTabbable(t, n) {
		let { container: r, ignoreAccessibility: i } = n, a;
		if (r) {
			let n = ns.getTabsterContext(this._tabster, r);
			n && (a = e.findNextTabbable(this._tabster, n, r, void 0, void 0, !t, i)?.element);
		}
		return a && !H.nodeContains(r, a) && (a = void 0), a || void 0;
	}
	_focusFirstOrLast(e, t) {
		let n = this.getFirstOrLastTabbable(e, t);
		return n ? (this.focus(n, !1, !0), !0) : !1;
	}
	focusFirst(e) {
		return this._focusFirstOrLast(!0, e);
	}
	focusLast(e) {
		return this._focusFirstOrLast(!1, e);
	}
	resetFocus(t) {
		if (!this._tabster.focusable.isVisible(t)) return !1;
		if (this._tabster.focusable.isFocusable(t, !0, !0, !0)) this.focus(t);
		else {
			let n = t.getAttribute("tabindex"), r = t.getAttribute("aria-hidden");
			t.tabIndex = -1, t.setAttribute("aria-hidden", "true"), e._lastResetElement = new To(this._win, t), this.focus(t, !0, !0), this._setOrRemoveAttribute(t, "tabindex", n), this._setOrRemoveAttribute(t, "aria-hidden", r);
		}
		return !0;
	}
	requestAsyncFocus(e, t, n) {
		let r = this._tabster.getWindow(), i = this._asyncFocus;
		if (i) {
			if (ss[e] > ss[i.source]) return;
			r.clearTimeout(i.timeout);
		}
		this._asyncFocus = {
			source: e,
			callback: t,
			timeout: r.setTimeout(() => {
				this._asyncFocus = void 0, t();
			}, n)
		};
	}
	cancelAsyncFocus(e) {
		let t = this._asyncFocus;
		t?.source === e && (this._tabster.getWindow().clearTimeout(t.timeout), this._asyncFocus = void 0);
	}
	_setOrRemoveAttribute(e, t, n) {
		n === null ? e.removeAttribute(t) : e.setAttribute(t, n);
	}
	_setFocusedElement(t, n, r) {
		if (this._tabster._noop) return;
		let i = { relatedTarget: n };
		if (t) {
			let n = e._lastResetElement?.get();
			if (e._lastResetElement = void 0, n === t || jo(t)) return;
			i.isFocusedProgrammatically = r;
			let a = ns.getTabsterContext(this._tabster, t)?.modalizer?.userId;
			a && (i.modalizerId = a);
		}
		let a = this._nextVal = {
			element: t ? new To(this._win, t) : void 0,
			detail: i
		};
		t && t !== this._val && this._validateFocusedElement(t), this._nextVal === a && this.setVal(t, i), this._nextVal = void 0;
	}
	setVal(e, t) {
		super.setVal(e, t), e && (this._lastVal = new To(this._win, e));
	}
	static findNextTabbable(t, n, r, i, a, o, s) {
		let c = r || n.root.getElement();
		if (!c) return null;
		let l = null, u = e._isTabbingTimer, d = t.getWindow();
		u && d.clearTimeout(u), e.isTabbing = !0, e._isTabbingTimer = d.setTimeout(() => {
			delete e._isTabbingTimer, e.isTabbing = !1;
		}, 0);
		let f = n.modalizer, p = n.groupper, m = n.mover, h = (n) => {
			if (l = n.findNextTabbable(i, a, o, s), i && !l?.element) {
				let a = n !== f && H.getParentElement(n.getElement());
				if (a) {
					let c = ns.getTabsterContext(t, i, { referenceElement: a });
					if (c) {
						let i = n.getElement(), u = o ? i : i && Go(i) || i;
						u && (l = e.findNextTabbable(t, c, r, u, a, o, s), l && (l.outOfDOMOrder = !0));
					}
				}
			}
		};
		if (p && m) h(n.groupperBeforeMover ? p : m);
		else if (p) h(p);
		else if (m) h(m);
		else if (f) h(f);
		else {
			let e = {
				container: c,
				currentElement: i,
				referenceElement: a,
				ignoreAccessibility: s,
				useActiveModalizer: !0
			}, n = {};
			l = {
				element: t.focusable[o ? "findPrev" : "findNext"](e, n),
				outOfDOMOrder: n.outOfDOMOrder,
				uncontrolled: n.uncontrolled
			};
		}
		return l;
	}
};
cs.isTabbing = !1;
var ls = class extends Ho {
	constructor(e, t, n, r) {
		super(n, e, Vo.Groupper, r, !0), this._setHandlers((r, i, a) => {
			let o = e.get(), s = r.input;
			if (o && s) {
				let e = ns.getTabsterContext(n, s);
				if (e) {
					let c;
					c = t.findNextTabbable(a || void 0, void 0, i, !0)?.element, c ||= cs.findNextTabbable(n, e, void 0, r.isOutside ? s : Ko(o, !i), void 0, i, !0)?.element, c && Ba(c);
				}
			}
		});
	}
}, us = class extends zo {
	constructor(e, t, n, r, i) {
		super(e, t, r), this._shouldTabInside = !1, this.makeTabbable(!1), this._onDispose = n, e.controlTab || (this.dummyManager = new ls(this._element, this, e, i));
	}
	dispose() {
		var e;
		this._onDispose(this), this._element.get(), (e = this.dummyManager) == null || e.dispose(), delete this.dummyManager, delete this._first;
	}
	findNextTabbable(e, t, n, r) {
		let i = this.getElement();
		if (!i) return null;
		let a = Xo(e) === i;
		if (!this._shouldTabInside && e && H.nodeContains(i, e) && !a) return {
			element: void 0,
			outOfDOMOrder: !0
		};
		let o = this.getFirst(!0);
		if (!e || !H.nodeContains(i, e) || a) return {
			element: o,
			outOfDOMOrder: !0
		};
		let s = this._tabster, c = null, l = !1, u;
		if (this._shouldTabInside && o) {
			let a = {
				container: i,
				currentElement: e,
				referenceElement: t,
				ignoreAccessibility: r,
				useActiveModalizer: !0
			}, o = {};
			c = s.focusable[n ? "findPrev" : "findNext"](a, o), l = !!o.outOfDOMOrder, !c && this._props.tabbability === $a.LimitedTrapFocus && (c = s.focusable[n ? "findLast" : "findFirst"]({
				container: i,
				ignoreAccessibility: r,
				useActiveModalizer: !0
			}, o), l = !0), u = o.uncontrolled;
		}
		return {
			element: c,
			uncontrolled: u,
			outOfDOMOrder: l
		};
	}
	makeTabbable(e) {
		this._shouldTabInside = e || !this._props.tabbability;
	}
	isActive(e) {
		let t = this.getElement() || null, n = !0;
		for (let e = H.getParentElement(t); e; e = H.getParentElement(e)) {
			let t = no(this._tabster, e)?.groupper;
			t && (t._shouldTabInside || (n = !1));
		}
		let r = n ? this._props.tabbability ? this._shouldTabInside : !1 : void 0;
		if (r && e) {
			let e = this._tabster.focusedElement.getFocusedElement();
			e && (r = e !== this.getFirst(!0));
		}
		return r;
	}
	getFirst(e) {
		let t = this.getElement(), n;
		if (t) {
			if (e && this._tabster.focusable.isFocusable(t)) return t;
			n = this._first?.get(), n || (n = this._tabster.focusable.findFirst({
				container: t,
				useActiveModalizer: !0
			}) || void 0, n && this.setFirst(n));
		}
		return n;
	}
	setFirst(e) {
		e ? this._first = new To(this._tabster.getWindow, e) : delete this._first;
	}
	acceptElement(e, t) {
		let n = t.cachedGrouppers, r = H.getParentElement(this.getElement()), i = r && ns.getTabsterContext(this._tabster, r), a = i?.groupper, o = i?.groupperBeforeMover ? a : void 0, s, c = (e) => {
			let t = n[e.id], r;
			return t ? r = t.isActive : (r = this.isActive(!0), t = n[e.id] = { isActive: r }), r;
		};
		if (o && (s = o.getElement(), !c(o) && s && t.container !== s && H.nodeContains(t.container, s))) return t.skippedFocusable = !0, NodeFilter.FILTER_REJECT;
		let l = c(this), u = this.getElement();
		if (u && l !== !0) {
			if (u === e && a && (s ||= a.getElement(), s && !c(a) && H.nodeContains(t.container, s) && s !== t.container) || u !== e && H.nodeContains(u, e)) return t.skippedFocusable = !0, NodeFilter.FILTER_REJECT;
			let r = n[this.id], i;
			if (i = "first" in r ? r.first : r.first = this.getFirst(!0), i && t.acceptCondition(i)) return t.rejectElementsFrom = u, t.skippedFocusable = !0, i === t.from ? NodeFilter.FILTER_REJECT : (t.found = !0, t.foundElement = i, NodeFilter.FILTER_ACCEPT);
		}
	}
}, ds = class {
	constructor(e, t) {
		this._current = {}, this._grouppers = {}, this._init = () => {
			let e = this._win();
			this._tabster.focusedElement.subscribeFirst(this._onFocus);
			let t = e.document, n = H.getActiveElement(t);
			n && this._onFocus(n), t.addEventListener("mousedown", this._onMouseDown, !0), e.addEventListener("keydown", this._onKeyDown, !0), e.addEventListener(so, this._onMoveFocus);
		}, this._onGroupperDispose = (e) => {
			delete this._grouppers[e.id];
		}, this._onFocus = (e) => {
			e && this._updateCurrent(e);
		}, this._onMouseDown = (e) => {
			let t = e.target;
			for (; t && !this._tabster.focusable.isFocusable(t);) t = this._tabster.getParent(t);
			t && this._updateCurrent(t);
		}, this._onKeyDown = (e) => {
			if (e.key !== as.Enter && e.key !== as.Escape || e.ctrlKey || e.altKey || e.shiftKey || e.metaKey) return;
			let t = this._tabster.focusedElement.getFocusedElement();
			t && this.handleKeyPress(t, e);
		}, this._onMoveFocus = (e) => {
			let t = e.composedPath()[0], n = e.detail?.action;
			t && n !== void 0 && !e.defaultPrevented && (n === eo.Enter ? this._enterGroupper(t) : this._escapeGroupper(t), e.stopImmediatePropagation());
		}, this._tabster = e, this._win = t, e.queueInit(this._init);
	}
	dispose() {
		let e = this._win();
		this._tabster.focusedElement.cancelAsyncFocus(Qa.EscapeGroupper), this._current = {}, this._updateTimer && (e.clearTimeout(this._updateTimer), delete this._updateTimer), this._tabster.focusedElement.unsubscribe(this._onFocus), e.document.removeEventListener("mousedown", this._onMouseDown, !0), e.removeEventListener("keydown", this._onKeyDown, !0), e.removeEventListener(so, this._onMoveFocus), Object.keys(this._grouppers).forEach((e) => {
			this._grouppers[e] && (this._grouppers[e].dispose(), delete this._grouppers[e]);
		});
	}
	createGroupper(e, t, n) {
		let r = this._tabster, i = new us(r, e, this._onGroupperDispose, t, n);
		this._grouppers[i.id] = i;
		let a = r.focusedElement.getFocusedElement();
		return a && H.nodeContains(e, a) && !this._updateTimer && (this._updateTimer = this._win().setTimeout(() => {
			delete this._updateTimer, a === r.focusedElement.getFocusedElement() && this._updateCurrent(a);
		}, 0)), i;
	}
	forgetCurrentGrouppers() {
		this._current = {};
	}
	_updateCurrent(e) {
		this._updateTimer && (this._win().clearTimeout(this._updateTimer), delete this._updateTimer);
		let t = this._tabster, n = {};
		for (let r = t.getParent(e); r; r = t.getParent(r)) {
			let i = no(t, r)?.groupper;
			if (i) {
				n[i.id] = !0, this._current[i.id] = i;
				let t = i.isActive() || e !== r && (!i.getProps().delegated || i.getFirst(!1) !== e);
				i.makeTabbable(t);
			}
		}
		for (let e of Object.keys(this._current)) {
			let t = this._current[e];
			t.id in n || (t.makeTabbable(!1), t.setFirst(void 0), delete this._current[e]);
		}
	}
	_enterGroupper(e, t) {
		let n = this._tabster, r = ns.getTabsterContext(n, e), i = r?.groupper || r?.modalizerInGroupper, a = i?.getElement();
		if (i && a && (e === a || i.getProps().delegated && e === i.getFirst(!1))) {
			let r = n.focusable.findNext({
				container: a,
				currentElement: e,
				useActiveModalizer: !0
			});
			if (r && (!t || t && a.dispatchEvent(new V({
				by: "groupper",
				owner: a,
				next: r,
				relatedEvent: t
			})))) return t && (t.preventDefault(), t.stopImmediatePropagation()), r.focus(), r;
		}
		return null;
	}
	_escapeGroupper(e, t, n) {
		let r = this._tabster, i = ns.getTabsterContext(r, e), a = i?.groupper || i?.modalizerInGroupper, o = a?.getElement();
		if (a && o && H.nodeContains(o, e)) {
			let i;
			if (e !== o || n) i = a.getFirst(!0);
			else {
				let e = H.getParentElement(o);
				a = (e ? ns.getTabsterContext(r, e) : void 0)?.groupper, i = a?.getFirst(!0);
			}
			if (i && (!t || t && o.dispatchEvent(new V({
				by: "groupper",
				owner: o,
				next: i,
				relatedEvent: t
			})))) return a && a.makeTabbable(!1), i.focus(), i;
		}
		return null;
	}
	moveFocus(e, t) {
		return t === eo.Enter ? this._enterGroupper(e) : this._escapeGroupper(e);
	}
	handleKeyPress(e, t, n) {
		let r = this._tabster, i = ns.getTabsterContext(r, e);
		if (i && (i?.groupper || i?.modalizerInGroupper)) {
			if (r.focusedElement.cancelAsyncFocus(Qa.EscapeGroupper), i.ignoreKeydown(t)) return;
			if (t.key === as.Enter) this._enterGroupper(e, t);
			else if (t.key === as.Escape) {
				let i = r.focusedElement.getFocusedElement();
				r.focusedElement.requestAsyncFocus(Qa.EscapeGroupper, () => {
					i !== r.focusedElement.getFocusedElement() && (n && !i || !n) || this._escapeGroupper(e, t, n);
				}, 0);
			}
		}
	}
}, fs = class extends rs {
	constructor(e) {
		super(), this._onChange = (e) => {
			this.setVal(e, void 0);
		}, this._keyborg = qa(e()), this._keyborg.subscribe(this._onChange);
	}
	dispose() {
		super.dispose(), this._keyborg && (this._keyborg.unsubscribe(this._onChange), Ja(this._keyborg), delete this._keyborg);
	}
	setNavigatingWithKeyboard(e) {
		var t;
		(t = this._keyborg) == null || t.setVal(e);
	}
	isNavigatingWithKeyboard() {
		return !!this._keyborg?.isNavigatingWithKeyboard();
	}
};
function ps(e, t, n, r) {
	if (typeof MutationObserver > "u") return () => {};
	let i = t.getWindow, a, o = (e) => {
		var r, i, a, o, c;
		let l = /* @__PURE__ */ new Set();
		for (let c of e) {
			let e = c.target, u = c.removedNodes, d = c.addedNodes;
			if (c.type === "attributes") c.attributeName === "data-tabster" && (l.has(e) || n(t, e));
			else {
				for (let n = 0; n < u.length; n++) {
					let a = u[n];
					l.add(a), s(a, !0), (i = (r = t._dummyObserver).domChanged) == null || i.call(r, e);
				}
				for (let n = 0; n < d.length; n++) s(d[n]), (o = (a = t._dummyObserver).domChanged) == null || o.call(a, e);
			}
		}
		l.clear(), (c = t.modalizer) == null || c.hiddenUpdate();
	};
	function s(t, n) {
		a ||= bo(i).elementByUId, c(t, n);
		let r = ko(e, t, (e) => c(e, n));
		if (r) for (; r.nextNode(););
	}
	function c(e, r) {
		if (!e.getAttribute) return NodeFilter.FILTER_SKIP;
		let o = e.__tabsterElementUID;
		return o && a && (r ? delete a[o] : a[o] ?? (a[o] = new To(i, e))), (no(t, e) || e.hasAttribute("data-tabster")) && n(t, e, r), NodeFilter.FILTER_SKIP;
	}
	let l = H.createMutationObserver(o);
	return r && s(i().document.body), l.observe(e, {
		childList: !0,
		subtree: !0,
		attributes: !0,
		attributeFilter: [Ya]
	}), () => {
		l.disconnect();
	};
}
var ms = class {
	constructor(e) {
		this._isUncontrolledCompletely = e;
	}
	isUncontrolledCompletely(e, t) {
		let n = this._isUncontrolledCompletely?.call(this, e, t);
		return n === void 0 ? t : n;
	}
}, hs = class e {
	constructor(e) {
		this._stack = [], this._getWindow = e;
	}
	push(t) {
		this._stack[this._stack.length - 1]?.get() !== t && (this._stack.length > e.DEPTH && this._stack.shift(), this._stack.push(new To(this._getWindow, t)));
	}
	pop(e = () => !0) {
		let t = this._getWindow().document;
		for (let n = this._stack.length - 1; n >= 0; n--) {
			let n = this._stack.pop()?.get();
			if (n && H.nodeContains(t.body, H.getParentElement(n)) && e(n)) return n;
		}
	}
};
hs.DEPTH = 10;
function gs(e, t) {
	if (!e || !t) return !1;
	let n = t;
	for (; n;) {
		if (n === e) return !0;
		n = typeof n.assignedElements != "function" && n.assignedSlot?.parentNode ? n.assignedSlot?.parentNode : n.nodeType === document.DOCUMENT_FRAGMENT_NODE ? n.host : n.parentNode;
	}
	return !1;
}
var _s = class e {
	static _overrideAttachShadow(t) {
		let n = t.Element.prototype.attachShadow;
		n.__origAttachShadow || (Element.prototype.attachShadow = function(t) {
			let r = n.call(this, t);
			for (let t of e._shadowObservers) t._addSubObserver(r);
			return r;
		}, Element.prototype.attachShadow.__origAttachShadow = n);
	}
	constructor(e) {
		this._isObserving = !1, this._callbackWrapper = (e, t) => {
			for (let t of e) if (t.type === "childList") {
				let e = t.removedNodes, n = t.addedNodes;
				for (let t = 0; t < e.length; t++) this._walkShadows(e[t], !0);
				for (let e = 0; e < n.length; e++) this._walkShadows(n[e]);
			}
			this._callback(e, t);
		}, this._callback = e, this._observer = new MutationObserver(this._callbackWrapper), this._subObservers = /* @__PURE__ */ new Map();
	}
	_addSubObserver(e) {
		if (!(!this._options || !this._callback || this._subObservers.has(e)) && this._options.subtree && gs(this._root, e)) {
			let t = new MutationObserver(this._callbackWrapper);
			this._subObservers.set(e, t), this._isObserving && t.observe(e, this._options), this._walkShadows(e);
		}
	}
	disconnect() {
		this._isObserving = !1, delete this._options, e._shadowObservers.delete(this);
		for (let e of this._subObservers.values()) e.disconnect();
		this._subObservers.clear(), this._observer.disconnect();
	}
	observe(t, n) {
		let r = t.nodeType === Node.DOCUMENT_NODE ? t : t.ownerDocument, i = r?.defaultView;
		!r || !i || (e._overrideAttachShadow(i), e._shadowObservers.add(this), this._root = t, this._options = n, this._isObserving = !0, this._observer.observe(t, n), this._walkShadows(t));
	}
	_walkShadows(e, t) {
		let n = e.nodeType === Node.DOCUMENT_NODE ? e : e.ownerDocument;
		if (n) {
			if (e === n) e = n.body;
			else {
				let t = e.shadowRoot;
				if (t) {
					this._addSubObserver(t);
					return;
				}
			}
			n.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, { acceptNode: (e) => {
				if (e.nodeType === Node.ELEMENT_NODE) if (t) {
					let t = this._subObservers.get(e);
					t && (t.disconnect(), this._subObservers.delete(e));
				} else {
					let t = e.shadowRoot;
					t && this._addSubObserver(t);
				}
				return NodeFilter.FILTER_SKIP;
			} }).nextNode();
		}
	}
	takeRecords() {
		let e = this._observer.takeRecords();
		for (let t of this._subObservers.values()) e.push(...t.takeRecords());
		return e;
	}
};
_s._shadowObservers = /* @__PURE__ */ new Set();
var vs = class {
	constructor(e) {
		this.keyboardNavigation = e.keyboardNavigation, this.focusedElement = e.focusedElement, this.focusable = e.focusable, this.root = e.root, this.uncontrolled = e.uncontrolled, this.core = e;
	}
}, ys = class {
	constructor(e, t) {
		this._forgetMemorizedElements = [], this._wrappers = /* @__PURE__ */ new Set(), this._initQueue = [], this._version = "8.7.0", this._noop = !1, this.getWindow = () => {
			if (!this._win) throw Error("Using disposed Tabster.");
			return this._win;
		}, this._storage = So(e), this._win = e;
		let n = this.getWindow;
		t?.DOMAPI && go({ ...t.DOMAPI }), this.keyboardNavigation = new fs(n), this.focusedElement = new cs(this, n), this.focusable = new is(this), this.root = new ns(this, t?.autoRoot), this.uncontrolled = new ms(t?.checkUncontrolledCompletely || t?.checkUncontrolledTrappingFocus), this.controlTab = t?.controlTab ?? !0, this.rootDummyInputs = !!t?.rootDummyInputs, this._dummyObserver = new Uo(n), this.getParent = t?.getParent ?? H.getParentNode, this.internal = {
			stopObserver: () => {
				this._unobserve && (this._unobserve(), delete this._unobserve);
			},
			resumeObserver: (e) => {
				if (!this._unobserve) {
					let t = n().document;
					this._unobserve = ps(t, this, ro, e);
				}
			}
		}, Do(n), this.queueInit(() => {
			this.internal.resumeObserver(!0);
		});
	}
	_mergeProps(e) {
		e && (this.getParent = e.getParent ?? this.getParent);
	}
	createTabster(e, t) {
		let n = new vs(this);
		return e || this._wrappers.add(n), this._mergeProps(t), n;
	}
	disposeTabster(e, t) {
		t ? this._wrappers.clear() : this._wrappers.delete(e), this._wrappers.size === 0 && this.dispose();
	}
	dispose() {
		var e, t, n, r, i, a, o, s;
		this.internal.stopObserver();
		let c = this._win;
		c?.clearTimeout(this._initTimer), delete this._initTimer, this._initQueue = [], this._forgetMemorizedElements = [], c && this._forgetMemorizedTimer && (c.clearTimeout(this._forgetMemorizedTimer), delete this._forgetMemorizedTimer), (e = this.outline) == null || e.dispose(), (t = this.crossOrigin) == null || t.dispose(), (n = this.deloser) == null || n.dispose(), (r = this.groupper) == null || r.dispose(), (i = this.mover) == null || i.dispose(), (a = this.modalizer) == null || a.dispose(), (o = this.observedElement) == null || o.dispose(), (s = this.restorer) == null || s.dispose(), this.keyboardNavigation.dispose(), this.focusable.dispose(), this.focusedElement.dispose(), this.root.dispose(), this._dummyObserver.dispose(), Oo(this.getWindow), Po(this.getWindow), this._storage = /* @__PURE__ */ new WeakMap(), this._wrappers.clear(), c && (xo(c), delete c.__tabsterInstance, delete this._win);
	}
	storageEntry(e, t) {
		let n = this._storage, r = n.get(e);
		return r ? t === !1 && Object.keys(r).length === 0 && n.delete(e) : t === !0 && (r = {}, n.set(e, r)), r;
	}
	forceCleanup() {
		this._win && (this._forgetMemorizedElements.push(this._win.document.body), !this._forgetMemorizedTimer && (this._forgetMemorizedTimer = this._win.setTimeout(() => {
			delete this._forgetMemorizedTimer;
			for (let e = this._forgetMemorizedElements.shift(); e; e = this._forgetMemorizedElements.shift()) Po(this.getWindow, e), cs.forgetMemorized(this.focusedElement, e);
		}, 0), Eo(this.getWindow, !0)));
	}
	queueInit(e) {
		this._win && (this._initQueue.push(e), this._initTimer ||= this._win?.setTimeout(() => {
			delete this._initTimer, this.drainInitQueue();
		}, 0));
	}
	drainInitQueue() {
		if (!this._win) return;
		let e = this._initQueue;
		this._initQueue = [], e.forEach((e) => e());
	}
};
function bs(e, t) {
	let n = Cs(e);
	return n ? n.createTabster(!1, t) : (n = new ys(e, t), e.__tabsterInstance = n, n.createTabster());
}
function xs(e) {
	let t = e.core;
	return t.groupper ||= new ds(t, t.getWindow), t.groupper;
}
function Ss(e, t) {
	e.core.disposeTabster(e, t);
}
function Cs(e) {
	return e.__tabsterInstance;
}
//#endregion
//#region node_modules/@fluentui/react-tabster/lib/hooks/useTabster.js
var ws = (e) => e;
function Ts(e) {
	let t = e?.defaultView || void 0, n = t?.__tabsterShadowDOMAPI;
	if (t) return bs(t, {
		autoRoot: {},
		controlTab: !1,
		getParent: ya,
		checkUncontrolledCompletely: (e) => e.firstElementChild?.hasAttribute("data-is-focus-trap-zone-bumper") === !0 || void 0,
		DOMAPI: n
	});
}
function Es(e = ws) {
	let { targetDocument: t } = F(), n = j.useRef(null);
	return ea(() => {
		let r = Ts(t);
		if (r) return n.current = e(r), () => {
			Ss(r), n.current = null;
		};
	}, [t, e]), n;
}
//#endregion
//#region node_modules/@fluentui/react-tabster/lib/hooks/useTabsterAttributes.js
var Ds = (e) => {
	Es();
	let t = Zo(e, !0);
	return j.useMemo(() => ({ [Ya]: t }), [t]);
}, Os = (e) => (Es(xs), Ds({
	groupper: { tabbability: ks(e?.tabBehavior) },
	focusable: { ignoreKeydown: e?.ignoreDefaultKeydown }
})), ks = (e) => {
	switch (e) {
		case "unlimited": return $a.Unlimited;
		case "limited": return $a.Limited;
		case "limited-trap-focus": return $a.LimitedTrapFocus;
		default: return;
	}
}, As = () => {
	let e = Es(), { targetDocument: t } = F();
	return {
		findAllFocusable: j.useCallback((t, n) => t && e.current?.focusable.findAll({
			container: t,
			acceptCondition: n
		}) || [], [e]),
		findFirstFocusable: j.useCallback((t) => t && e.current?.focusable.findFirst({ container: t }), [e]),
		findLastFocusable: j.useCallback((t) => t && e.current?.focusable.findLast({ container: t }), [e]),
		findNextFocusable: j.useCallback((n, r = {}) => {
			if (!e.current || !t || !n) return null;
			let { container: i = t.body } = r;
			return e.current.focusable.findNext({
				currentElement: n,
				container: i
			});
		}, [e, t]),
		findPrevFocusable: j.useCallback((n, r = {}) => {
			if (!e.current || !t || !n) return null;
			let { container: i = t.body } = r;
			return e.current.focusable.findPrev({
				currentElement: n,
				container: i
			});
		}, [e, t])
	};
}, js = "data-fui-focus-visible", Ms = "data-fui-focus-within";
//#endregion
//#region node_modules/@fluentui/react-tabster/lib/focus/focusVisiblePolyfill.js
function Ns(e, t) {
	if (Ps(e)) return () => void 0;
	let n = { current: void 0 }, r = qa(t);
	function i(e) {
		r.isNavigatingWithKeyboard() && ga(e) && (n.current = e, e.setAttribute(js, ""));
	}
	function a() {
		n.current &&= (n.current.removeAttribute(js), void 0);
	}
	r.subscribe((e) => {
		e ? i(t.document.activeElement) : a();
	});
	let o = (e) => {
		a();
		let t = e.composedPath()[0];
		i(t);
	}, s = (t) => {
		(!t.relatedTarget || ga(t.relatedTarget) && !e.contains(t.relatedTarget)) && a();
	};
	return e.addEventListener(Ia, o), e.addEventListener("focusout", s), e.focusVisible = !0, e.contains(t.document.activeElement) && i(t.document.activeElement), () => {
		a(), e.removeEventListener(Ia, o), e.removeEventListener("focusout", s), e.focusVisible = void 0, Ja(r);
	};
}
function Ps(e) {
	return e ? e.focusVisible ? !0 : Ps(e?.parentElement) : !1;
}
//#endregion
//#region node_modules/@fluentui/react-tabster/lib/hooks/useFocusVisible.js
function Fs(e = {}) {
	let t = F(), n = j.useRef(null), r = e.targetDocument ?? t.targetDocument;
	return j.useEffect(() => {
		if (r?.defaultView && n.current) return Ns(n.current, r.defaultView);
	}, [n, r]), n;
}
//#endregion
//#region node_modules/@fluentui/react-tabster/lib/focus/focusWithinPolyfill.js
function Is(e, t) {
	let n = qa(t);
	n.subscribe((t) => {
		t || Rs(e);
	});
	let r = (t) => {
		n.isNavigatingWithKeyboard() && zs(t.target) && Ls(e);
	}, i = (t) => {
		(!t.relatedTarget || zs(t.relatedTarget) && !e.contains(t.relatedTarget)) && Rs(e);
	};
	return e.addEventListener(Ia, r), e.addEventListener("focusout", i), () => {
		e.removeEventListener(Ia, r), e.removeEventListener("focusout", i), Ja(n);
	};
}
function Ls(e) {
	e.setAttribute(Ms, "");
}
function Rs(e) {
	e.removeAttribute(Ms);
}
function zs(e) {
	return e ? !!(e && typeof e == "object" && "classList" in e && "contains" in e) : !1;
}
//#endregion
//#region node_modules/@fluentui/react-tabster/lib/hooks/useFocusWithin.js
function Bs() {
	let { targetDocument: e } = F(), t = j.useRef(null);
	return j.useEffect(() => {
		if (e?.defaultView && t.current) return Is(t.current, e.defaultView);
	}, [t, e]), t;
}
//#endregion
//#region node_modules/@fluentui/react-tabster/lib/hooks/useKeyborgRef.js
function Vs() {
	let { targetDocument: e } = F(), t = j.useRef(null);
	return j.useEffect(() => {
		let n = e?.defaultView;
		if (n) {
			let e = qa(n);
			return t.current = e, () => {
				Ja(e), t.current = null;
			};
		}
	}, [e]), t;
}
//#endregion
//#region node_modules/@fluentui/react-tabster/lib/hooks/useOnKeyboardNavigationChange.js
function Hs(e) {
	let t = Vs(), n = ta(e);
	j.useEffect(() => {
		let e = t.current;
		if (e) {
			let t = (e) => {
				n(e);
			};
			return e.subscribe(t), t(e.isNavigatingWithKeyboard()), () => {
				e.unsubscribe(t);
			};
		}
	}, [t, n]);
}
//#endregion
//#region node_modules/@fluentui/react-tabster/lib/hooks/useSetKeyboardNavigation.js
function Us() {
	let e = Vs();
	return j.useCallback((t) => {
		var n;
		(n = e.current) == null || n.setVal(t);
	}, [e]);
}
//#endregion
//#region node_modules/@fluentui/tokens/lib/global/colors.js
var U = {
	2: "#050505",
	4: "#0a0a0a",
	6: "#0f0f0f",
	8: "#141414",
	10: "#1a1a1a",
	12: "#1f1f1f",
	14: "#242424",
	16: "#292929",
	18: "#2e2e2e",
	20: "#333333",
	22: "#383838",
	24: "#3d3d3d",
	26: "#424242",
	28: "#474747",
	30: "#4d4d4d",
	32: "#525252",
	34: "#575757",
	36: "#5c5c5c",
	38: "#616161",
	40: "#666666",
	42: "#6b6b6b",
	44: "#707070",
	46: "#757575",
	48: "#7a7a7a",
	50: "#808080",
	52: "#858585",
	54: "#8a8a8a",
	56: "#8f8f8f",
	58: "#949494",
	60: "#999999",
	62: "#9e9e9e",
	64: "#a3a3a3",
	66: "#a8a8a8",
	68: "#adadad",
	70: "#b3b3b3",
	72: "#b8b8b8",
	74: "#bdbdbd",
	76: "#c2c2c2",
	78: "#c7c7c7",
	80: "#cccccc",
	82: "#d1d1d1",
	84: "#d6d6d6",
	86: "#dbdbdb",
	88: "#e0e0e0",
	90: "#e6e6e6",
	92: "#ebebeb",
	94: "#f0f0f0",
	96: "#f5f5f5",
	98: "#fafafa",
	99: "#fcfcfc"
}, Ws = {
	5: "rgba(255, 255, 255, 0.05)",
	10: "rgba(255, 255, 255, 0.1)",
	20: "rgba(255, 255, 255, 0.2)",
	30: "rgba(255, 255, 255, 0.3)",
	40: "rgba(255, 255, 255, 0.4)",
	50: "rgba(255, 255, 255, 0.5)",
	60: "rgba(255, 255, 255, 0.6)",
	70: "rgba(255, 255, 255, 0.7)",
	80: "rgba(255, 255, 255, 0.8)",
	90: "rgba(255, 255, 255, 0.9)"
}, Gs = {
	5: "rgba(0, 0, 0, 0.05)",
	10: "rgba(0, 0, 0, 0.1)",
	20: "rgba(0, 0, 0, 0.2)",
	30: "rgba(0, 0, 0, 0.3)",
	40: "rgba(0, 0, 0, 0.4)",
	50: "rgba(0, 0, 0, 0.5)",
	60: "rgba(0, 0, 0, 0.6)",
	70: "rgba(0, 0, 0, 0.7)",
	80: "rgba(0, 0, 0, 0.8)",
	90: "rgba(0, 0, 0, 0.9)"
}, W = "#ffffff", Ks = "#000000", qs = {
	shade50: "#130204",
	shade40: "#230308",
	shade30: "#420610",
	shade20: "#590815",
	shade10: "#690a19",
	primary: "#750b1c",
	tint10: "#861b2c",
	tint20: "#962f3f",
	tint30: "#ac4f5e",
	tint40: "#d69ca5",
	tint50: "#e9c7cd",
	tint60: "#f9f0f2"
}, Js = {
	shade50: "#200205",
	shade40: "#3b0509",
	shade30: "#6e0811",
	shade20: "#960b18",
	shade10: "#b10e1c",
	primary: "#c50f1f",
	tint10: "#cc2635",
	tint20: "#d33f4c",
	tint30: "#dc626d",
	tint40: "#eeacb2",
	tint50: "#f6d1d5",
	tint60: "#fdf3f4"
}, Ys = {
	shade50: "#210809",
	shade40: "#3f1011",
	shade30: "#751d1f",
	shade20: "#9f282b",
	shade10: "#bc2f32",
	primary: "#d13438",
	tint10: "#d7494c",
	tint20: "#dc5e62",
	tint30: "#e37d80",
	tint40: "#f1bbbc",
	tint50: "#f8dadb",
	tint60: "#fdf6f6"
}, Xs = {
	shade50: "#230900",
	shade40: "#411200",
	shade30: "#7a2101",
	shade20: "#a62d01",
	shade10: "#c43501",
	primary: "#da3b01",
	tint10: "#de501c",
	tint20: "#e36537",
	tint30: "#e9835e",
	tint40: "#f4bfab",
	tint50: "#f9dcd1",
	tint60: "#fdf6f3"
}, Zs = {
	shade50: "#200d03",
	shade40: "#3d1805",
	shade30: "#712d09",
	shade20: "#9a3d0c",
	shade10: "#b6480e",
	primary: "#ca5010",
	tint10: "#d06228",
	tint20: "#d77440",
	tint30: "#df8e64",
	tint40: "#efc4ad",
	tint50: "#f7dfd2",
	tint60: "#fdf7f4"
}, Qs = {
	shade50: "#271002",
	shade40: "#4a1e04",
	shade30: "#8a3707",
	shade20: "#bc4b09",
	shade10: "#de590b",
	primary: "#f7630c",
	tint10: "#f87528",
	tint20: "#f98845",
	tint30: "#faa06b",
	tint40: "#fdcfb4",
	tint50: "#fee5d7",
	tint60: "#fff9f5"
}, $s = {
	shade50: "#291600",
	shade40: "#4d2a00",
	shade30: "#8f4e00",
	shade20: "#c26a00",
	shade10: "#e67e00",
	primary: "#ff8c00",
	tint10: "#ff9a1f",
	tint20: "#ffa83d",
	tint30: "#ffba66",
	tint40: "#ffddb3",
	tint50: "#ffedd6",
	tint60: "#fffaf5"
}, ec = {
	shade50: "#251a00",
	shade40: "#463100",
	shade30: "#835b00",
	shade20: "#b27c00",
	shade10: "#d39300",
	primary: "#eaa300",
	tint10: "#edad1c",
	tint20: "#efb839",
	tint30: "#f2c661",
	tint40: "#f9e2ae",
	tint50: "#fcefd3",
	tint60: "#fefbf4"
}, tc = {
	shade50: "#282400",
	shade40: "#4c4400",
	shade30: "#817400",
	shade20: "#c0ad00",
	shade10: "#e4cc00",
	primary: "#fde300",
	tint10: "#fde61e",
	tint20: "#fdea3d",
	tint30: "#feee66",
	tint40: "#fef7b2",
	tint50: "#fffad6",
	tint60: "#fffef5"
}, nc = {
	shade50: "#1f1900",
	shade40: "#3a2f00",
	shade30: "#6c5700",
	shade20: "#937700",
	shade10: "#ae8c00",
	primary: "#c19c00",
	tint10: "#c8a718",
	tint20: "#d0b232",
	tint30: "#dac157",
	tint40: "#ecdfa5",
	tint50: "#f5eece",
	tint60: "#fdfbf2"
}, rc = {
	shade50: "#181202",
	shade40: "#2e2103",
	shade30: "#553e06",
	shade20: "#745408",
	shade10: "#89640a",
	primary: "#986f0b",
	tint10: "#a47d1e",
	tint20: "#b18c34",
	tint30: "#c1a256",
	tint40: "#e0cea2",
	tint50: "#efe4cb",
	tint60: "#fbf8f2"
}, ic = {
	shade50: "#170e07",
	shade40: "#2b1a0e",
	shade30: "#50301a",
	shade20: "#6c4123",
	shade10: "#804d29",
	primary: "#8e562e",
	tint10: "#9c663f",
	tint20: "#a97652",
	tint30: "#bb8f6f",
	tint40: "#ddc3b0",
	tint50: "#edded3",
	tint60: "#faf7f4"
}, ac = {
	shade50: "#0c1501",
	shade40: "#162702",
	shade30: "#294903",
	shade20: "#376304",
	shade10: "#427505",
	primary: "#498205",
	tint10: "#599116",
	tint20: "#6ba02b",
	tint30: "#85b44c",
	tint40: "#bdd99b",
	tint50: "#dbebc7",
	tint60: "#f6faf0"
}, oc = {
	shade50: "#002111",
	shade40: "#003d20",
	shade30: "#00723b",
	shade20: "#009b51",
	shade10: "#00b85f",
	primary: "#00cc6a",
	tint10: "#19d279",
	tint20: "#34d889",
	tint30: "#5ae0a0",
	tint40: "#a8f0cd",
	tint50: "#cff7e4",
	tint60: "#f3fdf8"
}, sc = {
	shade50: "#031a02",
	shade40: "#063004",
	shade30: "#0b5a08",
	shade20: "#0e7a0b",
	shade10: "#11910d",
	primary: "#13a10e",
	tint10: "#27ac22",
	tint20: "#3db838",
	tint30: "#5ec75a",
	tint40: "#a7e3a5",
	tint50: "#cef0cd",
	tint60: "#f2fbf2"
}, cc = {
	shade50: "#031403",
	shade40: "#052505",
	shade30: "#094509",
	shade20: "#0c5e0c",
	shade10: "#0e700e",
	primary: "#107c10",
	tint10: "#218c21",
	tint20: "#359b35",
	tint30: "#54b054",
	tint40: "#9fd89f",
	tint50: "#c9eac9",
	tint60: "#f1faf1"
}, lc = {
	shade50: "#021102",
	shade40: "#032003",
	shade30: "#063b06",
	shade20: "#085108",
	shade10: "#0a5f0a",
	primary: "#0b6a0b",
	tint10: "#1a7c1a",
	tint20: "#2d8e2d",
	tint30: "#4da64d",
	tint40: "#9ad29a",
	tint50: "#c6e7c6",
	tint60: "#f0f9f0"
}, uc = {
	shade50: "#001d1f",
	shade40: "#00373a",
	shade30: "#00666d",
	shade20: "#008b94",
	shade10: "#00a5af",
	primary: "#00b7c3",
	tint10: "#18bfca",
	tint20: "#32c8d1",
	tint30: "#58d3db",
	tint40: "#a6e9ed",
	tint50: "#cef3f5",
	tint60: "#f2fcfd"
}, dc = {
	shade50: "#001516",
	shade40: "#012728",
	shade30: "#02494c",
	shade20: "#026467",
	shade10: "#037679",
	primary: "#038387",
	tint10: "#159195",
	tint20: "#2aa0a4",
	tint30: "#4cb4b7",
	tint40: "#9bd9db",
	tint50: "#c7ebec",
	tint60: "#f0fafa"
}, fc = {
	shade50: "#000f12",
	shade40: "#001b22",
	shade30: "#00333f",
	shade20: "#004555",
	shade10: "#005265",
	primary: "#005b70",
	tint10: "#0f6c81",
	tint20: "#237d92",
	tint30: "#4496a9",
	tint40: "#94c8d4",
	tint50: "#c3e1e8",
	tint60: "#eff7f9"
}, pc = {
	shade50: "#001322",
	shade40: "#002440",
	shade30: "#004377",
	shade20: "#005ba1",
	shade10: "#006cbf",
	primary: "#0078d4",
	tint10: "#1a86d9",
	tint20: "#3595de",
	tint30: "#5caae5",
	tint40: "#a9d3f2",
	tint50: "#d0e7f8",
	tint60: "#f3f9fd"
}, mc = {
	shade50: "#000c16",
	shade40: "#00172a",
	shade30: "#002c4e",
	shade20: "#003b6a",
	shade10: "#00467e",
	primary: "#004e8c",
	tint10: "#125e9a",
	tint20: "#286fa8",
	tint30: "#4a89ba",
	tint40: "#9abfdc",
	tint50: "#c7dced",
	tint60: "#f0f6fa"
}, hc = {
	shade50: "#0d1126",
	shade40: "#182047",
	shade30: "#2c3c85",
	shade20: "#3c51b4",
	shade10: "#4760d5",
	primary: "#4f6bed",
	tint10: "#637cef",
	tint20: "#778df1",
	tint30: "#93a4f4",
	tint40: "#c8d1fa",
	tint50: "#e1e6fc",
	tint60: "#f7f9fe"
}, gc = {
	shade50: "#00061d",
	shade40: "#000c36",
	shade30: "#001665",
	shade20: "#001e89",
	shade10: "#0023a2",
	primary: "#0027b4",
	tint10: "#173bbd",
	tint20: "#3050c6",
	tint30: "#546fd2",
	tint40: "#a3b2e8",
	tint50: "#ccd5f3",
	tint60: "#f2f4fc"
}, _c = {
	shade50: "#120f25",
	shade40: "#221d46",
	shade30: "#3f3682",
	shade20: "#5649b0",
	shade10: "#6656d1",
	primary: "#7160e8",
	tint10: "#8172eb",
	tint20: "#9184ee",
	tint30: "#a79cf1",
	tint40: "#d2ccf8",
	tint50: "#e7e4fb",
	tint60: "#f9f8fe"
}, vc = {
	shade50: "#0f0717",
	shade40: "#1c0e2b",
	shade30: "#341a51",
	shade20: "#46236e",
	shade10: "#532982",
	primary: "#5c2e91",
	tint10: "#6b3f9e",
	tint20: "#7c52ab",
	tint30: "#9470bd",
	tint40: "#c6b1de",
	tint50: "#e0d3ed",
	tint60: "#f7f4fb"
}, yc = {
	shade50: "#160418",
	shade40: "#29072e",
	shade30: "#4c0d55",
	shade20: "#671174",
	shade10: "#7a1589",
	primary: "#881798",
	tint10: "#952aa4",
	tint20: "#a33fb1",
	tint30: "#b55fc1",
	tint40: "#d9a7e0",
	tint50: "#eaceef",
	tint60: "#faf2fb"
}, bc = {
	shade50: "#1f091d",
	shade40: "#3a1136",
	shade30: "#6d2064",
	shade20: "#932b88",
	shade10: "#af33a1",
	primary: "#c239b3",
	tint10: "#c94cbc",
	tint20: "#d161c4",
	tint30: "#da7ed0",
	tint40: "#edbbe7",
	tint50: "#f5daf2",
	tint60: "#fdf5fc"
}, xc = {
	shade50: "#1c0b1f",
	shade40: "#35153a",
	shade30: "#63276d",
	shade20: "#863593",
	shade10: "#9f3faf",
	primary: "#b146c2",
	tint10: "#ba58c9",
	tint20: "#c36bd1",
	tint30: "#cf87da",
	tint40: "#e6bfed",
	tint50: "#f2dcf5",
	tint60: "#fcf6fd"
}, Sc = {
	shade50: "#24091b",
	shade40: "#441232",
	shade30: "#80215d",
	shade20: "#ad2d7e",
	shade10: "#cd3595",
	primary: "#e43ba6",
	tint10: "#e750b0",
	tint20: "#ea66ba",
	tint30: "#ef85c8",
	tint40: "#f7c0e3",
	tint50: "#fbddf0",
	tint60: "#fef6fb"
}, Cc = {
	shade50: "#1f0013",
	shade40: "#390024",
	shade30: "#6b0043",
	shade20: "#91005a",
	shade10: "#ac006b",
	primary: "#bf0077",
	tint10: "#c71885",
	tint20: "#ce3293",
	tint30: "#d957a8",
	tint40: "#eca5d1",
	tint50: "#f5cee6",
	tint60: "#fcf2f9"
}, wc = {
	shade50: "#13000c",
	shade40: "#240017",
	shade30: "#43002b",
	shade20: "#5a003b",
	shade10: "#6b0045",
	primary: "#77004d",
	tint10: "#87105d",
	tint20: "#98246f",
	tint30: "#ad4589",
	tint40: "#d696c0",
	tint50: "#e9c4dc",
	tint60: "#faf0f6"
}, Tc = {
	shade50: "#141313",
	shade40: "#252323",
	shade30: "#444241",
	shade20: "#5d5958",
	shade10: "#6e6968",
	primary: "#7a7574",
	tint10: "#8a8584",
	tint20: "#9a9594",
	tint30: "#afabaa",
	tint40: "#d7d4d4",
	tint50: "#eae8e8",
	tint60: "#faf9f9"
}, Ec = {
	shade50: "#0f0e0e",
	shade40: "#1c1b1a",
	shade30: "#343231",
	shade20: "#474443",
	shade10: "#54514f",
	primary: "#5d5a58",
	tint10: "#706d6b",
	tint20: "#84817e",
	tint30: "#9e9b99",
	tint40: "#cecccb",
	tint50: "#e5e4e3",
	tint60: "#f8f8f8"
}, Dc = {
	shade50: "#111314",
	shade40: "#1f2426",
	shade30: "#3b4447",
	shade20: "#505c60",
	shade10: "#5f6d71",
	primary: "#69797e",
	tint10: "#79898d",
	tint20: "#89989d",
	tint30: "#a0adb2",
	tint40: "#cdd6d8",
	tint50: "#e4e9ea",
	tint60: "#f8f9fa"
}, Oc = {
	shade50: "#090a0b",
	shade40: "#111315",
	shade30: "#202427",
	shade20: "#2b3135",
	shade10: "#333a3f",
	primary: "#394146",
	tint10: "#4d565c",
	tint20: "#626c72",
	tint30: "#808a90",
	tint40: "#bcc3c7",
	tint50: "#dbdfe1",
	tint60: "#f6f7f8"
}, kc = {
	red: Ys,
	green: cc,
	darkOrange: Xs,
	yellow: tc,
	berry: bc,
	lightGreen: sc,
	marigold: ec
}, Ac = {
	darkRed: qs,
	cranberry: Js,
	pumpkin: Zs,
	peach: $s,
	gold: nc,
	brass: rc,
	brown: ic,
	forest: ac,
	seafoam: oc,
	darkGreen: lc,
	lightTeal: uc,
	teal: dc,
	steel: fc,
	blue: pc,
	royalBlue: mc,
	cornflower: hc,
	navy: gc,
	lavender: _c,
	purple: vc,
	grape: yc,
	lilac: xc,
	pink: Sc,
	magenta: Cc,
	plum: wc,
	beige: Tc,
	mink: Ec,
	platinum: Dc,
	anchor: Oc
}, jc = {
	cranberry: Js,
	green: cc,
	orange: Qs
}, Mc = [
	"red",
	"green",
	"darkOrange",
	"yellow",
	"berry",
	"lightGreen",
	"marigold"
], Nc = /* @__PURE__ */ "darkRed.cranberry.pumpkin.peach.gold.brass.brown.forest.seafoam.darkGreen.lightTeal.teal.steel.blue.royalBlue.cornflower.navy.lavender.purple.grape.lilac.pink.magenta.plum.beige.mink.platinum.anchor".split("."), Pc = {
	success: "green",
	warning: "orange",
	danger: "cranberry"
}, Fc = Mc.reduce((e, t) => {
	let n = t.slice(0, 1).toUpperCase() + t.slice(1), r = {
		[`colorPalette${n}Background1`]: kc[t].tint60,
		[`colorPalette${n}Background2`]: kc[t].tint40,
		[`colorPalette${n}Background3`]: kc[t].primary,
		[`colorPalette${n}Foreground1`]: kc[t].shade10,
		[`colorPalette${n}Foreground2`]: kc[t].shade30,
		[`colorPalette${n}Foreground3`]: kc[t].primary,
		[`colorPalette${n}BorderActive`]: kc[t].primary,
		[`colorPalette${n}Border1`]: kc[t].tint40,
		[`colorPalette${n}Border2`]: kc[t].primary
	};
	return Object.assign(e, r);
}, {});
Fc.colorPaletteYellowForeground1 = kc.yellow.shade30, Fc.colorPaletteRedForegroundInverted = kc.red.tint20, Fc.colorPaletteGreenForegroundInverted = kc.green.tint20, Fc.colorPaletteYellowForegroundInverted = kc.yellow.tint40;
var Ic = Nc.reduce((e, t) => {
	let n = t.slice(0, 1).toUpperCase() + t.slice(1), r = {
		[`colorPalette${n}Background2`]: Ac[t].tint40,
		[`colorPalette${n}Foreground2`]: Ac[t].shade30,
		[`colorPalette${n}BorderActive`]: Ac[t].primary
	};
	return Object.assign(e, r);
}, {}), Lc = {
	...Fc,
	...Ic
}, Rc = Object.entries(Pc).reduce((e, [t, n]) => {
	let r = t.slice(0, 1).toUpperCase() + t.slice(1), i = {
		[`colorStatus${r}Background1`]: jc[n].tint60,
		[`colorStatus${r}Background2`]: jc[n].tint40,
		[`colorStatus${r}Background3`]: jc[n].primary,
		[`colorStatus${r}Foreground1`]: jc[n].shade10,
		[`colorStatus${r}Foreground2`]: jc[n].shade30,
		[`colorStatus${r}Foreground3`]: jc[n].primary,
		[`colorStatus${r}ForegroundInverted`]: jc[n].tint30,
		[`colorStatus${r}BorderActive`]: jc[n].primary,
		[`colorStatus${r}Border1`]: jc[n].tint40,
		[`colorStatus${r}Border2`]: jc[n].primary
	};
	return Object.assign(e, i);
}, {});
Rc.colorStatusDangerBackground3Hover = jc[Pc.danger].shade10, Rc.colorStatusDangerBackground3Pressed = jc[Pc.danger].shade20, Rc.colorStatusWarningForeground1 = jc[Pc.warning].shade20, Rc.colorStatusWarningForeground3 = jc[Pc.warning].shade20, Rc.colorStatusWarningBorder2 = jc[Pc.warning].shade20;
//#endregion
//#region node_modules/@fluentui/tokens/lib/alias/lightColor.js
var zc = (e) => ({
	colorNeutralForeground1: U[14],
	colorNeutralForeground1Hover: U[14],
	colorNeutralForeground1Pressed: U[14],
	colorNeutralForeground1Selected: U[14],
	colorNeutralForeground2: U[26],
	colorNeutralForeground2Hover: U[14],
	colorNeutralForeground2Pressed: U[14],
	colorNeutralForeground2Selected: U[14],
	colorNeutralForeground2BrandHover: e[80],
	colorNeutralForeground2BrandPressed: e[70],
	colorNeutralForeground2BrandSelected: e[80],
	colorNeutralForeground3: U[38],
	colorNeutralForeground3Hover: U[26],
	colorNeutralForeground3Pressed: U[26],
	colorNeutralForeground3Selected: U[26],
	colorNeutralForeground3BrandHover: e[80],
	colorNeutralForeground3BrandPressed: e[70],
	colorNeutralForeground3BrandSelected: e[80],
	colorNeutralForeground4: U[44],
	colorNeutralForeground5: U[38],
	colorNeutralForeground5Hover: U[14],
	colorNeutralForeground5Pressed: U[14],
	colorNeutralForeground5Selected: U[14],
	colorNeutralForegroundDisabled: U[74],
	colorNeutralForegroundInvertedDisabled: Ws[40],
	colorBrandForegroundLink: e[70],
	colorBrandForegroundLinkHover: e[60],
	colorBrandForegroundLinkPressed: e[40],
	colorBrandForegroundLinkSelected: e[70],
	colorNeutralForeground2Link: U[26],
	colorNeutralForeground2LinkHover: U[14],
	colorNeutralForeground2LinkPressed: U[14],
	colorNeutralForeground2LinkSelected: U[14],
	colorCompoundBrandForeground1: e[80],
	colorCompoundBrandForeground1Hover: e[70],
	colorCompoundBrandForeground1Pressed: e[60],
	colorBrandForeground1: e[80],
	colorBrandForeground2: e[70],
	colorBrandForeground2Hover: e[60],
	colorBrandForeground2Pressed: e[30],
	colorNeutralForeground1Static: U[14],
	colorNeutralForegroundStaticInverted: W,
	colorNeutralForegroundInverted: W,
	colorNeutralForegroundInvertedHover: W,
	colorNeutralForegroundInvertedPressed: W,
	colorNeutralForegroundInvertedSelected: W,
	colorNeutralForegroundInverted2: W,
	colorNeutralForegroundOnBrand: W,
	colorNeutralForegroundInvertedLink: W,
	colorNeutralForegroundInvertedLinkHover: W,
	colorNeutralForegroundInvertedLinkPressed: W,
	colorNeutralForegroundInvertedLinkSelected: W,
	colorBrandForegroundInverted: e[100],
	colorBrandForegroundInvertedHover: e[110],
	colorBrandForegroundInvertedPressed: e[100],
	colorBrandForegroundOnLight: e[80],
	colorBrandForegroundOnLightHover: e[70],
	colorBrandForegroundOnLightPressed: e[50],
	colorBrandForegroundOnLightSelected: e[60],
	colorNeutralBackground1: W,
	colorNeutralBackground1Hover: U[96],
	colorNeutralBackground1Pressed: U[88],
	colorNeutralBackground1Selected: U[92],
	colorNeutralBackground2: U[98],
	colorNeutralBackground2Hover: U[94],
	colorNeutralBackground2Pressed: U[86],
	colorNeutralBackground2Selected: U[90],
	colorNeutralBackground3: U[96],
	colorNeutralBackground3Hover: U[92],
	colorNeutralBackground3Pressed: U[84],
	colorNeutralBackground3Selected: U[88],
	colorNeutralBackground4: U[94],
	colorNeutralBackground4Hover: U[98],
	colorNeutralBackground4Pressed: U[96],
	colorNeutralBackground4Selected: W,
	colorNeutralBackground5: U[92],
	colorNeutralBackground5Hover: U[96],
	colorNeutralBackground5Pressed: U[94],
	colorNeutralBackground5Selected: U[98],
	colorNeutralBackground6: U[90],
	colorNeutralBackground7: "#00000000",
	colorNeutralBackground7Hover: U[92],
	colorNeutralBackground7Pressed: U[84],
	colorNeutralBackground7Selected: "#00000000",
	colorNeutralBackground8: U[99],
	colorNeutralBackgroundInverted: U[16],
	colorNeutralBackgroundInvertedHover: U[24],
	colorNeutralBackgroundInvertedPressed: U[12],
	colorNeutralBackgroundInvertedSelected: U[22],
	colorNeutralBackgroundStatic: U[20],
	colorNeutralBackgroundAlpha: Ws[50],
	colorNeutralBackgroundAlpha2: Ws[80],
	colorSubtleBackground: "transparent",
	colorSubtleBackgroundHover: U[96],
	colorSubtleBackgroundPressed: U[88],
	colorSubtleBackgroundSelected: U[92],
	colorSubtleBackgroundLightAlphaHover: Ws[70],
	colorSubtleBackgroundLightAlphaPressed: Ws[50],
	colorSubtleBackgroundLightAlphaSelected: "transparent",
	colorSubtleBackgroundInverted: "transparent",
	colorSubtleBackgroundInvertedHover: Gs[10],
	colorSubtleBackgroundInvertedPressed: Gs[30],
	colorSubtleBackgroundInvertedSelected: Gs[20],
	colorTransparentBackground: "transparent",
	colorTransparentBackgroundHover: "transparent",
	colorTransparentBackgroundPressed: "transparent",
	colorTransparentBackgroundSelected: "transparent",
	colorNeutralBackgroundDisabled: U[94],
	colorNeutralBackgroundDisabled2: W,
	colorNeutralBackgroundInvertedDisabled: Ws[10],
	colorNeutralStencil1: U[90],
	colorNeutralStencil2: U[98],
	colorNeutralStencil1Alpha: Gs[10],
	colorNeutralStencil2Alpha: Gs[5],
	colorBackgroundOverlay: Gs[40],
	colorScrollbarOverlay: Gs[50],
	colorBrandBackground: e[80],
	colorBrandBackgroundHover: e[70],
	colorBrandBackgroundPressed: e[40],
	colorBrandBackgroundSelected: e[60],
	colorCompoundBrandBackground: e[80],
	colorCompoundBrandBackgroundHover: e[70],
	colorCompoundBrandBackgroundPressed: e[60],
	colorBrandBackgroundStatic: e[80],
	colorBrandBackground2: e[160],
	colorBrandBackground2Hover: e[150],
	colorBrandBackground2Pressed: e[130],
	colorBrandBackground3Static: e[60],
	colorBrandBackground4Static: e[40],
	colorBrandBackgroundInverted: W,
	colorBrandBackgroundInvertedHover: e[160],
	colorBrandBackgroundInvertedPressed: e[140],
	colorBrandBackgroundInvertedSelected: e[150],
	colorNeutralCardBackground: U[98],
	colorNeutralCardBackgroundHover: W,
	colorNeutralCardBackgroundPressed: U[96],
	colorNeutralCardBackgroundSelected: U[92],
	colorNeutralCardBackgroundDisabled: U[94],
	colorNeutralStrokeAccessible: U[38],
	colorNeutralStrokeAccessibleHover: U[34],
	colorNeutralStrokeAccessiblePressed: U[30],
	colorNeutralStrokeAccessibleSelected: e[80],
	colorNeutralStroke1: U[82],
	colorNeutralStroke1Hover: U[78],
	colorNeutralStroke1Pressed: U[70],
	colorNeutralStroke1Selected: U[74],
	colorNeutralStroke2: U[88],
	colorNeutralStroke3: U[94],
	colorNeutralStroke4: U[92],
	colorNeutralStroke4Hover: U[88],
	colorNeutralStroke4Pressed: U[84],
	colorNeutralStroke4Selected: U[92],
	colorNeutralStrokeSubtle: U[88],
	colorNeutralStrokeOnBrand: W,
	colorNeutralStrokeOnBrand2: W,
	colorNeutralStrokeOnBrand2Hover: W,
	colorNeutralStrokeOnBrand2Pressed: W,
	colorNeutralStrokeOnBrand2Selected: W,
	colorBrandStroke1: e[80],
	colorBrandStroke2: e[140],
	colorBrandStroke2Hover: e[120],
	colorBrandStroke2Pressed: e[80],
	colorBrandStroke2Contrast: e[140],
	colorCompoundBrandStroke: e[80],
	colorCompoundBrandStrokeHover: e[70],
	colorCompoundBrandStrokePressed: e[60],
	colorNeutralStrokeDisabled: U[88],
	colorNeutralStrokeDisabled2: U[92],
	colorNeutralStrokeInvertedDisabled: Ws[40],
	colorTransparentStroke: "transparent",
	colorTransparentStrokeInteractive: "transparent",
	colorTransparentStrokeDisabled: "transparent",
	colorNeutralStrokeAlpha: Gs[5],
	colorNeutralStrokeAlpha2: Ws[20],
	colorStrokeFocus1: W,
	colorStrokeFocus2: Ks,
	colorNeutralShadowAmbient: "rgba(0,0,0,0.12)",
	colorNeutralShadowKey: "rgba(0,0,0,0.14)",
	colorNeutralShadowAmbientLighter: "rgba(0,0,0,0.06)",
	colorNeutralShadowKeyLighter: "rgba(0,0,0,0.07)",
	colorNeutralShadowAmbientDarker: "rgba(0,0,0,0.20)",
	colorNeutralShadowKeyDarker: "rgba(0,0,0,0.24)",
	colorBrandShadowAmbient: "rgba(0,0,0,0.30)",
	colorBrandShadowKey: "rgba(0,0,0,0.25)"
}), Bc = {
	borderRadiusNone: "0",
	borderRadiusSmall: "2px",
	borderRadiusMedium: "4px",
	borderRadiusLarge: "6px",
	borderRadiusXLarge: "8px",
	borderRadius2XLarge: "12px",
	borderRadius3XLarge: "16px",
	borderRadius4XLarge: "24px",
	borderRadius5XLarge: "32px",
	borderRadius6XLarge: "40px",
	borderRadiusCircular: "10000px"
}, Vc = {
	curveAccelerateMax: "cubic-bezier(0.9,0.1,1,0.2)",
	curveAccelerateMid: "cubic-bezier(1,0,1,1)",
	curveAccelerateMin: "cubic-bezier(0.8,0,0.78,1)",
	curveDecelerateMax: "cubic-bezier(0.1,0.9,0.2,1)",
	curveDecelerateMid: "cubic-bezier(0,0,0,1)",
	curveDecelerateMin: "cubic-bezier(0.33,0,0.1,1)",
	curveEasyEaseMax: "cubic-bezier(0.8,0,0.2,1)",
	curveEasyEase: "cubic-bezier(0.33,0,0.67,1)",
	curveLinear: "cubic-bezier(0,0,1,1)"
}, Hc = {
	durationUltraFast: "50ms",
	durationFaster: "100ms",
	durationFast: "150ms",
	durationNormal: "200ms",
	durationGentle: "250ms",
	durationSlow: "300ms",
	durationSlower: "400ms",
	durationUltraSlow: "500ms"
}, Uc = {
	fontSizeBase100: "10px",
	fontSizeBase200: "12px",
	fontSizeBase300: "14px",
	fontSizeBase400: "16px",
	fontSizeBase500: "20px",
	fontSizeBase600: "24px",
	fontSizeHero700: "28px",
	fontSizeHero800: "32px",
	fontSizeHero900: "40px",
	fontSizeHero1000: "68px"
}, Wc = {
	lineHeightBase100: "14px",
	lineHeightBase200: "16px",
	lineHeightBase300: "20px",
	lineHeightBase400: "22px",
	lineHeightBase500: "28px",
	lineHeightBase600: "32px",
	lineHeightHero700: "36px",
	lineHeightHero800: "40px",
	lineHeightHero900: "52px",
	lineHeightHero1000: "92px"
}, Gc = {
	fontWeightRegular: 400,
	fontWeightMedium: 500,
	fontWeightSemibold: 600,
	fontWeightBold: 700
}, Kc = {
	fontFamilyBase: "'Segoe UI', 'Segoe UI Web (West European)', -apple-system, BlinkMacSystemFont, Roboto, 'Helvetica Neue', sans-serif",
	fontFamilyMonospace: "Consolas, 'Courier New', Courier, monospace",
	fontFamilyNumeric: "Bahnschrift, 'Segoe UI', 'Segoe UI Web (West European)', -apple-system, BlinkMacSystemFont, Roboto, 'Helvetica Neue', sans-serif"
}, qc = {
	none: "0",
	xxs: "2px",
	xs: "4px",
	sNudge: "6px",
	s: "8px",
	mNudge: "10px",
	m: "12px",
	l: "16px",
	xl: "20px",
	xxl: "24px",
	xxxl: "32px"
}, Jc = {
	spacingHorizontalNone: qc.none,
	spacingHorizontalXXS: qc.xxs,
	spacingHorizontalXS: qc.xs,
	spacingHorizontalSNudge: qc.sNudge,
	spacingHorizontalS: qc.s,
	spacingHorizontalMNudge: qc.mNudge,
	spacingHorizontalM: qc.m,
	spacingHorizontalL: qc.l,
	spacingHorizontalXL: qc.xl,
	spacingHorizontalXXL: qc.xxl,
	spacingHorizontalXXXL: qc.xxxl
}, Yc = {
	spacingVerticalNone: qc.none,
	spacingVerticalXXS: qc.xxs,
	spacingVerticalXS: qc.xs,
	spacingVerticalSNudge: qc.sNudge,
	spacingVerticalS: qc.s,
	spacingVerticalMNudge: qc.mNudge,
	spacingVerticalM: qc.m,
	spacingVerticalL: qc.l,
	spacingVerticalXL: qc.xl,
	spacingVerticalXXL: qc.xxl,
	spacingVerticalXXXL: qc.xxxl
}, Xc = {
	strokeWidthThin: "1px",
	strokeWidthThick: "2px",
	strokeWidthThicker: "3px",
	strokeWidthThickest: "4px"
}, Zc = {
	colorNeutralForeground1: "var(--colorNeutralForeground1)",
	colorNeutralForeground1Hover: "var(--colorNeutralForeground1Hover)",
	colorNeutralForeground1Pressed: "var(--colorNeutralForeground1Pressed)",
	colorNeutralForeground1Selected: "var(--colorNeutralForeground1Selected)",
	colorNeutralForeground2: "var(--colorNeutralForeground2)",
	colorNeutralForeground2Hover: "var(--colorNeutralForeground2Hover)",
	colorNeutralForeground2Pressed: "var(--colorNeutralForeground2Pressed)",
	colorNeutralForeground2Selected: "var(--colorNeutralForeground2Selected)",
	colorNeutralForeground2BrandHover: "var(--colorNeutralForeground2BrandHover)",
	colorNeutralForeground2BrandPressed: "var(--colorNeutralForeground2BrandPressed)",
	colorNeutralForeground2BrandSelected: "var(--colorNeutralForeground2BrandSelected)",
	colorNeutralForeground3: "var(--colorNeutralForeground3)",
	colorNeutralForeground3Hover: "var(--colorNeutralForeground3Hover)",
	colorNeutralForeground3Pressed: "var(--colorNeutralForeground3Pressed)",
	colorNeutralForeground3Selected: "var(--colorNeutralForeground3Selected)",
	colorNeutralForeground3BrandHover: "var(--colorNeutralForeground3BrandHover)",
	colorNeutralForeground3BrandPressed: "var(--colorNeutralForeground3BrandPressed)",
	colorNeutralForeground3BrandSelected: "var(--colorNeutralForeground3BrandSelected)",
	colorNeutralForeground4: "var(--colorNeutralForeground4)",
	colorNeutralForeground5: "var(--colorNeutralForeground5)",
	colorNeutralForeground5Hover: "var(--colorNeutralForeground5Hover)",
	colorNeutralForeground5Pressed: "var(--colorNeutralForeground5Pressed)",
	colorNeutralForeground5Selected: "var(--colorNeutralForeground5Selected)",
	colorNeutralForegroundDisabled: "var(--colorNeutralForegroundDisabled)",
	colorBrandForegroundLink: "var(--colorBrandForegroundLink)",
	colorBrandForegroundLinkHover: "var(--colorBrandForegroundLinkHover)",
	colorBrandForegroundLinkPressed: "var(--colorBrandForegroundLinkPressed)",
	colorBrandForegroundLinkSelected: "var(--colorBrandForegroundLinkSelected)",
	colorNeutralForeground2Link: "var(--colorNeutralForeground2Link)",
	colorNeutralForeground2LinkHover: "var(--colorNeutralForeground2LinkHover)",
	colorNeutralForeground2LinkPressed: "var(--colorNeutralForeground2LinkPressed)",
	colorNeutralForeground2LinkSelected: "var(--colorNeutralForeground2LinkSelected)",
	colorCompoundBrandForeground1: "var(--colorCompoundBrandForeground1)",
	colorCompoundBrandForeground1Hover: "var(--colorCompoundBrandForeground1Hover)",
	colorCompoundBrandForeground1Pressed: "var(--colorCompoundBrandForeground1Pressed)",
	colorNeutralForegroundOnBrand: "var(--colorNeutralForegroundOnBrand)",
	colorNeutralForegroundInverted: "var(--colorNeutralForegroundInverted)",
	colorNeutralForegroundInvertedHover: "var(--colorNeutralForegroundInvertedHover)",
	colorNeutralForegroundInvertedPressed: "var(--colorNeutralForegroundInvertedPressed)",
	colorNeutralForegroundInvertedSelected: "var(--colorNeutralForegroundInvertedSelected)",
	colorNeutralForegroundInverted2: "var(--colorNeutralForegroundInverted2)",
	colorNeutralForegroundStaticInverted: "var(--colorNeutralForegroundStaticInverted)",
	colorNeutralForegroundInvertedLink: "var(--colorNeutralForegroundInvertedLink)",
	colorNeutralForegroundInvertedLinkHover: "var(--colorNeutralForegroundInvertedLinkHover)",
	colorNeutralForegroundInvertedLinkPressed: "var(--colorNeutralForegroundInvertedLinkPressed)",
	colorNeutralForegroundInvertedLinkSelected: "var(--colorNeutralForegroundInvertedLinkSelected)",
	colorNeutralForegroundInvertedDisabled: "var(--colorNeutralForegroundInvertedDisabled)",
	colorBrandForeground1: "var(--colorBrandForeground1)",
	colorBrandForeground2: "var(--colorBrandForeground2)",
	colorBrandForeground2Hover: "var(--colorBrandForeground2Hover)",
	colorBrandForeground2Pressed: "var(--colorBrandForeground2Pressed)",
	colorNeutralForeground1Static: "var(--colorNeutralForeground1Static)",
	colorBrandForegroundInverted: "var(--colorBrandForegroundInverted)",
	colorBrandForegroundInvertedHover: "var(--colorBrandForegroundInvertedHover)",
	colorBrandForegroundInvertedPressed: "var(--colorBrandForegroundInvertedPressed)",
	colorBrandForegroundOnLight: "var(--colorBrandForegroundOnLight)",
	colorBrandForegroundOnLightHover: "var(--colorBrandForegroundOnLightHover)",
	colorBrandForegroundOnLightPressed: "var(--colorBrandForegroundOnLightPressed)",
	colorBrandForegroundOnLightSelected: "var(--colorBrandForegroundOnLightSelected)",
	colorNeutralBackground1: "var(--colorNeutralBackground1)",
	colorNeutralBackground1Hover: "var(--colorNeutralBackground1Hover)",
	colorNeutralBackground1Pressed: "var(--colorNeutralBackground1Pressed)",
	colorNeutralBackground1Selected: "var(--colorNeutralBackground1Selected)",
	colorNeutralBackground2: "var(--colorNeutralBackground2)",
	colorNeutralBackground2Hover: "var(--colorNeutralBackground2Hover)",
	colorNeutralBackground2Pressed: "var(--colorNeutralBackground2Pressed)",
	colorNeutralBackground2Selected: "var(--colorNeutralBackground2Selected)",
	colorNeutralBackground3: "var(--colorNeutralBackground3)",
	colorNeutralBackground3Hover: "var(--colorNeutralBackground3Hover)",
	colorNeutralBackground3Pressed: "var(--colorNeutralBackground3Pressed)",
	colorNeutralBackground3Selected: "var(--colorNeutralBackground3Selected)",
	colorNeutralBackground4: "var(--colorNeutralBackground4)",
	colorNeutralBackground4Hover: "var(--colorNeutralBackground4Hover)",
	colorNeutralBackground4Pressed: "var(--colorNeutralBackground4Pressed)",
	colorNeutralBackground4Selected: "var(--colorNeutralBackground4Selected)",
	colorNeutralBackground5: "var(--colorNeutralBackground5)",
	colorNeutralBackground5Hover: "var(--colorNeutralBackground5Hover)",
	colorNeutralBackground5Pressed: "var(--colorNeutralBackground5Pressed)",
	colorNeutralBackground5Selected: "var(--colorNeutralBackground5Selected)",
	colorNeutralBackground6: "var(--colorNeutralBackground6)",
	colorNeutralBackground7: "var(--colorNeutralBackground7)",
	colorNeutralBackground7Hover: "var(--colorNeutralBackground7Hover)",
	colorNeutralBackground7Pressed: "var(--colorNeutralBackground7Pressed)",
	colorNeutralBackground7Selected: "var(--colorNeutralBackground7Selected)",
	colorNeutralBackground8: "var(--colorNeutralBackground8)",
	colorNeutralBackgroundInverted: "var(--colorNeutralBackgroundInverted)",
	colorNeutralBackgroundInvertedHover: "var(--colorNeutralBackgroundInvertedHover)",
	colorNeutralBackgroundInvertedPressed: "var(--colorNeutralBackgroundInvertedPressed)",
	colorNeutralBackgroundInvertedSelected: "var(--colorNeutralBackgroundInvertedSelected)",
	colorNeutralBackgroundStatic: "var(--colorNeutralBackgroundStatic)",
	colorNeutralBackgroundAlpha: "var(--colorNeutralBackgroundAlpha)",
	colorNeutralBackgroundAlpha2: "var(--colorNeutralBackgroundAlpha2)",
	colorSubtleBackground: "var(--colorSubtleBackground)",
	colorSubtleBackgroundHover: "var(--colorSubtleBackgroundHover)",
	colorSubtleBackgroundPressed: "var(--colorSubtleBackgroundPressed)",
	colorSubtleBackgroundSelected: "var(--colorSubtleBackgroundSelected)",
	colorSubtleBackgroundLightAlphaHover: "var(--colorSubtleBackgroundLightAlphaHover)",
	colorSubtleBackgroundLightAlphaPressed: "var(--colorSubtleBackgroundLightAlphaPressed)",
	colorSubtleBackgroundLightAlphaSelected: "var(--colorSubtleBackgroundLightAlphaSelected)",
	colorSubtleBackgroundInverted: "var(--colorSubtleBackgroundInverted)",
	colorSubtleBackgroundInvertedHover: "var(--colorSubtleBackgroundInvertedHover)",
	colorSubtleBackgroundInvertedPressed: "var(--colorSubtleBackgroundInvertedPressed)",
	colorSubtleBackgroundInvertedSelected: "var(--colorSubtleBackgroundInvertedSelected)",
	colorTransparentBackground: "var(--colorTransparentBackground)",
	colorTransparentBackgroundHover: "var(--colorTransparentBackgroundHover)",
	colorTransparentBackgroundPressed: "var(--colorTransparentBackgroundPressed)",
	colorTransparentBackgroundSelected: "var(--colorTransparentBackgroundSelected)",
	colorNeutralBackgroundDisabled: "var(--colorNeutralBackgroundDisabled)",
	colorNeutralBackgroundDisabled2: "var(--colorNeutralBackgroundDisabled2)",
	colorNeutralBackgroundInvertedDisabled: "var(--colorNeutralBackgroundInvertedDisabled)",
	colorNeutralStencil1: "var(--colorNeutralStencil1)",
	colorNeutralStencil2: "var(--colorNeutralStencil2)",
	colorNeutralStencil1Alpha: "var(--colorNeutralStencil1Alpha)",
	colorNeutralStencil2Alpha: "var(--colorNeutralStencil2Alpha)",
	colorBackgroundOverlay: "var(--colorBackgroundOverlay)",
	colorScrollbarOverlay: "var(--colorScrollbarOverlay)",
	colorBrandBackground: "var(--colorBrandBackground)",
	colorBrandBackgroundHover: "var(--colorBrandBackgroundHover)",
	colorBrandBackgroundPressed: "var(--colorBrandBackgroundPressed)",
	colorBrandBackgroundSelected: "var(--colorBrandBackgroundSelected)",
	colorCompoundBrandBackground: "var(--colorCompoundBrandBackground)",
	colorCompoundBrandBackgroundHover: "var(--colorCompoundBrandBackgroundHover)",
	colorCompoundBrandBackgroundPressed: "var(--colorCompoundBrandBackgroundPressed)",
	colorBrandBackgroundStatic: "var(--colorBrandBackgroundStatic)",
	colorBrandBackground2: "var(--colorBrandBackground2)",
	colorBrandBackground2Hover: "var(--colorBrandBackground2Hover)",
	colorBrandBackground2Pressed: "var(--colorBrandBackground2Pressed)",
	colorBrandBackground3Static: "var(--colorBrandBackground3Static)",
	colorBrandBackground4Static: "var(--colorBrandBackground4Static)",
	colorBrandBackgroundInverted: "var(--colorBrandBackgroundInverted)",
	colorBrandBackgroundInvertedHover: "var(--colorBrandBackgroundInvertedHover)",
	colorBrandBackgroundInvertedPressed: "var(--colorBrandBackgroundInvertedPressed)",
	colorBrandBackgroundInvertedSelected: "var(--colorBrandBackgroundInvertedSelected)",
	colorNeutralCardBackground: "var(--colorNeutralCardBackground)",
	colorNeutralCardBackgroundHover: "var(--colorNeutralCardBackgroundHover)",
	colorNeutralCardBackgroundPressed: "var(--colorNeutralCardBackgroundPressed)",
	colorNeutralCardBackgroundSelected: "var(--colorNeutralCardBackgroundSelected)",
	colorNeutralCardBackgroundDisabled: "var(--colorNeutralCardBackgroundDisabled)",
	colorNeutralStrokeAccessible: "var(--colorNeutralStrokeAccessible)",
	colorNeutralStrokeAccessibleHover: "var(--colorNeutralStrokeAccessibleHover)",
	colorNeutralStrokeAccessiblePressed: "var(--colorNeutralStrokeAccessiblePressed)",
	colorNeutralStrokeAccessibleSelected: "var(--colorNeutralStrokeAccessibleSelected)",
	colorNeutralStroke1: "var(--colorNeutralStroke1)",
	colorNeutralStroke1Hover: "var(--colorNeutralStroke1Hover)",
	colorNeutralStroke1Pressed: "var(--colorNeutralStroke1Pressed)",
	colorNeutralStroke1Selected: "var(--colorNeutralStroke1Selected)",
	colorNeutralStroke2: "var(--colorNeutralStroke2)",
	colorNeutralStroke3: "var(--colorNeutralStroke3)",
	colorNeutralStroke4: "var(--colorNeutralStroke4)",
	colorNeutralStroke4Hover: "var(--colorNeutralStroke4Hover)",
	colorNeutralStroke4Pressed: "var(--colorNeutralStroke4Pressed)",
	colorNeutralStroke4Selected: "var(--colorNeutralStroke4Selected)",
	colorNeutralStrokeSubtle: "var(--colorNeutralStrokeSubtle)",
	colorNeutralStrokeOnBrand: "var(--colorNeutralStrokeOnBrand)",
	colorNeutralStrokeOnBrand2: "var(--colorNeutralStrokeOnBrand2)",
	colorNeutralStrokeOnBrand2Hover: "var(--colorNeutralStrokeOnBrand2Hover)",
	colorNeutralStrokeOnBrand2Pressed: "var(--colorNeutralStrokeOnBrand2Pressed)",
	colorNeutralStrokeOnBrand2Selected: "var(--colorNeutralStrokeOnBrand2Selected)",
	colorBrandStroke1: "var(--colorBrandStroke1)",
	colorBrandStroke2: "var(--colorBrandStroke2)",
	colorBrandStroke2Hover: "var(--colorBrandStroke2Hover)",
	colorBrandStroke2Pressed: "var(--colorBrandStroke2Pressed)",
	colorBrandStroke2Contrast: "var(--colorBrandStroke2Contrast)",
	colorCompoundBrandStroke: "var(--colorCompoundBrandStroke)",
	colorCompoundBrandStrokeHover: "var(--colorCompoundBrandStrokeHover)",
	colorCompoundBrandStrokePressed: "var(--colorCompoundBrandStrokePressed)",
	colorNeutralStrokeDisabled: "var(--colorNeutralStrokeDisabled)",
	colorNeutralStrokeDisabled2: "var(--colorNeutralStrokeDisabled2)",
	colorNeutralStrokeInvertedDisabled: "var(--colorNeutralStrokeInvertedDisabled)",
	colorTransparentStroke: "var(--colorTransparentStroke)",
	colorTransparentStrokeInteractive: "var(--colorTransparentStrokeInteractive)",
	colorTransparentStrokeDisabled: "var(--colorTransparentStrokeDisabled)",
	colorNeutralStrokeAlpha: "var(--colorNeutralStrokeAlpha)",
	colorNeutralStrokeAlpha2: "var(--colorNeutralStrokeAlpha2)",
	colorStrokeFocus1: "var(--colorStrokeFocus1)",
	colorStrokeFocus2: "var(--colorStrokeFocus2)",
	colorNeutralShadowAmbient: "var(--colorNeutralShadowAmbient)",
	colorNeutralShadowKey: "var(--colorNeutralShadowKey)",
	colorNeutralShadowAmbientLighter: "var(--colorNeutralShadowAmbientLighter)",
	colorNeutralShadowKeyLighter: "var(--colorNeutralShadowKeyLighter)",
	colorNeutralShadowAmbientDarker: "var(--colorNeutralShadowAmbientDarker)",
	colorNeutralShadowKeyDarker: "var(--colorNeutralShadowKeyDarker)",
	colorBrandShadowAmbient: "var(--colorBrandShadowAmbient)",
	colorBrandShadowKey: "var(--colorBrandShadowKey)",
	colorPaletteRedBackground1: "var(--colorPaletteRedBackground1)",
	colorPaletteRedBackground2: "var(--colorPaletteRedBackground2)",
	colorPaletteRedBackground3: "var(--colorPaletteRedBackground3)",
	colorPaletteRedBorderActive: "var(--colorPaletteRedBorderActive)",
	colorPaletteRedBorder1: "var(--colorPaletteRedBorder1)",
	colorPaletteRedBorder2: "var(--colorPaletteRedBorder2)",
	colorPaletteRedForeground1: "var(--colorPaletteRedForeground1)",
	colorPaletteRedForeground2: "var(--colorPaletteRedForeground2)",
	colorPaletteRedForeground3: "var(--colorPaletteRedForeground3)",
	colorPaletteRedForegroundInverted: "var(--colorPaletteRedForegroundInverted)",
	colorPaletteGreenBackground1: "var(--colorPaletteGreenBackground1)",
	colorPaletteGreenBackground2: "var(--colorPaletteGreenBackground2)",
	colorPaletteGreenBackground3: "var(--colorPaletteGreenBackground3)",
	colorPaletteGreenBorderActive: "var(--colorPaletteGreenBorderActive)",
	colorPaletteGreenBorder1: "var(--colorPaletteGreenBorder1)",
	colorPaletteGreenBorder2: "var(--colorPaletteGreenBorder2)",
	colorPaletteGreenForeground1: "var(--colorPaletteGreenForeground1)",
	colorPaletteGreenForeground2: "var(--colorPaletteGreenForeground2)",
	colorPaletteGreenForeground3: "var(--colorPaletteGreenForeground3)",
	colorPaletteGreenForegroundInverted: "var(--colorPaletteGreenForegroundInverted)",
	colorPaletteDarkOrangeBackground1: "var(--colorPaletteDarkOrangeBackground1)",
	colorPaletteDarkOrangeBackground2: "var(--colorPaletteDarkOrangeBackground2)",
	colorPaletteDarkOrangeBackground3: "var(--colorPaletteDarkOrangeBackground3)",
	colorPaletteDarkOrangeBorderActive: "var(--colorPaletteDarkOrangeBorderActive)",
	colorPaletteDarkOrangeBorder1: "var(--colorPaletteDarkOrangeBorder1)",
	colorPaletteDarkOrangeBorder2: "var(--colorPaletteDarkOrangeBorder2)",
	colorPaletteDarkOrangeForeground1: "var(--colorPaletteDarkOrangeForeground1)",
	colorPaletteDarkOrangeForeground2: "var(--colorPaletteDarkOrangeForeground2)",
	colorPaletteDarkOrangeForeground3: "var(--colorPaletteDarkOrangeForeground3)",
	colorPaletteYellowBackground1: "var(--colorPaletteYellowBackground1)",
	colorPaletteYellowBackground2: "var(--colorPaletteYellowBackground2)",
	colorPaletteYellowBackground3: "var(--colorPaletteYellowBackground3)",
	colorPaletteYellowBorderActive: "var(--colorPaletteYellowBorderActive)",
	colorPaletteYellowBorder1: "var(--colorPaletteYellowBorder1)",
	colorPaletteYellowBorder2: "var(--colorPaletteYellowBorder2)",
	colorPaletteYellowForeground1: "var(--colorPaletteYellowForeground1)",
	colorPaletteYellowForeground2: "var(--colorPaletteYellowForeground2)",
	colorPaletteYellowForeground3: "var(--colorPaletteYellowForeground3)",
	colorPaletteYellowForegroundInverted: "var(--colorPaletteYellowForegroundInverted)",
	colorPaletteBerryBackground1: "var(--colorPaletteBerryBackground1)",
	colorPaletteBerryBackground2: "var(--colorPaletteBerryBackground2)",
	colorPaletteBerryBackground3: "var(--colorPaletteBerryBackground3)",
	colorPaletteBerryBorderActive: "var(--colorPaletteBerryBorderActive)",
	colorPaletteBerryBorder1: "var(--colorPaletteBerryBorder1)",
	colorPaletteBerryBorder2: "var(--colorPaletteBerryBorder2)",
	colorPaletteBerryForeground1: "var(--colorPaletteBerryForeground1)",
	colorPaletteBerryForeground2: "var(--colorPaletteBerryForeground2)",
	colorPaletteBerryForeground3: "var(--colorPaletteBerryForeground3)",
	colorPaletteMarigoldBackground1: "var(--colorPaletteMarigoldBackground1)",
	colorPaletteMarigoldBackground2: "var(--colorPaletteMarigoldBackground2)",
	colorPaletteMarigoldBackground3: "var(--colorPaletteMarigoldBackground3)",
	colorPaletteMarigoldBorderActive: "var(--colorPaletteMarigoldBorderActive)",
	colorPaletteMarigoldBorder1: "var(--colorPaletteMarigoldBorder1)",
	colorPaletteMarigoldBorder2: "var(--colorPaletteMarigoldBorder2)",
	colorPaletteMarigoldForeground1: "var(--colorPaletteMarigoldForeground1)",
	colorPaletteMarigoldForeground2: "var(--colorPaletteMarigoldForeground2)",
	colorPaletteMarigoldForeground3: "var(--colorPaletteMarigoldForeground3)",
	colorPaletteLightGreenBackground1: "var(--colorPaletteLightGreenBackground1)",
	colorPaletteLightGreenBackground2: "var(--colorPaletteLightGreenBackground2)",
	colorPaletteLightGreenBackground3: "var(--colorPaletteLightGreenBackground3)",
	colorPaletteLightGreenBorderActive: "var(--colorPaletteLightGreenBorderActive)",
	colorPaletteLightGreenBorder1: "var(--colorPaletteLightGreenBorder1)",
	colorPaletteLightGreenBorder2: "var(--colorPaletteLightGreenBorder2)",
	colorPaletteLightGreenForeground1: "var(--colorPaletteLightGreenForeground1)",
	colorPaletteLightGreenForeground2: "var(--colorPaletteLightGreenForeground2)",
	colorPaletteLightGreenForeground3: "var(--colorPaletteLightGreenForeground3)",
	colorPaletteAnchorBackground2: "var(--colorPaletteAnchorBackground2)",
	colorPaletteAnchorBorderActive: "var(--colorPaletteAnchorBorderActive)",
	colorPaletteAnchorForeground2: "var(--colorPaletteAnchorForeground2)",
	colorPaletteBeigeBackground2: "var(--colorPaletteBeigeBackground2)",
	colorPaletteBeigeBorderActive: "var(--colorPaletteBeigeBorderActive)",
	colorPaletteBeigeForeground2: "var(--colorPaletteBeigeForeground2)",
	colorPaletteBlueBackground2: "var(--colorPaletteBlueBackground2)",
	colorPaletteBlueBorderActive: "var(--colorPaletteBlueBorderActive)",
	colorPaletteBlueForeground2: "var(--colorPaletteBlueForeground2)",
	colorPaletteBrassBackground2: "var(--colorPaletteBrassBackground2)",
	colorPaletteBrassBorderActive: "var(--colorPaletteBrassBorderActive)",
	colorPaletteBrassForeground2: "var(--colorPaletteBrassForeground2)",
	colorPaletteBrownBackground2: "var(--colorPaletteBrownBackground2)",
	colorPaletteBrownBorderActive: "var(--colorPaletteBrownBorderActive)",
	colorPaletteBrownForeground2: "var(--colorPaletteBrownForeground2)",
	colorPaletteCornflowerBackground2: "var(--colorPaletteCornflowerBackground2)",
	colorPaletteCornflowerBorderActive: "var(--colorPaletteCornflowerBorderActive)",
	colorPaletteCornflowerForeground2: "var(--colorPaletteCornflowerForeground2)",
	colorPaletteCranberryBackground2: "var(--colorPaletteCranberryBackground2)",
	colorPaletteCranberryBorderActive: "var(--colorPaletteCranberryBorderActive)",
	colorPaletteCranberryForeground2: "var(--colorPaletteCranberryForeground2)",
	colorPaletteDarkGreenBackground2: "var(--colorPaletteDarkGreenBackground2)",
	colorPaletteDarkGreenBorderActive: "var(--colorPaletteDarkGreenBorderActive)",
	colorPaletteDarkGreenForeground2: "var(--colorPaletteDarkGreenForeground2)",
	colorPaletteDarkRedBackground2: "var(--colorPaletteDarkRedBackground2)",
	colorPaletteDarkRedBorderActive: "var(--colorPaletteDarkRedBorderActive)",
	colorPaletteDarkRedForeground2: "var(--colorPaletteDarkRedForeground2)",
	colorPaletteForestBackground2: "var(--colorPaletteForestBackground2)",
	colorPaletteForestBorderActive: "var(--colorPaletteForestBorderActive)",
	colorPaletteForestForeground2: "var(--colorPaletteForestForeground2)",
	colorPaletteGoldBackground2: "var(--colorPaletteGoldBackground2)",
	colorPaletteGoldBorderActive: "var(--colorPaletteGoldBorderActive)",
	colorPaletteGoldForeground2: "var(--colorPaletteGoldForeground2)",
	colorPaletteGrapeBackground2: "var(--colorPaletteGrapeBackground2)",
	colorPaletteGrapeBorderActive: "var(--colorPaletteGrapeBorderActive)",
	colorPaletteGrapeForeground2: "var(--colorPaletteGrapeForeground2)",
	colorPaletteLavenderBackground2: "var(--colorPaletteLavenderBackground2)",
	colorPaletteLavenderBorderActive: "var(--colorPaletteLavenderBorderActive)",
	colorPaletteLavenderForeground2: "var(--colorPaletteLavenderForeground2)",
	colorPaletteLightTealBackground2: "var(--colorPaletteLightTealBackground2)",
	colorPaletteLightTealBorderActive: "var(--colorPaletteLightTealBorderActive)",
	colorPaletteLightTealForeground2: "var(--colorPaletteLightTealForeground2)",
	colorPaletteLilacBackground2: "var(--colorPaletteLilacBackground2)",
	colorPaletteLilacBorderActive: "var(--colorPaletteLilacBorderActive)",
	colorPaletteLilacForeground2: "var(--colorPaletteLilacForeground2)",
	colorPaletteMagentaBackground2: "var(--colorPaletteMagentaBackground2)",
	colorPaletteMagentaBorderActive: "var(--colorPaletteMagentaBorderActive)",
	colorPaletteMagentaForeground2: "var(--colorPaletteMagentaForeground2)",
	colorPaletteMinkBackground2: "var(--colorPaletteMinkBackground2)",
	colorPaletteMinkBorderActive: "var(--colorPaletteMinkBorderActive)",
	colorPaletteMinkForeground2: "var(--colorPaletteMinkForeground2)",
	colorPaletteNavyBackground2: "var(--colorPaletteNavyBackground2)",
	colorPaletteNavyBorderActive: "var(--colorPaletteNavyBorderActive)",
	colorPaletteNavyForeground2: "var(--colorPaletteNavyForeground2)",
	colorPalettePeachBackground2: "var(--colorPalettePeachBackground2)",
	colorPalettePeachBorderActive: "var(--colorPalettePeachBorderActive)",
	colorPalettePeachForeground2: "var(--colorPalettePeachForeground2)",
	colorPalettePinkBackground2: "var(--colorPalettePinkBackground2)",
	colorPalettePinkBorderActive: "var(--colorPalettePinkBorderActive)",
	colorPalettePinkForeground2: "var(--colorPalettePinkForeground2)",
	colorPalettePlatinumBackground2: "var(--colorPalettePlatinumBackground2)",
	colorPalettePlatinumBorderActive: "var(--colorPalettePlatinumBorderActive)",
	colorPalettePlatinumForeground2: "var(--colorPalettePlatinumForeground2)",
	colorPalettePlumBackground2: "var(--colorPalettePlumBackground2)",
	colorPalettePlumBorderActive: "var(--colorPalettePlumBorderActive)",
	colorPalettePlumForeground2: "var(--colorPalettePlumForeground2)",
	colorPalettePumpkinBackground2: "var(--colorPalettePumpkinBackground2)",
	colorPalettePumpkinBorderActive: "var(--colorPalettePumpkinBorderActive)",
	colorPalettePumpkinForeground2: "var(--colorPalettePumpkinForeground2)",
	colorPalettePurpleBackground2: "var(--colorPalettePurpleBackground2)",
	colorPalettePurpleBorderActive: "var(--colorPalettePurpleBorderActive)",
	colorPalettePurpleForeground2: "var(--colorPalettePurpleForeground2)",
	colorPaletteRoyalBlueBackground2: "var(--colorPaletteRoyalBlueBackground2)",
	colorPaletteRoyalBlueBorderActive: "var(--colorPaletteRoyalBlueBorderActive)",
	colorPaletteRoyalBlueForeground2: "var(--colorPaletteRoyalBlueForeground2)",
	colorPaletteSeafoamBackground2: "var(--colorPaletteSeafoamBackground2)",
	colorPaletteSeafoamBorderActive: "var(--colorPaletteSeafoamBorderActive)",
	colorPaletteSeafoamForeground2: "var(--colorPaletteSeafoamForeground2)",
	colorPaletteSteelBackground2: "var(--colorPaletteSteelBackground2)",
	colorPaletteSteelBorderActive: "var(--colorPaletteSteelBorderActive)",
	colorPaletteSteelForeground2: "var(--colorPaletteSteelForeground2)",
	colorPaletteTealBackground2: "var(--colorPaletteTealBackground2)",
	colorPaletteTealBorderActive: "var(--colorPaletteTealBorderActive)",
	colorPaletteTealForeground2: "var(--colorPaletteTealForeground2)",
	colorStatusSuccessBackground1: "var(--colorStatusSuccessBackground1)",
	colorStatusSuccessBackground2: "var(--colorStatusSuccessBackground2)",
	colorStatusSuccessBackground3: "var(--colorStatusSuccessBackground3)",
	colorStatusSuccessForeground1: "var(--colorStatusSuccessForeground1)",
	colorStatusSuccessForeground2: "var(--colorStatusSuccessForeground2)",
	colorStatusSuccessForeground3: "var(--colorStatusSuccessForeground3)",
	colorStatusSuccessForegroundInverted: "var(--colorStatusSuccessForegroundInverted)",
	colorStatusSuccessBorderActive: "var(--colorStatusSuccessBorderActive)",
	colorStatusSuccessBorder1: "var(--colorStatusSuccessBorder1)",
	colorStatusSuccessBorder2: "var(--colorStatusSuccessBorder2)",
	colorStatusWarningBackground1: "var(--colorStatusWarningBackground1)",
	colorStatusWarningBackground2: "var(--colorStatusWarningBackground2)",
	colorStatusWarningBackground3: "var(--colorStatusWarningBackground3)",
	colorStatusWarningForeground1: "var(--colorStatusWarningForeground1)",
	colorStatusWarningForeground2: "var(--colorStatusWarningForeground2)",
	colorStatusWarningForeground3: "var(--colorStatusWarningForeground3)",
	colorStatusWarningForegroundInverted: "var(--colorStatusWarningForegroundInverted)",
	colorStatusWarningBorderActive: "var(--colorStatusWarningBorderActive)",
	colorStatusWarningBorder1: "var(--colorStatusWarningBorder1)",
	colorStatusWarningBorder2: "var(--colorStatusWarningBorder2)",
	colorStatusDangerBackground1: "var(--colorStatusDangerBackground1)",
	colorStatusDangerBackground2: "var(--colorStatusDangerBackground2)",
	colorStatusDangerBackground3: "var(--colorStatusDangerBackground3)",
	colorStatusDangerBackground3Hover: "var(--colorStatusDangerBackground3Hover)",
	colorStatusDangerBackground3Pressed: "var(--colorStatusDangerBackground3Pressed)",
	colorStatusDangerForeground1: "var(--colorStatusDangerForeground1)",
	colorStatusDangerForeground2: "var(--colorStatusDangerForeground2)",
	colorStatusDangerForeground3: "var(--colorStatusDangerForeground3)",
	colorStatusDangerForegroundInverted: "var(--colorStatusDangerForegroundInverted)",
	colorStatusDangerBorderActive: "var(--colorStatusDangerBorderActive)",
	colorStatusDangerBorder1: "var(--colorStatusDangerBorder1)",
	colorStatusDangerBorder2: "var(--colorStatusDangerBorder2)",
	borderRadiusNone: "var(--borderRadiusNone)",
	borderRadiusSmall: "var(--borderRadiusSmall)",
	borderRadiusMedium: "var(--borderRadiusMedium)",
	borderRadiusLarge: "var(--borderRadiusLarge)",
	borderRadiusXLarge: "var(--borderRadiusXLarge)",
	borderRadius2XLarge: "var(--borderRadius2XLarge)",
	borderRadius3XLarge: "var(--borderRadius3XLarge)",
	borderRadius4XLarge: "var(--borderRadius4XLarge)",
	borderRadius5XLarge: "var(--borderRadius5XLarge)",
	borderRadius6XLarge: "var(--borderRadius6XLarge)",
	borderRadiusCircular: "var(--borderRadiusCircular)",
	fontFamilyBase: "var(--fontFamilyBase)",
	fontFamilyMonospace: "var(--fontFamilyMonospace)",
	fontFamilyNumeric: "var(--fontFamilyNumeric)",
	fontSizeBase100: "var(--fontSizeBase100)",
	fontSizeBase200: "var(--fontSizeBase200)",
	fontSizeBase300: "var(--fontSizeBase300)",
	fontSizeBase400: "var(--fontSizeBase400)",
	fontSizeBase500: "var(--fontSizeBase500)",
	fontSizeBase600: "var(--fontSizeBase600)",
	fontSizeHero700: "var(--fontSizeHero700)",
	fontSizeHero800: "var(--fontSizeHero800)",
	fontSizeHero900: "var(--fontSizeHero900)",
	fontSizeHero1000: "var(--fontSizeHero1000)",
	fontWeightRegular: "var(--fontWeightRegular)",
	fontWeightMedium: "var(--fontWeightMedium)",
	fontWeightSemibold: "var(--fontWeightSemibold)",
	fontWeightBold: "var(--fontWeightBold)",
	lineHeightBase100: "var(--lineHeightBase100)",
	lineHeightBase200: "var(--lineHeightBase200)",
	lineHeightBase300: "var(--lineHeightBase300)",
	lineHeightBase400: "var(--lineHeightBase400)",
	lineHeightBase500: "var(--lineHeightBase500)",
	lineHeightBase600: "var(--lineHeightBase600)",
	lineHeightHero700: "var(--lineHeightHero700)",
	lineHeightHero800: "var(--lineHeightHero800)",
	lineHeightHero900: "var(--lineHeightHero900)",
	lineHeightHero1000: "var(--lineHeightHero1000)",
	shadow2: "var(--shadow2)",
	shadow4: "var(--shadow4)",
	shadow8: "var(--shadow8)",
	shadow16: "var(--shadow16)",
	shadow28: "var(--shadow28)",
	shadow64: "var(--shadow64)",
	shadow2Brand: "var(--shadow2Brand)",
	shadow4Brand: "var(--shadow4Brand)",
	shadow8Brand: "var(--shadow8Brand)",
	shadow16Brand: "var(--shadow16Brand)",
	shadow28Brand: "var(--shadow28Brand)",
	shadow64Brand: "var(--shadow64Brand)",
	strokeWidthThin: "var(--strokeWidthThin)",
	strokeWidthThick: "var(--strokeWidthThick)",
	strokeWidthThicker: "var(--strokeWidthThicker)",
	strokeWidthThickest: "var(--strokeWidthThickest)",
	spacingHorizontalNone: "var(--spacingHorizontalNone)",
	spacingHorizontalXXS: "var(--spacingHorizontalXXS)",
	spacingHorizontalXS: "var(--spacingHorizontalXS)",
	spacingHorizontalSNudge: "var(--spacingHorizontalSNudge)",
	spacingHorizontalS: "var(--spacingHorizontalS)",
	spacingHorizontalMNudge: "var(--spacingHorizontalMNudge)",
	spacingHorizontalM: "var(--spacingHorizontalM)",
	spacingHorizontalL: "var(--spacingHorizontalL)",
	spacingHorizontalXL: "var(--spacingHorizontalXL)",
	spacingHorizontalXXL: "var(--spacingHorizontalXXL)",
	spacingHorizontalXXXL: "var(--spacingHorizontalXXXL)",
	spacingVerticalNone: "var(--spacingVerticalNone)",
	spacingVerticalXXS: "var(--spacingVerticalXXS)",
	spacingVerticalXS: "var(--spacingVerticalXS)",
	spacingVerticalSNudge: "var(--spacingVerticalSNudge)",
	spacingVerticalS: "var(--spacingVerticalS)",
	spacingVerticalMNudge: "var(--spacingVerticalMNudge)",
	spacingVerticalM: "var(--spacingVerticalM)",
	spacingVerticalL: "var(--spacingVerticalL)",
	spacingVerticalXL: "var(--spacingVerticalXL)",
	spacingVerticalXXL: "var(--spacingVerticalXXL)",
	spacingVerticalXXXL: "var(--spacingVerticalXXXL)",
	durationUltraFast: "var(--durationUltraFast)",
	durationFaster: "var(--durationFaster)",
	durationFast: "var(--durationFast)",
	durationNormal: "var(--durationNormal)",
	durationGentle: "var(--durationGentle)",
	durationSlow: "var(--durationSlow)",
	durationSlower: "var(--durationSlower)",
	durationUltraSlow: "var(--durationUltraSlow)",
	curveAccelerateMax: "var(--curveAccelerateMax)",
	curveAccelerateMid: "var(--curveAccelerateMid)",
	curveAccelerateMin: "var(--curveAccelerateMin)",
	curveDecelerateMax: "var(--curveDecelerateMax)",
	curveDecelerateMid: "var(--curveDecelerateMid)",
	curveDecelerateMin: "var(--curveDecelerateMin)",
	curveEasyEaseMax: "var(--curveEasyEaseMax)",
	curveEasyEase: "var(--curveEasyEase)",
	curveLinear: "var(--curveLinear)",
	zIndexBackground: "var(--zIndexBackground, 0)",
	zIndexContent: "var(--zIndexContent, 1)",
	zIndexOverlay: "var(--zIndexOverlay, 1000)",
	zIndexPopup: "var(--zIndexPopup, 2000)",
	zIndexMessages: "var(--zIndexMessages, 3000)",
	zIndexFloating: "var(--zIndexFloating, 4000)",
	zIndexPriority: "var(--zIndexPriority, 5000)",
	zIndexDebug: "var(--zIndexDebug, 6000)"
};
//#endregion
//#region node_modules/@fluentui/tokens/lib/utils/shadows.js
function Qc(e, t, n = "") {
	return {
		[`shadow2${n}`]: `0 0 2px ${e}, 0 1px 2px ${t}`,
		[`shadow4${n}`]: `0 0 2px ${e}, 0 2px 4px ${t}`,
		[`shadow8${n}`]: `0 0 2px ${e}, 0 4px 8px ${t}`,
		[`shadow16${n}`]: `0 0 2px ${e}, 0 8px 16px ${t}`,
		[`shadow28${n}`]: `0 0 8px ${e}, 0 14px 28px ${t}`,
		[`shadow64${n}`]: `0 0 8px ${e}, 0 32px 64px ${t}`
	};
}
//#endregion
//#region node_modules/@fluentui/tokens/lib/themes/web/lightTheme.js
var $c = ((e) => {
	let t = zc(e);
	return {
		...Bc,
		...Uc,
		...Wc,
		...Kc,
		...Gc,
		...Xc,
		...Jc,
		...Yc,
		...Hc,
		...Vc,
		...t,
		...Lc,
		...Rc,
		...Qc(t.colorNeutralShadowAmbient, t.colorNeutralShadowKey),
		...Qc(t.colorBrandShadowAmbient, t.colorBrandShadowKey, "Brand")
	};
})({
	10: "#061724",
	20: "#082338",
	30: "#0a2e4a",
	40: "#0c3b5e",
	50: "#0e4775",
	60: "#0f548c",
	70: "#115ea3",
	80: "#0f6cbd",
	90: "#2886de",
	100: "#479ef5",
	110: "#62abf5",
	120: "#77b7f7",
	130: "#96c6fa",
	140: "#b4d6fa",
	150: "#cfe4fa",
	160: "#ebf3fc"
}), el = { root: "fui-FluentProvider" }, tl = /* @__PURE__ */ Er({ root: {
	sj55zd: "f19n0e5",
	De3pzq: "fxugw4r",
	fsow6f: ["f1o700av", "fes3tcz"],
	Bahqtrf: "fk6fouc",
	Be2twd7: "fkhj508",
	Bhrd7zp: "figsok6",
	Bg96gwp: "f1i3iumi"
} }, { d: [
	".f19n0e5{color:var(--colorNeutralForeground1);}",
	".fxugw4r{background-color:var(--colorNeutralBackground1);}",
	".f1o700av{text-align:left;}",
	".fes3tcz{text-align:right;}",
	".fk6fouc{font-family:var(--fontFamilyBase);}",
	".fkhj508{font-size:var(--fontSizeBase300);}",
	".figsok6{font-weight:var(--fontWeightRegular);}",
	".f1i3iumi{line-height:var(--lineHeightBase300);}"
] }), nl = (e) => {
	"use no memo";
	let t = Nr(), n = tl({
		dir: e.dir,
		renderer: t
	});
	return e.root.className = k(el.root, e.themeClassName, n.root, e.root.className), e;
}, rl = j.useInsertionEffect ? j.useInsertionEffect : ea, il = (e, t) => {
	if (!e?.head) return;
	let n = e.createElement("style");
	return Object.keys(t).forEach((e) => {
		n.setAttribute(e, t[e]);
	}), e.head.appendChild(n), n;
}, al = (e, t) => {
	let n = e.sheet;
	n && (n.cssRules.length > 0 && n.deleteRule(0), n.insertRule(t, 0));
}, ol = (e) => {
	"use no memo";
	let { targetDocument: t, theme: n, rendererAttributes: r } = e, i = j.useRef(void 0), a = aa(el.root), o = r, s = j.useMemo(() => Vr(`.${a}`, n), [n, a]);
	return sl(t, a), rl(() => {
		let e = t?.getElementById(a);
		return e ? i.current = e : (i.current = il(t, {
			...o,
			id: a
		}), i.current && al(i.current, s)), () => {
			var e;
			(e = i.current) == null || e.remove();
		};
	}, [
		a,
		t,
		s,
		o
	]), {
		styleTagId: a,
		rule: s
	};
};
function sl(e, t) {
	j.useState(() => {
		if (!e) return;
		let n = e.getElementById(t);
		n && e.head.append(n);
	});
}
//#endregion
//#region node_modules/@fluentui/react-provider/lib/components/FluentProvider/useFluentProvider.js
var cl = {}, ll = {}, ul = (e, t) => {
	"use no memo";
	let n = F(), r = fl(), i = Li(), a = j.useContext(Ri) || cl, { applyStylesToPortals: o = !0, customStyleHooks_unstable: s, dir: c = n.dir, targetDocument: l = n.targetDocument, theme: u, overrides_unstable: d = {} } = e, f = dl(r, u), p = dl(i, d), m = dl(a, s), h = Nr(), { styleTagId: g, rule: _ } = ol({
		theme: f,
		targetDocument: l,
		rendererAttributes: h.styleElementAttributes ?? ll
	});
	return {
		applyStylesToPortals: o,
		customStyleHooks_unstable: m,
		dir: c,
		targetDocument: l,
		theme: f,
		overrides_unstable: p,
		themeClassName: g,
		components: { root: "div" },
		root: N(Ti("div", {
			...e,
			dir: c,
			ref: oa(t, Fs({ targetDocument: l }))
		}), { elementType: "div" }),
		serverStyleProps: {
			cssRule: _,
			attributes: {
				...h.styleElementAttributes,
				id: g
			}
		}
	};
};
function dl(e, t) {
	return e && t ? {
		...e,
		...t
	} : e || t;
}
function fl() {
	return j.useContext(Di);
}
//#endregion
//#region node_modules/@fluentui/react-provider/lib/components/FluentProvider/useFluentProviderContextValues.js
function pl(e) {
	let { applyStylesToPortals: t, customStyleHooks_unstable: n, dir: r, root: i, targetDocument: a, theme: o, themeClassName: s, overrides_unstable: c } = e, l = j.useMemo(() => ({
		dir: r,
		targetDocument: a
	}), [r, a]), [u] = j.useState(() => ({}));
	return {
		customStyleHooks_unstable: n,
		overrides_unstable: c,
		provider: l,
		textDirection: r,
		iconDirection: j.useMemo(() => ({ textDirection: r }), [r]),
		tooltip: u,
		theme: o,
		themeClassName: t ? i.className : s
	};
}
//#endregion
//#region node_modules/@fluentui/react-provider/lib/components/FluentProvider/FluentProvider.js
var ml = /* @__PURE__ */ j.forwardRef((e, t) => {
	let n = ul(e, t);
	return nl(n), Na(n, pl(n));
});
ml.displayName = "FluentProvider";
//#endregion
//#region node_modules/@fluentui/react-context-selector/lib/createContext.js
var hl = f(), gl = (e) => (t) => {
	let n = j.useRef(t.value), r = j.useRef(0), i = j.useRef(null);
	return i.current ||= {
		value: n,
		version: r,
		listeners: []
	}, ea(() => {
		n.current = t.value, r.current += 1, (0, hl.unstable_runWithPriority)(hl.unstable_NormalPriority, () => {
			i.current.listeners.forEach((e) => {
				e([r.current, t.value]);
			});
		});
	}, [t.value]), j.createElement(e, { value: i.current }, t.children);
}, _l = (e) => {
	let t = j.createContext({
		value: { current: e },
		version: { current: -1 },
		listeners: []
	});
	return t.Provider = gl(t.Provider), delete t.Consumer, t;
}, vl = (e, t) => {
	let { value: { current: n }, version: { current: r }, listeners: i } = j.useContext(e), a = t(n), [o, s] = j.useState([n, a]), c = (e) => {
		s((i) => {
			if (!e) return [n, a];
			if (e[0] <= r) return Object.is(i[1], a) ? i : [n, a];
			try {
				if (Object.is(i[0], e[1])) return i;
				let n = t(e[1]);
				return Object.is(i[1], n) ? i : [e[1], n];
			} catch {}
			return [i[0], i[1]];
		});
	};
	Object.is(o[1], a) || c(void 0);
	let l = ta(c);
	return ea(() => (i.push(l), () => {
		let e = i.indexOf(l);
		i.splice(e, 1);
	}), [l, i]), o[1];
};
//#endregion
//#region node_modules/@fluentui/react-context-selector/lib/useHasParentContext.js
function yl(e) {
	let t = j.useContext(e);
	return t.version ? t.version.current !== -1 : !1;
}
//#endregion
//#region node_modules/@fluentui/react-aria/lib/button/useARIAButtonProps.js
function bl(e, t) {
	let { disabled: n, disabledFocusable: r = !1, "aria-disabled": i, onClick: a, onKeyDown: o, onKeyUp: s, ...c } = t ?? {}, l = typeof i == "string" ? i === "true" : i, u = n || r || l, d = ta((e) => {
		u ? (e.preventDefault(), e.stopPropagation()) : a?.(e);
	}), f = ta((e) => {
		if (o?.(e), e.isDefaultPrevented()) return;
		let t = e.key;
		if (u && (t === "Enter" || t === " ")) {
			e.preventDefault(), e.stopPropagation();
			return;
		}
		if (t === " ") {
			e.preventDefault();
			return;
		} else t === "Enter" && (e.preventDefault(), e.currentTarget.click());
	}), p = ta((e) => {
		if (s?.(e), e.isDefaultPrevented()) return;
		let t = e.key;
		if (u && (t === "Enter" || t === " ")) {
			e.preventDefault(), e.stopPropagation();
			return;
		}
		t === " " && (e.preventDefault(), e.currentTarget.click());
	});
	if (e === "button" || e === void 0) return {
		...c,
		disabled: n && !r,
		"aria-disabled": r ? !0 : l,
		onClick: r ? void 0 : d,
		onKeyUp: r ? void 0 : s,
		onKeyDown: r ? void 0 : o
	};
	{
		let t = !!c.href, i = t ? void 0 : "button";
		!i && u && (i = "link");
		let a = {
			role: i,
			tabIndex: r || !t && !n ? 0 : void 0,
			...c,
			onClick: d,
			onKeyUp: p,
			onKeyDown: f,
			"aria-disabled": u
		};
		return e === "a" && u && (a.href = void 0), a;
	}
}
//#endregion
//#region node_modules/@fluentui/react-aria/lib/activedescendant/ActiveDescendantContext.js
var xl = () => void 0, Sl = { controller: {
	active: xl,
	blur: xl,
	find: xl,
	first: xl,
	focus: xl,
	focusLastActive: xl,
	scrollActiveIntoView: xl,
	last: xl,
	next: xl,
	prev: xl,
	showAttributes: xl,
	hideAttributes: xl,
	showFocusVisibleAttributes: xl,
	hideFocusVisibleAttributes: xl
} }, Cl = j.createContext(void 0), wl = Cl.Provider, Tl = () => j.useContext(Cl) ?? Sl, El = () => !!j.useContext(Cl);
//#endregion
//#region node_modules/@fluentui/react-aria/lib/activedescendant/useOptionWalker.js
function Dl(e) {
	let { matchOption: t } = e, { targetDocument: n } = F(), r = j.useRef(null), i = j.useRef(null), a = j.useCallback((e) => ga(e) && t(e) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP, [t]), o = j.useCallback((e) => {
		e && n ? (i.current = e, r.current = n.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, a)) : (i.current = null, r.current = null);
	}, [n, a]);
	return {
		optionWalker: j.useMemo(() => ({
			first: () => !r.current || !i.current ? null : (r.current.currentNode = i.current, r.current.firstChild()),
			last: () => !r.current || !i.current ? null : (r.current.currentNode = i.current, r.current.lastChild()),
			next: () => r.current ? r.current.nextNode() : null,
			prev: () => r.current ? r.current.previousNode() : null,
			find: (e, t) => {
				if (!r.current || !i.current) return null;
				let a = t ? n?.getElementById(t) : null;
				r.current.currentNode = a ?? i.current;
				let o = r.current.currentNode;
				for (; o && !e(o.id);) o = r.current.nextNode();
				return o;
			},
			setCurrent: (e) => {
				r.current && (r.current.currentNode = e);
			}
		}), [n]),
		listboxCallbackRef: o
	};
}
//#endregion
//#region node_modules/@fluentui/react-aria/lib/activedescendant/constants.js
var Ol = "data-activedescendant", kl = "data-activedescendant-focusvisible", Al = (e) => {
	if (!e) return;
	let t = jl(e.parentElement);
	if (!t) return;
	let { offsetHeight: n } = e, r = Ml(e, t), { scrollMarginTop: i, scrollMarginBottom: a } = Nl(e), { offsetHeight: o, scrollTop: s } = t, c = r - i < s, l = r + n + a > s + o;
	c ? t.scrollTo(0, r - i - 2) : l && t.scrollTo(0, r + n + a - o + 2);
}, jl = (e) => e ? e.scrollHeight > e.offsetHeight ? e : jl(e.parentElement) : null, Ml = (e, t) => !e || e === t ? 0 : e.contains(t) ? t.offsetTop * -1 : e.offsetTop + Ml(e.offsetParent, t), Nl = (e) => {
	let t = e.ownerDocument?.defaultView;
	if (!t) return {
		scrollMarginTop: 0,
		scrollMarginBottom: 0
	};
	let n = t.getComputedStyle(e);
	return {
		scrollMarginTop: Pl(n.scrollMarginTop) ?? Pl(n.scrollMarginBlockStart),
		scrollMarginBottom: Pl(n.scrollMarginBottom) ?? Pl(n.scrollMarginBlockEnd)
	};
}, Pl = (e) => e ? parseInt(e, 10) : 0, Fl = (e) => new CustomEvent("activedescendantchange", {
	bubbles: !0,
	cancelable: !1,
	composed: !0,
	detail: e
});
function Il(e) {
	let { imperativeRef: t, matchOption: n } = e, r = j.useRef(!1), i = j.useRef(!0), a = j.useRef(null), o = j.useRef(null), s = j.useRef(null), c = j.useRef(!0), l = j.useCallback(() => {
		var e;
		(e = s.current) == null || e.removeAttribute("aria-activedescendant");
	}, []), u = j.useCallback((e) => {
		if (e && (a.current = e), c.current && a.current) {
			var t;
			(t = s.current) == null || t.setAttribute("aria-activedescendant", a.current);
		}
	}, []);
	Hs((e) => {
		r.current = e;
		let t = h();
		t && (e && i.current ? t.setAttribute(kl, "") : t.removeAttribute(kl));
	});
	let d = ta(n), f = j.useRef(null), { optionWalker: p, listboxCallbackRef: m } = Dl({ matchOption: d }), h = j.useCallback(() => f.current?.querySelector(`#${a.current}`), [f]), g = j.useCallback((e) => {
		i.current = e;
		let t = h();
		t && (e && r.current ? t.setAttribute(kl, "") : t.removeAttribute(kl));
	}, [h]), _ = j.useCallback(() => {
		let e = h();
		return e && (e.removeAttribute(Ol), e.removeAttribute(kl)), l(), o.current = a.current, a.current = null, e?.id ?? null;
	}, [h, l]), v = j.useCallback((e) => {
		if (!e) return;
		let t = _();
		Al(e), u(e.id), e.setAttribute(Ol, ""), r.current && i.current && e.setAttribute(kl, "");
		let n = Fl({
			id: e.id,
			previousId: t
		});
		e.dispatchEvent(n);
	}, [_, u]), y = j.useMemo(() => ({
		first: ({ passive: e } = {}) => {
			let t = p.first();
			return e || v(t), t?.id;
		},
		last: ({ passive: e } = {}) => {
			let t = p.last();
			return e || v(t), t?.id;
		},
		next: ({ passive: e } = {}) => {
			let t = h();
			if (!t) return;
			p.setCurrent(t);
			let n = p.next();
			return e || v(n), n?.id;
		},
		prev: ({ passive: e } = {}) => {
			let t = h();
			if (!t) return;
			p.setCurrent(t);
			let n = p.prev();
			return e || v(n), n?.id;
		},
		blur: () => {
			_();
		},
		active: () => h()?.id,
		focus: (e) => {
			if (!f.current) return;
			let t = f.current.querySelector(`#${e}`);
			t && v(t);
		},
		focusLastActive: () => {
			if (!f.current || !o.current) return;
			let e = f.current.querySelector(`#${o.current}`);
			if (e) return v(e), !0;
		},
		find(e, { passive: t, startFrom: n } = {}) {
			let r = p.find(e, n);
			return t || v(r), r?.id;
		},
		scrollActiveIntoView: () => {
			if (!f.current) return;
			let e = h();
			e && Al(e);
		},
		showAttributes() {
			c.current = !0, u();
		},
		hideAttributes() {
			c.current = !1, l();
		},
		showFocusVisibleAttributes() {
			g(!0);
		},
		hideFocusVisibleAttributes() {
			g(!1);
		}
	}), [
		p,
		f,
		u,
		l,
		v,
		_,
		h,
		g
	]);
	return j.useImperativeHandle(t, () => y), {
		listboxRef: oa(f, m),
		activeParentRef: s,
		controller: y
	};
}
//#endregion
//#region node_modules/@fluentui/react-icons/lib/utils/useIconStyles.styles.js
var Ll = M({
	root: {
		mc9l5x: "f1w7gpdv",
		Bg96gwp: "fez10in"
	},
	rtl: { Bz10aip: "f13rod7r" }
}, { d: [
	".f1w7gpdv{display:inline;}",
	".fez10in{line-height:0;}",
	".f13rod7r{transform:scaleX(-1);}"
] }), Rl = (e, t) => {
	let { filled: n, title: r, primaryFill: i = "currentColor", ...a } = e, o = {
		...a,
		fill: i
	}, s = Ll(), c = Ma();
	return o.className = k(s.root, t?.flipInRtl && c?.textDirection === "rtl" && s.rtl, o.className), r && (o["aria-label"] = r), !o["aria-label"] && !o["aria-labelledby"] ? o["aria-hidden"] = !0 : o.role = "img", o;
}, zl = M({ root: { B8gzw0y: "f1dd5bof" } }, { m: [["@media (forced-colors: active){.f1dd5bof{forced-color-adjust:auto;}}", { m: "(forced-colors: active)" }]] }), G = "fui-Icon", K = (e, t, n, r) => {
	let i = t === "1em" ? "20" : t, a = j.forwardRef((e, a) => {
		let o = zl(), s = Rl(e, { flipInRtl: r?.flipInRtl }), c = {
			...s,
			className: k(G, s.className, o.root),
			ref: a,
			width: t,
			height: t,
			viewBox: `0 0 ${i} ${i}`,
			xmlns: "http://www.w3.org/2000/svg"
		};
		return typeof n == "string" ? j.createElement("svg", {
			...c,
			dangerouslySetInnerHTML: { __html: n }
		}) : j.createElement("svg", c, ...n.map((e) => j.createElement("path", {
			d: e,
			fill: c.fill
		})));
	});
	return a.displayName = e, a;
}, q = /* @__PURE__ */ K("WarningFilled", "1em", ["M8.68 2.79a1.5 1.5 0 0 1 2.64 0l6.5 12A1.5 1.5 0 0 1 16.5 17h-13a1.5 1.5 0 0 1-1.32-2.21l6.5-12ZM10.5 7.5a.5.5 0 0 0-1 0v4a.5.5 0 0 0 1 0v-4Zm.25 6.25a.75.75 0 1 0-1.5 0 .75.75 0 0 0 1.5 0Z"]), J = /* @__PURE__ */ K("InfoFilled", "1em", ["M18 10a8 8 0 1 0-16 0 8 8 0 0 0 16 0ZM9.5 8.91a.5.5 0 0 1 1 0V13.6a.5.5 0 0 1-1 0V8.9Zm-.25-2.16a.75.75 0 1 1 1.5 0 .75.75 0 0 1-1.5 0Z"]), Y = /* @__PURE__ */ K("CheckmarkFilled", "1em", ["M7.03 13.9 3.56 10a.75.75 0 0 0-1.12 1l4 4.5c.29.32.79.34 1.09.03l10.5-10.5a.75.75 0 0 0-1.06-1.06l-9.94 9.94Z"]), Bl = /* @__PURE__ */ K("CheckmarkCircleFilled", "1em", ["M10 2a8 8 0 1 1 0 16 8 8 0 0 1 0-16Zm3.36 5.65a.5.5 0 0 0-.64-.06l-.07.06L9 11.3 7.35 9.65l-.07-.06a.5.5 0 0 0-.7.7l.07.07 2 2 .07.06c.17.11.4.11.56 0l.07-.06 4-4 .07-.08a.5.5 0 0 0-.06-.63Z"]), Vl = /* @__PURE__ */ K("ChevronDownRegular", "1em", ["M15.85 7.65c.2.2.2.5 0 .7l-5.46 5.49a.55.55 0 0 1-.78 0L4.15 8.35a.5.5 0 1 1 .7-.7L10 12.8l5.15-5.16c.2-.2.5-.2.7 0Z"]), Hl = /* @__PURE__ */ K("DiamondDismissFilled", "1em", ["M7.88 2.88a3 3 0 0 1 4.24 0l5 5a3 3 0 0 1 0 4.24l-5 5a3 3 0 0 1-4.24 0l-5-5a3 3 0 0 1 0-4.24l5-5Zm-.03 4.27a.5.5 0 1 0-.7.7L9.29 10l-2.14 2.15a.5.5 0 0 0 .7.7L10 10.71l2.15 2.14a.5.5 0 0 0 .7-.7L10.71 10l2.14-2.15a.5.5 0 0 0-.7-.7L10 9.29 7.85 7.15Z"]), Ul = /* @__PURE__ */ K("DismissRegular", "1em", ["m4.09 4.22.06-.07a.5.5 0 0 1 .63-.06l.07.06L10 9.29l5.15-5.14a.5.5 0 0 1 .63-.06l.07.06c.18.17.2.44.06.63l-.06.07L10.71 10l5.14 5.15c.18.17.2.44.06.63l-.06.07a.5.5 0 0 1-.63.06l-.07-.06L10 10.71l-5.15 5.14a.5.5 0 0 1-.63.06l-.07-.06a.5.5 0 0 1-.06-.63l.06-.07L9.29 10 4.15 4.85a.5.5 0 0 1-.06-.63l.06-.07-.06.07Z"]), Wl = /* @__PURE__ */ K("Warning12Filled", "12", ["M5.21 1.46a.9.9 0 0 1 1.58 0l4.09 7.17a.92.92 0 0 1-.79 1.37H1.91a.92.92 0 0 1-.79-1.37l4.1-7.17ZM5.5 4.5v1a.5.5 0 0 0 1 0v-1a.5.5 0 0 0-1 0ZM6 6.75a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Z"]), Gl = /* @__PURE__ */ K("Checkmark12Filled", "12", ["M9.76 3.2c.3.29.32.76.04 1.06l-4.25 4.5a.75.75 0 0 1-1.08.02L2.22 6.53a.75.75 0 0 1 1.06-1.06l1.7 1.7L8.7 3.24a.75.75 0 0 1 1.06-.04Z"]), Kl = /* @__PURE__ */ K("CheckmarkCircle12Filled", "12", ["M1 6a5 5 0 1 1 10 0A5 5 0 0 1 1 6Zm7.35-.9a.5.5 0 1 0-.7-.7L5.5 6.54 4.35 5.4a.5.5 0 1 0-.7.7l1.5 1.5c.2.2.5.2.7 0l2.5-2.5Z"]), ql = /* @__PURE__ */ K("DiamondDismiss12Filled", "12", ["M4.58 1.58a2 2 0 0 1 2.83 0l3 3a2 2 0 0 1 0 2.83l-3 3a2 2 0 0 1-2.83 0l-3-3a2 2 0 0 1-.14-2.68l.14-.15 3-3Zm3.27 2.57a.5.5 0 0 0-.7 0L6 5.29 4.85 4.15l-.07-.07a.5.5 0 0 0-.7.7l.07.07L5.29 6 4.15 7.15a.5.5 0 0 0 .7.7L6 6.71l1.15 1.14.07.07a.5.5 0 0 0 .7-.7l-.07-.07L6.71 6l1.14-1.15a.5.5 0 0 0 0-.7Z"]), Jl = /* @__PURE__ */ j.createContext(void 0);
function Yl() {
	return j.useContext(Jl);
}
var Xl = /* @__PURE__ */ j.forwardRef((e, t) => /* @__PURE__ */ j.createElement(Jl.Provider, { value: t }, e.children));
Xl.displayName = "MotionRefForwarder";
var Zl = (e) => /* @__PURE__ */ j.createElement(Jl.Provider, { value: void 0 }, e.children);
Zl.displayName = "MotionRefForwarderReset";
//#endregion
//#region node_modules/@fluentui/react-badge/lib/components/Badge/useBadge.js
var Ql = (e, t) => {
	let { shape: n = "circular", size: r = "medium", iconPosition: i = "before", appearance: a = "filled", color: o = "brand" } = e;
	return {
		shape: n,
		size: r,
		iconPosition: i,
		appearance: a,
		color: o,
		components: {
			root: "div",
			icon: "span"
		},
		root: N(Ti("div", {
			ref: t,
			...e
		}), { elementType: "div" }),
		icon: Gr(e.icon, { elementType: "span" })
	};
}, $l = {
	root: "fui-Badge",
	icon: "fui-Badge__icon"
};
Zc.spacingHorizontalXXS;
var eu = /* @__PURE__ */ Rr("r1iycov", "r115jdol", [
	".r1iycov{display:inline-flex;box-sizing:border-box;align-items:center;justify-content:center;position:relative;font-family:var(--fontFamilyBase);font-size:var(--fontSizeBase200);font-weight:var(--fontWeightSemibold);line-height:var(--lineHeightBase200);height:20px;min-width:20px;padding:0 calc(var(--spacingHorizontalXS) + var(--spacingHorizontalXXS));border-radius:var(--borderRadiusCircular);border-color:var(--colorTransparentStroke);}",
	".r1iycov::after{content:\"\";position:absolute;top:0;left:0;bottom:0;right:0;border-style:solid;border-color:inherit;border-width:var(--strokeWidthThin);border-radius:inherit;}",
	".r115jdol{display:inline-flex;box-sizing:border-box;align-items:center;justify-content:center;position:relative;font-family:var(--fontFamilyBase);font-size:var(--fontSizeBase200);font-weight:var(--fontWeightSemibold);line-height:var(--lineHeightBase200);height:20px;min-width:20px;padding:0 calc(var(--spacingHorizontalXS) + var(--spacingHorizontalXXS));border-radius:var(--borderRadiusCircular);border-color:var(--colorTransparentStroke);}",
	".r115jdol::after{content:\"\";position:absolute;top:0;right:0;bottom:0;left:0;border-style:solid;border-color:inherit;border-width:var(--strokeWidthThin);border-radius:inherit;}"
]), tu = /* @__PURE__ */ M({
	fontSmallToTiny: {
		Bahqtrf: "fk6fouc",
		Be2twd7: "f13mqy1h",
		Bhrd7zp: "fl43uef",
		Bg96gwp: "fcpl73t"
	},
	tiny: {
		a9b677: "f16dn6v3",
		Bqenvij: "f3mu39s",
		Be2twd7: "f130uwy9",
		Bg96gwp: "fod1mrr",
		Bf4jedk: "f18p0k4z",
		Byoj8tv: 0,
		uwmqm3: 0,
		z189sj: 0,
		z8tnut: 0,
		B0ocmuz: "f19jm9xf"
	},
	"extra-small": {
		a9b677: "fpd43o0",
		Bqenvij: "f30q22z",
		Be2twd7: "f1tccstq",
		Bg96gwp: "f1y3arg5",
		Bf4jedk: "f18p0k4z",
		Byoj8tv: 0,
		uwmqm3: 0,
		z189sj: 0,
		z8tnut: 0,
		B0ocmuz: "f19jm9xf"
	},
	small: {
		Bf4jedk: "fq2vo04",
		Bqenvij: "fd461yt",
		Byoj8tv: 0,
		uwmqm3: 0,
		z189sj: 0,
		z8tnut: 0,
		B0ocmuz: "fupdldz"
	},
	medium: {},
	large: {
		Bf4jedk: "f17fgpbq",
		Bqenvij: "frvgh55",
		Byoj8tv: 0,
		uwmqm3: 0,
		z189sj: 0,
		z8tnut: 0,
		B0ocmuz: "f1996nqw"
	},
	"extra-large": {
		Bf4jedk: "fwbmr0d",
		Bqenvij: "f1d2rq10",
		Byoj8tv: 0,
		uwmqm3: 0,
		z189sj: 0,
		z8tnut: 0,
		B0ocmuz: "fty64o7"
	},
	square: {
		Beyfa6y: 0,
		Bbmb7ep: 0,
		Btl43ni: 0,
		B7oj6ja: 0,
		Dimara: "f1fabniw"
	},
	rounded: {
		Beyfa6y: 0,
		Bbmb7ep: 0,
		Btl43ni: 0,
		B7oj6ja: 0,
		Dimara: "ft85np5"
	},
	roundedSmallToTiny: {
		Beyfa6y: 0,
		Bbmb7ep: 0,
		Btl43ni: 0,
		B7oj6ja: 0,
		Dimara: "fq9zq91"
	},
	circular: {},
	borderGhost: { ap17g6: "f10ludwy" },
	filled: {},
	"filled-brand": {
		De3pzq: "ffp7eso",
		sj55zd: "f1phragk"
	},
	"filled-danger": {
		De3pzq: "fdl5y0r",
		sj55zd: "f1phragk"
	},
	"filled-important": {
		De3pzq: "f1c73kur",
		sj55zd: "fr0bkrk"
	},
	"filled-informative": {
		De3pzq: "f3vzo32",
		sj55zd: "f11d4kpn"
	},
	"filled-severe": {
		De3pzq: "f1s438gw",
		sj55zd: "f1phragk"
	},
	"filled-subtle": {
		De3pzq: "fxugw4r",
		sj55zd: "f19n0e5"
	},
	"filled-success": {
		De3pzq: "flxk52p",
		sj55zd: "f1phragk"
	},
	"filled-warning": {
		De3pzq: "ffq97bm",
		sj55zd: "ff5vbop"
	},
	ghost: {},
	"ghost-brand": { sj55zd: "f16muhyy" },
	"ghost-danger": { sj55zd: "f1whyuy6" },
	"ghost-important": { sj55zd: "f19n0e5" },
	"ghost-informative": { sj55zd: "f11d4kpn" },
	"ghost-severe": { sj55zd: "f1l8vj45" },
	"ghost-subtle": { sj55zd: "fonrgv7" },
	"ghost-success": { sj55zd: "f1m7fhi8" },
	"ghost-warning": { sj55zd: "fpti2h4" },
	outline: {
		g2u3we: "f23ftbb",
		h3c5rm: ["f1gkuv52", "f1p1bl80"],
		B9xav0g: "fioka3i",
		zhjwy3: ["f1p1bl80", "f1gkuv52"]
	},
	"outline-brand": { sj55zd: "f16muhyy" },
	"outline-danger": {
		sj55zd: "f1whyuy6",
		g2u3we: "fyqpifd",
		h3c5rm: ["f3ukxca", "f1k7dugc"],
		B9xav0g: "f1njxb2b",
		zhjwy3: ["f1k7dugc", "f3ukxca"]
	},
	"outline-important": {
		sj55zd: "f11d4kpn",
		g2u3we: "fq0vr37",
		h3c5rm: ["f1byw159", "f11cr0be"],
		B9xav0g: "f1c1zstj",
		zhjwy3: ["f11cr0be", "f1byw159"]
	},
	"outline-informative": {
		sj55zd: "f11d4kpn",
		g2u3we: "f68mrw8",
		h3c5rm: ["f7pw515", "fw35ms5"],
		B9xav0g: "frpde29",
		zhjwy3: ["fw35ms5", "f7pw515"]
	},
	"outline-severe": { sj55zd: "f1l8vj45" },
	"outline-subtle": { sj55zd: "fonrgv7" },
	"outline-success": {
		sj55zd: "f1m7fhi8",
		g2u3we: "f1mmhl11",
		h3c5rm: ["f1tjpp2f", "f1ocn5n7"],
		B9xav0g: "f1gjv25d",
		zhjwy3: ["f1ocn5n7", "f1tjpp2f"]
	},
	"outline-warning": { sj55zd: "fpti2h4" },
	tint: {},
	"tint-brand": {
		De3pzq: "f16xkysk",
		sj55zd: "faj9fo0",
		g2u3we: "f161y7kd",
		h3c5rm: ["f1c8dzaj", "f1sl6hi9"],
		B9xav0g: "f1619yhw",
		zhjwy3: ["f1sl6hi9", "f1c8dzaj"]
	},
	"tint-danger": {
		De3pzq: "ff0poqj",
		sj55zd: "f1hcrxcs",
		g2u3we: "f1oqjm8o",
		h3c5rm: ["fkgrb8g", "frb5wm0"],
		B9xav0g: "f1iai1ph",
		zhjwy3: ["frb5wm0", "fkgrb8g"]
	},
	"tint-important": {
		De3pzq: "f945g0u",
		sj55zd: "fr0bkrk",
		g2u3we: "fghlq4f",
		h3c5rm: ["f1gn591s", "fjscplz"],
		B9xav0g: "fb073pr",
		zhjwy3: ["fjscplz", "f1gn591s"]
	},
	"tint-informative": {
		De3pzq: "f1ctqxl6",
		sj55zd: "f11d4kpn",
		g2u3we: "f68mrw8",
		h3c5rm: ["f7pw515", "fw35ms5"],
		B9xav0g: "frpde29",
		zhjwy3: ["fw35ms5", "f7pw515"]
	},
	"tint-severe": {
		De3pzq: "f1xzsg4",
		sj55zd: "f1k5f75o",
		g2u3we: "fxy9dsj",
		h3c5rm: ["f54u6j2", "fcm23ze"],
		B9xav0g: "f4vf0uq",
		zhjwy3: ["fcm23ze", "f54u6j2"]
	},
	"tint-subtle": {
		De3pzq: "fxugw4r",
		sj55zd: "f11d4kpn",
		g2u3we: "f68mrw8",
		h3c5rm: ["f7pw515", "fw35ms5"],
		B9xav0g: "frpde29",
		zhjwy3: ["fw35ms5", "f7pw515"]
	},
	"tint-success": {
		De3pzq: "f2vsrz6",
		sj55zd: "ffmvakt",
		g2u3we: "fdmic9h",
		h3c5rm: ["f196y6m", "fetptd8"],
		B9xav0g: "f1pev5xq",
		zhjwy3: ["fetptd8", "f196y6m"]
	},
	"tint-warning": {
		De3pzq: "f10s6hli",
		sj55zd: "f42v8de",
		g2u3we: "fn9i3n",
		h3c5rm: ["f1aw8cx4", "f51if14"],
		B9xav0g: "fvq8iai",
		zhjwy3: ["f51if14", "f1aw8cx4"]
	}
}, { d: [
	".fk6fouc{font-family:var(--fontFamilyBase);}",
	".f13mqy1h{font-size:var(--fontSizeBase100);}",
	".fl43uef{font-weight:var(--fontWeightSemibold);}",
	".fcpl73t{line-height:var(--lineHeightBase100);}",
	".f16dn6v3{width:6px;}",
	".f3mu39s{height:6px;}",
	".f130uwy9{font-size:4px;}",
	".fod1mrr{line-height:4px;}",
	".f18p0k4z{min-width:unset;}",
	[".f19jm9xf{padding:unset;}", { p: -1 }],
	".fpd43o0{width:10px;}",
	".f30q22z{height:10px;}",
	".f1tccstq{font-size:6px;}",
	".f1y3arg5{line-height:6px;}",
	[".f19jm9xf{padding:unset;}", { p: -1 }],
	".fq2vo04{min-width:16px;}",
	".fd461yt{height:16px;}",
	[".fupdldz{padding:0 calc(var(--spacingHorizontalXXS) + var(--spacingHorizontalXXS));}", { p: -1 }],
	".f17fgpbq{min-width:24px;}",
	".frvgh55{height:24px;}",
	[".f1996nqw{padding:0 calc(var(--spacingHorizontalXS) + var(--spacingHorizontalXXS));}", { p: -1 }],
	".fwbmr0d{min-width:32px;}",
	".f1d2rq10{height:32px;}",
	[".fty64o7{padding:0 calc(var(--spacingHorizontalSNudge) + var(--spacingHorizontalXXS));}", { p: -1 }],
	[".f1fabniw{border-radius:var(--borderRadiusNone);}", { p: -1 }],
	[".ft85np5{border-radius:var(--borderRadiusMedium);}", { p: -1 }],
	[".fq9zq91{border-radius:var(--borderRadiusSmall);}", { p: -1 }],
	".f10ludwy::after{display:none;}",
	".ffp7eso{background-color:var(--colorBrandBackground);}",
	".f1phragk{color:var(--colorNeutralForegroundOnBrand);}",
	".fdl5y0r{background-color:var(--colorPaletteRedBackground3);}",
	".f1c73kur{background-color:var(--colorNeutralForeground1);}",
	".fr0bkrk{color:var(--colorNeutralBackground1);}",
	".f3vzo32{background-color:var(--colorNeutralBackground5);}",
	".f11d4kpn{color:var(--colorNeutralForeground3);}",
	".f1s438gw{background-color:var(--colorPaletteDarkOrangeBackground3);}",
	".fxugw4r{background-color:var(--colorNeutralBackground1);}",
	".f19n0e5{color:var(--colorNeutralForeground1);}",
	".flxk52p{background-color:var(--colorPaletteGreenBackground3);}",
	".ffq97bm{background-color:var(--colorPaletteYellowBackground3);}",
	".ff5vbop{color:var(--colorNeutralForeground1Static);}",
	".f16muhyy{color:var(--colorBrandForeground1);}",
	".f1whyuy6{color:var(--colorPaletteRedForeground3);}",
	".f1l8vj45{color:var(--colorPaletteDarkOrangeForeground3);}",
	".fonrgv7{color:var(--colorNeutralForegroundStaticInverted);}",
	".f1m7fhi8{color:var(--colorPaletteGreenForeground3);}",
	".fpti2h4{color:var(--colorPaletteYellowForeground2);}",
	".f23ftbb{border-top-color:currentColor;}",
	".f1gkuv52{border-right-color:currentColor;}",
	".f1p1bl80{border-left-color:currentColor;}",
	".fioka3i{border-bottom-color:currentColor;}",
	".fyqpifd{border-top-color:var(--colorPaletteRedBorder2);}",
	".f3ukxca{border-right-color:var(--colorPaletteRedBorder2);}",
	".f1k7dugc{border-left-color:var(--colorPaletteRedBorder2);}",
	".f1njxb2b{border-bottom-color:var(--colorPaletteRedBorder2);}",
	".fq0vr37{border-top-color:var(--colorNeutralStrokeAccessible);}",
	".f1byw159{border-right-color:var(--colorNeutralStrokeAccessible);}",
	".f11cr0be{border-left-color:var(--colorNeutralStrokeAccessible);}",
	".f1c1zstj{border-bottom-color:var(--colorNeutralStrokeAccessible);}",
	".f68mrw8{border-top-color:var(--colorNeutralStroke2);}",
	".f7pw515{border-right-color:var(--colorNeutralStroke2);}",
	".fw35ms5{border-left-color:var(--colorNeutralStroke2);}",
	".frpde29{border-bottom-color:var(--colorNeutralStroke2);}",
	".f1mmhl11{border-top-color:var(--colorPaletteGreenBorder2);}",
	".f1tjpp2f{border-right-color:var(--colorPaletteGreenBorder2);}",
	".f1ocn5n7{border-left-color:var(--colorPaletteGreenBorder2);}",
	".f1gjv25d{border-bottom-color:var(--colorPaletteGreenBorder2);}",
	".f16xkysk{background-color:var(--colorBrandBackground2);}",
	".faj9fo0{color:var(--colorBrandForeground2);}",
	".f161y7kd{border-top-color:var(--colorBrandStroke2);}",
	".f1c8dzaj{border-right-color:var(--colorBrandStroke2);}",
	".f1sl6hi9{border-left-color:var(--colorBrandStroke2);}",
	".f1619yhw{border-bottom-color:var(--colorBrandStroke2);}",
	".ff0poqj{background-color:var(--colorPaletteRedBackground1);}",
	".f1hcrxcs{color:var(--colorPaletteRedForeground1);}",
	".f1oqjm8o{border-top-color:var(--colorPaletteRedBorder1);}",
	".fkgrb8g{border-right-color:var(--colorPaletteRedBorder1);}",
	".frb5wm0{border-left-color:var(--colorPaletteRedBorder1);}",
	".f1iai1ph{border-bottom-color:var(--colorPaletteRedBorder1);}",
	".f945g0u{background-color:var(--colorNeutralForeground3);}",
	".fghlq4f{border-top-color:var(--colorTransparentStroke);}",
	".f1gn591s{border-right-color:var(--colorTransparentStroke);}",
	".fjscplz{border-left-color:var(--colorTransparentStroke);}",
	".fb073pr{border-bottom-color:var(--colorTransparentStroke);}",
	".f1ctqxl6{background-color:var(--colorNeutralBackground4);}",
	".f1xzsg4{background-color:var(--colorPaletteDarkOrangeBackground1);}",
	".f1k5f75o{color:var(--colorPaletteDarkOrangeForeground1);}",
	".fxy9dsj{border-top-color:var(--colorPaletteDarkOrangeBorder1);}",
	".f54u6j2{border-right-color:var(--colorPaletteDarkOrangeBorder1);}",
	".fcm23ze{border-left-color:var(--colorPaletteDarkOrangeBorder1);}",
	".f4vf0uq{border-bottom-color:var(--colorPaletteDarkOrangeBorder1);}",
	".f2vsrz6{background-color:var(--colorPaletteGreenBackground1);}",
	".ffmvakt{color:var(--colorPaletteGreenForeground1);}",
	".fdmic9h{border-top-color:var(--colorPaletteGreenBorder1);}",
	".f196y6m{border-right-color:var(--colorPaletteGreenBorder1);}",
	".fetptd8{border-left-color:var(--colorPaletteGreenBorder1);}",
	".f1pev5xq{border-bottom-color:var(--colorPaletteGreenBorder1);}",
	".f10s6hli{background-color:var(--colorPaletteYellowBackground1);}",
	".f42v8de{color:var(--colorPaletteYellowForeground1);}",
	".fn9i3n{border-top-color:var(--colorPaletteYellowBorder1);}",
	".f1aw8cx4{border-right-color:var(--colorPaletteYellowBorder1);}",
	".f51if14{border-left-color:var(--colorPaletteYellowBorder1);}",
	".fvq8iai{border-bottom-color:var(--colorPaletteYellowBorder1);}"
] }), nu = /* @__PURE__ */ Rr("rttl5z0", null, [".rttl5z0{display:flex;line-height:1;margin:0 calc(-1 * var(--spacingHorizontalXXS));font-size:12px;}"]), ru = /* @__PURE__ */ M({
	beforeText: { t21cq0: ["f1t8l4o1", "f11juvx6"] },
	afterText: { Frg6f3: ["f11juvx6", "f1t8l4o1"] },
	beforeTextXL: { t21cq0: ["f1rs9grm", "f1kwmkpi"] },
	afterTextXL: { Frg6f3: ["f1kwmkpi", "f1rs9grm"] },
	tiny: { Be2twd7: "f1tccstq" },
	"extra-small": { Be2twd7: "fnmn6fi" },
	small: { Be2twd7: "f1ugzwwg" },
	medium: {},
	large: { Be2twd7: "f4ybsrx" },
	"extra-large": { Be2twd7: "fe5j1ua" }
}, { d: [
	".f1t8l4o1{margin-right:calc(var(--spacingHorizontalXXS) + var(--spacingHorizontalXXS));}",
	".f11juvx6{margin-left:calc(var(--spacingHorizontalXXS) + var(--spacingHorizontalXXS));}",
	".f1rs9grm{margin-right:calc(var(--spacingHorizontalXS) + var(--spacingHorizontalXXS));}",
	".f1kwmkpi{margin-left:calc(var(--spacingHorizontalXS) + var(--spacingHorizontalXXS));}",
	".f1tccstq{font-size:6px;}",
	".fnmn6fi{font-size:10px;}",
	".f1ugzwwg{font-size:12px;}",
	".f4ybsrx{font-size:16px;}",
	".fe5j1ua{font-size:20px;}"
] }), iu = (e) => {
	"use no memo";
	let t = eu(), n = tu(), r = e.size === "small" || e.size === "extra-small" || e.size === "tiny";
	e.root.className = k($l.root, t, r && n.fontSmallToTiny, n[e.size], n[e.shape], e.shape === "rounded" && r && n.roundedSmallToTiny, e.appearance === "ghost" && n.borderGhost, n[e.appearance], n[`${e.appearance}-${e.color}`], e.root.className);
	let i = nu(), a = ru();
	if (e.icon) {
		let t;
		j.Children.toArray(e.root.children).length > 0 && (t = e.size === "extra-large" ? e.iconPosition === "after" ? a.afterTextXL : a.beforeTextXL : e.iconPosition === "after" ? a.afterText : a.beforeText), e.icon.className = k($l.icon, i, t, a[e.size], e.icon.className);
	}
	return e;
}, au = (e) => /* @__PURE__ */ Oa(e.root, { children: [
	e.iconPosition === "before" && e.icon && /* @__PURE__ */ z(e.icon, {}),
	e.root.children,
	e.iconPosition === "after" && e.icon && /* @__PURE__ */ z(e.icon, {})
] }), ou = /* @__PURE__ */ j.forwardRef((e, t) => {
	let n = Ql(e, t);
	return iu(n), Vi("useBadgeStyles_unstable")(n), au(n);
});
ou.displayName = "Badge";
//#endregion
//#region node_modules/@fluentui/react-positioning/lib/constants.js
var su = "data-popper-is-intersecting", cu = "data-popper-escaped", lu = "data-popper-reference-hidden", uu = "data-popper-placement", du = "fui-positioningend", fu = ({ options: e }) => e, pu = j.createContext(void 0);
pu.Provider;
var mu = () => j.useContext(pu) ?? fu, hu = [
	"top",
	"right",
	"bottom",
	"left"
], gu = Math.min, _u = Math.max, vu = Math.round, yu = (e) => ({
	x: e,
	y: e
}), bu = {
	left: "right",
	right: "left",
	bottom: "top",
	top: "bottom"
};
function xu(e, t, n) {
	return _u(e, gu(t, n));
}
function Su(e, t) {
	return typeof e == "function" ? e(t) : e;
}
function Cu(e) {
	return e.split("-")[0];
}
function wu(e) {
	return e.split("-")[1];
}
function Tu(e) {
	return e === "x" ? "y" : "x";
}
function Eu(e) {
	return e === "y" ? "height" : "width";
}
function Du(e) {
	let t = e[0];
	return t === "t" || t === "b" ? "y" : "x";
}
function Ou(e) {
	return Tu(Du(e));
}
function ku(e, t, n) {
	n === void 0 && (n = !1);
	let r = wu(e), i = Ou(e), a = Eu(i), o = i === "x" ? r === (n ? "end" : "start") ? "right" : "left" : r === "start" ? "bottom" : "top";
	return t.reference[a] > t.floating[a] && (o = Ru(o)), [o, Ru(o)];
}
function Au(e) {
	let t = Ru(e);
	return [
		ju(e),
		t,
		ju(t)
	];
}
function ju(e) {
	return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
var Mu = ["left", "right"], Nu = ["right", "left"], Pu = ["top", "bottom"], Fu = ["bottom", "top"];
function Iu(e, t, n) {
	switch (e) {
		case "top":
		case "bottom": return n ? t ? Nu : Mu : t ? Mu : Nu;
		case "left":
		case "right": return t ? Pu : Fu;
		default: return [];
	}
}
function Lu(e, t, n, r) {
	let i = wu(e), a = Iu(Cu(e), n === "start", r);
	return i && (a = a.map((e) => e + "-" + i), t && (a = a.concat(a.map(ju)))), a;
}
function Ru(e) {
	let t = Cu(e);
	return bu[t] + e.slice(t.length);
}
function zu(e) {
	return {
		top: 0,
		right: 0,
		bottom: 0,
		left: 0,
		...e
	};
}
function Bu(e) {
	return typeof e == "number" ? {
		top: e,
		right: e,
		bottom: e,
		left: e
	} : zu(e);
}
function Vu(e) {
	let { x: t, y: n, width: r, height: i } = e;
	return {
		width: r,
		height: i,
		top: n,
		left: t,
		right: t + r,
		bottom: n + i,
		x: t,
		y: n
	};
}
//#endregion
//#region node_modules/@floating-ui/core/dist/floating-ui.core.mjs
function Hu(e, t, n) {
	let { reference: r, floating: i } = e, a = Du(t), o = Ou(t), s = Eu(o), c = Cu(t), l = a === "y", u = r.x + r.width / 2 - i.width / 2, d = r.y + r.height / 2 - i.height / 2, f = r[s] / 2 - i[s] / 2, p;
	switch (c) {
		case "top":
			p = {
				x: u,
				y: r.y - i.height
			};
			break;
		case "bottom":
			p = {
				x: u,
				y: r.y + r.height
			};
			break;
		case "right":
			p = {
				x: r.x + r.width,
				y: d
			};
			break;
		case "left":
			p = {
				x: r.x - i.width,
				y: d
			};
			break;
		default: p = {
			x: r.x,
			y: r.y
		};
	}
	switch (wu(t)) {
		case "start":
			p[o] -= f * (n && l ? -1 : 1);
			break;
		case "end":
			p[o] += f * (n && l ? -1 : 1);
			break;
	}
	return p;
}
async function Uu(e, t) {
	t === void 0 && (t = {});
	let { x: n, y: r, platform: i, rects: a, elements: o, strategy: s } = e, { boundary: c = "clippingAncestors", rootBoundary: l = "viewport", elementContext: u = "floating", altBoundary: d = !1, padding: f = 0 } = Su(t, e), p = Bu(f), m = o[d ? u === "floating" ? "reference" : "floating" : u], h = Vu(await i.getClippingRect({
		element: await (i.isElement == null ? void 0 : i.isElement(m)) ?? !0 ? m : m.contextElement || await (i.getDocumentElement == null ? void 0 : i.getDocumentElement(o.floating)),
		boundary: c,
		rootBoundary: l,
		strategy: s
	})), g = u === "floating" ? {
		x: n,
		y: r,
		width: a.floating.width,
		height: a.floating.height
	} : a.reference, _ = await (i.getOffsetParent == null ? void 0 : i.getOffsetParent(o.floating)), v = await (i.isElement == null ? void 0 : i.isElement(_)) && await (i.getScale == null ? void 0 : i.getScale(_)) || {
		x: 1,
		y: 1
	}, y = Vu(i.convertOffsetParentRelativeRectToViewportRelativeRect ? await i.convertOffsetParentRelativeRectToViewportRelativeRect({
		elements: o,
		rect: g,
		offsetParent: _,
		strategy: s
	}) : g);
	return {
		top: (h.top - y.top + p.top) / v.y,
		bottom: (y.bottom - h.bottom + p.bottom) / v.y,
		left: (h.left - y.left + p.left) / v.x,
		right: (y.right - h.right + p.right) / v.x
	};
}
var Wu = 50, Gu = async (e, t, n) => {
	let { placement: r = "bottom", strategy: i = "absolute", middleware: a = [], platform: o } = n, s = o.detectOverflow ? o : {
		...o,
		detectOverflow: Uu
	}, c = await (o.isRTL == null ? void 0 : o.isRTL(t)), l = await o.getElementRects({
		reference: e,
		floating: t,
		strategy: i
	}), { x: u, y: d } = Hu(l, r, c), f = r, p = 0, m = {};
	for (let n = 0; n < a.length; n++) {
		let h = a[n];
		if (!h) continue;
		let { name: g, fn: _ } = h, { x: v, y, data: b, reset: x } = await _({
			x: u,
			y: d,
			initialPlacement: r,
			placement: f,
			strategy: i,
			middlewareData: m,
			rects: l,
			platform: s,
			elements: {
				reference: e,
				floating: t
			}
		});
		u = v ?? u, d = y ?? d, m[g] = {
			...m[g],
			...b
		}, x && p < Wu && (p++, typeof x == "object" && (x.placement && (f = x.placement), x.rects && (l = x.rects === !0 ? await o.getElementRects({
			reference: e,
			floating: t,
			strategy: i
		}) : x.rects), {x: u, y: d} = Hu(l, f, c)), n = -1);
	}
	return {
		x: u,
		y: d,
		placement: f,
		strategy: i,
		middlewareData: m
	};
}, X = (e) => ({
	name: "arrow",
	options: e,
	async fn(t) {
		let { x: n, y: r, placement: i, rects: a, platform: o, elements: s, middlewareData: c } = t, { element: l, padding: u = 0 } = Su(e, t) || {};
		if (l == null) return {};
		let d = Bu(u), f = {
			x: n,
			y: r
		}, p = Ou(i), m = Eu(p), h = await o.getDimensions(l), g = p === "y", _ = g ? "top" : "left", v = g ? "bottom" : "right", y = g ? "clientHeight" : "clientWidth", b = a.reference[m] + a.reference[p] - f[p] - a.floating[m], x = f[p] - a.reference[p], S = await (o.getOffsetParent == null ? void 0 : o.getOffsetParent(l)), C = S ? S[y] : 0;
		(!C || !await (o.isElement == null ? void 0 : o.isElement(S))) && (C = s.floating[y] || a.floating[m]);
		let w = b / 2 - x / 2, ee = C / 2 - h[m] / 2 - 1, te = gu(d[_], ee), ne = gu(d[v], ee), T = te, re = C - h[m] - ne, ie = C / 2 - h[m] / 2 + w, ae = xu(T, ie, re), oe = !c.arrow && wu(i) != null && ie !== ae && a.reference[m] / 2 - (ie < T ? te : ne) - h[m] / 2 < 0, se = oe ? ie < T ? ie - T : ie - re : 0;
		return {
			[p]: f[p] + se,
			data: {
				[p]: ae,
				centerOffset: ie - ae - se,
				...oe && { alignmentOffset: se }
			},
			reset: oe
		};
	}
}), Ku = function(e) {
	return e === void 0 && (e = {}), {
		name: "flip",
		options: e,
		async fn(t) {
			var n;
			let { placement: r, middlewareData: i, rects: a, initialPlacement: o, platform: s, elements: c } = t, { mainAxis: l = !0, crossAxis: u = !0, fallbackPlacements: d, fallbackStrategy: f = "bestFit", fallbackAxisSideDirection: p = "none", flipAlignment: m = !0, ...h } = Su(e, t);
			if ((n = i.arrow) != null && n.alignmentOffset) return {};
			let g = Cu(r), _ = Du(o), v = Cu(o) === o, y = await (s.isRTL == null ? void 0 : s.isRTL(c.floating)), b = d || (v || !m ? [Ru(o)] : Au(o)), x = p !== "none";
			!d && x && b.push(...Lu(o, m, p, y));
			let S = [o, ...b], C = await s.detectOverflow(t, h), w = [], ee = i.flip?.overflows || [];
			if (l && w.push(C[g]), u) {
				let e = ku(r, a, y);
				w.push(C[e[0]], C[e[1]]);
			}
			if (ee = [...ee, {
				placement: r,
				overflows: w
			}], !w.every((e) => e <= 0)) {
				let e = (i.flip?.index || 0) + 1, t = S[e];
				if (t && (!(u === "alignment" && _ !== Du(t)) || ee.every((e) => Du(e.placement) === _ ? e.overflows[0] > 0 : !0))) return {
					data: {
						index: e,
						overflows: ee
					},
					reset: { placement: t }
				};
				let n = ee.filter((e) => e.overflows[0] <= 0).sort((e, t) => e.overflows[1] - t.overflows[1])[0]?.placement;
				if (!n) switch (f) {
					case "bestFit": {
						let e = ee.filter((e) => {
							if (x) {
								let t = Du(e.placement);
								return t === _ || t === "y";
							}
							return !0;
						}).map((e) => [e.placement, e.overflows.filter((e) => e > 0).reduce((e, t) => e + t, 0)]).sort((e, t) => e[1] - t[1])[0]?.[0];
						e && (n = e);
						break;
					}
					case "initialPlacement":
						n = o;
						break;
				}
				if (r !== n) return { reset: { placement: n } };
			}
			return {};
		}
	};
};
function qu(e, t) {
	return {
		top: e.top - t.height,
		right: e.right - t.width,
		bottom: e.bottom - t.height,
		left: e.left - t.width
	};
}
function Ju(e) {
	return hu.some((t) => e[t] >= 0);
}
var Yu = function(e) {
	return e === void 0 && (e = {}), {
		name: "hide",
		options: e,
		async fn(t) {
			let { rects: n, platform: r } = t, { strategy: i = "referenceHidden", ...a } = Su(e, t);
			switch (i) {
				case "referenceHidden": {
					let e = qu(await r.detectOverflow(t, {
						...a,
						elementContext: "reference"
					}), n.reference);
					return { data: {
						referenceHiddenOffsets: e,
						referenceHidden: Ju(e)
					} };
				}
				case "escaped": {
					let e = qu(await r.detectOverflow(t, {
						...a,
						altBoundary: !0
					}), n.floating);
					return { data: {
						escapedOffsets: e,
						escaped: Ju(e)
					} };
				}
				default: return {};
			}
		}
	};
}, Xu = /* @__PURE__ */ new Set(["left", "top"]);
async function Zu(e, t) {
	let { placement: n, platform: r, elements: i } = e, a = await (r.isRTL == null ? void 0 : r.isRTL(i.floating)), o = Cu(n), s = wu(n), c = Du(n) === "y", l = Xu.has(o) ? -1 : 1, u = a && c ? -1 : 1, d = Su(t, e), { mainAxis: f, crossAxis: p, alignmentAxis: m } = typeof d == "number" ? {
		mainAxis: d,
		crossAxis: 0,
		alignmentAxis: null
	} : {
		mainAxis: d.mainAxis || 0,
		crossAxis: d.crossAxis || 0,
		alignmentAxis: d.alignmentAxis
	};
	return s && typeof m == "number" && (p = s === "end" ? m * -1 : m), c ? {
		x: p * u,
		y: f * l
	} : {
		x: f * l,
		y: p * u
	};
}
var Qu = function(e) {
	return e === void 0 && (e = 0), {
		name: "offset",
		options: e,
		async fn(t) {
			var n;
			let { x: r, y: i, placement: a, middlewareData: o } = t, s = await Zu(t, e);
			return a === o.offset?.placement && (n = o.arrow) != null && n.alignmentOffset ? {} : {
				x: r + s.x,
				y: i + s.y,
				data: {
					...s,
					placement: a
				}
			};
		}
	};
}, $u = function(e) {
	return e === void 0 && (e = {}), {
		name: "shift",
		options: e,
		async fn(t) {
			let { x: n, y: r, placement: i, platform: a } = t, { mainAxis: o = !0, crossAxis: s = !1, limiter: c = { fn: (e) => {
				let { x: t, y: n } = e;
				return {
					x: t,
					y: n
				};
			} }, ...l } = Su(e, t), u = {
				x: n,
				y: r
			}, d = await a.detectOverflow(t, l), f = Du(Cu(i)), p = Tu(f), m = u[p], h = u[f];
			if (o) {
				let e = p === "y" ? "top" : "left", t = p === "y" ? "bottom" : "right", n = m + d[e], r = m - d[t];
				m = xu(n, m, r);
			}
			if (s) {
				let e = f === "y" ? "top" : "left", t = f === "y" ? "bottom" : "right", n = h + d[e], r = h - d[t];
				h = xu(n, h, r);
			}
			let g = c.fn({
				...t,
				[p]: m,
				[f]: h
			});
			return {
				...g,
				data: {
					x: g.x - n,
					y: g.y - r,
					enabled: {
						[p]: o,
						[f]: s
					}
				}
			};
		}
	};
}, ed = function(e) {
	return e === void 0 && (e = {}), {
		options: e,
		fn(t) {
			let { x: n, y: r, placement: i, rects: a, middlewareData: o } = t, { offset: s = 0, mainAxis: c = !0, crossAxis: l = !0 } = Su(e, t), u = {
				x: n,
				y: r
			}, d = Du(i), f = Tu(d), p = u[f], m = u[d], h = Su(s, t), g = typeof h == "number" ? {
				mainAxis: h,
				crossAxis: 0
			} : {
				mainAxis: 0,
				crossAxis: 0,
				...h
			};
			if (c) {
				let e = f === "y" ? "height" : "width", t = a.reference[f] - a.floating[e] + g.mainAxis, n = a.reference[f] + a.reference[e] - g.mainAxis;
				p < t ? p = t : p > n && (p = n);
			}
			if (l) {
				let e = f === "y" ? "width" : "height", t = Xu.has(Cu(i)), n = a.reference[d] - a.floating[e] + (t && o.offset?.[d] || 0) + (t ? 0 : g.crossAxis), r = a.reference[d] + a.reference[e] + (t ? 0 : o.offset?.[d] || 0) - (t ? g.crossAxis : 0);
				m < n ? m = n : m > r && (m = r);
			}
			return {
				[f]: p,
				[d]: m
			};
		}
	};
}, td = function(e) {
	return e === void 0 && (e = {}), {
		name: "size",
		options: e,
		async fn(t) {
			var n, r;
			let { placement: i, rects: a, platform: o, elements: s } = t, { apply: c = () => {}, ...l } = Su(e, t), u = await o.detectOverflow(t, l), d = Cu(i), f = wu(i), p = Du(i) === "y", { width: m, height: h } = a.floating, g, _;
			d === "top" || d === "bottom" ? (g = d, _ = f === (await (o.isRTL == null ? void 0 : o.isRTL(s.floating)) ? "start" : "end") ? "left" : "right") : (_ = d, g = f === "end" ? "top" : "bottom");
			let v = h - u.top - u.bottom, y = m - u.left - u.right, b = gu(h - u[g], v), x = gu(m - u[_], y), S = !t.middlewareData.shift, C = b, w = x;
			if ((n = t.middlewareData.shift) != null && n.enabled.x && (w = y), (r = t.middlewareData.shift) != null && r.enabled.y && (C = v), S && !f) {
				let e = _u(u.left, 0), t = _u(u.right, 0), n = _u(u.top, 0), r = _u(u.bottom, 0);
				p ? w = m - 2 * (e !== 0 || t !== 0 ? e + t : _u(u.left, u.right)) : C = h - 2 * (n !== 0 || r !== 0 ? n + r : _u(u.top, u.bottom));
			}
			await c({
				...t,
				availableWidth: w,
				availableHeight: C
			});
			let ee = await o.getDimensions(s.floating);
			return m !== ee.width || h !== ee.height ? { reset: { rects: !0 } } : {};
		}
	};
};
//#endregion
//#region node_modules/@floating-ui/utils/dist/floating-ui.utils.dom.mjs
function nd() {
	return typeof window < "u";
}
function rd(e) {
	return od(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function id(e) {
	var t;
	return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function ad(e) {
	return ((od(e) ? e.ownerDocument : e.document) || window.document)?.documentElement;
}
function od(e) {
	return nd() ? e instanceof Node || e instanceof id(e).Node : !1;
}
function sd(e) {
	return nd() ? e instanceof Element || e instanceof id(e).Element : !1;
}
function cd(e) {
	return nd() ? e instanceof HTMLElement || e instanceof id(e).HTMLElement : !1;
}
function ld(e) {
	return !nd() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof id(e).ShadowRoot;
}
function ud(e) {
	let { overflow: t, overflowX: n, overflowY: r, display: i } = Z(e);
	return /auto|scroll|overlay|hidden|clip/.test(t + r + n) && i !== "inline" && i !== "contents";
}
function dd(e) {
	return /^(table|td|th)$/.test(rd(e));
}
function fd(e) {
	try {
		if (e.matches(":popover-open")) return !0;
	} catch {}
	try {
		return e.matches(":modal");
	} catch {
		return !1;
	}
}
var pd = /transform|translate|scale|rotate|perspective|filter/, md = /paint|layout|strict|content/, hd = (e) => !!e && e !== "none", gd;
function _d(e) {
	let t = sd(e) ? Z(e) : e;
	return hd(t.transform) || hd(t.translate) || hd(t.scale) || hd(t.rotate) || hd(t.perspective) || !yd() && (hd(t.backdropFilter) || hd(t.filter)) || pd.test(t.willChange || "") || md.test(t.contain || "");
}
function vd(e) {
	let t = Sd(e);
	for (; cd(t) && !bd(t);) {
		if (_d(t)) return t;
		if (fd(t)) return null;
		t = Sd(t);
	}
	return null;
}
function yd() {
	return gd ??= typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none"), gd;
}
function bd(e) {
	return /^(html|body|#document)$/.test(rd(e));
}
function Z(e) {
	return id(e).getComputedStyle(e);
}
function xd(e) {
	return sd(e) ? {
		scrollLeft: e.scrollLeft,
		scrollTop: e.scrollTop
	} : {
		scrollLeft: e.scrollX,
		scrollTop: e.scrollY
	};
}
function Sd(e) {
	if (rd(e) === "html") return e;
	let t = e.assignedSlot || e.parentNode || ld(e) && e.host || ad(e);
	return ld(t) ? t.host : t;
}
function Cd(e) {
	let t = Sd(e);
	return bd(t) ? e.ownerDocument ? e.ownerDocument.body : e.body : cd(t) && ud(t) ? t : Cd(t);
}
function wd(e, t, n) {
	t === void 0 && (t = []), n === void 0 && (n = !0);
	let r = Cd(e), i = r === e.ownerDocument?.body, a = id(r);
	if (i) {
		let e = Td(a);
		return t.concat(a, a.visualViewport || [], ud(r) ? r : [], e && n ? wd(e) : []);
	} else return t.concat(r, wd(r, [], n));
}
function Td(e) {
	return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
//#endregion
//#region node_modules/@floating-ui/dom/dist/floating-ui.dom.mjs
function Ed(e) {
	let t = Z(e), n = parseFloat(t.width) || 0, r = parseFloat(t.height) || 0, i = cd(e), a = i ? e.offsetWidth : n, o = i ? e.offsetHeight : r, s = vu(n) !== a || vu(r) !== o;
	return s && (n = a, r = o), {
		width: n,
		height: r,
		$: s
	};
}
function Dd(e) {
	return sd(e) ? e : e.contextElement;
}
function Od(e) {
	let t = Dd(e);
	if (!cd(t)) return yu(1);
	let n = t.getBoundingClientRect(), { width: r, height: i, $: a } = Ed(t), o = (a ? vu(n.width) : n.width) / r, s = (a ? vu(n.height) : n.height) / i;
	return (!o || !Number.isFinite(o)) && (o = 1), (!s || !Number.isFinite(s)) && (s = 1), {
		x: o,
		y: s
	};
}
var kd = /* @__PURE__ */ yu(0);
function Ad(e) {
	let t = id(e);
	return !yd() || !t.visualViewport ? kd : {
		x: t.visualViewport.offsetLeft,
		y: t.visualViewport.offsetTop
	};
}
function jd(e, t, n) {
	return t === void 0 && (t = !1), !n || t && n !== id(e) ? !1 : t;
}
function Md(e, t, n, r) {
	t === void 0 && (t = !1), n === void 0 && (n = !1);
	let i = e.getBoundingClientRect(), a = Dd(e), o = yu(1);
	t && (r ? sd(r) && (o = Od(r)) : o = Od(e));
	let s = jd(a, n, r) ? Ad(a) : yu(0), c = (i.left + s.x) / o.x, l = (i.top + s.y) / o.y, u = i.width / o.x, d = i.height / o.y;
	if (a) {
		let e = id(a), t = r && sd(r) ? id(r) : r, n = e, i = Td(n);
		for (; i && r && t !== n;) {
			let e = Od(i), t = i.getBoundingClientRect(), r = Z(i), a = t.left + (i.clientLeft + parseFloat(r.paddingLeft)) * e.x, o = t.top + (i.clientTop + parseFloat(r.paddingTop)) * e.y;
			c *= e.x, l *= e.y, u *= e.x, d *= e.y, c += a, l += o, n = id(i), i = Td(n);
		}
	}
	return Vu({
		width: u,
		height: d,
		x: c,
		y: l
	});
}
function Nd(e, t) {
	let n = xd(e).scrollLeft;
	return t ? t.left + n : Md(ad(e)).left + n;
}
function Q(e, t) {
	let n = e.getBoundingClientRect();
	return {
		x: n.left + t.scrollLeft - Nd(e, n),
		y: n.top + t.scrollTop
	};
}
function Pd(e) {
	let { elements: t, rect: n, offsetParent: r, strategy: i } = e, a = i === "fixed", o = ad(r), s = t ? fd(t.floating) : !1;
	if (r === o || s && a) return n;
	let c = {
		scrollLeft: 0,
		scrollTop: 0
	}, l = yu(1), u = yu(0), d = cd(r);
	if ((d || !d && !a) && ((rd(r) !== "body" || ud(o)) && (c = xd(r)), d)) {
		let e = Md(r);
		l = Od(r), u.x = e.x + r.clientLeft, u.y = e.y + r.clientTop;
	}
	let f = o && !d && !a ? Q(o, c) : yu(0);
	return {
		width: n.width * l.x,
		height: n.height * l.y,
		x: n.x * l.x - c.scrollLeft * l.x + u.x + f.x,
		y: n.y * l.y - c.scrollTop * l.y + u.y + f.y
	};
}
function Fd(e) {
	return Array.from(e.getClientRects());
}
function Id(e) {
	let t = ad(e), n = xd(e), r = e.ownerDocument.body, i = _u(t.scrollWidth, t.clientWidth, r.scrollWidth, r.clientWidth), a = _u(t.scrollHeight, t.clientHeight, r.scrollHeight, r.clientHeight), o = -n.scrollLeft + Nd(e), s = -n.scrollTop;
	return Z(r).direction === "rtl" && (o += _u(t.clientWidth, r.clientWidth) - i), {
		width: i,
		height: a,
		x: o,
		y: s
	};
}
var Ld = 25;
function Rd(e, t) {
	let n = id(e), r = ad(e), i = n.visualViewport, a = r.clientWidth, o = r.clientHeight, s = 0, c = 0;
	if (i) {
		a = i.width, o = i.height;
		let e = yd();
		(!e || e && t === "fixed") && (s = i.offsetLeft, c = i.offsetTop);
	}
	let l = Nd(r);
	if (l <= 0) {
		let e = r.ownerDocument, t = e.body, n = getComputedStyle(t), i = e.compatMode === "CSS1Compat" && parseFloat(n.marginLeft) + parseFloat(n.marginRight) || 0, o = Math.abs(r.clientWidth - t.clientWidth - i);
		o <= Ld && (a -= o);
	} else l <= Ld && (a += l);
	return {
		width: a,
		height: o,
		x: s,
		y: c
	};
}
function zd(e, t) {
	let n = Md(e, !0, t === "fixed"), r = n.top + e.clientTop, i = n.left + e.clientLeft, a = cd(e) ? Od(e) : yu(1);
	return {
		width: e.clientWidth * a.x,
		height: e.clientHeight * a.y,
		x: i * a.x,
		y: r * a.y
	};
}
function Bd(e, t, n) {
	let r;
	if (t === "viewport") r = Rd(e, n);
	else if (t === "document") r = Id(ad(e));
	else if (sd(t)) r = zd(t, n);
	else {
		let n = Ad(e);
		r = {
			x: t.x - n.x,
			y: t.y - n.y,
			width: t.width,
			height: t.height
		};
	}
	return Vu(r);
}
function Vd(e, t) {
	let n = Sd(e);
	return n === t || !sd(n) || bd(n) ? !1 : Z(n).position === "fixed" || Vd(n, t);
}
function Hd(e, t) {
	let n = t.get(e);
	if (n) return n;
	let r = wd(e, [], !1).filter((e) => sd(e) && rd(e) !== "body"), i = null, a = Z(e).position === "fixed", o = a ? Sd(e) : e;
	for (; sd(o) && !bd(o);) {
		let t = Z(o), n = _d(o);
		!n && t.position === "fixed" && (i = null), (a ? !n && !i : !n && t.position === "static" && i && (i.position === "absolute" || i.position === "fixed") || ud(o) && !n && Vd(e, o)) ? r = r.filter((e) => e !== o) : i = t, o = Sd(o);
	}
	return t.set(e, r), r;
}
function Ud(e) {
	let { element: t, boundary: n, rootBoundary: r, strategy: i } = e, a = [...n === "clippingAncestors" ? fd(t) ? [] : Hd(t, this._c) : [].concat(n), r], o = Bd(t, a[0], i), s = o.top, c = o.right, l = o.bottom, u = o.left;
	for (let e = 1; e < a.length; e++) {
		let n = Bd(t, a[e], i);
		s = _u(n.top, s), c = gu(n.right, c), l = gu(n.bottom, l), u = _u(n.left, u);
	}
	return {
		width: c - u,
		height: l - s,
		x: u,
		y: s
	};
}
function Wd(e) {
	let { width: t, height: n } = Ed(e);
	return {
		width: t,
		height: n
	};
}
function Gd(e, t, n) {
	let r = cd(t), i = ad(t), a = n === "fixed", o = Md(e, !0, a, t), s = {
		scrollLeft: 0,
		scrollTop: 0
	}, c = yu(0);
	function l() {
		c.x = Nd(i);
	}
	if (r || !r && !a) if ((rd(t) !== "body" || ud(i)) && (s = xd(t)), r) {
		let e = Md(t, !0, a, t);
		c.x = e.x + t.clientLeft, c.y = e.y + t.clientTop;
	} else i && l();
	a && !r && i && l();
	let u = i && !r && !a ? Q(i, s) : yu(0);
	return {
		x: o.left + s.scrollLeft - c.x - u.x,
		y: o.top + s.scrollTop - c.y - u.y,
		width: o.width,
		height: o.height
	};
}
function Kd(e) {
	return Z(e).position === "static";
}
function qd(e, t) {
	if (!cd(e) || Z(e).position === "fixed") return null;
	if (t) return t(e);
	let n = e.offsetParent;
	return ad(e) === n && (n = n.ownerDocument.body), n;
}
function Jd(e, t) {
	let n = id(e);
	if (fd(e)) return n;
	if (!cd(e)) {
		let t = Sd(e);
		for (; t && !bd(t);) {
			if (sd(t) && !Kd(t)) return t;
			t = Sd(t);
		}
		return n;
	}
	let r = qd(e, t);
	for (; r && dd(r) && Kd(r);) r = qd(r, t);
	return r && bd(r) && Kd(r) && !_d(r) ? n : r || vd(e) || n;
}
var Yd = async function(e) {
	let t = this.getOffsetParent || Jd, n = this.getDimensions, r = await n(e.floating);
	return {
		reference: Gd(e.reference, await t(e.floating), e.strategy),
		floating: {
			x: 0,
			y: 0,
			width: r.width,
			height: r.height
		}
	};
};
function Xd(e) {
	return Z(e).direction === "rtl";
}
var Zd = {
	convertOffsetParentRelativeRectToViewportRelativeRect: Pd,
	getDocumentElement: ad,
	getClippingRect: Ud,
	getOffsetParent: Jd,
	getElementRects: Yd,
	getClientRects: Fd,
	getDimensions: Wd,
	getScale: Od,
	isElement: sd,
	isRTL: Xd
}, Qd = Uu, $d = Qu, ef = $u, tf = Ku, nf = td, rf = Yu, af = X, of = ed, sf = (e, t, n) => {
	let r = /* @__PURE__ */ new Map(), i = {
		platform: Zd,
		...n
	}, a = {
		...i.platform,
		_c: r
	};
	return Gu(e, t, {
		...i,
		platform: a
	});
};
//#endregion
//#region node_modules/@fluentui/react-positioning/lib/utils/parseFloatingUIPlacement.js
function cf(e) {
	let t = e.split("-");
	return {
		side: t[0],
		alignment: t[1]
	};
}
//#endregion
//#region node_modules/@fluentui/react-positioning/lib/utils/getScrollParent.js
var lf = (e) => e.nodeName === "HTML" ? e : e.parentNode || e.host, uf = (e) => {
	if (e.nodeType !== 1) return {};
	let t = e.ownerDocument?.defaultView;
	return t ? t.getComputedStyle(e, null) : {};
}, df = (e) => {
	let t = e && lf(e);
	if (!t) return document.body;
	switch (t.nodeName) {
		case "HTML":
		case "BODY": return t.ownerDocument.body;
		case "#document": return t.body;
	}
	let { overflow: n, overflowX: r, overflowY: i } = uf(t);
	return /(auto|scroll|overlay)/.test(n + i + r) ? t : df(t);
}, ff = (e) => {
	let t = df(e);
	return t ? t !== t.ownerDocument?.body : !1;
};
//#endregion
//#region node_modules/@fluentui/react-positioning/lib/utils/getBoundary.js
function pf(e, t) {
	if (t === "window") return e?.ownerDocument.documentElement;
	if (t === "clippingParents") return "clippingAncestors";
	if (t === "scrollParent") {
		let t = df(e);
		return t.nodeName === "BODY" && (t = e?.ownerDocument.documentElement), t;
	}
	return t;
}
//#endregion
//#region node_modules/@fluentui/react-positioning/lib/utils/toFloatingUIPadding.js
function mf(e, t) {
	if (typeof e == "number") return e;
	let { start: n, end: r, ...i } = e, a = i, o = t ? "end" : "start", s = t ? "start" : "end";
	return e[o] && (a.left = e[o]), e[s] && (a.right = e[s]), a;
}
//#endregion
//#region node_modules/@fluentui/react-positioning/lib/utils/toFloatingUIPlacement.js
var hf = (e) => ({
	above: "top",
	below: "bottom",
	before: e ? "right" : "left",
	after: e ? "left" : "right"
}), gf = () => ({
	start: "start",
	end: "end",
	top: "start",
	bottom: "end",
	center: void 0
}), _f = (e, t) => {
	let n = e === "above" || e === "below", r = t === "top" || t === "bottom";
	return n && r || !n && !r;
}, vf = (e, t, n) => {
	let r = _f(t, e) ? "center" : e, i = t && hf(n)[t], a = r && gf()[r];
	return i && a ? `${i}-${a}` : i;
}, yf = () => ({
	top: "above",
	bottom: "below",
	right: "after",
	left: "before"
}), bf = (e) => e === "above" || e === "below" ? {
	start: "start",
	end: "end"
} : {
	start: "top",
	end: "bottom"
}, xf = (e) => {
	let { side: t, alignment: n } = cf(e), r = yf()[t];
	return {
		position: r,
		alignment: n && bf(r)[n]
	};
}, Sf = {
	above: {
		position: "above",
		align: "center"
	},
	"above-start": {
		position: "above",
		align: "start"
	},
	"above-end": {
		position: "above",
		align: "end"
	},
	below: {
		position: "below",
		align: "center"
	},
	"below-start": {
		position: "below",
		align: "start"
	},
	"below-end": {
		position: "below",
		align: "end"
	},
	before: {
		position: "before",
		align: "center"
	},
	"before-top": {
		position: "before",
		align: "top"
	},
	"before-bottom": {
		position: "before",
		align: "bottom"
	},
	after: {
		position: "after",
		align: "center"
	},
	"after-top": {
		position: "after",
		align: "top"
	},
	"after-bottom": {
		position: "after",
		align: "bottom"
	}
};
function Cf(e) {
	return e == null ? {} : typeof e == "string" ? Sf[e] : e;
}
//#endregion
//#region node_modules/@fluentui/react-positioning/lib/utils/useCallbackRef.js
function wf(e, t, n) {
	let r = j.useRef(!0), [i] = j.useState(() => ({
		value: e,
		callback: t,
		facade: {
			get current() {
				return i.value;
			},
			set current(e) {
				let t = i.value;
				if (t !== e) {
					if (i.value = e, n && r.current) return;
					i.callback(e, t);
				}
			}
		}
	}));
	return ea(() => {
		r.current = !1;
	}, []), i.callback = t, i.facade;
}
//#endregion
//#region node_modules/@fluentui/react-positioning/lib/utils/debounce.js
function Tf(e) {
	let t;
	return () => (t ||= new Promise((n) => {
		Promise.resolve().then(() => {
			t = void 0, n(e());
		});
	}), t);
}
//#endregion
//#region node_modules/@fluentui/react-positioning/lib/utils/writeArrowUpdates.js
function Ef(e) {
	let { arrow: t, middlewareData: n } = e;
	if (!n.arrow || !t) return;
	let { x: r, y: i } = n.arrow;
	Object.assign(t.style, {
		left: r == null ? "" : `${r}px`,
		top: i == null ? "" : `${i}px`
	});
}
//#endregion
//#region node_modules/@fluentui/react-positioning/lib/utils/writeContainerupdates.js
function Df(e) {
	let { container: t, placement: n, middlewareData: r, strategy: i, lowPPI: a, coordinates: o, useTransform: s = !0 } = e;
	if (!t) return;
	t.setAttribute(uu, n), t.removeAttribute(su), r.intersectionObserver.intersecting && t.setAttribute(su, ""), t.removeAttribute(cu), r.hide?.escaped && t.setAttribute(cu, ""), t.removeAttribute(lu), r.hide?.referenceHidden && t.setAttribute(lu, "");
	let c = t.ownerDocument.defaultView?.devicePixelRatio || 1, l = Math.round(o.x * c) / c, u = Math.round(o.y * c) / c;
	if (Object.assign(t.style, { position: i }), s) {
		Object.assign(t.style, { transform: a ? `translate(${l}px, ${u}px)` : `translate3d(${l}px, ${u}px, 0)` });
		return;
	}
	Object.assign(t.style, {
		left: `${l}px`,
		top: `${u}px`
	});
}
//#endregion
//#region node_modules/@fluentui/react-positioning/lib/utils/normalizeAutoSize.js
var Of = (e) => {
	switch (e) {
		case "always":
		case !0: return {
			applyMaxWidth: !0,
			applyMaxHeight: !0
		};
		case "width-always":
		case "width": return {
			applyMaxWidth: !0,
			applyMaxHeight: !1
		};
		case "height-always":
		case "height": return {
			applyMaxWidth: !1,
			applyMaxHeight: !0
		};
		default: return !1;
	}
};
//#endregion
//#region node_modules/@fluentui/react-positioning/lib/utils/listScrollParents.js
function kf(e) {
	let t = [], n = e;
	for (; n;) {
		let r = df(n);
		if (e.ownerDocument.body === r) {
			t.push(r);
			break;
		}
		if (r.nodeName === "BODY" && r !== e.ownerDocument.body) break;
		t.push(r), n = r;
	}
	return t;
}
//#endregion
//#region node_modules/@fluentui/react-positioning/lib/utils/createResizeObserver.js
function Af(e, t) {
	return new e.ResizeObserver(t);
}
//#endregion
//#region node_modules/@fluentui/react-positioning/lib/createPositionManager.js
function jf(e) {
	let t = !1, { container: n, target: r, arrow: i, strategy: a, middleware: o, placement: s, useTransform: c = !0, disableUpdateOnResize: l = !1 } = e, u = n.ownerDocument.defaultView;
	if (!r || !n || !u) return {
		updatePosition: () => void 0,
		dispose: () => void 0
	};
	let d = l ? null : Af(u, (e) => {
		e.every((e) => e.contentRect.width > 0 && e.contentRect.height > 0) && h();
	}), f = !0, p = /* @__PURE__ */ new Set();
	Object.assign(n.style, {
		position: "fixed",
		left: 0,
		top: 0,
		margin: 0
	});
	let m = () => {
		t || (f &&= (kf(n).forEach((e) => p.add(e)), ga(r) && kf(r).forEach((e) => p.add(e)), p.forEach((e) => {
			e.addEventListener("scroll", h, { passive: !0 });
		}), d?.observe(n), ga(r) && d?.observe(r), !1), Object.assign(n.style, { position: a }), sf(r, n, {
			placement: s,
			middleware: o,
			strategy: a
		}).then(({ x: e, y: r, middlewareData: o, placement: s }) => {
			t || (Ef({
				arrow: i,
				middlewareData: o
			}), Df({
				container: n,
				middlewareData: o,
				placement: s,
				coordinates: {
					x: e,
					y: r
				},
				lowPPI: (u?.devicePixelRatio || 1) <= 1,
				strategy: a,
				useTransform: c
			}), n.dispatchEvent(new CustomEvent(du, { detail: { placement: s } })));
		}).catch((e) => {}));
	}, h = Tf(() => m());
	return u && (u.addEventListener("scroll", h, { passive: !0 }), u.addEventListener("resize", h)), h(), {
		updatePosition: h,
		dispose: () => {
			t = !0, u && (u.removeEventListener("scroll", h), u.removeEventListener("resize", h)), p.forEach((e) => {
				e.removeEventListener("scroll", h);
			}), p.clear(), d?.disconnect();
		}
	};
}
//#endregion
//#region node_modules/@fluentui/react-positioning/lib/middleware/coverTarget.js
function Mf() {
	return {
		name: "coverTarget",
		fn: (e) => {
			let { placement: t, rects: n, x: r, y: i } = e, a = cf(t).side, o = {
				x: r,
				y: i
			};
			switch (a) {
				case "bottom":
					o.y -= n.reference.height;
					break;
				case "top":
					o.y += n.reference.height;
					break;
				case "left":
					o.x += n.reference.width;
					break;
				case "right":
					o.x -= n.reference.width;
					break;
			}
			return o;
		}
	};
}
//#endregion
//#region node_modules/@fluentui/react-positioning/lib/middleware/flip.js
function Nf(e) {
	let { hasScrollableElement: t, flipBoundary: n, container: r, fallbackPositions: i = [], isRtl: a } = e, o = i.reduce((e, t) => {
		let { position: n, align: r } = Cf(t), i = vf(r, n, a);
		return i && e.push(i), e;
	}, []);
	return tf({
		...t && { boundary: "clippingAncestors" },
		...n && {
			altBoundary: !0,
			boundary: pf(r, n)
		},
		fallbackStrategy: "bestFit",
		...o.length && { fallbackPlacements: o }
	});
}
//#endregion
//#region node_modules/@fluentui/react-positioning/lib/middleware/intersecting.js
function Pf() {
	return {
		name: "intersectionObserver",
		fn: async (e) => {
			let t = e.rects.floating, n = await Qd(e, { altBoundary: !0 }), r = n.top < t.height && n.top > 0, i = n.bottom < t.height && n.bottom > 0;
			return { data: { intersecting: r || i } };
		}
	};
}
//#endregion
//#region node_modules/@fluentui/react-positioning/lib/middleware/maxSize.js
var Ff = (e) => ({
	name: "resetMaxSize",
	fn({ middlewareData: t, elements: n }) {
		if (t.resetMaxSize?.maxSizeAlreadyReset) return {};
		let { applyMaxWidth: r, applyMaxHeight: i } = e;
		return r && (n.floating.style.removeProperty("box-sizing"), n.floating.style.removeProperty("max-width"), n.floating.style.removeProperty("width")), i && (n.floating.style.removeProperty("box-sizing"), n.floating.style.removeProperty("max-height"), n.floating.style.removeProperty("height")), {
			data: { maxSizeAlreadyReset: !0 },
			reset: { rects: !0 }
		};
	}
});
function If(e, t) {
	let { container: n, overflowBoundary: r, overflowBoundaryPadding: i, isRtl: a } = t;
	return nf({
		...i && { padding: mf(i, a) },
		...r && {
			altBoundary: !0,
			boundary: pf(n, r)
		},
		apply({ availableHeight: t, availableWidth: n, elements: r, rects: i }) {
			let a = (e, t, n) => {
				if (e && (r.floating.style.setProperty("box-sizing", "border-box"), r.floating.style.setProperty(`max-${t}`, `${n}px`), i.floating[t] > n)) {
					r.floating.style.setProperty(t, `${n}px`);
					let e = t === "width" ? "x" : "y";
					r.floating.style.getPropertyValue(`overflow-${e}`) || r.floating.style.setProperty(`overflow-${e}`, "auto");
				}
			}, { applyMaxWidth: o, applyMaxHeight: s } = e;
			a(o, "width", n), a(s, "height", t);
		}
	});
}
//#endregion
//#region node_modules/@fluentui/react-positioning/lib/utils/getFloatingUIOffset.js
function Lf(e) {
	return !e || typeof e == "number" || typeof e == "object" ? e : ({ rects: { floating: t, reference: n }, placement: r }) => {
		let { position: i, alignment: a } = xf(r);
		return e({
			positionedRect: t,
			targetRect: n,
			position: i,
			alignment: a
		});
	};
}
//#endregion
//#region node_modules/@fluentui/react-positioning/lib/middleware/offset.js
function Rf(e) {
	return $d(Lf(e));
}
//#endregion
//#region node_modules/@fluentui/react-positioning/lib/middleware/shift.js
function zf(e) {
	let { hasScrollableElement: t, shiftToCoverTarget: n, disableTether: r, overflowBoundary: i, container: a, overflowBoundaryPadding: o, isRtl: s } = e;
	return ef({
		...t && { boundary: "clippingAncestors" },
		...n && {
			crossAxis: !0,
			limiter: of({
				crossAxis: !0,
				mainAxis: !1
			})
		},
		...r && {
			crossAxis: r === "all",
			limiter: of({
				crossAxis: r !== "all",
				mainAxis: !1
			})
		},
		...o && { padding: mf(o, s) },
		...i && {
			altBoundary: !0,
			boundary: pf(a, i)
		}
	});
}
//#endregion
//#region node_modules/@fluentui/react-positioning/lib/middleware/matchTargetSize.js
var Bf = "--fui-match-target-size";
function Vf() {
	return {
		name: "matchTargetSize",
		fn: async (e) => {
			let { rects: { reference: t, floating: n }, elements: { floating: r }, middlewareData: { matchTargetSize: { matchTargetSizeAttempt: i = !1 } = {} } } = e;
			if (t.width === n.width || i) return {};
			let { width: a } = t;
			return r.style.setProperty(Bf, `${a}px`), r.style.width || (r.style.width = `var(${Bf})`), {
				data: { matchTargetSizeAttempt: !0 },
				reset: { rects: !0 }
			};
		}
	};
}
//#endregion
//#region node_modules/@fluentui/react-positioning/lib/usePositioningOptions.js
function Hf(e, t) {
	let { align: n, arrowPadding: r, autoSize: i, coverTarget: a, disableUpdateOnResize: o, flipBoundary: s, offset: c, overflowBoundary: l, pinned: u, position: d, unstable_disableTether: f, strategy: p, overflowBoundaryPadding: m, fallbackPositions: h, useTransform: g, matchTargetSize: _, shiftToCoverTarget: v } = t;
	return j.useCallback((t, y) => e({
		container: t,
		arrow: y,
		options: {
			autoSize: i,
			disableUpdateOnResize: o,
			matchTargetSize: _,
			offset: c,
			strategy: p,
			coverTarget: a,
			flipBoundary: s,
			overflowBoundary: l,
			useTransform: g,
			overflowBoundaryPadding: m,
			pinned: u,
			arrowPadding: r,
			align: n,
			fallbackPositions: h,
			shiftToCoverTarget: v,
			position: d,
			unstable_disableTether: f
		}
	}), [
		i,
		o,
		_,
		c,
		p,
		a,
		s,
		l,
		g,
		m,
		u,
		r,
		n,
		h,
		v,
		d,
		f,
		e
	]);
}
function Uf(e) {
	let { dir: t, targetDocument: n } = F(), r = t === "rtl", i = Hf(mu(), e), { positionFixed: a } = e;
	return j.useCallback((e, t) => {
		let n = ff(e), { autoSize: o, disableUpdateOnResize: s, matchTargetSize: c, offset: l, coverTarget: u, flipBoundary: d, overflowBoundary: f, useTransform: p, overflowBoundaryPadding: m, pinned: h, position: g, arrowPadding: _, strategy: v, align: y, fallbackPositions: b, shiftToCoverTarget: x, unstable_disableTether: S } = i(e, t), C = Of(o), w = [
			C && Ff(C),
			c && Vf(),
			l && Rf(l),
			u && Mf(),
			!h && Nf({
				container: e,
				flipBoundary: d,
				hasScrollableElement: n,
				isRtl: r,
				fallbackPositions: b
			}),
			zf({
				container: e,
				hasScrollableElement: n,
				overflowBoundary: f,
				disableTether: S,
				overflowBoundaryPadding: m,
				isRtl: r,
				shiftToCoverTarget: x
			}),
			C && If(C, {
				container: e,
				overflowBoundary: f,
				overflowBoundaryPadding: m,
				isRtl: r
			}),
			Pf(),
			t && af({
				element: t,
				padding: _
			}),
			rf({ strategy: "referenceHidden" }),
			rf({ strategy: "escaped" }),
			!1
		].filter(Boolean);
		return {
			placement: vf(y, g, r),
			middleware: w,
			strategy: v ?? a ? "fixed" : "absolute",
			disableUpdateOnResize: s,
			useTransform: p
		};
	}, [
		i,
		r,
		n,
		a
	]);
}
//#endregion
//#region node_modules/@fluentui/react-positioning/lib/usePositioning.js
function Wf(e) {
	"use no memo";
	let t = j.useRef(null), n = j.useRef(null), r = j.useRef(null), i = j.useRef(null), a = j.useRef(null), { enabled: o = !0 } = e, s = Uf(e), c = j.useCallback(() => {
		t.current && t.current.dispose(), t.current = null;
		let e = r.current ?? n.current;
		o && Xi() && e && i.current && (t.current = jf({
			container: i.current,
			target: e,
			arrow: a.current,
			...s(i.current, a.current)
		}));
	}, [o, s]), l = ta((e) => {
		r.current = e, c();
	});
	j.useImperativeHandle(e.positioningRef, () => ({
		updatePosition: () => t.current?.updatePosition(),
		setTarget: (t) => {
			e.target, l(t);
		}
	}), [e.target, l]), ea(() => {
		l(e.target ?? null);
	}, [e.target, l]), ea(() => {
		c();
	}, [c]);
	let u = wf(null, (e) => {
		n.current !== e && (n.current = e, c());
	}), d = ta((t) => e.onPositioningEnd?.call(e, t));
	return {
		targetRef: u,
		containerRef: wf(null, (e) => {
			if (i.current !== e) {
				var t;
				(t = i.current) == null || t.removeEventListener("fui-positioningend", d), e?.addEventListener("fui-positioningend", d), i.current = e, c();
			}
		}),
		arrowRef: wf(null, (e) => {
			a.current !== e && (a.current = e, c());
		})
	};
}
//#endregion
//#region node_modules/@fluentui/react-portal/lib/utils/toMountNodeProps.js
function Gf(e) {
	return ga(e) ? { element: e } : typeof e == "object" ? e === null ? { element: null } : e : {};
}
//#endregion
//#region node_modules/@fluentui/react-portal/lib/components/Portal/usePortalMountNodeStyles.styles.js
var Kf = /* @__PURE__ */ M({ root: {
	qhf8xq: "f1euv43f",
	Bhzewxz: "f15twtuk",
	oyh7mz: ["f1vgc2s3", "f1e31b4d"],
	j35jbq: ["f1e31b4d", "f1vgc2s3"],
	Bj3rh1h: "f494woh"
} }, { d: [
	".f1euv43f{position:absolute;}",
	".f15twtuk{top:0;}",
	".f1vgc2s3{left:0;}",
	".f1e31b4d{right:0;}",
	".f494woh{z-index:1000000;}"
] }), qf = j.useInsertionEffect, Jf = (e) => {
	"use no memo";
	let { className: t, dir: n, focusVisibleRef: r, targetNode: i } = e, a = j.useMemo(() => {
		if (i === void 0 || e.disabled) return null;
		let t = i.ownerDocument.createElement("div");
		return i.appendChild(t), t;
	}, [i, e.disabled]);
	return j.useMemo(() => {
		a && (a.className = t, a.setAttribute("dir", n), a.setAttribute("data-portal-node", "true"), r.current = a);
	}, [
		t,
		n,
		a,
		r
	]), j.useEffect(() => () => {
		a?.remove();
	}, [a]), a;
}, Yf = () => {
	let e;
	function t(t, n) {
		return e || (n && (e = t.ownerDocument.createElement("div"), t.appendChild(e)), e);
	}
	function n() {
		e &&= (e.remove(), void 0);
	}
	return {
		get: t,
		dispose: n
	};
}, Xf = qf ? (e) => {
	"use no memo";
	let { className: t, dir: n, focusVisibleRef: r, targetNode: i } = e, [a] = j.useState(Yf), o = j.useMemo(() => i === void 0 || e.disabled ? null : new Proxy({}, {
		get(e, t) {
			if (t === "nodeType") return 1;
			if (t === "remove") {
				let e = a.get(i, !1);
				return e && e.childNodes.length === 0 && a.dispose(), () => {};
			}
			let n = a.get(i, !0), r = n ? n[t] : void 0;
			return typeof r == "function" ? r.bind(n) : r;
		},
		set(e, t, n) {
			let r = t === "_virtual" || t === "focusVisible", o = r ? a.get(i, !1) : a.get(i, !0);
			return r && !o ? !0 : o ? (Object.assign(o, { [t]: n }), !0) : !1;
		}
	}), [
		a,
		i,
		e.disabled
	]);
	return qf(() => {
		if (!o) return;
		let e = t.split(" ").filter(Boolean);
		return o.classList.add(...e), o.setAttribute("dir", n), o.setAttribute("data-portal-node", "true"), r.current = o, () => {
			o.classList.remove(...e), o.removeAttribute("dir");
		};
	}, [
		t,
		n,
		o,
		r
	]), j.useEffect(() => () => {
		o?.remove();
	}, [o]), o;
} : Jf, Zf = (e) => {
	"use no memo";
	let { targetDocument: t, dir: n } = F(), r = Ui(), i = Fs(), a = Kf(), o = Mi();
	return Xf({
		dir: n,
		disabled: e.disabled,
		focusVisibleRef: i,
		className: k(o, a.root, e.className),
		targetNode: r ?? t?.body
	});
}, Qf = (e) => {
	let { element: t, className: n } = Gf(e.mountNode), r = j.useRef(null), i = Zf({
		disabled: !!t,
		className: n
	}), a = t ?? i, o = {
		children: e.children,
		mountNode: a,
		virtualParentRootRef: r
	};
	return j.useEffect(() => {
		if (!a) return;
		let e = r.current, t = a.contains(e);
		if (e && !t) return ba(a, e), () => {
			ba(a, void 0);
		};
	}, [r, a]), o;
}, $f = /* @__PURE__ */ c(m()), ep = (e) => /* @__PURE__ */ j.createElement("span", {
	hidden: !0,
	ref: e.virtualParentRootRef
}, e.mountNode && /* @__PURE__ */ $f.createPortal(/* @__PURE__ */ j.createElement(j.Fragment, null, e.children, /* @__PURE__ */ j.createElement("span", { hidden: !0 })), e.mountNode)), tp = (e) => ep(Qf(e));
tp.displayName = "Portal";
//#endregion
//#region node_modules/@fluentui/react-button/lib/components/Button/renderButton.js
var np = (e) => {
	let { iconOnly: t, iconPosition: n } = e;
	return /* @__PURE__ */ Oa(e.root, { children: [
		n !== "after" && e.icon && /* @__PURE__ */ z(e.icon, {}),
		!t && e.root.children,
		n === "after" && e.icon && /* @__PURE__ */ z(e.icon, {})
	] });
}, rp = j.createContext(void 0), ip = {};
rp.Provider;
var ap = () => j.useContext(rp) ?? ip, op = (e, t) => {
	let { size: n } = ap(), { appearance: r = "secondary", shape: i = "rounded", size: a = n ?? "medium", ...o } = e;
	return {
		appearance: r,
		shape: i,
		size: a,
		...sp(o, t)
	};
}, sp = (e, t) => {
	let { icon: n, iconPosition: r = "before", ...i } = e, a = Gr(n, { elementType: "span" });
	return {
		disabled: e.disabled ?? !1,
		disabledFocusable: e.disabledFocusable ?? !1,
		iconPosition: r,
		iconOnly: !!(a?.children && !e.children),
		components: {
			root: "button",
			icon: "span"
		},
		root: N(bl(i.as, i), {
			elementType: "button",
			defaultProps: {
				ref: t,
				type: e.as === "a" ? void 0 : "button"
			}
		}),
		icon: a
	};
}, cp = {
	root: "fui-Button",
	icon: "fui-Button__icon"
};
`${Zc.strokeWidthThin}`;
var lp = /* @__PURE__ */ Rr("r1f29ykk", null, {
	r: [
		".r1f29ykk{align-items:center;box-sizing:border-box;display:inline-flex;justify-content:center;text-decoration-line:none;vertical-align:middle;margin:0;overflow:hidden;background-color:var(--colorNeutralBackground1);color:var(--colorNeutralForeground1);border:var(--strokeWidthThin) solid var(--colorNeutralStroke1);font-family:var(--fontFamilyBase);outline-style:none;padding:5px var(--spacingHorizontalM);min-width:96px;border-radius:var(--borderRadiusMedium);font-size:var(--fontSizeBase300);font-weight:var(--fontWeightSemibold);line-height:var(--lineHeightBase300);transition-duration:var(--durationFaster);transition-property:background,border,color;transition-timing-function:var(--curveEasyEase);}",
		".r1f29ykk:hover{background-color:var(--colorNeutralBackground1Hover);border-color:var(--colorNeutralStroke1Hover);color:var(--colorNeutralForeground1Hover);cursor:pointer;}",
		".r1f29ykk:hover:active,.r1f29ykk:active:focus-visible{background-color:var(--colorNeutralBackground1Pressed);border-color:var(--colorNeutralStroke1Pressed);color:var(--colorNeutralForeground1Pressed);outline-style:none;}",
		".r1f29ykk[data-fui-focus-visible]{border-color:var(--colorStrokeFocus2);border-radius:var(--borderRadiusMedium);border-width:1px;outline:var(--strokeWidthThick) solid var(--colorTransparentStroke);box-shadow:0 0 0 var(--strokeWidthThin) var(--colorStrokeFocus2) inset;z-index:1;}"
	],
	s: [
		"@media screen and (prefers-reduced-motion: reduce){.r1f29ykk{transition-duration:0.01ms;}}",
		"@media (forced-colors: active){.r1f29ykk:focus{border-color:ButtonText;}.r1f29ykk:hover{background-color:HighlightText;border-color:Highlight;color:Highlight;forced-color-adjust:none;}.r1f29ykk:hover:active,.r1f29ykk:active:focus-visible{background-color:HighlightText;border-color:Highlight;color:Highlight;forced-color-adjust:none;}}",
		"@supports (-moz-appearance:button){.r1f29ykk[data-fui-focus-visible]{box-shadow:0 0 0 calc(var(--strokeWidthThin) + 0.25px) var(--colorStrokeFocus2) inset;}}"
	]
}), up = /* @__PURE__ */ Rr("rywnvv2", null, [".rywnvv2{align-items:center;display:inline-flex;justify-content:center;font-size:20px;height:20px;width:20px;--fui-Button__icon--spacing:var(--spacingHorizontalSNudge);}"]), dp = /* @__PURE__ */ M({
	outline: {
		De3pzq: "f1c21dwh",
		Jwef8y: "fjxutwb",
		Bpjbzib: "fkoldzo"
	},
	primary: {
		De3pzq: "ffp7eso",
		g2u3we: "f1p3nwhy",
		h3c5rm: ["f11589ue", "f1pdflbu"],
		B9xav0g: "f1q5o8ev",
		zhjwy3: ["f1pdflbu", "f11589ue"],
		sj55zd: "f1phragk",
		Jwef8y: "f15wkkf3",
		Bgoe8wy: "f1s2uweq",
		Bwzppfd: ["fr80ssc", "fecsdlb"],
		oetu4i: "f1ukrpxl",
		gg5e9n: ["fecsdlb", "fr80ssc"],
		Bi91k9c: "f1rq72xc",
		Bpjbzib: "f1ksv2xa",
		im15vp: "fhvnf4x",
		Hjvxdg: ["fb6swo4", "f232fm2"],
		Gpfmf1: "f1klyf7k",
		ustxxc: ["f232fm2", "fb6swo4"],
		Brsut9c: "f1d6mv4x",
		By8wz76: "f1nz3ub2",
		Bcq6wej: "fag2qd2",
		Jcjdmf: ["fmvhcg7", "f14bpyus"],
		sc4o1m: "f1o3dhpw",
		Bosien3: ["f14bpyus", "fmvhcg7"],
		B7iucu3: "fqc85l4",
		B8gzw0y: "f1h3a8gf",
		Bbkh6qg: "fkiggi6",
		F230oe: "f8gmj8i",
		Bdw8ktp: ["f1ap8nzx", "fjag8bx"],
		Bj1xduy: "f1igan7k",
		Bhh2cfd: ["fjag8bx", "f1ap8nzx"],
		Bahaeuw: "f1v3eptx",
		Bv2bamp: "f1ysmecq",
		vxuvv6: "faulsx",
		Bli9q98: ["f79t15f", "f8qmx7k"],
		Bx2tt8t: "fbtzoaq",
		yad0b3: ["f8qmx7k", "f79t15f"],
		j2fop7: "fd4bjan"
	},
	secondary: {},
	subtle: {
		De3pzq: "fhovq9v",
		g2u3we: "f1p3nwhy",
		h3c5rm: ["f11589ue", "f1pdflbu"],
		B9xav0g: "f1q5o8ev",
		zhjwy3: ["f1pdflbu", "f11589ue"],
		sj55zd: "fkfq4zb",
		Jwef8y: "f1t94bn6",
		Bgoe8wy: "f1s2uweq",
		Bwzppfd: ["fr80ssc", "fecsdlb"],
		oetu4i: "f1ukrpxl",
		gg5e9n: ["fecsdlb", "fr80ssc"],
		Bi91k9c: "fnwyq0v",
		Bk3fhr4: "ft1hn21",
		Bmfj8id: "fuxngvv",
		Bbdnnc7: "fy5bs14",
		Bpjbzib: "f1q1yqic",
		im15vp: "fhvnf4x",
		Hjvxdg: ["fb6swo4", "f232fm2"],
		Gpfmf1: "f1klyf7k",
		ustxxc: ["f232fm2", "fb6swo4"],
		Brsut9c: "fwga7ee",
		Bqou3pl: "f1nhwcv0",
		Bsnehw8: "f1gm6xmp",
		wsxvnf: "f1xxsver",
		Bahaeuw: "f1v3eptx",
		Buhizc3: "fivsta0",
		j2fop7: "fd4bjan",
		Bqabnb4: "f3m6zum"
	},
	transparent: {
		De3pzq: "f1c21dwh",
		g2u3we: "f1p3nwhy",
		h3c5rm: ["f11589ue", "f1pdflbu"],
		B9xav0g: "f1q5o8ev",
		zhjwy3: ["f1pdflbu", "f11589ue"],
		sj55zd: "fkfq4zb",
		Jwef8y: "fjxutwb",
		Bgoe8wy: "f1s2uweq",
		Bwzppfd: ["fr80ssc", "fecsdlb"],
		oetu4i: "f1ukrpxl",
		gg5e9n: ["fecsdlb", "fr80ssc"],
		Bi91k9c: "f139oj5f",
		Bk3fhr4: "ft1hn21",
		Bmfj8id: "fuxngvv",
		Bpjbzib: "fkoldzo",
		im15vp: "fhvnf4x",
		Hjvxdg: ["fb6swo4", "f232fm2"],
		Gpfmf1: "f1klyf7k",
		ustxxc: ["f232fm2", "fb6swo4"],
		Brsut9c: "f1l983o9",
		Bqou3pl: "f1nhwcv0",
		Bsnehw8: "f1gm6xmp",
		Bbkh6qg: "fxoo9op",
		Bahaeuw: "f1v3eptx",
		Bv2bamp: "f1i0gk12",
		j2fop7: "fd4bjan"
	},
	circular: {
		Beyfa6y: 0,
		Bbmb7ep: 0,
		Btl43ni: 0,
		B7oj6ja: 0,
		Dimara: "f44lkw9"
	},
	rounded: {},
	square: {
		Beyfa6y: 0,
		Bbmb7ep: 0,
		Btl43ni: 0,
		B7oj6ja: 0,
		Dimara: "f1fabniw"
	},
	small: {
		Bf4jedk: "fh7ncta",
		Byoj8tv: 0,
		uwmqm3: 0,
		z189sj: 0,
		z8tnut: 0,
		B0ocmuz: "fneth5b",
		Beyfa6y: 0,
		Bbmb7ep: 0,
		Btl43ni: 0,
		B7oj6ja: 0,
		Dimara: "ft85np5",
		Be2twd7: "fy9rknc",
		Bhrd7zp: "figsok6",
		Bg96gwp: "fwrc4pm"
	},
	smallWithIcon: {
		Byoj8tv: "f1brlhvm",
		z8tnut: "f1sl3k7w"
	},
	medium: {},
	large: {
		Bf4jedk: "f14es27b",
		Byoj8tv: 0,
		uwmqm3: 0,
		z189sj: 0,
		z8tnut: 0,
		B0ocmuz: "f4db1ww",
		Beyfa6y: 0,
		Bbmb7ep: 0,
		Btl43ni: 0,
		B7oj6ja: 0,
		Dimara: "ft85np5",
		Be2twd7: "fod5ikn",
		Bhrd7zp: "fl43uef",
		Bg96gwp: "faaz57k"
	},
	largeWithIcon: {
		Byoj8tv: "fy7v416",
		z8tnut: "f1a1bwwz"
	}
}, {
	d: [
		".f1c21dwh{background-color:var(--colorTransparentBackground);}",
		".ffp7eso{background-color:var(--colorBrandBackground);}",
		".f1p3nwhy{border-top-color:transparent;}",
		".f11589ue{border-right-color:transparent;}",
		".f1pdflbu{border-left-color:transparent;}",
		".f1q5o8ev{border-bottom-color:transparent;}",
		".f1phragk{color:var(--colorNeutralForegroundOnBrand);}",
		".fhovq9v{background-color:var(--colorSubtleBackground);}",
		".fkfq4zb{color:var(--colorNeutralForeground2);}",
		[".f44lkw9{border-radius:var(--borderRadiusCircular);}", { p: -1 }],
		[".f1fabniw{border-radius:var(--borderRadiusNone);}", { p: -1 }],
		".fh7ncta{min-width:64px;}",
		[".fneth5b{padding:3px var(--spacingHorizontalS);}", { p: -1 }],
		[".ft85np5{border-radius:var(--borderRadiusMedium);}", { p: -1 }],
		".fy9rknc{font-size:var(--fontSizeBase200);}",
		".figsok6{font-weight:var(--fontWeightRegular);}",
		".fwrc4pm{line-height:var(--lineHeightBase200);}",
		".f1brlhvm{padding-bottom:1px;}",
		".f1sl3k7w{padding-top:1px;}",
		".f14es27b{min-width:96px;}",
		[".f4db1ww{padding:8px var(--spacingHorizontalL);}", { p: -1 }],
		[".ft85np5{border-radius:var(--borderRadiusMedium);}", { p: -1 }],
		".fod5ikn{font-size:var(--fontSizeBase400);}",
		".fl43uef{font-weight:var(--fontWeightSemibold);}",
		".faaz57k{line-height:var(--lineHeightBase400);}",
		".fy7v416{padding-bottom:7px;}",
		".f1a1bwwz{padding-top:7px;}"
	],
	h: [
		".fjxutwb:hover{background-color:var(--colorTransparentBackgroundHover);}",
		".fkoldzo:hover:active,.fkoldzo:active:focus-visible{background-color:var(--colorTransparentBackgroundPressed);}",
		".f15wkkf3:hover{background-color:var(--colorBrandBackgroundHover);}",
		".f1s2uweq:hover{border-top-color:transparent;}",
		".fr80ssc:hover{border-right-color:transparent;}",
		".fecsdlb:hover{border-left-color:transparent;}",
		".f1ukrpxl:hover{border-bottom-color:transparent;}",
		".f1rq72xc:hover{color:var(--colorNeutralForegroundOnBrand);}",
		".f1ksv2xa:hover:active,.f1ksv2xa:active:focus-visible{background-color:var(--colorBrandBackgroundPressed);}",
		".fhvnf4x:hover:active,.fhvnf4x:active:focus-visible{border-top-color:transparent;}",
		".fb6swo4:hover:active,.fb6swo4:active:focus-visible{border-right-color:transparent;}",
		".f232fm2:hover:active,.f232fm2:active:focus-visible{border-left-color:transparent;}",
		".f1klyf7k:hover:active,.f1klyf7k:active:focus-visible{border-bottom-color:transparent;}",
		".f1d6mv4x:hover:active,.f1d6mv4x:active:focus-visible{color:var(--colorNeutralForegroundOnBrand);}",
		".f1t94bn6:hover{background-color:var(--colorSubtleBackgroundHover);}",
		".fnwyq0v:hover{color:var(--colorNeutralForeground2Hover);}",
		".ft1hn21:hover .fui-Icon-filled{display:inline;}",
		".fuxngvv:hover .fui-Icon-regular{display:none;}",
		".fy5bs14:hover .fui-Button__icon{color:var(--colorNeutralForeground2BrandHover);}",
		".f1q1yqic:hover:active,.f1q1yqic:active:focus-visible{background-color:var(--colorSubtleBackgroundPressed);}",
		".fwga7ee:hover:active,.fwga7ee:active:focus-visible{color:var(--colorNeutralForeground2Pressed);}",
		".f1nhwcv0:hover:active .fui-Icon-filled,.f1nhwcv0:active:focus-visible .fui-Icon-filled{display:inline;}",
		".f1gm6xmp:hover:active .fui-Icon-regular,.f1gm6xmp:active:focus-visible .fui-Icon-regular{display:none;}",
		".f1xxsver:hover:active .fui-Button__icon,.f1xxsver:active:focus-visible .fui-Button__icon{color:var(--colorNeutralForeground2BrandPressed);}",
		".f139oj5f:hover{color:var(--colorNeutralForeground2BrandHover);}",
		".f1l983o9:hover:active,.f1l983o9:active:focus-visible{color:var(--colorNeutralForeground2BrandPressed);}"
	],
	m: [
		["@media (forced-colors: active){.f1nz3ub2{background-color:Highlight;}}", { m: "(forced-colors: active)" }],
		["@media (forced-colors: active){.fag2qd2{border-top-color:HighlightText;}}", { m: "(forced-colors: active)" }],
		["@media (forced-colors: active){.f14bpyus{border-left-color:HighlightText;}.fmvhcg7{border-right-color:HighlightText;}}", { m: "(forced-colors: active)" }],
		["@media (forced-colors: active){.f1o3dhpw{border-bottom-color:HighlightText;}}", { m: "(forced-colors: active)" }],
		["@media (forced-colors: active){.fqc85l4{color:HighlightText;}}", { m: "(forced-colors: active)" }],
		["@media (forced-colors: active){.f1h3a8gf{forced-color-adjust:none;}}", { m: "(forced-colors: active)" }],
		["@media (forced-colors: active){.fkiggi6:hover{background-color:HighlightText;}}", { m: "(forced-colors: active)" }],
		["@media (forced-colors: active){.f8gmj8i:hover{border-top-color:Highlight;}}", { m: "(forced-colors: active)" }],
		["@media (forced-colors: active){.f1ap8nzx:hover{border-right-color:Highlight;}.fjag8bx:hover{border-left-color:Highlight;}}", { m: "(forced-colors: active)" }],
		["@media (forced-colors: active){.f1igan7k:hover{border-bottom-color:Highlight;}}", { m: "(forced-colors: active)" }],
		["@media (forced-colors: active){.f1v3eptx:hover{color:Highlight;}}", { m: "(forced-colors: active)" }],
		["@media (forced-colors: active){.f1ysmecq:hover:active,.f1ysmecq:active:focus-visible{background-color:HighlightText;}}", { m: "(forced-colors: active)" }],
		["@media (forced-colors: active){.faulsx:hover:active,.faulsx:active:focus-visible{border-top-color:Highlight;}}", { m: "(forced-colors: active)" }],
		["@media (forced-colors: active){.f79t15f:hover:active,.f79t15f:active:focus-visible{border-right-color:Highlight;}.f8qmx7k:hover:active,.f8qmx7k:active:focus-visible{border-left-color:Highlight;}}", { m: "(forced-colors: active)" }],
		["@media (forced-colors: active){.fbtzoaq:hover:active,.fbtzoaq:active:focus-visible{border-bottom-color:Highlight;}}", { m: "(forced-colors: active)" }],
		["@media (forced-colors: active){.fd4bjan:hover:active,.fd4bjan:active:focus-visible{color:Highlight;}}", { m: "(forced-colors: active)" }],
		["@media (forced-colors: active){.fivsta0:hover .fui-Button__icon{color:Highlight;}}", { m: "(forced-colors: active)" }],
		["@media (forced-colors: active){.f3m6zum:hover:active .fui-Button__icon,.f3m6zum:active:focus-visible .fui-Button__icon{color:Highlight;}}", { m: "(forced-colors: active)" }],
		["@media (forced-colors: active){.fxoo9op:hover{background-color:var(--colorTransparentBackground);}}", { m: "(forced-colors: active)" }],
		["@media (forced-colors: active){.f1i0gk12:hover:active,.f1i0gk12:active:focus-visible{background-color:var(--colorTransparentBackground);}}", { m: "(forced-colors: active)" }]
	]
}), fp = /* @__PURE__ */ M({
	base: {
		De3pzq: "f1bg9a2p",
		g2u3we: "f1jj8ep1",
		h3c5rm: ["f15xbau", "fy0fskl"],
		B9xav0g: "f4ikngz",
		zhjwy3: ["fy0fskl", "f15xbau"],
		sj55zd: "f1s2aq7o",
		Bceei9c: "fdrzuqr",
		Bfinmwp: "f15x8b5r",
		Jwef8y: "f1falr9n",
		Bgoe8wy: "f12mpcsy",
		Bwzppfd: ["f1gwvigk", "f18rmfxp"],
		oetu4i: "f1jnshp0",
		gg5e9n: ["f18rmfxp", "f1gwvigk"],
		Bi91k9c: "fvgxktp",
		eoavqd: "fphbwmw",
		Bk3fhr4: "f19vpps7",
		Bmfj8id: "fv5swzo",
		Bbdnnc7: "f1al02dq",
		Bpjbzib: "f1jct5ie",
		im15vp: "f13txml0",
		Hjvxdg: ["f1ncddno", "f1axfvow"],
		Gpfmf1: "f1z04ada",
		ustxxc: ["f1axfvow", "f1ncddno"],
		Brsut9c: "f1uhomfy",
		Bses4qk: "fy9mucy",
		Bqou3pl: "f1g9va8i",
		Bsnehw8: "fwgvudy",
		wsxvnf: "fom6jww"
	},
	highContrast: {
		By8wz76: "f14ptb23",
		Bcq6wej: "f9dbb4x",
		Jcjdmf: ["f3qs60o", "f5u9ap2"],
		sc4o1m: "fwd1oij",
		Bosien3: ["f5u9ap2", "f3qs60o"],
		B7iucu3: "f1cyfu5x",
		Grqk0h: "f127ot8j",
		h3ptyc: "f19etb0b",
		Buw724y: ["f4f984j", "fw441p0"],
		Buk7464: "f3d22hf",
		Hwei09: ["fw441p0", "f4f984j"],
		Bbkh6qg: "fj8k9ua",
		F230oe: "fifrq0d",
		Bdw8ktp: ["f196mwp7", "fnekfq"],
		Bj1xduy: "f1l6uprw",
		Bhh2cfd: ["fnekfq", "f196mwp7"],
		Bahaeuw: "fa9u7a5",
		Buhizc3: "f1m71e0y",
		Bv2bamp: "fw24f3",
		vxuvv6: "f1nznrny",
		Bli9q98: ["fq8nxuu", "f1ao3jkc"],
		Bx2tt8t: "ftoixeo",
		yad0b3: ["f1ao3jkc", "fq8nxuu"],
		j2fop7: "fpmuzpx",
		Bqabnb4: "f168odog"
	},
	outline: {
		De3pzq: "f1c21dwh",
		Jwef8y: "f9ql6rf",
		Bpjbzib: "f9r0db0"
	},
	primary: {
		g2u3we: "f1p3nwhy",
		h3c5rm: ["f11589ue", "f1pdflbu"],
		B9xav0g: "f1q5o8ev",
		zhjwy3: ["f1pdflbu", "f11589ue"],
		Bgoe8wy: "f1s2uweq",
		Bwzppfd: ["fr80ssc", "fecsdlb"],
		oetu4i: "f1ukrpxl",
		gg5e9n: ["fecsdlb", "fr80ssc"],
		im15vp: "fhvnf4x",
		Hjvxdg: ["fb6swo4", "f232fm2"],
		Gpfmf1: "f1klyf7k",
		ustxxc: ["f232fm2", "fb6swo4"]
	},
	secondary: {},
	subtle: {
		De3pzq: "f1c21dwh",
		g2u3we: "f1p3nwhy",
		h3c5rm: ["f11589ue", "f1pdflbu"],
		B9xav0g: "f1q5o8ev",
		zhjwy3: ["f1pdflbu", "f11589ue"],
		Jwef8y: "f9ql6rf",
		Bgoe8wy: "f1s2uweq",
		Bwzppfd: ["fr80ssc", "fecsdlb"],
		oetu4i: "f1ukrpxl",
		gg5e9n: ["fecsdlb", "fr80ssc"],
		Bpjbzib: "f9r0db0",
		im15vp: "fhvnf4x",
		Hjvxdg: ["fb6swo4", "f232fm2"],
		Gpfmf1: "f1klyf7k",
		ustxxc: ["f232fm2", "fb6swo4"]
	},
	transparent: {
		De3pzq: "f1c21dwh",
		g2u3we: "f1p3nwhy",
		h3c5rm: ["f11589ue", "f1pdflbu"],
		B9xav0g: "f1q5o8ev",
		zhjwy3: ["f1pdflbu", "f11589ue"],
		Jwef8y: "f9ql6rf",
		Bgoe8wy: "f1s2uweq",
		Bwzppfd: ["fr80ssc", "fecsdlb"],
		oetu4i: "f1ukrpxl",
		gg5e9n: ["fecsdlb", "fr80ssc"],
		Bpjbzib: "f9r0db0",
		im15vp: "fhvnf4x",
		Hjvxdg: ["fb6swo4", "f232fm2"],
		Gpfmf1: "f1klyf7k",
		ustxxc: ["f232fm2", "fb6swo4"]
	}
}, {
	d: [
		".f1bg9a2p{background-color:var(--colorNeutralBackgroundDisabled);}",
		".f1jj8ep1{border-top-color:var(--colorNeutralStrokeDisabled);}",
		".f15xbau{border-right-color:var(--colorNeutralStrokeDisabled);}",
		".fy0fskl{border-left-color:var(--colorNeutralStrokeDisabled);}",
		".f4ikngz{border-bottom-color:var(--colorNeutralStrokeDisabled);}",
		".f1s2aq7o{color:var(--colorNeutralForegroundDisabled);}",
		".fdrzuqr{cursor:not-allowed;}",
		".f15x8b5r .fui-Button__icon{color:var(--colorNeutralForegroundDisabled);}",
		".f1c21dwh{background-color:var(--colorTransparentBackground);}",
		".f1p3nwhy{border-top-color:transparent;}",
		".f11589ue{border-right-color:transparent;}",
		".f1pdflbu{border-left-color:transparent;}",
		".f1q5o8ev{border-bottom-color:transparent;}"
	],
	h: [
		".f1falr9n:hover{background-color:var(--colorNeutralBackgroundDisabled);}",
		".f12mpcsy:hover{border-top-color:var(--colorNeutralStrokeDisabled);}",
		".f1gwvigk:hover{border-right-color:var(--colorNeutralStrokeDisabled);}",
		".f18rmfxp:hover{border-left-color:var(--colorNeutralStrokeDisabled);}",
		".f1jnshp0:hover{border-bottom-color:var(--colorNeutralStrokeDisabled);}",
		".fvgxktp:hover{color:var(--colorNeutralForegroundDisabled);}",
		".fphbwmw:hover{cursor:not-allowed;}",
		".f19vpps7:hover .fui-Icon-filled{display:none;}",
		".fv5swzo:hover .fui-Icon-regular{display:inline;}",
		".f1al02dq:hover .fui-Button__icon{color:var(--colorNeutralForegroundDisabled);}",
		".f1jct5ie:hover:active,.f1jct5ie:active:focus-visible{background-color:var(--colorNeutralBackgroundDisabled);}",
		".f13txml0:hover:active,.f13txml0:active:focus-visible{border-top-color:var(--colorNeutralStrokeDisabled);}",
		".f1ncddno:hover:active,.f1ncddno:active:focus-visible{border-right-color:var(--colorNeutralStrokeDisabled);}",
		".f1axfvow:hover:active,.f1axfvow:active:focus-visible{border-left-color:var(--colorNeutralStrokeDisabled);}",
		".f1z04ada:hover:active,.f1z04ada:active:focus-visible{border-bottom-color:var(--colorNeutralStrokeDisabled);}",
		".f1uhomfy:hover:active,.f1uhomfy:active:focus-visible{color:var(--colorNeutralForegroundDisabled);}",
		".fy9mucy:hover:active,.fy9mucy:active:focus-visible{cursor:not-allowed;}",
		".f1g9va8i:hover:active .fui-Icon-filled,.f1g9va8i:active:focus-visible .fui-Icon-filled{display:none;}",
		".fwgvudy:hover:active .fui-Icon-regular,.fwgvudy:active:focus-visible .fui-Icon-regular{display:inline;}",
		".fom6jww:hover:active .fui-Button__icon,.fom6jww:active:focus-visible .fui-Button__icon{color:var(--colorNeutralForegroundDisabled);}",
		".f9ql6rf:hover{background-color:var(--colorTransparentBackground);}",
		".f9r0db0:hover:active,.f9r0db0:active:focus-visible{background-color:var(--colorTransparentBackground);}",
		".f1s2uweq:hover{border-top-color:transparent;}",
		".fr80ssc:hover{border-right-color:transparent;}",
		".fecsdlb:hover{border-left-color:transparent;}",
		".f1ukrpxl:hover{border-bottom-color:transparent;}",
		".fhvnf4x:hover:active,.fhvnf4x:active:focus-visible{border-top-color:transparent;}",
		".fb6swo4:hover:active,.fb6swo4:active:focus-visible{border-right-color:transparent;}",
		".f232fm2:hover:active,.f232fm2:active:focus-visible{border-left-color:transparent;}",
		".f1klyf7k:hover:active,.f1klyf7k:active:focus-visible{border-bottom-color:transparent;}"
	],
	m: [
		["@media (forced-colors: active){.f14ptb23{background-color:ButtonFace;}}", { m: "(forced-colors: active)" }],
		["@media (forced-colors: active){.f9dbb4x{border-top-color:GrayText;}}", { m: "(forced-colors: active)" }],
		["@media (forced-colors: active){.f3qs60o{border-right-color:GrayText;}.f5u9ap2{border-left-color:GrayText;}}", { m: "(forced-colors: active)" }],
		["@media (forced-colors: active){.fwd1oij{border-bottom-color:GrayText;}}", { m: "(forced-colors: active)" }],
		["@media (forced-colors: active){.f1cyfu5x{color:GrayText;}}", { m: "(forced-colors: active)" }],
		["@media (forced-colors: active){.f127ot8j .fui-Button__icon{color:GrayText;}}", { m: "(forced-colors: active)" }],
		["@media (forced-colors: active){.f19etb0b:focus{border-top-color:GrayText;}}", { m: "(forced-colors: active)" }],
		["@media (forced-colors: active){.f4f984j:focus{border-right-color:GrayText;}.fw441p0:focus{border-left-color:GrayText;}}", { m: "(forced-colors: active)" }],
		["@media (forced-colors: active){.f3d22hf:focus{border-bottom-color:GrayText;}}", { m: "(forced-colors: active)" }],
		["@media (forced-colors: active){.fj8k9ua:hover{background-color:ButtonFace;}}", { m: "(forced-colors: active)" }],
		["@media (forced-colors: active){.fifrq0d:hover{border-top-color:GrayText;}}", { m: "(forced-colors: active)" }],
		["@media (forced-colors: active){.f196mwp7:hover{border-right-color:GrayText;}.fnekfq:hover{border-left-color:GrayText;}}", { m: "(forced-colors: active)" }],
		["@media (forced-colors: active){.f1l6uprw:hover{border-bottom-color:GrayText;}}", { m: "(forced-colors: active)" }],
		["@media (forced-colors: active){.fa9u7a5:hover{color:GrayText;}}", { m: "(forced-colors: active)" }],
		["@media (forced-colors: active){.f1m71e0y:hover .fui-Button__icon{color:GrayText;}}", { m: "(forced-colors: active)" }],
		["@media (forced-colors: active){.fw24f3:hover:active,.fw24f3:active:focus-visible{background-color:ButtonFace;}}", { m: "(forced-colors: active)" }],
		["@media (forced-colors: active){.f1nznrny:hover:active,.f1nznrny:active:focus-visible{border-top-color:GrayText;}}", { m: "(forced-colors: active)" }],
		["@media (forced-colors: active){.f1ao3jkc:hover:active,.f1ao3jkc:active:focus-visible{border-left-color:GrayText;}.fq8nxuu:hover:active,.fq8nxuu:active:focus-visible{border-right-color:GrayText;}}", { m: "(forced-colors: active)" }],
		["@media (forced-colors: active){.ftoixeo:hover:active,.ftoixeo:active:focus-visible{border-bottom-color:GrayText;}}", { m: "(forced-colors: active)" }],
		["@media (forced-colors: active){.fpmuzpx:hover:active,.fpmuzpx:active:focus-visible{color:GrayText;}}", { m: "(forced-colors: active)" }],
		["@media (forced-colors: active){.f168odog:hover:active .fui-Button__icon,.f168odog:active:focus-visible .fui-Button__icon{color:GrayText;}}", { m: "(forced-colors: active)" }]
	]
}), pp = /* @__PURE__ */ M({
	circular: {
		Bw81rd7: 0,
		kdpuga: 0,
		dm238s: 0,
		B6xbmo0: 0,
		B3whbx2: "f1062rbf"
	},
	rounded: {},
	square: {
		Bw81rd7: 0,
		kdpuga: 0,
		dm238s: 0,
		B6xbmo0: 0,
		B3whbx2: "fj0ryk1"
	},
	primary: {
		B8q5s1w: "f17t0x8g",
		Bci5o5g: ["f194v5ow", "fk7jm04"],
		n8qw10: "f1qgg65p",
		Bdrgwmp: ["fk7jm04", "f194v5ow"],
		j6ew2k: ["fhgccpy", "fjo7pq6"],
		he4mth: "f32wu9k",
		Byr4aka: "fu5nqqq",
		lks7q5: ["f13prjl2", "f1nl83rv"],
		Bnan3qt: "f1czftr5",
		k1dn9: ["f1nl83rv", "f13prjl2"],
		Bqsb82s: ["fixhny3", "f18mfu3r"],
		jg1oma: "feygou5"
	},
	small: {
		Bw81rd7: 0,
		kdpuga: 0,
		dm238s: 0,
		B6xbmo0: 0,
		B3whbx2: "fazmxh"
	},
	medium: {},
	large: {
		Bw81rd7: 0,
		kdpuga: 0,
		dm238s: 0,
		B6xbmo0: 0,
		B3whbx2: "f1b6alqh"
	}
}, {
	d: [
		[".f1062rbf[data-fui-focus-visible]{border-radius:var(--borderRadiusCircular);}", { p: -1 }],
		[".fj0ryk1[data-fui-focus-visible]{border-radius:var(--borderRadiusNone);}", { p: -1 }],
		".f17t0x8g[data-fui-focus-visible]{border-top-color:var(--colorStrokeFocus2);}",
		".f194v5ow[data-fui-focus-visible]{border-right-color:var(--colorStrokeFocus2);}",
		".fk7jm04[data-fui-focus-visible]{border-left-color:var(--colorStrokeFocus2);}",
		".f1qgg65p[data-fui-focus-visible]{border-bottom-color:var(--colorStrokeFocus2);}",
		".fhgccpy[data-fui-focus-visible]{box-shadow:var(--shadow2),0 0 0 var(--strokeWidthThin) var(--colorStrokeFocus2) inset,0 0 0 var(--strokeWidthThick) var(--colorNeutralForegroundOnBrand) inset;}",
		".fjo7pq6[data-fui-focus-visible]{box-shadow:var(--shadow2),0 0 0 var(--strokeWidthThin) var(--colorStrokeFocus2) inset,0 0 0 var(--strokeWidthThick) var(--colorNeutralForegroundOnBrand) inset;}",
		".f32wu9k[data-fui-focus-visible]:hover{box-shadow:var(--shadow2),0 0 0 var(--strokeWidthThin) var(--colorStrokeFocus2) inset;}",
		".fu5nqqq[data-fui-focus-visible]:hover{border-top-color:var(--colorStrokeFocus2);}",
		".f13prjl2[data-fui-focus-visible]:hover{border-right-color:var(--colorStrokeFocus2);}",
		".f1nl83rv[data-fui-focus-visible]:hover{border-left-color:var(--colorStrokeFocus2);}",
		".f1czftr5[data-fui-focus-visible]:hover{border-bottom-color:var(--colorStrokeFocus2);}",
		[".fazmxh[data-fui-focus-visible]{border-radius:var(--borderRadiusSmall);}", { p: -1 }],
		[".f1b6alqh[data-fui-focus-visible]{border-radius:var(--borderRadiusLarge);}", { p: -1 }]
	],
	t: ["@supports (-moz-appearance:button){.f18mfu3r[data-fui-focus-visible]{box-shadow:var(--shadow2),0 0 0 calc(var(--strokeWidthThin) + 0.25px) var(--colorStrokeFocus2) inset,0 0 0 var(--strokeWidthThick) var(--colorNeutralForegroundOnBrand) inset;}.fixhny3[data-fui-focus-visible]{box-shadow:var(--shadow2),0 0 0 calc(var(--strokeWidthThin) + 0.25px) var(--colorStrokeFocus2) inset,0 0 0 var(--strokeWidthThick) var(--colorNeutralForegroundOnBrand) inset;}}", "@supports (-moz-appearance:button){.feygou5[data-fui-focus-visible]:hover{box-shadow:var(--shadow2),0 0 0 calc(var(--strokeWidthThin) + 0.25px) var(--colorStrokeFocus2) inset;}}"]
}), mp = /* @__PURE__ */ M({
	small: {
		Byoj8tv: 0,
		uwmqm3: 0,
		z189sj: 0,
		z8tnut: 0,
		B0ocmuz: "fu97m5z",
		Bf4jedk: "f17fgpbq",
		B2u0y6b: "f1jt17bm"
	},
	medium: {
		Byoj8tv: 0,
		uwmqm3: 0,
		z189sj: 0,
		z8tnut: 0,
		B0ocmuz: "f18ktai2",
		Bf4jedk: "fwbmr0d",
		B2u0y6b: "f44c6la"
	},
	large: {
		Byoj8tv: 0,
		uwmqm3: 0,
		z189sj: 0,
		z8tnut: 0,
		B0ocmuz: "f1hbd1aw",
		Bf4jedk: "f12clzc2",
		B2u0y6b: "fjy1crr"
	}
}, { d: [
	[".fu97m5z{padding:1px;}", { p: -1 }],
	".f17fgpbq{min-width:24px;}",
	".f1jt17bm{max-width:24px;}",
	[".f18ktai2{padding:5px;}", { p: -1 }],
	".fwbmr0d{min-width:32px;}",
	".f44c6la{max-width:32px;}",
	[".f1hbd1aw{padding:7px;}", { p: -1 }],
	".f12clzc2{min-width:40px;}",
	".fjy1crr{max-width:40px;}"
] }), hp = /* @__PURE__ */ M({
	small: {
		Be2twd7: "fe5j1ua",
		Bqenvij: "fjamq6b",
		a9b677: "f64fuq3",
		Bqrlyyl: "fbaiahx"
	},
	medium: {},
	large: {
		Be2twd7: "f1rt2boy",
		Bqenvij: "frvgh55",
		a9b677: "fq4mcun",
		Bqrlyyl: "f1exjqw5"
	},
	before: { t21cq0: ["f1nizpg2", "f1a695kz"] },
	after: { Frg6f3: ["f1a695kz", "f1nizpg2"] }
}, { d: [
	".fe5j1ua{font-size:20px;}",
	".fjamq6b{height:20px;}",
	".f64fuq3{width:20px;}",
	".fbaiahx{--fui-Button__icon--spacing:var(--spacingHorizontalXS);}",
	".f1rt2boy{font-size:24px;}",
	".frvgh55{height:24px;}",
	".fq4mcun{width:24px;}",
	".f1exjqw5{--fui-Button__icon--spacing:var(--spacingHorizontalSNudge);}",
	".f1nizpg2{margin-right:var(--fui-Button__icon--spacing);}",
	".f1a695kz{margin-left:var(--fui-Button__icon--spacing);}"
] }), gp = (e) => {
	"use no memo";
	let t = lp(), n = up(), r = dp(), i = fp(), a = pp(), o = mp(), s = hp(), { appearance: c, disabled: l, disabledFocusable: u, icon: d, iconOnly: f, iconPosition: p, shape: m, size: h } = e;
	return e.root.className = k(cp.root, t, c && r[c], r[h], d && h === "small" && r.smallWithIcon, d && h === "large" && r.largeWithIcon, r[m], (l || u) && i.base, (l || u) && i.highContrast, c && (l || u) && i[c], c === "primary" && a.primary, a[h], a[m], f && o[h], e.root.className), e.icon && (e.icon.className = k(cp.icon, n, !!e.root.children && s[p], s[h], e.icon.className)), e;
}, _p = /* @__PURE__ */ j.forwardRef((e, t) => {
	let n = op(e, t);
	return gp(n), Vi("useButtonStyles_unstable")(n), np(n);
});
_p.displayName = "Button";
//#endregion
//#region node_modules/@fluentui/react-field/lib/contexts/FieldContext.js
var vp = j.createContext(void 0), yp = vp.Provider, bp = () => j.useContext(vp), xp = (e) => {
	let { generatedControlId: t, orientation: n, required: r, size: i, validationState: a } = e, o = e.label?.htmlFor, s = e.label?.id, c = e.validationMessage?.id, l = e.hint?.id;
	return { field: j.useMemo(() => ({
		generatedControlId: t,
		hintId: l,
		labelFor: o,
		labelId: s,
		orientation: n,
		required: r,
		size: i,
		validationMessageId: c,
		validationState: a
	}), [
		t,
		l,
		o,
		s,
		n,
		r,
		i,
		c,
		a
	]) };
};
//#endregion
//#region node_modules/@fluentui/react-field/lib/contexts/useFieldControlProps.js
function Sp(e, t) {
	return Cp(bp(), e, t);
}
function Cp(e, t, n) {
	if (!e) return t;
	t = { ...t };
	let { generatedControlId: r, hintId: i, labelFor: a, labelId: o, required: s, validationMessageId: c, validationState: l } = e;
	if (r) {
		var u;
		(u = t).id ?? (u.id = r);
	}
	if (o && (!n?.supportsLabelFor || a !== t.id)) {
		var d, f;
		(d = t)[f = "aria-labelledby"] ?? (d[f] = o);
	}
	if ((c || i) && (t["aria-describedby"] = [
		c,
		i,
		t?.["aria-describedby"]
	].filter(Boolean).join(" ")), l === "error") {
		var p, m;
		(p = t)[m = "aria-invalid"] ?? (p[m] = !0);
	}
	if (s) if (n?.supportsRequired) {
		var h;
		(h = t).required ?? (h.required = !0);
	} else {
		var g, _;
		(g = t)[_ = "aria-required"] ?? (g[_] = !0);
	}
	if (n?.supportsSize) {
		var v;
		(v = t).size ?? (v.size = e.size);
	}
	return t;
}
//#endregion
//#region node_modules/@fluentui/react-field/lib/components/Field/renderField.js
var wp = (e, t) => {
	let { children: n } = e;
	return typeof n == "function" && (n = n(Cp(t.field) || {})), /* @__PURE__ */ z(yp, {
		value: t?.field,
		children: /* @__PURE__ */ Oa(e.root, { children: [
			e.label && /* @__PURE__ */ z(e.label, {}),
			n,
			e.validationMessage && /* @__PURE__ */ Oa(e.validationMessage, { children: [e.validationMessageIcon && /* @__PURE__ */ z(e.validationMessageIcon, {}), e.validationMessage.children] }),
			e.hint && /* @__PURE__ */ z(e.hint, {})
		] })
	});
}, Tp = (e, t) => {
	let { disabled: n = !1, required: r = !1, weight: i = "regular", size: a = "medium" } = e;
	return {
		disabled: n,
		required: Gr(r === !0 ? "*" : r || void 0, {
			defaultProps: { "aria-hidden": "true" },
			elementType: "span"
		}),
		weight: i,
		size: a,
		components: {
			root: "label",
			required: "span"
		},
		root: N(Ti("label", {
			ref: t,
			...e
		}), { elementType: "label" })
	};
}, Ep = (e) => /* @__PURE__ */ Oa(e.root, { children: [e.root.children, e.required && /* @__PURE__ */ z(e.required, {})] }), Dp = {
	root: "fui-Label",
	required: "fui-Label__required"
}, Op = /* @__PURE__ */ M({
	root: {
		Bahqtrf: "fk6fouc",
		sj55zd: "f19n0e5"
	},
	disabled: {
		sj55zd: "f1s2aq7o",
		B7iucu3: "f1cyfu5x"
	},
	required: {
		sj55zd: "f1whyuy6",
		uwmqm3: ["fruq291", "f7x41pl"]
	},
	small: {
		Be2twd7: "fy9rknc",
		Bg96gwp: "fwrc4pm"
	},
	medium: {
		Be2twd7: "fkhj508",
		Bg96gwp: "f1i3iumi"
	},
	large: {
		Be2twd7: "fod5ikn",
		Bg96gwp: "faaz57k",
		Bhrd7zp: "fl43uef"
	},
	semibold: { Bhrd7zp: "fl43uef" }
}, {
	d: [
		".fk6fouc{font-family:var(--fontFamilyBase);}",
		".f19n0e5{color:var(--colorNeutralForeground1);}",
		".f1s2aq7o{color:var(--colorNeutralForegroundDisabled);}",
		".f1whyuy6{color:var(--colorPaletteRedForeground3);}",
		".fruq291{padding-left:var(--spacingHorizontalXS);}",
		".f7x41pl{padding-right:var(--spacingHorizontalXS);}",
		".fy9rknc{font-size:var(--fontSizeBase200);}",
		".fwrc4pm{line-height:var(--lineHeightBase200);}",
		".fkhj508{font-size:var(--fontSizeBase300);}",
		".f1i3iumi{line-height:var(--lineHeightBase300);}",
		".fod5ikn{font-size:var(--fontSizeBase400);}",
		".faaz57k{line-height:var(--lineHeightBase400);}",
		".fl43uef{font-weight:var(--fontWeightSemibold);}"
	],
	m: [["@media (forced-colors: active){.f1cyfu5x{color:GrayText;}}", { m: "(forced-colors: active)" }]]
}), kp = (e) => {
	"use no memo";
	let t = Op();
	return e.root.className = k(Dp.root, t.root, e.disabled && t.disabled, t[e.size], e.weight === "semibold" && t.semibold, e.root.className), e.required && (e.required.className = k(Dp.required, t.required, e.disabled && t.disabled, e.required.className)), e;
}, Ap = /* @__PURE__ */ j.forwardRef((e, t) => {
	let n = Tp(e, t);
	return kp(n), Vi("useLabelStyles_unstable")(n), Ep(n);
});
Ap.displayName = "Label";
//#endregion
//#region node_modules/@fluentui/react-field/lib/components/Field/useField.js
var jp = {
	error: /* @__PURE__ */ j.createElement(ql, null),
	warning: /* @__PURE__ */ j.createElement(Wl, null),
	success: /* @__PURE__ */ j.createElement(Kl, null),
	none: void 0
}, Mp = (e, t) => {
	let { children: n, orientation: r = "vertical", required: i = !1, validationState: a = e.validationMessage ? "error" : "none", size: o = "medium" } = e, s = aa("field-"), c = s + "__control", l = N(Ti("div", {
		...e,
		ref: t
	}, ["children"]), { elementType: "div" }), u = Gr(e.label, {
		defaultProps: {
			htmlFor: c,
			id: s + "__label",
			required: i,
			size: o
		},
		elementType: Ap
	}), d = Gr(e.validationMessage, {
		defaultProps: {
			id: s + "__validationMessage",
			role: a === "error" || a === "warning" ? "alert" : void 0
		},
		elementType: "div"
	}), f = Gr(e.hint, {
		defaultProps: { id: s + "__hint" },
		elementType: "div"
	}), p = jp[a], m = Gr(e.validationMessageIcon, {
		renderByDefault: !!p,
		defaultProps: { children: p },
		elementType: "span"
	});
	return {
		children: n,
		generatedControlId: c,
		orientation: r,
		required: i,
		size: o,
		validationState: a,
		components: {
			root: "div",
			label: Ap,
			validationMessage: "div",
			validationMessageIcon: "span",
			hint: "div"
		},
		root: l,
		label: u,
		validationMessageIcon: m,
		validationMessage: d,
		hint: f
	};
}, Np = {
	root: "fui-Field",
	label: "fui-Field__label",
	validationMessage: "fui-Field__validationMessage",
	validationMessageIcon: "fui-Field__validationMessageIcon",
	hint: "fui-Field__hint"
}, Pp = /* @__PURE__ */ M({
	base: { mc9l5x: "f13qh94s" },
	horizontal: {
		Budl1dq: "f2wwaib",
		wkccdc: "f1645dqt"
	},
	horizontalNoLabel: {
		uwmqm3: ["f15jqgz8", "fggqkej"],
		Budl1dq: "f1c2z91y"
	}
}, { d: [
	".f13qh94s{display:grid;}",
	".f2wwaib{grid-template-columns:33% 1fr;}",
	".f1645dqt{grid-template-rows:auto auto auto 1fr;}",
	".f15jqgz8{padding-left:33%;}",
	".fggqkej{padding-right:33%;}",
	".f1c2z91y{grid-template-columns:1fr;}"
] }), Fp = /* @__PURE__ */ M({
	base: {
		B2u0y6b: "f6nezus",
		Bxyxcbc: "f1iqmcbn"
	},
	vertical: {
		z8tnut: "fclwglc",
		Byoj8tv: "fywfov9",
		jrapky: "fyacil5"
	},
	verticalLarge: {
		z8tnut: "f1sl3k7w",
		Byoj8tv: "f1brlhvm",
		jrapky: "f8l5zjj"
	},
	horizontal: {
		z8tnut: "fp2oml8",
		Byoj8tv: "f1tdddsa",
		t21cq0: ["fkujibs", "f199hnxi"],
		Ijaq50: "f16hsg94",
		nk6f5a: "f1nzqi2z"
	},
	horizontalSmall: {
		z8tnut: "f1ywm7hm",
		Byoj8tv: "f14wxoun"
	},
	horizontalLarge: {
		z8tnut: "f1hqyr95",
		Byoj8tv: "fm4hlj0"
	}
}, { d: [
	".f6nezus{max-width:max-content;}",
	".f1iqmcbn{max-height:max-content;}",
	".fclwglc{padding-top:var(--spacingVerticalXXS);}",
	".fywfov9{padding-bottom:var(--spacingVerticalXXS);}",
	".fyacil5{margin-bottom:var(--spacingVerticalXXS);}",
	".f1sl3k7w{padding-top:1px;}",
	".f1brlhvm{padding-bottom:1px;}",
	".f8l5zjj{margin-bottom:var(--spacingVerticalXS);}",
	".fp2oml8{padding-top:var(--spacingVerticalSNudge);}",
	".f1tdddsa{padding-bottom:var(--spacingVerticalSNudge);}",
	".fkujibs{margin-right:var(--spacingHorizontalM);}",
	".f199hnxi{margin-left:var(--spacingHorizontalM);}",
	".f16hsg94{grid-row-start:1;}",
	".f1nzqi2z{grid-row-end:-1;}",
	".f1ywm7hm{padding-top:var(--spacingVerticalXS);}",
	".f14wxoun{padding-bottom:var(--spacingVerticalXS);}",
	".f1hqyr95{padding-top:9px;}",
	".fm4hlj0{padding-bottom:9px;}"
] }), Ip = /* @__PURE__ */ Rr("r5c4z9l", null, [".r5c4z9l{margin-top:var(--spacingVerticalXXS);color:var(--colorNeutralForeground3);font-family:var(--fontFamilyBase);font-size:var(--fontSizeBase200);font-weight:var(--fontWeightRegular);line-height:var(--lineHeightBase200);}"]), Lp = /* @__PURE__ */ M({
	error: { sj55zd: "f1hcrxcs" },
	withIcon: { uwmqm3: ["frawy03", "fg4c52"] }
}, { d: [
	".f1hcrxcs{color:var(--colorPaletteRedForeground1);}",
	".frawy03{padding-left:calc(12px + var(--spacingHorizontalXS));}",
	".fg4c52{padding-right:calc(12px + var(--spacingHorizontalXS));}"
] }), Rp = /* @__PURE__ */ Rr("ra7h1uk", "r1rh6bd7", [".ra7h1uk{display:inline-block;font-size:12px;margin-left:calc(-12px - var(--spacingHorizontalXS));margin-right:var(--spacingHorizontalXS);line-height:0;vertical-align:-1px;}", ".r1rh6bd7{display:inline-block;font-size:12px;margin-right:calc(-12px - var(--spacingHorizontalXS));margin-left:var(--spacingHorizontalXS);line-height:0;vertical-align:-1px;}"]), zp = /* @__PURE__ */ M({
	error: { sj55zd: "f1hcrxcs" },
	warning: { sj55zd: "f1k5f75o" },
	success: { sj55zd: "ffmvakt" }
}, { d: [
	".f1hcrxcs{color:var(--colorPaletteRedForeground1);}",
	".f1k5f75o{color:var(--colorPaletteDarkOrangeForeground1);}",
	".ffmvakt{color:var(--colorPaletteGreenForeground1);}"
] }), Bp = (e) => {
	"use no memo";
	let { validationState: t, size: n } = e, r = e.orientation === "horizontal", i = Pp();
	e.root.className = k(Np.root, i.base, r && i.horizontal, r && !e.label && i.horizontalNoLabel, e.root.className);
	let a = Fp();
	e.label && (e.label.className = k(Np.label, a.base, r && a.horizontal, r && n === "small" && a.horizontalSmall, r && n === "large" && a.horizontalLarge, !r && a.vertical, !r && n === "large" && a.verticalLarge, e.label.className));
	let o = Rp(), s = zp();
	e.validationMessageIcon && (e.validationMessageIcon.className = k(Np.validationMessageIcon, o, t !== "none" && s[t], e.validationMessageIcon.className));
	let c = Ip(), l = Lp();
	return e.validationMessage && (e.validationMessage.className = k(Np.validationMessage, c, t === "error" && l.error, !!e.validationMessageIcon && l.withIcon, e.validationMessage.className)), e.hint && (e.hint.className = k(Np.hint, c, e.hint.className)), e;
}, Vp = /* @__PURE__ */ j.forwardRef((e, t) => {
	let n = Mp(e, t);
	return Bp(n), Vi("useFieldStyles_unstable")(n), wp(n, xp(n));
});
Vp.displayName = "Field";
//#endregion
//#region node_modules/@fluentui/react-combobox/lib/contexts/ComboboxContext.js
var Hp = _l({
	activeOption: void 0,
	appearance: "outline",
	focusVisible: !1,
	open: !1,
	registerOption() {
		return () => void 0;
	},
	selectedOptions: [],
	selectOption() {},
	setActiveOption() {},
	setOpen() {},
	size: "medium"
});
Hp.Provider;
//#endregion
//#region node_modules/@fluentui/react-combobox/lib/contexts/ListboxContext.js
var Up = {
	activeOption: void 0,
	focusVisible: !1,
	multiselect: !1,
	getOptionById() {},
	getOptionsMatchingValue() {
		return [];
	},
	registerOption() {
		return () => void 0;
	},
	selectedOptions: [],
	onOptionClick() {},
	onActiveDescendantChange() {},
	selectOption() {},
	setActiveOption() {}
}, Wp = _l(void 0), Gp = (e) => vl(Wp, (t = Up) => e(t));
Wp.Provider;
//#endregion
//#region node_modules/@fluentui/react-combobox/lib/contexts/useComboboxContextValues.js
function Kp(e) {
	let { appearance: t, open: n, getOptionById: r, getOptionsMatchingValue: i, registerOption: a, selectedOptions: o, selectOption: s, setOpen: c, size: l, activeDescendantController: u, onOptionClick: d, onActiveDescendantChange: f } = e, p = {
		activeOption: void 0,
		appearance: t,
		focusVisible: !1,
		open: n,
		registerOption: a,
		selectedOptions: o,
		selectOption: s,
		setActiveOption: () => null,
		setOpen: c,
		size: l
	}, m = {
		activeOption: void 0,
		focusVisible: !1,
		getOptionById: r,
		getOptionsMatchingValue: i,
		registerOption: a,
		selectedOptions: o,
		selectOption: s,
		setActiveOption: () => null,
		onOptionClick: d,
		onActiveDescendantChange: f
	};
	return {
		combobox: p,
		activeDescendant: j.useMemo(() => ({ controller: u }), [u]),
		listbox: m
	};
}
//#endregion
//#region node_modules/@fluentui/react-combobox/lib/contexts/useListboxContextValues.js
function qp(e) {
	let t = yl(Wp), { getOptionById: n, getOptionsMatchingValue: r, multiselect: i, registerOption: a, selectedOptions: o, selectOption: s, activeDescendantController: c } = e, l = Gp((e) => e.registerOption), u = Gp((e) => e.onOptionClick), d = Gp((e) => e.onActiveDescendantChange);
	return {
		listbox: {
			activeOption: void 0,
			focusVisible: !1,
			getOptionById: n,
			getOptionsMatchingValue: r,
			multiselect: i,
			registerOption: t ? l : a,
			selectedOptions: o,
			selectOption: s,
			setActiveOption: () => void 0,
			onOptionClick: u,
			onActiveDescendantChange: d
		},
		activeDescendant: j.useMemo(() => ({ controller: c }), [c])
	};
}
//#endregion
//#region node_modules/@fluentui/react-combobox/lib/utils/dropdownKeyActions.js
function Jp(e, t = {}) {
	let { open: n = !0, multiselect: r = !1 } = t, i = e.key, { altKey: a, ctrlKey: o, key: s, metaKey: c } = e;
	return s.length === 1 && i !== " " && !a && !o && !c ? "Type" : n ? i === "ArrowUp" && a || i === "Enter" || !r && i === " " ? "CloseSelect" : r && i === " " ? "Select" : i === "Escape" ? "Close" : i === "ArrowDown" ? "Next" : i === "ArrowUp" ? "Previous" : i === "Home" ? "First" : i === "End" ? "Last" : i === "PageUp" ? "PageUp" : i === "PageDown" ? "PageDown" : i === "Tab" ? "Tab" : "None" : i === "ArrowDown" || i === "ArrowUp" || i === "Enter" || i === " " ? "Open" : "None";
}
//#endregion
//#region node_modules/@fluentui/react-combobox/lib/utils/useOptionCollection.js
var Yp = () => {
	let e = j.useRef(/* @__PURE__ */ new Map()), t = j.useMemo(() => ({
		getCount: () => e.current.size,
		getOptionAtIndex: () => void 0,
		getIndexOfId: () => -1,
		getOptionById: (t) => e.current.get(t),
		getOptionsMatchingText: (t) => Array.from(e.current.values()).filter(({ text: e }) => t(e)),
		getOptionsMatchingValue: (t) => {
			let n = [];
			for (let r of e.current.values()) t(r.value) && n.push(r);
			return n;
		}
	}), []), n = j.useCallback((t) => (e.current.set(t.id, t), () => e.current.delete(t.id)), []);
	return {
		...t,
		options: Array.from(e.current.values()),
		registerOption: n
	};
}, Xp = (e) => {
	let { defaultSelectedOptions: t, multiselect: n, onOptionSelect: r } = e, [i, a] = qi({
		state: e.selectedOptions,
		defaultState: t,
		initialState: []
	});
	return {
		clearSelection: (e) => {
			a([]), r?.(e, {
				optionValue: void 0,
				optionText: void 0,
				selectedOptions: []
			});
		},
		selectOption: j.useCallback((e, t) => {
			if (t.disabled) return;
			let o = [t.value];
			if (n) {
				let e = i.findIndex((e) => e === t.value);
				o = e > -1 ? [...i.slice(0, e), ...i.slice(e + 1)] : [...i, t.value];
			}
			a(o), r?.(e, {
				optionValue: t.value,
				optionText: t.text,
				selectedOptions: o
			});
		}, [
			r,
			n,
			i,
			a
		]),
		selectedOptions: i
	};
}, Zp = {
	root: "fui-Option",
	checkIcon: "fui-Option__checkIcon"
}, Qp = /* @__PURE__ */ M({
	root: {
		Bt984gj: "f122n59",
		Beyfa6y: 0,
		Bbmb7ep: 0,
		Btl43ni: 0,
		B7oj6ja: 0,
		Dimara: "ft85np5",
		sj55zd: "f19n0e5",
		i8kkvl: "f1ufnopg",
		Bceei9c: "f1k6fduh",
		mc9l5x: "f22iagw",
		Bahqtrf: "fk6fouc",
		Be2twd7: "fkhj508",
		Bg96gwp: "f1i3iumi",
		Byoj8tv: 0,
		uwmqm3: 0,
		z189sj: 0,
		z8tnut: 0,
		B0ocmuz: "fm5eomj",
		qhf8xq: "f10pi13n",
		Jwef8y: "f1knas48",
		Bi91k9c: "feu1g3u",
		zqbkvg: "fo79ri9",
		h82x05: ["f1osiabc", "f1e8le25"],
		cqj998: "f1yusjty",
		j3hlsh: ["f1e8le25", "f1osiabc"],
		ecr2s2: "fb40n2d",
		lj723h: "f1g4hkjv",
		Btxx2vb: "f1lnr2zp",
		sltcwy: ["f1ogfk9z", "f1g7j8ec"],
		dnwvvm: "fiuf46r",
		Blyvkvs: ["f1g7j8ec", "f1ogfk9z"]
	},
	active: {
		Bowz1zl: "f11vrvdw",
		oxogb1: "f17hxjb7",
		Ix2sn8: "f1dha69c",
		q7v32p: "f1lm7500",
		B7cbj04: 0,
		Bewtojm: 0,
		b50fsz: 0,
		B1wzb3v: 0,
		Bqwk70n: 0,
		B37u8z8: 0,
		avt0cx: 0,
		f0sref: 0,
		B9fkznv: 0,
		Be3o27t: 0,
		Bertapg: 0,
		B53xpsf: 0,
		Bsv72rj: 0,
		B39dzdd: 0,
		Btq9bd3: 0,
		Bqfxd14: 0,
		atup0s: "fo7xqb",
		Fffuxt: 0,
		Bttcd12: 0,
		Beitzug: 0,
		Bqougee: 0,
		B86i8pi: "f1kurthe",
		Bhijsxg: "fwq15dy",
		kktds4: "f1pb3wry",
		Bmau3bo: ["ftjv2f4", "f1flhb1f"],
		npektv: ["f1flhb1f", "ftjv2f4"]
	},
	disabled: {
		sj55zd: "f1s2aq7o",
		Jwef8y: "f9ql6rf",
		Bi91k9c: "fvgxktp",
		zqbkvg: "f185j3qj",
		h82x05: ["f1dligi3", "f1vydzie"],
		cqj998: "fjw1di3",
		j3hlsh: ["f1vydzie", "f1dligi3"],
		ecr2s2: "fgj9um3",
		lj723h: "f19wldhg",
		Btxx2vb: "f1ss0kt2",
		sltcwy: ["f1t6oli3", "fjy9ci8"],
		dnwvvm: "fresaxk",
		Blyvkvs: ["fjy9ci8", "f1t6oli3"],
		B7iucu3: "f1cyfu5x"
	},
	selected: {},
	checkIcon: {
		Bnnss6s: "fi64zpg",
		Be2twd7: "fod5ikn",
		Frg6f3: ["f18b9hdq", "fn6qj8t"],
		t21cq0: ["f1xk557c", "f1h9en5y"],
		Bcdw1i0: "fd7fpy0",
		Bo70h7d: "fvc9v3g"
	},
	selectedCheck: { Bcdw1i0: "f1022m68" },
	multiselectCheck: {
		Bgfg5da: 0,
		B9xav0g: 0,
		oivjwe: 0,
		Bn0qgzm: 0,
		B4g9neb: 0,
		zhjwy3: 0,
		wvpqe5: 0,
		ibv6hh: 0,
		u1mtju: 0,
		h3c5rm: 0,
		vrafjx: 0,
		Bekrc4i: 0,
		i8vvqc: 0,
		g2u3we: 0,
		icvyot: 0,
		B4j52fo: 0,
		irswps: "f1l3cf7o",
		Beyfa6y: 0,
		Bbmb7ep: 0,
		Btl43ni: 0,
		B7oj6ja: 0,
		Dimara: "fq9zq91",
		B7ck84d: "f1ewtqcl",
		mc9l5x: "f22iagw",
		Bt984gj: "f122n59",
		Brf1p80: "f4d9j23",
		Bkfmm31: "f1w9h62z",
		Be2twd7: "f1ugzwwg",
		Bqenvij: "fd461yt",
		a9b677: "fjw5fx7",
		Bcdw1i0: "f1022m68"
	},
	selectedMultiselectCheck: {
		De3pzq: "ftywsgz",
		sj55zd: "fqpbvvt",
		g2u3we: "f3xi7mh",
		h3c5rm: ["ftovhe4", "f1wczvin"],
		B9xav0g: "f68vbr6",
		zhjwy3: ["f1wczvin", "ftovhe4"]
	},
	checkDisabled: {
		sj55zd: "f1s2aq7o",
		B7iucu3: "f1cyfu5x"
	},
	multiselectCheckDisabled: {
		g2u3we: "f1r1t4y1",
		h3c5rm: ["fmj8ijw", "figx54m"],
		B9xav0g: "f360ss8",
		zhjwy3: ["figx54m", "fmj8ijw"]
	}
}, {
	d: [
		".f122n59{align-items:center;}",
		[".ft85np5{border-radius:var(--borderRadiusMedium);}", { p: -1 }],
		".f19n0e5{color:var(--colorNeutralForeground1);}",
		".f1ufnopg{column-gap:var(--spacingHorizontalXS);}",
		".f1k6fduh{cursor:pointer;}",
		".f22iagw{display:flex;}",
		".fk6fouc{font-family:var(--fontFamilyBase);}",
		".fkhj508{font-size:var(--fontSizeBase300);}",
		".f1i3iumi{line-height:var(--lineHeightBase300);}",
		[".fm5eomj{padding:var(--spacingVerticalSNudge) var(--spacingHorizontalS);}", { p: -1 }],
		".f10pi13n{position:relative;}",
		".f11vrvdw[data-activedescendant-focusvisible]::after{content:\"\";}",
		".f17hxjb7[data-activedescendant-focusvisible]::after{position:absolute;}",
		".f1dha69c[data-activedescendant-focusvisible]::after{pointer-events:none;}",
		".f1lm7500[data-activedescendant-focusvisible]::after{z-index:1;}",
		[".fo7xqb[data-activedescendant-focusvisible]::after{border:2px solid var(--colorStrokeFocus2);}", { p: -2 }],
		[".f1kurthe[data-activedescendant-focusvisible]::after{border-radius:var(--borderRadiusMedium);}", { p: -1 }],
		".fwq15dy[data-activedescendant-focusvisible]::after{top:-2px;}",
		".f1pb3wry[data-activedescendant-focusvisible]::after{bottom:-2px;}",
		".ftjv2f4[data-activedescendant-focusvisible]::after{left:-2px;}",
		".f1flhb1f[data-activedescendant-focusvisible]::after{right:-2px;}",
		".f1s2aq7o{color:var(--colorNeutralForegroundDisabled);}",
		".fi64zpg{flex-shrink:0;}",
		".fod5ikn{font-size:var(--fontSizeBase400);}",
		".f18b9hdq{margin-left:calc(var(--spacingHorizontalXXS) * -1);}",
		".fn6qj8t{margin-right:calc(var(--spacingHorizontalXXS) * -1);}",
		".f1xk557c{margin-right:var(--spacingHorizontalXXS);}",
		".f1h9en5y{margin-left:var(--spacingHorizontalXXS);}",
		".fd7fpy0{visibility:hidden;}",
		".fvc9v3g svg{display:block;}",
		".f1022m68{visibility:visible;}",
		[".f1l3cf7o{border:var(--strokeWidthThin) solid var(--colorNeutralStrokeAccessible);}", { p: -2 }],
		[".fq9zq91{border-radius:var(--borderRadiusSmall);}", { p: -1 }],
		".f1ewtqcl{box-sizing:border-box;}",
		".f4d9j23{justify-content:center;}",
		".f1w9h62z{fill:currentColor;}",
		".f1ugzwwg{font-size:12px;}",
		".fd461yt{height:16px;}",
		".fjw5fx7{width:16px;}",
		".ftywsgz{background-color:var(--colorCompoundBrandBackground);}",
		".fqpbvvt{color:var(--colorNeutralForegroundInverted);}",
		".f3xi7mh{border-top-color:var(--colorCompoundBrandBackground);}",
		".ftovhe4{border-right-color:var(--colorCompoundBrandBackground);}",
		".f1wczvin{border-left-color:var(--colorCompoundBrandBackground);}",
		".f68vbr6{border-bottom-color:var(--colorCompoundBrandBackground);}",
		".f1r1t4y1{border-top-color:var(--colorNeutralForegroundDisabled);}",
		".fmj8ijw{border-right-color:var(--colorNeutralForegroundDisabled);}",
		".figx54m{border-left-color:var(--colorNeutralForegroundDisabled);}",
		".f360ss8{border-bottom-color:var(--colorNeutralForegroundDisabled);}"
	],
	h: [
		".f1knas48:hover{background-color:var(--colorNeutralBackground1Hover);}",
		".feu1g3u:hover{color:var(--colorNeutralForeground1Hover);}",
		".fo79ri9:hover .fui-Option__checkIcon{border-top-color:var(--colorNeutralForeground1Hover);}",
		".f1osiabc:hover .fui-Option__checkIcon{border-right-color:var(--colorNeutralForeground1Hover);}",
		".f1e8le25:hover .fui-Option__checkIcon{border-left-color:var(--colorNeutralForeground1Hover);}",
		".f1yusjty:hover .fui-Option__checkIcon{border-bottom-color:var(--colorNeutralForeground1Hover);}",
		".f9ql6rf:hover{background-color:var(--colorTransparentBackground);}",
		".fvgxktp:hover{color:var(--colorNeutralForegroundDisabled);}",
		".f185j3qj:hover .fui-Option__checkIcon{border-top-color:var(--colorNeutralForegroundDisabled);}",
		".f1dligi3:hover .fui-Option__checkIcon{border-right-color:var(--colorNeutralForegroundDisabled);}",
		".f1vydzie:hover .fui-Option__checkIcon{border-left-color:var(--colorNeutralForegroundDisabled);}",
		".fjw1di3:hover .fui-Option__checkIcon{border-bottom-color:var(--colorNeutralForegroundDisabled);}"
	],
	a: [
		".fb40n2d:active{background-color:var(--colorNeutralBackground1Pressed);}",
		".f1g4hkjv:active{color:var(--colorNeutralForeground1Pressed);}",
		".f1lnr2zp:active .fui-Option__checkIcon{border-top-color:var(--colorNeutralForeground1Hover);}",
		".f1ogfk9z:active .fui-Option__checkIcon{border-right-color:var(--colorNeutralForeground1Hover);}",
		".f1g7j8ec:active .fui-Option__checkIcon{border-left-color:var(--colorNeutralForeground1Hover);}",
		".fiuf46r:active .fui-Option__checkIcon{border-bottom-color:var(--colorNeutralForeground1Hover);}",
		".fgj9um3:active{background-color:var(--colorTransparentBackground);}",
		".f19wldhg:active{color:var(--colorNeutralForegroundDisabled);}",
		".f1ss0kt2:active .fui-Option__checkIcon{border-top-color:var(--colorNeutralForegroundDisabled);}",
		".f1t6oli3:active .fui-Option__checkIcon{border-right-color:var(--colorNeutralForegroundDisabled);}",
		".fjy9ci8:active .fui-Option__checkIcon{border-left-color:var(--colorNeutralForegroundDisabled);}",
		".fresaxk:active .fui-Option__checkIcon{border-bottom-color:var(--colorNeutralForegroundDisabled);}"
	],
	m: [["@media (forced-colors: active){.f1cyfu5x{color:GrayText;}}", { m: "(forced-colors: active)" }]]
}), $p = (e) => {
	"use no memo";
	let { disabled: t, multiselect: n, selected: r } = e, i = Qp();
	return e.root.className = k(Zp.root, i.root, i.active, t && i.disabled, r && i.selected, e.root.className), e.checkIcon && (e.checkIcon.className = k(Zp.checkIcon, i.checkIcon, n && i.multiselectCheck, r && i.selectedCheck, r && n && i.selectedMultiselectCheck, t && i.checkDisabled, t && n && i.multiselectCheckDisabled, e.checkIcon.className)), e;
}, em = {
	activeOption: void 0,
	focusVisible: !1,
	setActiveOption: () => null
}, tm = (e, t) => {
	"use no memo";
	let { multiselect: n, disableAutoFocus: r = !1 } = e, i = Yp(), { listboxRef: a, activeParentRef: o, controller: s } = Il({ matchOption: (e) => e.classList.contains(Zp.root) }), c = yl(Wp), l = Gp((e) => e.onActiveDescendantChange), u = Gp((e) => e.getOptionById), d = Gp((e) => e.getOptionsMatchingValue), f = c ? u : i.getOptionById, p = c ? d : i.getOptionsMatchingValue, m = j.useMemo(() => {
		let e = null, t = (e) => {
			l?.(e);
		};
		return (n) => {
			if (!n) {
				e?.removeEventListener("activedescendantchange", t);
				return;
			}
			e = n, e.addEventListener("activedescendantchange", t);
		};
	}, [l]), [h, g] = j.useState(!1);
	Hs(g);
	let _ = Tl(), v = El(), y = v ? _.controller : s, { clearSelection: b, selectedOptions: x, selectOption: S } = Xp(e), C = (e) => {
		let t = Jp(e, { open: !0 }), n = y.active(), r = n ? f(n) : null;
		switch (t) {
			case "First":
			case "Last":
			case "Next":
			case "Previous":
			case "PageDown":
			case "PageUp":
			case "CloseSelect":
			case "Select":
				e.preventDefault();
				break;
		}
		switch (t) {
			case "Next":
				r ? y.next() : y.first();
				break;
			case "Previous":
				r ? y.prev() : y.first();
				break;
			case "PageUp":
			case "First":
				y.first();
				break;
			case "PageDown":
			case "Last":
				y.last();
				break;
			case "Select":
			case "CloseSelect":
				r && S(e, r);
				break;
		}
	}, w = Gp((e) => e.selectedOptions), ee = Gp((e) => e.selectOption), te = c ? {
		selectedOptions: w,
		selectOption: ee,
		...em
	} : {
		selectedOptions: x,
		selectOption: S,
		...em
	};
	j.useEffect(() => {
		if (!v) {
			if (y.hideFocusVisibleAttributes(), !r) if (!n && te.selectedOptions.length > 0) {
				let e = p((e) => e === te.selectedOptions[0]).pop();
				e?.id && y.focus(e.id);
			} else y.first();
			return () => {
				y.blur();
			};
		}
	}, []);
	let ne = j.useCallback(() => {
		v || (y.showFocusVisibleAttributes(), h && y.scrollActiveIntoView());
	}, [
		y,
		v,
		h
	]), T = j.useCallback(() => {
		v || y.hideFocusVisibleAttributes();
	}, [y, v]), re = {
		components: { root: "div" },
		root: N(Ti("div", {
			ref: oa(t, o, a, m),
			role: n ? "menu" : "listbox",
			tabIndex: 0,
			...e
		}), { elementType: "div" }),
		standalone: !c,
		multiselect: n,
		clearSelection: b,
		activeDescendantController: y,
		onActiveDescendantChange: l,
		...i,
		...te
	};
	return re.root.onKeyDown = ta(ha(re.root.onKeyDown, C)), re.root.onFocus = ta(ha(re.root.onFocus, ne)), re.root.onBlur = ta(ha(re.root.onBlur, T)), re;
}, nm = (e, t) => /* @__PURE__ */ z(wl, {
	value: t.activeDescendant,
	children: /* @__PURE__ */ z(Wp.Provider, {
		value: t.listbox,
		children: /* @__PURE__ */ z(e.root, {})
	})
}), rm = { root: "fui-Listbox" }, im = /* @__PURE__ */ M({ root: {
	De3pzq: "fxugw4r",
	B7ck84d: "f1ewtqcl",
	mc9l5x: "f22iagw",
	Beiy3e4: "f1vx9l62",
	Bf4jedk: "f3hsy1e",
	Bmxbyg5: "f5zp4f",
	Bw0xxkn: 0,
	oeaueh: 0,
	Bpd4iqm: 0,
	Befb4lg: "f1iepc6i",
	Byoj8tv: 0,
	uwmqm3: 0,
	z189sj: 0,
	z8tnut: 0,
	B0ocmuz: "f1t35pdg",
	Belr9w4: "fiut8dr"
} }, { d: [
	".fxugw4r{background-color:var(--colorNeutralBackground1);}",
	".f1ewtqcl{box-sizing:border-box;}",
	".f22iagw{display:flex;}",
	".f1vx9l62{flex-direction:column;}",
	".f3hsy1e{min-width:160px;}",
	".f5zp4f{overflow-y:auto;}",
	[".f1iepc6i{outline:1px solid var(--colorTransparentStroke);}", { p: -1 }],
	[".f1t35pdg{padding:var(--spacingHorizontalXS);}", { p: -1 }],
	".fiut8dr{row-gap:var(--spacingHorizontalXXS);}"
] }), am = (e) => {
	"use no memo";
	let t = im();
	return e.root.className = k(rm.root, t.root, e.root.className), e;
}, om = /* @__PURE__ */ j.forwardRef((e, t) => {
	let n = tm(e, t), r = qp(n);
	return am(n), Vi("useListboxStyles_unstable")(n), nm(n, r);
});
om.displayName = "Listbox";
//#endregion
//#region node_modules/@fluentui/react-combobox/lib/components/Option/useOption.js
function sm(e, t) {
	if (e !== void 0) return e;
	let n = "", r = !1;
	return j.Children.forEach(t, (e) => {
		typeof e == "string" ? n += e : r = !0;
	}), r && console.warn("Provide a `text` prop to Option components when they contain non-string children."), n;
}
var cm = (e, t) => {
	let { children: n, disabled: r, text: i, value: a } = e, o = j.useRef(null), s = sm(i, n), c = a ?? s, l = aa("fluent-option", e.id), u = j.useMemo(() => ({
		id: l,
		disabled: r,
		text: s,
		value: c
	}), [
		l,
		r,
		s,
		c
	]), { controller: d } = Tl(), f = Gp((e) => e.multiselect), p = Gp((e) => e.registerOption), m = Gp((e) => {
		let t = e.selectedOptions;
		return c !== void 0 && t.find((e) => e === c) !== void 0;
	}), h = Gp((e) => e.selectOption), g = Gp((e) => e.onOptionClick), _ = /* @__PURE__ */ j.createElement(Y, null);
	f && (_ = m ? /* @__PURE__ */ j.createElement(Gl, null) : "");
	let v = (t) => {
		var n;
		if (r) {
			t.preventDefault();
			return;
		}
		d.focus(l), h(t, u), g(t), (n = e.onClick) == null || n.call(e, t);
	};
	j.useEffect(() => {
		if (l && o.current) return p(u, o.current);
	}, [
		l,
		u,
		p
	]);
	let y = f ? {
		role: "menuitemcheckbox",
		"aria-checked": m
	} : {
		role: "option",
		"aria-selected": m
	};
	return {
		components: {
			root: "div",
			checkIcon: "span"
		},
		root: N(Ti("div", {
			ref: oa(t, o),
			"aria-disabled": r ? "true" : void 0,
			id: l,
			...y,
			...e,
			onClick: v
		}), { elementType: "div" }),
		checkIcon: Gr(e.checkIcon, {
			renderByDefault: !0,
			defaultProps: {
				"aria-hidden": "true",
				children: _
			},
			elementType: "span"
		}),
		disabled: r,
		multiselect: f,
		selected: m,
		focusVisible: !1,
		active: !1
	};
}, lm = (e) => /* @__PURE__ */ Oa(e.root, { children: [e.checkIcon && /* @__PURE__ */ z(e.checkIcon, {}), e.root.children] }), um = /* @__PURE__ */ j.forwardRef((e, t) => {
	let n = cm(e, t);
	return $p(n), Vi("useOptionStyles_unstable")(n), lm(n);
});
um.displayName = "Option";
//#endregion
//#region node_modules/@fluentui/react-combobox/lib/utils/useComboboxBaseState.js
var dm = (e) => {
	"use no memo";
	let { appearance: t = "outline", disableAutoFocus: n, children: r, clearable: i = !1, editable: a = !1, inlinePopup: o = !1, mountNode: s = void 0, multiselect: c, onOpenChange: l, size: u = "medium", activeDescendantController: d, freeform: f = !1, disabled: p = !1, onActiveOptionChange: m = null } = e, h = Yp(), { getOptionsMatchingValue: g } = h, { getOptionById: _ } = h, v = j.useCallback(() => {
		let e = d.active();
		return e ? _(e) : void 0;
	}, [d, _]), y = v(), b = j.useCallback((e) => {
		let t;
		typeof e == "function" && (t = e(v())), t ? d.focus(t.id) : d.blur();
	}, [d, v]), [x, S] = j.useState(!1), [C, w] = j.useState(!1), ee = j.useRef(!1), te = na(), [ne, T] = qi({
		state: e.value,
		initialState: void 0
	}), { selectedOptions: re, selectOption: ie, clearSelection: ae } = Xp(e), oe = j.useCallback((e, t) => {
		$f.unstable_batchedUpdates(() => {
			T(void 0), ie(e, t);
		});
	}, [T, ie]), se = j.useMemo(() => {
		if (ne !== void 0) return ne;
		if (te && e.defaultValue !== void 0) return e.defaultValue;
		let t = g((e) => re.includes(e)).map((e) => e.text);
		return c ? a ? "" : t.join(", ") : t[0];
	}, [
		ne,
		a,
		g,
		c,
		re
	]), [ce, le] = qi({
		state: e.open,
		defaultState: e.defaultOpen,
		initialState: !1
	}), E = j.useCallback((e, t) => {
		p || (l?.(e, { open: t }), $f.unstable_batchedUpdates(() => {
			!t && !f && T(void 0), le(t);
		}));
	}, [
		l,
		le,
		T,
		f,
		p
	]);
	j.useEffect(() => {
		if (ce) {
			if (!c && re.length > 0) {
				let e = g((e) => e === re[0]).pop();
				e?.id && d.focus(e.id);
			}
		} else d.blur();
	}, [ce, d]), j.useEffect(() => {
		ce && !n && !d.active() && d.first();
	}, [
		ce,
		r,
		n,
		d,
		_
	]);
	let D = ta((e) => {
		let t = e.detail.previousId ? h.getOptionById(e.detail.previousId) : null, n = h.getOptionById(e.detail.id);
		m?.(e, {
			event: e,
			type: "change",
			previousOption: t,
			nextOption: n
		});
	});
	return {
		...h,
		freeform: f,
		disabled: p,
		selectOption: oe,
		clearSelection: ae,
		selectedOptions: re,
		activeOption: y,
		appearance: t,
		clearable: i,
		focusVisible: x,
		ignoreNextBlur: ee,
		inlinePopup: o,
		mountNode: s,
		open: ce,
		hasFocus: C,
		setActiveOption: b,
		setFocusVisible: S,
		setHasFocus: w,
		setOpen: E,
		setValue: T,
		size: u,
		value: se,
		multiselect: c,
		onOptionClick: ta((e) => {
			c || E(e, !1);
		}),
		onActiveDescendantChange: D
	};
};
//#endregion
//#region node_modules/@fluentui/react-combobox/lib/utils/useComboboxPositioning.js
function fm(e) {
	let { positioning: t } = e, { targetRef: n, containerRef: r } = Wf({
		position: "below",
		align: "start",
		offset: {
			crossAxis: 0,
			mainAxis: 2
		},
		fallbackPositions: [
			"above",
			"after",
			"after-top",
			"before",
			"before-top"
		],
		matchTargetSize: "width",
		autoSize: !0,
		...Cf(t)
	});
	return [r, n];
}
//#endregion
//#region node_modules/@fluentui/react-combobox/lib/utils/useListboxSlot.js
function pm(e, t, n) {
	let { state: { multiselect: r }, triggerRef: i, defaultProps: a } = n, o = aa("fluent-listbox", Jr(e) ? e.id : void 0), s = Gr(e, {
		renderByDefault: !0,
		elementType: om,
		defaultProps: {
			id: o,
			multiselect: r,
			tabIndex: void 0,
			...a
		}
	}), c = Sp({ id: o }, { supportsLabelFor: !0 });
	s && !s["aria-label"] && !s["aria-labelledby"] && c["aria-labelledby"] && (s["aria-labelledby"] = c["aria-labelledby"]);
	let l = ta(ha((e) => {
		e.preventDefault();
	}, s?.onMouseDown)), u = ta(ha((e) => {
		var t;
		e.preventDefault(), (t = i.current) == null || t.focus();
	}, s?.onClick)), d = oa(s?.ref, t);
	return s && (s.ref = d, s.onMouseDown = l, s.onClick = u), s;
}
//#endregion
//#region node_modules/@fluentui/react-combobox/lib/utils/useTriggerSlot.js
function mm(e, t, n) {
	let { state: { open: r, setOpen: i, setHasFocus: a }, defaultProps: o, elementType: s, activeDescendantController: c } = n, l = N(e, {
		defaultProps: {
			type: "text",
			"aria-expanded": r,
			role: "combobox",
			...typeof o == "object" && o
		},
		elementType: s
	});
	return l.ref = oa(j.useRef(null), l.ref, t), l.onBlur = ha((e) => {
		i(e, !1), a(!1);
	}, l.onBlur), l.onFocus = ha((e) => {
		e.target === e.currentTarget && a(!0);
	}, l.onFocus), l.onClick = ha((e) => {
		i(e, !r);
	}, l.onClick), l.onKeyDown = ha(hm({
		activeDescendantController: c,
		...n.state
	}), l.onKeyDown), l;
}
function hm(e) {
	let { activeDescendantController: t, getOptionById: n, setOpen: r, selectOption: i, multiselect: a, open: o } = e, s = j.useCallback(() => {
		let e = t.active();
		return e ? n(e) : void 0;
	}, [t, n]), c = () => {
		t.first();
	}, l = () => {
		t.last();
	}, u = (e) => {
		e ? t.next() : t.first();
	}, d = (e) => {
		e ? t.prev() : t.first();
	}, f = () => {
		for (let e = 0; e < 10; e++) t.prev();
	}, p = () => {
		for (let e = 0; e < 10; e++) t.next();
	}, m = Us();
	return ta((e) => {
		let t = Jp(e, {
			open: o,
			multiselect: a
		}), n = s();
		switch (t) {
			case "First":
			case "Last":
			case "Next":
			case "Previous":
			case "PageDown":
			case "PageUp":
			case "Open":
			case "Close":
			case "CloseSelect":
			case "Select":
				e.preventDefault();
				break;
		}
		switch (m(!0), t) {
			case "First":
				c();
				break;
			case "Last":
				l();
				break;
			case "Next":
				u(n);
				break;
			case "Previous":
				d(n);
				break;
			case "PageDown":
				p();
				break;
			case "PageUp":
				f();
				break;
			case "Open":
				r(e, !0);
				break;
			case "Close":
				e.stopPropagation(), r(e, !1);
				break;
			case "CloseSelect": !a && !n?.disabled && r(e, !1);
			case "Select":
				n && i(e, n);
				break;
			case "Tab":
				!a && n && i(e, n);
				break;
		}
	});
}
//#endregion
//#region node_modules/@fluentui/react-combobox/lib/components/Dropdown/useButtonTriggerSlot.js
function gm(e, t, n) {
	"use no memo";
	let { state: { open: r, setOpen: i, getOptionById: a }, defaultProps: o, activeDescendantController: s } = n, c = j.useRef(""), [l, u] = ma(), d = (e, t = { startFromNext: !1 }) => {
		let { startFromNext: n } = t, r = s.active();
		return s.find((t) => {
			let n = a(t);
			return !!n && e(n.text);
		}, { startFrom: n ? s.next({ passive: !0 }) : r }) || s.find((t) => {
			let n = a(t);
			return !!n && e(n.text);
		});
	}, f = () => {
		d((e) => e.toLocaleLowerCase().indexOf(c.current) === 0, { startFromNext: c.current.length === 1 }) || _m(c.current) && d((e) => e.toLocaleLowerCase().indexOf(c.current[0]) === 0, { startFromNext: !0 }) || s.blur();
	}, p = (e) => {
		u(), Jp(e) === "Type" && (c.current += e.key.toLowerCase(), l(() => {
			c.current = "";
		}, 500), r && f(), !r && i(e, !0));
	}, m = mm(e, t, {
		state: n.state,
		defaultProps: o,
		elementType: "button",
		activeDescendantController: s
	});
	return m.onKeyDown = ha(p, m.onKeyDown), m;
}
function _m(e) {
	for (let t = 1; t < e.length; t++) if (e[t] !== e[t - 1]) return !1;
	return !0;
}
//#endregion
//#region node_modules/@fluentui/react-combobox/lib/components/Dropdown/useDropdown.js
var vm = (e, t) => {
	"use no memo";
	e = Sp(e, {
		supportsLabelFor: !0,
		supportsSize: !0
	});
	let { listboxRef: n, activeParentRef: r, controller: i } = Il({ matchOption: (e) => e.classList.contains(Zp.root) }), a = dm({
		...e,
		activeDescendantController: i,
		freeform: !1
	}), { clearable: o, clearSelection: s, disabled: c, hasFocus: l, multiselect: u, open: d, selectedOptions: f, setOpen: p } = a, { primary: m, root: h } = wi({
		props: e,
		primarySlotTagName: "button",
		excludedPropNames: ["children"]
	}), [g, _] = fm(e), v = j.useRef(null), y = pm(e.listbox, oa(g, n), {
		state: a,
		triggerRef: v,
		defaultProps: { children: e.children }
	}), { targetDocument: b } = F();
	ca({
		element: b,
		callback: (e) => p(e, !1),
		refs: [
			v,
			g,
			_
		],
		disabled: !d
	});
	let x = gm(e.button ?? {}, oa(v, r, t), {
		state: a,
		defaultProps: {
			type: "button",
			tabIndex: m.disabled ? void 0 : 0,
			children: a.value || e.placeholder,
			"aria-controls": d ? y?.id : void 0,
			...m
		},
		activeDescendantController: i
	}), S = N(e.root, {
		defaultProps: {
			"aria-owns": !e.inlinePopup && d ? y?.id : void 0,
			children: e.children,
			...h
		},
		elementType: "div"
	});
	S.ref = oa(S.ref, _);
	let C = f.length > 0 && !c && o && !u, w = {
		components: {
			root: "div",
			button: "button",
			clearButton: "button",
			expandIcon: "span",
			listbox: om
		},
		root: S,
		button: x,
		listbox: d || l ? y : void 0,
		clearButton: Gr(e.clearButton, {
			defaultProps: {
				"aria-label": "Clear selection",
				children: /* @__PURE__ */ j.createElement(Ul, null),
				tabIndex: C ? 0 : void 0,
				type: "button"
			},
			elementType: "button",
			renderByDefault: !0
		}),
		expandIcon: Gr(e.expandIcon, {
			renderByDefault: !0,
			defaultProps: { children: /* @__PURE__ */ j.createElement(Vl, null) },
			elementType: "span"
		}),
		placeholderVisible: !a.value && !!e.placeholder,
		showClearButton: C,
		activeDescendantController: i,
		...a
	}, ee = ta(ha(w.clearButton?.onClick, (e) => {
		var t;
		s(e), (t = v.current) == null || t.focus();
	}));
	return w.clearButton && (w.clearButton.onClick = ee), u && (w.clearButton = void 0), w;
}, ym = (e, t) => /* @__PURE__ */ z(e.root, { children: /* @__PURE__ */ z(wl, {
	value: t.activeDescendant,
	children: /* @__PURE__ */ z(Wp.Provider, {
		value: t.listbox,
		children: /* @__PURE__ */ Oa(Hp.Provider, {
			value: t.combobox,
			children: [
				/* @__PURE__ */ Oa(e.button, { children: [e.button.children, e.expandIcon && /* @__PURE__ */ z(e.expandIcon, {})] }),
				e.clearButton && /* @__PURE__ */ z(e.clearButton, {}),
				e.listbox && (e.inlinePopup ? /* @__PURE__ */ z(e.listbox, {}) : /* @__PURE__ */ z(tp, {
					mountNode: e.mountNode,
					children: /* @__PURE__ */ z(e.listbox, {})
				}))
			]
		})
	})
}) }), bm = {
	root: "fui-Dropdown",
	button: "fui-Dropdown__button",
	clearButton: "fui-Dropdown__clearButton",
	expandIcon: "fui-Dropdown__expandIcon",
	listbox: "fui-Dropdown__listbox"
}, xm = /* @__PURE__ */ M({
	root: {
		Beyfa6y: 0,
		Bbmb7ep: 0,
		Btl43ni: 0,
		B7oj6ja: 0,
		Dimara: "ft85np5",
		B7ck84d: "f1ewtqcl",
		mc9l5x: "ftuwxu6",
		Bf4jedk: "f1exfvgq",
		qhf8xq: "f10pi13n",
		ha4doy: "fmrv4ls",
		Bbr2w1p: "f14a1fxs",
		Bduesf4: "f3e99gv",
		Bpq79vn: "fhljsf7",
		li1rpt: "f1gw3sf2",
		Bsft5z2: "f13zj6fq",
		E3zdtr: "f1mdlcz9",
		Eqx8gd: ["f1a7op3", "f1cjjd47"],
		By385i5: "f1gboi2j",
		B1piin3: ["f1cjjd47", "f1a7op3"],
		Dlnsje: "ffyw7fx",
		d9w3h3: ["f1kp91vd", "f1ibwz09"],
		B3778ie: ["f1ibwz09", "f1kp91vd"],
		B1q35kw: 0,
		Bw17bha: 0,
		Bcgy8vk: 0,
		Bjuhk93: "f1mnjydx",
		Gjdm7m: "f13evtba",
		b1kco5: "f1yk9hq",
		Ba2ppi3: "fhwpy7i",
		F2fol1: "f14ee0xe",
		lck23g: "f1xhbsuh",
		wi16st: "fsrmcvb",
		ywj3b2: "f1t3k7v9",
		umuwi5: "fjw5xc1",
		Blcqepd: "f1xdyd5c",
		nplu4u: "fatpbeo",
		Bioka5o: "fb7uyps",
		Bnupc0a: "fx04xgm",
		bing71: "f1c7in40",
		Bercvud: "f1ibeo51",
		Br277j9: "f18qfb8s",
		Btis473: "f1m082s7"
	},
	listbox: {
		B7ck84d: "f1ewtqcl",
		E5pizo: "f1hg901r",
		Beyfa6y: 0,
		Bbmb7ep: 0,
		Btl43ni: 0,
		B7oj6ja: 0,
		Dimara: "ft85np5",
		Bxyxcbc: "fmmk62d"
	},
	listboxCollapsed: { mc9l5x: "fjseox" },
	inlineListbox: { Bj3rh1h: "f19g0ac" },
	button: {
		Bt984gj: "f122n59",
		De3pzq: "f1c21dwh",
		Bgfg5da: 0,
		B9xav0g: 0,
		oivjwe: 0,
		Bn0qgzm: 0,
		B4g9neb: 0,
		zhjwy3: 0,
		wvpqe5: 0,
		ibv6hh: 0,
		u1mtju: 0,
		h3c5rm: 0,
		vrafjx: 0,
		Bekrc4i: 0,
		i8vvqc: 0,
		g2u3we: 0,
		icvyot: 0,
		B4j52fo: 0,
		irswps: "f3bhgqh",
		B7ck84d: "f1ewtqcl",
		sj55zd: "f19n0e5",
		i8kkvl: "f14mj54c",
		Bceei9c: "f1k6fduh",
		mc9l5x: "f13qh94s",
		Bahqtrf: "fk6fouc",
		Budl1dq: "f12nh0o2",
		Brf1p80: "f1869bpl",
		fsow6f: ["f1o700av", "fes3tcz"],
		a9b677: "fly5x3f",
		Brovlpu: "ftqa4ok"
	},
	placeholder: { sj55zd: "fxc4j92" },
	small: {
		Bahqtrf: "fk6fouc",
		Be2twd7: "fy9rknc",
		Bhrd7zp: "figsok6",
		Bg96gwp: "fwrc4pm",
		Byoj8tv: 0,
		uwmqm3: 0,
		z189sj: 0,
		z8tnut: 0,
		B0ocmuz: ["fye6m5k", "f3cq2dl"]
	},
	medium: {
		Bahqtrf: "fk6fouc",
		Be2twd7: "fkhj508",
		Bhrd7zp: "figsok6",
		Bg96gwp: "f1i3iumi",
		Byoj8tv: 0,
		uwmqm3: 0,
		z189sj: 0,
		z8tnut: 0,
		B0ocmuz: ["f14ev680", "f58uxzw"]
	},
	large: {
		i8kkvl: "f1rjii52",
		Bahqtrf: "fk6fouc",
		Be2twd7: "fod5ikn",
		Bhrd7zp: "figsok6",
		Bg96gwp: "faaz57k",
		Byoj8tv: 0,
		uwmqm3: 0,
		z189sj: 0,
		z8tnut: 0,
		B0ocmuz: ["f139mn7i", "f1v3q0m"]
	},
	outline: {
		De3pzq: "fxugw4r",
		Bgfg5da: 0,
		B9xav0g: "f1c1zstj",
		oivjwe: 0,
		Bn0qgzm: 0,
		B4g9neb: 0,
		zhjwy3: 0,
		wvpqe5: 0,
		ibv6hh: 0,
		u1mtju: 0,
		h3c5rm: 0,
		vrafjx: 0,
		Bekrc4i: 0,
		i8vvqc: 0,
		g2u3we: 0,
		icvyot: 0,
		B4j52fo: 0,
		irswps: "fhz96rm"
	},
	outlineInteractive: {
		Bgoe8wy: "fvcxoqz",
		Bwzppfd: ["f1ub3y4t", "f1m52nbi"],
		oetu4i: "f1l4zc64",
		gg5e9n: ["f1m52nbi", "f1ub3y4t"],
		B6oc9vd: "fvs00aa",
		ak43y8: ["f1assf6x", "f4ruux4"],
		wmxk5l: "f1z0osm6",
		B50zh58: ["f4ruux4", "f1assf6x"],
		Bvq3b66: "f1b473iu",
		Brahy3i: ["f381qr8", "ft4skwv"],
		zoxjo1: "f1qzcrsd",
		an54nd: ["ft4skwv", "f381qr8"]
	},
	underline: {
		De3pzq: "f1c21dwh",
		B9xav0g: 0,
		oivjwe: 0,
		Bn0qgzm: 0,
		Bgfg5da: "f9ez7ne",
		Beyfa6y: 0,
		Bbmb7ep: 0,
		Btl43ni: 0,
		B7oj6ja: 0,
		Dimara: "fokr779"
	},
	"filled-lighter": {
		De3pzq: "fxugw4r",
		Bgfg5da: 0,
		B9xav0g: 0,
		oivjwe: 0,
		Bn0qgzm: 0,
		B4g9neb: 0,
		zhjwy3: 0,
		wvpqe5: 0,
		ibv6hh: 0,
		u1mtju: 0,
		h3c5rm: 0,
		vrafjx: 0,
		Bekrc4i: 0,
		i8vvqc: 0,
		g2u3we: 0,
		icvyot: 0,
		B4j52fo: 0,
		irswps: "fs2rfia"
	},
	"filled-darker": {
		De3pzq: "f16xq7d1",
		Bgfg5da: 0,
		B9xav0g: 0,
		oivjwe: 0,
		Bn0qgzm: 0,
		B4g9neb: 0,
		zhjwy3: 0,
		wvpqe5: 0,
		ibv6hh: 0,
		u1mtju: 0,
		h3c5rm: 0,
		vrafjx: 0,
		Bekrc4i: 0,
		i8vvqc: 0,
		g2u3we: 0,
		icvyot: 0,
		B4j52fo: 0,
		irswps: "fs2rfia"
	},
	invalid: {
		tvckwq: "fs4k3qj",
		gk2u95: ["fcee079", "fmyw78r"],
		hhx65j: "f1fgmyf4",
		Bxowmz0: ["fmyw78r", "fcee079"]
	},
	invalidUnderline: { hhx65j: "f1fgmyf4" },
	disabled: {
		Bceei9c: "fdrzuqr",
		De3pzq: "f1c21dwh",
		g2u3we: "f1jj8ep1",
		h3c5rm: ["f15xbau", "fy0fskl"],
		B9xav0g: "f4ikngz",
		zhjwy3: ["fy0fskl", "f15xbau"],
		Bcq6wej: "f9dbb4x",
		Jcjdmf: ["f3qs60o", "f5u9ap2"],
		sc4o1m: "fwd1oij",
		Bosien3: ["f5u9ap2", "f3qs60o"]
	},
	disabledText: {
		sj55zd: "f1s2aq7o",
		Bceei9c: "fdrzuqr"
	},
	hidden: { mc9l5x: "fjseox" }
}, {
	d: [
		[".ft85np5{border-radius:var(--borderRadiusMedium);}", { p: -1 }],
		".f1ewtqcl{box-sizing:border-box;}",
		".ftuwxu6{display:inline-flex;}",
		".f1exfvgq{min-width:250px;}",
		".f10pi13n{position:relative;}",
		".fmrv4ls{vertical-align:middle;}",
		".f1gw3sf2::after{box-sizing:border-box;}",
		".f13zj6fq::after{content:\"\";}",
		".f1mdlcz9::after{position:absolute;}",
		".f1a7op3::after{left:-1px;}",
		".f1cjjd47::after{right:-1px;}",
		".f1gboi2j::after{bottom:-1px;}",
		".ffyw7fx::after{height:max(var(--strokeWidthThick), var(--borderRadiusMedium));}",
		".f1kp91vd::after{border-bottom-left-radius:var(--borderRadiusMedium);}",
		".f1ibwz09::after{border-bottom-right-radius:var(--borderRadiusMedium);}",
		[".f1mnjydx::after{border-bottom:var(--strokeWidthThick) solid var(--colorCompoundBrandStroke);}", { p: -1 }],
		".f13evtba::after{clip-path:inset(calc(100% - 2px) 0 0 0);}",
		".f1yk9hq::after{transform:scaleX(0);}",
		".fhwpy7i::after{transition-property:transform;}",
		".f14ee0xe::after{transition-duration:var(--durationUltraFast);}",
		".f1xhbsuh::after{transition-delay:var(--curveAccelerateMid);}",
		".f1hg901r{box-shadow:var(--shadow16);}",
		[".ft85np5{border-radius:var(--borderRadiusMedium);}", { p: -1 }],
		".fmmk62d{max-height:80vh;}",
		".fjseox{display:none;}",
		".f19g0ac{z-index:1;}",
		".f122n59{align-items:center;}",
		".f1c21dwh{background-color:var(--colorTransparentBackground);}",
		[".f3bhgqh{border:none;}", { p: -2 }],
		".f19n0e5{color:var(--colorNeutralForeground1);}",
		".f14mj54c{column-gap:var(--spacingHorizontalXXS);}",
		".f1k6fduh{cursor:pointer;}",
		".f13qh94s{display:grid;}",
		".fk6fouc{font-family:var(--fontFamilyBase);}",
		".f12nh0o2{grid-template-columns:[content] 1fr [icon] auto [end];}",
		".f1869bpl{justify-content:space-between;}",
		".f1o700av{text-align:left;}",
		".fes3tcz{text-align:right;}",
		".fly5x3f{width:100%;}",
		".fxc4j92{color:var(--colorNeutralForeground4);}",
		".fy9rknc{font-size:var(--fontSizeBase200);}",
		".figsok6{font-weight:var(--fontWeightRegular);}",
		".fwrc4pm{line-height:var(--lineHeightBase200);}",
		[".fye6m5k{padding:3px var(--spacingHorizontalSNudge) 3px calc(var(--spacingHorizontalSNudge) + var(--spacingHorizontalXXS));}", { p: -1 }],
		[".f3cq2dl{padding:3px calc(var(--spacingHorizontalSNudge) + var(--spacingHorizontalXXS)) 3px var(--spacingHorizontalSNudge);}", { p: -1 }],
		".fkhj508{font-size:var(--fontSizeBase300);}",
		".f1i3iumi{line-height:var(--lineHeightBase300);}",
		[".f14ev680{padding:5px var(--spacingHorizontalMNudge) 5px calc(var(--spacingHorizontalMNudge) + var(--spacingHorizontalXXS));}", { p: -1 }],
		[".f58uxzw{padding:5px calc(var(--spacingHorizontalMNudge) + var(--spacingHorizontalXXS)) 5px var(--spacingHorizontalMNudge);}", { p: -1 }],
		".f1rjii52{column-gap:var(--spacingHorizontalSNudge);}",
		".fod5ikn{font-size:var(--fontSizeBase400);}",
		".faaz57k{line-height:var(--lineHeightBase400);}",
		[".f139mn7i{padding:7px var(--spacingHorizontalM) 7px calc(var(--spacingHorizontalM) + var(--spacingHorizontalSNudge));}", { p: -1 }],
		[".f1v3q0m{padding:7px calc(var(--spacingHorizontalM) + var(--spacingHorizontalSNudge)) 7px var(--spacingHorizontalM);}", { p: -1 }],
		".fxugw4r{background-color:var(--colorNeutralBackground1);}",
		[".fhz96rm{border:var(--strokeWidthThin) solid var(--colorNeutralStroke1);}", { p: -2 }],
		".f1c1zstj{border-bottom-color:var(--colorNeutralStrokeAccessible);}",
		[".f9ez7ne{border-bottom:var(--strokeWidthThin) solid var(--colorNeutralStrokeAccessible);}", { p: -1 }],
		[".fokr779{border-radius:0;}", { p: -1 }],
		[".fs2rfia{border:var(--strokeWidthThin) solid transparent;}", { p: -2 }],
		".f16xq7d1{background-color:var(--colorNeutralBackground3);}",
		[".fs2rfia{border:var(--strokeWidthThin) solid transparent;}", { p: -2 }],
		".fs4k3qj:not(:focus-within),.fs4k3qj:hover:not(:focus-within){border-top-color:var(--colorPaletteRedBorder2);}",
		".fcee079:not(:focus-within),.fcee079:hover:not(:focus-within){border-right-color:var(--colorPaletteRedBorder2);}",
		".fmyw78r:not(:focus-within),.fmyw78r:hover:not(:focus-within){border-left-color:var(--colorPaletteRedBorder2);}",
		".f1fgmyf4:not(:focus-within),.f1fgmyf4:hover:not(:focus-within){border-bottom-color:var(--colorPaletteRedBorder2);}",
		".fdrzuqr{cursor:not-allowed;}",
		".f1jj8ep1{border-top-color:var(--colorNeutralStrokeDisabled);}",
		".f15xbau{border-right-color:var(--colorNeutralStrokeDisabled);}",
		".fy0fskl{border-left-color:var(--colorNeutralStrokeDisabled);}",
		".f4ikngz{border-bottom-color:var(--colorNeutralStrokeDisabled);}",
		".f1s2aq7o{color:var(--colorNeutralForegroundDisabled);}"
	],
	w: [
		".f14a1fxs:focus-within{outline-width:2px;}",
		".f3e99gv:focus-within{outline-style:solid;}",
		".fhljsf7:focus-within{outline-color:transparent;}",
		".fjw5xc1:focus-within::after{transform:scaleX(1);}",
		".f1xdyd5c:focus-within::after{transition-property:transform;}",
		".fatpbeo:focus-within::after{transition-duration:var(--durationNormal);}",
		".fb7uyps:focus-within::after{transition-delay:var(--curveDecelerateMid);}",
		".f1ibeo51:focus-within:active::after{border-bottom-color:var(--colorCompoundBrandStrokePressed);}",
		".f1b473iu:focus-within{border-top-color:var(--colorNeutralStroke1Pressed);}",
		".f381qr8:focus-within{border-right-color:var(--colorNeutralStroke1Pressed);}",
		".ft4skwv:focus-within{border-left-color:var(--colorNeutralStroke1Pressed);}",
		".f1qzcrsd:focus-within{border-bottom-color:var(--colorNeutralStrokeAccessiblePressed);}"
	],
	m: [
		["@media screen and (prefers-reduced-motion: reduce){.fsrmcvb::after{transition-duration:0.01ms;}}", { m: "screen and (prefers-reduced-motion: reduce)" }],
		["@media screen and (prefers-reduced-motion: reduce){.f1t3k7v9::after{transition-delay:0.01ms;}}", { m: "screen and (prefers-reduced-motion: reduce)" }],
		["@media screen and (prefers-reduced-motion: reduce){.fx04xgm:focus-within::after{transition-duration:0.01ms;}}", { m: "screen and (prefers-reduced-motion: reduce)" }],
		["@media screen and (prefers-reduced-motion: reduce){.f1c7in40:focus-within::after{transition-delay:0.01ms;}}", { m: "screen and (prefers-reduced-motion: reduce)" }],
		["@media (forced-colors: active){.f9dbb4x{border-top-color:GrayText;}}", { m: "(forced-colors: active)" }],
		["@media (forced-colors: active){.f3qs60o{border-right-color:GrayText;}.f5u9ap2{border-left-color:GrayText;}}", { m: "(forced-colors: active)" }],
		["@media (forced-colors: active){.fwd1oij{border-bottom-color:GrayText;}}", { m: "(forced-colors: active)" }]
	],
	t: ["@supports selector(:has(*)){.f18qfb8s:has(.fui-Dropdown__clearButton:focus)::after{border-bottom-color:initial;}}", "@supports selector(:has(*)){.f1m082s7:has(.fui-Dropdown__clearButton:focus)::after{transform:scaleX(0);}}"],
	f: [".ftqa4ok:focus{outline-style:none;}"],
	h: [
		".fvcxoqz:hover{border-top-color:var(--colorNeutralStroke1Hover);}",
		".f1ub3y4t:hover{border-right-color:var(--colorNeutralStroke1Hover);}",
		".f1m52nbi:hover{border-left-color:var(--colorNeutralStroke1Hover);}",
		".f1l4zc64:hover{border-bottom-color:var(--colorNeutralStrokeAccessibleHover);}"
	],
	a: [
		".fvs00aa:active{border-top-color:var(--colorNeutralStroke1Pressed);}",
		".f1assf6x:active{border-right-color:var(--colorNeutralStroke1Pressed);}",
		".f4ruux4:active{border-left-color:var(--colorNeutralStroke1Pressed);}",
		".f1z0osm6:active{border-bottom-color:var(--colorNeutralStrokeAccessiblePressed);}"
	]
}), Sm = /* @__PURE__ */ M({
	icon: {
		B7ck84d: "f1ewtqcl",
		sj55zd: "fxkbij4",
		mc9l5x: "ftgm304",
		Be2twd7: "f1pp30po",
		Br312pm: "f12w6cgp",
		Bw0ie65: "f8bv1bt",
		Bo70h7d: "fvc9v3g"
	},
	small: {
		Be2twd7: "f4ybsrx",
		Frg6f3: ["f1h9en5y", "f1xk557c"]
	},
	medium: {
		Be2twd7: "fe5j1ua",
		Frg6f3: ["f1h9en5y", "f1xk557c"]
	},
	large: {
		Be2twd7: "f1rt2boy",
		Frg6f3: ["f1t5qyk5", "f1ikr372"]
	},
	disabled: { sj55zd: "f1s2aq7o" }
}, { d: [
	".f1ewtqcl{box-sizing:border-box;}",
	".fxkbij4{color:var(--colorNeutralStrokeAccessible);}",
	".ftgm304{display:block;}",
	".f1pp30po{font-size:var(--fontSizeBase500);}",
	".f12w6cgp{grid-column-start:icon;}",
	".f8bv1bt{grid-column-end:end;}",
	".fvc9v3g svg{display:block;}",
	".f4ybsrx{font-size:16px;}",
	".f1h9en5y{margin-left:var(--spacingHorizontalXXS);}",
	".f1xk557c{margin-right:var(--spacingHorizontalXXS);}",
	".fe5j1ua{font-size:20px;}",
	".f1rt2boy{font-size:24px;}",
	".f1t5qyk5{margin-left:var(--spacingHorizontalSNudge);}",
	".f1ikr372{margin-right:var(--spacingHorizontalSNudge);}",
	".f1s2aq7o{color:var(--colorNeutralForegroundDisabled);}"
] }), Cm = /* @__PURE__ */ Rr("rticfuj", "r1vp6jef", {
	r: [
		".rticfuj{align-self:center;background-color:var(--colorTransparentBackground);border:none;cursor:pointer;height:fit-content;margin:0;margin-right:var(--spacingHorizontalMNudge);padding:0;position:relative;}",
		".rticfuj:focus{outline-style:none;}",
		".rticfuj:focus-visible{outline-style:none;}",
		".rticfuj[data-fui-focus-visible]{border-top-color:transparent;border-right-color:transparent;border-bottom-color:transparent;border-left-color:transparent;}",
		".rticfuj[data-fui-focus-visible]::after{content:\"\";position:absolute;pointer-events:none;z-index:1;border:2px solid var(--colorStrokeFocus2);border-radius:var(--borderRadiusMedium);top:calc(2px * -1);right:calc(2px * -1);bottom:calc(2px * -1);left:calc(2px * -1);}",
		".r1vp6jef{align-self:center;background-color:var(--colorTransparentBackground);border:none;cursor:pointer;height:fit-content;margin:0;margin-left:var(--spacingHorizontalMNudge);padding:0;position:relative;}",
		".r1vp6jef:focus{outline-style:none;}",
		".r1vp6jef:focus-visible{outline-style:none;}",
		".r1vp6jef[data-fui-focus-visible]{border-top-color:transparent;border-left-color:transparent;border-bottom-color:transparent;border-right-color:transparent;}",
		".r1vp6jef[data-fui-focus-visible]::after{content:\"\";position:absolute;pointer-events:none;z-index:1;border:2px solid var(--colorStrokeFocus2);border-radius:var(--borderRadiusMedium);top:calc(2px * -1);left:calc(2px * -1);bottom:calc(2px * -1);right:calc(2px * -1);}"
	],
	s: ["@media (forced-colors: active){.rticfuj[data-fui-focus-visible]::after{border-top-color:Highlight;border-right-color:Highlight;border-bottom-color:Highlight;border-left-color:Highlight;}}", "@media (forced-colors: active){.r1vp6jef[data-fui-focus-visible]::after{border-top-color:Highlight;border-left-color:Highlight;border-bottom-color:Highlight;border-right-color:Highlight;}}"]
}), wm = (e) => {
	"use no memo";
	let { appearance: t, open: n, placeholderVisible: r, showClearButton: i, size: a } = e, o = `${e.button["aria-invalid"]}` == "true", s = e.button.disabled, c = xm(), l = Sm(), u = Cm();
	return e.root.className = k(bm.root, c.root, c[t], !s && t === "outline" && c.outlineInteractive, o && t !== "underline" && c.invalid, o && t === "underline" && c.invalidUnderline, s && c.disabled, e.root.className), e.button.className = k(bm.button, c.button, c[a], r && c.placeholder, s && c.disabledText, e.button.className), e.listbox && (e.listbox.className = k(bm.listbox, c.listbox, e.inlinePopup && c.inlineListbox, !n && c.listboxCollapsed, e.listbox.className)), e.expandIcon && (e.expandIcon.className = k(bm.expandIcon, l.icon, l[a], s && l.disabled, i && c.hidden, e.expandIcon.className)), e.clearButton && (e.clearButton.className = k(bm.clearButton, u, l.icon, l[a], s && l.disabled, !i && c.hidden, e.clearButton.className)), e;
}, Tm = /* @__PURE__ */ j.forwardRef((e, t) => {
	let n = vm(e, t), r = Kp(n);
	return wm(n), Vi("useDropdownStyles_unstable")(n), ym(n, r);
});
Tm.displayName = "Dropdown";
//#endregion
//#region node_modules/@fluentui/react-input/lib/components/Input/useInput.js
var Em = (e, t) => {
	e = Sp(e, {
		supportsLabelFor: !0,
		supportsRequired: !0,
		supportsSize: !0
	});
	let n = Li(), { size: r = "medium", appearance: i = n.inputDefaultAppearance ?? "outline", onChange: a } = e, [o, s] = qi({
		state: e.value,
		defaultState: e.defaultValue,
		initialState: ""
	}), c = wi({
		props: e,
		primarySlotTagName: "input",
		excludedPropNames: [
			"size",
			"onChange",
			"value",
			"defaultValue"
		]
	}), l = {
		size: r,
		appearance: i,
		components: {
			root: "span",
			input: "input",
			contentBefore: "span",
			contentAfter: "span"
		},
		input: N(e.input, {
			defaultProps: {
				type: "text",
				ref: t,
				...c.primary
			},
			elementType: "input"
		}),
		contentAfter: Gr(e.contentAfter, { elementType: "span" }),
		contentBefore: Gr(e.contentBefore, { elementType: "span" }),
		root: N(e.root, {
			defaultProps: c.root,
			elementType: "span"
		})
	};
	return l.input.value = o, l.input.onChange = ta((e) => {
		let t = e.target.value;
		a?.(e, { value: t }), s(t);
	}), l;
}, Dm = (e) => /* @__PURE__ */ Oa(e.root, { children: [
	e.contentBefore && /* @__PURE__ */ z(e.contentBefore, {}),
	/* @__PURE__ */ z(e.input, {}),
	e.contentAfter && /* @__PURE__ */ z(e.contentAfter, {})
] }), Om = {
	root: "fui-Input",
	input: "fui-Input__input",
	contentBefore: "fui-Input__contentBefore",
	contentAfter: "fui-Input__contentAfter"
};
Zc.spacingHorizontalSNudge, Zc.spacingHorizontalMNudge, Zc.spacingHorizontalM, Zc.spacingHorizontalXXS, Zc.spacingHorizontalXXS, Zc.spacingHorizontalSNudge, Zc.spacingHorizontalS, Zc.spacingHorizontalM, `${Zc.spacingHorizontalM}${Zc.spacingHorizontalSNudge}`;
var km = /* @__PURE__ */ Rr("r1oeeo9n", "r9sxh5", {
	r: [
		".r1oeeo9n{display:inline-flex;align-items:center;flex-wrap:nowrap;gap:var(--spacingHorizontalXXS);border-radius:var(--borderRadiusMedium);position:relative;box-sizing:border-box;vertical-align:middle;min-height:32px;font-family:var(--fontFamilyBase);font-size:var(--fontSizeBase300);font-weight:var(--fontWeightRegular);line-height:var(--lineHeightBase300);background-color:var(--colorNeutralBackground1);border:1px solid var(--colorNeutralStroke1);border-bottom-color:var(--colorNeutralStrokeAccessible);}",
		".r1oeeo9n::after{box-sizing:border-box;content:\"\";position:absolute;left:-1px;bottom:-1px;right:-1px;height:max(2px, var(--borderRadiusMedium));border-bottom-left-radius:var(--borderRadiusMedium);border-bottom-right-radius:var(--borderRadiusMedium);border-bottom:2px solid var(--colorCompoundBrandStroke);clip-path:inset(calc(100% - 2px) 0 0 0);transform:scaleX(0);transition-property:transform;transition-duration:var(--durationUltraFast);transition-delay:var(--curveAccelerateMid);}",
		".r1oeeo9n:focus-within::after{transform:scaleX(1);transition-property:transform;transition-duration:var(--durationNormal);transition-delay:var(--curveDecelerateMid);}",
		".r1oeeo9n:focus-within:active::after{border-bottom-color:var(--colorCompoundBrandStrokePressed);}",
		".r1oeeo9n:focus-within{outline:2px solid transparent;}",
		".r9sxh5{display:inline-flex;align-items:center;flex-wrap:nowrap;gap:var(--spacingHorizontalXXS);border-radius:var(--borderRadiusMedium);position:relative;box-sizing:border-box;vertical-align:middle;min-height:32px;font-family:var(--fontFamilyBase);font-size:var(--fontSizeBase300);font-weight:var(--fontWeightRegular);line-height:var(--lineHeightBase300);background-color:var(--colorNeutralBackground1);border:1px solid var(--colorNeutralStroke1);border-bottom-color:var(--colorNeutralStrokeAccessible);}",
		".r9sxh5::after{box-sizing:border-box;content:\"\";position:absolute;right:-1px;bottom:-1px;left:-1px;height:max(2px, var(--borderRadiusMedium));border-bottom-right-radius:var(--borderRadiusMedium);border-bottom-left-radius:var(--borderRadiusMedium);border-bottom:2px solid var(--colorCompoundBrandStroke);clip-path:inset(calc(100% - 2px) 0 0 0);transform:scaleX(0);transition-property:transform;transition-duration:var(--durationUltraFast);transition-delay:var(--curveAccelerateMid);}",
		".r9sxh5:focus-within::after{transform:scaleX(1);transition-property:transform;transition-duration:var(--durationNormal);transition-delay:var(--curveDecelerateMid);}",
		".r9sxh5:focus-within:active::after{border-bottom-color:var(--colorCompoundBrandStrokePressed);}",
		".r9sxh5:focus-within{outline:2px solid transparent;}"
	],
	s: [
		"@media screen and (prefers-reduced-motion: reduce){.r1oeeo9n::after{transition-duration:0.01ms;transition-delay:0.01ms;}}",
		"@media screen and (prefers-reduced-motion: reduce){.r1oeeo9n:focus-within::after{transition-duration:0.01ms;transition-delay:0.01ms;}}",
		"@media screen and (prefers-reduced-motion: reduce){.r9sxh5::after{transition-duration:0.01ms;transition-delay:0.01ms;}}",
		"@media screen and (prefers-reduced-motion: reduce){.r9sxh5:focus-within::after{transition-duration:0.01ms;transition-delay:0.01ms;}}"
	]
}), Am = /* @__PURE__ */ M({
	small: {
		sshi5w: "f1pha7fy",
		Bahqtrf: "fk6fouc",
		Be2twd7: "fy9rknc",
		Bhrd7zp: "figsok6",
		Bg96gwp: "fwrc4pm"
	},
	medium: {},
	large: {
		sshi5w: "f1w5jphr",
		Bahqtrf: "fk6fouc",
		Be2twd7: "fod5ikn",
		Bhrd7zp: "figsok6",
		Bg96gwp: "faaz57k",
		i8kkvl: 0,
		Belr9w4: 0,
		rmohyg: "f1eyhf9v"
	},
	outline: {},
	outlineInteractive: {
		Bgoe8wy: "fvcxoqz",
		Bwzppfd: ["f1ub3y4t", "f1m52nbi"],
		oetu4i: "f1l4zc64",
		gg5e9n: ["f1m52nbi", "f1ub3y4t"],
		Drbcw7: "f8vnjqi",
		udz0bu: ["fz1etlk", "f1hc16gm"],
		Be8ivqh: "f1klwx88",
		ofdepl: ["f1hc16gm", "fz1etlk"]
	},
	underline: {
		De3pzq: "f1c21dwh",
		Beyfa6y: 0,
		Bbmb7ep: 0,
		Btl43ni: 0,
		B7oj6ja: 0,
		Dimara: "fokr779",
		icvyot: "f1ern45e",
		vrafjx: ["f1n71otn", "f1deefiw"],
		wvpqe5: ["f1deefiw", "f1n71otn"],
		Eqx8gd: ["f1n6gb5g", "f15yvnhg"],
		B1piin3: ["f15yvnhg", "f1n6gb5g"]
	},
	underlineInteractive: {
		oetu4i: "f1l4zc64",
		Be8ivqh: "f1klwx88",
		d9w3h3: 0,
		B3778ie: 0,
		B4j8arr: 0,
		Bl18szs: 0,
		Blrzh8d: "f2ale1x"
	},
	filled: {
		g2u3we: "fghlq4f",
		h3c5rm: ["f1gn591s", "fjscplz"],
		B9xav0g: "fb073pr",
		zhjwy3: ["fjscplz", "f1gn591s"]
	},
	filledInteractive: {
		q7v0qe: "ftmjh5b",
		kmh5ft: ["f17blpuu", "fsrcdbj"],
		nagaa4: "f1tpwn32",
		B1yhkcb: ["fsrcdbj", "f17blpuu"]
	},
	invalid: {
		tvckwq: "fs4k3qj",
		gk2u95: ["fcee079", "fmyw78r"],
		hhx65j: "f1fgmyf4",
		Bxowmz0: ["fmyw78r", "fcee079"]
	},
	"filled-darker": { De3pzq: "f16xq7d1" },
	"filled-lighter": { De3pzq: "fxugw4r" },
	"filled-darker-shadow": {
		De3pzq: "f16xq7d1",
		E5pizo: "fyed02w"
	},
	"filled-lighter-shadow": {
		De3pzq: "fxugw4r",
		E5pizo: "fyed02w"
	},
	disabled: {
		Bceei9c: "fdrzuqr",
		De3pzq: "f1c21dwh",
		g2u3we: "f1jj8ep1",
		h3c5rm: ["f15xbau", "fy0fskl"],
		B9xav0g: "f4ikngz",
		zhjwy3: ["fy0fskl", "f15xbau"],
		Bcq6wej: "f9dbb4x",
		Jcjdmf: ["f3qs60o", "f5u9ap2"],
		sc4o1m: "fwd1oij",
		Bosien3: ["f5u9ap2", "f3qs60o"],
		Bsft5z2: "fhr9occ",
		Bduesf4: "f99w1ws"
	},
	smallWithContentBefore: { uwmqm3: ["fk8j09s", "fdw0yi8"] },
	smallWithContentAfter: { z189sj: ["fdw0yi8", "fk8j09s"] },
	mediumWithContentBefore: { uwmqm3: ["f1ng84yb", "f11gcy0p"] },
	mediumWithContentAfter: { z189sj: ["f11gcy0p", "f1ng84yb"] },
	largeWithContentBefore: { uwmqm3: ["f1uw59to", "fw5db7e"] },
	largeWithContentAfter: { z189sj: ["fw5db7e", "f1uw59to"] }
}, {
	d: [
		".f1pha7fy{min-height:24px;}",
		".fk6fouc{font-family:var(--fontFamilyBase);}",
		".fy9rknc{font-size:var(--fontSizeBase200);}",
		".figsok6{font-weight:var(--fontWeightRegular);}",
		".fwrc4pm{line-height:var(--lineHeightBase200);}",
		".f1w5jphr{min-height:40px;}",
		".fod5ikn{font-size:var(--fontSizeBase400);}",
		".faaz57k{line-height:var(--lineHeightBase400);}",
		[".f1eyhf9v{gap:var(--spacingHorizontalSNudge);}", { p: -1 }],
		".f1c21dwh{background-color:var(--colorTransparentBackground);}",
		[".fokr779{border-radius:0;}", { p: -1 }],
		".f1ern45e{border-top-style:none;}",
		".f1n71otn{border-right-style:none;}",
		".f1deefiw{border-left-style:none;}",
		".f1n6gb5g::after{left:0;}",
		".f15yvnhg::after{right:0;}",
		[".f2ale1x::after{border-radius:0;}", { p: -1 }],
		".fghlq4f{border-top-color:var(--colorTransparentStroke);}",
		".f1gn591s{border-right-color:var(--colorTransparentStroke);}",
		".fjscplz{border-left-color:var(--colorTransparentStroke);}",
		".fb073pr{border-bottom-color:var(--colorTransparentStroke);}",
		".fs4k3qj:not(:focus-within),.fs4k3qj:hover:not(:focus-within){border-top-color:var(--colorPaletteRedBorder2);}",
		".fcee079:not(:focus-within),.fcee079:hover:not(:focus-within){border-right-color:var(--colorPaletteRedBorder2);}",
		".fmyw78r:not(:focus-within),.fmyw78r:hover:not(:focus-within){border-left-color:var(--colorPaletteRedBorder2);}",
		".f1fgmyf4:not(:focus-within),.f1fgmyf4:hover:not(:focus-within){border-bottom-color:var(--colorPaletteRedBorder2);}",
		".f16xq7d1{background-color:var(--colorNeutralBackground3);}",
		".fxugw4r{background-color:var(--colorNeutralBackground1);}",
		".fyed02w{box-shadow:var(--shadow2);}",
		".fdrzuqr{cursor:not-allowed;}",
		".f1jj8ep1{border-top-color:var(--colorNeutralStrokeDisabled);}",
		".f15xbau{border-right-color:var(--colorNeutralStrokeDisabled);}",
		".fy0fskl{border-left-color:var(--colorNeutralStrokeDisabled);}",
		".f4ikngz{border-bottom-color:var(--colorNeutralStrokeDisabled);}",
		".fhr9occ::after{content:unset;}",
		".fk8j09s{padding-left:var(--spacingHorizontalSNudge);}",
		".fdw0yi8{padding-right:var(--spacingHorizontalSNudge);}",
		".f1ng84yb{padding-left:var(--spacingHorizontalMNudge);}",
		".f11gcy0p{padding-right:var(--spacingHorizontalMNudge);}",
		".f1uw59to{padding-left:var(--spacingHorizontalM);}",
		".fw5db7e{padding-right:var(--spacingHorizontalM);}"
	],
	h: [
		".fvcxoqz:hover{border-top-color:var(--colorNeutralStroke1Hover);}",
		".f1ub3y4t:hover{border-right-color:var(--colorNeutralStroke1Hover);}",
		".f1m52nbi:hover{border-left-color:var(--colorNeutralStroke1Hover);}",
		".f1l4zc64:hover{border-bottom-color:var(--colorNeutralStrokeAccessibleHover);}",
		".ftmjh5b:hover,.ftmjh5b:focus-within{border-top-color:var(--colorTransparentStrokeInteractive);}",
		".f17blpuu:hover,.f17blpuu:focus-within{border-right-color:var(--colorTransparentStrokeInteractive);}",
		".fsrcdbj:hover,.fsrcdbj:focus-within{border-left-color:var(--colorTransparentStrokeInteractive);}",
		".f1tpwn32:hover,.f1tpwn32:focus-within{border-bottom-color:var(--colorTransparentStrokeInteractive);}"
	],
	a: [
		".f8vnjqi:active,.f8vnjqi:focus-within{border-top-color:var(--colorNeutralStroke1Pressed);}",
		".fz1etlk:active,.fz1etlk:focus-within{border-right-color:var(--colorNeutralStroke1Pressed);}",
		".f1hc16gm:active,.f1hc16gm:focus-within{border-left-color:var(--colorNeutralStroke1Pressed);}",
		".f1klwx88:active,.f1klwx88:focus-within{border-bottom-color:var(--colorNeutralStrokeAccessiblePressed);}"
	],
	m: [
		["@media (forced-colors: active){.f9dbb4x{border-top-color:GrayText;}}", { m: "(forced-colors: active)" }],
		["@media (forced-colors: active){.f3qs60o{border-right-color:GrayText;}.f5u9ap2{border-left-color:GrayText;}}", { m: "(forced-colors: active)" }],
		["@media (forced-colors: active){.fwd1oij{border-bottom-color:GrayText;}}", { m: "(forced-colors: active)" }]
	],
	w: [".f99w1ws:focus-within{outline-style:none;}"]
}), jm = /* @__PURE__ */ Rr("r12stul0", null, [
	".r12stul0{align-self:stretch;box-sizing:border-box;flex-grow:1;min-width:0;border-style:none;padding:0 var(--spacingHorizontalM);color:var(--colorNeutralForeground1);background-color:transparent;outline-style:none;font-family:inherit;font-size:inherit;font-weight:inherit;line-height:inherit;}",
	".r12stul0::-webkit-input-placeholder{color:var(--colorNeutralForeground4);opacity:1;}",
	".r12stul0::-moz-placeholder{color:var(--colorNeutralForeground4);opacity:1;}",
	".r12stul0::placeholder{color:var(--colorNeutralForeground4);opacity:1;}"
]), Mm = /* @__PURE__ */ M({
	small: {
		uwmqm3: ["f1f5gg8d", "f1vdfbxk"],
		z189sj: ["f1vdfbxk", "f1f5gg8d"]
	},
	medium: {},
	large: {
		uwmqm3: ["fnphzt9", "flt1dlf"],
		z189sj: ["flt1dlf", "fnphzt9"]
	},
	smallWithContentBefore: { uwmqm3: ["fgiv446", "ffczdla"] },
	smallWithContentAfter: { z189sj: ["ffczdla", "fgiv446"] },
	mediumWithContentBefore: { uwmqm3: ["fgiv446", "ffczdla"] },
	mediumWithContentAfter: { z189sj: ["ffczdla", "fgiv446"] },
	largeWithContentBefore: { uwmqm3: ["fk8j09s", "fdw0yi8"] },
	largeWithContentAfter: { z189sj: ["fdw0yi8", "fk8j09s"] },
	disabled: {
		sj55zd: "f1s2aq7o",
		De3pzq: "f1c21dwh",
		Bceei9c: "fdrzuqr",
		yvdlaj: "fahhnxm"
	}
}, { d: [
	".f1f5gg8d{padding-left:var(--spacingHorizontalS);}",
	".f1vdfbxk{padding-right:var(--spacingHorizontalS);}",
	".fnphzt9{padding-left:calc(var(--spacingHorizontalM) + var(--spacingHorizontalSNudge));}",
	".flt1dlf{padding-right:calc(var(--spacingHorizontalM) + var(--spacingHorizontalSNudge));}",
	".fgiv446{padding-left:var(--spacingHorizontalXXS);}",
	".ffczdla{padding-right:var(--spacingHorizontalXXS);}",
	".fk8j09s{padding-left:var(--spacingHorizontalSNudge);}",
	".fdw0yi8{padding-right:var(--spacingHorizontalSNudge);}",
	".f1s2aq7o{color:var(--colorNeutralForegroundDisabled);}",
	".f1c21dwh{background-color:var(--colorTransparentBackground);}",
	".fdrzuqr{cursor:not-allowed;}",
	".fahhnxm::-webkit-input-placeholder{color:var(--colorNeutralForegroundDisabled);}",
	".fahhnxm::-moz-placeholder{color:var(--colorNeutralForegroundDisabled);}"
] }), Nm = /* @__PURE__ */ Rr("r1572tok", null, [".r1572tok{box-sizing:border-box;color:var(--colorNeutralForeground3);display:flex;}", ".r1572tok>svg{font-size:20px;}"]), Pm = /* @__PURE__ */ M({
	disabled: { sj55zd: "f1s2aq7o" },
	small: { Duoase: "f3qv9w" },
	medium: {},
	large: { Duoase: "f16u2scb" }
}, { d: [
	".f1s2aq7o{color:var(--colorNeutralForegroundDisabled);}",
	".f3qv9w>svg{font-size:16px;}",
	".f16u2scb>svg{font-size:24px;}"
] }), Fm = (e) => {
	"use no memo";
	let { size: t, appearance: n } = e, r = e.input.disabled, i = `${e.input["aria-invalid"]}` == "true", a = n.startsWith("filled"), o = Am(), s = Mm(), c = Pm();
	e.root.className = k(Om.root, km(), o[t], e.contentBefore && o[`${t}WithContentBefore`], e.contentAfter && o[`${t}WithContentAfter`], o[n], !r && n === "outline" && o.outlineInteractive, !r && n === "underline" && o.underlineInteractive, !r && a && o.filledInteractive, a && o.filled, !r && i && o.invalid, r && o.disabled, e.root.className), e.input.className = k(Om.input, jm(), s[t], e.contentBefore && s[`${t}WithContentBefore`], e.contentAfter && s[`${t}WithContentAfter`], r && s.disabled, e.input.className);
	let l = [
		Nm(),
		r && c.disabled,
		c[t]
	];
	return e.contentBefore && (e.contentBefore.className = k(Om.contentBefore, ...l, e.contentBefore.className)), e.contentAfter && (e.contentAfter.className = k(Om.contentAfter, ...l, e.contentAfter.className)), e;
}, Im = /* @__PURE__ */ j.forwardRef((e, t) => {
	let n = Em(e, t);
	return Fm(n), Vi("useInputStyles_unstable")(n), Dm(n);
});
Im.displayName = "Input";
var Lm = j.createContext(void 0).Provider, Rm = j.createContext(void 0), zm = {};
Rm.Provider;
var Bm = () => j.useContext(Rm) ?? zm, Vm = (e, t) => {
	let { size: n } = Bm(), { appearance: r = "primary", labelPosition: i = "after", size: a = n ?? "medium", delay: o = 0 } = e, s = aa("spinner"), { role: c = "progressbar", ...l } = e, u = N(Ti("div", {
		ref: t,
		role: c,
		...l
	}, ["size"]), { elementType: "div" }), [d, f] = j.useState(!1), [p, m] = ma();
	j.useEffect(() => {
		if (!(o <= 0)) return p(() => {
			f(!0);
		}, o), () => {
			m();
		};
	}, [
		p,
		m,
		o
	]);
	let h = Gr(e.label, {
		defaultProps: { id: s },
		renderByDefault: !1,
		elementType: Ap
	}), g = Gr(e.spinner, {
		renderByDefault: !0,
		elementType: "span"
	});
	return h && u && !u["aria-labelledby"] && (u["aria-labelledby"] = h.id), {
		appearance: r,
		delay: o,
		labelPosition: i,
		size: a,
		shouldRenderSpinner: !o || d,
		components: {
			root: "div",
			spinner: "span",
			spinnerTail: "span",
			label: Ap
		},
		root: u,
		spinner: g,
		spinnerTail: N(e.spinnerTail, { elementType: "span" }),
		label: h
	};
}, Hm = (e) => {
	let { labelPosition: t, shouldRenderSpinner: n } = e;
	return /* @__PURE__ */ Oa(e.root, { children: [
		e.label && n && (t === "above" || t === "before") && /* @__PURE__ */ z(e.label, {}),
		e.spinner && n && /* @__PURE__ */ z(e.spinner, { children: e.spinnerTail && /* @__PURE__ */ z(e.spinnerTail, {}) }),
		e.label && n && (t === "below" || t === "after") && /* @__PURE__ */ z(e.label, {})
	] });
}, Um = {
	root: "fui-Spinner",
	spinner: "fui-Spinner__spinner",
	spinnerTail: "fui-Spinner__spinnerTail",
	label: "fui-Spinner__label"
}, Wm = /* @__PURE__ */ Rr("rpp59a7", null, [".rpp59a7{display:flex;align-items:center;justify-content:center;line-height:0;gap:8px;overflow:hidden;min-width:min-content;}"]), Gm = /* @__PURE__ */ M({ vertical: { Beiy3e4: "f1vx9l62" } }, { d: [".f1vx9l62{flex-direction:column;}"] }), Km = /* @__PURE__ */ Rr("rvgcg50", "r15nd2jo", {
	r: [
		".rvgcg50{position:relative;flex-shrink:0;-webkit-mask-image:radial-gradient(closest-side, transparent calc(100% - var(--fui-Spinner--strokeWidth) - 1px), white calc(100% - var(--fui-Spinner--strokeWidth)) calc(100% - 1px), transparent 100%);mask-image:radial-gradient(closest-side, transparent calc(100% - var(--fui-Spinner--strokeWidth) - 1px), white calc(100% - var(--fui-Spinner--strokeWidth)) calc(100% - 1px), transparent 100%);background-color:var(--colorBrandStroke2Contrast);color:var(--colorBrandStroke1);animation-duration:1.5s;animation-iteration-count:infinite;animation-timing-function:linear;animation-name:rb7n1on;}",
		"@keyframes rb7n1on{0%{transform:rotate(0deg);}100%{transform:rotate(360deg);}}",
		".r15nd2jo{position:relative;flex-shrink:0;-webkit-mask-image:radial-gradient(closest-side, transparent calc(100% - var(--fui-Spinner--strokeWidth) - 1px), white calc(100% - var(--fui-Spinner--strokeWidth)) calc(100% - 1px), transparent 100%);mask-image:radial-gradient(closest-side, transparent calc(100% - var(--fui-Spinner--strokeWidth) - 1px), white calc(100% - var(--fui-Spinner--strokeWidth)) calc(100% - 1px), transparent 100%);background-color:var(--colorBrandStroke2Contrast);color:var(--colorBrandStroke1);animation-duration:1.5s;animation-iteration-count:infinite;animation-timing-function:linear;animation-name:r1gx3jof;}",
		"@keyframes r1gx3jof{0%{transform:rotate(0deg);}100%{transform:rotate(-360deg);}}"
	],
	s: [
		"@media screen and (forced-colors: active){.rvgcg50{background-color:HighlightText;color:Highlight;forced-color-adjust:none;}}",
		"@media screen and (prefers-reduced-motion: reduce){.rvgcg50{animation-duration:1.8s;}}",
		"@media screen and (forced-colors: active){.r15nd2jo{background-color:HighlightText;color:Highlight;forced-color-adjust:none;}}",
		"@media screen and (prefers-reduced-motion: reduce){.r15nd2jo{animation-duration:1.8s;}}"
	]
}), qm = /* @__PURE__ */ Rr("rxov3xa", "r1o544mv", {
	r: [
		".rxov3xa{position:absolute;display:block;width:100%;height:100%;-webkit-mask-image:conic-gradient(transparent 105deg, white 105deg);mask-image:conic-gradient(transparent 105deg, white 105deg);animation-duration:1.5s;animation-iteration-count:infinite;animation-timing-function:var(--curveEasyEase);animation-name:r15mim6k;}",
		".rxov3xa::before,.rxov3xa::after{content:\"\";position:absolute;display:block;width:100%;height:100%;animation:inherit;background-image:conic-gradient(currentcolor 135deg, transparent 135deg);}",
		"@keyframes r15mim6k{0%{transform:rotate(-135deg);}50%{transform:rotate(0deg);}100%{transform:rotate(225deg);}}",
		".rxov3xa::before{animation-name:r18vhmn8;}",
		"@keyframes r18vhmn8{0%{transform:rotate(0deg);}50%{transform:rotate(105deg);}100%{transform:rotate(0deg);}}",
		".rxov3xa::after{animation-name:rkgrvoi;}",
		"@keyframes rkgrvoi{0%{transform:rotate(0deg);}50%{transform:rotate(225deg);}100%{transform:rotate(0deg);}}",
		".r1o544mv{position:absolute;display:block;width:100%;height:100%;-webkit-mask-image:conic-gradient(transparent 105deg, white 105deg);mask-image:conic-gradient(transparent 105deg, white 105deg);animation-duration:1.5s;animation-iteration-count:infinite;animation-timing-function:var(--curveEasyEase);animation-name:r109gmi5;}",
		".r1o544mv::before,.r1o544mv::after{content:\"\";position:absolute;display:block;width:100%;height:100%;animation:inherit;background-image:conic-gradient(currentcolor 135deg, transparent 135deg);}",
		"@keyframes r109gmi5{0%{transform:rotate(135deg);}50%{transform:rotate(0deg);}100%{transform:rotate(-225deg);}}",
		".r1o544mv::before{animation-name:r17whflh;}",
		"@keyframes r17whflh{0%{transform:rotate(0deg);}50%{transform:rotate(-105deg);}100%{transform:rotate(0deg);}}",
		".r1o544mv::after{animation-name:re4odhl;}",
		"@keyframes re4odhl{0%{transform:rotate(0deg);}50%{transform:rotate(-225deg);}100%{transform:rotate(0deg);}}"
	],
	s: ["@media screen and (prefers-reduced-motion: reduce){.rxov3xa{animation-iteration-count:0;background-image:conic-gradient(transparent 120deg, currentcolor 360deg);}.rxov3xa::before,.rxov3xa::after{content:none;}}", "@media screen and (prefers-reduced-motion: reduce){.r1o544mv{animation-iteration-count:0;background-image:conic-gradient(transparent 120deg, currentcolor 360deg);}.r1o544mv::before,.r1o544mv::after{content:none;}}"]
}), Jm = /* @__PURE__ */ M({
	inverted: {
		De3pzq: "fr407j0",
		sj55zd: "f1f7voed"
	},
	rtlTail: {
		btxmck: "f179dep3",
		gb5jj2: "fbz9ihp",
		Bdya8wy: "f1pme1qz"
	},
	"extra-tiny": {
		Bqenvij: "fd461yt",
		a9b677: "fjw5fx7",
		qmp6fs: "f1v3ph3m"
	},
	tiny: {
		Bqenvij: "fjamq6b",
		a9b677: "f64fuq3",
		qmp6fs: "f1v3ph3m"
	},
	"extra-small": {
		Bqenvij: "frvgh55",
		a9b677: "fq4mcun",
		qmp6fs: "f1v3ph3m"
	},
	small: {
		Bqenvij: "fxldao9",
		a9b677: "f1w9dchk",
		qmp6fs: "f1v3ph3m"
	},
	medium: {
		Bqenvij: "f1d2rq10",
		a9b677: "f1szoe96",
		qmp6fs: "fb52u90"
	},
	large: {
		Bqenvij: "f8ljn23",
		a9b677: "fpdz1er",
		qmp6fs: "fb52u90"
	},
	"extra-large": {
		Bqenvij: "fbhnoac",
		a9b677: "feqmc2u",
		qmp6fs: "fb52u90"
	},
	huge: {
		Bqenvij: "f1ft4266",
		a9b677: "fksc0bp",
		qmp6fs: "fa3u9ii"
	}
}, {
	d: [
		".fr407j0{background-color:var(--colorNeutralStrokeAlpha2);}",
		".f1f7voed{color:var(--colorNeutralStrokeOnBrand2);}",
		".f179dep3{-webkit-mask-image:conic-gradient(white 255deg, transparent 255deg);mask-image:conic-gradient(white 255deg, transparent 255deg);}",
		".fbz9ihp::before,.fbz9ihp::after{background-image:conic-gradient(transparent 225deg, currentcolor 225deg);}",
		".fd461yt{height:16px;}",
		".fjw5fx7{width:16px;}",
		".f1v3ph3m{--fui-Spinner--strokeWidth:var(--strokeWidthThick);}",
		".fjamq6b{height:20px;}",
		".f64fuq3{width:20px;}",
		".frvgh55{height:24px;}",
		".fq4mcun{width:24px;}",
		".fxldao9{height:28px;}",
		".f1w9dchk{width:28px;}",
		".f1d2rq10{height:32px;}",
		".f1szoe96{width:32px;}",
		".fb52u90{--fui-Spinner--strokeWidth:var(--strokeWidthThicker);}",
		".f8ljn23{height:36px;}",
		".fpdz1er{width:36px;}",
		".fbhnoac{height:40px;}",
		".feqmc2u{width:40px;}",
		".f1ft4266{height:44px;}",
		".fksc0bp{width:44px;}",
		".fa3u9ii{--fui-Spinner--strokeWidth:var(--strokeWidthThickest);}"
	],
	m: [["@media screen and (prefers-reduced-motion: reduce){.f1pme1qz{background-image:conic-gradient(currentcolor 0deg, transparent 240deg);}}", { m: "screen and (prefers-reduced-motion: reduce)" }]]
}), Ym = /* @__PURE__ */ M({
	inverted: { sj55zd: "fonrgv7" },
	"extra-tiny": {
		Bahqtrf: "fk6fouc",
		Be2twd7: "fkhj508",
		Bhrd7zp: "figsok6",
		Bg96gwp: "f1i3iumi"
	},
	tiny: {
		Bahqtrf: "fk6fouc",
		Be2twd7: "fkhj508",
		Bhrd7zp: "figsok6",
		Bg96gwp: "f1i3iumi"
	},
	"extra-small": {
		Bahqtrf: "fk6fouc",
		Be2twd7: "fkhj508",
		Bhrd7zp: "figsok6",
		Bg96gwp: "f1i3iumi"
	},
	small: {
		Bahqtrf: "fk6fouc",
		Be2twd7: "fkhj508",
		Bhrd7zp: "figsok6",
		Bg96gwp: "f1i3iumi"
	},
	medium: {
		Bahqtrf: "fk6fouc",
		Be2twd7: "fod5ikn",
		Bhrd7zp: "fl43uef",
		Bg96gwp: "faaz57k"
	},
	large: {
		Bahqtrf: "fk6fouc",
		Be2twd7: "fod5ikn",
		Bhrd7zp: "fl43uef",
		Bg96gwp: "faaz57k"
	},
	"extra-large": {
		Bahqtrf: "fk6fouc",
		Be2twd7: "fod5ikn",
		Bhrd7zp: "fl43uef",
		Bg96gwp: "faaz57k"
	},
	huge: {
		Bahqtrf: "fk6fouc",
		Be2twd7: "f1pp30po",
		Bhrd7zp: "fl43uef",
		Bg96gwp: "f106mvju"
	}
}, { d: [
	".fonrgv7{color:var(--colorNeutralForegroundStaticInverted);}",
	".fk6fouc{font-family:var(--fontFamilyBase);}",
	".fkhj508{font-size:var(--fontSizeBase300);}",
	".figsok6{font-weight:var(--fontWeightRegular);}",
	".f1i3iumi{line-height:var(--lineHeightBase300);}",
	".fod5ikn{font-size:var(--fontSizeBase400);}",
	".fl43uef{font-weight:var(--fontWeightSemibold);}",
	".faaz57k{line-height:var(--lineHeightBase400);}",
	".f1pp30po{font-size:var(--fontSizeBase500);}",
	".f106mvju{line-height:var(--lineHeightBase500);}"
] }), Xm = (e) => {
	"use no memo";
	let { labelPosition: t, size: n, appearance: r } = e, { dir: i } = F(), a = Wm(), o = Gm(), s = Km(), c = Jm(), l = qm(), u = Ym();
	return e.root.className = k(Um.root, a, (t === "above" || t === "below") && o.vertical, e.root.className), e.spinner && (e.spinner.className = k(Um.spinner, s, c[n], r === "inverted" && c.inverted, e.spinner.className)), e.spinnerTail && (e.spinnerTail.className = k(Um.spinnerTail, l, i === "rtl" && c.rtlTail, e.spinnerTail.className)), e.label && (e.label.className = k(Um.label, u[n], r === "inverted" && u.inverted, e.label.className)), e;
}, Zm = /* @__PURE__ */ j.forwardRef((e, t) => {
	let n = Vm(e, t);
	return Xm(n), Vi("useSpinnerStyles_unstable")(n), Hm(n);
});
Zm.displayName = "Spinner";
//#endregion
//#region node_modules/@fluentui/react-text/lib/components/Text/useText.js
var Qm = (e, t) => {
	let { wrap: n, truncate: r, block: i, italic: a, underline: o, strikethrough: s, size: c, font: l, weight: u, align: d } = e;
	return {
		align: d ?? "start",
		block: i ?? !1,
		font: l ?? "base",
		italic: a ?? !1,
		size: c ?? 300,
		strikethrough: s ?? !1,
		truncate: r ?? !1,
		underline: o ?? !1,
		weight: u ?? "regular",
		wrap: n ?? !0,
		components: { root: "span" },
		root: N(Ti("span", {
			ref: t,
			...e
		}), { elementType: "span" })
	};
}, $m = (e) => /* @__PURE__ */ z(e.root, {}), eh = { root: "fui-Text" }, th = /* @__PURE__ */ M({
	root: {
		Bahqtrf: "fk6fouc",
		Be2twd7: "fkhj508",
		Bg96gwp: "f1i3iumi",
		Bhrd7zp: "figsok6",
		fsow6f: "fpgzoln",
		mc9l5x: "f1w7gpdv",
		Huce71: "f6juhto",
		B68tc82: 0,
		Bmxbyg5: 0,
		Bpg54ce: "f1gl81tg",
		ygn44y: "f2jf649"
	},
	nowrap: {
		Huce71: "fz5stix",
		B68tc82: 0,
		Bmxbyg5: 0,
		Bpg54ce: "f1a3p1vp"
	},
	truncate: { ygn44y: "f1cmbuwj" },
	block: { mc9l5x: "ftgm304" },
	italic: { B80ckks: "f1j4dglz" },
	underline: { w71qe1: "f13mvf36" },
	strikethrough: { w71qe1: "fv5q2k7" },
	strikethroughUnderline: { w71qe1: "f1drk4o6" },
	base100: {
		Be2twd7: "f13mqy1h",
		Bg96gwp: "fcpl73t"
	},
	base200: {
		Be2twd7: "fy9rknc",
		Bg96gwp: "fwrc4pm"
	},
	base400: {
		Be2twd7: "fod5ikn",
		Bg96gwp: "faaz57k"
	},
	base500: {
		Be2twd7: "f1pp30po",
		Bg96gwp: "f106mvju"
	},
	base600: {
		Be2twd7: "f1x0m3f5",
		Bg96gwp: "fb86gi6"
	},
	hero700: {
		Be2twd7: "fojgt09",
		Bg96gwp: "fcen8rp"
	},
	hero800: {
		Be2twd7: "fccw675",
		Bg96gwp: "f1ebx5kk"
	},
	hero900: {
		Be2twd7: "f15afnhw",
		Bg96gwp: "fr3w3wp"
	},
	hero1000: {
		Be2twd7: "fpyltcb",
		Bg96gwp: "f1ivgwrt"
	},
	monospace: { Bahqtrf: "f1fedwem" },
	numeric: { Bahqtrf: "f1uq0ln5" },
	weightMedium: { Bhrd7zp: "fdj6btp" },
	weightSemibold: { Bhrd7zp: "fl43uef" },
	weightBold: { Bhrd7zp: "flh3ekv" },
	alignCenter: { fsow6f: "f17mccla" },
	alignEnd: { fsow6f: "f12ymhq5" },
	alignJustify: { fsow6f: "f1j59e10" }
}, { d: [
	".fk6fouc{font-family:var(--fontFamilyBase);}",
	".fkhj508{font-size:var(--fontSizeBase300);}",
	".f1i3iumi{line-height:var(--lineHeightBase300);}",
	".figsok6{font-weight:var(--fontWeightRegular);}",
	".fpgzoln{text-align:start;}",
	".f1w7gpdv{display:inline;}",
	".f6juhto{white-space:normal;}",
	[".f1gl81tg{overflow:visible;}", { p: -1 }],
	".f2jf649{text-overflow:clip;}",
	".fz5stix{white-space:nowrap;}",
	[".f1a3p1vp{overflow:hidden;}", { p: -1 }],
	".f1cmbuwj{text-overflow:ellipsis;}",
	".ftgm304{display:block;}",
	".f1j4dglz{font-style:italic;}",
	".f13mvf36{text-decoration-line:underline;}",
	".fv5q2k7{text-decoration-line:line-through;}",
	".f1drk4o6{text-decoration-line:line-through underline;}",
	".f13mqy1h{font-size:var(--fontSizeBase100);}",
	".fcpl73t{line-height:var(--lineHeightBase100);}",
	".fy9rknc{font-size:var(--fontSizeBase200);}",
	".fwrc4pm{line-height:var(--lineHeightBase200);}",
	".fod5ikn{font-size:var(--fontSizeBase400);}",
	".faaz57k{line-height:var(--lineHeightBase400);}",
	".f1pp30po{font-size:var(--fontSizeBase500);}",
	".f106mvju{line-height:var(--lineHeightBase500);}",
	".f1x0m3f5{font-size:var(--fontSizeBase600);}",
	".fb86gi6{line-height:var(--lineHeightBase600);}",
	".fojgt09{font-size:var(--fontSizeHero700);}",
	".fcen8rp{line-height:var(--lineHeightHero700);}",
	".fccw675{font-size:var(--fontSizeHero800);}",
	".f1ebx5kk{line-height:var(--lineHeightHero800);}",
	".f15afnhw{font-size:var(--fontSizeHero900);}",
	".fr3w3wp{line-height:var(--lineHeightHero900);}",
	".fpyltcb{font-size:var(--fontSizeHero1000);}",
	".f1ivgwrt{line-height:var(--lineHeightHero1000);}",
	".f1fedwem{font-family:var(--fontFamilyMonospace);}",
	".f1uq0ln5{font-family:var(--fontFamilyNumeric);}",
	".fdj6btp{font-weight:var(--fontWeightMedium);}",
	".fl43uef{font-weight:var(--fontWeightSemibold);}",
	".flh3ekv{font-weight:var(--fontWeightBold);}",
	".f17mccla{text-align:center;}",
	".f12ymhq5{text-align:end;}",
	".f1j59e10{text-align:justify;}"
] }), nh = (e) => {
	"use no memo";
	let t = th();
	return e.root.className = k(eh.root, t.root, e.wrap === !1 && t.nowrap, e.truncate && t.truncate, e.block && t.block, e.italic && t.italic, e.underline && t.underline, e.strikethrough && t.strikethrough, e.underline && e.strikethrough && t.strikethroughUnderline, e.size === 100 && t.base100, e.size === 200 && t.base200, e.size === 400 && t.base400, e.size === 500 && t.base500, e.size === 600 && t.base600, e.size === 700 && t.hero700, e.size === 800 && t.hero800, e.size === 900 && t.hero900, e.size === 1e3 && t.hero1000, e.font === "monospace" && t.monospace, e.font === "numeric" && t.numeric, e.weight === "medium" && t.weightMedium, e.weight === "semibold" && t.weightSemibold, e.weight === "bold" && t.weightBold, e.align === "center" && t.alignCenter, e.align === "end" && t.alignEnd, e.align === "justify" && t.alignJustify, e.root.className), e;
};
//#endregion
//#region node_modules/@fluentui/react-text/lib/components/presets/createPreset.js
function rh(e) {
	let { useStyles: t, className: n, displayName: r } = e, i = j.forwardRef((e, r) => {
		"use no memo";
		let i = t(), a = Qm(e, r);
		return nh(a), a.root.className = k(n, a.root.className, i.root, e.className), $m(a);
	});
	return i.displayName = r, i;
}
//#endregion
//#region node_modules/@fluentui/react-text/lib/components/presets/Body1/Body1.js
var ih = rh({
	useStyles: /* @__PURE__ */ M({ root: {
		Bahqtrf: "fk6fouc",
		Be2twd7: "fkhj508",
		Bhrd7zp: "figsok6",
		Bg96gwp: "f1i3iumi"
	} }, { d: [
		".fk6fouc{font-family:var(--fontFamilyBase);}",
		".fkhj508{font-size:var(--fontSizeBase300);}",
		".figsok6{font-weight:var(--fontWeightRegular);}",
		".f1i3iumi{line-height:var(--lineHeightBase300);}"
	] }),
	className: { root: "fui-Body1" }.root,
	displayName: "Body1"
}), ah = rh({
	useStyles: /* @__PURE__ */ M({ root: {
		Bahqtrf: "fk6fouc",
		Be2twd7: "f1x0m3f5",
		Bhrd7zp: "fl43uef",
		Bg96gwp: "fb86gi6"
	} }, { d: [
		".fk6fouc{font-family:var(--fontFamilyBase);}",
		".f1x0m3f5{font-size:var(--fontSizeBase600);}",
		".fl43uef{font-weight:var(--fontWeightSemibold);}",
		".fb86gi6{line-height:var(--lineHeightBase600);}"
	] }),
	className: { root: "fui-Title3" }.root,
	displayName: "Title3"
}), oh = (e) => /* @__PURE__ */ z(e.root, { children: /* @__PURE__ */ z(e.textarea, {}) }), sh = (e, t) => {
	e = Sp(e, {
		supportsLabelFor: !0,
		supportsRequired: !0,
		supportsSize: !0
	});
	let n = Li(), { size: r = "medium", appearance: i = n.inputDefaultAppearance ?? "outline", resize: a = "none", onChange: o } = e, [s, c] = qi({
		state: e.value,
		defaultState: e.defaultValue,
		initialState: void 0
	}), l = wi({
		props: e,
		primarySlotTagName: "textarea",
		excludedPropNames: [
			"onChange",
			"value",
			"defaultValue"
		]
	}), u = {
		size: r,
		appearance: i,
		resize: a,
		components: {
			root: "span",
			textarea: "textarea"
		},
		textarea: N(e.textarea, {
			defaultProps: {
				ref: t,
				...l.primary
			},
			elementType: "textarea"
		}),
		root: N(e.root, {
			defaultProps: l.root,
			elementType: "span"
		})
	};
	return u.textarea.value = s, u.textarea.onChange = ta((e) => {
		let t = e.target.value;
		o?.(e, { value: t }), c(t);
	}), u;
}, ch = {
	root: "fui-Textarea",
	textarea: "fui-Textarea__textarea"
}, lh = /* @__PURE__ */ M({
	base: {
		mc9l5x: "ftuwxu6",
		B7ck84d: "f1ewtqcl",
		qhf8xq: "f10pi13n",
		Byoj8tv: 0,
		uwmqm3: 0,
		z189sj: 0,
		z8tnut: 0,
		B0ocmuz: "f1yiegib",
		jrapky: 0,
		Frg6f3: 0,
		t21cq0: 0,
		B6of3ja: 0,
		B74szlk: "f1s184ao",
		Beyfa6y: 0,
		Bbmb7ep: 0,
		Btl43ni: 0,
		B7oj6ja: 0,
		Dimara: "ft85np5",
		ha4doy: "f12kltsn"
	},
	disabled: {
		De3pzq: "f1c21dwh",
		Bgfg5da: 0,
		B9xav0g: 0,
		oivjwe: 0,
		Bn0qgzm: 0,
		B4g9neb: 0,
		zhjwy3: 0,
		wvpqe5: 0,
		ibv6hh: 0,
		u1mtju: 0,
		h3c5rm: 0,
		vrafjx: 0,
		Bekrc4i: 0,
		i8vvqc: 0,
		g2u3we: 0,
		icvyot: 0,
		B4j52fo: 0,
		irswps: "ff3nzm7",
		Bcq6wej: "f9dbb4x",
		Jcjdmf: ["f3qs60o", "f5u9ap2"],
		sc4o1m: "fwd1oij",
		Bosien3: ["f5u9ap2", "f3qs60o"]
	},
	interactive: {
		li1rpt: "f1gw3sf2",
		Bsft5z2: "f13zj6fq",
		E3zdtr: "f1mdlcz9",
		Eqx8gd: ["f1a7op3", "f1cjjd47"],
		By385i5: "f1gboi2j",
		B1piin3: ["f1cjjd47", "f1a7op3"],
		Dlnsje: "ffyw7fx",
		d9w3h3: ["f1kp91vd", "f1ibwz09"],
		B3778ie: ["f1ibwz09", "f1kp91vd"],
		B1q35kw: 0,
		Bw17bha: 0,
		Bcgy8vk: 0,
		Bjuhk93: "f1mnjydx",
		Gjdm7m: "fj2g8qd",
		b1kco5: "f1yk9hq",
		Ba2ppi3: "fhwpy7i",
		F2fol1: "f14ee0xe",
		lck23g: "f1xhbsuh",
		wi16st: "fsrmcvb",
		ywj3b2: "f1t3k7v9",
		umuwi5: "fjw5xc1",
		Blcqepd: "f1xdyd5c",
		nplu4u: "fatpbeo",
		Bioka5o: "fb7uyps",
		Bnupc0a: "fx04xgm",
		bing71: "f1c7in40",
		Bercvud: "f1ibeo51",
		Bbr2w1p: "f1vnc8sk",
		Bduesf4: "f3e99gv",
		Bpq79vn: "fhljsf7"
	},
	filled: {
		Bgfg5da: 0,
		B9xav0g: 0,
		oivjwe: 0,
		Bn0qgzm: 0,
		B4g9neb: 0,
		zhjwy3: 0,
		wvpqe5: 0,
		ibv6hh: 0,
		u1mtju: 0,
		h3c5rm: 0,
		vrafjx: 0,
		Bekrc4i: 0,
		i8vvqc: 0,
		g2u3we: 0,
		icvyot: 0,
		B4j52fo: 0,
		irswps: "f88035w",
		q7v0qe: "ftmjh5b",
		kmh5ft: ["f17blpuu", "fsrcdbj"],
		nagaa4: "f1tpwn32",
		B1yhkcb: ["fsrcdbj", "f17blpuu"]
	},
	"filled-darker": { De3pzq: "f16xq7d1" },
	"filled-lighter": { De3pzq: "fxugw4r" },
	"filled-darker-shadow": {
		De3pzq: "f16xq7d1",
		Bgfg5da: 0,
		B9xav0g: 0,
		oivjwe: 0,
		Bn0qgzm: 0,
		B4g9neb: 0,
		zhjwy3: 0,
		wvpqe5: 0,
		ibv6hh: 0,
		u1mtju: 0,
		h3c5rm: 0,
		vrafjx: 0,
		Bekrc4i: 0,
		i8vvqc: 0,
		g2u3we: 0,
		icvyot: 0,
		B4j52fo: 0,
		irswps: "f1gmd7mu",
		E5pizo: "fyed02w"
	},
	"filled-lighter-shadow": {
		De3pzq: "fxugw4r",
		Bgfg5da: 0,
		B9xav0g: 0,
		oivjwe: 0,
		Bn0qgzm: 0,
		B4g9neb: 0,
		zhjwy3: 0,
		wvpqe5: 0,
		ibv6hh: 0,
		u1mtju: 0,
		h3c5rm: 0,
		vrafjx: 0,
		Bekrc4i: 0,
		i8vvqc: 0,
		g2u3we: 0,
		icvyot: 0,
		B4j52fo: 0,
		irswps: "f1gmd7mu",
		E5pizo: "fyed02w"
	},
	outline: {
		De3pzq: "fxugw4r",
		Bgfg5da: 0,
		B9xav0g: "f1c1zstj",
		oivjwe: 0,
		Bn0qgzm: 0,
		B4g9neb: 0,
		zhjwy3: 0,
		wvpqe5: 0,
		ibv6hh: 0,
		u1mtju: 0,
		h3c5rm: 0,
		vrafjx: 0,
		Bekrc4i: 0,
		i8vvqc: 0,
		g2u3we: 0,
		icvyot: 0,
		B4j52fo: 0,
		irswps: "fhz96rm"
	},
	outlineInteractive: {
		kzujx5: 0,
		oetu4i: "f1l4zc64",
		gvrnp0: 0,
		xv9156: 0,
		jek2p4: 0,
		gg5e9n: 0,
		Beu9t3s: 0,
		dt87k2: 0,
		Bt1vbvt: 0,
		Bwzppfd: 0,
		Bop6t4b: 0,
		B2zwrfe: 0,
		Bwp2tzp: 0,
		Bgoe8wy: 0,
		Bf40cpq: 0,
		ckks6v: 0,
		Baalond: "f9mts5e",
		v2iqwr: 0,
		wmxk5l: "f1z0osm6",
		Bj33j0h: 0,
		Bs0cc2w: 0,
		qwjtx1: 0,
		B50zh58: 0,
		f7epvg: 0,
		e1hlit: 0,
		B7mkhst: 0,
		ak43y8: 0,
		Bbcopvn: 0,
		Bvecx4l: 0,
		lwioe0: 0,
		B6oc9vd: 0,
		e2sjt0: 0,
		uqwnxt: 0,
		asj8p9: "f1acnei2",
		Br8fjdy: 0,
		zoxjo1: "f1so894s",
		Bt3ojkv: 0,
		B7pmvfx: 0,
		Bfht2n1: 0,
		an54nd: 0,
		t1ykpo: 0,
		Belqbek: 0,
		bbt1vd: 0,
		Brahy3i: 0,
		r7b1zc: 0,
		rexu52: 0,
		ovtnii: 0,
		Bvq3b66: 0,
		Bawrxx6: 0,
		Bbs6y8j: 0,
		B2qpgjt: "f19ezbcq"
	},
	invalid: {
		tvckwq: "fs4k3qj",
		gk2u95: ["fcee079", "fmyw78r"],
		hhx65j: "f1fgmyf4",
		Bxowmz0: ["fmyw78r", "fcee079"]
	}
}, {
	d: [
		".ftuwxu6{display:inline-flex;}",
		".f1ewtqcl{box-sizing:border-box;}",
		".f10pi13n{position:relative;}",
		[".f1yiegib{padding:0 0 var(--strokeWidthThick) 0;}", { p: -1 }],
		[".f1s184ao{margin:0;}", { p: -1 }],
		[".ft85np5{border-radius:var(--borderRadiusMedium);}", { p: -1 }],
		".f12kltsn{vertical-align:top;}",
		".f1c21dwh{background-color:var(--colorTransparentBackground);}",
		[".ff3nzm7{border:var(--strokeWidthThin) solid var(--colorNeutralStrokeDisabled);}", { p: -2 }],
		".f1gw3sf2::after{box-sizing:border-box;}",
		".f13zj6fq::after{content:\"\";}",
		".f1mdlcz9::after{position:absolute;}",
		".f1a7op3::after{left:-1px;}",
		".f1cjjd47::after{right:-1px;}",
		".f1gboi2j::after{bottom:-1px;}",
		".ffyw7fx::after{height:max(var(--strokeWidthThick), var(--borderRadiusMedium));}",
		".f1kp91vd::after{border-bottom-left-radius:var(--borderRadiusMedium);}",
		".f1ibwz09::after{border-bottom-right-radius:var(--borderRadiusMedium);}",
		[".f1mnjydx::after{border-bottom:var(--strokeWidthThick) solid var(--colorCompoundBrandStroke);}", { p: -1 }],
		".fj2g8qd::after{clip-path:inset(calc(100% - var(--strokeWidthThick)) 0 0 0);}",
		".f1yk9hq::after{transform:scaleX(0);}",
		".fhwpy7i::after{transition-property:transform;}",
		".f14ee0xe::after{transition-duration:var(--durationUltraFast);}",
		".f1xhbsuh::after{transition-delay:var(--curveAccelerateMid);}",
		[".f88035w{border:var(--strokeWidthThin) solid var(--colorTransparentStroke);}", { p: -2 }],
		".f16xq7d1{background-color:var(--colorNeutralBackground3);}",
		".fxugw4r{background-color:var(--colorNeutralBackground1);}",
		[".f1gmd7mu{border:var(--strokeWidthThin) solid var(--colorTransparentStrokeInteractive);}", { p: -2 }],
		".fyed02w{box-shadow:var(--shadow2);}",
		[".f1gmd7mu{border:var(--strokeWidthThin) solid var(--colorTransparentStrokeInteractive);}", { p: -2 }],
		[".fhz96rm{border:var(--strokeWidthThin) solid var(--colorNeutralStroke1);}", { p: -2 }],
		".f1c1zstj{border-bottom-color:var(--colorNeutralStrokeAccessible);}",
		".fs4k3qj:not(:focus-within),.fs4k3qj:hover:not(:focus-within){border-top-color:var(--colorPaletteRedBorder2);}",
		".fcee079:not(:focus-within),.fcee079:hover:not(:focus-within){border-right-color:var(--colorPaletteRedBorder2);}",
		".fmyw78r:not(:focus-within),.fmyw78r:hover:not(:focus-within){border-left-color:var(--colorPaletteRedBorder2);}",
		".f1fgmyf4:not(:focus-within),.f1fgmyf4:hover:not(:focus-within){border-bottom-color:var(--colorPaletteRedBorder2);}"
	],
	m: [
		["@media (forced-colors: active){.f9dbb4x{border-top-color:GrayText;}}", { m: "(forced-colors: active)" }],
		["@media (forced-colors: active){.f3qs60o{border-right-color:GrayText;}.f5u9ap2{border-left-color:GrayText;}}", { m: "(forced-colors: active)" }],
		["@media (forced-colors: active){.fwd1oij{border-bottom-color:GrayText;}}", { m: "(forced-colors: active)" }],
		["@media screen and (prefers-reduced-motion: reduce){.fsrmcvb::after{transition-duration:0.01ms;}}", { m: "screen and (prefers-reduced-motion: reduce)" }],
		["@media screen and (prefers-reduced-motion: reduce){.f1t3k7v9::after{transition-delay:0.01ms;}}", { m: "screen and (prefers-reduced-motion: reduce)" }],
		["@media screen and (prefers-reduced-motion: reduce){.fx04xgm:focus-within::after{transition-duration:0.01ms;}}", { m: "screen and (prefers-reduced-motion: reduce)" }],
		["@media screen and (prefers-reduced-motion: reduce){.f1c7in40:focus-within::after{transition-delay:0.01ms;}}", { m: "screen and (prefers-reduced-motion: reduce)" }]
	],
	w: [
		".fjw5xc1:focus-within::after{transform:scaleX(1);}",
		".f1xdyd5c:focus-within::after{transition-property:transform;}",
		".fatpbeo:focus-within::after{transition-duration:var(--durationNormal);}",
		".fb7uyps:focus-within::after{transition-delay:var(--curveDecelerateMid);}",
		".f1ibeo51:focus-within:active::after{border-bottom-color:var(--colorCompoundBrandStrokePressed);}",
		".f1vnc8sk:focus-within{outline-width:var(--strokeWidthThick);}",
		".f3e99gv:focus-within{outline-style:solid;}",
		".fhljsf7:focus-within{outline-color:transparent;}",
		[".f19ezbcq:focus-within{border:var(--strokeWidthThin) solid var(--colorNeutralStroke1Pressed);}", { p: -2 }],
		".f1so894s:focus-within{border-bottom-color:var(--colorCompoundBrandStroke);}"
	],
	h: [
		".ftmjh5b:hover,.ftmjh5b:focus-within{border-top-color:var(--colorTransparentStrokeInteractive);}",
		".f17blpuu:hover,.f17blpuu:focus-within{border-right-color:var(--colorTransparentStrokeInteractive);}",
		".fsrcdbj:hover,.fsrcdbj:focus-within{border-left-color:var(--colorTransparentStrokeInteractive);}",
		".f1tpwn32:hover,.f1tpwn32:focus-within{border-bottom-color:var(--colorTransparentStrokeInteractive);}",
		[".f9mts5e:hover{border:var(--strokeWidthThin) solid var(--colorNeutralStroke1Hover);}", { p: -2 }],
		".f1l4zc64:hover{border-bottom-color:var(--colorNeutralStrokeAccessibleHover);}"
	],
	a: [[".f1acnei2:active{border:var(--strokeWidthThin) solid var(--colorNeutralStroke1Pressed);}", { p: -2 }], ".f1z0osm6:active{border-bottom-color:var(--colorNeutralStrokeAccessiblePressed);}"]
}), uh = /* @__PURE__ */ M({
	base: {
		icvyot: "f1ern45e",
		vrafjx: ["f1n71otn", "f1deefiw"],
		oivjwe: "f1h8hb77",
		wvpqe5: ["f1deefiw", "f1n71otn"],
		jrapky: 0,
		Frg6f3: 0,
		t21cq0: 0,
		B6of3ja: 0,
		B74szlk: "f1s184ao",
		De3pzq: "f3rmtva",
		B7ck84d: "f1ewtqcl",
		sj55zd: "f19n0e5",
		Bh6795r: "fqerorx",
		Bahqtrf: "fk6fouc",
		Bqenvij: "f1l02sjl",
		yvdlaj: "fwyc1cq",
		B3o7kgh: "f13ta7ih",
		oeaueh: "f1s6fcnf"
	},
	disabled: {
		sj55zd: "f1s2aq7o",
		Bceei9c: "fdrzuqr",
		yvdlaj: "fahhnxm"
	},
	small: {
		sshi5w: "f1w5jphr",
		Byoj8tv: 0,
		uwmqm3: 0,
		z189sj: 0,
		z8tnut: 0,
		B0ocmuz: "f1pnffij",
		Bxyxcbc: "f192z54u",
		Bahqtrf: "fk6fouc",
		Be2twd7: "fy9rknc",
		Bhrd7zp: "figsok6",
		Bg96gwp: "fwrc4pm"
	},
	medium: {
		sshi5w: "fvmd9f",
		Byoj8tv: 0,
		uwmqm3: 0,
		z189sj: 0,
		z8tnut: 0,
		B0ocmuz: "f1ww82xo",
		Bxyxcbc: "f1if7ixc",
		Bahqtrf: "fk6fouc",
		Be2twd7: "fkhj508",
		Bhrd7zp: "figsok6",
		Bg96gwp: "f1i3iumi"
	},
	large: {
		sshi5w: "f1kfson",
		Byoj8tv: 0,
		uwmqm3: 0,
		z189sj: 0,
		z8tnut: 0,
		B0ocmuz: "f15hvtkj",
		Bxyxcbc: "f3kip1f",
		Bahqtrf: "fk6fouc",
		Be2twd7: "fod5ikn",
		Bhrd7zp: "figsok6",
		Bg96gwp: "faaz57k"
	}
}, { d: [
	".f1ern45e{border-top-style:none;}",
	".f1n71otn{border-right-style:none;}",
	".f1deefiw{border-left-style:none;}",
	".f1h8hb77{border-bottom-style:none;}",
	[".f1s184ao{margin:0;}", { p: -1 }],
	".f3rmtva{background-color:transparent;}",
	".f1ewtqcl{box-sizing:border-box;}",
	".f19n0e5{color:var(--colorNeutralForeground1);}",
	".fqerorx{flex-grow:1;}",
	".fk6fouc{font-family:var(--fontFamilyBase);}",
	".f1l02sjl{height:100%;}",
	".fwyc1cq::-webkit-input-placeholder{color:var(--colorNeutralForeground4);}",
	".fwyc1cq::-moz-placeholder{color:var(--colorNeutralForeground4);}",
	".f13ta7ih::-webkit-input-placeholder{opacity:1;}",
	".f13ta7ih::-moz-placeholder{opacity:1;}",
	".f1s6fcnf{outline-style:none;}",
	".f1s2aq7o{color:var(--colorNeutralForegroundDisabled);}",
	".fdrzuqr{cursor:not-allowed;}",
	".fahhnxm::-webkit-input-placeholder{color:var(--colorNeutralForegroundDisabled);}",
	".fahhnxm::-moz-placeholder{color:var(--colorNeutralForegroundDisabled);}",
	".f1w5jphr{min-height:40px;}",
	[".f1pnffij{padding:var(--spacingVerticalXS) calc(var(--spacingHorizontalSNudge) + var(--spacingHorizontalXXS));}", { p: -1 }],
	".f192z54u{max-height:200px;}",
	".fy9rknc{font-size:var(--fontSizeBase200);}",
	".figsok6{font-weight:var(--fontWeightRegular);}",
	".fwrc4pm{line-height:var(--lineHeightBase200);}",
	".fvmd9f{min-height:52px;}",
	[".f1ww82xo{padding:var(--spacingVerticalSNudge) calc(var(--spacingHorizontalMNudge) + var(--spacingHorizontalXXS));}", { p: -1 }],
	".f1if7ixc{max-height:260px;}",
	".fkhj508{font-size:var(--fontSizeBase300);}",
	".f1i3iumi{line-height:var(--lineHeightBase300);}",
	".f1kfson{min-height:64px;}",
	[".f15hvtkj{padding:var(--spacingVerticalS) calc(var(--spacingHorizontalM) + var(--spacingHorizontalXXS));}", { p: -1 }],
	".f3kip1f{max-height:320px;}",
	".fod5ikn{font-size:var(--fontSizeBase400);}",
	".faaz57k{line-height:var(--lineHeightBase400);}"
] }), dh = /* @__PURE__ */ M({
	none: { B3rzk8w: "f1o1s39h" },
	both: { B3rzk8w: "f1pxm0xe" },
	horizontal: { B3rzk8w: "fq6nmtn" },
	vertical: { B3rzk8w: "f1f5ktr4" }
}, { d: [
	".f1o1s39h{resize:none;}",
	".f1pxm0xe{resize:both;}",
	".fq6nmtn{resize:horizontal;}",
	".f1f5ktr4{resize:vertical;}"
] }), fh = (e) => {
	"use no memo";
	let { size: t, appearance: n, resize: r } = e, i = e.textarea.disabled, a = `${e.textarea["aria-invalid"]}` == "true", o = n.startsWith("filled"), s = lh();
	e.root.className = k(ch.root, s.base, i && s.disabled, !i && o && s.filled, !i && s[n], !i && s.interactive, !i && n === "outline" && s.outlineInteractive, !i && a && s.invalid, e.root.className);
	let c = uh(), l = dh();
	return e.textarea.className = k(ch.textarea, c.base, c[t], l[r], i && c.disabled, e.textarea.className), e;
}, ph = /* @__PURE__ */ j.forwardRef((e, t) => {
	let n = sh(e, t);
	return fh(n), Vi("useTextareaStyles_unstable")(n), oh(n);
});
ph.displayName = "Textarea";
//#endregion
//#region node_modules/@fluentui/react-card/lib/components/Card/useCardSelectable.js
var mh = (e, { referenceLabel: t, referenceId: n }, r) => {
	let { checkbox: i = {}, onSelectionChange: a, floatingAction: o, onClick: s, onKeyDown: c, disabled: l } = e, { findAllFocusable: u } = As(), d = j.useRef(null), [f, p] = qi({
		state: e.selected,
		defaultState: e.defaultSelected,
		initialState: !1
	}), m = [
		e.selected,
		e.defaultSelected,
		a
	].some((e) => e !== void 0), [h, g] = j.useState(!1), _ = j.useCallback((e) => {
		if (!r.current) return !1;
		let t = u(r.current), n = e.target, i = t.some((e) => e.contains(n)), a = d?.current === n;
		return i && !a;
	}, [r, u]), v = j.useCallback((e) => {
		if (l || _(e)) return;
		let t = !f;
		p(t), a && a(e, { selected: t });
	}, [
		l,
		a,
		f,
		p,
		_
	]), y = j.useCallback((e) => {
		["Enter"].includes(e.key) && (e.preventDefault(), v(e));
	}, [v]), b = j.useMemo(() => {
		if (!m || o) return;
		let e = {};
		return n ? e["aria-labelledby"] = n : t && (e["aria-label"] = t), Gr(i, {
			defaultProps: {
				ref: d,
				type: "checkbox",
				checked: f,
				disabled: l,
				onChange: (e) => v(e),
				onFocus: () => g(!0),
				onBlur: () => g(!1),
				...e
			},
			elementType: "input"
		});
	}, [
		i,
		l,
		o,
		f,
		m,
		v,
		n,
		t
	]), x = j.useMemo(() => {
		if (o) return Gr(o, {
			defaultProps: { ref: d },
			elementType: "div"
		});
	}, [o]);
	return {
		selected: f,
		selectable: m,
		selectFocused: h,
		selectableCardProps: j.useMemo(() => m ? {
			onClick: ha(s, v),
			onKeyDown: ha(c, y)
		} : null, [
			m,
			v,
			s,
			c,
			y
		]),
		checkboxSlot: b,
		floatingActionSlot: x
	};
}, hh = j.createContext(void 0), gh = { selectableA11yProps: {
	referenceId: void 0,
	setReferenceId() {},
	referenceLabel: void 0,
	setReferenceLabel() {}
} }, _h = hh.Provider, vh = () => j.useContext(hh) ?? gh, yh = {
	off: void 0,
	"no-tab": "limited-trap-focus",
	"tab-exit": "limited",
	"tab-only": "unlimited"
}, bh = ({ focusMode: e, disabled: t = !1, ...n }) => {
	let r = [
		"onClick",
		"onDoubleClick",
		"onMouseUp",
		"onMouseDown",
		"onPointerUp",
		"onPointerDown",
		"onTouchStart",
		"onTouchEnd",
		"onDragStart",
		"onDragEnd"
	].some((e) => n[e]), i = e ?? (r ? "no-tab" : "off"), a = Os({ tabBehavior: yh[i] });
	return t ? {
		interactive: !1,
		focusAttributes: null
	} : i === "off" ? {
		interactive: r,
		focusAttributes: null
	} : {
		interactive: r,
		focusAttributes: {
			...a,
			tabIndex: 0
		}
	};
}, xh = (e, t) => {
	let { appearance: n = "filled", orientation: r = "vertical", size: i = "medium", disabled: a = !1, ...o } = e, [s, c] = j.useState(gh.selectableA11yProps.referenceId), [l, u] = j.useState(gh.selectableA11yProps.referenceId), d = Bs(), { selectable: f, selected: p, selectableCardProps: m, selectFocused: h, checkboxSlot: g, floatingActionSlot: _ } = mh(e, {
		referenceId: s,
		referenceLabel: l
	}, d), v = oa(d, t), { interactive: y, focusAttributes: b } = bh(e), x = {
		...f ? null : b,
		...o,
		...m
	};
	return a && (x = {
		...o,
		"aria-disabled": !0,
		onClick: void 0
	}), {
		appearance: n,
		orientation: r,
		size: i,
		interactive: y,
		selectable: f,
		selectFocused: h,
		selected: p,
		disabled: a,
		selectableA11yProps: {
			setReferenceId: c,
			referenceId: s,
			referenceLabel: l,
			setReferenceLabel: u
		},
		components: {
			root: "div",
			floatingAction: "div",
			checkbox: "input"
		},
		root: N(Ti("div", {
			ref: v,
			role: "group",
			...x
		}), { elementType: "div" }),
		floatingAction: _,
		checkbox: g
	};
}, Sh = (e, t) => /* @__PURE__ */ z(e.root, { children: /* @__PURE__ */ Oa(_h, {
	value: t,
	children: [
		e.checkbox ? /* @__PURE__ */ z(e.checkbox, {}) : null,
		e.floatingAction ? /* @__PURE__ */ z(e.floatingAction, {}) : null,
		e.root.children
	]
}) }), Ch = {
	root: "fui-CardHeader",
	image: "fui-CardHeader__image",
	header: "fui-CardHeader__header",
	description: "fui-CardHeader__description",
	action: "fui-CardHeader__action"
}, wh = /* @__PURE__ */ M({
	root: {
		Bkc6ea2: "fkufhic",
		Bt984gj: "f122n59"
	},
	image: {
		mc9l5x: "ftuwxu6",
		t21cq0: ["fql5097", "f6yss9k"]
	},
	header: { mc9l5x: "f22iagw" },
	description: { mc9l5x: "f22iagw" },
	action: {
		Frg6f3: ["f6yss9k", "fql5097"],
		rjrqlh: "fs9eatd",
		Boue1pl: ["fxoo9ru", "f1g0ekvh"],
		Bhz1vi0: "f1m6zfxz",
		etxrgc: ["f1g0ekvh", "fxoo9ru"],
		Bdua9ef: "f1sret3r",
		cbfxhg: "fs4gbcv"
	}
}, {
	d: [
		".fkufhic{--fui-CardHeader--gap:12px;}",
		".f122n59{align-items:center;}",
		".ftuwxu6{display:inline-flex;}",
		".fql5097{margin-right:var(--fui-CardHeader--gap);}",
		".f6yss9k{margin-left:var(--fui-CardHeader--gap);}",
		".f22iagw{display:flex;}"
	],
	m: [
		["@media (forced-colors: active){.fs9eatd .fui-Button,.fs9eatd .fui-Link{border-top-color:currentColor;}}", { m: "(forced-colors: active)" }],
		["@media (forced-colors: active){.f1g0ekvh .fui-Button,.f1g0ekvh .fui-Link{border-left-color:currentColor;}.fxoo9ru .fui-Button,.fxoo9ru .fui-Link{border-right-color:currentColor;}}", { m: "(forced-colors: active)" }],
		["@media (forced-colors: active){.f1m6zfxz .fui-Button,.f1m6zfxz .fui-Link{border-bottom-color:currentColor;}}", { m: "(forced-colors: active)" }],
		["@media (forced-colors: active){.f1sret3r .fui-Button,.f1sret3r .fui-Link{color:currentColor;}}", { m: "(forced-colors: active)" }],
		["@media (forced-colors: active){.fs4gbcv .fui-Button,.fs4gbcv .fui-Link{outline-color:currentColor;}}", { m: "(forced-colors: active)" }]
	]
}), Th = /* @__PURE__ */ M({
	root: {
		mc9l5x: "f13qh94s",
		t4k1zu: "f8a668j"
	},
	image: {
		Br312pm: "fwpfdsa",
		Ijaq50: "fldnz9j"
	},
	header: {
		Br312pm: "fd46tj4",
		Ijaq50: "f16hsg94"
	},
	description: {
		Br312pm: "fd46tj4",
		Ijaq50: "faunodf"
	},
	action: {
		Br312pm: "fis13di",
		Ijaq50: "fldnz9j"
	}
}, { d: [
	".f13qh94s{display:grid;}",
	".f8a668j{grid-auto-columns:min-content 1fr min-content;}",
	".fwpfdsa{grid-column-start:1;}",
	".fldnz9j{grid-row-start:span 2;}",
	".fd46tj4{grid-column-start:2;}",
	".f16hsg94{grid-row-start:1;}",
	".faunodf{grid-row-start:2;}",
	".fis13di{grid-column-start:3;}"
] }), Eh = /* @__PURE__ */ M({
	root: { mc9l5x: "f22iagw" },
	header: { Bh6795r: "fqerorx" },
	image: {},
	description: {},
	action: {}
}, { d: [".f22iagw{display:flex;}", ".fqerorx{flex-grow:1;}"] }), Dh = (e) => {
	"use no memo";
	let t = wh(), n = Th(), r = Eh(), i = e.description ? n : r, a = (n) => k(Ch[n], t[n], i[n], e[n]?.className);
	return e.root.className = a("root"), e.image && (e.image.className = a("image")), e.header && (e.header.className = a("header")), e.description && (e.description.className = a("description")), e.action && (e.action.className = a("action")), e;
}, Oh = {
	root: "fui-Card",
	floatingAction: "fui-Card__floatingAction",
	checkbox: "fui-Card__checkbox"
};
`${{
	cardSizeVar: "--fui-Card--size",
	cardBorderRadiusVar: "--fui-Card--border-radius"
}.cardBorderRadiusVar}`, Zc.strokeWidthThick;
var kh = /* @__PURE__ */ Rr("rfxo2k2", "rgle7w9", [
	".rfxo2k2{overflow:hidden;border-radius:var(--fui-Card--border-radius);padding:var(--fui-Card--size);gap:var(--fui-Card--size);display:flex;position:relative;box-sizing:border-box;color:var(--colorNeutralForeground1);}",
	".rfxo2k2::after{position:absolute;top:0;left:0;right:0;bottom:0;content:\"\";pointer-events:none;border-top-style:solid;border-right-style:solid;border-bottom-style:solid;border-left-style:solid;border-top-width:var(--strokeWidthThin);border-right-width:var(--strokeWidthThin);border-bottom-width:var(--strokeWidthThin);border-left-width:var(--strokeWidthThin);border-radius:var(--fui-Card--border-radius);}",
	".rfxo2k2>.fui-CardHeader,.rfxo2k2>.fui-CardFooter{flex-shrink:0;}",
	".rgle7w9{overflow:hidden;border-radius:var(--fui-Card--border-radius);padding:var(--fui-Card--size);gap:var(--fui-Card--size);display:flex;position:relative;box-sizing:border-box;color:var(--colorNeutralForeground1);}",
	".rgle7w9::after{position:absolute;top:0;right:0;left:0;bottom:0;content:\"\";pointer-events:none;border-top-style:solid;border-left-style:solid;border-bottom-style:solid;border-right-style:solid;border-top-width:var(--strokeWidthThin);border-left-width:var(--strokeWidthThin);border-bottom-width:var(--strokeWidthThin);border-right-width:var(--strokeWidthThin);border-radius:var(--fui-Card--border-radius);}",
	".rgle7w9>.fui-CardHeader,.rgle7w9>.fui-CardFooter{flex-shrink:0;}"
]);
Zc.colorNeutralForegroundDisabled, Zc.colorNeutralBackgroundDisabled, Zc.shadow2, { .../* @__PURE__ */ Or.borderColor(Zc.colorNeutralStrokeDisabled) }, `${Zc.zIndexContent}`, { .../* @__PURE__ */ Or.borderColor(Zc.colorNeutralStrokeDisabled) };
var Ah = /* @__PURE__ */ M({
	focused: {
		Brovlpu: "ftqa4ok",
		B486eqv: "f2hkw1w",
		B8q5s1w: "f8hki3x",
		Bci5o5g: ["f1d2448m", "ffh67wi"],
		n8qw10: "f1bjia2o",
		Bdrgwmp: ["ffh67wi", "f1d2448m"],
		Bqhya38: "f1j6vpng",
		Bwxa6fj: ["f1pniga2", "f1ffjurs"],
		Bdhvstf: "f987i1v",
		B7zbvrb: ["f1ffjurs", "f1pniga2"],
		Bm4h7ae: "f15bsgw9",
		B7ys5i9: "f14e48fq",
		Busjfv9: "f18yb2kv",
		Bhk32uz: "fd6o370",
		f6g5ot: 0,
		Boxcth7: 0,
		Bhdgwq3: 0,
		hgwjuy: 0,
		Bshpdp8: 0,
		Bsom6fd: 0,
		Blkhhs4: 0,
		Bonggc9: 0,
		Ddfuxk: 0,
		i03rao: 0,
		kclons: 0,
		clg4pj: 0,
		Bpqj9nj: 0,
		B6dhp37: 0,
		Bf4ptjt: 0,
		Bqtpl0w: 0,
		i4rwgc: "fpqizxz",
		Dah5zi: 0,
		B1tsrr9: 0,
		qqdqy8: 0,
		Bkh64rk: 0,
		e3fwne: "fnd8nzh",
		J0r882: "f15fr7a0",
		Bule8hv: ["fwsq40z", "fy0y4wt"],
		Bjwuhne: "f34ld9f",
		Ghsupd: ["fy0y4wt", "fwsq40z"]
	},
	selectableFocused: {
		Brovlpu: "ftqa4ok",
		B486eqv: "f2hkw1w",
		Bssx7fj: "f1b1k54r",
		uh7if5: ["f4ne723", "fqqcjud"],
		clntm0: "fh7aioi",
		Dlk2r6: ["fqqcjud", "f4ne723"],
		h6p2u: "f1ufm4qn",
		I6qiy5: ["f1qnwcb4", "fgrk5zm"],
		yzno9d: "fi52z01",
		By0wis0: ["fgrk5zm", "f1qnwcb4"],
		B2j2mmj: "ffht0p2",
		wigs8: "f1p0ul1q",
		pbfy6t: "f1c901ms",
		B0v4ure: "f1alokd7",
		Byrf0fs: 0,
		Bsiemmq: 0,
		Bwckmig: 0,
		skfxo0: 0,
		Iidy0u: 0,
		B98u21t: 0,
		Bvwlmkc: 0,
		jo1ztg: 0,
		Ba1iezr: 0,
		Blmvk6g: 0,
		B24cy0v: 0,
		Bil7v7r: 0,
		Br3gin4: 0,
		nr063g: 0,
		ghq09: 0,
		Bbgo44z: 0,
		Bseh09z: "f1i978nd",
		az1dzo: 0,
		Ba3ybja: 0,
		B6352mv: 0,
		vppk2z: 0,
		Biaj6j7: "f1nh8hsq",
		B2pnrqr: "f1amxum7",
		B29w5g4: ["f1cec8w7", "f554mv0"],
		Bhhzhcn: "f1sj6kbr",
		Bec0n69: ["f554mv0", "f1cec8w7"]
	},
	orientationHorizontal: {
		Beiy3e4: "f1063pyq",
		Bt984gj: "f122n59",
		Binpb3b: "ftrw7vg",
		qrt8p2: "f18opajm",
		k6ws3r: ["f13002it", "fqo182t"],
		Btcwela: ["f18yna97", "f1kd6wh7"],
		Fer9m8: "f4i4759"
	},
	orientationVertical: {
		Beiy3e4: "f1vx9l62",
		B5nvv7i: ["f14k419y", "f1fgo9fz"],
		Baxg94k: ["f1fgo9fz", "f14k419y"],
		tn21ii: "fvqmfsm",
		B0ud6bj: "f3am6yf",
		Bgdo4j: "f1r5wgso"
	},
	sizeSmall: {
		B7balbw: "f1pi9uxy",
		B1h88n7: "f1h1zgly"
	},
	sizeMedium: {
		B7balbw: "frsmuga",
		B1h88n7: "fuldkky"
	},
	sizeLarge: {
		B7balbw: "f1qua4xo",
		B1h88n7: "fimkt6v"
	},
	interactive: { rhjd8f: "f1epqm3e" },
	filled: {
		De3pzq: "fxugw4r",
		E5pizo: "f1whvlc6",
		B0n5ga8: "f16gxe2i",
		s924m2: ["fpgykix", "fzybk4o"],
		B1q35kw: "f1osi826",
		Gp14am: ["fzybk4o", "fpgykix"]
	},
	filledInteractive: {
		Bceei9c: "f1k6fduh",
		De3pzq: "fxugw4r",
		E5pizo: "f1whvlc6",
		B0n5ga8: "f16gxe2i",
		s924m2: ["fpgykix", "fzybk4o"],
		B1q35kw: "f1osi826",
		Gp14am: ["fzybk4o", "fpgykix"],
		Bi91k9c: "feu1g3u",
		Jwef8y: "f1knas48",
		Bvxd0ez: "f1m145df",
		ecr2s2: "fb40n2d"
	},
	filledInteractiveSelected: {
		De3pzq: "f1nfm20t",
		B0n5ga8: "f16eln5f",
		s924m2: ["fa2okxs", "fg4zq3l"],
		B1q35kw: "ff6932p",
		Gp14am: ["fg4zq3l", "fa2okxs"],
		Bi91k9c: "fx9teim",
		Jwef8y: "f1kz6goq"
	},
	filledAlternative: {
		De3pzq: "f1dmdbja",
		E5pizo: "f1whvlc6",
		B0n5ga8: "f16gxe2i",
		s924m2: ["fpgykix", "fzybk4o"],
		B1q35kw: "f1osi826",
		Gp14am: ["fzybk4o", "fpgykix"]
	},
	filledAlternativeInteractive: {
		Bceei9c: "f1k6fduh",
		De3pzq: "f1dmdbja",
		E5pizo: "f1whvlc6",
		B0n5ga8: "f16gxe2i",
		s924m2: ["fpgykix", "fzybk4o"],
		B1q35kw: "f1osi826",
		Gp14am: ["fzybk4o", "fpgykix"],
		Bi91k9c: "fnwyq0v",
		Jwef8y: "f1uvynv3",
		Bvxd0ez: "f1m145df",
		ecr2s2: "f1yhgkbh"
	},
	filledAlternativeInteractiveSelected: {
		De3pzq: "fjxa0vh",
		B0n5ga8: "f16eln5f",
		s924m2: ["fa2okxs", "fg4zq3l"],
		B1q35kw: "ff6932p",
		Gp14am: ["fg4zq3l", "fa2okxs"],
		Bi91k9c: "f1luvkty",
		Jwef8y: "fehi0vp"
	},
	outline: {
		De3pzq: "f1c21dwh",
		E5pizo: "f1couhl3",
		B0n5ga8: "ft83z1f",
		s924m2: ["f1g4150c", "f192dr6e"],
		B1q35kw: "f1qnawh6",
		Gp14am: ["f192dr6e", "f1g4150c"]
	},
	outlineInteractive: {
		Bceei9c: "f1k6fduh",
		De3pzq: "f1c21dwh",
		E5pizo: "f1couhl3",
		B0n5ga8: "ft83z1f",
		s924m2: ["f1g4150c", "f192dr6e"],
		B1q35kw: "f1qnawh6",
		Gp14am: ["f192dr6e", "f1g4150c"],
		Bi91k9c: "feu1g3u",
		Jwef8y: "fjxutwb",
		Be0v6ae: "f1llr77y",
		B5kxglz: ["fzk0khw", "fjj8tog"],
		B3pwyw6: "fb1u8ub",
		Bymgtzf: ["fjj8tog", "fzk0khw"],
		ecr2s2: "fophhak",
		dmfk: "f1uohb70",
		B4ofi8: ["f1jm7v1n", "f1bus3rq"],
		jgq6uv: "f1fbu7rr",
		Baxewws: ["f1bus3rq", "f1jm7v1n"]
	},
	outlineInteractiveSelected: {
		De3pzq: "f1q9pm1r",
		B0n5ga8: "f16eln5f",
		s924m2: ["fa2okxs", "fg4zq3l"],
		B1q35kw: "ff6932p",
		Gp14am: ["fg4zq3l", "fa2okxs"],
		Bi91k9c: "fx9teim",
		Jwef8y: "fg59vm4"
	},
	outlineDisabled: {
		De3pzq: "f1c21dwh",
		E5pizo: "f1couhl3",
		g2u3we: "f1jj8ep1",
		h3c5rm: ["f15xbau", "fy0fskl"],
		B9xav0g: "f4ikngz",
		zhjwy3: ["fy0fskl", "f15xbau"],
		ezxybo: "f1ls5moo",
		wc7uws: "f1qiza15",
		B0n5ga8: "f13dj02",
		s924m2: ["f9wngki", "f17v59j0"],
		B1q35kw: "f1vxzwsp",
		Gp14am: ["f17v59j0", "f9wngki"]
	},
	subtle: {
		De3pzq: "fhovq9v",
		E5pizo: "f1couhl3",
		B0n5ga8: "f16gxe2i",
		s924m2: ["fpgykix", "fzybk4o"],
		B1q35kw: "f1osi826",
		Gp14am: ["fzybk4o", "fpgykix"]
	},
	subtleInteractive: {
		Bceei9c: "f1k6fduh",
		De3pzq: "fhovq9v",
		E5pizo: "f1couhl3",
		B0n5ga8: "f16gxe2i",
		s924m2: ["fpgykix", "fzybk4o"],
		B1q35kw: "f1osi826",
		Gp14am: ["fzybk4o", "fpgykix"],
		Bi91k9c: "feu1g3u",
		Jwef8y: "f1t94bn6",
		ecr2s2: "f1wfn5kd"
	},
	subtleInteractiveSelected: {
		De3pzq: "fq5gl1p",
		B0n5ga8: "f16eln5f",
		s924m2: ["fa2okxs", "fg4zq3l"],
		B1q35kw: "ff6932p",
		Gp14am: ["fg4zq3l", "fa2okxs"],
		Bi91k9c: "fx9teim",
		Jwef8y: "f1uqaxdt"
	},
	highContrastSelected: {
		B8gzw0y: "f1h3a8gf",
		By8wz76: "f1nz3ub2",
		B7iucu3: "fqc85l4",
		Boo9lyk: "f1ucc5z8",
		sga51p: "fyj59f4",
		qj1yg9: ["f19v95gn", "f1n69f6i"],
		B8acmzm: "f16q7dot",
		Gezqo6: ["f1n69f6i", "f19v95gn"]
	},
	highContrastInteractive: {
		waf3gn: "f1quqgnd",
		B96h8j5: "f193utb4",
		Bpd3jnq: "f1io67iv",
		uhbujs: "f3n01jk",
		sga51p: "fyj59f4",
		qj1yg9: ["f19v95gn", "f1n69f6i"],
		B8acmzm: "f16q7dot",
		Gezqo6: ["f1n69f6i", "f19v95gn"]
	},
	select: {
		qhf8xq: "f1euv43f",
		Bhzewxz: "fqclxi7",
		j35jbq: ["fiv86kb", "f36uhnt"],
		Bj3rh1h: "fom9my7"
	},
	hiddenCheckbox: {
		B68tc82: 0,
		Bmxbyg5: 0,
		Bpg54ce: "f1a3p1vp",
		a9b677: "frkrog8",
		Bqenvij: "f1mpe4l3",
		qhf8xq: "f1euv43f",
		Bh84pgu: "fmf1zke",
		Bgl5zvf: "f1wch0ki",
		Huce71: "fz5stix"
	},
	disabled: {
		Bceei9c: "fdrzuqr",
		famaaq: "f1xqy1su",
		sj55zd: "f1s2aq7o",
		De3pzq: "f1bg9a2p",
		E5pizo: "fyed02w",
		g2u3we: "f1jj8ep1",
		h3c5rm: ["f15xbau", "fy0fskl"],
		B9xav0g: "f4ikngz",
		zhjwy3: ["fy0fskl", "f15xbau"],
		Ftih45: "f1wl9k8s",
		Brfgrao: "f1j7ml58",
		lawp4y: 0,
		Fbdkly: 0,
		mdwyqc: 0,
		Bciustq: 0,
		gc50h5: "f13vvzas",
		Ehzi8l: "f198lalb",
		B0n5ga8: "f13dj02",
		s924m2: ["f9wngki", "f17v59j0"],
		B1q35kw: "f1vxzwsp",
		Gp14am: ["f17v59j0", "f9wngki"],
		Bikrtoi: "f11og98d",
		G8qf51: "f1rg3h4v",
		Brxh4y7: "fbm2y3b",
		ezxybo: "f4yodeu",
		wc7uws: "fcwfbwp",
		gp3uxg: "f1repx37",
		Fohawp: ["f1ybi8ct", "f1h4eg6q"],
		Bxulg6k: "f18mejnb",
		vcjq4m: ["f1h4eg6q", "f1ybi8ct"],
		Bsqkqe9: "f1nift3m",
		fskg1g: "f1wu3i8x",
		iwiei9: 0,
		Effecx: 0,
		Bkt1b9m: 0,
		jfmxvr: 0,
		orauir: "f6v4vfa",
		B2yd9ot: "folrdqs",
		Fn9tzk: "f168z5yf",
		Bv0wker: ["fpor7gj", "fzextn6"],
		Bp2dl5b: "f1yaw79v",
		pzn0iz: ["fzextn6", "fpor7gj"]
	}
}, {
	f: [".ftqa4ok:focus{outline-style:none;}"],
	i: [".f2hkw1w:focus-visible{outline-style:none;}"],
	d: [
		".f8hki3x[data-fui-focus-visible]{border-top-color:transparent;}",
		".f1d2448m[data-fui-focus-visible]{border-right-color:transparent;}",
		".ffh67wi[data-fui-focus-visible]{border-left-color:transparent;}",
		".f1bjia2o[data-fui-focus-visible]{border-bottom-color:transparent;}",
		".f15bsgw9[data-fui-focus-visible]::after{content:\"\";}",
		".f14e48fq[data-fui-focus-visible]::after{position:absolute;}",
		".f18yb2kv[data-fui-focus-visible]::after{pointer-events:none;}",
		".fd6o370[data-fui-focus-visible]::after{z-index:1;}",
		[".fpqizxz[data-fui-focus-visible]::after{border:var(--strokeWidthThick) solid var(--colorStrokeFocus2);}", { p: -2 }],
		[".fnd8nzh[data-fui-focus-visible]::after{border-radius:var(--fui-Card--border-radius);}", { p: -1 }],
		".f15fr7a0[data-fui-focus-visible]::after{top:calc(0px - var(--strokeWidthThick) - -2px);}",
		".fwsq40z[data-fui-focus-visible]::after{right:calc(0px - var(--strokeWidthThick) - -2px);}",
		".fy0y4wt[data-fui-focus-visible]::after{left:calc(0px - var(--strokeWidthThick) - -2px);}",
		".f34ld9f[data-fui-focus-visible]::after{bottom:calc(0px - var(--strokeWidthThick) - -2px);}",
		".f1b1k54r[data-fui-focus-within]:focus-within{border-top-color:transparent;}",
		".f4ne723[data-fui-focus-within]:focus-within{border-right-color:transparent;}",
		".fqqcjud[data-fui-focus-within]:focus-within{border-left-color:transparent;}",
		".fh7aioi[data-fui-focus-within]:focus-within{border-bottom-color:transparent;}",
		".ffht0p2[data-fui-focus-within]:focus-within::after{content:\"\";}",
		".f1p0ul1q[data-fui-focus-within]:focus-within::after{position:absolute;}",
		".f1c901ms[data-fui-focus-within]:focus-within::after{pointer-events:none;}",
		".f1alokd7[data-fui-focus-within]:focus-within::after{z-index:1;}",
		[".f1i978nd[data-fui-focus-within]:focus-within::after{border:var(--strokeWidthThick) solid var(--colorStrokeFocus2);}", { p: -2 }],
		[".f1nh8hsq[data-fui-focus-within]:focus-within::after{border-radius:var(--fui-Card--border-radius);}", { p: -1 }],
		".f1amxum7[data-fui-focus-within]:focus-within::after{top:calc(0px - var(--strokeWidthThick) - -2px);}",
		".f1cec8w7[data-fui-focus-within]:focus-within::after{right:calc(0px - var(--strokeWidthThick) - -2px);}",
		".f554mv0[data-fui-focus-within]:focus-within::after{left:calc(0px - var(--strokeWidthThick) - -2px);}",
		".f1sj6kbr[data-fui-focus-within]:focus-within::after{bottom:calc(0px - var(--strokeWidthThick) - -2px);}",
		".f1063pyq{flex-direction:row;}",
		".f122n59{align-items:center;}",
		".ftrw7vg>.fui-CardPreview{margin-top:calc(var(--fui-Card--size) * -1);}",
		".f18opajm>.fui-CardPreview{margin-bottom:calc(var(--fui-Card--size) * -1);}",
		".f13002it>:not([aria-hidden=\"true\"]).fui-CardPreview:first-of-type{margin-left:calc(var(--fui-Card--size) * -1);}",
		".fqo182t>:not([aria-hidden=\"true\"]).fui-CardPreview:first-of-type{margin-right:calc(var(--fui-Card--size) * -1);}",
		".f18yna97>:not([aria-hidden=\"true\"]).fui-CardPreview:last-of-type{margin-right:calc(var(--fui-Card--size) * -1);}",
		".f1kd6wh7>:not([aria-hidden=\"true\"]).fui-CardPreview:last-of-type{margin-left:calc(var(--fui-Card--size) * -1);}",
		".f4i4759>.fui-CardHeader:last-of-type,.f4i4759>.fui-CardFooter:last-of-type{flex-grow:1;}",
		".f1vx9l62{flex-direction:column;}",
		".f14k419y>.fui-CardPreview{margin-left:calc(var(--fui-Card--size) * -1);}",
		".f1fgo9fz>.fui-CardPreview{margin-right:calc(var(--fui-Card--size) * -1);}",
		".fvqmfsm>:not([aria-hidden=\"true\"]).fui-CardPreview:first-of-type{margin-top:calc(var(--fui-Card--size) * -1);}",
		".f3am6yf>.fui-Card__floatingAction+.fui-CardPreview{margin-top:calc(var(--fui-Card--size) * -1);}",
		".f1r5wgso>:not([aria-hidden=\"true\"]).fui-CardPreview:last-of-type{margin-bottom:calc(var(--fui-Card--size) * -1);}",
		".f1pi9uxy{--fui-Card--size:8px;}",
		".f1h1zgly{--fui-Card--border-radius:var(--borderRadiusSmall);}",
		".frsmuga{--fui-Card--size:12px;}",
		".fuldkky{--fui-Card--border-radius:var(--borderRadiusMedium);}",
		".f1qua4xo{--fui-Card--size:16px;}",
		".fimkt6v{--fui-Card--border-radius:var(--borderRadiusLarge);}",
		".f1epqm3e .fui-Text{color:currentColor;}",
		".fxugw4r{background-color:var(--colorNeutralBackground1);}",
		".f1whvlc6{box-shadow:var(--shadow4);}",
		".f16gxe2i::after{border-top-color:var(--colorTransparentStroke);}",
		".fpgykix::after{border-right-color:var(--colorTransparentStroke);}",
		".fzybk4o::after{border-left-color:var(--colorTransparentStroke);}",
		".f1osi826::after{border-bottom-color:var(--colorTransparentStroke);}",
		".f1k6fduh{cursor:pointer;}",
		".f1nfm20t{background-color:var(--colorNeutralBackground1Selected);}",
		".f16eln5f::after{border-top-color:var(--colorNeutralStroke1Selected);}",
		".fa2okxs::after{border-right-color:var(--colorNeutralStroke1Selected);}",
		".fg4zq3l::after{border-left-color:var(--colorNeutralStroke1Selected);}",
		".ff6932p::after{border-bottom-color:var(--colorNeutralStroke1Selected);}",
		".f1dmdbja{background-color:var(--colorNeutralBackground2);}",
		".fjxa0vh{background-color:var(--colorNeutralBackground2Selected);}",
		".f1c21dwh{background-color:var(--colorTransparentBackground);}",
		".f1couhl3{box-shadow:none;}",
		".ft83z1f::after{border-top-color:var(--colorNeutralStroke1);}",
		".f1g4150c::after{border-right-color:var(--colorNeutralStroke1);}",
		".f192dr6e::after{border-left-color:var(--colorNeutralStroke1);}",
		".f1qnawh6::after{border-bottom-color:var(--colorNeutralStroke1);}",
		".f1q9pm1r{background-color:var(--colorTransparentBackgroundSelected);}",
		".f1jj8ep1{border-top-color:var(--colorNeutralStrokeDisabled);}",
		".f15xbau{border-right-color:var(--colorNeutralStrokeDisabled);}",
		".fy0fskl{border-left-color:var(--colorNeutralStrokeDisabled);}",
		".f4ikngz{border-bottom-color:var(--colorNeutralStrokeDisabled);}",
		".f13dj02::after{border-top-color:var(--colorNeutralStrokeDisabled);}",
		".f9wngki::after{border-right-color:var(--colorNeutralStrokeDisabled);}",
		".f17v59j0::after{border-left-color:var(--colorNeutralStrokeDisabled);}",
		".f1vxzwsp::after{border-bottom-color:var(--colorNeutralStrokeDisabled);}",
		".fhovq9v{background-color:var(--colorSubtleBackground);}",
		".fq5gl1p{background-color:var(--colorSubtleBackgroundSelected);}",
		".f1euv43f{position:absolute;}",
		".fqclxi7{top:4px;}",
		".fiv86kb{right:4px;}",
		".f36uhnt{left:4px;}",
		".fom9my7{z-index:var(--zIndexContent, 1);}",
		[".f1a3p1vp{overflow:hidden;}", { p: -1 }],
		".frkrog8{width:1px;}",
		".f1mpe4l3{height:1px;}",
		".fmf1zke{clip:rect(0 0 0 0);}",
		".f1wch0ki{clip-path:inset(50%);}",
		".fz5stix{white-space:nowrap;}",
		".fdrzuqr{cursor:not-allowed;}",
		".f1xqy1su{-webkit-user-select:none;-moz-user-select:none;user-select:none;}",
		".f1s2aq7o{color:var(--colorNeutralForegroundDisabled);}",
		".f1bg9a2p{background-color:var(--colorNeutralBackgroundDisabled);}",
		".fyed02w{box-shadow:var(--shadow2);}",
		".f1wl9k8s::before{content:\"\";}",
		".f1j7ml58::before{position:absolute;}",
		[".f13vvzas::before{inset:0;}", { p: -1 }],
		".f198lalb::before{z-index:calc(var(--zIndexContent, 1) + 1);}"
	],
	m: [
		["@media (forced-colors: active){.f1j6vpng[data-fui-focus-visible]::after{border-top-color:Highlight;}}", { m: "(forced-colors: active)" }],
		["@media (forced-colors: active){.f1ffjurs[data-fui-focus-visible]::after{border-left-color:Highlight;}.f1pniga2[data-fui-focus-visible]::after{border-right-color:Highlight;}}", { m: "(forced-colors: active)" }],
		["@media (forced-colors: active){.f987i1v[data-fui-focus-visible]::after{border-bottom-color:Highlight;}}", { m: "(forced-colors: active)" }],
		["@media (forced-colors: active){.f1ufm4qn[data-fui-focus-within]:focus-within::after{border-top-color:Highlight;}}", { m: "(forced-colors: active)" }],
		["@media (forced-colors: active){.f1qnwcb4[data-fui-focus-within]:focus-within::after{border-right-color:Highlight;}.fgrk5zm[data-fui-focus-within]:focus-within::after{border-left-color:Highlight;}}", { m: "(forced-colors: active)" }],
		["@media (forced-colors: active){.fi52z01[data-fui-focus-within]:focus-within::after{border-bottom-color:Highlight;}}", { m: "(forced-colors: active)" }],
		["@media (forced-colors: active){.f1h3a8gf{forced-color-adjust:none;}}", { m: "(forced-colors: active)" }],
		["@media (forced-colors: active){.f1nz3ub2{background-color:Highlight;}}", { m: "(forced-colors: active)" }],
		["@media (forced-colors: active){.fqc85l4{color:HighlightText;}}", { m: "(forced-colors: active)" }],
		["@media (forced-colors: active){.f1ucc5z8 .fui-CardPreview,.f1ucc5z8 .fui-CardFooter{forced-color-adjust:auto;}}", { m: "(forced-colors: active)" }],
		["@media (forced-colors: active){.fyj59f4::after{border-top-color:Highlight;}}", { m: "(forced-colors: active)" }],
		["@media (forced-colors: active){.f19v95gn::after{border-right-color:Highlight;}.f1n69f6i::after{border-left-color:Highlight;}}", { m: "(forced-colors: active)" }],
		["@media (forced-colors: active){.f16q7dot::after{border-bottom-color:Highlight;}}", { m: "(forced-colors: active)" }],
		["@media (forced-colors: active){.f1quqgnd:hover,.f1quqgnd :active{forced-color-adjust:none;}}", { m: "(forced-colors: active)" }],
		["@media (forced-colors: active){.f193utb4:hover,.f193utb4 :active{background-color:Highlight;}}", { m: "(forced-colors: active)" }],
		["@media (forced-colors: active){.f1io67iv:hover,.f1io67iv :active{color:HighlightText;}}", { m: "(forced-colors: active)" }],
		["@media (forced-colors: active){.f3n01jk:hover .fui-CardPreview,.f3n01jk :active .fui-CardPreview,.f3n01jk:hover .fui-CardFooter,.f3n01jk :active .fui-CardFooter{forced-color-adjust:auto;}}", { m: "(forced-colors: active)" }]
	],
	h: [
		".feu1g3u:hover{color:var(--colorNeutralForeground1Hover);}",
		".f1knas48:hover{background-color:var(--colorNeutralBackground1Hover);}",
		".f1m145df:hover{box-shadow:var(--shadow8);}",
		".fx9teim:hover{color:var(--colorNeutralForeground1Selected);}",
		".f1kz6goq:hover{background-color:var(--colorNeutralBackground1Selected);}",
		".fnwyq0v:hover{color:var(--colorNeutralForeground2Hover);}",
		".f1uvynv3:hover{background-color:var(--colorNeutralBackground2Hover);}",
		".f1luvkty:hover{color:var(--colorNeutralForeground2Selected);}",
		".fehi0vp:hover{background-color:var(--colorNeutralBackground2Selected);}",
		".fjxutwb:hover{background-color:var(--colorTransparentBackgroundHover);}",
		".f1llr77y:hover::after{border-top-color:var(--colorNeutralStroke1Hover);}",
		".fzk0khw:hover::after{border-right-color:var(--colorNeutralStroke1Hover);}",
		".fjj8tog:hover::after{border-left-color:var(--colorNeutralStroke1Hover);}",
		".fb1u8ub:hover::after{border-bottom-color:var(--colorNeutralStroke1Hover);}",
		".fg59vm4:hover{background-color:var(--colorTransparentBackgroundSelected);}",
		".f1ls5moo:hover,.f1ls5moo:active{background-color:var(--colorTransparentBackground);}",
		".f1qiza15:hover,.f1qiza15:active{box-shadow:none;}",
		".f1t94bn6:hover{background-color:var(--colorSubtleBackgroundHover);}",
		".f1uqaxdt:hover{background-color:var(--colorSubtleBackgroundSelected);}",
		".f11og98d:hover,.f11og98d:active{cursor:not-allowed;}",
		".f1rg3h4v:hover,.f1rg3h4v:active{-webkit-user-select:none;-moz-user-select:none;user-select:none;}",
		".fbm2y3b:hover,.fbm2y3b:active{color:var(--colorNeutralForegroundDisabled);}",
		".f4yodeu:hover,.f4yodeu:active{background-color:var(--colorNeutralBackgroundDisabled);}",
		".fcwfbwp:hover,.fcwfbwp:active{box-shadow:var(--shadow2);}",
		".f1repx37:hover,.f1repx37:active{border-top-color:var(--colorNeutralStrokeDisabled);}",
		".f1ybi8ct:hover,.f1ybi8ct:active{border-right-color:var(--colorNeutralStrokeDisabled);}",
		".f1h4eg6q:hover,.f1h4eg6q:active{border-left-color:var(--colorNeutralStrokeDisabled);}",
		".f18mejnb:hover,.f18mejnb:active{border-bottom-color:var(--colorNeutralStrokeDisabled);}",
		".f1nift3m:hover::before,.f1nift3m:active::before{content:\"\";}",
		".f1wu3i8x:hover::before,.f1wu3i8x:active::before{position:absolute;}",
		[".f6v4vfa:hover::before,.f6v4vfa:active::before{inset:0;}", { p: -1 }],
		".folrdqs:hover::before,.folrdqs:active::before{z-index:calc(var(--zIndexContent, 1) + 1);}",
		".f168z5yf:hover::after,.f168z5yf:active::after{border-top-color:var(--colorNeutralStrokeDisabled);}",
		".fpor7gj:hover::after,.fpor7gj:active::after{border-right-color:var(--colorNeutralStrokeDisabled);}",
		".fzextn6:hover::after,.fzextn6:active::after{border-left-color:var(--colorNeutralStrokeDisabled);}",
		".f1yaw79v:hover::after,.f1yaw79v:active::after{border-bottom-color:var(--colorNeutralStrokeDisabled);}"
	],
	a: [
		".fb40n2d:active{background-color:var(--colorNeutralBackground1Pressed);}",
		".f1yhgkbh:active{background-color:var(--colorNeutralBackground2Pressed);}",
		".fophhak:active{background-color:var(--colorTransparentBackgroundPressed);}",
		".f1uohb70:active::after{border-top-color:var(--colorNeutralStroke1Pressed);}",
		".f1jm7v1n:active::after{border-right-color:var(--colorNeutralStroke1Pressed);}",
		".f1bus3rq:active::after{border-left-color:var(--colorNeutralStroke1Pressed);}",
		".f1fbu7rr:active::after{border-bottom-color:var(--colorNeutralStroke1Pressed);}",
		".f1wfn5kd:active{background-color:var(--colorSubtleBackgroundPressed);}"
	]
}), jh = (e) => {
	"use no memo";
	let t = kh(), n = Ah(), r = {
		horizontal: n.orientationHorizontal,
		vertical: n.orientationVertical
	}, i = {
		small: n.sizeSmall,
		medium: n.sizeMedium,
		large: n.sizeLarge
	}, a = {
		filled: n.filled,
		"filled-alternative": n.filledAlternative,
		outline: n.outline,
		subtle: n.subtle
	}, o = {
		filled: n.filledInteractiveSelected,
		"filled-alternative": n.filledAlternativeInteractiveSelected,
		outline: n.outlineInteractiveSelected,
		subtle: n.subtleInteractiveSelected
	}, s = {
		filled: n.filledInteractive,
		"filled-alternative": n.filledAlternativeInteractive,
		outline: n.outlineInteractive,
		subtle: n.subtleInteractive
	}, c = !e.disabled && (e.interactive || e.selectable), l = j.useMemo(() => e.disabled ? "" : e.selectable ? e.selectFocused ? n.selectableFocused : "" : n.focused, [
		e.disabled,
		e.selectFocused,
		e.selectable,
		n.focused,
		n.selectableFocused
	]);
	return e.root.className = k(Oh.root, t, r[e.orientation], i[e.size], a[e.appearance], c && n.interactive, c && s[e.appearance], e.selected && o[e.appearance], l, c && n.highContrastInteractive, e.selected && n.highContrastSelected, e.disabled && n.disabled, e.disabled && e.appearance === "outline" && n.outlineDisabled, e.root.className), e.floatingAction && (e.floatingAction.className = k(Oh.floatingAction, n.select, e.floatingAction.className)), e.checkbox && (e.checkbox.className = k(Oh.checkbox, n.hiddenCheckbox, e.checkbox.className)), e;
};
//#endregion
//#region node_modules/@fluentui/react-card/lib/components/Card/useCardContextValue.js
function Mh({ selectableA11yProps: e }) {
	return { selectableA11yProps: e };
}
//#endregion
//#region node_modules/@fluentui/react-card/lib/components/Card/Card.js
var Nh = /* @__PURE__ */ j.forwardRef((e, t) => {
	let n = xh(e, t), r = Mh(n);
	return jh(n), Vi("useCardStyles_unstable")(n), Sh(n, r);
});
Nh.displayName = "Card";
//#endregion
//#region node_modules/@fluentui/react-card/lib/components/CardHeader/useCardHeader.js
function Ph(e) {
	function t(e) {
		return j.isValidElement(e) && !!e.props.id;
	}
	return j.Children.toArray(e).find(t);
}
function Fh(e, t, n) {
	return e || (t?.props.id ? t.props.id : n);
}
var Ih = (e, t) => {
	let { image: n, header: r, description: i, action: a } = e, { selectableA11yProps: { referenceId: o, setReferenceId: s } } = vh(), c = j.useRef(null), l = j.useRef(!1), u = aa(Ch.header, o), d = Gr(r, {
		renderByDefault: !0,
		defaultProps: {
			ref: c,
			id: l.current ? void 0 : o
		},
		elementType: "div"
	});
	return j.useEffect(() => {
		let e = l.current ? void 0 : c.current?.id, t = Ph(d?.children);
		l.current = !!t, s(Fh(e, t, u));
	}, [
		u,
		r,
		d,
		s
	]), {
		components: {
			root: "div",
			image: "div",
			header: "div",
			description: "div",
			action: "div"
		},
		root: N(Ti("div", {
			ref: t,
			...e
		}), { elementType: "div" }),
		image: Gr(n, { elementType: "div" }),
		header: d,
		description: Gr(i, { elementType: "div" }),
		action: Gr(a, { elementType: "div" })
	};
}, Lh = (e) => /* @__PURE__ */ Oa(e.root, { children: [
	e.image && /* @__PURE__ */ z(e.image, {}),
	e.header && /* @__PURE__ */ z(e.header, {}),
	e.description && /* @__PURE__ */ z(e.description, {}),
	e.action && /* @__PURE__ */ z(e.action, {})
] }), Rh = /* @__PURE__ */ j.forwardRef((e, t) => {
	let n = Ih(e, t);
	return Dh(n), Vi("useCardHeaderStyles_unstable")(n), Lh(n);
});
Rh.displayName = "CardHeader";
//#endregion
//#region node_modules/@fluentui/react-message-bar/lib/components/MessageBar/getIntentIcon.js
function zh(e) {
	switch (e) {
		case "info": return /* @__PURE__ */ j.createElement(J, null);
		case "warning": return /* @__PURE__ */ j.createElement(q, null);
		case "error": return /* @__PURE__ */ j.createElement(Hl, null);
		case "success": return /* @__PURE__ */ j.createElement(Bl, null);
		default: return null;
	}
}
//#endregion
//#region node_modules/@fluentui/react-message-bar/lib/components/MessageBar/useMessageBarReflow.js
function Bh(e = !1) {
	let { targetDocument: t } = F(), n = j.useReducer(() => ({}), {})[1], r = j.useRef(!1), i = j.useRef(null), a = j.useRef(-1), o = j.useCallback((e) => {
		var t;
		let i = e[0], o = (i == null || (t = i.borderBoxSize) == null ? void 0 : t[0]?.inlineSize) ?? i?.target.getBoundingClientRect().width;
		if (o === void 0 || !i) return;
		let { target: s } = i;
		if (!ga(s)) return;
		let c;
		r.current ? a.current < o && (c = !1) : o < s.scrollWidth && (c = !0), a.current = o, c !== void 0 && r.current !== c && (r.current = c, n());
	}, [n]), s = j.useCallback((n) => {
		var r;
		if (!e || !n || !t?.defaultView) return;
		(r = i.current) == null || r.disconnect();
		let a = new t.defaultView.ResizeObserver(o);
		i.current = a, a.observe(n, { box: "border-box" });
	}, [
		t,
		o,
		e
	]);
	return j.useEffect(() => () => {
		var e;
		(e = i.current) == null || e.disconnect();
	}, []), {
		ref: s,
		reflowing: r.current
	};
}
//#endregion
//#region node_modules/@fluentui/react-message-bar/lib/contexts/messageBarTransitionContext.js
var Vh = j.createContext(void 0), Hh = {
	className: "",
	nodeRef: j.createRef()
};
Vh.Provider;
var Uh = () => j.useContext(Vh) ?? Hh, Wh = (e, t) => {
	let { layout: n = "auto", intent: r = "info", politeness: i, shape: a = "rounded" } = e, o = i ?? r === "info" ? "polite" : "assertive", s = n === "auto", { ref: c, reflowing: l } = Bh(s), u = s ? l ? "multiline" : "singleline" : n, { className: d, nodeRef: f } = Uh(), p = Yl(), m = j.useRef(null), h = j.useRef(null), { announce: g } = Gi(), _ = aa();
	return j.useEffect(() => {
		g([h.current?.textContent, m.current?.textContent].filter(Boolean).join(","), {
			polite: o === "polite",
			alert: o === "assertive"
		});
	}, [
		h,
		m,
		g,
		o
	]), {
		components: {
			root: "div",
			icon: "div",
			bottomReflowSpacer: "div"
		},
		root: N(Ti("div", {
			ref: oa(t, c, f, p),
			role: "group",
			"aria-labelledby": _,
			...e
		}), { elementType: "div" }),
		icon: Gr(e.icon, {
			renderByDefault: !0,
			elementType: "div",
			defaultProps: { children: zh(r) }
		}),
		bottomReflowSpacer: Gr(e.bottomReflowSpacer, {
			renderByDefault: u === "multiline",
			elementType: "div"
		}),
		layout: u,
		intent: r,
		transitionClassName: d,
		actionsRef: m,
		bodyRef: h,
		titleId: _,
		shape: a
	};
}, Gh = j.createContext(void 0), Kh = {
	titleId: "",
	layout: "singleline",
	actionsRef: j.createRef(),
	bodyRef: j.createRef()
}, qh = Gh.Provider, Jh = () => j.useContext(Gh) ?? Kh, Yh = (e, t) => /* @__PURE__ */ z(qh, {
	value: t.messageBar,
	children: /* @__PURE__ */ Oa(e.root, { children: [
		e.icon && /* @__PURE__ */ z(e.icon, {}),
		e.root.children,
		e.bottomReflowSpacer && /* @__PURE__ */ z(e.bottomReflowSpacer, {})
	] })
}), Xh = {
	root: "fui-MessageBar",
	icon: "fui-MessageBar__icon",
	bottomReflowSpacer: "fui-MessageBar__bottomReflowSpacer"
}, Zh = /* @__PURE__ */ Rr("r2oyxsj", "r1wuyrhw", [".r2oyxsj{white-space:nowrap;display:grid;grid-template-columns:auto 1fr auto auto;grid-template-rows:1fr;grid-template-areas:\"icon body secondaryActions actions\";padding-left:var(--spacingHorizontalM);border:var(--strokeWidthThin) solid var(--colorNeutralStroke1);border-radius:var(--borderRadiusMedium);align-items:center;min-height:36px;box-sizing:border-box;background-color:var(--colorNeutralBackground3);}", ".r1wuyrhw{white-space:nowrap;display:grid;grid-template-columns:auto 1fr auto auto;grid-template-rows:1fr;grid-template-areas:\"icon body secondaryActions actions\";padding-right:var(--spacingHorizontalM);border:var(--strokeWidthThin) solid var(--colorNeutralStroke1);border-radius:var(--borderRadiusMedium);align-items:center;min-height:36px;box-sizing:border-box;background-color:var(--colorNeutralBackground3);}"]), Qh = /* @__PURE__ */ Rr("r1df1z33", "rivnfjc", [".r1df1z33{grid-area:icon;font-size:var(--fontSizeBase500);margin-right:var(--spacingHorizontalS);color:var(--colorNeutralForeground3);display:flex;align-items:center;}", ".rivnfjc{grid-area:icon;font-size:var(--fontSizeBase500);margin-left:var(--spacingHorizontalS);color:var(--colorNeutralForeground3);display:flex;align-items:center;}"]), $h = /* @__PURE__ */ Rr("r1vx593n", null, [".r1vx593n{margin-bottom:var(--spacingVerticalS);grid-area:secondaryActions;}"]), eg = /* @__PURE__ */ M({
	rootMultiline: {
		Huce71: "f6juhto",
		Bt984gj: "f1s2louj",
		z8tnut: "f1ngh7ph",
		Budl1dq: "f17g0uqy",
		zoa1oz: "f1w7oly7"
	},
	secondaryActionsMultiline: {
		Brf1p80: "f1e8xxv9",
		B6of3ja: "f1gaxbfw",
		jrapky: "fqcjy3b",
		t21cq0: ["fibjyge", "f9yszdx"]
	},
	square: {
		Beyfa6y: 0,
		Bbmb7ep: 0,
		Btl43ni: 0,
		B7oj6ja: 0,
		Dimara: "fokr779"
	}
}, { d: [
	".f6juhto{white-space:normal;}",
	".f1s2louj{align-items:start;}",
	".f1ngh7ph{padding-top:var(--spacingVerticalMNudge);}",
	".f17g0uqy{grid-template-columns:auto 1fr auto;}",
	".f1w7oly7{grid-template-areas:\"icon body actions\" \"secondaryActions secondaryActions secondaryActions\";}",
	".f1e8xxv9{justify-content:end;}",
	".f1gaxbfw{margin-top:var(--spacingVerticalMNudge);}",
	".fqcjy3b{margin-bottom:var(--spacingVerticalS);}",
	".fibjyge{margin-right:0px;}",
	".f9yszdx{margin-left:0px;}",
	[".fokr779{border-radius:0;}", { p: -1 }]
] }), tg = /* @__PURE__ */ M({
	info: {},
	error: { sj55zd: "f1ca9wz" },
	warning: { sj55zd: "f14a4cve" },
	success: { sj55zd: "f36rra6" }
}, { d: [
	".f1ca9wz{color:var(--colorStatusDangerForeground1);}",
	".f14a4cve{color:var(--colorStatusWarningForeground3);}",
	".f36rra6{color:var(--colorStatusSuccessForeground1);}"
] }), ng = /* @__PURE__ */ M({
	info: {},
	error: {
		De3pzq: "f1eon7jj",
		g2u3we: "f1f8dvr7",
		h3c5rm: ["f1g1ijmo", "f1nxacbt"],
		B9xav0g: "fo25q1j",
		zhjwy3: ["f1nxacbt", "f1g1ijmo"]
	},
	warning: {
		De3pzq: "f13ftzij",
		g2u3we: "frd1ypx",
		h3c5rm: ["f1gyjrma", "f18qd5xz"],
		B9xav0g: "fqyqtrt",
		zhjwy3: ["f18qd5xz", "f1gyjrma"]
	},
	success: {
		De3pzq: "f64thcm",
		g2u3we: "f1b4u7v",
		h3c5rm: ["f1nyd2b1", "f70v3om"],
		B9xav0g: "fk173vo",
		zhjwy3: ["f70v3om", "f1nyd2b1"]
	}
}, { d: [
	".f1eon7jj{background-color:var(--colorStatusDangerBackground1);}",
	".f1f8dvr7{border-top-color:var(--colorStatusDangerBorder1);}",
	".f1g1ijmo{border-right-color:var(--colorStatusDangerBorder1);}",
	".f1nxacbt{border-left-color:var(--colorStatusDangerBorder1);}",
	".fo25q1j{border-bottom-color:var(--colorStatusDangerBorder1);}",
	".f13ftzij{background-color:var(--colorStatusWarningBackground1);}",
	".frd1ypx{border-top-color:var(--colorStatusWarningBorder1);}",
	".f1gyjrma{border-right-color:var(--colorStatusWarningBorder1);}",
	".f18qd5xz{border-left-color:var(--colorStatusWarningBorder1);}",
	".fqyqtrt{border-bottom-color:var(--colorStatusWarningBorder1);}",
	".f64thcm{background-color:var(--colorStatusSuccessBackground1);}",
	".f1b4u7v{border-top-color:var(--colorStatusSuccessBorder1);}",
	".f1nyd2b1{border-right-color:var(--colorStatusSuccessBorder1);}",
	".f70v3om{border-left-color:var(--colorStatusSuccessBorder1);}",
	".fk173vo{border-bottom-color:var(--colorStatusSuccessBorder1);}"
] }), rg = (e) => {
	"use no memo";
	let t = Zh(), n = Qh(), r = tg(), i = ng(), a = $h(), o = eg();
	return e.root.className = k(Xh.root, t, e.layout === "multiline" && o.rootMultiline, e.shape === "square" && o.square, i[e.intent], e.root.className), e.icon && (e.icon.className = k(Xh.icon, n, r[e.intent], e.icon.className)), e.bottomReflowSpacer && (e.bottomReflowSpacer.className = k(Xh.bottomReflowSpacer, a)), e;
};
//#endregion
//#region node_modules/@fluentui/react-message-bar/lib/components/MessageBar/useMessageBarContextValues.js
function ig(e) {
	let { layout: t, actionsRef: n, bodyRef: r, titleId: i } = e;
	return { messageBar: j.useMemo(() => ({
		layout: t,
		actionsRef: n,
		bodyRef: r,
		titleId: i
	}), [
		t,
		n,
		r,
		i
	]) };
}
//#endregion
//#region node_modules/@fluentui/react-message-bar/lib/components/MessageBar/MessageBar.js
var ag = /* @__PURE__ */ j.forwardRef((e, t) => {
	let n = Wh(e, t);
	return rg(n), Vi("useMessageBarStyles_unstable")(n), Yh(n, ig(n));
});
ag.displayName = "MessageBar";
//#endregion
//#region node_modules/@fluentui/react-message-bar/lib/components/MessageBarBody/useMessageBarBody.js
var og = (e, t) => {
	let { bodyRef: n } = Jh();
	return {
		components: { root: "div" },
		root: N(Ti("div", {
			ref: oa(t, n),
			...e
		}), { elementType: "div" })
	};
}, sg = (e, t) => /* @__PURE__ */ z(Lm, {
	value: t.link,
	children: /* @__PURE__ */ z(e.root, {})
}), cg = { root: "fui-MessageBarBody" }, lg = /* @__PURE__ */ Rr("rtatq2b", "re2rary", [".rtatq2b{font-family:var(--fontFamilyBase);font-size:var(--fontSizeBase300);font-weight:var(--fontWeightRegular);line-height:var(--lineHeightBase300);grid-area:body;padding-right:var(--spacingHorizontalM);}", ".re2rary{font-family:var(--fontFamilyBase);font-size:var(--fontSizeBase300);font-weight:var(--fontWeightRegular);line-height:var(--lineHeightBase300);grid-area:body;padding-left:var(--spacingHorizontalM);}"]), ug = (e) => {
	"use no memo";
	let t = lg();
	return e.root.className = k(cg.root, t, e.root.className), e;
};
//#endregion
//#region node_modules/@fluentui/react-message-bar/lib/components/MessageBarBody/useMessageBarBodyContextValues.js
function dg(e) {
	return { link: j.useMemo(() => ({ inline: !0 }), []) };
}
//#endregion
//#region node_modules/@fluentui/react-message-bar/lib/components/MessageBarBody/MessageBarBody.js
var fg = /* @__PURE__ */ j.forwardRef((e, t) => {
	let n = og(e, t), r = dg(n);
	return ug(n), Vi("useMessageBarBodyStyles_unstable")(n), sg(n, r);
});
fg.displayName = "MessageBarBody";
//#endregion
//#region node_modules/@pnp/core/util.js
var pg = g();
function mg(e, t, n) {
	let r = new Date(e.toString());
	switch (t.toLowerCase()) {
		case "year":
			r.setFullYear(r.getFullYear() + n);
			break;
		case "quarter":
			r.setMonth(r.getMonth() + 3 * n);
			break;
		case "month":
			r.setMonth(r.getMonth() + n);
			break;
		case "week":
			r.setDate(r.getDate() + 7 * n);
			break;
		case "day":
			r.setDate(r.getDate() + n);
			break;
		case "hour":
			r.setTime(r.getTime() + n * 36e5);
			break;
		case "minute":
			r.setTime(r.getTime() + n * 6e4);
			break;
		case "second":
			r.setTime(r.getTime() + n * 1e3);
			break;
		default:
			r = void 0;
			break;
	}
	return r;
}
function hg(...e) {
	return e.filter((e) => !bg(e)).map((e) => e.replace(/^[\\|/]/, "").replace(/[\\|/]$/, "")).join("/").replace(/\\/g, "/");
}
function gg() {
	let e = Date.now();
	return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function(t) {
		let n = (e + Math.random() * 16) % 16 | 0;
		return e = Math.floor(e / 16), (t === "x" ? n : n & 3 | 8).toString(16);
	});
}
function _g(e) {
	return typeof e == "function";
}
function vg(e) {
	return Array.isArray(e);
}
function yg(e) {
	return /^https?:\/\/|^\/\//i.test(e);
}
function bg(e) {
	return e == null || e.length < 1;
}
function xg(e) {
	return e != null;
}
function Sg(e) {
	return JSON.stringify(e);
}
function Cg(e, t) {
	return Object.hasOwnProperty.call(e, t);
}
function wg(e) {
	return new Promise((t) => {
		setTimeout(t, e);
	});
}
//#endregion
//#region node_modules/@pnp/core/storage.js
var Tg;
function Eg() {
	return Tg === void 0 && (Tg = new Og()), Tg;
}
var Dg = class {
	constructor(e) {
		this.store = e, this.enabled = this.test();
	}
	get(e) {
		if (!this.enabled) return null;
		let t = this.store.getItem(e);
		if (!xg(t)) return null;
		let n = JSON.parse(t);
		return new Date(n.expiration) <= /* @__PURE__ */ new Date() ? (this.delete(e), null) : n.value;
	}
	put(e, t, n) {
		this.enabled && this.store.setItem(e, this.createPersistable(t, n));
	}
	delete(e) {
		this.enabled && this.store.removeItem(e);
	}
	async getOrPut(e, t, n) {
		if (!this.enabled) return t();
		let r = this.get(e);
		return r === null && (r = await t(), this.put(e, r, n)), r;
	}
	async deleteExpired() {
		if (this.enabled) for (let e = 0; e < this.store.length; e++) {
			let t = this.store.key(e);
			t !== null && /["|']?pnp["|']? ?: ?1/i.test(this.store.getItem(t)) && await this.get(t);
		}
	}
	test() {
		try {
			return this.store.setItem("t", "t"), this.store.removeItem("t"), !0;
		} catch {
			return !1;
		}
	}
	createPersistable(e, t) {
		return t === void 0 && (t = mg(/* @__PURE__ */ new Date(), "minute", 5)), Sg({
			pnp: 1,
			expiration: t,
			value: e
		});
	}
}, Og = class {
	constructor(e = /* @__PURE__ */ new Map()) {
		this._store = e;
	}
	get length() {
		return this._store.size;
	}
	clear() {
		this._store.clear();
	}
	getItem(e) {
		return this._store.get(e);
	}
	key(e) {
		return Array.from(this._store)[e][0];
	}
	removeItem(e) {
		this._store.delete(e);
	}
	setItem(e, t) {
		this._store.set(e, t);
	}
}, kg = class {
	constructor(e = null, t = null) {
		this._local = e, this._session = t;
	}
	get local() {
		return this._local === null && (this._local = new Dg(typeof localStorage > "u" ? Eg() : localStorage)), this._local;
	}
	get session() {
		return this._session === null && (this._session = new Dg(typeof sessionStorage > "u" ? Eg() : sessionStorage)), this._session;
	}
};
//#endregion
//#region node_modules/@pnp/core/moments.js
function Ag() {
	return function(e, ...t) {
		let n = [...e];
		for (let e = 0; e < n.length; e++) Reflect.apply(n[e], this, t);
	};
}
function jg() {
	return function(e, ...t) {
		return [...e].reduce((e, t) => Reflect.apply(t, this, e), t);
	};
}
function Mg() {
	return async function(e, ...t) {
		return [...e].reduce((e, t) => e.then((e) => Reflect.apply(t, this, e)), Promise.resolve(t));
	};
}
function Ng() {
	return async function(e, ...t) {
		if (!vg(e) || e.length < 1) return;
		let n = e[0];
		return Reflect.apply(n, this, t);
	};
}
function Pg() {
	return function(e, ...t) {
		let n = [...e];
		for (let e = 0; e < n.length; e++) Reflect.apply(n[e], this, t);
		return this;
	};
}
//#endregion
//#region node_modules/@pnp/core/timeline.js
var Fg = Symbol.for("ObserverLifecycleFlags"), Ig = (e) => ((t) => !((t[Fg] || 0) & e)), Lg = class {
	constructor(e, t = {}) {
		this.moments = e, this.observers = t, this._onProxy = null, this._emitProxy = null, this._inheritingObservers = !0;
	}
	using(...e) {
		for (let t = 0; t < e.length; t++) e[t](this);
		return this;
	}
	get on() {
		return this._onProxy === null && (this._onProxy = new Proxy(this, { get: (e, t) => Object.assign((n) => (e.cloneObserversOnChange(), Rg(e.observers, t, n, 1), e), {
			toArray: () => Reflect.has(e.observers, t) ? [...Reflect.get(e.observers, t)] : [],
			replace: (n) => (e.cloneObserversOnChange(), Rg(e.observers, t, n, 3), e),
			prepend: (n) => (e.cloneObserversOnChange(), Rg(e.observers, t, n, 2), e),
			clear: () => Reflect.has(e.observers, t) ? (e.cloneObserversOnChange(), e.observers[t].length = 0, !0) : !1
		}) })), this._onProxy;
	}
	log(e, t = 0) {
		this.emit.log(e, t);
	}
	error(e) {
		xg(e) && this.emit.error(e);
	}
	get emit() {
		return this._emitProxy === null && (this._emitProxy = new Proxy(this, { get: (e, t) => (...n) => {
			let r = Reflect.has(e.observers, t) ? Reflect.get(e.observers, t) : [];
			if ((!vg(r) || r.length < 1) && t === "error") throw Error(`Unhandled Exception: ${n[0]}`);
			try {
				let i = Reflect.has(e.moments, t) ? Reflect.get(e.moments, t) : t === "init" || t === "dispose" ? Pg() : Ag();
				return Reflect.apply(i, e, [r, ...n]);
			} catch (e) {
				if (t !== "error") this.error(e);
				else throw e;
			} finally {
				r && r.length > 0 && Reflect.set(e.observers, t, r.filter(Ig(2)));
			}
		} })), this._emitProxy;
	}
	start(e) {
		this.emit.init();
		let t = this.execute(e);
		return t.finally(() => {
			try {
				this.emit.dispose();
			} catch (e) {
				let t = Object.assign(Error("Error in dispose."), { innerException: e });
				this.error(t);
			}
		}).catch(() => void 0), t;
	}
	cloneObserversOnChange() {
		this._inheritingObservers && (this._inheritingObservers = !1, this.observers = zg(this.observers));
	}
};
function Rg(e, t, n, r) {
	if (!_g(n)) throw Error("Observers must be functions.");
	if (!Reflect.has(e, t)) e[t] = [n];
	else switch (r) {
		case 1:
			e[t].push(n);
			break;
		case 2:
			e[t].unshift(n);
			break;
		case 3:
			e[t].length = 0, e[t].push(n);
			break;
	}
	return e[t];
}
function zg(e) {
	return Reflect.ownKeys(e).reduce((t, n) => (t[n] = [...e[n].filter(Ig(1))], t), {});
}
//#endregion
//#region node_modules/@pnp/core/behaviors/copy-from.js
function Bg(e, t = "append", n) {
	return (r) => Reflect.apply(Vg, r, [
		e,
		t,
		n
	]);
}
function Vg(e, t, n) {
	if (!xg(e) || !xg(e.observers)) return this;
	_g(n) || (n = () => !0);
	let r = zg(e.observers), i = Object.keys(r).filter(n);
	for (let e = 0; e < i.length; e++) {
		let n = i[e], a = this.on[n];
		t === "replace" && a.clear(), r[n].forEach((e) => a(e));
	}
	return this;
}
//#endregion
//#region node_modules/tslib/tslib.es6.mjs
function Hg(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}
//#endregion
//#region node_modules/@pnp/queryable/queryable.js
var Ug = {
	construct: Pg(),
	pre: Mg(),
	auth: Mg(),
	send: Ng(),
	parse: Mg(),
	post: Mg(),
	data: Ag()
}, Wg = class extends Lg {
	constructor(e, t) {
		super(Ug), this.InternalResolve = Symbol.for("Queryable_Resolve"), this.InternalReject = Symbol.for("Queryable_Reject"), this.InternalPromise = Symbol.for("Queryable_Promise"), this._query = new URLSearchParams(), this.moments[this.InternalPromise] = jg();
		let n;
		if (typeof e == "string") this._url = hg(e, t);
		else if (vg(e)) {
			if (e.length !== 2) throw Error("When using the tuple param exactly two arguments are expected.");
			if (typeof e[1] != "string") throw Error("Expected second tuple param to be a string.");
			n = e[0], this._url = hg(e[1], t);
		} else n = e, this._url = hg(n._url, t);
		n !== void 0 && (this.observers = n.observers, this._inheritingObservers = !0);
	}
	concat(e) {
		return this._url += e, this;
	}
	toRequestUrl() {
		let e = this.toUrl(), t = this.query.toString();
		return bg(t) || (e += `${e.indexOf("?") > -1 ? "&" : "?"}${t}`), e;
	}
	get query() {
		return this._query;
	}
	toUrl() {
		return this._url;
	}
	execute(e) {
		if (Reflect.ownKeys(this.observers).length < 1) throw Error("No observers registered for this request. (https://pnp.github.io/pnpjs/queryable/queryable#no-observers-registered-for-this-request)");
		return setTimeout(async () => {
			let t = gg(), n, r = (e, n) => {
				this.log(`[${t}] ${e}`, n);
			};
			try {
				r("Beginning request", 0);
				let i = {
					...e,
					headers: {
						...e.headers,
						"X-PnPjs-RequestId": t
					}
				}, [a, o, s] = await this.emit.pre(this.toRequestUrl(), i, void 0);
				if (r(`Url: ${a}`, 1), s !== void 0) {
					r("Result returned from pre, Emitting data"), this.emit.data(s), r("Emitted data");
					return;
				}
				r("Emitting auth"), [n, o] = await this.emit.auth(new URL(a), o), r("Emitted auth"), o = {
					...o,
					...e,
					headers: {
						...o.headers,
						...e.headers
					}
				}, r("Emitting send");
				let c = await this.emit.send(n, o);
				r("Emitted send"), r("Emitting parse"), [n, c, s] = await this.emit.parse(n, c, s), r("Emitted parse"), r("Emitting post"), [n, s] = await this.emit.post(n, s), r("Emitted post"), r("Emitting data"), this.emit.data(s), r("Emitted data");
			} catch (e) {
				r(`Emitting error: "${e.message || e}"`, 3), this.error(e), r("Emitted error", 3);
			} finally {
				r("Finished request", 0);
			}
		}, 0), this.emit[this.InternalPromise](new Promise((e, t) => {
			this.on[this.InternalResolve].replace(e), this.on[this.InternalReject].replace(t);
		}))[0];
	}
};
Wg = Hg([Xg()], Wg);
function Gg(e, t = { headers: {} }) {
	return {
		method: e,
		...t,
		headers: { ...t.headers }
	};
}
function Kg(e) {
	return this.start(Gg("GET", e));
}
function qg(e) {
	return this.start(Gg("POST", e));
}
function Jg(e, t, n) {
	return Reflect.apply(t, e, [n]);
}
function Yg(e) {
	return (t, n) => {
		let r = new e(t, n);
		return r.emit.construct(t, n), r;
	};
}
function Xg(e) {
	return (t) => new Proxy(t, { construct(t, n, r) {
		let i = Object.assign(function(t) {
			return _g(e) || (e = function(e) {
				return Jg(this, Kg, e);
			}), Reflect.apply(e, i, [t]);
		}, Reflect.construct(t, n, r));
		return Reflect.setPrototypeOf(i, r.prototype), i;
	} });
}
//#endregion
//#region node_modules/@pnp/queryable/behaviors/inject-headers.js
function Zg(e, t = !1) {
	return (n) => {
		let r = async function(t, n, r) {
			return n.headers = {
				...n.headers,
				...e
			}, [
				t,
				n,
				r
			];
		};
		return t ? n.on.pre.prepend(r) : n.on.pre(r), n;
	};
}
//#endregion
//#region node_modules/@pnp/queryable/behaviors/parsers.js
function Qg() {
	return r_(async (e) => {
		if (e.headers.has("Content-Length") && parseFloat(e.headers.get("Content-Length")) === 0 || e.status === 204) return {};
		let t = await e.text();
		return n_(t.replace(/\s/gi, "").length > 0 ? JSON.parse(t) : {});
	});
}
function $g() {
	return r_((e) => e.text());
}
function e_() {
	return r_((e) => e.json());
}
async function t_(e, t, n) {
	if (!t.ok) throw await i_.init(t);
	return [
		e,
		t,
		n
	];
}
function n_(e) {
	let t = e;
	return Cg(e, "d") ? t = Cg(e.d, "results") ? e.d.results : e.d : Cg(e, "value") && (t = e.value), t;
}
function r_(e) {
	return (t) => (t.on.parse.replace(t_), t.on.parse(async (t, n, r) => (n.ok && r === void 0 && (r = await e(n)), [
		t,
		n,
		r
	])), t);
}
var i_ = class e extends Error {
	constructor(e, t, n = t.status, r = t.statusText) {
		super(e), this.response = t, this.status = n, this.statusText = r, this.isHttpRequestError = !0;
	}
	static async init(t) {
		let n = await t.clone().text();
		return new e(`Error making HttpClient request in queryable [${t.status}] ${t.statusText} ::> ${n}`, t);
	}
};
//#endregion
//#region node_modules/@pnp/queryable/behaviors/browser-fetch.js
function a_(e) {
	let { interval: t, replace: n, retries: r } = {
		replace: !0,
		interval: 200,
		retries: 3,
		...e
	};
	return (e) => (n && e.on.send.clear(), e.on.send(function(e, n) {
		let i, a = t, o = 0, s, c = async () => {
			if (o >= r) throw s || new i_(`Retry count exceeded (${r}) for this request. ${i.status}: ${i.statusText};`, i);
			if (o++, i === void 0 || i?.status === 429 || i?.status === 503 || i?.status === 504) {
				i !== void 0 && (i.headers.has("Retry-After") ? a = parseInt(i.headers.get("Retry-After"), 10) * 1e3 : a *= 2, this.log(`Attempt #${o} to retry request which failed with ${i.status}: ${i.statusText}`, 0), await wg(a));
				try {
					let t = e.toString();
					return this.log(`Fetch: ${n.method} ${t}`, 0), i = await fetch(t, n), i.ok ? i : c();
				} catch (e) {
					if (/AbortError/.test(e.name)) throw e;
					return s = e, c();
				}
			} else return i;
		};
		return c();
	}), e);
}
new kg();
//#endregion
//#region node_modules/@pnp/queryable/behaviors/resolvers.js
function o_() {
	return (e) => (e.on.data(function(e) {
		this.emit[this.InternalResolve](e);
	}), e);
}
function s_() {
	return (e) => (e.on.error(function(e) {
		this.emit[this.InternalReject](e);
	}), e);
}
//#endregion
//#region node_modules/@pnp/queryable/index.js
function c_(e, t, n, r) {
	Reflect.defineProperty(e.prototype, t, {
		configurable: !0,
		enumerable: !0,
		get: function() {
			return n(this, r || t);
		}
	});
}
function l_(e, t) {
	return Object.assign({ body: Sg(e) }, t);
}
function u_(e, t) {
	return Object.assign({}, t, { headers: {
		...t?.headers,
		...e
	} });
}
//#endregion
//#region node_modules/@pnp/sp/spqueryable.js
var d_ = (e) => Yg(e), f_ = class extends Wg {
	constructor(e, t) {
		if (typeof e == "string") {
			let n = "", r = "";
			if (yg(e) || e.lastIndexOf("/") < 0) r = e, n = hg(e, t);
			else if (e.lastIndexOf("/") > e.lastIndexOf("(")) {
				let i = e.lastIndexOf("/");
				r = e.slice(0, i), t = hg(e.slice(i), t), n = hg(r, t);
			} else {
				let i = e.lastIndexOf("(");
				r = e.slice(0, i), n = hg(e, t);
			}
			super(n), this.parentUrl = r;
		} else {
			super(e, t);
			let n = vg(e) ? e[0] : e;
			this.parentUrl = vg(e) ? e[1] : n.toUrl();
		}
	}
	toRequestUrl() {
		let e = new URLSearchParams(this.query), t = this.toUrl().replace(/'!(@.+?)::((?:[^']|'')+)'/gi, (t, n, r) => (this.log(`Rewriting aliased parameter from match ${t} to label: ${n} value: ${r}`, 0), e.set(n, `'${r}'`), n)), n = e.toString();
		return bg(n) || (t += `${t.indexOf("?") > -1 ? "&" : "?"}${n}`), t;
	}
	select(...e) {
		return e.length > 0 && this.query.set("$select", e.join(",")), this;
	}
	expand(...e) {
		return e.length > 0 && this.query.set("$expand", e.join(",")), this;
	}
	getParent(e, t, n = this.parentUrl) {
		return e([this, n], t);
	}
}, p_ = d_(f_), m_ = class extends f_ {
	filter(e) {
		return typeof e == "object" ? (this.query.set("$filter", e.toString()), this) : typeof e == "function" ? (this.query.set("$filter", e(T_.Where()).toString()), this) : (this.query.set("$filter", e.toString()), this);
	}
	orderBy(e, t = !0) {
		let n = "$orderby", r = this.query.has(n) ? this.query.get(n).split(",") : [];
		return r.push(`${e} ${t ? "asc" : "desc"}`), this.query.set(n, r.join(",")), this;
	}
	skip(e) {
		return this.query.set("$skip", e.toString()), this;
	}
	top(e) {
		return this.query.set("$top", e.toString()), this;
	}
}, h_ = d_(m_), g_ = class extends f_ {}, __ = d_(g_);
function v_() {
	return function() {
		return x_(this);
	};
}
function y_() {
	return function(e = "*") {
		return S_(this, {}, e);
	};
}
var $ = (e, t) => Jg(e, qg, t), b_ = (e, t) => (t ||= {}, t.headers = {
	...t.headers,
	"X-HTTP-Method": "MERGE"
}, $(e, t)), x_ = (e, t) => (t ||= {}, t.headers = {
	...t.headers || {},
	"X-HTTP-Method": "DELETE"
}, $(e, t)), S_ = (e, t, n = "*") => (t ||= {}, t.headers = {
	...t.headers || {},
	"IF-Match": n
}, x_(e, t)), C_;
(function(e) {
	e.Equals = "eq", e.NotEquals = "ne", e.GreaterThan = "gt", e.GreaterThanOrEqualTo = "ge", e.LessThan = "lt", e.LessThanOrEqualTo = "le", e.StartsWith = "startswith", e.SubstringOf = "substringof";
})(C_ ||= {});
var w_;
(function(e) {
	e.And = "and", e.AndWithSpace = " and ", e.Or = "or", e.OrWithSpace = " or ";
})(w_ ||= {});
var T_ = class {
	static Where() {
		return new A_([]);
	}
}, E_ = class {
	constructor(e) {
		this.query = [], this.query = e;
	}
}, D_ = class extends E_ {
	constructor(e) {
		super(e);
	}
	text(e) {
		return new P_([...this.query, e]);
	}
	choice(e) {
		return new P_([...this.query, e]);
	}
	multiChoice(e) {
		return new P_([...this.query, e]);
	}
	number(e) {
		return new L_([...this.query, e]);
	}
	date(e) {
		return new R_([...this.query, e]);
	}
	boolean(e) {
		return new F_([...this.query, e]);
	}
	lookup(e) {
		return new j_([...this.query], e);
	}
	lookupId(e) {
		let t = e.endsWith("Id") ? e : `${e}Id`;
		return new L_([...this.query, t]);
	}
}, O_ = class extends D_ {
	or(...e) {
		return new z_([...this.query, `(${e.map((e) => e.toString()).join(w_.OrWithSpace)})`]);
	}
}, k_ = class extends D_ {
	and(...e) {
		return new z_([...this.query, `(${e.map((e) => e.toString()).join(w_.AndWithSpace)})`]);
	}
}, A_ = class extends D_ {
	or(...e) {
		return e == null || e.length === 0 ? new D_([...this.query, w_.Or]) : new z_([...this.query, `(${e.map((e) => e.toString()).join(w_.OrWithSpace)})`]);
	}
	and(...e) {
		return e == null || e.length === 0 ? new D_([...this.query, w_.And]) : new z_([...this.query, `(${e.map((e) => e.toString()).join(w_.AndWithSpace)})`]);
	}
}, j_ = class extends E_ {
	constructor(e, t) {
		super(e), this.LookupField = t;
	}
	Id(e) {
		return new z_([
			...this.query,
			`${this.LookupField}/Id`,
			C_.Equals,
			e.toString()
		]);
	}
	text(e) {
		return new P_([...this.query, `${this.LookupField}/${e}`]);
	}
	number(e) {
		return new L_([...this.query, `${this.LookupField}/${e}`]);
	}
}, M_ = class extends E_ {
	constructor(e) {
		super(e), this.LastIndex = e.length - 1, this.InternalName = e[this.LastIndex];
	}
	toODataValue(e) {
		return `'${e}'`;
	}
	isNull() {
		return new z_([
			...this.query,
			C_.Equals,
			"null"
		]);
	}
	isNotNull() {
		return new z_([
			...this.query,
			C_.NotEquals,
			"null"
		]);
	}
}, N_ = class extends M_ {
	equals(e) {
		return new z_([
			...this.query,
			C_.Equals,
			this.toODataValue(e)
		]);
	}
	notEquals(e) {
		return new z_([
			...this.query,
			C_.NotEquals,
			this.toODataValue(e)
		]);
	}
	in(...e) {
		return T_.Where().or(...e.map((e) => this.equals(e)));
	}
	notIn(...e) {
		return T_.Where().and(...e.map((e) => this.notEquals(e)));
	}
}, P_ = class extends N_ {
	startsWith(e) {
		let t = `${C_.StartsWith}(${this.InternalName}, ${this.toODataValue(e)})`;
		return this.query[this.LastIndex] = t, new z_([...this.query]);
	}
	contains(e) {
		let t = `${C_.SubstringOf}(${this.toODataValue(e)}, ${this.InternalName})`;
		return this.query[this.LastIndex] = t, new z_([...this.query]);
	}
}, F_ = class extends M_ {
	toODataValue(e) {
		return `${e == null ? "null" : e ? 1 : 0}`;
	}
	isTrue() {
		return new z_([
			...this.query,
			C_.Equals,
			this.toODataValue(!0)
		]);
	}
	isFalse() {
		return new z_([
			...this.query,
			C_.Equals,
			this.toODataValue(!1)
		]);
	}
	isFalseOrNull() {
		let e = `(${[
			this.InternalName,
			C_.Equals,
			this.toODataValue(null),
			w_.Or,
			this.InternalName,
			C_.Equals,
			this.toODataValue(!1)
		].join(" ")})`;
		return this.query[this.LastIndex] = e, new z_([...this.query]);
	}
}, I_ = class extends N_ {
	greaterThan(e) {
		return new z_([
			...this.query,
			C_.GreaterThan,
			this.toODataValue(e)
		]);
	}
	greaterThanOrEquals(e) {
		return new z_([
			...this.query,
			C_.GreaterThanOrEqualTo,
			this.toODataValue(e)
		]);
	}
	lessThan(e) {
		return new z_([
			...this.query,
			C_.LessThan,
			this.toODataValue(e)
		]);
	}
	lessThanOrEquals(e) {
		return new z_([
			...this.query,
			C_.LessThanOrEqualTo,
			this.toODataValue(e)
		]);
	}
}, L_ = class extends I_ {
	toODataValue(e) {
		return `${e}`;
	}
}, R_ = class extends I_ {
	toODataValue(e) {
		return `'${e.toISOString()}'`;
	}
	isBetween(e, t) {
		let n = `(${[
			this.InternalName,
			C_.GreaterThan,
			this.toODataValue(e),
			w_.And,
			this.InternalName,
			C_.LessThan,
			this.toODataValue(t)
		].join(" ")})`;
		return this.query[this.LastIndex] = n, new z_([...this.query]);
	}
	isToday() {
		let e = /* @__PURE__ */ new Date();
		e.setHours(0, 0, 0, 0);
		let t = /* @__PURE__ */ new Date();
		return t.setHours(23, 59, 59, 999), this.isBetween(e, t);
	}
}, z_ = class e extends E_ {
	and(...t) {
		return t == null || t.length === 0 ? new O_([...this.query, w_.And]) : new e([
			...this.query,
			w_.And,
			`(${t.map((e) => e.toString()).join(w_.AndWithSpace)})`
		]);
	}
	or(...t) {
		return t == null || t.length === 0 ? new k_([...this.query, w_.Or]) : new e([
			...this.query,
			w_.Or,
			`(${t.map((e) => e.toString()).join(w_.OrWithSpace)})`
		]);
	}
	toString() {
		return this.query.join(" ");
	}
};
//#endregion
//#region node_modules/@pnp/sp/decorators.js
function B_(e) {
	return function(t) {
		return class extends t {
			constructor(...t) {
				super(t[0], t.length > 1 && t[1] !== void 0 ? t[1] : e);
			}
		};
	};
}
//#endregion
//#region node_modules/@pnp/sp/fi.js
var V_ = class {
	constructor(e = "") {
		this._root = p_(e);
	}
	using(...e) {
		return this._root.using(...e), this;
	}
	create(e, t) {
		return e(this._root, t);
	}
};
function H_(e = "") {
	return typeof e == "object" && !Reflect.has(e, "length") && (e = e._root), new V_(e);
}
//#endregion
//#region node_modules/@pnp/sp/types.js
var U_;
(function(e) {
	e[e.None = 0] = "None", e[e.User = 1] = "User", e[e.DistributionList = 2] = "DistributionList", e[e.SecurityGroup = 4] = "SecurityGroup", e[e.SharePointGroup = 8] = "SharePointGroup", e[e.All = 15] = "All";
})(U_ ||= {});
var W_;
(function(e) {
	e[e.None = 0] = "None", e[e.UserInfoList = 1] = "UserInfoList", e[e.Windows = 2] = "Windows", e[e.MembershipProvider = 4] = "MembershipProvider", e[e.RoleProvider = 8] = "RoleProvider", e[e.All = 15] = "All";
})(W_ ||= {});
var G_;
(function(e) {
	e[e.Invalid = -1] = "Invalid", e[e.DefaultView = 0] = "DefaultView", e[e.NormalView = 1] = "NormalView", e[e.DialogView = 2] = "DialogView", e[e.View = 3] = "View", e[e.DisplayForm = 4] = "DisplayForm", e[e.DisplayFormDialog = 5] = "DisplayFormDialog", e[e.EditForm = 6] = "EditForm", e[e.EditFormDialog = 7] = "EditFormDialog", e[e.NewForm = 8] = "NewForm", e[e.NewFormDialog = 9] = "NewFormDialog", e[e.SolutionForm = 10] = "SolutionForm", e[e.PAGE_MAXITEMS = 11] = "PAGE_MAXITEMS";
})(G_ ||= {});
//#endregion
//#region node_modules/@pnp/sp/utils/extract-web-url.js
function K_(e) {
	if (bg(e)) return "";
	let t = e.indexOf("_api/");
	return t < 0 && (t = e.indexOf("_vti_bin/")), t > -1 ? e.substring(0, t) : e;
}
//#endregion
//#region node_modules/@pnp/sp/utils/odata-url-from.js
function q_(e) {
	let t = [], n = [
		"odata.type",
		"odata.editLink",
		"__metadata",
		"odata.metadata",
		"odata.id"
	];
	if (Cg(e, n[0]) && e[n[0]] === "SP.Web") Cg(e, n[4]) ? t.push(e[n[4]]) : Cg(e, n[2]) && t.push(e.__metadata.uri);
	else if (Cg(e, n[3]) && Cg(e, n[1])) {
		let r = yg(e[n[1]]) ? e[n[1]].split("_api")[1] : e[n[1]];
		t.push(K_(e[n[3]]), "_api", r);
	} else Cg(e, n[1]) ? t.push("_api", e[n[1]]) : Cg(e, n[2]) && t.push(e.__metadata.uri);
	return t.length < 1 ? "" : hg(...t);
}
//#endregion
//#region node_modules/@pnp/sp/utils/to-resource-path.js
function J_(e) {
	return { DecodedUrl: e };
}
//#endregion
//#region node_modules/@pnp/sp/utils/encode-path-str.js
function Y_(e) {
	return bg(e) ? "" : /!(@.*?)::(.*?)/gi.test(e) ? e.replace(/!(@.*?)::(.*)$/gi, (e, t, n) => `!${t}::${n.replace(/'/gi, "''")}`) : encodeURIComponent(e.replace(/'/gi, "''"));
}
//#endregion
//#region node_modules/@pnp/sp/behaviors/telemetry.js
function X_() {
	return (e) => (e.on.pre(async function(e, t, n) {
		let r = "PnPCoreJS:4.18.0:", { pathname: i } = new URL(e);
		return r = i.split("/").filter((e) => !bg(e) && [
			"_api",
			"v2.1",
			"v2.0"
		].indexOf(e) < 0).map((e, t, n) => t === n.length - 1 ? e.replace(/\(.*?$/i, "()") : e[0]).join("."), r.length > 32 && (r = r.substring(0, 32)), this.log(`Request Tag: ${r}`, 0), t.headers = {
			...t.headers,
			"X-ClientService-ClientTag": r
		}, [
			e,
			t,
			n
		];
	}), e);
}
//#endregion
//#region node_modules/@pnp/sp/behaviors/defaults.js
function Z_() {
	return (e) => (e.on.pre(async (e, t, n) => (t.cache = "no-cache", t.credentials = "same-origin", [
		e,
		t,
		n
	])), e.using(X_(), s_(), o_()), e);
}
function Q_() {
	return (e) => (e.using(Zg({
		Accept: "application/json",
		"Content-Type": "application/json;charset=utf-8"
	})), e);
}
//#endregion
//#region node_modules/@pnp/sp/webs/types.js
var $_ = class extends m_ {
	async add(e, t, n = "", r = "STS", i = 1033, a = !0) {
		let o = l_({ parameters: {
			Description: n,
			Language: i,
			Title: e,
			Url: t,
			UseSamePermissionsAsParentSite: a,
			WebTemplate: r
		} });
		return $(ev(this, "add"), o);
	}
};
$_ = Hg([B_("webs")], $_);
var ev = d_($_);
function tv(e, t) {
	let n = "_api/web", r = /(_api[/|\\](site\/rootweb|site|web))/i.exec(e);
	return r?.length > 0 && (e = K_(e), n = r[1]), t?.indexOf("_api") < 0 && (e = hg(e, n)), e;
}
var nv = class extends g_ {
	constructor(e, t) {
		e = typeof e == "string" ? tv(e, t) : vg(e) ? [e[0], tv(e[1], t)] : [e, tv(e.toUrl(), t)], super(e, t), this.delete = v_();
	}
	get webs() {
		return ev(this);
	}
	get allProperties() {
		return __(this, "allproperties");
	}
	get webinfos() {
		return h_(this, "webinfos");
	}
	async getParentWeb() {
		let { Url: e, ParentWeb: t } = await this.select("Url", "ParentWeb/ServerRelativeUrl").expand("ParentWeb")();
		return t?.ServerRelativeUrl ? rv([this, hg(new URL(e).origin, t.ServerRelativeUrl)]) : null;
	}
	async update(e) {
		return b_(this, l_(e));
	}
	applyTheme(e, t, n, r) {
		let i = l_({
			backgroundImageUrl: n,
			colorPaletteUrl: e,
			fontSchemeUrl: t,
			shareGenerated: r
		});
		return $(rv(this, "applytheme"), i);
	}
	applyWebTemplate(e) {
		return $(rv(this, `applywebtemplate(webTemplate='${Y_(e)}')`));
	}
	getChanges(e) {
		return $(rv(this, "getchanges"), l_({ query: e }));
	}
	mapToIcon(e, t = 0, n = "") {
		return rv(this, `maptoicon(filename='${Y_(e)}',progid='${Y_(n)}',size=${t})`)();
	}
	getStorageEntity(e) {
		return rv(this, `getStorageEntity('${Y_(e)}')`)();
	}
	setStorageEntity(e, t, n = "", r = "") {
		return $(rv(this, "setStorageEntity"), l_({
			comments: r,
			description: n,
			key: e,
			value: t
		}));
	}
	removeStorageEntity(e) {
		return $(rv(this, `removeStorageEntity('${Y_(e)}')`));
	}
	getSubwebsFilteredForCurrentUser(e = -1, t = -1) {
		return h_(this, `getSubwebsFilteredForCurrentUser(nWebTemplateFilter=${e},nConfigurationFilter=${t})`);
	}
	availableWebTemplates(e = 1033, t = !0) {
		return h_(this, `getavailablewebtemplates(lcid=${e},doincludecrosslanguage=${t})`);
	}
};
nv = Hg([B_("_api/web")], nv);
var rv = d_(nv);
V_.prototype.batched = function(e) {
	let t = H_(this), [n, r] = cv(t._root, e);
	return t.using(n), [t, r];
}, nv.prototype.batched = function(e) {
	let t = rv(this), [n, r] = cv(t, e);
	return t.using(n), [t, r];
};
var iv = Symbol.for("batch_registration"), av = Symbol.for("batch_request");
function ov() {
	return r_(async (e) => uv(await e.text()));
}
var sv = class extends f_ {
	constructor(e, t = e.toUrl().replace(/_api[\\|/].*$/i, "")) {
		super(t, "_api/$batch"), this.requestBaseUrl = t, this.using(Bg(e, "replace"), ov()), this.on.dispose(() => {
			e.using(Bg(this, "replace", (e) => /(auth|send|pre|init)/i.test(e)));
		});
	}
};
function cv(e, t) {
	let n = [], r = [], i = [], a = new sv(e), o = gg(), s = new sv(e), { headersCopyPattern: c, maxRequests: l } = {
		headersCopyPattern: /Accept|Content-Type|IF-Match/i,
		maxRequests: 20,
		...t
	};
	return [(e) => (e.on.init(function() {
		if (_g(this[iv])) throw Error("This instance is already part of a batch. Please review the docs at https://pnp.github.io/pnpjs/concepts/batching#reuse.");
		return n.push(new Promise((e) => {
			this[iv] = e;
		})), this;
	}), e.on.pre(async function(e, t, n) {
		return Cg(t.headers, "X-PnP-BatchNever") ? (typeof this[av] == "function" && (this[av](), delete this[av]), this.using(Bg(s, "replace", (e) => /(init|pre)/i.test(e))), [
			e,
			t,
			n
		]) : (this.on.auth.clear(), this.on.send.replace(async function(e, t) {
			let n = new Promise((n) => {
				i.push([
					this,
					e.toString(),
					t,
					n
				]);
			});
			return this.log(`[batch:${o}] (${(/* @__PURE__ */ new Date()).getTime()}) Adding request ${t.method} ${e.toString()} to batch.`, 0), r.push(new Promise((e) => {
				this[av] = e;
			})), this[iv](), n;
		}), this.on.dispose(function() {
			_g(this[iv]) && (this[iv](), delete this[iv]), _g(this[av]) && (this[av](), delete this[av], this.using(Bg(s, "replace", (e) => /(auth|pre|send|init|dispose)/i.test(e))));
		}), [
			e,
			t,
			n
		]);
	}), e), async () => {
		if (await Promise.all(n), i.length < 1) return Promise.all(r).then(() => void 0);
		let e = i.slice();
		for (; e.length > 0;) {
			let t = e.splice(0, l), n = [], r = "";
			for (let e = 0; e < t.length; e++) {
				let [, i, s] = t[e];
				s.method === "GET" ? (r.length > 0 && (n.push(`--changeset_${r}--\n\n`), r = ""), n.push(`--batch_${o}\n`)) : (r.length < 1 && (r = gg(), n.push(`--batch_${o}\n`), n.push(`Content-Type: multipart/mixed; boundary="changeset_${r}"\n\n`)), n.push(`--changeset_${r}\n`)), n.push("Content-Type: application/http\n"), n.push("Content-Transfer-Encoding: binary\n\n");
				let l = new Headers(s.headers), u = yg(i) ? i : hg(a.requestBaseUrl, i);
				if (s.method !== "GET") {
					let e = s.method;
					l.has("X-HTTP-Method") && (e = l.get("X-HTTP-Method"), l.delete("X-HTTP-Method")), n.push(`${e} ${u} HTTP/1.1\n`);
				} else n.push(`${s.method} ${u} HTTP/1.1\n`);
				l.has("Accept") || l.append("Accept", "application/json"), l.has("Content-Type") || l.append("Content-Type", "application/json;charset=utf-8"), l.forEach((e, t) => {
					c.test(t) && n.push(`${t}: ${e}\n`);
				}), n.push("\n"), s.body && n.push(`${s.body}\n\n`);
			}
			r.length > 0 && (n.push(`--changeset_${r}--\n\n`), r = ""), n.push(`--batch_${o}--\n`);
			let i = await $(a, {
				body: n.join(""),
				headers: { "Content-Type": `multipart/mixed; boundary=batch_${o}` }
			});
			if (i.length !== t.length) throw Error("Could not properly parse responses to match requests in batch.");
			for (let e = 0; e < i.length; e++) t[e][3](i[e]);
		}
		await Promise.all(r).then(() => void 0);
	}];
}
function lv() {
	return (e) => (e.on.pre.prepend(async function(e, t, n) {
		return t.headers = {
			...t.headers,
			"X-PnP-BatchNever": "1"
		}, [
			e,
			t,
			n
		];
	}), e);
}
function uv(e) {
	let t = [], n = "--batchresponse_", r = /* @__PURE__ */ RegExp("^HTTP/[0-9.]+ +([0-9]+) +(.*)", "i"), i = e.split("\n"), a = "batch", o, s, c = {}, l = [];
	for (let e = 0; e < i.length; ++e) {
		let u = i[e];
		switch (a) {
			case "batch":
				if (u.substring(0, 16) === n) a = "batchHeaders";
				else if (u.trim() !== "") throw Error(`Invalid response, line ${e}`);
				break;
			case "batchHeaders":
				u.trim() === "" && (a = "status");
				break;
			case "status": {
				let t = r.exec(u);
				if (t.length !== 3) throw Error(`Invalid status, line ${e}`);
				o = parseInt(t[1], 10), s = t[2], a = "statusHeaders";
				break;
			}
			case "statusHeaders":
				if (u.trim() === "") a = "body";
				else {
					let e = u.split(":");
					e?.length === 2 && (c[e[0].trim()] = e[1].trim());
				}
				break;
			case "body":
				for (l.length = 0; u.substring(0, 16) !== n;) l.push(u), u = i[++e];
				e--, t.push(new Response(o === 204 ? null : l.join(""), {
					status: o,
					statusText: s,
					headers: c
				})), a = "batch", c = {};
				break;
		}
	}
	if (a !== "status") throw Error("Unexpected end of input");
	return t;
}
//#endregion
//#region node_modules/@pnp/sp/behaviors/request-digest.js
function dv(e) {
	let t = /* @__PURE__ */ new Date();
	return !xg(e) || t > e.expiration ? null : e;
}
var fv = /* @__PURE__ */ new Map();
function pv(e) {
	return (t) => (t.on.pre(async function(t, n, r) {
		return this.on.auth(async (t, n) => {
			if (/get/i.test(n.method) || n.headers && (Cg(n.headers, "X-RequestDigest") || Cg(n.headers, "Authorization") || Cg(n.headers, "X-PnPjs-NoDigest"))) return [t, n];
			let r = t.toString(), i = K_(r), a = dv(fv.get(i));
			return !xg(a) && _g(e) && (a = dv(e(r, n))), xg(a) || (a = await $(p_([this, hg(i, "_api/contextinfo")]).using(e_(), lv()), { headers: {
				Accept: "application/json",
				"X-PnPjs-NoDigest": "1"
			} }).then((e) => ({
				expiration: mg(/* @__PURE__ */ new Date(), "second", e.FormDigestTimeoutSeconds),
				value: e.FormDigestValue
			}))), xg(a) && (n.headers = {
				"X-RequestDigest": a.value,
				...n.headers
			}, fv.set(i, a)), [t, n];
		}), [
			t,
			n,
			r
		];
	}), t);
}
//#endregion
//#region node_modules/@pnp/sp/behaviors/spbrowser.js
function mv(e) {
	if (e?.baseUrl && !yg(e.baseUrl)) throw Error("SPBrowser props.baseUrl must be absolute when supplied.");
	return (t) => (t.using(Q_(), Z_(), a_(), Qg(), pv()), yg(e?.baseUrl) && t.on.pre.prepend(async (t, n, r) => (yg(t) || (t = hg(e.baseUrl, t)), [
		t,
		n,
		r
	])), t);
}
//#endregion
//#region node_modules/@pnp/sp/webs/index.js
Reflect.defineProperty(V_.prototype, "web", {
	configurable: !0,
	enumerable: !0,
	get: function() {
		return this.create(rv);
	}
});
//#endregion
//#region node_modules/@pnp/sp/lists/types.js
var hv = class extends m_ {
	getById(e) {
		return vv(this).concat(`('${e}')`);
	}
	getByTitle(e) {
		return vv(this, `getByTitle('${Y_(e)}')`);
	}
	async add(e, t = "", n = 100, r = !1, i = {}) {
		let a = {
			AllowContentTypes: r,
			BaseTemplate: n,
			ContentTypesEnabled: r,
			Description: t,
			Title: e,
			...i
		};
		return $(this, l_(a));
	}
	async ensure(e, t = "", n = 100, r = !1, i = {}) {
		let a = {
			Title: e,
			Description: t,
			ContentTypesEnabled: r,
			...i
		}, o = this.getByTitle(a.Title);
		try {
			return await o.select("Title")(), {
				created: !1,
				data: await o.update(a),
				list: this.getByTitle(a.Title)
			};
		} catch {
			return {
				created: !0,
				data: await this.add(e, t, n, r, a),
				list: this.getByTitle(a.Title)
			};
		}
	}
	async ensureSiteAssetsLibrary() {
		let e = await $(gv(this, "ensuresiteassetslibrary"));
		return vv([this, q_(e)]);
	}
	async ensureSitePagesLibrary() {
		let e = await $(gv(this, "ensuresitepageslibrary"));
		return vv([this, q_(e)]);
	}
};
hv = Hg([B_("lists")], hv);
var gv = d_(hv), _v = class extends g_ {
	constructor() {
		super(...arguments), this.delete = y_();
	}
	get effectiveBasePermissions() {
		return p_(this, "EffectiveBasePermissions");
	}
	get eventReceivers() {
		return h_(this, "EventReceivers");
	}
	get relatedFields() {
		return p_(this, "getRelatedFields");
	}
	get informationRightsManagementSettings() {
		return p_(this, "InformationRightsManagementSettings");
	}
	async update(e, t = "*") {
		return await b_(this, l_(e, u_({ "IF-Match": t })));
	}
	getChanges(e) {
		return $(vv(this, "getchanges"), l_({ query: e }));
	}
	getItemsByCAMLQuery(e, ...t) {
		return $(vv(this, "getitems").expand(...t), l_({ query: e }));
	}
	getListItemChangesSinceToken(e) {
		return $(vv(this, "getlistitemchangessincetoken").using($g()), l_({ query: e }));
	}
	async recycle() {
		return $(vv(this, "recycle"));
	}
	async renderListData(e) {
		let t = vv(this, "renderlistdata(@viewXml)");
		t.query.set("@viewXml", `'${e}'`);
		let n = await $(t);
		return JSON.parse(n);
	}
	renderListDataAsStream(e, t = null, n = /* @__PURE__ */ new Map()) {
		Cg(e, "RenderOptions") && vg(e.RenderOptions) && (e.RenderOptions = e.RenderOptions.reduce((e, t) => e + t));
		let r = vv(this, "RenderListDataAsStream");
		return n && n.size > 0 && n.forEach((e, t) => r.query.set(t, e)), $(r, l_(xg(t) ? {
			parameters: e,
			overrideParameters: t
		} : { parameters: e }));
	}
	async renderListFormData(e, t, n) {
		let r = await $(vv(this, `renderlistformdata(itemid=${e}, formid='${t}', mode='${n}')`));
		return JSON.parse(r);
	}
	async reserveListItemId() {
		return $(vv(this, "reservelistitemid"));
	}
	async addValidateUpdateItemUsingPath(e, t, n = !1, r, i) {
		let a = { FolderPath: J_(t) };
		return xg(i) && (i.leafName && (a.LeafName = J_(i.leafName)), i.objectType && (a.UnderlyingObjectType = i.objectType)), $(vv(this, "AddValidateUpdateItemUsingPath()"), l_({
			bNewDocumentUpdate: n,
			checkInComment: r,
			formValues: e,
			listItemCreateInfo: a
		}));
	}
	async getParentInfos() {
		let e = await this.select("Id", "RootFolder/UniqueId", "RootFolder/ServerRelativeUrl", "RootFolder/ServerRelativePath", "ParentWeb/Id", "ParentWeb/Url", "ParentWeb/ServerRelativeUrl", "ParentWeb/ServerRelativePath").expand("RootFolder", "ParentWeb")();
		return {
			List: {
				Id: e.Id,
				RootFolderServerRelativePath: e.RootFolder.ServerRelativePath,
				RootFolderServerRelativeUrl: e.RootFolder.ServerRelativeUrl,
				RootFolderUniqueId: e.RootFolder.UniqueId
			},
			ParentWeb: {
				Id: e.ParentWeb.Id,
				ServerRelativePath: e.ParentWeb.ServerRelativePath,
				ServerRelativeUrl: e.ParentWeb.ServerRelativeUrl,
				Url: e.ParentWeb.Url
			}
		};
	}
}, vv = d_(_v), yv;
(function(e) {
	e[e.None = 0] = "None", e[e.ContextInfo = 1] = "ContextInfo", e[e.ListData = 2] = "ListData", e[e.ListSchema = 4] = "ListSchema", e[e.MenuView = 8] = "MenuView", e[e.ListContentType = 16] = "ListContentType", e[e.FileSystemItemId = 32] = "FileSystemItemId", e[e.ClientFormSchema = 64] = "ClientFormSchema", e[e.QuickLaunch = 128] = "QuickLaunch", e[e.Spotlight = 256] = "Spotlight", e[e.Visualization = 512] = "Visualization", e[e.ViewMetadata = 1024] = "ViewMetadata", e[e.DisableAutoHyperlink = 2048] = "DisableAutoHyperlink", e[e.EnableMediaTAUrls = 4096] = "EnableMediaTAUrls", e[e.ParentInfo = 8192] = "ParentInfo", e[e.PageContextInfo = 16384] = "PageContextInfo", e[e.ClientSideComponentManifest = 32768] = "ClientSideComponentManifest", e[e.ListAvailableContentTypes = 65536] = "ListAvailableContentTypes", e[e.FolderContentTypeOrder = 131072] = "FolderContentTypeOrder", e[e.GridInitInfo = 262144] = "GridInitInfo", e[e.SiteUrlAsMediaTASPItemHost = 524288] = "SiteUrlAsMediaTASPItemHost", e[e.AddToOneDrive = 1048576] = "AddToOneDrive", e[e.SPFXCustomActions = 2097152] = "SPFXCustomActions", e[e.CustomActions = 4194304] = "CustomActions";
})(yv ||= {});
var bv;
(function(e) {
	e[e.Display = 1] = "Display", e[e.Edit = 2] = "Edit", e[e.New = 3] = "New";
})(bv ||= {}), c_(nv, "lists", gv), c_(nv, "siteUserInfoList", vv), c_(nv, "defaultDocumentLibrary", vv), c_(nv, "customListTemplates", h_, "getcustomlisttemplates"), nv.prototype.getList = function(e) {
	return vv(this, `getList('${Y_(e)}')`);
}, nv.prototype.getCatalog = async function(e) {
	let t = await rv(this, `getcatalog(${e})`).select("Id")();
	return vv([this, q_(t)]);
};
//#endregion
//#region node_modules/@pnp/sp/items/types.js
var xv = class extends m_ {
	getById(e) {
		return Cv(this).concat(`(${e})`);
	}
	getItemByStringId(e) {
		return Cv([this, this.parentUrl], `getItemByStringId('${e}')`);
	}
	skip(e, t = !1) {
		return t ? this.query.set("$skiptoken", `Paged=TRUE&PagedPrev=TRUE&p_ID=${e}`) : this.query.set("$skiptoken", `Paged=TRUE&p_ID=${e}`), this;
	}
	[Symbol.asyncIterator]() {
		let e = h_(this).using(r_(async (e) => {
			let t = await e.json(), n = Cg(t, "d") && Cg(t.d, "__next") ? t.d.__next : t["odata.nextLink"];
			return {
				hasNext: typeof n == "string" && n.length > 0,
				nextLink: n,
				value: n_(t)
			};
		})), t = [
			"$top",
			"$select",
			"$expand",
			"$filter",
			"$orderby",
			"$skiptoken"
		];
		for (let n = 0; n < t.length; n++) {
			let r = this.query.get(t[n]);
			xg(r) && e.query.set(t[n], r);
		}
		return {
			_next: e,
			async next() {
				if (this._next === null) return {
					done: !0,
					value: void 0
				};
				let e = await this._next();
				return e.hasNext ? (this._next = h_([this._next, e.nextLink]), {
					done: !1,
					value: e.value
				}) : (this._next = null, {
					done: !1,
					value: e.value
				});
			}
		};
	}
	async add(e = {}) {
		return $(this, l_(e));
	}
};
xv = Hg([B_("items")], xv);
var Sv = d_(xv), Cv = d_(class extends g_ {
	constructor() {
		super(...arguments), this.delete = y_();
	}
	get effectiveBasePermissions() {
		return p_(this, "EffectiveBasePermissions");
	}
	get effectiveBasePermissionsForUI() {
		return p_(this, "EffectiveBasePermissionsForUI");
	}
	get fieldValuesAsHTML() {
		return __(this, "FieldValuesAsHTML");
	}
	get fieldValuesAsText() {
		return __(this, "FieldValuesAsText");
	}
	get fieldValuesForEdit() {
		return __(this, "FieldValuesForEdit");
	}
	get versions() {
		return Tv(this);
	}
	get list() {
		return this.getParent(vv, "", this.parentUrl.substring(0, this.parentUrl.lastIndexOf("/")));
	}
	async update(e, t = "*") {
		let n = l_(e, u_({
			"IF-Match": t,
			"X-HTTP-Method": "MERGE"
		}));
		return $(Cv(this).using(Dv()), n);
	}
	recycle() {
		return $(Cv(this, "recycle"));
	}
	async deleteWithParams(e) {
		return $(Cv(this, "DeleteWithParameters"), l_({ parameters: e }));
	}
	async getWopiFrameUrl(e = 0) {
		let t = Cv(this, "getWOPIFrameUrl(@action)");
		return t.query.set("@action", e), $(t);
	}
	validateUpdateListItem(e, t = !1) {
		return $(Cv(this, "validateupdatelistitem"), l_({
			formValues: e,
			bNewDocumentUpdate: t
		}));
	}
	async getParentInfos() {
		let e = await this.select("Id", "ParentList/Id", "ParentList/Title", "ParentList/RootFolder/UniqueId", "ParentList/RootFolder/ServerRelativeUrl", "ParentList/RootFolder/ServerRelativePath", "ParentList/ParentWeb/Id", "ParentList/ParentWeb/Url", "ParentList/ParentWeb/ServerRelativeUrl", "ParentList/ParentWeb/ServerRelativePath").expand("ParentList", "ParentList/RootFolder", "ParentList/ParentWeb")();
		return {
			Item: { Id: e.Id },
			ParentList: {
				Id: e.ParentList.Id,
				Title: e.ParentList.Title,
				RootFolderServerRelativePath: e.ParentList.RootFolder.ServerRelativePath,
				RootFolderServerRelativeUrl: e.ParentList.RootFolder.ServerRelativeUrl,
				RootFolderUniqueId: e.ParentList.RootFolder.UniqueId
			},
			ParentWeb: {
				Id: e.ParentList.ParentWeb.Id,
				ServerRelativePath: e.ParentList.ParentWeb.ServerRelativePath,
				ServerRelativeUrl: e.ParentList.ParentWeb.ServerRelativeUrl,
				Url: e.ParentList.ParentWeb.Url
			}
		};
	}
	async setImageField(e, t, n) {
		let r = await this.getParentInfos(), i = K_(this.toUrl()), a = p_([this, i], "/_api/web/UploadImage");
		a.concat("(listTitle=@a1,imageName=@a2,listId=@a3,itemId=@a4)"), a.query.set("@a1", `'${r.ParentList.Title}'`), a.query.set("@a2", `'${t}'`), a.query.set("@a3", `'${r.ParentList.Id}'`), a.query.set("@a4", r.Item.Id);
		let o = await $(a, { body: n }), s = {
			type: "thumbnail",
			fileName: o.Name,
			nativeFile: {},
			fieldName: e,
			serverUrl: r.ParentWeb.Url.replace(r.ParentWeb.ServerRelativeUrl, ""),
			serverRelativeUrl: o.ServerRelativeUrl,
			id: o.UniqueId
		};
		return this.validateUpdateListItem([{
			FieldName: e,
			FieldValue: JSON.stringify(s)
		}]);
	}
}), wv = class extends m_ {
	getById(e) {
		return Ev(this).concat(`(${e})`);
	}
};
wv = Hg([B_("versions")], wv);
var Tv = d_(wv), Ev = d_(class extends g_ {
	constructor() {
		super(...arguments), this.delete = y_();
	}
});
function Dv() {
	return r_(async (e) => ({ etag: e.headers.get("etag") }));
}
//#endregion
//#region node_modules/@pnp/sp/items/list.js
c_(_v, "items", Sv);
//#endregion
//#region src/lib/sharepointClient.js
async function Ov({ spUrl: e, listTitle: t, payload: n }) {
	return await H_().using(mv({ baseUrl: e })).web.lists.getByTitle(t).items.add(n);
}
//#endregion
//#region src/lib/config.js
var kv = "DemoRequests", Av = {
	title: "Title",
	requesterEmail: "RequesterEmail",
	department: "Department",
	dueDate: "DueDate",
	details: "Details"
}, jv = [
	"HR",
	"Finance",
	"IT",
	"Operations",
	"Other"
], Mv = Lr({
	wrapper: {
		width: "100%",
		maxWidth: "740px",
		margin: "24px auto",
		padding: "0 16px",
		boxSizing: "border-box"
	},
	card: {
		border: `1px solid ${Zc.colorNeutralStroke2}`,
		boxShadow: Zc.shadow8
	},
	section: {
		display: "grid",
		gap: "14px",
		marginTop: "16px"
	},
	actions: {
		display: "flex",
		gap: "10px",
		marginTop: "18px",
		flexWrap: "wrap"
	},
	helper: {
		color: Zc.colorNeutralForeground3,
		marginTop: "6px"
	},
	summary: {
		display: "flex",
		flexWrap: "wrap",
		gap: "8px",
		marginTop: "8px"
	}
});
function Nv({ spUrl: e = "", listTitle: t = kv }) {
	let n = Mv(), [r, i] = (0, j.useState)(e), [a, o] = (0, j.useState)(""), [s, c] = (0, j.useState)(""), [l, u] = (0, j.useState)(""), [d, f] = (0, j.useState)(""), [p, m] = (0, j.useState)(""), [h, g] = (0, j.useState)(!1), [_, v] = (0, j.useState)({
		type: "idle",
		message: ""
	}), y = !h && !!(r && a && s && l && d && p);
	async function b(e) {
		if (e.preventDefault(), !y) {
			v({
				type: "error",
				message: "Please fill in all required fields and provide tenant/client configuration."
			});
			return;
		}
		g(!0), v({
			type: "idle",
			message: ""
		});
		try {
			let e = await Ov({
				spUrl: r,
				listTitle: t,
				payload: {
					[Av.title]: a,
					[Av.requesterEmail]: s,
					[Av.department]: l,
					[Av.dueDate]: d,
					[Av.details]: p
				}
			});
			v({
				type: "success",
				message: `Item created successfully. Item ID: ${e?.Id || e?.ID || "unknown"}`
			}), o(""), c(""), u(""), f(""), m("");
		} catch (e) {
			v({
				type: "error",
				message: e instanceof Error ? e.message : "Unable to create an item in the SharePoint list."
			});
		} finally {
			g(!1);
		}
	}
	return /* @__PURE__ */ (0, R.jsx)("div", {
		className: n.wrapper,
		children: /* @__PURE__ */ (0, R.jsxs)(Nh, {
			className: n.card,
			children: [/* @__PURE__ */ (0, R.jsx)(Rh, {
				header: /* @__PURE__ */ (0, R.jsx)(ah, { children: "Standalone SharePoint Form Library" }),
				description: /* @__PURE__ */ (0, R.jsx)(ih, { children: "Fluent UI + PnP JS, independent from SharePoint pages." })
			}), /* @__PURE__ */ (0, R.jsxs)("form", {
				onSubmit: b,
				className: n.section,
				children: [
					/* @__PURE__ */ (0, R.jsx)(Vp, {
						label: "SPUrl",
						required: !0,
						validationState: r ? "none" : "warning",
						children: /* @__PURE__ */ (0, R.jsx)(Im, {
							value: r,
							onChange: (e, t) => i(t.value),
							placeholder: "https://tenant.sharepoint.com/sites/your-site"
						})
					}),
					/* @__PURE__ */ (0, R.jsx)(Vp, {
						label: "Title",
						required: !0,
						children: /* @__PURE__ */ (0, R.jsx)(Im, {
							value: a,
							onChange: (e, t) => o(t.value)
						})
					}),
					/* @__PURE__ */ (0, R.jsx)(Vp, {
						label: "RequesterEmail",
						required: !0,
						children: /* @__PURE__ */ (0, R.jsx)(Im, {
							type: "email",
							value: s,
							onChange: (e, t) => c(t.value)
						})
					}),
					/* @__PURE__ */ (0, R.jsx)(Vp, {
						label: "Department",
						required: !0,
						children: /* @__PURE__ */ (0, R.jsx)(Tm, {
							placeholder: "Select a department",
							selectedOptions: l ? [l] : [],
							value: l,
							onOptionSelect: (e, t) => u(t.optionValue || ""),
							children: jv.map((e) => /* @__PURE__ */ (0, R.jsx)(um, {
								value: e,
								children: e
							}, e))
						})
					}),
					/* @__PURE__ */ (0, R.jsx)(Vp, {
						label: "DueDate",
						required: !0,
						children: /* @__PURE__ */ (0, R.jsx)(Im, {
							type: "date",
							value: d,
							onChange: (e, t) => f(t.value)
						})
					}),
					/* @__PURE__ */ (0, R.jsx)(Vp, {
						label: "Details",
						required: !0,
						children: /* @__PURE__ */ (0, R.jsx)(ph, {
							value: p,
							onChange: (e, t) => m(t.value),
							resize: "vertical",
							rows: 4
						})
					}),
					/* @__PURE__ */ (0, R.jsxs)("div", {
						className: n.summary,
						children: [/* @__PURE__ */ (0, R.jsxs)(ou, {
							appearance: "tint",
							children: ["List: ", t]
						}), /* @__PURE__ */ (0, R.jsx)(ou, {
							appearance: "outline",
							children: "Fixed fields: 5"
						})]
					}),
					/* @__PURE__ */ (0, R.jsxs)("div", {
						className: n.actions,
						children: [
							/* @__PURE__ */ (0, R.jsx)(_p, {
								appearance: "primary",
								type: "submit",
								disabled: !y,
								children: h ? "Saving..." : "Save Item"
							}),
							/* @__PURE__ */ (0, R.jsx)(_p, {
								appearance: "secondary",
								type: "button",
								onClick: () => {
									o(""), c(""), u(""), f(""), m(""), v({
										type: "idle",
										message: ""
									});
								},
								disabled: h,
								children: "Reset"
							}),
							h ? /* @__PURE__ */ (0, R.jsx)(Zm, {
								size: "tiny",
								label: "Calling SharePoint..."
							}) : null
						]
					}),
					_.type === "success" ? /* @__PURE__ */ (0, R.jsx)(ag, {
						intent: "success",
						children: /* @__PURE__ */ (0, R.jsx)(fg, { children: _.message })
					}) : null,
					_.type === "error" ? /* @__PURE__ */ (0, R.jsx)(ag, {
						intent: "error",
						children: /* @__PURE__ */ (0, R.jsx)(fg, { children: _.message })
					}) : null,
					/* @__PURE__ */ (0, R.jsx)(ih, {
						className: n.helper,
						children: "Note: the app registration must have appropriate delegated SharePoint permissions (for example AllSites.Manage) with admin consent granted."
					})
				]
			})]
		})
	});
}
//#endregion
//#region src/lib/index.jsx
var Pv = /* @__PURE__ */ new Map(), Fv = (e, t = {}) => {
	if (!e) throw Error("Container is required to mount SharePoint form library.");
	let n = Pv.get(e);
	n && (n.unmount(), Pv.delete(e));
	let r = (0, pg.createRoot)(e);
	return Pv.set(e, r), r.render(/* @__PURE__ */ (0, R.jsx)(j.StrictMode, { children: /* @__PURE__ */ (0, R.jsx)(ml, {
		theme: $c,
		children: /* @__PURE__ */ (0, R.jsx)(Nv, { ...t })
	}) })), { unmount: () => {
		let t = Pv.get(e);
		t && (t.unmount(), Pv.delete(e));
	} };
}, Iv = (e) => {
	let t = Pv.get(e);
	t && (t.unmount(), Pv.delete(e));
};
typeof window < "u" && (window.StandaloneSpFormLibrary = {
	render: Fv,
	unmountSharePointForm: Iv
});
//#endregion
export { Fv as render, Iv as unmountSharePointForm };
