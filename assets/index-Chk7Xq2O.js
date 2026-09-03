function j1(n, r) {
  for (var s = 0; s < r.length; s++) {
    const l = r[s];
    if (typeof l != "string" && !Array.isArray(l)) {
      for (const c in l)
        if (c !== "default" && !(c in n)) {
          const f = Object.getOwnPropertyDescriptor(l, c);
          f &&
            Object.defineProperty(
              n,
              c,
              f.get ? f : { enumerable: !0, get: () => l[c] },
            );
        }
    }
  }
  return Object.freeze(
    Object.defineProperty(n, Symbol.toStringTag, { value: "Module" }),
  );
}
(function () {
  const r = document.createElement("link").relList;
  if (r && r.supports && r.supports("modulepreload")) return;
  for (const c of document.querySelectorAll('link[rel="modulepreload"]')) l(c);
  new MutationObserver((c) => {
    for (const f of c)
      if (f.type === "childList")
        for (const d of f.addedNodes)
          d.tagName === "LINK" && d.rel === "modulepreload" && l(d);
  }).observe(document, { childList: !0, subtree: !0 });
  function s(c) {
    const f = {};
    return (
      c.integrity && (f.integrity = c.integrity),
      c.referrerPolicy && (f.referrerPolicy = c.referrerPolicy),
      c.crossOrigin === "use-credentials"
        ? (f.credentials = "include")
        : c.crossOrigin === "anonymous"
          ? (f.credentials = "omit")
          : (f.credentials = "same-origin"),
      f
    );
  }
  function l(c) {
    if (c.ep) return;
    c.ep = !0;
    const f = s(c);
    fetch(c.href, f);
  }
})();
function u0(n) {
  return n && n.__esModule && Object.prototype.hasOwnProperty.call(n, "default")
    ? n.default
    : n;
}
var Xu = { exports: {} },
  hs = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var $g;
function k1() {
  if ($g) return hs;
  $g = 1;
  var n = Symbol.for("react.transitional.element"),
    r = Symbol.for("react.fragment");
  function s(l, c, f) {
    var d = null;
    if (
      (f !== void 0 && (d = "" + f),
      c.key !== void 0 && (d = "" + c.key),
      "key" in c)
    ) {
      f = {};
      for (var h in c) h !== "key" && (f[h] = c[h]);
    } else f = c;
    return (
      (c = f.ref),
      { $$typeof: n, type: l, key: d, ref: c !== void 0 ? c : null, props: f }
    );
  }
  return ((hs.Fragment = r), (hs.jsx = s), (hs.jsxs = s), hs);
}
var em;
function R1() {
  return (em || ((em = 1), (Xu.exports = k1())), Xu.exports);
}
var y = R1(),
  vr = class {
    constructor() {
      ((this.listeners = new Set()),
        (this.subscribe = this.subscribe.bind(this)));
    }
    subscribe(n) {
      return (
        this.listeners.add(n),
        this.onSubscribe(),
        () => {
          (this.listeners.delete(n), this.onUnsubscribe());
        }
      );
    }
    hasListeners() {
      return this.listeners.size > 0;
    }
    onSubscribe() {}
    onUnsubscribe() {}
  },
  D1 = {
    setTimeout: (n, r) => setTimeout(n, r),
    clearTimeout: (n) => clearTimeout(n),
    setInterval: (n, r) => setInterval(n, r),
    clearInterval: (n) => clearInterval(n),
  },
  M1 = class {
    #t = D1;
    #e = !1;
    setTimeoutProvider(n) {
      this.#t = n;
    }
    setTimeout(n, r) {
      return this.#t.setTimeout(n, r);
    }
    clearTimeout(n) {
      this.#t.clearTimeout(n);
    }
    setInterval(n, r) {
      return this.#t.setInterval(n, r);
    }
    clearInterval(n) {
      this.#t.clearInterval(n);
    }
  },
  pr = new M1();
function N1(n) {
  setTimeout(n, 0);
}
var gr = typeof window > "u" || "Deno" in globalThis;
function _t() {}
function z1(n, r) {
  return typeof n == "function" ? n(r) : n;
}
function pf(n) {
  return typeof n == "number" && n >= 0 && n !== 1 / 0;
}
function f0(n, r) {
  return Math.max(n + (r || 0) - Date.now(), 0);
}
function Ba(n, r) {
  return typeof n == "function" ? n(r) : n;
}
function cn(n, r) {
  return typeof n == "function" ? n(r) : n;
}
function tm(n, r) {
  const {
    type: s = "all",
    exact: l,
    fetchStatus: c,
    predicate: f,
    queryKey: d,
    stale: h,
  } = n;
  if (d) {
    if (l) {
      if (r.queryHash !== Lf(d, r.options)) return !1;
    } else if (!xs(r.queryKey, d)) return !1;
  }
  if (s !== "all") {
    const p = r.isActive();
    if ((s === "active" && !p) || (s === "inactive" && p)) return !1;
  }
  return !(
    (typeof h == "boolean" && r.isStale() !== h) ||
    (c && c !== r.state.fetchStatus) ||
    (f && !f(r))
  );
}
function nm(n, r) {
  const { exact: s, status: l, predicate: c, mutationKey: f } = n;
  if (f) {
    if (!r.options.mutationKey) return !1;
    if (s) {
      if (Ua(r.options.mutationKey) !== Ua(f)) return !1;
    } else if (!xs(r.options.mutationKey, f)) return !1;
  }
  return !((l && r.state.status !== l) || (c && !c(r)));
}
function Lf(n, r) {
  return (r?.queryKeyHashFn || Ua)(n);
}
function Ua(n) {
  return JSON.stringify(n, (r, s) =>
    gf(s)
      ? Object.keys(s)
          .sort()
          .reduce((l, c) => ((l[c] = s[c]), l), {})
      : s,
  );
}
function xs(n, r) {
  return n === r
    ? !0
    : typeof n != typeof r
      ? !1
      : n && r && typeof n == "object" && typeof r == "object"
        ? Object.keys(r).every((s) => xs(n[s], r[s]))
        : !1;
}
var B1 = Object.prototype.hasOwnProperty;
function Qf(n, r) {
  if (n === r) return n;
  const s = am(n) && am(r);
  if (!s && !(gf(n) && gf(r))) return r;
  const c = (s ? n : Object.keys(n)).length,
    f = s ? r : Object.keys(r),
    d = f.length,
    h = s ? new Array(d) : {};
  let p = 0;
  for (let m = 0; m < d; m++) {
    const x = s ? m : f[m],
      v = n[x],
      w = r[x];
    if (v === w) {
      ((h[x] = v), (s ? m < c : B1.call(n, x)) && p++);
      continue;
    }
    if (
      v === null ||
      w === null ||
      typeof v != "object" ||
      typeof w != "object"
    ) {
      h[x] = w;
      continue;
    }
    const _ = Qf(v, w);
    ((h[x] = _), _ === v && p++);
  }
  return c === d && p === c ? n : h;
}
function ws(n, r) {
  if (!r || Object.keys(n).length !== Object.keys(r).length) return !1;
  for (const s in n) if (n[s] !== r[s]) return !1;
  return !0;
}
function am(n) {
  return Array.isArray(n) && n.length === Object.keys(n).length;
}
function gf(n) {
  if (!rm(n)) return !1;
  const r = n.constructor;
  if (r === void 0) return !0;
  const s = r.prototype;
  return !(
    !rm(s) ||
    !s.hasOwnProperty("isPrototypeOf") ||
    Object.getPrototypeOf(n) !== Object.prototype
  );
}
function rm(n) {
  return Object.prototype.toString.call(n) === "[object Object]";
}
function U1(n) {
  return new Promise((r) => {
    pr.setTimeout(r, n);
  });
}
function mf(n, r, s) {
  return typeof s.structuralSharing == "function"
    ? s.structuralSharing(n, r)
    : s.structuralSharing !== !1
      ? Qf(n, r)
      : r;
}
function q1(n, r, s = 0) {
  const l = [...n, r];
  return s && l.length > s ? l.slice(1) : l;
}
function P1(n, r, s = 0) {
  const l = [r, ...n];
  return s && l.length > s ? l.slice(0, -1) : l;
}
var Ft = Symbol();
function d0(n, r) {
  return !n.queryFn && r?.initialPromise
    ? () => r.initialPromise
    : !n.queryFn || n.queryFn === Ft
      ? () => Promise.reject(new Error(`Missing queryFn: '${n.queryHash}'`))
      : n.queryFn;
}
function h0(n, r) {
  return typeof n == "function" ? n(...r) : !!n;
}
var L1 = class extends vr {
    #t;
    #e;
    #n;
    constructor() {
      (super(),
        (this.#n = (n) => {
          if (!gr && window.addEventListener) {
            const r = () => n();
            return (
              window.addEventListener("visibilitychange", r, !1),
              () => {
                window.removeEventListener("visibilitychange", r);
              }
            );
          }
        }));
    }
    onSubscribe() {
      this.#e || this.setEventListener(this.#n);
    }
    onUnsubscribe() {
      this.hasListeners() || (this.#e?.(), (this.#e = void 0));
    }
    setEventListener(n) {
      ((this.#n = n),
        this.#e?.(),
        (this.#e = n((r) => {
          typeof r == "boolean" ? this.setFocused(r) : this.onFocus();
        })));
    }
    setFocused(n) {
      this.#t !== n && ((this.#t = n), this.onFocus());
    }
    onFocus() {
      const n = this.isFocused();
      this.listeners.forEach((r) => {
        r(n);
      });
    }
    isFocused() {
      return typeof this.#t == "boolean"
        ? this.#t
        : globalThis.document?.visibilityState !== "hidden";
    }
  },
  Gf = new L1();
function yf() {
  let n, r;
  const s = new Promise((c, f) => {
    ((n = c), (r = f));
  });
  ((s.status = "pending"), s.catch(() => {}));
  function l(c) {
    (Object.assign(s, c), delete s.resolve, delete s.reject);
  }
  return (
    (s.resolve = (c) => {
      (l({ status: "fulfilled", value: c }), n(c));
    }),
    (s.reject = (c) => {
      (l({ status: "rejected", reason: c }), r(c));
    }),
    s
  );
}
var Q1 = N1;
function G1() {
  let n = [],
    r = 0,
    s = (h) => {
      h();
    },
    l = (h) => {
      h();
    },
    c = Q1;
  const f = (h) => {
      r
        ? n.push(h)
        : c(() => {
            s(h);
          });
    },
    d = () => {
      const h = n;
      ((n = []),
        h.length &&
          c(() => {
            l(() => {
              h.forEach((p) => {
                s(p);
              });
            });
          }));
    };
  return {
    batch: (h) => {
      let p;
      r++;
      try {
        p = h();
      } finally {
        (r--, r || d());
      }
      return p;
    },
    batchCalls:
      (h) =>
      (...p) => {
        f(() => {
          h(...p);
        });
      },
    schedule: f,
    setNotifyFunction: (h) => {
      s = h;
    },
    setBatchNotifyFunction: (h) => {
      l = h;
    },
    setScheduler: (h) => {
      c = h;
    },
  };
}
var We = G1(),
  Y1 = class extends vr {
    #t = !0;
    #e;
    #n;
    constructor() {
      (super(),
        (this.#n = (n) => {
          if (!gr && window.addEventListener) {
            const r = () => n(!0),
              s = () => n(!1);
            return (
              window.addEventListener("online", r, !1),
              window.addEventListener("offline", s, !1),
              () => {
                (window.removeEventListener("online", r),
                  window.removeEventListener("offline", s));
              }
            );
          }
        }));
    }
    onSubscribe() {
      this.#e || this.setEventListener(this.#n);
    }
    onUnsubscribe() {
      this.hasListeners() || (this.#e?.(), (this.#e = void 0));
    }
    setEventListener(n) {
      ((this.#n = n), this.#e?.(), (this.#e = n(this.setOnline.bind(this))));
    }
    setOnline(n) {
      this.#t !== n &&
        ((this.#t = n),
        this.listeners.forEach((s) => {
          s(n);
        }));
    }
    isOnline() {
      return this.#t;
    }
  },
  uo = new Y1();
function K1(n) {
  return Math.min(1e3 * 2 ** n, 3e4);
}
function p0(n) {
  return (n ?? "online") === "online" ? uo.isOnline() : !0;
}
var vf = class extends Error {
  constructor(n) {
    (super("CancelledError"),
      (this.revert = n?.revert),
      (this.silent = n?.silent));
  }
};
function g0(n) {
  let r = !1,
    s = 0,
    l;
  const c = yf(),
    f = () => c.status !== "pending",
    d = (O) => {
      if (!f()) {
        const B = new vf(O);
        (w(B), n.onCancel?.(B));
      }
    },
    h = () => {
      r = !0;
    },
    p = () => {
      r = !1;
    },
    m = () =>
      Gf.isFocused() &&
      (n.networkMode === "always" || uo.isOnline()) &&
      n.canRun(),
    x = () => p0(n.networkMode) && n.canRun(),
    v = (O) => {
      f() || (l?.(), c.resolve(O));
    },
    w = (O) => {
      f() || (l?.(), c.reject(O));
    },
    _ = () =>
      new Promise((O) => {
        ((l = (B) => {
          (f() || m()) && O(B);
        }),
          n.onPause?.());
      }).then(() => {
        ((l = void 0), f() || n.onContinue?.());
      }),
    H = () => {
      if (f()) return;
      let O;
      const B = s === 0 ? n.initialPromise : void 0;
      try {
        O = B ?? n.fn();
      } catch (q) {
        O = Promise.reject(q);
      }
      Promise.resolve(O)
        .then(v)
        .catch((q) => {
          if (f()) return;
          const F = n.retry ?? (gr ? 0 : 3),
            W = n.retryDelay ?? K1,
            te = typeof W == "function" ? W(s, q) : W,
            K =
              F === !0 ||
              (typeof F == "number" && s < F) ||
              (typeof F == "function" && F(s, q));
          if (r || !K) {
            w(q);
            return;
          }
          (s++,
            n.onFail?.(s, q),
            U1(te)
              .then(() => (m() ? void 0 : _()))
              .then(() => {
                r ? w(q) : H();
              }));
        });
    };
  return {
    promise: c,
    status: () => c.status,
    cancel: d,
    continue: () => (l?.(), c),
    cancelRetry: h,
    continueRetry: p,
    canStart: x,
    start: () => (x() ? H() : _().then(H), c),
  };
}
var m0 = class {
    #t;
    destroy() {
      this.clearGcTimeout();
    }
    scheduleGc() {
      (this.clearGcTimeout(),
        pf(this.gcTime) &&
          (this.#t = pr.setTimeout(() => {
            this.optionalRemove();
          }, this.gcTime)));
    }
    updateGcTime(n) {
      this.gcTime = Math.max(this.gcTime || 0, n ?? (gr ? 1 / 0 : 300 * 1e3));
    }
    clearGcTimeout() {
      this.#t && (pr.clearTimeout(this.#t), (this.#t = void 0));
    }
  },
  V1 = class extends m0 {
    #t;
    #e;
    #n;
    #r;
    #a;
    #i;
    #l;
    constructor(n) {
      (super(),
        (this.#l = !1),
        (this.#i = n.defaultOptions),
        this.setOptions(n.options),
        (this.observers = []),
        (this.#r = n.client),
        (this.#n = this.#r.getQueryCache()),
        (this.queryKey = n.queryKey),
        (this.queryHash = n.queryHash),
        (this.#t = im(this.options)),
        (this.state = n.state ?? this.#t),
        this.scheduleGc());
    }
    get meta() {
      return this.options.meta;
    }
    get promise() {
      return this.#a?.promise;
    }
    setOptions(n) {
      if (
        ((this.options = { ...this.#i, ...n }),
        this.updateGcTime(this.options.gcTime),
        this.state && this.state.data === void 0)
      ) {
        const r = im(this.options);
        r.data !== void 0 &&
          (this.setData(r.data, { updatedAt: r.dataUpdatedAt, manual: !0 }),
          (this.#t = r));
      }
    }
    optionalRemove() {
      !this.observers.length &&
        this.state.fetchStatus === "idle" &&
        this.#n.remove(this);
    }
    setData(n, r) {
      const s = mf(this.state.data, n, this.options);
      return (
        this.#s({
          data: s,
          type: "success",
          dataUpdatedAt: r?.updatedAt,
          manual: r?.manual,
        }),
        s
      );
    }
    setState(n, r) {
      this.#s({ type: "setState", state: n, setStateOptions: r });
    }
    cancel(n) {
      const r = this.#a?.promise;
      return (this.#a?.cancel(n), r ? r.then(_t).catch(_t) : Promise.resolve());
    }
    destroy() {
      (super.destroy(), this.cancel({ silent: !0 }));
    }
    reset() {
      (this.destroy(), this.setState(this.#t));
    }
    isActive() {
      return this.observers.some((n) => cn(n.options.enabled, this) !== !1);
    }
    isDisabled() {
      return this.getObserversCount() > 0
        ? !this.isActive()
        : this.options.queryFn === Ft ||
            this.state.dataUpdateCount + this.state.errorUpdateCount === 0;
    }
    isStatic() {
      return this.getObserversCount() > 0
        ? this.observers.some((n) => Ba(n.options.staleTime, this) === "static")
        : !1;
    }
    isStale() {
      return this.getObserversCount() > 0
        ? this.observers.some((n) => n.getCurrentResult().isStale)
        : this.state.data === void 0 || this.state.isInvalidated;
    }
    isStaleByTime(n = 0) {
      return this.state.data === void 0
        ? !0
        : n === "static"
          ? !1
          : this.state.isInvalidated
            ? !0
            : !f0(this.state.dataUpdatedAt, n);
    }
    onFocus() {
      (this.observers
        .find((r) => r.shouldFetchOnWindowFocus())
        ?.refetch({ cancelRefetch: !1 }),
        this.#a?.continue());
    }
    onOnline() {
      (this.observers
        .find((r) => r.shouldFetchOnReconnect())
        ?.refetch({ cancelRefetch: !1 }),
        this.#a?.continue());
    }
    addObserver(n) {
      this.observers.includes(n) ||
        (this.observers.push(n),
        this.clearGcTimeout(),
        this.#n.notify({ type: "observerAdded", query: this, observer: n }));
    }
    removeObserver(n) {
      this.observers.includes(n) &&
        ((this.observers = this.observers.filter((r) => r !== n)),
        this.observers.length ||
          (this.#a &&
            (this.#l ? this.#a.cancel({ revert: !0 }) : this.#a.cancelRetry()),
          this.scheduleGc()),
        this.#n.notify({ type: "observerRemoved", query: this, observer: n }));
    }
    getObserversCount() {
      return this.observers.length;
    }
    invalidate() {
      this.state.isInvalidated || this.#s({ type: "invalidate" });
    }
    async fetch(n, r) {
      if (
        this.state.fetchStatus !== "idle" &&
        this.#a?.status() !== "rejected"
      ) {
        if (this.state.data !== void 0 && r?.cancelRefetch)
          this.cancel({ silent: !0 });
        else if (this.#a) return (this.#a.continueRetry(), this.#a.promise);
      }
      if ((n && this.setOptions(n), !this.options.queryFn)) {
        const h = this.observers.find((p) => p.options.queryFn);
        h && this.setOptions(h.options);
      }
      const s = new AbortController(),
        l = (h) => {
          Object.defineProperty(h, "signal", {
            enumerable: !0,
            get: () => ((this.#l = !0), s.signal),
          });
        },
        c = () => {
          const h = d0(this.options, r),
            m = (() => {
              const x = {
                client: this.#r,
                queryKey: this.queryKey,
                meta: this.meta,
              };
              return (l(x), x);
            })();
          return (
            (this.#l = !1),
            this.options.persister ? this.options.persister(h, m, this) : h(m)
          );
        },
        d = (() => {
          const h = {
            fetchOptions: r,
            options: this.options,
            queryKey: this.queryKey,
            client: this.#r,
            state: this.state,
            fetchFn: c,
          };
          return (l(h), h);
        })();
      (this.options.behavior?.onFetch(d, this),
        (this.#e = this.state),
        (this.state.fetchStatus === "idle" ||
          this.state.fetchMeta !== d.fetchOptions?.meta) &&
          this.#s({ type: "fetch", meta: d.fetchOptions?.meta }),
        (this.#a = g0({
          initialPromise: r?.initialPromise,
          fn: d.fetchFn,
          onCancel: (h) => {
            (h instanceof vf &&
              h.revert &&
              this.setState({ ...this.#e, fetchStatus: "idle" }),
              s.abort());
          },
          onFail: (h, p) => {
            this.#s({ type: "failed", failureCount: h, error: p });
          },
          onPause: () => {
            this.#s({ type: "pause" });
          },
          onContinue: () => {
            this.#s({ type: "continue" });
          },
          retry: d.options.retry,
          retryDelay: d.options.retryDelay,
          networkMode: d.options.networkMode,
          canRun: () => !0,
        })));
      try {
        const h = await this.#a.start();
        if (h === void 0)
          throw new Error(`${this.queryHash} data is undefined`);
        return (
          this.setData(h),
          this.#n.config.onSuccess?.(h, this),
          this.#n.config.onSettled?.(h, this.state.error, this),
          h
        );
      } catch (h) {
        if (h instanceof vf) {
          if (h.silent) return this.#a.promise;
          if (h.revert) {
            if (this.state.data === void 0) throw h;
            return this.state.data;
          }
        }
        throw (
          this.#s({ type: "error", error: h }),
          this.#n.config.onError?.(h, this),
          this.#n.config.onSettled?.(this.state.data, h, this),
          h
        );
      } finally {
        this.scheduleGc();
      }
    }
    #s(n) {
      const r = (s) => {
        switch (n.type) {
          case "failed":
            return {
              ...s,
              fetchFailureCount: n.failureCount,
              fetchFailureReason: n.error,
            };
          case "pause":
            return { ...s, fetchStatus: "paused" };
          case "continue":
            return { ...s, fetchStatus: "fetching" };
          case "fetch":
            return {
              ...s,
              ...y0(s.data, this.options),
              fetchMeta: n.meta ?? null,
            };
          case "success":
            const l = {
              ...s,
              data: n.data,
              dataUpdateCount: s.dataUpdateCount + 1,
              dataUpdatedAt: n.dataUpdatedAt ?? Date.now(),
              error: null,
              isInvalidated: !1,
              status: "success",
              ...(!n.manual && {
                fetchStatus: "idle",
                fetchFailureCount: 0,
                fetchFailureReason: null,
              }),
            };
            return ((this.#e = n.manual ? l : void 0), l);
          case "error":
            const c = n.error;
            return {
              ...s,
              error: c,
              errorUpdateCount: s.errorUpdateCount + 1,
              errorUpdatedAt: Date.now(),
              fetchFailureCount: s.fetchFailureCount + 1,
              fetchFailureReason: c,
              fetchStatus: "idle",
              status: "error",
            };
          case "invalidate":
            return { ...s, isInvalidated: !0 };
          case "setState":
            return { ...s, ...n.state };
        }
      };
      ((this.state = r(this.state)),
        We.batch(() => {
          (this.observers.forEach((s) => {
            s.onQueryUpdate();
          }),
            this.#n.notify({ query: this, type: "updated", action: n }));
        }));
    }
  };
function y0(n, r) {
  return {
    fetchFailureCount: 0,
    fetchFailureReason: null,
    fetchStatus: p0(r.networkMode) ? "fetching" : "paused",
    ...(n === void 0 && { error: null, status: "pending" }),
  };
}
function im(n) {
  const r =
      typeof n.initialData == "function" ? n.initialData() : n.initialData,
    s = r !== void 0,
    l = s
      ? typeof n.initialDataUpdatedAt == "function"
        ? n.initialDataUpdatedAt()
        : n.initialDataUpdatedAt
      : 0;
  return {
    data: r,
    dataUpdateCount: 0,
    dataUpdatedAt: s ? (l ?? Date.now()) : 0,
    error: null,
    errorUpdateCount: 0,
    errorUpdatedAt: 0,
    fetchFailureCount: 0,
    fetchFailureReason: null,
    fetchMeta: null,
    isInvalidated: !1,
    status: s ? "success" : "pending",
    fetchStatus: "idle",
  };
}
var Hs = class extends vr {
  constructor(n, r) {
    (super(),
      (this.options = r),
      (this.#t = n),
      (this.#s = null),
      (this.#l = yf()),
      this.bindMethods(),
      this.setOptions(r));
  }
  #t;
  #e = void 0;
  #n = void 0;
  #r = void 0;
  #a;
  #i;
  #l;
  #s;
  #h;
  #f;
  #d;
  #c;
  #u;
  #o;
  #g = new Set();
  bindMethods() {
    this.refetch = this.refetch.bind(this);
  }
  onSubscribe() {
    this.listeners.size === 1 &&
      (this.#e.addObserver(this),
      sm(this.#e, this.options) ? this.#p() : this.updateResult(),
      this.#b());
  }
  onUnsubscribe() {
    this.hasListeners() || this.destroy();
  }
  shouldFetchOnReconnect() {
    return bf(this.#e, this.options, this.options.refetchOnReconnect);
  }
  shouldFetchOnWindowFocus() {
    return bf(this.#e, this.options, this.options.refetchOnWindowFocus);
  }
  destroy() {
    ((this.listeners = new Set()),
      this.#x(),
      this.#w(),
      this.#e.removeObserver(this));
  }
  setOptions(n) {
    const r = this.options,
      s = this.#e;
    if (
      ((this.options = this.#t.defaultQueryOptions(n)),
      this.options.enabled !== void 0 &&
        typeof this.options.enabled != "boolean" &&
        typeof this.options.enabled != "function" &&
        typeof cn(this.options.enabled, this.#e) != "boolean")
    )
      throw new Error(
        "Expected enabled to be a boolean or a callback that returns a boolean",
      );
    (this.#S(),
      this.#e.setOptions(this.options),
      r._defaulted &&
        !ws(this.options, r) &&
        this.#t
          .getQueryCache()
          .notify({
            type: "observerOptionsUpdated",
            query: this.#e,
            observer: this,
          }));
    const l = this.hasListeners();
    (l && lm(this.#e, s, this.options, r) && this.#p(),
      this.updateResult(),
      l &&
        (this.#e !== s ||
          cn(this.options.enabled, this.#e) !== cn(r.enabled, this.#e) ||
          Ba(this.options.staleTime, this.#e) !== Ba(r.staleTime, this.#e)) &&
        this.#m());
    const c = this.#y();
    l &&
      (this.#e !== s ||
        cn(this.options.enabled, this.#e) !== cn(r.enabled, this.#e) ||
        c !== this.#o) &&
      this.#v(c);
  }
  getOptimisticResult(n) {
    const r = this.#t.getQueryCache().build(this.#t, n),
      s = this.createResult(r, n);
    return (
      Z1(this, s) &&
        ((this.#r = s), (this.#i = this.options), (this.#a = this.#e.state)),
      s
    );
  }
  getCurrentResult() {
    return this.#r;
  }
  trackResult(n, r) {
    return new Proxy(n, {
      get: (s, l) => (
        this.trackProp(l),
        r?.(l),
        l === "promise" &&
          !this.options.experimental_prefetchInRender &&
          this.#l.status === "pending" &&
          this.#l.reject(
            new Error(
              "experimental_prefetchInRender feature flag is not enabled",
            ),
          ),
        Reflect.get(s, l)
      ),
    });
  }
  trackProp(n) {
    this.#g.add(n);
  }
  getCurrentQuery() {
    return this.#e;
  }
  refetch({ ...n } = {}) {
    return this.fetch({ ...n });
  }
  fetchOptimistic(n) {
    const r = this.#t.defaultQueryOptions(n),
      s = this.#t.getQueryCache().build(this.#t, r);
    return s.fetch().then(() => this.createResult(s, r));
  }
  fetch(n) {
    return this.#p({ ...n, cancelRefetch: n.cancelRefetch ?? !0 }).then(
      () => (this.updateResult(), this.#r),
    );
  }
  #p(n) {
    this.#S();
    let r = this.#e.fetch(this.options, n);
    return (n?.throwOnError || (r = r.catch(_t)), r);
  }
  #m() {
    this.#x();
    const n = Ba(this.options.staleTime, this.#e);
    if (gr || this.#r.isStale || !pf(n)) return;
    const s = f0(this.#r.dataUpdatedAt, n) + 1;
    this.#c = pr.setTimeout(() => {
      this.#r.isStale || this.updateResult();
    }, s);
  }
  #y() {
    return (
      (typeof this.options.refetchInterval == "function"
        ? this.options.refetchInterval(this.#e)
        : this.options.refetchInterval) ?? !1
    );
  }
  #v(n) {
    (this.#w(),
      (this.#o = n),
      !(
        gr ||
        cn(this.options.enabled, this.#e) === !1 ||
        !pf(this.#o) ||
        this.#o === 0
      ) &&
        (this.#u = pr.setInterval(() => {
          (this.options.refetchIntervalInBackground || Gf.isFocused()) &&
            this.#p();
        }, this.#o)));
  }
  #b() {
    (this.#m(), this.#v(this.#y()));
  }
  #x() {
    this.#c && (pr.clearTimeout(this.#c), (this.#c = void 0));
  }
  #w() {
    this.#u && (pr.clearInterval(this.#u), (this.#u = void 0));
  }
  createResult(n, r) {
    const s = this.#e,
      l = this.options,
      c = this.#r,
      f = this.#a,
      d = this.#i,
      p = n !== s ? n.state : this.#n,
      { state: m } = n;
    let x = { ...m },
      v = !1,
      w;
    if (r._optimisticResults) {
      const P = this.hasListeners(),
        J = !P && sm(n, r),
        ee = P && lm(n, s, r, l);
      ((J || ee) && (x = { ...x, ...y0(m.data, n.options) }),
        r._optimisticResults === "isRestoring" && (x.fetchStatus = "idle"));
    }
    let { error: _, errorUpdatedAt: H, status: O } = x;
    w = x.data;
    let B = !1;
    if (r.placeholderData !== void 0 && w === void 0 && O === "pending") {
      let P;
      (c?.isPlaceholderData && r.placeholderData === d?.placeholderData
        ? ((P = c.data), (B = !0))
        : (P =
            typeof r.placeholderData == "function"
              ? r.placeholderData(this.#d?.state.data, this.#d)
              : r.placeholderData),
        P !== void 0 && ((O = "success"), (w = mf(c?.data, P, r)), (v = !0)));
    }
    if (r.select && w !== void 0 && !B)
      if (c && w === f?.data && r.select === this.#h) w = this.#f;
      else
        try {
          ((this.#h = r.select),
            (w = r.select(w)),
            (w = mf(c?.data, w, r)),
            (this.#f = w),
            (this.#s = null));
        } catch (P) {
          this.#s = P;
        }
    this.#s && ((_ = this.#s), (w = this.#f), (H = Date.now()), (O = "error"));
    const q = x.fetchStatus === "fetching",
      F = O === "pending",
      W = O === "error",
      te = F && q,
      K = w !== void 0,
      j = {
        status: O,
        fetchStatus: x.fetchStatus,
        isPending: F,
        isSuccess: O === "success",
        isError: W,
        isInitialLoading: te,
        isLoading: te,
        data: w,
        dataUpdatedAt: x.dataUpdatedAt,
        error: _,
        errorUpdatedAt: H,
        failureCount: x.fetchFailureCount,
        failureReason: x.fetchFailureReason,
        errorUpdateCount: x.errorUpdateCount,
        isFetched: x.dataUpdateCount > 0 || x.errorUpdateCount > 0,
        isFetchedAfterMount:
          x.dataUpdateCount > p.dataUpdateCount ||
          x.errorUpdateCount > p.errorUpdateCount,
        isFetching: q,
        isRefetching: q && !F,
        isLoadingError: W && !K,
        isPaused: x.fetchStatus === "paused",
        isPlaceholderData: v,
        isRefetchError: W && K,
        isStale: Yf(n, r),
        refetch: this.refetch,
        promise: this.#l,
        isEnabled: cn(r.enabled, n) !== !1,
      };
    if (this.options.experimental_prefetchInRender) {
      const P = (ae) => {
          j.status === "error"
            ? ae.reject(j.error)
            : j.data !== void 0 && ae.resolve(j.data);
        },
        J = () => {
          const ae = (this.#l = j.promise = yf());
          P(ae);
        },
        ee = this.#l;
      switch (ee.status) {
        case "pending":
          n.queryHash === s.queryHash && P(ee);
          break;
        case "fulfilled":
          (j.status === "error" || j.data !== ee.value) && J();
          break;
        case "rejected":
          (j.status !== "error" || j.error !== ee.reason) && J();
          break;
      }
    }
    return j;
  }
  updateResult() {
    const n = this.#r,
      r = this.createResult(this.#e, this.options);
    if (
      ((this.#a = this.#e.state),
      (this.#i = this.options),
      this.#a.data !== void 0 && (this.#d = this.#e),
      ws(r, n))
    )
      return;
    this.#r = r;
    const s = () => {
      if (!n) return !0;
      const { notifyOnChangeProps: l } = this.options,
        c = typeof l == "function" ? l() : l;
      if (c === "all" || (!c && !this.#g.size)) return !0;
      const f = new Set(c ?? this.#g);
      return (
        this.options.throwOnError && f.add("error"),
        Object.keys(this.#r).some((d) => {
          const h = d;
          return this.#r[h] !== n[h] && f.has(h);
        })
      );
    };
    this.#A({ listeners: s() });
  }
  #S() {
    const n = this.#t.getQueryCache().build(this.#t, this.options);
    if (n === this.#e) return;
    const r = this.#e;
    ((this.#e = n),
      (this.#n = n.state),
      this.hasListeners() && (r?.removeObserver(this), n.addObserver(this)));
  }
  onQueryUpdate() {
    (this.updateResult(), this.hasListeners() && this.#b());
  }
  #A(n) {
    We.batch(() => {
      (n.listeners &&
        this.listeners.forEach((r) => {
          r(this.#r);
        }),
        this.#t
          .getQueryCache()
          .notify({ query: this.#e, type: "observerResultsUpdated" }));
    });
  }
};
function X1(n, r) {
  return (
    cn(r.enabled, n) !== !1 &&
    n.state.data === void 0 &&
    !(n.state.status === "error" && r.retryOnMount === !1)
  );
}
function sm(n, r) {
  return X1(n, r) || (n.state.data !== void 0 && bf(n, r, r.refetchOnMount));
}
function bf(n, r, s) {
  if (cn(r.enabled, n) !== !1 && Ba(r.staleTime, n) !== "static") {
    const l = typeof s == "function" ? s(n) : s;
    return l === "always" || (l !== !1 && Yf(n, r));
  }
  return !1;
}
function lm(n, r, s, l) {
  return (
    (n !== r || cn(l.enabled, n) === !1) &&
    (!s.suspense || n.state.status !== "error") &&
    Yf(n, s)
  );
}
function Yf(n, r) {
  return cn(r.enabled, n) !== !1 && n.isStaleByTime(Ba(r.staleTime, n));
}
function Z1(n, r) {
  return !ws(n.getCurrentResult(), r);
}
function fo(n) {
  return {
    onFetch: (r, s) => {
      const l = r.options,
        c = r.fetchOptions?.meta?.fetchMore?.direction,
        f = r.state.data?.pages || [],
        d = r.state.data?.pageParams || [];
      let h = { pages: [], pageParams: [] },
        p = 0;
      const m = async () => {
        let x = !1;
        const v = (H) => {
            Object.defineProperty(H, "signal", {
              enumerable: !0,
              get: () => (
                r.signal.aborted
                  ? (x = !0)
                  : r.signal.addEventListener("abort", () => {
                      x = !0;
                    }),
                r.signal
              ),
            });
          },
          w = d0(r.options, r.fetchOptions),
          _ = async (H, O, B) => {
            if (x) return Promise.reject();
            if (O == null && H.pages.length) return Promise.resolve(H);
            const F = (() => {
                const X = {
                  client: r.client,
                  queryKey: r.queryKey,
                  pageParam: O,
                  direction: B ? "backward" : "forward",
                  meta: r.options.meta,
                };
                return (v(X), X);
              })(),
              W = await w(F),
              { maxPages: te } = r.options,
              K = B ? P1 : q1;
            return {
              pages: K(H.pages, W, te),
              pageParams: K(H.pageParams, O, te),
            };
          };
        if (c && f.length) {
          const H = c === "backward",
            O = H ? v0 : xf,
            B = { pages: f, pageParams: d },
            q = O(l, B);
          h = await _(B, q, H);
        } else {
          const H = n ?? f.length;
          do {
            const O = p === 0 ? (d[0] ?? l.initialPageParam) : xf(l, h);
            if (p > 0 && O == null) break;
            ((h = await _(h, O)), p++);
          } while (p < H);
        }
        return h;
      };
      r.options.persister
        ? (r.fetchFn = () =>
            r.options.persister?.(
              m,
              {
                client: r.client,
                queryKey: r.queryKey,
                meta: r.options.meta,
                signal: r.signal,
              },
              s,
            ))
        : (r.fetchFn = m);
    },
  };
}
function xf(n, { pages: r, pageParams: s }) {
  const l = r.length - 1;
  return r.length > 0 ? n.getNextPageParam(r[l], r, s[l], s) : void 0;
}
function v0(n, { pages: r, pageParams: s }) {
  return r.length > 0 ? n.getPreviousPageParam?.(r[0], r, s[0], s) : void 0;
}
function I1(n, r) {
  return r ? xf(n, r) != null : !1;
}
function F1(n, r) {
  return !r || !n.getPreviousPageParam ? !1 : v0(n, r) != null;
}
var b0 = class extends Hs {
    constructor(n, r) {
      super(n, r);
    }
    bindMethods() {
      (super.bindMethods(),
        (this.fetchNextPage = this.fetchNextPage.bind(this)),
        (this.fetchPreviousPage = this.fetchPreviousPage.bind(this)));
    }
    setOptions(n) {
      super.setOptions({ ...n, behavior: fo() });
    }
    getOptimisticResult(n) {
      return ((n.behavior = fo()), super.getOptimisticResult(n));
    }
    fetchNextPage(n) {
      return this.fetch({
        ...n,
        meta: { fetchMore: { direction: "forward" } },
      });
    }
    fetchPreviousPage(n) {
      return this.fetch({
        ...n,
        meta: { fetchMore: { direction: "backward" } },
      });
    }
    createResult(n, r) {
      const { state: s } = n,
        l = super.createResult(n, r),
        { isFetching: c, isRefetching: f, isError: d, isRefetchError: h } = l,
        p = s.fetchMeta?.fetchMore?.direction,
        m = d && p === "forward",
        x = c && p === "forward",
        v = d && p === "backward",
        w = c && p === "backward";
      return {
        ...l,
        fetchNextPage: this.fetchNextPage,
        fetchPreviousPage: this.fetchPreviousPage,
        hasNextPage: I1(r, s.data),
        hasPreviousPage: F1(r, s.data),
        isFetchNextPageError: m,
        isFetchingNextPage: x,
        isFetchPreviousPageError: v,
        isFetchingPreviousPage: w,
        isRefetchError: h && !m && !v,
        isRefetching: f && !x && !w,
      };
    }
  },
  J1 = class extends m0 {
    #t;
    #e;
    #n;
    #r;
    constructor(n) {
      (super(),
        (this.#t = n.client),
        (this.mutationId = n.mutationId),
        (this.#n = n.mutationCache),
        (this.#e = []),
        (this.state = n.state || x0()),
        this.setOptions(n.options),
        this.scheduleGc());
    }
    setOptions(n) {
      ((this.options = n), this.updateGcTime(this.options.gcTime));
    }
    get meta() {
      return this.options.meta;
    }
    addObserver(n) {
      this.#e.includes(n) ||
        (this.#e.push(n),
        this.clearGcTimeout(),
        this.#n.notify({ type: "observerAdded", mutation: this, observer: n }));
    }
    removeObserver(n) {
      ((this.#e = this.#e.filter((r) => r !== n)),
        this.scheduleGc(),
        this.#n.notify({
          type: "observerRemoved",
          mutation: this,
          observer: n,
        }));
    }
    optionalRemove() {
      this.#e.length ||
        (this.state.status === "pending"
          ? this.scheduleGc()
          : this.#n.remove(this));
    }
    continue() {
      return this.#r?.continue() ?? this.execute(this.state.variables);
    }
    async execute(n) {
      const r = () => {
          this.#a({ type: "continue" });
        },
        s = {
          client: this.#t,
          meta: this.options.meta,
          mutationKey: this.options.mutationKey,
        };
      this.#r = g0({
        fn: () =>
          this.options.mutationFn
            ? this.options.mutationFn(n, s)
            : Promise.reject(new Error("No mutationFn found")),
        onFail: (f, d) => {
          this.#a({ type: "failed", failureCount: f, error: d });
        },
        onPause: () => {
          this.#a({ type: "pause" });
        },
        onContinue: r,
        retry: this.options.retry ?? 0,
        retryDelay: this.options.retryDelay,
        networkMode: this.options.networkMode,
        canRun: () => this.#n.canRun(this),
      });
      const l = this.state.status === "pending",
        c = !this.#r.canStart();
      try {
        if (l) r();
        else {
          (this.#a({ type: "pending", variables: n, isPaused: c }),
            await this.#n.config.onMutate?.(n, this, s));
          const d = await this.options.onMutate?.(n, s);
          d !== this.state.context &&
            this.#a({ type: "pending", context: d, variables: n, isPaused: c });
        }
        const f = await this.#r.start();
        return (
          await this.#n.config.onSuccess?.(f, n, this.state.context, this, s),
          await this.options.onSuccess?.(f, n, this.state.context, s),
          await this.#n.config.onSettled?.(
            f,
            null,
            this.state.variables,
            this.state.context,
            this,
            s,
          ),
          await this.options.onSettled?.(f, null, n, this.state.context, s),
          this.#a({ type: "success", data: f }),
          f
        );
      } catch (f) {
        try {
          throw (
            await this.#n.config.onError?.(f, n, this.state.context, this, s),
            await this.options.onError?.(f, n, this.state.context, s),
            await this.#n.config.onSettled?.(
              void 0,
              f,
              this.state.variables,
              this.state.context,
              this,
              s,
            ),
            await this.options.onSettled?.(void 0, f, n, this.state.context, s),
            f
          );
        } finally {
          this.#a({ type: "error", error: f });
        }
      } finally {
        this.#n.runNext(this);
      }
    }
    #a(n) {
      const r = (s) => {
        switch (n.type) {
          case "failed":
            return {
              ...s,
              failureCount: n.failureCount,
              failureReason: n.error,
            };
          case "pause":
            return { ...s, isPaused: !0 };
          case "continue":
            return { ...s, isPaused: !1 };
          case "pending":
            return {
              ...s,
              context: n.context,
              data: void 0,
              failureCount: 0,
              failureReason: null,
              error: null,
              isPaused: n.isPaused,
              status: "pending",
              variables: n.variables,
              submittedAt: Date.now(),
            };
          case "success":
            return {
              ...s,
              data: n.data,
              failureCount: 0,
              failureReason: null,
              error: null,
              status: "success",
              isPaused: !1,
            };
          case "error":
            return {
              ...s,
              data: void 0,
              error: n.error,
              failureCount: s.failureCount + 1,
              failureReason: n.error,
              isPaused: !1,
              status: "error",
            };
        }
      };
      ((this.state = r(this.state)),
        We.batch(() => {
          (this.#e.forEach((s) => {
            s.onMutationUpdate(n);
          }),
            this.#n.notify({ mutation: this, type: "updated", action: n }));
        }));
    }
  };
function x0() {
  return {
    context: void 0,
    data: void 0,
    error: null,
    failureCount: 0,
    failureReason: null,
    isPaused: !1,
    status: "idle",
    variables: void 0,
    submittedAt: 0,
  };
}
var W1 = class extends vr {
  constructor(n = {}) {
    (super(),
      (this.config = n),
      (this.#t = new Set()),
      (this.#e = new Map()),
      (this.#n = 0));
  }
  #t;
  #e;
  #n;
  build(n, r, s) {
    const l = new J1({
      client: n,
      mutationCache: this,
      mutationId: ++this.#n,
      options: n.defaultMutationOptions(r),
      state: s,
    });
    return (this.add(l), l);
  }
  add(n) {
    this.#t.add(n);
    const r = Il(n);
    if (typeof r == "string") {
      const s = this.#e.get(r);
      s ? s.push(n) : this.#e.set(r, [n]);
    }
    this.notify({ type: "added", mutation: n });
  }
  remove(n) {
    if (this.#t.delete(n)) {
      const r = Il(n);
      if (typeof r == "string") {
        const s = this.#e.get(r);
        if (s)
          if (s.length > 1) {
            const l = s.indexOf(n);
            l !== -1 && s.splice(l, 1);
          } else s[0] === n && this.#e.delete(r);
      }
    }
    this.notify({ type: "removed", mutation: n });
  }
  canRun(n) {
    const r = Il(n);
    if (typeof r == "string") {
      const l = this.#e.get(r)?.find((c) => c.state.status === "pending");
      return !l || l === n;
    } else return !0;
  }
  runNext(n) {
    const r = Il(n);
    return typeof r == "string"
      ? (this.#e
          .get(r)
          ?.find((l) => l !== n && l.state.isPaused)
          ?.continue() ?? Promise.resolve())
      : Promise.resolve();
  }
  clear() {
    We.batch(() => {
      (this.#t.forEach((n) => {
        this.notify({ type: "removed", mutation: n });
      }),
        this.#t.clear(),
        this.#e.clear());
    });
  }
  getAll() {
    return Array.from(this.#t);
  }
  find(n) {
    const r = { exact: !0, ...n };
    return this.getAll().find((s) => nm(r, s));
  }
  findAll(n = {}) {
    return this.getAll().filter((r) => nm(n, r));
  }
  notify(n) {
    We.batch(() => {
      this.listeners.forEach((r) => {
        r(n);
      });
    });
  }
  resumePausedMutations() {
    const n = this.getAll().filter((r) => r.state.isPaused);
    return We.batch(() => Promise.all(n.map((r) => r.continue().catch(_t))));
  }
};
function Il(n) {
  return n.options.scope?.id;
}
var $1 = class extends vr {
  #t;
  #e = void 0;
  #n;
  #r;
  constructor(r, s) {
    (super(), (this.#t = r), this.setOptions(s), this.bindMethods(), this.#a());
  }
  bindMethods() {
    ((this.mutate = this.mutate.bind(this)),
      (this.reset = this.reset.bind(this)));
  }
  setOptions(r) {
    const s = this.options;
    ((this.options = this.#t.defaultMutationOptions(r)),
      ws(this.options, s) ||
        this.#t
          .getMutationCache()
          .notify({
            type: "observerOptionsUpdated",
            mutation: this.#n,
            observer: this,
          }),
      s?.mutationKey &&
      this.options.mutationKey &&
      Ua(s.mutationKey) !== Ua(this.options.mutationKey)
        ? this.reset()
        : this.#n?.state.status === "pending" &&
          this.#n.setOptions(this.options));
  }
  onUnsubscribe() {
    this.hasListeners() || this.#n?.removeObserver(this);
  }
  onMutationUpdate(r) {
    (this.#a(), this.#i(r));
  }
  getCurrentResult() {
    return this.#e;
  }
  reset() {
    (this.#n?.removeObserver(this), (this.#n = void 0), this.#a(), this.#i());
  }
  mutate(r, s) {
    return (
      (this.#r = s),
      this.#n?.removeObserver(this),
      (this.#n = this.#t.getMutationCache().build(this.#t, this.options)),
      this.#n.addObserver(this),
      this.#n.execute(r)
    );
  }
  #a() {
    const r = this.#n?.state ?? x0();
    this.#e = {
      ...r,
      isPending: r.status === "pending",
      isSuccess: r.status === "success",
      isError: r.status === "error",
      isIdle: r.status === "idle",
      mutate: this.mutate,
      reset: this.reset,
    };
  }
  #i(r) {
    We.batch(() => {
      if (this.#r && this.hasListeners()) {
        const s = this.#e.variables,
          l = this.#e.context,
          c = {
            client: this.#t,
            meta: this.options.meta,
            mutationKey: this.options.mutationKey,
          };
        r?.type === "success"
          ? (this.#r.onSuccess?.(r.data, s, l, c),
            this.#r.onSettled?.(r.data, null, s, l, c))
          : r?.type === "error" &&
            (this.#r.onError?.(r.error, s, l, c),
            this.#r.onSettled?.(void 0, r.error, s, l, c));
      }
      this.listeners.forEach((s) => {
        s(this.#e);
      });
    });
  }
};
function om(n, r) {
  const s = new Set(r);
  return n.filter((l) => !s.has(l));
}
function ex(n, r, s) {
  const l = n.slice(0);
  return ((l[r] = s), l);
}
var tx = class extends vr {
    #t;
    #e;
    #n;
    #r;
    #a;
    #i;
    #l;
    #s;
    #h = [];
    constructor(n, r, s) {
      (super(),
        (this.#t = n),
        (this.#r = s),
        (this.#n = []),
        (this.#a = []),
        (this.#e = []),
        this.setQueries(r));
    }
    onSubscribe() {
      this.listeners.size === 1 &&
        this.#a.forEach((n) => {
          n.subscribe((r) => {
            this.#u(n, r);
          });
        });
    }
    onUnsubscribe() {
      this.listeners.size || this.destroy();
    }
    destroy() {
      ((this.listeners = new Set()),
        this.#a.forEach((n) => {
          n.destroy();
        }));
    }
    setQueries(n, r) {
      ((this.#n = n),
        (this.#r = r),
        We.batch(() => {
          const s = this.#a,
            l = this.#c(this.#n);
          ((this.#h = l),
            l.forEach((x) => x.observer.setOptions(x.defaultedQueryOptions)));
          const c = l.map((x) => x.observer),
            f = c.map((x) => x.getCurrentResult()),
            d = s.length !== c.length,
            h = c.some((x, v) => x !== s[v]),
            p = d || h,
            m = p
              ? !0
              : f.some((x, v) => {
                  const w = this.#e[v];
                  return !w || !ws(x, w);
                });
          (!p && !m) ||
            (p && (this.#a = c),
            (this.#e = f),
            this.hasListeners() &&
              (p &&
                (om(s, c).forEach((x) => {
                  x.destroy();
                }),
                om(c, s).forEach((x) => {
                  x.subscribe((v) => {
                    this.#u(x, v);
                  });
                })),
              this.#o()));
        }));
    }
    getCurrentResult() {
      return this.#e;
    }
    getQueries() {
      return this.#a.map((n) => n.getCurrentQuery());
    }
    getObservers() {
      return this.#a;
    }
    getOptimisticResult(n, r) {
      const s = this.#c(n),
        l = s.map((c) =>
          c.observer.getOptimisticResult(c.defaultedQueryOptions),
        );
      return [l, (c) => this.#d(c ?? l, r), () => this.#f(l, s)];
    }
    #f(n, r) {
      return r.map((s, l) => {
        const c = n[l];
        return s.defaultedQueryOptions.notifyOnChangeProps
          ? c
          : s.observer.trackResult(c, (f) => {
              r.forEach((d) => {
                d.observer.trackProp(f);
              });
            });
      });
    }
    #d(n, r) {
      return r
        ? ((!this.#i || this.#e !== this.#s || r !== this.#l) &&
            ((this.#l = r), (this.#s = this.#e), (this.#i = Qf(this.#i, r(n)))),
          this.#i)
        : n;
    }
    #c(n) {
      const r = new Map(this.#a.map((l) => [l.options.queryHash, l])),
        s = [];
      return (
        n.forEach((l) => {
          const c = this.#t.defaultQueryOptions(l),
            f = r.get(c.queryHash);
          f
            ? s.push({ defaultedQueryOptions: c, observer: f })
            : s.push({
                defaultedQueryOptions: c,
                observer: new Hs(this.#t, c),
              });
        }),
        s
      );
    }
    #u(n, r) {
      const s = this.#a.indexOf(n);
      s !== -1 && ((this.#e = ex(this.#e, s, r)), this.#o());
    }
    #o() {
      if (this.hasListeners()) {
        const n = this.#i,
          r = this.#f(this.#e, this.#h),
          s = this.#d(r, this.#r?.combine);
        n !== s &&
          We.batch(() => {
            this.listeners.forEach((l) => {
              l(this.#e);
            });
          });
      }
    }
  },
  nx = class extends vr {
    constructor(n = {}) {
      (super(), (this.config = n), (this.#t = new Map()));
    }
    #t;
    build(n, r, s) {
      const l = r.queryKey,
        c = r.queryHash ?? Lf(l, r);
      let f = this.get(c);
      return (
        f ||
          ((f = new V1({
            client: n,
            queryKey: l,
            queryHash: c,
            options: n.defaultQueryOptions(r),
            state: s,
            defaultOptions: n.getQueryDefaults(l),
          })),
          this.add(f)),
        f
      );
    }
    add(n) {
      this.#t.has(n.queryHash) ||
        (this.#t.set(n.queryHash, n), this.notify({ type: "added", query: n }));
    }
    remove(n) {
      const r = this.#t.get(n.queryHash);
      r &&
        (n.destroy(),
        r === n && this.#t.delete(n.queryHash),
        this.notify({ type: "removed", query: n }));
    }
    clear() {
      We.batch(() => {
        this.getAll().forEach((n) => {
          this.remove(n);
        });
      });
    }
    get(n) {
      return this.#t.get(n);
    }
    getAll() {
      return [...this.#t.values()];
    }
    find(n) {
      const r = { exact: !0, ...n };
      return this.getAll().find((s) => tm(r, s));
    }
    findAll(n = {}) {
      const r = this.getAll();
      return Object.keys(n).length > 0 ? r.filter((s) => tm(n, s)) : r;
    }
    notify(n) {
      We.batch(() => {
        this.listeners.forEach((r) => {
          r(n);
        });
      });
    }
    onFocus() {
      We.batch(() => {
        this.getAll().forEach((n) => {
          n.onFocus();
        });
      });
    }
    onOnline() {
      We.batch(() => {
        this.getAll().forEach((n) => {
          n.onOnline();
        });
      });
    }
  },
  ax = class {
    #t;
    #e;
    #n;
    #r;
    #a;
    #i;
    #l;
    #s;
    constructor(n = {}) {
      ((this.#t = n.queryCache || new nx()),
        (this.#e = n.mutationCache || new W1()),
        (this.#n = n.defaultOptions || {}),
        (this.#r = new Map()),
        (this.#a = new Map()),
        (this.#i = 0));
    }
    mount() {
      (this.#i++,
        this.#i === 1 &&
          ((this.#l = Gf.subscribe(async (n) => {
            n && (await this.resumePausedMutations(), this.#t.onFocus());
          })),
          (this.#s = uo.subscribe(async (n) => {
            n && (await this.resumePausedMutations(), this.#t.onOnline());
          }))));
    }
    unmount() {
      (this.#i--,
        this.#i === 0 &&
          (this.#l?.(), (this.#l = void 0), this.#s?.(), (this.#s = void 0)));
    }
    isFetching(n) {
      return this.#t.findAll({ ...n, fetchStatus: "fetching" }).length;
    }
    isMutating(n) {
      return this.#e.findAll({ ...n, status: "pending" }).length;
    }
    getQueryData(n) {
      const r = this.defaultQueryOptions({ queryKey: n });
      return this.#t.get(r.queryHash)?.state.data;
    }
    ensureQueryData(n) {
      const r = this.defaultQueryOptions(n),
        s = this.#t.build(this, r),
        l = s.state.data;
      return l === void 0
        ? this.fetchQuery(n)
        : (n.revalidateIfStale &&
            s.isStaleByTime(Ba(r.staleTime, s)) &&
            this.prefetchQuery(r),
          Promise.resolve(l));
    }
    getQueriesData(n) {
      return this.#t.findAll(n).map(({ queryKey: r, state: s }) => {
        const l = s.data;
        return [r, l];
      });
    }
    setQueryData(n, r, s) {
      const l = this.defaultQueryOptions({ queryKey: n }),
        f = this.#t.get(l.queryHash)?.state.data,
        d = z1(r, f);
      if (d !== void 0)
        return this.#t.build(this, l).setData(d, { ...s, manual: !0 });
    }
    setQueriesData(n, r, s) {
      return We.batch(() =>
        this.#t
          .findAll(n)
          .map(({ queryKey: l }) => [l, this.setQueryData(l, r, s)]),
      );
    }
    getQueryState(n) {
      const r = this.defaultQueryOptions({ queryKey: n });
      return this.#t.get(r.queryHash)?.state;
    }
    removeQueries(n) {
      const r = this.#t;
      We.batch(() => {
        r.findAll(n).forEach((s) => {
          r.remove(s);
        });
      });
    }
    resetQueries(n, r) {
      const s = this.#t;
      return We.batch(
        () => (
          s.findAll(n).forEach((l) => {
            l.reset();
          }),
          this.refetchQueries({ type: "active", ...n }, r)
        ),
      );
    }
    cancelQueries(n, r = {}) {
      const s = { revert: !0, ...r },
        l = We.batch(() => this.#t.findAll(n).map((c) => c.cancel(s)));
      return Promise.all(l).then(_t).catch(_t);
    }
    invalidateQueries(n, r = {}) {
      return We.batch(
        () => (
          this.#t.findAll(n).forEach((s) => {
            s.invalidate();
          }),
          n?.refetchType === "none"
            ? Promise.resolve()
            : this.refetchQueries(
                { ...n, type: n?.refetchType ?? n?.type ?? "active" },
                r,
              )
        ),
      );
    }
    refetchQueries(n, r = {}) {
      const s = { ...r, cancelRefetch: r.cancelRefetch ?? !0 },
        l = We.batch(() =>
          this.#t
            .findAll(n)
            .filter((c) => !c.isDisabled() && !c.isStatic())
            .map((c) => {
              let f = c.fetch(void 0, s);
              return (
                s.throwOnError || (f = f.catch(_t)),
                c.state.fetchStatus === "paused" ? Promise.resolve() : f
              );
            }),
        );
      return Promise.all(l).then(_t);
    }
    fetchQuery(n) {
      const r = this.defaultQueryOptions(n);
      r.retry === void 0 && (r.retry = !1);
      const s = this.#t.build(this, r);
      return s.isStaleByTime(Ba(r.staleTime, s))
        ? s.fetch(r)
        : Promise.resolve(s.state.data);
    }
    prefetchQuery(n) {
      return this.fetchQuery(n).then(_t).catch(_t);
    }
    fetchInfiniteQuery(n) {
      return ((n.behavior = fo(n.pages)), this.fetchQuery(n));
    }
    prefetchInfiniteQuery(n) {
      return this.fetchInfiniteQuery(n).then(_t).catch(_t);
    }
    ensureInfiniteQueryData(n) {
      return ((n.behavior = fo(n.pages)), this.ensureQueryData(n));
    }
    resumePausedMutations() {
      return uo.isOnline()
        ? this.#e.resumePausedMutations()
        : Promise.resolve();
    }
    getQueryCache() {
      return this.#t;
    }
    getMutationCache() {
      return this.#e;
    }
    getDefaultOptions() {
      return this.#n;
    }
    setDefaultOptions(n) {
      this.#n = n;
    }
    setQueryDefaults(n, r) {
      this.#r.set(Ua(n), { queryKey: n, defaultOptions: r });
    }
    getQueryDefaults(n) {
      const r = [...this.#r.values()],
        s = {};
      return (
        r.forEach((l) => {
          xs(n, l.queryKey) && Object.assign(s, l.defaultOptions);
        }),
        s
      );
    }
    setMutationDefaults(n, r) {
      this.#a.set(Ua(n), { mutationKey: n, defaultOptions: r });
    }
    getMutationDefaults(n) {
      const r = [...this.#a.values()],
        s = {};
      return (
        r.forEach((l) => {
          xs(n, l.mutationKey) && Object.assign(s, l.defaultOptions);
        }),
        s
      );
    }
    defaultQueryOptions(n) {
      if (n._defaulted) return n;
      const r = {
        ...this.#n.queries,
        ...this.getQueryDefaults(n.queryKey),
        ...n,
        _defaulted: !0,
      };
      return (
        r.queryHash || (r.queryHash = Lf(r.queryKey, r)),
        r.refetchOnReconnect === void 0 &&
          (r.refetchOnReconnect = r.networkMode !== "always"),
        r.throwOnError === void 0 && (r.throwOnError = !!r.suspense),
        !r.networkMode && r.persister && (r.networkMode = "offlineFirst"),
        r.queryFn === Ft && (r.enabled = !1),
        r
      );
    }
    defaultMutationOptions(n) {
      return n?._defaulted
        ? n
        : {
            ...this.#n.mutations,
            ...(n?.mutationKey && this.getMutationDefaults(n.mutationKey)),
            ...n,
            _defaulted: !0,
          };
    }
    clear() {
      (this.#t.clear(), this.#e.clear());
    }
  },
  Zu = { exports: {} },
  Ae = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var cm;
function rx() {
  if (cm) return Ae;
  cm = 1;
  var n = Symbol.for("react.transitional.element"),
    r = Symbol.for("react.portal"),
    s = Symbol.for("react.fragment"),
    l = Symbol.for("react.strict_mode"),
    c = Symbol.for("react.profiler"),
    f = Symbol.for("react.consumer"),
    d = Symbol.for("react.context"),
    h = Symbol.for("react.forward_ref"),
    p = Symbol.for("react.suspense"),
    m = Symbol.for("react.memo"),
    x = Symbol.for("react.lazy"),
    v = Symbol.for("react.activity"),
    w = Symbol.iterator;
  function _(S) {
    return S === null || typeof S != "object"
      ? null
      : ((S = (w && S[w]) || S["@@iterator"]),
        typeof S == "function" ? S : null);
  }
  var H = {
      isMounted: function () {
        return !1;
      },
      enqueueForceUpdate: function () {},
      enqueueReplaceState: function () {},
      enqueueSetState: function () {},
    },
    O = Object.assign,
    B = {};
  function q(S, Q, N) {
    ((this.props = S),
      (this.context = Q),
      (this.refs = B),
      (this.updater = N || H));
  }
  ((q.prototype.isReactComponent = {}),
    (q.prototype.setState = function (S, Q) {
      if (typeof S != "object" && typeof S != "function" && S != null)
        throw Error(
          "takes an object of state variables to update or a function which returns an object of state variables.",
        );
      this.updater.enqueueSetState(this, S, Q, "setState");
    }),
    (q.prototype.forceUpdate = function (S) {
      this.updater.enqueueForceUpdate(this, S, "forceUpdate");
    }));
  function F() {}
  F.prototype = q.prototype;
  function W(S, Q, N) {
    ((this.props = S),
      (this.context = Q),
      (this.refs = B),
      (this.updater = N || H));
  }
  var te = (W.prototype = new F());
  ((te.constructor = W), O(te, q.prototype), (te.isPureReactComponent = !0));
  var K = Array.isArray;
  function X() {}
  var j = { H: null, A: null, T: null, S: null },
    P = Object.prototype.hasOwnProperty;
  function J(S, Q, N) {
    var Y = N.ref;
    return {
      $$typeof: n,
      type: S,
      key: Q,
      ref: Y !== void 0 ? Y : null,
      props: N,
    };
  }
  function ee(S, Q) {
    return J(S.type, Q, S.props);
  }
  function ae(S) {
    return typeof S == "object" && S !== null && S.$$typeof === n;
  }
  function ne(S) {
    var Q = { "=": "=0", ":": "=2" };
    return (
      "$" +
      S.replace(/[=:]/g, function (N) {
        return Q[N];
      })
    );
  }
  var ue = /\/+/g;
  function le(S, Q) {
    return typeof S == "object" && S !== null && S.key != null
      ? ne("" + S.key)
      : Q.toString(36);
  }
  function de(S) {
    switch (S.status) {
      case "fulfilled":
        return S.value;
      case "rejected":
        throw S.reason;
      default:
        switch (
          (typeof S.status == "string"
            ? S.then(X, X)
            : ((S.status = "pending"),
              S.then(
                function (Q) {
                  S.status === "pending" &&
                    ((S.status = "fulfilled"), (S.value = Q));
                },
                function (Q) {
                  S.status === "pending" &&
                    ((S.status = "rejected"), (S.reason = Q));
                },
              )),
          S.status)
        ) {
          case "fulfilled":
            return S.value;
          case "rejected":
            throw S.reason;
        }
    }
    throw S;
  }
  function C(S, Q, N, Y, $) {
    var fe = typeof S;
    (fe === "undefined" || fe === "boolean") && (S = null);
    var oe = !1;
    if (S === null) oe = !0;
    else
      switch (fe) {
        case "bigint":
        case "string":
        case "number":
          oe = !0;
          break;
        case "object":
          switch (S.$$typeof) {
            case n:
            case r:
              oe = !0;
              break;
            case x:
              return ((oe = S._init), C(oe(S._payload), Q, N, Y, $));
          }
      }
    if (oe)
      return (
        ($ = $(S)),
        (oe = Y === "" ? "." + le(S, 0) : Y),
        K($)
          ? ((N = ""),
            oe != null && (N = oe.replace(ue, "$&/") + "/"),
            C($, Q, N, "", function (Ie) {
              return Ie;
            }))
          : $ != null &&
            (ae($) &&
              ($ = ee(
                $,
                N +
                  ($.key == null || (S && S.key === $.key)
                    ? ""
                    : ("" + $.key).replace(ue, "$&/") + "/") +
                  oe,
              )),
            Q.push($)),
        1
      );
    oe = 0;
    var be = Y === "" ? "." : Y + ":";
    if (K(S))
      for (var Oe = 0; Oe < S.length; Oe++)
        ((Y = S[Oe]), (fe = be + le(Y, Oe)), (oe += C(Y, Q, N, fe, $)));
    else if (((Oe = _(S)), typeof Oe == "function"))
      for (S = Oe.call(S), Oe = 0; !(Y = S.next()).done;)
        ((Y = Y.value), (fe = be + le(Y, Oe++)), (oe += C(Y, Q, N, fe, $)));
    else if (fe === "object") {
      if (typeof S.then == "function") return C(de(S), Q, N, Y, $);
      throw (
        (Q = String(S)),
        Error(
          "Objects are not valid as a React child (found: " +
            (Q === "[object Object]"
              ? "object with keys {" + Object.keys(S).join(", ") + "}"
              : Q) +
            "). If you meant to render a collection of children, use an array instead.",
        )
      );
    }
    return oe;
  }
  function U(S, Q, N) {
    if (S == null) return S;
    var Y = [],
      $ = 0;
    return (
      C(S, Y, "", "", function (fe) {
        return Q.call(N, fe, $++);
      }),
      Y
    );
  }
  function R(S) {
    if (S._status === -1) {
      var Q = S._result;
      ((Q = Q()),
        Q.then(
          function (N) {
            (S._status === 0 || S._status === -1) &&
              ((S._status = 1), (S._result = N));
          },
          function (N) {
            (S._status === 0 || S._status === -1) &&
              ((S._status = 2), (S._result = N));
          },
        ),
        S._status === -1 && ((S._status = 0), (S._result = Q)));
    }
    if (S._status === 1) return S._result.default;
    throw S._result;
  }
  var ie =
      typeof reportError == "function"
        ? reportError
        : function (S) {
            if (
              typeof window == "object" &&
              typeof window.ErrorEvent == "function"
            ) {
              var Q = new window.ErrorEvent("error", {
                bubbles: !0,
                cancelable: !0,
                message:
                  typeof S == "object" &&
                  S !== null &&
                  typeof S.message == "string"
                    ? String(S.message)
                    : String(S),
                error: S,
              });
              if (!window.dispatchEvent(Q)) return;
            } else if (
              typeof process == "object" &&
              typeof process.emit == "function"
            ) {
              process.emit("uncaughtException", S);
              return;
            }
            console.error(S);
          },
    he = {
      map: U,
      forEach: function (S, Q, N) {
        U(
          S,
          function () {
            Q.apply(this, arguments);
          },
          N,
        );
      },
      count: function (S) {
        var Q = 0;
        return (
          U(S, function () {
            Q++;
          }),
          Q
        );
      },
      toArray: function (S) {
        return (
          U(S, function (Q) {
            return Q;
          }) || []
        );
      },
      only: function (S) {
        if (!ae(S))
          throw Error(
            "React.Children.only expected to receive a single React element child.",
          );
        return S;
      },
    };
  return (
    (Ae.Activity = v),
    (Ae.Children = he),
    (Ae.Component = q),
    (Ae.Fragment = s),
    (Ae.Profiler = c),
    (Ae.PureComponent = W),
    (Ae.StrictMode = l),
    (Ae.Suspense = p),
    (Ae.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = j),
    (Ae.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function (S) {
        return j.H.useMemoCache(S);
      },
    }),
    (Ae.cache = function (S) {
      return function () {
        return S.apply(null, arguments);
      };
    }),
    (Ae.cacheSignal = function () {
      return null;
    }),
    (Ae.cloneElement = function (S, Q, N) {
      if (S == null)
        throw Error(
          "The argument must be a React element, but you passed " + S + ".",
        );
      var Y = O({}, S.props),
        $ = S.key;
      if (Q != null)
        for (fe in (Q.key !== void 0 && ($ = "" + Q.key), Q))
          !P.call(Q, fe) ||
            fe === "key" ||
            fe === "__self" ||
            fe === "__source" ||
            (fe === "ref" && Q.ref === void 0) ||
            (Y[fe] = Q[fe]);
      var fe = arguments.length - 2;
      if (fe === 1) Y.children = N;
      else if (1 < fe) {
        for (var oe = Array(fe), be = 0; be < fe; be++)
          oe[be] = arguments[be + 2];
        Y.children = oe;
      }
      return J(S.type, $, Y);
    }),
    (Ae.createContext = function (S) {
      return (
        (S = {
          $$typeof: d,
          _currentValue: S,
          _currentValue2: S,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
        }),
        (S.Provider = S),
        (S.Consumer = { $$typeof: f, _context: S }),
        S
      );
    }),
    (Ae.createElement = function (S, Q, N) {
      var Y,
        $ = {},
        fe = null;
      if (Q != null)
        for (Y in (Q.key !== void 0 && (fe = "" + Q.key), Q))
          P.call(Q, Y) &&
            Y !== "key" &&
            Y !== "__self" &&
            Y !== "__source" &&
            ($[Y] = Q[Y]);
      var oe = arguments.length - 2;
      if (oe === 1) $.children = N;
      else if (1 < oe) {
        for (var be = Array(oe), Oe = 0; Oe < oe; Oe++)
          be[Oe] = arguments[Oe + 2];
        $.children = be;
      }
      if (S && S.defaultProps)
        for (Y in ((oe = S.defaultProps), oe))
          $[Y] === void 0 && ($[Y] = oe[Y]);
      return J(S, fe, $);
    }),
    (Ae.createRef = function () {
      return { current: null };
    }),
    (Ae.forwardRef = function (S) {
      return { $$typeof: h, render: S };
    }),
    (Ae.isValidElement = ae),
    (Ae.lazy = function (S) {
      return { $$typeof: x, _payload: { _status: -1, _result: S }, _init: R };
    }),
    (Ae.memo = function (S, Q) {
      return { $$typeof: m, type: S, compare: Q === void 0 ? null : Q };
    }),
    (Ae.startTransition = function (S) {
      var Q = j.T,
        N = {};
      j.T = N;
      try {
        var Y = S(),
          $ = j.S;
        ($ !== null && $(N, Y),
          typeof Y == "object" &&
            Y !== null &&
            typeof Y.then == "function" &&
            Y.then(X, ie));
      } catch (fe) {
        ie(fe);
      } finally {
        (Q !== null && N.types !== null && (Q.types = N.types), (j.T = Q));
      }
    }),
    (Ae.unstable_useCacheRefresh = function () {
      return j.H.useCacheRefresh();
    }),
    (Ae.use = function (S) {
      return j.H.use(S);
    }),
    (Ae.useActionState = function (S, Q, N) {
      return j.H.useActionState(S, Q, N);
    }),
    (Ae.useCallback = function (S, Q) {
      return j.H.useCallback(S, Q);
    }),
    (Ae.useContext = function (S) {
      return j.H.useContext(S);
    }),
    (Ae.useDebugValue = function () {}),
    (Ae.useDeferredValue = function (S, Q) {
      return j.H.useDeferredValue(S, Q);
    }),
    (Ae.useEffect = function (S, Q) {
      return j.H.useEffect(S, Q);
    }),
    (Ae.useEffectEvent = function (S) {
      return j.H.useEffectEvent(S);
    }),
    (Ae.useId = function () {
      return j.H.useId();
    }),
    (Ae.useImperativeHandle = function (S, Q, N) {
      return j.H.useImperativeHandle(S, Q, N);
    }),
    (Ae.useInsertionEffect = function (S, Q) {
      return j.H.useInsertionEffect(S, Q);
    }),
    (Ae.useLayoutEffect = function (S, Q) {
      return j.H.useLayoutEffect(S, Q);
    }),
    (Ae.useMemo = function (S, Q) {
      return j.H.useMemo(S, Q);
    }),
    (Ae.useOptimistic = function (S, Q) {
      return j.H.useOptimistic(S, Q);
    }),
    (Ae.useReducer = function (S, Q, N) {
      return j.H.useReducer(S, Q, N);
    }),
    (Ae.useRef = function (S) {
      return j.H.useRef(S);
    }),
    (Ae.useState = function (S) {
      return j.H.useState(S);
    }),
    (Ae.useSyncExternalStore = function (S, Q, N) {
      return j.H.useSyncExternalStore(S, Q, N);
    }),
    (Ae.useTransition = function () {
      return j.H.useTransition();
    }),
    (Ae.version = "19.2.1"),
    Ae
  );
}
var um;
function bo() {
  return (um || ((um = 1), (Zu.exports = rx())), Zu.exports);
}
var E = bo();
const re = u0(E),
  w0 = j1({ __proto__: null, default: re }, [E]);
var S0 = E.createContext(void 0),
  js = (n) => {
    const r = E.useContext(S0);
    if (n) return n;
    if (!r)
      throw new Error("No QueryClient set, use QueryClientProvider to set one");
    return r;
  },
  ix = ({ client: n, children: r }) => (
    E.useEffect(
      () => (
        n.mount(),
        () => {
          n.unmount();
        }
      ),
      [n],
    ),
    y.jsx(S0.Provider, { value: n, children: r })
  ),
  A0 = E.createContext(!1),
  _0 = () => E.useContext(A0);
A0.Provider;
function sx() {
  let n = !1;
  return {
    clearReset: () => {
      n = !1;
    },
    reset: () => {
      n = !0;
    },
    isReset: () => n,
  };
}
var lx = E.createContext(sx()),
  O0 = () => E.useContext(lx),
  C0 = (n, r) => {
    (n.suspense || n.throwOnError || n.experimental_prefetchInRender) &&
      (r.isReset() || (n.retryOnMount = !1));
  },
  E0 = (n) => {
    E.useEffect(() => {
      n.clearReset();
    }, [n]);
  },
  T0 = ({
    result: n,
    errorResetBoundary: r,
    throwOnError: s,
    query: l,
    suspense: c,
  }) =>
    n.isError &&
    !r.isReset() &&
    !n.isFetching &&
    l &&
    ((c && n.data === void 0) || h0(s, [n.error, l])),
  Kf = (n, r) => r.state.data === void 0,
  H0 = (n) => {
    if (n.suspense) {
      const s = (c) => (c === "static" ? c : Math.max(c ?? 1e3, 1e3)),
        l = n.staleTime;
      ((n.staleTime = typeof l == "function" ? (...c) => s(l(...c)) : s(l)),
        typeof n.gcTime == "number" && (n.gcTime = Math.max(n.gcTime, 1e3)));
    }
  },
  j0 = (n, r) => n.isLoading && n.isFetching && !r,
  wf = (n, r) => n?.suspense && r.isPending,
  ho = (n, r, s) =>
    r.fetchOptimistic(n).catch(() => {
      s.clearReset();
    });
function k0({ queries: n, ...r }, s) {
  const l = js(s),
    c = _0(),
    f = O0(),
    d = E.useMemo(
      () =>
        n.map((O) => {
          const B = l.defaultQueryOptions(O);
          return ((B._optimisticResults = c ? "isRestoring" : "optimistic"), B);
        }),
      [n, l, c],
    );
  (d.forEach((O) => {
    (H0(O), C0(O, f));
  }),
    E0(f));
  const [h] = E.useState(() => new tx(l, d, r)),
    [p, m, x] = h.getOptimisticResult(d, r.combine),
    v = !c && r.subscribed !== !1;
  (E.useSyncExternalStore(
    E.useCallback((O) => (v ? h.subscribe(We.batchCalls(O)) : _t), [h, v]),
    () => h.getCurrentResult(),
    () => h.getCurrentResult(),
  ),
    E.useEffect(() => {
      h.setQueries(d, r);
    }, [d, r, h]));
  const _ = p.some((O, B) => wf(d[B], O))
    ? p.flatMap((O, B) => {
        const q = d[B];
        if (q) {
          const F = new Hs(l, q);
          if (wf(q, O)) return ho(q, F, f);
          j0(O, c) && ho(q, F, f);
        }
        return [];
      })
    : [];
  if (_.length > 0) throw Promise.all(_);
  const H = p.find((O, B) => {
    const q = d[B];
    return (
      q &&
      T0({
        result: O,
        errorResetBoundary: f,
        throwOnError: q.throwOnError,
        query: l.getQueryCache().get(q.queryHash),
        suspense: q.suspense,
      })
    );
  });
  if (H?.error) throw H.error;
  return m(x());
}
function xo(n, r, s) {
  const l = _0(),
    c = O0(),
    f = js(s),
    d = f.defaultQueryOptions(n);
  (f.getDefaultOptions().queries?._experimental_beforeQuery?.(d),
    (d._optimisticResults = l ? "isRestoring" : "optimistic"),
    H0(d),
    C0(d, c),
    E0(c));
  const h = !f.getQueryCache().get(d.queryHash),
    [p] = E.useState(() => new r(f, d)),
    m = p.getOptimisticResult(d),
    x = !l && n.subscribed !== !1;
  if (
    (E.useSyncExternalStore(
      E.useCallback(
        (v) => {
          const w = x ? p.subscribe(We.batchCalls(v)) : _t;
          return (p.updateResult(), w);
        },
        [p, x],
      ),
      () => p.getCurrentResult(),
      () => p.getCurrentResult(),
    ),
    E.useEffect(() => {
      p.setOptions(d);
    }, [d, p]),
    wf(d, m))
  )
    throw ho(d, p, c);
  if (
    T0({
      result: m,
      errorResetBoundary: c,
      throwOnError: d.throwOnError,
      query: f.getQueryCache().get(d.queryHash),
      suspense: d.suspense,
    })
  )
    throw m.error;
  return (
    f.getDefaultOptions().queries?._experimental_afterQuery?.(d, m),
    d.experimental_prefetchInRender &&
      !gr &&
      j0(m, l) &&
      (h ? ho(d, p, c) : f.getQueryCache().get(d.queryHash)?.promise)
        ?.catch(_t)
        .finally(() => {
          p.updateResult();
        }),
    d.notifyOnChangeProps ? m : p.trackResult(m)
  );
}
function ox(n, r) {
  return xo(n, Hs, r);
}
function cx(n, r) {
  return xo(
    {
      ...n,
      enabled: !0,
      suspense: !0,
      throwOnError: Kf,
      placeholderData: void 0,
    },
    Hs,
    r,
  );
}
function ux(n, r) {
  return xo({ ...n, enabled: !0, suspense: !0, throwOnError: Kf }, b0, r);
}
function fx(n, r) {
  return k0(
    {
      ...n,
      queries: n.queries.map((s) => ({
        ...s,
        suspense: !0,
        throwOnError: Kf,
        enabled: !0,
        placeholderData: void 0,
      })),
    },
    r,
  );
}
function dx(n, r) {
  const s = js(r);
  s.getQueryState(n.queryKey) || s.prefetchQuery(n);
}
function hx(n, r) {
  const s = js(r);
  s.getQueryState(n.queryKey) || s.prefetchInfiniteQuery(n);
}
function px(n, r) {
  const s = js(r),
    [l] = E.useState(() => new $1(s, n));
  E.useEffect(() => {
    l.setOptions(n);
  }, [l, n]);
  const c = E.useSyncExternalStore(
      E.useCallback((d) => l.subscribe(We.batchCalls(d)), [l]),
      () => l.getCurrentResult(),
      () => l.getCurrentResult(),
    ),
    f = E.useCallback(
      (d, h) => {
        l.mutate(d, h).catch(_t);
      },
      [l],
    );
  if (c.error && h0(l.options.throwOnError, [c.error])) throw c.error;
  return { ...c, mutate: f, mutateAsync: c.mutate };
}
function gx(n, r) {
  return xo(n, b0, r);
}
function mr(n) {
  return !!n && !Array.isArray(n) && typeof n == "object";
}
const mx = typeof Symbol == "function" && !!Symbol.asyncIterator;
function R0(n) {
  return mx && mr(n) && Symbol.asyncIterator in n;
}
var yx = Object.create,
  D0 = Object.defineProperty,
  vx = Object.getOwnPropertyDescriptor,
  M0 = Object.getOwnPropertyNames,
  bx = Object.getPrototypeOf,
  xx = Object.prototype.hasOwnProperty,
  ks = (n, r) =>
    function () {
      return (
        r || (0, n[M0(n)[0]])((r = { exports: {} }).exports, r),
        r.exports
      );
    },
  wx = (n, r, s, l) => {
    if ((r && typeof r == "object") || typeof r == "function")
      for (var c = M0(r), f = 0, d = c.length, h; f < d; f++)
        ((h = c[f]),
          !xx.call(n, h) &&
            h !== s &&
            D0(n, h, {
              get: ((p) => r[p]).bind(null, h),
              enumerable: !(l = vx(r, h)) || l.enumerable,
            }));
    return n;
  },
  wo = (n, r, s) => (
    (s = n != null ? yx(bx(n)) : {}),
    wx(D0(s, "default", { value: n, enumerable: !0 }), n)
  );
const N0 = () => {},
  fm = (n) => {
    Object.freeze && Object.freeze(n);
  };
function z0(n, r, s) {
  var l;
  const c = r.join(".");
  return (
    ((l = s[c]) !== null && l !== void 0) ||
      (s[c] = new Proxy(N0, {
        get(f, d) {
          if (!(typeof d != "string" || d === "then"))
            return z0(n, [...r, d], s);
        },
        apply(f, d, h) {
          const p = r[r.length - 1];
          let m = { args: h, path: r };
          return (
            p === "call"
              ? (m = {
                  args: h.length >= 2 ? [h[1]] : [],
                  path: r.slice(0, -1),
                })
              : p === "apply" &&
                (m = { args: h.length >= 2 ? h[1] : [], path: r.slice(0, -1) }),
            fm(m.args),
            fm(m.path),
            n(m)
          );
        },
      })),
    s[c]
  );
}
const So = (n) => z0(n, [], Object.create(null)),
  Vf = (n) =>
    new Proxy(N0, {
      get(r, s) {
        if (s !== "then") return n(s);
      },
    });
var B0 = ks({
    "../../node_modules/.pnpm/@oxc-project+runtime@0.72.2/node_modules/@oxc-project/runtime/src/helpers/typeof.js"(
      n,
      r,
    ) {
      function s(l) {
        "@babel/helpers - typeof";
        return (
          (r.exports = s =
            typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
              ? function (c) {
                  return typeof c;
                }
              : function (c) {
                  return c &&
                    typeof Symbol == "function" &&
                    c.constructor === Symbol &&
                    c !== Symbol.prototype
                    ? "symbol"
                    : typeof c;
                }),
          (r.exports.__esModule = !0),
          (r.exports.default = r.exports),
          s(l)
        );
      }
      ((r.exports = s),
        (r.exports.__esModule = !0),
        (r.exports.default = r.exports));
    },
  }),
  Sx = ks({
    "../../node_modules/.pnpm/@oxc-project+runtime@0.72.2/node_modules/@oxc-project/runtime/src/helpers/toPrimitive.js"(
      n,
      r,
    ) {
      var s = B0().default;
      function l(c, f) {
        if (s(c) != "object" || !c) return c;
        var d = c[Symbol.toPrimitive];
        if (d !== void 0) {
          var h = d.call(c, f || "default");
          if (s(h) != "object") return h;
          throw new TypeError("@@toPrimitive must return a primitive value.");
        }
        return (f === "string" ? String : Number)(c);
      }
      ((r.exports = l),
        (r.exports.__esModule = !0),
        (r.exports.default = r.exports));
    },
  }),
  Ax = ks({
    "../../node_modules/.pnpm/@oxc-project+runtime@0.72.2/node_modules/@oxc-project/runtime/src/helpers/toPropertyKey.js"(
      n,
      r,
    ) {
      var s = B0().default,
        l = Sx();
      function c(f) {
        var d = l(f, "string");
        return s(d) == "symbol" ? d : d + "";
      }
      ((r.exports = c),
        (r.exports.__esModule = !0),
        (r.exports.default = r.exports));
    },
  }),
  U0 = ks({
    "../../node_modules/.pnpm/@oxc-project+runtime@0.72.2/node_modules/@oxc-project/runtime/src/helpers/defineProperty.js"(
      n,
      r,
    ) {
      var s = Ax();
      function l(c, f, d) {
        return (
          (f = s(f)) in c
            ? Object.defineProperty(c, f, {
                value: d,
                enumerable: !0,
                configurable: !0,
                writable: !0,
              })
            : (c[f] = d),
          c
        );
      }
      ((r.exports = l),
        (r.exports.__esModule = !0),
        (r.exports.default = r.exports));
    },
  }),
  Xf = ks({
    "../../node_modules/.pnpm/@oxc-project+runtime@0.72.2/node_modules/@oxc-project/runtime/src/helpers/objectSpread2.js"(
      n,
      r,
    ) {
      var s = U0();
      function l(f, d) {
        var h = Object.keys(f);
        if (Object.getOwnPropertySymbols) {
          var p = Object.getOwnPropertySymbols(f);
          (d &&
            (p = p.filter(function (m) {
              return Object.getOwnPropertyDescriptor(f, m).enumerable;
            })),
            h.push.apply(h, p));
        }
        return h;
      }
      function c(f) {
        for (var d = 1; d < arguments.length; d++) {
          var h = arguments[d] != null ? arguments[d] : {};
          d % 2
            ? l(Object(h), !0).forEach(function (p) {
                s(f, p, h[p]);
              })
            : Object.getOwnPropertyDescriptors
              ? Object.defineProperties(f, Object.getOwnPropertyDescriptors(h))
              : l(Object(h)).forEach(function (p) {
                  Object.defineProperty(
                    f,
                    p,
                    Object.getOwnPropertyDescriptor(h, p),
                  );
                });
        }
        return f;
      }
      ((r.exports = c),
        (r.exports.__esModule = !0),
        (r.exports.default = r.exports));
    },
  });
wo(Xf());
wo(U0());
var Fl = wo(Xf());
function _x(n, r) {
  if ("error" in n) {
    const l = r.deserialize(n.error);
    return {
      ok: !1,
      error: (0, Fl.default)((0, Fl.default)({}, n), {}, { error: l }),
    };
  }
  return {
    ok: !0,
    result: (0, Fl.default)(
      (0, Fl.default)({}, n.result),
      (!n.result.type || n.result.type === "data") && {
        type: "data",
        data: r.deserialize(n.result.data),
      },
    ),
  };
}
var Iu = class extends Error {
  constructor() {
    super("Unable to transform response from server");
  }
};
function Ox(n, r) {
  let s;
  try {
    s = _x(n, r);
  } catch {
    throw new Iu();
  }
  if (!s.ok && (!mr(s.error.error) || typeof s.error.error.code != "number"))
    throw new Iu();
  if (s.ok && !mr(s.result)) throw new Iu();
  return s;
}
wo(Xf());
function Ao(n) {
  const r = {
    subscribe(s) {
      let l = null,
        c = !1,
        f = !1,
        d = !1;
      function h() {
        if (l === null) {
          d = !0;
          return;
        }
        f || ((f = !0), typeof l == "function" ? l() : l && l.unsubscribe());
      }
      return (
        (l = n({
          next(p) {
            var m;
            c || (m = s.next) === null || m === void 0 || m.call(s, p);
          },
          error(p) {
            var m;
            c ||
              ((c = !0),
              (m = s.error) === null || m === void 0 || m.call(s, p),
              h());
          },
          complete() {
            var p;
            c ||
              ((c = !0),
              (p = s.complete) === null || p === void 0 || p.call(s),
              h());
          },
        })),
        d && h(),
        { unsubscribe: h }
      );
    },
    pipe(...s) {
      return s.reduce(Cx, r);
    },
  };
  return r;
}
function Cx(n, r) {
  return r(n);
}
function Ex(n) {
  const r = new AbortController();
  return new Promise((l, c) => {
    let f = !1;
    function d() {
      f || ((f = !0), h.unsubscribe());
    }
    r.signal.addEventListener("abort", () => {
      c(r.signal.reason);
    });
    const h = n.subscribe({
      next(p) {
        ((f = !0), l(p), d());
      },
      error(p) {
        c(p);
      },
      complete() {
        (r.abort(), d());
      },
    });
  });
}
var Tx = Object.create,
  q0 = Object.defineProperty,
  Hx = Object.getOwnPropertyDescriptor,
  P0 = Object.getOwnPropertyNames,
  jx = Object.getPrototypeOf,
  kx = Object.prototype.hasOwnProperty,
  Qa = (n, r) =>
    function () {
      return (
        r || (0, n[P0(n)[0]])((r = { exports: {} }).exports, r),
        r.exports
      );
    },
  Rx = (n, r, s, l) => {
    if ((r && typeof r == "object") || typeof r == "function")
      for (var c = P0(r), f = 0, d = c.length, h; f < d; f++)
        ((h = c[f]),
          !kx.call(n, h) &&
            h !== s &&
            q0(n, h, {
              get: ((p) => r[p]).bind(null, h),
              enumerable: !(l = Hx(r, h)) || l.enumerable,
            }));
    return n;
  },
  br = (n, r, s) => (
    (s = n != null ? Tx(jx(n)) : {}),
    Rx(
      r || !n || !n.__esModule
        ? q0(s, "default", { value: n, enumerable: !0 })
        : s,
      n,
    )
  ),
  Dx = Qa({
    "../../node_modules/.pnpm/@oxc-project+runtime@0.72.2/node_modules/@oxc-project/runtime/src/helpers/objectWithoutPropertiesLoose.js"(
      n,
      r,
    ) {
      function s(l, c) {
        if (l == null) return {};
        var f = {};
        for (var d in l)
          if ({}.hasOwnProperty.call(l, d)) {
            if (c.includes(d)) continue;
            f[d] = l[d];
          }
        return f;
      }
      ((r.exports = s),
        (r.exports.__esModule = !0),
        (r.exports.default = r.exports));
    },
  }),
  Mx = Qa({
    "../../node_modules/.pnpm/@oxc-project+runtime@0.72.2/node_modules/@oxc-project/runtime/src/helpers/objectWithoutProperties.js"(
      n,
      r,
    ) {
      var s = Dx();
      function l(c, f) {
        if (c == null) return {};
        var d,
          h,
          p = s(c, f);
        if (Object.getOwnPropertySymbols) {
          var m = Object.getOwnPropertySymbols(c);
          for (h = 0; h < m.length; h++)
            ((d = m[h]),
              f.includes(d) ||
                ({}.propertyIsEnumerable.call(c, d) && (p[d] = c[d])));
        }
        return p;
      }
      ((r.exports = l),
        (r.exports.__esModule = !0),
        (r.exports.default = r.exports));
    },
  }),
  L0 = Qa({
    "../../node_modules/.pnpm/@oxc-project+runtime@0.72.2/node_modules/@oxc-project/runtime/src/helpers/typeof.js"(
      n,
      r,
    ) {
      function s(l) {
        "@babel/helpers - typeof";
        return (
          (r.exports = s =
            typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
              ? function (c) {
                  return typeof c;
                }
              : function (c) {
                  return c &&
                    typeof Symbol == "function" &&
                    c.constructor === Symbol &&
                    c !== Symbol.prototype
                    ? "symbol"
                    : typeof c;
                }),
          (r.exports.__esModule = !0),
          (r.exports.default = r.exports),
          s(l)
        );
      }
      ((r.exports = s),
        (r.exports.__esModule = !0),
        (r.exports.default = r.exports));
    },
  }),
  Nx = Qa({
    "../../node_modules/.pnpm/@oxc-project+runtime@0.72.2/node_modules/@oxc-project/runtime/src/helpers/toPrimitive.js"(
      n,
      r,
    ) {
      var s = L0().default;
      function l(c, f) {
        if (s(c) != "object" || !c) return c;
        var d = c[Symbol.toPrimitive];
        if (d !== void 0) {
          var h = d.call(c, f || "default");
          if (s(h) != "object") return h;
          throw new TypeError("@@toPrimitive must return a primitive value.");
        }
        return (f === "string" ? String : Number)(c);
      }
      ((r.exports = l),
        (r.exports.__esModule = !0),
        (r.exports.default = r.exports));
    },
  }),
  zx = Qa({
    "../../node_modules/.pnpm/@oxc-project+runtime@0.72.2/node_modules/@oxc-project/runtime/src/helpers/toPropertyKey.js"(
      n,
      r,
    ) {
      var s = L0().default,
        l = Nx();
      function c(f) {
        var d = l(f, "string");
        return s(d) == "symbol" ? d : d + "";
      }
      ((r.exports = c),
        (r.exports.__esModule = !0),
        (r.exports.default = r.exports));
    },
  }),
  Bx = Qa({
    "../../node_modules/.pnpm/@oxc-project+runtime@0.72.2/node_modules/@oxc-project/runtime/src/helpers/defineProperty.js"(
      n,
      r,
    ) {
      var s = zx();
      function l(c, f, d) {
        return (
          (f = s(f)) in c
            ? Object.defineProperty(c, f, {
                value: d,
                enumerable: !0,
                configurable: !0,
                writable: !0,
              })
            : (c[f] = d),
          c
        );
      }
      ((r.exports = l),
        (r.exports.__esModule = !0),
        (r.exports.default = r.exports));
    },
  }),
  Rs = Qa({
    "../../node_modules/.pnpm/@oxc-project+runtime@0.72.2/node_modules/@oxc-project/runtime/src/helpers/objectSpread2.js"(
      n,
      r,
    ) {
      var s = Bx();
      function l(f, d) {
        var h = Object.keys(f);
        if (Object.getOwnPropertySymbols) {
          var p = Object.getOwnPropertySymbols(f);
          (d &&
            (p = p.filter(function (m) {
              return Object.getOwnPropertyDescriptor(f, m).enumerable;
            })),
            h.push.apply(h, p));
        }
        return h;
      }
      function c(f) {
        for (var d = 1; d < arguments.length; d++) {
          var h = arguments[d] != null ? arguments[d] : {};
          d % 2
            ? l(Object(h), !0).forEach(function (p) {
                s(f, p, h[p]);
              })
            : Object.getOwnPropertyDescriptors
              ? Object.defineProperties(f, Object.getOwnPropertyDescriptors(h))
              : l(Object(h)).forEach(function (p) {
                  Object.defineProperty(
                    f,
                    p,
                    Object.getOwnPropertyDescriptor(h, p),
                  );
                });
        }
        return f;
      }
      ((r.exports = c),
        (r.exports.__esModule = !0),
        (r.exports.default = r.exports));
    },
  }),
  Ux = br(Mx(), 1),
  dm = br(Rs(), 1);
const qx = ["cursor", "direction"];
function Tn(n, r, s) {
  const l = n.flatMap((c) => c.split("."));
  if (!r && (!s || s === "any")) return l.length ? [l] : [];
  if (s === "infinite" && mr(r) && ("direction" in r || "cursor" in r)) {
    const { cursor: c, direction: f } = r,
      d = (0, Ux.default)(r, qx);
    return [l, { input: d, type: "infinite" }];
  }
  return [
    l,
    (0, dm.default)(
      (0, dm.default)({}, typeof r < "u" && r !== Ft && { input: r }),
      s && s !== "any" && { type: s },
    ),
  ];
}
function so(n) {
  return Tn(n, void 0, "any");
}
var Px = Object.create,
  Q0 = Object.defineProperty,
  Lx = Object.getOwnPropertyDescriptor,
  G0 = Object.getOwnPropertyNames,
  Qx = Object.getPrototypeOf,
  Gx = Object.prototype.hasOwnProperty,
  Rn = (n, r) =>
    function () {
      return (
        r || (0, n[G0(n)[0]])((r = { exports: {} }).exports, r),
        r.exports
      );
    },
  Yx = (n, r, s, l) => {
    if ((r && typeof r == "object") || typeof r == "function")
      for (var c = G0(r), f = 0, d = c.length, h; f < d; f++)
        ((h = c[f]),
          !Gx.call(n, h) &&
            h !== s &&
            Q0(n, h, {
              get: ((p) => r[p]).bind(null, h),
              enumerable: !(l = Lx(r, h)) || l.enumerable,
            }));
    return n;
  },
  nt = (n, r, s) => (
    (s = n != null ? Px(Qx(n)) : {}),
    Yx(
      r || !n || !n.__esModule
        ? Q0(s, "default", { value: n, enumerable: !0 })
        : s,
      n,
    )
  ),
  Y0 = Rn({
    "../../node_modules/.pnpm/@oxc-project+runtime@0.72.2/node_modules/@oxc-project/runtime/src/helpers/typeof.js"(
      n,
      r,
    ) {
      function s(l) {
        "@babel/helpers - typeof";
        return (
          (r.exports = s =
            typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
              ? function (c) {
                  return typeof c;
                }
              : function (c) {
                  return c &&
                    typeof Symbol == "function" &&
                    c.constructor === Symbol &&
                    c !== Symbol.prototype
                    ? "symbol"
                    : typeof c;
                }),
          (r.exports.__esModule = !0),
          (r.exports.default = r.exports),
          s(l)
        );
      }
      ((r.exports = s),
        (r.exports.__esModule = !0),
        (r.exports.default = r.exports));
    },
  }),
  Kx = Rn({
    "../../node_modules/.pnpm/@oxc-project+runtime@0.72.2/node_modules/@oxc-project/runtime/src/helpers/toPrimitive.js"(
      n,
      r,
    ) {
      var s = Y0().default;
      function l(c, f) {
        if (s(c) != "object" || !c) return c;
        var d = c[Symbol.toPrimitive];
        if (d !== void 0) {
          var h = d.call(c, f || "default");
          if (s(h) != "object") return h;
          throw new TypeError("@@toPrimitive must return a primitive value.");
        }
        return (f === "string" ? String : Number)(c);
      }
      ((r.exports = l),
        (r.exports.__esModule = !0),
        (r.exports.default = r.exports));
    },
  }),
  Vx = Rn({
    "../../node_modules/.pnpm/@oxc-project+runtime@0.72.2/node_modules/@oxc-project/runtime/src/helpers/toPropertyKey.js"(
      n,
      r,
    ) {
      var s = Y0().default,
        l = Kx();
      function c(f) {
        var d = l(f, "string");
        return s(d) == "symbol" ? d : d + "";
      }
      ((r.exports = c),
        (r.exports.__esModule = !0),
        (r.exports.default = r.exports));
    },
  }),
  xr = Rn({
    "../../node_modules/.pnpm/@oxc-project+runtime@0.72.2/node_modules/@oxc-project/runtime/src/helpers/defineProperty.js"(
      n,
      r,
    ) {
      var s = Vx();
      function l(c, f, d) {
        return (
          (f = s(f)) in c
            ? Object.defineProperty(c, f, {
                value: d,
                enumerable: !0,
                configurable: !0,
                writable: !0,
              })
            : (c[f] = d),
          c
        );
      }
      ((r.exports = l),
        (r.exports.__esModule = !0),
        (r.exports.default = r.exports));
    },
  }),
  vn = Rn({
    "../../node_modules/.pnpm/@oxc-project+runtime@0.72.2/node_modules/@oxc-project/runtime/src/helpers/objectSpread2.js"(
      n,
      r,
    ) {
      var s = xr();
      function l(f, d) {
        var h = Object.keys(f);
        if (Object.getOwnPropertySymbols) {
          var p = Object.getOwnPropertySymbols(f);
          (d &&
            (p = p.filter(function (m) {
              return Object.getOwnPropertyDescriptor(f, m).enumerable;
            })),
            h.push.apply(h, p));
        }
        return h;
      }
      function c(f) {
        for (var d = 1; d < arguments.length; d++) {
          var h = arguments[d] != null ? arguments[d] : {};
          d % 2
            ? l(Object(h), !0).forEach(function (p) {
                s(f, p, h[p]);
              })
            : Object.getOwnPropertyDescriptors
              ? Object.defineProperties(f, Object.getOwnPropertyDescriptors(h))
              : l(Object(h)).forEach(function (p) {
                  Object.defineProperty(
                    f,
                    p,
                    Object.getOwnPropertyDescriptor(h, p),
                  );
                });
        }
        return f;
      }
      ((r.exports = c),
        (r.exports.__esModule = !0),
        (r.exports.default = r.exports));
    },
  });
function Xx(n) {
  return (r) => {
    let s = 0,
      l = null;
    const c = [];
    function f() {
      l ||
        (l = r.subscribe({
          next(h) {
            for (const m of c) {
              var p;
              (p = m.next) === null || p === void 0 || p.call(m, h);
            }
          },
          error(h) {
            for (const m of c) {
              var p;
              (p = m.error) === null || p === void 0 || p.call(m, h);
            }
          },
          complete() {
            for (const p of c) {
              var h;
              (h = p.complete) === null || h === void 0 || h.call(p);
            }
          },
        }));
    }
    function d() {
      if (s === 0 && l) {
        const h = l;
        ((l = null), h.unsubscribe());
      }
    }
    return Ao(
      (h) => (
        s++,
        c.push(h),
        f(),
        {
          unsubscribe() {
            (s--, d());
            const p = c.findIndex((m) => m === h);
            p > -1 && c.splice(p, 1);
          },
        }
      ),
    );
  };
}
function Zx(n) {
  let r = n;
  const s = [],
    l = (d) => {
      (r !== void 0 && d.next(r), s.push(d));
    },
    c = (d) => {
      s.splice(s.indexOf(d), 1);
    },
    f = Ao(
      (d) => (
        l(d),
        () => {
          c(d);
        }
      ),
    );
  return (
    (f.next = (d) => {
      if (r !== d) {
        r = d;
        for (const h of s) h.next(d);
      }
    }),
    (f.get = () => r),
    f
  );
}
function Ix(n) {
  return Ao((r) => {
    function s(c = 0, f = n.op) {
      const d = n.links[c];
      if (!d)
        throw new Error(
          "No more links to execute - did you forget to add an ending link?",
        );
      return d({
        op: f,
        next(p) {
          return s(c + 1, p);
        },
      });
    }
    return s().subscribe(r);
  });
}
var Jl = nt(xr(), 1),
  ui = nt(vn(), 1);
function Fx(n) {
  return n instanceof Ss;
}
function Jx(n) {
  return (
    mr(n) &&
    mr(n.error) &&
    typeof n.error.code == "number" &&
    typeof n.error.message == "string"
  );
}
function Wx(n, r) {
  return typeof n == "string"
    ? n
    : mr(n) && typeof n.message == "string"
      ? n.message
      : r;
}
var Ss = class lo extends Error {
  constructor(r, s) {
    var l, c;
    const f = s?.cause;
    (super(r, { cause: f }),
      (0, Jl.default)(this, "cause", void 0),
      (0, Jl.default)(this, "shape", void 0),
      (0, Jl.default)(this, "data", void 0),
      (0, Jl.default)(this, "meta", void 0),
      (this.meta = s?.meta),
      (this.cause = f),
      (this.shape =
        s == null || (l = s.result) === null || l === void 0
          ? void 0
          : l.error),
      (this.data =
        s == null || (c = s.result) === null || c === void 0
          ? void 0
          : c.error.data),
      (this.name = "TRPCClientError"),
      Object.setPrototypeOf(this, lo.prototype));
  }
  static from(r, s = {}) {
    const l = r;
    return Fx(l)
      ? (s.meta &&
          (l.meta = (0, ui.default)((0, ui.default)({}, l.meta), s.meta)),
        l)
      : Jx(l)
        ? new lo(
            l.error.message,
            (0, ui.default)((0, ui.default)({}, s), {}, { result: l }),
          )
        : new lo(
            Wx(l, "Unknown error"),
            (0, ui.default)((0, ui.default)({}, s), {}, { cause: l }),
          );
  }
};
function $x(n) {
  const r = n;
  return r
    ? "input" in r
      ? r
      : { input: r, output: r }
    : {
        input: { serialize: (s) => s, deserialize: (s) => s },
        output: { serialize: (s) => s, deserialize: (s) => s },
      };
}
const hm = (n) => typeof n == "function";
function ew(n) {
  if (n) return n;
  if (typeof window < "u" && hm(window.fetch)) return window.fetch;
  if (typeof globalThis < "u" && hm(globalThis.fetch)) return globalThis.fetch;
  throw new Error("No fetch implementation found");
}
var vs = nt(vn());
function tw(n) {
  return {
    url: n.url.toString(),
    fetch: n.fetch,
    transformer: $x(n.transformer),
    methodOverride: n.methodOverride,
  };
}
function nw(n) {
  const r = {};
  for (let s = 0; s < n.length; s++) {
    const l = n[s];
    r[s] = l;
  }
  return r;
}
const aw = { query: "GET", mutation: "POST", subscription: "PATCH" };
function K0(n) {
  return "input" in n
    ? n.transformer.input.serialize(n.input)
    : nw(n.inputs.map((r) => n.transformer.input.serialize(r)));
}
const V0 = (n) => {
    const r = n.url.split("?");
    let l = r[0].replace(/\/$/, "") + "/" + n.path;
    const c = [];
    if (
      (r[1] && c.push(r[1]),
      "inputs" in n && c.push("batch=1"),
      n.type === "query" || n.type === "subscription")
    ) {
      const f = K0(n);
      f !== void 0 &&
        n.methodOverride !== "POST" &&
        c.push(`input=${encodeURIComponent(JSON.stringify(f))}`);
    }
    return (c.length && (l += "?" + c.join("&")), l);
  },
  rw = (n) => {
    if (n.type === "query" && n.methodOverride !== "POST") return;
    const r = K0(n);
    return r !== void 0 ? JSON.stringify(r) : void 0;
  },
  iw = (n) =>
    cw(
      (0, vs.default)(
        (0, vs.default)({}, n),
        {},
        { contentTypeHeader: "application/json", getUrl: V0, getBody: rw },
      ),
    );
var sw = class extends Error {
  constructor() {
    const n = "AbortError";
    (super(n), (this.name = n), (this.message = n));
  }
};
const lw = (n) => {
  var r;
  if (n?.aborted)
    throw (
      (r = n.throwIfAborted) === null || r === void 0 || r.call(n),
      typeof DOMException < "u"
        ? new DOMException("AbortError", "AbortError")
        : new sw()
    );
};
async function ow(n) {
  var r;
  lw(n.signal);
  const s = n.getUrl(n),
    l = n.getBody(n),
    c = (r = n.methodOverride) !== null && r !== void 0 ? r : aw[n.type],
    f = await (async () => {
      const h = await n.headers();
      return Symbol.iterator in h ? Object.fromEntries(h) : h;
    })(),
    d = (0, vs.default)(
      (0, vs.default)(
        (0, vs.default)(
          {},
          n.contentTypeHeader && c !== "GET"
            ? { "content-type": n.contentTypeHeader }
            : {},
        ),
        n.trpcAcceptHeader ? { "trpc-accept": n.trpcAcceptHeader } : void 0,
      ),
      f,
    );
  return ew(n.fetch)(s, { method: c, signal: n.signal, body: l, headers: d });
}
async function cw(n) {
  const r = {},
    s = await ow(n);
  r.response = s;
  const l = await s.json();
  return ((r.responseJSON = l), { json: l, meta: r });
}
nt(vn(), 1);
const pm = () => {
  throw new Error(
    "Something went wrong. Please submit an issue at https://github.com/trpc/trpc/issues/new",
  );
};
function gm(n) {
  let r = null,
    s = null;
  const l = () => {
    (clearTimeout(s), (s = null), (r = null));
  };
  function c(h) {
    const p = [[]];
    let m = 0;
    for (;;) {
      const w = h[m];
      if (!w) break;
      const _ = p[p.length - 1];
      if (w.aborted) {
        var x;
        ((x = w.reject) === null ||
          x === void 0 ||
          x.call(w, new Error("Aborted")),
          m++);
        continue;
      }
      if (n.validate(_.concat(w).map((O) => O.key))) {
        (_.push(w), m++);
        continue;
      }
      if (_.length === 0) {
        var v;
        ((v = w.reject) === null ||
          v === void 0 ||
          v.call(w, new Error("Input is too big for a single dispatch")),
          m++);
        continue;
      }
      p.push([]);
    }
    return p;
  }
  function f() {
    const h = c(r);
    l();
    for (const p of h) {
      if (!p.length) continue;
      const m = { items: p };
      for (const v of p) v.batch = m;
      n.fetch(m.items.map((v) => v.key))
        .then(async (v) => {
          await Promise.all(
            v.map(async (_, H) => {
              const O = m.items[H];
              try {
                var B;
                const F = await Promise.resolve(_);
                (B = O.resolve) === null || B === void 0 || B.call(O, F);
              } catch (F) {
                var q;
                (q = O.reject) === null || q === void 0 || q.call(O, F);
              }
              ((O.batch = null), (O.reject = null), (O.resolve = null));
            }),
          );
          for (const _ of m.items) {
            var w;
            ((w = _.reject) === null ||
              w === void 0 ||
              w.call(_, new Error("Missing result")),
              (_.batch = null));
          }
        })
        .catch((v) => {
          for (const _ of m.items) {
            var w;
            ((w = _.reject) === null || w === void 0 || w.call(_, v),
              (_.batch = null));
          }
        });
    }
  }
  function d(h) {
    var p;
    const m = { aborted: !1, key: h, batch: null, resolve: pm, reject: pm },
      x = new Promise((v, w) => {
        var _;
        ((m.reject = w),
          (m.resolve = v),
          ((_ = r) !== null && _ !== void 0) || (r = []),
          r.push(m));
      });
    return (((p = s) !== null && p !== void 0) || (s = setTimeout(f)), x);
  }
  return { load: d };
}
function uw(...n) {
  const r = new AbortController(),
    s = n.length;
  let l = 0;
  const c = () => {
    ++l === s && r.abort();
  };
  for (const f of n)
    f?.aborted ? c() : f?.addEventListener("abort", c, { once: !0 });
  return r.signal;
}
var Wl = nt(vn(), 1);
function fw(n) {
  var r, s;
  const l = tw(n),
    c = (r = n.maxURLLength) !== null && r !== void 0 ? r : 1 / 0,
    f = (s = n.maxItems) !== null && s !== void 0 ? s : 1 / 0;
  return () => {
    const d = (x) => ({
        validate(v) {
          if (c === 1 / 0 && f === 1 / 0) return !0;
          if (v.length > f) return !1;
          const w = v.map((O) => O.path).join(","),
            _ = v.map((O) => O.input);
          return (
            V0(
              (0, Wl.default)(
                (0, Wl.default)({}, l),
                {},
                { type: x, path: w, inputs: _, signal: null },
              ),
            ).length <= c
          );
        },
        async fetch(v) {
          const w = v.map((F) => F.path).join(","),
            _ = v.map((F) => F.input),
            H = uw(...v.map((F) => F.signal)),
            O = await iw(
              (0, Wl.default)(
                (0, Wl.default)({}, l),
                {},
                {
                  path: w,
                  inputs: _,
                  type: x,
                  headers() {
                    return n.headers
                      ? typeof n.headers == "function"
                        ? n.headers({ opList: v })
                        : n.headers
                      : {};
                  },
                  signal: H,
                },
              ),
            );
          return (Array.isArray(O.json) ? O.json : v.map(() => O.json)).map(
            (F) => ({ meta: O.meta, json: F }),
          );
        },
      }),
      h = gm(d("query")),
      p = gm(d("mutation")),
      m = { query: h, mutation: p };
    return ({ op: x }) =>
      Ao((v) => {
        /* istanbul ignore if -- @preserve */ if (x.type === "subscription")
          throw new Error(
            "Subscriptions are unsupported by `httpLink` - use `httpSubscriptionLink` or `wsLink`",
          );
        const _ = m[x.type].load(x);
        let H;
        return (
          _.then((O) => {
            H = O;
            const B = Ox(O.json, l.transformer.output);
            if (!B.ok) {
              v.error(Ss.from(B.error, { meta: O.meta }));
              return;
            }
            (v.next({ context: O.meta, result: B.result }), v.complete());
          }).catch((O) => {
            v.error(Ss.from(O, { meta: H?.meta }));
          }),
          () => {}
        );
      });
  };
}
nt(vn(), 1);
const X0 = (n, ...r) => (typeof n == "function" ? n(...r) : n);
nt(xr(), 1);
function dw() {
  let n, r;
  return {
    promise: new Promise((l, c) => {
      ((n = l), (r = c));
    }),
    resolve: n,
    reject: r,
  };
}
async function hw(n) {
  const r = await X0(n.url);
  if (!n.connectionParams) return r;
  const l = `${r.includes("?") ? "&" : "?"}connectionParams=1`;
  return r + l;
}
async function pw(n) {
  const r = { method: "connectionParams", data: await X0(n) };
  return JSON.stringify(r);
}
nt(xr(), 1);
var dr = nt(xr(), 1);
function gw(n) {
  const { promise: r, resolve: s, reject: l } = dw();
  return (
    n.addEventListener("open", () => {
      (n.removeEventListener("error", l), s());
    }),
    n.addEventListener("error", l),
    r
  );
}
function mw(n, { intervalMs: r, pongTimeoutMs: s }) {
  let l, c;
  function f() {
    l = setTimeout(() => {
      (n.send("PING"),
        (c = setTimeout(() => {
          n.close();
        }, s)));
    }, r);
  }
  function d() {
    (clearTimeout(l), f());
  }
  function h() {
    (clearTimeout(c), d());
  }
  (n.addEventListener("open", f),
    n.addEventListener("message", ({ data: p }) => {
      (clearTimeout(l), f(), p === "PONG" && h());
    }),
    n.addEventListener("close", () => {
      (clearTimeout(l), clearTimeout(c));
    }));
}
var yw = class Sf {
  constructor(r) {
    var s;
    if (
      ((0, dr.default)(this, "id", ++Sf.connectCount),
      (0, dr.default)(this, "WebSocketPonyfill", void 0),
      (0, dr.default)(this, "urlOptions", void 0),
      (0, dr.default)(this, "keepAliveOpts", void 0),
      (0, dr.default)(this, "wsObservable", Zx(null)),
      (0, dr.default)(this, "openPromise", null),
      (this.WebSocketPonyfill =
        (s = r.WebSocketPonyfill) !== null && s !== void 0 ? s : WebSocket),
      !this.WebSocketPonyfill)
    )
      throw new Error(
        "No WebSocket implementation found - you probably don't want to use this on the server, but if you do you need to pass a `WebSocket`-ponyfill",
      );
    ((this.urlOptions = r.urlOptions), (this.keepAliveOpts = r.keepAlive));
  }
  get ws() {
    return this.wsObservable.get();
  }
  set ws(r) {
    this.wsObservable.next(r);
  }
  isOpen() {
    return (
      !!this.ws &&
      this.ws.readyState === this.WebSocketPonyfill.OPEN &&
      !this.openPromise
    );
  }
  isClosed() {
    return (
      !!this.ws &&
      (this.ws.readyState === this.WebSocketPonyfill.CLOSING ||
        this.ws.readyState === this.WebSocketPonyfill.CLOSED)
    );
  }
  async open() {
    var r = this;
    if (r.openPromise) return r.openPromise;
    r.id = ++Sf.connectCount;
    const s = hw(r.urlOptions).then((l) => new r.WebSocketPonyfill(l));
    r.openPromise = s.then(async (l) => {
      ((r.ws = l),
        l.addEventListener("message", function ({ data: c }) {
          c === "PING" && this.send("PONG");
        }),
        r.keepAliveOpts.enabled && mw(l, r.keepAliveOpts),
        l.addEventListener("close", () => {
          r.ws === l && (r.ws = null);
        }),
        await gw(l),
        r.urlOptions.connectionParams &&
          l.send(await pw(r.urlOptions.connectionParams)));
    });
    try {
      await r.openPromise;
    } finally {
      r.openPromise = null;
    }
  }
  async close() {
    var r = this;
    try {
      await r.openPromise;
    } finally {
      var s;
      (s = r.ws) === null || s === void 0 || s.close();
    }
  }
};
(0, dr.default)(yw, "connectCount", 0);
nt(xr(), 1);
nt(vn(), 1);
var Fu = nt(xr(), 1),
  mm = nt(vn(), 1),
  _o = class {
    constructor(n) {
      ((0, Fu.default)(this, "links", void 0),
        (0, Fu.default)(this, "runtime", void 0),
        (0, Fu.default)(this, "requestId", void 0),
        (this.requestId = 0),
        (this.runtime = {}),
        (this.links = n.links.map((r) => r(this.runtime))));
    }
    $request(n) {
      var r;
      return Ix({
        links: this.links,
        op: (0, mm.default)(
          (0, mm.default)({}, n),
          {},
          {
            context: (r = n.context) !== null && r !== void 0 ? r : {},
            id: ++this.requestId,
          },
        ),
      }).pipe(Xx());
    }
    async requestAsPromise(n) {
      var r = this;
      try {
        const s = r.$request(n);
        return (await Ex(s)).result.data;
      } catch (s) {
        throw Ss.from(s);
      }
    }
    query(n, r, s) {
      return this.requestAsPromise({
        type: "query",
        path: n,
        input: r,
        context: s?.context,
        signal: s?.signal,
      });
    }
    mutation(n, r, s) {
      return this.requestAsPromise({
        type: "mutation",
        path: n,
        input: r,
        context: s?.context,
        signal: s?.signal,
      });
    }
    subscription(n, r, s) {
      return this.$request({
        type: "subscription",
        path: n,
        input: r,
        context: s.context,
        signal: s.signal,
      }).subscribe({
        next(c) {
          switch (c.result.type) {
            case "state": {
              var f;
              (f = s.onConnectionStateChange) === null ||
                f === void 0 ||
                f.call(s, c.result);
              break;
            }
            case "started": {
              var d;
              (d = s.onStarted) === null ||
                d === void 0 ||
                d.call(s, { context: c.context });
              break;
            }
            case "stopped": {
              var h;
              (h = s.onStopped) === null || h === void 0 || h.call(s);
              break;
            }
            case "data":
            case void 0: {
              var p;
              (p = s.onData) === null ||
                p === void 0 ||
                p.call(s, c.result.data);
              break;
            }
          }
        },
        error(c) {
          var f;
          (f = s.onError) === null || f === void 0 || f.call(s, c);
        },
        complete() {
          var c;
          (c = s.onComplete) === null || c === void 0 || c.call(s);
        },
      });
    }
  };
const Z0 = Symbol.for("trpc_untypedClient"),
  vw = { query: "query", mutate: "mutation", subscribe: "subscription" },
  bw = (n) => vw[n];
function I0(n) {
  const r = So(({ path: s, args: l }) => {
    const c = [...s],
      f = bw(c.pop()),
      d = c.join(".");
    return n[f](d, ...l);
  });
  return Vf((s) => (s === Z0 ? n : r[s]));
}
function xw(n) {
  const r = new _o(n);
  return I0(r);
}
function Zf(n) {
  return n[Z0];
}
nt(vn(), 1);
nt(vn(), 1);
var ww = Rn({
  "../../node_modules/.pnpm/@oxc-project+runtime@0.72.2/node_modules/@oxc-project/runtime/src/helpers/asyncIterator.js"(
    n,
    r,
  ) {
    function s(c) {
      var f,
        d,
        h,
        p = 2;
      for (
        typeof Symbol < "u" &&
        ((d = Symbol.asyncIterator), (h = Symbol.iterator));
        p--;
      ) {
        if (d && (f = c[d]) != null) return f.call(c);
        if (h && (f = c[h]) != null) return new l(f.call(c));
        ((d = "@@asyncIterator"), (h = "@@iterator"));
      }
      throw new TypeError("Object is not async iterable");
    }
    function l(c) {
      function f(d) {
        if (Object(d) !== d)
          return Promise.reject(new TypeError(d + " is not an object."));
        var h = d.done;
        return Promise.resolve(d.value).then(function (p) {
          return { value: p, done: h };
        });
      }
      return (
        (l = function (h) {
          ((this.s = h), (this.n = h.next));
        }),
        (l.prototype = {
          s: null,
          n: null,
          next: function () {
            return f(this.n.apply(this.s, arguments));
          },
          return: function (h) {
            var p = this.s.return;
            return p === void 0
              ? Promise.resolve({ value: h, done: !0 })
              : f(p.apply(this.s, arguments));
          },
          throw: function (h) {
            var p = this.s.return;
            return p === void 0
              ? Promise.reject(h)
              : f(p.apply(this.s, arguments));
          },
        }),
        new l(c)
      );
    }
    ((r.exports = s),
      (r.exports.__esModule = !0),
      (r.exports.default = r.exports));
  },
});
nt(ww(), 1);
nt(vn(), 1);
var Sw = Rn({
    "../../node_modules/.pnpm/@oxc-project+runtime@0.72.2/node_modules/@oxc-project/runtime/src/helpers/usingCtx.js"(
      n,
      r,
    ) {
      function s() {
        var l =
            typeof SuppressedError == "function"
              ? SuppressedError
              : function (h, p) {
                  var m = Error();
                  return (
                    (m.name = "SuppressedError"),
                    (m.error = h),
                    (m.suppressed = p),
                    m
                  );
                },
          c = {},
          f = [];
        function d(h, p) {
          if (p != null) {
            if (Object(p) !== p)
              throw new TypeError(
                "using declarations can only be used with objects, functions, null, or undefined.",
              );
            if (h)
              var m =
                p[Symbol.asyncDispose || Symbol.for("Symbol.asyncDispose")];
            if (
              m === void 0 &&
              ((m = p[Symbol.dispose || Symbol.for("Symbol.dispose")]), h)
            )
              var x = m;
            if (typeof m != "function")
              throw new TypeError("Object is not disposable.");
            (x &&
              (m = function () {
                try {
                  x.call(p);
                } catch (w) {
                  return Promise.reject(w);
                }
              }),
              f.push({ v: p, d: m, a: h }));
          } else h && f.push({ d: p, a: h });
          return p;
        }
        return {
          e: c,
          u: d.bind(null, !1),
          a: d.bind(null, !0),
          d: function () {
            var p,
              m = this.e,
              x = 0;
            function v() {
              for (; (p = f.pop());)
                try {
                  if (!p.a && x === 1)
                    return ((x = 0), f.push(p), Promise.resolve().then(v));
                  if (p.d) {
                    var _ = p.d.call(p.v);
                    if (p.a) return ((x |= 2), Promise.resolve(_).then(v, w));
                  } else x |= 1;
                } catch (H) {
                  return w(H);
                }
              if (x === 1)
                return m !== c ? Promise.reject(m) : Promise.resolve();
              if (m !== c) throw m;
            }
            function w(_) {
              return ((m = m !== c ? new l(_, m) : _), v());
            }
            return v();
          },
        };
      }
      ((r.exports = s),
        (r.exports.__esModule = !0),
        (r.exports.default = r.exports));
    },
  }),
  F0 = Rn({
    "../../node_modules/.pnpm/@oxc-project+runtime@0.72.2/node_modules/@oxc-project/runtime/src/helpers/OverloadYield.js"(
      n,
      r,
    ) {
      function s(l, c) {
        ((this.v = l), (this.k = c));
      }
      ((r.exports = s),
        (r.exports.__esModule = !0),
        (r.exports.default = r.exports));
    },
  }),
  Aw = Rn({
    "../../node_modules/.pnpm/@oxc-project+runtime@0.72.2/node_modules/@oxc-project/runtime/src/helpers/awaitAsyncGenerator.js"(
      n,
      r,
    ) {
      var s = F0();
      function l(c) {
        return new s(c, 0);
      }
      ((r.exports = l),
        (r.exports.__esModule = !0),
        (r.exports.default = r.exports));
    },
  }),
  _w = Rn({
    "../../node_modules/.pnpm/@oxc-project+runtime@0.72.2/node_modules/@oxc-project/runtime/src/helpers/wrapAsyncGenerator.js"(
      n,
      r,
    ) {
      var s = F0();
      function l(f) {
        return function () {
          return new c(f.apply(this, arguments));
        };
      }
      function c(f) {
        var d, h;
        function p(x, v) {
          try {
            var w = f[x](v),
              _ = w.value,
              H = _ instanceof s;
            Promise.resolve(H ? _.v : _).then(
              function (O) {
                if (H) {
                  var B = x === "return" ? "return" : "next";
                  if (!_.k || O.done) return p(B, O);
                  O = f[B](O).value;
                }
                m(w.done ? "return" : "normal", O);
              },
              function (O) {
                p("throw", O);
              },
            );
          } catch (O) {
            m("throw", O);
          }
        }
        function m(x, v) {
          switch (x) {
            case "return":
              d.resolve({ value: v, done: !0 });
              break;
            case "throw":
              d.reject(v);
              break;
            default:
              d.resolve({ value: v, done: !1 });
          }
          (d = d.next) ? p(d.key, d.arg) : (h = null);
        }
        ((this._invoke = function (x, v) {
          return new Promise(function (w, _) {
            var H = { key: x, arg: v, resolve: w, reject: _, next: null };
            h ? (h = h.next = H) : ((d = h = H), p(x, v));
          });
        }),
          typeof f.return != "function" && (this.return = void 0));
      }
      ((c.prototype[
        (typeof Symbol == "function" && Symbol.asyncIterator) ||
          "@@asyncIterator"
      ] = function () {
        return this;
      }),
        (c.prototype.next = function (f) {
          return this._invoke("next", f);
        }),
        (c.prototype.throw = function (f) {
          return this._invoke("throw", f);
        }),
        (c.prototype.return = function (f) {
          return this._invoke("return", f);
        }),
        (r.exports = l),
        (r.exports.__esModule = !0),
        (r.exports.default = r.exports));
    },
  });
nt(Sw(), 1);
nt(Aw(), 1);
nt(_w(), 1);
nt(vn(), 1);
function Ow(n) {
  return So(({ path: r, args: s }) => {
    var l;
    const c = [...r],
      f = c.pop();
    if (f === "useMutation") return n[f](c, ...s);
    if (f === "_def") return { path: c };
    const [d, ...h] = s,
      p = (l = h[0]) !== null && l !== void 0 ? l : {};
    return n[f](c, d, p);
  });
}
var Ju;
const Cw = ["client", "ssrContext", "ssrState", "abortOnUnmount"],
  Ew =
    (Ju = E.createContext) === null || Ju === void 0
      ? void 0
      : Ju.call(w0, null),
  Tw = (n) => {
    switch (n) {
      case "queryOptions":
      case "fetch":
      case "ensureData":
      case "prefetch":
      case "getData":
      case "setData":
      case "setQueriesData":
        return "query";
      case "infiniteQueryOptions":
      case "fetchInfinite":
      case "prefetchInfinite":
      case "getInfiniteData":
      case "setInfiniteData":
        return "infinite";
      case "setMutationDefaults":
      case "getMutationDefaults":
      case "isMutating":
      case "cancel":
      case "invalidate":
      case "refetch":
      case "reset":
        return "any";
    }
  };
function Hw(n) {
  return So((r) => {
    const s = [...r.path],
      l = s.pop(),
      c = [...r.args],
      f = c.shift(),
      d = Tw(l),
      h = Tn(s, f, d);
    return {
      infiniteQueryOptions: () => n.infiniteQueryOptions(s, h, c[0]),
      queryOptions: () => n.queryOptions(s, h, ...c),
      fetch: () => n.fetchQuery(h, ...c),
      fetchInfinite: () => n.fetchInfiniteQuery(h, c[0]),
      prefetch: () => n.prefetchQuery(h, ...c),
      prefetchInfinite: () => n.prefetchInfiniteQuery(h, c[0]),
      ensureData: () => n.ensureQueryData(h, ...c),
      invalidate: () => n.invalidateQueries(h, ...c),
      reset: () => n.resetQueries(h, ...c),
      refetch: () => n.refetchQueries(h, ...c),
      cancel: () => n.cancelQuery(h, ...c),
      setData: () => {
        n.setQueryData(h, c[0], c[1]);
      },
      setQueriesData: () => n.setQueriesData(h, c[0], c[1], c[2]),
      setInfiniteData: () => {
        n.setInfiniteQueryData(h, c[0], c[1]);
      },
      getData: () => n.getQueryData(h),
      getInfiniteData: () => n.getInfiniteQueryData(h),
      setMutationDefaults: () => n.setMutationDefaults(so(s), f),
      getMutationDefaults: () => n.getMutationDefaults(so(s)),
      isMutating: () => n.isMutating({ mutationKey: so(s) }),
    }[l]();
  });
}
function jw(n) {
  const r = I0(n.client),
    s = Hw(n);
  return Vf((l) => {
    const c = l;
    return c === "client" ? r : Cw.includes(c) ? n[c] : s[l];
  });
}
var kw = br(Rs(), 1);
function ym(n) {
  const r = n instanceof _o ? n : Zf(n);
  return So((s) => {
    const l = s.path,
      c = l.join("."),
      [f, d] = s.args;
    return (0, kw.default)(
      { queryKey: Tn(l, f, "query"), queryFn: () => r.query(c, f, d?.trpc) },
      d,
    );
  });
}
var Wu = br(Rs(), 1);
function Et(n, r, s) {
  var l;
  const c = n[0];
  let f = (l = n[1]) === null || l === void 0 ? void 0 : l.input;
  if (s) {
    var d;
    f = (0, Wu.default)(
      (0, Wu.default)(
        (0, Wu.default)({}, (d = f) !== null && d !== void 0 ? d : {}),
        s.pageParam ? { cursor: s.pageParam } : {},
      ),
      {},
      { direction: s.direction },
    );
  }
  return [c.join("."), f, r?.trpc];
}
var Rw = Qa({
    "../../node_modules/.pnpm/@oxc-project+runtime@0.72.2/node_modules/@oxc-project/runtime/src/helpers/asyncIterator.js"(
      n,
      r,
    ) {
      function s(c) {
        var f,
          d,
          h,
          p = 2;
        for (
          typeof Symbol < "u" &&
          ((d = Symbol.asyncIterator), (h = Symbol.iterator));
          p--;
        ) {
          if (d && (f = c[d]) != null) return f.call(c);
          if (h && (f = c[h]) != null) return new l(f.call(c));
          ((d = "@@asyncIterator"), (h = "@@iterator"));
        }
        throw new TypeError("Object is not async iterable");
      }
      function l(c) {
        function f(d) {
          if (Object(d) !== d)
            return Promise.reject(new TypeError(d + " is not an object."));
          var h = d.done;
          return Promise.resolve(d.value).then(function (p) {
            return { value: p, done: h };
          });
        }
        return (
          (l = function (h) {
            ((this.s = h), (this.n = h.next));
          }),
          (l.prototype = {
            s: null,
            n: null,
            next: function () {
              return f(this.n.apply(this.s, arguments));
            },
            return: function (h) {
              var p = this.s.return;
              return p === void 0
                ? Promise.resolve({ value: h, done: !0 })
                : f(p.apply(this.s, arguments));
            },
            throw: function (h) {
              var p = this.s.return;
              return p === void 0
                ? Promise.reject(h)
                : f(p.apply(this.s, arguments));
            },
          }),
          new l(c)
        );
      }
      ((r.exports = s),
        (r.exports.__esModule = !0),
        (r.exports.default = r.exports));
    },
  }),
  Dw = br(Rw(), 1);
function Af(n) {
  return { path: n.path.join(".") };
}
function ps(n) {
  const r = Af(n);
  return E.useMemo(() => r, [r]);
}
async function J0(n, r, s) {
  const c = r.getQueryCache().build(r, { queryKey: s });
  c.setState({ data: [], status: "success" });
  const f = [];
  var d = !1,
    h = !1,
    p;
  try {
    for (
      var m = (0, Dw.default)(n), x;
      (d = !(x = await m.next()).done);
      d = !1
    ) {
      const v = x.value;
      (f.push(v), c.setState({ data: [...f] }));
    }
  } catch (v) {
    ((h = !0), (p = v));
  } finally {
    try {
      d && m.return != null && (await m.return());
    } finally {
      if (h) throw p;
    }
  }
  return f;
}
var Ne = br(Rs(), 1);
function Mw(n) {
  const { client: r, queryClient: s } = n,
    l = r instanceof _o ? r : Zf(r);
  return {
    infiniteQueryOptions: (c, f, d) => {
      var h, p;
      const m = ((h = f[1]) === null || h === void 0 ? void 0 : h.input) === Ft,
        x = async (v) => {
          var w;
          const _ = (0, Ne.default)(
            (0, Ne.default)({}, d),
            {},
            {
              trpc: (0, Ne.default)(
                (0, Ne.default)({}, d?.trpc),
                !(d == null || (w = d.trpc) === null || w === void 0) &&
                  w.abortOnUnmount
                  ? { signal: v.signal }
                  : { signal: null },
              ),
            },
          );
          return await l.query(
            ...Et(f, _, { direction: v.direction, pageParam: v.pageParam }),
          );
        };
      return Object.assign(
        (0, Ne.default)(
          (0, Ne.default)({}, d),
          {},
          {
            initialData: d?.initialData,
            queryKey: f,
            queryFn: m ? Ft : x,
            initialPageParam:
              (p = d?.initialCursor) !== null && p !== void 0 ? p : null,
          },
        ),
        { trpc: Af({ path: c }) },
      );
    },
    queryOptions: (c, f, d) => {
      var h;
      const p = ((h = f[1]) === null || h === void 0 ? void 0 : h.input) === Ft,
        m = async (x) => {
          var v;
          const w = (0, Ne.default)(
              (0, Ne.default)({}, d),
              {},
              {
                trpc: (0, Ne.default)(
                  (0, Ne.default)({}, d?.trpc),
                  !(d == null || (v = d.trpc) === null || v === void 0) &&
                    v.abortOnUnmount
                    ? { signal: x.signal }
                    : { signal: null },
                ),
              },
            ),
            _ = await l.query(...Et(f, w));
          return R0(_) ? J0(_, s, f) : _;
        };
      return Object.assign(
        (0, Ne.default)(
          (0, Ne.default)({}, d),
          {},
          { initialData: d?.initialData, queryKey: f, queryFn: p ? Ft : m },
        ),
        { trpc: Af({ path: c }) },
      );
    },
    fetchQuery: (c, f) =>
      s.fetchQuery(
        (0, Ne.default)(
          (0, Ne.default)({}, f),
          {},
          { queryKey: c, queryFn: () => l.query(...Et(c, f)) },
        ),
      ),
    fetchInfiniteQuery: (c, f) => {
      var d;
      return s.fetchInfiniteQuery(
        (0, Ne.default)(
          (0, Ne.default)({}, f),
          {},
          {
            queryKey: c,
            queryFn: ({ pageParam: h, direction: p }) =>
              l.query(...Et(c, f, { pageParam: h, direction: p })),
            initialPageParam:
              (d = f?.initialCursor) !== null && d !== void 0 ? d : null,
          },
        ),
      );
    },
    prefetchQuery: (c, f) =>
      s.prefetchQuery(
        (0, Ne.default)(
          (0, Ne.default)({}, f),
          {},
          { queryKey: c, queryFn: () => l.query(...Et(c, f)) },
        ),
      ),
    prefetchInfiniteQuery: (c, f) => {
      var d;
      return s.prefetchInfiniteQuery(
        (0, Ne.default)(
          (0, Ne.default)({}, f),
          {},
          {
            queryKey: c,
            queryFn: ({ pageParam: h, direction: p }) =>
              l.query(...Et(c, f, { pageParam: h, direction: p })),
            initialPageParam:
              (d = f?.initialCursor) !== null && d !== void 0 ? d : null,
          },
        ),
      );
    },
    ensureQueryData: (c, f) =>
      s.ensureQueryData(
        (0, Ne.default)(
          (0, Ne.default)({}, f),
          {},
          { queryKey: c, queryFn: () => l.query(...Et(c, f)) },
        ),
      ),
    invalidateQueries: (c, f, d) =>
      s.invalidateQueries(
        (0, Ne.default)((0, Ne.default)({}, f), {}, { queryKey: c }),
        d,
      ),
    resetQueries: (c, f, d) =>
      s.resetQueries(
        (0, Ne.default)((0, Ne.default)({}, f), {}, { queryKey: c }),
        d,
      ),
    refetchQueries: (c, f, d) =>
      s.refetchQueries(
        (0, Ne.default)((0, Ne.default)({}, f), {}, { queryKey: c }),
        d,
      ),
    cancelQuery: (c, f) => s.cancelQueries({ queryKey: c }, f),
    setQueryData: (c, f, d) => s.setQueryData(c, f, d),
    setQueriesData: (c, f, d, h) =>
      s.setQueriesData(
        (0, Ne.default)((0, Ne.default)({}, f), {}, { queryKey: c }),
        d,
        h,
      ),
    getQueryData: (c) => s.getQueryData(c),
    setInfiniteQueryData: (c, f, d) => s.setQueryData(c, f, d),
    getInfiniteQueryData: (c) => s.getQueryData(c),
    setMutationDefaults: (c, f) => {
      const d = c[0],
        h = (p) => l.mutation(...Et([d, { input: p }], n));
      return s.setMutationDefaults(
        c,
        typeof f == "function" ? f({ canonicalMutationFn: h }) : f,
      );
    },
    getMutationDefaults: (c) => s.getMutationDefaults(c),
    isMutating: (c) =>
      s.isMutating((0, Ne.default)((0, Ne.default)({}, c), {}, { exact: !0 })),
  };
}
var ce = br(Rs());
const vm = (n, r) =>
  new Proxy(n, {
    get(l, c) {
      return (r(c), l[c]);
    },
  });
function Nw(n) {
  var r, s;
  const l = (r = void 0) !== null && r !== void 0 ? r : (K) => K.originalFn(),
    c = (s = void 0) !== null && s !== void 0 ? s : Ew,
    f = xw,
    d = (K) => {
      var X;
      const { abortOnUnmount: j = !1, queryClient: P, ssrContext: J } = K,
        [ee, ae] = E.useState(
          (X = K.ssrState) !== null && X !== void 0 ? X : !1,
        ),
        ne = K.client instanceof _o ? K.client : Zf(K.client),
        ue = E.useMemo(() => Mw({ client: ne, queryClient: P }), [ne, P]),
        le = E.useMemo(
          () =>
            (0, ce.default)(
              {
                abortOnUnmount: j,
                queryClient: P,
                client: ne,
                ssrContext: J ?? null,
                ssrState: ee,
              },
              ue,
            ),
          [j, ne, ue, P, J, ee],
        );
      return (
        E.useEffect(() => {
          ae((de) => (de ? "mounted" : !1));
        }, []),
        y.jsx(c.Provider, { value: le, children: K.children })
      );
    };
  function h() {
    const K = E.useContext(c);
    if (!K)
      throw new Error(
        "Unable to find tRPC Context. Did you forget to wrap your App inside `withTRPC` HoC?",
      );
    return K;
  }
  function p(K, X) {
    var j;
    const { queryClient: P, ssrState: J } = h();
    return J &&
      J !== "mounted" &&
      ((j = P.getQueryCache().find({ queryKey: K })) === null || j === void 0
        ? void 0
        : j.state.status) === "error"
      ? (0, ce.default)({ retryOnMount: !1 }, X)
      : X;
  }
  function m(K, X, j) {
    var P, J, ee, ae, ne;
    const ue = h(),
      {
        abortOnUnmount: le,
        client: de,
        ssrState: C,
        queryClient: U,
        prefetchQuery: R,
      } = ue,
      ie = Tn(K, X, "query"),
      he = U.getQueryDefaults(ie),
      S = X === Ft;
    typeof window > "u" &&
      C === "prepass" &&
      (j == null || (P = j.trpc) === null || P === void 0 ? void 0 : P.ssr) !==
        !1 &&
      ((J = j?.enabled) !== null && J !== void 0 ? J : he?.enabled) !== !1 &&
      !S &&
      !U.getQueryCache().find({ queryKey: ie }) &&
      R(ie, j);
    const Q = p(ie, (0, ce.default)((0, ce.default)({}, he), j)),
      N =
        (ee =
          (ae =
            j == null || (ne = j.trpc) === null || ne === void 0
              ? void 0
              : ne.abortOnUnmount) !== null && ae !== void 0
            ? ae
            : void 0) !== null && ee !== void 0
          ? ee
          : le,
      Y = ox(
        (0, ce.default)(
          (0, ce.default)({}, Q),
          {},
          {
            queryKey: ie,
            queryFn: S
              ? X
              : async ($) => {
                  const fe = (0, ce.default)(
                      (0, ce.default)({}, Q),
                      {},
                      {
                        trpc: (0, ce.default)(
                          (0, ce.default)({}, Q?.trpc),
                          N ? { signal: $.signal } : { signal: null },
                        ),
                      },
                    ),
                    oe = await de.query(...Et(ie, fe));
                  return R0(oe) ? J0(oe, U, ie) : oe;
                },
          },
        ),
        U,
      );
    return ((Y.trpc = ps({ path: K })), Y);
  }
  function x(K, X, j) {
    var P, J, ee;
    const ae = h(),
      ne = Tn(K, X, "query"),
      ue = X === Ft,
      le =
        (P =
          (J =
            j == null || (ee = j.trpc) === null || ee === void 0
              ? void 0
              : ee.abortOnUnmount) !== null && J !== void 0
            ? J
            : void 0) !== null && P !== void 0
          ? P
          : ae.abortOnUnmount;
    dx(
      (0, ce.default)(
        (0, ce.default)({}, j),
        {},
        {
          queryKey: ne,
          queryFn: ue
            ? X
            : (de) => {
                const C = {
                  trpc: (0, ce.default)(
                    (0, ce.default)({}, j?.trpc),
                    le ? { signal: de.signal } : {},
                  ),
                };
                return ae.client.query(...Et(ne, C));
              },
        },
      ),
    );
  }
  function v(K, X, j) {
    var P, J, ee;
    const ae = h(),
      ne = Tn(K, X, "query"),
      ue =
        (P =
          (J =
            j == null || (ee = j.trpc) === null || ee === void 0
              ? void 0
              : ee.abortOnUnmount) !== null && J !== void 0
            ? J
            : void 0) !== null && P !== void 0
          ? P
          : ae.abortOnUnmount,
      le = cx(
        (0, ce.default)(
          (0, ce.default)({}, j),
          {},
          {
            queryKey: ne,
            queryFn: (de) => {
              const C = (0, ce.default)(
                (0, ce.default)({}, j),
                {},
                {
                  trpc: (0, ce.default)(
                    (0, ce.default)({}, j?.trpc),
                    ue ? { signal: de.signal } : { signal: null },
                  ),
                },
              );
              return ae.client.query(...Et(ne, C));
            },
          },
        ),
        ae.queryClient,
      );
    return ((le.trpc = ps({ path: K })), [le.data, le]);
  }
  function w(K, X) {
    const { client: j, queryClient: P } = h(),
      J = so(K),
      ee = P.defaultMutationOptions(P.getMutationDefaults(J)),
      ae = px(
        (0, ce.default)(
          (0, ce.default)({}, X),
          {},
          {
            mutationKey: J,
            mutationFn: (ne) => j.mutation(...Et([K, { input: ne }], X)),
            onSuccess(...ne) {
              var ue, le;
              return l({
                originalFn: () => {
                  var C, U, R;
                  return (C =
                    X == null || (U = X.onSuccess) === null || U === void 0
                      ? void 0
                      : U.call(X, ...ne)) !== null && C !== void 0
                    ? C
                    : ee == null || (R = ee.onSuccess) === null || R === void 0
                      ? void 0
                      : R.call(ee, ...ne);
                },
                queryClient: P,
                meta:
                  (ue =
                    (le = X?.meta) !== null && le !== void 0
                      ? le
                      : ee?.meta) !== null && ue !== void 0
                    ? ue
                    : {},
              });
            },
          },
        ),
        P,
      );
    return ((ae.trpc = ps({ path: K })), ae);
  }
  const _ = { data: void 0, error: null, status: "idle" },
    H = { data: void 0, error: null, status: "connecting" };
  /* istanbul ignore next -- @preserve */ function O(K, X, j) {
    var P;
    const J = (P = j?.enabled) !== null && P !== void 0 ? P : X !== Ft,
      ee = Ua(Tn(K, X, "any")),
      { client: ae } = h(),
      ne = E.useRef(j);
    E.useEffect(() => {
      ne.current = j;
    });
    const [ue] = E.useState(new Set([])),
      le = E.useCallback(
        (S) => {
          ue.add(S);
        },
        [ue],
      ),
      de = E.useRef(null),
      C = E.useCallback(
        (S) => {
          const Q = R.current,
            N = (R.current = S(Q));
          let Y = !1;
          for (const $ of ue)
            if (Q[$] !== N[$]) {
              Y = !0;
              break;
            }
          Y && he(vm(N, le));
        },
        [le, ue],
      ),
      U = E.useCallback(() => {
        var S;
        if (
          ((S = de.current) === null || S === void 0 || S.unsubscribe(), !J)
        ) {
          C(() => (0, ce.default)((0, ce.default)({}, _), {}, { reset: U }));
          return;
        }
        C(() => (0, ce.default)((0, ce.default)({}, H), {}, { reset: U }));
        const Q = ae.subscription(K.join("."), X ?? void 0, {
          onStarted: () => {
            var N, Y;
            ((N = (Y = ne.current).onStarted) === null ||
              N === void 0 ||
              N.call(Y),
              C(($) =>
                (0, ce.default)(
                  (0, ce.default)({}, $),
                  {},
                  { status: "pending", error: null },
                ),
              ));
          },
          onData: (N) => {
            var Y, $;
            ((Y = ($ = ne.current).onData) === null ||
              Y === void 0 ||
              Y.call($, N),
              C((fe) =>
                (0, ce.default)(
                  (0, ce.default)({}, fe),
                  {},
                  { status: "pending", data: N, error: null },
                ),
              ));
          },
          onError: (N) => {
            var Y, $;
            ((Y = ($ = ne.current).onError) === null ||
              Y === void 0 ||
              Y.call($, N),
              C((fe) =>
                (0, ce.default)(
                  (0, ce.default)({}, fe),
                  {},
                  { status: "error", error: N },
                ),
              ));
          },
          onConnectionStateChange: (N) => {
            C((Y) => {
              switch (N.state) {
                case "idle":
                  return (0, ce.default)(
                    (0, ce.default)({}, Y),
                    {},
                    { status: N.state, error: null, data: void 0 },
                  );
                case "connecting":
                  return (0, ce.default)(
                    (0, ce.default)({}, Y),
                    {},
                    { error: N.error, status: N.state },
                  );
                case "pending":
                  return Y;
              }
            });
          },
          onComplete: () => {
            var N, Y;
            ((N = (Y = ne.current).onComplete) === null ||
              N === void 0 ||
              N.call(Y),
              C(($) =>
                (0, ce.default)(
                  (0, ce.default)({}, $),
                  {},
                  { status: "idle", error: null, data: void 0 },
                ),
              ));
          },
        });
        de.current = Q;
      }, [ae, ee, J, C]);
    E.useEffect(
      () => (
        U(),
        () => {
          var S;
          (S = de.current) === null || S === void 0 || S.unsubscribe();
        }
      ),
      [U],
    );
    const R = E.useRef(
        J
          ? (0, ce.default)((0, ce.default)({}, H), {}, { reset: U })
          : (0, ce.default)((0, ce.default)({}, _), {}, { reset: U }),
      ),
      [ie, he] = E.useState(vm(R.current, le));
    return ie;
  }
  function B(K, X, j) {
    var P, J, ee, ae, ne;
    const {
        client: ue,
        ssrState: le,
        prefetchInfiniteQuery: de,
        queryClient: C,
        abortOnUnmount: U,
      } = h(),
      R = Tn(K, X, "infinite"),
      ie = C.getQueryDefaults(R),
      he = X === Ft;
    typeof window > "u" &&
      le === "prepass" &&
      (j == null || (P = j.trpc) === null || P === void 0 ? void 0 : P.ssr) !==
        !1 &&
      ((J = j?.enabled) !== null && J !== void 0 ? J : ie?.enabled) !== !1 &&
      !he &&
      !C.getQueryCache().find({ queryKey: R }) &&
      de(R, (0, ce.default)((0, ce.default)({}, ie), j));
    const S = p(R, (0, ce.default)((0, ce.default)({}, ie), j)),
      Q =
        (ee =
          j == null || (ae = j.trpc) === null || ae === void 0
            ? void 0
            : ae.abortOnUnmount) !== null && ee !== void 0
          ? ee
          : U,
      N = gx(
        (0, ce.default)(
          (0, ce.default)({}, S),
          {},
          {
            initialPageParam:
              (ne = j.initialCursor) !== null && ne !== void 0 ? ne : null,
            persister: j.persister,
            queryKey: R,
            queryFn: he
              ? X
              : (Y) => {
                  var $;
                  const fe = (0, ce.default)(
                    (0, ce.default)({}, S),
                    {},
                    {
                      trpc: (0, ce.default)(
                        (0, ce.default)({}, S?.trpc),
                        Q ? { signal: Y.signal } : { signal: null },
                      ),
                    },
                  );
                  return ue.query(
                    ...Et(R, fe, {
                      pageParam:
                        ($ = Y.pageParam) !== null && $ !== void 0
                          ? $
                          : j.initialCursor,
                      direction: Y.direction,
                    }),
                  );
                },
          },
        ),
        C,
      );
    return ((N.trpc = ps({ path: K })), N);
  }
  function q(K, X, j) {
    var P, J, ee;
    const ae = h(),
      ne = Tn(K, X, "infinite"),
      ue = ae.queryClient.getQueryDefaults(ne),
      le = X === Ft,
      de = p(ne, (0, ce.default)((0, ce.default)({}, ue), j)),
      C =
        (P =
          j == null || (J = j.trpc) === null || J === void 0
            ? void 0
            : J.abortOnUnmount) !== null && P !== void 0
          ? P
          : ae.abortOnUnmount;
    hx(
      (0, ce.default)(
        (0, ce.default)({}, j),
        {},
        {
          initialPageParam:
            (ee = j.initialCursor) !== null && ee !== void 0 ? ee : null,
          queryKey: ne,
          queryFn: le
            ? X
            : (U) => {
                var R;
                const ie = (0, ce.default)(
                  (0, ce.default)({}, de),
                  {},
                  {
                    trpc: (0, ce.default)(
                      (0, ce.default)({}, de?.trpc),
                      C ? { signal: U.signal } : {},
                    ),
                  },
                );
                return ae.client.query(
                  ...Et(ne, ie, {
                    pageParam:
                      (R = U.pageParam) !== null && R !== void 0
                        ? R
                        : j.initialCursor,
                    direction: U.direction,
                  }),
                );
              },
        },
      ),
    );
  }
  function F(K, X, j) {
    var P, J, ee;
    const ae = h(),
      ne = Tn(K, X, "infinite"),
      ue = ae.queryClient.getQueryDefaults(ne),
      le = p(ne, (0, ce.default)((0, ce.default)({}, ue), j)),
      de =
        (P =
          j == null || (J = j.trpc) === null || J === void 0
            ? void 0
            : J.abortOnUnmount) !== null && P !== void 0
          ? P
          : ae.abortOnUnmount,
      C = ux(
        (0, ce.default)(
          (0, ce.default)({}, j),
          {},
          {
            initialPageParam:
              (ee = j.initialCursor) !== null && ee !== void 0 ? ee : null,
            queryKey: ne,
            queryFn: (U) => {
              var R;
              const ie = (0, ce.default)(
                (0, ce.default)({}, le),
                {},
                {
                  trpc: (0, ce.default)(
                    (0, ce.default)({}, le?.trpc),
                    de ? { signal: U.signal } : {},
                  ),
                },
              );
              return ae.client.query(
                ...Et(ne, ie, {
                  pageParam:
                    (R = U.pageParam) !== null && R !== void 0
                      ? R
                      : j.initialCursor,
                  direction: U.direction,
                }),
              );
            },
          },
        ),
        ae.queryClient,
      );
    return ((C.trpc = ps({ path: K })), [C.data, C]);
  }
  return {
    Provider: d,
    createClient: f,
    useContext: h,
    useUtils: h,
    useQuery: m,
    usePrefetchQuery: x,
    useSuspenseQuery: v,
    useQueries: (K, X) => {
      const { ssrState: j, queryClient: P, prefetchQuery: J, client: ee } = h(),
        ae = ym(ee),
        ne = K(ae);
      if (typeof window > "u" && j === "prepass")
        for (const le of ne) {
          var ue;
          const de = le;
          ((ue = de.trpc) === null || ue === void 0 ? void 0 : ue.ssr) !== !1 &&
            !P.getQueryCache().find({ queryKey: de.queryKey }) &&
            J(de.queryKey, de);
        }
      return k0(
        {
          queries: ne.map((le) =>
            (0, ce.default)(
              (0, ce.default)({}, le),
              {},
              { queryKey: le.queryKey },
            ),
          ),
          combine: X?.combine,
        },
        P,
      );
    },
    useSuspenseQueries: (K) => {
      const { queryClient: X, client: j } = h(),
        P = ym(j),
        J = K(P),
        ee = fx(
          {
            queries: J.map((ae) =>
              (0, ce.default)(
                (0, ce.default)({}, ae),
                {},
                { queryFn: ae.queryFn, queryKey: ae.queryKey },
              ),
            ),
          },
          X,
        );
      return [ee.map((ae) => ae.data), ee];
    },
    useMutation: w,
    useSubscription: O,
    useInfiniteQuery: B,
    usePrefetchInfiniteQuery: q,
    useSuspenseInfiniteQuery: F,
  };
}
function zw(n) {
  const r = Ow(n);
  return Vf((s) =>
    s === "useContext" || s === "useUtils"
      ? () => {
          const l = n.useUtils();
          return E.useMemo(() => jw(l), [l]);
        }
      : n.hasOwnProperty(s)
        ? n[s]
        : r[s],
  );
}
function Bw(n) {
  const r = Nw();
  return zw(r);
}
const If = Bw(),
  Uw = "app_session_id",
  qw = "Please login (10001)",
  Pw = "__Host-oauth_state",
  Lw = (n) => btoa(JSON.stringify(n));
var $u = { exports: {} },
  gs = {},
  ef = { exports: {} },
  tf = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var bm;
function Qw() {
  return (
    bm ||
      ((bm = 1),
      (function (n) {
        function r(C, U) {
          var R = C.length;
          C.push(U);
          e: for (; 0 < R;) {
            var ie = (R - 1) >>> 1,
              he = C[ie];
            if (0 < c(he, U)) ((C[ie] = U), (C[R] = he), (R = ie));
            else break e;
          }
        }
        function s(C) {
          return C.length === 0 ? null : C[0];
        }
        function l(C) {
          if (C.length === 0) return null;
          var U = C[0],
            R = C.pop();
          if (R !== U) {
            C[0] = R;
            e: for (var ie = 0, he = C.length, S = he >>> 1; ie < S;) {
              var Q = 2 * (ie + 1) - 1,
                N = C[Q],
                Y = Q + 1,
                $ = C[Y];
              if (0 > c(N, R))
                Y < he && 0 > c($, N)
                  ? ((C[ie] = $), (C[Y] = R), (ie = Y))
                  : ((C[ie] = N), (C[Q] = R), (ie = Q));
              else if (Y < he && 0 > c($, R))
                ((C[ie] = $), (C[Y] = R), (ie = Y));
              else break e;
            }
          }
          return U;
        }
        function c(C, U) {
          var R = C.sortIndex - U.sortIndex;
          return R !== 0 ? R : C.id - U.id;
        }
        if (
          ((n.unstable_now = void 0),
          typeof performance == "object" &&
            typeof performance.now == "function")
        ) {
          var f = performance;
          n.unstable_now = function () {
            return f.now();
          };
        } else {
          var d = Date,
            h = d.now();
          n.unstable_now = function () {
            return d.now() - h;
          };
        }
        var p = [],
          m = [],
          x = 1,
          v = null,
          w = 3,
          _ = !1,
          H = !1,
          O = !1,
          B = !1,
          q = typeof setTimeout == "function" ? setTimeout : null,
          F = typeof clearTimeout == "function" ? clearTimeout : null,
          W = typeof setImmediate < "u" ? setImmediate : null;
        function te(C) {
          for (var U = s(m); U !== null;) {
            if (U.callback === null) l(m);
            else if (U.startTime <= C)
              (l(m), (U.sortIndex = U.expirationTime), r(p, U));
            else break;
            U = s(m);
          }
        }
        function K(C) {
          if (((O = !1), te(C), !H))
            if (s(p) !== null) ((H = !0), X || ((X = !0), ne()));
            else {
              var U = s(m);
              U !== null && de(K, U.startTime - C);
            }
        }
        var X = !1,
          j = -1,
          P = 5,
          J = -1;
        function ee() {
          return B ? !0 : !(n.unstable_now() - J < P);
        }
        function ae() {
          if (((B = !1), X)) {
            var C = n.unstable_now();
            J = C;
            var U = !0;
            try {
              e: {
                ((H = !1), O && ((O = !1), F(j), (j = -1)), (_ = !0));
                var R = w;
                try {
                  t: {
                    for (
                      te(C), v = s(p);
                      v !== null && !(v.expirationTime > C && ee());
                    ) {
                      var ie = v.callback;
                      if (typeof ie == "function") {
                        ((v.callback = null), (w = v.priorityLevel));
                        var he = ie(v.expirationTime <= C);
                        if (((C = n.unstable_now()), typeof he == "function")) {
                          ((v.callback = he), te(C), (U = !0));
                          break t;
                        }
                        (v === s(p) && l(p), te(C));
                      } else l(p);
                      v = s(p);
                    }
                    if (v !== null) U = !0;
                    else {
                      var S = s(m);
                      (S !== null && de(K, S.startTime - C), (U = !1));
                    }
                  }
                  break e;
                } finally {
                  ((v = null), (w = R), (_ = !1));
                }
                U = void 0;
              }
            } finally {
              U ? ne() : (X = !1);
            }
          }
        }
        var ne;
        if (typeof W == "function")
          ne = function () {
            W(ae);
          };
        else if (typeof MessageChannel < "u") {
          var ue = new MessageChannel(),
            le = ue.port2;
          ((ue.port1.onmessage = ae),
            (ne = function () {
              le.postMessage(null);
            }));
        } else
          ne = function () {
            q(ae, 0);
          };
        function de(C, U) {
          j = q(function () {
            C(n.unstable_now());
          }, U);
        }
        ((n.unstable_IdlePriority = 5),
          (n.unstable_ImmediatePriority = 1),
          (n.unstable_LowPriority = 4),
          (n.unstable_NormalPriority = 3),
          (n.unstable_Profiling = null),
          (n.unstable_UserBlockingPriority = 2),
          (n.unstable_cancelCallback = function (C) {
            C.callback = null;
          }),
          (n.unstable_forceFrameRate = function (C) {
            0 > C || 125 < C
              ? console.error(
                  "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
                )
              : (P = 0 < C ? Math.floor(1e3 / C) : 5);
          }),
          (n.unstable_getCurrentPriorityLevel = function () {
            return w;
          }),
          (n.unstable_next = function (C) {
            switch (w) {
              case 1:
              case 2:
              case 3:
                var U = 3;
                break;
              default:
                U = w;
            }
            var R = w;
            w = U;
            try {
              return C();
            } finally {
              w = R;
            }
          }),
          (n.unstable_requestPaint = function () {
            B = !0;
          }),
          (n.unstable_runWithPriority = function (C, U) {
            switch (C) {
              case 1:
              case 2:
              case 3:
              case 4:
              case 5:
                break;
              default:
                C = 3;
            }
            var R = w;
            w = C;
            try {
              return U();
            } finally {
              w = R;
            }
          }),
          (n.unstable_scheduleCallback = function (C, U, R) {
            var ie = n.unstable_now();
            switch (
              (typeof R == "object" && R !== null
                ? ((R = R.delay),
                  (R = typeof R == "number" && 0 < R ? ie + R : ie))
                : (R = ie),
              C)
            ) {
              case 1:
                var he = -1;
                break;
              case 2:
                he = 250;
                break;
              case 5:
                he = 1073741823;
                break;
              case 4:
                he = 1e4;
                break;
              default:
                he = 5e3;
            }
            return (
              (he = R + he),
              (C = {
                id: x++,
                callback: U,
                priorityLevel: C,
                startTime: R,
                expirationTime: he,
                sortIndex: -1,
              }),
              R > ie
                ? ((C.sortIndex = R),
                  r(m, C),
                  s(p) === null &&
                    C === s(m) &&
                    (O ? (F(j), (j = -1)) : (O = !0), de(K, R - ie)))
                : ((C.sortIndex = he),
                  r(p, C),
                  H || _ || ((H = !0), X || ((X = !0), ne()))),
              C
            );
          }),
          (n.unstable_shouldYield = ee),
          (n.unstable_wrapCallback = function (C) {
            var U = w;
            return function () {
              var R = w;
              w = U;
              try {
                return C.apply(this, arguments);
              } finally {
                w = R;
              }
            };
          }));
      })(tf)),
    tf
  );
}
var xm;
function Gw() {
  return (xm || ((xm = 1), (ef.exports = Qw())), ef.exports);
}
var nf = { exports: {} },
  At = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var wm;
function Yw() {
  if (wm) return At;
  wm = 1;
  var n = bo();
  function r(p) {
    var m = "https://react.dev/errors/" + p;
    if (1 < arguments.length) {
      m += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var x = 2; x < arguments.length; x++)
        m += "&args[]=" + encodeURIComponent(arguments[x]);
    }
    return (
      "Minified React error #" +
      p +
      "; visit " +
      m +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function s() {}
  var l = {
      d: {
        f: s,
        r: function () {
          throw Error(r(522));
        },
        D: s,
        C: s,
        L: s,
        m: s,
        X: s,
        S: s,
        M: s,
      },
      p: 0,
      findDOMNode: null,
    },
    c = Symbol.for("react.portal");
  function f(p, m, x) {
    var v =
      3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: c,
      key: v == null ? null : "" + v,
      children: p,
      containerInfo: m,
      implementation: x,
    };
  }
  var d = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function h(p, m) {
    if (p === "font") return "";
    if (typeof m == "string") return m === "use-credentials" ? m : "";
  }
  return (
    (At.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = l),
    (At.createPortal = function (p, m) {
      var x =
        2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!m || (m.nodeType !== 1 && m.nodeType !== 9 && m.nodeType !== 11))
        throw Error(r(299));
      return f(p, m, null, x);
    }),
    (At.flushSync = function (p) {
      var m = d.T,
        x = l.p;
      try {
        if (((d.T = null), (l.p = 2), p)) return p();
      } finally {
        ((d.T = m), (l.p = x), l.d.f());
      }
    }),
    (At.preconnect = function (p, m) {
      typeof p == "string" &&
        (m
          ? ((m = m.crossOrigin),
            (m =
              typeof m == "string"
                ? m === "use-credentials"
                  ? m
                  : ""
                : void 0))
          : (m = null),
        l.d.C(p, m));
    }),
    (At.prefetchDNS = function (p) {
      typeof p == "string" && l.d.D(p);
    }),
    (At.preinit = function (p, m) {
      if (typeof p == "string" && m && typeof m.as == "string") {
        var x = m.as,
          v = h(x, m.crossOrigin),
          w = typeof m.integrity == "string" ? m.integrity : void 0,
          _ = typeof m.fetchPriority == "string" ? m.fetchPriority : void 0;
        x === "style"
          ? l.d.S(p, typeof m.precedence == "string" ? m.precedence : void 0, {
              crossOrigin: v,
              integrity: w,
              fetchPriority: _,
            })
          : x === "script" &&
            l.d.X(p, {
              crossOrigin: v,
              integrity: w,
              fetchPriority: _,
              nonce: typeof m.nonce == "string" ? m.nonce : void 0,
            });
      }
    }),
    (At.preinitModule = function (p, m) {
      if (typeof p == "string")
        if (typeof m == "object" && m !== null) {
          if (m.as == null || m.as === "script") {
            var x = h(m.as, m.crossOrigin);
            l.d.M(p, {
              crossOrigin: x,
              integrity: typeof m.integrity == "string" ? m.integrity : void 0,
              nonce: typeof m.nonce == "string" ? m.nonce : void 0,
            });
          }
        } else m == null && l.d.M(p);
    }),
    (At.preload = function (p, m) {
      if (
        typeof p == "string" &&
        typeof m == "object" &&
        m !== null &&
        typeof m.as == "string"
      ) {
        var x = m.as,
          v = h(x, m.crossOrigin);
        l.d.L(p, x, {
          crossOrigin: v,
          integrity: typeof m.integrity == "string" ? m.integrity : void 0,
          nonce: typeof m.nonce == "string" ? m.nonce : void 0,
          type: typeof m.type == "string" ? m.type : void 0,
          fetchPriority:
            typeof m.fetchPriority == "string" ? m.fetchPriority : void 0,
          referrerPolicy:
            typeof m.referrerPolicy == "string" ? m.referrerPolicy : void 0,
          imageSrcSet:
            typeof m.imageSrcSet == "string" ? m.imageSrcSet : void 0,
          imageSizes: typeof m.imageSizes == "string" ? m.imageSizes : void 0,
          media: typeof m.media == "string" ? m.media : void 0,
        });
      }
    }),
    (At.preloadModule = function (p, m) {
      if (typeof p == "string")
        if (m) {
          var x = h(m.as, m.crossOrigin);
          l.d.m(p, {
            as: typeof m.as == "string" && m.as !== "script" ? m.as : void 0,
            crossOrigin: x,
            integrity: typeof m.integrity == "string" ? m.integrity : void 0,
          });
        } else l.d.m(p);
    }),
    (At.requestFormReset = function (p) {
      l.d.r(p);
    }),
    (At.unstable_batchedUpdates = function (p, m) {
      return p(m);
    }),
    (At.useFormState = function (p, m, x) {
      return d.H.useFormState(p, m, x);
    }),
    (At.useFormStatus = function () {
      return d.H.useHostTransitionStatus();
    }),
    (At.version = "19.2.1"),
    At
  );
}
var Sm;
function W0() {
  if (Sm) return nf.exports;
  Sm = 1;
  function n() {
    if (!(
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
    ))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
      } catch (r) {
        console.error(r);
      }
  }
  return (n(), (nf.exports = Yw()), nf.exports);
}
/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Am;
function Kw() {
  if (Am) return gs;
  Am = 1;
  var n = Gw(),
    r = bo(),
    s = W0();
  function l(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var a = 2; a < arguments.length; a++)
        t += "&args[]=" + encodeURIComponent(arguments[a]);
    }
    return (
      "Minified React error #" +
      e +
      "; visit " +
      t +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function c(e) {
    return !(!e || (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11));
  }
  function f(e) {
    var t = e,
      a = e;
    if (e.alternate) for (; t.return;) t = t.return;
    else {
      e = t;
      do ((t = e), (t.flags & 4098) !== 0 && (a = t.return), (e = t.return));
      while (e);
    }
    return t.tag === 3 ? a : null;
  }
  function d(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (
        (t === null && ((e = e.alternate), e !== null && (t = e.memoizedState)),
        t !== null)
      )
        return t.dehydrated;
    }
    return null;
  }
  function h(e) {
    if (e.tag === 31) {
      var t = e.memoizedState;
      if (
        (t === null && ((e = e.alternate), e !== null && (t = e.memoizedState)),
        t !== null)
      )
        return t.dehydrated;
    }
    return null;
  }
  function p(e) {
    if (f(e) !== e) throw Error(l(188));
  }
  function m(e) {
    var t = e.alternate;
    if (!t) {
      if (((t = f(e)), t === null)) throw Error(l(188));
      return t !== e ? null : e;
    }
    for (var a = e, i = t; ;) {
      var o = a.return;
      if (o === null) break;
      var u = o.alternate;
      if (u === null) {
        if (((i = o.return), i !== null)) {
          a = i;
          continue;
        }
        break;
      }
      if (o.child === u.child) {
        for (u = o.child; u;) {
          if (u === a) return (p(o), e);
          if (u === i) return (p(o), t);
          u = u.sibling;
        }
        throw Error(l(188));
      }
      if (a.return !== i.return) ((a = o), (i = u));
      else {
        for (var g = !1, b = o.child; b;) {
          if (b === a) {
            ((g = !0), (a = o), (i = u));
            break;
          }
          if (b === i) {
            ((g = !0), (i = o), (a = u));
            break;
          }
          b = b.sibling;
        }
        if (!g) {
          for (b = u.child; b;) {
            if (b === a) {
              ((g = !0), (a = u), (i = o));
              break;
            }
            if (b === i) {
              ((g = !0), (i = u), (a = o));
              break;
            }
            b = b.sibling;
          }
          if (!g) throw Error(l(189));
        }
      }
      if (a.alternate !== i) throw Error(l(190));
    }
    if (a.tag !== 3) throw Error(l(188));
    return a.stateNode.current === a ? e : t;
  }
  function x(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null;) {
      if (((t = x(e)), t !== null)) return t;
      e = e.sibling;
    }
    return null;
  }
  var v = Object.assign,
    w = Symbol.for("react.element"),
    _ = Symbol.for("react.transitional.element"),
    H = Symbol.for("react.portal"),
    O = Symbol.for("react.fragment"),
    B = Symbol.for("react.strict_mode"),
    q = Symbol.for("react.profiler"),
    F = Symbol.for("react.consumer"),
    W = Symbol.for("react.context"),
    te = Symbol.for("react.forward_ref"),
    K = Symbol.for("react.suspense"),
    X = Symbol.for("react.suspense_list"),
    j = Symbol.for("react.memo"),
    P = Symbol.for("react.lazy"),
    J = Symbol.for("react.activity"),
    ee = Symbol.for("react.memo_cache_sentinel"),
    ae = Symbol.iterator;
  function ne(e) {
    return e === null || typeof e != "object"
      ? null
      : ((e = (ae && e[ae]) || e["@@iterator"]),
        typeof e == "function" ? e : null);
  }
  var ue = Symbol.for("react.client.reference");
  function le(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === ue ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case O:
        return "Fragment";
      case q:
        return "Profiler";
      case B:
        return "StrictMode";
      case K:
        return "Suspense";
      case X:
        return "SuspenseList";
      case J:
        return "Activity";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case H:
          return "Portal";
        case W:
          return e.displayName || "Context";
        case F:
          return (e._context.displayName || "Context") + ".Consumer";
        case te:
          var t = e.render;
          return (
            (e = e.displayName),
            e ||
              ((e = t.displayName || t.name || ""),
              (e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")),
            e
          );
        case j:
          return (
            (t = e.displayName || null),
            t !== null ? t : le(e.type) || "Memo"
          );
        case P:
          ((t = e._payload), (e = e._init));
          try {
            return le(e(t));
          } catch {}
      }
    return null;
  }
  var de = Array.isArray,
    C = r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    U = s.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    R = { pending: !1, data: null, method: null, action: null },
    ie = [],
    he = -1;
  function S(e) {
    return { current: e };
  }
  function Q(e) {
    0 > he || ((e.current = ie[he]), (ie[he] = null), he--);
  }
  function N(e, t) {
    (he++, (ie[he] = e.current), (e.current = t));
  }
  var Y = S(null),
    $ = S(null),
    fe = S(null),
    oe = S(null);
  function be(e, t) {
    switch ((N(fe, t), N($, e), N(Y, null), t.nodeType)) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? Sg(e) : 0;
        break;
      default:
        if (((e = t.tagName), (t = t.namespaceURI)))
          ((t = Sg(t)), (e = Ag(t, e)));
        else
          switch (e) {
            case "svg":
              e = 1;
              break;
            case "math":
              e = 2;
              break;
            default:
              e = 0;
          }
    }
    (Q(Y), N(Y, e));
  }
  function Oe() {
    (Q(Y), Q($), Q(fe));
  }
  function Ie(e) {
    e.memoizedState !== null && N(oe, e);
    var t = Y.current,
      a = Ag(t, e.type);
    t !== a && (N($, e), N(Y, a));
  }
  function ot(e) {
    ($.current === e && (Q(Y), Q($)),
      oe.current === e && (Q(oe), (cs._currentValue = R)));
  }
  var at, un;
  function Tt(e) {
    if (at === void 0)
      try {
        throw Error();
      } catch (a) {
        var t = a.stack.trim().match(/\n( *(at )?)/);
        ((at = (t && t[1]) || ""),
          (un =
            -1 <
            a.stack.indexOf(`
    at`)
              ? " (<anonymous>)"
              : -1 < a.stack.indexOf("@")
                ? "@unknown:0:0"
                : ""));
      }
    return (
      `
` +
      at +
      e +
      un
    );
  }
  var sa = !1;
  function Mn(e, t) {
    if (!e || sa) return "";
    sa = !0;
    var a = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var i = {
        DetermineComponentFrameRoot: function () {
          try {
            if (t) {
              var I = function () {
                throw Error();
              };
              if (
                (Object.defineProperty(I.prototype, "props", {
                  set: function () {
                    throw Error();
                  },
                }),
                typeof Reflect == "object" && Reflect.construct)
              ) {
                try {
                  Reflect.construct(I, []);
                } catch (L) {
                  var z = L;
                }
                Reflect.construct(e, [], I);
              } else {
                try {
                  I.call();
                } catch (L) {
                  z = L;
                }
                e.call(I.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (L) {
                z = L;
              }
              (I = e()) &&
                typeof I.catch == "function" &&
                I.catch(function () {});
            }
          } catch (L) {
            if (L && z && typeof L.stack == "string") return [L.stack, z.stack];
          }
          return [null, null];
        },
      };
      i.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var o = Object.getOwnPropertyDescriptor(
        i.DetermineComponentFrameRoot,
        "name",
      );
      o &&
        o.configurable &&
        Object.defineProperty(i.DetermineComponentFrameRoot, "name", {
          value: "DetermineComponentFrameRoot",
        });
      var u = i.DetermineComponentFrameRoot(),
        g = u[0],
        b = u[1];
      if (g && b) {
        var A = g.split(`
`),
          M = b.split(`
`);
        for (
          o = i = 0;
          i < A.length && !A[i].includes("DetermineComponentFrameRoot");
        )
          i++;
        for (; o < M.length && !M[o].includes("DetermineComponentFrameRoot");)
          o++;
        if (i === A.length || o === M.length)
          for (
            i = A.length - 1, o = M.length - 1;
            1 <= i && 0 <= o && A[i] !== M[o];
          )
            o--;
        for (; 1 <= i && 0 <= o; i--, o--)
          if (A[i] !== M[o]) {
            if (i !== 1 || o !== 1)
              do
                if ((i--, o--, 0 > o || A[i] !== M[o])) {
                  var V =
                    `
` + A[i].replace(" at new ", " at ");
                  return (
                    e.displayName &&
                      V.includes("<anonymous>") &&
                      (V = V.replace("<anonymous>", e.displayName)),
                    V
                  );
                }
              while (1 <= i && 0 <= o);
            break;
          }
      }
    } finally {
      ((sa = !1), (Error.prepareStackTrace = a));
    }
    return (a = e ? e.displayName || e.name : "") ? Tt(a) : "";
  }
  function G(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return Tt(e.type);
      case 16:
        return Tt("Lazy");
      case 13:
        return e.child !== t && t !== null
          ? Tt("Suspense Fallback")
          : Tt("Suspense");
      case 19:
        return Tt("SuspenseList");
      case 0:
      case 15:
        return Mn(e.type, !1);
      case 11:
        return Mn(e.type.render, !1);
      case 1:
        return Mn(e.type, !0);
      case 31:
        return Tt("Activity");
      default:
        return "";
    }
  }
  function se(e) {
    try {
      var t = "",
        a = null;
      do ((t += G(e, a)), (a = e), (e = e.return));
      while (e);
      return t;
    } catch (i) {
      return (
        `
Error generating stack: ` +
        i.message +
        `
` +
        i.stack
      );
    }
  }
  var we = Object.prototype.hasOwnProperty,
    qe = n.unstable_scheduleCallback,
    la = n.unstable_cancelCallback,
    ft = n.unstable_shouldYield,
    Ht = n.unstable_requestPaint,
    gt = n.unstable_now,
    No = n.unstable_getCurrentPriorityLevel,
    Ga = n.unstable_ImmediatePriority,
    Ns = n.unstable_UserBlockingPriority,
    Ya = n.unstable_NormalPriority,
    Si = n.unstable_LowPriority,
    Nn = n.unstable_IdlePriority,
    zs = n.log,
    oa = n.unstable_setDisableYieldValue,
    Ka = null,
    Ot = null;
  function fn(e) {
    if (
      (typeof zs == "function" && oa(e),
      Ot && typeof Ot.setStrictMode == "function")
    )
      try {
        Ot.setStrictMode(Ka, e);
      } catch {}
  }
  var wt = Math.clz32 ? Math.clz32 : bn,
    zo = Math.log,
    Ai = Math.LN2;
  function bn(e) {
    return ((e >>>= 0), e === 0 ? 32 : (31 - ((zo(e) / Ai) | 0)) | 0);
  }
  var Ar = 256,
    _r = 262144,
    Va = 4194304;
  function xn(e) {
    var t = e & 42;
    if (t !== 0) return t;
    switch (e & -e) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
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
        return e & 261888;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return e & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return e;
    }
  }
  function Se(e, t, a) {
    var i = e.pendingLanes;
    if (i === 0) return 0;
    var o = 0,
      u = e.suspendedLanes,
      g = e.pingedLanes;
    e = e.warmLanes;
    var b = i & 134217727;
    return (
      b !== 0
        ? ((i = b & ~u),
          i !== 0
            ? (o = xn(i))
            : ((g &= b),
              g !== 0
                ? (o = xn(g))
                : a || ((a = b & ~e), a !== 0 && (o = xn(a)))))
        : ((b = i & ~u),
          b !== 0
            ? (o = xn(b))
            : g !== 0
              ? (o = xn(g))
              : a || ((a = i & ~e), a !== 0 && (o = xn(a)))),
      o === 0
        ? 0
        : t !== 0 &&
            t !== o &&
            (t & u) === 0 &&
            ((u = o & -o),
            (a = t & -t),
            u >= a || (u === 32 && (a & 4194048) !== 0))
          ? t
          : o
    );
  }
  function Ve(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function dt(e, t) {
    switch (e) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return t + 250;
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
      case 2097152:
        return t + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function St() {
    var e = Va;
    return ((Va <<= 1), (Va & 62914560) === 0 && (Va = 4194304), e);
  }
  function ca(e) {
    for (var t = [], a = 0; 31 > a; a++) t.push(e);
    return t;
  }
  function Ze(e, t) {
    ((e.pendingLanes |= t),
      t !== 268435456 &&
        ((e.suspendedLanes = 0), (e.pingedLanes = 0), (e.warmLanes = 0)));
  }
  function jt(e, t, a, i, o, u) {
    var g = e.pendingLanes;
    ((e.pendingLanes = a),
      (e.suspendedLanes = 0),
      (e.pingedLanes = 0),
      (e.warmLanes = 0),
      (e.expiredLanes &= a),
      (e.entangledLanes &= a),
      (e.errorRecoveryDisabledLanes &= a),
      (e.shellSuspendCounter = 0));
    var b = e.entanglements,
      A = e.expirationTimes,
      M = e.hiddenUpdates;
    for (a = g & ~a; 0 < a;) {
      var V = 31 - wt(a),
        I = 1 << V;
      ((b[V] = 0), (A[V] = -1));
      var z = M[V];
      if (z !== null)
        for (M[V] = null, V = 0; V < z.length; V++) {
          var L = z[V];
          L !== null && (L.lane &= -536870913);
        }
      a &= ~I;
    }
    (i !== 0 && Xa(e, i, 0),
      u !== 0 && o === 0 && e.tag !== 0 && (e.suspendedLanes |= u & ~(g & ~t)));
  }
  function Xa(e, t, a) {
    ((e.pendingLanes |= t), (e.suspendedLanes &= ~t));
    var i = 31 - wt(t);
    ((e.entangledLanes |= t),
      (e.entanglements[i] = e.entanglements[i] | 1073741824 | (a & 261930)));
  }
  function kt(e, t) {
    var a = (e.entangledLanes |= t);
    for (e = e.entanglements; a;) {
      var i = 31 - wt(a),
        o = 1 << i;
      ((o & t) | (e[i] & t) && (e[i] |= t), (a &= ~o));
    }
  }
  function Rt(e, t) {
    var a = t & -t;
    return (
      (a = (a & 42) !== 0 ? 1 : Or(a)),
      (a & (e.suspendedLanes | t)) !== 0 ? 0 : a
    );
  }
  function Or(e) {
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
      default:
        e = 0;
    }
    return e;
  }
  function dn(e) {
    return (
      (e &= -e),
      2 < e ? (8 < e ? ((e & 134217727) !== 0 ? 32 : 268435456) : 8) : 2
    );
  }
  function Bo() {
    var e = U.p;
    return e !== 0 ? e : ((e = window.event), e === void 0 ? 32 : Vg(e.type));
  }
  function od(e, t) {
    var a = U.p;
    try {
      return ((U.p = e), t());
    } finally {
      U.p = a;
    }
  }
  var ua = Math.random().toString(36).slice(2),
    mt = "__reactFiber$" + ua,
    Dt = "__reactProps$" + ua,
    Cr = "__reactContainer$" + ua,
    Uo = "__reactEvents$" + ua,
    bv = "__reactListeners$" + ua,
    xv = "__reactHandles$" + ua,
    cd = "__reactResources$" + ua,
    _i = "__reactMarker$" + ua;
  function qo(e) {
    (delete e[mt], delete e[Dt], delete e[Uo], delete e[bv], delete e[xv]);
  }
  function Er(e) {
    var t = e[mt];
    if (t) return t;
    for (var a = e.parentNode; a;) {
      if ((t = a[Cr] || a[mt])) {
        if (
          ((a = t.alternate),
          t.child !== null || (a !== null && a.child !== null))
        )
          for (e = jg(e); e !== null;) {
            if ((a = e[mt])) return a;
            e = jg(e);
          }
        return t;
      }
      ((e = a), (a = e.parentNode));
    }
    return null;
  }
  function Tr(e) {
    if ((e = e[mt] || e[Cr])) {
      var t = e.tag;
      if (
        t === 5 ||
        t === 6 ||
        t === 13 ||
        t === 31 ||
        t === 26 ||
        t === 27 ||
        t === 3
      )
        return e;
    }
    return null;
  }
  function Oi(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(l(33));
  }
  function Hr(e) {
    var t = e[cd];
    return (
      t ||
        (t = e[cd] =
          { hoistableStyles: new Map(), hoistableScripts: new Map() }),
      t
    );
  }
  function ht(e) {
    e[_i] = !0;
  }
  var ud = new Set(),
    fd = {};
  function Za(e, t) {
    (jr(e, t), jr(e + "Capture", t));
  }
  function jr(e, t) {
    for (fd[e] = t, e = 0; e < t.length; e++) ud.add(t[e]);
  }
  var wv = RegExp(
      "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$",
    ),
    dd = {},
    hd = {};
  function Sv(e) {
    return we.call(hd, e)
      ? !0
      : we.call(dd, e)
        ? !1
        : wv.test(e)
          ? (hd[e] = !0)
          : ((dd[e] = !0), !1);
  }
  function Bs(e, t, a) {
    if (Sv(t))
      if (a === null) e.removeAttribute(t);
      else {
        switch (typeof a) {
          case "undefined":
          case "function":
          case "symbol":
            e.removeAttribute(t);
            return;
          case "boolean":
            var i = t.toLowerCase().slice(0, 5);
            if (i !== "data-" && i !== "aria-") {
              e.removeAttribute(t);
              return;
            }
        }
        e.setAttribute(t, "" + a);
      }
  }
  function Us(e, t, a) {
    if (a === null) e.removeAttribute(t);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(t);
          return;
      }
      e.setAttribute(t, "" + a);
    }
  }
  function zn(e, t, a, i) {
    if (i === null) e.removeAttribute(a);
    else {
      switch (typeof i) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(a);
          return;
      }
      e.setAttributeNS(t, a, "" + i);
    }
  }
  function Wt(e) {
    switch (typeof e) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function pd(e) {
    var t = e.type;
    return (
      (e = e.nodeName) &&
      e.toLowerCase() === "input" &&
      (t === "checkbox" || t === "radio")
    );
  }
  function Av(e, t, a) {
    var i = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
    if (
      !e.hasOwnProperty(t) &&
      typeof i < "u" &&
      typeof i.get == "function" &&
      typeof i.set == "function"
    ) {
      var o = i.get,
        u = i.set;
      return (
        Object.defineProperty(e, t, {
          configurable: !0,
          get: function () {
            return o.call(this);
          },
          set: function (g) {
            ((a = "" + g), u.call(this, g));
          },
        }),
        Object.defineProperty(e, t, { enumerable: i.enumerable }),
        {
          getValue: function () {
            return a;
          },
          setValue: function (g) {
            a = "" + g;
          },
          stopTracking: function () {
            ((e._valueTracker = null), delete e[t]);
          },
        }
      );
    }
  }
  function Po(e) {
    if (!e._valueTracker) {
      var t = pd(e) ? "checked" : "value";
      e._valueTracker = Av(e, t, "" + e[t]);
    }
  }
  function gd(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var a = t.getValue(),
      i = "";
    return (
      e && (i = pd(e) ? (e.checked ? "true" : "false") : e.value),
      (e = i),
      e !== a ? (t.setValue(e), !0) : !1
    );
  }
  function qs(e) {
    if (
      ((e = e || (typeof document < "u" ? document : void 0)), typeof e > "u")
    )
      return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  var _v = /[\n"\\]/g;
  function $t(e) {
    return e.replace(_v, function (t) {
      return "\\" + t.charCodeAt(0).toString(16) + " ";
    });
  }
  function Lo(e, t, a, i, o, u, g, b) {
    ((e.name = ""),
      g != null &&
      typeof g != "function" &&
      typeof g != "symbol" &&
      typeof g != "boolean"
        ? (e.type = g)
        : e.removeAttribute("type"),
      t != null
        ? g === "number"
          ? ((t === 0 && e.value === "") || e.value != t) &&
            (e.value = "" + Wt(t))
          : e.value !== "" + Wt(t) && (e.value = "" + Wt(t))
        : (g !== "submit" && g !== "reset") || e.removeAttribute("value"),
      t != null
        ? Qo(e, g, Wt(t))
        : a != null
          ? Qo(e, g, Wt(a))
          : i != null && e.removeAttribute("value"),
      o == null && u != null && (e.defaultChecked = !!u),
      o != null &&
        (e.checked = o && typeof o != "function" && typeof o != "symbol"),
      b != null &&
      typeof b != "function" &&
      typeof b != "symbol" &&
      typeof b != "boolean"
        ? (e.name = "" + Wt(b))
        : e.removeAttribute("name"));
  }
  function md(e, t, a, i, o, u, g, b) {
    if (
      (u != null &&
        typeof u != "function" &&
        typeof u != "symbol" &&
        typeof u != "boolean" &&
        (e.type = u),
      t != null || a != null)
    ) {
      if (!((u !== "submit" && u !== "reset") || t != null)) {
        Po(e);
        return;
      }
      ((a = a != null ? "" + Wt(a) : ""),
        (t = t != null ? "" + Wt(t) : a),
        b || t === e.value || (e.value = t),
        (e.defaultValue = t));
    }
    ((i = i ?? o),
      (i = typeof i != "function" && typeof i != "symbol" && !!i),
      (e.checked = b ? e.checked : !!i),
      (e.defaultChecked = !!i),
      g != null &&
        typeof g != "function" &&
        typeof g != "symbol" &&
        typeof g != "boolean" &&
        (e.name = g),
      Po(e));
  }
  function Qo(e, t, a) {
    (t === "number" && qs(e.ownerDocument) === e) ||
      e.defaultValue === "" + a ||
      (e.defaultValue = "" + a);
  }
  function kr(e, t, a, i) {
    if (((e = e.options), t)) {
      t = {};
      for (var o = 0; o < a.length; o++) t["$" + a[o]] = !0;
      for (a = 0; a < e.length; a++)
        ((o = t.hasOwnProperty("$" + e[a].value)),
          e[a].selected !== o && (e[a].selected = o),
          o && i && (e[a].defaultSelected = !0));
    } else {
      for (a = "" + Wt(a), t = null, o = 0; o < e.length; o++) {
        if (e[o].value === a) {
          ((e[o].selected = !0), i && (e[o].defaultSelected = !0));
          return;
        }
        t !== null || e[o].disabled || (t = e[o]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function yd(e, t, a) {
    if (
      t != null &&
      ((t = "" + Wt(t)), t !== e.value && (e.value = t), a == null)
    ) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = a != null ? "" + Wt(a) : "";
  }
  function vd(e, t, a, i) {
    if (t == null) {
      if (i != null) {
        if (a != null) throw Error(l(92));
        if (de(i)) {
          if (1 < i.length) throw Error(l(93));
          i = i[0];
        }
        a = i;
      }
      (a == null && (a = ""), (t = a));
    }
    ((a = Wt(t)),
      (e.defaultValue = a),
      (i = e.textContent),
      i === a && i !== "" && i !== null && (e.value = i),
      Po(e));
  }
  function Rr(e, t) {
    if (t) {
      var a = e.firstChild;
      if (a && a === e.lastChild && a.nodeType === 3) {
        a.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Ov = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " ",
    ),
  );
  function bd(e, t, a) {
    var i = t.indexOf("--") === 0;
    a == null || typeof a == "boolean" || a === ""
      ? i
        ? e.setProperty(t, "")
        : t === "float"
          ? (e.cssFloat = "")
          : (e[t] = "")
      : i
        ? e.setProperty(t, a)
        : typeof a != "number" || a === 0 || Ov.has(t)
          ? t === "float"
            ? (e.cssFloat = a)
            : (e[t] = ("" + a).trim())
          : (e[t] = a + "px");
  }
  function xd(e, t, a) {
    if (t != null && typeof t != "object") throw Error(l(62));
    if (((e = e.style), a != null)) {
      for (var i in a)
        !a.hasOwnProperty(i) ||
          (t != null && t.hasOwnProperty(i)) ||
          (i.indexOf("--") === 0
            ? e.setProperty(i, "")
            : i === "float"
              ? (e.cssFloat = "")
              : (e[i] = ""));
      for (var o in t)
        ((i = t[o]), t.hasOwnProperty(o) && a[o] !== i && bd(e, o, i));
    } else for (var u in t) t.hasOwnProperty(u) && bd(e, u, t[u]);
  }
  function Go(e) {
    if (e.indexOf("-") === -1) return !1;
    switch (e) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var Cv = new Map([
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
      ["xHeight", "x-height"],
    ]),
    Ev =
      /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Ps(e) {
    return Ev.test("" + e)
      ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')"
      : e;
  }
  function Bn() {}
  var Yo = null;
  function Ko(e) {
    return (
      (e = e.target || e.srcElement || window),
      e.correspondingUseElement && (e = e.correspondingUseElement),
      e.nodeType === 3 ? e.parentNode : e
    );
  }
  var Dr = null,
    Mr = null;
  function wd(e) {
    var t = Tr(e);
    if (t && (e = t.stateNode)) {
      var a = e[Dt] || null;
      e: switch (((e = t.stateNode), t.type)) {
        case "input":
          if (
            (Lo(
              e,
              a.value,
              a.defaultValue,
              a.defaultValue,
              a.checked,
              a.defaultChecked,
              a.type,
              a.name,
            ),
            (t = a.name),
            a.type === "radio" && t != null)
          ) {
            for (a = e; a.parentNode;) a = a.parentNode;
            for (
              a = a.querySelectorAll(
                'input[name="' + $t("" + t) + '"][type="radio"]',
              ),
                t = 0;
              t < a.length;
              t++
            ) {
              var i = a[t];
              if (i !== e && i.form === e.form) {
                var o = i[Dt] || null;
                if (!o) throw Error(l(90));
                Lo(
                  i,
                  o.value,
                  o.defaultValue,
                  o.defaultValue,
                  o.checked,
                  o.defaultChecked,
                  o.type,
                  o.name,
                );
              }
            }
            for (t = 0; t < a.length; t++)
              ((i = a[t]), i.form === e.form && gd(i));
          }
          break e;
        case "textarea":
          yd(e, a.value, a.defaultValue);
          break e;
        case "select":
          ((t = a.value), t != null && kr(e, !!a.multiple, t, !1));
      }
    }
  }
  var Vo = !1;
  function Sd(e, t, a) {
    if (Vo) return e(t, a);
    Vo = !0;
    try {
      var i = e(t);
      return i;
    } finally {
      if (
        ((Vo = !1),
        (Dr !== null || Mr !== null) &&
          (El(), Dr && ((t = Dr), (e = Mr), (Mr = Dr = null), wd(t), e)))
      )
        for (t = 0; t < e.length; t++) wd(e[t]);
    }
  }
  function Ci(e, t) {
    var a = e.stateNode;
    if (a === null) return null;
    var i = a[Dt] || null;
    if (i === null) return null;
    a = i[t];
    e: switch (t) {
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
        ((i = !i.disabled) ||
          ((e = e.type),
          (i = !(
            e === "button" ||
            e === "input" ||
            e === "select" ||
            e === "textarea"
          ))),
          (e = !i));
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (a && typeof a != "function") throw Error(l(231, t, typeof a));
    return a;
  }
  var Un = !(
      typeof window > "u" ||
      typeof window.document > "u" ||
      typeof window.document.createElement > "u"
    ),
    Xo = !1;
  if (Un)
    try {
      var Ei = {};
      (Object.defineProperty(Ei, "passive", {
        get: function () {
          Xo = !0;
        },
      }),
        window.addEventListener("test", Ei, Ei),
        window.removeEventListener("test", Ei, Ei));
    } catch {
      Xo = !1;
    }
  var fa = null,
    Zo = null,
    Ls = null;
  function Ad() {
    if (Ls) return Ls;
    var e,
      t = Zo,
      a = t.length,
      i,
      o = "value" in fa ? fa.value : fa.textContent,
      u = o.length;
    for (e = 0; e < a && t[e] === o[e]; e++);
    var g = a - e;
    for (i = 1; i <= g && t[a - i] === o[u - i]; i++);
    return (Ls = o.slice(e, 1 < i ? 1 - i : void 0));
  }
  function Qs(e) {
    var t = e.keyCode;
    return (
      "charCode" in e
        ? ((e = e.charCode), e === 0 && t === 13 && (e = 13))
        : (e = t),
      e === 10 && (e = 13),
      32 <= e || e === 13 ? e : 0
    );
  }
  function Gs() {
    return !0;
  }
  function _d() {
    return !1;
  }
  function Mt(e) {
    function t(a, i, o, u, g) {
      ((this._reactName = a),
        (this._targetInst = o),
        (this.type = i),
        (this.nativeEvent = u),
        (this.target = g),
        (this.currentTarget = null));
      for (var b in e)
        e.hasOwnProperty(b) && ((a = e[b]), (this[b] = a ? a(u) : u[b]));
      return (
        (this.isDefaultPrevented = (
          u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1
        )
          ? Gs
          : _d),
        (this.isPropagationStopped = _d),
        this
      );
    }
    return (
      v(t.prototype, {
        preventDefault: function () {
          this.defaultPrevented = !0;
          var a = this.nativeEvent;
          a &&
            (a.preventDefault
              ? a.preventDefault()
              : typeof a.returnValue != "unknown" && (a.returnValue = !1),
            (this.isDefaultPrevented = Gs));
        },
        stopPropagation: function () {
          var a = this.nativeEvent;
          a &&
            (a.stopPropagation
              ? a.stopPropagation()
              : typeof a.cancelBubble != "unknown" && (a.cancelBubble = !0),
            (this.isPropagationStopped = Gs));
        },
        persist: function () {},
        isPersistent: Gs,
      }),
      t
    );
  }
  var Ia = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function (e) {
        return e.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0,
    },
    Ys = Mt(Ia),
    Ti = v({}, Ia, { view: 0, detail: 0 }),
    Tv = Mt(Ti),
    Io,
    Fo,
    Hi,
    Ks = v({}, Ti, {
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
      getModifierState: Wo,
      button: 0,
      buttons: 0,
      relatedTarget: function (e) {
        return e.relatedTarget === void 0
          ? e.fromElement === e.srcElement
            ? e.toElement
            : e.fromElement
          : e.relatedTarget;
      },
      movementX: function (e) {
        return "movementX" in e
          ? e.movementX
          : (e !== Hi &&
              (Hi && e.type === "mousemove"
                ? ((Io = e.screenX - Hi.screenX), (Fo = e.screenY - Hi.screenY))
                : (Fo = Io = 0),
              (Hi = e)),
            Io);
      },
      movementY: function (e) {
        return "movementY" in e ? e.movementY : Fo;
      },
    }),
    Od = Mt(Ks),
    Hv = v({}, Ks, { dataTransfer: 0 }),
    jv = Mt(Hv),
    kv = v({}, Ti, { relatedTarget: 0 }),
    Jo = Mt(kv),
    Rv = v({}, Ia, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
    Dv = Mt(Rv),
    Mv = v({}, Ia, {
      clipboardData: function (e) {
        return "clipboardData" in e ? e.clipboardData : window.clipboardData;
      },
    }),
    Nv = Mt(Mv),
    zv = v({}, Ia, { data: 0 }),
    Cd = Mt(zv),
    Bv = {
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
      MozPrintableKey: "Unidentified",
    },
    Uv = {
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
      224: "Meta",
    },
    qv = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey",
    };
  function Pv(e) {
    var t = this.nativeEvent;
    return t.getModifierState
      ? t.getModifierState(e)
      : (e = qv[e])
        ? !!t[e]
        : !1;
  }
  function Wo() {
    return Pv;
  }
  var Lv = v({}, Ti, {
      key: function (e) {
        if (e.key) {
          var t = Bv[e.key] || e.key;
          if (t !== "Unidentified") return t;
        }
        return e.type === "keypress"
          ? ((e = Qs(e)), e === 13 ? "Enter" : String.fromCharCode(e))
          : e.type === "keydown" || e.type === "keyup"
            ? Uv[e.keyCode] || "Unidentified"
            : "";
      },
      code: 0,
      location: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      repeat: 0,
      locale: 0,
      getModifierState: Wo,
      charCode: function (e) {
        return e.type === "keypress" ? Qs(e) : 0;
      },
      keyCode: function (e) {
        return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
      },
      which: function (e) {
        return e.type === "keypress"
          ? Qs(e)
          : e.type === "keydown" || e.type === "keyup"
            ? e.keyCode
            : 0;
      },
    }),
    Qv = Mt(Lv),
    Gv = v({}, Ks, {
      pointerId: 0,
      width: 0,
      height: 0,
      pressure: 0,
      tangentialPressure: 0,
      tiltX: 0,
      tiltY: 0,
      twist: 0,
      pointerType: 0,
      isPrimary: 0,
    }),
    Ed = Mt(Gv),
    Yv = v({}, Ti, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: Wo,
    }),
    Kv = Mt(Yv),
    Vv = v({}, Ia, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
    Xv = Mt(Vv),
    Zv = v({}, Ks, {
      deltaX: function (e) {
        return "deltaX" in e
          ? e.deltaX
          : "wheelDeltaX" in e
            ? -e.wheelDeltaX
            : 0;
      },
      deltaY: function (e) {
        return "deltaY" in e
          ? e.deltaY
          : "wheelDeltaY" in e
            ? -e.wheelDeltaY
            : "wheelDelta" in e
              ? -e.wheelDelta
              : 0;
      },
      deltaZ: 0,
      deltaMode: 0,
    }),
    Iv = Mt(Zv),
    Fv = v({}, Ia, { newState: 0, oldState: 0 }),
    Jv = Mt(Fv),
    Wv = [9, 13, 27, 32],
    $o = Un && "CompositionEvent" in window,
    ji = null;
  Un && "documentMode" in document && (ji = document.documentMode);
  var $v = Un && "TextEvent" in window && !ji,
    Td = Un && (!$o || (ji && 8 < ji && 11 >= ji)),
    Hd = " ",
    jd = !1;
  function kd(e, t) {
    switch (e) {
      case "keyup":
        return Wv.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function Rd(e) {
    return (
      (e = e.detail),
      typeof e == "object" && "data" in e ? e.data : null
    );
  }
  var Nr = !1;
  function eb(e, t) {
    switch (e) {
      case "compositionend":
        return Rd(t);
      case "keypress":
        return t.which !== 32 ? null : ((jd = !0), Hd);
      case "textInput":
        return ((e = t.data), e === Hd && jd ? null : e);
      default:
        return null;
    }
  }
  function tb(e, t) {
    if (Nr)
      return e === "compositionend" || (!$o && kd(e, t))
        ? ((e = Ad()), (Ls = Zo = fa = null), (Nr = !1), e)
        : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || (t.ctrlKey && t.altKey)) {
          if (t.char && 1 < t.char.length) return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return Td && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var nb = {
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
    week: !0,
  };
  function Dd(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!nb[e.type] : t === "textarea";
  }
  function Md(e, t, a, i) {
    (Dr ? (Mr ? Mr.push(i) : (Mr = [i])) : (Dr = i),
      (t = Ml(t, "onChange")),
      0 < t.length &&
        ((a = new Ys("onChange", "change", null, a, i)),
        e.push({ event: a, listeners: t })));
  }
  var ki = null,
    Ri = null;
  function ab(e) {
    mg(e, 0);
  }
  function Vs(e) {
    var t = Oi(e);
    if (gd(t)) return e;
  }
  function Nd(e, t) {
    if (e === "change") return t;
  }
  var zd = !1;
  if (Un) {
    var ec;
    if (Un) {
      var tc = "oninput" in document;
      if (!tc) {
        var Bd = document.createElement("div");
        (Bd.setAttribute("oninput", "return;"),
          (tc = typeof Bd.oninput == "function"));
      }
      ec = tc;
    } else ec = !1;
    zd = ec && (!document.documentMode || 9 < document.documentMode);
  }
  function Ud() {
    ki && (ki.detachEvent("onpropertychange", qd), (Ri = ki = null));
  }
  function qd(e) {
    if (e.propertyName === "value" && Vs(Ri)) {
      var t = [];
      (Md(t, Ri, e, Ko(e)), Sd(ab, t));
    }
  }
  function rb(e, t, a) {
    e === "focusin"
      ? (Ud(), (ki = t), (Ri = a), ki.attachEvent("onpropertychange", qd))
      : e === "focusout" && Ud();
  }
  function ib(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return Vs(Ri);
  }
  function sb(e, t) {
    if (e === "click") return Vs(t);
  }
  function lb(e, t) {
    if (e === "input" || e === "change") return Vs(t);
  }
  function ob(e, t) {
    return (e === t && (e !== 0 || 1 / e === 1 / t)) || (e !== e && t !== t);
  }
  var Lt = typeof Object.is == "function" ? Object.is : ob;
  function Di(e, t) {
    if (Lt(e, t)) return !0;
    if (
      typeof e != "object" ||
      e === null ||
      typeof t != "object" ||
      t === null
    )
      return !1;
    var a = Object.keys(e),
      i = Object.keys(t);
    if (a.length !== i.length) return !1;
    for (i = 0; i < a.length; i++) {
      var o = a[i];
      if (!we.call(t, o) || !Lt(e[o], t[o])) return !1;
    }
    return !0;
  }
  function Pd(e) {
    for (; e && e.firstChild;) e = e.firstChild;
    return e;
  }
  function Ld(e, t) {
    var a = Pd(e);
    e = 0;
    for (var i; a;) {
      if (a.nodeType === 3) {
        if (((i = e + a.textContent.length), e <= t && i >= t))
          return { node: a, offset: t - e };
        e = i;
      }
      e: {
        for (; a;) {
          if (a.nextSibling) {
            a = a.nextSibling;
            break e;
          }
          a = a.parentNode;
        }
        a = void 0;
      }
      a = Pd(a);
    }
  }
  function Qd(e, t) {
    return e && t
      ? e === t
        ? !0
        : e && e.nodeType === 3
          ? !1
          : t && t.nodeType === 3
            ? Qd(e, t.parentNode)
            : "contains" in e
              ? e.contains(t)
              : e.compareDocumentPosition
                ? !!(e.compareDocumentPosition(t) & 16)
                : !1
      : !1;
  }
  function Gd(e) {
    e =
      e != null &&
      e.ownerDocument != null &&
      e.ownerDocument.defaultView != null
        ? e.ownerDocument.defaultView
        : window;
    for (var t = qs(e.document); t instanceof e.HTMLIFrameElement;) {
      try {
        var a = typeof t.contentWindow.location.href == "string";
      } catch {
        a = !1;
      }
      if (a) e = t.contentWindow;
      else break;
      t = qs(e.document);
    }
    return t;
  }
  function nc(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return (
      t &&
      ((t === "input" &&
        (e.type === "text" ||
          e.type === "search" ||
          e.type === "tel" ||
          e.type === "url" ||
          e.type === "password")) ||
        t === "textarea" ||
        e.contentEditable === "true")
    );
  }
  var cb = Un && "documentMode" in document && 11 >= document.documentMode,
    zr = null,
    ac = null,
    Mi = null,
    rc = !1;
  function Yd(e, t, a) {
    var i =
      a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
    rc ||
      zr == null ||
      zr !== qs(i) ||
      ((i = zr),
      "selectionStart" in i && nc(i)
        ? (i = { start: i.selectionStart, end: i.selectionEnd })
        : ((i = (
            (i.ownerDocument && i.ownerDocument.defaultView) ||
            window
          ).getSelection()),
          (i = {
            anchorNode: i.anchorNode,
            anchorOffset: i.anchorOffset,
            focusNode: i.focusNode,
            focusOffset: i.focusOffset,
          })),
      (Mi && Di(Mi, i)) ||
        ((Mi = i),
        (i = Ml(ac, "onSelect")),
        0 < i.length &&
          ((t = new Ys("onSelect", "select", null, t, a)),
          e.push({ event: t, listeners: i }),
          (t.target = zr))));
  }
  function Fa(e, t) {
    var a = {};
    return (
      (a[e.toLowerCase()] = t.toLowerCase()),
      (a["Webkit" + e] = "webkit" + t),
      (a["Moz" + e] = "moz" + t),
      a
    );
  }
  var Br = {
      animationend: Fa("Animation", "AnimationEnd"),
      animationiteration: Fa("Animation", "AnimationIteration"),
      animationstart: Fa("Animation", "AnimationStart"),
      transitionrun: Fa("Transition", "TransitionRun"),
      transitionstart: Fa("Transition", "TransitionStart"),
      transitioncancel: Fa("Transition", "TransitionCancel"),
      transitionend: Fa("Transition", "TransitionEnd"),
    },
    ic = {},
    Kd = {};
  Un &&
    ((Kd = document.createElement("div").style),
    "AnimationEvent" in window ||
      (delete Br.animationend.animation,
      delete Br.animationiteration.animation,
      delete Br.animationstart.animation),
    "TransitionEvent" in window || delete Br.transitionend.transition);
  function Ja(e) {
    if (ic[e]) return ic[e];
    if (!Br[e]) return e;
    var t = Br[e],
      a;
    for (a in t) if (t.hasOwnProperty(a) && a in Kd) return (ic[e] = t[a]);
    return e;
  }
  var Vd = Ja("animationend"),
    Xd = Ja("animationiteration"),
    Zd = Ja("animationstart"),
    ub = Ja("transitionrun"),
    fb = Ja("transitionstart"),
    db = Ja("transitioncancel"),
    Id = Ja("transitionend"),
    Fd = new Map(),
    sc =
      "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
        " ",
      );
  sc.push("scrollEnd");
  function hn(e, t) {
    (Fd.set(e, t), Za(t, [e]));
  }
  var Xs =
      typeof reportError == "function"
        ? reportError
        : function (e) {
            if (
              typeof window == "object" &&
              typeof window.ErrorEvent == "function"
            ) {
              var t = new window.ErrorEvent("error", {
                bubbles: !0,
                cancelable: !0,
                message:
                  typeof e == "object" &&
                  e !== null &&
                  typeof e.message == "string"
                    ? String(e.message)
                    : String(e),
                error: e,
              });
              if (!window.dispatchEvent(t)) return;
            } else if (
              typeof process == "object" &&
              typeof process.emit == "function"
            ) {
              process.emit("uncaughtException", e);
              return;
            }
            console.error(e);
          },
    en = [],
    Ur = 0,
    lc = 0;
  function Zs() {
    for (var e = Ur, t = (lc = Ur = 0); t < e;) {
      var a = en[t];
      en[t++] = null;
      var i = en[t];
      en[t++] = null;
      var o = en[t];
      en[t++] = null;
      var u = en[t];
      if (((en[t++] = null), i !== null && o !== null)) {
        var g = i.pending;
        (g === null ? (o.next = o) : ((o.next = g.next), (g.next = o)),
          (i.pending = o));
      }
      u !== 0 && Jd(a, o, u);
    }
  }
  function Is(e, t, a, i) {
    ((en[Ur++] = e),
      (en[Ur++] = t),
      (en[Ur++] = a),
      (en[Ur++] = i),
      (lc |= i),
      (e.lanes |= i),
      (e = e.alternate),
      e !== null && (e.lanes |= i));
  }
  function oc(e, t, a, i) {
    return (Is(e, t, a, i), Fs(e));
  }
  function Wa(e, t) {
    return (Is(e, null, null, t), Fs(e));
  }
  function Jd(e, t, a) {
    e.lanes |= a;
    var i = e.alternate;
    i !== null && (i.lanes |= a);
    for (var o = !1, u = e.return; u !== null;)
      ((u.childLanes |= a),
        (i = u.alternate),
        i !== null && (i.childLanes |= a),
        u.tag === 22 &&
          ((e = u.stateNode), e === null || e._visibility & 1 || (o = !0)),
        (e = u),
        (u = u.return));
    return e.tag === 3
      ? ((u = e.stateNode),
        o &&
          t !== null &&
          ((o = 31 - wt(a)),
          (e = u.hiddenUpdates),
          (i = e[o]),
          i === null ? (e[o] = [t]) : i.push(t),
          (t.lane = a | 536870912)),
        u)
      : null;
  }
  function Fs(e) {
    if (50 < ns) throw ((ns = 0), (yu = null), Error(l(185)));
    for (var t = e.return; t !== null;) ((e = t), (t = e.return));
    return e.tag === 3 ? e.stateNode : null;
  }
  var qr = {};
  function hb(e, t, a, i) {
    ((this.tag = e),
      (this.key = a),
      (this.sibling =
        this.child =
        this.return =
        this.stateNode =
        this.type =
        this.elementType =
          null),
      (this.index = 0),
      (this.refCleanup = this.ref = null),
      (this.pendingProps = t),
      (this.dependencies =
        this.memoizedState =
        this.updateQueue =
        this.memoizedProps =
          null),
      (this.mode = i),
      (this.subtreeFlags = this.flags = 0),
      (this.deletions = null),
      (this.childLanes = this.lanes = 0),
      (this.alternate = null));
  }
  function Qt(e, t, a, i) {
    return new hb(e, t, a, i);
  }
  function cc(e) {
    return ((e = e.prototype), !(!e || !e.isReactComponent));
  }
  function qn(e, t) {
    var a = e.alternate;
    return (
      a === null
        ? ((a = Qt(e.tag, t, e.key, e.mode)),
          (a.elementType = e.elementType),
          (a.type = e.type),
          (a.stateNode = e.stateNode),
          (a.alternate = e),
          (e.alternate = a))
        : ((a.pendingProps = t),
          (a.type = e.type),
          (a.flags = 0),
          (a.subtreeFlags = 0),
          (a.deletions = null)),
      (a.flags = e.flags & 65011712),
      (a.childLanes = e.childLanes),
      (a.lanes = e.lanes),
      (a.child = e.child),
      (a.memoizedProps = e.memoizedProps),
      (a.memoizedState = e.memoizedState),
      (a.updateQueue = e.updateQueue),
      (t = e.dependencies),
      (a.dependencies =
        t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }),
      (a.sibling = e.sibling),
      (a.index = e.index),
      (a.ref = e.ref),
      (a.refCleanup = e.refCleanup),
      a
    );
  }
  function Wd(e, t) {
    e.flags &= 65011714;
    var a = e.alternate;
    return (
      a === null
        ? ((e.childLanes = 0),
          (e.lanes = t),
          (e.child = null),
          (e.subtreeFlags = 0),
          (e.memoizedProps = null),
          (e.memoizedState = null),
          (e.updateQueue = null),
          (e.dependencies = null),
          (e.stateNode = null))
        : ((e.childLanes = a.childLanes),
          (e.lanes = a.lanes),
          (e.child = a.child),
          (e.subtreeFlags = 0),
          (e.deletions = null),
          (e.memoizedProps = a.memoizedProps),
          (e.memoizedState = a.memoizedState),
          (e.updateQueue = a.updateQueue),
          (e.type = a.type),
          (t = a.dependencies),
          (e.dependencies =
            t === null
              ? null
              : { lanes: t.lanes, firstContext: t.firstContext })),
      e
    );
  }
  function Js(e, t, a, i, o, u) {
    var g = 0;
    if (((i = e), typeof e == "function")) cc(e) && (g = 1);
    else if (typeof e == "string")
      g = v1(e, a, Y.current)
        ? 26
        : e === "html" || e === "head" || e === "body"
          ? 27
          : 5;
    else
      e: switch (e) {
        case J:
          return ((e = Qt(31, a, t, o)), (e.elementType = J), (e.lanes = u), e);
        case O:
          return $a(a.children, o, u, t);
        case B:
          ((g = 8), (o |= 24));
          break;
        case q:
          return (
            (e = Qt(12, a, t, o | 2)),
            (e.elementType = q),
            (e.lanes = u),
            e
          );
        case K:
          return ((e = Qt(13, a, t, o)), (e.elementType = K), (e.lanes = u), e);
        case X:
          return ((e = Qt(19, a, t, o)), (e.elementType = X), (e.lanes = u), e);
        default:
          if (typeof e == "object" && e !== null)
            switch (e.$$typeof) {
              case W:
                g = 10;
                break e;
              case F:
                g = 9;
                break e;
              case te:
                g = 11;
                break e;
              case j:
                g = 14;
                break e;
              case P:
                ((g = 16), (i = null));
                break e;
            }
          ((g = 29),
            (a = Error(l(130, e === null ? "null" : typeof e, ""))),
            (i = null));
      }
    return (
      (t = Qt(g, a, t, o)),
      (t.elementType = e),
      (t.type = i),
      (t.lanes = u),
      t
    );
  }
  function $a(e, t, a, i) {
    return ((e = Qt(7, e, i, t)), (e.lanes = a), e);
  }
  function uc(e, t, a) {
    return ((e = Qt(6, e, null, t)), (e.lanes = a), e);
  }
  function $d(e) {
    var t = Qt(18, null, null, 0);
    return ((t.stateNode = e), t);
  }
  function fc(e, t, a) {
    return (
      (t = Qt(4, e.children !== null ? e.children : [], e.key, t)),
      (t.lanes = a),
      (t.stateNode = {
        containerInfo: e.containerInfo,
        pendingChildren: null,
        implementation: e.implementation,
      }),
      t
    );
  }
  var eh = new WeakMap();
  function tn(e, t) {
    if (typeof e == "object" && e !== null) {
      var a = eh.get(e);
      return a !== void 0
        ? a
        : ((t = { value: e, source: t, stack: se(t) }), eh.set(e, t), t);
    }
    return { value: e, source: t, stack: se(t) };
  }
  var Pr = [],
    Lr = 0,
    Ws = null,
    Ni = 0,
    nn = [],
    an = 0,
    da = null,
    wn = 1,
    Sn = "";
  function Pn(e, t) {
    ((Pr[Lr++] = Ni), (Pr[Lr++] = Ws), (Ws = e), (Ni = t));
  }
  function th(e, t, a) {
    ((nn[an++] = wn), (nn[an++] = Sn), (nn[an++] = da), (da = e));
    var i = wn;
    e = Sn;
    var o = 32 - wt(i) - 1;
    ((i &= ~(1 << o)), (a += 1));
    var u = 32 - wt(t) + o;
    if (30 < u) {
      var g = o - (o % 5);
      ((u = (i & ((1 << g) - 1)).toString(32)),
        (i >>= g),
        (o -= g),
        (wn = (1 << (32 - wt(t) + o)) | (a << o) | i),
        (Sn = u + e));
    } else ((wn = (1 << u) | (a << o) | i), (Sn = e));
  }
  function dc(e) {
    e.return !== null && (Pn(e, 1), th(e, 1, 0));
  }
  function hc(e) {
    for (; e === Ws;)
      ((Ws = Pr[--Lr]), (Pr[Lr] = null), (Ni = Pr[--Lr]), (Pr[Lr] = null));
    for (; e === da;)
      ((da = nn[--an]),
        (nn[an] = null),
        (Sn = nn[--an]),
        (nn[an] = null),
        (wn = nn[--an]),
        (nn[an] = null));
  }
  function nh(e, t) {
    ((nn[an++] = wn),
      (nn[an++] = Sn),
      (nn[an++] = da),
      (wn = t.id),
      (Sn = t.overflow),
      (da = e));
  }
  var yt = null,
    Ye = null,
    Re = !1,
    ha = null,
    rn = !1,
    pc = Error(l(519));
  function pa(e) {
    var t = Error(
      l(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1]
          ? "text"
          : "HTML",
        "",
      ),
    );
    throw (zi(tn(t, e)), pc);
  }
  function ah(e) {
    var t = e.stateNode,
      a = e.type,
      i = e.memoizedProps;
    switch (((t[mt] = e), (t[Dt] = i), a)) {
      case "dialog":
        (He("cancel", t), He("close", t));
        break;
      case "iframe":
      case "object":
      case "embed":
        He("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < rs.length; a++) He(rs[a], t);
        break;
      case "source":
        He("error", t);
        break;
      case "img":
      case "image":
      case "link":
        (He("error", t), He("load", t));
        break;
      case "details":
        He("toggle", t);
        break;
      case "input":
        (He("invalid", t),
          md(
            t,
            i.value,
            i.defaultValue,
            i.checked,
            i.defaultChecked,
            i.type,
            i.name,
            !0,
          ));
        break;
      case "select":
        He("invalid", t);
        break;
      case "textarea":
        (He("invalid", t), vd(t, i.value, i.defaultValue, i.children));
    }
    ((a = i.children),
      (typeof a != "string" && typeof a != "number" && typeof a != "bigint") ||
      t.textContent === "" + a ||
      i.suppressHydrationWarning === !0 ||
      xg(t.textContent, a)
        ? (i.popover != null && (He("beforetoggle", t), He("toggle", t)),
          i.onScroll != null && He("scroll", t),
          i.onScrollEnd != null && He("scrollend", t),
          i.onClick != null && (t.onclick = Bn),
          (t = !0))
        : (t = !1),
      t || pa(e, !0));
  }
  function rh(e) {
    for (yt = e.return; yt;)
      switch (yt.tag) {
        case 5:
        case 31:
        case 13:
          rn = !1;
          return;
        case 27:
        case 3:
          rn = !0;
          return;
        default:
          yt = yt.return;
      }
  }
  function Qr(e) {
    if (e !== yt) return !1;
    if (!Re) return (rh(e), (Re = !0), !1);
    var t = e.tag,
      a;
    if (
      ((a = t !== 3 && t !== 27) &&
        ((a = t === 5) &&
          ((a = e.type),
          (a =
            !(a !== "form" && a !== "button") || Ru(e.type, e.memoizedProps))),
        (a = !a)),
      a && Ye && pa(e),
      rh(e),
      t === 13)
    ) {
      if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
        throw Error(l(317));
      Ye = Hg(e);
    } else if (t === 31) {
      if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
        throw Error(l(317));
      Ye = Hg(e);
    } else
      t === 27
        ? ((t = Ye), Ta(e.type) ? ((e = Bu), (Bu = null), (Ye = e)) : (Ye = t))
        : (Ye = yt ? ln(e.stateNode.nextSibling) : null);
    return !0;
  }
  function er() {
    ((Ye = yt = null), (Re = !1));
  }
  function gc() {
    var e = ha;
    return (
      e !== null &&
        (Ut === null ? (Ut = e) : Ut.push.apply(Ut, e), (ha = null)),
      e
    );
  }
  function zi(e) {
    ha === null ? (ha = [e]) : ha.push(e);
  }
  var mc = S(null),
    tr = null,
    Ln = null;
  function ga(e, t, a) {
    (N(mc, t._currentValue), (t._currentValue = a));
  }
  function Qn(e) {
    ((e._currentValue = mc.current), Q(mc));
  }
  function yc(e, t, a) {
    for (; e !== null;) {
      var i = e.alternate;
      if (
        ((e.childLanes & t) !== t
          ? ((e.childLanes |= t), i !== null && (i.childLanes |= t))
          : i !== null && (i.childLanes & t) !== t && (i.childLanes |= t),
        e === a)
      )
        break;
      e = e.return;
    }
  }
  function vc(e, t, a, i) {
    var o = e.child;
    for (o !== null && (o.return = e); o !== null;) {
      var u = o.dependencies;
      if (u !== null) {
        var g = o.child;
        u = u.firstContext;
        e: for (; u !== null;) {
          var b = u;
          u = o;
          for (var A = 0; A < t.length; A++)
            if (b.context === t[A]) {
              ((u.lanes |= a),
                (b = u.alternate),
                b !== null && (b.lanes |= a),
                yc(u.return, a, e),
                i || (g = null));
              break e;
            }
          u = b.next;
        }
      } else if (o.tag === 18) {
        if (((g = o.return), g === null)) throw Error(l(341));
        ((g.lanes |= a),
          (u = g.alternate),
          u !== null && (u.lanes |= a),
          yc(g, a, e),
          (g = null));
      } else g = o.child;
      if (g !== null) g.return = o;
      else
        for (g = o; g !== null;) {
          if (g === e) {
            g = null;
            break;
          }
          if (((o = g.sibling), o !== null)) {
            ((o.return = g.return), (g = o));
            break;
          }
          g = g.return;
        }
      o = g;
    }
  }
  function Gr(e, t, a, i) {
    e = null;
    for (var o = t, u = !1; o !== null;) {
      if (!u) {
        if ((o.flags & 524288) !== 0) u = !0;
        else if ((o.flags & 262144) !== 0) break;
      }
      if (o.tag === 10) {
        var g = o.alternate;
        if (g === null) throw Error(l(387));
        if (((g = g.memoizedProps), g !== null)) {
          var b = o.type;
          Lt(o.pendingProps.value, g.value) ||
            (e !== null ? e.push(b) : (e = [b]));
        }
      } else if (o === oe.current) {
        if (((g = o.alternate), g === null)) throw Error(l(387));
        g.memoizedState.memoizedState !== o.memoizedState.memoizedState &&
          (e !== null ? e.push(cs) : (e = [cs]));
      }
      o = o.return;
    }
    (e !== null && vc(t, e, a, i), (t.flags |= 262144));
  }
  function $s(e) {
    for (e = e.firstContext; e !== null;) {
      if (!Lt(e.context._currentValue, e.memoizedValue)) return !0;
      e = e.next;
    }
    return !1;
  }
  function nr(e) {
    ((tr = e),
      (Ln = null),
      (e = e.dependencies),
      e !== null && (e.firstContext = null));
  }
  function vt(e) {
    return ih(tr, e);
  }
  function el(e, t) {
    return (tr === null && nr(e), ih(e, t));
  }
  function ih(e, t) {
    var a = t._currentValue;
    if (((t = { context: t, memoizedValue: a, next: null }), Ln === null)) {
      if (e === null) throw Error(l(308));
      ((Ln = t),
        (e.dependencies = { lanes: 0, firstContext: t }),
        (e.flags |= 524288));
    } else Ln = Ln.next = t;
    return a;
  }
  var pb =
      typeof AbortController < "u"
        ? AbortController
        : function () {
            var e = [],
              t = (this.signal = {
                aborted: !1,
                addEventListener: function (a, i) {
                  e.push(i);
                },
              });
            this.abort = function () {
              ((t.aborted = !0),
                e.forEach(function (a) {
                  return a();
                }));
            };
          },
    gb = n.unstable_scheduleCallback,
    mb = n.unstable_NormalPriority,
    rt = {
      $$typeof: W,
      Consumer: null,
      Provider: null,
      _currentValue: null,
      _currentValue2: null,
      _threadCount: 0,
    };
  function bc() {
    return { controller: new pb(), data: new Map(), refCount: 0 };
  }
  function Bi(e) {
    (e.refCount--,
      e.refCount === 0 &&
        gb(mb, function () {
          e.controller.abort();
        }));
  }
  var Ui = null,
    xc = 0,
    Yr = 0,
    Kr = null;
  function yb(e, t) {
    if (Ui === null) {
      var a = (Ui = []);
      ((xc = 0),
        (Yr = Au()),
        (Kr = {
          status: "pending",
          value: void 0,
          then: function (i) {
            a.push(i);
          },
        }));
    }
    return (xc++, t.then(sh, sh), t);
  }
  function sh() {
    if (--xc === 0 && Ui !== null) {
      Kr !== null && (Kr.status = "fulfilled");
      var e = Ui;
      ((Ui = null), (Yr = 0), (Kr = null));
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function vb(e, t) {
    var a = [],
      i = {
        status: "pending",
        value: null,
        reason: null,
        then: function (o) {
          a.push(o);
        },
      };
    return (
      e.then(
        function () {
          ((i.status = "fulfilled"), (i.value = t));
          for (var o = 0; o < a.length; o++) (0, a[o])(t);
        },
        function (o) {
          for (i.status = "rejected", i.reason = o, o = 0; o < a.length; o++)
            (0, a[o])(void 0);
        },
      ),
      i
    );
  }
  var lh = C.S;
  C.S = function (e, t) {
    ((Yp = gt()),
      typeof t == "object" &&
        t !== null &&
        typeof t.then == "function" &&
        yb(e, t),
      lh !== null && lh(e, t));
  };
  var ar = S(null);
  function wc() {
    var e = ar.current;
    return e !== null ? e : Ge.pooledCache;
  }
  function tl(e, t) {
    t === null ? N(ar, ar.current) : N(ar, t.pool);
  }
  function oh() {
    var e = wc();
    return e === null ? null : { parent: rt._currentValue, pool: e };
  }
  var Vr = Error(l(460)),
    Sc = Error(l(474)),
    nl = Error(l(542)),
    al = { then: function () {} };
  function ch(e) {
    return ((e = e.status), e === "fulfilled" || e === "rejected");
  }
  function uh(e, t, a) {
    switch (
      ((a = e[a]),
      a === void 0 ? e.push(t) : a !== t && (t.then(Bn, Bn), (t = a)),
      t.status)
    ) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw ((e = t.reason), dh(e), e);
      default:
        if (typeof t.status == "string") t.then(Bn, Bn);
        else {
          if (((e = Ge), e !== null && 100 < e.shellSuspendCounter))
            throw Error(l(482));
          ((e = t),
            (e.status = "pending"),
            e.then(
              function (i) {
                if (t.status === "pending") {
                  var o = t;
                  ((o.status = "fulfilled"), (o.value = i));
                }
              },
              function (i) {
                if (t.status === "pending") {
                  var o = t;
                  ((o.status = "rejected"), (o.reason = i));
                }
              },
            ));
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw ((e = t.reason), dh(e), e);
        }
        throw ((ir = t), Vr);
    }
  }
  function rr(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (a) {
      throw a !== null && typeof a == "object" && typeof a.then == "function"
        ? ((ir = a), Vr)
        : a;
    }
  }
  var ir = null;
  function fh() {
    if (ir === null) throw Error(l(459));
    var e = ir;
    return ((ir = null), e);
  }
  function dh(e) {
    if (e === Vr || e === nl) throw Error(l(483));
  }
  var Xr = null,
    qi = 0;
  function rl(e) {
    var t = qi;
    return ((qi += 1), Xr === null && (Xr = []), uh(Xr, e, t));
  }
  function Pi(e, t) {
    ((t = t.props.ref), (e.ref = t !== void 0 ? t : null));
  }
  function il(e, t) {
    throw t.$$typeof === w
      ? Error(l(525))
      : ((e = Object.prototype.toString.call(t)),
        Error(
          l(
            31,
            e === "[object Object]"
              ? "object with keys {" + Object.keys(t).join(", ") + "}"
              : e,
          ),
        ));
  }
  function hh(e) {
    function t(k, T) {
      if (e) {
        var D = k.deletions;
        D === null ? ((k.deletions = [T]), (k.flags |= 16)) : D.push(T);
      }
    }
    function a(k, T) {
      if (!e) return null;
      for (; T !== null;) (t(k, T), (T = T.sibling));
      return null;
    }
    function i(k) {
      for (var T = new Map(); k !== null;)
        (k.key !== null ? T.set(k.key, k) : T.set(k.index, k), (k = k.sibling));
      return T;
    }
    function o(k, T) {
      return ((k = qn(k, T)), (k.index = 0), (k.sibling = null), k);
    }
    function u(k, T, D) {
      return (
        (k.index = D),
        e
          ? ((D = k.alternate),
            D !== null
              ? ((D = D.index), D < T ? ((k.flags |= 67108866), T) : D)
              : ((k.flags |= 67108866), T))
          : ((k.flags |= 1048576), T)
      );
    }
    function g(k) {
      return (e && k.alternate === null && (k.flags |= 67108866), k);
    }
    function b(k, T, D, Z) {
      return T === null || T.tag !== 6
        ? ((T = uc(D, k.mode, Z)), (T.return = k), T)
        : ((T = o(T, D)), (T.return = k), T);
    }
    function A(k, T, D, Z) {
      var ve = D.type;
      return ve === O
        ? V(k, T, D.props.children, Z, D.key)
        : T !== null &&
            (T.elementType === ve ||
              (typeof ve == "object" &&
                ve !== null &&
                ve.$$typeof === P &&
                rr(ve) === T.type))
          ? ((T = o(T, D.props)), Pi(T, D), (T.return = k), T)
          : ((T = Js(D.type, D.key, D.props, null, k.mode, Z)),
            Pi(T, D),
            (T.return = k),
            T);
    }
    function M(k, T, D, Z) {
      return T === null ||
        T.tag !== 4 ||
        T.stateNode.containerInfo !== D.containerInfo ||
        T.stateNode.implementation !== D.implementation
        ? ((T = fc(D, k.mode, Z)), (T.return = k), T)
        : ((T = o(T, D.children || [])), (T.return = k), T);
    }
    function V(k, T, D, Z, ve) {
      return T === null || T.tag !== 7
        ? ((T = $a(D, k.mode, Z, ve)), (T.return = k), T)
        : ((T = o(T, D)), (T.return = k), T);
    }
    function I(k, T, D) {
      if (
        (typeof T == "string" && T !== "") ||
        typeof T == "number" ||
        typeof T == "bigint"
      )
        return ((T = uc("" + T, k.mode, D)), (T.return = k), T);
      if (typeof T == "object" && T !== null) {
        switch (T.$$typeof) {
          case _:
            return (
              (D = Js(T.type, T.key, T.props, null, k.mode, D)),
              Pi(D, T),
              (D.return = k),
              D
            );
          case H:
            return ((T = fc(T, k.mode, D)), (T.return = k), T);
          case P:
            return ((T = rr(T)), I(k, T, D));
        }
        if (de(T) || ne(T))
          return ((T = $a(T, k.mode, D, null)), (T.return = k), T);
        if (typeof T.then == "function") return I(k, rl(T), D);
        if (T.$$typeof === W) return I(k, el(k, T), D);
        il(k, T);
      }
      return null;
    }
    function z(k, T, D, Z) {
      var ve = T !== null ? T.key : null;
      if (
        (typeof D == "string" && D !== "") ||
        typeof D == "number" ||
        typeof D == "bigint"
      )
        return ve !== null ? null : b(k, T, "" + D, Z);
      if (typeof D == "object" && D !== null) {
        switch (D.$$typeof) {
          case _:
            return D.key === ve ? A(k, T, D, Z) : null;
          case H:
            return D.key === ve ? M(k, T, D, Z) : null;
          case P:
            return ((D = rr(D)), z(k, T, D, Z));
        }
        if (de(D) || ne(D)) return ve !== null ? null : V(k, T, D, Z, null);
        if (typeof D.then == "function") return z(k, T, rl(D), Z);
        if (D.$$typeof === W) return z(k, T, el(k, D), Z);
        il(k, D);
      }
      return null;
    }
    function L(k, T, D, Z, ve) {
      if (
        (typeof Z == "string" && Z !== "") ||
        typeof Z == "number" ||
        typeof Z == "bigint"
      )
        return ((k = k.get(D) || null), b(T, k, "" + Z, ve));
      if (typeof Z == "object" && Z !== null) {
        switch (Z.$$typeof) {
          case _:
            return (
              (k = k.get(Z.key === null ? D : Z.key) || null),
              A(T, k, Z, ve)
            );
          case H:
            return (
              (k = k.get(Z.key === null ? D : Z.key) || null),
              M(T, k, Z, ve)
            );
          case P:
            return ((Z = rr(Z)), L(k, T, D, Z, ve));
        }
        if (de(Z) || ne(Z))
          return ((k = k.get(D) || null), V(T, k, Z, ve, null));
        if (typeof Z.then == "function") return L(k, T, D, rl(Z), ve);
        if (Z.$$typeof === W) return L(k, T, D, el(T, Z), ve);
        il(T, Z);
      }
      return null;
    }
    function pe(k, T, D, Z) {
      for (
        var ve = null, De = null, ye = T, Ce = (T = 0), ke = null;
        ye !== null && Ce < D.length;
        Ce++
      ) {
        ye.index > Ce ? ((ke = ye), (ye = null)) : (ke = ye.sibling);
        var Me = z(k, ye, D[Ce], Z);
        if (Me === null) {
          ye === null && (ye = ke);
          break;
        }
        (e && ye && Me.alternate === null && t(k, ye),
          (T = u(Me, T, Ce)),
          De === null ? (ve = Me) : (De.sibling = Me),
          (De = Me),
          (ye = ke));
      }
      if (Ce === D.length) return (a(k, ye), Re && Pn(k, Ce), ve);
      if (ye === null) {
        for (; Ce < D.length; Ce++)
          ((ye = I(k, D[Ce], Z)),
            ye !== null &&
              ((T = u(ye, T, Ce)),
              De === null ? (ve = ye) : (De.sibling = ye),
              (De = ye)));
        return (Re && Pn(k, Ce), ve);
      }
      for (ye = i(ye); Ce < D.length; Ce++)
        ((ke = L(ye, k, Ce, D[Ce], Z)),
          ke !== null &&
            (e &&
              ke.alternate !== null &&
              ye.delete(ke.key === null ? Ce : ke.key),
            (T = u(ke, T, Ce)),
            De === null ? (ve = ke) : (De.sibling = ke),
            (De = ke)));
      return (
        e &&
          ye.forEach(function (Da) {
            return t(k, Da);
          }),
        Re && Pn(k, Ce),
        ve
      );
    }
    function xe(k, T, D, Z) {
      if (D == null) throw Error(l(151));
      for (
        var ve = null,
          De = null,
          ye = T,
          Ce = (T = 0),
          ke = null,
          Me = D.next();
        ye !== null && !Me.done;
        Ce++, Me = D.next()
      ) {
        ye.index > Ce ? ((ke = ye), (ye = null)) : (ke = ye.sibling);
        var Da = z(k, ye, Me.value, Z);
        if (Da === null) {
          ye === null && (ye = ke);
          break;
        }
        (e && ye && Da.alternate === null && t(k, ye),
          (T = u(Da, T, Ce)),
          De === null ? (ve = Da) : (De.sibling = Da),
          (De = Da),
          (ye = ke));
      }
      if (Me.done) return (a(k, ye), Re && Pn(k, Ce), ve);
      if (ye === null) {
        for (; !Me.done; Ce++, Me = D.next())
          ((Me = I(k, Me.value, Z)),
            Me !== null &&
              ((T = u(Me, T, Ce)),
              De === null ? (ve = Me) : (De.sibling = Me),
              (De = Me)));
        return (Re && Pn(k, Ce), ve);
      }
      for (ye = i(ye); !Me.done; Ce++, Me = D.next())
        ((Me = L(ye, k, Ce, Me.value, Z)),
          Me !== null &&
            (e &&
              Me.alternate !== null &&
              ye.delete(Me.key === null ? Ce : Me.key),
            (T = u(Me, T, Ce)),
            De === null ? (ve = Me) : (De.sibling = Me),
            (De = Me)));
      return (
        e &&
          ye.forEach(function (H1) {
            return t(k, H1);
          }),
        Re && Pn(k, Ce),
        ve
      );
    }
    function Qe(k, T, D, Z) {
      if (
        (typeof D == "object" &&
          D !== null &&
          D.type === O &&
          D.key === null &&
          (D = D.props.children),
        typeof D == "object" && D !== null)
      ) {
        switch (D.$$typeof) {
          case _:
            e: {
              for (var ve = D.key; T !== null;) {
                if (T.key === ve) {
                  if (((ve = D.type), ve === O)) {
                    if (T.tag === 7) {
                      (a(k, T.sibling),
                        (Z = o(T, D.props.children)),
                        (Z.return = k),
                        (k = Z));
                      break e;
                    }
                  } else if (
                    T.elementType === ve ||
                    (typeof ve == "object" &&
                      ve !== null &&
                      ve.$$typeof === P &&
                      rr(ve) === T.type)
                  ) {
                    (a(k, T.sibling),
                      (Z = o(T, D.props)),
                      Pi(Z, D),
                      (Z.return = k),
                      (k = Z));
                    break e;
                  }
                  a(k, T);
                  break;
                } else t(k, T);
                T = T.sibling;
              }
              D.type === O
                ? ((Z = $a(D.props.children, k.mode, Z, D.key)),
                  (Z.return = k),
                  (k = Z))
                : ((Z = Js(D.type, D.key, D.props, null, k.mode, Z)),
                  Pi(Z, D),
                  (Z.return = k),
                  (k = Z));
            }
            return g(k);
          case H:
            e: {
              for (ve = D.key; T !== null;) {
                if (T.key === ve)
                  if (
                    T.tag === 4 &&
                    T.stateNode.containerInfo === D.containerInfo &&
                    T.stateNode.implementation === D.implementation
                  ) {
                    (a(k, T.sibling),
                      (Z = o(T, D.children || [])),
                      (Z.return = k),
                      (k = Z));
                    break e;
                  } else {
                    a(k, T);
                    break;
                  }
                else t(k, T);
                T = T.sibling;
              }
              ((Z = fc(D, k.mode, Z)), (Z.return = k), (k = Z));
            }
            return g(k);
          case P:
            return ((D = rr(D)), Qe(k, T, D, Z));
        }
        if (de(D)) return pe(k, T, D, Z);
        if (ne(D)) {
          if (((ve = ne(D)), typeof ve != "function")) throw Error(l(150));
          return ((D = ve.call(D)), xe(k, T, D, Z));
        }
        if (typeof D.then == "function") return Qe(k, T, rl(D), Z);
        if (D.$$typeof === W) return Qe(k, T, el(k, D), Z);
        il(k, D);
      }
      return (typeof D == "string" && D !== "") ||
        typeof D == "number" ||
        typeof D == "bigint"
        ? ((D = "" + D),
          T !== null && T.tag === 6
            ? (a(k, T.sibling), (Z = o(T, D)), (Z.return = k), (k = Z))
            : (a(k, T), (Z = uc(D, k.mode, Z)), (Z.return = k), (k = Z)),
          g(k))
        : a(k, T);
    }
    return function (k, T, D, Z) {
      try {
        qi = 0;
        var ve = Qe(k, T, D, Z);
        return ((Xr = null), ve);
      } catch (ye) {
        if (ye === Vr || ye === nl) throw ye;
        var De = Qt(29, ye, null, k.mode);
        return ((De.lanes = Z), (De.return = k), De);
      } finally {
      }
    };
  }
  var sr = hh(!0),
    ph = hh(!1),
    ma = !1;
  function Ac(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null,
    };
  }
  function _c(e, t) {
    ((e = e.updateQueue),
      t.updateQueue === e &&
        (t.updateQueue = {
          baseState: e.baseState,
          firstBaseUpdate: e.firstBaseUpdate,
          lastBaseUpdate: e.lastBaseUpdate,
          shared: e.shared,
          callbacks: null,
        }));
  }
  function ya(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function va(e, t, a) {
    var i = e.updateQueue;
    if (i === null) return null;
    if (((i = i.shared), (ze & 2) !== 0)) {
      var o = i.pending;
      return (
        o === null ? (t.next = t) : ((t.next = o.next), (o.next = t)),
        (i.pending = t),
        (t = Fs(e)),
        Jd(e, null, a),
        t
      );
    }
    return (Is(e, i, t, a), Fs(e));
  }
  function Li(e, t, a) {
    if (
      ((t = t.updateQueue), t !== null && ((t = t.shared), (a & 4194048) !== 0))
    ) {
      var i = t.lanes;
      ((i &= e.pendingLanes), (a |= i), (t.lanes = a), kt(e, a));
    }
  }
  function Oc(e, t) {
    var a = e.updateQueue,
      i = e.alternate;
    if (i !== null && ((i = i.updateQueue), a === i)) {
      var o = null,
        u = null;
      if (((a = a.firstBaseUpdate), a !== null)) {
        do {
          var g = {
            lane: a.lane,
            tag: a.tag,
            payload: a.payload,
            callback: null,
            next: null,
          };
          (u === null ? (o = u = g) : (u = u.next = g), (a = a.next));
        } while (a !== null);
        u === null ? (o = u = t) : (u = u.next = t);
      } else o = u = t;
      ((a = {
        baseState: i.baseState,
        firstBaseUpdate: o,
        lastBaseUpdate: u,
        shared: i.shared,
        callbacks: i.callbacks,
      }),
        (e.updateQueue = a));
      return;
    }
    ((e = a.lastBaseUpdate),
      e === null ? (a.firstBaseUpdate = t) : (e.next = t),
      (a.lastBaseUpdate = t));
  }
  var Cc = !1;
  function Qi() {
    if (Cc) {
      var e = Kr;
      if (e !== null) throw e;
    }
  }
  function Gi(e, t, a, i) {
    Cc = !1;
    var o = e.updateQueue;
    ma = !1;
    var u = o.firstBaseUpdate,
      g = o.lastBaseUpdate,
      b = o.shared.pending;
    if (b !== null) {
      o.shared.pending = null;
      var A = b,
        M = A.next;
      ((A.next = null), g === null ? (u = M) : (g.next = M), (g = A));
      var V = e.alternate;
      V !== null &&
        ((V = V.updateQueue),
        (b = V.lastBaseUpdate),
        b !== g &&
          (b === null ? (V.firstBaseUpdate = M) : (b.next = M),
          (V.lastBaseUpdate = A)));
    }
    if (u !== null) {
      var I = o.baseState;
      ((g = 0), (V = M = A = null), (b = u));
      do {
        var z = b.lane & -536870913,
          L = z !== b.lane;
        if (L ? (je & z) === z : (i & z) === z) {
          (z !== 0 && z === Yr && (Cc = !0),
            V !== null &&
              (V = V.next =
                {
                  lane: 0,
                  tag: b.tag,
                  payload: b.payload,
                  callback: null,
                  next: null,
                }));
          e: {
            var pe = e,
              xe = b;
            z = t;
            var Qe = a;
            switch (xe.tag) {
              case 1:
                if (((pe = xe.payload), typeof pe == "function")) {
                  I = pe.call(Qe, I, z);
                  break e;
                }
                I = pe;
                break e;
              case 3:
                pe.flags = (pe.flags & -65537) | 128;
              case 0:
                if (
                  ((pe = xe.payload),
                  (z = typeof pe == "function" ? pe.call(Qe, I, z) : pe),
                  z == null)
                )
                  break e;
                I = v({}, I, z);
                break e;
              case 2:
                ma = !0;
            }
          }
          ((z = b.callback),
            z !== null &&
              ((e.flags |= 64),
              L && (e.flags |= 8192),
              (L = o.callbacks),
              L === null ? (o.callbacks = [z]) : L.push(z)));
        } else
          ((L = {
            lane: z,
            tag: b.tag,
            payload: b.payload,
            callback: b.callback,
            next: null,
          }),
            V === null ? ((M = V = L), (A = I)) : (V = V.next = L),
            (g |= z));
        if (((b = b.next), b === null)) {
          if (((b = o.shared.pending), b === null)) break;
          ((L = b),
            (b = L.next),
            (L.next = null),
            (o.lastBaseUpdate = L),
            (o.shared.pending = null));
        }
      } while (!0);
      (V === null && (A = I),
        (o.baseState = A),
        (o.firstBaseUpdate = M),
        (o.lastBaseUpdate = V),
        u === null && (o.shared.lanes = 0),
        (Aa |= g),
        (e.lanes = g),
        (e.memoizedState = I));
    }
  }
  function gh(e, t) {
    if (typeof e != "function") throw Error(l(191, e));
    e.call(t);
  }
  function mh(e, t) {
    var a = e.callbacks;
    if (a !== null)
      for (e.callbacks = null, e = 0; e < a.length; e++) gh(a[e], t);
  }
  var Zr = S(null),
    sl = S(0);
  function yh(e, t) {
    ((e = Jn), N(sl, e), N(Zr, t), (Jn = e | t.baseLanes));
  }
  function Ec() {
    (N(sl, Jn), N(Zr, Zr.current));
  }
  function Tc() {
    ((Jn = sl.current), Q(Zr), Q(sl));
  }
  var Gt = S(null),
    sn = null;
  function ba(e) {
    var t = e.alternate;
    (N(et, et.current & 1),
      N(Gt, e),
      sn === null &&
        (t === null || Zr.current !== null || t.memoizedState !== null) &&
        (sn = e));
  }
  function Hc(e) {
    (N(et, et.current), N(Gt, e), sn === null && (sn = e));
  }
  function vh(e) {
    e.tag === 22
      ? (N(et, et.current), N(Gt, e), sn === null && (sn = e))
      : xa();
  }
  function xa() {
    (N(et, et.current), N(Gt, Gt.current));
  }
  function Yt(e) {
    (Q(Gt), sn === e && (sn = null), Q(et));
  }
  var et = S(0);
  function ll(e) {
    for (var t = e; t !== null;) {
      if (t.tag === 13) {
        var a = t.memoizedState;
        if (a !== null && ((a = a.dehydrated), a === null || Nu(a) || zu(a)))
          return t;
      } else if (
        t.tag === 19 &&
        (t.memoizedProps.revealOrder === "forwards" ||
          t.memoizedProps.revealOrder === "backwards" ||
          t.memoizedProps.revealOrder === "unstable_legacy-backwards" ||
          t.memoizedProps.revealOrder === "together")
      ) {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        ((t.child.return = t), (t = t.child));
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null;) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      ((t.sibling.return = t.return), (t = t.sibling));
    }
    return null;
  }
  var Gn = 0,
    _e = null,
    Pe = null,
    it = null,
    ol = !1,
    Ir = !1,
    lr = !1,
    cl = 0,
    Yi = 0,
    Fr = null,
    bb = 0;
  function Fe() {
    throw Error(l(321));
  }
  function jc(e, t) {
    if (t === null) return !1;
    for (var a = 0; a < t.length && a < e.length; a++)
      if (!Lt(e[a], t[a])) return !1;
    return !0;
  }
  function kc(e, t, a, i, o, u) {
    return (
      (Gn = u),
      (_e = t),
      (t.memoizedState = null),
      (t.updateQueue = null),
      (t.lanes = 0),
      (C.H = e === null || e.memoizedState === null ? tp : Vc),
      (lr = !1),
      (u = a(i, o)),
      (lr = !1),
      Ir && (u = xh(t, a, i, o)),
      bh(e),
      u
    );
  }
  function bh(e) {
    C.H = Xi;
    var t = Pe !== null && Pe.next !== null;
    if (((Gn = 0), (it = Pe = _e = null), (ol = !1), (Yi = 0), (Fr = null), t))
      throw Error(l(300));
    e === null ||
      st ||
      ((e = e.dependencies), e !== null && $s(e) && (st = !0));
  }
  function xh(e, t, a, i) {
    _e = e;
    var o = 0;
    do {
      if ((Ir && (Fr = null), (Yi = 0), (Ir = !1), 25 <= o))
        throw Error(l(301));
      if (((o += 1), (it = Pe = null), e.updateQueue != null)) {
        var u = e.updateQueue;
        ((u.lastEffect = null),
          (u.events = null),
          (u.stores = null),
          u.memoCache != null && (u.memoCache.index = 0));
      }
      ((C.H = np), (u = t(a, i)));
    } while (Ir);
    return u;
  }
  function xb() {
    var e = C.H,
      t = e.useState()[0];
    return (
      (t = typeof t.then == "function" ? Ki(t) : t),
      (e = e.useState()[0]),
      (Pe !== null ? Pe.memoizedState : null) !== e && (_e.flags |= 1024),
      t
    );
  }
  function Rc() {
    var e = cl !== 0;
    return ((cl = 0), e);
  }
  function Dc(e, t, a) {
    ((t.updateQueue = e.updateQueue), (t.flags &= -2053), (e.lanes &= ~a));
  }
  function Mc(e) {
    if (ol) {
      for (e = e.memoizedState; e !== null;) {
        var t = e.queue;
        (t !== null && (t.pending = null), (e = e.next));
      }
      ol = !1;
    }
    ((Gn = 0), (it = Pe = _e = null), (Ir = !1), (Yi = cl = 0), (Fr = null));
  }
  function Ct() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null,
    };
    return (it === null ? (_e.memoizedState = it = e) : (it = it.next = e), it);
  }
  function tt() {
    if (Pe === null) {
      var e = _e.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Pe.next;
    var t = it === null ? _e.memoizedState : it.next;
    if (t !== null) ((it = t), (Pe = e));
    else {
      if (e === null)
        throw _e.alternate === null ? Error(l(467)) : Error(l(310));
      ((Pe = e),
        (e = {
          memoizedState: Pe.memoizedState,
          baseState: Pe.baseState,
          baseQueue: Pe.baseQueue,
          queue: Pe.queue,
          next: null,
        }),
        it === null ? (_e.memoizedState = it = e) : (it = it.next = e));
    }
    return it;
  }
  function ul() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Ki(e) {
    var t = Yi;
    return (
      (Yi += 1),
      Fr === null && (Fr = []),
      (e = uh(Fr, e, t)),
      (t = _e),
      (it === null ? t.memoizedState : it.next) === null &&
        ((t = t.alternate),
        (C.H = t === null || t.memoizedState === null ? tp : Vc)),
      e
    );
  }
  function fl(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return Ki(e);
      if (e.$$typeof === W) return vt(e);
    }
    throw Error(l(438, String(e)));
  }
  function Nc(e) {
    var t = null,
      a = _e.updateQueue;
    if ((a !== null && (t = a.memoCache), t == null)) {
      var i = _e.alternate;
      i !== null &&
        ((i = i.updateQueue),
        i !== null &&
          ((i = i.memoCache),
          i != null &&
            (t = {
              data: i.data.map(function (o) {
                return o.slice();
              }),
              index: 0,
            })));
    }
    if (
      (t == null && (t = { data: [], index: 0 }),
      a === null && ((a = ul()), (_e.updateQueue = a)),
      (a.memoCache = t),
      (a = t.data[t.index]),
      a === void 0)
    )
      for (a = t.data[t.index] = Array(e), i = 0; i < e; i++) a[i] = ee;
    return (t.index++, a);
  }
  function Yn(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function dl(e) {
    var t = tt();
    return zc(t, Pe, e);
  }
  function zc(e, t, a) {
    var i = e.queue;
    if (i === null) throw Error(l(311));
    i.lastRenderedReducer = a;
    var o = e.baseQueue,
      u = i.pending;
    if (u !== null) {
      if (o !== null) {
        var g = o.next;
        ((o.next = u.next), (u.next = g));
      }
      ((t.baseQueue = o = u), (i.pending = null));
    }
    if (((u = e.baseState), o === null)) e.memoizedState = u;
    else {
      t = o.next;
      var b = (g = null),
        A = null,
        M = t,
        V = !1;
      do {
        var I = M.lane & -536870913;
        if (I !== M.lane ? (je & I) === I : (Gn & I) === I) {
          var z = M.revertLane;
          if (z === 0)
            (A !== null &&
              (A = A.next =
                {
                  lane: 0,
                  revertLane: 0,
                  gesture: null,
                  action: M.action,
                  hasEagerState: M.hasEagerState,
                  eagerState: M.eagerState,
                  next: null,
                }),
              I === Yr && (V = !0));
          else if ((Gn & z) === z) {
            ((M = M.next), z === Yr && (V = !0));
            continue;
          } else
            ((I = {
              lane: 0,
              revertLane: M.revertLane,
              gesture: null,
              action: M.action,
              hasEagerState: M.hasEagerState,
              eagerState: M.eagerState,
              next: null,
            }),
              A === null ? ((b = A = I), (g = u)) : (A = A.next = I),
              (_e.lanes |= z),
              (Aa |= z));
          ((I = M.action),
            lr && a(u, I),
            (u = M.hasEagerState ? M.eagerState : a(u, I)));
        } else
          ((z = {
            lane: I,
            revertLane: M.revertLane,
            gesture: M.gesture,
            action: M.action,
            hasEagerState: M.hasEagerState,
            eagerState: M.eagerState,
            next: null,
          }),
            A === null ? ((b = A = z), (g = u)) : (A = A.next = z),
            (_e.lanes |= I),
            (Aa |= I));
        M = M.next;
      } while (M !== null && M !== t);
      if (
        (A === null ? (g = u) : (A.next = b),
        !Lt(u, e.memoizedState) && ((st = !0), V && ((a = Kr), a !== null)))
      )
        throw a;
      ((e.memoizedState = u),
        (e.baseState = g),
        (e.baseQueue = A),
        (i.lastRenderedState = u));
    }
    return (o === null && (i.lanes = 0), [e.memoizedState, i.dispatch]);
  }
  function Bc(e) {
    var t = tt(),
      a = t.queue;
    if (a === null) throw Error(l(311));
    a.lastRenderedReducer = e;
    var i = a.dispatch,
      o = a.pending,
      u = t.memoizedState;
    if (o !== null) {
      a.pending = null;
      var g = (o = o.next);
      do ((u = e(u, g.action)), (g = g.next));
      while (g !== o);
      (Lt(u, t.memoizedState) || (st = !0),
        (t.memoizedState = u),
        t.baseQueue === null && (t.baseState = u),
        (a.lastRenderedState = u));
    }
    return [u, i];
  }
  function wh(e, t, a) {
    var i = _e,
      o = tt(),
      u = Re;
    if (u) {
      if (a === void 0) throw Error(l(407));
      a = a();
    } else a = t();
    var g = !Lt((Pe || o).memoizedState, a);
    if (
      (g && ((o.memoizedState = a), (st = !0)),
      (o = o.queue),
      Pc(_h.bind(null, i, o, e), [e]),
      o.getSnapshot !== t || g || (it !== null && it.memoizedState.tag & 1))
    ) {
      if (
        ((i.flags |= 2048),
        Jr(9, { destroy: void 0 }, Ah.bind(null, i, o, a, t), null),
        Ge === null)
      )
        throw Error(l(349));
      u || (Gn & 127) !== 0 || Sh(i, t, a);
    }
    return a;
  }
  function Sh(e, t, a) {
    ((e.flags |= 16384),
      (e = { getSnapshot: t, value: a }),
      (t = _e.updateQueue),
      t === null
        ? ((t = ul()), (_e.updateQueue = t), (t.stores = [e]))
        : ((a = t.stores), a === null ? (t.stores = [e]) : a.push(e)));
  }
  function Ah(e, t, a, i) {
    ((t.value = a), (t.getSnapshot = i), Oh(t) && Ch(e));
  }
  function _h(e, t, a) {
    return a(function () {
      Oh(t) && Ch(e);
    });
  }
  function Oh(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var a = t();
      return !Lt(e, a);
    } catch {
      return !0;
    }
  }
  function Ch(e) {
    var t = Wa(e, 2);
    t !== null && qt(t, e, 2);
  }
  function Uc(e) {
    var t = Ct();
    if (typeof e == "function") {
      var a = e;
      if (((e = a()), lr)) {
        fn(!0);
        try {
          a();
        } finally {
          fn(!1);
        }
      }
    }
    return (
      (t.memoizedState = t.baseState = e),
      (t.queue = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Yn,
        lastRenderedState: e,
      }),
      t
    );
  }
  function Eh(e, t, a, i) {
    return ((e.baseState = a), zc(e, Pe, typeof i == "function" ? i : Yn));
  }
  function wb(e, t, a, i, o) {
    if (gl(e)) throw Error(l(485));
    if (((e = t.action), e !== null)) {
      var u = {
        payload: o,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function (g) {
          u.listeners.push(g);
        },
      };
      (C.T !== null ? a(!0) : (u.isTransition = !1),
        i(u),
        (a = t.pending),
        a === null
          ? ((u.next = t.pending = u), Th(t, u))
          : ((u.next = a.next), (t.pending = a.next = u)));
    }
  }
  function Th(e, t) {
    var a = t.action,
      i = t.payload,
      o = e.state;
    if (t.isTransition) {
      var u = C.T,
        g = {};
      C.T = g;
      try {
        var b = a(o, i),
          A = C.S;
        (A !== null && A(g, b), Hh(e, t, b));
      } catch (M) {
        qc(e, t, M);
      } finally {
        (u !== null && g.types !== null && (u.types = g.types), (C.T = u));
      }
    } else
      try {
        ((u = a(o, i)), Hh(e, t, u));
      } catch (M) {
        qc(e, t, M);
      }
  }
  function Hh(e, t, a) {
    a !== null && typeof a == "object" && typeof a.then == "function"
      ? a.then(
          function (i) {
            jh(e, t, i);
          },
          function (i) {
            return qc(e, t, i);
          },
        )
      : jh(e, t, a);
  }
  function jh(e, t, a) {
    ((t.status = "fulfilled"),
      (t.value = a),
      kh(t),
      (e.state = a),
      (t = e.pending),
      t !== null &&
        ((a = t.next),
        a === t ? (e.pending = null) : ((a = a.next), (t.next = a), Th(e, a))));
  }
  function qc(e, t, a) {
    var i = e.pending;
    if (((e.pending = null), i !== null)) {
      i = i.next;
      do ((t.status = "rejected"), (t.reason = a), kh(t), (t = t.next));
      while (t !== i);
    }
    e.action = null;
  }
  function kh(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function Rh(e, t) {
    return t;
  }
  function Dh(e, t) {
    if (Re) {
      var a = Ge.formState;
      if (a !== null) {
        e: {
          var i = _e;
          if (Re) {
            if (Ye) {
              t: {
                for (var o = Ye, u = rn; o.nodeType !== 8;) {
                  if (!u) {
                    o = null;
                    break t;
                  }
                  if (((o = ln(o.nextSibling)), o === null)) {
                    o = null;
                    break t;
                  }
                }
                ((u = o.data), (o = u === "F!" || u === "F" ? o : null));
              }
              if (o) {
                ((Ye = ln(o.nextSibling)), (i = o.data === "F!"));
                break e;
              }
            }
            pa(i);
          }
          i = !1;
        }
        i && (t = a[0]);
      }
    }
    return (
      (a = Ct()),
      (a.memoizedState = a.baseState = t),
      (i = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Rh,
        lastRenderedState: t,
      }),
      (a.queue = i),
      (a = Wh.bind(null, _e, i)),
      (i.dispatch = a),
      (i = Uc(!1)),
      (u = Kc.bind(null, _e, !1, i.queue)),
      (i = Ct()),
      (o = { state: t, dispatch: null, action: e, pending: null }),
      (i.queue = o),
      (a = wb.bind(null, _e, o, u, a)),
      (o.dispatch = a),
      (i.memoizedState = e),
      [t, a, !1]
    );
  }
  function Mh(e) {
    var t = tt();
    return Nh(t, Pe, e);
  }
  function Nh(e, t, a) {
    if (
      ((t = zc(e, t, Rh)[0]),
      (e = dl(Yn)[0]),
      typeof t == "object" && t !== null && typeof t.then == "function")
    )
      try {
        var i = Ki(t);
      } catch (g) {
        throw g === Vr ? nl : g;
      }
    else i = t;
    t = tt();
    var o = t.queue,
      u = o.dispatch;
    return (
      a !== t.memoizedState &&
        ((_e.flags |= 2048),
        Jr(9, { destroy: void 0 }, Sb.bind(null, o, a), null)),
      [i, u, e]
    );
  }
  function Sb(e, t) {
    e.action = t;
  }
  function zh(e) {
    var t = tt(),
      a = Pe;
    if (a !== null) return Nh(t, a, e);
    (tt(), (t = t.memoizedState), (a = tt()));
    var i = a.queue.dispatch;
    return ((a.memoizedState = e), [t, i, !1]);
  }
  function Jr(e, t, a, i) {
    return (
      (e = { tag: e, create: a, deps: i, inst: t, next: null }),
      (t = _e.updateQueue),
      t === null && ((t = ul()), (_e.updateQueue = t)),
      (a = t.lastEffect),
      a === null
        ? (t.lastEffect = e.next = e)
        : ((i = a.next), (a.next = e), (e.next = i), (t.lastEffect = e)),
      e
    );
  }
  function Bh() {
    return tt().memoizedState;
  }
  function hl(e, t, a, i) {
    var o = Ct();
    ((_e.flags |= e),
      (o.memoizedState = Jr(
        1 | t,
        { destroy: void 0 },
        a,
        i === void 0 ? null : i,
      )));
  }
  function pl(e, t, a, i) {
    var o = tt();
    i = i === void 0 ? null : i;
    var u = o.memoizedState.inst;
    Pe !== null && i !== null && jc(i, Pe.memoizedState.deps)
      ? (o.memoizedState = Jr(t, u, a, i))
      : ((_e.flags |= e), (o.memoizedState = Jr(1 | t, u, a, i)));
  }
  function Uh(e, t) {
    hl(8390656, 8, e, t);
  }
  function Pc(e, t) {
    pl(2048, 8, e, t);
  }
  function Ab(e) {
    _e.flags |= 4;
    var t = _e.updateQueue;
    if (t === null) ((t = ul()), (_e.updateQueue = t), (t.events = [e]));
    else {
      var a = t.events;
      a === null ? (t.events = [e]) : a.push(e);
    }
  }
  function qh(e) {
    var t = tt().memoizedState;
    return (
      Ab({ ref: t, nextImpl: e }),
      function () {
        if ((ze & 2) !== 0) throw Error(l(440));
        return t.impl.apply(void 0, arguments);
      }
    );
  }
  function Ph(e, t) {
    return pl(4, 2, e, t);
  }
  function Lh(e, t) {
    return pl(4, 4, e, t);
  }
  function Qh(e, t) {
    if (typeof t == "function") {
      e = e();
      var a = t(e);
      return function () {
        typeof a == "function" ? a() : t(null);
      };
    }
    if (t != null)
      return (
        (e = e()),
        (t.current = e),
        function () {
          t.current = null;
        }
      );
  }
  function Gh(e, t, a) {
    ((a = a != null ? a.concat([e]) : null), pl(4, 4, Qh.bind(null, t, e), a));
  }
  function Lc() {}
  function Yh(e, t) {
    var a = tt();
    t = t === void 0 ? null : t;
    var i = a.memoizedState;
    return t !== null && jc(t, i[1]) ? i[0] : ((a.memoizedState = [e, t]), e);
  }
  function Kh(e, t) {
    var a = tt();
    t = t === void 0 ? null : t;
    var i = a.memoizedState;
    if (t !== null && jc(t, i[1])) return i[0];
    if (((i = e()), lr)) {
      fn(!0);
      try {
        e();
      } finally {
        fn(!1);
      }
    }
    return ((a.memoizedState = [i, t]), i);
  }
  function Qc(e, t, a) {
    return a === void 0 || ((Gn & 1073741824) !== 0 && (je & 261930) === 0)
      ? (e.memoizedState = t)
      : ((e.memoizedState = a), (e = Vp()), (_e.lanes |= e), (Aa |= e), a);
  }
  function Vh(e, t, a, i) {
    return Lt(a, t)
      ? a
      : Zr.current !== null
        ? ((e = Qc(e, a, i)), Lt(e, t) || (st = !0), e)
        : (Gn & 42) === 0 || ((Gn & 1073741824) !== 0 && (je & 261930) === 0)
          ? ((st = !0), (e.memoizedState = a))
          : ((e = Vp()), (_e.lanes |= e), (Aa |= e), t);
  }
  function Xh(e, t, a, i, o) {
    var u = U.p;
    U.p = u !== 0 && 8 > u ? u : 8;
    var g = C.T,
      b = {};
    ((C.T = b), Kc(e, !1, t, a));
    try {
      var A = o(),
        M = C.S;
      if (
        (M !== null && M(b, A),
        A !== null && typeof A == "object" && typeof A.then == "function")
      ) {
        var V = vb(A, i);
        Vi(e, t, V, Xt(e));
      } else Vi(e, t, i, Xt(e));
    } catch (I) {
      Vi(e, t, { then: function () {}, status: "rejected", reason: I }, Xt());
    } finally {
      ((U.p = u),
        g !== null && b.types !== null && (g.types = b.types),
        (C.T = g));
    }
  }
  function _b() {}
  function Gc(e, t, a, i) {
    if (e.tag !== 5) throw Error(l(476));
    var o = Zh(e).queue;
    Xh(
      e,
      o,
      t,
      R,
      a === null
        ? _b
        : function () {
            return (Ih(e), a(i));
          },
    );
  }
  function Zh(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: R,
      baseState: R,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Yn,
        lastRenderedState: R,
      },
      next: null,
    };
    var a = {};
    return (
      (t.next = {
        memoizedState: a,
        baseState: a,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: Yn,
          lastRenderedState: a,
        },
        next: null,
      }),
      (e.memoizedState = t),
      (e = e.alternate),
      e !== null && (e.memoizedState = t),
      t
    );
  }
  function Ih(e) {
    var t = Zh(e);
    (t.next === null && (t = e.alternate.memoizedState),
      Vi(e, t.next.queue, {}, Xt()));
  }
  function Yc() {
    return vt(cs);
  }
  function Fh() {
    return tt().memoizedState;
  }
  function Jh() {
    return tt().memoizedState;
  }
  function Ob(e) {
    for (var t = e.return; t !== null;) {
      switch (t.tag) {
        case 24:
        case 3:
          var a = Xt();
          e = ya(a);
          var i = va(t, e, a);
          (i !== null && (qt(i, t, a), Li(i, t, a)),
            (t = { cache: bc() }),
            (e.payload = t));
          return;
      }
      t = t.return;
    }
  }
  function Cb(e, t, a) {
    var i = Xt();
    ((a = {
      lane: i,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    }),
      gl(e)
        ? $h(t, a)
        : ((a = oc(e, t, a, i)), a !== null && (qt(a, e, i), ep(a, t, i))));
  }
  function Wh(e, t, a) {
    var i = Xt();
    Vi(e, t, a, i);
  }
  function Vi(e, t, a, i) {
    var o = {
      lane: i,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    };
    if (gl(e)) $h(t, o);
    else {
      var u = e.alternate;
      if (
        e.lanes === 0 &&
        (u === null || u.lanes === 0) &&
        ((u = t.lastRenderedReducer), u !== null)
      )
        try {
          var g = t.lastRenderedState,
            b = u(g, a);
          if (((o.hasEagerState = !0), (o.eagerState = b), Lt(b, g)))
            return (Is(e, t, o, 0), Ge === null && Zs(), !1);
        } catch {
        } finally {
        }
      if (((a = oc(e, t, o, i)), a !== null))
        return (qt(a, e, i), ep(a, t, i), !0);
    }
    return !1;
  }
  function Kc(e, t, a, i) {
    if (
      ((i = {
        lane: 2,
        revertLane: Au(),
        gesture: null,
        action: i,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
      gl(e))
    ) {
      if (t) throw Error(l(479));
    } else ((t = oc(e, a, i, 2)), t !== null && qt(t, e, 2));
  }
  function gl(e) {
    var t = e.alternate;
    return e === _e || (t !== null && t === _e);
  }
  function $h(e, t) {
    Ir = ol = !0;
    var a = e.pending;
    (a === null ? (t.next = t) : ((t.next = a.next), (a.next = t)),
      (e.pending = t));
  }
  function ep(e, t, a) {
    if ((a & 4194048) !== 0) {
      var i = t.lanes;
      ((i &= e.pendingLanes), (a |= i), (t.lanes = a), kt(e, a));
    }
  }
  var Xi = {
    readContext: vt,
    use: fl,
    useCallback: Fe,
    useContext: Fe,
    useEffect: Fe,
    useImperativeHandle: Fe,
    useLayoutEffect: Fe,
    useInsertionEffect: Fe,
    useMemo: Fe,
    useReducer: Fe,
    useRef: Fe,
    useState: Fe,
    useDebugValue: Fe,
    useDeferredValue: Fe,
    useTransition: Fe,
    useSyncExternalStore: Fe,
    useId: Fe,
    useHostTransitionStatus: Fe,
    useFormState: Fe,
    useActionState: Fe,
    useOptimistic: Fe,
    useMemoCache: Fe,
    useCacheRefresh: Fe,
  };
  Xi.useEffectEvent = Fe;
  var tp = {
      readContext: vt,
      use: fl,
      useCallback: function (e, t) {
        return ((Ct().memoizedState = [e, t === void 0 ? null : t]), e);
      },
      useContext: vt,
      useEffect: Uh,
      useImperativeHandle: function (e, t, a) {
        ((a = a != null ? a.concat([e]) : null),
          hl(4194308, 4, Qh.bind(null, t, e), a));
      },
      useLayoutEffect: function (e, t) {
        return hl(4194308, 4, e, t);
      },
      useInsertionEffect: function (e, t) {
        hl(4, 2, e, t);
      },
      useMemo: function (e, t) {
        var a = Ct();
        t = t === void 0 ? null : t;
        var i = e();
        if (lr) {
          fn(!0);
          try {
            e();
          } finally {
            fn(!1);
          }
        }
        return ((a.memoizedState = [i, t]), i);
      },
      useReducer: function (e, t, a) {
        var i = Ct();
        if (a !== void 0) {
          var o = a(t);
          if (lr) {
            fn(!0);
            try {
              a(t);
            } finally {
              fn(!1);
            }
          }
        } else o = t;
        return (
          (i.memoizedState = i.baseState = o),
          (e = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: e,
            lastRenderedState: o,
          }),
          (i.queue = e),
          (e = e.dispatch = Cb.bind(null, _e, e)),
          [i.memoizedState, e]
        );
      },
      useRef: function (e) {
        var t = Ct();
        return ((e = { current: e }), (t.memoizedState = e));
      },
      useState: function (e) {
        e = Uc(e);
        var t = e.queue,
          a = Wh.bind(null, _e, t);
        return ((t.dispatch = a), [e.memoizedState, a]);
      },
      useDebugValue: Lc,
      useDeferredValue: function (e, t) {
        var a = Ct();
        return Qc(a, e, t);
      },
      useTransition: function () {
        var e = Uc(!1);
        return (
          (e = Xh.bind(null, _e, e.queue, !0, !1)),
          (Ct().memoizedState = e),
          [!1, e]
        );
      },
      useSyncExternalStore: function (e, t, a) {
        var i = _e,
          o = Ct();
        if (Re) {
          if (a === void 0) throw Error(l(407));
          a = a();
        } else {
          if (((a = t()), Ge === null)) throw Error(l(349));
          (je & 127) !== 0 || Sh(i, t, a);
        }
        o.memoizedState = a;
        var u = { value: a, getSnapshot: t };
        return (
          (o.queue = u),
          Uh(_h.bind(null, i, u, e), [e]),
          (i.flags |= 2048),
          Jr(9, { destroy: void 0 }, Ah.bind(null, i, u, a, t), null),
          a
        );
      },
      useId: function () {
        var e = Ct(),
          t = Ge.identifierPrefix;
        if (Re) {
          var a = Sn,
            i = wn;
          ((a = (i & ~(1 << (32 - wt(i) - 1))).toString(32) + a),
            (t = "_" + t + "R_" + a),
            (a = cl++),
            0 < a && (t += "H" + a.toString(32)),
            (t += "_"));
        } else ((a = bb++), (t = "_" + t + "r_" + a.toString(32) + "_"));
        return (e.memoizedState = t);
      },
      useHostTransitionStatus: Yc,
      useFormState: Dh,
      useActionState: Dh,
      useOptimistic: function (e) {
        var t = Ct();
        t.memoizedState = t.baseState = e;
        var a = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: null,
          lastRenderedState: null,
        };
        return (
          (t.queue = a),
          (t = Kc.bind(null, _e, !0, a)),
          (a.dispatch = t),
          [e, t]
        );
      },
      useMemoCache: Nc,
      useCacheRefresh: function () {
        return (Ct().memoizedState = Ob.bind(null, _e));
      },
      useEffectEvent: function (e) {
        var t = Ct(),
          a = { impl: e };
        return (
          (t.memoizedState = a),
          function () {
            if ((ze & 2) !== 0) throw Error(l(440));
            return a.impl.apply(void 0, arguments);
          }
        );
      },
    },
    Vc = {
      readContext: vt,
      use: fl,
      useCallback: Yh,
      useContext: vt,
      useEffect: Pc,
      useImperativeHandle: Gh,
      useInsertionEffect: Ph,
      useLayoutEffect: Lh,
      useMemo: Kh,
      useReducer: dl,
      useRef: Bh,
      useState: function () {
        return dl(Yn);
      },
      useDebugValue: Lc,
      useDeferredValue: function (e, t) {
        var a = tt();
        return Vh(a, Pe.memoizedState, e, t);
      },
      useTransition: function () {
        var e = dl(Yn)[0],
          t = tt().memoizedState;
        return [typeof e == "boolean" ? e : Ki(e), t];
      },
      useSyncExternalStore: wh,
      useId: Fh,
      useHostTransitionStatus: Yc,
      useFormState: Mh,
      useActionState: Mh,
      useOptimistic: function (e, t) {
        var a = tt();
        return Eh(a, Pe, e, t);
      },
      useMemoCache: Nc,
      useCacheRefresh: Jh,
    };
  Vc.useEffectEvent = qh;
  var np = {
    readContext: vt,
    use: fl,
    useCallback: Yh,
    useContext: vt,
    useEffect: Pc,
    useImperativeHandle: Gh,
    useInsertionEffect: Ph,
    useLayoutEffect: Lh,
    useMemo: Kh,
    useReducer: Bc,
    useRef: Bh,
    useState: function () {
      return Bc(Yn);
    },
    useDebugValue: Lc,
    useDeferredValue: function (e, t) {
      var a = tt();
      return Pe === null ? Qc(a, e, t) : Vh(a, Pe.memoizedState, e, t);
    },
    useTransition: function () {
      var e = Bc(Yn)[0],
        t = tt().memoizedState;
      return [typeof e == "boolean" ? e : Ki(e), t];
    },
    useSyncExternalStore: wh,
    useId: Fh,
    useHostTransitionStatus: Yc,
    useFormState: zh,
    useActionState: zh,
    useOptimistic: function (e, t) {
      var a = tt();
      return Pe !== null
        ? Eh(a, Pe, e, t)
        : ((a.baseState = e), [e, a.queue.dispatch]);
    },
    useMemoCache: Nc,
    useCacheRefresh: Jh,
  };
  np.useEffectEvent = qh;
  function Xc(e, t, a, i) {
    ((t = e.memoizedState),
      (a = a(i, t)),
      (a = a == null ? t : v({}, t, a)),
      (e.memoizedState = a),
      e.lanes === 0 && (e.updateQueue.baseState = a));
  }
  var Zc = {
    enqueueSetState: function (e, t, a) {
      e = e._reactInternals;
      var i = Xt(),
        o = ya(i);
      ((o.payload = t),
        a != null && (o.callback = a),
        (t = va(e, o, i)),
        t !== null && (qt(t, e, i), Li(t, e, i)));
    },
    enqueueReplaceState: function (e, t, a) {
      e = e._reactInternals;
      var i = Xt(),
        o = ya(i);
      ((o.tag = 1),
        (o.payload = t),
        a != null && (o.callback = a),
        (t = va(e, o, i)),
        t !== null && (qt(t, e, i), Li(t, e, i)));
    },
    enqueueForceUpdate: function (e, t) {
      e = e._reactInternals;
      var a = Xt(),
        i = ya(a);
      ((i.tag = 2),
        t != null && (i.callback = t),
        (t = va(e, i, a)),
        t !== null && (qt(t, e, a), Li(t, e, a)));
    },
  };
  function ap(e, t, a, i, o, u, g) {
    return (
      (e = e.stateNode),
      typeof e.shouldComponentUpdate == "function"
        ? e.shouldComponentUpdate(i, u, g)
        : t.prototype && t.prototype.isPureReactComponent
          ? !Di(a, i) || !Di(o, u)
          : !0
    );
  }
  function rp(e, t, a, i) {
    ((e = t.state),
      typeof t.componentWillReceiveProps == "function" &&
        t.componentWillReceiveProps(a, i),
      typeof t.UNSAFE_componentWillReceiveProps == "function" &&
        t.UNSAFE_componentWillReceiveProps(a, i),
      t.state !== e && Zc.enqueueReplaceState(t, t.state, null));
  }
  function or(e, t) {
    var a = t;
    if ("ref" in t) {
      a = {};
      for (var i in t) i !== "ref" && (a[i] = t[i]);
    }
    if ((e = e.defaultProps)) {
      a === t && (a = v({}, a));
      for (var o in e) a[o] === void 0 && (a[o] = e[o]);
    }
    return a;
  }
  function ip(e) {
    Xs(e);
  }
  function sp(e) {
    console.error(e);
  }
  function lp(e) {
    Xs(e);
  }
  function ml(e, t) {
    try {
      var a = e.onUncaughtError;
      a(t.value, { componentStack: t.stack });
    } catch (i) {
      setTimeout(function () {
        throw i;
      });
    }
  }
  function op(e, t, a) {
    try {
      var i = e.onCaughtError;
      i(a.value, {
        componentStack: a.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null,
      });
    } catch (o) {
      setTimeout(function () {
        throw o;
      });
    }
  }
  function Ic(e, t, a) {
    return (
      (a = ya(a)),
      (a.tag = 3),
      (a.payload = { element: null }),
      (a.callback = function () {
        ml(e, t);
      }),
      a
    );
  }
  function cp(e) {
    return ((e = ya(e)), (e.tag = 3), e);
  }
  function up(e, t, a, i) {
    var o = a.type.getDerivedStateFromError;
    if (typeof o == "function") {
      var u = i.value;
      ((e.payload = function () {
        return o(u);
      }),
        (e.callback = function () {
          op(t, a, i);
        }));
    }
    var g = a.stateNode;
    g !== null &&
      typeof g.componentDidCatch == "function" &&
      (e.callback = function () {
        (op(t, a, i),
          typeof o != "function" &&
            (_a === null ? (_a = new Set([this])) : _a.add(this)));
        var b = i.stack;
        this.componentDidCatch(i.value, {
          componentStack: b !== null ? b : "",
        });
      });
  }
  function Eb(e, t, a, i, o) {
    if (
      ((a.flags |= 32768),
      i !== null && typeof i == "object" && typeof i.then == "function")
    ) {
      if (
        ((t = a.alternate),
        t !== null && Gr(t, a, o, !0),
        (a = Gt.current),
        a !== null)
      ) {
        switch (a.tag) {
          case 31:
          case 13:
            return (
              sn === null ? Tl() : a.alternate === null && Je === 0 && (Je = 3),
              (a.flags &= -257),
              (a.flags |= 65536),
              (a.lanes = o),
              i === al
                ? (a.flags |= 16384)
                : ((t = a.updateQueue),
                  t === null ? (a.updateQueue = new Set([i])) : t.add(i),
                  xu(e, i, o)),
              !1
            );
          case 22:
            return (
              (a.flags |= 65536),
              i === al
                ? (a.flags |= 16384)
                : ((t = a.updateQueue),
                  t === null
                    ? ((t = {
                        transitions: null,
                        markerInstances: null,
                        retryQueue: new Set([i]),
                      }),
                      (a.updateQueue = t))
                    : ((a = t.retryQueue),
                      a === null ? (t.retryQueue = new Set([i])) : a.add(i)),
                  xu(e, i, o)),
              !1
            );
        }
        throw Error(l(435, a.tag));
      }
      return (xu(e, i, o), Tl(), !1);
    }
    if (Re)
      return (
        (t = Gt.current),
        t !== null
          ? ((t.flags & 65536) === 0 && (t.flags |= 256),
            (t.flags |= 65536),
            (t.lanes = o),
            i !== pc && ((e = Error(l(422), { cause: i })), zi(tn(e, a))))
          : (i !== pc && ((t = Error(l(423), { cause: i })), zi(tn(t, a))),
            (e = e.current.alternate),
            (e.flags |= 65536),
            (o &= -o),
            (e.lanes |= o),
            (i = tn(i, a)),
            (o = Ic(e.stateNode, i, o)),
            Oc(e, o),
            Je !== 4 && (Je = 2)),
        !1
      );
    var u = Error(l(520), { cause: i });
    if (
      ((u = tn(u, a)),
      ts === null ? (ts = [u]) : ts.push(u),
      Je !== 4 && (Je = 2),
      t === null)
    )
      return !0;
    ((i = tn(i, a)), (a = t));
    do {
      switch (a.tag) {
        case 3:
          return (
            (a.flags |= 65536),
            (e = o & -o),
            (a.lanes |= e),
            (e = Ic(a.stateNode, i, e)),
            Oc(a, e),
            !1
          );
        case 1:
          if (
            ((t = a.type),
            (u = a.stateNode),
            (a.flags & 128) === 0 &&
              (typeof t.getDerivedStateFromError == "function" ||
                (u !== null &&
                  typeof u.componentDidCatch == "function" &&
                  (_a === null || !_a.has(u)))))
          )
            return (
              (a.flags |= 65536),
              (o &= -o),
              (a.lanes |= o),
              (o = cp(o)),
              up(o, e, a, i),
              Oc(a, o),
              !1
            );
      }
      a = a.return;
    } while (a !== null);
    return !1;
  }
  var Fc = Error(l(461)),
    st = !1;
  function bt(e, t, a, i) {
    t.child = e === null ? ph(t, null, a, i) : sr(t, e.child, a, i);
  }
  function fp(e, t, a, i, o) {
    a = a.render;
    var u = t.ref;
    if ("ref" in i) {
      var g = {};
      for (var b in i) b !== "ref" && (g[b] = i[b]);
    } else g = i;
    return (
      nr(t),
      (i = kc(e, t, a, g, u, o)),
      (b = Rc()),
      e !== null && !st
        ? (Dc(e, t, o), Kn(e, t, o))
        : (Re && b && dc(t), (t.flags |= 1), bt(e, t, i, o), t.child)
    );
  }
  function dp(e, t, a, i, o) {
    if (e === null) {
      var u = a.type;
      return typeof u == "function" &&
        !cc(u) &&
        u.defaultProps === void 0 &&
        a.compare === null
        ? ((t.tag = 15), (t.type = u), hp(e, t, u, i, o))
        : ((e = Js(a.type, null, i, t, t.mode, o)),
          (e.ref = t.ref),
          (e.return = t),
          (t.child = e));
    }
    if (((u = e.child), !ru(e, o))) {
      var g = u.memoizedProps;
      if (
        ((a = a.compare), (a = a !== null ? a : Di), a(g, i) && e.ref === t.ref)
      )
        return Kn(e, t, o);
    }
    return (
      (t.flags |= 1),
      (e = qn(u, i)),
      (e.ref = t.ref),
      (e.return = t),
      (t.child = e)
    );
  }
  function hp(e, t, a, i, o) {
    if (e !== null) {
      var u = e.memoizedProps;
      if (Di(u, i) && e.ref === t.ref)
        if (((st = !1), (t.pendingProps = i = u), ru(e, o)))
          (e.flags & 131072) !== 0 && (st = !0);
        else return ((t.lanes = e.lanes), Kn(e, t, o));
    }
    return Jc(e, t, a, i, o);
  }
  function pp(e, t, a, i) {
    var o = i.children,
      u = e !== null ? e.memoizedState : null;
    if (
      (e === null &&
        t.stateNode === null &&
        (t.stateNode = {
          _visibility: 1,
          _pendingMarkers: null,
          _retryCache: null,
          _transitions: null,
        }),
      i.mode === "hidden")
    ) {
      if ((t.flags & 128) !== 0) {
        if (((u = u !== null ? u.baseLanes | a : a), e !== null)) {
          for (i = t.child = e.child, o = 0; i !== null;)
            ((o = o | i.lanes | i.childLanes), (i = i.sibling));
          i = o & ~u;
        } else ((i = 0), (t.child = null));
        return gp(e, t, u, a, i);
      }
      if ((a & 536870912) !== 0)
        ((t.memoizedState = { baseLanes: 0, cachePool: null }),
          e !== null && tl(t, u !== null ? u.cachePool : null),
          u !== null ? yh(t, u) : Ec(),
          vh(t));
      else
        return (
          (i = t.lanes = 536870912),
          gp(e, t, u !== null ? u.baseLanes | a : a, a, i)
        );
    } else
      u !== null
        ? (tl(t, u.cachePool), yh(t, u), xa(), (t.memoizedState = null))
        : (e !== null && tl(t, null), Ec(), xa());
    return (bt(e, t, o, a), t.child);
  }
  function Zi(e, t) {
    return (
      (e !== null && e.tag === 22) ||
        t.stateNode !== null ||
        (t.stateNode = {
          _visibility: 1,
          _pendingMarkers: null,
          _retryCache: null,
          _transitions: null,
        }),
      t.sibling
    );
  }
  function gp(e, t, a, i, o) {
    var u = wc();
    return (
      (u = u === null ? null : { parent: rt._currentValue, pool: u }),
      (t.memoizedState = { baseLanes: a, cachePool: u }),
      e !== null && tl(t, null),
      Ec(),
      vh(t),
      e !== null && Gr(e, t, i, !0),
      (t.childLanes = o),
      null
    );
  }
  function yl(e, t) {
    return (
      (t = bl({ mode: t.mode, children: t.children }, e.mode)),
      (t.ref = e.ref),
      (e.child = t),
      (t.return = e),
      t
    );
  }
  function mp(e, t, a) {
    return (
      sr(t, e.child, null, a),
      (e = yl(t, t.pendingProps)),
      (e.flags |= 2),
      Yt(t),
      (t.memoizedState = null),
      e
    );
  }
  function Tb(e, t, a) {
    var i = t.pendingProps,
      o = (t.flags & 128) !== 0;
    if (((t.flags &= -129), e === null)) {
      if (Re) {
        if (i.mode === "hidden")
          return ((e = yl(t, i)), (t.lanes = 536870912), Zi(null, e));
        if (
          (Hc(t),
          (e = Ye)
            ? ((e = Tg(e, rn)),
              (e = e !== null && e.data === "&" ? e : null),
              e !== null &&
                ((t.memoizedState = {
                  dehydrated: e,
                  treeContext: da !== null ? { id: wn, overflow: Sn } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                (a = $d(e)),
                (a.return = t),
                (t.child = a),
                (yt = t),
                (Ye = null)))
            : (e = null),
          e === null)
        )
          throw pa(t);
        return ((t.lanes = 536870912), null);
      }
      return yl(t, i);
    }
    var u = e.memoizedState;
    if (u !== null) {
      var g = u.dehydrated;
      if ((Hc(t), o))
        if (t.flags & 256) ((t.flags &= -257), (t = mp(e, t, a)));
        else if (t.memoizedState !== null)
          ((t.child = e.child), (t.flags |= 128), (t = null));
        else throw Error(l(558));
      else if (
        (st || Gr(e, t, a, !1), (o = (a & e.childLanes) !== 0), st || o)
      ) {
        if (
          ((i = Ge),
          i !== null && ((g = Rt(i, a)), g !== 0 && g !== u.retryLane))
        )
          throw ((u.retryLane = g), Wa(e, g), qt(i, e, g), Fc);
        (Tl(), (t = mp(e, t, a)));
      } else
        ((e = u.treeContext),
          (Ye = ln(g.nextSibling)),
          (yt = t),
          (Re = !0),
          (ha = null),
          (rn = !1),
          e !== null && nh(t, e),
          (t = yl(t, i)),
          (t.flags |= 4096));
      return t;
    }
    return (
      (e = qn(e.child, { mode: i.mode, children: i.children })),
      (e.ref = t.ref),
      (t.child = e),
      (e.return = t),
      e
    );
  }
  function vl(e, t) {
    var a = t.ref;
    if (a === null) e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof a != "function" && typeof a != "object") throw Error(l(284));
      (e === null || e.ref !== a) && (t.flags |= 4194816);
    }
  }
  function Jc(e, t, a, i, o) {
    return (
      nr(t),
      (a = kc(e, t, a, i, void 0, o)),
      (i = Rc()),
      e !== null && !st
        ? (Dc(e, t, o), Kn(e, t, o))
        : (Re && i && dc(t), (t.flags |= 1), bt(e, t, a, o), t.child)
    );
  }
  function yp(e, t, a, i, o, u) {
    return (
      nr(t),
      (t.updateQueue = null),
      (a = xh(t, i, a, o)),
      bh(e),
      (i = Rc()),
      e !== null && !st
        ? (Dc(e, t, u), Kn(e, t, u))
        : (Re && i && dc(t), (t.flags |= 1), bt(e, t, a, u), t.child)
    );
  }
  function vp(e, t, a, i, o) {
    if ((nr(t), t.stateNode === null)) {
      var u = qr,
        g = a.contextType;
      (typeof g == "object" && g !== null && (u = vt(g)),
        (u = new a(i, u)),
        (t.memoizedState =
          u.state !== null && u.state !== void 0 ? u.state : null),
        (u.updater = Zc),
        (t.stateNode = u),
        (u._reactInternals = t),
        (u = t.stateNode),
        (u.props = i),
        (u.state = t.memoizedState),
        (u.refs = {}),
        Ac(t),
        (g = a.contextType),
        (u.context = typeof g == "object" && g !== null ? vt(g) : qr),
        (u.state = t.memoizedState),
        (g = a.getDerivedStateFromProps),
        typeof g == "function" && (Xc(t, a, g, i), (u.state = t.memoizedState)),
        typeof a.getDerivedStateFromProps == "function" ||
          typeof u.getSnapshotBeforeUpdate == "function" ||
          (typeof u.UNSAFE_componentWillMount != "function" &&
            typeof u.componentWillMount != "function") ||
          ((g = u.state),
          typeof u.componentWillMount == "function" && u.componentWillMount(),
          typeof u.UNSAFE_componentWillMount == "function" &&
            u.UNSAFE_componentWillMount(),
          g !== u.state && Zc.enqueueReplaceState(u, u.state, null),
          Gi(t, i, u, o),
          Qi(),
          (u.state = t.memoizedState)),
        typeof u.componentDidMount == "function" && (t.flags |= 4194308),
        (i = !0));
    } else if (e === null) {
      u = t.stateNode;
      var b = t.memoizedProps,
        A = or(a, b);
      u.props = A;
      var M = u.context,
        V = a.contextType;
      ((g = qr), typeof V == "object" && V !== null && (g = vt(V)));
      var I = a.getDerivedStateFromProps;
      ((V =
        typeof I == "function" ||
        typeof u.getSnapshotBeforeUpdate == "function"),
        (b = t.pendingProps !== b),
        V ||
          (typeof u.UNSAFE_componentWillReceiveProps != "function" &&
            typeof u.componentWillReceiveProps != "function") ||
          ((b || M !== g) && rp(t, u, i, g)),
        (ma = !1));
      var z = t.memoizedState;
      ((u.state = z),
        Gi(t, i, u, o),
        Qi(),
        (M = t.memoizedState),
        b || z !== M || ma
          ? (typeof I == "function" && (Xc(t, a, I, i), (M = t.memoizedState)),
            (A = ma || ap(t, a, A, i, z, M, g))
              ? (V ||
                  (typeof u.UNSAFE_componentWillMount != "function" &&
                    typeof u.componentWillMount != "function") ||
                  (typeof u.componentWillMount == "function" &&
                    u.componentWillMount(),
                  typeof u.UNSAFE_componentWillMount == "function" &&
                    u.UNSAFE_componentWillMount()),
                typeof u.componentDidMount == "function" &&
                  (t.flags |= 4194308))
              : (typeof u.componentDidMount == "function" &&
                  (t.flags |= 4194308),
                (t.memoizedProps = i),
                (t.memoizedState = M)),
            (u.props = i),
            (u.state = M),
            (u.context = g),
            (i = A))
          : (typeof u.componentDidMount == "function" && (t.flags |= 4194308),
            (i = !1)));
    } else {
      ((u = t.stateNode),
        _c(e, t),
        (g = t.memoizedProps),
        (V = or(a, g)),
        (u.props = V),
        (I = t.pendingProps),
        (z = u.context),
        (M = a.contextType),
        (A = qr),
        typeof M == "object" && M !== null && (A = vt(M)),
        (b = a.getDerivedStateFromProps),
        (M =
          typeof b == "function" ||
          typeof u.getSnapshotBeforeUpdate == "function") ||
          (typeof u.UNSAFE_componentWillReceiveProps != "function" &&
            typeof u.componentWillReceiveProps != "function") ||
          ((g !== I || z !== A) && rp(t, u, i, A)),
        (ma = !1),
        (z = t.memoizedState),
        (u.state = z),
        Gi(t, i, u, o),
        Qi());
      var L = t.memoizedState;
      g !== I ||
      z !== L ||
      ma ||
      (e !== null && e.dependencies !== null && $s(e.dependencies))
        ? (typeof b == "function" && (Xc(t, a, b, i), (L = t.memoizedState)),
          (V =
            ma ||
            ap(t, a, V, i, z, L, A) ||
            (e !== null && e.dependencies !== null && $s(e.dependencies)))
            ? (M ||
                (typeof u.UNSAFE_componentWillUpdate != "function" &&
                  typeof u.componentWillUpdate != "function") ||
                (typeof u.componentWillUpdate == "function" &&
                  u.componentWillUpdate(i, L, A),
                typeof u.UNSAFE_componentWillUpdate == "function" &&
                  u.UNSAFE_componentWillUpdate(i, L, A)),
              typeof u.componentDidUpdate == "function" && (t.flags |= 4),
              typeof u.getSnapshotBeforeUpdate == "function" &&
                (t.flags |= 1024))
            : (typeof u.componentDidUpdate != "function" ||
                (g === e.memoizedProps && z === e.memoizedState) ||
                (t.flags |= 4),
              typeof u.getSnapshotBeforeUpdate != "function" ||
                (g === e.memoizedProps && z === e.memoizedState) ||
                (t.flags |= 1024),
              (t.memoizedProps = i),
              (t.memoizedState = L)),
          (u.props = i),
          (u.state = L),
          (u.context = A),
          (i = V))
        : (typeof u.componentDidUpdate != "function" ||
            (g === e.memoizedProps && z === e.memoizedState) ||
            (t.flags |= 4),
          typeof u.getSnapshotBeforeUpdate != "function" ||
            (g === e.memoizedProps && z === e.memoizedState) ||
            (t.flags |= 1024),
          (i = !1));
    }
    return (
      (u = i),
      vl(e, t),
      (i = (t.flags & 128) !== 0),
      u || i
        ? ((u = t.stateNode),
          (a =
            i && typeof a.getDerivedStateFromError != "function"
              ? null
              : u.render()),
          (t.flags |= 1),
          e !== null && i
            ? ((t.child = sr(t, e.child, null, o)),
              (t.child = sr(t, null, a, o)))
            : bt(e, t, a, o),
          (t.memoizedState = u.state),
          (e = t.child))
        : (e = Kn(e, t, o)),
      e
    );
  }
  function bp(e, t, a, i) {
    return (er(), (t.flags |= 256), bt(e, t, a, i), t.child);
  }
  var Wc = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null,
  };
  function $c(e) {
    return { baseLanes: e, cachePool: oh() };
  }
  function eu(e, t, a) {
    return ((e = e !== null ? e.childLanes & ~a : 0), t && (e |= Vt), e);
  }
  function xp(e, t, a) {
    var i = t.pendingProps,
      o = !1,
      u = (t.flags & 128) !== 0,
      g;
    if (
      ((g = u) ||
        (g =
          e !== null && e.memoizedState === null ? !1 : (et.current & 2) !== 0),
      g && ((o = !0), (t.flags &= -129)),
      (g = (t.flags & 32) !== 0),
      (t.flags &= -33),
      e === null)
    ) {
      if (Re) {
        if (
          (o ? ba(t) : xa(),
          (e = Ye)
            ? ((e = Tg(e, rn)),
              (e = e !== null && e.data !== "&" ? e : null),
              e !== null &&
                ((t.memoizedState = {
                  dehydrated: e,
                  treeContext: da !== null ? { id: wn, overflow: Sn } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                (a = $d(e)),
                (a.return = t),
                (t.child = a),
                (yt = t),
                (Ye = null)))
            : (e = null),
          e === null)
        )
          throw pa(t);
        return (zu(e) ? (t.lanes = 32) : (t.lanes = 536870912), null);
      }
      var b = i.children;
      return (
        (i = i.fallback),
        o
          ? (xa(),
            (o = t.mode),
            (b = bl({ mode: "hidden", children: b }, o)),
            (i = $a(i, o, a, null)),
            (b.return = t),
            (i.return = t),
            (b.sibling = i),
            (t.child = b),
            (i = t.child),
            (i.memoizedState = $c(a)),
            (i.childLanes = eu(e, g, a)),
            (t.memoizedState = Wc),
            Zi(null, i))
          : (ba(t), tu(t, b))
      );
    }
    var A = e.memoizedState;
    if (A !== null && ((b = A.dehydrated), b !== null)) {
      if (u)
        t.flags & 256
          ? (ba(t), (t.flags &= -257), (t = nu(e, t, a)))
          : t.memoizedState !== null
            ? (xa(), (t.child = e.child), (t.flags |= 128), (t = null))
            : (xa(),
              (b = i.fallback),
              (o = t.mode),
              (i = bl({ mode: "visible", children: i.children }, o)),
              (b = $a(b, o, a, null)),
              (b.flags |= 2),
              (i.return = t),
              (b.return = t),
              (i.sibling = b),
              (t.child = i),
              sr(t, e.child, null, a),
              (i = t.child),
              (i.memoizedState = $c(a)),
              (i.childLanes = eu(e, g, a)),
              (t.memoizedState = Wc),
              (t = Zi(null, i)));
      else if ((ba(t), zu(b))) {
        if (((g = b.nextSibling && b.nextSibling.dataset), g)) var M = g.dgst;
        ((g = M),
          (i = Error(l(419))),
          (i.stack = ""),
          (i.digest = g),
          zi({ value: i, source: null, stack: null }),
          (t = nu(e, t, a)));
      } else if (
        (st || Gr(e, t, a, !1), (g = (a & e.childLanes) !== 0), st || g)
      ) {
        if (
          ((g = Ge),
          g !== null && ((i = Rt(g, a)), i !== 0 && i !== A.retryLane))
        )
          throw ((A.retryLane = i), Wa(e, i), qt(g, e, i), Fc);
        (Nu(b) || Tl(), (t = nu(e, t, a)));
      } else
        Nu(b)
          ? ((t.flags |= 192), (t.child = e.child), (t = null))
          : ((e = A.treeContext),
            (Ye = ln(b.nextSibling)),
            (yt = t),
            (Re = !0),
            (ha = null),
            (rn = !1),
            e !== null && nh(t, e),
            (t = tu(t, i.children)),
            (t.flags |= 4096));
      return t;
    }
    return o
      ? (xa(),
        (b = i.fallback),
        (o = t.mode),
        (A = e.child),
        (M = A.sibling),
        (i = qn(A, { mode: "hidden", children: i.children })),
        (i.subtreeFlags = A.subtreeFlags & 65011712),
        M !== null ? (b = qn(M, b)) : ((b = $a(b, o, a, null)), (b.flags |= 2)),
        (b.return = t),
        (i.return = t),
        (i.sibling = b),
        (t.child = i),
        Zi(null, i),
        (i = t.child),
        (b = e.child.memoizedState),
        b === null
          ? (b = $c(a))
          : ((o = b.cachePool),
            o !== null
              ? ((A = rt._currentValue),
                (o = o.parent !== A ? { parent: A, pool: A } : o))
              : (o = oh()),
            (b = { baseLanes: b.baseLanes | a, cachePool: o })),
        (i.memoizedState = b),
        (i.childLanes = eu(e, g, a)),
        (t.memoizedState = Wc),
        Zi(e.child, i))
      : (ba(t),
        (a = e.child),
        (e = a.sibling),
        (a = qn(a, { mode: "visible", children: i.children })),
        (a.return = t),
        (a.sibling = null),
        e !== null &&
          ((g = t.deletions),
          g === null ? ((t.deletions = [e]), (t.flags |= 16)) : g.push(e)),
        (t.child = a),
        (t.memoizedState = null),
        a);
  }
  function tu(e, t) {
    return (
      (t = bl({ mode: "visible", children: t }, e.mode)),
      (t.return = e),
      (e.child = t)
    );
  }
  function bl(e, t) {
    return ((e = Qt(22, e, null, t)), (e.lanes = 0), e);
  }
  function nu(e, t, a) {
    return (
      sr(t, e.child, null, a),
      (e = tu(t, t.pendingProps.children)),
      (e.flags |= 2),
      (t.memoizedState = null),
      e
    );
  }
  function wp(e, t, a) {
    e.lanes |= t;
    var i = e.alternate;
    (i !== null && (i.lanes |= t), yc(e.return, t, a));
  }
  function au(e, t, a, i, o, u) {
    var g = e.memoizedState;
    g === null
      ? (e.memoizedState = {
          isBackwards: t,
          rendering: null,
          renderingStartTime: 0,
          last: i,
          tail: a,
          tailMode: o,
          treeForkCount: u,
        })
      : ((g.isBackwards = t),
        (g.rendering = null),
        (g.renderingStartTime = 0),
        (g.last = i),
        (g.tail = a),
        (g.tailMode = o),
        (g.treeForkCount = u));
  }
  function Sp(e, t, a) {
    var i = t.pendingProps,
      o = i.revealOrder,
      u = i.tail;
    i = i.children;
    var g = et.current,
      b = (g & 2) !== 0;
    if (
      (b ? ((g = (g & 1) | 2), (t.flags |= 128)) : (g &= 1),
      N(et, g),
      bt(e, t, i, a),
      (i = Re ? Ni : 0),
      !b && e !== null && (e.flags & 128) !== 0)
    )
      e: for (e = t.child; e !== null;) {
        if (e.tag === 13) e.memoizedState !== null && wp(e, a, t);
        else if (e.tag === 19) wp(e, a, t);
        else if (e.child !== null) {
          ((e.child.return = e), (e = e.child));
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null;) {
          if (e.return === null || e.return === t) break e;
          e = e.return;
        }
        ((e.sibling.return = e.return), (e = e.sibling));
      }
    switch (o) {
      case "forwards":
        for (a = t.child, o = null; a !== null;)
          ((e = a.alternate),
            e !== null && ll(e) === null && (o = a),
            (a = a.sibling));
        ((a = o),
          a === null
            ? ((o = t.child), (t.child = null))
            : ((o = a.sibling), (a.sibling = null)),
          au(t, !1, o, a, u, i));
        break;
      case "backwards":
      case "unstable_legacy-backwards":
        for (a = null, o = t.child, t.child = null; o !== null;) {
          if (((e = o.alternate), e !== null && ll(e) === null)) {
            t.child = o;
            break;
          }
          ((e = o.sibling), (o.sibling = a), (a = o), (o = e));
        }
        au(t, !0, a, null, u, i);
        break;
      case "together":
        au(t, !1, null, null, void 0, i);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function Kn(e, t, a) {
    if (
      (e !== null && (t.dependencies = e.dependencies),
      (Aa |= t.lanes),
      (a & t.childLanes) === 0)
    )
      if (e !== null) {
        if ((Gr(e, t, a, !1), (a & t.childLanes) === 0)) return null;
      } else return null;
    if (e !== null && t.child !== e.child) throw Error(l(153));
    if (t.child !== null) {
      for (
        e = t.child, a = qn(e, e.pendingProps), t.child = a, a.return = t;
        e.sibling !== null;
      )
        ((e = e.sibling),
          (a = a.sibling = qn(e, e.pendingProps)),
          (a.return = t));
      a.sibling = null;
    }
    return t.child;
  }
  function ru(e, t) {
    return (e.lanes & t) !== 0
      ? !0
      : ((e = e.dependencies), !!(e !== null && $s(e)));
  }
  function Hb(e, t, a) {
    switch (t.tag) {
      case 3:
        (be(t, t.stateNode.containerInfo),
          ga(t, rt, e.memoizedState.cache),
          er());
        break;
      case 27:
      case 5:
        Ie(t);
        break;
      case 4:
        be(t, t.stateNode.containerInfo);
        break;
      case 10:
        ga(t, t.type, t.memoizedProps.value);
        break;
      case 31:
        if (t.memoizedState !== null) return ((t.flags |= 128), Hc(t), null);
        break;
      case 13:
        var i = t.memoizedState;
        if (i !== null)
          return i.dehydrated !== null
            ? (ba(t), (t.flags |= 128), null)
            : (a & t.child.childLanes) !== 0
              ? xp(e, t, a)
              : (ba(t), (e = Kn(e, t, a)), e !== null ? e.sibling : null);
        ba(t);
        break;
      case 19:
        var o = (e.flags & 128) !== 0;
        if (
          ((i = (a & t.childLanes) !== 0),
          i || (Gr(e, t, a, !1), (i = (a & t.childLanes) !== 0)),
          o)
        ) {
          if (i) return Sp(e, t, a);
          t.flags |= 128;
        }
        if (
          ((o = t.memoizedState),
          o !== null &&
            ((o.rendering = null), (o.tail = null), (o.lastEffect = null)),
          N(et, et.current),
          i)
        )
          break;
        return null;
      case 22:
        return ((t.lanes = 0), pp(e, t, a, t.pendingProps));
      case 24:
        ga(t, rt, e.memoizedState.cache);
    }
    return Kn(e, t, a);
  }
  function Ap(e, t, a) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps) st = !0;
      else {
        if (!ru(e, a) && (t.flags & 128) === 0) return ((st = !1), Hb(e, t, a));
        st = (e.flags & 131072) !== 0;
      }
    else ((st = !1), Re && (t.flags & 1048576) !== 0 && th(t, Ni, t.index));
    switch (((t.lanes = 0), t.tag)) {
      case 16:
        e: {
          var i = t.pendingProps;
          if (((e = rr(t.elementType)), (t.type = e), typeof e == "function"))
            cc(e)
              ? ((i = or(e, i)), (t.tag = 1), (t = vp(null, t, e, i, a)))
              : ((t.tag = 0), (t = Jc(null, t, e, i, a)));
          else {
            if (e != null) {
              var o = e.$$typeof;
              if (o === te) {
                ((t.tag = 11), (t = fp(null, t, e, i, a)));
                break e;
              } else if (o === j) {
                ((t.tag = 14), (t = dp(null, t, e, i, a)));
                break e;
              }
            }
            throw ((t = le(e) || e), Error(l(306, t, "")));
          }
        }
        return t;
      case 0:
        return Jc(e, t, t.type, t.pendingProps, a);
      case 1:
        return ((i = t.type), (o = or(i, t.pendingProps)), vp(e, t, i, o, a));
      case 3:
        e: {
          if ((be(t, t.stateNode.containerInfo), e === null))
            throw Error(l(387));
          i = t.pendingProps;
          var u = t.memoizedState;
          ((o = u.element), _c(e, t), Gi(t, i, null, a));
          var g = t.memoizedState;
          if (
            ((i = g.cache),
            ga(t, rt, i),
            i !== u.cache && vc(t, [rt], a, !0),
            Qi(),
            (i = g.element),
            u.isDehydrated)
          )
            if (
              ((u = { element: i, isDehydrated: !1, cache: g.cache }),
              (t.updateQueue.baseState = u),
              (t.memoizedState = u),
              t.flags & 256)
            ) {
              t = bp(e, t, i, a);
              break e;
            } else if (i !== o) {
              ((o = tn(Error(l(424)), t)), zi(o), (t = bp(e, t, i, a)));
              break e;
            } else {
              switch (((e = t.stateNode.containerInfo), e.nodeType)) {
                case 9:
                  e = e.body;
                  break;
                default:
                  e = e.nodeName === "HTML" ? e.ownerDocument.body : e;
              }
              for (
                Ye = ln(e.firstChild),
                  yt = t,
                  Re = !0,
                  ha = null,
                  rn = !0,
                  a = ph(t, null, i, a),
                  t.child = a;
                a;
              )
                ((a.flags = (a.flags & -3) | 4096), (a = a.sibling));
            }
          else {
            if ((er(), i === o)) {
              t = Kn(e, t, a);
              break e;
            }
            bt(e, t, i, a);
          }
          t = t.child;
        }
        return t;
      case 26:
        return (
          vl(e, t),
          e === null
            ? (a = Mg(t.type, null, t.pendingProps, null))
              ? (t.memoizedState = a)
              : Re ||
                ((a = t.type),
                (e = t.pendingProps),
                (i = Nl(fe.current).createElement(a)),
                (i[mt] = t),
                (i[Dt] = e),
                xt(i, a, e),
                ht(i),
                (t.stateNode = i))
            : (t.memoizedState = Mg(
                t.type,
                e.memoizedProps,
                t.pendingProps,
                e.memoizedState,
              )),
          null
        );
      case 27:
        return (
          Ie(t),
          e === null &&
            Re &&
            ((i = t.stateNode = kg(t.type, t.pendingProps, fe.current)),
            (yt = t),
            (rn = !0),
            (o = Ye),
            Ta(t.type) ? ((Bu = o), (Ye = ln(i.firstChild))) : (Ye = o)),
          bt(e, t, t.pendingProps.children, a),
          vl(e, t),
          e === null && (t.flags |= 4194304),
          t.child
        );
      case 5:
        return (
          e === null &&
            Re &&
            ((o = i = Ye) &&
              ((i = i1(i, t.type, t.pendingProps, rn)),
              i !== null
                ? ((t.stateNode = i),
                  (yt = t),
                  (Ye = ln(i.firstChild)),
                  (rn = !1),
                  (o = !0))
                : (o = !1)),
            o || pa(t)),
          Ie(t),
          (o = t.type),
          (u = t.pendingProps),
          (g = e !== null ? e.memoizedProps : null),
          (i = u.children),
          Ru(o, u) ? (i = null) : g !== null && Ru(o, g) && (t.flags |= 32),
          t.memoizedState !== null &&
            ((o = kc(e, t, xb, null, null, a)), (cs._currentValue = o)),
          vl(e, t),
          bt(e, t, i, a),
          t.child
        );
      case 6:
        return (
          e === null &&
            Re &&
            ((e = a = Ye) &&
              ((a = s1(a, t.pendingProps, rn)),
              a !== null
                ? ((t.stateNode = a), (yt = t), (Ye = null), (e = !0))
                : (e = !1)),
            e || pa(t)),
          null
        );
      case 13:
        return xp(e, t, a);
      case 4:
        return (
          be(t, t.stateNode.containerInfo),
          (i = t.pendingProps),
          e === null ? (t.child = sr(t, null, i, a)) : bt(e, t, i, a),
          t.child
        );
      case 11:
        return fp(e, t, t.type, t.pendingProps, a);
      case 7:
        return (bt(e, t, t.pendingProps, a), t.child);
      case 8:
        return (bt(e, t, t.pendingProps.children, a), t.child);
      case 12:
        return (bt(e, t, t.pendingProps.children, a), t.child);
      case 10:
        return (
          (i = t.pendingProps),
          ga(t, t.type, i.value),
          bt(e, t, i.children, a),
          t.child
        );
      case 9:
        return (
          (o = t.type._context),
          (i = t.pendingProps.children),
          nr(t),
          (o = vt(o)),
          (i = i(o)),
          (t.flags |= 1),
          bt(e, t, i, a),
          t.child
        );
      case 14:
        return dp(e, t, t.type, t.pendingProps, a);
      case 15:
        return hp(e, t, t.type, t.pendingProps, a);
      case 19:
        return Sp(e, t, a);
      case 31:
        return Tb(e, t, a);
      case 22:
        return pp(e, t, a, t.pendingProps);
      case 24:
        return (
          nr(t),
          (i = vt(rt)),
          e === null
            ? ((o = wc()),
              o === null &&
                ((o = Ge),
                (u = bc()),
                (o.pooledCache = u),
                u.refCount++,
                u !== null && (o.pooledCacheLanes |= a),
                (o = u)),
              (t.memoizedState = { parent: i, cache: o }),
              Ac(t),
              ga(t, rt, o))
            : ((e.lanes & a) !== 0 && (_c(e, t), Gi(t, null, null, a), Qi()),
              (o = e.memoizedState),
              (u = t.memoizedState),
              o.parent !== i
                ? ((o = { parent: i, cache: i }),
                  (t.memoizedState = o),
                  t.lanes === 0 &&
                    (t.memoizedState = t.updateQueue.baseState = o),
                  ga(t, rt, i))
                : ((i = u.cache),
                  ga(t, rt, i),
                  i !== o.cache && vc(t, [rt], a, !0))),
          bt(e, t, t.pendingProps.children, a),
          t.child
        );
      case 29:
        throw t.pendingProps;
    }
    throw Error(l(156, t.tag));
  }
  function Vn(e) {
    e.flags |= 4;
  }
  function iu(e, t, a, i, o) {
    if (((t = (e.mode & 32) !== 0) && (t = !1), t)) {
      if (((e.flags |= 16777216), (o & 335544128) === o))
        if (e.stateNode.complete) e.flags |= 8192;
        else if (Fp()) e.flags |= 8192;
        else throw ((ir = al), Sc);
    } else e.flags &= -16777217;
  }
  function _p(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (((e.flags |= 16777216), !qg(t)))
      if (Fp()) e.flags |= 8192;
      else throw ((ir = al), Sc);
  }
  function xl(e, t) {
    (t !== null && (e.flags |= 4),
      e.flags & 16384 &&
        ((t = e.tag !== 22 ? St() : 536870912), (e.lanes |= t), (ti |= t)));
  }
  function Ii(e, t) {
    if (!Re)
      switch (e.tailMode) {
        case "hidden":
          t = e.tail;
          for (var a = null; t !== null;)
            (t.alternate !== null && (a = t), (t = t.sibling));
          a === null ? (e.tail = null) : (a.sibling = null);
          break;
        case "collapsed":
          a = e.tail;
          for (var i = null; a !== null;)
            (a.alternate !== null && (i = a), (a = a.sibling));
          i === null
            ? t || e.tail === null
              ? (e.tail = null)
              : (e.tail.sibling = null)
            : (i.sibling = null);
      }
  }
  function Ke(e) {
    var t = e.alternate !== null && e.alternate.child === e.child,
      a = 0,
      i = 0;
    if (t)
      for (var o = e.child; o !== null;)
        ((a |= o.lanes | o.childLanes),
          (i |= o.subtreeFlags & 65011712),
          (i |= o.flags & 65011712),
          (o.return = e),
          (o = o.sibling));
    else
      for (o = e.child; o !== null;)
        ((a |= o.lanes | o.childLanes),
          (i |= o.subtreeFlags),
          (i |= o.flags),
          (o.return = e),
          (o = o.sibling));
    return ((e.subtreeFlags |= i), (e.childLanes = a), t);
  }
  function jb(e, t, a) {
    var i = t.pendingProps;
    switch ((hc(t), t.tag)) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return (Ke(t), null);
      case 1:
        return (Ke(t), null);
      case 3:
        return (
          (a = t.stateNode),
          (i = null),
          e !== null && (i = e.memoizedState.cache),
          t.memoizedState.cache !== i && (t.flags |= 2048),
          Qn(rt),
          Oe(),
          a.pendingContext &&
            ((a.context = a.pendingContext), (a.pendingContext = null)),
          (e === null || e.child === null) &&
            (Qr(t)
              ? Vn(t)
              : e === null ||
                (e.memoizedState.isDehydrated && (t.flags & 256) === 0) ||
                ((t.flags |= 1024), gc())),
          Ke(t),
          null
        );
      case 26:
        var o = t.type,
          u = t.memoizedState;
        return (
          e === null
            ? (Vn(t),
              u !== null ? (Ke(t), _p(t, u)) : (Ke(t), iu(t, o, null, i, a)))
            : u
              ? u !== e.memoizedState
                ? (Vn(t), Ke(t), _p(t, u))
                : (Ke(t), (t.flags &= -16777217))
              : ((e = e.memoizedProps),
                e !== i && Vn(t),
                Ke(t),
                iu(t, o, e, i, a)),
          null
        );
      case 27:
        if (
          (ot(t),
          (a = fe.current),
          (o = t.type),
          e !== null && t.stateNode != null)
        )
          e.memoizedProps !== i && Vn(t);
        else {
          if (!i) {
            if (t.stateNode === null) throw Error(l(166));
            return (Ke(t), null);
          }
          ((e = Y.current),
            Qr(t) ? ah(t) : ((e = kg(o, i, a)), (t.stateNode = e), Vn(t)));
        }
        return (Ke(t), null);
      case 5:
        if ((ot(t), (o = t.type), e !== null && t.stateNode != null))
          e.memoizedProps !== i && Vn(t);
        else {
          if (!i) {
            if (t.stateNode === null) throw Error(l(166));
            return (Ke(t), null);
          }
          if (((u = Y.current), Qr(t))) ah(t);
          else {
            var g = Nl(fe.current);
            switch (u) {
              case 1:
                u = g.createElementNS("http://www.w3.org/2000/svg", o);
                break;
              case 2:
                u = g.createElementNS("http://www.w3.org/1998/Math/MathML", o);
                break;
              default:
                switch (o) {
                  case "svg":
                    u = g.createElementNS("http://www.w3.org/2000/svg", o);
                    break;
                  case "math":
                    u = g.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      o,
                    );
                    break;
                  case "script":
                    ((u = g.createElement("div")),
                      (u.innerHTML = "<script><\/script>"),
                      (u = u.removeChild(u.firstChild)));
                    break;
                  case "select":
                    ((u =
                      typeof i.is == "string"
                        ? g.createElement("select", { is: i.is })
                        : g.createElement("select")),
                      i.multiple
                        ? (u.multiple = !0)
                        : i.size && (u.size = i.size));
                    break;
                  default:
                    u =
                      typeof i.is == "string"
                        ? g.createElement(o, { is: i.is })
                        : g.createElement(o);
                }
            }
            ((u[mt] = t), (u[Dt] = i));
            e: for (g = t.child; g !== null;) {
              if (g.tag === 5 || g.tag === 6) u.appendChild(g.stateNode);
              else if (g.tag !== 4 && g.tag !== 27 && g.child !== null) {
                ((g.child.return = g), (g = g.child));
                continue;
              }
              if (g === t) break e;
              for (; g.sibling === null;) {
                if (g.return === null || g.return === t) break e;
                g = g.return;
              }
              ((g.sibling.return = g.return), (g = g.sibling));
            }
            t.stateNode = u;
            e: switch ((xt(u, o, i), o)) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                i = !!i.autoFocus;
                break e;
              case "img":
                i = !0;
                break e;
              default:
                i = !1;
            }
            i && Vn(t);
          }
        }
        return (
          Ke(t),
          iu(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, a),
          null
        );
      case 6:
        if (e && t.stateNode != null) e.memoizedProps !== i && Vn(t);
        else {
          if (typeof i != "string" && t.stateNode === null) throw Error(l(166));
          if (((e = fe.current), Qr(t))) {
            if (
              ((e = t.stateNode),
              (a = t.memoizedProps),
              (i = null),
              (o = yt),
              o !== null)
            )
              switch (o.tag) {
                case 27:
                case 5:
                  i = o.memoizedProps;
              }
            ((e[mt] = t),
              (e = !!(
                e.nodeValue === a ||
                (i !== null && i.suppressHydrationWarning === !0) ||
                xg(e.nodeValue, a)
              )),
              e || pa(t, !0));
          } else
            ((e = Nl(e).createTextNode(i)), (e[mt] = t), (t.stateNode = e));
        }
        return (Ke(t), null);
      case 31:
        if (((a = t.memoizedState), e === null || e.memoizedState !== null)) {
          if (((i = Qr(t)), a !== null)) {
            if (e === null) {
              if (!i) throw Error(l(318));
              if (
                ((e = t.memoizedState),
                (e = e !== null ? e.dehydrated : null),
                !e)
              )
                throw Error(l(557));
              e[mt] = t;
            } else
              (er(),
                (t.flags & 128) === 0 && (t.memoizedState = null),
                (t.flags |= 4));
            (Ke(t), (e = !1));
          } else
            ((a = gc()),
              e !== null &&
                e.memoizedState !== null &&
                (e.memoizedState.hydrationErrors = a),
              (e = !0));
          if (!e) return t.flags & 256 ? (Yt(t), t) : (Yt(t), null);
          if ((t.flags & 128) !== 0) throw Error(l(558));
        }
        return (Ke(t), null);
      case 13:
        if (
          ((i = t.memoizedState),
          e === null ||
            (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
        ) {
          if (((o = Qr(t)), i !== null && i.dehydrated !== null)) {
            if (e === null) {
              if (!o) throw Error(l(318));
              if (
                ((o = t.memoizedState),
                (o = o !== null ? o.dehydrated : null),
                !o)
              )
                throw Error(l(317));
              o[mt] = t;
            } else
              (er(),
                (t.flags & 128) === 0 && (t.memoizedState = null),
                (t.flags |= 4));
            (Ke(t), (o = !1));
          } else
            ((o = gc()),
              e !== null &&
                e.memoizedState !== null &&
                (e.memoizedState.hydrationErrors = o),
              (o = !0));
          if (!o) return t.flags & 256 ? (Yt(t), t) : (Yt(t), null);
        }
        return (
          Yt(t),
          (t.flags & 128) !== 0
            ? ((t.lanes = a), t)
            : ((a = i !== null),
              (e = e !== null && e.memoizedState !== null),
              a &&
                ((i = t.child),
                (o = null),
                i.alternate !== null &&
                  i.alternate.memoizedState !== null &&
                  i.alternate.memoizedState.cachePool !== null &&
                  (o = i.alternate.memoizedState.cachePool.pool),
                (u = null),
                i.memoizedState !== null &&
                  i.memoizedState.cachePool !== null &&
                  (u = i.memoizedState.cachePool.pool),
                u !== o && (i.flags |= 2048)),
              a !== e && a && (t.child.flags |= 8192),
              xl(t, t.updateQueue),
              Ke(t),
              null)
        );
      case 4:
        return (Oe(), e === null && Eu(t.stateNode.containerInfo), Ke(t), null);
      case 10:
        return (Qn(t.type), Ke(t), null);
      case 19:
        if ((Q(et), (i = t.memoizedState), i === null)) return (Ke(t), null);
        if (((o = (t.flags & 128) !== 0), (u = i.rendering), u === null))
          if (o) Ii(i, !1);
          else {
            if (Je !== 0 || (e !== null && (e.flags & 128) !== 0))
              for (e = t.child; e !== null;) {
                if (((u = ll(e)), u !== null)) {
                  for (
                    t.flags |= 128,
                      Ii(i, !1),
                      e = u.updateQueue,
                      t.updateQueue = e,
                      xl(t, e),
                      t.subtreeFlags = 0,
                      e = a,
                      a = t.child;
                    a !== null;
                  )
                    (Wd(a, e), (a = a.sibling));
                  return (
                    N(et, (et.current & 1) | 2),
                    Re && Pn(t, i.treeForkCount),
                    t.child
                  );
                }
                e = e.sibling;
              }
            i.tail !== null &&
              gt() > Ol &&
              ((t.flags |= 128), (o = !0), Ii(i, !1), (t.lanes = 4194304));
          }
        else {
          if (!o)
            if (((e = ll(u)), e !== null)) {
              if (
                ((t.flags |= 128),
                (o = !0),
                (e = e.updateQueue),
                (t.updateQueue = e),
                xl(t, e),
                Ii(i, !0),
                i.tail === null &&
                  i.tailMode === "hidden" &&
                  !u.alternate &&
                  !Re)
              )
                return (Ke(t), null);
            } else
              2 * gt() - i.renderingStartTime > Ol &&
                a !== 536870912 &&
                ((t.flags |= 128), (o = !0), Ii(i, !1), (t.lanes = 4194304));
          i.isBackwards
            ? ((u.sibling = t.child), (t.child = u))
            : ((e = i.last),
              e !== null ? (e.sibling = u) : (t.child = u),
              (i.last = u));
        }
        return i.tail !== null
          ? ((e = i.tail),
            (i.rendering = e),
            (i.tail = e.sibling),
            (i.renderingStartTime = gt()),
            (e.sibling = null),
            (a = et.current),
            N(et, o ? (a & 1) | 2 : a & 1),
            Re && Pn(t, i.treeForkCount),
            e)
          : (Ke(t), null);
      case 22:
      case 23:
        return (
          Yt(t),
          Tc(),
          (i = t.memoizedState !== null),
          e !== null
            ? (e.memoizedState !== null) !== i && (t.flags |= 8192)
            : i && (t.flags |= 8192),
          i
            ? (a & 536870912) !== 0 &&
              (t.flags & 128) === 0 &&
              (Ke(t), t.subtreeFlags & 6 && (t.flags |= 8192))
            : Ke(t),
          (a = t.updateQueue),
          a !== null && xl(t, a.retryQueue),
          (a = null),
          e !== null &&
            e.memoizedState !== null &&
            e.memoizedState.cachePool !== null &&
            (a = e.memoizedState.cachePool.pool),
          (i = null),
          t.memoizedState !== null &&
            t.memoizedState.cachePool !== null &&
            (i = t.memoizedState.cachePool.pool),
          i !== a && (t.flags |= 2048),
          e !== null && Q(ar),
          null
        );
      case 24:
        return (
          (a = null),
          e !== null && (a = e.memoizedState.cache),
          t.memoizedState.cache !== a && (t.flags |= 2048),
          Qn(rt),
          Ke(t),
          null
        );
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(l(156, t.tag));
  }
  function kb(e, t) {
    switch ((hc(t), t.tag)) {
      case 1:
        return (
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 3:
        return (
          Qn(rt),
          Oe(),
          (e = t.flags),
          (e & 65536) !== 0 && (e & 128) === 0
            ? ((t.flags = (e & -65537) | 128), t)
            : null
        );
      case 26:
      case 27:
      case 5:
        return (ot(t), null);
      case 31:
        if (t.memoizedState !== null) {
          if ((Yt(t), t.alternate === null)) throw Error(l(340));
          er();
        }
        return (
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 13:
        if (
          (Yt(t), (e = t.memoizedState), e !== null && e.dehydrated !== null)
        ) {
          if (t.alternate === null) throw Error(l(340));
          er();
        }
        return (
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 19:
        return (Q(et), null);
      case 4:
        return (Oe(), null);
      case 10:
        return (Qn(t.type), null);
      case 22:
      case 23:
        return (
          Yt(t),
          Tc(),
          e !== null && Q(ar),
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 24:
        return (Qn(rt), null);
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Op(e, t) {
    switch ((hc(t), t.tag)) {
      case 3:
        (Qn(rt), Oe());
        break;
      case 26:
      case 27:
      case 5:
        ot(t);
        break;
      case 4:
        Oe();
        break;
      case 31:
        t.memoizedState !== null && Yt(t);
        break;
      case 13:
        Yt(t);
        break;
      case 19:
        Q(et);
        break;
      case 10:
        Qn(t.type);
        break;
      case 22:
      case 23:
        (Yt(t), Tc(), e !== null && Q(ar));
        break;
      case 24:
        Qn(rt);
    }
  }
  function Fi(e, t) {
    try {
      var a = t.updateQueue,
        i = a !== null ? a.lastEffect : null;
      if (i !== null) {
        var o = i.next;
        a = o;
        do {
          if ((a.tag & e) === e) {
            i = void 0;
            var u = a.create,
              g = a.inst;
            ((i = u()), (g.destroy = i));
          }
          a = a.next;
        } while (a !== o);
      }
    } catch (b) {
      Ue(t, t.return, b);
    }
  }
  function wa(e, t, a) {
    try {
      var i = t.updateQueue,
        o = i !== null ? i.lastEffect : null;
      if (o !== null) {
        var u = o.next;
        i = u;
        do {
          if ((i.tag & e) === e) {
            var g = i.inst,
              b = g.destroy;
            if (b !== void 0) {
              ((g.destroy = void 0), (o = t));
              var A = a,
                M = b;
              try {
                M();
              } catch (V) {
                Ue(o, A, V);
              }
            }
          }
          i = i.next;
        } while (i !== u);
      }
    } catch (V) {
      Ue(t, t.return, V);
    }
  }
  function Cp(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var a = e.stateNode;
      try {
        mh(t, a);
      } catch (i) {
        Ue(e, e.return, i);
      }
    }
  }
  function Ep(e, t, a) {
    ((a.props = or(e.type, e.memoizedProps)), (a.state = e.memoizedState));
    try {
      a.componentWillUnmount();
    } catch (i) {
      Ue(e, t, i);
    }
  }
  function Ji(e, t) {
    try {
      var a = e.ref;
      if (a !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var i = e.stateNode;
            break;
          case 30:
            i = e.stateNode;
            break;
          default:
            i = e.stateNode;
        }
        typeof a == "function" ? (e.refCleanup = a(i)) : (a.current = i);
      }
    } catch (o) {
      Ue(e, t, o);
    }
  }
  function An(e, t) {
    var a = e.ref,
      i = e.refCleanup;
    if (a !== null)
      if (typeof i == "function")
        try {
          i();
        } catch (o) {
          Ue(e, t, o);
        } finally {
          ((e.refCleanup = null),
            (e = e.alternate),
            e != null && (e.refCleanup = null));
        }
      else if (typeof a == "function")
        try {
          a(null);
        } catch (o) {
          Ue(e, t, o);
        }
      else a.current = null;
  }
  function Tp(e) {
    var t = e.type,
      a = e.memoizedProps,
      i = e.stateNode;
    try {
      e: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          a.autoFocus && i.focus();
          break e;
        case "img":
          a.src ? (i.src = a.src) : a.srcSet && (i.srcset = a.srcSet);
      }
    } catch (o) {
      Ue(e, e.return, o);
    }
  }
  function su(e, t, a) {
    try {
      var i = e.stateNode;
      ($b(i, e.type, a, t), (i[Dt] = t));
    } catch (o) {
      Ue(e, e.return, o);
    }
  }
  function Hp(e) {
    return (
      e.tag === 5 ||
      e.tag === 3 ||
      e.tag === 26 ||
      (e.tag === 27 && Ta(e.type)) ||
      e.tag === 4
    );
  }
  function lu(e) {
    e: for (;;) {
      for (; e.sibling === null;) {
        if (e.return === null || Hp(e.return)) return null;
        e = e.return;
      }
      for (
        e.sibling.return = e.return, e = e.sibling;
        e.tag !== 5 && e.tag !== 6 && e.tag !== 18;
      ) {
        if (
          (e.tag === 27 && Ta(e.type)) ||
          e.flags & 2 ||
          e.child === null ||
          e.tag === 4
        )
          continue e;
        ((e.child.return = e), (e = e.child));
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function ou(e, t, a) {
    var i = e.tag;
    if (i === 5 || i === 6)
      ((e = e.stateNode),
        t
          ? (a.nodeType === 9
              ? a.body
              : a.nodeName === "HTML"
                ? a.ownerDocument.body
                : a
            ).insertBefore(e, t)
          : ((t =
              a.nodeType === 9
                ? a.body
                : a.nodeName === "HTML"
                  ? a.ownerDocument.body
                  : a),
            t.appendChild(e),
            (a = a._reactRootContainer),
            a != null || t.onclick !== null || (t.onclick = Bn)));
    else if (
      i !== 4 &&
      (i === 27 && Ta(e.type) && ((a = e.stateNode), (t = null)),
      (e = e.child),
      e !== null)
    )
      for (ou(e, t, a), e = e.sibling; e !== null;)
        (ou(e, t, a), (e = e.sibling));
  }
  function wl(e, t, a) {
    var i = e.tag;
    if (i === 5 || i === 6)
      ((e = e.stateNode), t ? a.insertBefore(e, t) : a.appendChild(e));
    else if (
      i !== 4 &&
      (i === 27 && Ta(e.type) && (a = e.stateNode), (e = e.child), e !== null)
    )
      for (wl(e, t, a), e = e.sibling; e !== null;)
        (wl(e, t, a), (e = e.sibling));
  }
  function jp(e) {
    var t = e.stateNode,
      a = e.memoizedProps;
    try {
      for (var i = e.type, o = t.attributes; o.length;)
        t.removeAttributeNode(o[0]);
      (xt(t, i, a), (t[mt] = e), (t[Dt] = a));
    } catch (u) {
      Ue(e, e.return, u);
    }
  }
  var Xn = !1,
    lt = !1,
    cu = !1,
    kp = typeof WeakSet == "function" ? WeakSet : Set,
    pt = null;
  function Rb(e, t) {
    if (((e = e.containerInfo), (ju = Ql), (e = Gd(e)), nc(e))) {
      if ("selectionStart" in e)
        var a = { start: e.selectionStart, end: e.selectionEnd };
      else
        e: {
          a = ((a = e.ownerDocument) && a.defaultView) || window;
          var i = a.getSelection && a.getSelection();
          if (i && i.rangeCount !== 0) {
            a = i.anchorNode;
            var o = i.anchorOffset,
              u = i.focusNode;
            i = i.focusOffset;
            try {
              (a.nodeType, u.nodeType);
            } catch {
              a = null;
              break e;
            }
            var g = 0,
              b = -1,
              A = -1,
              M = 0,
              V = 0,
              I = e,
              z = null;
            t: for (;;) {
              for (
                var L;
                I !== a || (o !== 0 && I.nodeType !== 3) || (b = g + o),
                  I !== u || (i !== 0 && I.nodeType !== 3) || (A = g + i),
                  I.nodeType === 3 && (g += I.nodeValue.length),
                  (L = I.firstChild) !== null;
              )
                ((z = I), (I = L));
              for (;;) {
                if (I === e) break t;
                if (
                  (z === a && ++M === o && (b = g),
                  z === u && ++V === i && (A = g),
                  (L = I.nextSibling) !== null)
                )
                  break;
                ((I = z), (z = I.parentNode));
              }
              I = L;
            }
            a = b === -1 || A === -1 ? null : { start: b, end: A };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (
      ku = { focusedElem: e, selectionRange: a }, Ql = !1, pt = t;
      pt !== null;
    )
      if (
        ((t = pt), (e = t.child), (t.subtreeFlags & 1028) !== 0 && e !== null)
      )
        ((e.return = t), (pt = e));
      else
        for (; pt !== null;) {
          switch (((t = pt), (u = t.alternate), (e = t.flags), t.tag)) {
            case 0:
              if (
                (e & 4) !== 0 &&
                ((e = t.updateQueue),
                (e = e !== null ? e.events : null),
                e !== null)
              )
                for (a = 0; a < e.length; a++)
                  ((o = e[a]), (o.ref.impl = o.nextImpl));
              break;
            case 11:
            case 15:
              break;
            case 1:
              if ((e & 1024) !== 0 && u !== null) {
                ((e = void 0),
                  (a = t),
                  (o = u.memoizedProps),
                  (u = u.memoizedState),
                  (i = a.stateNode));
                try {
                  var pe = or(a.type, o);
                  ((e = i.getSnapshotBeforeUpdate(pe, u)),
                    (i.__reactInternalSnapshotBeforeUpdate = e));
                } catch (xe) {
                  Ue(a, a.return, xe);
                }
              }
              break;
            case 3:
              if ((e & 1024) !== 0) {
                if (
                  ((e = t.stateNode.containerInfo), (a = e.nodeType), a === 9)
                )
                  Mu(e);
                else if (a === 1)
                  switch (e.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      Mu(e);
                      break;
                    default:
                      e.textContent = "";
                  }
              }
              break;
            case 5:
            case 26:
            case 27:
            case 6:
            case 4:
            case 17:
              break;
            default:
              if ((e & 1024) !== 0) throw Error(l(163));
          }
          if (((e = t.sibling), e !== null)) {
            ((e.return = t.return), (pt = e));
            break;
          }
          pt = t.return;
        }
  }
  function Rp(e, t, a) {
    var i = a.flags;
    switch (a.tag) {
      case 0:
      case 11:
      case 15:
        (In(e, a), i & 4 && Fi(5, a));
        break;
      case 1:
        if ((In(e, a), i & 4))
          if (((e = a.stateNode), t === null))
            try {
              e.componentDidMount();
            } catch (g) {
              Ue(a, a.return, g);
            }
          else {
            var o = or(a.type, t.memoizedProps);
            t = t.memoizedState;
            try {
              e.componentDidUpdate(o, t, e.__reactInternalSnapshotBeforeUpdate);
            } catch (g) {
              Ue(a, a.return, g);
            }
          }
        (i & 64 && Cp(a), i & 512 && Ji(a, a.return));
        break;
      case 3:
        if ((In(e, a), i & 64 && ((e = a.updateQueue), e !== null))) {
          if (((t = null), a.child !== null))
            switch (a.child.tag) {
              case 27:
              case 5:
                t = a.child.stateNode;
                break;
              case 1:
                t = a.child.stateNode;
            }
          try {
            mh(e, t);
          } catch (g) {
            Ue(a, a.return, g);
          }
        }
        break;
      case 27:
        t === null && i & 4 && jp(a);
      case 26:
      case 5:
        (In(e, a), t === null && i & 4 && Tp(a), i & 512 && Ji(a, a.return));
        break;
      case 12:
        In(e, a);
        break;
      case 31:
        (In(e, a), i & 4 && Np(e, a));
        break;
      case 13:
        (In(e, a),
          i & 4 && zp(e, a),
          i & 64 &&
            ((e = a.memoizedState),
            e !== null &&
              ((e = e.dehydrated),
              e !== null && ((a = Lb.bind(null, a)), l1(e, a)))));
        break;
      case 22:
        if (((i = a.memoizedState !== null || Xn), !i)) {
          ((t = (t !== null && t.memoizedState !== null) || lt), (o = Xn));
          var u = lt;
          ((Xn = i),
            (lt = t) && !u ? Fn(e, a, (a.subtreeFlags & 8772) !== 0) : In(e, a),
            (Xn = o),
            (lt = u));
        }
        break;
      case 30:
        break;
      default:
        In(e, a);
    }
  }
  function Dp(e) {
    var t = e.alternate;
    (t !== null && ((e.alternate = null), Dp(t)),
      (e.child = null),
      (e.deletions = null),
      (e.sibling = null),
      e.tag === 5 && ((t = e.stateNode), t !== null && qo(t)),
      (e.stateNode = null),
      (e.return = null),
      (e.dependencies = null),
      (e.memoizedProps = null),
      (e.memoizedState = null),
      (e.pendingProps = null),
      (e.stateNode = null),
      (e.updateQueue = null));
  }
  var Xe = null,
    Nt = !1;
  function Zn(e, t, a) {
    for (a = a.child; a !== null;) (Mp(e, t, a), (a = a.sibling));
  }
  function Mp(e, t, a) {
    if (Ot && typeof Ot.onCommitFiberUnmount == "function")
      try {
        Ot.onCommitFiberUnmount(Ka, a);
      } catch {}
    switch (a.tag) {
      case 26:
        (lt || An(a, t),
          Zn(e, t, a),
          a.memoizedState
            ? a.memoizedState.count--
            : a.stateNode && ((a = a.stateNode), a.parentNode.removeChild(a)));
        break;
      case 27:
        lt || An(a, t);
        var i = Xe,
          o = Nt;
        (Ta(a.type) && ((Xe = a.stateNode), (Nt = !1)),
          Zn(e, t, a),
          ss(a.stateNode),
          (Xe = i),
          (Nt = o));
        break;
      case 5:
        lt || An(a, t);
      case 6:
        if (
          ((i = Xe),
          (o = Nt),
          (Xe = null),
          Zn(e, t, a),
          (Xe = i),
          (Nt = o),
          Xe !== null)
        )
          if (Nt)
            try {
              (Xe.nodeType === 9
                ? Xe.body
                : Xe.nodeName === "HTML"
                  ? Xe.ownerDocument.body
                  : Xe
              ).removeChild(a.stateNode);
            } catch (u) {
              Ue(a, t, u);
            }
          else
            try {
              Xe.removeChild(a.stateNode);
            } catch (u) {
              Ue(a, t, u);
            }
        break;
      case 18:
        Xe !== null &&
          (Nt
            ? ((e = Xe),
              Cg(
                e.nodeType === 9
                  ? e.body
                  : e.nodeName === "HTML"
                    ? e.ownerDocument.body
                    : e,
                a.stateNode,
              ),
              ci(e))
            : Cg(Xe, a.stateNode));
        break;
      case 4:
        ((i = Xe),
          (o = Nt),
          (Xe = a.stateNode.containerInfo),
          (Nt = !0),
          Zn(e, t, a),
          (Xe = i),
          (Nt = o));
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        (wa(2, a, t), lt || wa(4, a, t), Zn(e, t, a));
        break;
      case 1:
        (lt ||
          (An(a, t),
          (i = a.stateNode),
          typeof i.componentWillUnmount == "function" && Ep(a, t, i)),
          Zn(e, t, a));
        break;
      case 21:
        Zn(e, t, a);
        break;
      case 22:
        ((lt = (i = lt) || a.memoizedState !== null), Zn(e, t, a), (lt = i));
        break;
      default:
        Zn(e, t, a);
    }
  }
  function Np(e, t) {
    if (
      t.memoizedState === null &&
      ((e = t.alternate), e !== null && ((e = e.memoizedState), e !== null))
    ) {
      e = e.dehydrated;
      try {
        ci(e);
      } catch (a) {
        Ue(t, t.return, a);
      }
    }
  }
  function zp(e, t) {
    if (
      t.memoizedState === null &&
      ((e = t.alternate),
      e !== null &&
        ((e = e.memoizedState), e !== null && ((e = e.dehydrated), e !== null)))
    )
      try {
        ci(e);
      } catch (a) {
        Ue(t, t.return, a);
      }
  }
  function Db(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return (t === null && (t = e.stateNode = new kp()), t);
      case 22:
        return (
          (e = e.stateNode),
          (t = e._retryCache),
          t === null && (t = e._retryCache = new kp()),
          t
        );
      default:
        throw Error(l(435, e.tag));
    }
  }
  function Sl(e, t) {
    var a = Db(e);
    t.forEach(function (i) {
      if (!a.has(i)) {
        a.add(i);
        var o = Qb.bind(null, e, i);
        i.then(o, o);
      }
    });
  }
  function zt(e, t) {
    var a = t.deletions;
    if (a !== null)
      for (var i = 0; i < a.length; i++) {
        var o = a[i],
          u = e,
          g = t,
          b = g;
        e: for (; b !== null;) {
          switch (b.tag) {
            case 27:
              if (Ta(b.type)) {
                ((Xe = b.stateNode), (Nt = !1));
                break e;
              }
              break;
            case 5:
              ((Xe = b.stateNode), (Nt = !1));
              break e;
            case 3:
            case 4:
              ((Xe = b.stateNode.containerInfo), (Nt = !0));
              break e;
          }
          b = b.return;
        }
        if (Xe === null) throw Error(l(160));
        (Mp(u, g, o),
          (Xe = null),
          (Nt = !1),
          (u = o.alternate),
          u !== null && (u.return = null),
          (o.return = null));
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null;) (Bp(t, e), (t = t.sibling));
  }
  var pn = null;
  function Bp(e, t) {
    var a = e.alternate,
      i = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        (zt(t, e),
          Bt(e),
          i & 4 && (wa(3, e, e.return), Fi(3, e), wa(5, e, e.return)));
        break;
      case 1:
        (zt(t, e),
          Bt(e),
          i & 512 && (lt || a === null || An(a, a.return)),
          i & 64 &&
            Xn &&
            ((e = e.updateQueue),
            e !== null &&
              ((i = e.callbacks),
              i !== null &&
                ((a = e.shared.hiddenCallbacks),
                (e.shared.hiddenCallbacks = a === null ? i : a.concat(i))))));
        break;
      case 26:
        var o = pn;
        if (
          (zt(t, e),
          Bt(e),
          i & 512 && (lt || a === null || An(a, a.return)),
          i & 4)
        ) {
          var u = a !== null ? a.memoizedState : null;
          if (((i = e.memoizedState), a === null))
            if (i === null)
              if (e.stateNode === null) {
                e: {
                  ((i = e.type),
                    (a = e.memoizedProps),
                    (o = o.ownerDocument || o));
                  t: switch (i) {
                    case "title":
                      ((u = o.getElementsByTagName("title")[0]),
                        (!u ||
                          u[_i] ||
                          u[mt] ||
                          u.namespaceURI === "http://www.w3.org/2000/svg" ||
                          u.hasAttribute("itemprop")) &&
                          ((u = o.createElement(i)),
                          o.head.insertBefore(
                            u,
                            o.querySelector("head > title"),
                          )),
                        xt(u, i, a),
                        (u[mt] = e),
                        ht(u),
                        (i = u));
                      break e;
                    case "link":
                      var g = Bg("link", "href", o).get(i + (a.href || ""));
                      if (g) {
                        for (var b = 0; b < g.length; b++)
                          if (
                            ((u = g[b]),
                            u.getAttribute("href") ===
                              (a.href == null || a.href === ""
                                ? null
                                : a.href) &&
                              u.getAttribute("rel") ===
                                (a.rel == null ? null : a.rel) &&
                              u.getAttribute("title") ===
                                (a.title == null ? null : a.title) &&
                              u.getAttribute("crossorigin") ===
                                (a.crossOrigin == null ? null : a.crossOrigin))
                          ) {
                            g.splice(b, 1);
                            break t;
                          }
                      }
                      ((u = o.createElement(i)),
                        xt(u, i, a),
                        o.head.appendChild(u));
                      break;
                    case "meta":
                      if (
                        (g = Bg("meta", "content", o).get(
                          i + (a.content || ""),
                        ))
                      ) {
                        for (b = 0; b < g.length; b++)
                          if (
                            ((u = g[b]),
                            u.getAttribute("content") ===
                              (a.content == null ? null : "" + a.content) &&
                              u.getAttribute("name") ===
                                (a.name == null ? null : a.name) &&
                              u.getAttribute("property") ===
                                (a.property == null ? null : a.property) &&
                              u.getAttribute("http-equiv") ===
                                (a.httpEquiv == null ? null : a.httpEquiv) &&
                              u.getAttribute("charset") ===
                                (a.charSet == null ? null : a.charSet))
                          ) {
                            g.splice(b, 1);
                            break t;
                          }
                      }
                      ((u = o.createElement(i)),
                        xt(u, i, a),
                        o.head.appendChild(u));
                      break;
                    default:
                      throw Error(l(468, i));
                  }
                  ((u[mt] = e), ht(u), (i = u));
                }
                e.stateNode = i;
              } else Ug(o, e.type, e.stateNode);
            else e.stateNode = zg(o, i, e.memoizedProps);
          else
            u !== i
              ? (u === null
                  ? a.stateNode !== null &&
                    ((a = a.stateNode), a.parentNode.removeChild(a))
                  : u.count--,
                i === null
                  ? Ug(o, e.type, e.stateNode)
                  : zg(o, i, e.memoizedProps))
              : i === null &&
                e.stateNode !== null &&
                su(e, e.memoizedProps, a.memoizedProps);
        }
        break;
      case 27:
        (zt(t, e),
          Bt(e),
          i & 512 && (lt || a === null || An(a, a.return)),
          a !== null && i & 4 && su(e, e.memoizedProps, a.memoizedProps));
        break;
      case 5:
        if (
          (zt(t, e),
          Bt(e),
          i & 512 && (lt || a === null || An(a, a.return)),
          e.flags & 32)
        ) {
          o = e.stateNode;
          try {
            Rr(o, "");
          } catch (pe) {
            Ue(e, e.return, pe);
          }
        }
        (i & 4 &&
          e.stateNode != null &&
          ((o = e.memoizedProps), su(e, o, a !== null ? a.memoizedProps : o)),
          i & 1024 && (cu = !0));
        break;
      case 6:
        if ((zt(t, e), Bt(e), i & 4)) {
          if (e.stateNode === null) throw Error(l(162));
          ((i = e.memoizedProps), (a = e.stateNode));
          try {
            a.nodeValue = i;
          } catch (pe) {
            Ue(e, e.return, pe);
          }
        }
        break;
      case 3:
        if (
          ((Ul = null),
          (o = pn),
          (pn = zl(t.containerInfo)),
          zt(t, e),
          (pn = o),
          Bt(e),
          i & 4 && a !== null && a.memoizedState.isDehydrated)
        )
          try {
            ci(t.containerInfo);
          } catch (pe) {
            Ue(e, e.return, pe);
          }
        cu && ((cu = !1), Up(e));
        break;
      case 4:
        ((i = pn),
          (pn = zl(e.stateNode.containerInfo)),
          zt(t, e),
          Bt(e),
          (pn = i));
        break;
      case 12:
        (zt(t, e), Bt(e));
        break;
      case 31:
        (zt(t, e),
          Bt(e),
          i & 4 &&
            ((i = e.updateQueue),
            i !== null && ((e.updateQueue = null), Sl(e, i))));
        break;
      case 13:
        (zt(t, e),
          Bt(e),
          e.child.flags & 8192 &&
            (e.memoizedState !== null) !=
              (a !== null && a.memoizedState !== null) &&
            (_l = gt()),
          i & 4 &&
            ((i = e.updateQueue),
            i !== null && ((e.updateQueue = null), Sl(e, i))));
        break;
      case 22:
        o = e.memoizedState !== null;
        var A = a !== null && a.memoizedState !== null,
          M = Xn,
          V = lt;
        if (
          ((Xn = M || o),
          (lt = V || A),
          zt(t, e),
          (lt = V),
          (Xn = M),
          Bt(e),
          i & 8192)
        )
          e: for (
            t = e.stateNode,
              t._visibility = o ? t._visibility & -2 : t._visibility | 1,
              o && (a === null || A || Xn || lt || cr(e)),
              a = null,
              t = e;
            ;
          ) {
            if (t.tag === 5 || t.tag === 26) {
              if (a === null) {
                A = a = t;
                try {
                  if (((u = A.stateNode), o))
                    ((g = u.style),
                      typeof g.setProperty == "function"
                        ? g.setProperty("display", "none", "important")
                        : (g.display = "none"));
                  else {
                    b = A.stateNode;
                    var I = A.memoizedProps.style,
                      z =
                        I != null && I.hasOwnProperty("display")
                          ? I.display
                          : null;
                    b.style.display =
                      z == null || typeof z == "boolean" ? "" : ("" + z).trim();
                  }
                } catch (pe) {
                  Ue(A, A.return, pe);
                }
              }
            } else if (t.tag === 6) {
              if (a === null) {
                A = t;
                try {
                  A.stateNode.nodeValue = o ? "" : A.memoizedProps;
                } catch (pe) {
                  Ue(A, A.return, pe);
                }
              }
            } else if (t.tag === 18) {
              if (a === null) {
                A = t;
                try {
                  var L = A.stateNode;
                  o ? Eg(L, !0) : Eg(A.stateNode, !1);
                } catch (pe) {
                  Ue(A, A.return, pe);
                }
              }
            } else if (
              ((t.tag !== 22 && t.tag !== 23) ||
                t.memoizedState === null ||
                t === e) &&
              t.child !== null
            ) {
              ((t.child.return = t), (t = t.child));
              continue;
            }
            if (t === e) break e;
            for (; t.sibling === null;) {
              if (t.return === null || t.return === e) break e;
              (a === t && (a = null), (t = t.return));
            }
            (a === t && (a = null),
              (t.sibling.return = t.return),
              (t = t.sibling));
          }
        i & 4 &&
          ((i = e.updateQueue),
          i !== null &&
            ((a = i.retryQueue),
            a !== null && ((i.retryQueue = null), Sl(e, a))));
        break;
      case 19:
        (zt(t, e),
          Bt(e),
          i & 4 &&
            ((i = e.updateQueue),
            i !== null && ((e.updateQueue = null), Sl(e, i))));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        (zt(t, e), Bt(e));
    }
  }
  function Bt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var a, i = e.return; i !== null;) {
          if (Hp(i)) {
            a = i;
            break;
          }
          i = i.return;
        }
        if (a == null) throw Error(l(160));
        switch (a.tag) {
          case 27:
            var o = a.stateNode,
              u = lu(e);
            wl(e, u, o);
            break;
          case 5:
            var g = a.stateNode;
            a.flags & 32 && (Rr(g, ""), (a.flags &= -33));
            var b = lu(e);
            wl(e, b, g);
            break;
          case 3:
          case 4:
            var A = a.stateNode.containerInfo,
              M = lu(e);
            ou(e, M, A);
            break;
          default:
            throw Error(l(161));
        }
      } catch (V) {
        Ue(e, e.return, V);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Up(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null;) {
        var t = e;
        (Up(t),
          t.tag === 5 && t.flags & 1024 && t.stateNode.reset(),
          (e = e.sibling));
      }
  }
  function In(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null;) (Rp(e, t.alternate, t), (t = t.sibling));
  }
  function cr(e) {
    for (e = e.child; e !== null;) {
      var t = e;
      switch (t.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          (wa(4, t, t.return), cr(t));
          break;
        case 1:
          An(t, t.return);
          var a = t.stateNode;
          (typeof a.componentWillUnmount == "function" && Ep(t, t.return, a),
            cr(t));
          break;
        case 27:
          ss(t.stateNode);
        case 26:
        case 5:
          (An(t, t.return), cr(t));
          break;
        case 22:
          t.memoizedState === null && cr(t);
          break;
        case 30:
          cr(t);
          break;
        default:
          cr(t);
      }
      e = e.sibling;
    }
  }
  function Fn(e, t, a) {
    for (a = a && (t.subtreeFlags & 8772) !== 0, t = t.child; t !== null;) {
      var i = t.alternate,
        o = e,
        u = t,
        g = u.flags;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          (Fn(o, u, a), Fi(4, u));
          break;
        case 1:
          if (
            (Fn(o, u, a),
            (i = u),
            (o = i.stateNode),
            typeof o.componentDidMount == "function")
          )
            try {
              o.componentDidMount();
            } catch (M) {
              Ue(i, i.return, M);
            }
          if (((i = u), (o = i.updateQueue), o !== null)) {
            var b = i.stateNode;
            try {
              var A = o.shared.hiddenCallbacks;
              if (A !== null)
                for (o.shared.hiddenCallbacks = null, o = 0; o < A.length; o++)
                  gh(A[o], b);
            } catch (M) {
              Ue(i, i.return, M);
            }
          }
          (a && g & 64 && Cp(u), Ji(u, u.return));
          break;
        case 27:
          jp(u);
        case 26:
        case 5:
          (Fn(o, u, a), a && i === null && g & 4 && Tp(u), Ji(u, u.return));
          break;
        case 12:
          Fn(o, u, a);
          break;
        case 31:
          (Fn(o, u, a), a && g & 4 && Np(o, u));
          break;
        case 13:
          (Fn(o, u, a), a && g & 4 && zp(o, u));
          break;
        case 22:
          (u.memoizedState === null && Fn(o, u, a), Ji(u, u.return));
          break;
        case 30:
          break;
        default:
          Fn(o, u, a);
      }
      t = t.sibling;
    }
  }
  function uu(e, t) {
    var a = null;
    (e !== null &&
      e.memoizedState !== null &&
      e.memoizedState.cachePool !== null &&
      (a = e.memoizedState.cachePool.pool),
      (e = null),
      t.memoizedState !== null &&
        t.memoizedState.cachePool !== null &&
        (e = t.memoizedState.cachePool.pool),
      e !== a && (e != null && e.refCount++, a != null && Bi(a)));
  }
  function fu(e, t) {
    ((e = null),
      t.alternate !== null && (e = t.alternate.memoizedState.cache),
      (t = t.memoizedState.cache),
      t !== e && (t.refCount++, e != null && Bi(e)));
  }
  function gn(e, t, a, i) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null;) (qp(e, t, a, i), (t = t.sibling));
  }
  function qp(e, t, a, i) {
    var o = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        (gn(e, t, a, i), o & 2048 && Fi(9, t));
        break;
      case 1:
        gn(e, t, a, i);
        break;
      case 3:
        (gn(e, t, a, i),
          o & 2048 &&
            ((e = null),
            t.alternate !== null && (e = t.alternate.memoizedState.cache),
            (t = t.memoizedState.cache),
            t !== e && (t.refCount++, e != null && Bi(e))));
        break;
      case 12:
        if (o & 2048) {
          (gn(e, t, a, i), (e = t.stateNode));
          try {
            var u = t.memoizedProps,
              g = u.id,
              b = u.onPostCommit;
            typeof b == "function" &&
              b(
                g,
                t.alternate === null ? "mount" : "update",
                e.passiveEffectDuration,
                -0,
              );
          } catch (A) {
            Ue(t, t.return, A);
          }
        } else gn(e, t, a, i);
        break;
      case 31:
        gn(e, t, a, i);
        break;
      case 13:
        gn(e, t, a, i);
        break;
      case 23:
        break;
      case 22:
        ((u = t.stateNode),
          (g = t.alternate),
          t.memoizedState !== null
            ? u._visibility & 2
              ? gn(e, t, a, i)
              : Wi(e, t)
            : u._visibility & 2
              ? gn(e, t, a, i)
              : ((u._visibility |= 2),
                Wr(e, t, a, i, (t.subtreeFlags & 10256) !== 0 || !1)),
          o & 2048 && uu(g, t));
        break;
      case 24:
        (gn(e, t, a, i), o & 2048 && fu(t.alternate, t));
        break;
      default:
        gn(e, t, a, i);
    }
  }
  function Wr(e, t, a, i, o) {
    for (
      o = o && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child;
      t !== null;
    ) {
      var u = e,
        g = t,
        b = a,
        A = i,
        M = g.flags;
      switch (g.tag) {
        case 0:
        case 11:
        case 15:
          (Wr(u, g, b, A, o), Fi(8, g));
          break;
        case 23:
          break;
        case 22:
          var V = g.stateNode;
          (g.memoizedState !== null
            ? V._visibility & 2
              ? Wr(u, g, b, A, o)
              : Wi(u, g)
            : ((V._visibility |= 2), Wr(u, g, b, A, o)),
            o && M & 2048 && uu(g.alternate, g));
          break;
        case 24:
          (Wr(u, g, b, A, o), o && M & 2048 && fu(g.alternate, g));
          break;
        default:
          Wr(u, g, b, A, o);
      }
      t = t.sibling;
    }
  }
  function Wi(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null;) {
        var a = e,
          i = t,
          o = i.flags;
        switch (i.tag) {
          case 22:
            (Wi(a, i), o & 2048 && uu(i.alternate, i));
            break;
          case 24:
            (Wi(a, i), o & 2048 && fu(i.alternate, i));
            break;
          default:
            Wi(a, i);
        }
        t = t.sibling;
      }
  }
  var $i = 8192;
  function $r(e, t, a) {
    if (e.subtreeFlags & $i)
      for (e = e.child; e !== null;) (Pp(e, t, a), (e = e.sibling));
  }
  function Pp(e, t, a) {
    switch (e.tag) {
      case 26:
        ($r(e, t, a),
          e.flags & $i &&
            e.memoizedState !== null &&
            b1(a, pn, e.memoizedState, e.memoizedProps));
        break;
      case 5:
        $r(e, t, a);
        break;
      case 3:
      case 4:
        var i = pn;
        ((pn = zl(e.stateNode.containerInfo)), $r(e, t, a), (pn = i));
        break;
      case 22:
        e.memoizedState === null &&
          ((i = e.alternate),
          i !== null && i.memoizedState !== null
            ? ((i = $i), ($i = 16777216), $r(e, t, a), ($i = i))
            : $r(e, t, a));
        break;
      default:
        $r(e, t, a);
    }
  }
  function Lp(e) {
    var t = e.alternate;
    if (t !== null && ((e = t.child), e !== null)) {
      t.child = null;
      do ((t = e.sibling), (e.sibling = null), (e = t));
      while (e !== null);
    }
  }
  function es(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var i = t[a];
          ((pt = i), Gp(i, e));
        }
      Lp(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null;) (Qp(e), (e = e.sibling));
  }
  function Qp(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        (es(e), e.flags & 2048 && wa(9, e, e.return));
        break;
      case 3:
        es(e);
        break;
      case 12:
        es(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null &&
        t._visibility & 2 &&
        (e.return === null || e.return.tag !== 13)
          ? ((t._visibility &= -3), Al(e))
          : es(e);
        break;
      default:
        es(e);
    }
  }
  function Al(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var a = 0; a < t.length; a++) {
          var i = t[a];
          ((pt = i), Gp(i, e));
        }
      Lp(e);
    }
    for (e = e.child; e !== null;) {
      switch (((t = e), t.tag)) {
        case 0:
        case 11:
        case 15:
          (wa(8, t, t.return), Al(t));
          break;
        case 22:
          ((a = t.stateNode),
            a._visibility & 2 && ((a._visibility &= -3), Al(t)));
          break;
        default:
          Al(t);
      }
      e = e.sibling;
    }
  }
  function Gp(e, t) {
    for (; pt !== null;) {
      var a = pt;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          wa(8, a, t);
          break;
        case 23:
        case 22:
          if (a.memoizedState !== null && a.memoizedState.cachePool !== null) {
            var i = a.memoizedState.cachePool.pool;
            i != null && i.refCount++;
          }
          break;
        case 24:
          Bi(a.memoizedState.cache);
      }
      if (((i = a.child), i !== null)) ((i.return = a), (pt = i));
      else
        e: for (a = e; pt !== null;) {
          i = pt;
          var o = i.sibling,
            u = i.return;
          if ((Dp(i), i === a)) {
            pt = null;
            break e;
          }
          if (o !== null) {
            ((o.return = u), (pt = o));
            break e;
          }
          pt = u;
        }
    }
  }
  var Mb = {
      getCacheForType: function (e) {
        var t = vt(rt),
          a = t.data.get(e);
        return (a === void 0 && ((a = e()), t.data.set(e, a)), a);
      },
      cacheSignal: function () {
        return vt(rt).controller.signal;
      },
    },
    Nb = typeof WeakMap == "function" ? WeakMap : Map,
    ze = 0,
    Ge = null,
    Te = null,
    je = 0,
    Be = 0,
    Kt = null,
    Sa = !1,
    ei = !1,
    du = !1,
    Jn = 0,
    Je = 0,
    Aa = 0,
    ur = 0,
    hu = 0,
    Vt = 0,
    ti = 0,
    ts = null,
    Ut = null,
    pu = !1,
    _l = 0,
    Yp = 0,
    Ol = 1 / 0,
    Cl = null,
    _a = null,
    ct = 0,
    Oa = null,
    ni = null,
    Wn = 0,
    gu = 0,
    mu = null,
    Kp = null,
    ns = 0,
    yu = null;
  function Xt() {
    return (ze & 2) !== 0 && je !== 0 ? je & -je : C.T !== null ? Au() : Bo();
  }
  function Vp() {
    if (Vt === 0)
      if ((je & 536870912) === 0 || Re) {
        var e = _r;
        ((_r <<= 1), (_r & 3932160) === 0 && (_r = 262144), (Vt = e));
      } else Vt = 536870912;
    return ((e = Gt.current), e !== null && (e.flags |= 32), Vt);
  }
  function qt(e, t, a) {
    (((e === Ge && (Be === 2 || Be === 9)) || e.cancelPendingCommit !== null) &&
      (ai(e, 0), Ca(e, je, Vt, !1)),
      Ze(e, a),
      ((ze & 2) === 0 || e !== Ge) &&
        (e === Ge &&
          ((ze & 2) === 0 && (ur |= a), Je === 4 && Ca(e, je, Vt, !1)),
        _n(e)));
  }
  function Xp(e, t, a) {
    if ((ze & 6) !== 0) throw Error(l(327));
    var i = (!a && (t & 127) === 0 && (t & e.expiredLanes) === 0) || Ve(e, t),
      o = i ? Ub(e, t) : bu(e, t, !0),
      u = i;
    do {
      if (o === 0) {
        ei && !i && Ca(e, t, 0, !1);
        break;
      } else {
        if (((a = e.current.alternate), u && !zb(a))) {
          ((o = bu(e, t, !1)), (u = !1));
          continue;
        }
        if (o === 2) {
          if (((u = t), e.errorRecoveryDisabledLanes & u)) var g = 0;
          else
            ((g = e.pendingLanes & -536870913),
              (g = g !== 0 ? g : g & 536870912 ? 536870912 : 0));
          if (g !== 0) {
            t = g;
            e: {
              var b = e;
              o = ts;
              var A = b.current.memoizedState.isDehydrated;
              if ((A && (ai(b, g).flags |= 256), (g = bu(b, g, !1)), g !== 2)) {
                if (du && !A) {
                  ((b.errorRecoveryDisabledLanes |= u), (ur |= u), (o = 4));
                  break e;
                }
                ((u = Ut),
                  (Ut = o),
                  u !== null &&
                    (Ut === null ? (Ut = u) : Ut.push.apply(Ut, u)));
              }
              o = g;
            }
            if (((u = !1), o !== 2)) continue;
          }
        }
        if (o === 1) {
          (ai(e, 0), Ca(e, t, 0, !0));
          break;
        }
        e: {
          switch (((i = e), (u = o), u)) {
            case 0:
            case 1:
              throw Error(l(345));
            case 4:
              if ((t & 4194048) !== t) break;
            case 6:
              Ca(i, t, Vt, !Sa);
              break e;
            case 2:
              Ut = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(l(329));
          }
          if ((t & 62914560) === t && ((o = _l + 300 - gt()), 10 < o)) {
            if ((Ca(i, t, Vt, !Sa), Se(i, 0, !0) !== 0)) break e;
            ((Wn = t),
              (i.timeoutHandle = _g(
                Zp.bind(
                  null,
                  i,
                  a,
                  Ut,
                  Cl,
                  pu,
                  t,
                  Vt,
                  ur,
                  ti,
                  Sa,
                  u,
                  "Throttled",
                  -0,
                  0,
                ),
                o,
              )));
            break e;
          }
          Zp(i, a, Ut, Cl, pu, t, Vt, ur, ti, Sa, u, null, -0, 0);
        }
      }
      break;
    } while (!0);
    _n(e);
  }
  function Zp(e, t, a, i, o, u, g, b, A, M, V, I, z, L) {
    if (
      ((e.timeoutHandle = -1),
      (I = t.subtreeFlags),
      I & 8192 || (I & 16785408) === 16785408)
    ) {
      ((I = {
        stylesheets: null,
        count: 0,
        imgCount: 0,
        imgBytes: 0,
        suspenseyImages: [],
        waitingForImages: !0,
        waitingForViewTransition: !1,
        unsuspend: Bn,
      }),
        Pp(t, u, I));
      var pe =
        (u & 62914560) === u ? _l - gt() : (u & 4194048) === u ? Yp - gt() : 0;
      if (((pe = x1(I, pe)), pe !== null)) {
        ((Wn = u),
          (e.cancelPendingCommit = pe(
            ng.bind(null, e, t, u, a, i, o, g, b, A, V, I, null, z, L),
          )),
          Ca(e, u, g, !M));
        return;
      }
    }
    ng(e, t, u, a, i, o, g, b, A);
  }
  function zb(e) {
    for (var t = e; ;) {
      var a = t.tag;
      if (
        (a === 0 || a === 11 || a === 15) &&
        t.flags & 16384 &&
        ((a = t.updateQueue), a !== null && ((a = a.stores), a !== null))
      )
        for (var i = 0; i < a.length; i++) {
          var o = a[i],
            u = o.getSnapshot;
          o = o.value;
          try {
            if (!Lt(u(), o)) return !1;
          } catch {
            return !1;
          }
        }
      if (((a = t.child), t.subtreeFlags & 16384 && a !== null))
        ((a.return = t), (t = a));
      else {
        if (t === e) break;
        for (; t.sibling === null;) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        ((t.sibling.return = t.return), (t = t.sibling));
      }
    }
    return !0;
  }
  function Ca(e, t, a, i) {
    ((t &= ~hu),
      (t &= ~ur),
      (e.suspendedLanes |= t),
      (e.pingedLanes &= ~t),
      i && (e.warmLanes |= t),
      (i = e.expirationTimes));
    for (var o = t; 0 < o;) {
      var u = 31 - wt(o),
        g = 1 << u;
      ((i[u] = -1), (o &= ~g));
    }
    a !== 0 && Xa(e, a, t);
  }
  function El() {
    return (ze & 6) === 0 ? (as(0), !1) : !0;
  }
  function vu() {
    if (Te !== null) {
      if (Be === 0) var e = Te.return;
      else ((e = Te), (Ln = tr = null), Mc(e), (Xr = null), (qi = 0), (e = Te));
      for (; e !== null;) (Op(e.alternate, e), (e = e.return));
      Te = null;
    }
  }
  function ai(e, t) {
    var a = e.timeoutHandle;
    (a !== -1 && ((e.timeoutHandle = -1), n1(a)),
      (a = e.cancelPendingCommit),
      a !== null && ((e.cancelPendingCommit = null), a()),
      (Wn = 0),
      vu(),
      (Ge = e),
      (Te = a = qn(e.current, null)),
      (je = t),
      (Be = 0),
      (Kt = null),
      (Sa = !1),
      (ei = Ve(e, t)),
      (du = !1),
      (ti = Vt = hu = ur = Aa = Je = 0),
      (Ut = ts = null),
      (pu = !1),
      (t & 8) !== 0 && (t |= t & 32));
    var i = e.entangledLanes;
    if (i !== 0)
      for (e = e.entanglements, i &= t; 0 < i;) {
        var o = 31 - wt(i),
          u = 1 << o;
        ((t |= e[o]), (i &= ~u));
      }
    return ((Jn = t), Zs(), a);
  }
  function Ip(e, t) {
    ((_e = null),
      (C.H = Xi),
      t === Vr || t === nl
        ? ((t = fh()), (Be = 3))
        : t === Sc
          ? ((t = fh()), (Be = 4))
          : (Be =
              t === Fc
                ? 8
                : t !== null &&
                    typeof t == "object" &&
                    typeof t.then == "function"
                  ? 6
                  : 1),
      (Kt = t),
      Te === null && ((Je = 1), ml(e, tn(t, e.current))));
  }
  function Fp() {
    var e = Gt.current;
    return e === null
      ? !0
      : (je & 4194048) === je
        ? sn === null
        : (je & 62914560) === je || (je & 536870912) !== 0
          ? e === sn
          : !1;
  }
  function Jp() {
    var e = C.H;
    return ((C.H = Xi), e === null ? Xi : e);
  }
  function Wp() {
    var e = C.A;
    return ((C.A = Mb), e);
  }
  function Tl() {
    ((Je = 4),
      Sa || ((je & 4194048) !== je && Gt.current !== null) || (ei = !0),
      ((Aa & 134217727) === 0 && (ur & 134217727) === 0) ||
        Ge === null ||
        Ca(Ge, je, Vt, !1));
  }
  function bu(e, t, a) {
    var i = ze;
    ze |= 2;
    var o = Jp(),
      u = Wp();
    ((Ge !== e || je !== t) && ((Cl = null), ai(e, t)), (t = !1));
    var g = Je;
    e: do
      try {
        if (Be !== 0 && Te !== null) {
          var b = Te,
            A = Kt;
          switch (Be) {
            case 8:
              (vu(), (g = 6));
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              Gt.current === null && (t = !0);
              var M = Be;
              if (((Be = 0), (Kt = null), ri(e, b, A, M), a && ei)) {
                g = 0;
                break e;
              }
              break;
            default:
              ((M = Be), (Be = 0), (Kt = null), ri(e, b, A, M));
          }
        }
        (Bb(), (g = Je));
        break;
      } catch (V) {
        Ip(e, V);
      }
    while (!0);
    return (
      t && e.shellSuspendCounter++,
      (Ln = tr = null),
      (ze = i),
      (C.H = o),
      (C.A = u),
      Te === null && ((Ge = null), (je = 0), Zs()),
      g
    );
  }
  function Bb() {
    for (; Te !== null;) $p(Te);
  }
  function Ub(e, t) {
    var a = ze;
    ze |= 2;
    var i = Jp(),
      o = Wp();
    Ge !== e || je !== t
      ? ((Cl = null), (Ol = gt() + 500), ai(e, t))
      : (ei = Ve(e, t));
    e: do
      try {
        if (Be !== 0 && Te !== null) {
          t = Te;
          var u = Kt;
          t: switch (Be) {
            case 1:
              ((Be = 0), (Kt = null), ri(e, t, u, 1));
              break;
            case 2:
            case 9:
              if (ch(u)) {
                ((Be = 0), (Kt = null), eg(t));
                break;
              }
              ((t = function () {
                ((Be !== 2 && Be !== 9) || Ge !== e || (Be = 7), _n(e));
              }),
                u.then(t, t));
              break e;
            case 3:
              Be = 7;
              break e;
            case 4:
              Be = 5;
              break e;
            case 7:
              ch(u)
                ? ((Be = 0), (Kt = null), eg(t))
                : ((Be = 0), (Kt = null), ri(e, t, u, 7));
              break;
            case 5:
              var g = null;
              switch (Te.tag) {
                case 26:
                  g = Te.memoizedState;
                case 5:
                case 27:
                  var b = Te;
                  if (g ? qg(g) : b.stateNode.complete) {
                    ((Be = 0), (Kt = null));
                    var A = b.sibling;
                    if (A !== null) Te = A;
                    else {
                      var M = b.return;
                      M !== null ? ((Te = M), Hl(M)) : (Te = null);
                    }
                    break t;
                  }
              }
              ((Be = 0), (Kt = null), ri(e, t, u, 5));
              break;
            case 6:
              ((Be = 0), (Kt = null), ri(e, t, u, 6));
              break;
            case 8:
              (vu(), (Je = 6));
              break e;
            default:
              throw Error(l(462));
          }
        }
        qb();
        break;
      } catch (V) {
        Ip(e, V);
      }
    while (!0);
    return (
      (Ln = tr = null),
      (C.H = i),
      (C.A = o),
      (ze = a),
      Te !== null ? 0 : ((Ge = null), (je = 0), Zs(), Je)
    );
  }
  function qb() {
    for (; Te !== null && !ft();) $p(Te);
  }
  function $p(e) {
    var t = Ap(e.alternate, e, Jn);
    ((e.memoizedProps = e.pendingProps), t === null ? Hl(e) : (Te = t));
  }
  function eg(e) {
    var t = e,
      a = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = yp(a, t, t.pendingProps, t.type, void 0, je);
        break;
      case 11:
        t = yp(a, t, t.pendingProps, t.type.render, t.ref, je);
        break;
      case 5:
        Mc(t);
      default:
        (Op(a, t), (t = Te = Wd(t, Jn)), (t = Ap(a, t, Jn)));
    }
    ((e.memoizedProps = e.pendingProps), t === null ? Hl(e) : (Te = t));
  }
  function ri(e, t, a, i) {
    ((Ln = tr = null), Mc(t), (Xr = null), (qi = 0));
    var o = t.return;
    try {
      if (Eb(e, o, t, a, je)) {
        ((Je = 1), ml(e, tn(a, e.current)), (Te = null));
        return;
      }
    } catch (u) {
      if (o !== null) throw ((Te = o), u);
      ((Je = 1), ml(e, tn(a, e.current)), (Te = null));
      return;
    }
    t.flags & 32768
      ? (Re || i === 1
          ? (e = !0)
          : ei || (je & 536870912) !== 0
            ? (e = !1)
            : ((Sa = e = !0),
              (i === 2 || i === 9 || i === 3 || i === 6) &&
                ((i = Gt.current),
                i !== null && i.tag === 13 && (i.flags |= 16384))),
        tg(t, e))
      : Hl(t);
  }
  function Hl(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        tg(t, Sa);
        return;
      }
      e = t.return;
      var a = jb(t.alternate, t, Jn);
      if (a !== null) {
        Te = a;
        return;
      }
      if (((t = t.sibling), t !== null)) {
        Te = t;
        return;
      }
      Te = t = e;
    } while (t !== null);
    Je === 0 && (Je = 5);
  }
  function tg(e, t) {
    do {
      var a = kb(e.alternate, e);
      if (a !== null) {
        ((a.flags &= 32767), (Te = a));
        return;
      }
      if (
        ((a = e.return),
        a !== null &&
          ((a.flags |= 32768), (a.subtreeFlags = 0), (a.deletions = null)),
        !t && ((e = e.sibling), e !== null))
      ) {
        Te = e;
        return;
      }
      Te = e = a;
    } while (e !== null);
    ((Je = 6), (Te = null));
  }
  function ng(e, t, a, i, o, u, g, b, A) {
    e.cancelPendingCommit = null;
    do jl();
    while (ct !== 0);
    if ((ze & 6) !== 0) throw Error(l(327));
    if (t !== null) {
      if (t === e.current) throw Error(l(177));
      if (
        ((u = t.lanes | t.childLanes),
        (u |= lc),
        jt(e, a, u, g, b, A),
        e === Ge && ((Te = Ge = null), (je = 0)),
        (ni = t),
        (Oa = e),
        (Wn = a),
        (gu = u),
        (mu = o),
        (Kp = i),
        (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0
          ? ((e.callbackNode = null),
            (e.callbackPriority = 0),
            Gb(Ya, function () {
              return (lg(), null);
            }))
          : ((e.callbackNode = null), (e.callbackPriority = 0)),
        (i = (t.flags & 13878) !== 0),
        (t.subtreeFlags & 13878) !== 0 || i)
      ) {
        ((i = C.T), (C.T = null), (o = U.p), (U.p = 2), (g = ze), (ze |= 4));
        try {
          Rb(e, t, a);
        } finally {
          ((ze = g), (U.p = o), (C.T = i));
        }
      }
      ((ct = 1), ag(), rg(), ig());
    }
  }
  function ag() {
    if (ct === 1) {
      ct = 0;
      var e = Oa,
        t = ni,
        a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        ((a = C.T), (C.T = null));
        var i = U.p;
        U.p = 2;
        var o = ze;
        ze |= 4;
        try {
          Bp(t, e);
          var u = ku,
            g = Gd(e.containerInfo),
            b = u.focusedElem,
            A = u.selectionRange;
          if (
            g !== b &&
            b &&
            b.ownerDocument &&
            Qd(b.ownerDocument.documentElement, b)
          ) {
            if (A !== null && nc(b)) {
              var M = A.start,
                V = A.end;
              if ((V === void 0 && (V = M), "selectionStart" in b))
                ((b.selectionStart = M),
                  (b.selectionEnd = Math.min(V, b.value.length)));
              else {
                var I = b.ownerDocument || document,
                  z = (I && I.defaultView) || window;
                if (z.getSelection) {
                  var L = z.getSelection(),
                    pe = b.textContent.length,
                    xe = Math.min(A.start, pe),
                    Qe = A.end === void 0 ? xe : Math.min(A.end, pe);
                  !L.extend && xe > Qe && ((g = Qe), (Qe = xe), (xe = g));
                  var k = Ld(b, xe),
                    T = Ld(b, Qe);
                  if (
                    k &&
                    T &&
                    (L.rangeCount !== 1 ||
                      L.anchorNode !== k.node ||
                      L.anchorOffset !== k.offset ||
                      L.focusNode !== T.node ||
                      L.focusOffset !== T.offset)
                  ) {
                    var D = I.createRange();
                    (D.setStart(k.node, k.offset),
                      L.removeAllRanges(),
                      xe > Qe
                        ? (L.addRange(D), L.extend(T.node, T.offset))
                        : (D.setEnd(T.node, T.offset), L.addRange(D)));
                  }
                }
              }
            }
            for (I = [], L = b; (L = L.parentNode);)
              L.nodeType === 1 &&
                I.push({ element: L, left: L.scrollLeft, top: L.scrollTop });
            for (
              typeof b.focus == "function" && b.focus(), b = 0;
              b < I.length;
              b++
            ) {
              var Z = I[b];
              ((Z.element.scrollLeft = Z.left), (Z.element.scrollTop = Z.top));
            }
          }
          ((Ql = !!ju), (ku = ju = null));
        } finally {
          ((ze = o), (U.p = i), (C.T = a));
        }
      }
      ((e.current = t), (ct = 2));
    }
  }
  function rg() {
    if (ct === 2) {
      ct = 0;
      var e = Oa,
        t = ni,
        a = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || a) {
        ((a = C.T), (C.T = null));
        var i = U.p;
        U.p = 2;
        var o = ze;
        ze |= 4;
        try {
          Rp(e, t.alternate, t);
        } finally {
          ((ze = o), (U.p = i), (C.T = a));
        }
      }
      ct = 3;
    }
  }
  function ig() {
    if (ct === 4 || ct === 3) {
      ((ct = 0), Ht());
      var e = Oa,
        t = ni,
        a = Wn,
        i = Kp;
      (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0
        ? (ct = 5)
        : ((ct = 0), (ni = Oa = null), sg(e, e.pendingLanes));
      var o = e.pendingLanes;
      if (
        (o === 0 && (_a = null),
        dn(a),
        (t = t.stateNode),
        Ot && typeof Ot.onCommitFiberRoot == "function")
      )
        try {
          Ot.onCommitFiberRoot(Ka, t, void 0, (t.current.flags & 128) === 128);
        } catch {}
      if (i !== null) {
        ((t = C.T), (o = U.p), (U.p = 2), (C.T = null));
        try {
          for (var u = e.onRecoverableError, g = 0; g < i.length; g++) {
            var b = i[g];
            u(b.value, { componentStack: b.stack });
          }
        } finally {
          ((C.T = t), (U.p = o));
        }
      }
      ((Wn & 3) !== 0 && jl(),
        _n(e),
        (o = e.pendingLanes),
        (a & 261930) !== 0 && (o & 42) !== 0
          ? e === yu
            ? ns++
            : ((ns = 0), (yu = e))
          : (ns = 0),
        as(0));
    }
  }
  function sg(e, t) {
    (e.pooledCacheLanes &= t) === 0 &&
      ((t = e.pooledCache), t != null && ((e.pooledCache = null), Bi(t)));
  }
  function jl() {
    return (ag(), rg(), ig(), lg());
  }
  function lg() {
    if (ct !== 5) return !1;
    var e = Oa,
      t = gu;
    gu = 0;
    var a = dn(Wn),
      i = C.T,
      o = U.p;
    try {
      ((U.p = 32 > a ? 32 : a), (C.T = null), (a = mu), (mu = null));
      var u = Oa,
        g = Wn;
      if (((ct = 0), (ni = Oa = null), (Wn = 0), (ze & 6) !== 0))
        throw Error(l(331));
      var b = ze;
      if (
        ((ze |= 4),
        Qp(u.current),
        qp(u, u.current, g, a),
        (ze = b),
        as(0, !1),
        Ot && typeof Ot.onPostCommitFiberRoot == "function")
      )
        try {
          Ot.onPostCommitFiberRoot(Ka, u);
        } catch {}
      return !0;
    } finally {
      ((U.p = o), (C.T = i), sg(e, t));
    }
  }
  function og(e, t, a) {
    ((t = tn(a, t)),
      (t = Ic(e.stateNode, t, 2)),
      (e = va(e, t, 2)),
      e !== null && (Ze(e, 2), _n(e)));
  }
  function Ue(e, t, a) {
    if (e.tag === 3) og(e, e, a);
    else
      for (; t !== null;) {
        if (t.tag === 3) {
          og(t, e, a);
          break;
        } else if (t.tag === 1) {
          var i = t.stateNode;
          if (
            typeof t.type.getDerivedStateFromError == "function" ||
            (typeof i.componentDidCatch == "function" &&
              (_a === null || !_a.has(i)))
          ) {
            ((e = tn(a, e)),
              (a = cp(2)),
              (i = va(t, a, 2)),
              i !== null && (up(a, i, t, e), Ze(i, 2), _n(i)));
            break;
          }
        }
        t = t.return;
      }
  }
  function xu(e, t, a) {
    var i = e.pingCache;
    if (i === null) {
      i = e.pingCache = new Nb();
      var o = new Set();
      i.set(t, o);
    } else ((o = i.get(t)), o === void 0 && ((o = new Set()), i.set(t, o)));
    o.has(a) ||
      ((du = !0), o.add(a), (e = Pb.bind(null, e, t, a)), t.then(e, e));
  }
  function Pb(e, t, a) {
    var i = e.pingCache;
    (i !== null && i.delete(t),
      (e.pingedLanes |= e.suspendedLanes & a),
      (e.warmLanes &= ~a),
      Ge === e &&
        (je & a) === a &&
        (Je === 4 || (Je === 3 && (je & 62914560) === je && 300 > gt() - _l)
          ? (ze & 2) === 0 && ai(e, 0)
          : (hu |= a),
        ti === je && (ti = 0)),
      _n(e));
  }
  function cg(e, t) {
    (t === 0 && (t = St()), (e = Wa(e, t)), e !== null && (Ze(e, t), _n(e)));
  }
  function Lb(e) {
    var t = e.memoizedState,
      a = 0;
    (t !== null && (a = t.retryLane), cg(e, a));
  }
  function Qb(e, t) {
    var a = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var i = e.stateNode,
          o = e.memoizedState;
        o !== null && (a = o.retryLane);
        break;
      case 19:
        i = e.stateNode;
        break;
      case 22:
        i = e.stateNode._retryCache;
        break;
      default:
        throw Error(l(314));
    }
    (i !== null && i.delete(t), cg(e, a));
  }
  function Gb(e, t) {
    return qe(e, t);
  }
  var kl = null,
    ii = null,
    wu = !1,
    Rl = !1,
    Su = !1,
    Ea = 0;
  function _n(e) {
    (e !== ii &&
      e.next === null &&
      (ii === null ? (kl = ii = e) : (ii = ii.next = e)),
      (Rl = !0),
      wu || ((wu = !0), Kb()));
  }
  function as(e, t) {
    if (!Su && Rl) {
      Su = !0;
      do
        for (var a = !1, i = kl; i !== null;) {
          if (e !== 0) {
            var o = i.pendingLanes;
            if (o === 0) var u = 0;
            else {
              var g = i.suspendedLanes,
                b = i.pingedLanes;
              ((u = (1 << (31 - wt(42 | e) + 1)) - 1),
                (u &= o & ~(g & ~b)),
                (u = u & 201326741 ? (u & 201326741) | 1 : u ? u | 2 : 0));
            }
            u !== 0 && ((a = !0), hg(i, u));
          } else
            ((u = je),
              (u = Se(
                i,
                i === Ge ? u : 0,
                i.cancelPendingCommit !== null || i.timeoutHandle !== -1,
              )),
              (u & 3) === 0 || Ve(i, u) || ((a = !0), hg(i, u)));
          i = i.next;
        }
      while (a);
      Su = !1;
    }
  }
  function Yb() {
    ug();
  }
  function ug() {
    Rl = wu = !1;
    var e = 0;
    Ea !== 0 && t1() && (e = Ea);
    for (var t = gt(), a = null, i = kl; i !== null;) {
      var o = i.next,
        u = fg(i, t);
      (u === 0
        ? ((i.next = null),
          a === null ? (kl = o) : (a.next = o),
          o === null && (ii = a))
        : ((a = i), (e !== 0 || (u & 3) !== 0) && (Rl = !0)),
        (i = o));
    }
    ((ct !== 0 && ct !== 5) || as(e), Ea !== 0 && (Ea = 0));
  }
  function fg(e, t) {
    for (
      var a = e.suspendedLanes,
        i = e.pingedLanes,
        o = e.expirationTimes,
        u = e.pendingLanes & -62914561;
      0 < u;
    ) {
      var g = 31 - wt(u),
        b = 1 << g,
        A = o[g];
      (A === -1
        ? ((b & a) === 0 || (b & i) !== 0) && (o[g] = dt(b, t))
        : A <= t && (e.expiredLanes |= b),
        (u &= ~b));
    }
    if (
      ((t = Ge),
      (a = je),
      (a = Se(
        e,
        e === t ? a : 0,
        e.cancelPendingCommit !== null || e.timeoutHandle !== -1,
      )),
      (i = e.callbackNode),
      a === 0 ||
        (e === t && (Be === 2 || Be === 9)) ||
        e.cancelPendingCommit !== null)
    )
      return (
        i !== null && i !== null && la(i),
        (e.callbackNode = null),
        (e.callbackPriority = 0)
      );
    if ((a & 3) === 0 || Ve(e, a)) {
      if (((t = a & -a), t === e.callbackPriority)) return t;
      switch ((i !== null && la(i), dn(a))) {
        case 2:
        case 8:
          a = Ns;
          break;
        case 32:
          a = Ya;
          break;
        case 268435456:
          a = Nn;
          break;
        default:
          a = Ya;
      }
      return (
        (i = dg.bind(null, e)),
        (a = qe(a, i)),
        (e.callbackPriority = t),
        (e.callbackNode = a),
        t
      );
    }
    return (
      i !== null && i !== null && la(i),
      (e.callbackPriority = 2),
      (e.callbackNode = null),
      2
    );
  }
  function dg(e, t) {
    if (ct !== 0 && ct !== 5)
      return ((e.callbackNode = null), (e.callbackPriority = 0), null);
    var a = e.callbackNode;
    if (jl() && e.callbackNode !== a) return null;
    var i = je;
    return (
      (i = Se(
        e,
        e === Ge ? i : 0,
        e.cancelPendingCommit !== null || e.timeoutHandle !== -1,
      )),
      i === 0
        ? null
        : (Xp(e, i, t),
          fg(e, gt()),
          e.callbackNode != null && e.callbackNode === a
            ? dg.bind(null, e)
            : null)
    );
  }
  function hg(e, t) {
    if (jl()) return null;
    Xp(e, t, !0);
  }
  function Kb() {
    a1(function () {
      (ze & 6) !== 0 ? qe(Ga, Yb) : ug();
    });
  }
  function Au() {
    if (Ea === 0) {
      var e = Yr;
      (e === 0 && ((e = Ar), (Ar <<= 1), (Ar & 261888) === 0 && (Ar = 256)),
        (Ea = e));
    }
    return Ea;
  }
  function pg(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean"
      ? null
      : typeof e == "function"
        ? e
        : Ps("" + e);
  }
  function gg(e, t) {
    var a = t.ownerDocument.createElement("input");
    return (
      (a.name = t.name),
      (a.value = t.value),
      e.id && a.setAttribute("form", e.id),
      t.parentNode.insertBefore(a, t),
      (e = new FormData(e)),
      a.parentNode.removeChild(a),
      e
    );
  }
  function Vb(e, t, a, i, o) {
    if (t === "submit" && a && a.stateNode === o) {
      var u = pg((o[Dt] || null).action),
        g = i.submitter;
      g &&
        ((t = (t = g[Dt] || null)
          ? pg(t.formAction)
          : g.getAttribute("formAction")),
        t !== null && ((u = t), (g = null)));
      var b = new Ys("action", "action", null, i, o);
      e.push({
        event: b,
        listeners: [
          {
            instance: null,
            listener: function () {
              if (i.defaultPrevented) {
                if (Ea !== 0) {
                  var A = g ? gg(o, g) : new FormData(o);
                  Gc(
                    a,
                    { pending: !0, data: A, method: o.method, action: u },
                    null,
                    A,
                  );
                }
              } else
                typeof u == "function" &&
                  (b.preventDefault(),
                  (A = g ? gg(o, g) : new FormData(o)),
                  Gc(
                    a,
                    { pending: !0, data: A, method: o.method, action: u },
                    u,
                    A,
                  ));
            },
            currentTarget: o,
          },
        ],
      });
    }
  }
  for (var _u = 0; _u < sc.length; _u++) {
    var Ou = sc[_u],
      Xb = Ou.toLowerCase(),
      Zb = Ou[0].toUpperCase() + Ou.slice(1);
    hn(Xb, "on" + Zb);
  }
  (hn(Vd, "onAnimationEnd"),
    hn(Xd, "onAnimationIteration"),
    hn(Zd, "onAnimationStart"),
    hn("dblclick", "onDoubleClick"),
    hn("focusin", "onFocus"),
    hn("focusout", "onBlur"),
    hn(ub, "onTransitionRun"),
    hn(fb, "onTransitionStart"),
    hn(db, "onTransitionCancel"),
    hn(Id, "onTransitionEnd"),
    jr("onMouseEnter", ["mouseout", "mouseover"]),
    jr("onMouseLeave", ["mouseout", "mouseover"]),
    jr("onPointerEnter", ["pointerout", "pointerover"]),
    jr("onPointerLeave", ["pointerout", "pointerover"]),
    Za(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(
        " ",
      ),
    ),
    Za(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " ",
      ),
    ),
    Za("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
    Za(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" "),
    ),
    Za(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" "),
    ),
    Za(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" "),
    ));
  var rs =
      "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
        " ",
      ),
    Ib = new Set(
      "beforetoggle cancel close invalid load scroll scrollend toggle"
        .split(" ")
        .concat(rs),
    );
  function mg(e, t) {
    t = (t & 4) !== 0;
    for (var a = 0; a < e.length; a++) {
      var i = e[a],
        o = i.event;
      i = i.listeners;
      e: {
        var u = void 0;
        if (t)
          for (var g = i.length - 1; 0 <= g; g--) {
            var b = i[g],
              A = b.instance,
              M = b.currentTarget;
            if (((b = b.listener), A !== u && o.isPropagationStopped()))
              break e;
            ((u = b), (o.currentTarget = M));
            try {
              u(o);
            } catch (V) {
              Xs(V);
            }
            ((o.currentTarget = null), (u = A));
          }
        else
          for (g = 0; g < i.length; g++) {
            if (
              ((b = i[g]),
              (A = b.instance),
              (M = b.currentTarget),
              (b = b.listener),
              A !== u && o.isPropagationStopped())
            )
              break e;
            ((u = b), (o.currentTarget = M));
            try {
              u(o);
            } catch (V) {
              Xs(V);
            }
            ((o.currentTarget = null), (u = A));
          }
      }
    }
  }
  function He(e, t) {
    var a = t[Uo];
    a === void 0 && (a = t[Uo] = new Set());
    var i = e + "__bubble";
    a.has(i) || (yg(t, e, 2, !1), a.add(i));
  }
  function Cu(e, t, a) {
    var i = 0;
    (t && (i |= 4), yg(a, e, i, t));
  }
  var Dl = "_reactListening" + Math.random().toString(36).slice(2);
  function Eu(e) {
    if (!e[Dl]) {
      ((e[Dl] = !0),
        ud.forEach(function (a) {
          a !== "selectionchange" && (Ib.has(a) || Cu(a, !1, e), Cu(a, !0, e));
        }));
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Dl] || ((t[Dl] = !0), Cu("selectionchange", !1, t));
    }
  }
  function yg(e, t, a, i) {
    switch (Vg(t)) {
      case 2:
        var o = A1;
        break;
      case 8:
        o = _1;
        break;
      default:
        o = Qu;
    }
    ((a = o.bind(null, t, a, e)),
      (o = void 0),
      !Xo ||
        (t !== "touchstart" && t !== "touchmove" && t !== "wheel") ||
        (o = !0),
      i
        ? o !== void 0
          ? e.addEventListener(t, a, { capture: !0, passive: o })
          : e.addEventListener(t, a, !0)
        : o !== void 0
          ? e.addEventListener(t, a, { passive: o })
          : e.addEventListener(t, a, !1));
  }
  function Tu(e, t, a, i, o) {
    var u = i;
    if ((t & 1) === 0 && (t & 2) === 0 && i !== null)
      e: for (;;) {
        if (i === null) return;
        var g = i.tag;
        if (g === 3 || g === 4) {
          var b = i.stateNode.containerInfo;
          if (b === o) break;
          if (g === 4)
            for (g = i.return; g !== null;) {
              var A = g.tag;
              if ((A === 3 || A === 4) && g.stateNode.containerInfo === o)
                return;
              g = g.return;
            }
          for (; b !== null;) {
            if (((g = Er(b)), g === null)) return;
            if (((A = g.tag), A === 5 || A === 6 || A === 26 || A === 27)) {
              i = u = g;
              continue e;
            }
            b = b.parentNode;
          }
        }
        i = i.return;
      }
    Sd(function () {
      var M = u,
        V = Ko(a),
        I = [];
      e: {
        var z = Fd.get(e);
        if (z !== void 0) {
          var L = Ys,
            pe = e;
          switch (e) {
            case "keypress":
              if (Qs(a) === 0) break e;
            case "keydown":
            case "keyup":
              L = Qv;
              break;
            case "focusin":
              ((pe = "focus"), (L = Jo));
              break;
            case "focusout":
              ((pe = "blur"), (L = Jo));
              break;
            case "beforeblur":
            case "afterblur":
              L = Jo;
              break;
            case "click":
              if (a.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              L = Od;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              L = jv;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              L = Kv;
              break;
            case Vd:
            case Xd:
            case Zd:
              L = Dv;
              break;
            case Id:
              L = Xv;
              break;
            case "scroll":
            case "scrollend":
              L = Tv;
              break;
            case "wheel":
              L = Iv;
              break;
            case "copy":
            case "cut":
            case "paste":
              L = Nv;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              L = Ed;
              break;
            case "toggle":
            case "beforetoggle":
              L = Jv;
          }
          var xe = (t & 4) !== 0,
            Qe = !xe && (e === "scroll" || e === "scrollend"),
            k = xe ? (z !== null ? z + "Capture" : null) : z;
          xe = [];
          for (var T = M, D; T !== null;) {
            var Z = T;
            if (
              ((D = Z.stateNode),
              (Z = Z.tag),
              (Z !== 5 && Z !== 26 && Z !== 27) ||
                D === null ||
                k === null ||
                ((Z = Ci(T, k)), Z != null && xe.push(is(T, Z, D))),
              Qe)
            )
              break;
            T = T.return;
          }
          0 < xe.length &&
            ((z = new L(z, pe, null, a, V)),
            I.push({ event: z, listeners: xe }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (
            ((z = e === "mouseover" || e === "pointerover"),
            (L = e === "mouseout" || e === "pointerout"),
            z &&
              a !== Yo &&
              (pe = a.relatedTarget || a.fromElement) &&
              (Er(pe) || pe[Cr]))
          )
            break e;
          if (
            (L || z) &&
            ((z =
              V.window === V
                ? V
                : (z = V.ownerDocument)
                  ? z.defaultView || z.parentWindow
                  : window),
            L
              ? ((pe = a.relatedTarget || a.toElement),
                (L = M),
                (pe = pe ? Er(pe) : null),
                pe !== null &&
                  ((Qe = f(pe)),
                  (xe = pe.tag),
                  pe !== Qe || (xe !== 5 && xe !== 27 && xe !== 6)) &&
                  (pe = null))
              : ((L = null), (pe = M)),
            L !== pe)
          ) {
            if (
              ((xe = Od),
              (Z = "onMouseLeave"),
              (k = "onMouseEnter"),
              (T = "mouse"),
              (e === "pointerout" || e === "pointerover") &&
                ((xe = Ed),
                (Z = "onPointerLeave"),
                (k = "onPointerEnter"),
                (T = "pointer")),
              (Qe = L == null ? z : Oi(L)),
              (D = pe == null ? z : Oi(pe)),
              (z = new xe(Z, T + "leave", L, a, V)),
              (z.target = Qe),
              (z.relatedTarget = D),
              (Z = null),
              Er(V) === M &&
                ((xe = new xe(k, T + "enter", pe, a, V)),
                (xe.target = D),
                (xe.relatedTarget = Qe),
                (Z = xe)),
              (Qe = Z),
              L && pe)
            )
              t: {
                for (xe = Fb, k = L, T = pe, D = 0, Z = k; Z; Z = xe(Z)) D++;
                Z = 0;
                for (var ve = T; ve; ve = xe(ve)) Z++;
                for (; 0 < D - Z;) ((k = xe(k)), D--);
                for (; 0 < Z - D;) ((T = xe(T)), Z--);
                for (; D--;) {
                  if (k === T || (T !== null && k === T.alternate)) {
                    xe = k;
                    break t;
                  }
                  ((k = xe(k)), (T = xe(T)));
                }
                xe = null;
              }
            else xe = null;
            (L !== null && vg(I, z, L, xe, !1),
              pe !== null && Qe !== null && vg(I, Qe, pe, xe, !0));
          }
        }
        e: {
          if (
            ((z = M ? Oi(M) : window),
            (L = z.nodeName && z.nodeName.toLowerCase()),
            L === "select" || (L === "input" && z.type === "file"))
          )
            var De = Nd;
          else if (Dd(z))
            if (zd) De = lb;
            else {
              De = ib;
              var ye = rb;
            }
          else
            ((L = z.nodeName),
              !L ||
              L.toLowerCase() !== "input" ||
              (z.type !== "checkbox" && z.type !== "radio")
                ? M && Go(M.elementType) && (De = Nd)
                : (De = sb));
          if (De && (De = De(e, M))) {
            Md(I, De, a, V);
            break e;
          }
          (ye && ye(e, z, M),
            e === "focusout" &&
              M &&
              z.type === "number" &&
              M.memoizedProps.value != null &&
              Qo(z, "number", z.value));
        }
        switch (((ye = M ? Oi(M) : window), e)) {
          case "focusin":
            (Dd(ye) || ye.contentEditable === "true") &&
              ((zr = ye), (ac = M), (Mi = null));
            break;
          case "focusout":
            Mi = ac = zr = null;
            break;
          case "mousedown":
            rc = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            ((rc = !1), Yd(I, a, V));
            break;
          case "selectionchange":
            if (cb) break;
          case "keydown":
          case "keyup":
            Yd(I, a, V);
        }
        var Ce;
        if ($o)
          e: {
            switch (e) {
              case "compositionstart":
                var ke = "onCompositionStart";
                break e;
              case "compositionend":
                ke = "onCompositionEnd";
                break e;
              case "compositionupdate":
                ke = "onCompositionUpdate";
                break e;
            }
            ke = void 0;
          }
        else
          Nr
            ? kd(e, a) && (ke = "onCompositionEnd")
            : e === "keydown" &&
              a.keyCode === 229 &&
              (ke = "onCompositionStart");
        (ke &&
          (Td &&
            a.locale !== "ko" &&
            (Nr || ke !== "onCompositionStart"
              ? ke === "onCompositionEnd" && Nr && (Ce = Ad())
              : ((fa = V),
                (Zo = "value" in fa ? fa.value : fa.textContent),
                (Nr = !0))),
          (ye = Ml(M, ke)),
          0 < ye.length &&
            ((ke = new Cd(ke, e, null, a, V)),
            I.push({ event: ke, listeners: ye }),
            Ce
              ? (ke.data = Ce)
              : ((Ce = Rd(a)), Ce !== null && (ke.data = Ce)))),
          (Ce = $v ? eb(e, a) : tb(e, a)) &&
            ((ke = Ml(M, "onBeforeInput")),
            0 < ke.length &&
              ((ye = new Cd("onBeforeInput", "beforeinput", null, a, V)),
              I.push({ event: ye, listeners: ke }),
              (ye.data = Ce))),
          Vb(I, e, M, a, V));
      }
      mg(I, t);
    });
  }
  function is(e, t, a) {
    return { instance: e, listener: t, currentTarget: a };
  }
  function Ml(e, t) {
    for (var a = t + "Capture", i = []; e !== null;) {
      var o = e,
        u = o.stateNode;
      if (
        ((o = o.tag),
        (o !== 5 && o !== 26 && o !== 27) ||
          u === null ||
          ((o = Ci(e, a)),
          o != null && i.unshift(is(e, o, u)),
          (o = Ci(e, t)),
          o != null && i.push(is(e, o, u))),
        e.tag === 3)
      )
        return i;
      e = e.return;
    }
    return [];
  }
  function Fb(e) {
    if (e === null) return null;
    do e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function vg(e, t, a, i, o) {
    for (var u = t._reactName, g = []; a !== null && a !== i;) {
      var b = a,
        A = b.alternate,
        M = b.stateNode;
      if (((b = b.tag), A !== null && A === i)) break;
      ((b !== 5 && b !== 26 && b !== 27) ||
        M === null ||
        ((A = M),
        o
          ? ((M = Ci(a, u)), M != null && g.unshift(is(a, M, A)))
          : o || ((M = Ci(a, u)), M != null && g.push(is(a, M, A)))),
        (a = a.return));
    }
    g.length !== 0 && e.push({ event: t, listeners: g });
  }
  var Jb = /\r\n?/g,
    Wb = /\u0000|\uFFFD/g;
  function bg(e) {
    return (typeof e == "string" ? e : "" + e)
      .replace(
        Jb,
        `
`,
      )
      .replace(Wb, "");
  }
  function xg(e, t) {
    return ((t = bg(t)), bg(e) === t);
  }
  function Le(e, t, a, i, o, u) {
    switch (a) {
      case "children":
        typeof i == "string"
          ? t === "body" || (t === "textarea" && i === "") || Rr(e, i)
          : (typeof i == "number" || typeof i == "bigint") &&
            t !== "body" &&
            Rr(e, "" + i);
        break;
      case "className":
        Us(e, "class", i);
        break;
      case "tabIndex":
        Us(e, "tabindex", i);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Us(e, a, i);
        break;
      case "style":
        xd(e, i, u);
        break;
      case "data":
        if (t !== "object") {
          Us(e, "data", i);
          break;
        }
      case "src":
      case "href":
        if (i === "" && (t !== "a" || a !== "href")) {
          e.removeAttribute(a);
          break;
        }
        if (
          i == null ||
          typeof i == "function" ||
          typeof i == "symbol" ||
          typeof i == "boolean"
        ) {
          e.removeAttribute(a);
          break;
        }
        ((i = Ps("" + i)), e.setAttribute(a, i));
        break;
      case "action":
      case "formAction":
        if (typeof i == "function") {
          e.setAttribute(
            a,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')",
          );
          break;
        } else
          typeof u == "function" &&
            (a === "formAction"
              ? (t !== "input" && Le(e, t, "name", o.name, o, null),
                Le(e, t, "formEncType", o.formEncType, o, null),
                Le(e, t, "formMethod", o.formMethod, o, null),
                Le(e, t, "formTarget", o.formTarget, o, null))
              : (Le(e, t, "encType", o.encType, o, null),
                Le(e, t, "method", o.method, o, null),
                Le(e, t, "target", o.target, o, null)));
        if (i == null || typeof i == "symbol" || typeof i == "boolean") {
          e.removeAttribute(a);
          break;
        }
        ((i = Ps("" + i)), e.setAttribute(a, i));
        break;
      case "onClick":
        i != null && (e.onclick = Bn);
        break;
      case "onScroll":
        i != null && He("scroll", e);
        break;
      case "onScrollEnd":
        i != null && He("scrollend", e);
        break;
      case "dangerouslySetInnerHTML":
        if (i != null) {
          if (typeof i != "object" || !("__html" in i)) throw Error(l(61));
          if (((a = i.__html), a != null)) {
            if (o.children != null) throw Error(l(60));
            e.innerHTML = a;
          }
        }
        break;
      case "multiple":
        e.multiple = i && typeof i != "function" && typeof i != "symbol";
        break;
      case "muted":
        e.muted = i && typeof i != "function" && typeof i != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (
          i == null ||
          typeof i == "function" ||
          typeof i == "boolean" ||
          typeof i == "symbol"
        ) {
          e.removeAttribute("xlink:href");
          break;
        }
        ((a = Ps("" + i)),
          e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", a));
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        i != null && typeof i != "function" && typeof i != "symbol"
          ? e.setAttribute(a, "" + i)
          : e.removeAttribute(a);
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
        i && typeof i != "function" && typeof i != "symbol"
          ? e.setAttribute(a, "")
          : e.removeAttribute(a);
        break;
      case "capture":
      case "download":
        i === !0
          ? e.setAttribute(a, "")
          : i !== !1 &&
              i != null &&
              typeof i != "function" &&
              typeof i != "symbol"
            ? e.setAttribute(a, i)
            : e.removeAttribute(a);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        i != null &&
        typeof i != "function" &&
        typeof i != "symbol" &&
        !isNaN(i) &&
        1 <= i
          ? e.setAttribute(a, i)
          : e.removeAttribute(a);
        break;
      case "rowSpan":
      case "start":
        i == null || typeof i == "function" || typeof i == "symbol" || isNaN(i)
          ? e.removeAttribute(a)
          : e.setAttribute(a, i);
        break;
      case "popover":
        (He("beforetoggle", e), He("toggle", e), Bs(e, "popover", i));
        break;
      case "xlinkActuate":
        zn(e, "http://www.w3.org/1999/xlink", "xlink:actuate", i);
        break;
      case "xlinkArcrole":
        zn(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", i);
        break;
      case "xlinkRole":
        zn(e, "http://www.w3.org/1999/xlink", "xlink:role", i);
        break;
      case "xlinkShow":
        zn(e, "http://www.w3.org/1999/xlink", "xlink:show", i);
        break;
      case "xlinkTitle":
        zn(e, "http://www.w3.org/1999/xlink", "xlink:title", i);
        break;
      case "xlinkType":
        zn(e, "http://www.w3.org/1999/xlink", "xlink:type", i);
        break;
      case "xmlBase":
        zn(e, "http://www.w3.org/XML/1998/namespace", "xml:base", i);
        break;
      case "xmlLang":
        zn(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", i);
        break;
      case "xmlSpace":
        zn(e, "http://www.w3.org/XML/1998/namespace", "xml:space", i);
        break;
      case "is":
        Bs(e, "is", i);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < a.length) ||
          (a[0] !== "o" && a[0] !== "O") ||
          (a[1] !== "n" && a[1] !== "N")) &&
          ((a = Cv.get(a) || a), Bs(e, a, i));
    }
  }
  function Hu(e, t, a, i, o, u) {
    switch (a) {
      case "style":
        xd(e, i, u);
        break;
      case "dangerouslySetInnerHTML":
        if (i != null) {
          if (typeof i != "object" || !("__html" in i)) throw Error(l(61));
          if (((a = i.__html), a != null)) {
            if (o.children != null) throw Error(l(60));
            e.innerHTML = a;
          }
        }
        break;
      case "children":
        typeof i == "string"
          ? Rr(e, i)
          : (typeof i == "number" || typeof i == "bigint") && Rr(e, "" + i);
        break;
      case "onScroll":
        i != null && He("scroll", e);
        break;
      case "onScrollEnd":
        i != null && He("scrollend", e);
        break;
      case "onClick":
        i != null && (e.onclick = Bn);
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        if (!fd.hasOwnProperty(a))
          e: {
            if (
              a[0] === "o" &&
              a[1] === "n" &&
              ((o = a.endsWith("Capture")),
              (t = a.slice(2, o ? a.length - 7 : void 0)),
              (u = e[Dt] || null),
              (u = u != null ? u[a] : null),
              typeof u == "function" && e.removeEventListener(t, u, o),
              typeof i == "function")
            ) {
              (typeof u != "function" &&
                u !== null &&
                (a in e
                  ? (e[a] = null)
                  : e.hasAttribute(a) && e.removeAttribute(a)),
                e.addEventListener(t, i, o));
              break e;
            }
            a in e
              ? (e[a] = i)
              : i === !0
                ? e.setAttribute(a, "")
                : Bs(e, a, i);
          }
    }
  }
  function xt(e, t, a) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        (He("error", e), He("load", e));
        var i = !1,
          o = !1,
          u;
        for (u in a)
          if (a.hasOwnProperty(u)) {
            var g = a[u];
            if (g != null)
              switch (u) {
                case "src":
                  i = !0;
                  break;
                case "srcSet":
                  o = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(l(137, t));
                default:
                  Le(e, t, u, g, a, null);
              }
          }
        (o && Le(e, t, "srcSet", a.srcSet, a, null),
          i && Le(e, t, "src", a.src, a, null));
        return;
      case "input":
        He("invalid", e);
        var b = (u = g = o = null),
          A = null,
          M = null;
        for (i in a)
          if (a.hasOwnProperty(i)) {
            var V = a[i];
            if (V != null)
              switch (i) {
                case "name":
                  o = V;
                  break;
                case "type":
                  g = V;
                  break;
                case "checked":
                  A = V;
                  break;
                case "defaultChecked":
                  M = V;
                  break;
                case "value":
                  u = V;
                  break;
                case "defaultValue":
                  b = V;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (V != null) throw Error(l(137, t));
                  break;
                default:
                  Le(e, t, i, V, a, null);
              }
          }
        md(e, u, b, A, M, g, o, !1);
        return;
      case "select":
        (He("invalid", e), (i = g = u = null));
        for (o in a)
          if (a.hasOwnProperty(o) && ((b = a[o]), b != null))
            switch (o) {
              case "value":
                u = b;
                break;
              case "defaultValue":
                g = b;
                break;
              case "multiple":
                i = b;
              default:
                Le(e, t, o, b, a, null);
            }
        ((t = u),
          (a = g),
          (e.multiple = !!i),
          t != null ? kr(e, !!i, t, !1) : a != null && kr(e, !!i, a, !0));
        return;
      case "textarea":
        (He("invalid", e), (u = o = i = null));
        for (g in a)
          if (a.hasOwnProperty(g) && ((b = a[g]), b != null))
            switch (g) {
              case "value":
                i = b;
                break;
              case "defaultValue":
                o = b;
                break;
              case "children":
                u = b;
                break;
              case "dangerouslySetInnerHTML":
                if (b != null) throw Error(l(91));
                break;
              default:
                Le(e, t, g, b, a, null);
            }
        vd(e, i, o, u);
        return;
      case "option":
        for (A in a)
          if (a.hasOwnProperty(A) && ((i = a[A]), i != null))
            switch (A) {
              case "selected":
                e.selected =
                  i && typeof i != "function" && typeof i != "symbol";
                break;
              default:
                Le(e, t, A, i, a, null);
            }
        return;
      case "dialog":
        (He("beforetoggle", e),
          He("toggle", e),
          He("cancel", e),
          He("close", e));
        break;
      case "iframe":
      case "object":
        He("load", e);
        break;
      case "video":
      case "audio":
        for (i = 0; i < rs.length; i++) He(rs[i], e);
        break;
      case "image":
        (He("error", e), He("load", e));
        break;
      case "details":
        He("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        (He("error", e), He("load", e));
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
        for (M in a)
          if (a.hasOwnProperty(M) && ((i = a[M]), i != null))
            switch (M) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(l(137, t));
              default:
                Le(e, t, M, i, a, null);
            }
        return;
      default:
        if (Go(t)) {
          for (V in a)
            a.hasOwnProperty(V) &&
              ((i = a[V]), i !== void 0 && Hu(e, t, V, i, a, void 0));
          return;
        }
    }
    for (b in a)
      a.hasOwnProperty(b) && ((i = a[b]), i != null && Le(e, t, b, i, a, null));
  }
  function $b(e, t, a, i) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var o = null,
          u = null,
          g = null,
          b = null,
          A = null,
          M = null,
          V = null;
        for (L in a) {
          var I = a[L];
          if (a.hasOwnProperty(L) && I != null)
            switch (L) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                A = I;
              default:
                i.hasOwnProperty(L) || Le(e, t, L, null, i, I);
            }
        }
        for (var z in i) {
          var L = i[z];
          if (((I = a[z]), i.hasOwnProperty(z) && (L != null || I != null)))
            switch (z) {
              case "type":
                u = L;
                break;
              case "name":
                o = L;
                break;
              case "checked":
                M = L;
                break;
              case "defaultChecked":
                V = L;
                break;
              case "value":
                g = L;
                break;
              case "defaultValue":
                b = L;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (L != null) throw Error(l(137, t));
                break;
              default:
                L !== I && Le(e, t, z, L, i, I);
            }
        }
        Lo(e, g, b, A, M, V, u, o);
        return;
      case "select":
        L = g = b = z = null;
        for (u in a)
          if (((A = a[u]), a.hasOwnProperty(u) && A != null))
            switch (u) {
              case "value":
                break;
              case "multiple":
                L = A;
              default:
                i.hasOwnProperty(u) || Le(e, t, u, null, i, A);
            }
        for (o in i)
          if (
            ((u = i[o]),
            (A = a[o]),
            i.hasOwnProperty(o) && (u != null || A != null))
          )
            switch (o) {
              case "value":
                z = u;
                break;
              case "defaultValue":
                b = u;
                break;
              case "multiple":
                g = u;
              default:
                u !== A && Le(e, t, o, u, i, A);
            }
        ((t = b),
          (a = g),
          (i = L),
          z != null
            ? kr(e, !!a, z, !1)
            : !!i != !!a &&
              (t != null ? kr(e, !!a, t, !0) : kr(e, !!a, a ? [] : "", !1)));
        return;
      case "textarea":
        L = z = null;
        for (b in a)
          if (
            ((o = a[b]),
            a.hasOwnProperty(b) && o != null && !i.hasOwnProperty(b))
          )
            switch (b) {
              case "value":
                break;
              case "children":
                break;
              default:
                Le(e, t, b, null, i, o);
            }
        for (g in i)
          if (
            ((o = i[g]),
            (u = a[g]),
            i.hasOwnProperty(g) && (o != null || u != null))
          )
            switch (g) {
              case "value":
                z = o;
                break;
              case "defaultValue":
                L = o;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (o != null) throw Error(l(91));
                break;
              default:
                o !== u && Le(e, t, g, o, i, u);
            }
        yd(e, z, L);
        return;
      case "option":
        for (var pe in a)
          if (
            ((z = a[pe]),
            a.hasOwnProperty(pe) && z != null && !i.hasOwnProperty(pe))
          )
            switch (pe) {
              case "selected":
                e.selected = !1;
                break;
              default:
                Le(e, t, pe, null, i, z);
            }
        for (A in i)
          if (
            ((z = i[A]),
            (L = a[A]),
            i.hasOwnProperty(A) && z !== L && (z != null || L != null))
          )
            switch (A) {
              case "selected":
                e.selected =
                  z && typeof z != "function" && typeof z != "symbol";
                break;
              default:
                Le(e, t, A, z, i, L);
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
        for (var xe in a)
          ((z = a[xe]),
            a.hasOwnProperty(xe) &&
              z != null &&
              !i.hasOwnProperty(xe) &&
              Le(e, t, xe, null, i, z));
        for (M in i)
          if (
            ((z = i[M]),
            (L = a[M]),
            i.hasOwnProperty(M) && z !== L && (z != null || L != null))
          )
            switch (M) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (z != null) throw Error(l(137, t));
                break;
              default:
                Le(e, t, M, z, i, L);
            }
        return;
      default:
        if (Go(t)) {
          for (var Qe in a)
            ((z = a[Qe]),
              a.hasOwnProperty(Qe) &&
                z !== void 0 &&
                !i.hasOwnProperty(Qe) &&
                Hu(e, t, Qe, void 0, i, z));
          for (V in i)
            ((z = i[V]),
              (L = a[V]),
              !i.hasOwnProperty(V) ||
                z === L ||
                (z === void 0 && L === void 0) ||
                Hu(e, t, V, z, i, L));
          return;
        }
    }
    for (var k in a)
      ((z = a[k]),
        a.hasOwnProperty(k) &&
          z != null &&
          !i.hasOwnProperty(k) &&
          Le(e, t, k, null, i, z));
    for (I in i)
      ((z = i[I]),
        (L = a[I]),
        !i.hasOwnProperty(I) ||
          z === L ||
          (z == null && L == null) ||
          Le(e, t, I, z, i, L));
  }
  function wg(e) {
    switch (e) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function e1() {
    if (typeof performance.getEntriesByType == "function") {
      for (
        var e = 0, t = 0, a = performance.getEntriesByType("resource"), i = 0;
        i < a.length;
        i++
      ) {
        var o = a[i],
          u = o.transferSize,
          g = o.initiatorType,
          b = o.duration;
        if (u && b && wg(g)) {
          for (g = 0, b = o.responseEnd, i += 1; i < a.length; i++) {
            var A = a[i],
              M = A.startTime;
            if (M > b) break;
            var V = A.transferSize,
              I = A.initiatorType;
            V &&
              wg(I) &&
              ((A = A.responseEnd), (g += V * (A < b ? 1 : (b - M) / (A - M))));
          }
          if ((--i, (t += (8 * (u + g)) / (o.duration / 1e3)), e++, 10 < e))
            break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection &&
      ((e = navigator.connection.downlink), typeof e == "number")
      ? e
      : 5;
  }
  var ju = null,
    ku = null;
  function Nl(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function Sg(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Ag(e, t) {
    if (e === 0)
      switch (t) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return e === 1 && t === "foreignObject" ? 0 : e;
  }
  function Ru(e, t) {
    return (
      e === "textarea" ||
      e === "noscript" ||
      typeof t.children == "string" ||
      typeof t.children == "number" ||
      typeof t.children == "bigint" ||
      (typeof t.dangerouslySetInnerHTML == "object" &&
        t.dangerouslySetInnerHTML !== null &&
        t.dangerouslySetInnerHTML.__html != null)
    );
  }
  var Du = null;
  function t1() {
    var e = window.event;
    return e && e.type === "popstate"
      ? e === Du
        ? !1
        : ((Du = e), !0)
      : ((Du = null), !1);
  }
  var _g = typeof setTimeout == "function" ? setTimeout : void 0,
    n1 = typeof clearTimeout == "function" ? clearTimeout : void 0,
    Og = typeof Promise == "function" ? Promise : void 0,
    a1 =
      typeof queueMicrotask == "function"
        ? queueMicrotask
        : typeof Og < "u"
          ? function (e) {
              return Og.resolve(null).then(e).catch(r1);
            }
          : _g;
  function r1(e) {
    setTimeout(function () {
      throw e;
    });
  }
  function Ta(e) {
    return e === "head";
  }
  function Cg(e, t) {
    var a = t,
      i = 0;
    do {
      var o = a.nextSibling;
      if ((e.removeChild(a), o && o.nodeType === 8))
        if (((a = o.data), a === "/$" || a === "/&")) {
          if (i === 0) {
            (e.removeChild(o), ci(t));
            return;
          }
          i--;
        } else if (
          a === "$" ||
          a === "$?" ||
          a === "$~" ||
          a === "$!" ||
          a === "&"
        )
          i++;
        else if (a === "html") ss(e.ownerDocument.documentElement);
        else if (a === "head") {
          ((a = e.ownerDocument.head), ss(a));
          for (var u = a.firstChild; u;) {
            var g = u.nextSibling,
              b = u.nodeName;
            (u[_i] ||
              b === "SCRIPT" ||
              b === "STYLE" ||
              (b === "LINK" && u.rel.toLowerCase() === "stylesheet") ||
              a.removeChild(u),
              (u = g));
          }
        } else a === "body" && ss(e.ownerDocument.body);
      a = o;
    } while (a);
    ci(t);
  }
  function Eg(e, t) {
    var a = e;
    e = 0;
    do {
      var i = a.nextSibling;
      if (
        (a.nodeType === 1
          ? t
            ? ((a._stashedDisplay = a.style.display),
              (a.style.display = "none"))
            : ((a.style.display = a._stashedDisplay || ""),
              a.getAttribute("style") === "" && a.removeAttribute("style"))
          : a.nodeType === 3 &&
            (t
              ? ((a._stashedText = a.nodeValue), (a.nodeValue = ""))
              : (a.nodeValue = a._stashedText || "")),
        i && i.nodeType === 8)
      )
        if (((a = i.data), a === "/$")) {
          if (e === 0) break;
          e--;
        } else (a !== "$" && a !== "$?" && a !== "$~" && a !== "$!") || e++;
      a = i;
    } while (a);
  }
  function Mu(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
      var a = t;
      switch (((t = t.nextSibling), a.nodeName)) {
        case "HTML":
        case "HEAD":
        case "BODY":
          (Mu(a), qo(a));
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (a.rel.toLowerCase() === "stylesheet") continue;
      }
      e.removeChild(a);
    }
  }
  function i1(e, t, a, i) {
    for (; e.nodeType === 1;) {
      var o = a;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!i && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
      } else if (i) {
        if (!e[_i])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (
                ((u = e.getAttribute("rel")),
                u === "stylesheet" && e.hasAttribute("data-precedence"))
              )
                break;
              if (
                u !== o.rel ||
                e.getAttribute("href") !==
                  (o.href == null || o.href === "" ? null : o.href) ||
                e.getAttribute("crossorigin") !==
                  (o.crossOrigin == null ? null : o.crossOrigin) ||
                e.getAttribute("title") !== (o.title == null ? null : o.title)
              )
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (
                ((u = e.getAttribute("src")),
                (u !== (o.src == null ? null : o.src) ||
                  e.getAttribute("type") !== (o.type == null ? null : o.type) ||
                  e.getAttribute("crossorigin") !==
                    (o.crossOrigin == null ? null : o.crossOrigin)) &&
                  u &&
                  e.hasAttribute("async") &&
                  !e.hasAttribute("itemprop"))
              )
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var u = o.name == null ? null : "" + o.name;
        if (o.type === "hidden" && e.getAttribute("name") === u) return e;
      } else return e;
      if (((e = ln(e.nextSibling)), e === null)) break;
    }
    return null;
  }
  function s1(e, t, a) {
    if (t === "") return null;
    for (; e.nodeType !== 3;)
      if (
        ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") &&
          !a) ||
        ((e = ln(e.nextSibling)), e === null)
      )
        return null;
    return e;
  }
  function Tg(e, t) {
    for (; e.nodeType !== 8;)
      if (
        ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") &&
          !t) ||
        ((e = ln(e.nextSibling)), e === null)
      )
        return null;
    return e;
  }
  function Nu(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function zu(e) {
    return (
      e.data === "$!" ||
      (e.data === "$?" && e.ownerDocument.readyState !== "loading")
    );
  }
  function l1(e, t) {
    var a = e.ownerDocument;
    if (e.data === "$~") e._reactRetry = t;
    else if (e.data !== "$?" || a.readyState !== "loading") t();
    else {
      var i = function () {
        (t(), a.removeEventListener("DOMContentLoaded", i));
      };
      (a.addEventListener("DOMContentLoaded", i), (e._reactRetry = i));
    }
  }
  function ln(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (
          ((t = e.data),
          t === "$" ||
            t === "$!" ||
            t === "$?" ||
            t === "$~" ||
            t === "&" ||
            t === "F!" ||
            t === "F")
        )
          break;
        if (t === "/$" || t === "/&") return null;
      }
    }
    return e;
  }
  var Bu = null;
  function Hg(e) {
    e = e.nextSibling;
    for (var t = 0; e;) {
      if (e.nodeType === 8) {
        var a = e.data;
        if (a === "/$" || a === "/&") {
          if (t === 0) return ln(e.nextSibling);
          t--;
        } else
          (a !== "$" && a !== "$!" && a !== "$?" && a !== "$~" && a !== "&") ||
            t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function jg(e) {
    e = e.previousSibling;
    for (var t = 0; e;) {
      if (e.nodeType === 8) {
        var a = e.data;
        if (a === "$" || a === "$!" || a === "$?" || a === "$~" || a === "&") {
          if (t === 0) return e;
          t--;
        } else (a !== "/$" && a !== "/&") || t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  function kg(e, t, a) {
    switch (((t = Nl(a)), e)) {
      case "html":
        if (((e = t.documentElement), !e)) throw Error(l(452));
        return e;
      case "head":
        if (((e = t.head), !e)) throw Error(l(453));
        return e;
      case "body":
        if (((e = t.body), !e)) throw Error(l(454));
        return e;
      default:
        throw Error(l(451));
    }
  }
  function ss(e) {
    for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
    qo(e);
  }
  var on = new Map(),
    Rg = new Set();
  function zl(e) {
    return typeof e.getRootNode == "function"
      ? e.getRootNode()
      : e.nodeType === 9
        ? e
        : e.ownerDocument;
  }
  var $n = U.d;
  U.d = { f: o1, r: c1, D: u1, C: f1, L: d1, m: h1, X: g1, S: p1, M: m1 };
  function o1() {
    var e = $n.f(),
      t = El();
    return e || t;
  }
  function c1(e) {
    var t = Tr(e);
    t !== null && t.tag === 5 && t.type === "form" ? Ih(t) : $n.r(e);
  }
  var si = typeof document > "u" ? null : document;
  function Dg(e, t, a) {
    var i = si;
    if (i && typeof t == "string" && t) {
      var o = $t(t);
      ((o = 'link[rel="' + e + '"][href="' + o + '"]'),
        typeof a == "string" && (o += '[crossorigin="' + a + '"]'),
        Rg.has(o) ||
          (Rg.add(o),
          (e = { rel: e, crossOrigin: a, href: t }),
          i.querySelector(o) === null &&
            ((t = i.createElement("link")),
            xt(t, "link", e),
            ht(t),
            i.head.appendChild(t))));
    }
  }
  function u1(e) {
    ($n.D(e), Dg("dns-prefetch", e, null));
  }
  function f1(e, t) {
    ($n.C(e, t), Dg("preconnect", e, t));
  }
  function d1(e, t, a) {
    $n.L(e, t, a);
    var i = si;
    if (i && e && t) {
      var o = 'link[rel="preload"][as="' + $t(t) + '"]';
      t === "image" && a && a.imageSrcSet
        ? ((o += '[imagesrcset="' + $t(a.imageSrcSet) + '"]'),
          typeof a.imageSizes == "string" &&
            (o += '[imagesizes="' + $t(a.imageSizes) + '"]'))
        : (o += '[href="' + $t(e) + '"]');
      var u = o;
      switch (t) {
        case "style":
          u = li(e);
          break;
        case "script":
          u = oi(e);
      }
      on.has(u) ||
        ((e = v(
          {
            rel: "preload",
            href: t === "image" && a && a.imageSrcSet ? void 0 : e,
            as: t,
          },
          a,
        )),
        on.set(u, e),
        i.querySelector(o) !== null ||
          (t === "style" && i.querySelector(ls(u))) ||
          (t === "script" && i.querySelector(os(u))) ||
          ((t = i.createElement("link")),
          xt(t, "link", e),
          ht(t),
          i.head.appendChild(t)));
    }
  }
  function h1(e, t) {
    $n.m(e, t);
    var a = si;
    if (a && e) {
      var i = t && typeof t.as == "string" ? t.as : "script",
        o =
          'link[rel="modulepreload"][as="' + $t(i) + '"][href="' + $t(e) + '"]',
        u = o;
      switch (i) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = oi(e);
      }
      if (
        !on.has(u) &&
        ((e = v({ rel: "modulepreload", href: e }, t)),
        on.set(u, e),
        a.querySelector(o) === null)
      ) {
        switch (i) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (a.querySelector(os(u))) return;
        }
        ((i = a.createElement("link")),
          xt(i, "link", e),
          ht(i),
          a.head.appendChild(i));
      }
    }
  }
  function p1(e, t, a) {
    $n.S(e, t, a);
    var i = si;
    if (i && e) {
      var o = Hr(i).hoistableStyles,
        u = li(e);
      t = t || "default";
      var g = o.get(u);
      if (!g) {
        var b = { loading: 0, preload: null };
        if ((g = i.querySelector(ls(u)))) b.loading = 5;
        else {
          ((e = v({ rel: "stylesheet", href: e, "data-precedence": t }, a)),
            (a = on.get(u)) && Uu(e, a));
          var A = (g = i.createElement("link"));
          (ht(A),
            xt(A, "link", e),
            (A._p = new Promise(function (M, V) {
              ((A.onload = M), (A.onerror = V));
            })),
            A.addEventListener("load", function () {
              b.loading |= 1;
            }),
            A.addEventListener("error", function () {
              b.loading |= 2;
            }),
            (b.loading |= 4),
            Bl(g, t, i));
        }
        ((g = { type: "stylesheet", instance: g, count: 1, state: b }),
          o.set(u, g));
      }
    }
  }
  function g1(e, t) {
    $n.X(e, t);
    var a = si;
    if (a && e) {
      var i = Hr(a).hoistableScripts,
        o = oi(e),
        u = i.get(o);
      u ||
        ((u = a.querySelector(os(o))),
        u ||
          ((e = v({ src: e, async: !0 }, t)),
          (t = on.get(o)) && qu(e, t),
          (u = a.createElement("script")),
          ht(u),
          xt(u, "link", e),
          a.head.appendChild(u)),
        (u = { type: "script", instance: u, count: 1, state: null }),
        i.set(o, u));
    }
  }
  function m1(e, t) {
    $n.M(e, t);
    var a = si;
    if (a && e) {
      var i = Hr(a).hoistableScripts,
        o = oi(e),
        u = i.get(o);
      u ||
        ((u = a.querySelector(os(o))),
        u ||
          ((e = v({ src: e, async: !0, type: "module" }, t)),
          (t = on.get(o)) && qu(e, t),
          (u = a.createElement("script")),
          ht(u),
          xt(u, "link", e),
          a.head.appendChild(u)),
        (u = { type: "script", instance: u, count: 1, state: null }),
        i.set(o, u));
    }
  }
  function Mg(e, t, a, i) {
    var o = (o = fe.current) ? zl(o) : null;
    if (!o) throw Error(l(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof a.precedence == "string" && typeof a.href == "string"
          ? ((t = li(a.href)),
            (a = Hr(o).hoistableStyles),
            (i = a.get(t)),
            i ||
              ((i = { type: "style", instance: null, count: 0, state: null }),
              a.set(t, i)),
            i)
          : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (
          a.rel === "stylesheet" &&
          typeof a.href == "string" &&
          typeof a.precedence == "string"
        ) {
          e = li(a.href);
          var u = Hr(o).hoistableStyles,
            g = u.get(e);
          if (
            (g ||
              ((o = o.ownerDocument || o),
              (g = {
                type: "stylesheet",
                instance: null,
                count: 0,
                state: { loading: 0, preload: null },
              }),
              u.set(e, g),
              (u = o.querySelector(ls(e))) &&
                !u._p &&
                ((g.instance = u), (g.state.loading = 5)),
              on.has(e) ||
                ((a = {
                  rel: "preload",
                  as: "style",
                  href: a.href,
                  crossOrigin: a.crossOrigin,
                  integrity: a.integrity,
                  media: a.media,
                  hrefLang: a.hrefLang,
                  referrerPolicy: a.referrerPolicy,
                }),
                on.set(e, a),
                u || y1(o, e, a, g.state))),
            t && i === null)
          )
            throw Error(l(528, ""));
          return g;
        }
        if (t && i !== null) throw Error(l(529, ""));
        return null;
      case "script":
        return (
          (t = a.async),
          (a = a.src),
          typeof a == "string" &&
          t &&
          typeof t != "function" &&
          typeof t != "symbol"
            ? ((t = oi(a)),
              (a = Hr(o).hoistableScripts),
              (i = a.get(t)),
              i ||
                ((i = {
                  type: "script",
                  instance: null,
                  count: 0,
                  state: null,
                }),
                a.set(t, i)),
              i)
            : { type: "void", instance: null, count: 0, state: null }
        );
      default:
        throw Error(l(444, e));
    }
  }
  function li(e) {
    return 'href="' + $t(e) + '"';
  }
  function ls(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function Ng(e) {
    return v({}, e, { "data-precedence": e.precedence, precedence: null });
  }
  function y1(e, t, a, i) {
    e.querySelector('link[rel="preload"][as="style"][' + t + "]")
      ? (i.loading = 1)
      : ((t = e.createElement("link")),
        (i.preload = t),
        t.addEventListener("load", function () {
          return (i.loading |= 1);
        }),
        t.addEventListener("error", function () {
          return (i.loading |= 2);
        }),
        xt(t, "link", a),
        ht(t),
        e.head.appendChild(t));
  }
  function oi(e) {
    return '[src="' + $t(e) + '"]';
  }
  function os(e) {
    return "script[async]" + e;
  }
  function zg(e, t, a) {
    if ((t.count++, t.instance === null))
      switch (t.type) {
        case "style":
          var i = e.querySelector('style[data-href~="' + $t(a.href) + '"]');
          if (i) return ((t.instance = i), ht(i), i);
          var o = v({}, a, {
            "data-href": a.href,
            "data-precedence": a.precedence,
            href: null,
            precedence: null,
          });
          return (
            (i = (e.ownerDocument || e).createElement("style")),
            ht(i),
            xt(i, "style", o),
            Bl(i, a.precedence, e),
            (t.instance = i)
          );
        case "stylesheet":
          o = li(a.href);
          var u = e.querySelector(ls(o));
          if (u) return ((t.state.loading |= 4), (t.instance = u), ht(u), u);
          ((i = Ng(a)),
            (o = on.get(o)) && Uu(i, o),
            (u = (e.ownerDocument || e).createElement("link")),
            ht(u));
          var g = u;
          return (
            (g._p = new Promise(function (b, A) {
              ((g.onload = b), (g.onerror = A));
            })),
            xt(u, "link", i),
            (t.state.loading |= 4),
            Bl(u, a.precedence, e),
            (t.instance = u)
          );
        case "script":
          return (
            (u = oi(a.src)),
            (o = e.querySelector(os(u)))
              ? ((t.instance = o), ht(o), o)
              : ((i = a),
                (o = on.get(u)) && ((i = v({}, a)), qu(i, o)),
                (e = e.ownerDocument || e),
                (o = e.createElement("script")),
                ht(o),
                xt(o, "link", i),
                e.head.appendChild(o),
                (t.instance = o))
          );
        case "void":
          return null;
        default:
          throw Error(l(443, t.type));
      }
    else
      t.type === "stylesheet" &&
        (t.state.loading & 4) === 0 &&
        ((i = t.instance), (t.state.loading |= 4), Bl(i, a.precedence, e));
    return t.instance;
  }
  function Bl(e, t, a) {
    for (
      var i = a.querySelectorAll(
          'link[rel="stylesheet"][data-precedence],style[data-precedence]',
        ),
        o = i.length ? i[i.length - 1] : null,
        u = o,
        g = 0;
      g < i.length;
      g++
    ) {
      var b = i[g];
      if (b.dataset.precedence === t) u = b;
      else if (u !== o) break;
    }
    u
      ? u.parentNode.insertBefore(e, u.nextSibling)
      : ((t = a.nodeType === 9 ? a.head : a), t.insertBefore(e, t.firstChild));
  }
  function Uu(e, t) {
    (e.crossOrigin == null && (e.crossOrigin = t.crossOrigin),
      e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy),
      e.title == null && (e.title = t.title));
  }
  function qu(e, t) {
    (e.crossOrigin == null && (e.crossOrigin = t.crossOrigin),
      e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy),
      e.integrity == null && (e.integrity = t.integrity));
  }
  var Ul = null;
  function Bg(e, t, a) {
    if (Ul === null) {
      var i = new Map(),
        o = (Ul = new Map());
      o.set(a, i);
    } else ((o = Ul), (i = o.get(a)), i || ((i = new Map()), o.set(a, i)));
    if (i.has(e)) return i;
    for (
      i.set(e, null), a = a.getElementsByTagName(e), o = 0;
      o < a.length;
      o++
    ) {
      var u = a[o];
      if (
        !(
          u[_i] ||
          u[mt] ||
          (e === "link" && u.getAttribute("rel") === "stylesheet")
        ) &&
        u.namespaceURI !== "http://www.w3.org/2000/svg"
      ) {
        var g = u.getAttribute(t) || "";
        g = e + g;
        var b = i.get(g);
        b ? b.push(u) : i.set(g, [u]);
      }
    }
    return i;
  }
  function Ug(e, t, a) {
    ((e = e.ownerDocument || e),
      e.head.insertBefore(
        a,
        t === "title" ? e.querySelector("head > title") : null,
      ));
  }
  function v1(e, t, a) {
    if (a === 1 || t.itemProp != null) return !1;
    switch (e) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (
          typeof t.precedence != "string" ||
          typeof t.href != "string" ||
          t.href === ""
        )
          break;
        return !0;
      case "link":
        if (
          typeof t.rel != "string" ||
          typeof t.href != "string" ||
          t.href === "" ||
          t.onLoad ||
          t.onError
        )
          break;
        switch (t.rel) {
          case "stylesheet":
            return (
              (e = t.disabled),
              typeof t.precedence == "string" && e == null
            );
          default:
            return !0;
        }
      case "script":
        if (
          t.async &&
          typeof t.async != "function" &&
          typeof t.async != "symbol" &&
          !t.onLoad &&
          !t.onError &&
          t.src &&
          typeof t.src == "string"
        )
          return !0;
    }
    return !1;
  }
  function qg(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function b1(e, t, a, i) {
    if (
      a.type === "stylesheet" &&
      (typeof i.media != "string" || matchMedia(i.media).matches !== !1) &&
      (a.state.loading & 4) === 0
    ) {
      if (a.instance === null) {
        var o = li(i.href),
          u = t.querySelector(ls(o));
        if (u) {
          ((t = u._p),
            t !== null &&
              typeof t == "object" &&
              typeof t.then == "function" &&
              (e.count++, (e = ql.bind(e)), t.then(e, e)),
            (a.state.loading |= 4),
            (a.instance = u),
            ht(u));
          return;
        }
        ((u = t.ownerDocument || t),
          (i = Ng(i)),
          (o = on.get(o)) && Uu(i, o),
          (u = u.createElement("link")),
          ht(u));
        var g = u;
        ((g._p = new Promise(function (b, A) {
          ((g.onload = b), (g.onerror = A));
        })),
          xt(u, "link", i),
          (a.instance = u));
      }
      (e.stylesheets === null && (e.stylesheets = new Map()),
        e.stylesheets.set(a, t),
        (t = a.state.preload) &&
          (a.state.loading & 3) === 0 &&
          (e.count++,
          (a = ql.bind(e)),
          t.addEventListener("load", a),
          t.addEventListener("error", a)));
    }
  }
  var Pu = 0;
  function x1(e, t) {
    return (
      e.stylesheets && e.count === 0 && Ll(e, e.stylesheets),
      0 < e.count || 0 < e.imgCount
        ? function (a) {
            var i = setTimeout(function () {
              if ((e.stylesheets && Ll(e, e.stylesheets), e.unsuspend)) {
                var u = e.unsuspend;
                ((e.unsuspend = null), u());
              }
            }, 6e4 + t);
            0 < e.imgBytes && Pu === 0 && (Pu = 62500 * e1());
            var o = setTimeout(
              function () {
                if (
                  ((e.waitingForImages = !1),
                  e.count === 0 &&
                    (e.stylesheets && Ll(e, e.stylesheets), e.unsuspend))
                ) {
                  var u = e.unsuspend;
                  ((e.unsuspend = null), u());
                }
              },
              (e.imgBytes > Pu ? 50 : 800) + t,
            );
            return (
              (e.unsuspend = a),
              function () {
                ((e.unsuspend = null), clearTimeout(i), clearTimeout(o));
              }
            );
          }
        : null
    );
  }
  function ql() {
    if (
      (this.count--,
      this.count === 0 && (this.imgCount === 0 || !this.waitingForImages))
    ) {
      if (this.stylesheets) Ll(this, this.stylesheets);
      else if (this.unsuspend) {
        var e = this.unsuspend;
        ((this.unsuspend = null), e());
      }
    }
  }
  var Pl = null;
  function Ll(e, t) {
    ((e.stylesheets = null),
      e.unsuspend !== null &&
        (e.count++,
        (Pl = new Map()),
        t.forEach(w1, e),
        (Pl = null),
        ql.call(e)));
  }
  function w1(e, t) {
    if (!(t.state.loading & 4)) {
      var a = Pl.get(e);
      if (a) var i = a.get(null);
      else {
        ((a = new Map()), Pl.set(e, a));
        for (
          var o = e.querySelectorAll(
              "link[data-precedence],style[data-precedence]",
            ),
            u = 0;
          u < o.length;
          u++
        ) {
          var g = o[u];
          (g.nodeName === "LINK" || g.getAttribute("media") !== "not all") &&
            (a.set(g.dataset.precedence, g), (i = g));
        }
        i && a.set(null, i);
      }
      ((o = t.instance),
        (g = o.getAttribute("data-precedence")),
        (u = a.get(g) || i),
        u === i && a.set(null, o),
        a.set(g, o),
        this.count++,
        (i = ql.bind(this)),
        o.addEventListener("load", i),
        o.addEventListener("error", i),
        u
          ? u.parentNode.insertBefore(o, u.nextSibling)
          : ((e = e.nodeType === 9 ? e.head : e),
            e.insertBefore(o, e.firstChild)),
        (t.state.loading |= 4));
    }
  }
  var cs = {
    $$typeof: W,
    Provider: null,
    Consumer: null,
    _currentValue: R,
    _currentValue2: R,
    _threadCount: 0,
  };
  function S1(e, t, a, i, o, u, g, b, A) {
    ((this.tag = 1),
      (this.containerInfo = e),
      (this.pingCache = this.current = this.pendingChildren = null),
      (this.timeoutHandle = -1),
      (this.callbackNode =
        this.next =
        this.pendingContext =
        this.context =
        this.cancelPendingCommit =
          null),
      (this.callbackPriority = 0),
      (this.expirationTimes = ca(-1)),
      (this.entangledLanes =
        this.shellSuspendCounter =
        this.errorRecoveryDisabledLanes =
        this.expiredLanes =
        this.warmLanes =
        this.pingedLanes =
        this.suspendedLanes =
        this.pendingLanes =
          0),
      (this.entanglements = ca(0)),
      (this.hiddenUpdates = ca(null)),
      (this.identifierPrefix = i),
      (this.onUncaughtError = o),
      (this.onCaughtError = u),
      (this.onRecoverableError = g),
      (this.pooledCache = null),
      (this.pooledCacheLanes = 0),
      (this.formState = A),
      (this.incompleteTransitions = new Map()));
  }
  function Pg(e, t, a, i, o, u, g, b, A, M, V, I) {
    return (
      (e = new S1(e, t, a, g, A, M, V, I, b)),
      (t = 1),
      u === !0 && (t |= 24),
      (u = Qt(3, null, null, t)),
      (e.current = u),
      (u.stateNode = e),
      (t = bc()),
      t.refCount++,
      (e.pooledCache = t),
      t.refCount++,
      (u.memoizedState = { element: i, isDehydrated: a, cache: t }),
      Ac(u),
      e
    );
  }
  function Lg(e) {
    return e ? ((e = qr), e) : qr;
  }
  function Qg(e, t, a, i, o, u) {
    ((o = Lg(o)),
      i.context === null ? (i.context = o) : (i.pendingContext = o),
      (i = ya(t)),
      (i.payload = { element: a }),
      (u = u === void 0 ? null : u),
      u !== null && (i.callback = u),
      (a = va(e, i, t)),
      a !== null && (qt(a, e, t), Li(a, e, t)));
  }
  function Gg(e, t) {
    if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
      var a = e.retryLane;
      e.retryLane = a !== 0 && a < t ? a : t;
    }
  }
  function Lu(e, t) {
    (Gg(e, t), (e = e.alternate) && Gg(e, t));
  }
  function Yg(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Wa(e, 67108864);
      (t !== null && qt(t, e, 67108864), Lu(e, 67108864));
    }
  }
  function Kg(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Xt();
      t = Or(t);
      var a = Wa(e, t);
      (a !== null && qt(a, e, t), Lu(e, t));
    }
  }
  var Ql = !0;
  function A1(e, t, a, i) {
    var o = C.T;
    C.T = null;
    var u = U.p;
    try {
      ((U.p = 2), Qu(e, t, a, i));
    } finally {
      ((U.p = u), (C.T = o));
    }
  }
  function _1(e, t, a, i) {
    var o = C.T;
    C.T = null;
    var u = U.p;
    try {
      ((U.p = 8), Qu(e, t, a, i));
    } finally {
      ((U.p = u), (C.T = o));
    }
  }
  function Qu(e, t, a, i) {
    if (Ql) {
      var o = Gu(i);
      if (o === null) (Tu(e, t, i, Gl, a), Xg(e, i));
      else if (C1(o, e, t, a, i)) i.stopPropagation();
      else if ((Xg(e, i), t & 4 && -1 < O1.indexOf(e))) {
        for (; o !== null;) {
          var u = Tr(o);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (((u = u.stateNode), u.current.memoizedState.isDehydrated)) {
                  var g = xn(u.pendingLanes);
                  if (g !== 0) {
                    var b = u;
                    for (b.pendingLanes |= 2, b.entangledLanes |= 2; g;) {
                      var A = 1 << (31 - wt(g));
                      ((b.entanglements[1] |= A), (g &= ~A));
                    }
                    (_n(u), (ze & 6) === 0 && ((Ol = gt() + 500), as(0)));
                  }
                }
                break;
              case 31:
              case 13:
                ((b = Wa(u, 2)), b !== null && qt(b, u, 2), El(), Lu(u, 2));
            }
          if (((u = Gu(i)), u === null && Tu(e, t, i, Gl, a), u === o)) break;
          o = u;
        }
        o !== null && i.stopPropagation();
      } else Tu(e, t, i, null, a);
    }
  }
  function Gu(e) {
    return ((e = Ko(e)), Yu(e));
  }
  var Gl = null;
  function Yu(e) {
    if (((Gl = null), (e = Er(e)), e !== null)) {
      var t = f(e);
      if (t === null) e = null;
      else {
        var a = t.tag;
        if (a === 13) {
          if (((e = d(t)), e !== null)) return e;
          e = null;
        } else if (a === 31) {
          if (((e = h(t)), e !== null)) return e;
          e = null;
        } else if (a === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return ((Gl = e), null);
  }
  function Vg(e) {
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
      case "selectstart":
        return 2;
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
      case "pointerleave":
        return 8;
      case "message":
        switch (No()) {
          case Ga:
            return 2;
          case Ns:
            return 8;
          case Ya:
          case Si:
            return 32;
          case Nn:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Ku = !1,
    Ha = null,
    ja = null,
    ka = null,
    us = new Map(),
    fs = new Map(),
    Ra = [],
    O1 =
      "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
        " ",
      );
  function Xg(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Ha = null;
        break;
      case "dragenter":
      case "dragleave":
        ja = null;
        break;
      case "mouseover":
      case "mouseout":
        ka = null;
        break;
      case "pointerover":
      case "pointerout":
        us.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        fs.delete(t.pointerId);
    }
  }
  function ds(e, t, a, i, o, u) {
    return e === null || e.nativeEvent !== u
      ? ((e = {
          blockedOn: t,
          domEventName: a,
          eventSystemFlags: i,
          nativeEvent: u,
          targetContainers: [o],
        }),
        t !== null && ((t = Tr(t)), t !== null && Yg(t)),
        e)
      : ((e.eventSystemFlags |= i),
        (t = e.targetContainers),
        o !== null && t.indexOf(o) === -1 && t.push(o),
        e);
  }
  function C1(e, t, a, i, o) {
    switch (t) {
      case "focusin":
        return ((Ha = ds(Ha, e, t, a, i, o)), !0);
      case "dragenter":
        return ((ja = ds(ja, e, t, a, i, o)), !0);
      case "mouseover":
        return ((ka = ds(ka, e, t, a, i, o)), !0);
      case "pointerover":
        var u = o.pointerId;
        return (us.set(u, ds(us.get(u) || null, e, t, a, i, o)), !0);
      case "gotpointercapture":
        return (
          (u = o.pointerId),
          fs.set(u, ds(fs.get(u) || null, e, t, a, i, o)),
          !0
        );
    }
    return !1;
  }
  function Zg(e) {
    var t = Er(e.target);
    if (t !== null) {
      var a = f(t);
      if (a !== null) {
        if (((t = a.tag), t === 13)) {
          if (((t = d(a)), t !== null)) {
            ((e.blockedOn = t),
              od(e.priority, function () {
                Kg(a);
              }));
            return;
          }
        } else if (t === 31) {
          if (((t = h(a)), t !== null)) {
            ((e.blockedOn = t),
              od(e.priority, function () {
                Kg(a);
              }));
            return;
          }
        } else if (t === 3 && a.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = a.tag === 3 ? a.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function Yl(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length;) {
      var a = Gu(e.nativeEvent);
      if (a === null) {
        a = e.nativeEvent;
        var i = new a.constructor(a.type, a);
        ((Yo = i), a.target.dispatchEvent(i), (Yo = null));
      } else return ((t = Tr(a)), t !== null && Yg(t), (e.blockedOn = a), !1);
      t.shift();
    }
    return !0;
  }
  function Ig(e, t, a) {
    Yl(e) && a.delete(t);
  }
  function E1() {
    ((Ku = !1),
      Ha !== null && Yl(Ha) && (Ha = null),
      ja !== null && Yl(ja) && (ja = null),
      ka !== null && Yl(ka) && (ka = null),
      us.forEach(Ig),
      fs.forEach(Ig));
  }
  function Kl(e, t) {
    e.blockedOn === t &&
      ((e.blockedOn = null),
      Ku ||
        ((Ku = !0),
        n.unstable_scheduleCallback(n.unstable_NormalPriority, E1)));
  }
  var Vl = null;
  function Fg(e) {
    Vl !== e &&
      ((Vl = e),
      n.unstable_scheduleCallback(n.unstable_NormalPriority, function () {
        Vl === e && (Vl = null);
        for (var t = 0; t < e.length; t += 3) {
          var a = e[t],
            i = e[t + 1],
            o = e[t + 2];
          if (typeof i != "function") {
            if (Yu(i || a) === null) continue;
            break;
          }
          var u = Tr(a);
          u !== null &&
            (e.splice(t, 3),
            (t -= 3),
            Gc(u, { pending: !0, data: o, method: a.method, action: i }, i, o));
        }
      }));
  }
  function ci(e) {
    function t(A) {
      return Kl(A, e);
    }
    (Ha !== null && Kl(Ha, e),
      ja !== null && Kl(ja, e),
      ka !== null && Kl(ka, e),
      us.forEach(t),
      fs.forEach(t));
    for (var a = 0; a < Ra.length; a++) {
      var i = Ra[a];
      i.blockedOn === e && (i.blockedOn = null);
    }
    for (; 0 < Ra.length && ((a = Ra[0]), a.blockedOn === null);)
      (Zg(a), a.blockedOn === null && Ra.shift());
    if (((a = (e.ownerDocument || e).$$reactFormReplay), a != null))
      for (i = 0; i < a.length; i += 3) {
        var o = a[i],
          u = a[i + 1],
          g = o[Dt] || null;
        if (typeof u == "function") g || Fg(a);
        else if (g) {
          var b = null;
          if (u && u.hasAttribute("formAction")) {
            if (((o = u), (g = u[Dt] || null))) b = g.formAction;
            else if (Yu(o) !== null) continue;
          } else b = g.action;
          (typeof b == "function" ? (a[i + 1] = b) : (a.splice(i, 3), (i -= 3)),
            Fg(a));
        }
      }
  }
  function Jg() {
    function e(u) {
      u.canIntercept &&
        u.info === "react-transition" &&
        u.intercept({
          handler: function () {
            return new Promise(function (g) {
              return (o = g);
            });
          },
          focusReset: "manual",
          scroll: "manual",
        });
    }
    function t() {
      (o !== null && (o(), (o = null)), i || setTimeout(a, 20));
    }
    function a() {
      if (!i && !navigation.transition) {
        var u = navigation.currentEntry;
        u &&
          u.url != null &&
          navigation.navigate(u.url, {
            state: u.getState(),
            info: "react-transition",
            history: "replace",
          });
      }
    }
    if (typeof navigation == "object") {
      var i = !1,
        o = null;
      return (
        navigation.addEventListener("navigate", e),
        navigation.addEventListener("navigatesuccess", t),
        navigation.addEventListener("navigateerror", t),
        setTimeout(a, 100),
        function () {
          ((i = !0),
            navigation.removeEventListener("navigate", e),
            navigation.removeEventListener("navigatesuccess", t),
            navigation.removeEventListener("navigateerror", t),
            o !== null && (o(), (o = null)));
        }
      );
    }
  }
  function Vu(e) {
    this._internalRoot = e;
  }
  ((Xl.prototype.render = Vu.prototype.render =
    function (e) {
      var t = this._internalRoot;
      if (t === null) throw Error(l(409));
      var a = t.current,
        i = Xt();
      Qg(a, i, e, t, null, null);
    }),
    (Xl.prototype.unmount = Vu.prototype.unmount =
      function () {
        var e = this._internalRoot;
        if (e !== null) {
          this._internalRoot = null;
          var t = e.containerInfo;
          (Qg(e.current, 2, null, e, null, null), El(), (t[Cr] = null));
        }
      }));
  function Xl(e) {
    this._internalRoot = e;
  }
  Xl.prototype.unstable_scheduleHydration = function (e) {
    if (e) {
      var t = Bo();
      e = { blockedOn: null, target: e, priority: t };
      for (var a = 0; a < Ra.length && t !== 0 && t < Ra[a].priority; a++);
      (Ra.splice(a, 0, e), a === 0 && Zg(e));
    }
  };
  var Wg = r.version;
  if (Wg !== "19.2.1") throw Error(l(527, Wg, "19.2.1"));
  U.findDOMNode = function (e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function"
        ? Error(l(188))
        : ((e = Object.keys(e).join(",")), Error(l(268, e)));
    return (
      (e = m(t)),
      (e = e !== null ? x(e) : null),
      (e = e === null ? null : e.stateNode),
      e
    );
  };
  var T1 = {
    bundleType: 0,
    version: "19.2.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: C,
    reconcilerVersion: "19.2.1",
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Zl = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Zl.isDisabled && Zl.supportsFiber)
      try {
        ((Ka = Zl.inject(T1)), (Ot = Zl));
      } catch {}
  }
  return (
    (gs.createRoot = function (e, t) {
      if (!c(e)) throw Error(l(299));
      var a = !1,
        i = "",
        o = ip,
        u = sp,
        g = lp;
      return (
        t != null &&
          (t.unstable_strictMode === !0 && (a = !0),
          t.identifierPrefix !== void 0 && (i = t.identifierPrefix),
          t.onUncaughtError !== void 0 && (o = t.onUncaughtError),
          t.onCaughtError !== void 0 && (u = t.onCaughtError),
          t.onRecoverableError !== void 0 && (g = t.onRecoverableError)),
        (t = Pg(e, 1, !1, null, null, a, i, null, o, u, g, Jg)),
        (e[Cr] = t.current),
        Eu(e),
        new Vu(t)
      );
    }),
    (gs.hydrateRoot = function (e, t, a) {
      if (!c(e)) throw Error(l(299));
      var i = !1,
        o = "",
        u = ip,
        g = sp,
        b = lp,
        A = null;
      return (
        a != null &&
          (a.unstable_strictMode === !0 && (i = !0),
          a.identifierPrefix !== void 0 && (o = a.identifierPrefix),
          a.onUncaughtError !== void 0 && (u = a.onUncaughtError),
          a.onCaughtError !== void 0 && (g = a.onCaughtError),
          a.onRecoverableError !== void 0 && (b = a.onRecoverableError),
          a.formState !== void 0 && (A = a.formState)),
        (t = Pg(e, 1, !0, t, a ?? null, i, o, A, u, g, b, Jg)),
        (t.context = Lg(null)),
        (a = t.current),
        (i = Xt()),
        (i = Or(i)),
        (o = ya(i)),
        (o.callback = null),
        va(a, o, i),
        (a = i),
        (t.current.lanes = a),
        Ze(t, a),
        _n(t),
        (e[Cr] = t.current),
        Eu(e),
        new Xl(t)
      );
    }),
    (gs.version = "19.2.1"),
    gs
  );
}
var _m;
function Vw() {
  if (_m) return $u.exports;
  _m = 1;
  function n() {
    if (!(
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
    ))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
      } catch (r) {
        console.error(r);
      }
  }
  return (n(), ($u.exports = Kw()), $u.exports);
}
var Xw = Vw(),
  Zw = (function () {
    function n() {
      ((this.keyToValue = new Map()), (this.valueToKey = new Map()));
    }
    return (
      (n.prototype.set = function (r, s) {
        (this.keyToValue.set(r, s), this.valueToKey.set(s, r));
      }),
      (n.prototype.getByKey = function (r) {
        return this.keyToValue.get(r);
      }),
      (n.prototype.getByValue = function (r) {
        return this.valueToKey.get(r);
      }),
      (n.prototype.clear = function () {
        (this.keyToValue.clear(), this.valueToKey.clear());
      }),
      n
    );
  })(),
  $0 = (function () {
    function n(r) {
      ((this.generateIdentifier = r), (this.kv = new Zw()));
    }
    return (
      (n.prototype.register = function (r, s) {
        this.kv.getByValue(r) ||
          (s || (s = this.generateIdentifier(r)), this.kv.set(s, r));
      }),
      (n.prototype.clear = function () {
        this.kv.clear();
      }),
      (n.prototype.getIdentifier = function (r) {
        return this.kv.getByValue(r);
      }),
      (n.prototype.getValue = function (r) {
        return this.kv.getByKey(r);
      }),
      n
    );
  })(),
  Iw = (function () {
    var n = function (r, s) {
      return (
        (n =
          Object.setPrototypeOf ||
          ({ __proto__: [] } instanceof Array &&
            function (l, c) {
              l.__proto__ = c;
            }) ||
          function (l, c) {
            for (var f in c)
              Object.prototype.hasOwnProperty.call(c, f) && (l[f] = c[f]);
          }),
        n(r, s)
      );
    };
    return function (r, s) {
      if (typeof s != "function" && s !== null)
        throw new TypeError(
          "Class extends value " + String(s) + " is not a constructor or null",
        );
      n(r, s);
      function l() {
        this.constructor = r;
      }
      r.prototype =
        s === null ? Object.create(s) : ((l.prototype = s.prototype), new l());
    };
  })(),
  Fw = (function (n) {
    Iw(r, n);
    function r() {
      var s =
        n.call(this, function (l) {
          return l.name;
        }) || this;
      return ((s.classToAllowedProps = new Map()), s);
    }
    return (
      (r.prototype.register = function (s, l) {
        typeof l == "object"
          ? (l.allowProps && this.classToAllowedProps.set(s, l.allowProps),
            n.prototype.register.call(this, s, l.identifier))
          : n.prototype.register.call(this, s, l);
      }),
      (r.prototype.getAllowedProps = function (s) {
        return this.classToAllowedProps.get(s);
      }),
      r
    );
  })($0),
  Jw = function (n, r) {
    var s = typeof Symbol == "function" && n[Symbol.iterator];
    if (!s) return n;
    var l = s.call(n),
      c,
      f = [],
      d;
    try {
      for (; (r === void 0 || r-- > 0) && !(c = l.next()).done;)
        f.push(c.value);
    } catch (h) {
      d = { error: h };
    } finally {
      try {
        c && !c.done && (s = l.return) && s.call(l);
      } finally {
        if (d) throw d.error;
      }
    }
    return f;
  };
function Ww(n) {
  if ("values" in Object) return Object.values(n);
  var r = [];
  for (var s in n) n.hasOwnProperty(s) && r.push(n[s]);
  return r;
}
function $w(n, r) {
  var s = Ww(n);
  if ("find" in s) return s.find(r);
  for (var l = s, c = 0; c < l.length; c++) {
    var f = l[c];
    if (r(f)) return f;
  }
}
function gi(n, r) {
  Object.entries(n).forEach(function (s) {
    var l = Jw(s, 2),
      c = l[0],
      f = l[1];
    return r(f, c);
  });
}
function oo(n, r) {
  return n.indexOf(r) !== -1;
}
function Om(n, r) {
  for (var s = 0; s < n.length; s++) {
    var l = n[s];
    if (r(l)) return l;
  }
}
var e2 = (function () {
    function n() {
      this.transfomers = {};
    }
    return (
      (n.prototype.register = function (r) {
        this.transfomers[r.name] = r;
      }),
      (n.prototype.findApplicable = function (r) {
        return $w(this.transfomers, function (s) {
          return s.isApplicable(r);
        });
      }),
      (n.prototype.findByName = function (r) {
        return this.transfomers[r];
      }),
      n
    );
  })(),
  t2 = function (n) {
    return Object.prototype.toString.call(n).slice(8, -1);
  },
  ey = function (n) {
    return typeof n > "u";
  },
  n2 = function (n) {
    return n === null;
  },
  As = function (n) {
    return typeof n != "object" || n === null || n === Object.prototype
      ? !1
      : Object.getPrototypeOf(n) === null
        ? !0
        : Object.getPrototypeOf(n) === Object.prototype;
  },
  _f = function (n) {
    return As(n) && Object.keys(n).length === 0;
  },
  qa = function (n) {
    return Array.isArray(n);
  },
  a2 = function (n) {
    return typeof n == "string";
  },
  r2 = function (n) {
    return typeof n == "number" && !isNaN(n);
  },
  i2 = function (n) {
    return typeof n == "boolean";
  },
  s2 = function (n) {
    return n instanceof RegExp;
  },
  _s = function (n) {
    return n instanceof Map;
  },
  Os = function (n) {
    return n instanceof Set;
  },
  ty = function (n) {
    return t2(n) === "Symbol";
  },
  l2 = function (n) {
    return n instanceof Date && !isNaN(n.valueOf());
  },
  o2 = function (n) {
    return n instanceof Error;
  },
  Cm = function (n) {
    return typeof n == "number" && isNaN(n);
  },
  c2 = function (n) {
    return i2(n) || n2(n) || ey(n) || r2(n) || a2(n) || ty(n);
  },
  u2 = function (n) {
    return typeof n == "bigint";
  },
  f2 = function (n) {
    return n === 1 / 0 || n === -1 / 0;
  },
  d2 = function (n) {
    return ArrayBuffer.isView(n) && !(n instanceof DataView);
  },
  h2 = function (n) {
    return n instanceof URL;
  },
  ny = function (n) {
    return n.replace(/\./g, "\\.");
  },
  af = function (n) {
    return n.map(String).map(ny).join(".");
  },
  bs = function (n) {
    for (var r = [], s = "", l = 0; l < n.length; l++) {
      var c = n.charAt(l),
        f = c === "\\" && n.charAt(l + 1) === ".";
      if (f) {
        ((s += "."), l++);
        continue;
      }
      var d = c === ".";
      if (d) {
        (r.push(s), (s = ""));
        continue;
      }
      s += c;
    }
    var h = s;
    return (r.push(h), r);
  },
  Of = function () {
    return (
      (Of =
        Object.assign ||
        function (n) {
          for (var r, s = 1, l = arguments.length; s < l; s++) {
            r = arguments[s];
            for (var c in r)
              Object.prototype.hasOwnProperty.call(r, c) && (n[c] = r[c]);
          }
          return n;
        }),
      Of.apply(this, arguments)
    );
  },
  Cf = function (n, r) {
    var s = typeof Symbol == "function" && n[Symbol.iterator];
    if (!s) return n;
    var l = s.call(n),
      c,
      f = [],
      d;
    try {
      for (; (r === void 0 || r-- > 0) && !(c = l.next()).done;)
        f.push(c.value);
    } catch (h) {
      d = { error: h };
    } finally {
      try {
        c && !c.done && (s = l.return) && s.call(l);
      } finally {
        if (d) throw d.error;
      }
    }
    return f;
  },
  Ef = function (n, r) {
    for (var s = 0, l = r.length, c = n.length; s < l; s++, c++) n[c] = r[s];
    return n;
  };
function On(n, r, s, l) {
  return { isApplicable: n, annotation: r, transform: s, untransform: l };
}
var ay = [
  On(
    ey,
    "undefined",
    function () {
      return null;
    },
    function () {},
  ),
  On(
    u2,
    "bigint",
    function (n) {
      return n.toString();
    },
    function (n) {
      return typeof BigInt < "u"
        ? BigInt(n)
        : (console.error("Please add a BigInt polyfill."), n);
    },
  ),
  On(
    l2,
    "Date",
    function (n) {
      return n.toISOString();
    },
    function (n) {
      return new Date(n);
    },
  ),
  On(
    o2,
    "Error",
    function (n, r) {
      var s = { name: n.name, message: n.message };
      return (
        r.allowedErrorProps.forEach(function (l) {
          s[l] = n[l];
        }),
        s
      );
    },
    function (n, r) {
      var s = new Error(n.message);
      return (
        (s.name = n.name),
        (s.stack = n.stack),
        r.allowedErrorProps.forEach(function (l) {
          s[l] = n[l];
        }),
        s
      );
    },
  ),
  On(
    s2,
    "regexp",
    function (n) {
      return "" + n;
    },
    function (n) {
      var r = n.slice(1, n.lastIndexOf("/")),
        s = n.slice(n.lastIndexOf("/") + 1);
      return new RegExp(r, s);
    },
  ),
  On(
    Os,
    "set",
    function (n) {
      return Ef([], Cf(n.values()));
    },
    function (n) {
      return new Set(n);
    },
  ),
  On(
    _s,
    "map",
    function (n) {
      return Ef([], Cf(n.entries()));
    },
    function (n) {
      return new Map(n);
    },
  ),
  On(
    function (n) {
      return Cm(n) || f2(n);
    },
    "number",
    function (n) {
      return Cm(n) ? "NaN" : n > 0 ? "Infinity" : "-Infinity";
    },
    Number,
  ),
  On(
    function (n) {
      return n === 0 && 1 / n === -1 / 0;
    },
    "number",
    function () {
      return "-0";
    },
    Number,
  ),
  On(
    h2,
    "URL",
    function (n) {
      return n.toString();
    },
    function (n) {
      return new URL(n);
    },
  ),
];
function Oo(n, r, s, l) {
  return { isApplicable: n, annotation: r, transform: s, untransform: l };
}
var ry = Oo(
    function (n, r) {
      if (ty(n)) {
        var s = !!r.symbolRegistry.getIdentifier(n);
        return s;
      }
      return !1;
    },
    function (n, r) {
      var s = r.symbolRegistry.getIdentifier(n);
      return ["symbol", s];
    },
    function (n) {
      return n.description;
    },
    function (n, r, s) {
      var l = s.symbolRegistry.getValue(r[1]);
      if (!l) throw new Error("Trying to deserialize unknown symbol");
      return l;
    },
  ),
  p2 = [
    Int8Array,
    Uint8Array,
    Int16Array,
    Uint16Array,
    Int32Array,
    Uint32Array,
    Float32Array,
    Float64Array,
    Uint8ClampedArray,
  ].reduce(function (n, r) {
    return ((n[r.name] = r), n);
  }, {}),
  iy = Oo(
    d2,
    function (n) {
      return ["typed-array", n.constructor.name];
    },
    function (n) {
      return Ef([], Cf(n));
    },
    function (n, r) {
      var s = p2[r[1]];
      if (!s) throw new Error("Trying to deserialize unknown typed array");
      return new s(n);
    },
  );
function sy(n, r) {
  if (n?.constructor) {
    var s = !!r.classRegistry.getIdentifier(n.constructor);
    return s;
  }
  return !1;
}
var ly = Oo(
    sy,
    function (n, r) {
      var s = r.classRegistry.getIdentifier(n.constructor);
      return ["class", s];
    },
    function (n, r) {
      var s = r.classRegistry.getAllowedProps(n.constructor);
      if (!s) return Of({}, n);
      var l = {};
      return (
        s.forEach(function (c) {
          l[c] = n[c];
        }),
        l
      );
    },
    function (n, r, s) {
      var l = s.classRegistry.getValue(r[1]);
      if (!l)
        throw new Error(
          "Trying to deserialize unknown class - check https://github.com/blitz-js/superjson/issues/116#issuecomment-773996564",
        );
      return Object.assign(Object.create(l.prototype), n);
    },
  ),
  oy = Oo(
    function (n, r) {
      return !!r.customTransformerRegistry.findApplicable(n);
    },
    function (n, r) {
      var s = r.customTransformerRegistry.findApplicable(n);
      return ["custom", s.name];
    },
    function (n, r) {
      var s = r.customTransformerRegistry.findApplicable(n);
      return s.serialize(n);
    },
    function (n, r, s) {
      var l = s.customTransformerRegistry.findByName(r[1]);
      if (!l) throw new Error("Trying to deserialize unknown custom value");
      return l.deserialize(n);
    },
  ),
  g2 = [ly, ry, oy, iy],
  Em = function (n, r) {
    var s = Om(g2, function (c) {
      return c.isApplicable(n, r);
    });
    if (s) return { value: s.transform(n, r), type: s.annotation(n, r) };
    var l = Om(ay, function (c) {
      return c.isApplicable(n, r);
    });
    if (l) return { value: l.transform(n, r), type: l.annotation };
  },
  cy = {};
ay.forEach(function (n) {
  cy[n.annotation] = n;
});
var m2 = function (n, r, s) {
    if (qa(r))
      switch (r[0]) {
        case "symbol":
          return ry.untransform(n, r, s);
        case "class":
          return ly.untransform(n, r, s);
        case "custom":
          return oy.untransform(n, r, s);
        case "typed-array":
          return iy.untransform(n, r, s);
        default:
          throw new Error("Unknown transformation: " + r);
      }
    else {
      var l = cy[r];
      if (!l) throw new Error("Unknown transformation: " + r);
      return l.untransform(n, s);
    }
  },
  hi = function (n, r) {
    for (var s = n.keys(); r > 0;) (s.next(), r--);
    return s.next().value;
  };
function uy(n) {
  if (oo(n, "__proto__"))
    throw new Error("__proto__ is not allowed as a property");
  if (oo(n, "prototype"))
    throw new Error("prototype is not allowed as a property");
  if (oo(n, "constructor"))
    throw new Error("constructor is not allowed as a property");
}
var y2 = function (n, r) {
    uy(r);
    for (var s = 0; s < r.length; s++) {
      var l = r[s];
      if (Os(n)) n = hi(n, +l);
      else if (_s(n)) {
        var c = +l,
          f = +r[++s] == 0 ? "key" : "value",
          d = hi(n, c);
        switch (f) {
          case "key":
            n = d;
            break;
          case "value":
            n = n.get(d);
            break;
        }
      } else n = n[l];
    }
    return n;
  },
  Tf = function (n, r, s) {
    if ((uy(r), r.length === 0)) return s(n);
    for (var l = n, c = 0; c < r.length - 1; c++) {
      var f = r[c];
      if (qa(l)) {
        var d = +f;
        l = l[d];
      } else if (As(l)) l = l[f];
      else if (Os(l)) {
        var h = +f;
        l = hi(l, h);
      } else if (_s(l)) {
        var p = c === r.length - 2;
        if (p) break;
        var h = +f,
          m = +r[++c] == 0 ? "key" : "value",
          x = hi(l, h);
        switch (m) {
          case "key":
            l = x;
            break;
          case "value":
            l = l.get(x);
            break;
        }
      }
    }
    var v = r[r.length - 1];
    if ((qa(l) ? (l[+v] = s(l[+v])) : As(l) && (l[v] = s(l[v])), Os(l))) {
      var w = hi(l, +v),
        _ = s(w);
      w !== _ && (l.delete(w), l.add(_));
    }
    if (_s(l)) {
      var h = +r[r.length - 2],
        H = hi(l, h),
        m = +v == 0 ? "key" : "value";
      switch (m) {
        case "key": {
          var O = s(H);
          (l.set(O, l.get(H)), O !== H && l.delete(H));
          break;
        }
        case "value": {
          l.set(H, s(l.get(H)));
          break;
        }
      }
    }
    return n;
  },
  na = function (n, r) {
    var s = typeof Symbol == "function" && n[Symbol.iterator];
    if (!s) return n;
    var l = s.call(n),
      c,
      f = [],
      d;
    try {
      for (; (r === void 0 || r-- > 0) && !(c = l.next()).done;)
        f.push(c.value);
    } catch (h) {
      d = { error: h };
    } finally {
      try {
        c && !c.done && (s = l.return) && s.call(l);
      } finally {
        if (d) throw d.error;
      }
    }
    return f;
  },
  za = function (n, r) {
    for (var s = 0, l = r.length, c = n.length; s < l; s++, c++) n[c] = r[s];
    return n;
  };
function Hf(n, r, s) {
  if ((s === void 0 && (s = []), !!n)) {
    if (!qa(n)) {
      gi(n, function (d, h) {
        return Hf(d, r, za(za([], na(s)), na(bs(h))));
      });
      return;
    }
    var l = na(n, 2),
      c = l[0],
      f = l[1];
    (f &&
      gi(f, function (d, h) {
        Hf(d, r, za(za([], na(s)), na(bs(h))));
      }),
      r(c, s));
  }
}
function v2(n, r, s) {
  return (
    Hf(r, function (l, c) {
      n = Tf(n, c, function (f) {
        return m2(f, l, s);
      });
    }),
    n
  );
}
function b2(n, r) {
  function s(d, h) {
    var p = y2(n, bs(h));
    d.map(bs).forEach(function (m) {
      n = Tf(n, m, function () {
        return p;
      });
    });
  }
  if (qa(r)) {
    var l = na(r, 2),
      c = l[0],
      f = l[1];
    (c.forEach(function (d) {
      n = Tf(n, bs(d), function () {
        return n;
      });
    }),
      f && gi(f, s));
  } else gi(r, s);
  return n;
}
var x2 = function (n, r) {
  return As(n) || qa(n) || _s(n) || Os(n) || sy(n, r);
};
function w2(n, r, s) {
  var l = s.get(n);
  l ? l.push(r) : s.set(n, [r]);
}
function S2(n, r) {
  var s = {},
    l = void 0;
  return (
    n.forEach(function (c) {
      if (!(c.length <= 1)) {
        r ||
          (c = c
            .map(function (p) {
              return p.map(String);
            })
            .sort(function (p, m) {
              return p.length - m.length;
            }));
        var f = na(c),
          d = f[0],
          h = f.slice(1);
        d.length === 0 ? (l = h.map(af)) : (s[af(d)] = h.map(af));
      }
    }),
    l ? (_f(s) ? [l] : [l, s]) : _f(s) ? void 0 : s
  );
}
var fy = function (n, r, s, l, c, f, d) {
  var h;
  (c === void 0 && (c = []),
    f === void 0 && (f = []),
    d === void 0 && (d = new Map()));
  var p = c2(n);
  if (!p) {
    w2(n, c, r);
    var m = d.get(n);
    if (m) return l ? { transformedValue: null } : m;
  }
  if (!x2(n, s)) {
    var x = Em(n, s),
      v = x
        ? { transformedValue: x.value, annotations: [x.type] }
        : { transformedValue: n };
    return (p || d.set(n, v), v);
  }
  if (oo(f, n)) return { transformedValue: null };
  var w = Em(n, s),
    _ = (h = w?.value) !== null && h !== void 0 ? h : n,
    H = qa(_) ? [] : {},
    O = {};
  gi(_, function (q, F) {
    var W = fy(q, r, s, l, za(za([], na(c)), [F]), za(za([], na(f)), [n]), d);
    ((H[F] = W.transformedValue),
      qa(W.annotations)
        ? (O[F] = W.annotations)
        : As(W.annotations) &&
          gi(W.annotations, function (te, K) {
            O[ny(F) + "." + K] = te;
          }));
  });
  var B = _f(O)
    ? { transformedValue: H, annotations: w ? [w.type] : void 0 }
    : { transformedValue: H, annotations: w ? [w.type, O] : O };
  return (p || d.set(n, B), B);
};
function dy(n) {
  return Object.prototype.toString.call(n).slice(8, -1);
}
function Tm(n) {
  return dy(n) === "Array";
}
function A2(n) {
  if (dy(n) !== "Object") return !1;
  const r = Object.getPrototypeOf(n);
  return !!r && r.constructor === Object && r === Object.prototype;
}
function _2(n, r, s, l, c) {
  const f = {}.propertyIsEnumerable.call(l, r) ? "enumerable" : "nonenumerable";
  (f === "enumerable" && (n[r] = s),
    c &&
      f === "nonenumerable" &&
      Object.defineProperty(n, r, {
        value: s,
        enumerable: !1,
        writable: !0,
        configurable: !0,
      }));
}
function jf(n, r = {}) {
  if (Tm(n)) return n.map((c) => jf(c, r));
  if (!A2(n)) return n;
  const s = Object.getOwnPropertyNames(n),
    l = Object.getOwnPropertySymbols(n);
  return [...s, ...l].reduce((c, f) => {
    if (Tm(r.props) && !r.props.includes(f)) return c;
    const d = n[f],
      h = jf(d, r);
    return (_2(c, f, h, n, r.nonenumerable), c);
  }, {});
}
var hr = function () {
    return (
      (hr =
        Object.assign ||
        function (n) {
          for (var r, s = 1, l = arguments.length; s < l; s++) {
            r = arguments[s];
            for (var c in r)
              Object.prototype.hasOwnProperty.call(r, c) && (n[c] = r[c]);
          }
          return n;
        }),
      hr.apply(this, arguments)
    );
  },
  O2 = function (n, r) {
    var s = typeof Symbol == "function" && n[Symbol.iterator];
    if (!s) return n;
    var l = s.call(n),
      c,
      f = [],
      d;
    try {
      for (; (r === void 0 || r-- > 0) && !(c = l.next()).done;)
        f.push(c.value);
    } catch (h) {
      d = { error: h };
    } finally {
      try {
        c && !c.done && (s = l.return) && s.call(l);
      } finally {
        if (d) throw d.error;
      }
    }
    return f;
  },
  C2 = function (n, r) {
    for (var s = 0, l = r.length, c = n.length; s < l; s++, c++) n[c] = r[s];
    return n;
  },
  ia = (function () {
    function n(r) {
      var s = r === void 0 ? {} : r,
        l = s.dedupe,
        c = l === void 0 ? !1 : l;
      ((this.classRegistry = new Fw()),
        (this.symbolRegistry = new $0(function (f) {
          var d;
          return (d = f.description) !== null && d !== void 0 ? d : "";
        })),
        (this.customTransformerRegistry = new e2()),
        (this.allowedErrorProps = []),
        (this.dedupe = c));
    }
    return (
      (n.prototype.serialize = function (r) {
        var s = new Map(),
          l = fy(r, s, this, this.dedupe),
          c = { json: l.transformedValue };
        l.annotations &&
          (c.meta = hr(hr({}, c.meta), { values: l.annotations }));
        var f = S2(s, this.dedupe);
        return (
          f && (c.meta = hr(hr({}, c.meta), { referentialEqualities: f })),
          c
        );
      }),
      (n.prototype.deserialize = function (r) {
        var s = r.json,
          l = r.meta,
          c = jf(s);
        return (
          l?.values && (c = v2(c, l.values, this)),
          l?.referentialEqualities && (c = b2(c, l.referentialEqualities)),
          c
        );
      }),
      (n.prototype.stringify = function (r) {
        return JSON.stringify(this.serialize(r));
      }),
      (n.prototype.parse = function (r) {
        return this.deserialize(JSON.parse(r));
      }),
      (n.prototype.registerClass = function (r, s) {
        this.classRegistry.register(r, s);
      }),
      (n.prototype.registerSymbol = function (r, s) {
        this.symbolRegistry.register(r, s);
      }),
      (n.prototype.registerCustom = function (r, s) {
        this.customTransformerRegistry.register(hr({ name: s }, r));
      }),
      (n.prototype.allowErrorProps = function () {
        for (var r, s = [], l = 0; l < arguments.length; l++)
          s[l] = arguments[l];
        (r = this.allowedErrorProps).push.apply(r, C2([], O2(s)));
      }),
      (n.defaultInstance = new n()),
      (n.serialize = n.defaultInstance.serialize.bind(n.defaultInstance)),
      (n.deserialize = n.defaultInstance.deserialize.bind(n.defaultInstance)),
      (n.stringify = n.defaultInstance.stringify.bind(n.defaultInstance)),
      (n.parse = n.defaultInstance.parse.bind(n.defaultInstance)),
      (n.registerClass = n.defaultInstance.registerClass.bind(
        n.defaultInstance,
      )),
      (n.registerSymbol = n.defaultInstance.registerSymbol.bind(
        n.defaultInstance,
      )),
      (n.registerCustom = n.defaultInstance.registerCustom.bind(
        n.defaultInstance,
      )),
      (n.allowErrorProps = n.defaultInstance.allowErrorProps.bind(
        n.defaultInstance,
      )),
      n
    );
  })();
ia.serialize;
ia.deserialize;
ia.stringify;
ia.parse;
ia.registerClass;
ia.registerCustom;
ia.registerSymbol;
ia.allowErrorProps;
var E2 = (n, r, s, l, c, f, d, h) => {
    let p = document.documentElement,
      m = ["light", "dark"];
    function x(_) {
      ((Array.isArray(n) ? n : [n]).forEach((H) => {
        let O = H === "class",
          B = O && f ? c.map((q) => f[q] || q) : c;
        O
          ? (p.classList.remove(...B), p.classList.add(f && f[_] ? f[_] : _))
          : p.setAttribute(H, _);
      }),
        v(_));
    }
    function v(_) {
      h && m.includes(_) && (p.style.colorScheme = _);
    }
    function w() {
      return window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
    }
    if (l) x(l);
    else
      try {
        let _ = localStorage.getItem(r) || s,
          H = d && _ === "system" ? w() : _;
        x(H);
      } catch {}
  },
  T2 = E.createContext(void 0),
  H2 = { setTheme: (n) => {}, themes: [] },
  j2 = () => {
    var n;
    return (n = E.useContext(T2)) != null ? n : H2;
  };
E.memo(
  ({
    forcedTheme: n,
    storageKey: r,
    attribute: s,
    enableSystem: l,
    enableColorScheme: c,
    defaultTheme: f,
    value: d,
    themes: h,
    nonce: p,
    scriptProps: m,
  }) => {
    let x = JSON.stringify([s, r, f, n, h, d, l, c]).slice(1, -1);
    return E.createElement("script", {
      ...m,
      suppressHydrationWarning: !0,
      nonce: typeof window > "u" ? p : "",
      dangerouslySetInnerHTML: { __html: `(${E2.toString()})(${x})` },
    });
  },
);
var Ff = W0();
const k2 = u0(Ff);
function R2(n) {
  if (typeof document > "u") return;
  let r = document.head || document.getElementsByTagName("head")[0],
    s = document.createElement("style");
  ((s.type = "text/css"),
    r.appendChild(s),
    s.styleSheet
      ? (s.styleSheet.cssText = n)
      : s.appendChild(document.createTextNode(n)));
}
const D2 = (n) => {
    switch (n) {
      case "success":
        return z2;
      case "info":
        return U2;
      case "warning":
        return B2;
      case "error":
        return q2;
      default:
        return null;
    }
  },
  M2 = Array(12).fill(0),
  N2 = ({ visible: n, className: r }) =>
    re.createElement(
      "div",
      {
        className: ["sonner-loading-wrapper", r].filter(Boolean).join(" "),
        "data-visible": n,
      },
      re.createElement(
        "div",
        { className: "sonner-spinner" },
        M2.map((s, l) =>
          re.createElement("div", {
            className: "sonner-loading-bar",
            key: `spinner-bar-${l}`,
          }),
        ),
      ),
    ),
  z2 = re.createElement(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 20 20",
      fill: "currentColor",
      height: "20",
      width: "20",
    },
    re.createElement("path", {
      fillRule: "evenodd",
      d: "M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z",
      clipRule: "evenodd",
    }),
  ),
  B2 = re.createElement(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 24 24",
      fill: "currentColor",
      height: "20",
      width: "20",
    },
    re.createElement("path", {
      fillRule: "evenodd",
      d: "M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z",
      clipRule: "evenodd",
    }),
  ),
  U2 = re.createElement(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 20 20",
      fill: "currentColor",
      height: "20",
      width: "20",
    },
    re.createElement("path", {
      fillRule: "evenodd",
      d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z",
      clipRule: "evenodd",
    }),
  ),
  q2 = re.createElement(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 20 20",
      fill: "currentColor",
      height: "20",
      width: "20",
    },
    re.createElement("path", {
      fillRule: "evenodd",
      d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z",
      clipRule: "evenodd",
    }),
  ),
  P2 = re.createElement(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      width: "12",
      height: "12",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.5",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    },
    re.createElement("line", { x1: "18", y1: "6", x2: "6", y2: "18" }),
    re.createElement("line", { x1: "6", y1: "6", x2: "18", y2: "18" }),
  ),
  L2 = () => {
    const [n, r] = re.useState(document.hidden);
    return (
      re.useEffect(() => {
        const s = () => {
          r(document.hidden);
        };
        return (
          document.addEventListener("visibilitychange", s),
          () => window.removeEventListener("visibilitychange", s)
        );
      }, []),
      n
    );
  };
let kf = 1;
class Q2 {
  constructor() {
    ((this.subscribe = (r) => (
      this.subscribers.push(r),
      () => {
        const s = this.subscribers.indexOf(r);
        this.subscribers.splice(s, 1);
      }
    )),
      (this.publish = (r) => {
        this.subscribers.forEach((s) => s(r));
      }),
      (this.addToast = (r) => {
        (this.publish(r), (this.toasts = [...this.toasts, r]));
      }),
      (this.create = (r) => {
        var s;
        const { message: l, ...c } = r,
          f =
            typeof r?.id == "number" ||
            ((s = r.id) == null ? void 0 : s.length) > 0
              ? r.id
              : kf++,
          d = this.toasts.find((p) => p.id === f),
          h = r.dismissible === void 0 ? !0 : r.dismissible;
        return (
          this.dismissedToasts.has(f) && this.dismissedToasts.delete(f),
          d
            ? (this.toasts = this.toasts.map((p) =>
                p.id === f
                  ? (this.publish({ ...p, ...r, id: f, title: l }),
                    { ...p, ...r, id: f, dismissible: h, title: l })
                  : p,
              ))
            : this.addToast({ title: l, ...c, dismissible: h, id: f }),
          f
        );
      }),
      (this.dismiss = (r) => (
        r
          ? (this.dismissedToasts.add(r),
            requestAnimationFrame(() =>
              this.subscribers.forEach((s) => s({ id: r, dismiss: !0 })),
            ))
          : this.toasts.forEach((s) => {
              this.subscribers.forEach((l) => l({ id: s.id, dismiss: !0 }));
            }),
        r
      )),
      (this.message = (r, s) => this.create({ ...s, message: r })),
      (this.error = (r, s) => this.create({ ...s, message: r, type: "error" })),
      (this.success = (r, s) =>
        this.create({ ...s, type: "success", message: r })),
      (this.info = (r, s) => this.create({ ...s, type: "info", message: r })),
      (this.warning = (r, s) =>
        this.create({ ...s, type: "warning", message: r })),
      (this.loading = (r, s) =>
        this.create({ ...s, type: "loading", message: r })),
      (this.promise = (r, s) => {
        if (!s) return;
        let l;
        s.loading !== void 0 &&
          (l = this.create({
            ...s,
            promise: r,
            type: "loading",
            message: s.loading,
            description:
              typeof s.description != "function" ? s.description : void 0,
          }));
        const c = Promise.resolve(r instanceof Function ? r() : r);
        let f = l !== void 0,
          d;
        const h = c
            .then(async (m) => {
              if (((d = ["resolve", m]), re.isValidElement(m)))
                ((f = !1), this.create({ id: l, type: "default", message: m }));
              else if (Y2(m) && !m.ok) {
                f = !1;
                const v =
                    typeof s.error == "function"
                      ? await s.error(`HTTP error! status: ${m.status}`)
                      : s.error,
                  w =
                    typeof s.description == "function"
                      ? await s.description(`HTTP error! status: ${m.status}`)
                      : s.description,
                  H =
                    typeof v == "object" && !re.isValidElement(v)
                      ? v
                      : { message: v };
                this.create({ id: l, type: "error", description: w, ...H });
              } else if (m instanceof Error) {
                f = !1;
                const v =
                    typeof s.error == "function" ? await s.error(m) : s.error,
                  w =
                    typeof s.description == "function"
                      ? await s.description(m)
                      : s.description,
                  H =
                    typeof v == "object" && !re.isValidElement(v)
                      ? v
                      : { message: v };
                this.create({ id: l, type: "error", description: w, ...H });
              } else if (s.success !== void 0) {
                f = !1;
                const v =
                    typeof s.success == "function"
                      ? await s.success(m)
                      : s.success,
                  w =
                    typeof s.description == "function"
                      ? await s.description(m)
                      : s.description,
                  H =
                    typeof v == "object" && !re.isValidElement(v)
                      ? v
                      : { message: v };
                this.create({ id: l, type: "success", description: w, ...H });
              }
            })
            .catch(async (m) => {
              if (((d = ["reject", m]), s.error !== void 0)) {
                f = !1;
                const x =
                    typeof s.error == "function" ? await s.error(m) : s.error,
                  v =
                    typeof s.description == "function"
                      ? await s.description(m)
                      : s.description,
                  _ =
                    typeof x == "object" && !re.isValidElement(x)
                      ? x
                      : { message: x };
                this.create({ id: l, type: "error", description: v, ..._ });
              }
            })
            .finally(() => {
              (f && (this.dismiss(l), (l = void 0)),
                s.finally == null || s.finally.call(s));
            }),
          p = () =>
            new Promise((m, x) =>
              h.then(() => (d[0] === "reject" ? x(d[1]) : m(d[1]))).catch(x),
            );
        return typeof l != "string" && typeof l != "number"
          ? { unwrap: p }
          : Object.assign(l, { unwrap: p });
      }),
      (this.custom = (r, s) => {
        const l = s?.id || kf++;
        return (this.create({ jsx: r(l), id: l, ...s }), l);
      }),
      (this.getActiveToasts = () =>
        this.toasts.filter((r) => !this.dismissedToasts.has(r.id))),
      (this.subscribers = []),
      (this.toasts = []),
      (this.dismissedToasts = new Set()));
  }
}
const Pt = new Q2(),
  G2 = (n, r) => {
    const s = r?.id || kf++;
    return (Pt.addToast({ title: n, ...r, id: s }), s);
  },
  Y2 = (n) =>
    n &&
    typeof n == "object" &&
    "ok" in n &&
    typeof n.ok == "boolean" &&
    "status" in n &&
    typeof n.status == "number",
  K2 = G2,
  V2 = () => Pt.toasts,
  X2 = () => Pt.getActiveToasts(),
  ms = Object.assign(
    K2,
    {
      success: Pt.success,
      info: Pt.info,
      warning: Pt.warning,
      error: Pt.error,
      custom: Pt.custom,
      message: Pt.message,
      promise: Pt.promise,
      dismiss: Pt.dismiss,
      loading: Pt.loading,
    },
    { getHistory: V2, getToasts: X2 },
  );
R2(
  "[data-sonner-toaster][dir=ltr],html[dir=ltr]{--toast-icon-margin-start:-3px;--toast-icon-margin-end:4px;--toast-svg-margin-start:-1px;--toast-svg-margin-end:0px;--toast-button-margin-start:auto;--toast-button-margin-end:0;--toast-close-button-start:0;--toast-close-button-end:unset;--toast-close-button-transform:translate(-35%, -35%)}[data-sonner-toaster][dir=rtl],html[dir=rtl]{--toast-icon-margin-start:4px;--toast-icon-margin-end:-3px;--toast-svg-margin-start:0px;--toast-svg-margin-end:-1px;--toast-button-margin-start:0;--toast-button-margin-end:auto;--toast-close-button-start:unset;--toast-close-button-end:0;--toast-close-button-transform:translate(35%, -35%)}[data-sonner-toaster]{position:fixed;width:var(--width);font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;--gray1:hsl(0, 0%, 99%);--gray2:hsl(0, 0%, 97.3%);--gray3:hsl(0, 0%, 95.1%);--gray4:hsl(0, 0%, 93%);--gray5:hsl(0, 0%, 90.9%);--gray6:hsl(0, 0%, 88.7%);--gray7:hsl(0, 0%, 85.8%);--gray8:hsl(0, 0%, 78%);--gray9:hsl(0, 0%, 56.1%);--gray10:hsl(0, 0%, 52.3%);--gray11:hsl(0, 0%, 43.5%);--gray12:hsl(0, 0%, 9%);--border-radius:8px;box-sizing:border-box;padding:0;margin:0;list-style:none;outline:0;z-index:999999999;transition:transform .4s ease}@media (hover:none) and (pointer:coarse){[data-sonner-toaster][data-lifted=true]{transform:none}}[data-sonner-toaster][data-x-position=right]{right:var(--offset-right)}[data-sonner-toaster][data-x-position=left]{left:var(--offset-left)}[data-sonner-toaster][data-x-position=center]{left:50%;transform:translateX(-50%)}[data-sonner-toaster][data-y-position=top]{top:var(--offset-top)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--offset-bottom)}[data-sonner-toast]{--y:translateY(100%);--lift-amount:calc(var(--lift) * var(--gap));z-index:var(--z-index);position:absolute;opacity:0;transform:var(--y);touch-action:none;transition:transform .4s,opacity .4s,height .4s,box-shadow .2s;box-sizing:border-box;outline:0;overflow-wrap:anywhere}[data-sonner-toast][data-styled=true]{padding:16px;background:var(--normal-bg);border:1px solid var(--normal-border);color:var(--normal-text);border-radius:var(--border-radius);box-shadow:0 4px 12px rgba(0,0,0,.1);width:var(--width);font-size:13px;display:flex;align-items:center;gap:6px}[data-sonner-toast]:focus-visible{box-shadow:0 4px 12px rgba(0,0,0,.1),0 0 0 2px rgba(0,0,0,.2)}[data-sonner-toast][data-y-position=top]{top:0;--y:translateY(-100%);--lift:1;--lift-amount:calc(1 * var(--gap))}[data-sonner-toast][data-y-position=bottom]{bottom:0;--y:translateY(100%);--lift:-1;--lift-amount:calc(var(--lift) * var(--gap))}[data-sonner-toast][data-styled=true] [data-description]{font-weight:400;line-height:1.4;color:#3f3f3f}[data-rich-colors=true][data-sonner-toast][data-styled=true] [data-description]{color:inherit}[data-sonner-toaster][data-sonner-theme=dark] [data-description]{color:#e8e8e8}[data-sonner-toast][data-styled=true] [data-title]{font-weight:500;line-height:1.5;color:inherit}[data-sonner-toast][data-styled=true] [data-icon]{display:flex;height:16px;width:16px;position:relative;justify-content:flex-start;align-items:center;flex-shrink:0;margin-left:var(--toast-icon-margin-start);margin-right:var(--toast-icon-margin-end)}[data-sonner-toast][data-promise=true] [data-icon]>svg{opacity:0;transform:scale(.8);transform-origin:center;animation:sonner-fade-in .3s ease forwards}[data-sonner-toast][data-styled=true] [data-icon]>*{flex-shrink:0}[data-sonner-toast][data-styled=true] [data-icon] svg{margin-left:var(--toast-svg-margin-start);margin-right:var(--toast-svg-margin-end)}[data-sonner-toast][data-styled=true] [data-content]{display:flex;flex-direction:column;gap:2px}[data-sonner-toast][data-styled=true] [data-button]{border-radius:4px;padding-left:8px;padding-right:8px;height:24px;font-size:12px;color:var(--normal-bg);background:var(--normal-text);margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end);border:none;font-weight:500;cursor:pointer;outline:0;display:flex;align-items:center;flex-shrink:0;transition:opacity .4s,box-shadow .2s}[data-sonner-toast][data-styled=true] [data-button]:focus-visible{box-shadow:0 0 0 2px rgba(0,0,0,.4)}[data-sonner-toast][data-styled=true] [data-button]:first-of-type{margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end)}[data-sonner-toast][data-styled=true] [data-cancel]{color:var(--normal-text);background:rgba(0,0,0,.08)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast][data-styled=true] [data-cancel]{background:rgba(255,255,255,.3)}[data-sonner-toast][data-styled=true] [data-close-button]{position:absolute;left:var(--toast-close-button-start);right:var(--toast-close-button-end);top:0;height:20px;width:20px;display:flex;justify-content:center;align-items:center;padding:0;color:var(--gray12);background:var(--normal-bg);border:1px solid var(--gray4);transform:var(--toast-close-button-transform);border-radius:50%;cursor:pointer;z-index:1;transition:opacity .1s,background .2s,border-color .2s}[data-sonner-toast][data-styled=true] [data-close-button]:focus-visible{box-shadow:0 4px 12px rgba(0,0,0,.1),0 0 0 2px rgba(0,0,0,.2)}[data-sonner-toast][data-styled=true] [data-disabled=true]{cursor:not-allowed}[data-sonner-toast][data-styled=true]:hover [data-close-button]:hover{background:var(--gray2);border-color:var(--gray5)}[data-sonner-toast][data-swiping=true]::before{content:'';position:absolute;left:-100%;right:-100%;height:100%;z-index:-1}[data-sonner-toast][data-y-position=top][data-swiping=true]::before{bottom:50%;transform:scaleY(3) translateY(50%)}[data-sonner-toast][data-y-position=bottom][data-swiping=true]::before{top:50%;transform:scaleY(3) translateY(-50%)}[data-sonner-toast][data-swiping=false][data-removed=true]::before{content:'';position:absolute;inset:0;transform:scaleY(2)}[data-sonner-toast][data-expanded=true]::after{content:'';position:absolute;left:0;height:calc(var(--gap) + 1px);bottom:100%;width:100%}[data-sonner-toast][data-mounted=true]{--y:translateY(0);opacity:1}[data-sonner-toast][data-expanded=false][data-front=false]{--scale:var(--toasts-before) * 0.05 + 1;--y:translateY(calc(var(--lift-amount) * var(--toasts-before))) scale(calc(-1 * var(--scale)));height:var(--front-toast-height)}[data-sonner-toast]>*{transition:opacity .4s}[data-sonner-toast][data-x-position=right]{right:0}[data-sonner-toast][data-x-position=left]{left:0}[data-sonner-toast][data-expanded=false][data-front=false][data-styled=true]>*{opacity:0}[data-sonner-toast][data-visible=false]{opacity:0;pointer-events:none}[data-sonner-toast][data-mounted=true][data-expanded=true]{--y:translateY(calc(var(--lift) * var(--offset)));height:var(--initial-height)}[data-sonner-toast][data-removed=true][data-front=true][data-swipe-out=false]{--y:translateY(calc(var(--lift) * -100%));opacity:0}[data-sonner-toast][data-removed=true][data-front=false][data-swipe-out=false][data-expanded=true]{--y:translateY(calc(var(--lift) * var(--offset) + var(--lift) * -100%));opacity:0}[data-sonner-toast][data-removed=true][data-front=false][data-swipe-out=false][data-expanded=false]{--y:translateY(40%);opacity:0;transition:transform .5s,opacity .2s}[data-sonner-toast][data-removed=true][data-front=false]::before{height:calc(var(--initial-height) + 20%)}[data-sonner-toast][data-swiping=true]{transform:var(--y) translateY(var(--swipe-amount-y,0)) translateX(var(--swipe-amount-x,0));transition:none}[data-sonner-toast][data-swiped=true]{user-select:none}[data-sonner-toast][data-swipe-out=true][data-y-position=bottom],[data-sonner-toast][data-swipe-out=true][data-y-position=top]{animation-duration:.2s;animation-timing-function:ease-out;animation-fill-mode:forwards}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=left]{animation-name:swipe-out-left}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=right]{animation-name:swipe-out-right}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=up]{animation-name:swipe-out-up}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=down]{animation-name:swipe-out-down}@keyframes swipe-out-left{from{transform:var(--y) translateX(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translateX(calc(var(--swipe-amount-x) - 100%));opacity:0}}@keyframes swipe-out-right{from{transform:var(--y) translateX(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translateX(calc(var(--swipe-amount-x) + 100%));opacity:0}}@keyframes swipe-out-up{from{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) - 100%));opacity:0}}@keyframes swipe-out-down{from{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) + 100%));opacity:0}}@media (max-width:600px){[data-sonner-toaster]{position:fixed;right:var(--mobile-offset-right);left:var(--mobile-offset-left);width:100%}[data-sonner-toaster][dir=rtl]{left:calc(var(--mobile-offset-left) * -1)}[data-sonner-toaster] [data-sonner-toast]{left:0;right:0;width:calc(100% - var(--mobile-offset-left) * 2)}[data-sonner-toaster][data-x-position=left]{left:var(--mobile-offset-left)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--mobile-offset-bottom)}[data-sonner-toaster][data-y-position=top]{top:var(--mobile-offset-top)}[data-sonner-toaster][data-x-position=center]{left:var(--mobile-offset-left);right:var(--mobile-offset-right);transform:none}}[data-sonner-toaster][data-sonner-theme=light]{--normal-bg:#fff;--normal-border:var(--gray4);--normal-text:var(--gray12);--success-bg:hsl(143, 85%, 96%);--success-border:hsl(145, 92%, 87%);--success-text:hsl(140, 100%, 27%);--info-bg:hsl(208, 100%, 97%);--info-border:hsl(221, 91%, 93%);--info-text:hsl(210, 92%, 45%);--warning-bg:hsl(49, 100%, 97%);--warning-border:hsl(49, 91%, 84%);--warning-text:hsl(31, 92%, 45%);--error-bg:hsl(359, 100%, 97%);--error-border:hsl(359, 100%, 94%);--error-text:hsl(360, 100%, 45%)}[data-sonner-toaster][data-sonner-theme=light] [data-sonner-toast][data-invert=true]{--normal-bg:#000;--normal-border:hsl(0, 0%, 20%);--normal-text:var(--gray1)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast][data-invert=true]{--normal-bg:#fff;--normal-border:var(--gray3);--normal-text:var(--gray12)}[data-sonner-toaster][data-sonner-theme=dark]{--normal-bg:#000;--normal-bg-hover:hsl(0, 0%, 12%);--normal-border:hsl(0, 0%, 20%);--normal-border-hover:hsl(0, 0%, 25%);--normal-text:var(--gray1);--success-bg:hsl(150, 100%, 6%);--success-border:hsl(147, 100%, 12%);--success-text:hsl(150, 86%, 65%);--info-bg:hsl(215, 100%, 6%);--info-border:hsl(223, 43%, 17%);--info-text:hsl(216, 87%, 65%);--warning-bg:hsl(64, 100%, 6%);--warning-border:hsl(60, 100%, 9%);--warning-text:hsl(46, 87%, 65%);--error-bg:hsl(358, 76%, 10%);--error-border:hsl(357, 89%, 16%);--error-text:hsl(358, 100%, 81%)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast] [data-close-button]{background:var(--normal-bg);border-color:var(--normal-border);color:var(--normal-text)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast] [data-close-button]:hover{background:var(--normal-bg-hover);border-color:var(--normal-border-hover)}[data-rich-colors=true][data-sonner-toast][data-type=success]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=success] [data-close-button]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=info]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=info] [data-close-button]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning] [data-close-button]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=error]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}[data-rich-colors=true][data-sonner-toast][data-type=error] [data-close-button]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}.sonner-loading-wrapper{--size:16px;height:var(--size);width:var(--size);position:absolute;inset:0;z-index:10}.sonner-loading-wrapper[data-visible=false]{transform-origin:center;animation:sonner-fade-out .2s ease forwards}.sonner-spinner{position:relative;top:50%;left:50%;height:var(--size);width:var(--size)}.sonner-loading-bar{animation:sonner-spin 1.2s linear infinite;background:var(--gray11);border-radius:6px;height:8%;left:-10%;position:absolute;top:-3.9%;width:24%}.sonner-loading-bar:first-child{animation-delay:-1.2s;transform:rotate(.0001deg) translate(146%)}.sonner-loading-bar:nth-child(2){animation-delay:-1.1s;transform:rotate(30deg) translate(146%)}.sonner-loading-bar:nth-child(3){animation-delay:-1s;transform:rotate(60deg) translate(146%)}.sonner-loading-bar:nth-child(4){animation-delay:-.9s;transform:rotate(90deg) translate(146%)}.sonner-loading-bar:nth-child(5){animation-delay:-.8s;transform:rotate(120deg) translate(146%)}.sonner-loading-bar:nth-child(6){animation-delay:-.7s;transform:rotate(150deg) translate(146%)}.sonner-loading-bar:nth-child(7){animation-delay:-.6s;transform:rotate(180deg) translate(146%)}.sonner-loading-bar:nth-child(8){animation-delay:-.5s;transform:rotate(210deg) translate(146%)}.sonner-loading-bar:nth-child(9){animation-delay:-.4s;transform:rotate(240deg) translate(146%)}.sonner-loading-bar:nth-child(10){animation-delay:-.3s;transform:rotate(270deg) translate(146%)}.sonner-loading-bar:nth-child(11){animation-delay:-.2s;transform:rotate(300deg) translate(146%)}.sonner-loading-bar:nth-child(12){animation-delay:-.1s;transform:rotate(330deg) translate(146%)}@keyframes sonner-fade-in{0%{opacity:0;transform:scale(.8)}100%{opacity:1;transform:scale(1)}}@keyframes sonner-fade-out{0%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(.8)}}@keyframes sonner-spin{0%{opacity:1}100%{opacity:.15}}@media (prefers-reduced-motion){.sonner-loading-bar,[data-sonner-toast],[data-sonner-toast]>*{transition:none!important;animation:none!important}}.sonner-loader{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);transform-origin:center;transition:opacity .2s,transform .2s}.sonner-loader[data-visible=false]{opacity:0;transform:scale(.8) translate(-50%,-50%)}",
);
function $l(n) {
  return n.label !== void 0;
}
const Z2 = 3,
  I2 = "24px",
  F2 = "16px",
  Hm = 4e3,
  J2 = 356,
  W2 = 14,
  $2 = 45,
  eS = 200;
function Cn(...n) {
  return n.filter(Boolean).join(" ");
}
function tS(n) {
  const [r, s] = n.split("-"),
    l = [];
  return (r && l.push(r), s && l.push(s), l);
}
const nS = (n) => {
  var r, s, l, c, f, d, h, p, m;
  const {
      invert: x,
      toast: v,
      unstyled: w,
      interacting: _,
      setHeights: H,
      visibleToasts: O,
      heights: B,
      index: q,
      toasts: F,
      expanded: W,
      removeToast: te,
      defaultRichColors: K,
      closeButton: X,
      style: j,
      cancelButtonStyle: P,
      actionButtonStyle: J,
      className: ee = "",
      descriptionClassName: ae = "",
      duration: ne,
      position: ue,
      gap: le,
      expandByDefault: de,
      classNames: C,
      icons: U,
      closeButtonAriaLabel: R = "Close toast",
    } = n,
    [ie, he] = re.useState(null),
    [S, Q] = re.useState(null),
    [N, Y] = re.useState(!1),
    [$, fe] = re.useState(!1),
    [oe, be] = re.useState(!1),
    [Oe, Ie] = re.useState(!1),
    [ot, at] = re.useState(!1),
    [un, Tt] = re.useState(0),
    [sa, Mn] = re.useState(0),
    G = re.useRef(v.duration || ne || Hm),
    se = re.useRef(null),
    we = re.useRef(null),
    qe = q === 0,
    la = q + 1 <= O,
    ft = v.type,
    Ht = v.dismissible !== !1,
    gt = v.className || "",
    No = v.descriptionClassName || "",
    Ga = re.useMemo(
      () => B.findIndex((Se) => Se.toastId === v.id) || 0,
      [B, v.id],
    ),
    Ns = re.useMemo(() => {
      var Se;
      return (Se = v.closeButton) != null ? Se : X;
    }, [v.closeButton, X]),
    Ya = re.useMemo(() => v.duration || ne || Hm, [v.duration, ne]),
    Si = re.useRef(0),
    Nn = re.useRef(0),
    zs = re.useRef(0),
    oa = re.useRef(null),
    [Ka, Ot] = ue.split("-"),
    fn = re.useMemo(
      () => B.reduce((Se, Ve, dt) => (dt >= Ga ? Se : Se + Ve.height), 0),
      [B, Ga],
    ),
    wt = L2(),
    zo = v.invert || x,
    Ai = ft === "loading";
  ((Nn.current = re.useMemo(() => Ga * le + fn, [Ga, fn])),
    re.useEffect(() => {
      G.current = Ya;
    }, [Ya]),
    re.useEffect(() => {
      Y(!0);
    }, []),
    re.useEffect(() => {
      const Se = we.current;
      if (Se) {
        const Ve = Se.getBoundingClientRect().height;
        return (
          Mn(Ve),
          H((dt) => [
            { toastId: v.id, height: Ve, position: v.position },
            ...dt,
          ]),
          () => H((dt) => dt.filter((St) => St.toastId !== v.id))
        );
      }
    }, [H, v.id]),
    re.useLayoutEffect(() => {
      if (!N) return;
      const Se = we.current,
        Ve = Se.style.height;
      Se.style.height = "auto";
      const dt = Se.getBoundingClientRect().height;
      ((Se.style.height = Ve),
        Mn(dt),
        H((St) =>
          St.find((Ze) => Ze.toastId === v.id)
            ? St.map((Ze) => (Ze.toastId === v.id ? { ...Ze, height: dt } : Ze))
            : [{ toastId: v.id, height: dt, position: v.position }, ...St],
        ));
    }, [N, v.title, v.description, H, v.id, v.jsx, v.action, v.cancel]));
  const bn = re.useCallback(() => {
    (fe(!0),
      Tt(Nn.current),
      H((Se) => Se.filter((Ve) => Ve.toastId !== v.id)),
      setTimeout(() => {
        te(v);
      }, eS));
  }, [v, te, H, Nn]);
  (re.useEffect(() => {
    if (
      (v.promise && ft === "loading") ||
      v.duration === 1 / 0 ||
      v.type === "loading"
    )
      return;
    let Se;
    return (
      W || _ || wt
        ? (() => {
            if (zs.current < Si.current) {
              const St = new Date().getTime() - Si.current;
              G.current = G.current - St;
            }
            zs.current = new Date().getTime();
          })()
        : (() => {
            G.current !== 1 / 0 &&
              ((Si.current = new Date().getTime()),
              (Se = setTimeout(() => {
                (v.onAutoClose == null || v.onAutoClose.call(v, v), bn());
              }, G.current)));
          })(),
      () => clearTimeout(Se)
    );
  }, [W, _, v, ft, wt, bn]),
    re.useEffect(() => {
      v.delete && (bn(), v.onDismiss == null || v.onDismiss.call(v, v));
    }, [bn, v.delete]));
  function Ar() {
    var Se;
    if (U?.loading) {
      var Ve;
      return re.createElement(
        "div",
        {
          className: Cn(
            C?.loader,
            v == null || (Ve = v.classNames) == null ? void 0 : Ve.loader,
            "sonner-loader",
          ),
          "data-visible": ft === "loading",
        },
        U.loading,
      );
    }
    return re.createElement(N2, {
      className: Cn(
        C?.loader,
        v == null || (Se = v.classNames) == null ? void 0 : Se.loader,
      ),
      visible: ft === "loading",
    });
  }
  const _r = v.icon || U?.[ft] || D2(ft);
  var Va, xn;
  return re.createElement(
    "li",
    {
      tabIndex: 0,
      ref: we,
      className: Cn(
        ee,
        gt,
        C?.toast,
        v == null || (r = v.classNames) == null ? void 0 : r.toast,
        C?.default,
        C?.[ft],
        v == null || (s = v.classNames) == null ? void 0 : s[ft],
      ),
      "data-sonner-toast": "",
      "data-rich-colors": (Va = v.richColors) != null ? Va : K,
      "data-styled": !(v.jsx || v.unstyled || w),
      "data-mounted": N,
      "data-promise": !!v.promise,
      "data-swiped": ot,
      "data-removed": $,
      "data-visible": la,
      "data-y-position": Ka,
      "data-x-position": Ot,
      "data-index": q,
      "data-front": qe,
      "data-swiping": oe,
      "data-dismissible": Ht,
      "data-type": ft,
      "data-invert": zo,
      "data-swipe-out": Oe,
      "data-swipe-direction": S,
      "data-expanded": !!(W || (de && N)),
      "data-testid": v.testId,
      style: {
        "--index": q,
        "--toasts-before": q,
        "--z-index": F.length - q,
        "--offset": `${$ ? un : Nn.current}px`,
        "--initial-height": de ? "auto" : `${sa}px`,
        ...j,
        ...v.style,
      },
      onDragEnd: () => {
        (be(!1), he(null), (oa.current = null));
      },
      onPointerDown: (Se) => {
        Se.button !== 2 &&
          (Ai ||
            !Ht ||
            ((se.current = new Date()),
            Tt(Nn.current),
            Se.target.setPointerCapture(Se.pointerId),
            Se.target.tagName !== "BUTTON" &&
              (be(!0), (oa.current = { x: Se.clientX, y: Se.clientY }))));
      },
      onPointerUp: () => {
        var Se, Ve, dt;
        if (Oe || !Ht) return;
        oa.current = null;
        const St = Number(
            ((Se = we.current) == null
              ? void 0
              : Se.style
                  .getPropertyValue("--swipe-amount-x")
                  .replace("px", "")) || 0,
          ),
          ca = Number(
            ((Ve = we.current) == null
              ? void 0
              : Ve.style
                  .getPropertyValue("--swipe-amount-y")
                  .replace("px", "")) || 0,
          ),
          Ze =
            new Date().getTime() -
            ((dt = se.current) == null ? void 0 : dt.getTime()),
          jt = ie === "x" ? St : ca,
          Xa = Math.abs(jt) / Ze;
        if (Math.abs(jt) >= $2 || Xa > 0.11) {
          (Tt(Nn.current),
            v.onDismiss == null || v.onDismiss.call(v, v),
            Q(
              ie === "x" ? (St > 0 ? "right" : "left") : ca > 0 ? "down" : "up",
            ),
            bn(),
            Ie(!0));
          return;
        } else {
          var kt, Rt;
          ((kt = we.current) == null ||
            kt.style.setProperty("--swipe-amount-x", "0px"),
            (Rt = we.current) == null ||
              Rt.style.setProperty("--swipe-amount-y", "0px"));
        }
        (at(!1), be(!1), he(null));
      },
      onPointerMove: (Se) => {
        var Ve, dt, St;
        if (
          !oa.current ||
          !Ht ||
          ((Ve = window.getSelection()) == null
            ? void 0
            : Ve.toString().length) > 0
        )
          return;
        const Ze = Se.clientY - oa.current.y,
          jt = Se.clientX - oa.current.x;
        var Xa;
        const kt = (Xa = n.swipeDirections) != null ? Xa : tS(ue);
        !ie &&
          (Math.abs(jt) > 1 || Math.abs(Ze) > 1) &&
          he(Math.abs(jt) > Math.abs(Ze) ? "x" : "y");
        let Rt = { x: 0, y: 0 };
        const Or = (dn) => 1 / (1.5 + Math.abs(dn) / 20);
        if (ie === "y") {
          if (kt.includes("top") || kt.includes("bottom"))
            if (
              (kt.includes("top") && Ze < 0) ||
              (kt.includes("bottom") && Ze > 0)
            )
              Rt.y = Ze;
            else {
              const dn = Ze * Or(Ze);
              Rt.y = Math.abs(dn) < Math.abs(Ze) ? dn : Ze;
            }
        } else if (ie === "x" && (kt.includes("left") || kt.includes("right")))
          if (
            (kt.includes("left") && jt < 0) ||
            (kt.includes("right") && jt > 0)
          )
            Rt.x = jt;
          else {
            const dn = jt * Or(jt);
            Rt.x = Math.abs(dn) < Math.abs(jt) ? dn : jt;
          }
        ((Math.abs(Rt.x) > 0 || Math.abs(Rt.y) > 0) && at(!0),
          (dt = we.current) == null ||
            dt.style.setProperty("--swipe-amount-x", `${Rt.x}px`),
          (St = we.current) == null ||
            St.style.setProperty("--swipe-amount-y", `${Rt.y}px`));
      },
    },
    Ns && !v.jsx && ft !== "loading"
      ? re.createElement(
          "button",
          {
            "aria-label": R,
            "data-disabled": Ai,
            "data-close-button": !0,
            onClick:
              Ai || !Ht
                ? () => {}
                : () => {
                    (bn(), v.onDismiss == null || v.onDismiss.call(v, v));
                  },
            className: Cn(
              C?.closeButton,
              v == null || (l = v.classNames) == null ? void 0 : l.closeButton,
            ),
          },
          (xn = U?.close) != null ? xn : P2,
        )
      : null,
    (ft || v.icon || v.promise) &&
      v.icon !== null &&
      (U?.[ft] !== null || v.icon)
      ? re.createElement(
          "div",
          {
            "data-icon": "",
            className: Cn(
              C?.icon,
              v == null || (c = v.classNames) == null ? void 0 : c.icon,
            ),
          },
          v.promise || (v.type === "loading" && !v.icon)
            ? v.icon || Ar()
            : null,
          v.type !== "loading" ? _r : null,
        )
      : null,
    re.createElement(
      "div",
      {
        "data-content": "",
        className: Cn(
          C?.content,
          v == null || (f = v.classNames) == null ? void 0 : f.content,
        ),
      },
      re.createElement(
        "div",
        {
          "data-title": "",
          className: Cn(
            C?.title,
            v == null || (d = v.classNames) == null ? void 0 : d.title,
          ),
        },
        v.jsx ? v.jsx : typeof v.title == "function" ? v.title() : v.title,
      ),
      v.description
        ? re.createElement(
            "div",
            {
              "data-description": "",
              className: Cn(
                ae,
                No,
                C?.description,
                v == null || (h = v.classNames) == null
                  ? void 0
                  : h.description,
              ),
            },
            typeof v.description == "function"
              ? v.description()
              : v.description,
          )
        : null,
    ),
    re.isValidElement(v.cancel)
      ? v.cancel
      : v.cancel && $l(v.cancel)
        ? re.createElement(
            "button",
            {
              "data-button": !0,
              "data-cancel": !0,
              style: v.cancelButtonStyle || P,
              onClick: (Se) => {
                $l(v.cancel) &&
                  Ht &&
                  (v.cancel.onClick == null ||
                    v.cancel.onClick.call(v.cancel, Se),
                  bn());
              },
              className: Cn(
                C?.cancelButton,
                v == null || (p = v.classNames) == null
                  ? void 0
                  : p.cancelButton,
              ),
            },
            v.cancel.label,
          )
        : null,
    re.isValidElement(v.action)
      ? v.action
      : v.action && $l(v.action)
        ? re.createElement(
            "button",
            {
              "data-button": !0,
              "data-action": !0,
              style: v.actionButtonStyle || J,
              onClick: (Se) => {
                $l(v.action) &&
                  (v.action.onClick == null ||
                    v.action.onClick.call(v.action, Se),
                  !Se.defaultPrevented && bn());
              },
              className: Cn(
                C?.actionButton,
                v == null || (m = v.classNames) == null
                  ? void 0
                  : m.actionButton,
              ),
            },
            v.action.label,
          )
        : null,
  );
};
function jm() {
  if (typeof window > "u" || typeof document > "u") return "ltr";
  const n = document.documentElement.getAttribute("dir");
  return n === "auto" || !n
    ? window.getComputedStyle(document.documentElement).direction
    : n;
}
function aS(n, r) {
  const s = {};
  return (
    [n, r].forEach((l, c) => {
      const f = c === 1,
        d = f ? "--mobile-offset" : "--offset",
        h = f ? F2 : I2;
      function p(m) {
        ["top", "right", "bottom", "left"].forEach((x) => {
          s[`${d}-${x}`] = typeof m == "number" ? `${m}px` : m;
        });
      }
      typeof l == "number" || typeof l == "string"
        ? p(l)
        : typeof l == "object"
          ? ["top", "right", "bottom", "left"].forEach((m) => {
              l[m] === void 0
                ? (s[`${d}-${m}`] = h)
                : (s[`${d}-${m}`] =
                    typeof l[m] == "number" ? `${l[m]}px` : l[m]);
            })
          : p(h);
    }),
    s
  );
}
const rS = re.forwardRef(function (r, s) {
    const {
        id: l,
        invert: c,
        position: f = "bottom-right",
        hotkey: d = ["altKey", "KeyT"],
        expand: h,
        closeButton: p,
        className: m,
        offset: x,
        mobileOffset: v,
        theme: w = "light",
        richColors: _,
        duration: H,
        style: O,
        visibleToasts: B = Z2,
        toastOptions: q,
        dir: F = jm(),
        gap: W = W2,
        icons: te,
        containerAriaLabel: K = "Notifications",
      } = r,
      [X, j] = re.useState([]),
      P = re.useMemo(
        () =>
          l
            ? X.filter((N) => N.toasterId === l)
            : X.filter((N) => !N.toasterId),
        [X, l],
      ),
      J = re.useMemo(
        () =>
          Array.from(
            new Set(
              [f].concat(P.filter((N) => N.position).map((N) => N.position)),
            ),
          ),
        [P, f],
      ),
      [ee, ae] = re.useState([]),
      [ne, ue] = re.useState(!1),
      [le, de] = re.useState(!1),
      [C, U] = re.useState(
        w !== "system"
          ? w
          : typeof window < "u" &&
              window.matchMedia &&
              window.matchMedia("(prefers-color-scheme: dark)").matches
            ? "dark"
            : "light",
      ),
      R = re.useRef(null),
      ie = d.join("+").replace(/Key/g, "").replace(/Digit/g, ""),
      he = re.useRef(null),
      S = re.useRef(!1),
      Q = re.useCallback((N) => {
        j((Y) => {
          var $;
          return (
            (($ = Y.find((fe) => fe.id === N.id)) != null && $.delete) ||
              Pt.dismiss(N.id),
            Y.filter(({ id: fe }) => fe !== N.id)
          );
        });
      }, []);
    return (
      re.useEffect(
        () =>
          Pt.subscribe((N) => {
            if (N.dismiss) {
              requestAnimationFrame(() => {
                j((Y) =>
                  Y.map(($) => ($.id === N.id ? { ...$, delete: !0 } : $)),
                );
              });
              return;
            }
            setTimeout(() => {
              k2.flushSync(() => {
                j((Y) => {
                  const $ = Y.findIndex((fe) => fe.id === N.id);
                  return $ !== -1
                    ? [...Y.slice(0, $), { ...Y[$], ...N }, ...Y.slice($ + 1)]
                    : [N, ...Y];
                });
              });
            });
          }),
        [X],
      ),
      re.useEffect(() => {
        if (w !== "system") {
          U(w);
          return;
        }
        if (
          (w === "system" &&
            (window.matchMedia &&
            window.matchMedia("(prefers-color-scheme: dark)").matches
              ? U("dark")
              : U("light")),
          typeof window > "u")
        )
          return;
        const N = window.matchMedia("(prefers-color-scheme: dark)");
        try {
          N.addEventListener("change", ({ matches: Y }) => {
            U(Y ? "dark" : "light");
          });
        } catch {
          N.addListener(({ matches: $ }) => {
            try {
              U($ ? "dark" : "light");
            } catch (fe) {
              console.error(fe);
            }
          });
        }
      }, [w]),
      re.useEffect(() => {
        X.length <= 1 && ue(!1);
      }, [X]),
      re.useEffect(() => {
        const N = (Y) => {
          var $;
          if (d.every((be) => Y[be] || Y.code === be)) {
            var oe;
            (ue(!0), (oe = R.current) == null || oe.focus());
          }
          Y.code === "Escape" &&
            (document.activeElement === R.current ||
              (($ = R.current) != null &&
                $.contains(document.activeElement))) &&
            ue(!1);
        };
        return (
          document.addEventListener("keydown", N),
          () => document.removeEventListener("keydown", N)
        );
      }, [d]),
      re.useEffect(() => {
        if (R.current)
          return () => {
            he.current &&
              (he.current.focus({ preventScroll: !0 }),
              (he.current = null),
              (S.current = !1));
          };
      }, [R.current]),
      re.createElement(
        "section",
        {
          ref: s,
          "aria-label": `${K} ${ie}`,
          tabIndex: -1,
          "aria-live": "polite",
          "aria-relevant": "additions text",
          "aria-atomic": "false",
          suppressHydrationWarning: !0,
        },
        J.map((N, Y) => {
          var $;
          const [fe, oe] = N.split("-");
          return P.length
            ? re.createElement(
                "ol",
                {
                  key: N,
                  dir: F === "auto" ? jm() : F,
                  tabIndex: -1,
                  ref: R,
                  className: m,
                  "data-sonner-toaster": !0,
                  "data-sonner-theme": C,
                  "data-y-position": fe,
                  "data-x-position": oe,
                  style: {
                    "--front-toast-height": `${(($ = ee[0]) == null ? void 0 : $.height) || 0}px`,
                    "--width": `${J2}px`,
                    "--gap": `${W}px`,
                    ...O,
                    ...aS(x, v),
                  },
                  onBlur: (be) => {
                    S.current &&
                      !be.currentTarget.contains(be.relatedTarget) &&
                      ((S.current = !1),
                      he.current &&
                        (he.current.focus({ preventScroll: !0 }),
                        (he.current = null)));
                  },
                  onFocus: (be) => {
                    (be.target instanceof HTMLElement &&
                      be.target.dataset.dismissible === "false") ||
                      S.current ||
                      ((S.current = !0), (he.current = be.relatedTarget));
                  },
                  onMouseEnter: () => ue(!0),
                  onMouseMove: () => ue(!0),
                  onMouseLeave: () => {
                    le || ue(!1);
                  },
                  onDragEnd: () => ue(!1),
                  onPointerDown: (be) => {
                    (be.target instanceof HTMLElement &&
                      be.target.dataset.dismissible === "false") ||
                      de(!0);
                  },
                  onPointerUp: () => de(!1),
                },
                P.filter(
                  (be) => (!be.position && Y === 0) || be.position === N,
                ).map((be, Oe) => {
                  var Ie, ot;
                  return re.createElement(nS, {
                    key: be.id,
                    icons: te,
                    index: Oe,
                    toast: be,
                    defaultRichColors: _,
                    duration: (Ie = q?.duration) != null ? Ie : H,
                    className: q?.className,
                    descriptionClassName: q?.descriptionClassName,
                    invert: c,
                    visibleToasts: B,
                    closeButton: (ot = q?.closeButton) != null ? ot : p,
                    interacting: le,
                    position: N,
                    style: q?.style,
                    unstyled: q?.unstyled,
                    classNames: q?.classNames,
                    cancelButtonStyle: q?.cancelButtonStyle,
                    actionButtonStyle: q?.actionButtonStyle,
                    closeButtonAriaLabel: q?.closeButtonAriaLabel,
                    removeToast: Q,
                    toasts: P.filter((at) => at.position == be.position),
                    heights: ee.filter((at) => at.position == be.position),
                    setHeights: ae,
                    expandByDefault: h,
                    gap: W,
                    expanded: ne,
                    swipeDirections: r.swipeDirections,
                  });
                }),
              )
            : null;
        }),
      )
    );
  }),
  iS = ({ ...n }) => {
    const { theme: r = "system" } = j2();
    return y.jsx(rS, {
      "data-loc": "client/src/components/ui/sonner.tsx:8",
      theme: r,
      className: "toaster group",
      style: {
        "--normal-bg": "var(--popover)",
        "--normal-text": "var(--popover-foreground)",
        "--normal-border": "var(--border)",
      },
      ...n,
    });
  };
function ta(n, r, { checkForDefaultPrevented: s = !0 } = {}) {
  return function (c) {
    if ((n?.(c), s === !1 || !c.defaultPrevented)) return r?.(c);
  };
}
function km(n, r) {
  if (typeof n == "function") return n(r);
  n != null && (n.current = r);
}
function hy(...n) {
  return (r) => {
    let s = !1;
    const l = n.map((c) => {
      const f = km(c, r);
      return (!s && typeof f == "function" && (s = !0), f);
    });
    if (s)
      return () => {
        for (let c = 0; c < l.length; c++) {
          const f = l[c];
          typeof f == "function" ? f() : km(n[c], null);
        }
      };
  };
}
function wr(...n) {
  return E.useCallback(hy(...n), n);
}
function py(n, r = []) {
  let s = [];
  function l(f, d) {
    const h = E.createContext(d),
      p = s.length;
    s = [...s, d];
    const m = (v) => {
      const { scope: w, children: _, ...H } = v,
        O = w?.[n]?.[p] || h,
        B = E.useMemo(() => H, Object.values(H));
      return y.jsx(O.Provider, { value: B, children: _ });
    };
    m.displayName = f + "Provider";
    function x(v, w) {
      const _ = w?.[n]?.[p] || h,
        H = E.useContext(_);
      if (H) return H;
      if (d !== void 0) return d;
      throw new Error(`\`${v}\` must be used within \`${f}\``);
    }
    return [m, x];
  }
  const c = () => {
    const f = s.map((d) => E.createContext(d));
    return function (h) {
      const p = h?.[n] || f;
      return E.useMemo(() => ({ [`__scope${n}`]: { ...h, [n]: p } }), [h, p]);
    };
  };
  return ((c.scopeName = n), [l, sS(c, ...r)]);
}
function sS(...n) {
  const r = n[0];
  if (n.length === 1) return r;
  const s = () => {
    const l = n.map((c) => ({ useScope: c(), scopeName: c.scopeName }));
    return function (f) {
      const d = l.reduce((h, { useScope: p, scopeName: m }) => {
        const v = p(f)[`__scope${m}`];
        return { ...h, ...v };
      }, {});
      return E.useMemo(() => ({ [`__scope${r.scopeName}`]: d }), [d]);
    };
  };
  return ((s.scopeName = r.scopeName), s);
}
function gy(n) {
  const r = oS(n),
    s = E.forwardRef((l, c) => {
      const { children: f, ...d } = l,
        h = E.Children.toArray(f),
        p = h.find(uS);
      if (p) {
        const m = p.props.children,
          x = h.map((v) =>
            v === p
              ? E.Children.count(m) > 1
                ? E.Children.only(null)
                : E.isValidElement(m)
                  ? m.props.children
                  : null
              : v,
          );
        return y.jsx(r, {
          ...d,
          ref: c,
          children: E.isValidElement(m) ? E.cloneElement(m, void 0, x) : null,
        });
      }
      return y.jsx(r, { ...d, ref: c, children: f });
    });
  return ((s.displayName = `${n}.Slot`), s);
}
var lS = gy("Slot");
function oS(n) {
  const r = E.forwardRef((s, l) => {
    const { children: c, ...f } = s;
    if (E.isValidElement(c)) {
      const d = dS(c),
        h = fS(f, c.props);
      return (
        c.type !== E.Fragment && (h.ref = l ? hy(l, d) : d),
        E.cloneElement(c, h)
      );
    }
    return E.Children.count(c) > 1 ? E.Children.only(null) : null;
  });
  return ((r.displayName = `${n}.SlotClone`), r);
}
var my = Symbol("radix.slottable");
function cS(n) {
  const r = ({ children: s }) => y.jsx(y.Fragment, { children: s });
  return ((r.displayName = `${n}.Slottable`), (r.__radixId = my), r);
}
function uS(n) {
  return (
    E.isValidElement(n) &&
    typeof n.type == "function" &&
    "__radixId" in n.type &&
    n.type.__radixId === my
  );
}
function fS(n, r) {
  const s = { ...r };
  for (const l in r) {
    const c = n[l],
      f = r[l];
    /^on[A-Z]/.test(l)
      ? c && f
        ? (s[l] = (...h) => {
            const p = f(...h);
            return (c(...h), p);
          })
        : c && (s[l] = c)
      : l === "style"
        ? (s[l] = { ...c, ...f })
        : l === "className" && (s[l] = [c, f].filter(Boolean).join(" "));
  }
  return { ...n, ...s };
}
function dS(n) {
  let r = Object.getOwnPropertyDescriptor(n.props, "ref")?.get,
    s = r && "isReactWarning" in r && r.isReactWarning;
  return s
    ? n.ref
    : ((r = Object.getOwnPropertyDescriptor(n, "ref")?.get),
      (s = r && "isReactWarning" in r && r.isReactWarning),
      s ? n.props.ref : n.props.ref || n.ref);
}
var hS = [
    "a",
    "button",
    "div",
    "form",
    "h2",
    "h3",
    "img",
    "input",
    "label",
    "li",
    "nav",
    "ol",
    "p",
    "select",
    "span",
    "svg",
    "ul",
  ],
  Sr = hS.reduce((n, r) => {
    const s = gy(`Primitive.${r}`),
      l = E.forwardRef((c, f) => {
        const { asChild: d, ...h } = c,
          p = d ? s : r;
        return (
          typeof window < "u" && (window[Symbol.for("radix-ui")] = !0),
          y.jsx(p, { ...h, ref: f })
        );
      });
    return ((l.displayName = `Primitive.${r}`), { ...n, [r]: l });
  }, {});
function pS(n, r) {
  n && Ff.flushSync(() => n.dispatchEvent(r));
}
function Co(n) {
  const r = E.useRef(n);
  return (
    E.useEffect(() => {
      r.current = n;
    }),
    E.useMemo(
      () =>
        (...s) =>
          r.current?.(...s),
      [],
    )
  );
}
function gS(n, r = globalThis?.document) {
  const s = Co(n);
  E.useEffect(() => {
    const l = (c) => {
      c.key === "Escape" && s(c);
    };
    return (
      r.addEventListener("keydown", l, { capture: !0 }),
      () => r.removeEventListener("keydown", l, { capture: !0 })
    );
  }, [s, r]);
}
var mS = "DismissableLayer",
  Rf = "dismissableLayer.update",
  yS = "dismissableLayer.pointerDownOutside",
  vS = "dismissableLayer.focusOutside",
  Rm,
  yy = E.createContext({
    layers: new Set(),
    layersWithOutsidePointerEventsDisabled: new Set(),
    branches: new Set(),
  }),
  vy = E.forwardRef((n, r) => {
    const {
        disableOutsidePointerEvents: s = !1,
        onEscapeKeyDown: l,
        onPointerDownOutside: c,
        onFocusOutside: f,
        onInteractOutside: d,
        onDismiss: h,
        ...p
      } = n,
      m = E.useContext(yy),
      [x, v] = E.useState(null),
      w = x?.ownerDocument ?? globalThis?.document,
      [, _] = E.useState({}),
      H = wr(r, (j) => v(j)),
      O = Array.from(m.layers),
      [B] = [...m.layersWithOutsidePointerEventsDisabled].slice(-1),
      q = O.indexOf(B),
      F = x ? O.indexOf(x) : -1,
      W = m.layersWithOutsidePointerEventsDisabled.size > 0,
      te = F >= q,
      K = wS((j) => {
        const P = j.target,
          J = [...m.branches].some((ee) => ee.contains(P));
        !te || J || (c?.(j), d?.(j), j.defaultPrevented || h?.());
      }, w),
      X = SS((j) => {
        const P = j.target;
        [...m.branches].some((ee) => ee.contains(P)) ||
          (f?.(j), d?.(j), j.defaultPrevented || h?.());
      }, w);
    return (
      gS((j) => {
        F === m.layers.size - 1 &&
          (l?.(j), !j.defaultPrevented && h && (j.preventDefault(), h()));
      }, w),
      E.useEffect(() => {
        if (x)
          return (
            s &&
              (m.layersWithOutsidePointerEventsDisabled.size === 0 &&
                ((Rm = w.body.style.pointerEvents),
                (w.body.style.pointerEvents = "none")),
              m.layersWithOutsidePointerEventsDisabled.add(x)),
            m.layers.add(x),
            Dm(),
            () => {
              s &&
                m.layersWithOutsidePointerEventsDisabled.size === 1 &&
                (w.body.style.pointerEvents = Rm);
            }
          );
      }, [x, w, s, m]),
      E.useEffect(
        () => () => {
          x &&
            (m.layers.delete(x),
            m.layersWithOutsidePointerEventsDisabled.delete(x),
            Dm());
        },
        [x, m],
      ),
      E.useEffect(() => {
        const j = () => _({});
        return (
          document.addEventListener(Rf, j),
          () => document.removeEventListener(Rf, j)
        );
      }, []),
      y.jsx(Sr.div, {
        ...p,
        ref: H,
        style: {
          pointerEvents: W ? (te ? "auto" : "none") : void 0,
          ...n.style,
        },
        onFocusCapture: ta(n.onFocusCapture, X.onFocusCapture),
        onBlurCapture: ta(n.onBlurCapture, X.onBlurCapture),
        onPointerDownCapture: ta(
          n.onPointerDownCapture,
          K.onPointerDownCapture,
        ),
      })
    );
  });
vy.displayName = mS;
var bS = "DismissableLayerBranch",
  xS = E.forwardRef((n, r) => {
    const s = E.useContext(yy),
      l = E.useRef(null),
      c = wr(r, l);
    return (
      E.useEffect(() => {
        const f = l.current;
        if (f)
          return (
            s.branches.add(f),
            () => {
              s.branches.delete(f);
            }
          );
      }, [s.branches]),
      y.jsx(Sr.div, { ...n, ref: c })
    );
  });
xS.displayName = bS;
function wS(n, r = globalThis?.document) {
  const s = Co(n),
    l = E.useRef(!1),
    c = E.useRef(() => {});
  return (
    E.useEffect(() => {
      const f = (h) => {
          if (h.target && !l.current) {
            let p = function () {
              by(yS, s, m, { discrete: !0 });
            };
            const m = { originalEvent: h };
            h.pointerType === "touch"
              ? (r.removeEventListener("click", c.current),
                (c.current = p),
                r.addEventListener("click", c.current, { once: !0 }))
              : p();
          } else r.removeEventListener("click", c.current);
          l.current = !1;
        },
        d = window.setTimeout(() => {
          r.addEventListener("pointerdown", f);
        }, 0);
      return () => {
        (window.clearTimeout(d),
          r.removeEventListener("pointerdown", f),
          r.removeEventListener("click", c.current));
      };
    }, [r, s]),
    { onPointerDownCapture: () => (l.current = !0) }
  );
}
function SS(n, r = globalThis?.document) {
  const s = Co(n),
    l = E.useRef(!1);
  return (
    E.useEffect(() => {
      const c = (f) => {
        f.target &&
          !l.current &&
          by(vS, s, { originalEvent: f }, { discrete: !1 });
      };
      return (
        r.addEventListener("focusin", c),
        () => r.removeEventListener("focusin", c)
      );
    }, [r, s]),
    {
      onFocusCapture: () => (l.current = !0),
      onBlurCapture: () => (l.current = !1),
    }
  );
}
function Dm() {
  const n = new CustomEvent(Rf);
  document.dispatchEvent(n);
}
function by(n, r, s, { discrete: l }) {
  const c = s.originalEvent.target,
    f = new CustomEvent(n, { bubbles: !1, cancelable: !0, detail: s });
  (r && c.addEventListener(n, r, { once: !0 }),
    l ? pS(c, f) : c.dispatchEvent(f));
}
var Cs = globalThis?.document ? E.useLayoutEffect : () => {};
const AS = ["top", "right", "bottom", "left"],
  Pa = Math.min,
  It = Math.max,
  po = Math.round,
  eo = Math.floor,
  jn = (n) => ({ x: n, y: n }),
  _S = { left: "right", right: "left", bottom: "top", top: "bottom" },
  OS = { start: "end", end: "start" };
function Df(n, r, s) {
  return It(n, Pa(r, s));
}
function aa(n, r) {
  return typeof n == "function" ? n(r) : n;
}
function ra(n) {
  return n.split("-")[0];
}
function vi(n) {
  return n.split("-")[1];
}
function Jf(n) {
  return n === "x" ? "y" : "x";
}
function Wf(n) {
  return n === "y" ? "height" : "width";
}
const CS = new Set(["top", "bottom"]);
function Hn(n) {
  return CS.has(ra(n)) ? "y" : "x";
}
function $f(n) {
  return Jf(Hn(n));
}
function ES(n, r, s) {
  s === void 0 && (s = !1);
  const l = vi(n),
    c = $f(n),
    f = Wf(c);
  let d =
    c === "x"
      ? l === (s ? "end" : "start")
        ? "right"
        : "left"
      : l === "start"
        ? "bottom"
        : "top";
  return (r.reference[f] > r.floating[f] && (d = go(d)), [d, go(d)]);
}
function TS(n) {
  const r = go(n);
  return [Mf(n), r, Mf(r)];
}
function Mf(n) {
  return n.replace(/start|end/g, (r) => OS[r]);
}
const Mm = ["left", "right"],
  Nm = ["right", "left"],
  HS = ["top", "bottom"],
  jS = ["bottom", "top"];
function kS(n, r, s) {
  switch (n) {
    case "top":
    case "bottom":
      return s ? (r ? Nm : Mm) : r ? Mm : Nm;
    case "left":
    case "right":
      return r ? HS : jS;
    default:
      return [];
  }
}
function RS(n, r, s, l) {
  const c = vi(n);
  let f = kS(ra(n), s === "start", l);
  return (
    c && ((f = f.map((d) => d + "-" + c)), r && (f = f.concat(f.map(Mf)))),
    f
  );
}
function go(n) {
  return n.replace(/left|right|bottom|top/g, (r) => _S[r]);
}
function DS(n) {
  return { top: 0, right: 0, bottom: 0, left: 0, ...n };
}
function xy(n) {
  return typeof n != "number"
    ? DS(n)
    : { top: n, right: n, bottom: n, left: n };
}
function mo(n) {
  const { x: r, y: s, width: l, height: c } = n;
  return {
    width: l,
    height: c,
    top: s,
    left: r,
    right: r + l,
    bottom: s + c,
    x: r,
    y: s,
  };
}
function zm(n, r, s) {
  let { reference: l, floating: c } = n;
  const f = Hn(r),
    d = $f(r),
    h = Wf(d),
    p = ra(r),
    m = f === "y",
    x = l.x + l.width / 2 - c.width / 2,
    v = l.y + l.height / 2 - c.height / 2,
    w = l[h] / 2 - c[h] / 2;
  let _;
  switch (p) {
    case "top":
      _ = { x, y: l.y - c.height };
      break;
    case "bottom":
      _ = { x, y: l.y + l.height };
      break;
    case "right":
      _ = { x: l.x + l.width, y: v };
      break;
    case "left":
      _ = { x: l.x - c.width, y: v };
      break;
    default:
      _ = { x: l.x, y: l.y };
  }
  switch (vi(r)) {
    case "start":
      _[d] -= w * (s && m ? -1 : 1);
      break;
    case "end":
      _[d] += w * (s && m ? -1 : 1);
      break;
  }
  return _;
}
const MS = async (n, r, s) => {
  const {
      placement: l = "bottom",
      strategy: c = "absolute",
      middleware: f = [],
      platform: d,
    } = s,
    h = f.filter(Boolean),
    p = await (d.isRTL == null ? void 0 : d.isRTL(r));
  let m = await d.getElementRects({ reference: n, floating: r, strategy: c }),
    { x, y: v } = zm(m, l, p),
    w = l,
    _ = {},
    H = 0;
  for (let O = 0; O < h.length; O++) {
    const { name: B, fn: q } = h[O],
      {
        x: F,
        y: W,
        data: te,
        reset: K,
      } = await q({
        x,
        y: v,
        initialPlacement: l,
        placement: w,
        strategy: c,
        middlewareData: _,
        rects: m,
        platform: d,
        elements: { reference: n, floating: r },
      });
    ((x = F ?? x),
      (v = W ?? v),
      (_ = { ..._, [B]: { ..._[B], ...te } }),
      K &&
        H <= 50 &&
        (H++,
        typeof K == "object" &&
          (K.placement && (w = K.placement),
          K.rects &&
            (m =
              K.rects === !0
                ? await d.getElementRects({
                    reference: n,
                    floating: r,
                    strategy: c,
                  })
                : K.rects),
          ({ x, y: v } = zm(m, w, p))),
        (O = -1)));
  }
  return { x, y: v, placement: w, strategy: c, middlewareData: _ };
};
async function Es(n, r) {
  var s;
  r === void 0 && (r = {});
  const { x: l, y: c, platform: f, rects: d, elements: h, strategy: p } = n,
    {
      boundary: m = "clippingAncestors",
      rootBoundary: x = "viewport",
      elementContext: v = "floating",
      altBoundary: w = !1,
      padding: _ = 0,
    } = aa(r, n),
    H = xy(_),
    B = h[w ? (v === "floating" ? "reference" : "floating") : v],
    q = mo(
      await f.getClippingRect({
        element:
          (s = await (f.isElement == null ? void 0 : f.isElement(B))) == null ||
          s
            ? B
            : B.contextElement ||
              (await (f.getDocumentElement == null
                ? void 0
                : f.getDocumentElement(h.floating))),
        boundary: m,
        rootBoundary: x,
        strategy: p,
      }),
    ),
    F =
      v === "floating"
        ? { x: l, y: c, width: d.floating.width, height: d.floating.height }
        : d.reference,
    W = await (f.getOffsetParent == null
      ? void 0
      : f.getOffsetParent(h.floating)),
    te = (await (f.isElement == null ? void 0 : f.isElement(W)))
      ? (await (f.getScale == null ? void 0 : f.getScale(W))) || { x: 1, y: 1 }
      : { x: 1, y: 1 },
    K = mo(
      f.convertOffsetParentRelativeRectToViewportRelativeRect
        ? await f.convertOffsetParentRelativeRectToViewportRelativeRect({
            elements: h,
            rect: F,
            offsetParent: W,
            strategy: p,
          })
        : F,
    );
  return {
    top: (q.top - K.top + H.top) / te.y,
    bottom: (K.bottom - q.bottom + H.bottom) / te.y,
    left: (q.left - K.left + H.left) / te.x,
    right: (K.right - q.right + H.right) / te.x,
  };
}
const NS = (n) => ({
    name: "arrow",
    options: n,
    async fn(r) {
      const {
          x: s,
          y: l,
          placement: c,
          rects: f,
          platform: d,
          elements: h,
          middlewareData: p,
        } = r,
        { element: m, padding: x = 0 } = aa(n, r) || {};
      if (m == null) return {};
      const v = xy(x),
        w = { x: s, y: l },
        _ = $f(c),
        H = Wf(_),
        O = await d.getDimensions(m),
        B = _ === "y",
        q = B ? "top" : "left",
        F = B ? "bottom" : "right",
        W = B ? "clientHeight" : "clientWidth",
        te = f.reference[H] + f.reference[_] - w[_] - f.floating[H],
        K = w[_] - f.reference[_],
        X = await (d.getOffsetParent == null ? void 0 : d.getOffsetParent(m));
      let j = X ? X[W] : 0;
      (!j || !(await (d.isElement == null ? void 0 : d.isElement(X)))) &&
        (j = h.floating[W] || f.floating[H]);
      const P = te / 2 - K / 2,
        J = j / 2 - O[H] / 2 - 1,
        ee = Pa(v[q], J),
        ae = Pa(v[F], J),
        ne = ee,
        ue = j - O[H] - ae,
        le = j / 2 - O[H] / 2 + P,
        de = Df(ne, le, ue),
        C =
          !p.arrow &&
          vi(c) != null &&
          le !== de &&
          f.reference[H] / 2 - (le < ne ? ee : ae) - O[H] / 2 < 0,
        U = C ? (le < ne ? le - ne : le - ue) : 0;
      return {
        [_]: w[_] + U,
        data: {
          [_]: de,
          centerOffset: le - de - U,
          ...(C && { alignmentOffset: U }),
        },
        reset: C,
      };
    },
  }),
  zS = function (n) {
    return (
      n === void 0 && (n = {}),
      {
        name: "flip",
        options: n,
        async fn(r) {
          var s, l;
          const {
              placement: c,
              middlewareData: f,
              rects: d,
              initialPlacement: h,
              platform: p,
              elements: m,
            } = r,
            {
              mainAxis: x = !0,
              crossAxis: v = !0,
              fallbackPlacements: w,
              fallbackStrategy: _ = "bestFit",
              fallbackAxisSideDirection: H = "none",
              flipAlignment: O = !0,
              ...B
            } = aa(n, r);
          if ((s = f.arrow) != null && s.alignmentOffset) return {};
          const q = ra(c),
            F = Hn(h),
            W = ra(h) === h,
            te = await (p.isRTL == null ? void 0 : p.isRTL(m.floating)),
            K = w || (W || !O ? [go(h)] : TS(h)),
            X = H !== "none";
          !w && X && K.push(...RS(h, O, H, te));
          const j = [h, ...K],
            P = await Es(r, B),
            J = [];
          let ee = ((l = f.flip) == null ? void 0 : l.overflows) || [];
          if ((x && J.push(P[q]), v)) {
            const le = ES(c, d, te);
            J.push(P[le[0]], P[le[1]]);
          }
          if (
            ((ee = [...ee, { placement: c, overflows: J }]),
            !J.every((le) => le <= 0))
          ) {
            var ae, ne;
            const le = (((ae = f.flip) == null ? void 0 : ae.index) || 0) + 1,
              de = j[le];
            if (
              de &&
              (!(v === "alignment" ? F !== Hn(de) : !1) ||
                ee.every((R) =>
                  Hn(R.placement) === F ? R.overflows[0] > 0 : !0,
                ))
            )
              return {
                data: { index: le, overflows: ee },
                reset: { placement: de },
              };
            let C =
              (ne = ee
                .filter((U) => U.overflows[0] <= 0)
                .sort((U, R) => U.overflows[1] - R.overflows[1])[0]) == null
                ? void 0
                : ne.placement;
            if (!C)
              switch (_) {
                case "bestFit": {
                  var ue;
                  const U =
                    (ue = ee
                      .filter((R) => {
                        if (X) {
                          const ie = Hn(R.placement);
                          return ie === F || ie === "y";
                        }
                        return !0;
                      })
                      .map((R) => [
                        R.placement,
                        R.overflows
                          .filter((ie) => ie > 0)
                          .reduce((ie, he) => ie + he, 0),
                      ])
                      .sort((R, ie) => R[1] - ie[1])[0]) == null
                      ? void 0
                      : ue[0];
                  U && (C = U);
                  break;
                }
                case "initialPlacement":
                  C = h;
                  break;
              }
            if (c !== C) return { reset: { placement: C } };
          }
          return {};
        },
      }
    );
  };
function Bm(n, r) {
  return {
    top: n.top - r.height,
    right: n.right - r.width,
    bottom: n.bottom - r.height,
    left: n.left - r.width,
  };
}
function Um(n) {
  return AS.some((r) => n[r] >= 0);
}
const BS = function (n) {
    return (
      n === void 0 && (n = {}),
      {
        name: "hide",
        options: n,
        async fn(r) {
          const { rects: s } = r,
            { strategy: l = "referenceHidden", ...c } = aa(n, r);
          switch (l) {
            case "referenceHidden": {
              const f = await Es(r, { ...c, elementContext: "reference" }),
                d = Bm(f, s.reference);
              return {
                data: { referenceHiddenOffsets: d, referenceHidden: Um(d) },
              };
            }
            case "escaped": {
              const f = await Es(r, { ...c, altBoundary: !0 }),
                d = Bm(f, s.floating);
              return { data: { escapedOffsets: d, escaped: Um(d) } };
            }
            default:
              return {};
          }
        },
      }
    );
  },
  wy = new Set(["left", "top"]);
async function US(n, r) {
  const { placement: s, platform: l, elements: c } = n,
    f = await (l.isRTL == null ? void 0 : l.isRTL(c.floating)),
    d = ra(s),
    h = vi(s),
    p = Hn(s) === "y",
    m = wy.has(d) ? -1 : 1,
    x = f && p ? -1 : 1,
    v = aa(r, n);
  let {
    mainAxis: w,
    crossAxis: _,
    alignmentAxis: H,
  } = typeof v == "number"
    ? { mainAxis: v, crossAxis: 0, alignmentAxis: null }
    : {
        mainAxis: v.mainAxis || 0,
        crossAxis: v.crossAxis || 0,
        alignmentAxis: v.alignmentAxis,
      };
  return (
    h && typeof H == "number" && (_ = h === "end" ? H * -1 : H),
    p ? { x: _ * x, y: w * m } : { x: w * m, y: _ * x }
  );
}
const qS = function (n) {
    return (
      n === void 0 && (n = 0),
      {
        name: "offset",
        options: n,
        async fn(r) {
          var s, l;
          const { x: c, y: f, placement: d, middlewareData: h } = r,
            p = await US(r, n);
          return d === ((s = h.offset) == null ? void 0 : s.placement) &&
            (l = h.arrow) != null &&
            l.alignmentOffset
            ? {}
            : { x: c + p.x, y: f + p.y, data: { ...p, placement: d } };
        },
      }
    );
  },
  PS = function (n) {
    return (
      n === void 0 && (n = {}),
      {
        name: "shift",
        options: n,
        async fn(r) {
          const { x: s, y: l, placement: c } = r,
            {
              mainAxis: f = !0,
              crossAxis: d = !1,
              limiter: h = {
                fn: (B) => {
                  let { x: q, y: F } = B;
                  return { x: q, y: F };
                },
              },
              ...p
            } = aa(n, r),
            m = { x: s, y: l },
            x = await Es(r, p),
            v = Hn(ra(c)),
            w = Jf(v);
          let _ = m[w],
            H = m[v];
          if (f) {
            const B = w === "y" ? "top" : "left",
              q = w === "y" ? "bottom" : "right",
              F = _ + x[B],
              W = _ - x[q];
            _ = Df(F, _, W);
          }
          if (d) {
            const B = v === "y" ? "top" : "left",
              q = v === "y" ? "bottom" : "right",
              F = H + x[B],
              W = H - x[q];
            H = Df(F, H, W);
          }
          const O = h.fn({ ...r, [w]: _, [v]: H });
          return {
            ...O,
            data: { x: O.x - s, y: O.y - l, enabled: { [w]: f, [v]: d } },
          };
        },
      }
    );
  },
  LS = function (n) {
    return (
      n === void 0 && (n = {}),
      {
        options: n,
        fn(r) {
          const { x: s, y: l, placement: c, rects: f, middlewareData: d } = r,
            { offset: h = 0, mainAxis: p = !0, crossAxis: m = !0 } = aa(n, r),
            x = { x: s, y: l },
            v = Hn(c),
            w = Jf(v);
          let _ = x[w],
            H = x[v];
          const O = aa(h, r),
            B =
              typeof O == "number"
                ? { mainAxis: O, crossAxis: 0 }
                : { mainAxis: 0, crossAxis: 0, ...O };
          if (p) {
            const W = w === "y" ? "height" : "width",
              te = f.reference[w] - f.floating[W] + B.mainAxis,
              K = f.reference[w] + f.reference[W] - B.mainAxis;
            _ < te ? (_ = te) : _ > K && (_ = K);
          }
          if (m) {
            var q, F;
            const W = w === "y" ? "width" : "height",
              te = wy.has(ra(c)),
              K =
                f.reference[v] -
                f.floating[W] +
                ((te && ((q = d.offset) == null ? void 0 : q[v])) || 0) +
                (te ? 0 : B.crossAxis),
              X =
                f.reference[v] +
                f.reference[W] +
                (te ? 0 : ((F = d.offset) == null ? void 0 : F[v]) || 0) -
                (te ? B.crossAxis : 0);
            H < K ? (H = K) : H > X && (H = X);
          }
          return { [w]: _, [v]: H };
        },
      }
    );
  },
  QS = function (n) {
    return (
      n === void 0 && (n = {}),
      {
        name: "size",
        options: n,
        async fn(r) {
          var s, l;
          const { placement: c, rects: f, platform: d, elements: h } = r,
            { apply: p = () => {}, ...m } = aa(n, r),
            x = await Es(r, m),
            v = ra(c),
            w = vi(c),
            _ = Hn(c) === "y",
            { width: H, height: O } = f.floating;
          let B, q;
          v === "top" || v === "bottom"
            ? ((B = v),
              (q =
                w ===
                ((await (d.isRTL == null ? void 0 : d.isRTL(h.floating)))
                  ? "start"
                  : "end")
                  ? "left"
                  : "right"))
            : ((q = v), (B = w === "end" ? "top" : "bottom"));
          const F = O - x.top - x.bottom,
            W = H - x.left - x.right,
            te = Pa(O - x[B], F),
            K = Pa(H - x[q], W),
            X = !r.middlewareData.shift;
          let j = te,
            P = K;
          if (
            ((s = r.middlewareData.shift) != null && s.enabled.x && (P = W),
            (l = r.middlewareData.shift) != null && l.enabled.y && (j = F),
            X && !w)
          ) {
            const ee = It(x.left, 0),
              ae = It(x.right, 0),
              ne = It(x.top, 0),
              ue = It(x.bottom, 0);
            _
              ? (P =
                  H -
                  2 * (ee !== 0 || ae !== 0 ? ee + ae : It(x.left, x.right)))
              : (j =
                  O -
                  2 * (ne !== 0 || ue !== 0 ? ne + ue : It(x.top, x.bottom)));
          }
          await p({ ...r, availableWidth: P, availableHeight: j });
          const J = await d.getDimensions(h.floating);
          return H !== J.width || O !== J.height
            ? { reset: { rects: !0 } }
            : {};
        },
      }
    );
  };
function Eo() {
  return typeof window < "u";
}
function bi(n) {
  return Sy(n) ? (n.nodeName || "").toLowerCase() : "#document";
}
function Jt(n) {
  var r;
  return (
    (n == null || (r = n.ownerDocument) == null ? void 0 : r.defaultView) ||
    window
  );
}
function Dn(n) {
  var r;
  return (r = (Sy(n) ? n.ownerDocument : n.document) || window.document) == null
    ? void 0
    : r.documentElement;
}
function Sy(n) {
  return Eo() ? n instanceof Node || n instanceof Jt(n).Node : !1;
}
function mn(n) {
  return Eo() ? n instanceof Element || n instanceof Jt(n).Element : !1;
}
function kn(n) {
  return Eo() ? n instanceof HTMLElement || n instanceof Jt(n).HTMLElement : !1;
}
function qm(n) {
  return !Eo() || typeof ShadowRoot > "u"
    ? !1
    : n instanceof ShadowRoot || n instanceof Jt(n).ShadowRoot;
}
const GS = new Set(["inline", "contents"]);
function Ds(n) {
  const { overflow: r, overflowX: s, overflowY: l, display: c } = yn(n);
  return /auto|scroll|overlay|hidden|clip/.test(r + l + s) && !GS.has(c);
}
const YS = new Set(["table", "td", "th"]);
function KS(n) {
  return YS.has(bi(n));
}
const VS = [":popover-open", ":modal"];
function To(n) {
  return VS.some((r) => {
    try {
      return n.matches(r);
    } catch {
      return !1;
    }
  });
}
const XS = ["transform", "translate", "scale", "rotate", "perspective"],
  ZS = ["transform", "translate", "scale", "rotate", "perspective", "filter"],
  IS = ["paint", "layout", "strict", "content"];
function ed(n) {
  const r = td(),
    s = mn(n) ? yn(n) : n;
  return (
    XS.some((l) => (s[l] ? s[l] !== "none" : !1)) ||
    (s.containerType ? s.containerType !== "normal" : !1) ||
    (!r && (s.backdropFilter ? s.backdropFilter !== "none" : !1)) ||
    (!r && (s.filter ? s.filter !== "none" : !1)) ||
    ZS.some((l) => (s.willChange || "").includes(l)) ||
    IS.some((l) => (s.contain || "").includes(l))
  );
}
function FS(n) {
  let r = La(n);
  for (; kn(r) && !mi(r);) {
    if (ed(r)) return r;
    if (To(r)) return null;
    r = La(r);
  }
  return null;
}
function td() {
  return typeof CSS > "u" || !CSS.supports
    ? !1
    : CSS.supports("-webkit-backdrop-filter", "none");
}
const JS = new Set(["html", "body", "#document"]);
function mi(n) {
  return JS.has(bi(n));
}
function yn(n) {
  return Jt(n).getComputedStyle(n);
}
function Ho(n) {
  return mn(n)
    ? { scrollLeft: n.scrollLeft, scrollTop: n.scrollTop }
    : { scrollLeft: n.scrollX, scrollTop: n.scrollY };
}
function La(n) {
  if (bi(n) === "html") return n;
  const r = n.assignedSlot || n.parentNode || (qm(n) && n.host) || Dn(n);
  return qm(r) ? r.host : r;
}
function Ay(n) {
  const r = La(n);
  return mi(r)
    ? n.ownerDocument
      ? n.ownerDocument.body
      : n.body
    : kn(r) && Ds(r)
      ? r
      : Ay(r);
}
function Ts(n, r, s) {
  var l;
  (r === void 0 && (r = []), s === void 0 && (s = !0));
  const c = Ay(n),
    f = c === ((l = n.ownerDocument) == null ? void 0 : l.body),
    d = Jt(c);
  if (f) {
    const h = Nf(d);
    return r.concat(
      d,
      d.visualViewport || [],
      Ds(c) ? c : [],
      h && s ? Ts(h) : [],
    );
  }
  return r.concat(c, Ts(c, [], s));
}
function Nf(n) {
  return n.parent && Object.getPrototypeOf(n.parent) ? n.frameElement : null;
}
function _y(n) {
  const r = yn(n);
  let s = parseFloat(r.width) || 0,
    l = parseFloat(r.height) || 0;
  const c = kn(n),
    f = c ? n.offsetWidth : s,
    d = c ? n.offsetHeight : l,
    h = po(s) !== f || po(l) !== d;
  return (h && ((s = f), (l = d)), { width: s, height: l, $: h });
}
function nd(n) {
  return mn(n) ? n : n.contextElement;
}
function pi(n) {
  const r = nd(n);
  if (!kn(r)) return jn(1);
  const s = r.getBoundingClientRect(),
    { width: l, height: c, $: f } = _y(r);
  let d = (f ? po(s.width) : s.width) / l,
    h = (f ? po(s.height) : s.height) / c;
  return (
    (!d || !Number.isFinite(d)) && (d = 1),
    (!h || !Number.isFinite(h)) && (h = 1),
    { x: d, y: h }
  );
}
const WS = jn(0);
function Oy(n) {
  const r = Jt(n);
  return !td() || !r.visualViewport
    ? WS
    : { x: r.visualViewport.offsetLeft, y: r.visualViewport.offsetTop };
}
function $S(n, r, s) {
  return (r === void 0 && (r = !1), !s || (r && s !== Jt(n)) ? !1 : r);
}
function yr(n, r, s, l) {
  (r === void 0 && (r = !1), s === void 0 && (s = !1));
  const c = n.getBoundingClientRect(),
    f = nd(n);
  let d = jn(1);
  r && (l ? mn(l) && (d = pi(l)) : (d = pi(n)));
  const h = $S(f, s, l) ? Oy(f) : jn(0);
  let p = (c.left + h.x) / d.x,
    m = (c.top + h.y) / d.y,
    x = c.width / d.x,
    v = c.height / d.y;
  if (f) {
    const w = Jt(f),
      _ = l && mn(l) ? Jt(l) : l;
    let H = w,
      O = Nf(H);
    for (; O && l && _ !== H;) {
      const B = pi(O),
        q = O.getBoundingClientRect(),
        F = yn(O),
        W = q.left + (O.clientLeft + parseFloat(F.paddingLeft)) * B.x,
        te = q.top + (O.clientTop + parseFloat(F.paddingTop)) * B.y;
      ((p *= B.x),
        (m *= B.y),
        (x *= B.x),
        (v *= B.y),
        (p += W),
        (m += te),
        (H = Jt(O)),
        (O = Nf(H)));
    }
  }
  return mo({ width: x, height: v, x: p, y: m });
}
function jo(n, r) {
  const s = Ho(n).scrollLeft;
  return r ? r.left + s : yr(Dn(n)).left + s;
}
function Cy(n, r) {
  const s = n.getBoundingClientRect(),
    l = s.left + r.scrollLeft - jo(n, s),
    c = s.top + r.scrollTop;
  return { x: l, y: c };
}
function eA(n) {
  let { elements: r, rect: s, offsetParent: l, strategy: c } = n;
  const f = c === "fixed",
    d = Dn(l),
    h = r ? To(r.floating) : !1;
  if (l === d || (h && f)) return s;
  let p = { scrollLeft: 0, scrollTop: 0 },
    m = jn(1);
  const x = jn(0),
    v = kn(l);
  if (
    (v || (!v && !f)) &&
    ((bi(l) !== "body" || Ds(d)) && (p = Ho(l)), kn(l))
  ) {
    const _ = yr(l);
    ((m = pi(l)), (x.x = _.x + l.clientLeft), (x.y = _.y + l.clientTop));
  }
  const w = d && !v && !f ? Cy(d, p) : jn(0);
  return {
    width: s.width * m.x,
    height: s.height * m.y,
    x: s.x * m.x - p.scrollLeft * m.x + x.x + w.x,
    y: s.y * m.y - p.scrollTop * m.y + x.y + w.y,
  };
}
function tA(n) {
  return Array.from(n.getClientRects());
}
function nA(n) {
  const r = Dn(n),
    s = Ho(n),
    l = n.ownerDocument.body,
    c = It(r.scrollWidth, r.clientWidth, l.scrollWidth, l.clientWidth),
    f = It(r.scrollHeight, r.clientHeight, l.scrollHeight, l.clientHeight);
  let d = -s.scrollLeft + jo(n);
  const h = -s.scrollTop;
  return (
    yn(l).direction === "rtl" && (d += It(r.clientWidth, l.clientWidth) - c),
    { width: c, height: f, x: d, y: h }
  );
}
const Pm = 25;
function aA(n, r) {
  const s = Jt(n),
    l = Dn(n),
    c = s.visualViewport;
  let f = l.clientWidth,
    d = l.clientHeight,
    h = 0,
    p = 0;
  if (c) {
    ((f = c.width), (d = c.height));
    const x = td();
    (!x || (x && r === "fixed")) && ((h = c.offsetLeft), (p = c.offsetTop));
  }
  const m = jo(l);
  if (m <= 0) {
    const x = l.ownerDocument,
      v = x.body,
      w = getComputedStyle(v),
      _ =
        (x.compatMode === "CSS1Compat" &&
          parseFloat(w.marginLeft) + parseFloat(w.marginRight)) ||
        0,
      H = Math.abs(l.clientWidth - v.clientWidth - _);
    H <= Pm && (f -= H);
  } else m <= Pm && (f += m);
  return { width: f, height: d, x: h, y: p };
}
const rA = new Set(["absolute", "fixed"]);
function iA(n, r) {
  const s = yr(n, !0, r === "fixed"),
    l = s.top + n.clientTop,
    c = s.left + n.clientLeft,
    f = kn(n) ? pi(n) : jn(1),
    d = n.clientWidth * f.x,
    h = n.clientHeight * f.y,
    p = c * f.x,
    m = l * f.y;
  return { width: d, height: h, x: p, y: m };
}
function Lm(n, r, s) {
  let l;
  if (r === "viewport") l = aA(n, s);
  else if (r === "document") l = nA(Dn(n));
  else if (mn(r)) l = iA(r, s);
  else {
    const c = Oy(n);
    l = { x: r.x - c.x, y: r.y - c.y, width: r.width, height: r.height };
  }
  return mo(l);
}
function Ey(n, r) {
  const s = La(n);
  return s === r || !mn(s) || mi(s)
    ? !1
    : yn(s).position === "fixed" || Ey(s, r);
}
function sA(n, r) {
  const s = r.get(n);
  if (s) return s;
  let l = Ts(n, [], !1).filter((h) => mn(h) && bi(h) !== "body"),
    c = null;
  const f = yn(n).position === "fixed";
  let d = f ? La(n) : n;
  for (; mn(d) && !mi(d);) {
    const h = yn(d),
      p = ed(d);
    (!p && h.position === "fixed" && (c = null),
      (
        f
          ? !p && !c
          : (!p && h.position === "static" && !!c && rA.has(c.position)) ||
            (Ds(d) && !p && Ey(n, d))
      )
        ? (l = l.filter((x) => x !== d))
        : (c = h),
      (d = La(d)));
  }
  return (r.set(n, l), l);
}
function lA(n) {
  let { element: r, boundary: s, rootBoundary: l, strategy: c } = n;
  const d = [
      ...(s === "clippingAncestors"
        ? To(r)
          ? []
          : sA(r, this._c)
        : [].concat(s)),
      l,
    ],
    h = d[0],
    p = d.reduce(
      (m, x) => {
        const v = Lm(r, x, c);
        return (
          (m.top = It(v.top, m.top)),
          (m.right = Pa(v.right, m.right)),
          (m.bottom = Pa(v.bottom, m.bottom)),
          (m.left = It(v.left, m.left)),
          m
        );
      },
      Lm(r, h, c),
    );
  return {
    width: p.right - p.left,
    height: p.bottom - p.top,
    x: p.left,
    y: p.top,
  };
}
function oA(n) {
  const { width: r, height: s } = _y(n);
  return { width: r, height: s };
}
function cA(n, r, s) {
  const l = kn(r),
    c = Dn(r),
    f = s === "fixed",
    d = yr(n, !0, f, r);
  let h = { scrollLeft: 0, scrollTop: 0 };
  const p = jn(0);
  function m() {
    p.x = jo(c);
  }
  if (l || (!l && !f))
    if (((bi(r) !== "body" || Ds(c)) && (h = Ho(r)), l)) {
      const _ = yr(r, !0, f, r);
      ((p.x = _.x + r.clientLeft), (p.y = _.y + r.clientTop));
    } else c && m();
  f && !l && c && m();
  const x = c && !l && !f ? Cy(c, h) : jn(0),
    v = d.left + h.scrollLeft - p.x - x.x,
    w = d.top + h.scrollTop - p.y - x.y;
  return { x: v, y: w, width: d.width, height: d.height };
}
function rf(n) {
  return yn(n).position === "static";
}
function Qm(n, r) {
  if (!kn(n) || yn(n).position === "fixed") return null;
  if (r) return r(n);
  let s = n.offsetParent;
  return (Dn(n) === s && (s = s.ownerDocument.body), s);
}
function Ty(n, r) {
  const s = Jt(n);
  if (To(n)) return s;
  if (!kn(n)) {
    let c = La(n);
    for (; c && !mi(c);) {
      if (mn(c) && !rf(c)) return c;
      c = La(c);
    }
    return s;
  }
  let l = Qm(n, r);
  for (; l && KS(l) && rf(l);) l = Qm(l, r);
  return l && mi(l) && rf(l) && !ed(l) ? s : l || FS(n) || s;
}
const uA = async function (n) {
  const r = this.getOffsetParent || Ty,
    s = this.getDimensions,
    l = await s(n.floating);
  return {
    reference: cA(n.reference, await r(n.floating), n.strategy),
    floating: { x: 0, y: 0, width: l.width, height: l.height },
  };
};
function fA(n) {
  return yn(n).direction === "rtl";
}
const dA = {
  convertOffsetParentRelativeRectToViewportRelativeRect: eA,
  getDocumentElement: Dn,
  getClippingRect: lA,
  getOffsetParent: Ty,
  getElementRects: uA,
  getClientRects: tA,
  getDimensions: oA,
  getScale: pi,
  isElement: mn,
  isRTL: fA,
};
function Hy(n, r) {
  return (
    n.x === r.x && n.y === r.y && n.width === r.width && n.height === r.height
  );
}
function hA(n, r) {
  let s = null,
    l;
  const c = Dn(n);
  function f() {
    var h;
    (clearTimeout(l), (h = s) == null || h.disconnect(), (s = null));
  }
  function d(h, p) {
    (h === void 0 && (h = !1), p === void 0 && (p = 1), f());
    const m = n.getBoundingClientRect(),
      { left: x, top: v, width: w, height: _ } = m;
    if ((h || r(), !w || !_)) return;
    const H = eo(v),
      O = eo(c.clientWidth - (x + w)),
      B = eo(c.clientHeight - (v + _)),
      q = eo(x),
      W = {
        rootMargin: -H + "px " + -O + "px " + -B + "px " + -q + "px",
        threshold: It(0, Pa(1, p)) || 1,
      };
    let te = !0;
    function K(X) {
      const j = X[0].intersectionRatio;
      if (j !== p) {
        if (!te) return d();
        j
          ? d(!1, j)
          : (l = setTimeout(() => {
              d(!1, 1e-7);
            }, 1e3));
      }
      (j === 1 && !Hy(m, n.getBoundingClientRect()) && d(), (te = !1));
    }
    try {
      s = new IntersectionObserver(K, { ...W, root: c.ownerDocument });
    } catch {
      s = new IntersectionObserver(K, W);
    }
    s.observe(n);
  }
  return (d(!0), f);
}
function pA(n, r, s, l) {
  l === void 0 && (l = {});
  const {
      ancestorScroll: c = !0,
      ancestorResize: f = !0,
      elementResize: d = typeof ResizeObserver == "function",
      layoutShift: h = typeof IntersectionObserver == "function",
      animationFrame: p = !1,
    } = l,
    m = nd(n),
    x = c || f ? [...(m ? Ts(m) : []), ...Ts(r)] : [];
  x.forEach((q) => {
    (c && q.addEventListener("scroll", s, { passive: !0 }),
      f && q.addEventListener("resize", s));
  });
  const v = m && h ? hA(m, s) : null;
  let w = -1,
    _ = null;
  d &&
    ((_ = new ResizeObserver((q) => {
      let [F] = q;
      (F &&
        F.target === m &&
        _ &&
        (_.unobserve(r),
        cancelAnimationFrame(w),
        (w = requestAnimationFrame(() => {
          var W;
          (W = _) == null || W.observe(r);
        }))),
        s());
    })),
    m && !p && _.observe(m),
    _.observe(r));
  let H,
    O = p ? yr(n) : null;
  p && B();
  function B() {
    const q = yr(n);
    (O && !Hy(O, q) && s(), (O = q), (H = requestAnimationFrame(B)));
  }
  return (
    s(),
    () => {
      var q;
      (x.forEach((F) => {
        (c && F.removeEventListener("scroll", s),
          f && F.removeEventListener("resize", s));
      }),
        v?.(),
        (q = _) == null || q.disconnect(),
        (_ = null),
        p && cancelAnimationFrame(H));
    }
  );
}
const gA = qS,
  mA = PS,
  yA = zS,
  vA = QS,
  bA = BS,
  Gm = NS,
  xA = LS,
  wA = (n, r, s) => {
    const l = new Map(),
      c = { platform: dA, ...s },
      f = { ...c.platform, _c: l };
    return MS(n, r, { ...c, platform: f });
  };
var SA = typeof document < "u",
  AA = function () {},
  co = SA ? E.useLayoutEffect : AA;
function yo(n, r) {
  if (n === r) return !0;
  if (typeof n != typeof r) return !1;
  if (typeof n == "function" && n.toString() === r.toString()) return !0;
  let s, l, c;
  if (n && r && typeof n == "object") {
    if (Array.isArray(n)) {
      if (((s = n.length), s !== r.length)) return !1;
      for (l = s; l-- !== 0;) if (!yo(n[l], r[l])) return !1;
      return !0;
    }
    if (((c = Object.keys(n)), (s = c.length), s !== Object.keys(r).length))
      return !1;
    for (l = s; l-- !== 0;) if (!{}.hasOwnProperty.call(r, c[l])) return !1;
    for (l = s; l-- !== 0;) {
      const f = c[l];
      if (!(f === "_owner" && n.$$typeof) && !yo(n[f], r[f])) return !1;
    }
    return !0;
  }
  return n !== n && r !== r;
}
function jy(n) {
  return typeof window > "u"
    ? 1
    : (n.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function Ym(n, r) {
  const s = jy(n);
  return Math.round(r * s) / s;
}
function sf(n) {
  const r = E.useRef(n);
  return (
    co(() => {
      r.current = n;
    }),
    r
  );
}
function _A(n) {
  n === void 0 && (n = {});
  const {
      placement: r = "bottom",
      strategy: s = "absolute",
      middleware: l = [],
      platform: c,
      elements: { reference: f, floating: d } = {},
      transform: h = !0,
      whileElementsMounted: p,
      open: m,
    } = n,
    [x, v] = E.useState({
      x: 0,
      y: 0,
      strategy: s,
      placement: r,
      middlewareData: {},
      isPositioned: !1,
    }),
    [w, _] = E.useState(l);
  yo(w, l) || _(l);
  const [H, O] = E.useState(null),
    [B, q] = E.useState(null),
    F = E.useCallback((R) => {
      R !== X.current && ((X.current = R), O(R));
    }, []),
    W = E.useCallback((R) => {
      R !== j.current && ((j.current = R), q(R));
    }, []),
    te = f || H,
    K = d || B,
    X = E.useRef(null),
    j = E.useRef(null),
    P = E.useRef(x),
    J = p != null,
    ee = sf(p),
    ae = sf(c),
    ne = sf(m),
    ue = E.useCallback(() => {
      if (!X.current || !j.current) return;
      const R = { placement: r, strategy: s, middleware: w };
      (ae.current && (R.platform = ae.current),
        wA(X.current, j.current, R).then((ie) => {
          const he = { ...ie, isPositioned: ne.current !== !1 };
          le.current &&
            !yo(P.current, he) &&
            ((P.current = he),
            Ff.flushSync(() => {
              v(he);
            }));
        }));
    }, [w, r, s, ae, ne]);
  co(() => {
    m === !1 &&
      P.current.isPositioned &&
      ((P.current.isPositioned = !1), v((R) => ({ ...R, isPositioned: !1 })));
  }, [m]);
  const le = E.useRef(!1);
  (co(
    () => (
      (le.current = !0),
      () => {
        le.current = !1;
      }
    ),
    [],
  ),
    co(() => {
      if ((te && (X.current = te), K && (j.current = K), te && K)) {
        if (ee.current) return ee.current(te, K, ue);
        ue();
      }
    }, [te, K, ue, ee, J]));
  const de = E.useMemo(
      () => ({ reference: X, floating: j, setReference: F, setFloating: W }),
      [F, W],
    ),
    C = E.useMemo(() => ({ reference: te, floating: K }), [te, K]),
    U = E.useMemo(() => {
      const R = { position: s, left: 0, top: 0 };
      if (!C.floating) return R;
      const ie = Ym(C.floating, x.x),
        he = Ym(C.floating, x.y);
      return h
        ? {
            ...R,
            transform: "translate(" + ie + "px, " + he + "px)",
            ...(jy(C.floating) >= 1.5 && { willChange: "transform" }),
          }
        : { position: s, left: ie, top: he };
    }, [s, h, C.floating, x.x, x.y]);
  return E.useMemo(
    () => ({ ...x, update: ue, refs: de, elements: C, floatingStyles: U }),
    [x, ue, de, C, U],
  );
}
const OA = (n) => {
    function r(s) {
      return {}.hasOwnProperty.call(s, "current");
    }
    return {
      name: "arrow",
      options: n,
      fn(s) {
        const { element: l, padding: c } = typeof n == "function" ? n(s) : n;
        return l && r(l)
          ? l.current != null
            ? Gm({ element: l.current, padding: c }).fn(s)
            : {}
          : l
            ? Gm({ element: l, padding: c }).fn(s)
            : {};
      },
    };
  },
  CA = (n, r) => ({ ...gA(n), options: [n, r] }),
  EA = (n, r) => ({ ...mA(n), options: [n, r] }),
  TA = (n, r) => ({ ...xA(n), options: [n, r] }),
  HA = (n, r) => ({ ...yA(n), options: [n, r] }),
  jA = (n, r) => ({ ...vA(n), options: [n, r] }),
  kA = (n, r) => ({ ...bA(n), options: [n, r] }),
  RA = (n, r) => ({ ...OA(n), options: [n, r] });
var DA = "Arrow",
  ky = E.forwardRef((n, r) => {
    const { children: s, width: l = 10, height: c = 5, ...f } = n;
    return y.jsx(Sr.svg, {
      ...f,
      ref: r,
      width: l,
      height: c,
      viewBox: "0 0 30 10",
      preserveAspectRatio: "none",
      children: n.asChild ? s : y.jsx("polygon", { points: "0,0 30,0 15,10" }),
    });
  });
ky.displayName = DA;
var MA = ky;
function NA(n) {
  const [r, s] = E.useState(void 0);
  return (
    Cs(() => {
      if (n) {
        s({ width: n.offsetWidth, height: n.offsetHeight });
        const l = new ResizeObserver((c) => {
          if (!Array.isArray(c) || !c.length) return;
          const f = c[0];
          let d, h;
          if ("borderBoxSize" in f) {
            const p = f.borderBoxSize,
              m = Array.isArray(p) ? p[0] : p;
            ((d = m.inlineSize), (h = m.blockSize));
          } else ((d = n.offsetWidth), (h = n.offsetHeight));
          s({ width: d, height: h });
        });
        return (l.observe(n, { box: "border-box" }), () => l.unobserve(n));
      } else s(void 0);
    }, [n]),
    r
  );
}
var Ry = "Popper",
  [Dy, My] = py(Ry),
  [ZO, Ny] = Dy(Ry),
  zy = "PopperAnchor",
  By = E.forwardRef((n, r) => {
    const { __scopePopper: s, virtualRef: l, ...c } = n,
      f = Ny(zy, s),
      d = E.useRef(null),
      h = wr(r, d),
      p = E.useRef(null);
    return (
      E.useEffect(() => {
        const m = p.current;
        ((p.current = l?.current || d.current),
          m !== p.current && f.onAnchorChange(p.current));
      }),
      l ? null : y.jsx(Sr.div, { ...c, ref: h })
    );
  });
By.displayName = zy;
var ad = "PopperContent",
  [zA, BA] = Dy(ad),
  Uy = E.forwardRef((n, r) => {
    const {
        __scopePopper: s,
        side: l = "bottom",
        sideOffset: c = 0,
        align: f = "center",
        alignOffset: d = 0,
        arrowPadding: h = 0,
        avoidCollisions: p = !0,
        collisionBoundary: m = [],
        collisionPadding: x = 0,
        sticky: v = "partial",
        hideWhenDetached: w = !1,
        updatePositionStrategy: _ = "optimized",
        onPlaced: H,
        ...O
      } = n,
      B = Ny(ad, s),
      [q, F] = E.useState(null),
      W = wr(r, (oe) => F(oe)),
      [te, K] = E.useState(null),
      X = NA(te),
      j = X?.width ?? 0,
      P = X?.height ?? 0,
      J = l + (f !== "center" ? "-" + f : ""),
      ee =
        typeof x == "number"
          ? x
          : { top: 0, right: 0, bottom: 0, left: 0, ...x },
      ae = Array.isArray(m) ? m : [m],
      ne = ae.length > 0,
      ue = { padding: ee, boundary: ae.filter(qA), altBoundary: ne },
      {
        refs: le,
        floatingStyles: de,
        placement: C,
        isPositioned: U,
        middlewareData: R,
      } = _A({
        strategy: "fixed",
        placement: J,
        whileElementsMounted: (...oe) =>
          pA(...oe, { animationFrame: _ === "always" }),
        elements: { reference: B.anchor },
        middleware: [
          CA({ mainAxis: c + P, alignmentAxis: d }),
          p &&
            EA({
              mainAxis: !0,
              crossAxis: !1,
              limiter: v === "partial" ? TA() : void 0,
              ...ue,
            }),
          p && HA({ ...ue }),
          jA({
            ...ue,
            apply: ({
              elements: oe,
              rects: be,
              availableWidth: Oe,
              availableHeight: Ie,
            }) => {
              const { width: ot, height: at } = be.reference,
                un = oe.floating.style;
              (un.setProperty("--radix-popper-available-width", `${Oe}px`),
                un.setProperty("--radix-popper-available-height", `${Ie}px`),
                un.setProperty("--radix-popper-anchor-width", `${ot}px`),
                un.setProperty("--radix-popper-anchor-height", `${at}px`));
            },
          }),
          te && RA({ element: te, padding: h }),
          PA({ arrowWidth: j, arrowHeight: P }),
          w && kA({ strategy: "referenceHidden", ...ue }),
        ],
      }),
      [ie, he] = Ly(C),
      S = Co(H);
    Cs(() => {
      U && S?.();
    }, [U, S]);
    const Q = R.arrow?.x,
      N = R.arrow?.y,
      Y = R.arrow?.centerOffset !== 0,
      [$, fe] = E.useState();
    return (
      Cs(() => {
        q && fe(window.getComputedStyle(q).zIndex);
      }, [q]),
      y.jsx("div", {
        ref: le.setFloating,
        "data-radix-popper-content-wrapper": "",
        style: {
          ...de,
          transform: U ? de.transform : "translate(0, -200%)",
          minWidth: "max-content",
          zIndex: $,
          "--radix-popper-transform-origin": [
            R.transformOrigin?.x,
            R.transformOrigin?.y,
          ].join(" "),
          ...(R.hide?.referenceHidden && {
            visibility: "hidden",
            pointerEvents: "none",
          }),
        },
        dir: n.dir,
        children: y.jsx(zA, {
          scope: s,
          placedSide: ie,
          onArrowChange: K,
          arrowX: Q,
          arrowY: N,
          shouldHideArrow: Y,
          children: y.jsx(Sr.div, {
            "data-side": ie,
            "data-align": he,
            ...O,
            ref: W,
            style: { ...O.style, animation: U ? void 0 : "none" },
          }),
        }),
      })
    );
  });
Uy.displayName = ad;
var qy = "PopperArrow",
  UA = { top: "bottom", right: "left", bottom: "top", left: "right" },
  Py = E.forwardRef(function (r, s) {
    const { __scopePopper: l, ...c } = r,
      f = BA(qy, l),
      d = UA[f.placedSide];
    return y.jsx("span", {
      ref: f.onArrowChange,
      style: {
        position: "absolute",
        left: f.arrowX,
        top: f.arrowY,
        [d]: 0,
        transformOrigin: {
          top: "",
          right: "0 0",
          bottom: "center 0",
          left: "100% 0",
        }[f.placedSide],
        transform: {
          top: "translateY(100%)",
          right: "translateY(50%) rotate(90deg) translateX(-50%)",
          bottom: "rotate(180deg)",
          left: "translateY(50%) rotate(-90deg) translateX(50%)",
        }[f.placedSide],
        visibility: f.shouldHideArrow ? "hidden" : void 0,
      },
      children: y.jsx(MA, {
        ...c,
        ref: s,
        style: { ...c.style, display: "block" },
      }),
    });
  });
Py.displayName = qy;
function qA(n) {
  return n !== null;
}
var PA = (n) => ({
  name: "transformOrigin",
  options: n,
  fn(r) {
    const { placement: s, rects: l, middlewareData: c } = r,
      d = c.arrow?.centerOffset !== 0,
      h = d ? 0 : n.arrowWidth,
      p = d ? 0 : n.arrowHeight,
      [m, x] = Ly(s),
      v = { start: "0%", center: "50%", end: "100%" }[x],
      w = (c.arrow?.x ?? 0) + h / 2,
      _ = (c.arrow?.y ?? 0) + p / 2;
    let H = "",
      O = "";
    return (
      m === "bottom"
        ? ((H = d ? v : `${w}px`), (O = `${-p}px`))
        : m === "top"
          ? ((H = d ? v : `${w}px`), (O = `${l.floating.height + p}px`))
          : m === "right"
            ? ((H = `${-p}px`), (O = d ? v : `${_}px`))
            : m === "left" &&
              ((H = `${l.floating.width + p}px`), (O = d ? v : `${_}px`)),
      { data: { x: H, y: O } }
    );
  },
});
function Ly(n) {
  const [r, s = "center"] = n.split("-");
  return [r, s];
}
var LA = By,
  QA = Uy,
  GA = Py;
function YA(n, r) {
  return E.useReducer((s, l) => r[s][l] ?? s, n);
}
var Qy = (n) => {
  const { present: r, children: s } = n,
    l = KA(r),
    c =
      typeof s == "function" ? s({ present: l.isPresent }) : E.Children.only(s),
    f = wr(l.ref, VA(c));
  return typeof s == "function" || l.isPresent
    ? E.cloneElement(c, { ref: f })
    : null;
};
Qy.displayName = "Presence";
function KA(n) {
  const [r, s] = E.useState(),
    l = E.useRef(null),
    c = E.useRef(n),
    f = E.useRef("none"),
    d = n ? "mounted" : "unmounted",
    [h, p] = YA(d, {
      mounted: { UNMOUNT: "unmounted", ANIMATION_OUT: "unmountSuspended" },
      unmountSuspended: { MOUNT: "mounted", ANIMATION_END: "unmounted" },
      unmounted: { MOUNT: "mounted" },
    });
  return (
    E.useEffect(() => {
      const m = to(l.current);
      f.current = h === "mounted" ? m : "none";
    }, [h]),
    Cs(() => {
      const m = l.current,
        x = c.current;
      if (x !== n) {
        const w = f.current,
          _ = to(m);
        (n
          ? p("MOUNT")
          : _ === "none" || m?.display === "none"
            ? p("UNMOUNT")
            : p(x && w !== _ ? "ANIMATION_OUT" : "UNMOUNT"),
          (c.current = n));
      }
    }, [n, p]),
    Cs(() => {
      if (r) {
        let m;
        const x = r.ownerDocument.defaultView ?? window,
          v = (_) => {
            const O = to(l.current).includes(CSS.escape(_.animationName));
            if (_.target === r && O && (p("ANIMATION_END"), !c.current)) {
              const B = r.style.animationFillMode;
              ((r.style.animationFillMode = "forwards"),
                (m = x.setTimeout(() => {
                  r.style.animationFillMode === "forwards" &&
                    (r.style.animationFillMode = B);
                })));
            }
          },
          w = (_) => {
            _.target === r && (f.current = to(l.current));
          };
        return (
          r.addEventListener("animationstart", w),
          r.addEventListener("animationcancel", v),
          r.addEventListener("animationend", v),
          () => {
            (x.clearTimeout(m),
              r.removeEventListener("animationstart", w),
              r.removeEventListener("animationcancel", v),
              r.removeEventListener("animationend", v));
          }
        );
      } else p("ANIMATION_END");
    }, [r, p]),
    {
      isPresent: ["mounted", "unmountSuspended"].includes(h),
      ref: E.useCallback((m) => {
        ((l.current = m ? getComputedStyle(m) : null), s(m));
      }, []),
    }
  );
}
function to(n) {
  return n?.animationName || "none";
}
function VA(n) {
  let r = Object.getOwnPropertyDescriptor(n.props, "ref")?.get,
    s = r && "isReactWarning" in r && r.isReactWarning;
  return s
    ? n.ref
    : ((r = Object.getOwnPropertyDescriptor(n, "ref")?.get),
      (s = r && "isReactWarning" in r && r.isReactWarning),
      s ? n.props.ref : n.props.ref || n.ref);
}
var XA = Object.freeze({
    position: "absolute",
    border: 0,
    width: 1,
    height: 1,
    padding: 0,
    margin: -1,
    overflow: "hidden",
    clip: "rect(0, 0, 0, 0)",
    whiteSpace: "nowrap",
    wordWrap: "normal",
  }),
  ZA = "VisuallyHidden",
  Gy = E.forwardRef((n, r) =>
    y.jsx(Sr.span, { ...n, ref: r, style: { ...XA, ...n.style } }),
  );
Gy.displayName = ZA;
var IA = Gy,
  [ko] = py("Tooltip", [My]),
  rd = My(),
  Yy = "TooltipProvider",
  FA = 700,
  Km = "tooltip.open",
  [JA, Ky] = ko(Yy),
  Vy = (n) => {
    const {
        __scopeTooltip: r,
        delayDuration: s = FA,
        skipDelayDuration: l = 300,
        disableHoverableContent: c = !1,
        children: f,
      } = n,
      d = E.useRef(!0),
      h = E.useRef(!1),
      p = E.useRef(0);
    return (
      E.useEffect(() => {
        const m = p.current;
        return () => window.clearTimeout(m);
      }, []),
      y.jsx(JA, {
        scope: r,
        isOpenDelayedRef: d,
        delayDuration: s,
        onOpen: E.useCallback(() => {
          (window.clearTimeout(p.current), (d.current = !1));
        }, []),
        onClose: E.useCallback(() => {
          (window.clearTimeout(p.current),
            (p.current = window.setTimeout(() => (d.current = !0), l)));
        }, [l]),
        isPointerInTransitRef: h,
        onPointerInTransitChange: E.useCallback((m) => {
          h.current = m;
        }, []),
        disableHoverableContent: c,
        children: f,
      })
    );
  };
Vy.displayName = Yy;
var Xy = "Tooltip",
  [IO, Ro] = ko(Xy),
  zf = "TooltipTrigger",
  WA = E.forwardRef((n, r) => {
    const { __scopeTooltip: s, ...l } = n,
      c = Ro(zf, s),
      f = Ky(zf, s),
      d = rd(s),
      h = E.useRef(null),
      p = wr(r, h, c.onTriggerChange),
      m = E.useRef(!1),
      x = E.useRef(!1),
      v = E.useCallback(() => (m.current = !1), []);
    return (
      E.useEffect(
        () => () => document.removeEventListener("pointerup", v),
        [v],
      ),
      y.jsx(LA, {
        asChild: !0,
        ...d,
        children: y.jsx(Sr.button, {
          "aria-describedby": c.open ? c.contentId : void 0,
          "data-state": c.stateAttribute,
          ...l,
          ref: p,
          onPointerMove: ta(n.onPointerMove, (w) => {
            w.pointerType !== "touch" &&
              !x.current &&
              !f.isPointerInTransitRef.current &&
              (c.onTriggerEnter(), (x.current = !0));
          }),
          onPointerLeave: ta(n.onPointerLeave, () => {
            (c.onTriggerLeave(), (x.current = !1));
          }),
          onPointerDown: ta(n.onPointerDown, () => {
            (c.open && c.onClose(),
              (m.current = !0),
              document.addEventListener("pointerup", v, { once: !0 }));
          }),
          onFocus: ta(n.onFocus, () => {
            m.current || c.onOpen();
          }),
          onBlur: ta(n.onBlur, c.onClose),
          onClick: ta(n.onClick, c.onClose),
        }),
      })
    );
  });
WA.displayName = zf;
var $A = "TooltipPortal",
  [FO, e_] = ko($A, { forceMount: void 0 }),
  yi = "TooltipContent",
  t_ = E.forwardRef((n, r) => {
    const s = e_(yi, n.__scopeTooltip),
      { forceMount: l = s.forceMount, side: c = "top", ...f } = n,
      d = Ro(yi, n.__scopeTooltip);
    return y.jsx(Qy, {
      present: l || d.open,
      children: d.disableHoverableContent
        ? y.jsx(Zy, { side: c, ...f, ref: r })
        : y.jsx(n_, { side: c, ...f, ref: r }),
    });
  }),
  n_ = E.forwardRef((n, r) => {
    const s = Ro(yi, n.__scopeTooltip),
      l = Ky(yi, n.__scopeTooltip),
      c = E.useRef(null),
      f = wr(r, c),
      [d, h] = E.useState(null),
      { trigger: p, onClose: m } = s,
      x = c.current,
      { onPointerInTransitChange: v } = l,
      w = E.useCallback(() => {
        (h(null), v(!1));
      }, [v]),
      _ = E.useCallback(
        (H, O) => {
          const B = H.currentTarget,
            q = { x: H.clientX, y: H.clientY },
            F = l_(q, B.getBoundingClientRect()),
            W = o_(q, F),
            te = c_(O.getBoundingClientRect()),
            K = f_([...W, ...te]);
          (h(K), v(!0));
        },
        [v],
      );
    return (
      E.useEffect(() => () => w(), [w]),
      E.useEffect(() => {
        if (p && x) {
          const H = (B) => _(B, x),
            O = (B) => _(B, p);
          return (
            p.addEventListener("pointerleave", H),
            x.addEventListener("pointerleave", O),
            () => {
              (p.removeEventListener("pointerleave", H),
                x.removeEventListener("pointerleave", O));
            }
          );
        }
      }, [p, x, _, w]),
      E.useEffect(() => {
        if (d) {
          const H = (O) => {
            const B = O.target,
              q = { x: O.clientX, y: O.clientY },
              F = p?.contains(B) || x?.contains(B),
              W = !u_(q, d);
            F ? w() : W && (w(), m());
          };
          return (
            document.addEventListener("pointermove", H),
            () => document.removeEventListener("pointermove", H)
          );
        }
      }, [p, x, d, m, w]),
      y.jsx(Zy, { ...n, ref: f })
    );
  }),
  [a_, r_] = ko(Xy, { isInside: !1 }),
  i_ = cS("TooltipContent"),
  Zy = E.forwardRef((n, r) => {
    const {
        __scopeTooltip: s,
        children: l,
        "aria-label": c,
        onEscapeKeyDown: f,
        onPointerDownOutside: d,
        ...h
      } = n,
      p = Ro(yi, s),
      m = rd(s),
      { onClose: x } = p;
    return (
      E.useEffect(
        () => (
          document.addEventListener(Km, x),
          () => document.removeEventListener(Km, x)
        ),
        [x],
      ),
      E.useEffect(() => {
        if (p.trigger) {
          const v = (w) => {
            w.target?.contains(p.trigger) && x();
          };
          return (
            window.addEventListener("scroll", v, { capture: !0 }),
            () => window.removeEventListener("scroll", v, { capture: !0 })
          );
        }
      }, [p.trigger, x]),
      y.jsx(vy, {
        asChild: !0,
        disableOutsidePointerEvents: !1,
        onEscapeKeyDown: f,
        onPointerDownOutside: d,
        onFocusOutside: (v) => v.preventDefault(),
        onDismiss: x,
        children: y.jsxs(QA, {
          "data-state": p.stateAttribute,
          ...m,
          ...h,
          ref: r,
          style: {
            ...h.style,
            "--radix-tooltip-content-transform-origin":
              "var(--radix-popper-transform-origin)",
            "--radix-tooltip-content-available-width":
              "var(--radix-popper-available-width)",
            "--radix-tooltip-content-available-height":
              "var(--radix-popper-available-height)",
            "--radix-tooltip-trigger-width": "var(--radix-popper-anchor-width)",
            "--radix-tooltip-trigger-height":
              "var(--radix-popper-anchor-height)",
          },
          children: [
            y.jsx(i_, { children: l }),
            y.jsx(a_, {
              scope: s,
              isInside: !0,
              children: y.jsx(IA, {
                id: p.contentId,
                role: "tooltip",
                children: c || l,
              }),
            }),
          ],
        }),
      })
    );
  });
t_.displayName = yi;
var Iy = "TooltipArrow",
  s_ = E.forwardRef((n, r) => {
    const { __scopeTooltip: s, ...l } = n,
      c = rd(s);
    return r_(Iy, s).isInside ? null : y.jsx(GA, { ...c, ...l, ref: r });
  });
s_.displayName = Iy;
function l_(n, r) {
  const s = Math.abs(r.top - n.y),
    l = Math.abs(r.bottom - n.y),
    c = Math.abs(r.right - n.x),
    f = Math.abs(r.left - n.x);
  switch (Math.min(s, l, c, f)) {
    case f:
      return "left";
    case c:
      return "right";
    case s:
      return "top";
    case l:
      return "bottom";
    default:
      throw new Error("unreachable");
  }
}
function o_(n, r, s = 5) {
  const l = [];
  switch (r) {
    case "top":
      l.push({ x: n.x - s, y: n.y + s }, { x: n.x + s, y: n.y + s });
      break;
    case "bottom":
      l.push({ x: n.x - s, y: n.y - s }, { x: n.x + s, y: n.y - s });
      break;
    case "left":
      l.push({ x: n.x + s, y: n.y - s }, { x: n.x + s, y: n.y + s });
      break;
    case "right":
      l.push({ x: n.x - s, y: n.y - s }, { x: n.x - s, y: n.y + s });
      break;
  }
  return l;
}
function c_(n) {
  const { top: r, right: s, bottom: l, left: c } = n;
  return [
    { x: c, y: r },
    { x: s, y: r },
    { x: s, y: l },
    { x: c, y: l },
  ];
}
function u_(n, r) {
  const { x: s, y: l } = n;
  let c = !1;
  for (let f = 0, d = r.length - 1; f < r.length; d = f++) {
    const h = r[f],
      p = r[d],
      m = h.x,
      x = h.y,
      v = p.x,
      w = p.y;
    x > l != w > l && s < ((v - m) * (l - x)) / (w - x) + m && (c = !c);
  }
  return c;
}
function f_(n) {
  const r = n.slice();
  return (
    r.sort((s, l) =>
      s.x < l.x ? -1 : s.x > l.x ? 1 : s.y < l.y ? -1 : s.y > l.y ? 1 : 0,
    ),
    d_(r)
  );
}
function d_(n) {
  if (n.length <= 1) return n.slice();
  const r = [];
  for (let l = 0; l < n.length; l++) {
    const c = n[l];
    for (; r.length >= 2;) {
      const f = r[r.length - 1],
        d = r[r.length - 2];
      if ((f.x - d.x) * (c.y - d.y) >= (f.y - d.y) * (c.x - d.x)) r.pop();
      else break;
    }
    r.push(c);
  }
  r.pop();
  const s = [];
  for (let l = n.length - 1; l >= 0; l--) {
    const c = n[l];
    for (; s.length >= 2;) {
      const f = s[s.length - 1],
        d = s[s.length - 2];
      if ((f.x - d.x) * (c.y - d.y) >= (f.y - d.y) * (c.x - d.x)) s.pop();
      else break;
    }
    s.push(c);
  }
  return (
    s.pop(),
    r.length === 1 && s.length === 1 && r[0].x === s[0].x && r[0].y === s[0].y
      ? r
      : r.concat(s)
  );
}
var h_ = Vy;
function Fy(n) {
  var r,
    s,
    l = "";
  if (typeof n == "string" || typeof n == "number") l += n;
  else if (typeof n == "object")
    if (Array.isArray(n)) {
      var c = n.length;
      for (r = 0; r < c; r++)
        n[r] && (s = Fy(n[r])) && (l && (l += " "), (l += s));
    } else for (s in n) n[s] && (l && (l += " "), (l += s));
  return l;
}
function Jy() {
  for (var n, r, s = 0, l = "", c = arguments.length; s < c; s++)
    (n = arguments[s]) && (r = Fy(n)) && (l && (l += " "), (l += r));
  return l;
}
const id = "-",
  p_ = (n) => {
    const r = m_(n),
      { conflictingClassGroups: s, conflictingClassGroupModifiers: l } = n;
    return {
      getClassGroupId: (d) => {
        const h = d.split(id);
        return (h[0] === "" && h.length !== 1 && h.shift(), Wy(h, r) || g_(d));
      },
      getConflictingClassGroupIds: (d, h) => {
        const p = s[d] || [];
        return h && l[d] ? [...p, ...l[d]] : p;
      },
    };
  },
  Wy = (n, r) => {
    if (n.length === 0) return r.classGroupId;
    const s = n[0],
      l = r.nextPart.get(s),
      c = l ? Wy(n.slice(1), l) : void 0;
    if (c) return c;
    if (r.validators.length === 0) return;
    const f = n.join(id);
    return r.validators.find(({ validator: d }) => d(f))?.classGroupId;
  },
  Vm = /^\[(.+)\]$/,
  g_ = (n) => {
    if (Vm.test(n)) {
      const r = Vm.exec(n)[1],
        s = r?.substring(0, r.indexOf(":"));
      if (s) return "arbitrary.." + s;
    }
  },
  m_ = (n) => {
    const { theme: r, classGroups: s } = n,
      l = { nextPart: new Map(), validators: [] };
    for (const c in s) Bf(s[c], l, c, r);
    return l;
  },
  Bf = (n, r, s, l) => {
    n.forEach((c) => {
      if (typeof c == "string") {
        const f = c === "" ? r : Xm(r, c);
        f.classGroupId = s;
        return;
      }
      if (typeof c == "function") {
        if (y_(c)) {
          Bf(c(l), r, s, l);
          return;
        }
        r.validators.push({ validator: c, classGroupId: s });
        return;
      }
      Object.entries(c).forEach(([f, d]) => {
        Bf(d, Xm(r, f), s, l);
      });
    });
  },
  Xm = (n, r) => {
    let s = n;
    return (
      r.split(id).forEach((l) => {
        (s.nextPart.has(l) ||
          s.nextPart.set(l, { nextPart: new Map(), validators: [] }),
          (s = s.nextPart.get(l)));
      }),
      s
    );
  },
  y_ = (n) => n.isThemeGetter,
  v_ = (n) => {
    if (n < 1) return { get: () => {}, set: () => {} };
    let r = 0,
      s = new Map(),
      l = new Map();
    const c = (f, d) => {
      (s.set(f, d), r++, r > n && ((r = 0), (l = s), (s = new Map())));
    };
    return {
      get(f) {
        let d = s.get(f);
        if (d !== void 0) return d;
        if ((d = l.get(f)) !== void 0) return (c(f, d), d);
      },
      set(f, d) {
        s.has(f) ? s.set(f, d) : c(f, d);
      },
    };
  },
  Uf = "!",
  qf = ":",
  b_ = qf.length,
  x_ = (n) => {
    const { prefix: r, experimentalParseClassName: s } = n;
    let l = (c) => {
      const f = [];
      let d = 0,
        h = 0,
        p = 0,
        m;
      for (let H = 0; H < c.length; H++) {
        let O = c[H];
        if (d === 0 && h === 0) {
          if (O === qf) {
            (f.push(c.slice(p, H)), (p = H + b_));
            continue;
          }
          if (O === "/") {
            m = H;
            continue;
          }
        }
        O === "[" ? d++ : O === "]" ? d-- : O === "(" ? h++ : O === ")" && h--;
      }
      const x = f.length === 0 ? c : c.substring(p),
        v = w_(x),
        w = v !== x,
        _ = m && m > p ? m - p : void 0;
      return {
        modifiers: f,
        hasImportantModifier: w,
        baseClassName: v,
        maybePostfixModifierPosition: _,
      };
    };
    if (r) {
      const c = r + qf,
        f = l;
      l = (d) =>
        d.startsWith(c)
          ? f(d.substring(c.length))
          : {
              isExternal: !0,
              modifiers: [],
              hasImportantModifier: !1,
              baseClassName: d,
              maybePostfixModifierPosition: void 0,
            };
    }
    if (s) {
      const c = l;
      l = (f) => s({ className: f, parseClassName: c });
    }
    return l;
  },
  w_ = (n) =>
    n.endsWith(Uf)
      ? n.substring(0, n.length - 1)
      : n.startsWith(Uf)
        ? n.substring(1)
        : n,
  S_ = (n) => {
    const r = Object.fromEntries(n.orderSensitiveModifiers.map((l) => [l, !0]));
    return (l) => {
      if (l.length <= 1) return l;
      const c = [];
      let f = [];
      return (
        l.forEach((d) => {
          d[0] === "[" || r[d] ? (c.push(...f.sort(), d), (f = [])) : f.push(d);
        }),
        c.push(...f.sort()),
        c
      );
    };
  },
  A_ = (n) => ({
    cache: v_(n.cacheSize),
    parseClassName: x_(n),
    sortModifiers: S_(n),
    ...p_(n),
  }),
  __ = /\s+/,
  O_ = (n, r) => {
    const {
        parseClassName: s,
        getClassGroupId: l,
        getConflictingClassGroupIds: c,
        sortModifiers: f,
      } = r,
      d = [],
      h = n.trim().split(__);
    let p = "";
    for (let m = h.length - 1; m >= 0; m -= 1) {
      const x = h[m],
        {
          isExternal: v,
          modifiers: w,
          hasImportantModifier: _,
          baseClassName: H,
          maybePostfixModifierPosition: O,
        } = s(x);
      if (v) {
        p = x + (p.length > 0 ? " " + p : p);
        continue;
      }
      let B = !!O,
        q = l(B ? H.substring(0, O) : H);
      if (!q) {
        if (!B) {
          p = x + (p.length > 0 ? " " + p : p);
          continue;
        }
        if (((q = l(H)), !q)) {
          p = x + (p.length > 0 ? " " + p : p);
          continue;
        }
        B = !1;
      }
      const F = f(w).join(":"),
        W = _ ? F + Uf : F,
        te = W + q;
      if (d.includes(te)) continue;
      d.push(te);
      const K = c(q, B);
      for (let X = 0; X < K.length; ++X) {
        const j = K[X];
        d.push(W + j);
      }
      p = x + (p.length > 0 ? " " + p : p);
    }
    return p;
  };
function C_() {
  let n = 0,
    r,
    s,
    l = "";
  for (; n < arguments.length;)
    (r = arguments[n++]) && (s = $y(r)) && (l && (l += " "), (l += s));
  return l;
}
const $y = (n) => {
  if (typeof n == "string") return n;
  let r,
    s = "";
  for (let l = 0; l < n.length; l++)
    n[l] && (r = $y(n[l])) && (s && (s += " "), (s += r));
  return s;
};
function E_(n, ...r) {
  let s,
    l,
    c,
    f = d;
  function d(p) {
    const m = r.reduce((x, v) => v(x), n());
    return ((s = A_(m)), (l = s.cache.get), (c = s.cache.set), (f = h), h(p));
  }
  function h(p) {
    const m = l(p);
    if (m) return m;
    const x = O_(p, s);
    return (c(p, x), x);
  }
  return function () {
    return f(C_.apply(null, arguments));
  };
}
const ut = (n) => {
    const r = (s) => s[n] || [];
    return ((r.isThemeGetter = !0), r);
  },
  ev = /^\[(?:(\w[\w-]*):)?(.+)\]$/i,
  tv = /^\((?:(\w[\w-]*):)?(.+)\)$/i,
  T_ = /^\d+\/\d+$/,
  H_ = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,
  j_ =
    /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/,
  k_ = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/,
  R_ = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,
  D_ =
    /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/,
  fi = (n) => T_.test(n),
  Ee = (n) => !!n && !Number.isNaN(Number(n)),
  Ma = (n) => !!n && Number.isInteger(Number(n)),
  lf = (n) => n.endsWith("%") && Ee(n.slice(0, -1)),
  ea = (n) => H_.test(n),
  M_ = () => !0,
  N_ = (n) => j_.test(n) && !k_.test(n),
  nv = () => !1,
  z_ = (n) => R_.test(n),
  B_ = (n) => D_.test(n),
  U_ = (n) => !ge(n) && !me(n),
  q_ = (n) => xi(n, iv, nv),
  ge = (n) => ev.test(n),
  fr = (n) => xi(n, sv, N_),
  of = (n) => xi(n, Y_, Ee),
  Zm = (n) => xi(n, av, nv),
  P_ = (n) => xi(n, rv, B_),
  no = (n) => xi(n, lv, z_),
  me = (n) => tv.test(n),
  ys = (n) => wi(n, sv),
  L_ = (n) => wi(n, K_),
  Im = (n) => wi(n, av),
  Q_ = (n) => wi(n, iv),
  G_ = (n) => wi(n, rv),
  ao = (n) => wi(n, lv, !0),
  xi = (n, r, s) => {
    const l = ev.exec(n);
    return l ? (l[1] ? r(l[1]) : s(l[2])) : !1;
  },
  wi = (n, r, s = !1) => {
    const l = tv.exec(n);
    return l ? (l[1] ? r(l[1]) : s) : !1;
  },
  av = (n) => n === "position" || n === "percentage",
  rv = (n) => n === "image" || n === "url",
  iv = (n) => n === "length" || n === "size" || n === "bg-size",
  sv = (n) => n === "length",
  Y_ = (n) => n === "number",
  K_ = (n) => n === "family-name",
  lv = (n) => n === "shadow",
  V_ = () => {
    const n = ut("color"),
      r = ut("font"),
      s = ut("text"),
      l = ut("font-weight"),
      c = ut("tracking"),
      f = ut("leading"),
      d = ut("breakpoint"),
      h = ut("container"),
      p = ut("spacing"),
      m = ut("radius"),
      x = ut("shadow"),
      v = ut("inset-shadow"),
      w = ut("text-shadow"),
      _ = ut("drop-shadow"),
      H = ut("blur"),
      O = ut("perspective"),
      B = ut("aspect"),
      q = ut("ease"),
      F = ut("animate"),
      W = () => [
        "auto",
        "avoid",
        "all",
        "avoid-page",
        "page",
        "left",
        "right",
        "column",
      ],
      te = () => [
        "center",
        "top",
        "bottom",
        "left",
        "right",
        "top-left",
        "left-top",
        "top-right",
        "right-top",
        "bottom-right",
        "right-bottom",
        "bottom-left",
        "left-bottom",
      ],
      K = () => [...te(), me, ge],
      X = () => ["auto", "hidden", "clip", "visible", "scroll"],
      j = () => ["auto", "contain", "none"],
      P = () => [me, ge, p],
      J = () => [fi, "full", "auto", ...P()],
      ee = () => [Ma, "none", "subgrid", me, ge],
      ae = () => ["auto", { span: ["full", Ma, me, ge] }, Ma, me, ge],
      ne = () => [Ma, "auto", me, ge],
      ue = () => ["auto", "min", "max", "fr", me, ge],
      le = () => [
        "start",
        "end",
        "center",
        "between",
        "around",
        "evenly",
        "stretch",
        "baseline",
        "center-safe",
        "end-safe",
      ],
      de = () => [
        "start",
        "end",
        "center",
        "stretch",
        "center-safe",
        "end-safe",
      ],
      C = () => ["auto", ...P()],
      U = () => [
        fi,
        "auto",
        "full",
        "dvw",
        "dvh",
        "lvw",
        "lvh",
        "svw",
        "svh",
        "min",
        "max",
        "fit",
        ...P(),
      ],
      R = () => [n, me, ge],
      ie = () => [...te(), Im, Zm, { position: [me, ge] }],
      he = () => ["no-repeat", { repeat: ["", "x", "y", "space", "round"] }],
      S = () => ["auto", "cover", "contain", Q_, q_, { size: [me, ge] }],
      Q = () => [lf, ys, fr],
      N = () => ["", "none", "full", m, me, ge],
      Y = () => ["", Ee, ys, fr],
      $ = () => ["solid", "dashed", "dotted", "double"],
      fe = () => [
        "normal",
        "multiply",
        "screen",
        "overlay",
        "darken",
        "lighten",
        "color-dodge",
        "color-burn",
        "hard-light",
        "soft-light",
        "difference",
        "exclusion",
        "hue",
        "saturation",
        "color",
        "luminosity",
      ],
      oe = () => [Ee, lf, Im, Zm],
      be = () => ["", "none", H, me, ge],
      Oe = () => ["none", Ee, me, ge],
      Ie = () => ["none", Ee, me, ge],
      ot = () => [Ee, me, ge],
      at = () => [fi, "full", ...P()];
    return {
      cacheSize: 500,
      theme: {
        animate: ["spin", "ping", "pulse", "bounce"],
        aspect: ["video"],
        blur: [ea],
        breakpoint: [ea],
        color: [M_],
        container: [ea],
        "drop-shadow": [ea],
        ease: ["in", "out", "in-out"],
        font: [U_],
        "font-weight": [
          "thin",
          "extralight",
          "light",
          "normal",
          "medium",
          "semibold",
          "bold",
          "extrabold",
          "black",
        ],
        "inset-shadow": [ea],
        leading: ["none", "tight", "snug", "normal", "relaxed", "loose"],
        perspective: [
          "dramatic",
          "near",
          "normal",
          "midrange",
          "distant",
          "none",
        ],
        radius: [ea],
        shadow: [ea],
        spacing: ["px", Ee],
        text: [ea],
        "text-shadow": [ea],
        tracking: ["tighter", "tight", "normal", "wide", "wider", "widest"],
      },
      classGroups: {
        aspect: [{ aspect: ["auto", "square", fi, ge, me, B] }],
        container: ["container"],
        columns: [{ columns: [Ee, ge, me, h] }],
        "break-after": [{ "break-after": W() }],
        "break-before": [{ "break-before": W() }],
        "break-inside": [
          { "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"] },
        ],
        "box-decoration": [{ "box-decoration": ["slice", "clone"] }],
        box: [{ box: ["border", "content"] }],
        display: [
          "block",
          "inline-block",
          "inline",
          "flex",
          "inline-flex",
          "table",
          "inline-table",
          "table-caption",
          "table-cell",
          "table-column",
          "table-column-group",
          "table-footer-group",
          "table-header-group",
          "table-row-group",
          "table-row",
          "flow-root",
          "grid",
          "inline-grid",
          "contents",
          "list-item",
          "hidden",
        ],
        sr: ["sr-only", "not-sr-only"],
        float: [{ float: ["right", "left", "none", "start", "end"] }],
        clear: [{ clear: ["left", "right", "both", "none", "start", "end"] }],
        isolation: ["isolate", "isolation-auto"],
        "object-fit": [
          { object: ["contain", "cover", "fill", "none", "scale-down"] },
        ],
        "object-position": [{ object: K() }],
        overflow: [{ overflow: X() }],
        "overflow-x": [{ "overflow-x": X() }],
        "overflow-y": [{ "overflow-y": X() }],
        overscroll: [{ overscroll: j() }],
        "overscroll-x": [{ "overscroll-x": j() }],
        "overscroll-y": [{ "overscroll-y": j() }],
        position: ["static", "fixed", "absolute", "relative", "sticky"],
        inset: [{ inset: J() }],
        "inset-x": [{ "inset-x": J() }],
        "inset-y": [{ "inset-y": J() }],
        start: [{ start: J() }],
        end: [{ end: J() }],
        top: [{ top: J() }],
        right: [{ right: J() }],
        bottom: [{ bottom: J() }],
        left: [{ left: J() }],
        visibility: ["visible", "invisible", "collapse"],
        z: [{ z: [Ma, "auto", me, ge] }],
        basis: [{ basis: [fi, "full", "auto", h, ...P()] }],
        "flex-direction": [
          { flex: ["row", "row-reverse", "col", "col-reverse"] },
        ],
        "flex-wrap": [{ flex: ["nowrap", "wrap", "wrap-reverse"] }],
        flex: [{ flex: [Ee, fi, "auto", "initial", "none", ge] }],
        grow: [{ grow: ["", Ee, me, ge] }],
        shrink: [{ shrink: ["", Ee, me, ge] }],
        order: [{ order: [Ma, "first", "last", "none", me, ge] }],
        "grid-cols": [{ "grid-cols": ee() }],
        "col-start-end": [{ col: ae() }],
        "col-start": [{ "col-start": ne() }],
        "col-end": [{ "col-end": ne() }],
        "grid-rows": [{ "grid-rows": ee() }],
        "row-start-end": [{ row: ae() }],
        "row-start": [{ "row-start": ne() }],
        "row-end": [{ "row-end": ne() }],
        "grid-flow": [
          { "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"] },
        ],
        "auto-cols": [{ "auto-cols": ue() }],
        "auto-rows": [{ "auto-rows": ue() }],
        gap: [{ gap: P() }],
        "gap-x": [{ "gap-x": P() }],
        "gap-y": [{ "gap-y": P() }],
        "justify-content": [{ justify: [...le(), "normal"] }],
        "justify-items": [{ "justify-items": [...de(), "normal"] }],
        "justify-self": [{ "justify-self": ["auto", ...de()] }],
        "align-content": [{ content: ["normal", ...le()] }],
        "align-items": [{ items: [...de(), { baseline: ["", "last"] }] }],
        "align-self": [{ self: ["auto", ...de(), { baseline: ["", "last"] }] }],
        "place-content": [{ "place-content": le() }],
        "place-items": [{ "place-items": [...de(), "baseline"] }],
        "place-self": [{ "place-self": ["auto", ...de()] }],
        p: [{ p: P() }],
        px: [{ px: P() }],
        py: [{ py: P() }],
        ps: [{ ps: P() }],
        pe: [{ pe: P() }],
        pt: [{ pt: P() }],
        pr: [{ pr: P() }],
        pb: [{ pb: P() }],
        pl: [{ pl: P() }],
        m: [{ m: C() }],
        mx: [{ mx: C() }],
        my: [{ my: C() }],
        ms: [{ ms: C() }],
        me: [{ me: C() }],
        mt: [{ mt: C() }],
        mr: [{ mr: C() }],
        mb: [{ mb: C() }],
        ml: [{ ml: C() }],
        "space-x": [{ "space-x": P() }],
        "space-x-reverse": ["space-x-reverse"],
        "space-y": [{ "space-y": P() }],
        "space-y-reverse": ["space-y-reverse"],
        size: [{ size: U() }],
        w: [{ w: [h, "screen", ...U()] }],
        "min-w": [{ "min-w": [h, "screen", "none", ...U()] }],
        "max-w": [
          { "max-w": [h, "screen", "none", "prose", { screen: [d] }, ...U()] },
        ],
        h: [{ h: ["screen", "lh", ...U()] }],
        "min-h": [{ "min-h": ["screen", "lh", "none", ...U()] }],
        "max-h": [{ "max-h": ["screen", "lh", ...U()] }],
        "font-size": [{ text: ["base", s, ys, fr] }],
        "font-smoothing": ["antialiased", "subpixel-antialiased"],
        "font-style": ["italic", "not-italic"],
        "font-weight": [{ font: [l, me, of] }],
        "font-stretch": [
          {
            "font-stretch": [
              "ultra-condensed",
              "extra-condensed",
              "condensed",
              "semi-condensed",
              "normal",
              "semi-expanded",
              "expanded",
              "extra-expanded",
              "ultra-expanded",
              lf,
              ge,
            ],
          },
        ],
        "font-family": [{ font: [L_, ge, r] }],
        "fvn-normal": ["normal-nums"],
        "fvn-ordinal": ["ordinal"],
        "fvn-slashed-zero": ["slashed-zero"],
        "fvn-figure": ["lining-nums", "oldstyle-nums"],
        "fvn-spacing": ["proportional-nums", "tabular-nums"],
        "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
        tracking: [{ tracking: [c, me, ge] }],
        "line-clamp": [{ "line-clamp": [Ee, "none", me, of] }],
        leading: [{ leading: [f, ...P()] }],
        "list-image": [{ "list-image": ["none", me, ge] }],
        "list-style-position": [{ list: ["inside", "outside"] }],
        "list-style-type": [{ list: ["disc", "decimal", "none", me, ge] }],
        "text-alignment": [
          { text: ["left", "center", "right", "justify", "start", "end"] },
        ],
        "placeholder-color": [{ placeholder: R() }],
        "text-color": [{ text: R() }],
        "text-decoration": [
          "underline",
          "overline",
          "line-through",
          "no-underline",
        ],
        "text-decoration-style": [{ decoration: [...$(), "wavy"] }],
        "text-decoration-thickness": [
          { decoration: [Ee, "from-font", "auto", me, fr] },
        ],
        "text-decoration-color": [{ decoration: R() }],
        "underline-offset": [{ "underline-offset": [Ee, "auto", me, ge] }],
        "text-transform": [
          "uppercase",
          "lowercase",
          "capitalize",
          "normal-case",
        ],
        "text-overflow": ["truncate", "text-ellipsis", "text-clip"],
        "text-wrap": [{ text: ["wrap", "nowrap", "balance", "pretty"] }],
        indent: [{ indent: P() }],
        "vertical-align": [
          {
            align: [
              "baseline",
              "top",
              "middle",
              "bottom",
              "text-top",
              "text-bottom",
              "sub",
              "super",
              me,
              ge,
            ],
          },
        ],
        whitespace: [
          {
            whitespace: [
              "normal",
              "nowrap",
              "pre",
              "pre-line",
              "pre-wrap",
              "break-spaces",
            ],
          },
        ],
        break: [{ break: ["normal", "words", "all", "keep"] }],
        wrap: [{ wrap: ["break-word", "anywhere", "normal"] }],
        hyphens: [{ hyphens: ["none", "manual", "auto"] }],
        content: [{ content: ["none", me, ge] }],
        "bg-attachment": [{ bg: ["fixed", "local", "scroll"] }],
        "bg-clip": [{ "bg-clip": ["border", "padding", "content", "text"] }],
        "bg-origin": [{ "bg-origin": ["border", "padding", "content"] }],
        "bg-position": [{ bg: ie() }],
        "bg-repeat": [{ bg: he() }],
        "bg-size": [{ bg: S() }],
        "bg-image": [
          {
            bg: [
              "none",
              {
                linear: [
                  { to: ["t", "tr", "r", "br", "b", "bl", "l", "tl"] },
                  Ma,
                  me,
                  ge,
                ],
                radial: ["", me, ge],
                conic: [Ma, me, ge],
              },
              G_,
              P_,
            ],
          },
        ],
        "bg-color": [{ bg: R() }],
        "gradient-from-pos": [{ from: Q() }],
        "gradient-via-pos": [{ via: Q() }],
        "gradient-to-pos": [{ to: Q() }],
        "gradient-from": [{ from: R() }],
        "gradient-via": [{ via: R() }],
        "gradient-to": [{ to: R() }],
        rounded: [{ rounded: N() }],
        "rounded-s": [{ "rounded-s": N() }],
        "rounded-e": [{ "rounded-e": N() }],
        "rounded-t": [{ "rounded-t": N() }],
        "rounded-r": [{ "rounded-r": N() }],
        "rounded-b": [{ "rounded-b": N() }],
        "rounded-l": [{ "rounded-l": N() }],
        "rounded-ss": [{ "rounded-ss": N() }],
        "rounded-se": [{ "rounded-se": N() }],
        "rounded-ee": [{ "rounded-ee": N() }],
        "rounded-es": [{ "rounded-es": N() }],
        "rounded-tl": [{ "rounded-tl": N() }],
        "rounded-tr": [{ "rounded-tr": N() }],
        "rounded-br": [{ "rounded-br": N() }],
        "rounded-bl": [{ "rounded-bl": N() }],
        "border-w": [{ border: Y() }],
        "border-w-x": [{ "border-x": Y() }],
        "border-w-y": [{ "border-y": Y() }],
        "border-w-s": [{ "border-s": Y() }],
        "border-w-e": [{ "border-e": Y() }],
        "border-w-t": [{ "border-t": Y() }],
        "border-w-r": [{ "border-r": Y() }],
        "border-w-b": [{ "border-b": Y() }],
        "border-w-l": [{ "border-l": Y() }],
        "divide-x": [{ "divide-x": Y() }],
        "divide-x-reverse": ["divide-x-reverse"],
        "divide-y": [{ "divide-y": Y() }],
        "divide-y-reverse": ["divide-y-reverse"],
        "border-style": [{ border: [...$(), "hidden", "none"] }],
        "divide-style": [{ divide: [...$(), "hidden", "none"] }],
        "border-color": [{ border: R() }],
        "border-color-x": [{ "border-x": R() }],
        "border-color-y": [{ "border-y": R() }],
        "border-color-s": [{ "border-s": R() }],
        "border-color-e": [{ "border-e": R() }],
        "border-color-t": [{ "border-t": R() }],
        "border-color-r": [{ "border-r": R() }],
        "border-color-b": [{ "border-b": R() }],
        "border-color-l": [{ "border-l": R() }],
        "divide-color": [{ divide: R() }],
        "outline-style": [{ outline: [...$(), "none", "hidden"] }],
        "outline-offset": [{ "outline-offset": [Ee, me, ge] }],
        "outline-w": [{ outline: ["", Ee, ys, fr] }],
        "outline-color": [{ outline: R() }],
        shadow: [{ shadow: ["", "none", x, ao, no] }],
        "shadow-color": [{ shadow: R() }],
        "inset-shadow": [{ "inset-shadow": ["none", v, ao, no] }],
        "inset-shadow-color": [{ "inset-shadow": R() }],
        "ring-w": [{ ring: Y() }],
        "ring-w-inset": ["ring-inset"],
        "ring-color": [{ ring: R() }],
        "ring-offset-w": [{ "ring-offset": [Ee, fr] }],
        "ring-offset-color": [{ "ring-offset": R() }],
        "inset-ring-w": [{ "inset-ring": Y() }],
        "inset-ring-color": [{ "inset-ring": R() }],
        "text-shadow": [{ "text-shadow": ["none", w, ao, no] }],
        "text-shadow-color": [{ "text-shadow": R() }],
        opacity: [{ opacity: [Ee, me, ge] }],
        "mix-blend": [
          { "mix-blend": [...fe(), "plus-darker", "plus-lighter"] },
        ],
        "bg-blend": [{ "bg-blend": fe() }],
        "mask-clip": [
          {
            "mask-clip": [
              "border",
              "padding",
              "content",
              "fill",
              "stroke",
              "view",
            ],
          },
          "mask-no-clip",
        ],
        "mask-composite": [
          { mask: ["add", "subtract", "intersect", "exclude"] },
        ],
        "mask-image-linear-pos": [{ "mask-linear": [Ee] }],
        "mask-image-linear-from-pos": [{ "mask-linear-from": oe() }],
        "mask-image-linear-to-pos": [{ "mask-linear-to": oe() }],
        "mask-image-linear-from-color": [{ "mask-linear-from": R() }],
        "mask-image-linear-to-color": [{ "mask-linear-to": R() }],
        "mask-image-t-from-pos": [{ "mask-t-from": oe() }],
        "mask-image-t-to-pos": [{ "mask-t-to": oe() }],
        "mask-image-t-from-color": [{ "mask-t-from": R() }],
        "mask-image-t-to-color": [{ "mask-t-to": R() }],
        "mask-image-r-from-pos": [{ "mask-r-from": oe() }],
        "mask-image-r-to-pos": [{ "mask-r-to": oe() }],
        "mask-image-r-from-color": [{ "mask-r-from": R() }],
        "mask-image-r-to-color": [{ "mask-r-to": R() }],
        "mask-image-b-from-pos": [{ "mask-b-from": oe() }],
        "mask-image-b-to-pos": [{ "mask-b-to": oe() }],
        "mask-image-b-from-color": [{ "mask-b-from": R() }],
        "mask-image-b-to-color": [{ "mask-b-to": R() }],
        "mask-image-l-from-pos": [{ "mask-l-from": oe() }],
        "mask-image-l-to-pos": [{ "mask-l-to": oe() }],
        "mask-image-l-from-color": [{ "mask-l-from": R() }],
        "mask-image-l-to-color": [{ "mask-l-to": R() }],
        "mask-image-x-from-pos": [{ "mask-x-from": oe() }],
        "mask-image-x-to-pos": [{ "mask-x-to": oe() }],
        "mask-image-x-from-color": [{ "mask-x-from": R() }],
        "mask-image-x-to-color": [{ "mask-x-to": R() }],
        "mask-image-y-from-pos": [{ "mask-y-from": oe() }],
        "mask-image-y-to-pos": [{ "mask-y-to": oe() }],
        "mask-image-y-from-color": [{ "mask-y-from": R() }],
        "mask-image-y-to-color": [{ "mask-y-to": R() }],
        "mask-image-radial": [{ "mask-radial": [me, ge] }],
        "mask-image-radial-from-pos": [{ "mask-radial-from": oe() }],
        "mask-image-radial-to-pos": [{ "mask-radial-to": oe() }],
        "mask-image-radial-from-color": [{ "mask-radial-from": R() }],
        "mask-image-radial-to-color": [{ "mask-radial-to": R() }],
        "mask-image-radial-shape": [{ "mask-radial": ["circle", "ellipse"] }],
        "mask-image-radial-size": [
          {
            "mask-radial": [
              { closest: ["side", "corner"], farthest: ["side", "corner"] },
            ],
          },
        ],
        "mask-image-radial-pos": [{ "mask-radial-at": te() }],
        "mask-image-conic-pos": [{ "mask-conic": [Ee] }],
        "mask-image-conic-from-pos": [{ "mask-conic-from": oe() }],
        "mask-image-conic-to-pos": [{ "mask-conic-to": oe() }],
        "mask-image-conic-from-color": [{ "mask-conic-from": R() }],
        "mask-image-conic-to-color": [{ "mask-conic-to": R() }],
        "mask-mode": [{ mask: ["alpha", "luminance", "match"] }],
        "mask-origin": [
          {
            "mask-origin": [
              "border",
              "padding",
              "content",
              "fill",
              "stroke",
              "view",
            ],
          },
        ],
        "mask-position": [{ mask: ie() }],
        "mask-repeat": [{ mask: he() }],
        "mask-size": [{ mask: S() }],
        "mask-type": [{ "mask-type": ["alpha", "luminance"] }],
        "mask-image": [{ mask: ["none", me, ge] }],
        filter: [{ filter: ["", "none", me, ge] }],
        blur: [{ blur: be() }],
        brightness: [{ brightness: [Ee, me, ge] }],
        contrast: [{ contrast: [Ee, me, ge] }],
        "drop-shadow": [{ "drop-shadow": ["", "none", _, ao, no] }],
        "drop-shadow-color": [{ "drop-shadow": R() }],
        grayscale: [{ grayscale: ["", Ee, me, ge] }],
        "hue-rotate": [{ "hue-rotate": [Ee, me, ge] }],
        invert: [{ invert: ["", Ee, me, ge] }],
        saturate: [{ saturate: [Ee, me, ge] }],
        sepia: [{ sepia: ["", Ee, me, ge] }],
        "backdrop-filter": [{ "backdrop-filter": ["", "none", me, ge] }],
        "backdrop-blur": [{ "backdrop-blur": be() }],
        "backdrop-brightness": [{ "backdrop-brightness": [Ee, me, ge] }],
        "backdrop-contrast": [{ "backdrop-contrast": [Ee, me, ge] }],
        "backdrop-grayscale": [{ "backdrop-grayscale": ["", Ee, me, ge] }],
        "backdrop-hue-rotate": [{ "backdrop-hue-rotate": [Ee, me, ge] }],
        "backdrop-invert": [{ "backdrop-invert": ["", Ee, me, ge] }],
        "backdrop-opacity": [{ "backdrop-opacity": [Ee, me, ge] }],
        "backdrop-saturate": [{ "backdrop-saturate": [Ee, me, ge] }],
        "backdrop-sepia": [{ "backdrop-sepia": ["", Ee, me, ge] }],
        "border-collapse": [{ border: ["collapse", "separate"] }],
        "border-spacing": [{ "border-spacing": P() }],
        "border-spacing-x": [{ "border-spacing-x": P() }],
        "border-spacing-y": [{ "border-spacing-y": P() }],
        "table-layout": [{ table: ["auto", "fixed"] }],
        caption: [{ caption: ["top", "bottom"] }],
        transition: [
          {
            transition: [
              "",
              "all",
              "colors",
              "opacity",
              "shadow",
              "transform",
              "none",
              me,
              ge,
            ],
          },
        ],
        "transition-behavior": [{ transition: ["normal", "discrete"] }],
        duration: [{ duration: [Ee, "initial", me, ge] }],
        ease: [{ ease: ["linear", "initial", q, me, ge] }],
        delay: [{ delay: [Ee, me, ge] }],
        animate: [{ animate: ["none", F, me, ge] }],
        backface: [{ backface: ["hidden", "visible"] }],
        perspective: [{ perspective: [O, me, ge] }],
        "perspective-origin": [{ "perspective-origin": K() }],
        rotate: [{ rotate: Oe() }],
        "rotate-x": [{ "rotate-x": Oe() }],
        "rotate-y": [{ "rotate-y": Oe() }],
        "rotate-z": [{ "rotate-z": Oe() }],
        scale: [{ scale: Ie() }],
        "scale-x": [{ "scale-x": Ie() }],
        "scale-y": [{ "scale-y": Ie() }],
        "scale-z": [{ "scale-z": Ie() }],
        "scale-3d": ["scale-3d"],
        skew: [{ skew: ot() }],
        "skew-x": [{ "skew-x": ot() }],
        "skew-y": [{ "skew-y": ot() }],
        transform: [{ transform: [me, ge, "", "none", "gpu", "cpu"] }],
        "transform-origin": [{ origin: K() }],
        "transform-style": [{ transform: ["3d", "flat"] }],
        translate: [{ translate: at() }],
        "translate-x": [{ "translate-x": at() }],
        "translate-y": [{ "translate-y": at() }],
        "translate-z": [{ "translate-z": at() }],
        "translate-none": ["translate-none"],
        accent: [{ accent: R() }],
        appearance: [{ appearance: ["none", "auto"] }],
        "caret-color": [{ caret: R() }],
        "color-scheme": [
          {
            scheme: [
              "normal",
              "dark",
              "light",
              "light-dark",
              "only-dark",
              "only-light",
            ],
          },
        ],
        cursor: [
          {
            cursor: [
              "auto",
              "default",
              "pointer",
              "wait",
              "text",
              "move",
              "help",
              "not-allowed",
              "none",
              "context-menu",
              "progress",
              "cell",
              "crosshair",
              "vertical-text",
              "alias",
              "copy",
              "no-drop",
              "grab",
              "grabbing",
              "all-scroll",
              "col-resize",
              "row-resize",
              "n-resize",
              "e-resize",
              "s-resize",
              "w-resize",
              "ne-resize",
              "nw-resize",
              "se-resize",
              "sw-resize",
              "ew-resize",
              "ns-resize",
              "nesw-resize",
              "nwse-resize",
              "zoom-in",
              "zoom-out",
              me,
              ge,
            ],
          },
        ],
        "field-sizing": [{ "field-sizing": ["fixed", "content"] }],
        "pointer-events": [{ "pointer-events": ["auto", "none"] }],
        resize: [{ resize: ["none", "", "y", "x"] }],
        "scroll-behavior": [{ scroll: ["auto", "smooth"] }],
        "scroll-m": [{ "scroll-m": P() }],
        "scroll-mx": [{ "scroll-mx": P() }],
        "scroll-my": [{ "scroll-my": P() }],
        "scroll-ms": [{ "scroll-ms": P() }],
        "scroll-me": [{ "scroll-me": P() }],
        "scroll-mt": [{ "scroll-mt": P() }],
        "scroll-mr": [{ "scroll-mr": P() }],
        "scroll-mb": [{ "scroll-mb": P() }],
        "scroll-ml": [{ "scroll-ml": P() }],
        "scroll-p": [{ "scroll-p": P() }],
        "scroll-px": [{ "scroll-px": P() }],
        "scroll-py": [{ "scroll-py": P() }],
        "scroll-ps": [{ "scroll-ps": P() }],
        "scroll-pe": [{ "scroll-pe": P() }],
        "scroll-pt": [{ "scroll-pt": P() }],
        "scroll-pr": [{ "scroll-pr": P() }],
        "scroll-pb": [{ "scroll-pb": P() }],
        "scroll-pl": [{ "scroll-pl": P() }],
        "snap-align": [{ snap: ["start", "end", "center", "align-none"] }],
        "snap-stop": [{ snap: ["normal", "always"] }],
        "snap-type": [{ snap: ["none", "x", "y", "both"] }],
        "snap-strictness": [{ snap: ["mandatory", "proximity"] }],
        touch: [{ touch: ["auto", "none", "manipulation"] }],
        "touch-x": [{ "touch-pan": ["x", "left", "right"] }],
        "touch-y": [{ "touch-pan": ["y", "up", "down"] }],
        "touch-pz": ["touch-pinch-zoom"],
        select: [{ select: ["none", "text", "all", "auto"] }],
        "will-change": [
          {
            "will-change": ["auto", "scroll", "contents", "transform", me, ge],
          },
        ],
        fill: [{ fill: ["none", ...R()] }],
        "stroke-w": [{ stroke: [Ee, ys, fr, of] }],
        stroke: [{ stroke: ["none", ...R()] }],
        "forced-color-adjust": [{ "forced-color-adjust": ["auto", "none"] }],
      },
      conflictingClassGroups: {
        overflow: ["overflow-x", "overflow-y"],
        overscroll: ["overscroll-x", "overscroll-y"],
        inset: [
          "inset-x",
          "inset-y",
          "start",
          "end",
          "top",
          "right",
          "bottom",
          "left",
        ],
        "inset-x": ["right", "left"],
        "inset-y": ["top", "bottom"],
        flex: ["basis", "grow", "shrink"],
        gap: ["gap-x", "gap-y"],
        p: ["px", "py", "ps", "pe", "pt", "pr", "pb", "pl"],
        px: ["pr", "pl"],
        py: ["pt", "pb"],
        m: ["mx", "my", "ms", "me", "mt", "mr", "mb", "ml"],
        mx: ["mr", "ml"],
        my: ["mt", "mb"],
        size: ["w", "h"],
        "font-size": ["leading"],
        "fvn-normal": [
          "fvn-ordinal",
          "fvn-slashed-zero",
          "fvn-figure",
          "fvn-spacing",
          "fvn-fraction",
        ],
        "fvn-ordinal": ["fvn-normal"],
        "fvn-slashed-zero": ["fvn-normal"],
        "fvn-figure": ["fvn-normal"],
        "fvn-spacing": ["fvn-normal"],
        "fvn-fraction": ["fvn-normal"],
        "line-clamp": ["display", "overflow"],
        rounded: [
          "rounded-s",
          "rounded-e",
          "rounded-t",
          "rounded-r",
          "rounded-b",
          "rounded-l",
          "rounded-ss",
          "rounded-se",
          "rounded-ee",
          "rounded-es",
          "rounded-tl",
          "rounded-tr",
          "rounded-br",
          "rounded-bl",
        ],
        "rounded-s": ["rounded-ss", "rounded-es"],
        "rounded-e": ["rounded-se", "rounded-ee"],
        "rounded-t": ["rounded-tl", "rounded-tr"],
        "rounded-r": ["rounded-tr", "rounded-br"],
        "rounded-b": ["rounded-br", "rounded-bl"],
        "rounded-l": ["rounded-tl", "rounded-bl"],
        "border-spacing": ["border-spacing-x", "border-spacing-y"],
        "border-w": [
          "border-w-x",
          "border-w-y",
          "border-w-s",
          "border-w-e",
          "border-w-t",
          "border-w-r",
          "border-w-b",
          "border-w-l",
        ],
        "border-w-x": ["border-w-r", "border-w-l"],
        "border-w-y": ["border-w-t", "border-w-b"],
        "border-color": [
          "border-color-x",
          "border-color-y",
          "border-color-s",
          "border-color-e",
          "border-color-t",
          "border-color-r",
          "border-color-b",
          "border-color-l",
        ],
        "border-color-x": ["border-color-r", "border-color-l"],
        "border-color-y": ["border-color-t", "border-color-b"],
        translate: ["translate-x", "translate-y", "translate-none"],
        "translate-none": [
          "translate",
          "translate-x",
          "translate-y",
          "translate-z",
        ],
        "scroll-m": [
          "scroll-mx",
          "scroll-my",
          "scroll-ms",
          "scroll-me",
          "scroll-mt",
          "scroll-mr",
          "scroll-mb",
          "scroll-ml",
        ],
        "scroll-mx": ["scroll-mr", "scroll-ml"],
        "scroll-my": ["scroll-mt", "scroll-mb"],
        "scroll-p": [
          "scroll-px",
          "scroll-py",
          "scroll-ps",
          "scroll-pe",
          "scroll-pt",
          "scroll-pr",
          "scroll-pb",
          "scroll-pl",
        ],
        "scroll-px": ["scroll-pr", "scroll-pl"],
        "scroll-py": ["scroll-pt", "scroll-pb"],
        touch: ["touch-x", "touch-y", "touch-pz"],
        "touch-x": ["touch"],
        "touch-y": ["touch"],
        "touch-pz": ["touch"],
      },
      conflictingClassGroupModifiers: { "font-size": ["leading"] },
      orderSensitiveModifiers: [
        "*",
        "**",
        "after",
        "backdrop",
        "before",
        "details-content",
        "file",
        "first-letter",
        "first-line",
        "marker",
        "placeholder",
        "selection",
      ],
    };
  },
  X_ = E_(V_);
function Do(...n) {
  return X_(Jy(n));
}
function Z_({ delayDuration: n = 0, ...r }) {
  return y.jsx(h_, {
    "data-loc": "client/src/components/ui/tooltip.tsx:11",
    "data-slot": "tooltip-provider",
    delayDuration: n,
    ...r,
  });
}
const Fm = (n) => (typeof n == "boolean" ? `${n}` : n === 0 ? "0" : n),
  Jm = Jy,
  I_ = (n, r) => (s) => {
    var l;
    if (r?.variants == null) return Jm(n, s?.class, s?.className);
    const { variants: c, defaultVariants: f } = r,
      d = Object.keys(c).map((m) => {
        const x = s?.[m],
          v = f?.[m];
        if (x === null) return null;
        const w = Fm(x) || Fm(v);
        return c[m][w];
      }),
      h =
        s &&
        Object.entries(s).reduce((m, x) => {
          let [v, w] = x;
          return (w === void 0 || (m[v] = w), m);
        }, {}),
      p =
        r == null || (l = r.compoundVariants) === null || l === void 0
          ? void 0
          : l.reduce((m, x) => {
              let { class: v, className: w, ..._ } = x;
              return Object.entries(_).every((H) => {
                let [O, B] = H;
                return Array.isArray(B)
                  ? B.includes({ ...f, ...h }[O])
                  : { ...f, ...h }[O] === B;
              })
                ? [...m, v, w]
                : m;
            }, []);
    return Jm(n, d, p, s?.class, s?.className);
  },
  F_ = I_(
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
    {
      variants: {
        variant: {
          default: "bg-primary text-primary-foreground hover:bg-primary/90",
          destructive:
            "bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
          outline:
            "border bg-transparent shadow-xs hover:bg-accent dark:bg-transparent dark:border-input dark:hover:bg-input/50",
          secondary:
            "bg-secondary text-secondary-foreground hover:bg-secondary/80",
          ghost: "hover:bg-accent dark:hover:bg-accent/50",
          link: "text-primary underline-offset-4 hover:underline",
        },
        size: {
          default: "h-9 px-4 py-2 has-[>svg]:px-3",
          sm: "h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5",
          lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
          icon: "size-9",
          "icon-sm": "size-8",
          "icon-lg": "size-10",
        },
      },
      defaultVariants: { variant: "default", size: "default" },
    },
  );
function J_({ className: n, variant: r, size: s, asChild: l = !1, ...c }) {
  const f = l ? lS : "button";
  return y.jsx(f, {
    "data-loc": "client/src/components/ui/button.tsx:52",
    "data-slot": "button",
    className: Do(F_({ variant: r, size: s, className: n })),
    ...c,
  });
}
function W_({ className: n, ...r }) {
  return y.jsx("div", {
    "data-loc": "client/src/components/ui/card.tsx:7",
    "data-slot": "card",
    className: Do(
      "bg-card text-card-foreground flex flex-col gap-6 rounded-xl border py-6 shadow-sm",
      n,
    ),
    ...r,
  });
}
function $_({ className: n, ...r }) {
  return y.jsx("div", {
    "data-loc": "client/src/components/ui/card.tsx:66",
    "data-slot": "card-content",
    className: Do("px-6", n),
    ...r,
  });
}
/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const eO = (n) => n.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(),
  ov = (...n) => n.filter((r, s, l) => !!r && l.indexOf(r) === s).join(" ");
/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var tO = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};
/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const nO = E.forwardRef(
  (
    {
      color: n = "currentColor",
      size: r = 24,
      strokeWidth: s = 2,
      absoluteStrokeWidth: l,
      className: c = "",
      children: f,
      iconNode: d,
      ...h
    },
    p,
  ) =>
    E.createElement(
      "svg",
      {
        ref: p,
        ...tO,
        width: r,
        height: r,
        stroke: n,
        strokeWidth: l ? (Number(s) * 24) / Number(r) : s,
        className: ov("lucide", c),
        ...h,
      },
      [
        ...d.map(([m, x]) => E.createElement(m, x)),
        ...(Array.isArray(f) ? f : [f]),
      ],
    ),
);
/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const $e = (n, r) => {
  const s = E.forwardRef(({ className: l, ...c }, f) =>
    E.createElement(nO, {
      ref: f,
      iconNode: r,
      className: ov(`lucide-${eO(n)}`, l),
      ...c,
    }),
  );
  return ((s.displayName = `${n}`), s);
};
/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const En = $e("ArrowRight", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }],
]);
/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Wm = $e("Check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const aO = $e("ChevronRight", [
  ["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }],
]);
/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const rO = $e("CircleAlert", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }],
]);
/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const $m = $e("Headphones", [
  [
    "path",
    {
      d: "M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3",
      key: "1xhozi",
    },
  ],
]);
/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const iO = $e("Heart", [
  [
    "path",
    {
      d: "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",
      key: "c3ymky",
    },
  ],
]);
/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const sO = $e("House", [
  ["path", { d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8", key: "5wwlr5" }],
  [
    "path",
    {
      d: "M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
      key: "1d0kgt",
    },
  ],
]);
/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const lO = $e("Menu", [
  ["line", { x1: "4", x2: "20", y1: "12", y2: "12", key: "1e0a9i" }],
  ["line", { x1: "4", x2: "20", y1: "6", y2: "6", key: "1owob3" }],
  ["line", { x1: "4", x2: "20", y1: "18", y2: "18", key: "yk5zj1" }],
]);
/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const oO = $e("Minus", [["path", { d: "M5 12h14", key: "1ays0h" }]]);
/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const e0 = $e("Plus", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }],
]);
/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const cv = $e("RotateCcw", [
  [
    "path",
    { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" },
  ],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
]);
/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const cf = $e("Search", [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }],
]);
/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const ro = $e("ShieldCheck", [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y",
    },
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }],
]);
/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const uf = $e("ShoppingBag", [
  [
    "path",
    { d: "M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z", key: "hou9p0" },
  ],
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M16 10a4 4 0 0 1-8 0", key: "1ltviw" }],
]);
/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const cO = $e("SlidersHorizontal", [
  ["line", { x1: "21", x2: "14", y1: "4", y2: "4", key: "obuewd" }],
  ["line", { x1: "10", x2: "3", y1: "4", y2: "4", key: "1q6298" }],
  ["line", { x1: "21", x2: "12", y1: "12", y2: "12", key: "1iu8h1" }],
  ["line", { x1: "8", x2: "3", y1: "12", y2: "12", key: "ntss68" }],
  ["line", { x1: "21", x2: "16", y1: "20", y2: "20", key: "14d8ph" }],
  ["line", { x1: "12", x2: "3", y1: "20", y2: "20", key: "m0wm8r" }],
  ["line", { x1: "14", x2: "14", y1: "2", y2: "6", key: "14e1ph" }],
  ["line", { x1: "8", x2: "8", y1: "10", y2: "14", key: "1i6ji0" }],
  ["line", { x1: "16", x2: "16", y1: "18", y2: "22", key: "1lctlv" }],
]);
/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const uO = $e("Star", [
  [
    "polygon",
    {
      points:
        "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2",
      key: "8f66p6",
    },
  ],
]);
/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const fO = $e("Trash2", [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }],
]);
/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const dO = $e("TriangleAlert", [
  [
    "path",
    {
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq",
    },
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }],
]);
/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const t0 = $e("Truck", [
  [
    "path",
    {
      d: "M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2",
      key: "wrbu53",
    },
  ],
  ["path", { d: "M15 18H9", key: "1lyqi6" }],
  [
    "path",
    {
      d: "M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14",
      key: "lysw3i",
    },
  ],
  ["circle", { cx: "17", cy: "18", r: "2", key: "332jqn" }],
  ["circle", { cx: "7", cy: "18", r: "2", key: "19iecd" }],
]);
/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const hO = $e("Upload", [
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["polyline", { points: "17 8 12 3 7 8", key: "t8dd8p" }],
  ["line", { x1: "12", x2: "12", y1: "3", y2: "15", key: "widbto" }],
]);
/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const ff = $e("X", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }],
]);
/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const pO = $e("Zap", [
  [
    "path",
    {
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db",
    },
  ],
]);
function gO(n, r) {
  if (n instanceof RegExp) return { keys: !1, pattern: n };
  var s,
    l,
    c,
    f,
    d = [],
    h = "",
    p = n.split("/");
  for (p[0] || p.shift(); (c = p.shift());)
    ((s = c[0]),
      s === "*"
        ? (d.push(s), (h += c[1] === "?" ? "(?:/(.*))?" : "/(.*)"))
        : s === ":"
          ? ((l = c.indexOf("?", 1)),
            (f = c.indexOf(".", 1)),
            d.push(c.substring(1, ~l ? l : ~f ? f : c.length)),
            (h += ~l && !~f ? "(?:/([^/]+?))?" : "/([^/]+?)"),
            ~f && (h += (~l ? "?" : "") + "\\" + c.substring(f)))
          : (h += "/" + c));
  return {
    keys: d,
    pattern: new RegExp("^" + h + (r ? "(?=$|/)" : "/?$"), "i"),
  };
}
var df = { exports: {} },
  hf = {};
/**
 * @license React
 * use-sync-external-store-shim.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var n0;
function mO() {
  if (n0) return hf;
  n0 = 1;
  var n = bo();
  function r(v, w) {
    return (v === w && (v !== 0 || 1 / v === 1 / w)) || (v !== v && w !== w);
  }
  var s = typeof Object.is == "function" ? Object.is : r,
    l = n.useState,
    c = n.useEffect,
    f = n.useLayoutEffect,
    d = n.useDebugValue;
  function h(v, w) {
    var _ = w(),
      H = l({ inst: { value: _, getSnapshot: w } }),
      O = H[0].inst,
      B = H[1];
    return (
      f(
        function () {
          ((O.value = _), (O.getSnapshot = w), p(O) && B({ inst: O }));
        },
        [v, _, w],
      ),
      c(
        function () {
          return (
            p(O) && B({ inst: O }),
            v(function () {
              p(O) && B({ inst: O });
            })
          );
        },
        [v],
      ),
      d(_),
      _
    );
  }
  function p(v) {
    var w = v.getSnapshot;
    v = v.value;
    try {
      var _ = w();
      return !s(v, _);
    } catch {
      return !0;
    }
  }
  function m(v, w) {
    return w();
  }
  var x =
    typeof window > "u" ||
    typeof window.document > "u" ||
    typeof window.document.createElement > "u"
      ? m
      : h;
  return (
    (hf.useSyncExternalStore =
      n.useSyncExternalStore !== void 0 ? n.useSyncExternalStore : x),
    hf
  );
}
var a0;
function yO() {
  return (a0 || ((a0 = 1), (df.exports = mO())), df.exports);
}
var vO = yO();
const bO = w0.useInsertionEffect,
  xO =
    typeof window < "u" &&
    typeof window.document < "u" &&
    typeof window.document.createElement < "u",
  wO = xO ? E.useLayoutEffect : E.useEffect,
  SO = bO || wO,
  uv = (n) => {
    const r = E.useRef([n, (...s) => r[0](...s)]).current;
    return (
      SO(() => {
        r[0] = n;
      }),
      r[1]
    );
  },
  AO = "popstate",
  sd = "pushState",
  ld = "replaceState",
  _O = "hashchange",
  r0 = [AO, sd, ld, _O],
  OO = (n) => {
    for (const r of r0) addEventListener(r, n);
    return () => {
      for (const r of r0) removeEventListener(r, n);
    };
  },
  fv = (n, r) => vO.useSyncExternalStore(OO, n, r),
  CO = () => location.search,
  EO = ({ ssrSearch: n = "" } = {}) => fv(CO, () => n),
  i0 = () => location.pathname,
  TO = ({ ssrPath: n } = {}) => fv(i0, n ? () => n : i0),
  HO = (n, { replace: r = !1, state: s = null } = {}) =>
    history[r ? ld : sd](s, "", n),
  jO = (n = {}) => [TO(n), HO],
  s0 = Symbol.for("wouter_v3");
if (typeof history < "u" && typeof window[s0] > "u") {
  for (const n of [sd, ld]) {
    const r = history[n];
    history[n] = function () {
      const s = r.apply(this, arguments),
        l = new Event(n);
      return ((l.arguments = arguments), dispatchEvent(l), s);
    };
  }
  Object.defineProperty(window, s0, { value: !0 });
}
const kO = (n, r) =>
    r.toLowerCase().indexOf(n.toLowerCase())
      ? "~" + r
      : r.slice(n.length) || "/",
  dv = (n = "") => (n === "/" ? "" : n),
  RO = (n, r) => (n[0] === "~" ? n.slice(1) : dv(r) + n),
  DO = (n = "", r) => kO(l0(dv(n)), l0(r)),
  l0 = (n) => {
    try {
      return decodeURI(n);
    } catch {
      return n;
    }
  },
  hv = {
    hook: jO,
    searchHook: EO,
    parser: gO,
    base: "",
    ssrPath: void 0,
    ssrSearch: void 0,
    ssrContext: void 0,
    hrefs: (n) => n,
  },
  pv = E.createContext(hv),
  Ms = () => E.useContext(pv),
  gv = {},
  mv = E.createContext(gv),
  MO = () => E.useContext(mv),
  Mo = (n) => {
    const [r, s] = n.hook(n);
    return [DO(n.base, r), uv((l, c) => s(RO(l, n.base), c))];
  },
  NO = () => Mo(Ms()),
  yv = (n, r, s, l) => {
    const { pattern: c, keys: f } =
        r instanceof RegExp ? { keys: !1, pattern: r } : n(r || "*", l),
      d = c.exec(s) || [],
      [h, ...p] = d;
    return h !== void 0
      ? [
          !0,
          (() => {
            const m =
              f !== !1
                ? Object.fromEntries(f.map((v, w) => [v, p[w]]))
                : d.groups;
            let x = { ...p };
            return (m && Object.assign(x, m), x);
          })(),
          ...(l ? [h] : []),
        ]
      : [!1, null];
  },
  zO = ({ children: n, ...r }) => {
    const s = Ms(),
      l = r.hook ? hv : s;
    let c = l;
    const [f, d] = r.ssrPath?.split("?") ?? [];
    (d && ((r.ssrSearch = d), (r.ssrPath = f)),
      (r.hrefs = r.hrefs ?? r.hook?.hrefs));
    let h = E.useRef({}),
      p = h.current,
      m = p;
    for (let x in l) {
      const v = x === "base" ? l[x] + (r[x] || "") : r[x] || l[x];
      (p === m && v !== m[x] && (h.current = m = { ...m }),
        (m[x] = v),
        (v !== l[x] || v !== c[x]) && (c = m));
    }
    return E.createElement(pv.Provider, { value: c, children: n });
  },
  o0 = ({ children: n, component: r }, s) =>
    r ? E.createElement(r, { params: s }) : typeof n == "function" ? n(s) : n,
  BO = (n) => {
    let r = E.useRef(gv);
    const s = r.current;
    return (r.current =
      Object.keys(n).length !== Object.keys(s).length ||
      Object.entries(n).some(([l, c]) => c !== s[l])
        ? n
        : s);
  },
  di = ({ path: n, nest: r, match: s, ...l }) => {
    const c = Ms(),
      [f] = Mo(c),
      [d, h, p] = s ?? yv(c.parser, n, f, r),
      m = BO({ ...MO(), ...h });
    if (!d) return null;
    const x = p ? E.createElement(zO, { base: p }, o0(l, m)) : o0(l, m);
    return E.createElement(mv.Provider, { value: m, children: x });
  };
E.forwardRef((n, r) => {
  const s = Ms(),
    [l, c] = Mo(s),
    {
      to: f = "",
      href: d = f,
      onClick: h,
      asChild: p,
      children: m,
      className: x,
      replace: v,
      state: w,
      ..._
    } = n,
    H = uv((B) => {
      B.ctrlKey ||
        B.metaKey ||
        B.altKey ||
        B.shiftKey ||
        B.button !== 0 ||
        (h?.(B), B.defaultPrevented || (B.preventDefault(), c(d, n)));
    }),
    O = s.hrefs(d[0] === "~" ? d.slice(1) : s.base + d, s);
  return p && E.isValidElement(m)
    ? E.cloneElement(m, { onClick: H, href: O })
    : E.createElement("a", {
        ..._,
        onClick: H,
        href: O,
        className: x?.call ? x(l === d) : x,
        children: m,
        ref: r,
      });
});
const Pf = (n) =>
    Array.isArray(n)
      ? n.flatMap((r) => Pf(r && r.type === E.Fragment ? r.props.children : r))
      : [n],
  UO = ({ children: n, location: r }) => {
    const s = Ms(),
      [l] = Mo(s);
    typeof window < "u" &&
      (window.__WOUTER_ROUTES__ || (window.__WOUTER_ROUTES__ = []),
      Pf(n).forEach((f) => {
        if (E.isValidElement(f) && f.props.path) {
          const d = f.props.path;
          window.__WOUTER_ROUTES__.includes(d) ||
            window.__WOUTER_ROUTES__.push(d);
        }
      }));
    for (const c of Pf(n)) {
      let f = 0;
      if (
        E.isValidElement(c) &&
        (f = yv(s.parser, c.props.path, r || l, c.props.nest))[0]
      )
        return E.cloneElement(c, { match: f });
    }
    return null;
  };
function c0() {
  const [, n] = NO(),
    r = () => {
      n("/");
    };
  return y.jsx("div", {
    "data-loc": "client/src/pages/NotFound.tsx:14",
    className:
      "min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100",
    children: y.jsx(W_, {
      "data-loc": "client/src/pages/NotFound.tsx:15",
      className:
        "w-full max-w-lg mx-4 shadow-lg border-0 bg-white/80 backdrop-blur-sm",
      children: y.jsxs($_, {
        "data-loc": "client/src/pages/NotFound.tsx:16",
        className: "pt-8 pb-8 text-center",
        children: [
          y.jsx("div", {
            "data-loc": "client/src/pages/NotFound.tsx:17",
            className: "flex justify-center mb-6",
            children: y.jsxs("div", {
              "data-loc": "client/src/pages/NotFound.tsx:18",
              className: "relative",
              children: [
                y.jsx("div", {
                  "data-loc": "client/src/pages/NotFound.tsx:19",
                  className:
                    "absolute inset-0 bg-red-100 rounded-full animate-pulse",
                }),
                y.jsx(rO, {
                  "data-loc": "client/src/pages/NotFound.tsx:20",
                  className: "relative h-16 w-16 text-red-500",
                }),
              ],
            }),
          }),
          y.jsx("h1", {
            "data-loc": "client/src/pages/NotFound.tsx:24",
            className: "text-4xl font-bold text-slate-900 mb-2",
            children: "404",
          }),
          y.jsx("h2", {
            "data-loc": "client/src/pages/NotFound.tsx:26",
            className: "text-xl font-semibold text-slate-700 mb-4",
            children: "Page Not Found",
          }),
          y.jsxs("p", {
            "data-loc": "client/src/pages/NotFound.tsx:30",
            className: "text-slate-600 mb-8 leading-relaxed",
            children: [
              "Sorry, the page you are looking for doesn't exist.",
              y.jsx("br", { "data-loc": "client/src/pages/NotFound.tsx:32" }),
              "It may have been moved or deleted.",
            ],
          }),
          y.jsx("div", {
            "data-loc": "client/src/pages/NotFound.tsx:36",
            id: "not-found-button-group",
            className: "flex flex-col sm:flex-row gap-3 justify-center",
            children: y.jsxs(J_, {
              "data-loc": "client/src/pages/NotFound.tsx:40",
              onClick: r,
              className:
                "bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg",
              children: [
                y.jsx(sO, {
                  "data-loc": "client/src/pages/NotFound.tsx:44",
                  className: "w-4 h-4 mr-2",
                }),
                "Go Home",
              ],
            }),
          }),
        ],
      }),
    }),
  });
}
class qO extends E.Component {
  constructor(r) {
    (super(r), (this.state = { hasError: !1, error: null }));
  }
  static getDerivedStateFromError(r) {
    return { hasError: !0, error: r };
  }
  render() {
    return this.state.hasError
      ? y.jsx("div", {
          "data-loc": "client/src/components/ErrorBoundary.tsx:27",
          className:
            "flex items-center justify-center min-h-screen p-8 bg-background",
          children: y.jsxs("div", {
            "data-loc": "client/src/components/ErrorBoundary.tsx:28",
            className: "flex flex-col items-center w-full max-w-2xl p-8",
            children: [
              y.jsx(dO, {
                "data-loc": "client/src/components/ErrorBoundary.tsx:29",
                size: 48,
                className: "text-destructive mb-6 flex-shrink-0",
              }),
              y.jsx("h2", {
                "data-loc": "client/src/components/ErrorBoundary.tsx:34",
                className: "text-xl mb-4",
                children: "An unexpected error occurred.",
              }),
              y.jsx("div", {
                "data-loc": "client/src/components/ErrorBoundary.tsx:36",
                className: "p-4 w-full rounded bg-muted overflow-auto mb-6",
                children: y.jsx("pre", {
                  "data-loc": "client/src/components/ErrorBoundary.tsx:37",
                  className:
                    "text-sm text-muted-foreground whitespace-break-spaces",
                  children: this.state.error?.stack,
                }),
              }),
              y.jsxs("button", {
                "data-loc": "client/src/components/ErrorBoundary.tsx:42",
                onClick: () => window.location.reload(),
                className: Do(
                  "flex items-center gap-2 px-4 py-2 rounded-lg",
                  "bg-primary text-primary-foreground",
                  "hover:opacity-90 cursor-pointer",
                ),
                children: [
                  y.jsx(cv, {
                    "data-loc": "client/src/components/ErrorBoundary.tsx:50",
                    size: 16,
                  }),
                  "Reload Page",
                ],
              }),
            ],
          }),
        })
      : this.props.children;
  }
}
const PO = E.createContext(void 0);
function LO({ children: n, defaultTheme: r = "light", switchable: s = !1 }) {
  const [l, c] = E.useState(() => (s && localStorage.getItem("theme")) || r);
  E.useEffect(() => {
    const d = document.documentElement;
    (l === "dark" ? d.classList.add("dark") : d.classList.remove("dark"),
      s && localStorage.setItem("theme", l));
  }, [l, s]);
  const f = s
    ? () => {
        c((d) => (d === "light" ? "dark" : "light"));
      }
    : void 0;
  return y.jsx(PO.Provider, {
    "data-loc": "client/src/contexts/ThemeContext.tsx:52",
    value: { theme: l, toggleTheme: f, switchable: s },
    children: n,
  });
}
const Na = [
    {
      id: 1,
      name: "Amb charger — carcharger 3.1A",
      slug: "amb-charger-carcharger-3-1a-1",
      category: "Charger",
      brand: "Amb",
      price: 450,
      salePrice: null,
      stock: 10,
      sku: "HAB-0001",
      description: `AMB "Walk'n Talk" LAMP-10 car charger, dual-port 3.1A output with Quick Charge and Auto-ID smart detection, overcharge protection. Adapter with charging cable (built-in cable included).`,
      shortDescription: "carcharger 3.1A",
      image: "/assets/charger__amb-carcharger-3.1a-8_ef5a8491.jpg",
      images: ["/assets/charger__amb-carcharger-3.1a-8_ef5a8491.jpg"],
      featured: !0,
      newArrival: !1,
      bestseller: !1,
      rating: null,
      reviews: [],
      variants: [],
      specifications: {
        Brand: "Amb",
        Category: "Charger",
        SKU: "HAB-0001",
        Availability: "10 in stock",
      },
      seoTitle: "Amb charger — carcharger 3.1A | Habibi",
      seoDescription: `AMB "Walk'n Talk" LAMP-10 car charger, dual-port 3.1A output with Quick Charge and Auto-ID smart detection, overcharge protection. Adapter with charging ca`,
      variantOptions: [],
    },
    {
      id: 2,
      name: "Hi charger — fast charger 25w",
      slug: "hi-charger-fast-charger-25w-2",
      category: "Charger",
      brand: "Hi",
      price: 1100,
      salePrice: null,
      stock: 10,
      sku: "HAB-0002",
      description:
        "Hi-Fast HCH-IP13 25W USB-C Power Adapter, MFi-certified, built for iPhone 12/13/14 series fast charging. Adapter with charging cable (USB-C to Lightning cable included).",
      shortDescription: "fast charger 25w",
      image: "/assets/charger__hi-fast-charger-25w-24_ee959bc7.png",
      images: ["/assets/charger__hi-fast-charger-25w-24_ee959bc7.png"],
      featured: !0,
      newArrival: !1,
      bestseller: !1,
      rating: null,
      reviews: [],
      variants: [],
      specifications: {
        Brand: "Hi",
        Category: "Charger",
        SKU: "HAB-0002",
        Availability: "10 in stock",
      },
      seoTitle: "Hi charger — fast charger 25w | Habibi",
      seoDescription:
        "Hi-Fast HCH-IP13 25W USB-C Power Adapter, MFi-certified, built for iPhone 12/13/14 series fast charging. Adapter with charging cable (USB-C to Lightning ca",
      variantOptions: [],
    },
    {
      id: 3,
      name: "Poweradapter charger — charger 45w",
      slug: "poweradapter-charger-charger-45w-3",
      category: "Charger",
      brand: "Poweradapter",
      price: 1700,
      salePrice: null,
      stock: 10,
      sku: "HAB-0003",
      description:
        "Compact 45W PD Power Adapter, USB-C port, black finish. Adapter with charging cable (USB Type-C to C cable, 5A/1m, included).",
      shortDescription: "charger 45w",
      image: "/assets/charger__poweradapter-charger-45w-11_364de109.png",
      images: ["/assets/charger__poweradapter-charger-45w-11_364de109.png"],
      featured: !0,
      newArrival: !1,
      bestseller: !1,
      rating: null,
      reviews: [],
      variants: [],
      specifications: {
        Brand: "Poweradapter",
        Category: "Charger",
        SKU: "HAB-0003",
        Availability: "10 in stock",
      },
      seoTitle: "Poweradapter charger — charger 45w | Habibi",
      seoDescription:
        "Compact 45W PD Power Adapter, USB-C port, black finish. Adapter with charging cable (USB Type-C to C cable, 5A/1m, included).",
      variantOptions: [],
    },
    {
      id: 4,
      name: "Poweradapter charger — charger 45w",
      slug: "poweradapter-charger-charger-45w-4",
      category: "Charger",
      brand: "Poweradapter",
      price: 1700,
      salePrice: null,
      stock: 10,
      sku: "HAB-0004",
      description:
        "Compact 45W PD Power Adapter, USB-C port, white finish (same model as the black variant). Adapter with charging cable (USB Type-C to C cable, 5A/1m, included).",
      shortDescription: "charger 45w",
      image: "/assets/charger__poweradapter-charger-45w-6_5fa36e96.png",
      images: ["/assets/charger__poweradapter-charger-45w-6_5fa36e96.png"],
      featured: !0,
      newArrival: !1,
      bestseller: !0,
      rating: null,
      reviews: [],
      variants: [],
      specifications: {
        Brand: "Poweradapter",
        Category: "Charger",
        SKU: "HAB-0004",
        Availability: "10 in stock",
      },
      seoTitle: "Poweradapter charger — charger 45w | Habibi",
      seoDescription:
        "Compact 45W PD Power Adapter, USB-C port, white finish (same model as the black variant). Adapter with charging cable (USB Type-C to C cable, 5A/1m, includ",
      variantOptions: [],
    },
    {
      id: 5,
      name: "Ronin charger — charger 2.4A",
      slug: "ronin-charger-charger-2-4a-5",
      category: "Charger",
      brand: "Ronin",
      price: 1600,
      salePrice: null,
      stock: 10,
      sku: "HAB-0005",
      description:
        "Ronin Voltedge dual USB-A wall charger, 2.4A intelligent Auto-ID output, overcharge protection, compact travel-ready design. Adapter only (no cable included).",
      shortDescription: "charger 2.4A",
      image: "/assets/charger__ronin-charger-2.4a-34_464cd2d7.png",
      images: ["/assets/charger__ronin-charger-2.4a-34_464cd2d7.png"],
      featured: !0,
      newArrival: !0,
      bestseller: !1,
      rating: null,
      reviews: [],
      variants: [],
      specifications: {
        Brand: "Ronin",
        Category: "Charger",
        SKU: "HAB-0005",
        Availability: "10 in stock",
      },
      seoTitle: "Ronin charger — charger 2.4A | Habibi",
      seoDescription:
        "Ronin Voltedge dual USB-A wall charger, 2.4A intelligent Auto-ID output, overcharge protection, compact travel-ready design. Adapter only (no cable include",
      variantOptions: [],
    },
    {
      id: 6,
      name: "Ronin charger — charger 2.4A",
      slug: "ronin-charger-charger-2-4a-6",
      category: "Charger",
      brand: "Ronin",
      price: 900,
      salePrice: null,
      stock: 10,
      sku: "HAB-0006",
      description:
        "Ronin Voltedge 900 dual USB-A wall charger, 2.4A max output, over-charge protection, compact elegant finish. Adapter only (no cable included).",
      shortDescription: "charger 2.4A",
      image: "/assets/charger__ronin-charger-2.4a-38_b5cd3b84.png",
      images: ["/assets/charger__ronin-charger-2.4a-38_b5cd3b84.png"],
      featured: !0,
      newArrival: !1,
      bestseller: !1,
      rating: null,
      reviews: [],
      variants: [],
      specifications: {
        Brand: "Ronin",
        Category: "Charger",
        SKU: "HAB-0006",
        Availability: "10 in stock",
      },
      seoTitle: "Ronin charger — charger 2.4A | Habibi",
      seoDescription:
        "Ronin Voltedge 900 dual USB-A wall charger, 2.4A max output, over-charge protection, compact elegant finish. Adapter only (no cable included).",
      variantOptions: [],
    },
    {
      id: 7,
      name: "Ronin charger — charger 20w",
      slug: "ronin-charger-charger-20w-7",
      category: "Charger",
      brand: "Ronin",
      price: 1650,
      salePrice: null,
      stock: 10,
      sku: "HAB-0007",
      description:
        "Ronin Encore 20W dual USB-A wall charger, high-efficiency fast charging with intelligent Auto-ID and over-voltage protection. Adapter with charging cable (braided Type-C cable included).",
      shortDescription: "charger 20w",
      image: "/assets/charger__ronin-charger-20w-2_90bdb6a4.png",
      images: ["/assets/charger__ronin-charger-20w-2_90bdb6a4.png"],
      featured: !0,
      newArrival: !1,
      bestseller: !1,
      rating: null,
      reviews: [],
      variants: [],
      specifications: {
        Brand: "Ronin",
        Category: "Charger",
        SKU: "HAB-0007",
        Availability: "10 in stock",
      },
      seoTitle: "Ronin charger — charger 20w | Habibi",
      seoDescription:
        "Ronin Encore 20W dual USB-A wall charger, high-efficiency fast charging with intelligent Auto-ID and over-voltage protection. Adapter with charging cable (",
      variantOptions: [],
    },
    {
      id: 8,
      name: "Ronin charger — charger 20w",
      slug: "ronin-charger-charger-20w-8",
      category: "Charger",
      brand: "Ronin",
      price: 900,
      salePrice: null,
      stock: 10,
      sku: "HAB-0008",
      description:
        "Ronin Encore 20W dual USB-A wall charger, 2.4A fast charging with Auto-ID technology. Adapter with charging cable (braided Type-C cable included).",
      shortDescription: "charger 20w",
      image: "/assets/charger__ronin-charger-20w-20_5c304c24.png",
      images: ["/assets/charger__ronin-charger-20w-20_5c304c24.png"],
      featured: !0,
      newArrival: !1,
      bestseller: !0,
      rating: null,
      reviews: [],
      variants: [],
      specifications: {
        Brand: "Ronin",
        Category: "Charger",
        SKU: "HAB-0008",
        Availability: "10 in stock",
      },
      seoTitle: "Ronin charger — charger 20w | Habibi",
      seoDescription:
        "Ronin Encore 20W dual USB-A wall charger, 2.4A fast charging with Auto-ID technology. Adapter with charging cable (braided Type-C cable included).",
      variantOptions: [],
    },
    {
      id: 9,
      name: "Ronin charger — charger 20w",
      slug: "ronin-charger-charger-20w-9",
      category: "Charger",
      brand: "Ronin",
      price: 900,
      salePrice: null,
      stock: 10,
      sku: "HAB-0009",
      description:
        "Ronin Xpress 20W dual-port PD+QC wall charger, adaptive fast charging (AFC), Super VOOC ready, safe smart design. Adapter only (cable shown in promo image not confirmed bundled in box).",
      shortDescription: "charger 20w",
      image: "/assets/charger__ronin-charger-20w-26_b3a87654.png",
      images: ["/assets/charger__ronin-charger-20w-26_b3a87654.png"],
      featured: !1,
      newArrival: !1,
      bestseller: !1,
      rating: null,
      reviews: [],
      variants: [],
      specifications: {
        Brand: "Ronin",
        Category: "Charger",
        SKU: "HAB-0009",
        Availability: "10 in stock",
      },
      seoTitle: "Ronin charger — charger 20w | Habibi",
      seoDescription:
        "Ronin Xpress 20W dual-port PD+QC wall charger, adaptive fast charging (AFC), Super VOOC ready, safe smart design. Adapter only (cable shown in promo image ",
      variantOptions: [],
    },
    {
      id: 10,
      name: "Sigma charger — charger2.4A",
      slug: "sigma-charger-charger2-4a-10",
      category: "Charger",
      brand: "Sigma",
      price: 850,
      salePrice: null,
      stock: 10,
      sku: "HAB-0010",
      description:
        "Sigma Diamond Series Auto-ID wall charger, 2.4A dual output. Adapter with charging cable (built-in Micro-USB connector and cable — note: not Type-C).",
      shortDescription: "charger2.4A",
      image: "/assets/charger__sigma-charger2.4a-10_331aad3d.png",
      images: ["/assets/charger__sigma-charger2.4a-10_331aad3d.png"],
      featured: !1,
      newArrival: !0,
      bestseller: !1,
      rating: null,
      reviews: [],
      variants: [],
      specifications: {
        Brand: "Sigma",
        Category: "Charger",
        SKU: "HAB-0010",
        Availability: "10 in stock",
      },
      seoTitle: "Sigma charger — charger2.4A | Habibi",
      seoDescription:
        "Sigma Diamond Series Auto-ID wall charger, 2.4A dual output. Adapter with charging cable (built-in Micro-USB connector and cable — note: not Type-C).",
      variantOptions: [],
    },
    {
      id: 11,
      name: "Fontec charger — 2USBport carcharger 2.4A",
      slug: "fontec-charger-2usbport-carcharger-2-4a-11",
      category: "Charger",
      brand: "Fontec",
      price: 800,
      salePrice: null,
      stock: 10,
      sku: "HAB-0011",
      description:
        "Fontec Master Type-D dual USB-port car charger, MCU protection, over-current/over-voltage/short-circuit protection, auto sleep power saving. Adapter only (no cable included).",
      shortDescription: "2USBport carcharger 2.4A",
      image: "/assets/charger__fontec-2usbport-carcharger-2.4a-1_8fd587f7.jfif",
      images: [
        "/assets/charger__fontec-2usbport-carcharger-2.4a-1_8fd587f7.jfif",
      ],
      featured: !1,
      newArrival: !1,
      bestseller: !1,
      rating: null,
      reviews: [],
      variants: [],
      specifications: {
        Brand: "Fontec",
        Category: "Charger",
        SKU: "HAB-0011",
        Availability: "10 in stock",
      },
      seoTitle: "Fontec charger — 2USBport carcharger 2.4A | Habibi",
      seoDescription:
        "Fontec Master Type-D dual USB-port car charger, MCU protection, over-current/over-voltage/short-circuit protection, auto sleep power saving. Adapter only (",
      variantOptions: [],
    },
    {
      id: 12,
      name: "Fontec charger — carcharger 2.4A",
      slug: "fontec-charger-carcharger-2-4a-12",
      category: "Charger",
      brand: "Fontec",
      price: 800,
      salePrice: null,
      stock: 10,
      sku: "HAB-0012",
      description:
        "Fontec Edition car charger with USB-A and Type-C ports, fast charging, LED charge-status indicator, universal compatibility. Adapter with charging cable.",
      shortDescription: "carcharger 2.4A",
      image: "/assets/charger__fontec-carcharger-2.4a-2_8682a283.jfif",
      images: ["/assets/charger__fontec-carcharger-2.4a-2_8682a283.jfif"],
      featured: !1,
      newArrival: !1,
      bestseller: !0,
      rating: null,
      reviews: [],
      variants: [],
      specifications: {
        Brand: "Fontec",
        Category: "Charger",
        SKU: "HAB-0012",
        Availability: "10 in stock",
      },
      seoTitle: "Fontec charger — carcharger 2.4A | Habibi",
      seoDescription:
        "Fontec Edition car charger with USB-A and Type-C ports, fast charging, LED charge-status indicator, universal compatibility. Adapter with charging cable.",
      variantOptions: [],
    },
    {
      id: 13,
      name: "Fontec charger — charger 2.4A",
      slug: "fontec-charger-charger-2-4a-13",
      category: "Charger",
      brand: "Fontec",
      price: 700,
      salePrice: null,
      stock: 10,
      sku: "HAB-0013",
      description:
        "Fontec Master iPhone-only wall charger, 2.4A Auto-ID, Lightning port optimised exclusively for iPhone fast charging. Adapter with charging cable (Lightning cable included).",
      shortDescription: "charger 2.4A",
      image: "/assets/charger__fontec-charger-2.4a-35_32a6bd33.png",
      images: ["/assets/charger__fontec-charger-2.4a-35_32a6bd33.png"],
      featured: !1,
      newArrival: !1,
      bestseller: !1,
      rating: null,
      reviews: [],
      variants: [],
      specifications: {
        Brand: "Fontec",
        Category: "Charger",
        SKU: "HAB-0013",
        Availability: "10 in stock",
      },
      seoTitle: "Fontec charger — charger 2.4A | Habibi",
      seoDescription:
        "Fontec Master iPhone-only wall charger, 2.4A Auto-ID, Lightning port optimised exclusively for iPhone fast charging. Adapter with charging cable (Lightning",
      variantOptions: [],
    },
    {
      id: 14,
      name: "Force charger — charger 35w",
      slug: "force-charger-charger-35w-14",
      category: "Charger",
      brand: "Force",
      price: 450,
      salePrice: null,
      stock: 10,
      sku: "HAB-0014",
      description:
        "Force CR-310 35W dual-USB car charger, smart-chip intelligent power delivery, LED indicator, multi-protection, compatible with iOS & Android. Adapter with charging cable (USB-A to dual-connector cable included).",
      shortDescription: "carcharger 35w",
      image: "/assets/charger__force-charger-35w-15_dfe344e4.png",
      images: ["/assets/charger__force-charger-35w-15_dfe344e4.png"],
      featured: !1,
      newArrival: !1,
      bestseller: !1,
      rating: null,
      reviews: [],
      variants: [],
      specifications: {
        Brand: "Force",
        Category: "Charger",
        SKU: "HAB-0014",
        Availability: "10 in stock",
      },
      seoTitle: "Force charger — charger 35w | Habibi",
      seoDescription:
        "Force CR-310 35W dual-USB car charger, smart-chip intelligent power delivery, LED indicator, multi-protection, compatible with iOS & Android. Adapter with ",
      variantOptions: [],
    },
    {
      id: 15,
      name: "Igear charger — charger 20w",
      slug: "igear-charger-charger-20w-15",
      category: "Charger",
      brand: "Igear",
      price: 1300,
      salePrice: null,
      stock: 10,
      sku: "HAB-0015",
      description:
        "iGear 20W PD + QC3.0 dual-charging wall adapter, optimised for iPhone and Android. Adapter only (Type-C cable shown separately, not confirmed included).",
      shortDescription: "charger 20w",
      image: "/assets/charger__igear-charger-20w-32_f0e1cbe6.png",
      images: ["/assets/charger__igear-charger-20w-32_f0e1cbe6.png"],
      featured: !1,
      newArrival: !0,
      bestseller: !1,
      rating: null,
      reviews: [],
      variants: [],
      specifications: {
        Brand: "Igear",
        Category: "Charger",
        SKU: "HAB-0015",
        Availability: "10 in stock",
      },
      seoTitle: "Igear charger — charger 20w | Habibi",
      seoDescription:
        "iGear 20W PD + QC3.0 dual-charging wall adapter, optimised for iPhone and Android. Adapter only (Type-C cable shown separately, not confirmed included).",
      variantOptions: [],
    },
    {
      id: 16,
      name: "Igear charger — charger 25w",
      slug: "igear-charger-charger-25w-16",
      category: "Charger",
      brand: "Igear",
      price: 1400,
      salePrice: null,
      stock: 10,
      sku: "HAB-0016",
      description:
        "iGear 25W USB-A + USB-C Super Fast wall charger, intelligent PPS technology, dual-port simultaneous charging. Adapter with charging cable (Type-C to Type-C cable included, per packaging).",
      shortDescription: "charger 25w",
      image: "/assets/charger__igear-charger-25w-16_026b0d08.png",
      images: ["/assets/charger__igear-charger-25w-16_026b0d08.png"],
      featured: !1,
      newArrival: !1,
      bestseller: !0,
      rating: null,
      reviews: [],
      variants: [],
      specifications: {
        Brand: "Igear",
        Category: "Charger",
        SKU: "HAB-0016",
        Availability: "10 in stock",
      },
      seoTitle: "Igear charger — charger 25w | Habibi",
      seoDescription:
        "iGear 25W USB-A + USB-C Super Fast wall charger, intelligent PPS technology, dual-port simultaneous charging. Adapter with charging cable (Type-C to Type-C",
      variantOptions: [],
    },
    {
      id: 17,
      name: "Igear charger — charger 25w",
      slug: "igear-charger-charger-25w-17",
      category: "Charger",
      brand: "Igear",
      price: 1400,
      salePrice: null,
      stock: 10,
      sku: "HAB-0017",
      description:
        "iGear 25W GaN wall charger, PD/PPS/QC3.0 support, compact efficient design for fast, safe charging. Adapter only (no cable included).",
      shortDescription: "charger 25w",
      image: "/assets/charger__igear-charger-25w-23_b800ab8f.png",
      images: ["/assets/charger__igear-charger-25w-23_b800ab8f.png"],
      featured: !1,
      newArrival: !1,
      bestseller: !1,
      rating: null,
      reviews: [],
      variants: [],
      specifications: {
        Brand: "Igear",
        Category: "Charger",
        SKU: "HAB-0017",
        Availability: "10 in stock",
      },
      seoTitle: "Igear charger — charger 25w | Habibi",
      seoDescription:
        "iGear 25W GaN wall charger, PD/PPS/QC3.0 support, compact efficient design for fast, safe charging. Adapter only (no cable included).",
      variantOptions: [],
    },
    {
      id: 18,
      name: "Interlink charger — charger 1.3A",
      slug: "interlink-charger-charger-1-3a-18",
      category: "Charger",
      brand: "Interlink",
      price: 500,
      salePrice: null,
      stock: 10,
      sku: "HAB-0018",
      description:
        "Interlink Sooper wall charger, ISO-certified, premium gold-accent design, 1.3A output for phones and digital devices. Adapter with charging cable (built-in Micro-USB cable — not Type-C).",
      shortDescription: "charger 1.3A",
      image: "/assets/charger__interlink-charger-1.3a-17_14d3681a.png",
      images: ["/assets/charger__interlink-charger-1.3a-17_14d3681a.png"],
      featured: !1,
      newArrival: !1,
      bestseller: !1,
      rating: null,
      reviews: [],
      variants: [],
      specifications: {
        Brand: "Interlink",
        Category: "Charger",
        SKU: "HAB-0018",
        Availability: "10 in stock",
      },
      seoTitle: "Interlink charger — charger 1.3A | Habibi",
      seoDescription:
        "Interlink Sooper wall charger, ISO-certified, premium gold-accent design, 1.3A output for phones and digital devices. Adapter with charging cable (built-in",
      variantOptions: [],
    },
    {
      id: 19,
      name: "Interlink charger — charger 12w",
      slug: "interlink-charger-charger-12w-19",
      category: "Charger",
      brand: "Interlink",
      price: 450,
      salePrice: null,
      stock: 10,
      sku: "HAB-0019",
      description:
        "Interlink Smart Prime 3-in-1 wall charger, 12W rapid charging, 2x USB-A ports plus a fixed Type-C cable, universal input. Adapter with charging cable (fixed Type-C cable built in).",
      shortDescription: "charger 12w",
      image: "/assets/charger__interlink-charger-12w-22_4bc972d7.png",
      images: ["/assets/charger__interlink-charger-12w-22_4bc972d7.png"],
      featured: !1,
      newArrival: !1,
      bestseller: !1,
      rating: null,
      reviews: [],
      variants: [],
      specifications: {
        Brand: "Interlink",
        Category: "Charger",
        SKU: "HAB-0019",
        Availability: "10 in stock",
      },
      seoTitle: "Interlink charger — charger 12w | Habibi",
      seoDescription:
        "Interlink Smart Prime 3-in-1 wall charger, 12W rapid charging, 2x USB-A ports plus a fixed Type-C cable, universal input. Adapter with charging cable (fixe",
      variantOptions: [],
    },
    {
      id: 20,
      name: "Interlink charger — charger 15w",
      slug: "interlink-charger-charger-15w-20",
      category: "Charger",
      brand: "Interlink",
      price: 450,
      salePrice: null,
      stock: 10,
      sku: "HAB-0020",
      description:
        "Interlink Turbo wall charger, high-speed 15W charging (2.8A max), USB-A + Type-C ports, fire-retardant PC casing, 1-year warranty. Adapter only (no cable included).",
      shortDescription: "charger 15w",
      image: "/assets/charger__interlink-charger-15w-28_2eb5f21e.png",
      images: ["/assets/charger__interlink-charger-15w-28_2eb5f21e.png"],
      featured: !1,
      newArrival: !0,
      bestseller: !0,
      rating: null,
      reviews: [],
      variants: [],
      specifications: {
        Brand: "Interlink",
        Category: "Charger",
        SKU: "HAB-0020",
        Availability: "10 in stock",
      },
      seoTitle: "Interlink charger — charger 15w | Habibi",
      seoDescription:
        "Interlink Turbo wall charger, high-speed 15W charging (2.8A max), USB-A + Type-C ports, fire-retardant PC casing, 1-year warranty. Adapter only (no cable i",
      variantOptions: [],
    },
    {
      id: 21,
      name: "Interlink charger — charger 2.1A",
      slug: "interlink-charger-charger-2-1a-21",
      category: "Charger",
      brand: "Interlink",
      price: 800,
      salePrice: null,
      stock: 10,
      sku: "HAB-0021",
      description:
        "Interlink Smart 3-in-1 wall charger, 2x USB-A ports plus a fixed Micro-USB cable, 2.1A adaptive output. Adapter with charging cable (fixed Micro-USB cable built in).",
      shortDescription: "charger 2.1A",
      image: "/assets/charger__interlink-charger-2.1a-18_4aca9bbc.png",
      images: ["/assets/charger__interlink-charger-2.1a-18_4aca9bbc.png"],
      featured: !1,
      newArrival: !1,
      bestseller: !1,
      rating: null,
      reviews: [],
      variants: [],
      specifications: {
        Brand: "Interlink",
        Category: "Charger",
        SKU: "HAB-0021",
        Availability: "10 in stock",
      },
      seoTitle: "Interlink charger — charger 2.1A | Habibi",
      seoDescription:
        "Interlink Smart 3-in-1 wall charger, 2x USB-A ports plus a fixed Micro-USB cable, 2.1A adaptive output. Adapter with charging cable (fixed Micro-USB cable ",
      variantOptions: [],
    },
    {
      id: 22,
      name: "Interlink charger — charger 2.1A",
      slug: "interlink-charger-charger-2-1a-22",
      category: "Charger",
      brand: "Interlink",
      price: 800,
      salePrice: null,
      stock: 10,
      sku: "HAB-0022",
      description:
        "Interlink Smart 3-in-1 Travel Charger, 2x USB-A ports plus a fixed Type-C cable, 2.1A output, triple over-load protection. Adapter with charging cable (fixed Type-C cable built in).",
      shortDescription: "charger 2.1A",
      image: "/assets/charger__interlink-charger-2.1a-4_983b3c94.png",
      images: ["/assets/charger__interlink-charger-2.1a-4_983b3c94.png"],
      featured: !1,
      newArrival: !1,
      bestseller: !1,
      rating: null,
      reviews: [],
      variants: [],
      specifications: {
        Brand: "Interlink",
        Category: "Charger",
        SKU: "HAB-0022",
        Availability: "10 in stock",
      },
      seoTitle: "Interlink charger — charger 2.1A | Habibi",
      seoDescription:
        "Interlink Smart 3-in-1 Travel Charger, 2x USB-A ports plus a fixed Type-C cable, 2.1A output, triple over-load protection. Adapter with charging cable (fix",
      variantOptions: [],
    },
    {
      id: 23,
      name: "Interlink charger — charger 2.4A",
      slug: "interlink-charger-charger-2-4a-23",
      category: "Charger",
      brand: "Interlink",
      price: 900,
      salePrice: null,
      stock: 10,
      sku: "HAB-0023",
      description:
        "Interlink Gold Premium wall charger, 2.4A output, built for smartphones and digital devices. Adapter with charging cable (built-in Micro-USB cable).",
      shortDescription: "charger 2.4A",
      image: "/assets/charger__interlink-charger-2.4a-25_52d77edc.png",
      images: ["/assets/charger__interlink-charger-2.4a-25_52d77edc.png"],
      featured: !1,
      newArrival: !1,
      bestseller: !1,
      rating: null,
      reviews: [],
      variants: [],
      specifications: {
        Brand: "Interlink",
        Category: "Charger",
        SKU: "HAB-0023",
        Availability: "10 in stock",
      },
      seoTitle: "Interlink charger — charger 2.4A | Habibi",
      seoDescription:
        "Interlink Gold Premium wall charger, 2.4A output, built for smartphones and digital devices. Adapter with charging cable (built-in Micro-USB cable).",
      variantOptions: [],
    },
    {
      id: 24,
      name: "Interlink charger — charger 2.4A",
      slug: "interlink-charger-charger-2-4a-24",
      category: "Charger",
      brand: "Interlink",
      price: 600,
      salePrice: null,
      stock: 10,
      sku: "HAB-0024",
      description:
        "Interlink Grace LED 3-in-1 wall charger, 2x USB-A ports plus a fixed Micro-USB cable, 2.4A Auto-ID charging, metallic gold accent. Adapter with charging cable (fixed Micro-USB cable built in).",
      shortDescription: "charger 2.4A",
      image: "/assets/charger__interlink-charger-2.4a-30_d53f049d.png",
      images: ["/assets/charger__interlink-charger-2.4a-30_d53f049d.png"],
      featured: !1,
      newArrival: !1,
      bestseller: !0,
      rating: null,
      reviews: [],
      variants: [],
      specifications: {
        Brand: "Interlink",
        Category: "Charger",
        SKU: "HAB-0024",
        Availability: "10 in stock",
      },
      seoTitle: "Interlink charger — charger 2.4A | Habibi",
      seoDescription:
        "Interlink Grace LED 3-in-1 wall charger, 2x USB-A ports plus a fixed Micro-USB cable, 2.4A Auto-ID charging, metallic gold accent. Adapter with charging ca",
      variantOptions: [],
    },
    {
      id: 25,
      name: "Interlink charger — charger 25w",
      slug: "interlink-charger-charger-25w-25",
      category: "Charger",
      brand: "Interlink",
      price: 1200,
      salePrice: null,
      stock: 10,
      sku: "HAB-0025",
      description:
        'Interlink Nano pocket-sized 25W PD GaN adapter, Type-C port, compact "small size, massive power" design. Adapter only (no cable included).',
      shortDescription: "charger 25w",
      image: "/assets/charger__interlink-charger-25w-13_71ec2ad2.png",
      images: ["/assets/charger__interlink-charger-25w-13_71ec2ad2.png"],
      featured: !1,
      newArrival: !0,
      bestseller: !1,
      rating: null,
      reviews: [],
      variants: [],
      specifications: {
        Brand: "Interlink",
        Category: "Charger",
        SKU: "HAB-0025",
        Availability: "10 in stock",
      },
      seoTitle: "Interlink charger — charger 25w | Habibi",
      seoDescription:
        'Interlink Nano pocket-sized 25W PD GaN adapter, Type-C port, compact "small size, massive power" design. Adapter only (no cable included).',
      variantOptions: [],
    },
    {
      id: 26,
      name: "Interlink charger — charger 3.1A",
      slug: "interlink-charger-charger-3-1a-26",
      category: "Charger",
      brand: "Interlink",
      price: 1300,
      salePrice: null,
      stock: 10,
      sku: "HAB-0026",
      description:
        "Interlink Prime Express QC 3.0 wall charger, supports multiple fast-charging protocols, 1-year warranty. Adapter with charging cable (Type-C to Type-C cable included).",
      shortDescription: "charger 3.1A",
      image: "/assets/charger__interlink-charger-3.1a-33_a4479d0d.png",
      images: ["/assets/charger__interlink-charger-3.1a-33_a4479d0d.png"],
      featured: !1,
      newArrival: !1,
      bestseller: !1,
      rating: null,
      reviews: [],
      variants: [],
      specifications: {
        Brand: "Interlink",
        Category: "Charger",
        SKU: "HAB-0026",
        Availability: "10 in stock",
      },
      seoTitle: "Interlink charger — charger 3.1A | Habibi",
      seoDescription:
        "Interlink Prime Express QC 3.0 wall charger, supports multiple fast-charging protocols, 1-year warranty. Adapter with charging cable (Type-C to Type-C cabl",
      variantOptions: [],
    },
    {
      id: 27,
      name: "Interlink charger — charger 35w",
      slug: "interlink-charger-charger-35w-27",
      category: "Charger",
      brand: "Interlink",
      price: 1800,
      salePrice: null,
      stock: 10,
      sku: "HAB-0027",
      description:
        "Interlink Flow 35W wall adapter, USB-C + USB-A dual ports, PD & QC fast-charge support, premium build. Adapter only (no cable included).",
      shortDescription: "charger 35w",
      image: "/assets/charger__interlink-charger-35w-1_79e6c9fb.png",
      images: ["/assets/charger__interlink-charger-35w-1_79e6c9fb.png"],
      featured: !1,
      newArrival: !1,
      bestseller: !1,
      rating: null,
      reviews: [],
      variants: [],
      specifications: {
        Brand: "Interlink",
        Category: "Charger",
        SKU: "HAB-0027",
        Availability: "10 in stock",
      },
      seoTitle: "Interlink charger — charger 35w | Habibi",
      seoDescription:
        "Interlink Flow 35W wall adapter, USB-C + USB-A dual ports, PD & QC fast-charge support, premium build. Adapter only (no cable included).",
      variantOptions: [],
    },
    {
      id: 28,
      name: "Interlink charger — charger 35w",
      slug: "interlink-charger-charger-35w-28",
      category: "Charger",
      brand: "Interlink",
      price: 1800,
      salePrice: null,
      stock: 10,
      sku: "HAB-0028",
      description:
        "Interlink Edge 35W SuperVOOC wall adapter, USB-A port, advanced heat dissipation, premium compact design. Adapter only (no cable included).",
      shortDescription: "charger 35w",
      image: "/assets/charger__interlink-charger-35w-7_12690083.png",
      images: ["/assets/charger__interlink-charger-35w-7_12690083.png"],
      featured: !1,
      newArrival: !1,
      bestseller: !0,
      rating: null,
      reviews: [],
      variants: [],
      specifications: {
        Brand: "Interlink",
        Category: "Charger",
        SKU: "HAB-0028",
        Availability: "10 in stock",
      },
      seoTitle: "Interlink charger — charger 35w | Habibi",
      seoDescription:
        "Interlink Edge 35W SuperVOOC wall adapter, USB-A port, advanced heat dissipation, premium compact design. Adapter only (no cable included).",
      variantOptions: [],
    },
    {
      id: 29,
      name: "Interlink charger — chargercable 3.5A",
      slug: "interlink-charger-chargercable-3-5a-29",
      category: "Charger",
      brand: "Interlink",
      price: 550,
      salePrice: null,
      stock: 10,
      sku: "HAB-0029",
      description:
        "Interlink Stark Super Fast USB-C charging cable, 66W Super VOOC certified, 3.5A output, braided durable design. Note: this is a standalone charging cable, not a wall adapter.",
      shortDescription: "chargercable 3.5A",
      image: "/assets/charger__interlink-chargercable-3.5a-9_2c004ad1.png",
      images: ["/assets/charger__interlink-chargercable-3.5a-9_2c004ad1.png"],
      featured: !1,
      newArrival: !1,
      bestseller: !1,
      rating: null,
      reviews: [],
      variants: [],
      specifications: {
        Brand: "Interlink",
        Category: "Charger",
        SKU: "HAB-0029",
        Availability: "10 in stock",
      },
      seoTitle: "Interlink charger — chargercable 3.5A | Habibi",
      seoDescription:
        "Interlink Stark Super Fast USB-C charging cable, 66W Super VOOC certified, 3.5A output, braided durable design. Note: this is a standalone charging cable, ",
      variantOptions: [],
    },
    {
      id: 30,
      name: "Medianet charger — charger 15w",
      slug: "medianet-charger-charger-15w-30",
      category: "Charger",
      brand: "Medianet",
      price: 900,
      salePrice: null,
      stock: 10,
      sku: "HAB-0030",
      description:
        "Medianet MC895 wall charger, 15W dual-port output, transparent-tech design, advanced safety protocols. Adapter with charging cable (braided USB-A to Type-C cable included).",
      shortDescription: "charger 15w",
      image: "/assets/charger__medianet-charger-15w-21_40d8087d.png",
      images: ["/assets/charger__medianet-charger-15w-21_40d8087d.png"],
      featured: !1,
      newArrival: !0,
      bestseller: !1,
      rating: null,
      reviews: [],
      variants: [],
      specifications: {
        Brand: "Medianet",
        Category: "Charger",
        SKU: "HAB-0030",
        Availability: "10 in stock",
      },
      seoTitle: "Medianet charger — charger 15w | Habibi",
      seoDescription:
        "Medianet MC895 wall charger, 15W dual-port output, transparent-tech design, advanced safety protocols. Adapter with charging cable (braided USB-A to Type-C",
      variantOptions: [],
    },
    {
      id: 31,
      name: "Medianet charger — charger 18w",
      slug: "medianet-charger-charger-18w-31",
      category: "Charger",
      brand: "Medianet",
      price: 1e3,
      salePrice: null,
      stock: 10,
      sku: "HAB-0031",
      description:
        "Medianet MDC917 18W DC charger with battery clamp cables, dual USB output for charging phones/tablets directly from a car battery. Adapter with charging cable (dual Type-C cable ends included). Note: this is a battery-clamp DC charger, not a standard wall plug.",
      shortDescription: "charger 18w",
      image: "/assets/charger__medianet-charger-18w-14_f02a7b7b.png",
      images: ["/assets/charger__medianet-charger-18w-14_f02a7b7b.png"],
      featured: !1,
      newArrival: !1,
      bestseller: !1,
      rating: null,
      reviews: [],
      variants: [],
      specifications: {
        Brand: "Medianet",
        Category: "Charger",
        SKU: "HAB-0031",
        Availability: "10 in stock",
      },
      seoTitle: "Medianet charger — charger 18w | Habibi",
      seoDescription:
        "Medianet MDC917 18W DC charger with battery clamp cables, dual USB output for charging phones/tablets directly from a car battery. Adapter with charging ca",
      variantOptions: [],
    },
    {
      id: 32,
      name: "Medianet charger — charger 30w",
      slug: "medianet-charger-charger-30w-32",
      category: "Charger",
      brand: "Medianet",
      price: 1200,
      salePrice: null,
      stock: 10,
      sku: "HAB-0032",
      description:
        'Medianet MC853 30W wall adapter, PD + USB dual-port charging for phone and laptop, 5-layer multi-port protection, travel-ready "all options" plug. Adapter only (no cable included).',
      shortDescription: "charger 30w",
      image: "/assets/charger__medianet-charger-30w-31_e4c8b3f6.png",
      images: ["/assets/charger__medianet-charger-30w-31_e4c8b3f6.png"],
      featured: !1,
      newArrival: !1,
      bestseller: !0,
      rating: null,
      reviews: [],
      variants: [],
      specifications: {
        Brand: "Medianet",
        Category: "Charger",
        SKU: "HAB-0032",
        Availability: "10 in stock",
      },
      seoTitle: "Medianet charger — charger 30w | Habibi",
      seoDescription:
        'Medianet MC853 30W wall adapter, PD + USB dual-port charging for phone and laptop, 5-layer multi-port protection, travel-ready "all options" plug. Adapter ',
      variantOptions: [],
    },
    {
      id: 33,
      name: "Medianet charger — charger 35w",
      slug: "medianet-charger-charger-35w-33",
      category: "Charger",
      brand: "Medianet",
      price: 1200,
      salePrice: null,
      stock: 10,
      sku: "HAB-0033",
      description:
        "Medianet MC841 PD Type-C wall charger with LED charge-status ring, super-performance smart chip, auto-detects device for safe charging. Adapter with charging cable (built-in cable). Note: packaging lists this model as 18W, not 35W.",
      shortDescription: "charger 35w",
      image: "/assets/charger__medianet-charger-35w-3_89c76a9f.png",
      images: ["/assets/charger__medianet-charger-35w-3_89c76a9f.png"],
      featured: !1,
      newArrival: !1,
      bestseller: !1,
      rating: null,
      reviews: [],
      variants: [],
      specifications: {
        Brand: "Medianet",
        Category: "Charger",
        SKU: "HAB-0033",
        Availability: "10 in stock",
      },
      seoTitle: "Medianet charger — charger 35w | Habibi",
      seoDescription:
        "Medianet MC841 PD Type-C wall charger with LED charge-status ring, super-performance smart chip, auto-detects device for safe charging. Adapter with chargi",
      variantOptions: [],
    },
    {
      id: 34,
      name: "Powerlink charger — carcharger 2.4A",
      slug: "powerlink-charger-carcharger-2-4a-34",
      category: "Charger",
      brand: "Powerlink",
      price: 600,
      salePrice: null,
      stock: 10,
      sku: "HAB-0034",
      description:
        "Powerlink Deluxe car charger, single USB-A port, 2.4A fast output, reliable safe design. Adapter with charging cable (Micro-USB cable included).",
      shortDescription: "carcharger 2.4A",
      image: "/assets/charger__powerlink-carcharger-2.4a-29_1d7e84a1.png",
      images: ["/assets/charger__powerlink-carcharger-2.4a-29_1d7e84a1.png"],
      featured: !1,
      newArrival: !1,
      bestseller: !1,
      rating: null,
      reviews: [],
      variants: [],
      specifications: {
        Brand: "Powerlink",
        Category: "Charger",
        SKU: "HAB-0034",
        Availability: "10 in stock",
      },
      seoTitle: "Powerlink charger — carcharger 2.4A | Habibi",
      seoDescription:
        "Powerlink Deluxe car charger, single USB-A port, 2.4A fast output, reliable safe design. Adapter with charging cable (Micro-USB cable included).",
      variantOptions: [],
    },
    {
      id: 35,
      name: "Redington charger — charger 25w",
      slug: "redington-charger-charger-25w-35",
      category: "Charger",
      brand: "Redington",
      price: 1e3,
      salePrice: null,
      stock: 10,
      sku: "HAB-0035",
      description:
        "Redington 25W USB-C Power Adapter, certified original with 12-month warranty. Adapter only (no cable included).",
      shortDescription: "charger 25w",
      image: "/assets/charger__redington-charger-25w-37_414c03d9.png",
      images: ["/assets/charger__redington-charger-25w-37_414c03d9.png"],
      featured: !1,
      newArrival: !0,
      bestseller: !1,
      rating: null,
      reviews: [],
      variants: [],
      specifications: {
        Brand: "Redington",
        Category: "Charger",
        SKU: "HAB-0035",
        Availability: "10 in stock",
      },
      seoTitle: "Redington charger — charger 25w | Habibi",
      seoDescription:
        "Redington 25W USB-C Power Adapter, certified original with 12-month warranty. Adapter only (no cable included).",
      variantOptions: [],
    },
    {
      id: 36,
      name: "Sigma charger — charger 2.1A",
      slug: "sigma-charger-charger-2-1a-36",
      category: "Charger",
      brand: "Sigma",
      price: 900,
      salePrice: null,
      stock: 10,
      sku: "HAB-0036",
      description:
        "Sigma S10 Charger, single USB-A wall adapter, 2.1A fast output, compatible with Apple/Samsung/Huawei/LG/Nokia/Motorola/Mi devices. Adapter with charging cable (1.5m USB to Micro-USB cable included).",
      shortDescription: "charger 2.1A",
      image: "/assets/charger__sigma-charger-2.1a-12_a838b1d0.png",
      images: ["/assets/charger__sigma-charger-2.1a-12_a838b1d0.png"],
      featured: !1,
      newArrival: !1,
      bestseller: !0,
      rating: null,
      reviews: [],
      variants: [],
      specifications: {
        Brand: "Sigma",
        Category: "Charger",
        SKU: "HAB-0036",
        Availability: "10 in stock",
      },
      seoTitle: "Sigma charger — charger 2.1A | Habibi",
      seoDescription:
        "Sigma S10 Charger, single USB-A wall adapter, 2.1A fast output, compatible with Apple/Samsung/Huawei/LG/Nokia/Motorola/Mi devices. Adapter with charging ca",
      variantOptions: [],
    },
    {
      id: 37,
      name: "Sikenai charger — charger 120w",
      slug: "sikenai-charger-charger-120w-37",
      category: "Charger",
      brand: "Sikenai",
      price: 1800,
      salePrice: null,
      stock: 10,
      sku: "HAB-0037",
      description:
        "Sikenai Q8T 120W GaN wall charger, full-protocol flash-charge support, single USB-A port. Adapter with charging cable (USB-A to Type-C cable included).",
      shortDescription: "charger 120w",
      image: "/assets/charger__sikenai-charger-120w-27_4da2f745.png",
      images: ["/assets/charger__sikenai-charger-120w-27_4da2f745.png"],
      featured: !1,
      newArrival: !1,
      bestseller: !1,
      rating: null,
      reviews: [],
      variants: [],
      specifications: {
        Brand: "Sikenai",
        Category: "Charger",
        SKU: "HAB-0037",
        Availability: "10 in stock",
      },
      seoTitle: "Sikenai charger — charger 120w | Habibi",
      seoDescription:
        "Sikenai Q8T 120W GaN wall charger, full-protocol flash-charge support, single USB-A port. Adapter with charging cable (USB-A to Type-C cable included).",
      variantOptions: [],
    },
    {
      id: 38,
      name: "Sikenai charger — charger 120w",
      slug: "sikenai-charger-charger-120w-38",
      category: "Charger",
      brand: "Sikenai",
      price: 1800,
      salePrice: null,
      stock: 10,
      sku: "HAB-0038",
      description:
        "Sikenai Q8T 120W GaN wall charger, multi-protocol support, 1-year warranty. Adapter with charging cable (USB-A to Type-C cable included).",
      shortDescription: "charger 120w",
      image: "/assets/charger__sikenai-charger-120w-5_a6667a9b.png",
      images: ["/assets/charger__sikenai-charger-120w-5_a6667a9b.png"],
      featured: !1,
      newArrival: !1,
      bestseller: !1,
      rating: null,
      reviews: [],
      variants: [],
      specifications: {
        Brand: "Sikenai",
        Category: "Charger",
        SKU: "HAB-0038",
        Availability: "10 in stock",
      },
      seoTitle: "Sikenai charger — charger 120w | Habibi",
      seoDescription:
        "Sikenai Q8T 120W GaN wall charger, multi-protocol support, 1-year warranty. Adapter with charging cable (USB-A to Type-C cable included).",
      variantOptions: [],
    },
    {
      id: 39,
      name: "Sikenai charger — charger 2.1A",
      slug: "sikenai-charger-charger-2-1a-39",
      category: "Charger",
      brand: "Sikenai",
      price: 1600,
      salePrice: null,
      stock: 10,
      sku: "HAB-0039",
      description:
        "Sikenai KX-5-EU Smart Charger, single USB-A port, 2.1A max output, intelligent chip for safe fast charging. Adapter only (no cable included).",
      shortDescription: "charger 2.1A",
      image: "/assets/charger__sikenai-charger-2.1a-19_6d216c42.png",
      images: ["/assets/charger__sikenai-charger-2.1a-19_6d216c42.png"],
      featured: !1,
      newArrival: !1,
      bestseller: !1,
      rating: null,
      reviews: [],
      variants: [],
      specifications: {
        Brand: "Sikenai",
        Category: "Charger",
        SKU: "HAB-0039",
        Availability: "10 in stock",
      },
      seoTitle: "Sikenai charger — charger 2.1A | Habibi",
      seoDescription:
        "Sikenai KX-5-EU Smart Charger, single USB-A port, 2.1A max output, intelligent chip for safe fast charging. Adapter only (no cable included).",
      variantOptions: [],
    },
    {
      id: 40,
      name: "M30 headphones — headphones v5.2",
      slug: "m30-headphones-headphones-v5-2-40",
      category: "Headphones",
      brand: "M30",
      price: 2800,
      salePrice: null,
      stock: 10,
      sku: "HAB-0040",
      description:
        "M30 true wireless earbuds (TWS), Bluetooth v5.2, ENC environmental noise cancellation, LED battery-percentage charging case display, switchable low-latency gaming mode.",
      shortDescription: "headphones v5.2",
      image: "/assets/headphones__m30-headphones-v5.2-10_72084d7e.png",
      images: ["/assets/headphones__m30-headphones-v5.2-10_72084d7e.png"],
      featured: !1,
      newArrival: !0,
      bestseller: !0,
      rating: null,
      reviews: [],
      variants: [],
      specifications: {
        Brand: "M30",
        Category: "Headphones",
        SKU: "HAB-0040",
        Availability: "10 in stock",
      },
      seoTitle: "M30 headphones — headphones v5.2 | Habibi",
      seoDescription:
        "M30 true wireless earbuds (TWS), Bluetooth v5.2, ENC environmental noise cancellation, LED battery-percentage charging case display, switchable low-latency",
      variantOptions: [],
    },
    {
      id: 41,
      name: "P47 headphones — headphones 6hr",
      slug: "p47-headphones-headphones-6hr-41",
      category: "Headphones",
      brand: "P47",
      price: 2e3,
      salePrice: null,
      stock: 10,
      sku: "HAB-0041",
      description:
        "P47 wireless over-ear headphones, Bluetooth 5.0+EDR, built-in playback/call controls on the ear cup, foldable design, up to 6 hours playback.",
      shortDescription: "headphones 6hr",
      image: "/assets/headphones__p47-headphones-6hr-2_1b163fd8.png",
      images: ["/assets/headphones__p47-headphones-6hr-2_1b163fd8.png"],
      featured: !1,
      newArrival: !1,
      bestseller: !1,
      rating: null,
      reviews: [],
      variants: [],
      specifications: {
        Brand: "P47",
        Category: "Headphones",
        SKU: "HAB-0041",
        Availability: "10 in stock",
      },
      seoTitle: "P47 headphones — headphones 6hr | Habibi",
      seoDescription:
        "P47 wireless over-ear headphones, Bluetooth 5.0+EDR, built-in playback/call controls on the ear cup, foldable design, up to 6 hours playback.",
      variantOptions: [],
    },
    {
      id: 42,
      name: "Fonion headphones — headphones 3.5mm",
      slug: "fonion-headphones-headphones-3-5mm-42",
      category: "Headphones",
      brand: "Fonion",
      price: 1e3,
      salePrice: null,
      stock: 10,
      sku: "HAB-0042",
      description:
        "Fonion FH-724 wired earphones with in-line mic and remote, interchangeable connector tips (3.5mm, Type-C, Lightning), 1.2m cord.",
      shortDescription: "headphones 3.5mm",
      image: "/assets/headphones__fonion-headphones-3.5mm-5_316b2a8e.png",
      images: ["/assets/headphones__fonion-headphones-3.5mm-5_316b2a8e.png"],
      featured: !1,
      newArrival: !1,
      bestseller: !1,
      rating: null,
      reviews: [],
      variants: [],
      specifications: {
        Brand: "Fonion",
        Category: "Headphones",
        SKU: "HAB-0042",
        Availability: "10 in stock",
      },
      seoTitle: "Fonion headphones — headphones 3.5mm | Habibi",
      seoDescription:
        "Fonion FH-724 wired earphones with in-line mic and remote, interchangeable connector tips (3.5mm, Type-C, Lightning), 1.2m cord.",
      variantOptions: [],
    },
    {
      id: 43,
      name: "Force headphones — headphones 519mah",
      slug: "force-headphones-headphones-519mah-43",
      category: "Headphones",
      brand: "Force",
      price: 3300,
      salePrice: null,
      stock: 10,
      sku: "HAB-0043",
      description:
        "Force F.BT 808 true wireless earbuds, Bluetooth 5.4, ANC analog noise reduction, wireless-charging support, 519mAh charging case, pop-up pairing, includes silicone case and neck strap.",
      shortDescription: "headphones 519mah",
      image: "/assets/headphones__force-headphones-519mah-6_eee2df01.png",
      images: ["/assets/headphones__force-headphones-519mah-6_eee2df01.png"],
      featured: !1,
      newArrival: !1,
      bestseller: !1,
      rating: null,
      reviews: [],
      variants: [],
      specifications: {
        Brand: "Force",
        Category: "Headphones",
        SKU: "HAB-0043",
        Availability: "10 in stock",
      },
      seoTitle: "Force headphones — headphones 519mah | Habibi",
      seoDescription:
        "Force F.BT 808 true wireless earbuds, Bluetooth 5.4, ANC analog noise reduction, wireless-charging support, 519mAh charging case, pop-up pairing, includes ",
      variantOptions: [],
    },
    {
      id: 44,
      name: "Interlink headphones — headphones 3hr",
      slug: "interlink-headphones-headphones-3hr-44",
      category: "Headphones",
      brand: "Interlink",
      price: 550,
      salePrice: null,
      stock: 10,
      sku: "HAB-0044",
      description:
        "Interlink Sports Bluetooth neckband earphones, magnetic earbuds, supports SD card, sweat and splash resistant, up to 20 hours music playback.",
      shortDescription: "headphones 3hr",
      image: "/assets/headphones__interlink-headphones-3hr-4_55aa1f3d.png",
      images: ["/assets/headphones__interlink-headphones-3hr-4_55aa1f3d.png"],
      featured: !1,
      newArrival: !1,
      bestseller: !0,
      rating: null,
      reviews: [],
      variants: [],
      specifications: {
        Brand: "Interlink",
        Category: "Headphones",
        SKU: "HAB-0044",
        Availability: "10 in stock",
      },
      seoTitle: "Interlink headphones — headphones 3hr | Habibi",
      seoDescription:
        "Interlink Sports Bluetooth neckband earphones, magnetic earbuds, supports SD card, sweat and splash resistant, up to 20 hours music playback.",
      variantOptions: [],
    },
    {
      id: 45,
      name: "Interlink headphones — headphones.3.1mm",
      slug: "interlink-headphones-headphones-3-1mm-45",
      category: "Headphones",
      brand: "Interlink",
      price: 1700,
      salePrice: null,
      stock: 10,
      sku: "HAB-0045",
      description:
        "Interlink Vital wired in-ear earphones, 3.5mm jack, in-line mic and remote, textured earbuds for a secure fit.",
      shortDescription: "headphones.3.1mm",
      image: "/assets/headphones__interlink-headphones.3.1mm-3_a1dab471.png",
      images: ["/assets/headphones__interlink-headphones.3.1mm-3_a1dab471.png"],
      featured: !1,
      newArrival: !0,
      bestseller: !1,
      rating: null,
      reviews: [],
      variants: [],
      specifications: {
        Brand: "Interlink",
        Category: "Headphones",
        SKU: "HAB-0045",
        Availability: "10 in stock",
      },
      seoTitle: "Interlink headphones — headphones.3.1mm | Habibi",
      seoDescription:
        "Interlink Vital wired in-ear earphones, 3.5mm jack, in-line mic and remote, textured earbuds for a secure fit.",
      variantOptions: [],
    },
    {
      id: 46,
      name: "Islamic headphones — headphones 520mah",
      slug: "islamic-headphones-headphones-520mah-46",
      category: "Headphones",
      brand: "Islamic",
      price: 1300,
      salePrice: null,
      stock: 10,
      sku: "HAB-0046",
      description:
        'TWS earbuds charging case, white, active noise cancellation and green LED status indicator. Note: packaging explicitly states "Headphone is not with box, case only" — earbuds are not included with this listing.',
      shortDescription: "headphones 520mah",
      image: "/assets/headphones__islamic-headphones-520mah-1_109eedbd.jfif",
      images: ["/assets/headphones__islamic-headphones-520mah-1_109eedbd.jfif"],
      featured: !1,
      newArrival: !1,
      bestseller: !1,
      rating: null,
      reviews: [],
      variants: [],
      specifications: {
        Brand: "Islamic",
        Category: "Headphones",
        SKU: "HAB-0046",
        Availability: "10 in stock",
      },
      seoTitle: "Islamic headphones — headphones 520mah | Habibi",
      seoDescription:
        'TWS earbuds charging case, white, active noise cancellation and green LED status indicator. Note: packaging explicitly states "Headphone is not with box, c',
      variantOptions: [],
    },
    {
      id: 47,
      name: "Islamic headphones — headphones 520mah",
      slug: "islamic-headphones-headphones-520mah-47",
      category: "Headphones",
      brand: "Islamic",
      price: 1300,
      salePrice: null,
      stock: 10,
      sku: "HAB-0047",
      description:
        'TWS earbuds charging case, black, active noise cancellation claimed, up to 30hr battery life quoted on box. Note: packaging explicitly states "Headphones sold separately" — earbuds are not included with this listing.',
      shortDescription: "headphones 520mah",
      image: "/assets/headphones__islamic-headphones-520mah_4813d560.jfif",
      images: ["/assets/headphones__islamic-headphones-520mah_4813d560.jfif"],
      featured: !1,
      newArrival: !1,
      bestseller: !1,
      rating: null,
      reviews: [],
      variants: [],
      specifications: {
        Brand: "Islamic",
        Category: "Headphones",
        SKU: "HAB-0047",
        Availability: "10 in stock",
      },
      seoTitle: "Islamic headphones — headphones 520mah | Habibi",
      seoDescription:
        'TWS earbuds charging case, black, active noise cancellation claimed, up to 30hr battery life quoted on box. Note: packaging explicitly states "Headphones s',
      variantOptions: [],
    },
    {
      id: 48,
      name: "Medianet headphones — headphones 2hr",
      slug: "medianet-headphones-headphones-2hr-48",
      category: "Headphones",
      brand: "Medianet",
      price: 1200,
      salePrice: null,
      stock: 10,
      sku: "HAB-0048",
      description:
        "Medianet MN-203 Bluetooth neckband earphones, magnetic earbuds, up to 10 hours playback, Micro-USB charging, 10m wireless range, lightweight flexible design.",
      shortDescription: "headphones 2hr",
      image: "/assets/headphones__medianet-headphones-2hr-1_c929d672.png",
      images: ["/assets/headphones__medianet-headphones-2hr-1_c929d672.png"],
      featured: !1,
      newArrival: !1,
      bestseller: !0,
      rating: null,
      reviews: [],
      variants: [],
      specifications: {
        Brand: "Medianet",
        Category: "Headphones",
        SKU: "HAB-0048",
        Availability: "10 in stock",
      },
      seoTitle: "Medianet headphones — headphones 2hr | Habibi",
      seoDescription:
        "Medianet MN-203 Bluetooth neckband earphones, magnetic earbuds, up to 10 hours playback, Micro-USB charging, 10m wireless range, lightweight flexible desig",
      variantOptions: [],
    },
    {
      id: 49,
      name: "Oiarme headphones — headphones 520mah",
      slug: "oiarme-headphones-headphones-520mah-49",
      category: "Headphones",
      brand: "Oiarme",
      price: 3500,
      salePrice: null,
      stock: 10,
      sku: "HAB-0049",
      description:
        "Oiarme OT02 true wireless earbuds, Bluetooth 5.4, digital noise-cancelling technology, sensitive touch controls, HD-calling microphone, leather-textured charging case.",
      shortDescription: "headphones 520mah",
      image: "/assets/headphones__oiarme-headphones-520mah-11_3b21586b.png",
      images: ["/assets/headphones__oiarme-headphones-520mah-11_3b21586b.png"],
      featured: !1,
      newArrival: !1,
      bestseller: !1,
      rating: null,
      reviews: [],
      variants: [],
      specifications: {
        Brand: "Oiarme",
        Category: "Headphones",
        SKU: "HAB-0049",
        Availability: "10 in stock",
      },
      seoTitle: "Oiarme headphones — headphones 520mah | Habibi",
      seoDescription:
        "Oiarme OT02 true wireless earbuds, Bluetooth 5.4, digital noise-cancelling technology, sensitive touch controls, HD-calling microphone, leather-textured ch",
      variantOptions: [],
    },
    {
      id: 50,
      name: "Ronin headphones — headphones 3.5mm",
      slug: "ronin-headphones-headphones-3-5mm-50",
      category: "Headphones",
      brand: "Ronin",
      price: 700,
      salePrice: null,
      stock: 10,
      sku: "HAB-0050",
      description:
        "Ronin Stellar R-29 wired in-ear earphones, 3.5mm jack, in-line microphone for hands-free calling, stereo bass sound.",
      shortDescription: "headphones 3.5mm",
      image: "/assets/headphones__ronin-headphones-3.5mm-7_eeaae183.png",
      images: ["/assets/headphones__ronin-headphones-3.5mm-7_eeaae183.png"],
      featured: !1,
      newArrival: !0,
      bestseller: !1,
      rating: null,
      reviews: [],
      variants: [],
      specifications: {
        Brand: "Ronin",
        Category: "Headphones",
        SKU: "HAB-0050",
        Availability: "10 in stock",
      },
      seoTitle: "Ronin headphones — headphones 3.5mm | Habibi",
      seoDescription:
        "Ronin Stellar R-29 wired in-ear earphones, 3.5mm jack, in-line microphone for hands-free calling, stereo bass sound.",
      variantOptions: [],
    },
    {
      id: 51,
      name: "Ronin headphones — headphones otg",
      slug: "ronin-headphones-headphones-otg-51",
      category: "Headphones",
      brand: "Ronin",
      price: 550,
      salePrice: null,
      stock: 10,
      sku: "HAB-0051",
      description:
        "Note: this listing is not headphones — it's a Ronin OTG Type-C to USB 3.0 keychain adapter for on-the-go data/device connection.",
      shortDescription: "headphones otg",
      image: "/assets/headphones__ronin-headphones-otg-9_df8a010b.png",
      images: ["/assets/headphones__ronin-headphones-otg-9_df8a010b.png"],
      featured: !1,
      newArrival: !1,
      bestseller: !1,
      rating: null,
      reviews: [],
      variants: [],
      specifications: {
        Brand: "Ronin",
        Category: "Headphones",
        SKU: "HAB-0051",
        Availability: "10 in stock",
      },
      seoTitle: "Ronin headphones — headphones otg | Habibi",
      seoDescription:
        "Note: this listing is not headphones — it's a Ronin OTG Type-C to USB 3.0 keychain adapter for on-the-go data/device connection.",
      variantOptions: [],
    },
    {
      id: 52,
      name: "Sigma headphones — headphones 524mah",
      slug: "sigma-headphones-headphones-524mah-52",
      category: "Headphones",
      brand: "Sigma",
      price: 2500,
      salePrice: null,
      stock: 10,
      sku: "HAB-0052",
      description:
        "Sigma Air Pro 4 true wireless earbuds, auto-pairing, fast charge, Bluetooth connectivity, compact charging case.",
      shortDescription: "headphones 524mah",
      image: "/assets/headphones__sigma-headphones-524mah-12_5d58034a.png",
      images: ["/assets/headphones__sigma-headphones-524mah-12_5d58034a.png"],
      featured: !1,
      newArrival: !1,
      bestseller: !0,
      rating: null,
      reviews: [],
      variants: [],
      specifications: {
        Brand: "Sigma",
        Category: "Headphones",
        SKU: "HAB-0052",
        Availability: "10 in stock",
      },
      seoTitle: "Sigma headphones — headphones 524mah | Habibi",
      seoDescription:
        "Sigma Air Pro 4 true wireless earbuds, auto-pairing, fast charge, Bluetooth connectivity, compact charging case.",
      variantOptions: [],
    },
    {
      id: 53,
      name: "Vsmb headphones — headphones magnetic bracket",
      slug: "vsmb-headphones-headphones-magnetic-bracket-53",
      category: "Headphones",
      brand: "Vsmb",
      price: 1300,
      salePrice: null,
      stock: 10,
      sku: "HAB-0053",
      description:
        "Note: this listing is not headphones — it's a Vsmb K007 vacuum-suction magnetic phone mount/bracket (aluminium alloy, multi-angle adjustment) for car or desk use.",
      shortDescription: "headphones magnetic bracket",
      image:
        "/assets/headphones__vsmb-headphones-magnetic-bracket-8_a8a9d341.png",
      images: [
        "/assets/headphones__vsmb-headphones-magnetic-bracket-8_a8a9d341.png",
      ],
      featured: !1,
      newArrival: !1,
      bestseller: !1,
      rating: null,
      reviews: [],
      variants: [],
      specifications: {
        Brand: "Vsmb",
        Category: "Headphones",
        SKU: "HAB-0053",
        Availability: "10 in stock",
      },
      seoTitle: "Vsmb headphones — headphones magnetic bracket | Habibi",
      seoDescription:
        "Note: this listing is not headphones — it's a Vsmb K007 vacuum-suction magnetic phone mount/bracket (aluminium alloy, multi-angle adjustment) for car or de",
      variantOptions: [],
    },
    {
      id: 54,
      name: "Edotline powerbank — e61 powerbank 10000",
      slug: "edotline-powerbank-e61-powerbank-10000-54",
      category: "Powerbank",
      brand: "Edotline",
      price: 3300,
      salePrice: null,
      stock: 10,
      sku: "HAB-0054",
      description:
        "Edotline E.61 power bank, 10,000mAh lithium-polymer battery core, 22.5W QC fast charge (64% in 30 minutes), digital percentage display, full protection suite (over-current, short-circuit, over-voltage).",
      shortDescription: "e61 powerbank 10000",
      image: "/assets/powerbank__edotline-e61-powerbank-10000-2_db8ce787.png",
      images: [
        "/assets/powerbank__edotline-e61-powerbank-10000-2_db8ce787.png",
      ],
      featured: !1,
      newArrival: !1,
      bestseller: !1,
      rating: null,
      reviews: [],
      variants: [],
      specifications: {
        Brand: "Edotline",
        Category: "Powerbank",
        SKU: "HAB-0054",
        Availability: "10 in stock",
      },
      seoTitle: "Edotline powerbank — e61 powerbank 10000 | Habibi",
      seoDescription:
        "Edotline E.61 power bank, 10,000mAh lithium-polymer battery core, 22.5W QC fast charge (64% in 30 minutes), digital percentage display, full protection sui",
      variantOptions: [],
    },
    {
      id: 55,
      name: "Igear powerbank — A 108 powerbank 10000",
      slug: "igear-powerbank-a-108-powerbank-10000-55",
      category: "Powerbank",
      brand: "Igear",
      price: 2800,
      salePrice: null,
      stock: 10,
      sku: "HAB-0055",
      description:
        "iGear A-108 power bank, 10,000mAh capacity, gold finish, 22.5W Super Fast PD charging, 2 USB-A + PD ports (charge 3 devices at once), digital display, multi-protection.",
      shortDescription: "A 108 powerbank 10000",
      image: "/assets/powerbank__igear-a-108-powerbank-10000-4_5a9108c2.png",
      images: ["/assets/powerbank__igear-a-108-powerbank-10000-4_5a9108c2.png"],
      featured: !1,
      newArrival: !0,
      bestseller: !1,
      rating: null,
      reviews: [],
      variants: [],
      specifications: {
        Brand: "Igear",
        Category: "Powerbank",
        SKU: "HAB-0055",
        Availability: "10 in stock",
      },
      seoTitle: "Igear powerbank — A 108 powerbank 10000 | Habibi",
      seoDescription:
        "iGear A-108 power bank, 10,000mAh capacity, gold finish, 22.5W Super Fast PD charging, 2 USB-A + PD ports (charge 3 devices at once), digital display, mult",
      variantOptions: [],
    },
    {
      id: 56,
      name: "Interlink powerbank — eco powerbank 10000",
      slug: "interlink-powerbank-eco-powerbank-10000-56",
      category: "Powerbank",
      brand: "Interlink",
      price: 1800,
      salePrice: null,
      stock: 10,
      sku: "HAB-0056",
      description:
        "10,000mAh power bank, dual USB-A + USB-C ports, digital percentage display, fast charge, textured black finish, multi-layer protection. Note: packaging shown is branded Medianet MPB307, not Interlink — please double check this matches the intended product/photo.",
      shortDescription: "eco powerbank 10000",
      image: "/assets/powerbank__interlink-eco-powerbank-10000-5_f2bdf741.png",
      images: [
        "/assets/powerbank__interlink-eco-powerbank-10000-5_f2bdf741.png",
      ],
      featured: !1,
      newArrival: !1,
      bestseller: !0,
      rating: null,
      reviews: [],
      variants: [],
      specifications: {
        Brand: "Interlink",
        Category: "Powerbank",
        SKU: "HAB-0056",
        Availability: "10 in stock",
      },
      seoTitle: "Interlink powerbank — eco powerbank 10000 | Habibi",
      seoDescription:
        "10,000mAh power bank, dual USB-A + USB-C ports, digital percentage display, fast charge, textured black finish, multi-layer protection. Note: packaging sho",
      variantOptions: [],
    },
    {
      id: 57,
      name: "Interlink powerbank — reco plus powerbank 10000",
      slug: "interlink-powerbank-reco-plus-powerbank-10000-57",
      category: "Powerbank",
      brand: "Interlink",
      price: 2800,
      salePrice: null,
      stock: 10,
      sku: "HAB-0057",
      description:
        "Interlink Reco Plus power bank, 10,000mAh capacity, 2.4A ultra-fast output, 3 built-in charging cables (Type-C, Micro-USB, Lightning), digital power display.",
      shortDescription: "reco plus powerbank 10000",
      image:
        "/assets/powerbank__interlink-reco-plus-powerbank-10000-3_66cbe7e3.png",
      images: [
        "/assets/powerbank__interlink-reco-plus-powerbank-10000-3_66cbe7e3.png",
      ],
      featured: !1,
      newArrival: !1,
      bestseller: !1,
      rating: null,
      reviews: [],
      variants: [],
      specifications: {
        Brand: "Interlink",
        Category: "Powerbank",
        SKU: "HAB-0057",
        Availability: "10 in stock",
      },
      seoTitle: "Interlink powerbank — reco plus powerbank 10000 | Habibi",
      seoDescription:
        "Interlink Reco Plus power bank, 10,000mAh capacity, 2.4A ultra-fast output, 3 built-in charging cables (Type-C, Micro-USB, Lightning), digital power displa",
      variantOptions: [],
    },
    {
      id: 58,
      name: "Medianet powerbank — mpb370 powerbank 10000",
      slug: "medianet-powerbank-mpb370-powerbank-10000-58",
      category: "Powerbank",
      brand: "Medianet",
      price: 2e3,
      salePrice: null,
      stock: 10,
      sku: "HAB-0058",
      description:
        "Medianet MPB307 power bank, 10,000mAh capacity, white finish, dual USB-A + USB-C ports, intelligent power delivery, universal device compatibility. Note: packaging lists model MPB307, filename says mpb370.",
      shortDescription: "mpb370 powerbank 10000",
      image:
        "/assets/powerbank__medianet-mpb370-powerbank-10000-6_b8413713.png",
      images: [
        "/assets/powerbank__medianet-mpb370-powerbank-10000-6_b8413713.png",
      ],
      featured: !1,
      newArrival: !1,
      bestseller: !1,
      rating: null,
      reviews: [],
      variants: [],
      specifications: {
        Brand: "Medianet",
        Category: "Powerbank",
        SKU: "HAB-0058",
        Availability: "10 in stock",
      },
      seoTitle: "Medianet powerbank — mpb370 powerbank 10000 | Habibi",
      seoDescription:
        "Medianet MPB307 power bank, 10,000mAh capacity, white finish, dual USB-A + USB-C ports, intelligent power delivery, universal device compatibility. Note: p",
      variantOptions: [],
    },
    {
      id: 59,
      name: "Sigma powerbank — babar2 powerbank 20000",
      slug: "sigma-powerbank-babar2-powerbank-20000-59",
      category: "Powerbank",
      brand: "Sigma",
      price: 4500,
      salePrice: null,
      stock: 10,
      sku: "HAB-0059",
      description:
        "Sigma Babar-2 (model SO-65) power bank, 20,000mAh capacity, Type-C and Micro-USB input, USB-A output up to 3A/9V-2A, comes with Type-C and Micro-USB charging cables.",
      shortDescription: "babar2 powerbank 20000",
      image: "/assets/powerbank__sigma-babar2-powerbank-20000-1_1e9043f5.png",
      images: [
        "/assets/powerbank__sigma-babar2-powerbank-20000-1_1e9043f5.png",
      ],
      featured: !1,
      newArrival: !1,
      bestseller: !1,
      rating: null,
      reviews: [],
      variants: [],
      specifications: {
        Brand: "Sigma",
        Category: "Powerbank",
        SKU: "HAB-0059",
        Availability: "10 in stock",
      },
      seoTitle: "Sigma powerbank — babar2 powerbank 20000 | Habibi",
      seoDescription:
        "Sigma Babar-2 (model SO-65) power bank, 20,000mAh capacity, Type-C and Micro-USB input, USB-A output up to 3A/9V-2A, comes with Type-C and Micro-USB chargi",
      variantOptions: [],
    },
  ],
  Zt = (n) => `PKR ${n.toLocaleString()}`,
  QO = ["All products", "Charger", "Headphones", "Powerbank"];
function io() {
  E.useEffect(() => {
    const G = document.getElementById("habibi-product-schema");
    G && G.remove();
    const se = document.createElement("script");
    return (
      (se.id = "habibi-product-schema"),
      (se.type = "application/ld+json"),
      (se.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "Habibi everyday tech essentials",
        itemListElement: Na.slice(0, 20).map((we, qe) => ({
          "@type": "ListItem",
          position: qe + 1,
          url: `${window.location.origin}/product/${we.slug}`,
          item: {
            "@type": "Product",
            name: we.name,
            image: we.image,
            description: we.seoDescription,
            sku: we.sku,
            brand: { "@type": "Brand", name: we.brand },
            offers: {
              "@type": "Offer",
              priceCurrency: "PKR",
              price: we.salePrice ?? we.price,
              availability:
                we.stock > 0
                  ? "https://schema.org/InStock"
                  : "https://schema.org/OutOfStock",
            },
          },
        })),
      })),
      document.head.appendChild(se),
      () => se.remove()
    );
  }, []);
  const n =
      window.location.pathname === "/shop"
        ? "shop"
        : window.location.pathname === "/checkout"
          ? "checkout"
          : "home",
    [r, s] = E.useState(n),
    [l, c] = E.useState(""),
    [f, d] = E.useState("All products"),
    [h, p] = E.useState("Featured"),
    [m, x] = E.useState("Any price"),
    [v, w] = E.useState("All stock"),
    [_, H] = E.useState(!1),
    [O, B] = E.useState(!1),
    [q, F] = E.useState([]),
    [W, te] = E.useState(!1),
    [K, X] = E.useState(() => {
      const G = window.location.pathname.startsWith("/product/")
        ? window.location.pathname.split("/").pop()
        : "";
      return Na.find((se) => se.slug === G) ?? null;
    }),
    [j, P] = E.useState([]),
    [J, ee] = E.useState(""),
    [ae, ne] = E.useState(null),
    [ue, le] = E.useState(!1),
    [de, C] = E.useState(null),
    [U, R] = E.useState(""),
    [ie, he] = E.useState(""),
    [S, Q] = E.useState(null),
    N = If.orders.create.useMutation(),
    Y = E.useMemo(() => {
      let G = Na.filter(
        (se) =>
          f === "All products" || se.category.toLowerCase() === f.toLowerCase(),
      );
      return (
        l.trim() &&
          (G = G.filter((se) =>
            `${se.name} ${se.brand} ${se.category}`
              .toLowerCase()
              .includes(l.toLowerCase()),
          )),
        h === "Price: Low to High" &&
          (G = [...G].sort((se, we) => se.price - we.price)),
        h === "Price: High to Low" &&
          (G = [...G].sort((se, we) => we.price - se.price)),
        h === "Newest" &&
          (G = [...G].sort(
            (se, we) => Number(we.newArrival) - Number(se.newArrival),
          )),
        m === "Under PKR 1,000" && (G = G.filter((se) => se.price < 1e3)),
        m === "PKR 1,000–2,000" &&
          (G = G.filter((se) => se.price >= 1e3 && se.price <= 2e3)),
        m === "Over PKR 2,000" && (G = G.filter((se) => se.price > 2e3)),
        v === "In stock" && (G = G.filter((se) => se.stock > 0)),
        v === "Low stock" &&
          (G = G.filter((se) => se.stock > 0 && se.stock <= 5)),
        _ && (G = G.filter((se) => se.salePrice !== null)),
        h === "Best Selling" &&
          (G = [...G].sort(
            (se, we) => Number(we.bestseller) - Number(se.bestseller),
          )),
        G
      );
    }, [f, l, h, m, v, _]),
    $ = Na.filter((G) => G.featured).slice(0, 8),
    fe = q.reduce((G, se) => G + se.quantity, 0),
    oe = q.reduce((G, se) => G + se.product.price * se.quantity, 0),
    be = q.reduce(
      (G, se) =>
        G +
        Math.max(
          0,
          se.product.price - (se.product.salePrice ?? se.product.price),
        ) *
          se.quantity,
      0,
    ),
    Oe = oe > 0 && oe <= 5e3 ? 200 : (oe > 0, 0),
    Ie = oe - be + Oe,
    ot = (G) => {
      (F((se) =>
        se.find((qe) => qe.product.id === G.id)
          ? se.map((qe) =>
              qe.product.id === G.id
                ? { ...qe, quantity: qe.quantity + 1 }
                : qe,
            )
          : [...se, { product: G, quantity: 1 }],
      ),
        ms.success("Added to your cart", { description: G.name }));
    },
    at = (G, se) =>
      F((we) =>
        we
          .map((qe) =>
            qe.product.id === G
              ? { ...qe, quantity: Math.max(0, qe.quantity + se) }
              : qe,
          )
          .filter((qe) => qe.quantity > 0),
      ),
    un = (G) =>
      P((se) => (se.includes(G) ? se.filter((we) => we !== G) : [...se, G])),
    Tt = ({ product: G }) =>
      y.jsxs("article", {
        "data-loc": "client/src/pages/Home.tsx:80",
        className: "product-card",
        onClick: () => X(G),
        children: [
          y.jsxs("div", {
            "data-loc": "client/src/pages/Home.tsx:81",
            className: "product-image-wrap",
            children: [
              y.jsx("img", {
                "data-loc": "client/src/pages/Home.tsx:82",
                src: encodeURI(G.image),
                alt: G.name,
                loading: "lazy",
              }),
              y.jsxs("div", {
                "data-loc": "client/src/pages/Home.tsx:83",
                className: "card-badges",
                children: [
                  G.newArrival &&
                    y.jsx("span", {
                      "data-loc": "client/src/pages/Home.tsx:83",
                      className: "badge badge-dark",
                      children: "New",
                    }),
                  G.bestseller &&
                    y.jsx("span", {
                      "data-loc": "client/src/pages/Home.tsx:83",
                      className: "badge badge-gold",
                      children: "Best seller",
                    }),
                ],
              }),
              y.jsx("button", {
                "data-loc": "client/src/pages/Home.tsx:84",
                className: `wish-btn ${j.includes(G.id) ? "active" : ""}`,
                "aria-label": "Add to wishlist",
                onClick: (se) => {
                  (se.stopPropagation(), un(G.id));
                },
                children: y.jsx(iO, {
                  "data-loc": "client/src/pages/Home.tsx:84",
                  size: 16,
                  fill: j.includes(G.id) ? "currentColor" : "none",
                }),
              }),
              y.jsxs("button", {
                "data-loc": "client/src/pages/Home.tsx:85",
                className: "quick-add",
                onClick: (se) => {
                  (se.stopPropagation(), ot(G));
                },
                children: [
                  y.jsx(e0, {
                    "data-loc": "client/src/pages/Home.tsx:85",
                    size: 16,
                  }),
                  " Add",
                ],
              }),
            ],
          }),
          y.jsxs("div", {
            "data-loc": "client/src/pages/Home.tsx:87",
            className: "product-copy",
            children: [
              y.jsxs("p", {
                "data-loc": "client/src/pages/Home.tsx:87",
                className: "eyebrow",
                children: [G.brand, " · ", G.category],
              }),
              y.jsx("h3", {
                "data-loc": "client/src/pages/Home.tsx:87",
                children: G.name,
              }),
              y.jsxs("div", {
                "data-loc": "client/src/pages/Home.tsx:87",
                className: "product-bottom",
                children: [
                  y.jsx("strong", {
                    "data-loc": "client/src/pages/Home.tsx:87",
                    children: Zt(G.price),
                  }),
                  y.jsxs("span", {
                    "data-loc": "client/src/pages/Home.tsx:87",
                    className: "stock-dot",
                    children: [
                      y.jsx("i", {
                        "data-loc": "client/src/pages/Home.tsx:87",
                      }),
                      " ",
                      G.stock,
                      " in stock",
                    ],
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    sa = () =>
      y.jsxs(y.Fragment, {
        children: [
          y.jsxs("div", {
            "data-loc": "client/src/pages/Home.tsx:92",
            className: "announcement",
            children: [
              "PKR 200 delivery · free over PKR 5,000 ",
              y.jsx("span", {
                "data-loc": "client/src/pages/Home.tsx:92",
                children: "·",
              }),
              " Easy returns within 7 days",
            ],
          }),
          y.jsx("header", {
            "data-loc": "client/src/pages/Home.tsx:93",
            className: "site-header",
            children: y.jsxs("div", {
              "data-loc": "client/src/pages/Home.tsx:93",
              className: "container nav-inner",
              children: [
                y.jsx("button", {
                  "data-loc": "client/src/pages/Home.tsx:93",
                  className: "mobile-menu",
                  onClick: () => te(!W),
                  "aria-label": "Menu",
                  children: W
                    ? y.jsx(ff, { "data-loc": "client/src/pages/Home.tsx:93" })
                    : y.jsx(lO, { "data-loc": "client/src/pages/Home.tsx:93" }),
                }),
                y.jsxs("button", {
                  "data-loc": "client/src/pages/Home.tsx:93",
                  className: "brand",
                  onClick: () => {
                    (s("home"), te(!1));
                  },
                  children: [
                    y.jsx("span", {
                      "data-loc": "client/src/pages/Home.tsx:93",
                      children: "habibi",
                    }),
                    y.jsx("small", {
                      "data-loc": "client/src/pages/Home.tsx:93",
                      children: "everyday essentials",
                    }),
                  ],
                }),
                y.jsxs("nav", {
                  "data-loc": "client/src/pages/Home.tsx:93",
                  className: W ? "nav-links open" : "nav-links",
                  children: [
                    y.jsx("button", {
                      "data-loc": "client/src/pages/Home.tsx:93",
                      onClick: () => {
                        (s("home"), te(!1));
                      },
                      children: "Home",
                    }),
                    y.jsx("button", {
                      "data-loc": "client/src/pages/Home.tsx:93",
                      onClick: () => {
                        (s("shop"), te(!1));
                      },
                      children: "Shop",
                    }),
                    y.jsx("button", {
                      "data-loc": "client/src/pages/Home.tsx:93",
                      onClick: () => {
                        (d("Charger"), s("shop"), te(!1));
                      },
                      children: "Chargers",
                    }),
                    y.jsx("button", {
                      "data-loc": "client/src/pages/Home.tsx:93",
                      onClick: () => {
                        (d("Headphones"), s("shop"), te(!1));
                      },
                      children: "Headphones",
                    }),
                    y.jsx("button", {
                      "data-loc": "client/src/pages/Home.tsx:93",
                      onClick: () => {
                        (d("Powerbank"), s("shop"), te(!1));
                      },
                      children: "Power banks",
                    }),
                  ],
                }),
                y.jsxs("div", {
                  "data-loc": "client/src/pages/Home.tsx:93",
                  className: "nav-actions",
                  children: [
                    y.jsxs("div", {
                      "data-loc": "client/src/pages/Home.tsx:93",
                      className: "nav-search",
                      children: [
                        y.jsx(cf, {
                          "data-loc": "client/src/pages/Home.tsx:93",
                          size: 17,
                        }),
                        y.jsx("input", {
                          "data-loc": "client/src/pages/Home.tsx:93",
                          value: l,
                          onChange: (G) => {
                            (c(G.target.value), s("shop"));
                          },
                          placeholder: "Search products",
                        }),
                      ],
                    }),
                    y.jsx("button", {
                      "data-loc": "client/src/pages/Home.tsx:93",
                      className: "icon-btn",
                      "aria-label": "Account",
                      onClick: () => s("account"),
                      children: y.jsx($m, {
                        "data-loc": "client/src/pages/Home.tsx:93",
                        size: 18,
                      }),
                    }),
                    y.jsxs("button", {
                      "data-loc": "client/src/pages/Home.tsx:93",
                      className: "cart-btn",
                      onClick: () => B(!0),
                      children: [
                        y.jsx(uf, {
                          "data-loc": "client/src/pages/Home.tsx:93",
                          size: 19,
                        }),
                        y.jsxs("span", {
                          "data-loc": "client/src/pages/Home.tsx:93",
                          children: [
                            "Bag ",
                            fe > 0 &&
                              y.jsx("b", {
                                "data-loc": "client/src/pages/Home.tsx:93",
                                children: fe,
                              }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          }),
        ],
      }),
    Mn = () =>
      y.jsxs("footer", {
        "data-loc": "client/src/pages/Home.tsx:96",
        children: [
          y.jsxs("div", {
            "data-loc": "client/src/pages/Home.tsx:96",
            className: "container footer-grid",
            children: [
              y.jsxs("div", {
                "data-loc": "client/src/pages/Home.tsx:96",
                className: "footer-brand",
                children: [
                  y.jsxs("div", {
                    "data-loc": "client/src/pages/Home.tsx:96",
                    className: "brand brand-footer",
                    children: [
                      y.jsx("span", {
                        "data-loc": "client/src/pages/Home.tsx:96",
                        children: "habibi",
                      }),
                      y.jsx("small", {
                        "data-loc": "client/src/pages/Home.tsx:96",
                        children: "everyday essentials",
                      }),
                    ],
                  }),
                  y.jsx("p", {
                    "data-loc": "client/src/pages/Home.tsx:96",
                    children:
                      "Thoughtfully selected tech essentials for the way you live, work, and connect.",
                  }),
                  y.jsx("a", {
                    "data-loc": "client/src/pages/Home.tsx:96",
                    href: "mailto:theprogramerz1@gmail.com",
                    children: "theprogramerz1@gmail.com",
                  }),
                  y.jsx("a", {
                    "data-loc": "client/src/pages/Home.tsx:96",
                    href: "tel:03477788977",
                    style: { display: "block", marginTop: "8px" },
                    children: "03477788977",
                  }),
                ],
              }),
              y.jsxs("div", {
                "data-loc": "client/src/pages/Home.tsx:96",
                children: [
                  y.jsx("h4", {
                    "data-loc": "client/src/pages/Home.tsx:96",
                    children: "Shop",
                  }),
                  y.jsx("button", {
                    "data-loc": "client/src/pages/Home.tsx:96",
                    onClick: () => {
                      (s("shop"), d("All products"));
                    },
                    children: "All products",
                  }),
                  y.jsx("button", {
                    "data-loc": "client/src/pages/Home.tsx:96",
                    onClick: () => {
                      (s("shop"), d("Charger"));
                    },
                    children: "Chargers",
                  }),
                  y.jsx("button", {
                    "data-loc": "client/src/pages/Home.tsx:96",
                    onClick: () => {
                      (s("shop"), d("Headphones"));
                    },
                    children: "Headphones",
                  }),
                  y.jsx("button", {
                    "data-loc": "client/src/pages/Home.tsx:96",
                    onClick: () => {
                      (s("shop"), d("Powerbank"));
                    },
                    children: "Power banks",
                  }),
                ],
              }),
              y.jsxs("div", {
                "data-loc": "client/src/pages/Home.tsx:96",
                children: [
                  y.jsx("h4", {
                    "data-loc": "client/src/pages/Home.tsx:96",
                    children: "Help",
                  }),
                  y.jsx("a", {
                    "data-loc": "client/src/pages/Home.tsx:96",
                    className: "footer-link",
                    href: "/help.html",
                    children: "Shipping information",
                  }),
                  y.jsx("a", {
                    "data-loc": "client/src/pages/Home.tsx:96",
                    className: "footer-link",
                    href: "/help.html#returns",
                    children: "Returns & refunds",
                  }),
                  y.jsx("a", {
                    "data-loc": "client/src/pages/Home.tsx:96",
                    className: "footer-link",
                    href: "/help.html#faq",
                    children: "FAQs",
                  }),
                  y.jsx("a", {
                    "data-loc": "client/src/pages/Home.tsx:96",
                    className: "footer-link",
                    href: "/help.html#tracking",
                    children: "Track an order",
                  }),
                ],
              }),
              y.jsxs("div", {
                "data-loc": "client/src/pages/Home.tsx:96",
                children: [
                  y.jsx("h4", {
                    "data-loc": "client/src/pages/Home.tsx:96",
                    children: "Payment",
                  }),
                  y.jsx("p", {
                    "data-loc": "client/src/pages/Home.tsx:96",
                    className: "footer-note",
                    children:
                      "Manual Easypaisa payments are verified securely by our team.",
                  }),
                  y.jsxs("div", {
                    "data-loc": "client/src/pages/Home.tsx:96",
                    className: "payment-chip",
                    children: [
                      y.jsx("span", {
                        "data-loc": "client/src/pages/Home.tsx:96",
                        children: "EP",
                      }),
                      " Easypaisa",
                    ],
                  }),
                ],
              }),
            ],
          }),
          y.jsxs("div", {
            "data-loc": "client/src/pages/Home.tsx:96",
            className: "container footer-bottom",
            children: [
              y.jsx("span", {
                "data-loc": "client/src/pages/Home.tsx:96",
                children: "© 2026 Habibi. All rights reserved.",
              }),
              y.jsx("span", {
                "data-loc": "client/src/pages/Home.tsx:96",
                children: "Privacy · Terms · Refund policy",
              }),
            ],
          }),
        ],
      });
  return r === "checkout"
    ? y.jsxs(y.Fragment, {
        children: [
          y.jsx(sa, { "data-loc": "client/src/pages/Home.tsx:98" }),
          y.jsxs("main", {
            "data-loc": "client/src/pages/Home.tsx:98",
            className: "checkout-page container",
            children: [
              y.jsx("button", {
                "data-loc": "client/src/pages/Home.tsx:98",
                className: "back-link",
                onClick: () => B(!0),
                children: "← Back to bag",
              }),
              y.jsxs("div", {
                "data-loc": "client/src/pages/Home.tsx:98",
                className: "checkout-head",
                children: [
                  y.jsxs("div", {
                    "data-loc": "client/src/pages/Home.tsx:98",
                    children: [
                      y.jsx("p", {
                        "data-loc": "client/src/pages/Home.tsx:98",
                        className: "eyebrow",
                        children: "Secure checkout",
                      }),
                      y.jsx("h1", {
                        "data-loc": "client/src/pages/Home.tsx:98",
                        children: "Complete your order.",
                      }),
                      y.jsx("p", {
                        "data-loc": "client/src/pages/Home.tsx:98",
                        className: "muted",
                        children:
                          "Your order will be confirmed after manual payment verification.",
                      }),
                    ],
                  }),
                  y.jsxs("div", {
                    "data-loc": "client/src/pages/Home.tsx:98",
                    className: "checkout-lock",
                    children: [
                      y.jsx(ro, {
                        "data-loc": "client/src/pages/Home.tsx:98",
                        size: 18,
                      }),
                      " Secure & private",
                    ],
                  }),
                ],
              }),
              ue
                ? y.jsxs("div", {
                    "data-loc": "client/src/pages/Home.tsx:98",
                    className: "success-panel",
                    children: [
                      y.jsx("div", {
                        "data-loc": "client/src/pages/Home.tsx:98",
                        className: "success-icon",
                        children: y.jsx(Wm, {
                          "data-loc": "client/src/pages/Home.tsx:98",
                        }),
                      }),
                      y.jsx("p", {
                        "data-loc": "client/src/pages/Home.tsx:98",
                        className: "eyebrow",
                        children: "Order received",
                      }),
                      y.jsx("h2", {
                        "data-loc": "client/src/pages/Home.tsx:98",
                        children: "Thank you for shopping with Habibi.",
                      }),
                      y.jsxs("p", {
                        "data-loc": "client/src/pages/Home.tsx:98",
                        children: [
                          "Your order ",
                          y.jsx("strong", {
                            "data-loc": "client/src/pages/Home.tsx:98",
                            children: de || "is being processed",
                          }),
                          " is now ",
                          y.jsx("span", {
                            "data-loc": "client/src/pages/Home.tsx:98",
                            className: "status-pill",
                            children: "Payment verification pending",
                          }),
                          ". We will contact you after checking your Easypaisa receipt.",
                        ],
                      }),
                      y.jsxs("button", {
                        "data-loc": "client/src/pages/Home.tsx:98",
                        className: "primary-btn",
                        onClick: () => {
                          (le(!1), s("home"), F([]));
                        },
                        children: [
                          "Continue shopping ",
                          y.jsx(En, {
                            "data-loc": "client/src/pages/Home.tsx:98",
                            size: 17,
                          }),
                        ],
                      }),
                    ],
                  })
                : y.jsxs("div", {
                    "data-loc": "client/src/pages/Home.tsx:98",
                    className: "checkout-layout",
                    children: [
                      y.jsxs("form", {
                        "data-loc": "client/src/pages/Home.tsx:98",
                        className: "checkout-form",
                        onSubmit: async (G) => {
                          G.preventDefault();
                          const se = G.currentTarget;
                          const we = new FormData(se);
                          const paymentMethod = we.get("paymentMethod");
                          if (paymentMethod !== "cod" && (!J || !ae)) {
                            return ms.error("Payment proof required", {
                              description:
                                "Please upload your Easypaisa receipt before submitting.",
                            });
                          }
                          const qe = `HAB-2026-${Math.floor(1e5 + Math.random() * 899999)}`;
                          try {
                            const orderDetails = {
                                  orderId: qe,
                                  customerName: String(we.get("fullName") || "Customer"),
                                  phone: String(we.get("phone") || ""),
                                  email: String(we.get("email") || ""),
                                  address: String(we.get("address") || ""),
                                  city: String(we.get("city") || ""),
                                  paymentMethod: String(paymentMethod || "easypaisa"),
                                  total: Ie,
                                  items: q.map(({ product: Ht, quantity: gt }) => `${Ht.name} (Qty: ${gt})`).join(", ")
                            };
                            await fetch("https://api.resend.com/emails", {
                                method: "POST",
                                headers: {
                                    "Authorization": "Bearer re_YOUR_API_KEY_HERE",
                                    "Content-Type": "application/json"
                                },
                                body: JSON.stringify({
                                    from: "onboarding@resend.dev",
                                    to: ["theprogramerz1@gmail.com"],
                                    subject: `New Order: ${qe}`,
                                    html: `<p>New order received from ${orderDetails.customerName}</p>
                                           <p>Phone: ${orderDetails.phone}</p>
                                           <p>Email: ${orderDetails.email}</p>
                                           <p>City: ${orderDetails.city}</p>
                                           <p>Address: ${orderDetails.address}</p>
                                           <p>Payment Method: ${orderDetails.paymentMethod}</p>
                                           <p>Total: PKR ${orderDetails.total}</p>
                                           <p>Items: ${orderDetails.items}</p>`
                                })
                            });
                            
                            const ft = qe;
                            (C(ft),
                              localStorage.setItem(
                                "habibi-last-order",
                                JSON.stringify({
                                  id: ft,
                                  status: "Payment verification pending",
                                  phone: String(we.get("phone") || ""),
                                }),
                              ),
                              le(!0));
                          } catch {
                            ms.error("Order could not be submitted", {
                              description:
                                "Please try again or contact Habibi support.",
                            });
                          }
                        },
                        children: [
                          y.jsxs("section", {
                            "data-loc": "client/src/pages/Home.tsx:98",
                            className: "form-section",
                            children: [
                              y.jsx("div", {
                                "data-loc": "client/src/pages/Home.tsx:98",
                                className: "section-number",
                                children: "01",
                              }),
                              y.jsxs("div", {
                                "data-loc": "client/src/pages/Home.tsx:98",
                                children: [
                                  y.jsx("h3", {
                                    "data-loc": "client/src/pages/Home.tsx:98",
                                    children: "Delivery details",
                                  }),
                                  y.jsxs("div", {
                                    "data-loc": "client/src/pages/Home.tsx:98",
                                    className: "form-grid",
                                    children: [
                                      y.jsxs("label", {
                                        "data-loc":
                                          "client/src/pages/Home.tsx:98",
                                        children: [
                                          "Full name",
                                          y.jsx("input", {
                                            "data-loc":
                                              "client/src/pages/Home.tsx:98",
                                            name: "fullName",
                                            required: !0,
                                            placeholder: "Your full name",
                                          }),
                                        ],
                                      }),
                                      y.jsxs("label", {
                                        "data-loc":
                                          "client/src/pages/Home.tsx:98",
                                        children: [
                                          "Phone number",
                                          y.jsx("input", {
                                            "data-loc":
                                              "client/src/pages/Home.tsx:98",
                                            name: "phone",
                                            required: !0,
                                            placeholder: "03XX XXXXXXX",
                                          }),
                                        ],
                                      }),
                                      y.jsxs("label", {
                                        "data-loc":
                                          "client/src/pages/Home.tsx:98",
                                        children: [
                                          "Email address",
                                          y.jsx("input", {
                                            "data-loc":
                                              "client/src/pages/Home.tsx:98",
                                            name: "email",
                                            type: "email",
                                            required: !0,
                                            placeholder: "you@example.com",
                                          }),
                                        ],
                                      }),
                                      y.jsxs("label", {
                                        "data-loc":
                                          "client/src/pages/Home.tsx:98",
                                        children: [
                                          "City",
                                          y.jsx("input", {
                                            "data-loc":
                                              "client/src/pages/Home.tsx:98",
                                            name: "city",
                                            required: !0,
                                            placeholder: "Lahore",
                                          }),
                                        ],
                                      }),
                                      y.jsxs("label", {
                                        "data-loc":
                                          "client/src/pages/Home.tsx:98",
                                        className: "full",
                                        children: [
                                          "Complete delivery address",
                                          y.jsx("textarea", {
                                            "data-loc":
                                              "client/src/pages/Home.tsx:98",
                                            name: "address",
                                            required: !0,
                                            placeholder:
                                              "House, street, area, landmark",
                                          }),
                                        ],
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          }),
                          y.jsxs("section", {
                            "data-loc": "client/src/pages/Home.tsx:98",
                            className: "form-section",
                            children: [
                              y.jsx("div", {
                                "data-loc": "client/src/pages/Home.tsx:98",
                                className: "section-number",
                                children: "02",
                              }),
                              y.jsxs("div", {
                                "data-loc": "client/src/pages/Home.tsx:98",
                                children: [
                                  y.jsx("h3", {
                                    "data-loc": "client/src/pages/Home.tsx:98",
                                    children: "Payment Method",
                                  }),
                                  y.jsxs("div", {
                                    className: "payment-options",
                                    style: { marginBottom: "1rem" },
                                    children: [
                                      y.jsxs("select", {
                                        name: "paymentMethod",
                                        defaultValue: "easypaisa",
                                        className: "mini-select",
                                        style: { width: "100%", padding: "10px", marginTop: "10px", borderRadius: "8px", border: "1px solid #ccc" },
                                        onChange: (e) => {
                                          const isCod = e.target.value === "cod";
                                          document.getElementById("easypaisa-info").style.display = isCod ? "none" : "block";
                                          document.getElementById("cod-info").style.display = isCod ? "block" : "none";
                                          const fileInput = document.getElementById("receipt-upload");
                                          if(fileInput) fileInput.required = !isCod;
                                        },
                                        children: [
                                          y.jsx("option", { value: "easypaisa", children: "Easypaisa" }),
                                          y.jsx("option", { value: "cod", children: "Cash on Delivery" })
                                        ]
                                      })
                                    ]
                                  }),
                                  y.jsxs("div", {
                                    id: "easypaisa-info",
                                    children: [
                                      y.jsxs("div", {
                                        "data-loc": "client/src/pages/Home.tsx:98",
                                        className: "payment-instruction",
                                        children: [
                                          y.jsx("div", {
                                            "data-loc":
                                              "client/src/pages/Home.tsx:98",
                                            className: "ep-mark",
                                            children: "EP",
                                          }),
                                          y.jsxs("div", {
                                            "data-loc":
                                              "client/src/pages/Home.tsx:98",
                                            children: [
                                              y.jsxs("strong", {
                                                "data-loc":
                                                  "client/src/pages/Home.tsx:98",
                                                children: [
                                                  "Send ",
                                                  Zt(Ie),
                                                  " to Easypaisa",
                                                ],
                                              }),
                                              y.jsxs("p", {
                                                "data-loc":
                                                  "client/src/pages/Home.tsx:98",
                                                children: [
                                                  "Account number: ",
                                                  y.jsx("b", {
                                                    "data-loc":
                                                      "client/src/pages/Home.tsx:98",
                                                    children: "03145088820",
                                                  }),
                                                  y.jsx("br", {
                                                    "data-loc":
                                                      "client/src/pages/Home.tsx:98",
                                                  }),
                                                  "Account name: ",
                                                  y.jsx("b", {
                                                    "data-loc":
                                                      "client/src/pages/Home.tsx:98",
                                                    children: "Abdullah Waheed",
                                                  }),
                                                ],
                                              }),
                                              y.jsx("small", {
                                                "data-loc":
                                                  "client/src/pages/Home.tsx:98",
                                                children:
                                                  "Send the exact order amount, save your receipt, and upload it below. Your payment stays pending until our team verifies it manually.",
                                              }),
                                            ],
                                          }),
                                        ],
                                      }),
                                      y.jsxs("label", {
                                        "data-loc": "client/src/pages/Home.tsx:98",
                                        className: "upload-box",
                                        children: [
                                          y.jsx(hO, {
                                            "data-loc":
                                              "client/src/pages/Home.tsx:98",
                                            size: 20,
                                          }),
                                          y.jsxs("span", {
                                            "data-loc":
                                              "client/src/pages/Home.tsx:98",
                                            children: [
                                              J || "Upload payment receipt",
                                              y.jsx("small", {
                                                "data-loc":
                                                  "client/src/pages/Home.tsx:98",
                                                children:
                                                  "JPG, PNG or PDF · max 5MB",
                                              }),
                                            ],
                                          }),
                                          y.jsx("input", {
                                            "data-loc":
                                              "client/src/pages/Home.tsx:98",
                                            type: "file",
                                            id: "receipt-upload",
                                            accept:
                                              "image/jpeg,image/png,application/pdf",
                                            required: !0,
                                            onChange: (G) => {
                                              const se = G.target.files?.[0];
                                              if (!se) return;
                                              if (
                                                ![
                                                  "image/jpeg",
                                                  "image/png",
                                                  "application/pdf",
                                                ].includes(se.type) ||
                                                se.size > 5 * 1024 * 1024
                                              ) {
                                                (ee(""),
                                                  (G.currentTarget.value = ""),
                                                  ms.error(
                                                    "Invalid payment proof",
                                                    {
                                                      description:
                                                        "Use a JPG, PNG, or PDF file up to 5MB.",
                                                    },
                                                  ));
                                                return;
                                              }
                                              ee(se.name);
                                              const qe = new FileReader();
                                              ((qe.onload = () => {
                                                const la = qe.result.split(",")[1];
                                                ne({ data: la, mime: se.type });
                                              }),
                                                qe.readAsDataURL(se));
                                            },
                                          }),
                                        ],
                                      }),
                                      J &&
                                        y.jsxs("div", {
                                          "data-loc":
                                            "client/src/pages/Home.tsx:98",
                                          className: "proof-ready",
                                          children: [
                                            y.jsx(Wm, {
                                              "data-loc":
                                                "client/src/pages/Home.tsx:98",
                                              size: 15,
                                            }),
                                            " ",
                                            J,
                                            " · ready for verification",
                                          ],
                                        }),
                                    ]
                                  }),
                                  y.jsx("div", {
                                    id: "cod-info",
                                    style: { display: "none" },
                                    children: y.jsxs("div", {
                                      className: "payment-instruction",
                                      children: [
                                        y.jsx("div", { className: "ep-mark", children: "COD" }),
                                        y.jsxs("div", {
                                          children: [
                                            y.jsx("strong", { children: "Cash on Delivery" }),
                                            y.jsx("p", { children: "Please send PKR 200 in advance for delivery charges to Easypaisa account: 03145088820 (Abdullah Waheed)." }),
                                            y.jsx("small", { children: "Your order will be dispatched once the advance delivery fee is received." })
                                          ]
                                        })
                                      ]
                                    })
                                  }),
                                ],
                              }),
                            ],
                          }),
                          y.jsxs("button", {
                            "data-loc": "client/src/pages/Home.tsx:98",
                            className: "primary-btn submit-order",
                            type: "submit",
                            children: [
                              "Submit order for verification ",
                              y.jsx(En, {
                                "data-loc": "client/src/pages/Home.tsx:98",
                                size: 17,
                              }),
                            ],
                          }),
                        ],
                      }),
                      y.jsxs("aside", {
                        "data-loc": "client/src/pages/Home.tsx:98",
                        className: "order-summary",
                        children: [
                          y.jsx("p", {
                            "data-loc": "client/src/pages/Home.tsx:98",
                            className: "eyebrow",
                            children: "Order summary",
                          }),
                          y.jsxs("h3", {
                            "data-loc": "client/src/pages/Home.tsx:98",
                            children: [fe, " ", fe === 1 ? "item" : "items"],
                          }),
                          q.map((G) =>
                            y.jsxs(
                              "div",
                              {
                                "data-loc": "client/src/pages/Home.tsx:98",
                                className: "summary-item",
                                children: [
                                  y.jsx("img", {
                                    "data-loc": "client/src/pages/Home.tsx:98",
                                    src: encodeURI(G.product.image),
                                    alt: "",
                                    loading: "lazy",
                                  }),
                                  y.jsxs("div", {
                                    "data-loc": "client/src/pages/Home.tsx:98",
                                    children: [
                                      y.jsx("span", {
                                        "data-loc":
                                          "client/src/pages/Home.tsx:98",
                                        children: G.product.name,
                                      }),
                                      y.jsxs("small", {
                                        "data-loc":
                                          "client/src/pages/Home.tsx:98",
                                        children: ["Qty ", G.quantity],
                                      }),
                                    ],
                                  }),
                                  y.jsx("b", {
                                    "data-loc": "client/src/pages/Home.tsx:98",
                                    children: Zt(G.product.price * G.quantity),
                                  }),
                                ],
                              },
                              G.product.id,
                            ),
                          ),
                          y.jsxs("div", {
                            "data-loc": "client/src/pages/Home.tsx:98",
                            className: "summary-lines",
                            children: [
                              y.jsxs("span", {
                                "data-loc": "client/src/pages/Home.tsx:98",
                                children: [
                                  "Subtotal ",
                                  y.jsx("b", {
                                    "data-loc": "client/src/pages/Home.tsx:98",
                                    children: Zt(oe),
                                  }),
                                ],
                              }),
                              y.jsxs("span", {
                                "data-loc": "client/src/pages/Home.tsx:98",
                                children: [
                                  "Discount ",
                                  y.jsx("b", {
                                    "data-loc": "client/src/pages/Home.tsx:98",
                                    children: be ? `−${Zt(be)}` : "—",
                                  }),
                                ],
                              }),
                              y.jsxs("span", {
                                "data-loc": "client/src/pages/Home.tsx:98",
                                children: [
                                  "Delivery ",
                                  y.jsx("b", {
                                    "data-loc": "client/src/pages/Home.tsx:98",
                                    children: Oe ? Zt(Oe) : "Free",
                                  }),
                                ],
                              }),
                              y.jsxs("strong", {
                                "data-loc": "client/src/pages/Home.tsx:98",
                                children: [
                                  "Total ",
                                  y.jsx("b", {
                                    "data-loc": "client/src/pages/Home.tsx:98",
                                    children: Zt(Ie),
                                  }),
                                ],
                              }),
                            ],
                          }),
                          y.jsxs("div", {
                            "data-loc": "client/src/pages/Home.tsx:98",
                            className: "pending-note",
                            children: [
                              y.jsx(ro, {
                                "data-loc": "client/src/pages/Home.tsx:98",
                                size: 16,
                              }),
                              " Receipt upload means payment verification pending, not payment confirmation.",
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
            ],
          }),
          y.jsx(Mn, { "data-loc": "client/src/pages/Home.tsx:98" }),
        ],
      })
    : y.jsxs("div", {
        "data-loc": "client/src/pages/Home.tsx:100",
        children: [
          y.jsx(sa, { "data-loc": "client/src/pages/Home.tsx:100" }),
          r === "home"
            ? y.jsxs(y.Fragment, {
                children: [
                  y.jsxs("main", {
                    "data-loc": "client/src/pages/Home.tsx:100",
                    children: [
                      y.jsx("section", {
                        "data-loc": "client/src/pages/Home.tsx:100",
                        className: "hero",
                        children: y.jsxs("div", {
                          "data-loc": "client/src/pages/Home.tsx:100",
                          className: "container hero-grid",
                          children: [
                            y.jsxs("div", {
                              "data-loc": "client/src/pages/Home.tsx:100",
                              className: "hero-copy",
                              children: [
                                y.jsx("p", {
                                  "data-loc": "client/src/pages/Home.tsx:100",
                                  className: "eyebrow",
                                  children: "The everyday edit · 2026",
                                }),
                                y.jsxs("h1", {
                                  "data-loc": "client/src/pages/Home.tsx:100",
                                  children: [
                                    "Good tech.",
                                    y.jsx("br", {
                                      "data-loc":
                                        "client/src/pages/Home.tsx:100",
                                    }),
                                    y.jsx("em", {
                                      "data-loc":
                                        "client/src/pages/Home.tsx:100",
                                      children: "Better living.",
                                    }),
                                  ],
                                }),
                                y.jsx("p", {
                                  "data-loc": "client/src/pages/Home.tsx:100",
                                  children:
                                    "Reliable essentials for the little moments that keep your day moving. Curated with care, delivered to your door.",
                                }),
                                y.jsxs("div", {
                                  "data-loc": "client/src/pages/Home.tsx:100",
                                  className: "hero-actions",
                                  children: [
                                    y.jsxs("button", {
                                      "data-loc":
                                        "client/src/pages/Home.tsx:100",
                                      className: "primary-btn",
                                      onClick: () => {
                                        (s("shop"), d("All products"));
                                      },
                                      children: [
                                        "Shop the collection ",
                                        y.jsx(En, {
                                          "data-loc":
                                            "client/src/pages/Home.tsx:100",
                                          size: 17,
                                        }),
                                      ],
                                    }),
                                    y.jsx("button", {
                                      "data-loc":
                                        "client/src/pages/Home.tsx:100",
                                      className: "text-btn",
                                      onClick: () => {
                                        (s("shop"), d("All products"));
                                      },
                                      children: "Explore products",
                                    }),
                                  ],
                                }),
                                y.jsxs("div", {
                                  "data-loc": "client/src/pages/Home.tsx:100",
                                  className: "hero-proof",
                                  children: [
                                    y.jsxs("span", {
                                      "data-loc":
                                        "client/src/pages/Home.tsx:100",
                                      children: [
                                        y.jsx(ro, {
                                          "data-loc":
                                            "client/src/pages/Home.tsx:100",
                                          size: 17,
                                        }),
                                        " Trusted essentials",
                                      ],
                                    }),
                                    y.jsxs("span", {
                                      "data-loc":
                                        "client/src/pages/Home.tsx:100",
                                      children: [
                                        y.jsx(t0, {
                                          "data-loc":
                                            "client/src/pages/Home.tsx:100",
                                          size: 17,
                                        }),
                                        " Nationwide delivery",
                                      ],
                                    }),
                                  ],
                                }),
                              ],
                            }),
                            y.jsxs("div", {
                              "data-loc": "client/src/pages/Home.tsx:100",
                              className: "hero-art",
                              children: [
                                y.jsx("div", {
                                  "data-loc": "client/src/pages/Home.tsx:100",
                                  className: "hero-orb orb-one",
                                }),
                                y.jsx("div", {
                                  "data-loc": "client/src/pages/Home.tsx:100",
                                  className: "hero-orb orb-two",
                                }),
                                y.jsx("img", {
                                  "data-loc": "client/src/pages/Home.tsx:100",
                                  src: encodeURI($[0]?.image || ""),
                                  alt: "Habibi featured charger",
                                }),
                                y.jsxs("div", {
                                  "data-loc": "client/src/pages/Home.tsx:100",
                                  className: "floating-label",
                                  children: [
                                    y.jsx("span", {
                                      "data-loc":
                                        "client/src/pages/Home.tsx:100",
                                      children: "01 / 03",
                                    }),
                                    y.jsx("strong", {
                                      "data-loc":
                                        "client/src/pages/Home.tsx:100",
                                      children: "Charge beautifully.",
                                    }),
                                  ],
                                }),
                              ],
                            }),
                          ],
                        }),
                      }),
                      y.jsx("section", {
                        "data-loc": "client/src/pages/Home.tsx:100",
                        className: "marquee",
                        children: y.jsxs("div", {
                          "data-loc": "client/src/pages/Home.tsx:100",
                          children: [
                            "CHARGERS ",
                            y.jsx("i", {
                              "data-loc": "client/src/pages/Home.tsx:100",
                              children: "✦",
                            }),
                            " HEADPHONES ",
                            y.jsx("i", {
                              "data-loc": "client/src/pages/Home.tsx:100",
                              children: "✦",
                            }),
                            " POWER BANKS ",
                            y.jsx("i", {
                              "data-loc": "client/src/pages/Home.tsx:100",
                              children: "✦",
                            }),
                            " EVERYDAY ESSENTIALS ",
                            y.jsx("i", {
                              "data-loc": "client/src/pages/Home.tsx:100",
                              children: "✦",
                            }),
                            " ",
                          ],
                        }),
                      }),
                      y.jsx("section", {
                        "data-loc": "client/src/pages/Home.tsx:100",
                        className: "honesty-note",
                        children: y.jsxs("div", {
                          "data-loc": "client/src/pages/Home.tsx:100",
                          className: "container honesty-inner",
                          children: [
                            y.jsx("div", {
                              "data-loc": "client/src/pages/Home.tsx:100",
                              className: "honesty-mark",
                              children: "✦",
                            }),
                            y.jsxs("div", {
                              "data-loc": "client/src/pages/Home.tsx:100",
                              children: [
                                y.jsx("p", {
                                  "data-loc": "client/src/pages/Home.tsx:100",
                                  className: "eyebrow",
                                  children: "Our promise to you",
                                }),
                                y.jsx("blockquote", {
                                  "data-loc": "client/src/pages/Home.tsx:100",
                                  children:
                                    "“The Prophet Muhammad (ﷺ) said: 'Whoever deceives us is not one of us.'”",
                                }),
                                y.jsx("p", {
                                  "data-loc": "client/src/pages/Home.tsx:100",
                                  children:
                                    "We are fully committed to complete honesty, fairness, and transparency in every service we provide to you.",
                                }),
                              ],
                            }),
                          ],
                        }),
                      }),
                      y.jsxs("section", {
                        "data-loc": "client/src/pages/Home.tsx:100",
                        className: "section container",
                        children: [
                          y.jsxs("div", {
                            "data-loc": "client/src/pages/Home.tsx:100",
                            className: "section-head",
                            children: [
                              y.jsxs("div", {
                                "data-loc": "client/src/pages/Home.tsx:100",
                                children: [
                                  y.jsx("p", {
                                    "data-loc": "client/src/pages/Home.tsx:100",
                                    className: "eyebrow",
                                    children: "Shop by category",
                                  }),
                                  y.jsx("h2", {
                                    "data-loc": "client/src/pages/Home.tsx:100",
                                    children: "Made for your everyday.",
                                  }),
                                ],
                              }),
                              y.jsxs("button", {
                                "data-loc": "client/src/pages/Home.tsx:100",
                                className: "text-btn",
                                onClick: () => s("shop"),
                                children: [
                                  "View all ",
                                  y.jsx(En, {
                                    "data-loc": "client/src/pages/Home.tsx:100",
                                    size: 16,
                                  }),
                                ],
                              }),
                            ],
                          }),
                          y.jsx("div", {
                            "data-loc": "client/src/pages/Home.tsx:100",
                            className: "category-grid",
                            children: [
                              {
                                name: "Chargers",
                                key: "Charger",
                                image: Na.find((G) => G.category === "Charger")
                                  ?.image,
                              },
                              {
                                name: "Headphones",
                                key: "Headphones",
                                image: Na.find(
                                  (G) => G.category === "Headphones",
                                )?.image,
                              },
                              {
                                name: "Power banks",
                                key: "Powerbank",
                                image: Na.find(
                                  (G) => G.category === "Powerbank",
                                )?.image,
                              },
                            ].map((G) =>
                              y.jsxs(
                                "button",
                                {
                                  "data-loc": "client/src/pages/Home.tsx:100",
                                  className: "category-card",
                                  onClick: () => {
                                    (d(G.key), s("shop"));
                                  },
                                  children: [
                                    y.jsx("img", {
                                      "data-loc":
                                        "client/src/pages/Home.tsx:100",
                                      src: encodeURI(G.image || ""),
                                      alt: G.name,
                                      loading: "lazy",
                                    }),
                                    y.jsx("span", {
                                      "data-loc":
                                        "client/src/pages/Home.tsx:100",
                                      children: G.name,
                                    }),
                                    y.jsx(aO, {
                                      "data-loc":
                                        "client/src/pages/Home.tsx:100",
                                      size: 17,
                                    }),
                                  ],
                                },
                                G.key,
                              ),
                            ),
                          }),
                        ],
                      }),
                      y.jsx("section", {
                        "data-loc": "client/src/pages/Home.tsx:100",
                        className: "section section-tint",
                        children: y.jsxs("div", {
                          "data-loc": "client/src/pages/Home.tsx:100",
                          className: "container",
                          children: [
                            y.jsxs("div", {
                              "data-loc": "client/src/pages/Home.tsx:100",
                              className: "section-head",
                              children: [
                                y.jsxs("div", {
                                  "data-loc": "client/src/pages/Home.tsx:100",
                                  children: [
                                    y.jsx("p", {
                                      "data-loc":
                                        "client/src/pages/Home.tsx:100",
                                      className: "eyebrow",
                                      children: "Handpicked for you",
                                    }),
                                    y.jsx("h2", {
                                      "data-loc":
                                        "client/src/pages/Home.tsx:100",
                                      children: "Featured essentials.",
                                    }),
                                  ],
                                }),
                                y.jsxs("button", {
                                  "data-loc": "client/src/pages/Home.tsx:100",
                                  className: "text-btn",
                                  onClick: () => s("shop"),
                                  children: [
                                    "Shop all ",
                                    y.jsx(En, {
                                      "data-loc":
                                        "client/src/pages/Home.tsx:100",
                                      size: 16,
                                    }),
                                  ],
                                }),
                              ],
                            }),
                            y.jsx("div", {
                              "data-loc": "client/src/pages/Home.tsx:100",
                              className: "product-grid",
                              children: $.slice(0, 4).map((G) =>
                                y.jsx(
                                  Tt,
                                  {
                                    "data-loc": "client/src/pages/Home.tsx:100",
                                    product: G,
                                  },
                                  G.id,
                                ),
                              ),
                            }),
                          ],
                        }),
                      }),
                      y.jsxs("section", {
                        "data-loc": "client/src/pages/Home.tsx:100",
                        className: "split-promo container",
                        children: [
                          y.jsxs("div", {
                            "data-loc": "client/src/pages/Home.tsx:100",
                            className: "promo-copy",
                            children: [
                              y.jsx("p", {
                                "data-loc": "client/src/pages/Home.tsx:100",
                                className: "eyebrow",
                                children: "Good to know",
                              }),
                              y.jsxs("h2", {
                                "data-loc": "client/src/pages/Home.tsx:100",
                                children: [
                                  "Small upgrades.",
                                  y.jsx("br", {
                                    "data-loc": "client/src/pages/Home.tsx:100",
                                  }),
                                  y.jsx("em", {
                                    "data-loc": "client/src/pages/Home.tsx:100",
                                    children: "Big difference.",
                                  }),
                                ],
                              }),
                              y.jsx("p", {
                                "data-loc": "client/src/pages/Home.tsx:100",
                                children:
                                  "From first charge to final playlist, Habibi brings dependable design into your everyday rituals.",
                              }),
                              y.jsxs("button", {
                                "data-loc": "client/src/pages/Home.tsx:100",
                                className: "primary-btn",
                                onClick: () => s("shop"),
                                children: [
                                  "Find your essential ",
                                  y.jsx(En, {
                                    "data-loc": "client/src/pages/Home.tsx:100",
                                    size: 17,
                                  }),
                                ],
                              }),
                            ],
                          }),
                          y.jsxs("div", {
                            "data-loc": "client/src/pages/Home.tsx:100",
                            className: "promo-image",
                            children: [
                              y.jsx("img", {
                                "data-loc": "client/src/pages/Home.tsx:100",
                                src: encodeURI(Na[12]?.image || ""),
                                alt: "Habibi headphones",
                                loading: "lazy",
                              }),
                              y.jsxs("div", {
                                "data-loc": "client/src/pages/Home.tsx:100",
                                className: "promo-sticker",
                                children: [
                                  "Quality",
                                  y.jsx("br", {
                                    "data-loc": "client/src/pages/Home.tsx:100",
                                  }),
                                  "you can",
                                  y.jsx("br", {
                                    "data-loc": "client/src/pages/Home.tsx:100",
                                  }),
                                  y.jsx("em", {
                                    "data-loc": "client/src/pages/Home.tsx:100",
                                    children: "feel.",
                                  }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                      y.jsx("section", {
                        "data-loc": "client/src/pages/Home.tsx:100",
                        className: "trust-section",
                        children: y.jsxs("div", {
                          "data-loc": "client/src/pages/Home.tsx:100",
                          className: "container",
                          children: [
                            y.jsx("div", {
                              "data-loc": "client/src/pages/Home.tsx:100",
                              className: "section-head centered",
                              children: y.jsxs("div", {
                                "data-loc": "client/src/pages/Home.tsx:100",
                                children: [
                                  y.jsx("p", {
                                    "data-loc": "client/src/pages/Home.tsx:100",
                                    className: "eyebrow",
                                    children: "The Habibi promise",
                                  }),
                                  y.jsx("h2", {
                                    "data-loc": "client/src/pages/Home.tsx:100",
                                    children: "Simple, reliable, considered.",
                                  }),
                                ],
                              }),
                            }),
                            y.jsxs("div", {
                              "data-loc": "client/src/pages/Home.tsx:100",
                              className: "trust-grid",
                              children: [
                                y.jsxs("div", {
                                  "data-loc": "client/src/pages/Home.tsx:100",
                                  children: [
                                    y.jsx(ro, {
                                      "data-loc":
                                        "client/src/pages/Home.tsx:100",
                                    }),
                                    y.jsx("strong", {
                                      "data-loc":
                                        "client/src/pages/Home.tsx:100",
                                      children: "Secure payments",
                                    }),
                                    y.jsx("p", {
                                      "data-loc":
                                        "client/src/pages/Home.tsx:100",
                                      children:
                                        "Your details stay protected from bag to doorstep.",
                                    }),
                                  ],
                                }),
                                y.jsxs("div", {
                                  "data-loc": "client/src/pages/Home.tsx:100",
                                  children: [
                                    y.jsx(pO, {
                                      "data-loc":
                                        "client/src/pages/Home.tsx:100",
                                    }),
                                    y.jsx("strong", {
                                      "data-loc":
                                        "client/src/pages/Home.tsx:100",
                                      children: "Quality products",
                                    }),
                                    y.jsx("p", {
                                      "data-loc":
                                        "client/src/pages/Home.tsx:100",
                                      children:
                                        "Carefully selected essentials that do their job well.",
                                    }),
                                  ],
                                }),
                                y.jsxs("div", {
                                  "data-loc": "client/src/pages/Home.tsx:100",
                                  children: [
                                    y.jsx(t0, {
                                      "data-loc":
                                        "client/src/pages/Home.tsx:100",
                                    }),
                                    y.jsx("strong", {
                                      "data-loc":
                                        "client/src/pages/Home.tsx:100",
                                      children: "Fast delivery",
                                    }),
                                    y.jsx("p", {
                                      "data-loc":
                                        "client/src/pages/Home.tsx:100",
                                      children:
                                        "Nationwide delivery with clear, honest updates.",
                                    }),
                                  ],
                                }),
                                y.jsxs("div", {
                                  "data-loc": "client/src/pages/Home.tsx:100",
                                  children: [
                                    y.jsx(cv, {
                                      "data-loc":
                                        "client/src/pages/Home.tsx:100",
                                    }),
                                    y.jsx("strong", {
                                      "data-loc":
                                        "client/src/pages/Home.tsx:100",
                                      children: "Easy returns",
                                    }),
                                    y.jsx("p", {
                                      "data-loc":
                                        "client/src/pages/Home.tsx:100",
                                      children:
                                        "Changed your mind? We make it simple to return.",
                                    }),
                                  ],
                                }),
                              ],
                            }),
                          ],
                        }),
                      }),
                    ],
                  }),
                  y.jsx(Mn, { "data-loc": "client/src/pages/Home.tsx:100" }),
                ],
              })
            : r === "shop"
              ? y.jsxs("main", {
                  "data-loc": "client/src/pages/Home.tsx:100",
                  className: "shop-page container",
                  children: [
                    y.jsxs("div", {
                      "data-loc": "client/src/pages/Home.tsx:100",
                      className: "shop-header",
                      children: [
                        y.jsxs("div", {
                          "data-loc": "client/src/pages/Home.tsx:100",
                          children: [
                            y.jsx("p", {
                              "data-loc": "client/src/pages/Home.tsx:100",
                              className: "eyebrow",
                              children: "Habibi collection",
                            }),
                            y.jsx("h1", {
                              "data-loc": "client/src/pages/Home.tsx:100",
                              children: "Shop essentials.",
                            }),
                            y.jsxs("p", {
                              "data-loc": "client/src/pages/Home.tsx:100",
                              className: "muted",
                              children: [
                                Y.length,
                                " thoughtfully selected products",
                              ],
                            }),
                          ],
                        }),
                        y.jsxs("div", {
                          "data-loc": "client/src/pages/Home.tsx:100",
                          className: "shop-search",
                          children: [
                            y.jsx(cf, {
                              "data-loc": "client/src/pages/Home.tsx:100",
                              size: 18,
                            }),
                            y.jsx("input", {
                              "data-loc": "client/src/pages/Home.tsx:100",
                              value: l,
                              onChange: (G) => c(G.target.value),
                              placeholder: "Search chargers, headphones...",
                            }),
                          ],
                        }),
                      ],
                    }),
                    y.jsxs("div", {
                      "data-loc": "client/src/pages/Home.tsx:100",
                      className: "shop-toolbar",
                      children: [
                        y.jsx("div", {
                          "data-loc": "client/src/pages/Home.tsx:100",
                          className: "filter-scroll",
                          children: QO.map((G) =>
                            y.jsx(
                              "button",
                              {
                                "data-loc": "client/src/pages/Home.tsx:100",
                                className: f === G ? "active" : "",
                                onClick: () => d(G),
                                children: G,
                              },
                              G,
                            ),
                          ),
                        }),
                        y.jsxs("div", {
                          "data-loc": "client/src/pages/Home.tsx:100",
                          className: "shop-filters",
                          children: [
                            y.jsxs("label", {
                              "data-loc": "client/src/pages/Home.tsx:100",
                              className: "sort-select",
                              children: [
                                y.jsx(cO, {
                                  "data-loc": "client/src/pages/Home.tsx:100",
                                  size: 16,
                                }),
                                y.jsxs("select", {
                                  "data-loc": "client/src/pages/Home.tsx:100",
                                  value: h,
                                  onChange: (G) => p(G.target.value),
                                  children: [
                                    y.jsx("option", {
                                      "data-loc":
                                        "client/src/pages/Home.tsx:100",
                                      children: "Featured",
                                    }),
                                    y.jsx("option", {
                                      "data-loc":
                                        "client/src/pages/Home.tsx:100",
                                      children: "Newest",
                                    }),
                                    y.jsx("option", {
                                      "data-loc":
                                        "client/src/pages/Home.tsx:100",
                                      children: "Best Selling",
                                    }),
                                    y.jsx("option", {
                                      "data-loc":
                                        "client/src/pages/Home.tsx:100",
                                      children: "Price: Low to High",
                                    }),
                                    y.jsx("option", {
                                      "data-loc":
                                        "client/src/pages/Home.tsx:100",
                                      children: "Price: High to Low",
                                    }),
                                  ],
                                }),
                              ],
                            }),
                            y.jsxs("select", {
                              "data-loc": "client/src/pages/Home.tsx:100",
                              className: "mini-select",
                              value: m,
                              onChange: (G) => x(G.target.value),
                              children: [
                                y.jsx("option", {
                                  "data-loc": "client/src/pages/Home.tsx:100",
                                  children: "Any price",
                                }),
                                y.jsx("option", {
                                  "data-loc": "client/src/pages/Home.tsx:100",
                                  children: "Under PKR 1,000",
                                }),
                                y.jsx("option", {
                                  "data-loc": "client/src/pages/Home.tsx:100",
                                  children: "PKR 1,000–2,000",
                                }),
                                y.jsx("option", {
                                  "data-loc": "client/src/pages/Home.tsx:100",
                                  children: "Over PKR 2,000",
                                }),
                              ],
                            }),
                            y.jsxs("select", {
                              "data-loc": "client/src/pages/Home.tsx:100",
                              className: "mini-select",
                              value: v,
                              onChange: (G) => w(G.target.value),
                              children: [
                                y.jsx("option", {
                                  "data-loc": "client/src/pages/Home.tsx:100",
                                  children: "All stock",
                                }),
                                y.jsx("option", {
                                  "data-loc": "client/src/pages/Home.tsx:100",
                                  children: "In stock",
                                }),
                                y.jsx("option", {
                                  "data-loc": "client/src/pages/Home.tsx:100",
                                  children: "Low stock",
                                }),
                              ],
                            }),
                            y.jsx("button", {
                              "data-loc": "client/src/pages/Home.tsx:100",
                              className: _
                                ? "filter-toggle active"
                                : "filter-toggle",
                              onClick: () => H(!_),
                              children: "Offers",
                            }),
                          ],
                        }),
                      ],
                    }),
                    Y.length
                      ? y.jsx("div", {
                          "data-loc": "client/src/pages/Home.tsx:100",
                          className: "product-grid product-grid-shop",
                          children: Y.map((G) =>
                            y.jsx(
                              Tt,
                              {
                                "data-loc": "client/src/pages/Home.tsx:100",
                                product: G,
                              },
                              G.id,
                            ),
                          ),
                        })
                      : y.jsxs("div", {
                          "data-loc": "client/src/pages/Home.tsx:100",
                          className: "empty-state",
                          children: [
                            y.jsx(cf, {
                              "data-loc": "client/src/pages/Home.tsx:100",
                              size: 30,
                            }),
                            y.jsx("h3", {
                              "data-loc": "client/src/pages/Home.tsx:100",
                              children: "No products found.",
                            }),
                            y.jsx("p", {
                              "data-loc": "client/src/pages/Home.tsx:100",
                              children:
                                "Try another search or browse the full collection.",
                            }),
                            y.jsx("button", {
                              "data-loc": "client/src/pages/Home.tsx:100",
                              className: "primary-btn",
                              onClick: () => {
                                (c(""), d("All products"));
                              },
                              children: "Clear filters",
                            }),
                          ],
                        }),
                  ],
                })
              : y.jsx("main", {
                  "data-loc": "client/src/pages/Home.tsx:100",
                  className: "account-page container",
                  children: y.jsxs("div", {
                    "data-loc": "client/src/pages/Home.tsx:100",
                    className: "account-card",
                    children: [
                      y.jsx("div", {
                        "data-loc": "client/src/pages/Home.tsx:100",
                        className: "account-icon",
                        children: y.jsx($m, {
                          "data-loc": "client/src/pages/Home.tsx:100",
                        }),
                      }),
                      y.jsx("p", {
                        "data-loc": "client/src/pages/Home.tsx:100",
                        className: "eyebrow",
                        children: "Your Habibi account",
                      }),
                      y.jsx("h1", {
                        "data-loc": "client/src/pages/Home.tsx:100",
                        children: "Keep your essentials close.",
                      }),
                      y.jsx("p", {
                        "data-loc": "client/src/pages/Home.tsx:100",
                        children:
                          "Sign in to view orders, track delivery, save addresses, and manage your wishlist.",
                      }),
                      y.jsxs("button", {
                        "data-loc": "client/src/pages/Home.tsx:100",
                        className: "primary-btn",
                        onClick: () =>
                          ms.info("Account sign-in is ready to connect"),
                        children: [
                          "Sign in / create account ",
                          y.jsx(En, {
                            "data-loc": "client/src/pages/Home.tsx:100",
                            size: 17,
                          }),
                        ],
                      }),
                      y.jsxs("div", {
                        "data-loc": "client/src/pages/Home.tsx:100",
                        className: "tracking-box",
                        children: [
                          y.jsx("p", {
                            "data-loc": "client/src/pages/Home.tsx:100",
                            className: "eyebrow",
                            children: "Guest order tracking",
                          }),
                          y.jsx("input", {
                            "data-loc": "client/src/pages/Home.tsx:100",
                            value: U,
                            onChange: (G) => R(G.target.value),
                            placeholder: "Order ID · HAB-2026-000123",
                          }),
                          y.jsx("input", {
                            "data-loc": "client/src/pages/Home.tsx:100",
                            value: ie,
                            onChange: (G) => he(G.target.value),
                            placeholder: "Phone number",
                          }),
                          y.jsxs("button", {
                            "data-loc": "client/src/pages/Home.tsx:100",
                            className: "secondary-btn full",
                            onClick: () => {
                              const G = JSON.parse(
                                localStorage.getItem("habibi-last-order") ||
                                  "null",
                              );
                              Q(
                                G && G.id === U
                                  ? G.status
                                  : "No matching order found. Check your order ID and phone number.",
                              );
                            },
                            children: [
                              "Track order",
                              " ",
                              y.jsx(En, {
                                "data-loc": "client/src/pages/Home.tsx:100",
                                size: 16,
                              }),
                            ],
                          }),
                          S &&
                            y.jsx("p", {
                              "data-loc": "client/src/pages/Home.tsx:100",
                              className: "tracking-result",
                              children: S,
                            }),
                        ],
                      }),
                      y.jsx("p", {
                        "data-loc": "client/src/pages/Home.tsx:100",
                        className: "muted small",
                        children:
                          "Only your own order ID and phone number should be used for tracking.",
                      }),
                    ],
                  }),
                }),
          K &&
            y.jsx("div", {
              "data-loc": "client/src/pages/Home.tsx:100",
              className: "modal-backdrop",
              onClick: () => X(null),
              children: y.jsxs("div", {
                "data-loc": "client/src/pages/Home.tsx:100",
                className: "product-modal",
                onClick: (G) => G.stopPropagation(),
                children: [
                  y.jsx("button", {
                    "data-loc": "client/src/pages/Home.tsx:100",
                    className: "modal-close",
                    onClick: () => X(null),
                    children: y.jsx(ff, {
                      "data-loc": "client/src/pages/Home.tsx:100",
                    }),
                  }),
                  y.jsx("div", {
                    "data-loc": "client/src/pages/Home.tsx:100",
                    className: "modal-image",
                    children: y.jsx("img", {
                      "data-loc": "client/src/pages/Home.tsx:100",
                      src: encodeURI(K.image),
                      alt: K.name,
                      loading: "lazy",
                    }),
                  }),
                  y.jsxs("div", {
                    "data-loc": "client/src/pages/Home.tsx:100",
                    className: "modal-details",
                    children: [
                      y.jsxs("p", {
                        "data-loc": "client/src/pages/Home.tsx:100",
                        className: "eyebrow",
                        children: [K.brand, " · ", K.category],
                      }),
                      y.jsx("h2", {
                        "data-loc": "client/src/pages/Home.tsx:100",
                        children: K.name,
                      }),
                      y.jsxs("div", {
                        "data-loc": "client/src/pages/Home.tsx:100",
                        className: "rating",
                        children: [
                          y.jsx(uO, {
                            "data-loc": "client/src/pages/Home.tsx:100",
                            size: 15,
                            fill: "currentColor",
                          }),
                          " Quality checked ",
                          y.jsx("span", {
                            "data-loc": "client/src/pages/Home.tsx:100",
                            children: "·",
                          }),
                          " SKU ",
                          K.sku,
                        ],
                      }),
                      y.jsx("div", {
                        "data-loc": "client/src/pages/Home.tsx:100",
                        className: "modal-price",
                        children: Zt(K.price),
                      }),
                      y.jsx("p", {
                        "data-loc": "client/src/pages/Home.tsx:100",
                        children: K.description,
                      }),
                      y.jsxs("div", {
                        "data-loc": "client/src/pages/Home.tsx:100",
                        className: "stock-line",
                        children: [
                          y.jsx("i", {
                            "data-loc": "client/src/pages/Home.tsx:100",
                          }),
                          " In stock · ready to ship",
                        ],
                      }),
                      y.jsxs("div", {
                        "data-loc": "client/src/pages/Home.tsx:100",
                        className: "modal-actions",
                        children: [
                          y.jsxs("button", {
                            "data-loc": "client/src/pages/Home.tsx:100",
                            className: "primary-btn full",
                            onClick: () => {
                              (ot(K), X(null), B(!0));
                            },
                            children: [
                              "Add to bag ",
                              y.jsx(uf, {
                                "data-loc": "client/src/pages/Home.tsx:100",
                                size: 17,
                              }),
                            ],
                          }),
                          y.jsxs("button", {
                            "data-loc": "client/src/pages/Home.tsx:100",
                            className: "secondary-btn full",
                            onClick: () => {
                              (ot(K), X(null), s("checkout"));
                            },
                            children: [
                              "Buy now ",
                              y.jsx(En, {
                                "data-loc": "client/src/pages/Home.tsx:100",
                                size: 17,
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            }),
          O &&
            y.jsx("div", {
              "data-loc": "client/src/pages/Home.tsx:100",
              className: "drawer-backdrop",
              onClick: () => B(!1),
              children: y.jsxs("aside", {
                "data-loc": "client/src/pages/Home.tsx:100",
                className: "cart-drawer",
                onClick: (G) => G.stopPropagation(),
                children: [
                  y.jsxs("div", {
                    "data-loc": "client/src/pages/Home.tsx:100",
                    className: "drawer-head",
                    children: [
                      y.jsxs("div", {
                        "data-loc": "client/src/pages/Home.tsx:100",
                        children: [
                          y.jsx("p", {
                            "data-loc": "client/src/pages/Home.tsx:100",
                            className: "eyebrow",
                            children: "Your bag",
                          }),
                          y.jsxs("h2", {
                            "data-loc": "client/src/pages/Home.tsx:100",
                            children: [fe, " ", fe === 1 ? "item" : "items"],
                          }),
                        ],
                      }),
                      y.jsx("button", {
                        "data-loc": "client/src/pages/Home.tsx:100",
                        className: "modal-close",
                        onClick: () => B(!1),
                        children: y.jsx(ff, {
                          "data-loc": "client/src/pages/Home.tsx:100",
                        }),
                      }),
                    ],
                  }),
                  q.length
                    ? y.jsxs(y.Fragment, {
                        children: [
                          y.jsx("div", {
                            "data-loc": "client/src/pages/Home.tsx:100",
                            className: "drawer-items",
                            children: q.map((G) =>
                              y.jsxs(
                                "div",
                                {
                                  "data-loc": "client/src/pages/Home.tsx:100",
                                  className: "drawer-item",
                                  children: [
                                    y.jsx("img", {
                                      "data-loc":
                                        "client/src/pages/Home.tsx:100",
                                      src: encodeURI(G.product.image),
                                      alt: "",
                                      loading: "lazy",
                                    }),
                                    y.jsxs("div", {
                                      "data-loc":
                                        "client/src/pages/Home.tsx:100",
                                      className: "drawer-item-info",
                                      children: [
                                        y.jsx("strong", {
                                          "data-loc":
                                            "client/src/pages/Home.tsx:100",
                                          children: G.product.name,
                                        }),
                                        y.jsx("span", {
                                          "data-loc":
                                            "client/src/pages/Home.tsx:100",
                                          children: Zt(G.product.price),
                                        }),
                                        y.jsxs("div", {
                                          "data-loc":
                                            "client/src/pages/Home.tsx:100",
                                          className: "qty",
                                          children: [
                                            y.jsx("button", {
                                              "data-loc":
                                                "client/src/pages/Home.tsx:100",
                                              onClick: () =>
                                                at(G.product.id, -1),
                                              children: y.jsx(oO, {
                                                "data-loc":
                                                  "client/src/pages/Home.tsx:100",
                                                size: 13,
                                              }),
                                            }),
                                            y.jsx("b", {
                                              "data-loc":
                                                "client/src/pages/Home.tsx:100",
                                              children: G.quantity,
                                            }),
                                            y.jsx("button", {
                                              "data-loc":
                                                "client/src/pages/Home.tsx:100",
                                              onClick: () =>
                                                at(G.product.id, 1),
                                              children: y.jsx(e0, {
                                                "data-loc":
                                                  "client/src/pages/Home.tsx:100",
                                                size: 13,
                                              }),
                                            }),
                                            y.jsx("button", {
                                              "data-loc":
                                                "client/src/pages/Home.tsx:100",
                                              className: "remove",
                                              onClick: () =>
                                                F((se) =>
                                                  se.filter(
                                                    (we) =>
                                                      we.product.id !==
                                                      G.product.id,
                                                  ),
                                                ),
                                              children: y.jsx(fO, {
                                                "data-loc":
                                                  "client/src/pages/Home.tsx:100",
                                                size: 14,
                                              }),
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                  ],
                                },
                                G.product.id,
                              ),
                            ),
                          }),
                          y.jsxs("div", {
                            "data-loc": "client/src/pages/Home.tsx:100",
                            className: "drawer-bottom",
                            children: [
                              y.jsxs("div", {
                                "data-loc": "client/src/pages/Home.tsx:100",
                                className: "drawer-total",
                                children: [
                                  y.jsx("span", {
                                    "data-loc": "client/src/pages/Home.tsx:100",
                                    children: "Subtotal",
                                  }),
                                  y.jsx("strong", {
                                    "data-loc": "client/src/pages/Home.tsx:100",
                                    children: Zt(oe),
                                  }),
                                ],
                              }),
                              y.jsxs("div", {
                                "data-loc": "client/src/pages/Home.tsx:100",
                                className: "drawer-total drawer-line",
                                children: [
                                  y.jsx("span", {
                                    "data-loc": "client/src/pages/Home.tsx:100",
                                    children: "Discount",
                                  }),
                                  y.jsx("strong", {
                                    "data-loc": "client/src/pages/Home.tsx:100",
                                    children: be ? `−${Zt(be)}` : "—",
                                  }),
                                ],
                              }),
                              y.jsxs("div", {
                                "data-loc": "client/src/pages/Home.tsx:100",
                                className: "drawer-total drawer-line",
                                children: [
                                  y.jsx("span", {
                                    "data-loc": "client/src/pages/Home.tsx:100",
                                    children: "Delivery",
                                  }),
                                  y.jsx("strong", {
                                    "data-loc": "client/src/pages/Home.tsx:100",
                                    children: Oe ? Zt(Oe) : "Free",
                                  }),
                                ],
                              }),
                              y.jsxs("div", {
                                "data-loc": "client/src/pages/Home.tsx:100",
                                className: "drawer-total drawer-final",
                                children: [
                                  y.jsx("span", {
                                    "data-loc": "client/src/pages/Home.tsx:100",
                                    children: "Total",
                                  }),
                                  y.jsx("strong", {
                                    "data-loc": "client/src/pages/Home.tsx:100",
                                    children: Zt(Ie),
                                  }),
                                ],
                              }),
                              y.jsx("p", {
                                "data-loc": "client/src/pages/Home.tsx:100",
                                children:
                                  "Delivery is PKR 200 on orders of PKR 5,000 or less. Free delivery applies over PKR 5,000.",
                              }),
                              y.jsxs("button", {
                                "data-loc": "client/src/pages/Home.tsx:100",
                                className: "primary-btn full",
                                onClick: () => {
                                  (B(!1), s("checkout"));
                                },
                                children: [
                                  "Go to checkout ",
                                  y.jsx(En, {
                                    "data-loc": "client/src/pages/Home.tsx:100",
                                    size: 17,
                                  }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      })
                    : y.jsxs("div", {
                        "data-loc": "client/src/pages/Home.tsx:100",
                        className: "empty-cart",
                        children: [
                          y.jsx(uf, {
                            "data-loc": "client/src/pages/Home.tsx:100",
                            size: 34,
                          }),
                          y.jsx("h3", {
                            "data-loc": "client/src/pages/Home.tsx:100",
                            children: "Your bag is empty.",
                          }),
                          y.jsx("p", {
                            "data-loc": "client/src/pages/Home.tsx:100",
                            children:
                              "Find something useful for your everyday.",
                          }),
                          y.jsx("button", {
                            "data-loc": "client/src/pages/Home.tsx:100",
                            className: "primary-btn",
                            onClick: () => {
                              (B(!1), s("shop"));
                            },
                            children: "Start shopping",
                          }),
                        ],
                      }),
                ],
              }),
            }),
        ],
      });
}
function GO() {
  return y.jsxs(UO, {
    "data-loc": "client/src/App.tsx:12",
    children: [
      y.jsx(di, {
        "data-loc": "client/src/App.tsx:13",
        path: "/",
        component: io,
      }),
      y.jsx(di, {
        "data-loc": "client/src/App.tsx:14",
        path: "/shop",
        component: io,
      }),
      y.jsx(di, {
        "data-loc": "client/src/App.tsx:15",
        path: "/checkout",
        component: io,
      }),
      y.jsx(di, {
        "data-loc": "client/src/App.tsx:16",
        path: "/product/:slug",
        component: io,
      }),
      y.jsx(di, {
        "data-loc": "client/src/App.tsx:17",
        path: "/404",
        component: c0,
      }),
      y.jsx(di, { "data-loc": "client/src/App.tsx:19", component: c0 }),
    ],
  });
}
function YO() {
  return y.jsx(qO, {
    "data-loc": "client/src/App.tsx:31",
    children: y.jsx(LO, {
      "data-loc": "client/src/App.tsx:32",
      defaultTheme: "light",
      children: y.jsxs(Z_, {
        "data-loc": "client/src/App.tsx:36",
        children: [
          y.jsx(iS, { "data-loc": "client/src/App.tsx:37" }),
          y.jsx(GO, { "data-loc": "client/src/App.tsx:38" }),
        ],
      }),
    }),
  });
}
const KO = () => {
    const n = "https://manus.im",
      r = "8zQP4k6NLKrVmowNUb9Y2r",
      s = `${window.location.origin}/api/oauth/callback`,
      l = crypto.randomUUID();
    document.cookie = `${Pw}=${l}; Path=/; Max-Age=600; SameSite=None; Secure`;
    const c = Lw({ redirectUri: s, nonce: l }),
      f = new URL(`${n}/app-auth`);
    (f.searchParams.set("appId", r),
      f.searchParams.set("redirectUri", s),
      f.searchParams.set("state", c),
      f.searchParams.set("type", "signIn"),
      (window.location.href = f.toString()));
  },
  vo = new ax(),
  vv = (n) => {
    !(n instanceof Ss) || typeof window > "u" || !(n.message === qw) || KO();
  };
vo.getQueryCache().subscribe((n) => {
  if (n.type === "updated" && n.action.type === "error") {
    const r = n.query.state.error;
    (vv(r), console.error("[API Query Error]", r));
  }
});
vo.getMutationCache().subscribe((n) => {
  if (n.type === "updated" && n.action.type === "error") {
    const r = n.mutation.state.error;
    (vv(r), console.error("[API Mutation Error]", r));
  }
});
const VO = If.createClient({
  links: [
    fw({
      url: "/api/trpc",
      transformer: ia,
      headers() {
        try {
          const n = sessionStorage.getItem("manus-cookie");
          if (n) {
            const r = `${Uw}=`,
              l = n
                .split(";")
                .find((c) => c.trim().startsWith(r))
                ?.trim()
                .slice(r.length);
            if (l) return { Authorization: `Bearer ${l}` };
          }
        } catch {}
        return {};
      },
      fetch(n, r) {
        return globalThis.fetch(n, { ...(r ?? {}), credentials: "include" });
      },
    }),
  ],
});
Xw.createRoot(document.getElementById("root")).render(
  y.jsx(If.Provider, {
    "data-loc": "client/src/main.tsx:76",
    client: VO,
    queryClient: vo,
    children: y.jsx(ix, {
      "data-loc": "client/src/main.tsx:77",
      client: vo,
      children: y.jsx(YO, { "data-loc": "client/src/main.tsx:78" }),
    }),
  }),
);
