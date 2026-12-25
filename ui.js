const $ = (s) => document.querySelector(s),
  body = document.body,
  P = profile,
  dialog = $("dialog"),
  reduced = matchMedia("(prefers-reduced-motion:reduce)").matches;
const state = {
  weather: "Snow",
  time: "Night",
  sound: false,
  keys: {},
  x: 0,
  y: 0,
};
function button(parent, label, action) {
  let b = document.createElement("button");
  parent.append(b);
  b.innerHTML = label;
  b.onclick = action;
  return b;
}
document.querySelectorAll(".mark").forEach(
  (m) =>
    (m.textContent = P.name
      .split(" ")
      .map((s) => s[0])
      .join("")),
);
$("#place").textContent = P.location;
$("#edition").textContent = "Portfolio — " + P.year;
$("#role").textContent = P.role;
$("h1").ariaLabel = P.name;
$("h1").innerHTML = [...$("h1").textContent.toUpperCase()]
  .map((l, i) => `<span style="--d:${i * 0.06}s"><b>${l}</b></span>`)
  .join("");

function section(title, content = "") {
  let a = $("article");
  a.replaceWith((a = document.createElement("article")));
  a.innerHTML = "<h2>" + title + "</h2>" + content;
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  return a;
}
const paragraphs = (list) => list.map((v) => "<p>" + v + "</p>").join("");
const slug = name => name.toLowerCase().replaceAll(" ", "-");
const link = (label, url) => url ? `<a href="${url}" target="_blank" rel="noopener">${label}</a>` : "";
function work() {
  const page = section("Selected work");
  P.projects.forEach(([name, summary, metric], i) => {
    button(page, `<span>0${i+1}　${name}</span><small>${metric}</small><em>${summary}</em>`,
      () => location.hash = "work/" + slug(name)).className = "project";
  });
  page.insertAdjacentHTML("beforeend", "<h3>Also built</h3>" +
    Object.entries(P.other).map(([name,url]) => link(name,url)).join(""));
}
function project([name, summary, metric, stack, ...copy]) {
  const page = section(name, `<small>${summary} · ${metric}</small><p class="stack">${stack}</p>` +
    paragraphs(copy) + link("Live demo ↗", P.demos[name]) + link("GitHub ↗", P.repositories[name]));
  button(page, "Copy link", async e => {
    const control = e.currentTarget;
    try {
      await navigator.clipboard.writeText(location.href);
      control.textContent = "Link copied";
    } catch {
      prompt("Copy this link", location.href);
    }
  }).className = "copy";
  button(page, "← Work", () => location.hash = "work");
}
function record() {
  section("The record so far", `
    <div class="figures">
      <div>978<span>CodeChef rank</span></div>
      <div>1,200+<span>Problems solved</span></div>
      <div>9.55<span>SGPA, semester 1</span></div>
    </div>
    ${P.achievements.map(([claim, note, metric, profiles = []], i) => `
      <div class="entry" style="--delay:${60*i}ms">
        <code>0${i+1}</code>
        <div>${claim}<em>${note}</em>
          <div class="proof">${profiles.map(label => link(label, P.profiles[label])).join("")}</div>
        </div>
        <small>${metric}</small>
      </div>`).join("")}`).className = "record";
}
const panels = [
  ["work", "Selected Work", P.year, work],
  ["record", "The Record", "Achievements", record],
  ["about", "Developer", "About Me", () => groups("About", P.about)],
  ["expertise", "Expertise", "Skills", () => groups("Expertise", P.expertise)],
  ["contact", "Contact", "Get in touch", () => section("Contact",
    Object.entries(P.contact).map(([label,url]) => label === "Résumé"
      ? `<a download href="${url}">Download résumé</a>`
      : link(url.startsWith("http") ? label : url.split(":")[1], url)).join(""))],
];
panels.forEach(([route, label, caption], i) => {
  button($("nav"), label + "<em>" + caption + "</em>", () => location.hash = route)
    .style.setProperty("--d", i * 0.06 + "s");
});
function route() {
  const path = location.hash.slice(1);
  const item = P.projects.find(([name]) => path === "work/" + slug(name));
  const panel = panels.find(([id]) => id === path);
  if (!item && !panel) {
    dialog.close();
    body.classList.remove("panel-open");
    return;
  }
  resetControls();
  body.classList.remove("free");
  body.classList.add("panel-open");
  hide();
  if (item) project(item);
  else panel[3]();
  $("#close").focus({ preventScroll: true });
}
addEventListener("hashchange", route);
function closePanel() {
  history.pushState(null, "", location.href.split("#")[0]);
  route();
}
function groups(name, data) {
  section(
    name,
    data
      .map(([label, ...copy]) => "<h3>" + label + "</h3>" + paragraphs(copy))
      .join(""),
  );
}
$("#close").onclick = closePanel;
dialog.oncancel = e => { e.preventDefault(); closePanel(); };
dialog.onclick = (e) => {
  if (e.target === dialog && e.clientX < dialog.getBoundingClientRect().left) closePanel();
};
function hide() {
  document.querySelectorAll("[aria-expanded]").forEach(b => b.setAttribute("aria-expanded", "false"));
  document.querySelectorAll("menu").forEach((m) => (m.hidden = true));
}
document.addEventListener("click", (e) => {
  if (!e.target.closest("#settings>div")) hide();
});
for (let [key, label, choices] of [
  ["weather", "Weather", ["Clear", "Rain", "Snow"]],
  ["time", "Time of Day", ["Dawn", "Sunset", "Night"]],
]) {
  let d = document.createElement("div"),
    menu = document.createElement("menu");
  $("#settings").append(d);
  let trigger = button(d, label + "<em>" + state[key] + "</em>", () => {
    let open = menu.hidden;
    hide();
    menu.hidden = !open;
    trigger.setAttribute("aria-expanded", String(open));
    if (open) menu.firstElementChild.focus();
  });
  trigger.setAttribute("aria-haspopup", "menu");
  trigger.setAttribute("aria-expanded", "false");
  trigger.setAttribute("aria-controls", key);
  menu.id = key;
  menu.setAttribute("role", "menu");
  menu.setAttribute("aria-label", label);
  menu.onkeydown = e => {
    const items = [...menu.children];
    const i = items.indexOf(e.target);
    const next = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: items.length - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    items[(next + items.length) % items.length].focus();
  };
  d.append(menu);
  menu.hidden = true;
  for (let v of choices)
    button(menu, v, () => {
      state[key] = v;
      trigger.lastChild.textContent = v;
      hide();
      trigger.focus();
    }).setAttribute("role", "menuitem");
}
let ctx,
  channels = [];
