function o(a, l = {}) {
  const { lowercase: n = !0, separator: e = "-" } = l;
  if (!a) return "";
  let r = a.normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
  return n && (r = r.toLowerCase()), r.replace(/[^a-zA-Z0-9\s-]/g, "").replace(/[\s_]+/g, e).replace(new RegExp(`\\${e}+`, "g"), e).replace(new RegExp(`^\\${e}|\\${e}$`, "g"), "");
}
export {
  o as slugify
};
