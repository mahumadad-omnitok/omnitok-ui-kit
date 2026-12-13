import { jsxs as R, Fragment as We, jsx as a } from "react/jsx-runtime";
import * as m from "react";
import { forwardRef as Se, createElement as le, useRef as qe, useState as ae, useEffect as Xe } from "react";
import * as M from "@radix-ui/react-alert-dialog";
import { Command as I } from "cmdk";
import * as b from "@radix-ui/react-dialog";
import * as h from "@radix-ui/react-context-menu";
import * as x from "@radix-ui/react-dropdown-menu";
import * as K from "@radix-ui/react-hover-card";
import * as Z from "@radix-ui/react-popover";
import * as B from "@radix-ui/react-tooltip";
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Re = (...e) => e.filter((o, t, r) => !!o && o.trim() !== "" && r.indexOf(o) === t).join(" ").trim();
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ke = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ze = (e) => e.replace(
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
  const o = Ze(e);
  return o.charAt(0).toUpperCase() + o.slice(1);
};
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var Je = {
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
const Qe = (e) => {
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
const Ye = Se(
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
      ...Je,
      width: o,
      height: o,
      stroke: e,
      strokeWidth: r ? Number(t) * 24 / Number(o) : t,
      className: Re("lucide", s),
      ...!n && !Qe(l) && { "aria-hidden": "true" },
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
const O = (e, o) => {
  const t = Se(
    ({ className: r, ...s }, n) => le(Ye, {
      ref: n,
      iconNode: o,
      className: Re(
        `lucide-${Ke(ye(e))}`,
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
const eo = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]], ze = O("check", eo);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const oo = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]], to = O("chevron-down", oo);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ro = [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]], Ae = O("chevron-right", ro);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ao = [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]], no = O("chevron-up", ao);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const so = [["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]], Me = O("circle", so);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const lo = [
  ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
], io = O("search", lo);
/**
 * @license lucide-react v0.563.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const co = [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
], Ie = O("x", co);
function Te(e) {
  var o, t, r = "";
  if (typeof e == "string" || typeof e == "number") r += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var s = e.length;
    for (o = 0; o < s; o++) e[o] && (t = Te(e[o])) && (r && (r += " "), r += t);
  } else for (t in e) e[t] && (r && (r += " "), r += t);
  return r;
}
function Pe() {
  for (var e, o, t = 0, r = "", s = arguments.length; t < s; t++) (e = arguments[t]) && (o = Te(e)) && (r && (r += " "), r += o);
  return r;
}
const de = "-", po = (e) => {
  const o = uo(e), {
    conflictingClassGroups: t,
    conflictingClassGroupModifiers: r
  } = e;
  return {
    getClassGroupId: (d) => {
      const l = d.split(de);
      return l[0] === "" && l.length !== 1 && l.shift(), De(l, o) || mo(d);
    },
    getConflictingClassGroupIds: (d, l) => {
      const f = t[d] || [];
      return l && r[d] ? [...f, ...r[d]] : f;
    }
  };
}, De = (e, o) => {
  var d;
  if (e.length === 0)
    return o.classGroupId;
  const t = e[0], r = o.nextPart.get(t), s = r ? De(e.slice(1), r) : void 0;
  if (s)
    return s;
  if (o.validators.length === 0)
    return;
  const n = e.join(de);
  return (d = o.validators.find(({
    validator: l
  }) => l(n))) == null ? void 0 : d.classGroupId;
}, ve = /^\[(.+)\]$/, mo = (e) => {
  if (ve.test(e)) {
    const o = ve.exec(e)[1], t = o == null ? void 0 : o.substring(0, o.indexOf(":"));
    if (t)
      return "arbitrary.." + t;
  }
}, uo = (e) => {
  const {
    theme: o,
    prefix: t
  } = e, r = {
    nextPart: /* @__PURE__ */ new Map(),
    validators: []
  };
  return go(Object.entries(e.classGroups), t).forEach(([n, d]) => {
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
      if (fo(s)) {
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
}, fo = (e) => e.isThemeGetter, go = (e, o) => o ? e.map(([t, r]) => {
  const s = r.map((n) => typeof n == "string" ? o + n : typeof n == "object" ? Object.fromEntries(Object.entries(n).map(([d, l]) => [o + d, l])) : n);
  return [t, s];
}) : e, bo = (e) => {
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
}, _e = "!", yo = (e) => {
  const {
    separator: o,
    experimentalParseClassName: t
  } = e, r = o.length === 1, s = o[0], n = o.length, d = (l) => {
    const f = [];
    let u = 0, g = 0, C;
    for (let y = 0; y < l.length; y++) {
      let z = l[y];
      if (u === 0) {
        if (z === s && (r || l.slice(y, y + n) === o)) {
          f.push(l.slice(g, y)), g = y + n;
          continue;
        }
        if (z === "/") {
          C = y;
          continue;
        }
      }
      z === "[" ? u++ : z === "]" && u--;
    }
    const N = f.length === 0 ? l : l.substring(g), _ = N.startsWith(_e), T = _ ? N.substring(1) : N, k = C && C > g ? C - g : void 0;
    return {
      modifiers: f,
      hasImportantModifier: _,
      baseClassName: T,
      maybePostfixModifierPosition: k
    };
  };
  return t ? (l) => t({
    className: l,
    parseClassName: d
  }) : d;
}, vo = (e) => {
  if (e.length <= 1)
    return e;
  const o = [];
  let t = [];
  return e.forEach((r) => {
    r[0] === "[" ? (o.push(...t.sort(), r), t = []) : t.push(r);
  }), o.push(...t.sort()), o;
}, ho = (e) => ({
  cache: bo(e.cacheSize),
  parseClassName: yo(e),
  ...po(e)
}), xo = /\s+/, wo = (e, o) => {
  const {
    parseClassName: t,
    getClassGroupId: r,
    getConflictingClassGroupIds: s
  } = o, n = [], d = e.trim().split(xo);
  let l = "";
  for (let f = d.length - 1; f >= 0; f -= 1) {
    const u = d[f], {
      modifiers: g,
      hasImportantModifier: C,
      baseClassName: N,
      maybePostfixModifierPosition: _
    } = t(u);
    let T = !!_, k = r(T ? N.substring(0, _) : N);
    if (!k) {
      if (!T) {
        l = u + (l.length > 0 ? " " + l : l);
        continue;
      }
      if (k = r(N), !k) {
        l = u + (l.length > 0 ? " " + l : l);
        continue;
      }
      T = !1;
    }
    const y = vo(g).join(":"), z = C ? y + _e : y, P = z + k;
    if (n.includes(P))
      continue;
    n.push(P);
    const U = s(k, T);
    for (let L = 0; L < U.length; ++L) {
      const J = U[L];
      n.push(z + J);
    }
    l = u + (l.length > 0 ? " " + l : l);
  }
  return l;
};
function No() {
  let e = 0, o, t, r = "";
  for (; e < arguments.length; )
    (o = arguments[e++]) && (t = Ge(o)) && (r && (r += " "), r += t);
  return r;
}
const Ge = (e) => {
  if (typeof e == "string")
    return e;
  let o, t = "";
  for (let r = 0; r < e.length; r++)
    e[r] && (o = Ge(e[r])) && (t && (t += " "), t += o);
  return t;
};
function xe(e, ...o) {
  let t, r, s, n = d;
  function d(f) {
    const u = o.reduce((g, C) => C(g), e());
    return t = ho(u), r = t.cache.get, s = t.cache.set, n = l, l(f);
  }
  function l(f) {
    const u = r(f);
    if (u)
      return u;
    const g = wo(f, t);
    return s(f, g), g;
  }
  return function() {
    return n(No.apply(null, arguments));
  };
}
const v = (e) => {
  const o = (t) => t[e] || [];
  return o.isThemeGetter = !0, o;
}, Ee = /^\[(?:([a-z-]+):)?(.+)\]$/i, Co = /^\d+\/\d+$/, ko = /* @__PURE__ */ new Set(["px", "full", "screen"]), So = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, Ro = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, zo = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/, Ao = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, Mo = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, E = (e) => $(e) || ko.has(e) || Co.test(e), j = (e) => V(e, "length", jo), $ = (e) => !!e && !Number.isNaN(Number(e)), ne = (e) => V(e, "number", $), W = (e) => !!e && Number.isInteger(Number(e)), Io = (e) => e.endsWith("%") && $(e.slice(0, -1)), p = (e) => Ee.test(e), F = (e) => So.test(e), To = /* @__PURE__ */ new Set(["length", "size", "percentage"]), Po = (e) => V(e, To, je), Do = (e) => V(e, "position", je), _o = /* @__PURE__ */ new Set(["image", "url"]), Go = (e) => V(e, _o, Lo), Eo = (e) => V(e, "", Fo), q = () => !0, V = (e, o, t) => {
  const r = Ee.exec(e);
  return r ? r[1] ? typeof o == "string" ? r[1] === o : o.has(r[1]) : t(r[2]) : !1;
}, jo = (e) => (
  // `colorFunctionRegex` check is necessary because color functions can have percentages in them which which would be incorrectly classified as lengths.
  // For example, `hsl(0 0% 0%)` would be classified as a length without this check.
  // I could also use lookbehind assertion in `lengthUnitRegex` but that isn't supported widely enough.
  Ro.test(e) && !zo.test(e)
), je = () => !1, Fo = (e) => Ao.test(e), Lo = (e) => Mo.test(e), we = () => {
  const e = v("colors"), o = v("spacing"), t = v("blur"), r = v("brightness"), s = v("borderColor"), n = v("borderRadius"), d = v("borderSpacing"), l = v("borderWidth"), f = v("contrast"), u = v("grayscale"), g = v("hueRotate"), C = v("invert"), N = v("gap"), _ = v("gradientColorStops"), T = v("gradientColorStopPositions"), k = v("inset"), y = v("margin"), z = v("opacity"), P = v("padding"), U = v("saturate"), L = v("scale"), J = v("sepia"), ce = v("skew"), pe = v("space"), me = v("translate"), ee = () => ["auto", "contain", "none"], oe = () => ["auto", "hidden", "clip", "visible", "scroll"], te = () => ["auto", p, o], w = () => [p, o], ue = () => ["", E, j], Q = () => ["auto", $, p], fe = () => ["bottom", "center", "left", "left-bottom", "left-top", "right", "right-bottom", "right-top", "top"], Y = () => ["solid", "dashed", "dotted", "double", "none"], ge = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], re = () => ["start", "end", "center", "between", "around", "evenly", "stretch"], H = () => ["", "0", p], be = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], G = () => [$, p];
  return {
    cacheSize: 500,
    separator: ":",
    theme: {
      colors: [q],
      spacing: [E, j],
      blur: ["none", "", F, p],
      brightness: G(),
      borderColor: [e],
      borderRadius: ["none", "", "full", F, p],
      borderSpacing: w(),
      borderWidth: ue(),
      contrast: G(),
      grayscale: H(),
      hueRotate: G(),
      invert: H(),
      gap: w(),
      gradientColorStops: [e],
      gradientColorStopPositions: [Io, j],
      inset: te(),
      margin: te(),
      opacity: G(),
      padding: w(),
      saturate: G(),
      scale: G(),
      sepia: H(),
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
        overflow: oe()
      }],
      /**
       * Overflow X
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-x": [{
        "overflow-x": oe()
      }],
      /**
       * Overflow Y
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-y": [{
        "overflow-y": oe()
      }],
      /**
       * Overscroll Behavior
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      overscroll: [{
        overscroll: ee()
      }],
      /**
       * Overscroll Behavior X
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-x": [{
        "overscroll-x": ee()
      }],
      /**
       * Overscroll Behavior Y
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-y": [{
        "overscroll-y": ee()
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
        z: ["auto", W, p]
      }],
      // Flexbox and Grid
      /**
       * Flex Basis
       * @see https://tailwindcss.com/docs/flex-basis
       */
      basis: [{
        basis: te()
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
        grow: H()
      }],
      /**
       * Flex Shrink
       * @see https://tailwindcss.com/docs/flex-shrink
       */
      shrink: [{
        shrink: H()
      }],
      /**
       * Order
       * @see https://tailwindcss.com/docs/order
       */
      order: [{
        order: ["first", "last", "none", W, p]
      }],
      /**
       * Grid Template Columns
       * @see https://tailwindcss.com/docs/grid-template-columns
       */
      "grid-cols": [{
        "grid-cols": [q]
      }],
      /**
       * Grid Column Start / End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start-end": [{
        col: ["auto", {
          span: ["full", W, p]
        }, p]
      }],
      /**
       * Grid Column Start
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start": [{
        "col-start": Q()
      }],
      /**
       * Grid Column End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-end": [{
        "col-end": Q()
      }],
      /**
       * Grid Template Rows
       * @see https://tailwindcss.com/docs/grid-template-rows
       */
      "grid-rows": [{
        "grid-rows": [q]
      }],
      /**
       * Grid Row Start / End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start-end": [{
        row: ["auto", {
          span: [W, p]
        }, p]
      }],
      /**
       * Grid Row Start
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start": [{
        "row-start": Q()
      }],
      /**
       * Grid Row End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-end": [{
        "row-end": Q()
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
        justify: ["normal", ...re()]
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
        content: ["normal", ...re(), "baseline"]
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
        "place-content": [...re(), "baseline"]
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
        p: [P]
      }],
      /**
       * Padding X
       * @see https://tailwindcss.com/docs/padding
       */
      px: [{
        px: [P]
      }],
      /**
       * Padding Y
       * @see https://tailwindcss.com/docs/padding
       */
      py: [{
        py: [P]
      }],
      /**
       * Padding Start
       * @see https://tailwindcss.com/docs/padding
       */
      ps: [{
        ps: [P]
      }],
      /**
       * Padding End
       * @see https://tailwindcss.com/docs/padding
       */
      pe: [{
        pe: [P]
      }],
      /**
       * Padding Top
       * @see https://tailwindcss.com/docs/padding
       */
      pt: [{
        pt: [P]
      }],
      /**
       * Padding Right
       * @see https://tailwindcss.com/docs/padding
       */
      pr: [{
        pr: [P]
      }],
      /**
       * Padding Bottom
       * @see https://tailwindcss.com/docs/padding
       */
      pb: [{
        pb: [P]
      }],
      /**
       * Padding Left
       * @see https://tailwindcss.com/docs/padding
       */
      pl: [{
        pl: [P]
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
        font: ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black", ne]
      }],
      /**
       * Font Family
       * @see https://tailwindcss.com/docs/font-family
       */
      "font-family": [{
        font: [q]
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
        "line-clamp": ["none", $, ne]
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
        "placeholder-opacity": [z]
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
        "text-opacity": [z]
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
        decoration: [...Y(), "wavy"]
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
        "bg-opacity": [z]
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
        bg: [...fe(), Do]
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
        bg: ["auto", "cover", "contain", Po]
      }],
      /**
       * Background Image
       * @see https://tailwindcss.com/docs/background-image
       */
      "bg-image": [{
        bg: ["none", {
          "gradient-to": ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
        }, Go]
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
        from: [T]
      }],
      /**
       * Gradient Color Stops Via Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via-pos": [{
        via: [T]
      }],
      /**
       * Gradient Color Stops To Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to-pos": [{
        to: [T]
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
        "border-opacity": [z]
      }],
      /**
       * Border Style
       * @see https://tailwindcss.com/docs/border-style
       */
      "border-style": [{
        border: [...Y(), "hidden"]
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
        "divide-opacity": [z]
      }],
      /**
       * Divide Style
       * @see https://tailwindcss.com/docs/divide-style
       */
      "divide-style": [{
        divide: Y()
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
        outline: ["", ...Y()]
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
        "ring-opacity": [z]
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
        shadow: ["", "inner", "none", F, Eo]
      }],
      /**
       * Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow-color
       */
      "shadow-color": [{
        shadow: [q]
      }],
      /**
       * Opacity
       * @see https://tailwindcss.com/docs/opacity
       */
      opacity: [{
        opacity: [z]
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
        saturate: [U]
      }],
      /**
       * Sepia
       * @see https://tailwindcss.com/docs/sepia
       */
      sepia: [{
        sepia: [J]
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
        "backdrop-opacity": [z]
      }],
      /**
       * Backdrop Saturate
       * @see https://tailwindcss.com/docs/backdrop-saturate
       */
      "backdrop-saturate": [{
        "backdrop-saturate": [U]
      }],
      /**
       * Backdrop Sepia
       * @see https://tailwindcss.com/docs/backdrop-sepia
       */
      "backdrop-sepia": [{
        "backdrop-sepia": [J]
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
        rotate: [W, p]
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
        stroke: [E, j, ne]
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
  X(e, "cacheSize", o), X(e, "prefix", t), X(e, "separator", r), X(e, "experimentalParseClassName", s);
  for (const l in d)
    $o(e[l], d[l]);
  for (const l in n)
    Bo(e[l], n[l]);
  return e;
}, X = (e, o, t) => {
  t !== void 0 && (e[o] = t);
}, $o = (e, o) => {
  if (o)
    for (const t in o)
      X(e, t, o[t]);
}, Bo = (e, o) => {
  if (o)
    for (const t in o) {
      const r = o[t];
      r !== void 0 && (e[t] = (e[t] || []).concat(r));
    }
}, Vo = (e, ...o) => typeof e == "function" ? xe(we, e, ...o) : xe(() => Oo(we(), e), ...o), D = {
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
}, Uo = [70, 50, 30, 10], Ho = {
  "celeste-text": "#1A75A0",
  "magenta-fill": "#E0156D"
}, Wo = (e, o) => "#" + [1, 3, 5].map((t) => Math.round(parseInt(e.slice(t, t + 2), 16) * (o / 100) + 255 * (1 - o / 100))).map((t) => t.toString(16).padStart(2, "0")).join("").toUpperCase(), c = (() => {
  const e = {};
  for (const o of ["indigo", "purple", "magenta", "celeste", "navy"]) {
    e[o] = D[o];
    for (const t of Uo) e[`${o}-${t}`] = Wo(D[o], t);
  }
  return e.ice = D.ice, Object.assign(e, Ho), e;
})(), Ne = {
  "color-sidebar": "#211F4B",
  "color-primary": "#4D4A9D"
};
c.navy, c.indigo, c.navy, c["indigo-70"], c.magenta, c["magenta-fill"], c["magenta-70"], c.purple, c.indigo, c.magenta, c["celeste-text"], c["indigo-50"], c["magenta-50"], c.celeste, c.navy, c["purple-70"];
c.navy, c["indigo-10"], c.ice, c.navy, c.ice, c.navy, c.ice, c.indigo, c.navy, c["indigo-10"], c.navy, c.indigo, c.navy, c.ice, c["purple-10"];
const qo = {
  sticky: 10,
  overlay: 50,
  modal: 50,
  dropdown: 60,
  popover: 60,
  toast: 70,
  tooltip: 80
}, A = "#FFFFFF", S = 4.5, se = 3;
c.indigo, c.navy, c.navy, c.purple, c.indigo, c.indigo, D.ice, c.navy, c.navy, D.ice, c["celeste-text"], c["celeste-text"], D.ice, c["magenta-fill"], c.indigo, c.indigo, D.ice, D.magenta, D.magenta, D.magenta, D.celeste, D.ice, Ne["color-primary"], Ne["color-sidebar"];
const Xo = Vo({
  extend: {
    classGroups: {
      z: [{ z: Object.keys(qo) }]
    },
    theme: {
      borderRadius: ["overlay-modal", "overlay-alert", "overlay-popup", "overlay-item", "overlay-control"],
      spacing: ["overlay", "overlay-compact"]
    }
  }
});
function i(...e) {
  return Xo(Pe(e));
}
function Ko() {
  const e = qe(null), [o, t] = ae(!1), [r, s] = ae(!1), [n, d] = ae(!1);
  return Xe(() => {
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
function Zo({ canScrollUp: e, canScrollDown: o, isScrollable: t, className: r }) {
  return t ? /* @__PURE__ */ R(We, { children: [
    /* @__PURE__ */ a(
      "div",
      {
        className: i(
          "absolute top-0 left-0 right-0 h-8 pointer-events-none z-20 transition-opacity duration-300",
          "bg-gradient-to-b from-overlay-glass/90 to-transparent",
          e ? "opacity-100" : "opacity-0",
          r
        ),
        children: /* @__PURE__ */ a("div", { className: "flex justify-center pt-2", children: /* @__PURE__ */ a(no, { className: "h-4 w-4 text-overlay-scroll animate-bounce" }) })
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
        children: /* @__PURE__ */ a("div", { className: "flex justify-center pb-2 items-end h-full", children: /* @__PURE__ */ a(to, { className: "h-4 w-4 text-overlay-scroll animate-bounce" }) })
      }
    )
  ] }) : null;
}
const Jo = b.Root, Kt = b.Trigger, Qo = b.Portal, Zt = b.Close, Fe = m.forwardRef(({ className: e, ...o }, t) => /* @__PURE__ */ a(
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
Fe.displayName = b.Overlay.displayName;
const Yo = {
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-lg",
  xl: "max-w-xl",
  "2xl": "max-w-2xl",
  "3xl": "max-w-3xl",
  "4xl": "max-w-4xl",
  "5xl": "max-w-5xl",
  "6xl": "max-w-6xl"
}, Le = m.forwardRef(({ className: e, children: o, showClose: t = !0, size: r = "lg", ...s }, n) => {
  const { scrollRef: d, canScrollUp: l, canScrollDown: f, isScrollable: u } = Ko();
  return /* @__PURE__ */ R(Qo, { children: [
    /* @__PURE__ */ a(Fe, {}),
    /* @__PURE__ */ R(
      b.Content,
      {
        ref: n,
        "aria-modal": "true",
        className: i(
          "fixed left-[50%] top-[50%] z-modal grid w-full translate-x-[-50%] translate-y-[-50%] gap-4",
          Yo[r],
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
          /* @__PURE__ */ R("div", { className: "relative flex flex-col overflow-hidden", children: [
            /* @__PURE__ */ a("div", { ref: d, className: "flex-1 overflow-y-auto px-overlay omk-modal-scroll", children: o }),
            /* @__PURE__ */ a(Zo, { canScrollUp: l, canScrollDown: f, isScrollable: u })
          ] }),
          t && /* @__PURE__ */ R(b.Close, { className: "absolute right-4 top-4 z-30 rounded-overlay-control p-2 opacity-70 ring-offset-overlay-background transition-all hover:opacity-100 hover:bg-overlay-muted/80 focus:outline-none focus:ring-2 focus:ring-overlay-ring focus:ring-offset-2 disabled:pointer-events-none", children: [
            /* @__PURE__ */ a(Ie, { className: "h-4 w-4" }),
            /* @__PURE__ */ a("span", { className: "sr-only", children: "Close" })
          ] })
        ]
      }
    )
  ] });
});
Le.displayName = b.Content.displayName;
const et = ({ className: e, ...o }) => /* @__PURE__ */ a(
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
et.displayName = "DialogHeader";
const ot = ({ className: e, ...o }) => /* @__PURE__ */ a(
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
ot.displayName = "DialogFooter";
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
const tt = m.forwardRef(({ className: e, ...o }, t) => /* @__PURE__ */ a(b.Description, { ref: t, className: i("text-sm text-overlay-text-secondary mt-1", e), ...o }));
tt.displayName = b.Description.displayName;
const Ce = (e) => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e, ke = Pe, $e = (e, o) => (t) => {
  var r;
  if ((o == null ? void 0 : o.variants) == null) return ke(e, t == null ? void 0 : t.class, t == null ? void 0 : t.className);
  const { variants: s, defaultVariants: n } = o, d = Object.keys(s).map((u) => {
    const g = t == null ? void 0 : t[u], C = n == null ? void 0 : n[u];
    if (g === null) return null;
    const N = Ce(g) || Ce(C);
    return s[u][N];
  }), l = t && Object.entries(t).reduce((u, g) => {
    let [C, N] = g;
    return N === void 0 || (u[C] = N), u;
  }, {}), f = o == null || (r = o.compoundVariants) === null || r === void 0 ? void 0 : r.reduce((u, g) => {
    let { class: C, className: N, ..._ } = g;
    return Object.entries(_).every((T) => {
      let [k, y] = T;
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
  return ke(e, d, f, t == null ? void 0 : t.class, t == null ? void 0 : t.className);
}, Be = $e(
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
), Jt = M.Root, Qt = M.Trigger, rt = M.Portal, Ve = m.forwardRef(({ className: e, ...o }, t) => /* @__PURE__ */ a(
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
Ve.displayName = M.Overlay.displayName;
const at = m.forwardRef(({ className: e, ...o }, t) => /* @__PURE__ */ R(rt, { children: [
  /* @__PURE__ */ a(Ve, {}),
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
at.displayName = M.Content.displayName;
const nt = ({ className: e, ...o }) => /* @__PURE__ */ a("div", { className: i("flex flex-col space-y-2 text-center sm:text-left", e), ...o });
nt.displayName = "AlertDialogHeader";
const st = ({ className: e, ...o }) => /* @__PURE__ */ a("div", { className: i("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", e), ...o });
st.displayName = "AlertDialogFooter";
const lt = m.forwardRef(({ className: e, ...o }, t) => /* @__PURE__ */ a(M.Title, { ref: t, className: i("text-lg font-semibold", e), ...o }));
lt.displayName = M.Title.displayName;
const it = m.forwardRef(({ className: e, ...o }, t) => /* @__PURE__ */ a(
  M.Description,
  {
    ref: t,
    className: i("text-sm text-overlay-muted-foreground", e),
    ...o
  }
));
it.displayName = M.Description.displayName;
const dt = m.forwardRef(({ className: e, ...o }, t) => /* @__PURE__ */ a(M.Action, { ref: t, className: i(Be(), e), ...o }));
dt.displayName = M.Action.displayName;
const ct = m.forwardRef(({ className: e, ...o }, t) => /* @__PURE__ */ a(
  M.Cancel,
  {
    ref: t,
    className: i(Be({ variant: "outline" }), "mt-2 sm:mt-0", e),
    ...o
  }
));
ct.displayName = M.Cancel.displayName;
const Yt = b.Root, er = b.Trigger, or = b.Close, pt = b.Portal, Ue = m.forwardRef(({ className: e, ...o }, t) => /* @__PURE__ */ a(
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
Ue.displayName = b.Overlay.displayName;
const mt = $e(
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
), ut = m.forwardRef(
  ({ side: e = "right", className: o, children: t, ...r }, s) => /* @__PURE__ */ R(pt, { children: [
    /* @__PURE__ */ a(Ue, {}),
    /* @__PURE__ */ R(b.Content, { ref: s, className: i(mt({ side: e }), o), ...r, children: [
      t,
      /* @__PURE__ */ R(b.Close, { className: "absolute right-4 top-4 rounded-overlay-control opacity-70 ring-offset-overlay-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-overlay-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-overlay-muted", children: [
        /* @__PURE__ */ a(Ie, { className: "h-4 w-4" }),
        /* @__PURE__ */ a("span", { className: "sr-only", children: "Close" })
      ] })
    ] })
  ] })
);
ut.displayName = b.Content.displayName;
const ft = ({ className: e, ...o }) => /* @__PURE__ */ a("div", { className: i("flex flex-col space-y-2 text-center sm:text-left", e), ...o });
ft.displayName = "SheetHeader";
const gt = ({ className: e, ...o }) => /* @__PURE__ */ a("div", { className: i("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", e), ...o });
gt.displayName = "SheetFooter";
const bt = m.forwardRef(({ className: e, ...o }, t) => /* @__PURE__ */ a(
  b.Title,
  {
    ref: t,
    className: i("text-lg font-semibold text-overlay-surface-foreground", e),
    ...o
  }
));
bt.displayName = b.Title.displayName;
const yt = m.forwardRef(({ className: e, ...o }, t) => /* @__PURE__ */ a(b.Description, { ref: t, className: i("text-sm text-overlay-muted-foreground", e), ...o }));
yt.displayName = b.Description.displayName;
const tr = Z.Root, rr = Z.Trigger, vt = m.forwardRef(({ className: e, align: o = "center", sideOffset: t = 4, ...r }, s) => /* @__PURE__ */ a(Z.Portal, { children: /* @__PURE__ */ a(
  Z.Content,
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
vt.displayName = Z.Content.displayName;
const ar = x.Root, nr = x.Trigger, sr = x.Group, lr = x.Portal, ir = x.Sub, dr = x.RadioGroup, ht = m.forwardRef(({ className: e, inset: o, children: t, ...r }, s) => /* @__PURE__ */ R(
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
      /* @__PURE__ */ a(Ae, { className: "ml-auto h-4 w-4" })
    ]
  }
));
ht.displayName = x.SubTrigger.displayName;
const xt = m.forwardRef(({ className: e, ...o }, t) => /* @__PURE__ */ a(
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
xt.displayName = x.SubContent.displayName;
const wt = m.forwardRef(({ className: e, sideOffset: o = 4, ...t }, r) => /* @__PURE__ */ a(x.Portal, { children: /* @__PURE__ */ a(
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
wt.displayName = x.Content.displayName;
const Nt = m.forwardRef(({ className: e, inset: o, ...t }, r) => /* @__PURE__ */ a(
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
Nt.displayName = x.Item.displayName;
const Ct = m.forwardRef(({ className: e, children: o, checked: t, ...r }, s) => /* @__PURE__ */ R(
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
      /* @__PURE__ */ a("span", { className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center", children: /* @__PURE__ */ a(x.ItemIndicator, { children: /* @__PURE__ */ a(ze, { className: "h-4 w-4" }) }) }),
      o
    ]
  }
));
Ct.displayName = x.CheckboxItem.displayName;
const kt = m.forwardRef(({ className: e, children: o, ...t }, r) => /* @__PURE__ */ R(
  x.RadioItem,
  {
    ref: r,
    className: i(
      "relative flex cursor-default select-none items-center rounded-overlay-item py-1.5 pl-8 pr-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-overlay-ring transition-colors focus:bg-overlay-hover focus:text-overlay-hover-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
      e
    ),
    ...t,
    children: [
      /* @__PURE__ */ a("span", { className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center", children: /* @__PURE__ */ a(x.ItemIndicator, { children: /* @__PURE__ */ a(Me, { className: "h-2 w-2 fill-current" }) }) }),
      o
    ]
  }
));
kt.displayName = x.RadioItem.displayName;
const St = m.forwardRef(({ className: e, inset: o, ...t }, r) => /* @__PURE__ */ a(
  x.Label,
  {
    ref: r,
    className: i("px-2 py-1.5 text-sm font-semibold", o && "pl-8", e),
    ...t
  }
));
St.displayName = x.Label.displayName;
const Rt = m.forwardRef(({ className: e, ...o }, t) => /* @__PURE__ */ a(x.Separator, { ref: t, className: i("-mx-1 my-1 h-px bg-overlay-muted", e), ...o }));
Rt.displayName = x.Separator.displayName;
const zt = ({ className: e, ...o }) => /* @__PURE__ */ a("span", { className: i("ml-auto text-xs tracking-widest opacity-60", e), ...o });
zt.displayName = "DropdownMenuShortcut";
const cr = B.Provider, pr = B.Root, mr = B.Trigger, At = m.forwardRef(({ className: e, sideOffset: o = 4, ...t }, r) => /* @__PURE__ */ a(B.Portal, { children: /* @__PURE__ */ a(
  B.Content,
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
At.displayName = B.Content.displayName;
const ur = K.Root, fr = K.Trigger, Mt = m.forwardRef(({ className: e, align: o = "center", sideOffset: t = 4, ...r }, s) => /* @__PURE__ */ a(K.Portal, { children: /* @__PURE__ */ a(
  K.Content,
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
Mt.displayName = K.Content.displayName;
const gr = h.Root, br = h.Trigger, yr = h.Group, vr = h.Portal, hr = h.Sub, xr = h.RadioGroup, It = m.forwardRef(({ className: e, inset: o, children: t, ...r }, s) => /* @__PURE__ */ R(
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
      /* @__PURE__ */ a(Ae, { className: "ml-auto h-4 w-4" })
    ]
  }
));
It.displayName = h.SubTrigger.displayName;
const Tt = m.forwardRef(({ className: e, ...o }, t) => /* @__PURE__ */ a(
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
Tt.displayName = h.SubContent.displayName;
const Pt = m.forwardRef(({ className: e, ...o }, t) => /* @__PURE__ */ a(h.Portal, { children: /* @__PURE__ */ a(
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
Pt.displayName = h.Content.displayName;
const Dt = m.forwardRef(({ className: e, inset: o, ...t }, r) => /* @__PURE__ */ a(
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
Dt.displayName = h.Item.displayName;
const _t = m.forwardRef(({ className: e, children: o, checked: t, ...r }, s) => /* @__PURE__ */ R(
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
      /* @__PURE__ */ a("span", { className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center", children: /* @__PURE__ */ a(h.ItemIndicator, { children: /* @__PURE__ */ a(ze, { className: "h-4 w-4" }) }) }),
      o
    ]
  }
));
_t.displayName = h.CheckboxItem.displayName;
const Gt = m.forwardRef(({ className: e, children: o, ...t }, r) => /* @__PURE__ */ R(
  h.RadioItem,
  {
    ref: r,
    className: i(
      "relative flex cursor-default select-none items-center rounded-overlay-item py-1.5 pl-8 pr-2 text-sm outline-none focus:bg-overlay-hover focus:text-overlay-hover-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
      e
    ),
    ...t,
    children: [
      /* @__PURE__ */ a("span", { className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center", children: /* @__PURE__ */ a(h.ItemIndicator, { children: /* @__PURE__ */ a(Me, { className: "h-2 w-2 fill-current" }) }) }),
      o
    ]
  }
));
Gt.displayName = h.RadioItem.displayName;
const Et = m.forwardRef(({ className: e, inset: o, ...t }, r) => /* @__PURE__ */ a(
  h.Label,
  {
    ref: r,
    className: i("px-2 py-1.5 text-sm font-semibold text-overlay-surface-foreground", o && "pl-8", e),
    ...t
  }
));
Et.displayName = h.Label.displayName;
const jt = m.forwardRef(({ className: e, ...o }, t) => /* @__PURE__ */ a(h.Separator, { ref: t, className: i("-mx-1 my-1 h-px bg-overlay-border", e), ...o }));
jt.displayName = h.Separator.displayName;
const Ft = ({ className: e, ...o }) => /* @__PURE__ */ a("span", { className: i("ml-auto text-xs tracking-widest text-overlay-muted-foreground", e), ...o });
Ft.displayName = "ContextMenuShortcut";
const He = m.forwardRef(({ className: e, ...o }, t) => /* @__PURE__ */ a(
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
He.displayName = I.displayName;
const wr = ({ children: e, ...o }) => /* @__PURE__ */ a(Jo, { ...o, children: /* @__PURE__ */ R(Le, { className: "overflow-hidden p-0 shadow-lg", children: [
  /* @__PURE__ */ a(Oe, { className: "sr-only", children: "Buscar comando" }),
  /* @__PURE__ */ a(He, { className: "[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-overlay-muted-foreground [&_[cmdk-group]:not([hidden])_~[cmdk-group]]:pt-0 [&_[cmdk-group]]:px-2 [&_[cmdk-input-wrapper]_svg]:h-5 [&_[cmdk-input-wrapper]_svg]:w-5 [&_[cmdk-input]]:h-12 [&_[cmdk-item]]:px-2 [&_[cmdk-item]]:py-3 [&_[cmdk-item]_svg]:h-5 [&_[cmdk-item]_svg]:w-5", children: e })
] }) }), Lt = m.forwardRef(({ className: e, ...o }, t) => (
  // cmdk styles and sizes the icon through this attribute (not a React prop, hence the spread)
  /* @__PURE__ */ R("div", { className: "flex items-center border-b border-overlay-border px-3", "cmdk-input-wrapper": "", children: [
    /* @__PURE__ */ a(io, { className: "mr-2 h-4 w-4 shrink-0 opacity-50" }),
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
Lt.displayName = I.Input.displayName;
const Ot = m.forwardRef(({ className: e, ...o }, t) => /* @__PURE__ */ a(
  I.List,
  {
    ref: t,
    className: i("max-h-[300px] overflow-y-auto overflow-x-hidden", e),
    ...o
  }
));
Ot.displayName = I.List.displayName;
const $t = m.forwardRef((e, o) => /* @__PURE__ */ a(I.Empty, { ref: o, className: "py-6 text-center text-sm", ...e }));
$t.displayName = I.Empty.displayName;
const Bt = m.forwardRef(({ className: e, ...o }, t) => /* @__PURE__ */ a(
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
Bt.displayName = I.Group.displayName;
const Vt = m.forwardRef(({ className: e, ...o }, t) => /* @__PURE__ */ a(I.Separator, { ref: t, className: i("-mx-1 h-px bg-overlay-border", e), ...o }));
Vt.displayName = I.Separator.displayName;
const Ut = m.forwardRef(({ className: e, ...o }, t) => /* @__PURE__ */ a(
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
Ut.displayName = I.Item.displayName;
const Ht = ({ className: e, ...o }) => /* @__PURE__ */ a("span", { className: i("ml-auto text-xs tracking-widest text-overlay-muted-foreground", e), ...o });
Ht.displayName = "CommandShortcut";
export {
  Jt as AlertDialog,
  dt as AlertDialogAction,
  ct as AlertDialogCancel,
  at as AlertDialogContent,
  it as AlertDialogDescription,
  st as AlertDialogFooter,
  nt as AlertDialogHeader,
  Ve as AlertDialogOverlay,
  rt as AlertDialogPortal,
  lt as AlertDialogTitle,
  Qt as AlertDialogTrigger,
  He as Command,
  wr as CommandDialog,
  $t as CommandEmpty,
  Bt as CommandGroup,
  Lt as CommandInput,
  Ut as CommandItem,
  Ot as CommandList,
  Vt as CommandSeparator,
  Ht as CommandShortcut,
  gr as ContextMenu,
  _t as ContextMenuCheckboxItem,
  Pt as ContextMenuContent,
  yr as ContextMenuGroup,
  Dt as ContextMenuItem,
  Et as ContextMenuLabel,
  vr as ContextMenuPortal,
  xr as ContextMenuRadioGroup,
  Gt as ContextMenuRadioItem,
  jt as ContextMenuSeparator,
  Ft as ContextMenuShortcut,
  hr as ContextMenuSub,
  Tt as ContextMenuSubContent,
  It as ContextMenuSubTrigger,
  br as ContextMenuTrigger,
  Jo as Dialog,
  Zt as DialogClose,
  Le as DialogContent,
  tt as DialogDescription,
  ot as DialogFooter,
  et as DialogHeader,
  Fe as DialogOverlay,
  Qo as DialogPortal,
  Oe as DialogTitle,
  Kt as DialogTrigger,
  ar as DropdownMenu,
  Ct as DropdownMenuCheckboxItem,
  wt as DropdownMenuContent,
  sr as DropdownMenuGroup,
  Nt as DropdownMenuItem,
  St as DropdownMenuLabel,
  lr as DropdownMenuPortal,
  dr as DropdownMenuRadioGroup,
  kt as DropdownMenuRadioItem,
  Rt as DropdownMenuSeparator,
  zt as DropdownMenuShortcut,
  ir as DropdownMenuSub,
  xt as DropdownMenuSubContent,
  ht as DropdownMenuSubTrigger,
  nr as DropdownMenuTrigger,
  ur as HoverCard,
  Mt as HoverCardContent,
  fr as HoverCardTrigger,
  tr as Popover,
  vt as PopoverContent,
  rr as PopoverTrigger,
  Yt as Sheet,
  or as SheetClose,
  ut as SheetContent,
  yt as SheetDescription,
  gt as SheetFooter,
  ft as SheetHeader,
  Ue as SheetOverlay,
  pt as SheetPortal,
  bt as SheetTitle,
  er as SheetTrigger,
  pr as Tooltip,
  At as TooltipContent,
  cr as TooltipProvider,
  mr as TooltipTrigger
};
