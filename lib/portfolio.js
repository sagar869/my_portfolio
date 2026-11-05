import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { selectedWorks, capabilityStates, contact } from '../data';

export function initPortfolio() {
 let lenisTicker;


        let currentModalImages = [];
        let currentModalImgIndex = 0;

        function updateModalImageDisplay() {
            const imgEl = document.getElementById('case-main-image');
            const counterEl = document.getElementById('case-gallery-counter');
            const prevBtn = document.getElementById('case-prev-img');
            const nextBtn = document.getElementById('case-next-img');

            if (!currentModalImages || currentModalImages.length === 0) {
                document.getElementById('case-gallery-container').classList.add('hidden');
                return;
            }
            document.getElementById('case-gallery-container').classList.remove('hidden');

            imgEl.src = currentModalImages[currentModalImgIndex];
            counterEl.textContent = `${currentModalImgIndex + 1} / ${currentModalImages.length}`;

            // Active thumbnail border
            document.querySelectorAll('.case-thumb-btn').forEach((btn, idx) => {
                if (idx === currentModalImgIndex) {
                    btn.classList.add('border-signal');
                    btn.classList.remove('border-hairline', 'opacity-60');
                } else {
                    btn.classList.remove('border-signal');
                    btn.classList.add('border-hairline', 'opacity-60');
                }
            });

            if (currentModalImages.length <= 1) {
                prevBtn.classList.add('hidden');
                nextBtn.classList.add('hidden');
            } else {
                prevBtn.classList.remove('hidden');
                nextBtn.classList.remove('hidden');
            }
        }

        function setModalImage(index) {
            if (index >= 0 && index < currentModalImages.length) {
                currentModalImgIndex = index;
                updateModalImageDisplay();
            }
        }

        function prevModalImage() {
            if (currentModalImages.length > 0) {
                currentModalImgIndex = (currentModalImgIndex - 1 + currentModalImages.length) % currentModalImages.length;
                updateModalImageDisplay();
            }
        }

        function nextModalImage() {
            if (currentModalImages.length > 0) {
                currentModalImgIndex = (currentModalImgIndex + 1) % currentModalImages.length;
                updateModalImageDisplay();
            }
        }

        function updateWorkPreview(index) {
            const w = selectedWorks[index];
            if (!w) return;
            const codeEl = document.getElementById('preview-code');
            const yearEl = document.getElementById('preview-year');
            const roleEl = document.getElementById('preview-role');
            const asciiEl = document.getElementById('preview-ascii');
            const glyphEl = document.getElementById('preview-bg-glyph');
            const stackEl = document.getElementById('preview-stack');
            const descEl = document.getElementById('preview-desc');
            const openBtn = document.getElementById('preview-open-btn');
            const imgEl = document.getElementById('preview-img');

            if (codeEl) codeEl.textContent = `ARTEFACT · ${w.idx}`;
            if (yearEl) yearEl.textContent = w.year;
            if (roleEl) roleEl.textContent = w.role;
            if (asciiEl) asciiEl.textContent = w.title;
            if (glyphEl) glyphEl.textContent = w.idx;
            if (stackEl) stackEl.textContent = w.stack;
            if (descEl) descEl.textContent = w.summary;
            if (openBtn) openBtn.setAttribute('onclick', `window.portfolioActions.openCaseModal(${index})`);
            const fullPageBtn = document.getElementById('preview-full-page-btn');
            if (fullPageBtn) fullPageBtn.href = `/projects/${index}`;
            if (imgEl) {
                const sampleImg = w.coverImage || '';
                imgEl.src = sampleImg;
            }
        }

        /* --------------------------------------------------------------------------
           2. SCENE 04 CAPABILITIES STATE MACHINE (THINK / BUILD / SHIP)
           -------------------------------------------------------------------------- */


        let currentCapState = -1;
        function setCapabilityState(index) {
            if (currentCapState === index) return;
            currentCapState = index;
            const state = capabilityStates[index];
            if (!state) return;

            document.getElementById('cap-state-index').textContent = state.idx;
            document.getElementById('cap-state-badge').textContent = state.badge;
            document.getElementById('cap-state-copy').textContent = state.copy;
            document.getElementById('cap-state-detail').textContent = state.detail;

            [0, 1, 2].forEach(i => {
                const trigger = document.getElementById(`cap-trigger-${i}`);
                const bar = document.getElementById(`state-bar-${i}`);
                if (i === index) {
                    trigger.classList.add('active');
                } else {
                    trigger.classList.remove('active');
                }
                if (bar) {
                    bar.style.width = i <= index ? '100%' : '0%';
                }
            });
        }

        /* --------------------------------------------------------------------------
           3. LIVE MOUSE XYZ + SCROLL Z TELEMETRY
           -------------------------------------------------------------------------- */
        let mouseX = 428.19;
        let mouseY = 912.44;
        let scrollZ = -0.02;

        function updateCoordReadout() {
            const coordsEl = document.getElementById('live-xyz-coords');
            if (!coordsEl) return;
            const x = mouseX.toFixed(2).padStart(7, '0');
            const y = mouseY.toFixed(2).padStart(7, '0');
            const z = scrollZ.toFixed(4);
            coordsEl.innerHTML = `X: ${x} &nbsp; Y: ${y} &nbsp; Z: ${z}`;
        }

        const onMouseMove = (e) => {
            mouseX = e.clientX * 0.85;
            mouseY = e.clientY * 1.15;
            updateCoordReadout();
        };
        window.addEventListener('mousemove', onMouseMove);

        /* --------------------------------------------------------------------------
           4. GSAP + SCROLLTRIGGER + LENIS CHOREOGRAPHY
           -------------------------------------------------------------------------- */
        function initScrollChoreography() {
            gsap.registerPlugin(ScrollTrigger);

            // Initialize Lenis Smooth Scroll if loaded
            if (typeof Lenis !== 'undefined') {
                window.portfolioLenis = new Lenis({
                    duration: 1.15,
                    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
                    smoothWheel: true
                });
                window.portfolioLenis.on('scroll', ScrollTrigger.update);
                lenisTicker = (time) => window.portfolioLenis?.raf(time * 1000);
                gsap.ticker.add(lenisTicker);
                gsap.ticker.lagSmoothing(0);
            }

            // A. GLOBAL SCROLL TELEMETRY (↓ 000 → 100, FRAME 001 → 120, Z-DEPTH)
            ScrollTrigger.create({
                trigger: document.body,
                start: 'top top',
                end: 'bottom bottom',
                scrub: true,
                onUpdate: (self) => {
                    const pct = Math.round(self.progress * 100);
                    const pctStr = String(pct).padStart(3, '0');
                    const frameStr = String(Math.max(1, Math.round(self.progress * 120))).padStart(3, '0');

                    const navPct = document.getElementById('scroll-pct-nav');
                    const heroPct = document.getElementById('hero-scroll-counter');
                    const globalFrame = document.getElementById('global-frame-num');
                    const globalBar = document.getElementById('global-progress-bar');

                    if (navPct) navPct.textContent = `↓ ${pctStr} → 100`;
                    if (heroPct) heroPct.textContent = `↓ ${pctStr} → 100`;
                    if (globalFrame) globalFrame.textContent = frameStr;
                    if (globalBar) globalBar.style.width = `${pct}%`;

                    scrollZ = -(self.progress * 128.5);
                    updateCoordReadout();
                }
            });

            // B. SCENE 01 — PINNED HERO TYPOGRAPHIC SPLIT & 3D SCALE PARALLAX
            const heroTl = gsap.timeline({
                scrollTrigger: {
                    trigger: '#top',
                    start: 'top top',
                    end: '+=110%',
                    pin: true,
                    scrub: 0.6,
                    onUpdate: (self) => {
                        const f = String(Math.max(1, Math.round(self.progress * 18))).padStart(3, '0');
                        const heroFrame = document.getElementById('hero-frame-tag');
                        const scrubBar = document.getElementById('hero-scrub-bar');
                        if (heroFrame) heroFrame.textContent = `FRAME ${f}`;
                        if (scrubBar) scrubBar.style.width = `${Math.round(self.progress * 100)}%`;
                    }
                }
            });

            heroTl
                .to('#hero-word-sagar', { xPercent: -8, scale: 1.08, ease: 'none' }, 0)
                .to('#hero-word-singh', { xPercent: 8, scale: 1.08, color: '#FF3B00', ease: 'none' }, 0)
                .to('#hero-wordmark', { yPercent: -12, opacity: 0.15, ease: 'none' }, 0.35)
                .to('#hero-bottom-bar', { opacity: 0.25, y: 20, ease: 'none' }, 0.35);

            // C. SCENE 02 — PINNED SEQUENTIAL MANIFESTO REVEAL (THINK / BEYOND / THE TUTORIAL / INTO PRODUCTION.)
            gsap.set(['#m-line-1', '#m-line-2', '#m-line-3', '#m-line-4'], {
                yPercent: 115,
                opacity: 0,
                skewY: 3
            });

            const scene02Tl = gsap.timeline({
                scrollTrigger: {
                    trigger: '#scene-02',
                    start: 'top top',
                    end: '+=160%',
                    pin: true,
                    scrub: 0.5,
                    onUpdate: (self) => {
                        const f = String(Math.max(1, Math.round(self.progress * 36))).padStart(3, '0');
                        const d = (self.progress * 24.8).toFixed(2);
                        const fEl = document.getElementById('scene02-frame');
                        const dEl = document.getElementById('scene02-depth');
                        const bEl = document.getElementById('scene02-bar');
                        if (fEl) fEl.textContent = `FRAME ${f}`;
                        if (dEl) dEl.textContent = `DEPTH · -${d}m`;
                        if (bEl) bEl.style.width = `${Math.round(self.progress * 100)}%`;
                    }
                }
            });

            scene02Tl
                .to('#m-line-1', { yPercent: 0, opacity: 1, skewY: 0, duration: 1, ease: 'power3.out' })
                .to('#m-line-2', { yPercent: 0, opacity: 1, skewY: 0, duration: 1, ease: 'power3.out' }, '>-0.35')
                .to('#m-line-3', { yPercent: 0, opacity: 1, skewY: 0, duration: 1, ease: 'power3.out' }, '>-0.35')
                .to('#m-line-4', { yPercent: 0, opacity: 1, skewY: 0, duration: 1, ease: 'power3.out' }, '>-0.35')
                .to(['#m-line-1', '#m-line-2', '#m-line-3'], { x: 18, opacity: 0.45, duration: 0.8 }, '>-0.1');

            // D. SCENE 03 PART A — SPATIAL COUNTER 0 -> 1,000 ON SCROLL
            const counterObj = { val: 0 };
            gsap.to(counterObj, {
                val: 1000,
                ease: 'none',
                scrollTrigger: {
                    trigger: '#scene-03-intro',
                    start: 'top 75%',
                    end: 'bottom 35%',
                    scrub: 0.4,
                    onUpdate: () => {
                        const el = document.getElementById('spatial-counter');
                        if (el) el.textContent = Math.round(counterObj.val).toLocaleString();
                    }
                }
            });

            // E. SCENE 03 PART B — PINNED HORIZONTAL COMPANY REEL
            const track = document.getElementById('horizontal-track');
            if (track) {
                gsap.to(track, {
                    x: () => -Math.max(0, track.scrollWidth - window.innerWidth + 64),
                    ease: 'none',
                    scrollTrigger: {
                        trigger: '#scene-03-pin',
                        start: 'top top',
                        end: () => `+=${track.scrollWidth}`,
                        pin: true,
                        scrub: 0.6,
                        invalidateOnRefresh: true,
                        onUpdate: (self) => {
                            const pct = Math.round(self.progress * 100);
                            const rEl = document.getElementById('h-scroll-readout');
                            const bEl = document.getElementById('h-scroll-bar');
                            if (rEl) rEl.textContent = `REEL ${String(pct).padStart(2, '0')}%`;
                            if (bEl) bEl.style.width = `${pct}%`;

                            // Highlight execution log lines sequentially based on scroll progress
                            const activeLine = Math.min(4, Math.floor(self.progress * 5));
                            for (let i = 0; i < 5; i++) {
                                const logEl = document.getElementById(`exec-line-${i}`);
                                if (logEl) {
                                    if (i === activeLine) logEl.classList.add('active-log');
                                    else logEl.classList.remove('active-log');
                                }
                            }
                        }
                    }
                });
            }

            // F. SCENE 04 — PINNED CAPABILITIES STATE MACHINE (01 THINK -> 02 BUILD -> 03 SHIP)
            ScrollTrigger.create({
                trigger: '#scene-04',
                start: 'top top',
                end: '+=180%',
                pin: true,
                scrub: true,
                onUpdate: (self) => {
                    if (self.progress < 0.33) {
                        setCapabilityState(0);
                    } else if (self.progress < 0.66) {
                        setCapabilityState(1);
                    } else {
                        setCapabilityState(2);
                    }
                }
            });

            // G. CHAPTER 04 — STAGGERED WORK ROW ENTRANCES
            gsap.utils.toArray('.work-row').forEach((row) => {
                gsap.from(row, {
                    opacity: 0,
                    y: 28,
                    duration: 0.6,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: row,
                        start: 'top 90%',
                        toggleActions: 'play none none reverse'
                    }
                });
            });

            // H. SCENE 05 — BUILDER INDEX HAIRLINE DRAW & SPEC ROW STAGGER + VELOCITY MARQUEE
            gsap.utils.toArray('#builder-spec-rows .draw-line').forEach((line) => {
                gsap.fromTo(line,
                    { scaleX: 0 },
                    {
                        scaleX: 1,
                        ease: 'none',
                        scrollTrigger: {
                            trigger: line,
                            start: 'top 92%',
                            end: 'top 65%',
                            scrub: true
                        }
                    }
                );
            });

            gsap.utils.toArray('#builder-spec-rows .spec-row').forEach((row) => {
                gsap.from(row, {
                    x: -24,
                    opacity: 0,
                    scrollTrigger: {
                        trigger: row,
                        start: 'top 90%',
                        end: 'top 70%',
                        scrub: true
                    }
                });
            });

            gsap.to('#velocity-marquee', {
                xPercent: -35,
                ease: 'none',
                scrollTrigger: {
                    trigger: '#scene-05',
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: 0.4
                }
            });

            // I. SCENE 06 — THE CLIMAX (#FF3B00 FULL-BLEED EXPANSION & WATERMARK SCRUB)
            gsap.fromTo('#scene-06',
                { clipPath: 'inset(8% 4% 8% 4%)' },
                {
                    clipPath: 'inset(0% 0% 0% 0%)',
                    ease: 'none',
                    scrollTrigger: {
                        trigger: '#scene-06',
                        start: 'top 85%',
                        end: 'top top',
                        scrub: 0.4
                    }
                }
            );

            gsap.fromTo('#climax-watermark',
                { xPercent: 18, rotate: -6 },
                {
                    xPercent: -12,
                    rotate: 4,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: '#scene-06',
                        start: 'top bottom',
                        end: 'bottom top',
                        scrub: 0.5,
                        onUpdate: (self) => {
                            const f = 72 + Math.round(self.progress * 28);
                            const el = document.getElementById('climax-frame');
                            if (el) el.textContent = `FRAME ${String(f).padStart(3, '0')}`;
                        }
                    }
                }
            );
        }

        /* --------------------------------------------------------------------------
           5. CASE MODAL, BRIEF MODAL & CLIPBOARD ACTIONS
           -------------------------------------------------------------------------- */
        function openCaseModal(index) {
            window.location.href = `/projects/${index}`;
        }

        function closeCaseModal() { }

        function scrollToTopReel(e) {
            if (e) e.preventDefault();
            if (window.portfolioLenis && typeof window.portfolioLenis.scrollTo === 'function') {
                window.portfolioLenis.scrollTo(0, { duration: 1.4, immediate: false });
            } else {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
            if (typeof ScrollTrigger !== 'undefined') {
                setTimeout(() => ScrollTrigger.refresh(), 300);
            }
        }

        let toastTimeout;
        function showMonoToast(message) {
            const toast = document.getElementById('mono-toast');
            document.getElementById('mono-toast-text').textContent = message;
            toast.classList.remove('hidden');
            clearTimeout(toastTimeout);
            toastTimeout = setTimeout(() => {
                toast.classList.add('hidden');
            }, 3000);
        }

        function copyEmailAddress() {
            const email = contact.email;
            const ta = document.createElement('textarea');
            ta.value = email;
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            try {
                document.execCommand('copy');
                showMonoToast(`COPIED TO CLIPBOARD // ${contact.email.toUpperCase()}`);
            } catch (err) {
                showMonoToast(`EMAIL: ${contact.email.toUpperCase()}`);
            }
            document.body.removeChild(ta);
        }

        function openBriefModal() {
            const modal = document.getElementById('brief-modal');
            modal.classList.remove('hidden');
            modal.classList.add('flex');
        }

        function closeBriefModal() {
            const modal = document.getElementById('brief-modal');
            modal.classList.add('hidden');
            modal.classList.remove('flex');
        }

        function submitProjectBrief(e) {
            e.preventDefault();
            const name = document.getElementById('brief-name').value.trim();
            const email = document.getElementById('brief-email').value.trim();
            const message = document.getElementById('brief-msg').value.trim();
            const subject = encodeURIComponent('Project brief from ' + name);
            const body = encodeURIComponent('Name: ' + name + '\nEmail: ' + email + '\n\n' + message);
            window.location.href = 'mailto:' + contact.email + '?subject=' + subject + '&body=' + body;
            closeBriefModal();
        }

        const onKeyDown = (e) => {
            if (e.key === 'Escape') {
                closeCaseModal();
                closeBriefModal();
            }
        };
        window.addEventListener('keydown', onKeyDown);

        function handleHashScroll() {
            if (window.location.hash) {
                const target = document.querySelector(window.location.hash);
                if (target) {
                    setTimeout(() => {
                        if (window.portfolioLenis) {
                            window.portfolioLenis.scrollTo(target, { offset: -60, duration: 1.2 });
                        } else {
                            target.scrollIntoView({ behavior: 'smooth' });
                        }
                    }, 200);
                }
            }
        }


        window.portfolioActions = { openCaseModal, updateWorkPreview, setCapabilityState, openBriefModal, closeBriefModal, submitProjectBrief, copyEmailAddress, scrollToTopReel };
        updateWorkPreview(0);
        setCapabilityState(0);
        const context = gsap.context(() => initScrollChoreography());
        const timer = setTimeout(() => { ScrollTrigger.refresh(); handleHashScroll(); }, 300);
        const onResize = () => ScrollTrigger.refresh();
        window.addEventListener('resize', onResize);
        return () => {
            clearTimeout(timer);
            clearTimeout(toastTimeout);
            window.removeEventListener('mousemove', onMouseMove);
            window.removeEventListener('keydown', onKeyDown);
            window.removeEventListener('resize', onResize);
            if (lenisTicker) gsap.ticker.remove(lenisTicker);
            window.portfolioLenis?.destroy();
            delete window.portfolioLenis;
            delete window.portfolioActions;
            context.revert();
        };

}
