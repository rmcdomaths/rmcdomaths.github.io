/* ==========================================================================
   MODERN PENTATHLON SCORE CALCULATOR
   Used by _pages/pentathlon.md. Colours live in assets/css/pentathlon.css.

   Everything you are likely to want to change is in the SETTINGS section
   directly below. The code after it only reads those settings.
   ========================================================================== */


/* ==========================================================================
   SETTINGS
   ========================================================================== */

/* --------------------------------------------------------------------------
   OLD AND NEW SCORING
   Each discipline, and the standards below, has two sets of rules: `old`
   and `new`. The switch at the top of the calculator chooses which is used.
   Switching clears everything entered (except the title box).
     startWith - which scoring the page opens with: "old" or "new"
   -------------------------------------------------------------------------- */
var SCORING_SWITCH = {
  startWith: "new",
  oldLabel: "Old scoring",
  newLabel: "New scoring"
};

/* --------------------------------------------------------------------------
   MEN'S AND WOMEN'S
   A second switch, next to the scoring one. The only difference is the blue
   standards below; the event scoring is the same. Switching clears
   everything entered (except the title box), as for the scoring switch.
     startWith - which the page opens with: "men" or "women"
   -------------------------------------------------------------------------- */
var CATEGORY_SWITCH = {
  startWith: "men",
  menLabel: "Men's",
  womenLabel: "Women's"
};

/* --------------------------------------------------------------------------
   SCORE STANDARDS (whole-competition totals)
   For men and women, under old and new scoring (old = new × 4).
   Par is not set here: it is the sum of each discipline's par points, so it
   always matches the green rows in the tables.
   -------------------------------------------------------------------------- */
var STANDARDS = {
  halfBlue: {
    label: "Half blue",
    men:   { old: 4700, new: 1175 },
    women: { old: 3560, new: 890 }
  },
  fullBlue: {
    label: "Full blue",
    men:   { old: 5200, new: 1300 },
    women: { old: 4400, new: 1100 }
  }
};

/* --------------------------------------------------------------------------
   DISCIPLINES
   Each discipline has:
     name      - heading shown on the page
     measure   - column heading for the performance
     format    - how a performance is displayed: "percent" or "time"
                 (times are stored in seconds and shown as m:ss)
   and then, separately for `old` and `new` scoring:
     range     - the rows shown in the table: from (top row) to (last row)
                 in steps of `step`. Change these to show more or fewer rows.
                 Below the last row there is always a box to type in any
                 performance (see YOUR OWN ENTRY below).
     par       - the performance that scores par (row coloured green).
                 It must be one of the rows, i.e. `from` plus a whole number
                 of steps, or no row will be green.
     toPoints  - the conversion from performance to points
     description - what the event is (shown under the table)
     scoring   - how the event is scored (shown under the description,
                 one line per entry)
   -------------------------------------------------------------------------- */
