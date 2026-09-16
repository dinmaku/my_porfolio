<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import IntelligenceScene from './components/IntelligenceScene.vue'
import { capabilityGroups, contactChannels, experience, projects } from './data/portfolio.js'
import subjectFrame from './assets/archive-frames/subject-reconstruction.png'
import personnelFrame from './assets/archive-frames/personnel-profile.png'
import communicationFrame from './assets/archive-frames/communication-profile.png'
import cv from './assets/Dean-Mark_Belano_CV.pdf'

const sections = [
  { id: 'identification', number: '00', title: 'IDENTIFICATION', short: 'Home' },
  { id: 'personnel', number: '01', title: 'PERSONNEL FILE', short: 'About' },
  { id: 'operations', number: '02', title: 'OPERATIONS', short: 'Projects' },
  { id: 'capabilities', number: '03', title: 'CAPABILITIES', short: 'Skills' },
  { id: 'field-record', number: '04', title: 'FIELD RECORD', short: 'History' },
  { id: 'communication', number: '05', title: 'COMMUNICATION', short: 'Contact' },
]
const dialTicks = Array.from({ length: 24 }, (_, index) => index)

const activeSection = ref('identification')
const selectedProject = ref(projects[0])
const selectedCapability = ref(null)
const navOpen = ref(false)
const paletteOpen = ref(false)
const contactOpen = ref(false)
const introComplete = ref(false)
const introProgress = ref(0)
const reducedMotion = ref(false)
const cursor = ref({ x: 0, y: 0, visible: false, label: '', mode: 'normal' })
const portraitScanner = ref({ x: 50, active: false })
const projectDrag = ref({ active: false, distance: 0, startX: 0 })
const projectTransition = ref(false)
const messageSent = ref(false)
const revealedSections = ref(new Set())
let observer
let holdFrame
let holdStartedAt = 0

const currentIndex = computed(() => sections.findIndex((section) => section.id === activeSection.value))
const sectionProgress = computed(() => `${Math.max(0, currentIndex.value) / (sections.length - 1) * 100}%`)
const projectIndex = computed(() => projects.findIndex((project) => project.id === selectedProject.value.id))
const relatedCapabilityProjects = computed(() => selectedCapability.value ? projects.filter((project) => project.technologies.includes(selectedCapability.value)) : [])
const projectPanelStyle = computed(() => {
  const distance = projectDrag.value.distance
  const rotation = Math.max(-8, Math.min(8, -distance / 38))
  const opacity = Math.max(.56, 1 - Math.abs(distance) / 700)
  return { transform: `translate3d(${distance}px, 0, 0) rotateY(${rotation}deg)`, opacity }
})

function navigateTo(id) {
  navOpen.value = false
  paletteOpen.value = false
  document.getElementById(id)?.scrollIntoView({ behavior: reducedMotion.value ? 'auto' : 'smooth' })
}
function selectProject(project) {
  if (selectedProject.value.id === project.id) return
  selectedProject.value = project
  projectDrag.value.distance = 0
  projectTransition.value = true
  window.setTimeout(() => { projectTransition.value = false }, reducedMotion.value ? 1 : 480)
}
function changeProject(step) {
  const nextIndex = (projectIndex.value + step + projects.length) % projects.length
  selectProject(projects[nextIndex])
}
function beginProjectDrag(event) {
  projectDrag.value = { active: true, distance: 0, startX: event.clientX }
  event.currentTarget?.setPointerCapture?.(event.pointerId)
}
function moveProjectDrag(event) {
  if (!projectDrag.value.active) return
  projectDrag.value.distance = event.clientX - projectDrag.value.startX
}
function endProjectDrag() {
  if (!projectDrag.value.active) return
  const distance = projectDrag.value.distance
  projectDrag.value.active = false
  if (Math.abs(distance) > 70) changeProject(distance < 0 ? 1 : -1)
  projectDrag.value.distance = 0
}
function handleProjectKey(event) {
  if (event.key === 'ArrowRight') { event.preventDefault(); changeProject(1) }
  if (event.key === 'ArrowLeft') { event.preventDefault(); changeProject(-1) }
}
function selectCapability(capability) {
  selectedCapability.value = selectedCapability.value === capability ? null : capability
}
function scanPortrait(event) {
  const bounds = event.currentTarget.getBoundingClientRect()
  const x = Math.max(4, Math.min(96, ((event.clientX - bounds.left) / bounds.width) * 100))
  portraitScanner.value = { x, active: true }
  if (event.currentTarget.classList.contains('case-file__visual')) event.currentTarget.style.setProperty('--scan-x', `${x}%`)
}
function resetPortraitScan() {
  portraitScanner.value = { x: 50, active: false }
}
function downloadCV() {
  const link = document.createElement('a')
  link.href = cv
  link.download = 'Dean-Mark_Belano_CV.pdf'
  link.click()
}
function submitContact(event) {
  const form = event.currentTarget
  const fields = new FormData(form)
  const subject = encodeURIComponent(fields.get('subject') || 'Portfolio inquiry')
  const body = encodeURIComponent(`Name: ${fields.get('name')}\nEmail: ${fields.get('email')}\n\n${fields.get('message')}`)
  messageSent.value = true
  window.location.href = `mailto:${contactChannels.email}?subject=${subject}&body=${body}`
}
function updateCursor(event) { cursor.value = { ...cursor.value, x: event.clientX, y: event.clientY, visible: true } }
function setCursorLabel(label) {
  const mode = label.startsWith('DRAG') ? 'drag' : label.startsWith('TARGET') ? 'project' : label ? 'button' : 'normal'
  cursor.value = { ...cursor.value, label, mode }
}
function clearCursorLabel() { cursor.value = { ...cursor.value, label: '', mode: 'normal' } }

