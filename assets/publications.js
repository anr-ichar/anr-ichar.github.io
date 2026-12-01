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
    task: 2,
    hal: "hal-05648605 ", year: 2026, type: "Pre-print",
    title: "Data-driven identification of dynamic stress fields from space-time-resolved displacements: Application to elastoplastic waves propagating in 1D bars",
    authors: "Ningyue Sheng, Rian Seghir, Thomas Heuzé, Xiaodong Liu",
    venue: " ",
    doi: "https://hal.science/hal-05648605",
    summary: `
      <p>This work investigates the performance of Data-Driven Identification (DDI) in dynamic problems and evaluates its ability
      to reconstruct stress fields and gather constitutive information from space-time-resolved kinematic data alone under
      strongly dynamic regimes.</p>`,
    keyResults: [
      "None-monotonic heterogeneous elasto-plastic response can be recovered from acceleration fields only.",
      "The method performs well despite typical experimental measurement biases, provided that the kinematic data are appropriately pre-filtered.",
      "...",
    ],
    figure: null, //image laterale au texte
    figures: [ //image pleine largueur
      {
        src: "assets/DDI_article_0/loading.png",
        alt: " ",
        caption: "Schematic illustration of a 1D bi-material bar and time history of the applied compressive stress load"
      },
      {
        src: "assets/DDI_article_0/stress_identification.png",
        alt: " ",
        caption: "DDI stress reconstruction for the heterogeneous aluminum and steel bar: (a) stress-strain representation obtained from the FE reference (black) and from the DDI reconstruction (red), together with the initial stress guess used to start the iterative procedure (blue), (b,c) time history of the axial stress for the element at x = 0.0479 m (steel) and x = 0.0721 m (aluminum), respectively, (d,e) FE and DDI space-time maps of the axial stress, respectively."
      }
    ]
  },

  // --- Wissam Saadi's deflectometry work: these four share ONE box on the task 2 page
  //     (group: "saadi-deflectometry"; its summary is written in GROUPS below) ---
  {
    task: 2, group: "Sheng-DDI",
    hal: "", year: 2026, type: "Conference",
    title: "",
    authors: "",
    venue: ""
  },
];

// =====================================================================
//  Groups: several publications summarised in a single box on a task page.
//  A publication joins a group with  group: "<id>"  (see above).
//  Same fields as a publication: summary, keyResults, figure.
// =====================================================================
const GROUPS = {
  "Sheng-DDI": {
    label: "Postdoc work",
    title: "Development of space-time acceleration-based Data-Driven Stress reconstruction  method",
    authors: "N. Sheng (Postdoc fellow), R. Seghir, T. Heuzé",
    summary: `
      <p>...</p>`,
    keyResults: [
      "T2.2: Production of FE reference simulations",
      "T2.1: Acceleration-based DDI problem formulation in 1D",
    ],
    figure: null,
    figure:{
    src: "assets/DDI_article_0/welding_accel.gif",   // ← ton GIF animé ici
    alt: "",
    caption: "Magnetically-driven oblique impact simulation: the interaction between electromagnetism, non-linear transient mechanics, contact mechanics is modeled using isothermal non-coupled magneto-quasi-statique (MQS) approach solved in COMSOL. It relies on: (1) a low-frequency electrical problem, from V(t) to J(t), (2) a magneto-quasi-static (MQS) or low frequency magneto-dynamic problem, from J(t) to F(t), (3) a finite strain structural elasto-plastic rate-independent transient analysis with contact."
  }
  }
};
