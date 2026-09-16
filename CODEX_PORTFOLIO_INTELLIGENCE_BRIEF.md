# CODEX BUILD BRIEF --- DMB // INTELLIGENCE ARCHIVE

## 0. Mission

Build a production-quality personal developer portfolio with the visual
identity of a **modern intelligence archive / covert operations
interface**.

The portfolio belongs to **Dean Mark Belano**, a full-stack developer.

The experience should feel like:

-   intelligence dossier / classified archive
-   sophisticated spy-film interface
-   premium editorial website
-   modern developer tooling
-   subtle 3D/WebGL depth
-   highly interactive, responsive UI

It must **NOT** feel like:

-   Matrix / generic hacker terminal
-   neon cyberpunk
-   a game HUD covering every inch of the screen
-   a template portfolio with random 3D objects
-   an over-animated site that sacrifices readability
-   a literal government website

The main design principle is:

> **The interface is the spectacle. 3D supports it; 3D does not replace
> it.**

------------------------------------------------------------------------

# 1. Recommended Stack

Use the existing project stack if one already exists. Do not
unnecessarily replace working dependencies.

For a new implementation, prefer:

-   Vue 3
-   Vite
-   TypeScript if the project already uses it; otherwise JavaScript is
    acceptable
-   Tailwind CSS
-   Three.js or TresJS for WebGL/3D
-   GSAP + ScrollTrigger for orchestrated motion
-   Lenis only if smooth scrolling materially improves the experience
-   Lucide icons where small utility icons are needed

Do not introduce a heavy component framework just for this portfolio.

Keep ordinary content in semantic HTML. Three.js should be used for
atmospheric/depth effects, not for rendering text or essential
navigation.

------------------------------------------------------------------------

# 2. Visual Identity

Working title:

**DMB // ARCHIVE**

Secondary system name:

**PERSONNEL INTELLIGENCE SYSTEM**

Suggested labels:

-   SUBJECT: DMB-001
-   DESIGNATION: FULL-STACK DEVELOPER
-   STATUS: ACTIVE
-   SYSTEM: ONLINE
-   ARCHIVE VERSION: 2026
-   CLEARANCE: AUTHORIZED

Do not claim that fake security/intelligence UI represents real
authentication, facial recognition, encryption, government clearance, or
surveillance. These are purely visual motifs.

## Palette

Primary:

``` css
--black: #050706;
--surface: #0b0d0c;
--surface-raised: #111412;
--border: #242925;
--text: #eceeea;
--muted: #777e79;
--faint: #454a46;
--emerald: #1c9a68;
--emerald-bright: #36c98b;
```

The emerald accent is intentional because it complements the emerald
detail in Dean's formal portrait.

Use emerald sparingly for:

-   active indicators
-   targeting marks
-   selected navigation
-   progress
-   interactive hover states
-   small data points
-   focus states

Do NOT cover the website in green.

Approximately 90% of the visual field should remain black, graphite,
gray, and off-white.

Optional warning/red color may be used extremely sparingly for
destructive/error/classified indicators.

------------------------------------------------------------------------

# 3. Typography

Use a strong modern grotesk/sans-serif for major typography and a
monospace font for metadata.

Suggested hierarchy:

-   Display: very large uppercase sans-serif
-   Body: clean sans-serif
-   Metadata: monospace, uppercase, increased letter spacing

Example:

``` text
DEAN MARK
BELANO

FULL-STACK DEVELOPER

DMB-001 / PERSONNEL RECORD
STATUS // ACTIVE
```

Do not make every piece of text monospace.

------------------------------------------------------------------------

# 4. Portrait Asset

The portfolio will use Dean's supplied formal portrait.

Expected asset location can be normalized to something such as:

``` text
/src/assets/dean-portrait.png
```

If the asset already exists elsewhere, reuse it.

The portrait should be a major part of the hero.

Do not show it as a generic rounded profile-picture card.

Instead:

-   allow the dark portrait background to visually merge into the page
-   use masks/gradients where necessary
-   layer targeting brackets and metadata around it
-   create subtle parallax between portrait, background, and UI overlays
-   preserve the subject's natural appearance
-   do not distort facial proportions

On desktop, the portrait can occupy approximately 40--50% of the hero
composition.

On mobile, reposition/crop gracefully without hiding essential content.

------------------------------------------------------------------------

# 5. Information Architecture

Use this terminology consistently:

``` text
00 // IDENTIFICATION
01 // PERSONNEL FILE
02 // OPERATIONS
03 // CAPABILITIES
04 // FIELD RECORD
05 // COMMUNICATION
```

