// Adds live repository details from the public GitHub API to the project cards.
// The page is complete without this script: if the request fails or is rate limited, nothing changes.
(function () {
  "use strict";
  var USER = "rakib0123bd";
  var cards = document.querySelectorAll("[data-repo]");
  if (!cards.length || !window.fetch) return;

  function formatDate(iso) {
    var d = new Date(iso);
    if (isNaN(d)) return "";
    return d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
  }

  fetch("https://api.github.com/users/" + USER + "/repos?per_page=100", {
    headers: { Accept: "application/vnd.github+json" }
  })
    .then(function (response) {
      if (!response.ok) throw new Error("GitHub API returned " + response.status);
      return response.json();
    })
    .then(function (repos) {
      var byName = {};
      repos.forEach(function (repo) { byName[repo.name] = repo; });
      cards.forEach(function (card) {
        var repo = byName[card.getAttribute("data-repo")];
        var slot = card.querySelector("[data-live]");
        if (!repo || !slot) return;
        var parts = [];
        if (repo.pushed_at) parts.push("Updated " + formatDate(repo.pushed_at));
        if (repo.stargazers_count > 0) parts.push(repo.stargazers_count + (repo.stargazers_count === 1 ? " star" : " stars"));
        if (repo.license && repo.license.spdx_id && repo.license.spdx_id !== "NOASSERTION") parts.push(repo.license.spdx_id);
        slot.textContent = parts.join(" · ");
      });
      var note = document.getElementById("gh-note");
      if (note) note.textContent = note.textContent.replace("Repository details load from the GitHub API when available.", "Repository details are read live from the GitHub API.");
    })
    .catch(function () { /* keep the static page as it is */ });
})();

// Marks the navigation link of the section currently being read.
(function () {
  "use strict";
  if (!("IntersectionObserver" in window)) return;
  var links = {};
  document.querySelectorAll(".masthead nav a").forEach(function (a) { links[a.getAttribute("href").slice(1)] = a; });
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      Object.keys(links).forEach(function (id) { links[id].classList.toggle("current", id === entry.target.id); });
    });
  }, { rootMargin: "-25% 0px -65% 0px" });
  document.querySelectorAll("main section[id]").forEach(function (section) { observer.observe(section); });
})();
