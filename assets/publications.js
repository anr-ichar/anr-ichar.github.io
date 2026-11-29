// =====================================================================
//  IPERFrag – list of publications
//  This single list feeds the home page AND the three task pages.
//
//  For each publication:
//    task       : 1, 2 or 3 → the task page where it appears
//    summary    : detailed description shown on the task page.
//                 Write it between the back-quotes ` `. HTML is allowed:
//                 <p>…</p> for paragraphs, <b>, <i>, <ul><li>…</li></ul>.
//                 Leave it empty (``) and a "coming soon" box is shown.
//    keyResults : list of short bullet points, e.g. ["First result", "Second result"]
//    figure     : null, or { src: "assets/figures/my-figure.png", caption: "Text under the image" }
//                 (small figure shown beside the summary)
//    figures    : optional list of wide figures shown full width under the summary,
//                 e.g. [{ src: "assets/my-plot.png", caption: "Text under the image" }]
// =====================================================================

const PUBLICATIONS = [
  {
    task: 1,
    hal: "hal-05700373", year: 2026, type: "Journal article",
    title: "An Eulerian hyperbolic formulation of gradient damage for dynamic brittle fracture at finite strain",
    authors: "F. Handa, N. Favrie, A. Renaud, T. Heuzé",
    venue: "Journal of the Mechanics and Physics of Solids",
    doi: "10.1016/j.jmps.2026.106787",
    summary: `
      <p>Brittle fracture starts at small strains, but once fragments form they undergo large rotations and motions. Describing the whole fragmentation process therefore calls for a finite-strain framework. This paper extends the hyperbolic gradient damage model of IPERFrag, previously limited to infinitesimal strains, to <b>finite strains in an Eulerian setting</b>. Working on a fixed mesh avoids remeshing when fragments separate, and makes the model directly compatible with compressible-flow and multiphase solvers.</p>
      <p>The model relies on an <b>extended Lagrangian</b> approach. The classical elliptic damage regularization is replaced by additional evolution equations with finite propagation speeds. Information about damage then travels at a finite speed instead of instantaneously, as it does in elliptic or parabolic formulations. The resulting first-order system, with purely local source terms, suits explicit time integration and finite-volume schemes.</p>
      <p>The reversible equations are derived from Hamilton's principle. Irreversibility is added through a thermodynamically consistent damage evolution law, so the system satisfies an energy balance and a local Clausius–Duhem inequality. The authors then establish <b>sufficient conditions for hyperbolicity</b> of the fully coupled system at finite strain, and propose a constitutive model for brittle solids that satisfies them. One-dimensional tests – tension fragmentation at constant rate, homogeneous shear and dynamic spallation – illustrate the behaviour of the model with large deformations and discontinuous initial data.</p>
      <p>The paper lays the theoretical foundation for multidimensional fragmentation simulations, solid–fluid multiphase coupling and finite-strain plasticity within hyperbolic formulations.</p>`,
    keyResults: [
      "First Eulerian, finite-strain formulation of hyperbolic gradient damage for dynamic brittle fracture",
      "Damage information propagates at finite speed – no elliptic or global solve at each time step",
      "Energy balance and local Clausius–Duhem inequality satisfied",
      "Sufficient hyperbolicity conditions derived, and a brittle constitutive model satisfying them",
      "1D benchmarks: tension fragmentation, homogeneous shear, dynamic spallation"
    ],
    figure: null,
    figures: [
      {
        src: "assets/DtD_sigma_snapshots_shear.png",
        alt: "Homogeneous shear test: stress and damage profiles at four instants, showing damage localizing into regularly spaced bands",
        caption: "<b>Homogeneous shear test.</b> Snapshots, at four instants, of the stress <i class='math'>σ</i> (top) and of the damage <i class='math'>D</i> with the auxiliary damage field <i class='math'>D̃</i> (bottom) along the 5&nbsp;mm domain. Damage first grows uniformly, then localizes into several regularly spaced bands while the stress relaxes. <i class='math'>D</i> and <i class='math'>D̃</i> remain superimposed."
      },
      {
        src: "assets/DtD_sigma_snapshots_spal.png",
        alt: "Dynamic spallation test: stress and damage profiles at four instants, showing damage localizing into a single spall plane",
        caption: "<b>Dynamic spallation test.</b> A compressive pulse travels through the domain (a, b). Its reflection creates a tensile zone (c), where damage localizes into a single spall plane, near <i class='math'>x</i>&nbsp;≈&nbsp;3.3&nbsp;mm (d). Top: stress <i class='math'>σ</i>; bottom: damage <i class='math'>D</i> and auxiliary field <i class='math'>D̃</i>."
      }
    ]
  },
  {
    task: 1,
    hal: "hal-05313007", year: 2025, type: "Conference",
    title: "Formulation hyperbolique de l'endommagement à gradient pour la simulation par volumes finis de la rupture fragile dynamique",
    authors: "A. Renaud, N. Favrie, D. Kondo, T. Heuzé",
    venue: "26e Congrès Français de Mécanique, Metz, August 2025",
    summary: `
      <p>This communication presents the <b>hyperbolic gradient damage model</b> developed in IPERFrag for the efficient explicit simulation of dynamic brittle fracture, at small strains. In classical gradient damage models, the damage evolution comes from a global minimization problem solved at every time step, which is expensive in explicit dynamics.</p>
      <p>Following the <b>extended Lagrangian</b> method, this global problem is replaced by a set of hyperbolic equations whose source terms are purely local. The system can then be solved simply with <b>finite volumes</b>. Unilateral effects – cracks open in tension but not in compression – are introduced through a spherical/deviatoric split of the elastic energy, chosen so that the system remains hyperbolic.</p>
      <p>The model is illustrated on a plane-strain simulation of the <b>Kalthoff–Winkler test</b>, a classical benchmark of dynamic crack propagation in an impacted pre-notched plate.</p>`,
    keyResults: [
      "Global minimization of gradient damage replaced by hyperbolic equations with local source terms",
      "Straightforward finite-volume solution, suited to explicit dynamics",
      "Tension/compression asymmetry through a spherical/deviatoric split that preserves hyperbolicity",
      "Plane-strain simulation of the Kalthoff–Winkler test"
    ],
    figure: null
  },
  // --- Wissam Saadi's deflectometry work: these four share ONE box on the task 2 page
  //     (group: "saadi-deflectometry"; its summary is written in GROUPS below) ---
  {
    task: 2, group: "saadi-deflectometry",
    hal: "", year: 2026, type: "Conference",
    title: "Deflectometry for nanometric out-of-plane wave measurement in dynamic fracture: a digital twin validation approach",
    authors: "W. Saadi, T. Heuzé, R. Seghir",
    venue: "Photomécanique 2026, ENSAM, Paris, 26–29 October 2026"
  },
  {
    task: 2, group: "saadi-deflectometry",
    hal: "hal-05846630", year: 2026, type: "Conference",
    title: "Validation of deflectometry for the characterization of elastic waves self-emitted by the advancement of crack fronts in brittle materials",
    authors: "W. Saadi, T. Heuzé, R. Seghir",
    venue: "CSMA 2026, Giens, May 2026"
  },
  {
    task: 2, group: "saadi-deflectometry",
    hal: "hal-05882555", year: 2026, type: "Conference",
    title: "Validation de la déflectométrie pour la caractérisation des ondes élastiques auto-émises par l'avancée des fronts de fissures dans les matériaux fragiles",
    authors: "W. Saadi, T. Heuzé, R. Seghir",
    venue: "Colloque National MECAMAT « Images, Mécanique et Matériaux », Aussois, 18–23 January 2026"
  },
  {
    task: 2, group: "saadi-deflectometry",
    hal: "hal-05882572", year: 2025, type: "Poster",
    title: "Validation of Deflectometry for Characterization of Crack-Front Self-Emitted Elastic Waves in Brittle Materials",
    authors: "W. Saadi, R. Seghir, T. Heuzé",
    venue: "Workshop thématique sur la Fragmentation dynamique pour les solides, Nantes, 19–20 November 2025"
  }
];