Meaning:

-   Identification = hero
-   Personnel File = about
-   Operations = projects
-   Capabilities = technologies/skills
-   Field Record = experience/history
-   Communication = contact

Navigation must remain understandable even with the themed terminology.
Small plain-language secondary labels are allowed.

------------------------------------------------------------------------

# 6. Opening Sequence

Create a short optional intro sequence.

Maximum duration: approximately 1--1.5 seconds after activation.

Initial visual:

``` text
PERSONNEL RECORD
DMB-001

IDENTITY
████████████████

DESIGNATION
████████████

CLEARANCE REQUIRED

[ HOLD TO DECLASSIFY ]
```

## Hold-to-declassify interaction

On desktop:

-   pointer down begins progress
-   releasing early cancels or smoothly reverses
-   holding to 100% grants access

On touch:

-   touch/press-and-hold must work

Provide keyboard accessibility:

-   focusing the control and holding Space/Enter should work, OR
-   provide a normal accessible "Enter Archive" alternative

During progress:

-   circular progress follows or surrounds the activation point
-   text changes to `DECLASSIFYING`
-   restrained scanner/noise effect
-   no loud audio
-   do not require audio

At completion:

``` text
ACCESS GRANTED
```

Then:

-   censor bars retract
-   portrait reveals
-   name assembles/reveals
-   interface becomes active

Store completion only for the current session if desired. Do not force
the intro on every route/navigation action.

Respect `prefers-reduced-motion`; in that mode, use a quick fade/reveal.

------------------------------------------------------------------------

# 7. Hero --- 00 // IDENTIFICATION

Desktop composition should be asymmetric.

Suggested structure:

``` text
DMB.                                            SYS // ONLINE

00 / IDENTIFICATION

DEAN MARK                         [PORTRAIT]
BELANO                            + tracking UI

FULL-STACK
DEVELOPER

Building reliable digital
systems from interface
to infrastructure.

[ VIEW OPERATIONS ]

DMB-001
STATUS    ACTIVE
LOCATION  PHILIPPINES
```

Use the supplied portrait on the right and large typography on the left.

Add small metadata around the viewport, but maintain whitespace.

Possible micro-elements:

-   current local cursor X/Y
-   section number
-   system status
-   archive/build number
-   tiny tick marks
-   coordinate-like decorative values
-   horizontal measurement rules
-   small crosshair markers

These elements should animate subtly and should never interfere with
reading.

------------------------------------------------------------------------

# 8. 3D / WebGL Direction

3D is required, but it must remain sophisticated.

## 8.1 Background intelligence field

Create a Three.js scene behind the HTML interface.

Possible elements:

-   sparse particles/data points
-   faint lines connecting nearby nodes
-   extremely subtle depth fog
-   slow camera drift
-   pointer-responsive perspective
-   a few abstract planes/grid fragments
-   depth layers that move at different speeds

Do NOT use:

-   giant spinning sphere for no reason
-   floating technology logos
-   random torus knots
-   generic glowing blobs
-   excessive bloom
-   bright neon galaxy
-   a full 3D room

The scene should feel like an abstract **intelligence/data space**.

## 8.2 Pointer parallax

Map normalized pointer coordinates to very small camera movement.

Example conceptual range:

``` text
camera x: -0.15 → 0.15
camera y: -0.10 → 0.10
```

Interpolate smoothly rather than snapping.

On mobile, use slow autonomous motion instead of relying on pointer
input.

## 8.3 Portrait depth

Create pseudo-3D depth around the hero:

Layer 1 --- WebGL data field\
Layer 2 --- large background typography/grid\
Layer 3 --- portrait\
Layer 4 --- targeting/interface overlays\
Layer 5 --- cursor/interaction feedback

Each layer responds at a slightly different rate.

Do not overdo the movement.

## 8.4 Optional 3D project artifact

When hovering/selecting an operation, allow a restrained 3D panel or
plane to rotate into view containing its screenshot/visual.

Use perspective tilt of only a few degrees.

Click/tap must work; hover cannot be the only way to reveal project
information.

------------------------------------------------------------------------

# 9. Custom Cursor / Targeting System

Desktop fine-pointer devices may use a custom cursor.

Base:

``` text
       |
    ---○---
       |
```

Keep it small and precise.

Behavior:

Default: - minimal reticle

Interactive target: - expands slightly - label may appear

Example:

``` text
TARGET // DE-001
```

On buttons:

``` text
OPEN
```

Do not completely hide the native cursor until the custom cursor has
initialized successfully.

Disable custom cursor on touch/coarse-pointer devices.

