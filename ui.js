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
$("h1").innerHTML = [...P.name.toUpperCase()]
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
function work() {
  let a = section("Selected work");
  P.projects.forEach(([name, subtitle, tools, ...copy], i) =>
    button(
      a,
      "0" + (i + 1) + "　" + name + " ↗<em>" + subtitle + "</em>",
      () => {
        let page = section(
          name,
          "<small>" +
            subtitle +
            "</small>" +
            paragraphs(copy) +
            "<h3>Built with</h3>" +
            paragraphs([tools]),
        );
        if (P.repositories[name])
          page.insertAdjacentHTML(
            "beforeend",
            '<a target="_blank" rel="noopener" href="' +
              P.repositories[name] +
              '">GitHub ↗</a>',
          );
        button(page, "← Work", work);
      },
    ),
  );
}
[
  ["Selected Work", P.year, work],
  ["Developer", "About Me", () => groups("About", P.about)],
  ["Expertise", "Skills", () => groups("Expertise", P.expertise)],
  [
    "Achievements",
    "Honours",
    () =>
      section(
        "Achievements",
        "<ol>" +
          P.achievements.map((t) => "<li>" + t + "</li>").join("") +
          "</ol>",
      ),
  ],
  [
    "Contact",
    "Get in touch",
    () =>
      section(
        "Contact",
        Object.entries(P.contact)
          .map(
            ([label, url]) =>
              `<a href="${url}" ${label === "Résumé" ? "download" : 'target="_blank" rel="noopener"'}>${url.startsWith("http") ? label : label === "Résumé" ? "Download résumé" : url.split(":")[1]} ↗</a>`,
          )
          .join(""),
      ),
  ],
].forEach(([a, b, f], i) =>
  button($("nav"), a + "<em>" + b + "</em>", f).style.setProperty(
    "--d",
    1 + i * 0.11 + "s",
  ),
);
function groups(name, data) {
  section(
    name,
    data
      .map(([label, ...copy]) => "<h3>" + label + "</h3>" + paragraphs(copy))
      .join(""),
  );
}
$("#close").onclick = () => dialog.close();
dialog.onclick = (e) => {
  if (e.clientX < dialog.getBoundingClientRect().left) dialog.close();
};
function hide() {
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
  });
  d.append(menu);
  menu.hidden = true;
  for (let v of choices)
    button(menu, v, () => {
      state[key] = v;
      trigger.lastChild.textContent = v;
      hide();
      trigger.focus();
    });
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
  body.classList.remove("free");
  $("#enter").focus({ preventScroll: true });
};
onkeydown = (e) => {
  if (e.key === "Escape") {
    hide();
    body.classList.remove("free");
  }
  if (!dialog.open) state.keys[e.key.toLowerCase()] = true;
};
onkeyup = (e) => delete state.keys[e.key.toLowerCase()];
onblur = () => {
  state.keys = {};
  state.x = state.y = 0;
};
let drag,
  canvas = $("canvas");
canvas.onpointerdown = (e) => {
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
function reveal() {
  $("#loader").style.opacity = 0;
  body.classList.add("ready");
}
setTimeout(reveal, 8500);