var DISCIPLINES = [
  {
    id: "fencing",
    name: "Fencing",
    measure: "Hits",
    format: "percent",
    old: {
      range: { from: 100, to: 5, step: 5 },      // 100% down to 5%, every 5%
      par: 70,                                    // 70% hits
      // points = 1000 + 7.2 × (hits% − 70); 0 hits scores 0.
      toPoints: function (hitsPercent) {
        if (hitsPercent === 0) return 0;
        return 1000 + 7.2 * (hitsPercent - 70);
      },
      description: "Each athlete fences each other athlete.",
      scoring: [
        "Par: 70% of possible hits = 1,000 points.",
        "Each 5% above or below par: ±36 points.",
        "0 hits scores 0 points."
      ]
    },
    new: {
      range: { from: 100, to: 5, step: 5 },      // 100% down to 5%, every 5%
      par: 70,                                    // 70% hits
      // points = 250 + 1.8 × (hits% − 70); 0 hits scores 0.
      toPoints: function (hitsPercent) {
        if (hitsPercent === 0) return 0;
        return 250 + 1.8 * (hitsPercent - 70);
      },
      description: "Each athlete fences each other athlete.",
      scoring: [
        "Par: 70% of possible hits = 250 points.",
        "Each 5% above or below par: ±9 points.",
        "0 hits scores 0 points."
      ]
    }
  },
  {
    id: "swimming",
    name: "Swimming",
    measure: "Time",
    format: "time",
    old: {
      range: { from: 120, to: 195, step: 5 },    // 2:00 to 3:15, every 5 seconds
      par: 150,                                   // 2:30
      // points = 1000 + 20 × (150 − seconds), i.e. ±4 points per 0.2 s
      toPoints: function (seconds) {
        return 1000 + 20 * (150 - seconds);
      },
      description: "200m freestyle swim on a 25m course (8 lengths).",
      scoring: [
        "Par: 2:30 = 1,000 points.",
        "Each second faster or slower: ±20 points."
      ]
    },
    new: {
      range: { from: 58, to: 115, step: 3 },     // 0:58 to 1:55, every 3 seconds
      par: 70,                                    // 1:10
      // points = 250 + 5 × (70 − seconds), i.e. ±1 point per 0.2 s
      toPoints: function (seconds) {
        return 250 + 5 * (70 - seconds);
      },
      description: "100m freestyle swim on a 25m course (4 lengths).",
      scoring: [
        "Par: 1:10 = 250 points.",
        "Each second faster or slower: ±5 points."
      ]
    }
  },
  {
    id: "ocr",
    name: "OCR",
    measure: "Time",
    format: "time",
    old: {
      range: { from: 29, to: 67, step: 2 },      // 0:29 to 1:07, every 2 seconds
      par: 65,                                    // 1:05
      // points = 1000 + 12 × (65 − seconds), but at least 320 (8 obstacles × 40)
      toPoints: function (seconds) {
        return Math.max(320, 1000 + 12 * (65 - seconds));
      },
      description: "70m course containing 8 obstacles.",
      scoring: [
        "Par: 1:05 = 1,000 points.",
        "Each second faster or slower: ±12 points.",
        "Completing the course scores at least 320 points."
      ]
    },
    new: {
      range: { from: 29, to: 67, step: 2 },      // 0:29 to 1:07, every 2 seconds
      par: 65,                                    // 1:05
      // points = 250 + 3 × (65 − seconds), i.e. ±1 point per 1/3 s,
      // but at least 80 (8 obstacles × 10)
      toPoints: function (seconds) {
        return Math.max(80, 250 + 3 * (65 - seconds));
      },
      description: "70m course containing 8 obstacles.",
      scoring: [
        "Par: 1:05 = 250 points.",
        "Each second faster or slower: ±3 points.",
        "Completing the course scores at least 80 points (8 obstacles × 10)."
      ]
    }
  },
  {
    id: "laser-run",
    name: "Laser Run",
    measure: "Time",
    format: "time",
    old: {
      range: { from: 665, to: 950, step: 15 },   // 11:05 to 15:50, every 15 seconds
      par: 800,                                   // 13:20
      // points = 2000 + 4 × (800 − seconds)
      toPoints: function (seconds) {
        return 2000 + 4 * (800 - seconds);
      },
      description: "4 shoots and 5 600m runs (athletes time out after 50s in the shoot).",
      scoring: [
        "Par: 13:20 = 2,000 points.",
        "Each second faster or slower: ±4 points."
      ]
    },
    new: {
      range: { from: 665, to: 950, step: 15 },   // 11:05 to 15:50, every 15 seconds
      par: 800,                                   // 13:20
      // points = 500 + (800 − seconds)
      toPoints: function (seconds) {
        return 500 + (800 - seconds);
      },
      description: "5 shoots and 5 600m runs (athletes time out after 50s in the shoot).",
      scoring: [
        "Par: 13:20 = 500 points.",
        "Each second faster or slower: ±1 point."
      ]
    }
  }
];

/* --------------------------------------------------------------------------
   ENTRY COLUMNS
   The two columns people click to enter their scores.
   -------------------------------------------------------------------------- */
var ENTRY_COLUMNS = [
  { id: "current", label: "Current score" },
  { id: "target",  label: "Target score" }
];

/* --------------------------------------------------------------------------
   TITLE BOX (at the top, e.g. for someone's name; included in saved images)
   -------------------------------------------------------------------------- */
var TITLE_BOX = {
  placeholder: "Title (e.g. Name)"
};

