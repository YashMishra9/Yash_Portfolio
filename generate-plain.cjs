const fs = require("node:fs");
const p = require("./profile.js");
const links = entries => Object.entries(entries)
  .filter(([,url]) => url)
  .map(([label,url]) => `<a href="${url}">${label}</a>`).join(" · ");
fs.mkdirSync("plain", {recursive:true});
fs.writeFileSync("plain/index.html", `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${p.name} — Portfolio</title>
<style>
@font-face{font-family:C;src:url(../title.woff2);font-display:swap}
body{margin:5vh auto;padding:0 6%;max-width:660px;background:#071424;color:#eee7d6;font:17px/1.55 Georgia}
h1,h2,h3,a{color:#fff1bc}h1,h2,h3{font:36px/1.1 C;margin-bottom:10px}h1{font-size:56px}
h3{border-top:1px solid #fff1bc40;padding-top:20px;font-size:28px}
a{overflow-wrap:anywhere;text-underline-offset:4px}li{margin:16px 0}
</style>
<h1>${p.name}</h1>
<p>${p.role}</p>
${links({...p.contact, Email:undefined, [p.contact.Email.slice(7)]:p.contact.Email, Résumé:"../Yash_Resume.pdf"})}
<h2>Selected work</h2>
${p.projects.map(([name,summary,metric,stack,...copy]) =>
  `<h3>${name}</h3>${summary} · ${metric}<br><small>${stack}</small>
  ${copy.map(t => `<p>${t}</p>`).join("")}
${links({"Live demo":p.demos[name],GitHub:p.repositories[name]})}`).join("\n")}
<p>${links(p.other)}</p>
<h2>The Record</h2>
<ol>${p.achievements.map(([claim,note,metric,profiles=[]]) =>
  `<li>${claim} · ${metric}<br>${note} ${links(Object.fromEntries(profiles.map(k=>[k,p.profiles[k]])))}</li>`).join("\n")}</ol>
${["about","expertise"].map(key => `<h2>${key === "about" ? "About" : "Expertise"}</h2>` +
  p[key].map(([heading,...lines])=>`<h3>${heading}</h3>${lines.join("<br>")}`).join("\n")).join("\n")}
</html>
`);
