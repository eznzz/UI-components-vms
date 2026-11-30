const assert=require("node:assert/strict"),fs=require("node:fs");const html=fs.readFileSync("maps/index.html","utf8");
assert.match(html,/UMDS Map Visual Manifest/);assert.doesNotMatch(html,/leaflet|markercluster|reference-engine|data-state|reference-provider/i);
for(const path of ["maps/vendor","maps/adapters","maps/reference-engine.js","maps/data-state.js","components/map-workspace.js"])assert.equal(fs.existsSync(path),false,path);
assert.match(fs.readFileSync("docs/MAP_VISUAL_ROADMAP.md","utf8"),/Spatial Design/);console.log("Map visual scope checks passed");
