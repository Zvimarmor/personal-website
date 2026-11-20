// Project data.
//  - summary:  one or two sentences shown on the card
//  - details:  HTML shown in the project's detail view
//  - category: one of CATEGORIES (used by the filter on /projects)
//  - featured: shown on the home page
//  - links:    { type: 'github' | 'live' | 'linkedin' | 'telegram', href, label }

export const CATEGORIES = ['AI & ML', 'Research', 'Web Apps', 'Tools & Games']

// Short CSS-friendly key per category (drives the category colour).
export const categoryKey = (category) =>
  ({ 'AI & ML': 'ai', Research: 'research', 'Web Apps': 'web', 'Tools & Games': 'tools' })[category] || 'ai'

export const projectsData = [
  // ───────────────────────────── 2026 ─────────────────────────────
  {
    slug: 'astra',
    title: 'Astra',
    subtitle: 'AI personal secretary that lives in WhatsApp',
    year: 2026,
    category: 'AI & ML',
    featured: true,
    summary:
      'An autonomous assistant that manages calendar, tasks, habits and expenses through natural WhatsApp conversation. The latest version runs fully on local hardware with a local LLM.',
    tags: ['TypeScript', 'Ollama', 'OpenClaw', 'Baileys', 'SQLite', 'RAG'],
    image: '/images/projects/Astra_chat.png',
    details: `
      <p><strong>Astra</strong> is an autonomous AI assistant that lives inside WhatsApp, acting as a personal secretary
      for managing calendars, tasks, habits, expenses, and knowledge, all through natural conversation.</p>

      <h4>Architecture</h4>
      <ul>
        <li>The latest version (<strong>Astra-local</strong>) runs entirely on local hardware (Mac Mini M4) via
        <a href="https://github.com/openclaw/openclaw" target="_blank" rel="noopener">OpenClaw</a> and
        <a href="https://ollama.com/" target="_blank" rel="noopener">Ollama</a>, keeping all data private.</li>
        <li>The earlier cloud version was powered by <strong>Gemini 1.5 Flash</strong> with
        <a href="https://github.com/adiwajshing/Baileys" target="_blank" rel="noopener">Baileys</a> as the WhatsApp gateway.</li>
      </ul>

      <h4>Key features</h4>
      <ul>
        <li>Google Calendar integration (create &amp; list events via service account).</li>
        <li>Task management synced with Google Tasks.</li>
        <li>Habit tracking stored in a local SQLite database.</li>
        <li>Persistent conversational memory for context-aware responses.</li>
        <li>Markdown-based RAG knowledge system for personal notes and documents.</li>
        <li>Privacy-first: locked to the "Message Yourself" chat; secrets never committed.</li>
      </ul>
    `,
    links: [
      { type: 'github', href: 'https://github.com/Zvimarmor/Astra-local', label: 'Astra-local (latest)' },
      { type: 'github', href: 'https://github.com/Zvimarmor/WhatsApp_Bot', label: 'Cloud version' },
    ],
  },
  {
    slug: 'playground',
    title: 'Playground',
    subtitle: 'Event ticketing, door control & "find my photos"',
    year: 2026,
    category: 'Web Apps',
    featured: true,
    summary:
      'A production ticketing system for real events: ticket sales, a door-staff check-in screen, an admin dashboard, and in-browser face recognition that lets guests find every photo they appear in.',
    tags: ['React', 'Vite', 'Tailwind v4', 'Supabase', 'pgvector', 'ONNX Runtime'],
    details: `
      <p>A Hebrew, RTL single-page app that runs ticketing and entry for <strong>Playground</strong> events, used live
      at real parties with hundreds of guests.</p>

      <h4>Screens</h4>
      <ul>
        <li><strong>Public</strong>: ticket selection, attendee details, and hand-off to payment.</li>
        <li><strong>Door</strong> (staff code): paid-only guest list with search and one-tap check-in.</li>
        <li><strong>Admin</strong> (admin code): live metrics, payment approval/cancellation, off-quota helper tickets, CSV export.</li>
        <li><strong>Find my photos</strong>: a guest takes 2–3 selfies and gets back every album photo they appear in.</li>
      </ul>

      <h4>Face search, entirely in the browser</h4>
      <ul>
        <li>Runs two InsightFace models through <code>onnxruntime-web</code>: SCRFD for detection + 5 landmarks, and
        ArcFace for 512-d embeddings.</li>
        <li>Faces are aligned to 112×112 crops and L2-normalised; the guest's selfies are averaged into one vector.</li>
        <li>Matching is cosine similarity in Postgres with <strong>pgvector</strong>, with a server-side clamp on the
        threshold so nobody can request the whole album.</li>
        <li>Privacy by design: selfies never leave the phone, and the album's face vectors are not readable with the public key.</li>
      </ul>

      <h4>Security</h4>
      <p>All writes go through Supabase RPC functions with Row Level Security; the anonymous key has no direct table access.</p>
    `,
    links: [
      { type: 'live', href: 'https://playground.zvimarmor.com', label: 'Live site' },
      { type: 'github', href: 'https://github.com/Zvimarmor/Playground_app', label: 'GitHub' },
    ],
  },
  {
    slug: 'three-factor-learning',
    title: 'Three-Factor Learning vs. Backprop',
    subtitle: 'Biologically plausible learning at scale',
    year: 2026,
    category: 'Research',
    featured: true,
    summary:
      'Training MLPs, CNNs and ResNets on MNIST and CIFAR-10 without backpropagation, using node perturbation, eligibility traces and a global reward signal, plus three ways to cut the estimator\'s variance.',
    tags: ['PyTorch', 'Computational Neuroscience', 'SLURM', 'wandb'],
    details: `
      <p>A research codebase comparing a <strong>three-factor learning rule</strong> (node perturbation + eligibility
      traces + global reward) with standard backpropagation on MLP, CNN and ResNet architectures for MNIST and CIFAR-10.</p>

      <h4>The rule</h4>
      <p>Each perturbed layer injects noise <code>ξ ~ N(0, σ²)</code> into its pre-activations and stores the trace
      <code>E = ξxᵀ</code>. The reward is the loss difference between the noisy and clean pass, and the update is
      <code>ΔW = −(lr/σ²) · mean(R·E)</code>. To first order this is an unbiased estimate of <code>∂L/∂W</code>,
      yet <code>.backward()</code> is never called.</p>

      <h4>Shrinking the variance</h4>
      <p>The estimator's variance grows with the number of units perturbed at once (~266 for the MLP, ~0.5M for
      ResNet-18). Three composable modes attack this:</p>
      <ul>
        <li><strong>Layerwise</strong>: perturb one layer / residual block per step.</li>
        <li><strong>Top-K</strong>: perturb only the most active units in each hidden layer.</li>
        <li><strong>Blockwise reward</strong>: each stage is scored by its own local auxiliary loss.</li>
      </ul>

      <h4>Engineering</h4>
      <ul>
        <li>21 tests verify every mode against autograd.</li>
        <li>Runs on the ELSC SLURM cluster with checkpointing, auto-resume and pre-emption handling.</li>
      </ul>
    `,
    links: [{ type: 'github', href: 'https://github.com/Zvimarmor/cellular-learning-nn', label: 'GitHub' }],
  },
  {
    slug: 'j-lens',
    title: 'J-Lens',
    subtitle: 'Decoding behaviour from rat auditory cortex',
    year: 2026,
    category: 'Research',
    summary:
      'Decodes running speed from 10 auditory-cortex neurons (r ≈ 0.54), then rigorously tests whether the decoder\'s Jacobian adds information. It doesn\'t, and the negative result is the finding.',
    tags: ['Python', 'PyTorch', 'Neural Decoding', 'Statistics'],
    details: `
      <p>Fit a decoder from population firing rates to behaviour, then differentiate it at each timestep to get the
      <strong>kinematic Jacobian</strong> <code>J(t) = ∂Y/∂X</code>: how much each behavioural variable moves per Hz
      of each unit, evaluated at the population state actually observed.</p>

      <h4>Findings</h4>
      <ul>
        <li><strong>Auditory cortex carries movement information.</strong> Held-out Pearson r = 0.51 (linear) and
        0.54 (MLP) for speed, p &lt; 0.001 against a circular-shift null, from ten units in a sensory area with no motor role.</li>
        <li><strong>The code is essentially linear.</strong> Linear and nonlinear decoders land within 0.03 of each other.</li>
        <li><strong>The Jacobian is not state-dependent.</strong> Across four training regimes, Jacobian variation is never
        significant against a properly matched null. Over-training inflates it, but inflates the null even more.</li>
      </ul>
      <p>Conclusion: on these recordings, differentiating the decoder adds nothing over a linear readout. The
      repository reports both halves, because the second is the result.</p>

      <h4>Methods</h4>
      <p>Purged blocked cross-validation, circular-shift nulls refitted per permutation, 14 passing tests.</p>
    `,
    links: [{ type: 'github', href: 'https://github.com/Zvimarmor/j-lens-neuro', label: 'GitHub' }],
  },
  {
    slug: 'medical-privacy-research',
    title: 'Adolescent Medical Privacy Research Platform',
    subtitle: 'LLM-assisted qualitative research pipeline',
    year: 2026,
    category: 'AI & ML',
    summary:
      'An automated pipeline that finds, filters and tags public Hebrew forum discussions where teens talk about medical privacy and parental monitoring, built for an academic study.',
    tags: ['Python', 'FastAPI', 'Gemini', 'SQLite', 'Hebrew NLP'],
    details: `
      <p>An academic research platform investigating how Israeli youth discuss medical privacy, confidentiality and
      parental monitoring in public online forums, focused on <strong>Type 1 Diabetes</strong> and
      <strong>mental-health care</strong>.</p>

      <h4>Pipeline</h4>
      <ul>
        <li><strong>Search</strong>: a theme vocabulary is expanded into targeted <code>site:</code> queries.</li>
        <li><strong>Fetch</strong>: browser-impersonating requests with dedicated forum parsers.</li>
        <li><strong>Two-stage screening</strong>: a Hebrew-aware regex co-occurrence gate (handling prefixes and clitics),
        then Gemini returns structured JSON verifying genuine privacy tension and tagging key quotes.</li>
        <li><strong>Export</strong>: deduplicated SQLite store and CSV datasets for qualitative analysis.</li>
      </ul>

      <h4>Engineering</h4>
      <ul>
        <li>FastAPI server with a background worker and a single-page research console.</li>
        <li>46 offline tests plus live LLM checks.</li>
        <li>Explicit data-handling policy: the corpus is identifiable, gitignored, and stays on an encrypted volume.</li>
      </ul>
    `,
    links: [{ type: 'github', href: 'https://github.com/Zvimarmor/amitai-research-scraper', label: 'GitHub' }],
  },
  {
    slug: 'lecturesync',
    title: 'LectureSync',
    subtitle: 'Synchronized dual-media lecture player',
    year: 2026,
    category: 'Web Apps',
    summary:
      'A distraction-free player that keeps separate lecture video and audio tracks in perfect sync. It ships as a single self-contained HTML file, with no server and no tracking.',
    tags: ['JavaScript', 'Web Audio', 'requestAnimationFrame'],
    image: '/images/projects/lectures_sync.png',
    details: `
      <p>Built for students who receive lectures as two separate files (screen capture + lecturer audio).</p>
      <h4>Key features</h4>
      <ul>
        <li><strong>Zero-dependency, local-first</strong>: compiled into a single self-contained HTML file.</li>
        <li>Unified play/pause, scrubbing and speed control (1×–2×) operating both tracks in lockstep.</li>
        <li>Dual-video presentation mode with side-by-side view and audio-source toggle.</li>
        <li>Strict sync engine using <code>requestAnimationFrame</code> for sub-frame alignment, plus a buffer blocker for seamless resume.</li>
        <li>Full keyboard shortcuts and a bilingual interface (English &amp; Hebrew with RTL).</li>
      </ul>
    `,
    links: [{ type: 'github', href: 'https://github.com/Zvimarmor/LectureSync', label: 'GitHub' }],
  },
  {
    slug: 'combat-equipment-check',
    title: 'Combat Equipment Check',
    subtitle: 'Military gear verification system',
    year: 2026,
    category: 'Web Apps',
    summary:
      'Soldiers verify their assigned gear from their phones; commanders track Full / Partial / None status, inventory and onboarding from an admin dashboard.',
    tags: ['Next.js 16', 'TypeScript', 'Prisma', 'PostgreSQL'],
    image: '/images/projects/cobat_equipment.png',
    details: `
      <h4>Key features</h4>
      <ul>
        <li><strong>Soldier view</strong>: team → soldier → checklist verification flow with partial submission support.</li>
        <li><strong>Admin dashboard</strong> with tri-state status tracking, an equipment inventory grid with drill-down,
        soldier onboarding, and full CRUD management.</li>
        <li>Admin-protected routes with cookie-based auth, Hebrew RTL interface, mobile-optimized.</li>
      </ul>
      <p><strong>Stack:</strong> Next.js 16 (App Router, Turbopack), TypeScript, Prisma 7, PostgreSQL (Supabase), Netlify.</p>
    `,
    links: [
      { type: 'live', href: 'https://checkingtzelem.zvimarmor.com', label: 'Live site' },
      { type: 'github', href: 'https://github.com/Zvimarmor/CombatEquipmentCheckWebsite', label: 'GitHub' },
    ],
  },
  {
    slug: 'wise-llama',
    title: 'WISE-Llama',
    subtitle: 'Scaling model editing to Llama 3.1',
    year: 2026,
    category: 'Research',
    summary:
      'Ported the WISE knowledge-editing framework from GPT-J to Llama-3.1-8B-Instruct and evaluated sequential edits on a GPU cluster, as part of the Sompolinsky Lab.',
    tags: ['PyTorch', 'EasyEdit', 'Hugging Face', 'SLURM'],
    details: `
      <p>A research project scaling and validating the <strong>WISE (Writing Into Subspaces)</strong> model-editing
      framework on <strong>Llama-3.1-8B-Instruct</strong>, conducted in the Sompolinsky Lab.</p>
      <ul>
        <li>Transitioned WISE from GPT-J to Llama-3.1-Instruct with fp16 memory optimizations and chat-template integration.</li>
        <li>Evaluated sequential editing with TIES merge and gradient masking.</li>
        <li>Validation scripts with batched SBERT semantic-similarity scoring and Llama-specific stop criteria.</li>
        <li>Learning-rate tuning to prevent generation degradation; SLURM runs on RTX Pro / A100 GPUs.</li>
      </ul>
    `,
    links: [{ type: 'github', href: 'https://github.com/Zvimarmor/WISE_project', label: 'GitHub' }],
  },
  {
    slug: 'lectures-to-summaries',
    title: 'LecturesToSummaries',
    subtitle: 'AI-powered lecture summarizer',
    year: 2026,
    category: 'AI & ML',
    summary:
      'Turns lecture recordings and slides into study-ready summaries by combining Whisper transcription (English & Hebrew) with Gemini, in three summary styles.',
    tags: ['Python', 'Whisper', 'Gemini', 'FFmpeg'],
    details: `
      <ul>
        <li>Accepts audio (<code>.mp3</code>, <code>.wav</code>), slides (<code>.pdf</code>, <code>.pptx</code>), or both.</li>
        <li>Automatic silence detection and trimming to cut processing time.</li>
        <li>Speech-to-text via Whisper with <strong>English and Hebrew</strong> support.</li>
        <li>Three summary styles: <strong>Normal</strong>, <strong>Informative</strong> (textbook-style with
        auto-segmentation) and <strong>Brief</strong> (cheat-sheet).</li>
        <li>Summaries are grounded in the actual slide content.</li>
      </ul>
    `,
    links: [{ type: 'github', href: 'https://github.com/Zvimarmor/LecturesToSummeries', label: 'GitHub' }],
  },

  // ───────────────────────────── 2025 ─────────────────────────────
  {
    slug: 'azimut',
    title: 'Azimut Kosher Kravi',
    subtitle: 'IDF fitness & tactical training app',
    year: 2025,
    category: 'Web Apps',
    summary:
      'Personalized workout plans, an AI coach, GPS-tracked runs and a heritage-education module for soldiers preparing for combat service.',
    tags: ['React', 'TypeScript', 'Firebase', 'OpenAI', 'Framer Motion'],
    image: '/images/projects/Azimut-kosher.png',
    details: `
      <ul>
        <li>Personalized workout plans across warm-up, cardio, strength and tactical exercises.</li>
        <li>AI chat assistant powered by OpenAI for real-time coaching.</li>
        <li>GPS-tracked running workouts using the browser Geolocation API.</li>
        <li>Heritage education module with stories for soldiers.</li>
        <li>Full onboarding flow with fitness assessment and progressive training.</li>
      </ul>
      <p><strong>Stack:</strong> React 18, TypeScript, Vite, Tailwind CSS, Framer Motion, Firebase (Auth, Firestore,
      Storage), OpenAI API, Netlify Functions.</p>
    `,
    links: [
      { type: 'live', href: 'https://azimut.zvimarmor.com', label: 'Live site' },
      { type: 'github', href: 'https://github.com/Zvimarmor/azimut-kosher-kravi', label: 'GitHub' },
    ],
  },
  {
    slug: 'guard-duty',
    title: 'Guard Duty System',
    subtitle: 'Automated shift scheduler',
    year: 2025,
    category: 'Web Apps',
    summary:
      'Full-stack scheduler that assigns guard shifts fairly, handles morning readiness and drills, and rebalances automatically when people join or leave.',
    tags: ['Next.js 15', 'TypeScript', 'Prisma', 'PostgreSQL'],
    details: `
      <ul>
        <li>Scheduling algorithm with equitable hour distribution across all guards.</li>
        <li>Morning readiness management with specialized shift handling.</li>
        <li>Activity sessions that pause normal scheduling for drills and training.</li>
        <li>Real-time dashboard with current/upcoming shifts and filtering by date, post and guard.</li>
        <li>Add/remove guards mid-period with automatic rebalancing; full dark mode.</li>
      </ul>
    `,
    links: [
      { type: 'live', href: 'https://guardinglist.zvimarmor.com', label: 'Live site' },
      { type: 'github', href: 'https://github.com/Zvimarmor/RoadGuardProgram', label: 'GitHub' },
    ],
  },
  {
    slug: 'nes-classifier',
    title: 'NES Classifier',
    subtitle: 'GNN-based protein signal detection',
    year: 2025,
    category: 'Research',
    summary:
      'A graph neural network that detects Nuclear Export Signals directly from 3D protein structures. Built at a Hebrew University hackathon, where I coordinated the four-person team.',
    tags: ['PyTorch Geometric', 'EGNN', 'BioPython'],
    image: '/images/projects/roc_curve.png',
    details: `
      <p>Completed during a protein-bioinformatics hackathon at The Hebrew University. I served as team coordinator
      across data processing, model training and evaluation.</p>
      <ul>
        <li>GNN-based classification of NES signals using 3D spatial data from <code>.pdb</code> files.</li>
        <li>Automatic graph construction from residues with spatial filtering.</li>
        <li>Node features include amino-acid encoding and NES region marking.</li>
        <li>Multiple models supported (EGNN by default), with a full training and inference pipeline.</li>
      </ul>
    `,
    gallery: [
      { src: '/images/projects/roc_curve.png', alt: 'ROC curve for the NES classifier' },
      { src: '/images/projects/boxplot.png', alt: 'Confidence-score distribution for NES-positive vs. negative proteins' },
    ],
    caption: 'Left: ROC curve. Right: confidence-score distributions for NES-positive vs. NES-negative proteins.',
    links: [{ type: 'github', href: 'https://github.com/Zvimarmor/ProteinEMSHackaton/', label: 'GitHub' }],
  },
  {
    slug: 'spotify-popularity',
    title: 'Spotify Popularity Predictor',
    subtitle: 'Predicting a track\'s popularity from its audio',
    year: 2025,
    category: 'AI & ML',
    summary:
      'A neural network that predicts a track\'s popularity bucket (Top-3 accuracy 0.87), with a desktop app that analyses an uploaded MP3.',
    tags: ['Python', 'Keras', 'librosa', 'scikit-learn'],
    image: '/images/projects/SpotifyPopularityPredictor.png',
    details: `
      <p>Formulated as 10-class classification over popularity buckets rather than regression, emphasizing general
      popularity trends over exact scores.</p>
      <ul>
        <li>Dense network [256, 128, 64] with dropout, class weighting and early stopping.</li>
        <li>Compared against KNN, decision tree and naive baselines.</li>
        <li><strong>Top-1 accuracy 0.50, Top-3 accuracy 0.87.</strong></li>
        <li>GUI app: upload an MP3, pick a genre, get a predicted popularity range.</li>
      </ul>
      <p>Built with Shaked Hartal and Shai Abu for the course <em>A Needle in a Data Haystack</em> at The Hebrew University.</p>
    `,
    links: [{ type: 'github', href: 'https://github.com/Zvimarmor/SpotifyDataAnalysis', label: 'GitHub' }],
  },
  {
    slug: 'telegram-translator',
    title: 'Telegram Translation Bot',
    subtitle: 'Live multilingual group chat',
    year: 2025,
    category: 'Tools & Games',
    summary:
      'Translates every message in a Telegram group into each member\'s preferred language, so everyone can talk in their own language.',
    tags: ['Python', 'python-telegram-bot', 'SQLite', 'AWS EC2'],
    details: `
      <ul>
        <li>Members set their language with free text ("English", "עברית", …).</li>
        <li>Every message is translated and grouped into one clear reply.</li>
        <li>Preferences stored in SQLite; translation via Google Translate (deep-translator).</li>
        <li>Fully asynchronous and deployed on AWS EC2.</li>
      </ul>
    `,
    links: [
      { type: 'github', href: 'https://github.com/Zvimarmor/TelegramLiveTranslationBot', label: 'GitHub' },
      { type: 'telegram', href: 'https://t.me/+AOUJseXoUqQxNWNk', label: 'Try it on Telegram' },
    ],
  },
  {
    slug: 'pepse',
    title: 'Pepse',
    subtitle: 'Procedural 2D open-world simulation',
    year: 2025,
    category: 'Tools & Games',
    summary:
      'An infinite 2D world with Perlin-noise terrain, a day-night cycle, weather, fruit-bearing trees and an avatar with an energy system.',
    tags: ['Java', 'Perlin Noise', 'Design Patterns'],
    image: '/images/projects/pepse_screenshot.png',
    details: `
      <ul>
        <li>Procedurally generated terrain using Perlin noise.</li>
        <li>Day-night cycle with sun movement, halo effects and smooth transitions.</li>
        <li>Avatar energy mechanics: depletes while moving, regenerates from collectible fruit.</li>
        <li>Clouds and rain triggered by jumps (observer pattern); swaying, regenerating trees.</li>
        <li>Component-based design and fully configurable constants.</li>
      </ul>
    `,
    links: [{ type: 'github', href: 'https://github.com/Zvimarmor/PreciseEnvironmentalSimulator', label: 'GitHub' }],
  },
  {
    slug: 'bricker',
    title: 'Bricker',
    subtitle: 'Breakout with power-up collision strategies',
    year: 2025,
    category: 'Tools & Games',
    summary:
      'A Java Breakout game with pluggable collision strategies: extra balls, paddle duplication, turbo mode and life restoration.',
    tags: ['Java 17', 'Strategy Pattern'],
    image: '/images/projects/bricker_screenshot.png',
    details: `
      <ul>
        <li>Multiple collision strategies: extra balls, paddle duplication, turbo mode, life restoration.</li>
        <li>Animated lives panel; grid size configurable from the command line.</li>
        <li>Constants-based configuration for easy balancing.</li>
      </ul>
    `,
    links: [{ type: 'github', href: 'https://github.com/Zvimarmor/BrickerGame', label: 'GitHub' }],
  },
  {
    slug: 'llm-meditation',
    title: 'LLM Meditation',
    subtitle: 'Simulated meditation sessions with an LLM',
    year: 2025,
    category: 'AI & ML',
    summary:
      'An experiment in having Gemini "sit" through a guided meditation session and logging what it reports, step by step.',
    tags: ['Python', 'Gemini API'],
    details: `
      <p>A small experiment at the intersection of contemplative practice and language models: the script runs a
      simulated meditation session with Gemini and saves each session as a timestamped Markdown log for later reading.</p>
    `,
    links: [{ type: 'github', href: 'https://github.com/Zvimarmor/LLM_Meditation', label: 'GitHub' }],
  },

  // ───────────────────────────── 2024 ─────────────────────────────
  {
    slug: 'gene-interaction-finder',
    title: 'Gene Interaction Finder',
    subtitle: 'tRF & miRNA target retrieval for a lab',
    year: 2024,
    category: 'Research',
    summary:
      'Automates looking up gene targets of tRFs and miRNAs in the tRFTar and mirDIP databases, including targets shared by both, and exports the results to CSV.',
    tags: ['Python', 'Web Scraping', 'Bioinformatics'],
    details: `
      <p>Written for a research lab to replace hours of manual database lookups.</p>
      <ul>
        <li><strong>tRF analysis</strong> via the tRFTar database.</li>
        <li><strong>miRNA analysis</strong> via mirDIP, with configurable score thresholds.</li>
        <li><strong>Combined analysis</strong> to find genes targeted by both tRFs and miRNAs.</li>
        <li>CSV input and CSV export for downstream analysis.</li>
      </ul>
    `,
    links: [{ type: 'github', href: 'https://github.com/Zvimarmor/scraping_for_the_lab', label: 'GitHub' }],
  },
  {
    slug: 'cognitive-categorization',
    title: 'Cognitive Categorization Simulator',
    subtitle: 'Prototype vs. exemplar theories of categorization',
    year: 2024,
    category: 'Research',
    summary:
      'Compares two cognitive theories of how we categorize images, prototype-based and exemplar-based, on MNIST as training data grows from 1% to 100%.',
    tags: ['Python', 'NumPy', 'Cognitive Science'],
    details: `
      <ul>
        <li>Prototype vs. exemplar classification as models of human categorization.</li>
        <li>Adjustable training percentages (1%–100%) to study data efficiency.</li>
        <li>Extended experiments on all ten digits; low-level IDX parsing of MNIST.</li>
      </ul>
    `,
    links: [
      { type: 'github', href: 'https://github.com/Zvimarmor/Categorizing_Cognitive_simulator', label: 'GitHub' },
      {
        type: 'linkedin',
        href: 'https://www.linkedin.com/posts/zvimarmor_%D7%9E%D7%94-%D7%94%D7%94%D7%92%D7%93%D7%A8%D7%94-%D7%A9%D7%9C-%D7%A1%D7%9C%D7%98-%D7%90%D7%95-%D7%94%D7%9C%D7%9B%D7%AA-%D7%91%D7%A8%D7%97%D7%95%D7%91-%D7%95%D7%A8%D7%90%D7%99%D7%AA-%D7%A7%D7%A2%D7%A8%D7%94-activity-7211969384574009344-mU1G',
        label: 'LinkedIn post',
      },
    ],
  },
  {
    slug: 'sfirat-haomer',
    title: 'Sfirat HaOmer Reminder',
    subtitle: 'Automated daily WhatsApp reminder',
    year: 2024,
    category: 'Tools & Games',
    summary:
      'Calculates today\'s Omer count and its Sefira from the Jewish calendar and sends it as a WhatsApp message.',
    tags: ['Python', 'pywhatkit'],
    image: '/images/projects/sfirat_haomer_screenshot.png',
    details: `
      <ul>
        <li>Computes the current day of the count from the Jewish calendar and the matching Sefira.</li>
        <li>Sends scheduled WhatsApp messages through a WhatsApp Web session with <strong>pywhatkit</strong>.</li>
        <li>No servers, no cron jobs: runs locally.</li>
      </ul>
    `,
    links: [
      { type: 'github', href: 'https://github.com/Zvimarmor/sfirat_haomer', label: 'GitHub' },
      {
        type: 'linkedin',
        href: 'https://www.linkedin.com/posts/zvimarmor_%D7%94%D7%99%D7%99-%D7%9C%D7%99%D7%A0%D7%A7%D7%93%D7%90%D7%99%D7%9F-%D7%A4%D7%A8%D7%95%D7%99%D7%A7%D7%98-%D7%A7%D7%98%D7%A0%D7%A6%D7%99%D7%A7-%D7%A9%D7%A2%D7%A9%D7%99%D7%AA%D7%99-%D7%9C%D7%98%D7%95%D7%91%D7%AA%D7%99-activity-7191068185893179393-NvVC',
        label: 'LinkedIn post',
      },
    ],
  },
  {
    slug: 'kikar-paris',
    title: 'Kikar Paris Traffic Simulator',
    subtitle: 'Shortest paths through Jerusalem\'s hardest junction',
    year: 2024,
    category: 'Tools & Games',
    summary:
      'Models Paris Square in Jerusalem as a graph of crosswalks with live traffic-light cycles and uses Dijkstra to find a pedestrian\'s fastest way across.',
    tags: ['Python', 'Graphs', 'Dijkstra'],
    details: `
      <p>Born from living next to Paris Square, one of the most complex junctions for pedestrians in Jerusalem.</p>
      <ul>
        <li>Each vertex is an island and each edge a crosswalk carrying its own red/green cycle and timing.</li>
        <li>Dijkstra's algorithm finds the fastest route given the current state of every light.</li>
        <li>The simulation advances time and recalculates routes as lights change.</li>
      </ul>
    `,
    links: [{ type: 'github', href: 'https://github.com/Zvimarmor/kikar-paris', label: 'GitHub' }],
  },
]
