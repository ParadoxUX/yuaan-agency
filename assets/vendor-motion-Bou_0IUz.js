import{r as d}from"./vendor-react-D2EMSNBo.js";var f={exports:{}},n={};/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var l=d,_=Symbol.for("react.element"),m=Symbol.for("react.fragment"),R=Object.prototype.hasOwnProperty,y=l.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,w={key:!0,ref:!0,__self:!0,__source:!0};function a(r,e,i){var t,o={},s=null,c=null;i!==void 0&&(s=""+i),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(c=e.ref);for(t in e)R.call(e,t)&&!w.hasOwnProperty(t)&&(o[t]=e[t]);if(r&&r.defaultProps)for(t in e=r.defaultProps,e)o[t]===void 0&&(o[t]=e[t]);return{$$typeof:_,type:r,key:s,ref:c,props:o,_owner:y.current}}n.Fragment=m;n.jsx=a;n.jsxs=a;f.exports=n;var h=f.exports;const x=typeof window<"u",u={current:null},p={current:!1};function v(){if(p.current=!0,!!x)if(window.matchMedia){const r=window.matchMedia("(prefers-reduced-motion)"),e=()=>u.current=r.matches;r.addListener(e),e()}else u.current=!1}function E(){!p.current&&v();const[r]=d.useState(u.current);return r}export{h as j,E as u};
