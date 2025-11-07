document.addEventListener('DOMContentLoaded', () => {
  // --- CONSTANTS ---
  const PRELOADER_MESSAGE_DELAY = 2000;
  const PRELOADER_HIDE_DELAY = 3500;
  const TYPEWRITER_INTERVAL = 90;
  const SCROLL_LAG_DURATION = 1500;
  const FINAL_MESSAGE_DELAY = 3000;
  const INACTIVITY_TIMEOUT = 5000;
  const BASE_MAX_WIDTH = 650;
  const WIDTH_REDUCTION_FACTOR = 100;
  const TYPEWRITER_TEXT = "Я не должен этого писать. Они могут почувствовать слова.";
  const RESTORED_TEXT_HTML = `<span class="unselectable">Он не делал ничего. Он просто стоял там. Часами. И смотрел на окна заброшенного дома. Будто ждал приглашения.</span>`;

  // --- DOM ELEMENTS ---
  const elements = {
    preloader: document.getElementById('preloader'),
    preloaderStatus: document.querySelector('#preloader .status'),
    mainContent: document.querySelector('main'),
    vignette: document.getElementById('vignette'),
    contentBlocks: document.querySelectorAll('.content-block'),
    finalMessage: document.getElementById('final-message'),
    restoreBlock: document.getElementById('restore-block'),
    restoreLink: document.getElementById('restore-link'),
    corridorBlock: document.getElementById('corridor-description'),
    typewriter: document.getElementById('typewriter'),
    body: document.body,
    documentElement: document.documentElement
  };

  // --- STATE ---
  let inactivityTimer;
  let isPageDead = false;

  // --- FUNCTIONS ---

  /**
   * Initializes the preloader sequence.
   */
  function initPreloader() {
    setTimeout(() => {
      elements.preloaderStatus.textContent = 'ДОСТУП ОГРАНИЧЕН. ФРАГМЕНТ ПОВРЕЖДЕН.';
    }, PRELOADER_MESSAGE_DELAY);

    setTimeout(() => {
      elements.preloader.classList.add('hidden');
      elements.mainContent.style.opacity = '1';
      startTypewriter();
    }, PRELOADER_HIDE_DELAY);
  }

  /**
   * Starts the typewriter effect.
   */
  function startTypewriter() {
    let i = 0;
    const intervalId = setInterval(() => {
      if (i < TYPEWRITER_TEXT.length) {
        elements.typewriter.innerHTML += TYPEWRITER_TEXT.charAt(i);
        i++;
      } else {
        clearInterval(intervalId);
      }
    }, TYPEWRITER_INTERVAL);
  }

  /**
   * Handles the scroll-based visual effects.
   */
  function handleScrollEffects() {
    const scrollHeight = elements.documentElement.scrollHeight - window.innerHeight;
    // Avoid division by zero if scrollHeight is 0
    const scrollPercentage = scrollHeight > 0 ? window.scrollY / scrollHeight : 0;

    // Vignette effect
    elements.vignette.style.opacity = Math.min(scrollPercentage * 2.5, 1);

    // "Squeezing walls" effect
    const newWidth = BASE_MAX_WIDTH - (scrollPercentage * WIDTH_REDUCTION_FACTOR);
    elements.documentElement.style.setProperty('--dynamic-max-width', `${newWidth}px`);
  }

  /**
   * Triggers the final sequence of the experience.
   */
  function triggerFinalSequence() {
    elements.finalMessage.textContent = "Зачем ты замер?";
    elements.finalMessage.classList.add('visible');

    setTimeout(() => {
      elements.finalMessage.textContent = "ОНИ УЖЕ ЗДЕСЬ.";
      elements.finalMessage.classList.add('final-stage');
      elements.body.classList.add('dead');
      isPageDead = true;
    }, FINAL_MESSAGE_DELAY);
  }

  /**
   * Resets the inactivity timer. If the page is "dead", it does nothing.
   */
  function resetInactivityTimer() {
    if (isPageDead) return;
    clearTimeout(inactivityTimer);
    inactivityTimer = setTimeout(triggerFinalSequence, INACTIVITY_TIMEOUT);
  }

  /**
   * Sets up the Intersection Observer to reveal content blocks on scroll.
   */
  function initIntersectionObserver() {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');

            // "Laggy" scroll effect
            if (entry.target === elements.corridorBlock) {
              elements.mainContent.classList.add('scroll-lag');
              setTimeout(() => {
                elements.mainContent.classList.remove('scroll-lag');
              }, SCROLL_LAG_DURATION);
            }

            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1 });

      elements.contentBlocks.forEach(block => observer.observe(block));
  }

  /**
   * Sets up all the necessary event listeners.
   */
  function setupEventListeners() {
      // Restore link click
      elements.restoreLink.addEventListener('click', () => {
        elements.restoreBlock.innerHTML = RESTORED_TEXT_HTML;
      }, { once: true });

      // Scroll effects
      window.addEventListener('scroll', handleScrollEffects);

      // Inactivity detection
      window.addEventListener('mousemove', resetInactivityTimer);
      window.addEventListener('keydown', resetInactivityTimer);
      window.addEventListener('scroll', resetInactivityTimer);
  }

  /**
   * Main function to initialize the application.
   */
  function init() {
    initPreloader();
    initIntersectionObserver();
    setupEventListeners();
    resetInactivityTimer();
  }

  // --- INITIALIZATION ---
  init();
});