// =====================================================================
//  Groups: several publications summarised in a single box on a task page.
//  A publication joins a group with  group: "<id>"  (see above).
//  Same fields as a publication: summary, keyResults, figure.
// =====================================================================
const GROUPS = {
  "saadi-deflectometry": {
    label: "PhD work",
    title: "Deflectometry for measuring the elastic waves emitted by running cracks",
    authors: "W. Saadi (PhD student), T. Heuzé, R. Seghir",
    summary: `
      <p>When a crack runs through a brittle solid such as PMMA, its front emits elastic waves. Their out-of-plane displacements are tiny – <b>100 to 1000 nm</b> – and evolve over microseconds, which is at or beyond the sensitivity limit of standard full-field techniques such as digital image correlation. This line of work, carried out in Wissam Saadi's PhD, develops and validates <b>grid-based deflectometry</b> to capture these wave signatures at MHz frame rates.</p>
      <p>In deflectometry, a calibrated periodic grid is reflected by the mirror-like specimen surface and recorded by a camera. A local surface slope shifts the reflected grid lines, and the shift is amplified by the camera-to-specimen distance, so the sensitivity can be tuned without coherent lighting. The processing chain has five steps: phase extraction by windowed Fourier transform, initial estimate of the apparent displacement, iterative refinement, conversion of phases into surface slopes, and integration of the slopes into the out-of-plane displacement field with the Frankot–Chellappa algorithm. Tests on analytically deformed synthetic grids gave the operating limits of the method: the phase shift must stay within ±1.5 grid periods, and a feature must span at least 3 grid periods to be captured faithfully.</p>
      <p>To validate the whole measurement chain against a known ground truth, a <b>photorealistic digital twin</b> of the set-up was built in Blender. It renders the grid images that the camera would record. A 10 nm Gaussian bump (1.2 mm wide, 1 m mirror distance, 1400×1400 px, 1 mm grid pitch) was first reconstructed with a 4% RMS error, without added noise (MECAMAT Aussois, CSMA Giens). The digital twin was then fed with a finite-element simulation of a dynamic TDCB fracture test in PMMA, with a crack speed of about 100 m/s. A first test was shown at the Nantes workshop. After improvement, the reconstructed field matches the finite-element reference with an RMS error of about <b>1% of the maximum displacement amplitude under realistic sensor noise</b> (Photomécanique 2026).</p>
      <p>The next step is to use the method on instrumented TDCB tests filmed with an ultra-high-speed camera (Cordin 580, 4 MHz). The data, Blender scenes and processing scripts will be released on Zenodo.</p>`,
    keyResults: [
      "Complete deflectometry pipeline, from grid images to the out-of-plane displacement field",
      "Operating limits: phase shift within ±1.5 grid periods; features spanning at least 3 periods",
      "Blender digital twin used as a ground truth to validate the whole measurement chain",
      "10 nm Gaussian perturbation reconstructed with 4% RMS error (no noise)",
      "Dynamic TDCB fracture in PMMA: about 1% RMS error under realistic noise",
      "Next: ultra-high-speed tests with a Cordin 580 camera at 4 MHz"
    ],
    figure: null
  }
};
