import { jsxs as z, Fragment as qe, jsx as a } from "react/jsx-runtime";
import * as m from "react";
import { forwardRef as Re, createElement as le, useRef as Xe, useState as ne, useEffect as Ke } from "react";
import * as M from "@radix-ui/react-alert-dialog";
import { Command as I } from "cmdk";
import * as b from "@radix-ui/react-dialog";
import * as h from "@radix-ui/react-context-menu";
import * as x from "@radix-ui/react-dropdown-menu";
import * as Z from "@radix-ui/react-hover-card";
import * as J from "@radix-ui/react-popover";
import * as V from "@radix-ui/react-tooltip";
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ze = (...e) => e.filter((o, t, r) => !!o && o.trim() !== "" && r.indexOf(o) === t).join(" ").trim();
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ze = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Je = (e) => e.replace(
  /^([A-Z])|[\s-_]+(\w)/g,
  (o, t, r) => r ? r.toUpperCase() : t.toLowerCase()
);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ye = (e) => {
  const o = Je(e);
  return o.charAt(0).toUpperCase() + o.slice(1);
};
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var Qe = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ye = (e) => {
  for (const o in e)
    if (o.startsWith("aria-") || o === "role" || o === "title")
      return !0;
  return !1;
};
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const eo = Re(
  ({
    color: e = "currentColor",
    size: o = 24,
    strokeWidth: t = 2,
    absoluteStrokeWidth: r,
    className: s = "",
    children: n,
    iconNode: d,
    ...l
  }, f) => le(
    "svg",
    {
      ref: f,
      ...Qe,
      width: o,
      height: o,
      stroke: e,
      strokeWidth: r ? Number(t) * 24 / Number(o) : t,
      className: ze("lucide", s),
      ...!n && !Ye(l) && { "aria-hidden": "true" },
      ...l
    },
    [
      ...d.map(([u, g]) => le(u, g)),
      ...Array.isArray(n) ? n : [n]
    ]
  )
);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const B = (e, o) => {
  const t = Re(
    ({ className: r, ...s }, n) => le(eo, {
      ref: n,
      iconNode: o,
      className: ze(
        `lucide-${Ze(ye(e))}`,
        `lucide-${e}`,
        r
      ),
      ...s
    })
  );
  return t.displayName = ye(e), t;
};
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const oo = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]], Ae = B("check", oo);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const to = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]], ro = B("chevron-down", to);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ao = [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]], Me = B("chevron-right", ao);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const no = [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]], so = B("chevron-up", no);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const lo = [["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]], Ie = B("circle", lo);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const io = [
  ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
], co = B("search", io);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const po = [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
], Te = B("x", po);
function Pe(e) {
  var o, t, r = "";
  if (typeof e == "string" || typeof e == "number") r += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var s = e.length;
    for (o = 0; o < s; o++) e[o] && (t = Pe(e[o])) && (r && (r += " "), r += t);
  } else for (t in e) e[t] && (r && (r += " "), r += t);
  return r;
}
function De() {
  for (var e, o, t = 0, r = "", s = arguments.length; t < s; t++) (e = arguments[t]) && (o = Pe(e)) && (r && (r += " "), r += o);
  return r;
}
const de = "-", mo = (e) => {
  const o = fo(e), {
    conflictingClassGroups: t,
    conflictingClassGroupModifiers: r
  } = e;
  return {
    getClassGroupId: (d) => {
      const l = d.split(de);
      return l[0] === "" && l.length !== 1 && l.shift(), _e(l, o) || uo(d);
    },
    getConflictingClassGroupIds: (d, l) => {
      const f = t[d] || [];
      return l && r[d] ? [...f, ...r[d]] : f;
    }
  };
}, _e = (e, o) => {
  var d;
  if (e.length === 0)
    return o.classGroupId;
  const t = e[0], r = o.nextPart.get(t), s = r ? _e(e.slice(1), r) : void 0;
  if (s)
    return s;
  if (o.validators.length === 0)
    return;
  const n = e.join(de);
  return (d = o.validators.find(({
    validator: l
  }) => l(n))) == null ? void 0 : d.classGroupId;
}, ve = /^\[(.+)\]$/, uo = (e) => {
  if (ve.test(e)) {
    const o = ve.exec(e)[1], t = o == null ? void 0 : o.substring(0, o.indexOf(":"));
    if (t)
      return "arbitrary.." + t;
  }
}, fo = (e) => {
  const {
    theme: o,
    prefix: t
  } = e, r = {
    nextPart: /* @__PURE__ */ new Map(),
    validators: []
  };
  return bo(Object.entries(e.classGroups), t).forEach(([n, d]) => {
    ie(d, r, n, o);
  }), r;
}, ie = (e, o, t, r) => {
  e.forEach((s) => {
    if (typeof s == "string") {
      const n = s === "" ? o : he(o, s);
      n.classGroupId = t;
      return;
    }
    if (typeof s == "function") {
      if (go(s)) {
        ie(s(r), o, t, r);
        return;
      }
      o.validators.push({
        validator: s,
        classGroupId: t
      });
      return;
    }
    Object.entries(s).forEach(([n, d]) => {
      ie(d, he(o, n), t, r);
    });
  });
}, he = (e, o) => {
  let t = e;
  return o.split(de).forEach((r) => {
    t.nextPart.has(r) || t.nextPart.set(r, {
      nextPart: /* @__PURE__ */ new Map(),
      validators: []
    }), t = t.nextPart.get(r);
  }), t;
}, go = (e) => e.isThemeGetter, bo = (e, o) => o ? e.map(([t, r]) => {
  const s = r.map((n) => typeof n == "string" ? o + n : typeof n == "object" ? Object.fromEntries(Object.entries(n).map(([d, l]) => [o + d, l])) : n);
  return [t, s];
}) : e, yo = (e) => {
  if (e < 1)
    return {
      get: () => {
      },
      set: () => {
      }
    };
  let o = 0, t = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map();
  const s = (n, d) => {
    t.set(n, d), o++, o > e && (o = 0, r = t, t = /* @__PURE__ */ new Map());
  };
  return {
    get(n) {
      let d = t.get(n);
      if (d !== void 0)
        return d;
      if ((d = r.get(n)) !== void 0)
        return s(n, d), d;
    },
    set(n, d) {
      t.has(n) ? t.set(n, d) : s(n, d);
    }
  };
}, Ge = "!", vo = (e) => {
  const {
    separator: o,
    experimentalParseClassName: t
  } = e, r = o.length === 1, s = o[0], n = o.length, d = (l) => {
    const f = [];
    let u = 0, g = 0, C;
    for (let y = 0; y < l.length; y++) {
      let A = l[y];
      if (u === 0) {
        if (A === s && (r || l.slice(y, y + n) === o)) {
          f.push(l.slice(g, y)), g = y + n;
          continue;
        }
        if (A === "/") {
          C = y;
          continue;
        }
      }
      A === "[" ? u++ : A === "]" && u--;
    }
    const N = f.length === 0 ? l : l.substring(g), _ = N.startsWith(Ge), P = _ ? N.substring(1) : N, k = C && C > g ? C - g : void 0;
    return {
      modifiers: f,
      hasImportantModifier: _,
      baseClassName: P,
      maybePostfixModifierPosition: k
    };
  };
  return t ? (l) => t({
    className: l,
    parseClassName: d
  }) : d;
}, ho = (e) => {
  if (e.length <= 1)
    return e;
  const o = [];
  let t = [];
  return e.forEach((r) => {
    r[0] === "[" ? (o.push(...t.sort(), r), t = []) : t.push(r);
  }), o.push(...t.sort()), o;
}, xo = (e) => ({
  cache: yo(e.cacheSize),
  parseClassName: vo(e),
  ...mo(e)
}), wo = /\s+/, No = (e, o) => {
  const {
    parseClassName: t,
    getClassGroupId: r,
    getConflictingClassGroupIds: s
  } = o, n = [], d = e.trim().split(wo);
  let l = "";
  for (let f = d.length - 1; f >= 0; f -= 1) {
    const u = d[f], {
      modifiers: g,
      hasImportantModifier: C,
      baseClassName: N,
      maybePostfixModifierPosition: _
    } = t(u);
    let P = !!_, k = r(P ? N.substring(0, _) : N);
    if (!k) {
      if (!P) {
        l = u + (l.length > 0 ? " " + l : l);
        continue;
      }
      if (k = r(N), !k) {
        l = u + (l.length > 0 ? " " + l : l);
        continue;
      }
      P = !1;
    }
    const y = ho(g).join(":"), A = C ? y + Ge : y, D = A + k;
    if (n.includes(D))
      continue;
    n.push(D);
    const H = s(k, P);
    for (let L = 0; L < H.length; ++L) {
      const Q = H[L];
      n.push(A + Q);
    }
    l = u + (l.length > 0 ? " " + l : l);
  }
  return l;
};
function Co() {
  let e = 0, o, t, r = "";
  for (; e < arguments.length; )
    (o = arguments[e++]) && (t = Ee(o)) && (r && (r += " "), r += t);
  return r;
}
const Ee = (e) => {
  if (typeof e == "string")
    return e;
  let o, t = "";
  for (let r = 0; r < e.length; r++)
    e[r] && (o = Ee(e[r])) && (t && (t += " "), t += o);
  return t;
};
function xe(e, ...o) {
  let t, r, s, n = d;
  function d(f) {
    const u = o.reduce((g, C) => C(g), e());
    return t = xo(u), r = t.cache.get, s = t.cache.set, n = l, l(f);
  }
  function l(f) {
    const u = r(f);
    if (u)
      return u;
    const g = No(f, t);
    return s(f, g), g;
  }
  return function() {
    return n(Co.apply(null, arguments));
  };
}
const v = (e) => {
  const o = (t) => t[e] || [];
  return o.isThemeGetter = !0, o;
}, je = /^\[(?:([a-z-]+):)?(.+)\]$/i, ko = /^\d+\/\d+$/, So = /* @__PURE__ */ new Set(["px", "full", "screen"]), Ro = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, zo = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, Ao = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/, Mo = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, Io = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, E = (e) => $(e) || So.has(e) || ko.test(e), j = (e) => U(e, "length", Fo), $ = (e) => !!e && !Number.isNaN(Number(e)), se = (e) => U(e, "number", $), q = (e) => !!e && Number.isInteger(Number(e)), To = (e) => e.endsWith("%") && $(e.slice(0, -1)), p = (e) => je.test(e), F = (e) => Ro.test(e), Po = /* @__PURE__ */ new Set(["length", "size", "percentage"]), Do = (e) => U(e, Po, Fe), _o = (e) => U(e, "position", Fe), Go = /* @__PURE__ */ new Set(["image", "url"]), Eo = (e) => U(e, Go, Bo), jo = (e) => U(e, "", Lo), X = () => !0, U = (e, o, t) => {
  const r = je.exec(e);
  return r ? r[1] ? typeof o == "string" ? r[1] === o : o.has(r[1]) : t(r[2]) : !1;
}, Fo = (e) => (
  // `colorFunctionRegex` check is necessary because color functions can have percentages in them which which would be incorrectly classified as lengths.
  // For example, `hsl(0 0% 0%)` would be classified as a length without this check.
  // I could also use lookbehind assertion in `lengthUnitRegex` but that isn't supported widely enough.
  zo.test(e) && !Ao.test(e)
), Fe = () => !1, Lo = (e) => Mo.test(e), Bo = (e) => Io.test(e), we = () => {
  const e = v("colors"), o = v("spacing"), t = v("blur"), r = v("brightness"), s = v("borderColor"), n = v("borderRadius"), d = v("borderSpacing"), l = v("borderWidth"), f = v("contrast"), u = v("grayscale"), g = v("hueRotate"), C = v("invert"), N = v("gap"), _ = v("gradientColorStops"), P = v("gradientColorStopPositions"), k = v("inset"), y = v("margin"), A = v("opacity"), D = v("padding"), H = v("saturate"), L = v("scale"), Q = v("sepia"), ce = v("skew"), pe = v("space"), me = v("translate"), oe = () => ["auto", "contain", "none"], te = () => ["auto", "hidden", "clip", "visible", "scroll"], re = () => ["auto", p, o], w = () => [p, o], ue = () => ["", E, j], Y = () => ["auto", $, p], fe = () => ["bottom", "center", "left", "left-bottom", "left-top", "right", "right-bottom", "right-top", "top"], ee = () => ["solid", "dashed", "dotted", "double", "none"], ge = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], ae = () => ["start", "end", "center", "between", "around", "evenly", "stretch"], W = () => ["", "0", p], be = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], G = () => [$, p];
  return {
    cacheSize: 500,
    separator: ":",
    theme: {
      colors: [X],
      spacing: [E, j],
      blur: ["none", "", F, p],
      brightness: G(),
      borderColor: [e],
      borderRadius: ["none", "", "full", F, p],
      borderSpacing: w(),
      borderWidth: ue(),
      contrast: G(),
      grayscale: W(),
      hueRotate: G(),
      invert: W(),
      gap: w(),
      gradientColorStops: [e],
      gradientColorStopPositions: [To, j],
      inset: re(),
      margin: re(),
      opacity: G(),
      padding: w(),
      saturate: G(),
      scale: G(),
      sepia: W(),
      skew: G(),
      space: w(),
      translate: w()
    },
    classGroups: {
      // Layout
      /**
       * Aspect Ratio
       * @see https://tailwindcss.com/docs/aspect-ratio
       */
      aspect: [{
        aspect: ["auto", "square", "video", p]
      }],
      /**
       * Container
       * @see https://tailwindcss.com/docs/container
       */
      container: ["container"],
      /**
       * Columns
       * @see https://tailwindcss.com/docs/columns
       */
      columns: [{
        columns: [F]
      }],
      /**
       * Break After
       * @see https://tailwindcss.com/docs/break-after
       */
      "break-after": [{
        "break-after": be()
      }],
      /**
       * Break Before
       * @see https://tailwindcss.com/docs/break-before
       */
      "break-before": [{
        "break-before": be()
      }],
      /**
       * Break Inside
       * @see https://tailwindcss.com/docs/break-inside
       */
      "break-inside": [{
        "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"]
      }],
      /**
       * Box Decoration Break
       * @see https://tailwindcss.com/docs/box-decoration-break
       */
      "box-decoration": [{
        "box-decoration": ["slice", "clone"]
      }],
      /**
       * Box Sizing
       * @see https://tailwindcss.com/docs/box-sizing
       */
      box: [{
        box: ["border", "content"]
      }],
      /**
       * Display
       * @see https://tailwindcss.com/docs/display
       */
      display: ["block", "inline-block", "inline", "flex", "inline-flex", "table", "inline-table", "table-caption", "table-cell", "table-column", "table-column-group", "table-footer-group", "table-header-group", "table-row-group", "table-row", "flow-root", "grid", "inline-grid", "contents", "list-item", "hidden"],
      /**
       * Floats
       * @see https://tailwindcss.com/docs/float
       */
      float: [{
        float: ["right", "left", "none", "start", "end"]
      }],
      /**
       * Clear
       * @see https://tailwindcss.com/docs/clear
       */
      clear: [{
        clear: ["left", "right", "both", "none", "start", "end"]
      }],
      /**
       * Isolation
       * @see https://tailwindcss.com/docs/isolation
       */
      isolation: ["isolate", "isolation-auto"],
      /**
       * Object Fit
       * @see https://tailwindcss.com/docs/object-fit
       */
      "object-fit": [{
        object: ["contain", "cover", "fill", "none", "scale-down"]
      }],
      /**
       * Object Position
       * @see https://tailwindcss.com/docs/object-position
       */
      "object-position": [{
        object: [...fe(), p]
      }],
      /**
       * Overflow
       * @see https://tailwindcss.com/docs/overflow
       */
      overflow: [{
        overflow: te()
      }],
      /**
       * Overflow X
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-x": [{
        "overflow-x": te()
      }],
      /**
       * Overflow Y
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-y": [{
        "overflow-y": te()
      }],
      /**
       * Overscroll Behavior
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      overscroll: [{
        overscroll: oe()
      }],
      /**
       * Overscroll Behavior X
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-x": [{
        "overscroll-x": oe()
      }],
      /**
       * Overscroll Behavior Y
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-y": [{
        "overscroll-y": oe()
      }],
      /**
       * Position
       * @see https://tailwindcss.com/docs/position
       */
      position: ["static", "fixed", "absolute", "relative", "sticky"],
      /**
       * Top / Right / Bottom / Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      inset: [{
        inset: [k]
      }],
      /**
       * Right / Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-x": [{
        "inset-x": [k]
      }],
      /**
       * Top / Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-y": [{
        "inset-y": [k]
      }],
      /**
       * Start
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      start: [{
        start: [k]
      }],
      /**
       * End
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      end: [{
        end: [k]
      }],
      /**
       * Top
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      top: [{
        top: [k]
      }],
      /**
       * Right
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      right: [{
        right: [k]
      }],
      /**
       * Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      bottom: [{
        bottom: [k]
      }],
      /**
       * Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      left: [{
        left: [k]
      }],
      /**
       * Visibility
       * @see https://tailwindcss.com/docs/visibility
       */
      visibility: ["visible", "invisible", "collapse"],
      /**
       * Z-Index
       * @see https://tailwindcss.com/docs/z-index
       */
      z: [{
        z: ["auto", q, p]
      }],
      // Flexbox and Grid
      /**
       * Flex Basis
       * @see https://tailwindcss.com/docs/flex-basis
       */
      basis: [{
        basis: re()
      }],
      /**
       * Flex Direction
       * @see https://tailwindcss.com/docs/flex-direction
       */
      "flex-direction": [{
        flex: ["row", "row-reverse", "col", "col-reverse"]
      }],
      /**
       * Flex Wrap
       * @see https://tailwindcss.com/docs/flex-wrap
       */
      "flex-wrap": [{
        flex: ["wrap", "wrap-reverse", "nowrap"]
      }],
      /**
       * Flex
       * @see https://tailwindcss.com/docs/flex
       */
      flex: [{
        flex: ["1", "auto", "initial", "none", p]
      }],
      /**
       * Flex Grow
       * @see https://tailwindcss.com/docs/flex-grow
       */
      grow: [{
        grow: W()
      }],
      /**
       * Flex Shrink
       * @see https://tailwindcss.com/docs/flex-shrink
       */
      shrink: [{
        shrink: W()
      }],
      /**
       * Order
       * @see https://tailwindcss.com/docs/order
       */
      order: [{
        order: ["first", "last", "none", q, p]
      }],
      /**
       * Grid Template Columns
       * @see https://tailwindcss.com/docs/grid-template-columns
       */
      "grid-cols": [{
        "grid-cols": [X]
      }],
      /**
       * Grid Column Start / End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start-end": [{
        col: ["auto", {
          span: ["full", q, p]
        }, p]
      }],
      /**
       * Grid Column Start
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start": [{
        "col-start": Y()
      }],
      /**
       * Grid Column End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-end": [{
        "col-end": Y()
      }],
      /**
       * Grid Template Rows
       * @see https://tailwindcss.com/docs/grid-template-rows
       */
      "grid-rows": [{
        "grid-rows": [X]
      }],
      /**
       * Grid Row Start / End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start-end": [{
        row: ["auto", {
          span: [q, p]
        }, p]
      }],
      /**
       * Grid Row Start
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start": [{
        "row-start": Y()
      }],
      /**
       * Grid Row End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-end": [{
        "row-end": Y()
      }],
      /**
       * Grid Auto Flow
       * @see https://tailwindcss.com/docs/grid-auto-flow
       */
      "grid-flow": [{
        "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"]
      }],
      /**
       * Grid Auto Columns
       * @see https://tailwindcss.com/docs/grid-auto-columns
       */
      "auto-cols": [{
        "auto-cols": ["auto", "min", "max", "fr", p]
      }],
      /**
       * Grid Auto Rows
       * @see https://tailwindcss.com/docs/grid-auto-rows
       */
      "auto-rows": [{
        "auto-rows": ["auto", "min", "max", "fr", p]
      }],
      /**
       * Gap
       * @see https://tailwindcss.com/docs/gap
       */
      gap: [{
        gap: [N]
      }],
      /**
       * Gap X
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-x": [{
        "gap-x": [N]
      }],
      /**
       * Gap Y
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-y": [{
        "gap-y": [N]
      }],
      /**
       * Justify Content
       * @see https://tailwindcss.com/docs/justify-content
       */
      "justify-content": [{
        justify: ["normal", ...ae()]
      }],
      /**
       * Justify Items
       * @see https://tailwindcss.com/docs/justify-items
       */
      "justify-items": [{
        "justify-items": ["start", "end", "center", "stretch"]
      }],
      /**
       * Justify Self
       * @see https://tailwindcss.com/docs/justify-self
       */
      "justify-self": [{
        "justify-self": ["auto", "start", "end", "center", "stretch"]
      }],
      /**
       * Align Content
       * @see https://tailwindcss.com/docs/align-content
       */
      "align-content": [{
        content: ["normal", ...ae(), "baseline"]
      }],
      /**
       * Align Items
       * @see https://tailwindcss.com/docs/align-items
       */
      "align-items": [{
        items: ["start", "end", "center", "baseline", "stretch"]
      }],
      /**
       * Align Self
       * @see https://tailwindcss.com/docs/align-self
       */
      "align-self": [{
        self: ["auto", "start", "end", "center", "stretch", "baseline"]
      }],
      /**
       * Place Content
       * @see https://tailwindcss.com/docs/place-content
       */
      "place-content": [{
        "place-content": [...ae(), "baseline"]
      }],
      /**
       * Place Items
       * @see https://tailwindcss.com/docs/place-items
       */
      "place-items": [{
        "place-items": ["start", "end", "center", "baseline", "stretch"]
      }],
      /**
       * Place Self
       * @see https://tailwindcss.com/docs/place-self
       */
      "place-self": [{
        "place-self": ["auto", "start", "end", "center", "stretch"]
      }],
      // Spacing
      /**
       * Padding
       * @see https://tailwindcss.com/docs/padding
       */
      p: [{
        p: [D]
      }],
      /**
       * Padding X
       * @see https://tailwindcss.com/docs/padding
       */
      px: [{
        px: [D]
      }],
      /**
       * Padding Y
       * @see https://tailwindcss.com/docs/padding
       */
      py: [{
        py: [D]
      }],
      /**
       * Padding Start
       * @see https://tailwindcss.com/docs/padding
       */
      ps: [{
        ps: [D]
      }],
      /**
       * Padding End
       * @see https://tailwindcss.com/docs/padding
       */
      pe: [{
        pe: [D]
      }],
      /**
       * Padding Top
       * @see https://tailwindcss.com/docs/padding
       */
      pt: [{
        pt: [D]
      }],
      /**
       * Padding Right
       * @see https://tailwindcss.com/docs/padding
       */
      pr: [{
        pr: [D]
      }],
      /**
       * Padding Bottom
       * @see https://tailwindcss.com/docs/padding
       */
      pb: [{
        pb: [D]
      }],
      /**
       * Padding Left
       * @see https://tailwindcss.com/docs/padding
       */
      pl: [{
        pl: [D]
      }],
      /**
       * Margin
       * @see https://tailwindcss.com/docs/margin
       */
      m: [{
        m: [y]
      }],
      /**
       * Margin X
       * @see https://tailwindcss.com/docs/margin
       */
      mx: [{
        mx: [y]
      }],
      /**
       * Margin Y
       * @see https://tailwindcss.com/docs/margin
       */
      my: [{
        my: [y]
      }],
      /**
       * Margin Start
       * @see https://tailwindcss.com/docs/margin
       */
      ms: [{
        ms: [y]
      }],
      /**
       * Margin End
       * @see https://tailwindcss.com/docs/margin
       */
      me: [{
        me: [y]
      }],
      /**
       * Margin Top
       * @see https://tailwindcss.com/docs/margin
       */
      mt: [{
        mt: [y]
      }],
      /**
       * Margin Right
       * @see https://tailwindcss.com/docs/margin
       */
      mr: [{
        mr: [y]
      }],
      /**
       * Margin Bottom
       * @see https://tailwindcss.com/docs/margin
       */
      mb: [{
        mb: [y]
      }],
      /**
       * Margin Left
       * @see https://tailwindcss.com/docs/margin
       */
      ml: [{
        ml: [y]
      }],
      /**
       * Space Between X
       * @see https://tailwindcss.com/docs/space
       */
      "space-x": [{
        "space-x": [pe]
      }],
      /**
       * Space Between X Reverse
       * @see https://tailwindcss.com/docs/space
       */
      "space-x-reverse": ["space-x-reverse"],
      /**
       * Space Between Y
       * @see https://tailwindcss.com/docs/space
       */
      "space-y": [{
        "space-y": [pe]
      }],
      /**
       * Space Between Y Reverse
       * @see https://tailwindcss.com/docs/space
       */
      "space-y-reverse": ["space-y-reverse"],
      // Sizing
      /**
       * Width
       * @see https://tailwindcss.com/docs/width
       */
      w: [{
        w: ["auto", "min", "max", "fit", "svw", "lvw", "dvw", p, o]
      }],
      /**
       * Min-Width
       * @see https://tailwindcss.com/docs/min-width
       */
      "min-w": [{
        "min-w": [p, o, "min", "max", "fit"]
      }],
      /**
       * Max-Width
       * @see https://tailwindcss.com/docs/max-width
       */
      "max-w": [{
        "max-w": [p, o, "none", "full", "min", "max", "fit", "prose", {
          screen: [F]
        }, F]
      }],
      /**
       * Height
       * @see https://tailwindcss.com/docs/height
       */
      h: [{
        h: [p, o, "auto", "min", "max", "fit", "svh", "lvh", "dvh"]
      }],
      /**
       * Min-Height
       * @see https://tailwindcss.com/docs/min-height
       */
      "min-h": [{
        "min-h": [p, o, "min", "max", "fit", "svh", "lvh", "dvh"]
      }],
      /**
       * Max-Height
       * @see https://tailwindcss.com/docs/max-height
       */
      "max-h": [{
        "max-h": [p, o, "min", "max", "fit", "svh", "lvh", "dvh"]
      }],
      /**
       * Size
       * @see https://tailwindcss.com/docs/size
       */
      size: [{
        size: [p, o, "auto", "min", "max", "fit"]
      }],
      // Typography
      /**
       * Font Size
       * @see https://tailwindcss.com/docs/font-size
       */
      "font-size": [{
        text: ["base", F, j]
      }],
      /**
       * Font Smoothing
       * @see https://tailwindcss.com/docs/font-smoothing
       */
      "font-smoothing": ["antialiased", "subpixel-antialiased"],
      /**
       * Font Style
       * @see https://tailwindcss.com/docs/font-style
       */
      "font-style": ["italic", "not-italic"],
      /**
       * Font Weight
       * @see https://tailwindcss.com/docs/font-weight
       */
      "font-weight": [{
        font: ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black", se]
      }],
      /**
       * Font Family
       * @see https://tailwindcss.com/docs/font-family
       */
      "font-family": [{
        font: [X]
      }],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-normal": ["normal-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-ordinal": ["ordinal"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-slashed-zero": ["slashed-zero"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-figure": ["lining-nums", "oldstyle-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-spacing": ["proportional-nums", "tabular-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
      /**
       * Letter Spacing
       * @see https://tailwindcss.com/docs/letter-spacing
       */
      tracking: [{
        tracking: ["tighter", "tight", "normal", "wide", "wider", "widest", p]
      }],
      /**
       * Line Clamp
       * @see https://tailwindcss.com/docs/line-clamp
       */
      "line-clamp": [{
        "line-clamp": ["none", $, se]
      }],
      /**
       * Line Height
       * @see https://tailwindcss.com/docs/line-height
       */
      leading: [{
        leading: ["none", "tight", "snug", "normal", "relaxed", "loose", E, p]
      }],
      /**
       * List Style Image
       * @see https://tailwindcss.com/docs/list-style-image
       */
      "list-image": [{
        "list-image": ["none", p]
      }],
      /**
       * List Style Type
       * @see https://tailwindcss.com/docs/list-style-type
       */
      "list-style-type": [{
        list: ["none", "disc", "decimal", p]
      }],
      /**
       * List Style Position
       * @see https://tailwindcss.com/docs/list-style-position
       */
      "list-style-position": [{
        list: ["inside", "outside"]
      }],
      /**
       * Placeholder Color
       * @deprecated since Tailwind CSS v3.0.0
       * @see https://tailwindcss.com/docs/placeholder-color
       */
      "placeholder-color": [{
        placeholder: [e]
      }],
      /**
       * Placeholder Opacity
       * @see https://tailwindcss.com/docs/placeholder-opacity
       */
      "placeholder-opacity": [{
        "placeholder-opacity": [A]
      }],
      /**
       * Text Alignment
       * @see https://tailwindcss.com/docs/text-align
       */
      "text-alignment": [{
        text: ["left", "center", "right", "justify", "start", "end"]
      }],
      /**
       * Text Color
       * @see https://tailwindcss.com/docs/text-color
       */
      "text-color": [{
        text: [e]
      }],
      /**
       * Text Opacity
       * @see https://tailwindcss.com/docs/text-opacity
       */
      "text-opacity": [{
        "text-opacity": [A]
      }],
      /**
       * Text Decoration
       * @see https://tailwindcss.com/docs/text-decoration
       */
      "text-decoration": ["underline", "overline", "line-through", "no-underline"],
      /**
       * Text Decoration Style
       * @see https://tailwindcss.com/docs/text-decoration-style
       */
      "text-decoration-style": [{
        decoration: [...ee(), "wavy"]
      }],
      /**
       * Text Decoration Thickness
       * @see https://tailwindcss.com/docs/text-decoration-thickness
       */
      "text-decoration-thickness": [{
        decoration: ["auto", "from-font", E, j]
      }],
      /**
       * Text Underline Offset
       * @see https://tailwindcss.com/docs/text-underline-offset
       */
      "underline-offset": [{
        "underline-offset": ["auto", E, p]
      }],
      /**
       * Text Decoration Color
       * @see https://tailwindcss.com/docs/text-decoration-color
       */
      "text-decoration-color": [{
        decoration: [e]
      }],
      /**
       * Text Transform
       * @see https://tailwindcss.com/docs/text-transform
       */
      "text-transform": ["uppercase", "lowercase", "capitalize", "normal-case"],
      /**
       * Text Overflow
       * @see https://tailwindcss.com/docs/text-overflow
       */
      "text-overflow": ["truncate", "text-ellipsis", "text-clip"],
      /**
       * Text Wrap
       * @see https://tailwindcss.com/docs/text-wrap
       */
      "text-wrap": [{
        text: ["wrap", "nowrap", "balance", "pretty"]
      }],
      /**
       * Text Indent
       * @see https://tailwindcss.com/docs/text-indent
       */
      indent: [{
        indent: w()
      }],
      /**
       * Vertical Alignment
       * @see https://tailwindcss.com/docs/vertical-align
       */
      "vertical-align": [{
        align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", p]
      }],
      /**
       * Whitespace
       * @see https://tailwindcss.com/docs/whitespace
       */
      whitespace: [{
        whitespace: ["normal", "nowrap", "pre", "pre-line", "pre-wrap", "break-spaces"]
      }],
      /**
       * Word Break
       * @see https://tailwindcss.com/docs/word-break
       */
      break: [{
        break: ["normal", "words", "all", "keep"]
      }],
      /**
       * Hyphens
       * @see https://tailwindcss.com/docs/hyphens
       */
      hyphens: [{
        hyphens: ["none", "manual", "auto"]
      }],
      /**
       * Content
       * @see https://tailwindcss.com/docs/content
       */
      content: [{
        content: ["none", p]
      }],
      // Backgrounds
      /**
       * Background Attachment
       * @see https://tailwindcss.com/docs/background-attachment
       */
      "bg-attachment": [{
        bg: ["fixed", "local", "scroll"]
      }],
      /**
       * Background Clip
       * @see https://tailwindcss.com/docs/background-clip
       */
      "bg-clip": [{
        "bg-clip": ["border", "padding", "content", "text"]
      }],
      /**
       * Background Opacity
       * @deprecated since Tailwind CSS v3.0.0
       * @see https://tailwindcss.com/docs/background-opacity
       */
      "bg-opacity": [{
        "bg-opacity": [A]
      }],
      /**
       * Background Origin
       * @see https://tailwindcss.com/docs/background-origin
       */
      "bg-origin": [{
        "bg-origin": ["border", "padding", "content"]
      }],
      /**
       * Background Position
       * @see https://tailwindcss.com/docs/background-position
       */
      "bg-position": [{
        bg: [...fe(), _o]
      }],
      /**
       * Background Repeat
       * @see https://tailwindcss.com/docs/background-repeat
       */
      "bg-repeat": [{
        bg: ["no-repeat", {
          repeat: ["", "x", "y", "round", "space"]
        }]
      }],
      /**
       * Background Size
       * @see https://tailwindcss.com/docs/background-size
       */
      "bg-size": [{
        bg: ["auto", "cover", "contain", Do]
      }],
      /**
       * Background Image
       * @see https://tailwindcss.com/docs/background-image
       */
      "bg-image": [{
        bg: ["none", {
          "gradient-to": ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
        }, Eo]
      }],
      /**
       * Background Color
       * @see https://tailwindcss.com/docs/background-color
       */
      "bg-color": [{
        bg: [e]
      }],
      /**
       * Gradient Color Stops From Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from-pos": [{
        from: [P]
      }],
      /**
       * Gradient Color Stops Via Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via-pos": [{
        via: [P]
      }],
      /**
       * Gradient Color Stops To Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to-pos": [{
        to: [P]
      }],
      /**
       * Gradient Color Stops From
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from": [{
        from: [_]
      }],
      /**
       * Gradient Color Stops Via
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via": [{
        via: [_]
      }],
      /**
       * Gradient Color Stops To
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to": [{
        to: [_]
      }],
      // Borders
      /**
       * Border Radius
       * @see https://tailwindcss.com/docs/border-radius
       */
      rounded: [{
        rounded: [n]
      }],
      /**
       * Border Radius Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-s": [{
        "rounded-s": [n]
      }],
      /**
       * Border Radius End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-e": [{
        "rounded-e": [n]
      }],
      /**
       * Border Radius Top
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-t": [{
        "rounded-t": [n]
      }],
      /**
       * Border Radius Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-r": [{
        "rounded-r": [n]
      }],
      /**
       * Border Radius Bottom
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-b": [{
        "rounded-b": [n]
      }],
      /**
       * Border Radius Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-l": [{
        "rounded-l": [n]
      }],
      /**
       * Border Radius Start Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ss": [{
        "rounded-ss": [n]
      }],
      /**
       * Border Radius Start End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-se": [{
        "rounded-se": [n]
      }],
      /**
       * Border Radius End End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ee": [{
        "rounded-ee": [n]
      }],
      /**
       * Border Radius End Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-es": [{
        "rounded-es": [n]
      }],
      /**
       * Border Radius Top Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tl": [{
        "rounded-tl": [n]
      }],
      /**
       * Border Radius Top Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tr": [{
        "rounded-tr": [n]
      }],
      /**
       * Border Radius Bottom Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-br": [{
        "rounded-br": [n]
      }],
      /**
       * Border Radius Bottom Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-bl": [{
        "rounded-bl": [n]
      }],
      /**
       * Border Width
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w": [{
        border: [l]
      }],
      /**
       * Border Width X
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-x": [{
        "border-x": [l]
      }],
      /**
       * Border Width Y
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-y": [{
        "border-y": [l]
      }],
      /**
       * Border Width Start
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-s": [{
        "border-s": [l]
      }],
      /**
       * Border Width End
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-e": [{
        "border-e": [l]
      }],
      /**
       * Border Width Top
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-t": [{
        "border-t": [l]
      }],
      /**
       * Border Width Right
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-r": [{
        "border-r": [l]
      }],
      /**
       * Border Width Bottom
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-b": [{
        "border-b": [l]
      }],
      /**
       * Border Width Left
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-l": [{
        "border-l": [l]
      }],
      /**
       * Border Opacity
       * @see https://tailwindcss.com/docs/border-opacity
       */
      "border-opacity": [{
        "border-opacity": [A]
      }],
      /**
       * Border Style
       * @see https://tailwindcss.com/docs/border-style
       */
      "border-style": [{
        border: [...ee(), "hidden"]
      }],
      /**
       * Divide Width X
       * @see https://tailwindcss.com/docs/divide-width
       */
      "divide-x": [{
        "divide-x": [l]
      }],
      /**
       * Divide Width X Reverse
       * @see https://tailwindcss.com/docs/divide-width
       */
      "divide-x-reverse": ["divide-x-reverse"],
      /**
       * Divide Width Y
       * @see https://tailwindcss.com/docs/divide-width
       */
      "divide-y": [{
        "divide-y": [l]
      }],
      /**
       * Divide Width Y Reverse
       * @see https://tailwindcss.com/docs/divide-width
       */
      "divide-y-reverse": ["divide-y-reverse"],
      /**
       * Divide Opacity
       * @see https://tailwindcss.com/docs/divide-opacity
       */
      "divide-opacity": [{
        "divide-opacity": [A]
      }],
      /**
       * Divide Style
       * @see https://tailwindcss.com/docs/divide-style
       */
      "divide-style": [{
        divide: ee()
      }],
      /**
       * Border Color
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color": [{
        border: [s]
      }],
      /**
       * Border Color X
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-x": [{
        "border-x": [s]
      }],
      /**
       * Border Color Y
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-y": [{
        "border-y": [s]
      }],
      /**
       * Border Color S
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-s": [{
        "border-s": [s]
      }],
      /**
       * Border Color E
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-e": [{
        "border-e": [s]
      }],
      /**
       * Border Color Top
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-t": [{
        "border-t": [s]
      }],
      /**
       * Border Color Right
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-r": [{
        "border-r": [s]
      }],
      /**
       * Border Color Bottom
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-b": [{
        "border-b": [s]
      }],
      /**
       * Border Color Left
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-l": [{
        "border-l": [s]
      }],
      /**
       * Divide Color
       * @see https://tailwindcss.com/docs/divide-color
       */
      "divide-color": [{
        divide: [s]
      }],
      /**
       * Outline Style
       * @see https://tailwindcss.com/docs/outline-style
       */
      "outline-style": [{
        outline: ["", ...ee()]
      }],
      /**
       * Outline Offset
       * @see https://tailwindcss.com/docs/outline-offset
       */
      "outline-offset": [{
        "outline-offset": [E, p]
      }],
      /**
       * Outline Width
       * @see https://tailwindcss.com/docs/outline-width
       */
      "outline-w": [{
        outline: [E, j]
      }],
      /**
       * Outline Color
       * @see https://tailwindcss.com/docs/outline-color
       */
      "outline-color": [{
        outline: [e]
      }],
      /**
       * Ring Width
       * @see https://tailwindcss.com/docs/ring-width
       */
      "ring-w": [{
        ring: ue()
      }],
      /**
       * Ring Width Inset
       * @see https://tailwindcss.com/docs/ring-width
       */
      "ring-w-inset": ["ring-inset"],
      /**
       * Ring Color
       * @see https://tailwindcss.com/docs/ring-color
       */
      "ring-color": [{
        ring: [e]
      }],
      /**
       * Ring Opacity
       * @see https://tailwindcss.com/docs/ring-opacity
       */
      "ring-opacity": [{
        "ring-opacity": [A]
      }],
      /**
       * Ring Offset Width
       * @see https://tailwindcss.com/docs/ring-offset-width
       */
      "ring-offset-w": [{
        "ring-offset": [E, j]
      }],
      /**
       * Ring Offset Color
       * @see https://tailwindcss.com/docs/ring-offset-color
       */
      "ring-offset-color": [{
        "ring-offset": [e]
      }],
      // Effects
      /**
       * Box Shadow
       * @see https://tailwindcss.com/docs/box-shadow
       */
      shadow: [{
        shadow: ["", "inner", "none", F, jo]
      }],
      /**
       * Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow-color
       */
      "shadow-color": [{
        shadow: [X]
      }],
      /**
       * Opacity
       * @see https://tailwindcss.com/docs/opacity
       */
      opacity: [{
        opacity: [A]
      }],
      /**
       * Mix Blend Mode
       * @see https://tailwindcss.com/docs/mix-blend-mode
       */
      "mix-blend": [{
        "mix-blend": [...ge(), "plus-lighter", "plus-darker"]
      }],
      /**
       * Background Blend Mode
       * @see https://tailwindcss.com/docs/background-blend-mode
       */
      "bg-blend": [{
        "bg-blend": ge()
      }],
      // Filters
      /**
       * Filter
       * @deprecated since Tailwind CSS v3.0.0
       * @see https://tailwindcss.com/docs/filter
       */
      filter: [{
        filter: ["", "none"]
      }],
      /**
       * Blur
       * @see https://tailwindcss.com/docs/blur
       */
      blur: [{
        blur: [t]
      }],
      /**
       * Brightness
       * @see https://tailwindcss.com/docs/brightness
       */
      brightness: [{
        brightness: [r]
      }],
      /**
       * Contrast
       * @see https://tailwindcss.com/docs/contrast
       */
      contrast: [{
        contrast: [f]
      }],
      /**
       * Drop Shadow
       * @see https://tailwindcss.com/docs/drop-shadow
       */
      "drop-shadow": [{
        "drop-shadow": ["", "none", F, p]
      }],
      /**
       * Grayscale
       * @see https://tailwindcss.com/docs/grayscale
       */
      grayscale: [{
        grayscale: [u]
      }],
      /**
       * Hue Rotate
       * @see https://tailwindcss.com/docs/hue-rotate
       */
      "hue-rotate": [{
        "hue-rotate": [g]
      }],
      /**
       * Invert
       * @see https://tailwindcss.com/docs/invert
       */
      invert: [{
        invert: [C]
      }],
      /**
       * Saturate
       * @see https://tailwindcss.com/docs/saturate
       */
      saturate: [{
        saturate: [H]
      }],
      /**
       * Sepia
       * @see https://tailwindcss.com/docs/sepia
       */
      sepia: [{
        sepia: [Q]
      }],
      /**
       * Backdrop Filter
       * @deprecated since Tailwind CSS v3.0.0
       * @see https://tailwindcss.com/docs/backdrop-filter
       */
      "backdrop-filter": [{
        "backdrop-filter": ["", "none"]
      }],
      /**
       * Backdrop Blur
       * @see https://tailwindcss.com/docs/backdrop-blur
       */
      "backdrop-blur": [{
        "backdrop-blur": [t]
      }],
      /**
       * Backdrop Brightness
       * @see https://tailwindcss.com/docs/backdrop-brightness
       */
      "backdrop-brightness": [{
        "backdrop-brightness": [r]
      }],
      /**
       * Backdrop Contrast
       * @see https://tailwindcss.com/docs/backdrop-contrast
       */
      "backdrop-contrast": [{
        "backdrop-contrast": [f]
      }],
      /**
       * Backdrop Grayscale
       * @see https://tailwindcss.com/docs/backdrop-grayscale
       */
      "backdrop-grayscale": [{
        "backdrop-grayscale": [u]
      }],
      /**
       * Backdrop Hue Rotate
       * @see https://tailwindcss.com/docs/backdrop-hue-rotate
       */
      "backdrop-hue-rotate": [{
        "backdrop-hue-rotate": [g]
      }],
      /**
       * Backdrop Invert
       * @see https://tailwindcss.com/docs/backdrop-invert
       */
      "backdrop-invert": [{
        "backdrop-invert": [C]
      }],
      /**
       * Backdrop Opacity
       * @see https://tailwindcss.com/docs/backdrop-opacity
       */
      "backdrop-opacity": [{
        "backdrop-opacity": [A]
      }],
      /**
       * Backdrop Saturate
       * @see https://tailwindcss.com/docs/backdrop-saturate
       */
      "backdrop-saturate": [{
        "backdrop-saturate": [H]
      }],
      /**
       * Backdrop Sepia
       * @see https://tailwindcss.com/docs/backdrop-sepia
       */
      "backdrop-sepia": [{
        "backdrop-sepia": [Q]
      }],
      // Tables
      /**
       * Border Collapse
       * @see https://tailwindcss.com/docs/border-collapse
       */
      "border-collapse": [{
        border: ["collapse", "separate"]
      }],
      /**
       * Border Spacing
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing": [{
        "border-spacing": [d]
      }],
      /**
       * Border Spacing X
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-x": [{
        "border-spacing-x": [d]
      }],
      /**
       * Border Spacing Y
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-y": [{
        "border-spacing-y": [d]
      }],
      /**
       * Table Layout
       * @see https://tailwindcss.com/docs/table-layout
       */
      "table-layout": [{
        table: ["auto", "fixed"]
      }],
      /**
       * Caption Side
       * @see https://tailwindcss.com/docs/caption-side
       */
      caption: [{
        caption: ["top", "bottom"]
      }],
      // Transitions and Animation
      /**
       * Tranisition Property
       * @see https://tailwindcss.com/docs/transition-property
       */
      transition: [{
        transition: ["none", "all", "", "colors", "opacity", "shadow", "transform", p]
      }],
      /**
       * Transition Duration
       * @see https://tailwindcss.com/docs/transition-duration
       */
      duration: [{
        duration: G()
      }],
      /**
       * Transition Timing Function
       * @see https://tailwindcss.com/docs/transition-timing-function
       */
      ease: [{
        ease: ["linear", "in", "out", "in-out", p]
      }],
      /**
       * Transition Delay
       * @see https://tailwindcss.com/docs/transition-delay
       */
      delay: [{
        delay: G()
      }],
      /**
       * Animation
       * @see https://tailwindcss.com/docs/animation
       */
      animate: [{
        animate: ["none", "spin", "ping", "pulse", "bounce", p]
      }],
      // Transforms
      /**
       * Transform
       * @see https://tailwindcss.com/docs/transform
       */
      transform: [{
        transform: ["", "gpu", "none"]
      }],
      /**
       * Scale
       * @see https://tailwindcss.com/docs/scale
       */
      scale: [{
        scale: [L]
      }],
      /**
       * Scale X
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-x": [{
        "scale-x": [L]
      }],
      /**
       * Scale Y
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-y": [{
        "scale-y": [L]
      }],
      /**
       * Rotate
       * @see https://tailwindcss.com/docs/rotate
       */
      rotate: [{
        rotate: [q, p]
      }],
      /**
       * Translate X
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-x": [{
        "translate-x": [me]
      }],
      /**
       * Translate Y
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-y": [{
        "translate-y": [me]
      }],
      /**
       * Skew X
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-x": [{
        "skew-x": [ce]
      }],
      /**
       * Skew Y
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-y": [{
        "skew-y": [ce]
      }],
      /**
       * Transform Origin
       * @see https://tailwindcss.com/docs/transform-origin
       */
      "transform-origin": [{
        origin: ["center", "top", "top-right", "right", "bottom-right", "bottom", "bottom-left", "left", "top-left", p]
      }],
      // Interactivity
      /**
       * Accent Color
       * @see https://tailwindcss.com/docs/accent-color
       */
      accent: [{
        accent: ["auto", e]
      }],
      /**
       * Appearance
       * @see https://tailwindcss.com/docs/appearance
       */
      appearance: [{
        appearance: ["none", "auto"]
      }],
      /**
       * Cursor
       * @see https://tailwindcss.com/docs/cursor
       */
      cursor: [{
        cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", p]
      }],
      /**
       * Caret Color
       * @see https://tailwindcss.com/docs/just-in-time-mode#caret-color-utilities
       */
      "caret-color": [{
        caret: [e]
      }],
      /**
       * Pointer Events
       * @see https://tailwindcss.com/docs/pointer-events
       */
      "pointer-events": [{
        "pointer-events": ["none", "auto"]
      }],
      /**
       * Resize
       * @see https://tailwindcss.com/docs/resize
       */
      resize: [{
        resize: ["none", "y", "x", ""]
      }],
      /**
       * Scroll Behavior
       * @see https://tailwindcss.com/docs/scroll-behavior
       */
      "scroll-behavior": [{
        scroll: ["auto", "smooth"]
      }],
      /**
       * Scroll Margin
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-m": [{
        "scroll-m": w()
      }],
      /**
       * Scroll Margin X
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mx": [{
        "scroll-mx": w()
      }],
      /**
       * Scroll Margin Y
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-my": [{
        "scroll-my": w()
      }],
      /**
       * Scroll Margin Start
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ms": [{
        "scroll-ms": w()
      }],
      /**
       * Scroll Margin End
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-me": [{
        "scroll-me": w()
      }],
      /**
       * Scroll Margin Top
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mt": [{
        "scroll-mt": w()
      }],
      /**
       * Scroll Margin Right
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mr": [{
        "scroll-mr": w()
      }],
      /**
       * Scroll Margin Bottom
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mb": [{
        "scroll-mb": w()
      }],
      /**
       * Scroll Margin Left
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ml": [{
        "scroll-ml": w()
      }],
      /**
       * Scroll Padding
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-p": [{
        "scroll-p": w()
      }],
      /**
       * Scroll Padding X
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-px": [{
        "scroll-px": w()
      }],
      /**
       * Scroll Padding Y
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-py": [{
        "scroll-py": w()
      }],
      /**
       * Scroll Padding Start
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-ps": [{
        "scroll-ps": w()
      }],
      /**
       * Scroll Padding End
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pe": [{
        "scroll-pe": w()
      }],
      /**
       * Scroll Padding Top
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pt": [{
        "scroll-pt": w()
      }],
      /**
       * Scroll Padding Right
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pr": [{
        "scroll-pr": w()
      }],
      /**
       * Scroll Padding Bottom
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pb": [{
        "scroll-pb": w()
      }],
      /**
       * Scroll Padding Left
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pl": [{
        "scroll-pl": w()
      }],
      /**
       * Scroll Snap Align
       * @see https://tailwindcss.com/docs/scroll-snap-align
       */
      "snap-align": [{
        snap: ["start", "end", "center", "align-none"]
      }],
      /**
       * Scroll Snap Stop
       * @see https://tailwindcss.com/docs/scroll-snap-stop
       */
      "snap-stop": [{
        snap: ["normal", "always"]
      }],
      /**
       * Scroll Snap Type
       * @see https://tailwindcss.com/docs/scroll-snap-type
       */
      "snap-type": [{
        snap: ["none", "x", "y", "both"]
      }],
      /**
       * Scroll Snap Type Strictness
       * @see https://tailwindcss.com/docs/scroll-snap-type
       */
      "snap-strictness": [{
        snap: ["mandatory", "proximity"]
      }],
      /**
       * Touch Action
       * @see https://tailwindcss.com/docs/touch-action
       */
      touch: [{
        touch: ["auto", "none", "manipulation"]
      }],
      /**
       * Touch Action X
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-x": [{
        "touch-pan": ["x", "left", "right"]
      }],
      /**
       * Touch Action Y
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-y": [{
        "touch-pan": ["y", "up", "down"]
      }],
      /**
       * Touch Action Pinch Zoom
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-pz": ["touch-pinch-zoom"],
      /**
       * User Select
       * @see https://tailwindcss.com/docs/user-select
       */
      select: [{
        select: ["none", "text", "all", "auto"]
      }],
      /**
       * Will Change
       * @see https://tailwindcss.com/docs/will-change
       */
      "will-change": [{
        "will-change": ["auto", "scroll", "contents", "transform", p]
      }],
      // SVG
      /**
       * Fill
       * @see https://tailwindcss.com/docs/fill
       */
      fill: [{
        fill: [e, "none"]
      }],
      /**
       * Stroke Width
       * @see https://tailwindcss.com/docs/stroke-width
       */
      "stroke-w": [{
        stroke: [E, j, se]
      }],
      /**
       * Stroke
       * @see https://tailwindcss.com/docs/stroke
       */
      stroke: [{
        stroke: [e, "none"]
      }],
      // Accessibility
      /**
       * Screen Readers
       * @see https://tailwindcss.com/docs/screen-readers
       */
      sr: ["sr-only", "not-sr-only"],
      /**
       * Forced Color Adjust
       * @see https://tailwindcss.com/docs/forced-color-adjust
       */
      "forced-color-adjust": [{
        "forced-color-adjust": ["auto", "none"]
      }]
    },
    conflictingClassGroups: {
      overflow: ["overflow-x", "overflow-y"],
      overscroll: ["overscroll-x", "overscroll-y"],
      inset: ["inset-x", "inset-y", "start", "end", "top", "right", "bottom", "left"],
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
      "fvn-normal": ["fvn-ordinal", "fvn-slashed-zero", "fvn-figure", "fvn-spacing", "fvn-fraction"],
      "fvn-ordinal": ["fvn-normal"],
      "fvn-slashed-zero": ["fvn-normal"],
      "fvn-figure": ["fvn-normal"],
      "fvn-spacing": ["fvn-normal"],
      "fvn-fraction": ["fvn-normal"],
      "line-clamp": ["display", "overflow"],
      rounded: ["rounded-s", "rounded-e", "rounded-t", "rounded-r", "rounded-b", "rounded-l", "rounded-ss", "rounded-se", "rounded-ee", "rounded-es", "rounded-tl", "rounded-tr", "rounded-br", "rounded-bl"],
      "rounded-s": ["rounded-ss", "rounded-es"],
      "rounded-e": ["rounded-se", "rounded-ee"],
      "rounded-t": ["rounded-tl", "rounded-tr"],
      "rounded-r": ["rounded-tr", "rounded-br"],
      "rounded-b": ["rounded-br", "rounded-bl"],
      "rounded-l": ["rounded-tl", "rounded-bl"],
      "border-spacing": ["border-spacing-x", "border-spacing-y"],
      "border-w": ["border-w-s", "border-w-e", "border-w-t", "border-w-r", "border-w-b", "border-w-l"],
      "border-w-x": ["border-w-r", "border-w-l"],
      "border-w-y": ["border-w-t", "border-w-b"],
      "border-color": ["border-color-s", "border-color-e", "border-color-t", "border-color-r", "border-color-b", "border-color-l"],
      "border-color-x": ["border-color-r", "border-color-l"],
      "border-color-y": ["border-color-t", "border-color-b"],
      "scroll-m": ["scroll-mx", "scroll-my", "scroll-ms", "scroll-me", "scroll-mt", "scroll-mr", "scroll-mb", "scroll-ml"],
      "scroll-mx": ["scroll-mr", "scroll-ml"],
      "scroll-my": ["scroll-mt", "scroll-mb"],
      "scroll-p": ["scroll-px", "scroll-py", "scroll-ps", "scroll-pe", "scroll-pt", "scroll-pr", "scroll-pb", "scroll-pl"],
      "scroll-px": ["scroll-pr", "scroll-pl"],
      "scroll-py": ["scroll-pt", "scroll-pb"],
      touch: ["touch-x", "touch-y", "touch-pz"],
      "touch-x": ["touch"],
      "touch-y": ["touch"],
      "touch-pz": ["touch"]
    },
    conflictingClassGroupModifiers: {
      "font-size": ["leading"]
    }
  };
}, Oo = (e, {
  cacheSize: o,
  prefix: t,
  separator: r,
  experimentalParseClassName: s,
  extend: n = {},
  override: d = {}
}) => {
  K(e, "cacheSize", o), K(e, "prefix", t), K(e, "separator", r), K(e, "experimentalParseClassName", s);
  for (const l in d)
    $o(e[l], d[l]);
  for (const l in n)
    Vo(e[l], n[l]);
  return e;
}, K = (e, o, t) => {
  t !== void 0 && (e[o] = t);
}, $o = (e, o) => {
  if (o)
    for (const t in o)
      K(e, t, o[t]);
}, Vo = (e, o) => {
  if (o)
    for (const t in o) {
      const r = o[t];
      r !== void 0 && (e[t] = (e[t] || []).concat(r));
    }
}, Uo = (e, ...o) => typeof e == "function" ? xe(we, e, ...o) : xe(() => Oo(we(), e), ...o), T = {
  indigo: "#393689",
  // main · DSA
  purple: "#4D4A9D",
  // backgrounds
  magenta: "#FF177B",
  // accent · Content
  celeste: "#6EC1E4",
  // support · PIM
  ice: "#E4F3FF",
  // light backgrounds
  navy: "#23205C"
  // Suite / dark text
}, Ho = [70, 50, 30, 10], Wo = {
  "celeste-text": "#1A75A0",
  "magenta-fill": "#E0156D"
}, qo = (e, o) => "#" + [1, 3, 5].map((t) => Math.round(parseInt(e.slice(t, t + 2), 16) * (o / 100) + 255 * (1 - o / 100))).map((t) => t.toString(16).padStart(2, "0")).join("").toUpperCase(), c = (() => {
  const e = {};
  for (const o of ["indigo", "purple", "magenta", "celeste", "navy"]) {
    e[o] = T[o];
    for (const t of Ho) e[`${o}-${t}`] = qo(T[o], t);
  }
  return e.ice = T.ice, Object.assign(e, Wo), e;
})(), Ne = {
  "color-sidebar": "#211F4B",
  "color-primary": "#4D4A9D"
};
c.navy, c.indigo, c.navy, c["indigo-70"], c.magenta, c["magenta-fill"], c["magenta-70"], c.purple, c.indigo, c.magenta, c["celeste-text"], c["indigo-50"], c["magenta-50"], c.celeste, c.navy, c["purple-70"];
c.navy, c["indigo-10"], c.ice, c.navy, c.ice, c.navy, c.ice, c.indigo, c.navy, c["indigo-10"], c.navy, c.indigo, c.navy, c.ice, c["purple-10"];
const Xo = {
  "control-border": "#737373"
}, Ce = {
  "control-surface-foreground": c.navy,
  "control-border": c["navy-70"],
  "control-hover": c.ice
}, Ko = {
  sticky: 10,
  overlay: 50,
  modal: 50,
  dropdown: 60,
  popover: 60,
  toast: 70,
  tooltip: 80
}, S = "#FFFFFF", R = 4.5, O = 3;
c.indigo, c.navy, c.navy, c.purple, c.indigo, c.indigo, T.ice, c.navy, c.navy, T.ice, c["celeste-text"], c["celeste-text"], T.ice, c["magenta-fill"], c.indigo, c.indigo, T.ice, T.magenta, Ce["control-border"], Ce["control-border"], T.ice, T.magenta, T.magenta, T.celeste, T.ice, Ne["color-primary"], Xo["control-border"], Ne["color-sidebar"];
const Zo = Uo({
  extend: {
    classGroups: {
      z: [{ z: Object.keys(Ko) }]
    },
    theme: {
      borderRadius: ["overlay-modal", "overlay-alert", "overlay-popup", "overlay-item", "overlay-control"],
      spacing: ["overlay", "overlay-compact"]
    }
  }
});
function i(...e) {
  return Zo(De(e));
}
function Jo() {
  const e = Xe(null), [o, t] = ne(!1), [r, s] = ne(!1), [n, d] = ne(!1);
  return Ke(() => {
    const l = e.current;
    if (!l) return;
    const f = () => {
      const { scrollTop: g, scrollHeight: C, clientHeight: N } = l;
      d(C > N), t(g > 0), s(g < C - N - 1);
    };
    f(), l.addEventListener("scroll", f);
    const u = new ResizeObserver(f);
    return u.observe(l), () => {
      l.removeEventListener("scroll", f), u.disconnect();
    };
  }, []), { scrollRef: e, canScrollUp: o, canScrollDown: r, isScrollable: n };
}
function Qo({ canScrollUp: e, canScrollDown: o, isScrollable: t, className: r }) {
  return t ? /* @__PURE__ */ z(qe, { children: [
    /* @__PURE__ */ a(
      "div",
      {
        className: i(
          "absolute top-0 left-0 right-0 h-8 pointer-events-none z-20 transition-opacity duration-300",
          "bg-gradient-to-b from-overlay-glass/90 to-transparent",
          e ? "opacity-100" : "opacity-0",
          r
        ),
        children: /* @__PURE__ */ a("div", { className: "flex justify-center pt-2", children: /* @__PURE__ */ a(so, { className: "h-4 w-4 text-overlay-scroll animate-bounce" }) })
      }
    ),
    /* @__PURE__ */ a(
      "div",
      {
        className: i(
          "absolute bottom-0 left-0 right-0 h-8 pointer-events-none z-20 transition-opacity duration-300",
          "bg-gradient-to-t from-overlay-glass/90 to-transparent",
          o ? "opacity-100" : "opacity-0",
          r
        ),
        children: /* @__PURE__ */ a("div", { className: "flex justify-center pb-2 items-end h-full", children: /* @__PURE__ */ a(ro, { className: "h-4 w-4 text-overlay-scroll animate-bounce" }) })
      }
    )
  ] }) : null;
}
const Yo = b.Root, Jt = b.Trigger, et = b.Portal, Qt = b.Close, Le = m.forwardRef(({ className: e, ...o }, t) => /* @__PURE__ */ a(
  b.Overlay,
  {
    ref: t,
    className: i(
      "fixed inset-0 z-overlay bg-overlay-backdrop/50 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
      e
    ),
    ...o
  }
));
Le.displayName = b.Overlay.displayName;
const ot = {
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-lg",
  xl: "max-w-xl",
  "2xl": "max-w-2xl",
  "3xl": "max-w-3xl",
  "4xl": "max-w-4xl",
  "5xl": "max-w-5xl",
  "6xl": "max-w-6xl"
}, Be = m.forwardRef(({ className: e, children: o, showClose: t = !0, size: r = "lg", ...s }, n) => {
  const { scrollRef: d, canScrollUp: l, canScrollDown: f, isScrollable: u } = Jo();
  return /* @__PURE__ */ z(et, { children: [
    /* @__PURE__ */ a(Le, {}),
    /* @__PURE__ */ z(
      b.Content,
      {
        ref: n,
        "aria-modal": "true",
        className: i(
          "fixed left-[50%] top-[50%] z-modal grid w-full translate-x-[-50%] translate-y-[-50%] gap-4",
          ot[r],
          "bg-overlay-glass/95 backdrop-blur-xl border border-overlay-glass/20 shadow-2xl rounded-overlay-modal p-0",
          "duration-300 data-[state=open]:animate-in data-[state=closed]:animate-out",
          "data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
          "data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95",
          "data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%]",
          "data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%]",
          // Responsive height and scroll handling
          "omk-modal-responsive overflow-hidden flex flex-col",
          e
        ),
        ...s,
        children: [
          /* @__PURE__ */ a("div", { className: "absolute inset-0 bg-gradient-to-br from-overlay-tint-from/50 via-transparent to-overlay-tint-to/50 pointer-events-none" }),
          /* @__PURE__ */ z("div", { className: "relative flex flex-col overflow-hidden", children: [
            /* @__PURE__ */ a("div", { ref: d, className: "flex-1 overflow-y-auto px-overlay omk-modal-scroll", children: o }),
            /* @__PURE__ */ a(Qo, { canScrollUp: l, canScrollDown: f, isScrollable: u })
          ] }),
          t && /* @__PURE__ */ z(b.Close, { className: "absolute right-4 top-4 z-30 rounded-overlay-control p-2 opacity-70 ring-offset-overlay-background transition-all hover:opacity-100 hover:bg-overlay-muted/80 focus:outline-none focus:ring-2 focus:ring-overlay-ring focus:ring-offset-2 disabled:pointer-events-none", children: [
            /* @__PURE__ */ a(Te, { className: "h-4 w-4" }),
            /* @__PURE__ */ a("span", { className: "sr-only", children: "Close" })
          ] })
        ]
      }
    )
  ] });
});
Be.displayName = b.Content.displayName;
const tt = ({ className: e, ...o }) => /* @__PURE__ */ a(
  "div",
  {
    className: i(
      "flex flex-col space-y-2 text-center sm:text-left pb-4 border-b border-overlay-divider",
      // The scroll container has no vertical padding (only px), so the sticky header sits flush with
      // the top edge and its background covers the content when scrolling.
      // pr-8 reserves the room of the close button (absolute right-4) so a long title is not covered.
      "sticky top-0 z-sticky pt-overlay pr-8 bg-overlay-glass/95 backdrop-blur-sm",
      e
    ),
    ...o
  }
);
tt.displayName = "DialogHeader";
const rt = ({ className: e, ...o }) => /* @__PURE__ */ a(
  "div",
  {
    className: i(
      "flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2 pt-4 border-t border-overlay-divider mt-6",
      // Own bottom padding (the scroll container does not give it); see DialogHeader.
      "sticky bottom-0 z-sticky pb-overlay bg-overlay-glass/95 backdrop-blur-sm",
      e
    ),
    ...o
  }
);
rt.displayName = "DialogFooter";
const Oe = m.forwardRef(({ className: e, ...o }, t) => /* @__PURE__ */ a(
  b.Title,
  {
    ref: t,
    className: i(
      "text-2xl font-bold leading-none tracking-tight bg-gradient-to-r from-overlay-title-from to-overlay-title-to bg-clip-text text-transparent",
      e
    ),
    ...o
  }
));
Oe.displayName = b.Title.displayName;
const at = m.forwardRef(({ className: e, ...o }, t) => /* @__PURE__ */ a(b.Description, { ref: t, className: i("text-sm text-overlay-text-secondary mt-1", e), ...o }));
at.displayName = b.Description.displayName;
const ke = (e) => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e, Se = De, $e = (e, o) => (t) => {
  var r;
  if ((o == null ? void 0 : o.variants) == null) return Se(e, t == null ? void 0 : t.class, t == null ? void 0 : t.className);
  const { variants: s, defaultVariants: n } = o, d = Object.keys(s).map((u) => {
    const g = t == null ? void 0 : t[u], C = n == null ? void 0 : n[u];
    if (g === null) return null;
    const N = ke(g) || ke(C);
    return s[u][N];
  }), l = t && Object.entries(t).reduce((u, g) => {
    let [C, N] = g;
    return N === void 0 || (u[C] = N), u;
  }, {}), f = o == null || (r = o.compoundVariants) === null || r === void 0 ? void 0 : r.reduce((u, g) => {
    let { class: C, className: N, ..._ } = g;
    return Object.entries(_).every((P) => {
      let [k, y] = P;
      return Array.isArray(y) ? y.includes({
        ...n,
        ...l
      }[k]) : {
        ...n,
        ...l
      }[k] === y;
    }) ? [
      ...u,
      C,
      N
    ] : u;
  }, []);
  return Se(e, d, f, t == null ? void 0 : t.class, t == null ? void 0 : t.className);
}, Ve = $e(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-overlay-control text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 h-10 px-5 py-2",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground shadow-sm hover:bg-primary/90 focus-visible:ring-primary",
        outline: "border border-overlay-border bg-overlay-background hover:bg-overlay-muted hover:text-overlay-surface-foreground focus-visible:ring-overlay-ring"
      }
    },
    defaultVariants: { variant: "default" }
  }
), Yt = M.Root, er = M.Trigger, nt = M.Portal, Ue = m.forwardRef(({ className: e, ...o }, t) => /* @__PURE__ */ a(
  M.Overlay,
  {
    className: i(
      "fixed inset-0 z-overlay bg-overlay-backdrop/80  data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
      e
    ),
    ...o,
    ref: t
  }
));
Ue.displayName = M.Overlay.displayName;
const st = m.forwardRef(({ className: e, ...o }, t) => /* @__PURE__ */ z(nt, { children: [
  /* @__PURE__ */ a(Ue, {}),
  /* @__PURE__ */ a(
    M.Content,
    {
      ref: t,
      className: i(
        "fixed left-[50%] top-[50%] z-modal grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border border-overlay-border bg-overlay-background p-overlay shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] sm:rounded-overlay-alert",
        e
      ),
      ...o
    }
  )
] }));
st.displayName = M.Content.displayName;
const lt = ({ className: e, ...o }) => /* @__PURE__ */ a("div", { className: i("flex flex-col space-y-2 text-center sm:text-left", e), ...o });
lt.displayName = "AlertDialogHeader";
const it = ({ className: e, ...o }) => /* @__PURE__ */ a("div", { className: i("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", e), ...o });
it.displayName = "AlertDialogFooter";
const dt = m.forwardRef(({ className: e, ...o }, t) => /* @__PURE__ */ a(M.Title, { ref: t, className: i("text-lg font-semibold", e), ...o }));
dt.displayName = M.Title.displayName;
const ct = m.forwardRef(({ className: e, ...o }, t) => /* @__PURE__ */ a(
  M.Description,
  {
    ref: t,
    className: i("text-sm text-overlay-muted-foreground", e),
    ...o
  }
));
ct.displayName = M.Description.displayName;
const pt = m.forwardRef(({ className: e, ...o }, t) => /* @__PURE__ */ a(M.Action, { ref: t, className: i(Ve(), e), ...o }));
pt.displayName = M.Action.displayName;
const mt = m.forwardRef(({ className: e, ...o }, t) => /* @__PURE__ */ a(
  M.Cancel,
  {
    ref: t,
    className: i(Ve({ variant: "outline" }), "mt-2 sm:mt-0", e),
    ...o
  }
));
mt.displayName = M.Cancel.displayName;
const or = b.Root, tr = b.Trigger, rr = b.Close, ut = b.Portal, He = m.forwardRef(({ className: e, ...o }, t) => /* @__PURE__ */ a(
  b.Overlay,
  {
    className: i(
      "fixed inset-0 z-overlay bg-overlay-backdrop/80  data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
      e
    ),
    ...o,
    ref: t
  }
));
He.displayName = b.Overlay.displayName;
const ft = $e(
  "fixed z-modal gap-4 bg-overlay-background p-overlay shadow-lg transition ease-in-out data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:duration-300 data-[state=open]:duration-500",
  {
    variants: {
      side: {
        top: "inset-x-0 top-0 border-b border-overlay-border data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top",
        bottom: "inset-x-0 bottom-0 border-t border-overlay-border data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom",
        left: "inset-y-0 left-0 h-full w-3/4 border-r border-overlay-border data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left sm:max-w-sm",
        right: "inset-y-0 right-0 h-full w-3/4  border-l border-overlay-border data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right sm:max-w-sm"
      }
    },
    defaultVariants: {
      side: "right"
    }
  }
), gt = m.forwardRef(
  ({ side: e = "right", className: o, children: t, ...r }, s) => /* @__PURE__ */ z(ut, { children: [
    /* @__PURE__ */ a(He, {}),
    /* @__PURE__ */ z(b.Content, { ref: s, className: i(ft({ side: e }), o), ...r, children: [
      t,
      /* @__PURE__ */ z(b.Close, { className: "absolute right-4 top-4 rounded-overlay-control opacity-70 ring-offset-overlay-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-overlay-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-overlay-muted", children: [
        /* @__PURE__ */ a(Te, { className: "h-4 w-4" }),
        /* @__PURE__ */ a("span", { className: "sr-only", children: "Close" })
      ] })
    ] })
  ] })
);
gt.displayName = b.Content.displayName;
const bt = ({ className: e, ...o }) => /* @__PURE__ */ a("div", { className: i("flex flex-col space-y-2 text-center sm:text-left", e), ...o });
bt.displayName = "SheetHeader";
const yt = ({ className: e, ...o }) => /* @__PURE__ */ a("div", { className: i("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", e), ...o });
yt.displayName = "SheetFooter";
const vt = m.forwardRef(({ className: e, ...o }, t) => /* @__PURE__ */ a(
  b.Title,
  {
    ref: t,
    className: i("text-lg font-semibold text-overlay-surface-foreground", e),
    ...o
  }
));
vt.displayName = b.Title.displayName;
const ht = m.forwardRef(({ className: e, ...o }, t) => /* @__PURE__ */ a(b.Description, { ref: t, className: i("text-sm text-overlay-muted-foreground", e), ...o }));
ht.displayName = b.Description.displayName;
const ar = J.Root, nr = J.Trigger, xt = m.forwardRef(({ className: e, align: o = "center", sideOffset: t = 4, ...r }, s) => /* @__PURE__ */ a(J.Portal, { children: /* @__PURE__ */ a(
  J.Content,
  {
    ref: s,
    align: o,
    sideOffset: t,
    className: i(
      "z-popover w-72 rounded-overlay-popup border border-overlay-border bg-overlay-surface p-overlay-compact text-overlay-surface-foreground shadow-md outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
      e
    ),
    ...r
  }
) }));
xt.displayName = J.Content.displayName;
const sr = x.Root, lr = x.Trigger, ir = x.Group, dr = x.Portal, cr = x.Sub, pr = x.RadioGroup, wt = m.forwardRef(({ className: e, inset: o, children: t, ...r }, s) => /* @__PURE__ */ z(
  x.SubTrigger,
  {
    ref: s,
    className: i(
      "flex cursor-default select-none items-center rounded-overlay-item px-2 py-1.5 text-sm outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-overlay-ring focus:bg-overlay-hover data-[state=open]:bg-overlay-hover",
      o && "pl-8",
      e
    ),
    ...r,
    children: [
      t,
      /* @__PURE__ */ a(Me, { className: "ml-auto h-4 w-4" })
    ]
  }
));
wt.displayName = x.SubTrigger.displayName;
const Nt = m.forwardRef(({ className: e, ...o }, t) => /* @__PURE__ */ a(
  x.SubContent,
  {
    ref: t,
    className: i(
      "z-dropdown min-w-[8rem] overflow-hidden rounded-overlay-popup border border-overlay-border bg-overlay-surface p-1 text-overlay-surface-foreground shadow-lg data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
      e
    ),
    ...o
  }
));
Nt.displayName = x.SubContent.displayName;
const Ct = m.forwardRef(({ className: e, sideOffset: o = 4, ...t }, r) => /* @__PURE__ */ a(x.Portal, { children: /* @__PURE__ */ a(
  x.Content,
  {
    ref: r,
    sideOffset: o,
    className: i(
      "z-dropdown min-w-[8rem] overflow-hidden rounded-overlay-popup border border-overlay-border bg-overlay-surface p-1 text-overlay-surface-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
      e
    ),
    ...t
  }
) }));
Ct.displayName = x.Content.displayName;
const kt = m.forwardRef(({ className: e, inset: o, ...t }, r) => /* @__PURE__ */ a(
  x.Item,
  {
    ref: r,
    className: i(
      "relative flex cursor-default select-none items-center rounded-overlay-item px-2 py-1.5 text-sm outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-overlay-ring transition-colors focus:bg-overlay-hover focus:text-overlay-hover-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
      o && "pl-8",
      e
    ),
    ...t
  }
));
kt.displayName = x.Item.displayName;
const St = m.forwardRef(({ className: e, children: o, checked: t, ...r }, s) => /* @__PURE__ */ z(
  x.CheckboxItem,
  {
    ref: s,
    className: i(
      "relative flex cursor-default select-none items-center rounded-overlay-item py-1.5 pl-8 pr-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-overlay-ring transition-colors focus:bg-overlay-hover focus:text-overlay-hover-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
      e
    ),
    checked: t,
    ...r,
    children: [
      /* @__PURE__ */ a("span", { className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center", children: /* @__PURE__ */ a(x.ItemIndicator, { children: /* @__PURE__ */ a(Ae, { className: "h-4 w-4" }) }) }),
      o
    ]
  }
));
St.displayName = x.CheckboxItem.displayName;
const Rt = m.forwardRef(({ className: e, children: o, ...t }, r) => /* @__PURE__ */ z(
  x.RadioItem,
  {
    ref: r,
    className: i(
      "relative flex cursor-default select-none items-center rounded-overlay-item py-1.5 pl-8 pr-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-overlay-ring transition-colors focus:bg-overlay-hover focus:text-overlay-hover-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
      e
    ),
    ...t,
    children: [
      /* @__PURE__ */ a("span", { className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center", children: /* @__PURE__ */ a(x.ItemIndicator, { children: /* @__PURE__ */ a(Ie, { className: "h-2 w-2 fill-current" }) }) }),
      o
    ]
  }
));
Rt.displayName = x.RadioItem.displayName;
const zt = m.forwardRef(({ className: e, inset: o, ...t }, r) => /* @__PURE__ */ a(
  x.Label,
  {
    ref: r,
    className: i("px-2 py-1.5 text-sm font-semibold", o && "pl-8", e),
    ...t
  }
));
zt.displayName = x.Label.displayName;
const At = m.forwardRef(({ className: e, ...o }, t) => /* @__PURE__ */ a(x.Separator, { ref: t, className: i("-mx-1 my-1 h-px bg-overlay-muted", e), ...o }));
At.displayName = x.Separator.displayName;
const Mt = ({ className: e, ...o }) => /* @__PURE__ */ a("span", { className: i("ml-auto text-xs tracking-widest opacity-60", e), ...o });
Mt.displayName = "DropdownMenuShortcut";
const mr = V.Provider, ur = V.Root, fr = V.Trigger, It = m.forwardRef(({ className: e, sideOffset: o = 4, ...t }, r) => /* @__PURE__ */ a(V.Portal, { children: /* @__PURE__ */ a(
  V.Content,
  {
    ref: r,
    sideOffset: o,
    className: i(
      "z-tooltip overflow-hidden rounded-overlay-popup border border-overlay-border bg-overlay-surface px-3 py-1.5 text-sm text-overlay-surface-foreground shadow-md animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
      e
    ),
    ...t
  }
) }));
It.displayName = V.Content.displayName;
const gr = Z.Root, br = Z.Trigger, Tt = m.forwardRef(({ className: e, align: o = "center", sideOffset: t = 4, ...r }, s) => /* @__PURE__ */ a(Z.Portal, { children: /* @__PURE__ */ a(
  Z.Content,
  {
    ref: s,
    align: o,
    sideOffset: t,
    className: i(
      "z-popover w-64 rounded-overlay-popup border border-overlay-border bg-overlay-surface p-overlay-compact text-overlay-surface-foreground shadow-md outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
      e
    ),
    ...r
  }
) }));
Tt.displayName = Z.Content.displayName;
const yr = h.Root, vr = h.Trigger, hr = h.Group, xr = h.Portal, wr = h.Sub, Nr = h.RadioGroup, Pt = m.forwardRef(({ className: e, inset: o, children: t, ...r }, s) => /* @__PURE__ */ z(
  h.SubTrigger,
  {
    ref: s,
    className: i(
      "flex cursor-default select-none items-center rounded-overlay-item px-2 py-1.5 text-sm outline-none focus:bg-overlay-hover focus:text-overlay-hover-foreground data-[state=open]:bg-overlay-hover data-[state=open]:text-overlay-hover-foreground",
      o && "pl-8",
      e
    ),
    ...r,
    children: [
      t,
      /* @__PURE__ */ a(Me, { className: "ml-auto h-4 w-4" })
    ]
  }
));
Pt.displayName = h.SubTrigger.displayName;
const Dt = m.forwardRef(({ className: e, ...o }, t) => /* @__PURE__ */ a(
  h.SubContent,
  {
    ref: t,
    className: i(
      "z-dropdown min-w-[8rem] overflow-hidden rounded-overlay-popup border border-overlay-border bg-overlay-surface p-1 text-overlay-surface-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
      e
    ),
    ...o
  }
));
Dt.displayName = h.SubContent.displayName;
const _t = m.forwardRef(({ className: e, ...o }, t) => /* @__PURE__ */ a(h.Portal, { children: /* @__PURE__ */ a(
  h.Content,
  {
    ref: t,
    className: i(
      "z-dropdown min-w-[8rem] overflow-hidden rounded-overlay-popup border border-overlay-border bg-overlay-surface p-1 text-overlay-surface-foreground shadow-md animate-in fade-in-80 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
      e
    ),
    ...o
  }
) }));
_t.displayName = h.Content.displayName;
const Gt = m.forwardRef(({ className: e, inset: o, ...t }, r) => /* @__PURE__ */ a(
  h.Item,
  {
    ref: r,
    className: i(
      "relative flex cursor-default select-none items-center rounded-overlay-item px-2 py-1.5 text-sm outline-none focus:bg-overlay-hover focus:text-overlay-hover-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
      o && "pl-8",
      e
    ),
    ...t
  }
));
Gt.displayName = h.Item.displayName;
const Et = m.forwardRef(({ className: e, children: o, checked: t, ...r }, s) => /* @__PURE__ */ z(
  h.CheckboxItem,
  {
    ref: s,
    className: i(
      "relative flex cursor-default select-none items-center rounded-overlay-item py-1.5 pl-8 pr-2 text-sm outline-none focus:bg-overlay-hover focus:text-overlay-hover-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
      e
    ),
    checked: t,
    ...r,
    children: [
      /* @__PURE__ */ a("span", { className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center", children: /* @__PURE__ */ a(h.ItemIndicator, { children: /* @__PURE__ */ a(Ae, { className: "h-4 w-4" }) }) }),
      o
    ]
  }
));
Et.displayName = h.CheckboxItem.displayName;
const jt = m.forwardRef(({ className: e, children: o, ...t }, r) => /* @__PURE__ */ z(
  h.RadioItem,
  {
    ref: r,
    className: i(
      "relative flex cursor-default select-none items-center rounded-overlay-item py-1.5 pl-8 pr-2 text-sm outline-none focus:bg-overlay-hover focus:text-overlay-hover-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
      e
    ),
    ...t,
    children: [
      /* @__PURE__ */ a("span", { className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center", children: /* @__PURE__ */ a(h.ItemIndicator, { children: /* @__PURE__ */ a(Ie, { className: "h-2 w-2 fill-current" }) }) }),
      o
    ]
  }
));
jt.displayName = h.RadioItem.displayName;
const Ft = m.forwardRef(({ className: e, inset: o, ...t }, r) => /* @__PURE__ */ a(
  h.Label,
  {
    ref: r,
    className: i("px-2 py-1.5 text-sm font-semibold text-overlay-surface-foreground", o && "pl-8", e),
    ...t
  }
));
Ft.displayName = h.Label.displayName;
const Lt = m.forwardRef(({ className: e, ...o }, t) => /* @__PURE__ */ a(h.Separator, { ref: t, className: i("-mx-1 my-1 h-px bg-overlay-border", e), ...o }));
Lt.displayName = h.Separator.displayName;
const Bt = ({ className: e, ...o }) => /* @__PURE__ */ a("span", { className: i("ml-auto text-xs tracking-widest text-overlay-muted-foreground", e), ...o });
Bt.displayName = "ContextMenuShortcut";
const We = m.forwardRef(({ className: e, ...o }, t) => /* @__PURE__ */ a(
  I,
  {
    ref: t,
    className: i(
      "flex h-full w-full flex-col overflow-hidden rounded-overlay-popup bg-overlay-surface text-overlay-surface-foreground",
      e
    ),
    ...o
  }
));
We.displayName = I.displayName;
const Cr = ({ children: e, ...o }) => /* @__PURE__ */ a(Yo, { ...o, children: /* @__PURE__ */ z(Be, { className: "overflow-hidden p-0 shadow-lg", children: [
  /* @__PURE__ */ a(Oe, { className: "sr-only", children: "Buscar comando" }),
  /* @__PURE__ */ a(We, { className: "[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-overlay-muted-foreground [&_[cmdk-group]:not([hidden])_~[cmdk-group]]:pt-0 [&_[cmdk-group]]:px-2 [&_[cmdk-input-wrapper]_svg]:h-5 [&_[cmdk-input-wrapper]_svg]:w-5 [&_[cmdk-input]]:h-12 [&_[cmdk-item]]:px-2 [&_[cmdk-item]]:py-3 [&_[cmdk-item]_svg]:h-5 [&_[cmdk-item]_svg]:w-5", children: e })
] }) }), Ot = m.forwardRef(({ className: e, ...o }, t) => (
  // cmdk styles and sizes the icon through this attribute (not a React prop, hence the spread)
  /* @__PURE__ */ z("div", { className: "flex items-center border-b border-overlay-border px-3", "cmdk-input-wrapper": "", children: [
    /* @__PURE__ */ a(co, { className: "mr-2 h-4 w-4 shrink-0 opacity-50" }),
    /* @__PURE__ */ a(
      I.Input,
      {
        ref: t,
        className: i(
          "flex h-11 w-full rounded-overlay-popup bg-transparent py-3 text-sm outline-none placeholder:text-overlay-muted-foreground disabled:cursor-not-allowed disabled:opacity-50",
          e
        ),
        ...o
      }
    )
  ] })
));
Ot.displayName = I.Input.displayName;
const $t = m.forwardRef(({ className: e, ...o }, t) => /* @__PURE__ */ a(
  I.List,
  {
    ref: t,
    className: i("max-h-[300px] overflow-y-auto overflow-x-hidden", e),
    ...o
  }
));
$t.displayName = I.List.displayName;
const Vt = m.forwardRef((e, o) => /* @__PURE__ */ a(I.Empty, { ref: o, className: "py-6 text-center text-sm", ...e }));
Vt.displayName = I.Empty.displayName;
const Ut = m.forwardRef(({ className: e, ...o }, t) => /* @__PURE__ */ a(
  I.Group,
  {
    ref: t,
    className: i(
      "overflow-hidden p-1 text-overlay-surface-foreground [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-overlay-muted-foreground",
      e
    ),
    ...o
  }
));
Ut.displayName = I.Group.displayName;
const Ht = m.forwardRef(({ className: e, ...o }, t) => /* @__PURE__ */ a(I.Separator, { ref: t, className: i("-mx-1 h-px bg-overlay-border", e), ...o }));
Ht.displayName = I.Separator.displayName;
const Wt = m.forwardRef(({ className: e, ...o }, t) => /* @__PURE__ */ a(
  I.Item,
  {
    ref: t,
    className: i(
      "relative flex cursor-default select-none items-center rounded-overlay-item px-2 py-1.5 text-sm outline-none data-[disabled=true]:pointer-events-none data-[selected='true']:bg-overlay-hover data-[selected=true]:text-overlay-hover-foreground data-[disabled=true]:opacity-50",
      e
    ),
    ...o
  }
));
Wt.displayName = I.Item.displayName;
const qt = ({ className: e, ...o }) => /* @__PURE__ */ a("span", { className: i("ml-auto text-xs tracking-widest text-overlay-muted-foreground", e), ...o });
qt.displayName = "CommandShortcut";
export {
  Yt as AlertDialog,
  pt as AlertDialogAction,
  mt as AlertDialogCancel,
  st as AlertDialogContent,
  ct as AlertDialogDescription,
  it as AlertDialogFooter,
  lt as AlertDialogHeader,
  Ue as AlertDialogOverlay,
  nt as AlertDialogPortal,
  dt as AlertDialogTitle,
  er as AlertDialogTrigger,
  We as Command,
  Cr as CommandDialog,
  Vt as CommandEmpty,
  Ut as CommandGroup,
  Ot as CommandInput,
  Wt as CommandItem,
  $t as CommandList,
  Ht as CommandSeparator,
  qt as CommandShortcut,
  yr as ContextMenu,
  Et as ContextMenuCheckboxItem,
  _t as ContextMenuContent,
  hr as ContextMenuGroup,
  Gt as ContextMenuItem,
  Ft as ContextMenuLabel,
  xr as ContextMenuPortal,
  Nr as ContextMenuRadioGroup,
  jt as ContextMenuRadioItem,
  Lt as ContextMenuSeparator,
  Bt as ContextMenuShortcut,
  wr as ContextMenuSub,
  Dt as ContextMenuSubContent,
  Pt as ContextMenuSubTrigger,
  vr as ContextMenuTrigger,
  Yo as Dialog,
  Qt as DialogClose,
  Be as DialogContent,
  at as DialogDescription,
  rt as DialogFooter,
  tt as DialogHeader,
  Le as DialogOverlay,
  et as DialogPortal,
  Oe as DialogTitle,
  Jt as DialogTrigger,
  sr as DropdownMenu,
  St as DropdownMenuCheckboxItem,
  Ct as DropdownMenuContent,
  ir as DropdownMenuGroup,
  kt as DropdownMenuItem,
  zt as DropdownMenuLabel,
  dr as DropdownMenuPortal,
  pr as DropdownMenuRadioGroup,
  Rt as DropdownMenuRadioItem,
  At as DropdownMenuSeparator,
  Mt as DropdownMenuShortcut,
  cr as DropdownMenuSub,
  Nt as DropdownMenuSubContent,
  wt as DropdownMenuSubTrigger,
  lr as DropdownMenuTrigger,
  gr as HoverCard,
  Tt as HoverCardContent,
  br as HoverCardTrigger,
  ar as Popover,
  xt as PopoverContent,
  nr as PopoverTrigger,
  or as Sheet,
  rr as SheetClose,
  gt as SheetContent,
  ht as SheetDescription,
  yt as SheetFooter,
  bt as SheetHeader,
  He as SheetOverlay,
  ut as SheetPortal,
  vt as SheetTitle,
  tr as SheetTrigger,
  ur as Tooltip,
  It as TooltipContent,
  mr as TooltipProvider,
  fr as TooltipTrigger
};
