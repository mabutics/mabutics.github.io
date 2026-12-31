"use strict";
const Portal = (() => {
  const statuses = { published: "公開中", beta: "ベータ版", development: "開発中", maintenance: "メンテナンス中", archived: "公開終了" };
  function safeUrl(value, github = false) {
    try {
      const url = new URL(value);
      return url.protocol === "https:" && !url.username && !url.password && (!github || url.hostname === "github.com") ? url.href : null;
    } catch { return null; }
  }
  function validate(data) {
    if (!Array.isArray(data)) throw new Error("一覧は配列にしてください。");
    const ids = new Set();
    for (const app of data) {
      if (!app || typeof app !== "object" || ["id","name","description","category","version","status","githubUrl"].some(key => typeof app[key] !== "string" || !app[key].trim())) throw new Error("必須項目が不足しています。");
      if (ids.has(app.id) || !/^[a-z0-9][a-z0-9-]*$/.test(app.id)) throw new Error("IDが重複または不正です。");
      ids.add(app.id);
      if (!Object.hasOwn(statuses, app.status) || !safeUrl(app.githubUrl, true)) throw new Error("状態またはGitHub URLが不正です。");
      if (app.url !== null && app.url !== undefined && !safeUrl(app.url)) throw new Error("公開URLが不正です。");
      if (["published","beta"].includes(app.status) && !safeUrl(app.url)) throw new Error("公開中のアプリにはURLが必要です。");
    }
    return data;
  }
  function filter(apps, query, category) {
    const term = query.trim().normalize("NFKC").toLocaleLowerCase("ja");
    return apps.filter(app => (!category || app.category === category) && [app.name,app.description,app.category].join(" ").normalize("NFKC").toLocaleLowerCase("ja").includes(term));
  }
  return { statuses, safeUrl, validate, filter };
})();
if (typeof module !== "undefined") module.exports = Portal;
if (typeof document !== "undefined") {
  const $ = id => document.getElementById(id);
  let apps = [];
  const themeButton = $("theme");
  function updateThemeButton() {
    const dark = document.documentElement.dataset.theme === "dark";
    themeButton.setAttribute("aria-label", dark ? "ライトモードに切り替え" : "ダークモードに切り替え");
    themeButton.setAttribute("aria-pressed", String(dark));
  }
  updateThemeButton();
  themeButton.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("portal-theme", next); } catch {}
    updateThemeButton();
  });
  function element(tag, text, className) {
    const node = document.createElement(tag);
    node.textContent = text;
    if (className) node.className = className;
    return node;
  }
  function link(text, url) {
    const node = element("a", text);
    node.href = url;
    return node;
  }
  function render() {
    const visible = Portal.filter(apps, $("search").value, $("category").value);
    $("apps").replaceChildren();
    $("total").textContent = apps.length;
    $("results").textContent = apps.length ? visible.length + " / " + apps.length + " 件を表示" : "登録アプリ 0 件";
    $("empty").hidden = visible.length > 0;
    $("retry").hidden = true;
    $("reset").hidden = !apps.length;
    $("empty-title").textContent = apps.length ? "条件に一致するアプリがありません" : "最初のアプリを、準備中です。";
    $("empty-description").textContent = apps.length ? "キーワードやカテゴリを変更して、もう一度お試しください。" : "公開したアプリは、ここに並んでいきます。\n新しいツールとの出会いを、お楽しみに。";
    for (const app of visible) {
      const card = element("article", "", "card");
      const meta = element("div", "", "meta");
      meta.append(element("span", app.category, "badge"),element("span", Portal.statuses[app.status]),element("span", "v" + app.version));
      const links = element("div", "", "card-links");
      const url = Portal.safeUrl(app.url);
      if (url && ["published","beta"].includes(app.status)) links.append(link("アプリを開く ↗", url));
      links.append(link("GitHub ↗", Portal.safeUrl(app.githubUrl, true)));
      card.append(meta,element("h3", app.name),element("p", app.description),links);
      $("apps").append(card);
    }
  }
  async function load() {
    $("results").textContent = "読み込み中…";
    $("retry").hidden = true;
    try {
      const response = await fetch("./apps.json", { cache: "no-cache" });
      if (!response.ok) throw new Error("読み込み失敗");
      apps = Portal.validate(await response.json());
      $("category").replaceChildren(new Option("すべてのカテゴリ", ""));
      for (const category of [...new Set(apps.map(app => app.category))].sort((a,b) => a.localeCompare(b,"ja"))) $("category").add(new Option(category,category));
      render();
    } catch {
      $("apps").replaceChildren();
      $("empty").hidden = false;
      $("empty-title").textContent = "アプリ一覧を読み込めませんでした";
      $("empty-description").textContent = "時間をおいて再読み込みしてください。";
      $("results").textContent = "読み込みエラー";
      $("reset").hidden = true;
      $("retry").hidden = false;
    }
  }
  $("search").addEventListener("input", render);
  $("category").addEventListener("change", render);
  $("reset").addEventListener("click", () => { $("search").value = ""; $("category").value = ""; render(); $("search").focus(); });
  $("retry").addEventListener("click", load);
  load();
}