Respect reduced motion.

------------------------------------------------------------------------

# 10. OPERATIONS --- Projects

Projects are presented as intelligence/operation files.

Do NOT use a generic three-column portfolio card grid.

Preferred desktop presentation:

``` text
02 / OPERATIONS

SELECT OPERATION

01   DEBTEASE
     FINANCIAL PLATFORM                       [OPEN FILE]

02   GASA
     ALLOWANCE / POINTS PLATFORM              [OPEN FILE]

03   PROJECT NAME
     CATEGORY                                 [OPEN FILE]
```

As a project becomes active:

-   oversized project title may appear in the background
-   screenshot/media reveals
-   metadata updates
-   thin connecting lines animate
-   optional 3D plane subtly rotates toward pointer
-   selection remains accessible via keyboard and tap

Example detail:

``` text
CASE FILE // DE-001

DEBTEASE

SYSTEM TYPE       FINANCIAL PLATFORM
ROLE              FULL-STACK DEVELOPMENT
FRONTEND          VUE
BACKEND           LARAVEL
DATABASE          POSTGRESQL

MISSION
[real project description]

MODULES
[real project modules]

[ INSPECT OPERATION ]
```

Never invent project achievements, metrics, employers, or production
claims. Use placeholders/TODOs where real content is unavailable.

------------------------------------------------------------------------

# 11. PERSONNEL FILE --- About

Style this as a dossier rather than a normal About card.

Suggested composition:

``` text
01 / PERSONNEL FILE

SUBJECT
DEAN MARK BELANO

DESIGNATION
FULL-STACK DEVELOPER

PROFILE
[about copy]

CURRENT FOCUS
[focus copy]

IDENTIFIER
DMB-001
```

Use the intelligence styling lightly.

Avoid fake personal information.

------------------------------------------------------------------------

# 12. CAPABILITIES --- Tech Stack

Do not use fake percentages such as:

``` text
Laravel 95%
Vue 90%
```

Instead group actual technologies.

Example:

``` text
03 / CAPABILITIES

FRONTEND
Vue.js
JavaScript
TypeScript
Tailwind CSS
Vite

BACKEND
Laravel
PHP
Python
Flask

DATA
PostgreSQL
Supabase

SYSTEMS
Git
GitHub
Linux
REST APIs
```

Only include technologies that are confirmed by existing project
data/content. If uncertain, preserve existing site content rather than
guessing.

Possible interaction:

Hover/tap a capability to show projects where it was used.

------------------------------------------------------------------------

# 13. FIELD RECORD --- Experience

Use a vertical timeline inspired by intelligence records.

Example:

``` text
04 / FIELD RECORD

2026 ───────────────────────────────
      ROLE / EXPERIENCE
      Description

2025 ───────────────────────────────
      ROLE / EXPERIENCE
      Description
```

Do not fabricate experience entries.

If no real content exists yet, implement the component structure with
clearly marked placeholder data in a central data file.

------------------------------------------------------------------------

# 14. COMMUNICATION --- Contact

Make the final section feel like establishing a secure channel.

Example:

``` text
05 / COMMUNICATION

ESTABLISH
CONTACT

Have a project, opportunity,
or system worth building?

[ SEND MESSAGE ]

CHANNELS
EMAIL
GITHUB
LINKEDIN
```

Use actual links from the existing portfolio/project if present. Do not
invent URLs or email addresses.

A contact form should use ordinary clear labels despite the theme.

------------------------------------------------------------------------

# 15. Command Interface

Add an optional command palette.

Keyboard:

``` text
Ctrl/Cmd + K
```

and optionally `/` when focus is not inside an editable field.

Example:

``` text
COMMAND INTERFACE

> _

OPEN OPERATIONS
OPEN PERSONNEL FILE
VIEW CAPABILITIES
VIEW FIELD RECORD
ESTABLISH COMMUNICATION
```

Commands should navigate the site.

Do not make the user memorize commands.

------------------------------------------------------------------------

# 16. Scroll Behavior

Scrolling should feel cinematic but remain controllable.

Possible transitions:

-   section index increments
-   thin progress indicator updates
-   background camera position shifts subtly
-   large text masks/reveals
-   dossier lines draw
-   project media enters with depth
-   metadata changes

Avoid scroll-jacking.

Native scroll behavior must remain understandable.

Do not pin every section.

------------------------------------------------------------------------

# 17. Micro-interactions

Use many small details rather than many giant animations.

Potential effects:

