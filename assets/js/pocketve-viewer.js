(() => {
  const root = document.getElementById("pv-explorer");
  if (!root) return;
  const load = document.getElementById("pv-load");
  const reset = document.getElementById("pv-reset");
  const select = document.getElementById("pv-ligand");
  const status = document.getElementById("pv-status");
  const names = { pocketve: "PocketVE", reference: "Reference", tagmol: "TAGMol", targetdiff: "TargetDiff", paflow: "PAFlow" };
  let viewer;
  let protein;
  let busy = false;
  async function getFile(file) {
    const response = await fetch(root.dataset.root + file);
    if (!response.ok) throw new Error("Structure download failed");
    return response.text();
  }
  function loadLibrary() {
    if (window.$3Dmol) return Promise.resolve();
    return new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "https://3Dmol.org/build/3Dmol-min.js";
      script.onload = resolve;
      script.onerror = () => {
        script.remove();
        reject(new Error("Viewer library unavailable"));
      };
      document.head.appendChild(script);
    });
  }
  async function show() {
    if (busy) return;
    busy = true;
    load.disabled = true;
    select.disabled = true;
    reset.disabled = true;
    status.textContent = "Loading protein pocket and ligand…";
    try {
      await loadLibrary();
      protein = protein || (await getFile("pocket.pdb"));
      const sdf = await getFile(select.value + ".sdf");
      viewer = viewer || window.$3Dmol.createViewer(document.getElementById("pv-viewer"), { backgroundColor: "#f8fafc" });
      viewer.removeAllSurfaces();
      viewer.removeAllModels();
      viewer.addModel(protein, "pdb");
      viewer.setStyle({ model: 0 }, { cartoon: { color: "#b6c5d2", opacity: 0.65 } });
      viewer.addModel(sdf, "sdf");
      viewer.setStyle({ model: 1 }, { stick: { radius: 0.18, colorscheme: "greenCarbon" } });
      await viewer.addSurface(window.$3Dmol.SurfaceType.VDW, { opacity: 0.25, color: "#b6c5d2" }, { model: 0 });
      viewer.zoomTo({ model: 1 });
      viewer.zoom(0.8);
      viewer.render();
      reset.disabled = false;
      status.textContent = names[select.value] + " ligand in the shared 5D7N pocket. Drag to rotate; scroll to zoom.";
      load.textContent = "Reload viewer";
    } catch (error) {
      status.textContent = "The 3D viewer could not load. Retry, or use the static comparison below.";
    } finally {
      busy = false;
      load.disabled = false;
      select.disabled = false;
    }
  }
  load.addEventListener("click", show);
  select.addEventListener("change", () => {
    if (viewer) show();
  });
  reset.addEventListener("click", () => {
    viewer.zoomTo({ model: 1 });
    viewer.zoom(0.8);
    viewer.render();
  });
  window.addEventListener("resize", () => {
    if (viewer) {
      viewer.resize();
      viewer.render();
    }
  });
})();
