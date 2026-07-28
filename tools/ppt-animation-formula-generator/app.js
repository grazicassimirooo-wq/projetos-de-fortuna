(function () {
  "use strict";

  /* ======================= 1. REGISTRY (exact keys, from pptx_animations.py --list) ======================= */

  var TRANSITIONS = {
    "Subtle": {
      morph: "Morph", fade: "Fade", push: "Push", wipe: "Wipe", split: "Split",
      reveal: "Reveal", cut: "Cut", random_bars: "Random Bars", shape: "Shape",
      uncover: "Uncover", cover: "Cover", flash: "Flash"
    },
    "Exciting": {
      fall_over: "Fall Over", drape: "Drape", curtains: "Curtains", wind: "Wind",
      prestige: "Prestige", fracture: "Fracture", crush: "Crush", peel_off: "Peel Off",
      page_curl: "Page Curl", airplane: "Airplane", origami: "Origami", dissolve: "Dissolve",
      checkerboard: "Checkerboard", blinds: "Blinds", clock: "Clock", ripple: "Ripple",
      honeycomb: "Honeycomb", glitter: "Glitter", vortex: "Vortex", shred: "Shred",
      switch: "Switch", flip: "Flip", gallery: "Gallery", cube: "Cube", doors: "Doors",
      box: "Box", comb: "Comb", zoom: "Zoom", random: "Random"
    },
    "Dynamic Content": {
      pan: "Pan", ferris_wheel: "Ferris Wheel", conveyor: "Conveyor", rotate: "Rotate",
      window: "Window", orbit: "Orbit", fly_through: "Fly Through"
    }
  };

  var ANIMATIONS = {
    "Entrance": {
      entrance_appear: "Appear", entrance_fly: "Fly", entrance_blinds: "Blinds", entrance_box: "Box",
      entrance_checkerboard: "Checkerboard", entrance_circle: "Circle", entrance_crawl: "Crawl",
      entrance_diamond: "Diamond", entrance_dissolve: "Dissolve", entrance_fade: "Fade",
      entrance_flash_once: "Flash Once", entrance_peek: "Peek", entrance_plus: "Plus",
      entrance_random_bars: "Random Bars", entrance_spiral: "Spiral", entrance_split: "Split",
      entrance_stretch: "Stretch", entrance_strips: "Strips", entrance_swivel: "Swivel",
      entrance_wedge: "Wedge", entrance_wheel: "Wheel", entrance_wipe: "Wipe", entrance_zoom: "Zoom",
      entrance_random_effects: "Random Effects", entrance_boomerang: "Boomerang", entrance_bounce: "Bounce",
      entrance_color_reveal: "Color Reveal", entrance_credits: "Credits", entrance_ease_in: "Ease In",
      entrance_float: "Float", entrance_grow_and_turn: "Grow And Turn", entrance_light_speed: "Light Speed",
      entrance_pinwheel: "Pinwheel", entrance_rise_up: "Rise Up", entrance_swish: "Swish",
      entrance_thin_line: "Thin Line", entrance_unfold: "Unfold", entrance_whip: "Whip",
      entrance_ascend: "Ascend", entrance_center_revolve: "Center Revolve", entrance_faded_swivel: "Faded Swivel",
      entrance_descend: "Descend", entrance_sling: "Sling", entrance_spinner: "Spinner",
      entrance_stretchy: "Stretchy", entrance_zip: "Zip", entrance_arc_up: "Arc Up",
      entrance_faded_zoom: "Faded Zoom", entrance_glide: "Glide", entrance_expand: "Expand",
      entrance_flip: "Flip", entrance_fold: "Fold", entrance_3d_arrive: "3D Arrive"
    },
    "Emphasis": {
      emphasis_shimmer: "Shimmer", emphasis_change_fill_color: "Change Fill Color",
      emphasis_change_font: "Change Font", emphasis_change_font_color: "Change Font Color",
      emphasis_change_font_size: "Change Font Size", emphasis_change_font_style: "Change Font Style",
      emphasis_grow_shrink: "Grow Shrink", emphasis_change_line_color: "Change Line Color",
      emphasis_spin: "Spin", emphasis_transparency: "Transparency", emphasis_bold_flash: "Bold Flash",
      emphasis_blast: "Blast", emphasis_bold_reveal: "Bold Reveal", emphasis_brush_on_color: "Brush On Color",
      emphasis_brush_on_underline: "Brush On Underline", emphasis_color_blend: "Color Blend",
      emphasis_color_wave: "Color Wave", emphasis_complementary_color: "Complementary Color",
      emphasis_complementary_color2: "Complementary Color2", emphasis_contrasting_color: "Contrasting Color",
      emphasis_darken: "Darken", emphasis_desaturate: "Desaturate", emphasis_flash_bulb: "Flash Bulb",
      emphasis_flicker: "Flicker", emphasis_grow_with_color: "Grow With Color", emphasis_lighten: "Lighten",
      emphasis_style_emphasis: "Style Emphasis", emphasis_teeter: "Teeter", emphasis_vertical_grow: "Vertical Grow",
      emphasis_wave: "Wave", emphasis_3d_turntable: "3D Turntable", emphasis_3d_swing: "3D Swing",
      emphasis_3d_jump_and_turn: "3D Jump And Turn"
    },
    "Motion Path": {
      path_circle: "Circle", path_right_triangle: "Right Triangle", path_diamond: "Diamond",
      path_hexagon: "Hexagon", path_5_point_star: "5 Point Star", path_crescent_moon: "Crescent Moon",
      path_square: "Square", path_trapezoid: "Trapezoid", path_heart: "Heart", path_octagon: "Octagon",
      path_6_point_star: "6 Point Star", path_football: "Football", path_equal_triangle: "Equal Triangle",
      path_parallelogram: "Parallelogram", path_pentagon: "Pentagon", path_4_point_star: "4 Point Star",
      path_8_point_star: "8 Point Star", path_teardrop: "Teardrop", path_pointy_star: "Pointy Star",
      path_curved_square: "Curved Square", path_curved_x: "Curved X", path_vertical_figure8: "Vertical Figure8",
      path_curvy_star: "Curvy Star", path_loopde_loop: "Loopde Loop", path_buzzsaw: "Buzzsaw",
      path_horizontal_figure8: "Horizontal Figure8", path_peanut: "Peanut", path_figure8_four: "Figure8 Four",
      path_neutron: "Neutron", path_swoosh: "Swoosh", path_bean: "Bean", path_plus: "Plus",
      path_inverted_triangle: "Inverted Triangle", path_inverted_square: "Inverted Square", path_left: "Left",
      path_turn_right: "Turn Right", path_arc_down: "Arc Down", path_zigzag: "Zigzag",
      path_s_curve2: "S Curve2", path_sine_wave: "Sine Wave", path_bounce_left: "Bounce Left",
      path_down: "Down", path_turn_up: "Turn Up", path_arc_up: "Arc Up", path_heartbeat: "Heartbeat",
      path_spiral_right: "Spiral Right", path_wave: "Wave", path_curvy_left: "Curvy Left",
      path_diagonal_down_right: "Diagonal Down Right", path_turn_down: "Turn Down", path_arc_left: "Arc Left",
      path_funnel: "Funnel", path_spring: "Spring", path_bounce_right: "Bounce Right",
      path_spiral_left: "Spiral Left", path_diagonal_up_right: "Diagonal Up Right",
      path_turn_up_right: "Turn Up Right", path_arc_right: "Arc Right", path_s_curve1: "S Curve1",
      path_decaying_wave: "Decaying Wave", path_curvy_right: "Curvy Right", path_stairs_down: "Stairs Down",
      path_up: "Up", path_right: "Right"
    },
    "Exit": {
      exit_appear: "Appear", exit_fly: "Fly", exit_blinds: "Blinds", exit_box: "Box",
      exit_checkerboard: "Checkerboard", exit_circle: "Circle", exit_crawl: "Crawl", exit_diamond: "Diamond",
      exit_dissolve: "Dissolve", exit_fade: "Fade", exit_flash_once: "Flash Once", exit_peek: "Peek",
      exit_plus: "Plus", exit_random_bars: "Random Bars", exit_spiral: "Spiral", exit_split: "Split",
      exit_stretch: "Stretch", exit_strips: "Strips", exit_swivel: "Swivel", exit_wedge: "Wedge",
      exit_wheel: "Wheel", exit_wipe: "Wipe", exit_zoom: "Zoom", exit_random_effects: "Random Effects",
      exit_boomerang: "Boomerang", exit_bounce: "Bounce", exit_color_reveal: "Color Reveal",
      exit_credits: "Credits", exit_ease_in: "Ease In", exit_float: "Float",
      exit_grow_and_turn: "Grow And Turn", exit_light_speed: "Light Speed", exit_pinwheel: "Pinwheel",
      exit_rise_up: "Rise Up", exit_swish: "Swish", exit_thin_line: "Thin Line", exit_unfold: "Unfold",
      exit_whip: "Whip", exit_ascend: "Ascend", exit_center_revolve: "Center Revolve",
      exit_faded_swivel: "Faded Swivel", exit_descend: "Descend", exit_sling: "Sling",
      exit_spinner: "Spinner", exit_stretchy: "Stretchy", exit_zip: "Zip", exit_arc_up: "Arc Up",
      exit_faded_zoom: "Faded Zoom", exit_glide: "Glide", exit_expand: "Expand", exit_flip: "Flip",
      exit_fold: "Fold", exit_3d_arrive: "3D Arrive"
    }
  };

  function flattenKeys(catObj) {
    var out = {};
    Object.keys(catObj).forEach(function (cat) {
      Object.keys(catObj[cat]).forEach(function (k) { out[k] = catObj[cat][k]; });
    });
    return out;
  }

  var TRANSITION_KEYS = flattenKeys(TRANSITIONS);
  var ANIMATION_KEYS = flattenKeys(ANIMATIONS);
  var SPECIAL_KEYWORDS = { none: true, auto: true };

  function isKnownEffect(key) {
    if (typeof key !== "string") return false;
    return !!(TRANSITION_KEYS[key] || ANIMATION_KEYS[key] || SPECIAL_KEYWORDS[key]);
  }

  /* ======================= 2. KNOWLEDGE DIGEST (condensed from animations.md + shared-standards-core.md) ======================= */

  var KB_DIGEST =
"CAPABILITY MENU\n" +
"- Reveal content in sync with narration -> per-element object animation (entrance/emphasis/path/exit): '-a auto' deck-wide, or an animations.json sidecar for explicit order/timing/triggers.\n" +
"- A continuous action (slide-in, flip, camera push-in, progressive reveal, camera pan) -> MORPH: author it as two static pages, select the morph transition, add explicit pairs for deterministic identity. There is no keyframe timeline anywhere in this pipeline; the difference between two ordinary editable slides IS the animation.\n" +
"- A static full-bleed page that should stop looking frozen -> ONE slow path_* motion on the background group only, with-previous trigger, 4-10s duration.\n" +
"- Carousel, counting numerals (odometer), parallax depth, click-to-reveal flip card -> four recurring recipes assembled from the mechanisms above.\n" +
"- Kiosk / unattended playback -> --auto-advance <seconds>, optionally with -t none.\n" +
"- Nothing should move -> -t none, and leave per-element animation at its default none.\n\n" +
"DEFAULTS\n" +
"- Page transition default: fade, 0.4s duration.\n" +
"- Per-element animation default: none/off. Auto-firing element builds on every page are an unsolicited 'AI deck' tell; turn on with -a auto or an explicit sidecar.\n\n" +
"SIDECAR animations.json SCHEMA (version 1)\n" +
"{ version:1, defaults:{transition:{effect,duration}, animation:{effect,duration,stagger,trigger}}, slides:{ '<svg-stem>': { transition:{effect,duration,effect_options}, animation:{effect,duration,stagger,trigger}, groups:{ '<top-level g id>': {effect,order,delay,duration,trigger_shape,effect_options} }, morph:{from,pairs:{'<key>':{from,to}}} } } }\n" +
"- slides keys must match the SVG filename stem (e.g. '03_market.svg' -> '03_market').\n" +
"- groups keys must match top-level <g id> anchors only (never nested/anonymous groups).\n" +
"- effect:'none' removes that group from the object-animation sequence.\n" +
"- order changes animation order only; it never changes slide z-order/layering.\n" +
"- delay is seconds before that group starts, only meaningful in after-previous mode.\n" +
"- trigger_shape links a group's row to PowerPoint's 'Trigger -> On Click of' another top-level group; it is not a fourth deck-wide Start mode; never inherited.\n" +
"- effect_options requires an explicit canonical effect in the same block. Allowed keys: direction (Fly/Crawl/Wipe/Peek/Strips/Split/Stretch/Zoom-family directional effects), amount (wheel spokes 1/2/3/4/8, spin degrees, or transparency ratio), color (#RRGGBB or theme:<scheme-color>), font_name (emphasis_change_font), size (Grow/Shrink), relative (motion paths: true=shape-relative, false=fixed slide path).\n" +
"- Optional per block: repeat_count OR repeat_duration (mutually exclusive), auto_reverse, rewind, accelerate, decelerate, bounce_end (requires interpolated behavior, incompatible with decelerate), restart ('always'|'when-not-active'|'never'), after_effect ('none'|'dim'[+color]|'hide'|'hide-on-next-click'), sound (.m4a/.mp3/.wav path).\n" +
"- '--animation none' overrides the sidecar and disables all per-element animation. '--no-animations' disables the sidecar AND all page/object motion (keeps narration audio/timing).\n\n" +
"MORPH DETERMINISTIC OBJECT PAIRING (hard rules)\n" +
"- The morph block belongs to the DESTINATION slide. morph.from must be the immediately preceding SVG stem in export order.\n" +
"- Each pairs key is a stable identity name; its from/to values are unique top-level <g id> values on the source and destination slides respectively -- ids MAY differ across slides, and position/size/crop/visible state is expected to change.\n" +
"- A destination slide with explicit pairs MUST set transition.effect='morph'. morph_by may be omitted (defaults to 'object') or set to 'object'; 'word'/'character' are rejected for forced pairs.\n" +
"- One key cannot name two objects on one slide; one object cannot carry two keys. Every shared identity between two adjacent Morph pages must be declared in the destination's pairs -- undeclared forced matches are rejected.\n" +
"- KEEP THE SAME Z-ORDER (layer stacking) for paired objects on both pages -- a layer that changes stacking between pages breaks the tween and the transition jumps/cross-fades instead of tweening.\n" +
"- Morph matches compatible OBJECT KINDS, not identical geometry -- a shape and a picture will cross-fade instead of tweening.\n" +
"- Give text somewhere to come from: text that exists only on the destination page can only fade in. Standard fix: place the NEXT page's copy on the CURRENT page just off-canvas below, and the PREVIOUS page's copy just off the opposite edge above, on each page. Each block then slides through frame instead of blinking. Off-canvas objects must still exist on both pages and be paired when identity matters.\n" +
"- NO 3D: perspective rotation, extrusion, shear (skewX/skewY, shear matrices) are unsupported. Fake depth/rotation with 2D means only -- offset, scale, overlap, per-facet lightness.\n" +
"- NOT SUPPORTED: Slide Zoom / Summary Zoom (click-a-thumbnail-to-jump). Use trigger_shape on ordinary object animations, or plain hyperlinks, instead.\n\n" +
"PAGE TRANSITIONS\n" +
"- 48 native keys across PowerPoint's Subtle / Exciting / Dynamic Content galleries (the exact whitelist is supplied separately in this prompt). Never invent a name and never use a legacy compatibility alias (e.g. 'wedge','wheel','strips','diamond','circle','plus','pull','newsflash') for new output -- always resolve to the canonical native key.\n" +
"- Flags: -t/--transition <key|none> (default fade), --transition-duration <seconds> (default 0.4), --auto-advance <seconds> (click still advances early).\n\n" +
"PER-ELEMENT OBJECT ANIMATION\n" +
"- 203 native keys: 53 entrance_*, 33 emphasis_*, 64 path_*, 53 exit_* (exact whitelist supplied separately). Never invent a name or use a legacy alias (e.g. 'fade','fly_left','wipe_up','cut') for new output.\n" +
"- Start modes mirror PowerPoint's Animation Pane 'Start' dropdown: on-click (each click reveals the next group in z-order; forbidden with recorded narration), with-previous (all groups fire together on entry, stagger ignored), after-previous (default once enabled -- first group fires on entry, later groups cascade with --animation-stagger extra spacing).\n" +
"- Flags: -a/--animation <effect|auto|mixed|random|none>, --animation-trigger <on-click|with-previous|after-previous>, --animation-duration, --animation-stagger, --animation-config <sidecar path>, --no-animations.\n\n" +
"AMBIENT MOTION -- 'the page that breathes'\n" +
"- Recipe: ONE path_left or path_right motion on the BACKGROUND IMAGE GROUP ONLY, trigger with-previous (starts unprompted), duration 4-10s (an order of magnitude longer than the reveal default).\n" +
"- Travel distance must keep the image fully covering the canvas at both ends -- a background that drifts past its own edge exposes the slide beneath it.\n" +
"- Pairs naturally with a FIXED foreground scrim + cut contour, so the world moves behind static 'windows' instead of the whole photo sliding.\n" +
"- HARD RULE: restraint is the whole technique. One moving object per page, background only, NEVER body copy or data text. Two ambient motions on one page cancel out and the page reads as unstable.\n\n" +
"FOUR RECURRING RECIPES\n" +
"1) CAROUSEL (Morph): a fixed row of card FRAMES stays put; the CONTENT inside advances one position per page (the card at centre changes, frames don't move). Explicitly pair each moving content unit across adjacent pages; fixed frames stay static and need no pair. Scales to any number of images, one page each.\n" +
"2) ODOMETER / counting numerals (morph or motion path): a vertical strip of digits 0-9 shown through a fixed window formed by background-filled rectangles above and below. Shift the strip so the target digit lands in the window, then either morph between two pages or run a path_up motion on the strip. Give each digit column a 0.1s stagger so columns settle in sequence, not lockstep.\n" +
"3) PARALLAX DEPTH (morph): move a background layer a SHORT distance and a foreground layer a LONGER distance between two pages -- the differing travel reads as depth. HARD RULE: keep both layers' z-order identical on both pages; a layer that changes stacking breaks the tween and the transition jumps.\n" +
"4) FLIP-CARD / click-to-reveal (trigger_shape): pair a face group and a back group at the SAME position; give the face an exit_* effect and the back an entrance_* effect; set the back's trigger_shape to the face's id. Clicking the face plays both. This is the supported click-driven interaction route -- PowerPoint Zoom objects are not supported for this.\n\n" +
"ANCHOR LOGIC / ELEMENT GROUPING (hard rules, from shared-standards-core.md 4.3)\n" +
"- Per-element animation anchors ONLY on top-level <g id=\"...\"> content groups in the SVG. IDs must be unique within the page. One top-level group = one Animation Pane row / one reveal step.\n" +
"- Derive one group per logical page unit from claims, comparisons, sequence, causality, narration beats -- not just whatever markup already exists. Every visible top-level <g> declares data-pptx-bounds=\"x y width height\" in positive root coordinates.\n" +
"- CHROME STAYS STATIC: background, header/footer, decor, watermark, page-number, nav, logo ids are skipped from animation by a name heuristic by default; data-pptx-layer and explicit static role/placeholder markers are absolute and CANNOT be overridden by a sidecar entry (only the name heuristic can be overridden explicitly).\n" +
"- What to group, one <g id> per unit: card/panel (bg rect + icon + title + body text), process step (number/marker + icon + label + description), list item (bullet/number + icon + title + description), icon-text combo, page header (title+subtitle+accent), page footer (page number+branding), decorative cluster (related rings/dots/orbs).\n" +
"- FORBIDDEN: one giant <g> around the whole slide (collapses to a single animation step); many ungrouped raw <rect>/<text>/<path> atoms (no stable sidecar target); one top-level group per icon or per text line (too many animation steps, cascade fatigue); anonymous top-level groups (a descriptive, page-unique id is mandatory on every top-level content group).\n" +
"- The SAME <g id> reused on the immediately consecutive page is what lets Morph's automatic heuristic pair objects, but for generated/deterministic decks always ALSO declare explicit morph.pairs on the destination slide -- do not rely on heuristic matching alone when identity must be guaranteed.\n\n" +
"VALIDATION (no silent downgrade)\n" +
"- Export fails hard on: an unknown effect/mode/trigger; invalid timing/order values; a missing slide/group/trigger_shape reference; a self-trigger; or any attempt to animate or trigger a structural/chrome layer. Nothing is ever silently replaced by fade or another fallback effect.";

  var TRANSITION_LIST_TEXT = Object.keys(TRANSITION_KEYS).join(", ");
  var ANIMATION_LIST_TEXT = Object.keys(ANIMATION_KEYS).join(", ");

  /* ======================= 3. PROMPT BUILDER ======================= */

  var SCHEMA_TEXT =
'{\n' +
'  "mecanismo": {\n' +
'    "tipo": "transicao" | "animacao_objeto" | "receita",\n' +
'    "receita_nome": string ou null (obrigatorio quando tipo é "receita"; um de: "Parallax de profundidade", "Movimento ambiente", "Carrossel via Morph", "Odômetro", "Cartão giratório", "Autoplay/quiosque"),\n' +
'    "titulo": string curto em portugues,\n' +
'    "resumo": string, 1 a 3 frases em portugues explicando por que essa é a fórmula certa para o pedido,\n' +
'    "chaves": [string, ...]  // as chaves de efeito reais usadas (transição e/ou animação), sempre da whitelist\n' +
'  },\n' +
'  "estrutura": {\n' +
'    "paginas": number,\n' +
'    "grupos": [ { "id": "kebab-case-id", "papel": "descrição curta do que esse <g id> contém", "pareado_com": "id-na-pagina-adjacente ou null" } ],\n' +
'    "diferenca": string em português — o que muda entre as páginas e por quanto (ex.: distâncias curtas no fundo vs. longas no primeiro plano para parallax)\n' +
'  },\n' +
'  "animations_json": { ... } // objeto JSON parcial pronto para colar dentro de "slides" do animations.json, usando ids de grupos coerentes com "estrutura" e chaves reais\n' +
'  "cli": string ou null // linha de comando svg_to_pptx.py completa quando o caso for simples o bastante para dispensar sidecar; null quando precisar do sidecar\n' +
'  "avisos": [string, ...] // 2 a 5 avisos curtos em português, extraídos das regras rígidas relevantes para este caso\n' +
'}';

  function buildPrompt(userText) {
    return (
"Você é um especialista técnico no skill ppt-master (gerador de PPTX via SVG). Sua única tarefa é traduzir um pedido em português, escrito por alguém que está desenhando um slide, em UMA fórmula de animação estruturada, usando exclusivamente o contrato de movimento abaixo.\n\n" +
"===== CONTRATO DE MOVIMENTO (resumo fiel de animations.md e shared-standards-core.md) =====\n" +
KB_DIGEST + "\n\n" +
"===== WHITELIST — 48 CHAVES DE TRANSIÇÃO DE PÁGINA (use exatamente estes nomes, nunca invente, nunca use apelidos legados) =====\n" +
TRANSITION_LIST_TEXT + "\n\n" +
"===== WHITELIST — 203 CHAVES DE ANIMAÇÃO DE OBJETO (use exatamente estes nomes, nunca invente, nunca use apelidos legados) =====\n" +
ANIMATION_LIST_TEXT + "\n\n" +
"===== PEDIDO DO USUÁRIO =====\n" +
"\"" + userText.replace(/"/g, "'") + "\"\n\n" +
"===== O QUE FAZER =====\n" +
"1. Decida o mecanismo certo: transição de página pura, animação de objeto isolada (entrada/ênfase/saída), ou uma das seis receitas combinadas (parallax de profundidade, movimento ambiente, carrossel, odômetro, cartão giratório, autoplay/quiosque). Prefira a solução mais simples que atenda ao pedido — não proponha uma receita combinada para um caso que uma única animação isolada resolve.\n" +
"2. Toda chave de efeito em 'chaves' e dentro de 'animations_json' deve vir literalmente das duas whitelists acima (ou ser 'none'/'auto' quando o campo aceitar essas palavras-chave especiais). Nunca invente um nome de efeito.\n" +
"3. Descreva a estrutura de SVG necessária: quantas páginas, quais <g id> criar, e — quando envolver Morph — quais ids devem se repetir/parear entre páginas adjacentes para o pareamento determinístico funcionar (campo pareado_com).\n" +
"4. Gere um trecho de animations.json plausível e coerente com a estrutura descrita, pronto para colar.\n" +
"5. Quando o caso for simples o bastante para dispensar o sidecar, preencha 'cli' com a linha de comando real (svg_to_pptx.py com as flags corretas); caso contrário, 'cli' deve ser null.\n" +
"6. Extraia de 2 a 5 avisos curtos e específicos das regras rígidas do contrato que sejam relevantes para este caso específico (não avisos genéricos).\n" +
"7. Responda em português do Brasil.\n\n" +
"===== FORMATO DE RESPOSTA =====\n" +
"Responda com APENAS um objeto JSON válido seguindo exatamente este schema, sem markdown, sem crases, sem texto antes ou depois:\n\n" +
SCHEMA_TEXT
    );
  }

  /* ======================= 4. STATE ======================= */

  var state = {
    status: "idle", // idle | loading | error | result
    errorMessage: "",
    result: null,
    lastQuery: "",
    history: [] // { id, query, result, ts }
  };

  var HISTORY_LIMIT = 8;

  var EXAMPLES = [
    "quero chamar atenção pra um número que representa o resultado principal",
    "quero um efeito de câmera passando por trás do texto",
    "tá muito parado, quero que pareça mais vivo",
    "carrossel trocando três fotos de produto",
    "contador tipo odômetro subindo até a meta",
    "cartão que vira quando eu clico, mostrando o verso",
    "abertura tipo quiosque, avançando sozinho, sem clique"
  ];

  /* ======================= 5. DOM refs ======================= */

  var el = {
    textarea: document.getElementById("descInput"),
    chipRow: document.getElementById("chipRow"),
    generateBtn: document.getElementById("generateBtn"),
    generateLabel: document.getElementById("generateLabel"),
    resultPanel: document.getElementById("resultPanel"),
    historyWrap: document.getElementById("historyWrap")
  };

  EXAMPLES.forEach(function (ex) {
    var b = document.createElement("button");
    b.className = "chip";
    b.type = "button";
    b.textContent = ex;
    b.addEventListener("click", function () {
      el.textarea.value = ex;
      el.textarea.focus();
    });
    el.chipRow.appendChild(b);
  });

  /* ======================= 6. Rendering ======================= */

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function renderEmpty() {
    el.resultPanel.innerHTML =
      '<div class="empty-state">' +
      '<div class="scope"></div>' +
      '<h2>Nenhuma fórmula gerada ainda</h2>' +
      '<p>Escreva um objetivo, uma referência visual ou até algo vago como "tá muito parado" — a fórmula sai com mecanismo, estrutura de páginas, JSON pronto e os avisos do contrato.</p>' +
      '</div>';
  }

  function renderLoading() {
    el.resultPanel.innerHTML =
      '<div class="loading-state">' +
      '<div class="scan-track"><div class="scan-bar"></div></div>' +
      '<div class="skeleton-line" style="width:38%"></div>' +
      '<div class="skeleton-line" style="width:78%"></div>' +
      '<div class="skeleton-line" style="width:64%"></div>' +
      '<div class="skeleton-line" style="width:52%; margin-bottom:0;"></div>' +
      '<p class="loading-caption">lendo animations.md · cruzando com o registro de 251 chaves…</p>' +
      '</div>';
  }

  function renderError(message) {
    el.resultPanel.innerHTML =
      '<div class="error-state">' +
      '<h2>Não foi possível gerar a fórmula</h2>' +
      '<p>' + escapeHtml(message) + '</p>' +
      '<button class="retry-btn" id="retryBtn">Tentar novamente</button>' +
      '</div>';
    var retry = document.getElementById("retryBtn");
    if (retry) retry.addEventListener("click", function () { runGeneration(state.lastQuery); });
  }

  function mechLabel(tipo) {
    if (tipo === "transicao") return "Transição de página";
    if (tipo === "animacao_objeto") return "Animação de objeto";
    if (tipo === "receita") return "Receita combinada";
    return tipo || "—";
  }

  function mechClass(tipo) {
    if (tipo === "receita") return "tipo-receita";
    if (tipo === "animacao_objeto") return "tipo-animacao";
    return "";
  }

  function renderResult(result) {
    var mech = result.mecanismo || {};
    var estrutura = result.estrutura || {};
    var grupos = estrutura.grupos || [];
    var avisos = result.avisos || [];
    var chaves = mech.chaves || [];
    var invalidKeys = [];

    var chipsHtml = chaves.map(function (k) {
      var ok = isKnownEffect(k);
      if (!ok) invalidKeys.push(k);
      return '<span class="key-chip' + (ok ? "" : " invalid") + '">' + escapeHtml(k) + '</span>';
    }).join("");

    var groupsHtml = grupos.map(function (g) {
      var pair = g.pareado_com
        ? '<span class="group-pair">↔ ' + escapeHtml(g.pareado_com) + '</span>'
        : '<span class="group-pair" style="color:var(--text-faint)">sem par</span>';
      return '<div class="group-row">' +
        '<span class="group-id mono">' + escapeHtml(g.id || "—") + '</span>' +
        '<span class="group-role">' + escapeHtml(g.papel || "") + '</span>' +
        pair +
        '</div>';
    }).join("");

    var jsonInvalid = collectInvalidEffectsFromJson(result.animations_json);
    var allInvalid = invalidKeys.concat(jsonInvalid.filter(function (k) { return invalidKeys.indexOf(k) === -1; }));

    var jsonText = "";
    try { jsonText = JSON.stringify(result.animations_json, null, 2); }
    catch (e) { jsonText = "// não foi possível serializar o JSON retornado"; }

    var cliBlock = result.cli
      ? '<div class="code-block cli"><pre class="mono" id="cliText">' + escapeHtml(result.cli) + '</pre><button class="copy-btn" id="copyCli">Copiar</button></div>'
      : '<div class="cli-empty">Este caso precisa do sidecar animations.json — não há uma linha de CLI simples equivalente.</div>';

    var warnHtml = avisos.length
      ? '<ul class="warn-list">' + avisos.map(function (a) { return "<li>" + escapeHtml(a) + "</li>"; }).join("") + '</ul>'
      : '<p class="diff-text">Nenhum aviso específico retornado para este caso.</p>';

    el.resultPanel.innerHTML =
      '<div class="result-head"></div>' +
      '<span class="mech-badge ' + mechClass(mech.tipo) + '">' + escapeHtml(mechLabel(mech.tipo)) + (mech.receita_nome ? " · " + escapeHtml(mech.receita_nome) : "") + '</span>' +
      '<h2 class="result-title">' + escapeHtml(mech.titulo || "Fórmula gerada") + '</h2>' +
      '<p class="result-summary">' + escapeHtml(mech.resumo || "") + '</p>' +
      '<div class="key-row">' + chipsHtml + '</div>' +
      (allInvalid.length ? '<p class="validation-note">⚠ ' + allInvalid.length + ' chave(s) fora do registro oficial foram destacadas: ' + escapeHtml(allInvalid.join(", ")) + '</p>' : '') +

      '<div class="section">' +
      '<p class="section-title">Estrutura de páginas</p>' +
      '<p class="struct-stat"><b>' + (estrutura.paginas != null ? estrutura.paginas : "—") + '</b> página(s)</p>' +
      (groupsHtml ? '<div class="group-list">' + groupsHtml + '</div>' : '') +
      '</div>' +

      '<div class="section">' +
      '<p class="section-title">O que muda entre as páginas</p>' +
      '<p class="diff-text">' + escapeHtml(estrutura.diferenca || "—") + '</p>' +
      '</div>' +

      '<div class="section">' +
      '<p class="section-title">animations.json</p>' +
      '<div class="code-block"><pre class="mono" id="jsonText">' + escapeHtml(jsonText) + '</pre><button class="copy-btn" id="copyJson">Copiar</button></div>' +
      '</div>' +

      '<div class="section">' +
      '<p class="section-title">Alternativa via CLI</p>' +
      cliBlock +
      '</div>' +

      '<div class="section" style="margin-bottom:4px;">' +
      '<p class="section-title">Guardrails do contrato</p>' +
      warnHtml +
      '</div>';

    wireCopyButton("copyJson", jsonText);
    if (result.cli) wireCopyButton("copyCli", result.cli);
  }

  function wireCopyButton(id, text) {
    var btn = document.getElementById(id);
    if (!btn) return;
    btn.addEventListener("click", function () {
      navigator.clipboard.writeText(text).then(function () {
        btn.textContent = "Copiado ✓";
        btn.classList.add("copied");
        setTimeout(function () {
          btn.textContent = "Copiar";
          btn.classList.remove("copied");
        }, 1600);
      }).catch(function () {
        btn.textContent = "Falhou";
        setTimeout(function () { btn.textContent = "Copiar"; }, 1600);
      });
    });
  }

  function collectInvalidEffectsFromJson(node, acc) {
    acc = acc || [];
    if (!node || typeof node !== "object") return acc;
    if (typeof node.effect === "string" && !isKnownEffect(node.effect)) {
      acc.push(node.effect);
    }
    Object.keys(node).forEach(function (k) {
      var v = node[k];
      if (v && typeof v === "object") collectInvalidEffectsFromJson(v, acc);
    });
    return acc;
  }

  /* ======================= 7. History ======================= */

  function renderHistory() {
    if (!state.history.length) {
      el.historyWrap.innerHTML = '<p class="history-empty">Suas últimas fórmulas geradas nesta sessão vão aparecer aqui.</p>';
      return;
    }
    var html = '<div class="history-list">';
    state.history.forEach(function (item) {
      var mech = (item.result && item.result.mecanismo) || {};
      html +=
        '<button class="history-item" data-id="' + item.id + '">' +
        '<span class="h-tag">' + escapeHtml(mechLabel(mech.tipo)) + '</span>' +
        '<span class="h-title">' + escapeHtml(mech.titulo || "Fórmula") + '</span>' +
        '<span class="h-query">' + escapeHtml(item.query) + '</span>' +
        '</button>';
    });
    html += '</div>';
    el.historyWrap.innerHTML = html;

    Array.prototype.forEach.call(el.historyWrap.querySelectorAll(".history-item"), function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-id");
        var item = state.history.filter(function (h) { return String(h.id) === id; })[0];
        if (!item) return;
        state.status = "result";
        state.result = item.result;
        el.textarea.value = item.query;
        renderResult(item.result);
        highlightActiveHistory(id);
      });
    });
  }

  function highlightActiveHistory(id) {
    Array.prototype.forEach.call(el.historyWrap.querySelectorAll(".history-item"), function (btn) {
      btn.classList.toggle("is-active", btn.getAttribute("data-id") === String(id));
    });
  }

  function pushHistory(query, result) {
    var item = { id: Date.now(), query: query, result: result, ts: new Date() };
    state.history.unshift(item);
    if (state.history.length > HISTORY_LIMIT) state.history.length = HISTORY_LIMIT;
    renderHistory();
    highlightActiveHistory(item.id);
  }

  /* ======================= 8. JSON extraction from model output ======================= */

  function extractJson(raw) {
    var text = String(raw || "").trim();
    text = text.replace(/^```(?:json)?\s*/i, "").replace(/```\s*$/i, "").trim();
    var firstBrace = text.indexOf("{");
    var lastBrace = text.lastIndexOf("}");
    if (firstBrace === -1 || lastBrace === -1 || lastBrace < firstBrace) {
      throw new Error("Sem objeto JSON reconhecível na resposta.");
    }
    var candidate = text.slice(firstBrace, lastBrace + 1);
    return JSON.parse(candidate);
  }

  /* ======================= 9. Generation flow ======================= */

  function setLoading(isLoading) {
    el.generateBtn.disabled = isLoading;
    el.generateBtn.classList.toggle("is-loading", isLoading);
    el.generateLabel.textContent = isLoading ? "Gerando…" : "Gerar fórmula";
  }

  function runGeneration(userText) {
    userText = (userText || "").trim();
    if (!userText) {
      state.status = "error";
      state.errorMessage = "Escreva o que você quer para o slide antes de gerar.";
      renderError(state.errorMessage);
      return;
    }

    state.status = "loading";
    state.lastQuery = userText;
    setLoading(true);
    renderLoading();

    var hadWindowApi = !!(window.claude && typeof window.claude.complete === "function");
    if (!hadWindowApi) {
      setLoading(false);
      state.status = "error";
      state.errorMessage = "A capacidade de IA do Artifact só existe dentro de uma conversa ativa no claude.ai. Se você abriu esta página pelo link publicado (claude.ai/code/artifact/... ou um HTML baixado), ela não vai funcionar — peça ao Claude para reabrir este artifact dentro do chat e gere a fórmula por lá.";
      renderError(state.errorMessage);
      return;
    }

    var prompt = buildPrompt(userText);

    window.claude.complete(prompt)
      .then(function (raw) {
        var parsed;
        try {
          parsed = extractJson(raw);
        } catch (parseErr) {
          throw new Error("A resposta da IA não veio em JSON válido. Tente novamente ou reformule o pedido.");
        }
        if (!parsed || !parsed.mecanismo || !parsed.estrutura) {
          throw new Error("A resposta da IA veio incompleta. Tente novamente.");
        }
        state.status = "result";
        state.result = parsed;
        setLoading(false);
        renderResult(parsed);
        pushHistory(userText, parsed);
      })
      .catch(function (err) {
        setLoading(false);
        state.status = "error";
        state.errorMessage = (err && err.message) ? err.message : "Não foi possível gerar a fórmula agora. Tente novamente.";
        renderError(state.errorMessage);
      });
  }

  /* ======================= 10. Wire up ======================= */

  el.generateBtn.addEventListener("click", function () {
    runGeneration(el.textarea.value);
  });

  el.textarea.addEventListener("keydown", function (e) {
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
      runGeneration(el.textarea.value);
    }
  });

  renderEmpty();
  renderHistory();
})();