/* --------------------------------------------------------------------------
   YOUR OWN ENTRY (the typed-in row at the bottom of each table)
     placeholder - grey hint shown in the empty box
     help        - shown under the table if the entry is in the wrong format
     errorText   - shown in the Points cell if the entry is in the wrong format
   Accepted formats:
     percent - a number from 0 to 100, with or without %, e.g. 75 or 72.5%
     time    - minutes:seconds, e.g. 1:08 or 1:08.5 (seconds 00 to 59)
   -------------------------------------------------------------------------- */
var OWN_ENTRY = {
  percent: { placeholder: "0–100", help: "Type hits as a percentage from 0 to 100, e.g. 75 or 72.5" },
  time:    { placeholder: "m:ss",  help: "Type a time as minutes:seconds, e.g. 1:08 or 1:08.5" },
  errorText: "Error"
};

/* --------------------------------------------------------------------------
   SAVE AS IMAGE
   The button saves the whole calculator as a PNG (uses the html-to-image
   library, loaded in _pages/pentathlon.md).
   -------------------------------------------------------------------------- */
var SCREENSHOT = {
  buttonLabel: "Save as image",
  fileName: "pentathlon-score.png",        // used when the title box is empty
  // When a title is entered, the file is named <title>-<suffix>.png with
  // dashes between all words, e.g. "Jane Smith" -> Jane-Smith-pentathlon-scores.png
  titledSuffix: "pentathlon scores",
  padding: 12                               // white border around the image, in pixels
};


/* ==========================================================================
   CODE (no settings below this line)
   ========================================================================== */