-   text scramble on short labels
-   animated underline/measurement line
-   scanner sweep over portrait
-   target brackets
-   data node pulses
-   magnetic CTA movement (very subtle)
-   hover image reveal
-   section progress
-   project ID counters
-   cursor coordinates
-   animated status dots
-   thin line drawing
-   number tick animation
-   parallax
-   3D perspective card movement

Rules:

-   animations should generally be 150--700ms
-   major transitions may be longer
-   keep movement restrained
-   never delay content unnecessarily
-   avoid perpetual distracting animation near body text

------------------------------------------------------------------------

# 18. Responsive Behavior

The experience must work well on:

-   320px mobile
-   common phones
-   tablets
-   laptops
-   large desktop monitors

Mobile is NOT a miniature desktop HUD.

For mobile:

-   simplify metadata
-   remove custom cursor
-   reduce WebGL particle count
-   reduce parallax
-   stack hero content
-   retain portrait prominence
-   use tap-selected project states
-   keep navigation obvious
-   maintain 44px minimum interactive targets

Do not hide essential content just because the decorative system does
not fit.

------------------------------------------------------------------------

# 19. Accessibility

Required:

-   semantic HTML
-   correct heading hierarchy
-   keyboard-accessible navigation
-   visible focus states
-   alt text for meaningful images
-   sufficient contrast
-   buttons must be actual buttons
-   links must be actual links
-   `prefers-reduced-motion` support
-   no information available only on hover
-   no flashing effects
-   decorative canvas marked appropriately
-   portfolio remains navigable if WebGL fails

If Three.js/WebGL fails, the HTML portfolio must still be fully usable.

------------------------------------------------------------------------

# 20. Performance

This portfolio should feel premium because it is smooth, not because it
is heavy.

Targets:

-   lazy-load heavy project media
-   dynamically import Three.js scene if appropriate
-   compressed portrait/project imagery
-   responsive images
-   avoid huge uncompressed textures
-   cap device pixel ratio for WebGL
-   reduce particle counts on mobile
-   pause/reduce rendering when document is hidden
-   avoid unnecessary continuous Reactivity/Vue watchers
-   dispose Three.js geometry/materials/listeners properly

Aim for strong Core Web Vitals.

Do not let the WebGL canvas block the first meaningful content render.

------------------------------------------------------------------------

# 21. Architecture

Prefer reusable components.

Possible structure:

``` text
src/
├── assets/
│   ├── dean-portrait.*
│   └── projects/
├── components/
│   ├── archive/
│   │   ├── ArchiveHeader.vue
│   │   ├── SystemStatus.vue
│   │   ├── TargetCursor.vue
│   │   ├── SectionIndex.vue
│   │   ├── CommandPalette.vue
│   │   └── DeclassifyIntro.vue
│   ├── three/
│   │   ├── IntelligenceScene.vue
│   │   └── ProjectArtifact.vue
│   └── sections/
│       ├── IdentificationSection.vue
│       ├── PersonnelSection.vue
│       ├── OperationsSection.vue
│       ├── CapabilitiesSection.vue
│       ├── FieldRecordSection.vue
│       └── CommunicationSection.vue
├── composables/
│   ├── usePointer.ts
│   ├── useReducedMotion.ts
│   └── useSectionObserver.ts
├── data/
│   ├── projects.ts
│   ├── capabilities.ts
│   └── experience.ts
├── views/
│   └── HomeView.vue
└── App.vue
```

Adapt naming to the existing repository rather than forcing this exact
structure.

Keep portfolio data separate from presentation wherever practical.

------------------------------------------------------------------------

# 22. Implementation Phases

Codex should implement incrementally.

## Phase 1 --- Audit

Before changing code:

1.  inspect the repository
2.  identify framework/version
3.  inspect package.json
4.  identify existing styling system
5.  find existing portfolio data
6.  locate image assets
7.  understand routing
8.  run existing tests/build if possible

Do not destroy existing working functionality.

## Phase 2 --- Foundation

Implement:

-   palette/tokens
-   typography
-   page structure
-   semantic sections
-   responsive navigation
-   portrait integration
-   project data model

No WebGL yet.

The portfolio must already work at this stage.

## Phase 3 --- Interaction

Implement:

-   section observer
-   micro-interactions
-   project selection
-   command palette
-   targeting cursor
-   intro/declassification sequence
-   GSAP transitions

## Phase 4 --- 3D

Implement:

-   Three.js intelligence background
-   pointer parallax
-   depth layers
-   project 3D artifact/panel
-   mobile/reduced-motion fallback

## Phase 5 --- Polish

Implement:

-   loading optimization
-   animation tuning
-   responsive edge cases
-   accessibility audit
-   keyboard testing
-   WebGL fallback
-   cleanup

