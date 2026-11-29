(function () {
  "use strict";

  var q = document.getElementById("q");
  var sug = document.getElementById("sug");
  var countEl = document.getElementById("count");
  var emptyEl = document.getElementById("empty");
  var toast = document.getElementById("toast");
  var menuBtn = document.getElementById("menu-btn");

  var sections = Array.prototype.slice.call(document.querySelectorAll("main section"));
  var rows = Array.prototype.slice.call(document.querySelectorAll("main .row, main .box"));
  var groups = Array.prototype.slice.call(document.querySelectorAll("main .group"));

  // cache lowercase text per row once
  var texts = rows.map(function (r) { return r.textContent.toLowerCase(); });

  /* ---------------- filtering ---------------- */
  function filter() {
    var tokens = q.value.toLowerCase().split(/\s+/).filter(Boolean);
    var shown = 0;
    rows.forEach(function (r, i) {
      var ok = tokens.every(function (t) { return texts[i].indexOf(t) !== -1; });
      r.hidden = !ok;
      if (ok) shown++;
    });
    groups.forEach(function (g) {
      g.hidden = !g.querySelector(".row:not([hidden]), .box:not([hidden])");
    });
    sections.forEach(function (s) {
      var any = s.querySelector(".row:not([hidden]), .box:not([hidden])");
      s.hidden = !any;
    });
    emptyEl.hidden = shown > 0 || tokens.length === 0;
    countEl.textContent = tokens.length ? shown + " match" + (shown === 1 ? "" : "es") : "";
    updateNav();
  }

  function updateNav() {
    document.querySelectorAll("nav li").forEach(function (li) {
      var a = li.querySelector(":scope > a");
      var target = document.getElementById(a.getAttribute("href").slice(1));
      var hidden = target && (target.hidden || target.closest("[hidden]"));
      li.classList.toggle("empty", !!hidden);
    });
  }

  /* ---------------- autocomplete ---------------- */
  var DATE_VALUES = ["today", "yesterday", "tomorrow", "thisweek", "lastweek", "thismonth", "lastmonth", "thisyear", "lastyear",
    "last7days", "last2weeks", "last3months",
    "monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday",
    "january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december",
    "unknown"];
  var DATE_FUNCS = ["dm", "dc", "da", "dr", "rc", "datemodified", "datecreated", "dateaccessed", "daterun", "recentchange"];
  var SIZE_VALUES = ["tiny", "small", "medium", "large", "huge", "gigantic", "empty", "unknown", ">1gb", ">100mb", "<1mb", "10mb..50mb"];
  var VALUES = {
    "size": SIZE_VALUES,
    "ext": ["mp3;flac", "jpg;png", "pdf", "docx", "exe", "zip", "txt"],
    "attributes": ["h", "r", "s", "d", "rash"], "attrib": ["h", "r", "s", "d", "rash"],
    "orientation": ["landscape", "portrait"]
  };
  DATE_FUNCS.forEach(function (f) { VALUES[f] = DATE_VALUES; });

  // names listed in the Everything 1.4 built-in help
  var NAMES = ("case: diacritics: ascii: utf8: wfn: wholefilename: wholeword: ww: startwith: endwith: path: file: folder: regex: wildcards: " +
    "nocase: nopath: audio: video: pic: doc: exe: zip: quot: apos: amp: lt: gt: " +
    "ext: infolder: parent: parents: root: len: shell: type: filelist: filelistfilename: frn: fsi: " +
    "size: dm: datemodified: dc: datecreated: da: dateaccessed: dr: daterun: rc: recentchange: runcount: " +
    "content: ansicontent: utf8content: utf16content: utf16becontent: " +
    "width: height: dimensions: bitdepth: orientation: " +
    "artist: album: title: genre: track: comment: " +
    "child: childcount: childfilecount: childfoldercount: empty: " +
    "dupe: sizedupe: dmdupe: dcdupe: dadupe: attribdupe: namepartdupe: attributes: attrib: count: ").split(/\s+/).filter(Boolean);

  var items = [];   // current suggestions: {text, hint}
  var active = -1;

  function currentToken() {
    var v = q.value;
    var m = /[^\s|!<>]*$/.exec(v);
    return { start: m.index, text: m[0] };
  }

  function buildSuggestions() {
    var tok = currentToken().text;
    var low = tok.toLowerCase();
    var out = [];
    if (!low) return out;
    var i = low.lastIndexOf(":");
    if (i >= 0) {
      var before = low.slice(0, i);
      var val = low.slice(i + 1);
      var fn = before.split(":").pop();
      var list = VALUES[fn];
      if (list) {
        list.forEach(function (v) {
          if (v.toLowerCase().indexOf(val) === 0 && v.toLowerCase() !== val) {
            out.push({ text: tok.slice(0, i + 1) + v, hint: fn + " value" });
          }
        });
      }
    } else if (low.length >= 2) {
      NAMES.forEach(function (n) {
        if (n.indexOf(low) === 0 && n !== low) out.push({ text: n, hint: "" });
      });
    }
    return out.slice(0, 8);
  }

  function renderSug() {
    items = buildSuggestions();
    active = -1;
    sug.innerHTML = "";
    if (!items.length || document.activeElement !== q) { sug.hidden = true; return; }
    items.forEach(function (it, idx) {
      var li = document.createElement("li");
      li.setAttribute("role", "option");
      li.textContent = it.text;
      if (it.hint) { var s = document.createElement("small"); s.textContent = it.hint; li.appendChild(s); }
      li.addEventListener("mousedown", function (e) { e.preventDefault(); accept(idx); });
      sug.appendChild(li);
    });
    sug.hidden = false;
  }

  function mark(n) {
    var lis = sug.children;
    for (var i = 0; i < lis.length; i++) lis[i].classList.toggle("on", i === n);
    active = n;
  }

  function accept(idx) {
    var it = items[idx];
    if (!it) return;
    var t = currentToken();
    q.value = q.value.slice(0, t.start) + it.text;
    sug.hidden = true;
    filter();
    q.focus();
  }

  q.addEventListener("input", function () { filter(); renderSug(); });
  q.addEventListener("focus", renderSug);
  q.addEventListener("blur", function () { sug.hidden = true; });
  q.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if (!sug.hidden) { sug.hidden = true; } else { q.value = ""; filter(); }
      return;
    }
    if (sug.hidden || !items.length) return;
    if (e.key === "ArrowDown") { e.preventDefault(); mark((active + 1) % items.length); }
    else if (e.key === "ArrowUp") { e.preventDefault(); mark((active - 1 + items.length) % items.length); }
    else if (e.key === "Tab" || (e.key === "Enter" && active >= 0)) {
      e.preventDefault();
      accept(active >= 0 ? active : 0);
    }
  });

  document.addEventListener("keydown", function (e) {
    var tag = (e.target.tagName || "").toLowerCase();
    if (e.key === "/" && tag !== "input" && tag !== "textarea") { e.preventDefault(); q.focus(); q.select(); }
  });

  /* ---------------- click to copy ---------------- */
  var toastTimer;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove("show"); }, 1400);
  }

  function legacyCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (err) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  function copy(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }, function () { return legacyCopy(text); });
    }
    return Promise.resolve(legacyCopy(text));
  }

  document.getElementById("main").addEventListener("click", function (e) {
    var el = e.target.closest("code");
    if (!el) return;
    var text = el.textContent;
    copy(text).then(function (ok) {
      if (!ok) { showToast("Copy failed. Select the text manually."); return; }
      el.classList.add("copied");
      setTimeout(function () { el.classList.remove("copied"); }, 600);
      showToast("Copied: " + text);
    });
  });

  /* ---------------- sidebar ---------------- */
  function setNav(open) {
    document.body.classList.toggle("nav-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
  }
  menuBtn.addEventListener("click", function () { setNav(!document.body.classList.contains("nav-open")); });
  document.getElementById("side").addEventListener("click", function (e) {
    if (e.target.closest("a")) setNav(false);
  });

  // highlight the current section in the sidebar
  var links = {};
  document.querySelectorAll("nav a").forEach(function (a) { links[a.getAttribute("href").slice(1)] = a; });
  var spyTargets = Object.keys(links).map(function (id) { return document.getElementById(id); }).filter(Boolean);
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          Object.keys(links).forEach(function (k) { links[k].classList.remove("on"); });
          links[en.target.id].classList.add("on");
        }
      });
    }, { rootMargin: "-70px 0px -70% 0px" });
    spyTargets.forEach(function (t) { io.observe(t); });
  }
})();
