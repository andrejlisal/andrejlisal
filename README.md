<img alt="Andrej Lisal, AI automation engineer and founder of GRAPHIQ Studio. AI automation you can leave running. On the right, one real bug hunt: 736 projects measured, one picked, then code read, bug found, failing test, fix, 29,808 inputs checked, human approval." src="assets/cover-automation.webp" width="100%">

<!-- LINKS:START -->
<p align="center">
  <a href="https://www.graphiq.art"><img src="assets/badges/graphiq-studio-hero.svg" alt="GRAPHIQ Studio"></a>&nbsp;
  <a href="https://www.graphiq.art/showcase"><img src="assets/badges/showcase-hero.svg" alt="Showcase"></a>&nbsp;
  <a href="https://arxiv.org/abs/2611.31790"><img src="assets/badges/arxiv-paper-hero.svg" alt="arXiv paper"></a>&nbsp;
  <a href="https://orcid.org/0009-0000-7930-2324"><img src="assets/badges/orcid-hero.svg" alt="ORCID"></a>&nbsp;
  <a href="https://www.linkedin.com/in/ndrj"><img src="assets/badges/linkedin-hero.svg" alt="LinkedIn"></a>
</p>
<!-- LINKS:END -->

<br>

Most AI stops at the demo. **These systems keep working after it.**