## Phase 6 --- Validation

Run:

``` bash
npm run build
```

and any existing:

``` bash
npm run lint
npm run test
```

Fix errors rather than suppressing them.

Test at desktop and mobile widths.

------------------------------------------------------------------------

# 23. Codex Working Rules

While implementing:

1.  **Inspect before editing.**
2.  Preserve the project's existing framework and conventions.
3.  Do not rewrite unrelated files.
4.  Do not invent personal/project information.
5.  Do not insert fake social links.
6.  Do not use placeholder lorem ipsum in the final visible UI.
7.  If real copy is missing, create clearly identifiable TODO content in
    the data layer.
8.  Keep effects modular.
9.  Keep essential content outside WebGL.
10. Ensure every interaction has a mobile/touch equivalent.
11. Avoid massive single-file components.
12. Remove unused dependencies and dead code introduced during
    implementation.
13. Do not silence TypeScript/lint errors with broad `any`, ignores, or
    disabled rules unless genuinely necessary.
14. Preserve performance.
15. Run the build after meaningful implementation milestones.

------------------------------------------------------------------------

# 24. Definition of Done

The implementation is complete when:

-   the portfolio immediately communicates Dean's name and full-stack
    developer role
-   the supplied portrait is integrated prominently
-   the site has a recognizable intelligence/archive visual identity
-   the emerald accent complements the portrait
-   project browsing is clear and impressive
-   the UI contains rich micro-interactions
-   Three.js adds visible depth without dominating the site
-   the site works with mouse, keyboard, and touch
-   mobile does not feel broken or overcrowded
-   reduced-motion mode works
-   WebGL failure does not break navigation/content
-   no fake personal/project information was added
-   no obvious template-style generic cards remain
-   build/lint/tests pass where configured
-   console is free of avoidable errors/warnings
-   animations remain smooth on reasonable hardware

------------------------------------------------------------------------

# 25. Final Creative Direction

When making design decisions, use this priority order:

``` text
1. READABILITY
2. PERSONAL IDENTITY
3. INTERACTION
4. ATMOSPHERE
5. 3D
```

Never reverse that list.

The final feeling should be:

> A developer's professional record discovered inside a sophisticated
> intelligence archive.

Not:

> A hacker-themed portfolio with random Three.js effects.

Signature identity:

``` text
DMB // ARCHIVE
PERSONNEL INTELLIGENCE SYSTEM

SUBJECT
DEAN MARK BELANO

DESIGNATION
FULL-STACK DEVELOPER

STATUS
● ACTIVE
```

Use this brief as the design and implementation source of truth.


Continue improving the existing DMB // ARCHIVE portfolio.

Do NOT redesign the portfolio from scratch. Inspect the current implementation first and preserve the existing intelligence/archive concept, declassification intro, content, responsive behavior, and working functionality.

The current problem is that the intro feels interactive, but the rest of the portfolio becomes too static/bland afterward.

I want the entire site to feel like an interactive intelligence system.

Implement the following additions.

============================================================
1. CORE INTERACTION LANGUAGE
============================================================

Use these concepts consistently throughout the portfolio:

DECLASSIFY = open/reveal
SCAN       = inspect/reveal information
TARGET     = hover/select
SWIPE      = navigate between operations/projects
CONNECT    = show relationships
RECONSTRUCT = holographic materialization

Do not add random animations just because they look futuristic.

Every major animation should correspond to one of these actions.

The overall experience should feel like:

"An intelligence system containing a classified digital record of a software developer."

NOT:

"Generic hacker/cyberpunk portfolio."

Keep the visual identity:

- black / graphite
- off-white typography
- emerald system accent
- subtle glass/transparency
- sophisticated intelligence UI
- restrained futuristic effects

Avoid excessive neon blue.

============================================================
2. HERO PORTRAIT — DIGITAL SCAN / HOLOGRAPHIC TREATMENT
============================================================

The current portrait does not fully blend with the intelligence theme.

Do NOT simply apply a green/blue CSS filter over the entire portrait.

Keep the face and skin natural.

Apply cinematic treatment around it:

- deeper blacks
- slightly cooler shadows
- stronger but tasteful contrast
- subtle emerald highlights
- dark gradient blending into the website background
- mild vignette if appropriate

The black suit should visually merge into the dark interface.

Add a DIGITAL SCANNING SYSTEM over the portrait.

Concept:

PHOTO                         DIGITAL ANALYSIS

████████████████│░░░░░░░░░░░░░
                ↑
              SCANNER

A thin vertical scanning plane/line should travel across the portrait.