(function () {
  "use strict";

  var root = document.getElementById("pentathlon-calculator");
  if (!root) return;

  // selected.current.fencing = "80" (a table row) or "own" (the typed-in row);
  // undefined = nothing chosen
  var selected = {};
  ENTRY_COLUMNS.forEach(function (col) { selected[col.id] = {}; });

  // "old" or "new": which scoring is showing.
  var scoring = SCORING_SWITCH.startWith === "new" ? "new" : "old";

  // "men" or "women": which blue standards are showing.
  var category = CATEGORY_SWITCH.startWith === "women" ? "women" : "men";

  // Points for a performance under the chosen scoring: whole numbers, never negative.
  function points(d, value) {
    return Math.max(0, Math.round(d[scoring].toPoints(value)));
  }

  // 80 -> "80%", or 68 -> "1:08"
  function formatPerformance(d, value) {
    if (d.format === "percent") return value + "%";
    var secs = value % 60;
    return Math.floor(value / 60) + ":" + (secs < 10 ? "0" : "") + secs;
  }

  // Every performance in the range, top row first.
  function rangeValues(r) {
    var values = [];
    var step = r.to >= r.from ? Math.abs(r.step) : -Math.abs(r.step);
    for (var v = r.from; step > 0 ? v <= r.to : v >= r.to; v += step) values.push(v);
    return values;
  }

  // Read the typed-in box for a discipline.
  // Returns the performance as a number, "" if the box is empty, or null if
  // it is in the wrong format.
  function readOwnEntry(d) {
    var text = document.getElementById("pent-own-" + d.id).value.trim();
    if (text === "") return "";
    var m;
    if (d.format === "percent") {
      m = text.match(/^(\d+(\.\d+)?)\s*%?$/);
      if (!m || Number(m[1]) > 100) return null;
      return Number(m[1]);
    }
    m = text.match(/^(\d+):([0-5]\d(\.\d+)?)$/);
    if (!m) return null;
    return Number(m[1]) * 60 + Number(m[2]);
  }

  // The performance chosen in a column, or "" / null as for readOwnEntry.
  function chosenValue(colId, d) {
    var key = selected[colId][d.id];
    if (key === undefined) return "";
    return key === "own" ? readOwnEntry(d) : Number(key);
  }

  // How to show a performance in the summary table.
  function describe(d, key) {
    if (key !== "own") return formatPerformance(d, Number(key));
    var text = document.getElementById("pent-own-" + d.id).value.trim();
    return d.format === "percent" ? text.replace(/\s*%?$/, "%") : text;
  }

  // Par for the whole competition: the sum of each discipline's par points.
  function parTotal() {
    var total = 0;
    DISCIPLINES.forEach(function (d) { total += points(d, d[scoring].par); });
    return total;
  }

  /* ---------- build the page as an HTML string ---------- */

  // The old/new scoring and men's/women's switches. They go in the
  // <div id="pent-switches"> in _pages/pentathlon.md (part-way through the
  // intro), or at the top of the calculator if that isn't on the page.
  function switchOption(name, value, label) {
    return '<button type="button" class="pent-switch-option" data-switch="' + name + '" data-value="' + value + '">' +
           label + '</button>';
  }
  var switchesHtml =
    '<div class="pent-switch" role="group" aria-label="Scoring">' +
    switchOption("scoring", "old", SCORING_SWITCH.oldLabel) +
    switchOption("scoring", "new", SCORING_SWITCH.newLabel) +
    '</div>' +
    '<div class="pent-switch" role="group" aria-label="Men\'s or women\'s">' +
    switchOption("category", "men", CATEGORY_SWITCH.menLabel) +
    switchOption("category", "women", CATEGORY_SWITCH.womenLabel) +
    '</div>';
  var switchesBox = document.getElementById("pent-switches");

  // Top line: title box and the save-as-image button (the button is left out of the image).
  var html = (switchesBox ? '' : '<div class="pent-switches">' + switchesHtml + '</div>') +
             '<div class="pent-header">' +
             '<input type="text" class="pent-title" placeholder="' + TITLE_BOX.placeholder + '"' +
             ' aria-label="' + TITLE_BOX.placeholder + '">' +
             '<div class="pent-toolbar">' +
             '<button type="button" class="pent-save">' + SCREENSHOT.buttonLabel + '</button></div></div>';

  html += '<div class="pent-summary">';

  // Left: entered scores for each discipline, with totals.
  html += '<table class="pent-breakdown"><thead><tr><th>Discipline</th>';
  ENTRY_COLUMNS.forEach(function (col) { html += '<th class="pent-num">' + col.label + '</th>'; });
  html += '</tr></thead><tbody>';
  DISCIPLINES.forEach(function (d) {
    html += '<tr><td>' + d.name + '</td>';
    ENTRY_COLUMNS.forEach(function (col) {
      html += '<td class="pent-num" id="pent-' + col.id + '-' + d.id + '">–</td>';
    });
    html += '</tr>';
  });
  html += '<tr class="pent-total-row"><td>Total</td>';
  ENTRY_COLUMNS.forEach(function (col) {
    html += '<td class="pent-num" id="pent-' + col.id + '-total">0</td>';
  });
  html += '</tr></tbody></table>';

  // Middle: entered totals, current above target.
  html += '<div class="pent-boxes">';
  ENTRY_COLUMNS.forEach(function (col) {
    html += '<div class="pent-box pent-box-' + col.id + '"><div class="pent-box-label">' + col.label +
            '</div><div class="pent-box-value" id="pent-' + col.id + '-box">0</div></div>';
  });
  html += '</div>';

  // Right: standards, highest points at the top. Filled in by update(), as the
  // points (and so the order) depend on the scoring and men's/women's.
  var standards = [
    { id: "half", label: STANDARDS.halfBlue.label, points: function () { return STANDARDS.halfBlue[category][scoring]; } },
    { id: "par",  label: "Par",                    points: parTotal },
    { id: "full", label: STANDARDS.fullBlue.label, points: function () { return STANDARDS.fullBlue[category][scoring]; } }
  ];
  html += '<div class="pent-boxes" id="pent-standards"></div></div>';

  // The discipline tables go here; they are built by gridHtml() below.
  html += '<div class="pent-grid" id="pent-grid"></div>';

  root.innerHTML = html;
  if (switchesBox) {
    switchesBox.className = "pent-switches";
    switchesBox.innerHTML = switchesHtml;
  }
  var switches = document.querySelectorAll(".pent-switch-option");
  var grid = document.getElementById("pent-grid");
  grid.innerHTML = gridHtml();

  // One table per discipline, side by side, for the chosen scoring.
  // Rebuilt from scratch when the scoring is switched.
  function gridHtml() {
    var html = '';
    DISCIPLINES.forEach(function (d) {
      var rules = d[scoring];
      html += '<section class="pent-card"><h3>' + d.name + '</h3>' +
              '<table class="pent-table"><thead><tr><th>' + d.measure + '</th><th class="pent-num">Points</th>';
      ENTRY_COLUMNS.forEach(function (col) { html += '<th class="pent-pick">' + col.label + '</th>'; });
      html += '</tr></thead><tbody>';
      rangeValues(rules.range).forEach(function (value) {
        html += '<tr' + (value === rules.par ? ' class="pent-par-row"' : '') + '>' +
                '<td>' + formatPerformance(d, value) + '</td>' +
                '<td class="pent-num">' + points(d, value) + '</td>';
        ENTRY_COLUMNS.forEach(function (col) {
          html += '<td class="pent-pick"><button type="button" class="pent-dot pent-dot-' + col.id + '"' +
                  ' data-col="' + col.id + '" data-discipline="' + d.id + '" data-value="' + value + '"' +
                  ' aria-pressed="false" aria-label="' + col.label + ': ' + d.name + ' ' +
                  formatPerformance(d, value) + '"></button></td>';
        });
        html += '</tr>';
      });

      // Bottom row: type in your own performance.
      var own = OWN_ENTRY[d.format];
      html += '<tr class="pent-own-row"><td><input type="text" class="pent-own" id="pent-own-' + d.id + '"' +
              ' placeholder="' + own.placeholder + '" title="' + own.help + '"' +
              ' aria-label="' + d.name + ': your own ' + d.measure.toLowerCase() + '"></td>' +
              '<td class="pent-num" id="pent-own-points-' + d.id + '">–</td>';
      ENTRY_COLUMNS.forEach(function (col) {
        html += '<td class="pent-pick"><button type="button" class="pent-dot pent-dot-' + col.id + '"' +
                ' data-col="' + col.id + '" data-discipline="' + d.id + '" data-value="own"' +
                ' aria-pressed="false" aria-label="' + col.label + ': ' + d.name + ' own entry"></button></td>';
      });
      html += '</tr></tbody></table>' +
              '<p class="pent-help" id="pent-help-' + d.id + '" hidden>' + own.help + '</p>' +
              '<div class="pent-explainer">' +
              '<p class="pent-explainer-title">Description</p><p>' + rules.description + '</p>' +
              '<p class="pent-explainer-title">Scoring</p>';
      rules.scoring.forEach(function (line) { html += '<p>' + line + '</p>'; });
      html += '</div></section>';
    });
    return html;
  }

  // Change either switch (old/new scoring, men's/women's): everything entered
  // is cleared (the title box is kept) and the tables are rebuilt.
  function changeSwitch(name, value) {
    if (name === "scoring") {
      if (value === scoring) return;
      scoring = value;
    } else {
      if (value === category) return;
      category = value;
    }
    ENTRY_COLUMNS.forEach(function (col) { selected[col.id] = {}; });
    grid.innerHTML = gridHtml();
    update();
  }

  /* ---------- clicking a button ---------- */

  // The switches (which may sit outside the calculator, in the intro).
  switches.forEach(function (option) {
    option.addEventListener("click", function () {
      changeSwitch(option.dataset.switch, option.dataset.value);
    });
  });

  root.addEventListener("click", function (event) {
    if (event.target.closest(".pent-save")) { saveImage(); return; }
    var btn = event.target.closest(".pent-dot");
    if (!btn) return;
    var col = btn.dataset.col, id = btn.dataset.discipline, key = btn.dataset.value;
    // Clicking the selected button again clears it.
    selected[col][id] = selected[col][id] === key ? undefined : key;
    update();
  });

  // Typing in an own-entry box recalculates straight away.
  root.addEventListener("input", function (event) {
    if (event.target.classList.contains("pent-own")) update();
  });

  /* ---------- save the calculator as a PNG ---------- */

  // "Jane Smith" -> "Jane-Smith-pentathlon-scores.png"; empty -> the default name.
  // Characters that aren't allowed in file names are removed.
  function imageFileName() {
    var title = root.querySelector(".pent-title").value.replace(/[\\\/:*?"<>|]/g, "").trim();
    if (title === "") return SCREENSHOT.fileName;
    return (title + " " + SCREENSHOT.titledSuffix).split(/\s+/).join("-") + ".png";
  }

  function saveImage() {
    if (typeof htmlToImage === "undefined") {
      alert("Sorry, saving as an image is not available right now.");
      return;
    }
    var pad = SCREENSHOT.padding;
    var scale = 2;   // save at double resolution so the image is sharp
    htmlToImage.toCanvas(root, {
      backgroundColor: "#ffffff",
      pixelRatio: scale,
      // Leave the button itself out of the image.
      filter: function (node) { return !(node.classList && node.classList.contains("pent-toolbar")); }
    }).then(function (picture) {
      // Copy the picture onto a slightly bigger white canvas to add a border.
      var border = pad * scale;
      var canvas = document.createElement("canvas");
      canvas.width = picture.width + 2 * border;
      canvas.height = picture.height + 2 * border;
      var ctx = canvas.getContext("2d");
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(picture, border, border);

      var link = document.createElement("a");
      link.download = imageFileName();
      link.href = canvas.toDataURL("image/png");
      link.click();
    });
  }

  /* ---------- recalculate totals and highlights ---------- */

  function update() {
    // Switches: highlight the chosen option of each.
    switches.forEach(function (option) {
      var current = option.dataset.switch === "scoring" ? scoring : category;
      option.setAttribute("aria-pressed", option.dataset.value === current ? "true" : "false");
    });

    // Standards boxes, highest points at the top.
    var sorted = standards.slice().sort(function (a, b) { return b.points() - a.points(); });
    document.getElementById("pent-standards").innerHTML = sorted.map(function (s) {
      return '<div class="pent-box pent-box-' + s.id + '"><div class="pent-box-label">' + s.label +
             '</div><div class="pent-box-value">' + s.points() + '</div></div>';
    }).join("");

    // Text above the calculator (in _pages/pentathlon.md): anything marked
    // data-pent-scoring="old" or "new" is shown only for that scoring, and
    // data-pent-standard="fullBlue" / "halfBlue" is filled with that standard,
    // and data-pent-category with "Men's" or "Women's".
    document.querySelectorAll("[data-pent-scoring]").forEach(function (el) {
      el.hidden = el.dataset.pentScoring !== scoring;
    });
    document.querySelectorAll("[data-pent-category]").forEach(function (el) {
      el.textContent = category === "women" ? CATEGORY_SWITCH.womenLabel : CATEGORY_SWITCH.menLabel;
    });
    document.querySelectorAll("[data-pent-standard]").forEach(function (el) {
      el.textContent = STANDARDS[el.dataset.pentStandard][category][scoring].toLocaleString("en-GB");
    });

    // Own-entry rows: points, or the error text and format help.
    DISCIPLINES.forEach(function (d) {
      var value = readOwnEntry(d);
      document.getElementById("pent-own-points-" + d.id).textContent =
        value === "" ? "–" : value === null ? OWN_ENTRY.errorText : points(d, value);
      document.getElementById("pent-help-" + d.id).hidden = value !== null;
    });

    // Summary table and boxes.
    ENTRY_COLUMNS.forEach(function (col) {
      var total = 0;
      DISCIPLINES.forEach(function (d) {
        var value = chosenValue(col.id, d);
        var cell = document.getElementById("pent-" + col.id + "-" + d.id);
        if (value === "") {
          cell.textContent = "–";
        } else if (value === null) {
          cell.textContent = OWN_ENTRY.errorText;
        } else {
          total += points(d, value);
          cell.textContent = points(d, value) + " (" + describe(d, selected[col.id][d.id]) + ")";
        }
      });
      document.getElementById("pent-" + col.id + "-total").textContent = total;
      document.getElementById("pent-" + col.id + "-box").textContent = total;
    });

    // Highlight the chosen rows.
    root.querySelectorAll(".pent-dot").forEach(function (btn) {
      var on = selected[btn.dataset.col][btn.dataset.discipline] === btn.dataset.value;
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      btn.closest("tr").classList.toggle("pent-selected-" + btn.dataset.col, on);
    });
  }

  update();
})();