**AI automation engineer** and founder of [GRAPHIQ Studio](https://www.graphiq.art). Agents and automations that hunt bugs, pick up jobs from a queue and keep servers up to date, each with checks and limits built in. Next to them: two live SaaS products, a voice agent that replies in about 300 ms on a single laptop, and a first paper on arXiv.

## 💼 What gets built

<table>
  <tr>
    <td width="33%" valign="top"><b>AI automation and agents</b><br><br>Work that starts on its own, runs through several systems and checks its own result: queues, sandboxes, retries, rollbacks and approval steps.</td>
    <td width="33%" valign="top"><b>ML research and voice AI</b><br><br>Language models trained from scratch, and real-time voice that listens while it speaks. ONNX Runtime and Rust, tuned until the reply feels instant.</td>
    <td width="33%" valign="top"><b>AI products</b><br><br>From the first sketch to a service people sign up for: product idea, UI and UX, launch, and the brand and film around it.</td>
  </tr>
</table>

## ⚙️ Automation that runs on its own

<table>
  <tr>
    <td width="76" align="center"><picture><img src="assets/badges/tile-bug.svg" width="48" height="48" alt=""></picture></td>
    <td><b>patchscout</b> · bug hunter<br>Measures which open-source projects welcome outside fixes, finds a bug, proves it with a failing test and fixes it. Separate code then re-checks everything.<br><i>Kept safe by an offline sandbox, and a human who reads and sends every fix.</i></td>
  </tr>
  <tr>
    <td width="76" align="center"><picture><img src="assets/badges/tile-agent.svg" width="48" height="48" alt=""></picture></td>
    <td><b>Agent PC</b> · from brief to draft<br>A client brief lands in a queue. A worker wakes a dedicated computer, an AI agent researches and writes the first draft, and an email says it is ready.<br><i>Kept safe by a short list of allowed tools, and no draft leaves without approval.</i></td>
  </tr>
  <tr>
    <td width="76" align="center"><picture><img src="assets/badges/tile-update.svg" width="48" height="48" alt=""></picture></td>
    <td><b>Self-updating server</b> · operations<br>Every week the home server backs up, updates its services one by one, tests each of them and reports by email.<br><i>Kept safe by health checks, and automatic rollback with the database restored.</i></td>
  </tr>
  <tr>
    <td width="76" align="center"><picture><img src="assets/badges/tile-sync.svg" width="48" height="48" alt=""></picture></td>
    <td><b>Code sync</b> · private Git<br>One command starts, saves, parks or reopens a project. A nightly run sends code to a private Forgejo server and everything else to network storage.<br><i>Kept safe by a separate branch for unfinished work, plus daily snapshots.</i></td>
  </tr>
  <tr>
    <td width="76" align="center"><picture><img src="assets/badges/tile-api.svg" width="48" height="48" alt=""></picture></td>
    <td><b>API automations</b> · data and media<br><a href="https://github.com/andrejlisal/travel-radar">Flights and hotel awards</a> compared across several services, <a href="https://github.com/andrejlisal/video-pipeline">websites turned into promo videos</a>, and a morning message built from calendar, documents and server health.<br><i>Kept safe by caching, request budgets and fallbacks.</i></td>
  </tr>
  <tr>
    <td width="76" align="center"><picture><img src="assets/badges/tile-voice.svg" width="48" height="48" alt=""></picture></td>
    <td><b><a href="https://github.com/andrejlisal/duet">duet</a></b> · voice agent<br>Speech in, speech out, with small models on one laptop. It cancels its own echo, answers in about 300 ms and stops talking when you start.</td>
  </tr>
</table>

## ✨ Digital Matter

<picture><img src="assets/motion/digital-matter.webp" width="100%" alt="The words fly to Everest, made of glowing particles, melt into the Earth. The view dives down until the particles form the real mountains around Everest, then dissolve back into the words."></picture>

**Type a sentence, and 262,144 particles build it.** The engine works out what the words mean, finds the shape in a library of 26,170 3D objects or a real place on Earth, and moves every particle on the graphics card. Written in Rust and WGSL, no video model involved.

<i>Terrain: Mapzen elevation tiles with USGS and NOAA data. Globe: NASA Blue Marble. Coastlines: Natural Earth.</i>

## 🚀 Products

<table>
  <tr>
    <td width="33%" valign="top"><a href="https://www.fregio.ai"><img src="assets/product-fregio.webp" alt="Fregio's home page: Turn a few lines of text into a game friends can play"></a><br><br><b><a href="https://www.fregio.ai">Fregio</a></b> · live<br>Describe a website, app or SaaS. AI agents build it, connect the data and put it online.<br><br><i>Role: product idea, UI and UX</i></td>
    <td width="33%" valign="top"><a href="https://www.clausign.com"><img src="assets/product-clausign.webp" alt="Clausign's home page: Sign NDAs and get PDFs in 30 seconds"></a><br><br><b><a href="https://www.clausign.com">Clausign</a></b> · live<br>E-signatures, NDAs and deal rooms for contractors and small businesses, with an audit trail.<br><br><i>Role: product idea, UI and UX</i></td>
    <td width="33%" valign="top"><a href="https://paperwire.app"><img src="assets/product-paperwire.webp" alt="Paperwire's home page: Your feeds, set like a book and read to you"></a><br><br><b><a href="https://paperwire.app">Paperwire</a></b> · iPhone beta<br>An RSS reader that reads every article aloud, offline, and highlights each word as it is spoken.<br><br><i>Role: idea, design and build</i> · <a href="https://github.com/andrejlisal/folio">code</a></td>
  </tr>
</table>

## 📄 Research

**Byte Patches versus BPE at Matched Data: A Matched-Twin Comparison at 350M Parameters** (2026)<br>
A. Maliyawala, A. Lisal · [arXiv:2611.31790](https://arxiv.org/abs/2611.31790) · [code](https://github.com/AsadullahMaliyawala/bytelm-local64) · [weights](https://huggingface.co/Asadullah1569/bytelm-local64-350m)

- **The question:** can a language model drop the tokenizer and read raw bytes instead?
- **The test:** two 350M-parameter models trained on the same 10 billion bytes, one on bytes and one on a standard 8k vocabulary.
- **The answer:** it depends on the job. Bytes win on character-level tasks (**53.7% vs 40.0%** on CharBench); the tokenizer stays about 5% ahead on general text prediction.

## 🤝 Open-source contributions

Prepared with patchscout, then read, tested and sent by hand.

<table>
  <tr>
    <td width="76" align="center"><a href="https://github.com/storybookjs/storybook/pull/38061"><img src="assets/orgs/storybook.webp" width="48" height="48" alt="Storybook logo"></a></td>
    <td><b>Storybook</b> · the workshop for building UI components &nbsp;<img src="assets/badges/state-merged.svg" height="18" align="top" alt="Merged"><br><a href="https://github.com/storybookjs/storybook/pull/38061">Follow <code>.js</code> imports to their TypeScript sources, so Storybook finds every story a change affects</a></td>
  </tr>
  <tr>
    <td width="76" align="center"><a href="https://github.com/Netflix/sureal/pull/76"><img src="assets/orgs/netflix.webp" width="48" height="48" alt="Netflix logo"></a></td>
    <td><b>Netflix</b> · sureal, video quality scoring &nbsp;<img src="assets/badges/state-in-review.svg" height="18" align="top" alt="In review"><br><a href="https://github.com/Netflix/sureal/pull/76">Stop a dataset helper from changing the caller's own data</a></td>
  </tr>
  <tr>
    <td width="76" align="center"><a href="https://github.com/bloomberg/ts-blank-space/pull/95"><img src="assets/orgs/bloomberg.webp" width="48" height="48" alt="Bloomberg logo"></a></td>
    <td><b>Bloomberg</b> · ts-blank-space, a fast TypeScript stripper &nbsp;<img src="assets/badges/state-in-review.svg" height="18" align="top" alt="In review"><br><a href="https://github.com/bloomberg/ts-blank-space/pull/95">Report an error where a type cast before <code>**</code> would silently become invalid JavaScript</a></td>
  </tr>
  <tr>
    <td width="76" align="center"><a href="https://github.com/eclipse-theia/theia/pull/18505"><img src="assets/orgs/theia.webp" width="48" height="48" alt="Eclipse Theia logo"></a></td>
    <td><b>Eclipse Theia</b> · the platform for building AI coding tools &nbsp;<img src="assets/badges/state-in-review.svg" height="18" align="top" alt="In review"><br><a href="https://github.com/eclipse-theia/theia/pull/18505">Start AI file edits from the file's current content instead of an outdated copy</a></td>
  </tr>
  <tr>
    <td width="76" align="center"><a href="https://github.com/molstar/molstar/pull/2146"><img src="assets/orgs/molstar.webp" width="48" height="48" alt="Mol* logo"></a></td>
    <td><b>Mol*</b> · 3D viewer for molecules &nbsp;<img src="assets/badges/state-in-review.svg" height="18" align="top" alt="In review"><br><a href="https://github.com/molstar/molstar/pull/2146">Keep the data sets in a cube file apart, so each molecular orbital shows its own values</a></td>
  </tr>
</table>

## 🛠️ Side projects

Built after hours, with the code public. Each one has its own landmark on the island.

<!-- HERO:START -->
<div align="center">
<picture><img src="docs/island.svg" width="840" alt="A small floating island that lives through a whole day, from golden hour to night to morning. Each landmark is a side project: a radar station for travel-radar, a lighthouse for pocket4-luts, an open-air cinema for claude-film-skills, two people talking on a bench for duet, a tall screen filming a website for video-pipeline and a newsstand with a radio mast for folio. The GRAPHIQ Studio building stands in the middle."></picture>
<p><i>One SVG, drawn and animated in code. A day on the island lasts 36 seconds.</i></p>
</div>
<!-- HERO:END -->

<!-- WORK:START -->
<div align="center">
<p>
<a href="https://github.com/andrejlisal/duet"><img src="docs/work/duet.svg" width="400" alt="duet: A full-duplex voice agent built from small models on one laptop: its own echo canceller, replies in about 300 ms, barge-in."></a>
<a href="https://github.com/andrejlisal/folio"><img src="docs/work/folio.svg" width="400" alt="folio: Paperwire, an iPhone RSS reader. Syncs with your own FreshRSS and reads every article aloud offline, highlighting each word."></a>
</p>
<p>
<a href="https://github.com/andrejlisal/pocket4-luts"><img src="docs/work/pocket4-luts.svg" width="400" alt="pocket4-luts: Twelve free D-Log 2 LUTs for the DJI Osmo Pocket 4P, built from measurements of its own colour science."></a>
<a href="https://github.com/andrejlisal/claude-film-skills"><img src="docs/work/claude-film-skills.svg" width="400" alt="claude-film-skills: Three Agent Skills for Claude Code: idea to film, Seedance prompt craft and motion-UI video."></a>
</p>
<p>
<a href="https://github.com/andrejlisal/travel-radar"><img src="docs/work/travel-radar.svg" width="400" alt="travel-radar: A standing radar for award travel. Flights, hotel awards and packages, watched around the clock."></a>
<a href="https://github.com/andrejlisal/video-pipeline"><img src="docs/work/video-pipeline.svg" width="400" alt="video-pipeline: A website and a JSON file in, a finished promo video out. Filmed frame by frame, so every run gives the same film."></a>
</p>
</div>
<!-- WORK:END -->

## 🎬 Motion, games and film

<table>
  <tr>
    <td width="33%" valign="top"><img src="assets/motion/resonance.webp" alt="A pixel G logo pressed into liquid glass, rippling with sound"><br><br><b>RESONANCE</b><br>Sound becomes a liquid-glass logo animation, driven by a wave simulation in WebGL.</td>
    <td width="33%" valign="top"><img src="assets/motion/lockjaw.webp" alt="Gameplay from LOCKJAW: a wrestler in an orange prison uniform spins an opponent over his head"><br><br><b>LOCKJAW</b><br>A 3D prison brawler for the browser, with characters modelled in code and online co-op.</td>
    <td width="33%" valign="top"><img src="assets/motion/the-inside.webp" alt="The Inside: a man stands among flowers while a curved world opens above him"><br><br><b>The Inside</b><br>A 15-second short film about a curved world, made with AI video.</td>
  </tr>
</table>

More films, ads and client sites: **[graphiq.art/showcase](https://www.graphiq.art/showcase)**

## 🧰 Stack

<!-- STACK:START -->
**Agents and automation**<br>
<p>
  <img src="assets/badges/claude-code.svg" alt="Claude Code">
  <img src="assets/badges/mcp.svg" alt="MCP">
  <img src="assets/badges/docker.svg" alt="Docker">
  <img src="assets/badges/playwright.svg" alt="Playwright">
</p>

**Models and inference**<br>
<p>
  <img src="assets/badges/python.svg" alt="Python">
  <img src="assets/badges/pytorch.svg" alt="PyTorch">
  <img src="assets/badges/onnx-runtime.svg" alt="ONNX Runtime">
  <img src="assets/badges/rust.svg" alt="Rust">
  <img src="assets/badges/cuda.svg" alt="CUDA">
  <img src="assets/badges/hugging-face.svg" alt="Hugging Face">
  <img src="assets/badges/ollama.svg" alt="Ollama">
</p>

**Product and web**<br>
<p>
  <img src="assets/badges/typescript.svg" alt="TypeScript">
  <img src="assets/badges/next-js.svg" alt="Next.js">
  <img src="assets/badges/react.svg" alt="React">
  <img src="assets/badges/node-js.svg" alt="Node.js">
  <img src="assets/badges/supabase.svg" alt="Supabase">
  <img src="assets/badges/stripe.svg" alt="Stripe">
  <img src="assets/badges/wordpress.svg" alt="WordPress">
  <img src="assets/badges/vercel.svg" alt="Vercel">
  <img src="assets/badges/swift.svg" alt="Swift">
</p>

**Design, motion and film**<br>
<p>
  <img src="assets/badges/rive.svg" alt="Rive">
  <img src="assets/badges/three-js.svg" alt="three.js">
  <img src="assets/badges/webgl.svg" alt="WebGL">
  <img src="assets/badges/gsap.svg" alt="GSAP">
  <img src="assets/badges/ffmpeg.svg" alt="FFmpeg">
  <img src="assets/badges/elevenlabs.svg" alt="ElevenLabs">
</p>
<!-- STACK:END -->

---

<p align="center">Have work that should run on its own, or a voice agent that needs to be faster?<br>
Reach out on <a href="https://www.linkedin.com/in/ndrj">LinkedIn</a> or through <a href="https://www.graphiq.art">graphiq.art</a>.</p>