Around the scanner area, temporarily reveal effects such as:

- wireframe
- point cloud
- horizontal scanlines
- emerald edge detection
- tiny digital particles
- subtle RGB/chromatic displacement
- data reconstruction noise

IMPORTANT:

The portrait should remain approximately 70–80% photographic.

Do NOT permanently convert the whole person into a hologram.

The holographic treatment should appear mainly around the scanning boundary and edges.

The effect should feel like the intelligence system is digitally reconstructing the subject.

============================================================
3. INTERACTIVE PORTRAIT SCANNER
============================================================

Desktop:

Allow pointer movement over the portrait to influence the scanner position.

The scanner should smoothly follow the pointer X position within the portrait.

Do not snap directly to the cursor.

Use interpolation/easing.

When the pointer leaves, the scanner may slowly return to an idle automated scan.

Touch/mobile:

Use a slow automatic scanning animation instead.

Reduced-motion:

Use a mostly static visual treatment with no continuous sweeping animation.

Add subtle targeting brackets:

┌─                         ─┐

        [ PORTRAIT ]

└─                         ─┘

Add small decorative metadata around the portrait:

SUBJECT // DMB-001
DESIGNATION // FULL-STACK DEVELOPER
STATUS // ACTIVE
SCAN // 087%
DEPTH // 04

These are interface motifs only.

Do not imply actual biometric recognition or real surveillance.

============================================================
4. PORTRAIT DEPTH / PSEUDO-3D
============================================================

Create subtle depth around the portrait.

Layer structure:

LAYER 1
Three.js intelligence/data background

LAYER 2
large typography / grid / background metadata

LAYER 3
portrait

LAYER 4
scanner / targeting brackets / subject metadata

LAYER 5
cursor feedback

Move these layers at slightly different rates based on pointer movement.

Movement must be SMALL.

The user should perceive depth without the portrait floating around unnaturally.

============================================================
5. PROJECTS MUST BECOME HOLOGRAPHIC OPERATIONS
============================================================

The OPERATIONS / Projects section should become one of the main interactive experiences.

Do NOT use a normal card grid.

Create a holographic project carousel / operation archive.

Concept:

             ╱────────────────────────────╲
            │ OPERATION // DE-001          │
            │                              │
            │         DEBTEASE             │
            │                              │
            │ FINANCIAL PLATFORM           │
             ╲────────────────────────────╱

       ← PREVIOUS                  NEXT →

               SWIPE / DRAG

The active project should appear as a floating intelligence dossier/holographic panel.

The user must be able to:

- drag left/right with mouse
- swipe left/right on touch
- use left/right arrow buttons
- use keyboard arrow keys when the section is focused

Do NOT make hover the only interaction.

============================================================
6. HOLOGRAPHIC PROJECT MATERIAL
============================================================

The project panel should visually feel reconstructed from digital information.

Use restrained effects:

- translucent dark glass
- thin emerald edge lighting
- faint scanlines
- subtle noise
- floating data particles
- tiny grid fragments
- slight transparency
- slight perspective
- subtle bloom only if performance allows

The project screenshot/content MUST remain readable.

Do not make the entire card bright neon.

Think:

BLACK GLASS + EMERALD HOLOGRAPHIC EDGE

rather than:

BRIGHT BLUE SCI-FI HOLOGRAM.

============================================================
7. 3D PROJECT SWIPE
============================================================

The swipe transition is extremely important.

When dragging the active project LEFT:

1. panel follows the drag
2. panel rotates slightly around Y
3. perspective increases
4. panel opacity decreases slightly
5. holographic edges destabilize
6. small particles detach from the outgoing edge

When the swipe passes the threshold:

CURRENT PROJECT
      ↓
DECONSTRUCT
      ↓
particles / scanlines
      ↓
NEXT PROJECT ENTERS
      ↓
RECONSTRUCT
      ↓
NEXT PROJECT

The incoming project should appear from the opposite side.

It should begin:

- slightly rotated
- slightly deeper in Z-space
- partially transparent

Then reconstruct into the active position.

Do NOT use excessive rotation.

Something approximately within:

rotateY(-8deg → 8deg)

is enough.

Do not make it look like a spinning card carousel.

============================================================
8. PROJECT DEPTH STACK
============================================================

Show subtle evidence that other project files exist behind the active project.

Example:

                    ╱ DE-003 ╱
               ╱ DE-002 ╱
          ╱──────────────────────╲
         │                        │
         │       DE-001           │
         │       DEBTEASE         │
         │                        │
          ╲──────────────────────╱

The background files should:

