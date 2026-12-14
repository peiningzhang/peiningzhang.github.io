(() => {
  const $ = (id) => document.getElementById("sb-" + id);
  async function data(file) {
    const res = await fetch(document.getElementById("sbdd").dataset.root + file + ".json");
    if (!res.ok) throw Error(res.status);
    return res.json();
  }
  const pct = (n) => (100 * n).toFixed(1) + "%";
  async function dashboard() {
    const { revision, date, rows } = await data("results");
    $("version").href += "/tree/" + revision;
    $("version").textContent = "In progress · Updated " + date + " ↗";
    $("counts").innerHTML = [
      [rows.length, "Model variants"],
      [100, "Test pockets"],
      [rows.reduce((n, r) => n + r.tested, 0).toLocaleString("en-US"), "Tests across rows"],
      [2, "Evaluation stages"],
    ]
      .map(([n, s]) => `<div><b>${n}</b>${s}</div>`)
      .join("");
    const keys = Object.keys(rows[0]);
    $("csv").href = URL.createObjectURL(
      new Blob([[keys, ...rows.map((r) => keys.map((k) => r[k]))].map((a) => a.join(",")).join("\r\n")], { type: "text/csv" })
    );
    let relaxed = true,
      sort = "valid",
      dir = -1,
      selected = rows.find((r) => r.model === "PocketVE") || rows[0];
    function render() {
      const cross = $("ref").selectedIndex === 1;
      const v = cross ? "valid3d_crossdocked" : "valid3d",
        vr = v + "_relaxed",
        key = relaxed ? vr : v,
        s = relaxed ? "_relaxed" : "";
      $("raw").setAttribute("aria-pressed", !relaxed);
      $("rel").setAttribute("aria-pressed", relaxed);
      $("warning").textContent = cross
        ? "CrossDocked train covers fewer bond and angle patterns because the reference omits hydrogens. Compare only within this reference."
        : "LigBoundConf includes explicit hydrogens. The same validity reference applies to both plots and the table.";
      const ordered = [...rows].sort((a, b) => b[vr] - a[vr]);
      $("bars").innerHTML =
        ordered
          .map(
            (r) =>
              `<button title="${r.model}: ${pct(r[v])} → ${pct(r[vr])}">${r.model}<i style="--a:${100 * r[v]}%;--b:${100 * r[vr]}%"></i></button>`
          )
          .join("") +
        '<div style="margin-left:7rem;display:flex;justify-content:space-between"><small>0%</small><small>50%</small><small>100%</small></div>';
      $("axis").textContent = "−Vina Score vs. " + (relaxed ? "relaxed" : "generated") + " Validity3D";
      const max = Math.min(1, Math.ceil(Math.max(...rows.map((r) => r[key])) * 4) / 4);
      const score = "vina_score" + s;
      const plotScore = (r) => -r[score];
      const low = Math.floor(Math.min(...rows.map(plotScore))),
        high = Math.ceil(Math.max(...rows.map(plotScore)));
      const color = relaxed ? "#00776d" : "#4557bc";
      $("plot").innerHTML =
        [0, 0.25, 0.5, 0.75, 1]
          .map(
            (t) =>
              `<path d="M46 ${280 - t * 250}h324" stroke="#dbe4eb"/><text x="39" y="${285 - t * 250}" text-anchor="end" font-size="12">${(low + t * (high - low)).toFixed(2)}</text><text x="${46 + t * 324}" y="302" text-anchor="middle" font-size="12">${+(t * max * 100).toFixed(1)}%</text>`
          )
          .join("") +
        '<text x="9" y="15" font-size="12">−Vina Score (kcal/mol)</text><text x="174" y="325" font-size="12">Validity3D</text>' +
        ordered
          .map(
            (r) =>
              `<circle tabindex="0" aria-label="${r.model}" cx="${46 + (r[key] / max) * 324}" cy="${280 - (250 * (plotScore(r) - low)) / (high - low)}" r="6" fill="${color}"><title>${r.model} · ${pct(r[key])} · ${plotScore(r).toFixed(2)} kcal/mol</title></circle>`
          )
          .join("");
      const bars = [...$("bars").querySelectorAll("button")],
        dots = [...$("plot").querySelectorAll("circle")];
      function focus(r) {
        selected = r;
        for (const list of [bars, dots]) list.forEach((el, i) => el.classList.toggle("active", ordered[i] === r));
        $("focus").innerHTML =
          `<b>${r.model}</b> · −Vina Score ${plotScore(r).toFixed(2)} kcal/mol<br>Validity3D &nbsp; <span class="sb-before">${pct(r[v])}</span> → <span class="sb-after">${pct(r[vr])}</span><br>Strain &nbsp; ${r.strain.toFixed(1)} → ${r.strain_relaxed.toFixed(1)} kcal/mol`;
      }
      for (const list of [bars, dots]) list.forEach((el, i) => (el.onmouseenter = el.onfocus = el.onclick = () => focus(ordered[i])));
      focus(selected);
      // Positive direction means larger is better. Counts are unshaded.
      const columns = [
        ["model", "Model", 0],
        ["pockets", "Pockets", 0],
        ["tested" + s, "Tested", 0],
        [key, "Validity3D", 1, pct],
        ["vina_score" + s, "Vina Score", -1, (n) => n.toFixed(2)],
        ["vina_min" + s, "Vina Min", -1, (n) => n.toFixed(2)],
        ["strain" + s, "Strain", -1, (n) => n.toFixed(1)],
        ["clash_free" + s, "Clash-free", 1, pct],
        ["qed", "QED", 1],
        ["sa", "SA", -1],
        ["diversity", "Diversity", 1],
      ];
      if ($("more").checked)
        columns.push(
          ["centroid_dist" + s, "Centroid distance", -1],
          ["relax_ok", "Relaxation success", 1, pct],
          ["records", "Records", 0],
          ["unique", "Unique", 0],
          ["relax_input", "Relaxation input", 0],
          [relaxed ? "tested" : "tested_relaxed", relaxed ? "Tested raw" : "Tested relaxed", 0]
        );
      if (!columns.some((c) => c[0] === sort)) {
        sort = key;
        dir = -1;
      }
      const table = $("table");
      const ranges = columns.map(([k]) => {
        const a = rows.map((r) => r[k]);
        return [Math.min(...a), Math.max(...a)];
      });
      const sorted = [...rows].sort((a, b) => dir * (sort === "model" ? a.model.localeCompare(b.model) : a[sort] - b[sort]));
      table.innerHTML =
        "<thead><tr>" +
        columns
          .map(
            ([k, l, d]) =>
              `<th aria-sort="${sort === k ? (dir === 1 ? "ascending" : "descending") : "none"}"><button>${l} ${sort === k ? (dir === 1 ? "▲" : "▼") : d === 1 ? "↑" : d === -1 ? "↓" : "↕"}</button></th>`
          )
          .join("") +
        "</tr></thead><tbody>" +
        sorted
          .map(
            (r) =>
              "<tr>" +
              columns
                .map(([k, l, d, fmt], i) => {
                  const [a, b] = ranges[i],
                    n = r[k],
                    t = (n - a) / (b - a || 1);
                  const alpha = d && a !== b ? 0.32 * (d === 1 ? t : 1 - t) : 0;
                  return `<td${alpha ? ' style="background:rgba(22,175,144,' + alpha + ')"' : ""}>${fmt ? fmt(n) : d ? n.toFixed(3) : n.toLocaleString("en-US")}</td>`;
                })
                .join("") +
              "</tr>"
          )
          .join("") +
        "</tbody>";
      table.querySelectorAll("button").forEach(
        (el, i) =>
          (el.onclick = () => {
            const [k, , d] = columns[i];
            dir = sort === k ? -dir : k === "model" || d === -1 ? 1 : -1;
            sort = k;
            render();
            table.querySelectorAll("button")[i].focus({ preventScroll: true });
          })
      );
    }
    $("raw").onclick = () => {
      relaxed = false;
      render();
    };
    $("rel").onclick = () => {
      relaxed = true;
      render();
    };
    $("ref").onchange = $("more").onchange = render;
    render();
    $("dashboard").hidden = false;
    $("status").hidden = true;
  }
  dashboard().catch(console.error);
  let examples, views;
  function current() {
    return examples[$("model").value][$("pocket").value];
  }
  function draw() {
    if (!views) return;
    const { pairs, stats } = current();
    views.forEach((v, i) => {
      v.clear();
      v.addModel(pairs[$("record").value][i], "sdf");
      v.setStyle(
        {},
        {
          stick: {
            radius: 0.17,
            colorscheme: i ? "greenCarbon" : "blueCarbon",
          },
          sphere: {
            scale: 0.24,
            colorscheme: i ? "greenCarbon" : "blueCarbon",
          },
        }
      );
      const [valid, strain, count] = stats[i];
      $("pair").querySelectorAll("small")[i].textContent = `Pocket · n = ${count} · Validity3D ${pct(valid)} · Strain ${strain.toFixed(1)} kcal/mol`;
      v.zoomTo();
      v.render();
    });
    views[1].setView(views[0].getView());
  }
  function records() {
    $("record").replaceChildren(...Object.keys(current().pairs).map((k) => new Option(k, k)));
    draw();
  }
  $("record").onchange = draw;
  $("record").disabled = true;
  $("pocket").onchange = $("model").onchange = () => {
    if (examples) records();
  };
  $("load").onclick = async () => {
    $("load").disabled = true;
    try {
      examples = await data("pairs");
      records();
      $("record").disabled = false;
      if (!window.$3Dmol)
        await new Promise((resolve, reject) => {
          const tag = document.createElement("script");
          tag.src = "https://3Dmol.org/build/3Dmol-min.js";
          tag.onload = resolve;
          tag.onerror = reject;
          document.head.append(tag);
        });
      $("pair").hidden = false;
      views = [...$("pair").querySelectorAll(".sb-canvas")].map((el) => {
        el.replaceChildren();
        return window.$3Dmol.createViewer(el, { backgroundColor: "white" });
      });
      views[0].linkViewer(views[1]);
      views[1].linkViewer(views[0]);
      draw();
      $("load").hidden = true;
    } catch (e) {
      console.error(e);
      views = null;
      $("pair").hidden = true;
      $("load").disabled = false;
      $("msg").textContent = "Could not load the viewer. Check WebGL and your connection, then retry.";
    }
  };
})();