function beginHold(event) {
  if (introComplete.value) return
  event?.preventDefault?.()
  holdStartedAt = performance.now() - (introProgress.value * 1200)
  cancelAnimationFrame(holdFrame)
  const tick = (now) => {
    introProgress.value = Math.min(1, (now - holdStartedAt) / 1200)
    if (introProgress.value >= 1) { finishIntro(); return }
    holdFrame = requestAnimationFrame(tick)
  }
  holdFrame = requestAnimationFrame(tick)
}
function endHold() {
  if (introComplete.value) return
  cancelAnimationFrame(holdFrame)
  const start = introProgress.value
  const started = performance.now()
  const reverse = (now) => {
    introProgress.value = Math.max(0, start - ((now - started) / 350))
    if (introProgress.value > 0) holdFrame = requestAnimationFrame(reverse)
  }
  holdFrame = requestAnimationFrame(reverse)
}
function finishIntro() {
  introProgress.value = 1
  introComplete.value = true
  cancelAnimationFrame(holdFrame)
  sessionStorage.setItem('dmb-archive-open', 'true')
}
function handleIntroKey(event) {
  if (event.key !== ' ' && event.key !== 'Enter') return
  event.preventDefault()
  if (event.type === 'keydown' && !event.repeat) beginHold(event)
  if (event.type === 'keyup') endHold()
}
function handleGlobalKey(event) {
  const editable = ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); paletteOpen.value = !paletteOpen.value }
  else if (event.key === '/' && !editable) { event.preventDefault(); paletteOpen.value = true }
  else if (event.key === 'Escape') { paletteOpen.value = false; contactOpen.value = false }
}

onMounted(async () => {
  reducedMotion.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  introComplete.value = sessionStorage.getItem('dmb-archive-open') === 'true' || reducedMotion.value
  await nextTick()
  observer = new IntersectionObserver((entries) => {
    entries.filter((entry) => entry.isIntersecting).forEach((entry) => {
      revealedSections.value = new Set([...revealedSections.value, entry.target.id])
    })
    const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
    if (visible) activeSection.value = visible.target.id
  }, { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.4, 0.7] })
  sections.forEach(({ id }) => { const element = document.getElementById(id); if (element) observer.observe(element) })
  window.addEventListener('keydown', handleGlobalKey)
  window.addEventListener('mousemove', updateCursor, { passive: true })
})
onBeforeUnmount(() => {
  observer?.disconnect()
  cancelAnimationFrame(holdFrame)
  window.removeEventListener('keydown', handleGlobalKey)
  window.removeEventListener('mousemove', updateCursor)
})
</script>