- sit farther in Z-space
- be darker
- have reduced opacity
- contain minimal information
- move slightly during drag

This creates genuine 3D depth.

Do not clutter the screen with full duplicate cards.

============================================================
9. PROJECT SELECTION / DOSSIER
============================================================

Selecting the active project should open an expanded dossier.

Example:

CASE FILE // DE-001

DEBTEASE

SYSTEM TYPE       FINANCIAL PLATFORM
ROLE              FULL-STACK DEVELOPMENT
FRONTEND          VUE
BACKEND           LARAVEL
DATABASE          POSTGRESQL

MISSION
[existing real description]

MODULES
[existing real modules]

ARCHITECTURE
[existing real information]

[ CLOSE FILE ]

Animate this as if the holographic panel expands/reconstructs into a detailed intelligence file.

Do not navigate abruptly if an in-page expansion works well.

Keep browser accessibility and scrolling intact.

Do NOT invent project information.

============================================================
10. PROJECT PREVIEW SCANNER
============================================================

Add a scanner interaction to project screenshots.

When the pointer moves across the preview:

normal screenshot
      │
      │ scanner
      ▼
technical overlay

The scanned region can reveal subtle:

- grid
- wireframe-style overlay
- metadata
- UI labels
- architecture markers
- emerald edge treatment

Keep the screenshot readable.

This should feel like the system is INSPECTING the application.

============================================================
11. CONNECT HERO → PROJECTS
============================================================

The hero and Projects section should not feel like unrelated experiences.

Create a visual transition.

The scanner used on the portrait should become part of the transition into OPERATIONS.

Concept:

PORTRAIT
    ↓
SUBJECT SCAN COMPLETE

scanner line travels downward

    ↓

ARCHIVE QUERY
    ↓
OPERATIONS FOUND

    ↓

first project hologram reconstructs

The exact implementation can be adapted to the existing layout.

The goal is for the SAME visual language to continue through the site.

============================================================
12. THREE.JS INTELLIGENCE DATA FIELD
============================================================

Improve the existing Three.js/WebGL background.

Do not leave it as generic particles.

Create a sparse intelligence/data network:

       ●
      ╱ ╲
     ●───●
      ╲
       ●────●

Use:

- sparse points
- occasional connecting lines
- subtle depth
- slow camera movement
- pointer parallax
- depth fog if appropriate

Colors should mostly be:

dark gray
off-white
muted emerald

Do not create a bright starfield.

============================================================
13. ENVIRONMENT CHANGES BY SECTION
============================================================

The WebGL scene should respond to the current section.

IDENTIFICATION:

Particles loosely focus around the portrait.

PERSONNEL:

Particles become calmer and more structured.

OPERATIONS:

Particles organize into project/data clusters.

CAPABILITIES:

Nodes form relationship networks.

FIELD RECORD:

Nodes become more linear/timeline-oriented.

COMMUNICATION:

Network converges toward a final communication node.

Do not completely rebuild/destroy the Three.js scene on every section.

Prefer transitioning positions/states smoothly.

============================================================
14. CAPABILITIES RELATIONSHIP NETWORK
============================================================

Do not show technologies as a boring logo grid.

Create an interactive relationship system.

Example:

VUE ●────────────────────● DEBTEASE
     ╲
      ╲──────────────────● GASA


LARAVEL ●────────────────● DEBTEASE
         ╲
          ╲──────────────● GASA


POSTGRES ●───────────────● DEBTEASE

Hover/tap a technology:

- unrelated nodes fade
- related projects remain emphasized
- connecting lines illuminate
- metadata appears

Hover/tap a project:

- technologies used by that project become highlighted

Keep labels readable.

Do not use fake proficiency percentages.

============================================================
15. CURSOR STATES
============================================================

Improve the custom cursor so it communicates interaction.

NORMAL

        +

PROJECT

     [ DE-01 ]

IMAGE

     [ INSPECT ]

DRAG

     ← DRAG →

BUTTON

      ( OPEN )

The cursor should smoothly morph between states.

Disable custom cursor on touch devices.

Never prevent ordinary clicking.

============================================================
16. MICRO-INTERACTIONS THROUGHOUT THE SITE
============================================================

The intro must NOT be the only interesting interaction.

Add restrained micro-interactions throughout:

- target brackets appearing around selected objects
- short text scramble on metadata
- line drawing
- scanning
- project reconstruction
- node connection
- subtle magnetic buttons
- coordinate updates
- number ticks
- status indicators
- hover/tap metadata
- depth/parallax
- data pulses
- image inspection
- subtle perspective

Do NOT add all effects to every element.