function ambience() {
  ctx = new AudioContext();
  let buffer = ctx.createBuffer(1, ctx.sampleRate * 6, ctx.sampleRate),
    data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  for (let f of [210, 880, 5500, 1600]) {
    let src = ctx.createBufferSource(),
      filter = ctx.createBiquadFilter(),
      gain = ctx.createGain();
    src.buffer = buffer;
    src.loop = true;
    filter.type = "bandpass";
    filter.frequency.value = f;
    gain.gain.value = 0;
    src.connect(filter).connect(gain).connect(ctx.destination);
    src.start(0, Math.random() * 4);
    channels.push(gain.gain);
  }
}
function mix(t, rain, stroke) {
  if (state.sound)
    channels.forEach((g, i) =>
      g.setTargetAtTime(
        [0.14 + 0.05 * Math.sin(t * 0.6), 0.042, 0.085 * rain, 0.13 * stroke][
          i
        ],
        ctx.currentTime,
        0.09,
      ),
    );
}
let sound = button($("#settings"), "Sound<em>Off</em>", () => {
  if (!ctx) ambience();
  state.sound = !state.sound;
  state.sound ? ctx.resume() : ctx.suspend();
  sound.lastChild.textContent = state.sound ? "On" : "Off";
});
$("#enter").onclick = () => {
  body.classList.add("free");
  $("#back").focus({ preventScroll: true });
};
$("#back").onclick = () => {
  resetControls();
  body.classList.remove("free");
  $("#enter").focus({ preventScroll: true });
};
onkeydown = (e) => {
  if (e.key === "Escape") {
    $("menu:not([hidden])")?.previousElementSibling.focus();
    hide();
    if (body.classList.contains("free")) $("#back").click();
  }
  if (!dialog.open && body.classList.contains("free") && /^(arrow(up|down|left|right)|[wasd])$/i.test(e.key)) {
    e.preventDefault();
    state.keys[e.key.toLowerCase()] = true;
  }
};
onkeyup = (e) => delete state.keys[e.key.toLowerCase()];
function resetControls() {
  drag = null;
  state.keys = {};
  state.x = state.y = 0;
};
onblur = resetControls;
let drag,
  canvas = $("canvas");
canvas.onpointerdown = (e) => {
  if (!body.classList.contains("free") || dialog.open) return;
  canvas.setPointerCapture(e.pointerId);
  drag = e;
};
canvas.onpointermove = (e) => {
  if (drag) {
    state.x = (e.clientX - drag.clientX) / 85;
    state.y = (drag.clientY - e.clientY) / 90;
  }
};
canvas.onlostpointercapture = () => {
  drag = null;
  state.x = state.y = 0;
};
let milestones = 0;
function progress() {
  $("#loader i").style.width = ++milestones * 100 / 3 + "%";
}
function reveal() {
  clearTimeout(timeout);
  $("#loader").style.opacity = 0;
  body.classList.add("ready");
}
function fallback() {
  resetControls();
  body.classList.remove("free");
  body.classList.add("no-gl");
  $("#fallback").innerHTML = P.projects.slice(0,3).map(([name]) =>
    '<a href="#work/' + slug(name) + '">' + name + '</a>').join("") +
    '<a href="plain/index.html">Plain portfolio</a>';
  reveal();
}
function script(src) {
  const tag = document.createElement("script");
  tag.async = false;
  tag.src = src;
  const loaded = new Promise((resolve, reject) => {
    tag.onload = resolve;
    tag.onerror = reject;
  });
  document.head.append(tag);
  return loaded;
}
const timeout = setTimeout(reveal, 2500);
route();
if (location.protocol === "file:") script("offline.js").catch(() => {});
try {
  if (!canvas.getContext("webgl2", { antialias: true })) fallback();
  else {
    document.fonts.ready.then(progress);
    Promise.all(["three.min.js", "shaders.js", "river.js"].map(script))
      .then(() => { progress(); build(); })
      .catch(fallback);
  }
} catch {
  fallback();
}