<template>
  <div class="archive-shell" :class="{ 'cursor-ready': cursor.visible }" @mouseleave="clearCursorLabel">
    <IntelligenceScene :reduced-motion="reducedMotion" :section-id="activeSection" />
    <div class="grain" aria-hidden="true"></div>

    <div v-if="!introComplete" class="intro" role="dialog" aria-modal="true" aria-labelledby="intro-title">
      <div class="intro__grid"></div>
      <div class="intro__panel">
        <p class="eyebrow">PERSONNEL INTELLIGENCE SYSTEM</p>
        <div class="intro__rule"></div>
        <p class="mono intro__label">PERSONNEL RECORD</p>
        <h1 id="intro-title">DMB-001</h1>
        <div class="redacted-list" aria-hidden="true"><span>IDENTITY <i></i></span><span>DESIGNATION <i></i></span><span>CLEARANCE <i></i></span></div>
        <p class="mono intro__status">{{ introProgress > 0 ? 'DECLASSIFYING' : 'CLEARANCE REQUIRED' }}</p>
        <button class="declassify-control" type="button" aria-label="Hold to enter the archive" @pointerdown="beginHold" @pointerup="endHold" @pointerleave="endHold" @keydown="handleIntroKey" @keyup="handleIntroKey"><span class="declassify-control__ring" :style="{ '--progress': `${introProgress * 360}deg` }"></span><span>{{ introProgress > 0 ? `${Math.round(introProgress * 100)}%` : 'HOLD' }}</span></button>
        <p class="mono intro__hint">HOLD TO DECLASSIFY / OR PRESS ENTER</p>
        <button class="intro__skip" type="button" @click="finishIntro">ENTER ARCHIVE</button>
      </div>
    </div>

    <header class="archive-header">
      <a class="brand" href="#identification" @click.prevent="navigateTo('identification')" @mouseenter="setCursorLabel('OPEN')"><span class="brand__mark">DMB</span><span class="brand__slash">//</span><span class="brand__name">ARCHIVE</span></a>
      <div class="header-status"><span class="status-dot"></span> SYS // ONLINE</div>
      <button class="menu-toggle" type="button" :aria-expanded="navOpen" aria-controls="archive-nav" @click="navOpen = !navOpen"><span></span><span></span><span></span><span class="sr-only">Toggle navigation</span></button>
      <nav id="archive-nav" class="archive-nav" :class="{ 'is-open': navOpen }" aria-label="Primary navigation">
        <a v-for="section in sections" :key="section.id" :href="`#${section.id}`" :class="{ active: activeSection === section.id }" @click.prevent="navigateTo(section.id)" @mouseenter="setCursorLabel('OPEN')"><span>{{ section.number }}</span> {{ section.short }}</a>
        <button class="palette-trigger" type="button" @click="paletteOpen = true">⌘K <span>COMMANDS</span></button>
      </nav>
    </header>

    <aside class="section-rail" aria-label="Section progress"><span class="mono">ARCHIVE / 2026</span><div class="section-rail__track"><span :style="{ height: sectionProgress }"></span></div><span class="mono">{{ sections[currentIndex]?.number ?? '00' }} / 05</span></aside>

    <main>
      <section id="identification" class="hero section-wrap" :class="{ 'is-revealed': revealedSections.has('identification') }" aria-labelledby="hero-title">
        <div class="section-kicker"><span>00</span><span>//</span><span>IDENTIFICATION</span></div>
        <div class="hero__instrument" aria-hidden="true"><div class="instrument-ring instrument-ring--outer"><span v-for="tick in dialTicks" :key="tick" :style="{ transform: `rotate(${tick * 15}deg)` }"></span></div><div class="instrument-ring instrument-ring--inner"></div><div class="instrument-center"><span class="mono">DMB-001</span><b></b><small class="mono">SCAN / ACTIVE</small></div><div class="instrument-readout mono"><span>DEPTH 04</span><span>FIELD 00.01</span><span>VECTOR // 087</span></div></div>
        <div class="hero__copy"><p class="mono hero__subject">SUBJECT: DMB-001 <span>STATUS: ACTIVE</span></p><h1 id="hero-title" class="display-title">DEAN MARK<br><em>BELANO</em></h1><p class="hero__role">FULL-STACK <span>DEVELOPER</span></p><p class="hero__intro">Building reliable digital systems from interface to infrastructure.</p><div class="hero__actions"><button class="button button--primary" type="button" @click="navigateTo('operations')" @mouseenter="setCursorLabel('OPEN')">VIEW OPERATIONS <span>↗</span></button><button class="button button--quiet" type="button" @click="downloadCV">DOWNLOAD CV <span>↓</span></button></div><div class="hero__meta"><span><b>DESIGNATION</b> FULL-STACK DEVELOPER</span><span><b>LOCATION</b> PHILIPPINES</span><span><b>ARCHIVE VERSION</b> 2026</span></div></div>
        <div class="hero__portrait-wrap" aria-label="Portrait of Dean Mark Belano"><div class="portrait-measure mono">PORTRAIT / PRIMARY</div><div class="target target--top-left" aria-hidden="true"></div><div class="target target--bottom-right" aria-hidden="true"></div><div class="portrait-frame" @pointermove="scanPortrait" @pointerleave="resetPortraitScan"><img :src="subjectFrame" alt="Dean Mark Belano in a formal black suit with a digital reconstruction treatment" /><div class="portrait-scan" :class="{ 'is-interactive': portraitScanner.active }" :style="{ left: `${portraitScanner.x}%` }" aria-hidden="true"><span class="portrait-scan__beam"></span><span class="portrait-scan__data mono">RECONSTRUCT</span></div><div class="portrait-analysis" :style="{ left: `${portraitScanner.x}%` }" aria-hidden="true"><span>EDGE // TRACE</span><span>POINTS // 087%</span></div></div><div class="portrait-data mono"><span>SUBJECT // DMB-001</span><span>DESIGNATION // FULL-STACK DEVELOPER</span><span>STATUS // ACTIVE / SCAN // 087%</span></div></div>
        <div class="hero__coordinates mono" aria-hidden="true">X 014.220 / Y 072.981<br>FIELD 00.01</div>
      </section>
      <div class="archive-tape" aria-hidden="true"><div class="archive-tape__track mono"><span>DMB-001</span><i>///</i><span>FULL-STACK DEVELOPER</span><i>///</i><span>INTERFACES</span><i>///</i><span>SYSTEMS</span><i>///</i><span>DATA</span><i>///</i><span>ARCHIVE 2026</span><i>///</i><span>DMB-001</span><i>///</i><span>FULL-STACK DEVELOPER</span><i>///</i><span>INTERFACES</span><i>///</i></div></div>

      <section id="personnel" class="dossier section-wrap" :class="{ 'is-revealed': revealedSections.has('personnel') }" aria-labelledby="personnel-title"><div class="section-kicker"><span>01</span><span>//</span><span>PERSONNEL FILE</span></div><div class="dossier__layout"><div><p class="mono data-label">SUBJECT / RECONSTRUCTED</p><h2 id="personnel-title" class="section-title">A DEVELOPER<br>WITH RANGE.</h2><div class="dossier-frame"><img :src="personnelFrame" alt="Dean Mark Belano profile frame" loading="lazy" /><span class="mono">SCAN // PERSONNEL / 01</span></div></div><div class="dossier__copy"><p class="mono data-label">PROFILE / DMB-001</p><p>Dean Mark Belano is a full-stack developer focused on turning clear ideas into dependable digital experiences. His work spans interface design, application development, and the data systems behind them.</p><p class="muted">The record is intentionally direct: useful software, considered interfaces, and the craft to connect both.</p><div class="dossier__facts"><span><b>DESIGNATION</b> FULL-STACK DEVELOPER</span><span><b>CURRENT FOCUS</b> INTERFACE TO INFRASTRUCTURE</span><span><b>IDENTIFIER</b> DMB-001</span></div></div></div></section>

      <section id="operations" class="operations section-wrap" :class="{ 'is-revealed': revealedSections.has('operations') }" aria-labelledby="operations-title"><div class="section-kicker"><span>02</span><span>//</span><span>OPERATIONS</span></div><div class="operations__heading"><div><p class="mono data-label">SELECT OPERATION / SWIPE TO NAVIGATE</p><h2 id="operations-title" class="section-title">FIELD<br>WORK.</h2></div><p class="operations__note">Three records currently indexed.<br>Choose, drag, or use the controls.</p></div><div class="operations__layout"><div class="operation-list" role="tablist" aria-label="Project operations"><button v-for="(project, index) in projects" :key="project.id" class="operation-row" :class="{ active: selectedProject.id === project.id }" type="button" role="tab" :aria-selected="selectedProject.id === project.id" @click="selectProject(project)" @mouseenter="setCursorLabel(`TARGET // ${project.id}`)" @mouseleave="clearCursorLabel"><span class="operation-row__number">0{{ index + 1 }}</span><span class="operation-row__name">{{ project.name }}<small>{{ project.title }}</small></span><span class="operation-row__open">OPEN FILE <b>↗</b></span></button></div><div class="project-carousel" tabindex="0" aria-label="Swipeable project archive" @keydown="handleProjectKey"><div class="project-stack" :class="{ 'is-reconstructing': projectTransition }"><article class="case-file case-file--holographic" :style="projectPanelStyle" aria-live="polite" @pointerdown="beginProjectDrag" @pointermove="moveProjectDrag" @pointerup="endProjectDrag" @pointercancel="endProjectDrag" @pointerleave="endProjectDrag" @mouseenter="setCursorLabel('DRAG ↔')" @mouseleave="clearCursorLabel"><div class="case-file__visual" @pointermove="scanPortrait"><img :src="selectedProject.image" :alt="`${selectedProject.title} project interface`" loading="lazy" /><div class="project-scanline" aria-hidden="true"></div><div class="project-scan-data mono" aria-hidden="true">SCAN // INSPECT / GRID // ACTIVE</div><span class="case-file__stamp mono">OPERATION // {{ selectedProject.id }}</span><span class="case-file__corner"></span></div><div class="case-file__details"><div><p class="mono data-label">{{ selectedProject.id }} / {{ selectedProject.type }}</p><h3>{{ selectedProject.name }}</h3><p>{{ selectedProject.description }}</p></div><dl><div><dt>ROLE</dt><dd>{{ selectedProject.role }}</dd></div><div><dt>STACK</dt><dd>{{ selectedProject.stack }}</dd></div><div><dt>MODULES</dt><dd>{{ selectedProject.modules }}</dd></div></dl></div></article><div v-for="(project, index) in projects" :key="`depth-${project.id}`" v-show="project.id !== selectedProject.id" class="case-file__depth mono" :style="{ '--depth-index': index }" aria-hidden="true">{{ project.id }} / FILE</div></div><div class="carousel-controls"><button type="button" aria-label="Previous operation" @click="changeProject(-1)" @mouseenter="setCursorLabel('PREVIOUS')">← <span>PREVIOUS</span></button><span class="mono">SWIPE / DRAG {{ String(projectIndex + 1).padStart(2, '0') }} / 03</span><button type="button" aria-label="Next operation" @click="changeProject(1)" @mouseenter="setCursorLabel('NEXT')"><span>NEXT</span> →</button></div></div></div><div class="operation-dossier"><div class="mono data-label">DOSSIER / {{ selectedProject.id }} / RECONSTRUCTED</div><div><span class="mono">MISSION</span><p>{{ selectedProject.description }}</p></div><div><span class="mono">MODULES</span><p>{{ selectedProject.modules }}</p></div></div></section>

      <section id="capabilities" class="capabilities section-wrap" :class="{ 'is-revealed': revealedSections.has('capabilities') }" aria-labelledby="capabilities-title"><div class="section-kicker"><span>03</span><span>//</span><span>CAPABILITIES</span></div><div class="capabilities__heading"><p class="mono data-label">TOOLS / CONNECT RELATIONSHIPS</p><h2 id="capabilities-title" class="section-title">THE<br>TOOLKIT.</h2></div><div class="capabilities__grid"><div v-for="group in capabilityGroups" :key="group.label" class="capability-group"><p class="mono capability-group__label">{{ group.label }}</p><ul><li v-for="item in group.items" :key="item"><button type="button" class="capability-node" :class="{ active: selectedCapability === item, dimmed: selectedCapability && selectedCapability !== item }" @click="selectCapability(item)" @mouseenter="setCursorLabel('TARGET')" @mouseleave="clearCursorLabel"><span class="capability-mark">+</span>{{ item }}</button></li></ul></div></div><div class="capability-network-label mono">RELATIONSHIP FIELD / SELECT A NODE TO TRACE THE RECORD</div><div v-if="selectedCapability" class="capability-connection" aria-live="polite"><div><p class="mono data-label">CONNECT // {{ selectedCapability }}</p><p class="capability-connection__summary">{{ relatedCapabilityProjects.length }} indexed operation{{ relatedCapabilityProjects.length === 1 ? '' : 's' }} connected to this capability.</p></div><div class="capability-links"><button v-for="project in relatedCapabilityProjects" :key="project.id" type="button" @click="selectProject(project); navigateTo('operations')">{{ project.id }} / {{ project.name }} <span>↗</span></button></div></div><p class="capabilities__foot mono">NO RANKINGS. NO FABRICATED PERCENTAGES. SELECT A NODE TO CONNECT THE RECORD.</p></section>

      <section id="field-record" class="field-record section-wrap" :class="{ 'is-revealed': revealedSections.has('field-record') }" aria-labelledby="record-title"><div class="section-kicker"><span>04</span><span>//</span><span>FIELD RECORD</span></div><div class="field-record__heading"><p class="mono data-label">HISTORY / SELECTED ENTRIES</p><h2 id="record-title" class="section-title">THE<br>RECORD.</h2></div><div class="timeline"><article v-for="item in experience" :key="item.role" class="timeline__entry"><div class="timeline__year mono">{{ item.year }}</div><div class="timeline__line"><span></span></div><div class="timeline__content"><p class="mono data-label">ROLE / EXPERIENCE</p><h3>{{ item.role }}</h3><p>{{ item.description }}</p></div></article></div></section>

      <section id="communication" class="communication section-wrap" :class="{ 'is-revealed': revealedSections.has('communication') }" aria-labelledby="communication-title"><div class="section-kicker"><span>05</span><span>//</span><span>COMMUNICATION</span></div><div class="communication__layout"><div><p class="mono data-label">ESTABLISH CHANNEL</p><h2 id="communication-title" class="section-title">LET'S BUILD<br><em>SOMETHING.</em></h2><p class="communication__copy">Have a project, opportunity, or system worth building?</p><button class="button button--primary" type="button" @click="contactOpen = true">SEND MESSAGE <span>↗</span></button></div><div><div class="communication-frame"><img :src="communicationFrame" alt="Dean Mark Belano communication profile frame" loading="lazy" /><span class="mono">CHANNEL // OUTBOUND</span></div><div class="channels"><p class="mono data-label">CHANNELS</p><a class="channel-row" :href="`mailto:${contactChannels.email}`" @mouseenter="setCursorLabel('OPEN')" @mouseleave="clearCursorLabel"><span>EMAIL</span><span class="muted">{{ contactChannels.email }}</span></a><a class="channel-row" :href="contactChannels.github" target="_blank" rel="noreferrer" @mouseenter="setCursorLabel('OPEN')" @mouseleave="clearCursorLabel"><span>GITHUB</span><span class="muted">github.com/dinmaku ↗</span></a><a class="channel-row" :href="contactChannels.linkedin" target="_blank" rel="noreferrer" @mouseenter="setCursorLabel('OPEN')" @mouseleave="clearCursorLabel"><span>LINKEDIN</span><span class="muted">linkedin.com/in/dean-mark-belano ↗</span></a></div></div></div></section>
    </main>

    <footer class="archive-footer"><span class="mono">DMB // ARCHIVE</span><span class="mono">PERSONNEL INTELLIGENCE SYSTEM</span><span class="mono">© 2026 DEAN MARK BELANO</span></footer>
    <div v-if="cursor.visible" class="target-cursor" :class="[{ 'has-label': cursor.label }, `is-${cursor.mode}`]" :style="{ left: `${cursor.x}px`, top: `${cursor.y}px` }" aria-hidden="true"><span>{{ cursor.label }}</span></div>

    <div v-if="paletteOpen" class="palette-backdrop" @click.self="paletteOpen = false"><section class="command-palette" role="dialog" aria-modal="true" aria-labelledby="palette-title"><div class="command-palette__top"><p id="palette-title" class="mono">COMMAND INTERFACE</p><button type="button" aria-label="Close command interface" @click="paletteOpen = false">ESC</button></div><p class="command-palette__prompt mono">&gt; <span></span></p><button v-for="section in sections.slice(1)" :key="section.id" type="button" class="command-item" @click="navigateTo(section.id)"><span>OPEN {{ section.title }}</span><kbd>↵</kbd></button><button type="button" class="command-item" @click="contactOpen = true; paletteOpen = false"><span>ESTABLISH COMMUNICATION</span><kbd>↵</kbd></button></section></div>

    <div v-if="contactOpen" class="contact-backdrop" @click.self="contactOpen = false"><section class="contact-modal" role="dialog" aria-modal="true" aria-labelledby="contact-title"><div class="contact-modal__top"><p class="mono">CHANNEL / OUTBOUND</p><button type="button" aria-label="Close contact form" @click="contactOpen = false">×</button></div><h2 id="contact-title">ESTABLISH<br><em>CONTACT.</em></h2><p class="muted">Prepare a message for Dean. Your default email client will open with the verified channel addressed.</p><form @submit.prevent="submitContact"><label>NAME<input required type="text" name="name" autocomplete="name" /></label><label>EMAIL<input required type="email" name="email" autocomplete="email" /></label><label>SUBJECT<input type="text" name="subject" value="Portfolio inquiry" /></label><label>MESSAGE<textarea required name="message" rows="4"></textarea></label><button class="button button--primary" type="submit">{{ messageSent ? 'EMAIL CLIENT OPENING' : 'OPEN EMAIL CLIENT' }} <span>↗</span></button></form></section></div>
  </div>
</template>