Each component should use only the effects that make sense.

============================================================
17. OPTIONAL DRAGGABLE INTELLIGENCE WINDOWS
============================================================

If it fits the existing architecture and does not harm usability, allow secondary information to open as small draggable dossier windows on desktop.

Example:

┌─ CAPABILITY FILE ───────────────── × ┐
│                                      │
│ LARAVEL                              │
│                                      │
│ USED IN                              │
│ ● DEBTEASE                           │
│ ● GASA                               │
│                                      │
│ DMB/CAP/004                          │
└──────────────────────────────────────┘

These are OPTIONAL exploratory elements.

Do not put essential content exclusively inside draggable windows.

On mobile, open the same information as a normal sheet/panel.

============================================================
18. PERFORMANCE REQUIREMENTS
============================================================

These effects must remain performant.

Important:

- cap WebGL devicePixelRatio
- reduce particle counts on mobile
- do not create thousands of DOM nodes
- use requestAnimationFrame carefully
- avoid multiple independent animation loops
- reuse Three.js objects where possible
- dispose unused geometries/materials
- pause expensive animation when document is hidden
- lazy-load project imagery
- dynamically import heavy 3D code if appropriate
- avoid huge textures
- avoid unnecessary bloom/postprocessing

Target smooth interaction on ordinary laptops and phones.

============================================================
19. ACCESSIBILITY / FALLBACKS
============================================================

All new interactions must have accessible alternatives.

Project swipe:

mouse drag
touch swipe
keyboard arrows
visible previous/next buttons

Portrait scanner:

decorative only; no information depends on it

Three.js:

decorative/secondary; content remains usable if WebGL fails

Custom cursor:

desktop enhancement only

Reduced motion:

remove/reduce continuous scanning, parallax, particles and elaborate reconstruction.

The portfolio must still look intentional in reduced-motion mode.

============================================================
20. IMPORTANT DESIGN RULE
============================================================

DO NOT solve the current blandness by simply adding more things moving everywhere.

Instead:

The site should feel like ONE intelligence system.

Use a consistent interaction vocabulary:

SCAN
TARGET
SWIPE
CONNECT
DECLASSIFY
RECONSTRUCT

The same effects should reappear in different contexts.

For example:

Portrait → SCAN
Project screenshot → SCAN

Project card → TARGET
Technology node → TARGET

Projects → SWIPE

Technology ↔ Project → CONNECT

Intro → DECLASSIFY
Project dossier → DECLASSIFY

Project transition → RECONSTRUCT
Section transition → RECONSTRUCT

This consistency is more important than the number of effects.

============================================================
21. IMPLEMENTATION ORDER
============================================================

Do not attempt everything at once.

First inspect the current implementation.

Then implement in this order:

PHASE A
Portrait cinematic integration + scanner

PHASE B
Holographic project carousel + swipe/drag

PHASE C
Project reconstruction/deconstruction animation

PHASE D
Three.js intelligence network improvements

PHASE E
Capabilities relationship network

PHASE F
Cross-section transitions and scanner continuity

PHASE G
Cursor states + micro-interaction polish

PHASE H
Mobile + reduced-motion + accessibility + performance

After each major phase:

- verify existing functionality
- test desktop
- test mobile
- check console
- run build
- fix regressions before continuing

============================================================
22. FINAL EXPERIENCE
============================================================

The intended experience is:

USER ENTERS

        ↓

HOLD TO DECLASSIFY

        ↓

PORTRAIT RECONSTRUCTS

        ↓

SUBJECT SCANNER BECOMES INTERACTIVE

        ↓

SCROLL

        ↓

SCANNER LEAVES PORTRAIT

        ↓

OPERATIONS DATABASE INITIALIZES

        ↓

PROJECT HOLOGRAM MATERIALIZES

        ↓

USER SWIPES / DRAGS PROJECT FILES

        ↓

PROJECT DECONSTRUCTS INTO DATA

        ↓

NEXT PROJECT RECONSTRUCTS

        ↓

USER OPENS DOSSIER

        ↓

CAPABILITIES CONNECT PROJECTS + TECHNOLOGIES

        ↓

FIELD RECORD RECONSTRUCTS TIMELINE

        ↓

COMMUNICATION NETWORK CONVERGES

The website should feel alive AFTER the intro.

The desired reaction is:

"This feels like I am actually navigating an intelligence archive."

Not:

"That was a cool intro, and now it is a normal portfolio."

Preserve professionalism and readability throughout.

Start by inspecting the existing implementation and tell me briefly what components/files you plan to modify. Then begin Phase A.


