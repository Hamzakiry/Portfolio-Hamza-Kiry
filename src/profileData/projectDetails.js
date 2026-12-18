import faceMobile from "../images/face-recognition-kotlin/workflow-mobile.svg";
import faceExisting from "../images/face-recognition-kotlin/existing-interface-visual.webp";
import odooSpecification from "../images/odoo-quotation/production-specification.webp";
import odooManufacturing from "../images/odoo-quotation/manufacturing-order.webp";
import odooArchitecture from "../images/odoo-quotation/architecture.svg";
import houseMobile from "../images/house-price-prediction/interface-390.webp";
import karamaMobile from "../images/al-karama/home-mobile.webp";
import karamaServices from "../images/al-karama/services-desktop.webp";
import karamaRegistration from "../images/al-karama/preinscription-desktop.webp";
import flightMobile from "../images/nador-flight-monitor/live-mobile.webp";
import flightWorld from "../images/nador-flight-monitor/live-world.webp";

// Case-study summaries based on the linked public repositories.
export const projectDetails = {
  "Intelligent Quotation with Odoo 17 & Local AI": {
  "slug": "intelligent-quotation-odoo",
  "context": "MEDIA TELECOM / TWO-MONTH ASSISTANT ENGINEER INTERNSHIP / 2026",
  "goal": "Help a visual-communication business turn a written customer brief into a quotation proposal that a sales user can review and complete in Odoo.",
  "features": [
    "Structure a free-text brief into useful information: project type, quantities, dimensions, materials and constraints.",
    "Retrieve similar projects with ChromaDB and enrich analysis with a local Ollama model.",
    "Prepare cost, price, margin and risk estimates using project history or fallback business rules.",
    "Keep the sales user in control: review the proposal, adjust the estimate and finalise the quotation before sending it."
  ],
  "flow": [
    "Odoo 17 / Business interface",
    "FastAPI / Classification and extraction",
    "Ollama / ChromaDB retrieval",
    "PostgreSQL / Docker services"
  ],
  "learning": "Connect an ERP module to a Python API, separate business orchestration from AI processing, structure data exchanges and keep human review within the workflow. The project combines software development, NLP/RAG and decision support.",
  "scope": "Internship project at MEDIA TELECOM, July–September 2026, lasting two months. Estimates require human validation. The screenshots come from existing project materials and show their displayed scenarios; figures are not measured business gains. Private customer details are excluded from the selected images. No new application execution or production deployment is claimed.",
  "contributions": [
    "Develop the Odoo module and business dashboards with OWL and Chart.js.",
    "Integrate the FastAPI service for analysis, retrieval and quotation assistance.",
    "Containerise the services with Docker, use PostgreSQL and prepare automated tests."
  ],
  "technologies": [
    "Odoo 17",
    "Python",
    "FastAPI",
    "NLP / RAG",
    "Ollama",
    "ChromaDB",
    "PostgreSQL",
    "Docker",
    "OWL / Chart.js"
  ],
  "previewKind": "visuals",
  "previewAlt": "Odoo AI estimation dashboard with risk distribution and quotation indicators",
  "previewCaption": "Existing application screenshot: overview of AI-assisted estimates and risk distribution. Visible figures belong to the displayed scenario and are not project performance claims.",
  "screenshots": [
    {
      "src": odooSpecification,
      "title": "From requirements to production specifications",
      "alt": "Odoo production specification tab with dimensions, materials and validation checkboxes",
      "caption": "Existing project screenshot showing technical specifications and validation before production. Contact fields shown in this image are empty."
    },
    {
      "src": odooManufacturing,
      "title": "Link to a manufacturing order",
      "alt": "Odoo manufacturing order for a test product, linked to an AI estimate",
      "caption": "Existing screenshot of a test scenario linking the estimate to Odoo manufacturing. The order is confirmed; this image does not establish completed production."
    },
    {
      "src": odooArchitecture,
      "title": "ERP and local AI architecture",
      "alt": "Explanatory architecture diagram connecting Odoo 17, FastAPI, PostgreSQL, Ollama and ChromaDB",
      "caption": "The Odoo module orchestrates calls to the Python service. AI processing and document retrieval are kept outside the ERP module. This is an architecture diagram."
    }
  ]
},
  "Python Invaders Game": {
    "slug": "python-invaders",
    "context": "GAME DEVELOPMENT / PYTHON",
    "goal": "Build an interactive Space Invaders game around a continuous gameplay loop.",
    "features": [
      "Handle player input and update the game state.",
      "Render game graphics and integrate audio using Pygame."
    ],
    "flow": [
      "Player input",
      "Python / game loop",
      "Pygame",
      "Graphics / audio"
    ],
    "learning": "Practise event handling, state updates and the separation of game logic from rendering.",
    "scope": "A learning game project using Pygame; no commercial release or performance benchmark is claimed.",
    "technologies": [
      "Python",
      "Pygame"
    ]
  },
  "Ecommerce": {
    "slug": "ecommerce",
    "context": "WEB APPLICATION / PHP",
    "goal": "Bring customer shopping and product administration into one web application.",
    "features": [
      "Provide registration, login, profile updates and order history.",
      "Manage products, categories and customers through an administration panel.",
      "Route requests through index.php, with documented input sanitisation and CSRF protection."
    ],
    "flow": [
      "Browser",
      "PHP / index.php routes",
      "Customer / admin workflows",
      "Application data"
    ],
    "learning": "Explore server-side routing, forms, customer accounts and administration workflows.",
    "scope": "Features are described in the repository. This presentation does not certify production security or live email delivery.",
    "technologies": [
      "PHP",
      "Chart.js"
    ]
  },
  "Nador Flight Monitor": {
    "slug": "flight-radar-analytics",
    "context": "ONE-MONTH INTERNSHIP CONTEXT / AUGUST 2024 · FLUTTER REBUILD / 2026",
    "goal": "Make flight observations easy to consult through a simple map, searchable list and flight details.",
    "features": [
      "Display all valid OpenSky aircraft observations received worldwide, with map markers when positions are available.",
      "Search by callsign, ICAO24 address or country and inspect altitude, ground speed, heading and last observation.",
      "Switch between the Nador map and a world view; refresh a timestamped snapshot on demand.",
      "Keep the explicit demo separate from the live source and show errors when data cannot be refreshed."
    ],
    "flow": [
      "OpenSky / states/all",
      "Dart / validation",
      "Flutter / map and list",
      "Flight details"
    ],
    "learning": "Practised API integration, unit conversion, data validation and mobile layouts with automated tests. The current Flutter version is an improvement after the internship.",
    "scope": "Internship context: one month at Nador El Aroui Airport in August 2024. The Flutter rebuild and screenshots date from December 2026. OpenSky coverage is not exhaustive and this endpoint does not provide commercial routes or airlines. No operational airport deployment is claimed.",
    "previewCaption": "Real screenshot of the current Flutter application using OpenSky observations. Captured in December 2026, after the internship.",
    "technologies": [
      "Flutter", "Dart", "OpenSky API", "OpenStreetMap", "Python"
    ],
    "screenshots": [
      { "src": flightMobile, "portrait": true, "title": "Mobile layout", "alt": "Flutter flight-monitoring app showing live OpenSky positions and a flight list on a narrow screen", "caption": "Real browser capture at mobile width. The source and snapshot time are visible." },
      { "src": flightWorld, "title": "World view and flight details", "alt": "World map of OpenSky aircraft observations with the selected flight details", "caption": "Aircraft are shown as points at world scale. Zoom in to select individual aircraft." }
    ]
  },
  "Sneaks": {
    "slug": "sneaks",
    "context": "MOBILE UI / FLUTTER",
    "goal": "Explore a sneaker-focused mobile interface built with Flutter.",
    "features": [
      "Organize sneaker data, models, images and reusable interface components.",
      "Use custom navigation, typography and animations in a Flutter application."
    ],
    "flow": [
      "Local sneaker data",
      "Dart models",
      "Flutter widgets",
      "Navigation / animations"
    ],
    "learning": "Practise widget composition, visual consistency and mobile navigation.",
    "scope": "A UI learning project with upstream tutorial credits retained in the repository. No payment service or production backend is claimed.",
    "technologies": [
      "Flutter",
      "Dart"
    ]
  },
  "Face Recognition Kotlin": {
  "slug": "face-recognition-kotlin",
  "context": "ACADEMIC PROJECT / 2025 / ANDROID COMPUTER VISION",
  "goal": "Explore a mobile workflow for enrolling a face and comparing a camera observation with locally stored profiles, using a face-processing SDK.",
  "features": [
    "Enrol a face from an imported image, extract its template through FaceSDK and store the profile locally with SQLite.",
    "Process camera frames, detect faces and check the SDK liveness score before comparing templates.",
    "Compare the observed face with enrolled profiles and display the matched profile, similarity, liveness and pose values when thresholds are met.",
    "Configure camera and decision thresholds, remove a profile or clear the local profile list."
  ],
  "flow": [
    "Kotlin / Android camera",
    "FaceSDK / Detection and liveness",
    "Template extraction / Similarity",
    "SQLite / Enrolled profiles"
  ],
  "learning": "Practise native Android development, camera permissions and lifecycle handling, SDK integration, local persistence and threshold-based decisions. Distinguish face detection, template comparison and liveness instead of presenting them as a single accuracy score.",
  "scope": "Academic SDK integration project from 2025. The recognition engine is supplied by FaceSDK; training a proprietary biometric model is not claimed. Upstream accuracy, latency and certification claims have not been independently measured here. The existing portfolio visual is retained as an illustration, not as proof of a new application run.",
  "contributions": [
    "Integrate face-processing SDK calls into a Kotlin Android workflow.",
    "Connect image enrolment and camera comparison to locally stored profiles.",
    "Expose settings, result views and deletion controls in the mobile interface."
  ],
  "improvements": [
    "Evaluate genuine and impostor comparisons with consenting participants; report false acceptance and false rejection at several thresholds.",
    "Measure detection, liveness and comparison latency on identified Android devices, including difficult lighting and head poses.",
    "Test camera permission refusal, empty enrolment, unknown faces, rotation and application pause/resume.",
    "Review profile storage and backup behaviour, add explicit consent and a clear deletion flow before using real biometric data.",
    "Document SDK origin, licence and activation requirements; capture the running app on a test device without publishing face templates or personal profiles."
  ],
  "technologies": [
    "Kotlin",
    "Android",
    "FaceSDK",
    "Camera",
    "SQLite"
  ],
  "previewKind": "visuals",
  "previewMobile": faceMobile,
  "previewAlt": "Explanatory diagram of image enrolment, camera face processing and local template comparison",
  "previewCaption": "New explanatory diagram based on the repository code. It is not an application screenshot and contains no measured accuracy result.",
  "screenshots": [
    {
      "src": faceExisting,
      "title": "Existing mobile interface visual",
      "alt": "Existing portfolio illustration showing enrolment, recognition results and threshold settings",
      "caption": "Original portfolio visual retained at higher resolution. It illustrates the interface; displayed scores are not validated benchmark results."
    }
  ]
},
  "Al Karama": {
  "slug": "al-karama",
  "context": "TWO-MONTH INTERNSHIP / SCHOOL WEBSITE · IMPROVED IN DECEMBER 2026",
  "goal": "Help families discover Al Karama school in Tiznit, its classes and activities, and prepare a pre-enrolment request without creating an account.",
  "features": [
    "Present the school, classes, services and photo gallery with responsive navigation.",
    "Guide families through pre-enrolment: essential information, an editable review, validation and a downloadable receipt.",
    "Validate contact and pre-enrolment requests with PHP and store them in SQLite outside the public site directory."
  ],
  "flow": [
    "HTML / Bootstrap / CSS",
    "JavaScript / Request review",
    "PHP / Server validation",
    "SQLite / Private storage"
  ],
  "learning": "Practise information architecture, mobile layouts, accessible forms, server-side validation and simple data persistence for a school website.",
  "scope": "Two-month internship context. The current improvements and screenshots date from December 2026, after the original internship. This version has no login or administration. Demonstration requests use fictitious data; no email is sent and receipt does not confirm admission.",
  "technologies": [
    "HTML",
    "CSS",
    "Bootstrap",
    "JavaScript",
    "PHP",
    "SQLite"
  ],
  "previewCaption": "Real screenshot of the improved school website, using images from the existing Al Karama site.",
  "screenshots": [
    {
      "src": karamaMobile,
      "title": "A mobile school website",
      "alt": "Al Karama school homepage on a narrow screen",
      "caption": "Responsive presentation and direct access to school information and pre-enrolment.",
      "portrait": true
    },
    {
      "src": karamaServices,
      "title": "Services and activities",
      "alt": "Al Karama services page presenting languages, computing, arts and sport",
      "caption": "Activities grouped clearly so families can discover the school offering."
    },
    {
      "src": karamaRegistration,
      "title": "Pre-enrolment without an account",
      "alt": "Al Karama pre-enrolment form with child and guardian information fields",
      "caption": "A structured request with a review step and receipt. Screenshot of the local demonstration."
    }
  ]
},
  "Hosmony RSE Atlas": {
    "slug": "hosmony-rse-atlas",
    "context": "WEB MAPPING / SUSTAINABILITY",
    "goal": "Centralize sustainability events and key CSR actors in Morocco in a searchable map-based directory.",
    "features": [
      "Search and filter entries by type, region, theme and sector.",
      "Display entries on a Leaflet map and add records stored locally in the browser.",
      "Export filtered results to CSV and mark entries as verified."
    ],
    "flow": [
      "JSON seed / localStorage",
      "React / TypeScript",
      "Search / filters",
      "Leaflet map / CSV"
    ],
    "learning": "Connect geographic visualization, structured filters and browser-side persistence.",
    "scope": "User-added records remain in local browser storage; this is not a shared multi-user database.",
    "technologies": [
      "Next.js",
      "React",
      "TypeScript",
      "Leaflet",
      "Tailwind CSS"
    ]
  },
  "COVID-19 Global Dashboard": {
    "slug": "covid-19-dashboard",
    "context": "DATA VISUALIZATION / PUBLIC DATA",
    "goal": "Make global COVID-19 trends easier to explore through cleaned datasets and interactive visualizations.",
    "features": [
      "Clean and preprocess country and worldwide datasets.",
      "Filter by country and explore time series through a Streamlit dashboard.",
      "Use Plotly charts to compare trends interactively."
    ],
    "flow": [
      "CSV datasets",
      "Python / Pandas",
      "Preprocessing",
      "Streamlit / Plotly"
    ],
    "learning": "Practise data quality checks, time-series exploration and interactive analytics.",
    "scope": "A historical data exploration project, not a live public-health reporting service or medical advice.",
    "technologies": [
      "Python",
      "Pandas",
      "NumPy",
      "Streamlit",
      "Plotly"
    ]
  },
  "House Price Prediction using Machine Learning": {
  "slug": "house-price-prediction",
  "context": "ACADEMIC PROJECT / 2025 · METHODOLOGY IMPROVED IN DECEMBER 2026",
  "goal": "Study how property features relate to prices, compare regression models and explain their prediction errors through a reproducible educational workflow.",
  "features": [
    "Validate the CSV schema, count excluded rows and keep preprocessing inside scikit-learn pipelines.",
    "Compare Linear Regression, Ridge and Random Forest using cross-validation on training data; reserve a separate test set.",
    "Evaluate the selected model against a median-price baseline using MAE, RMSE and R², with observed-versus-predicted and residual charts.",
    "Use Streamlit to import an authorised CSV, inspect results, export a report and try an educational estimate."
  ],
  "flow": [
    "CSV / Schema validation",
    "Train/test split / Grouped addresses",
    "Pipelines / Cross-validation",
    "Test metrics / Streamlit"
  ],
  "learning": "Practise missing-value handling, categorical encoding, data-leakage prevention, model selection and error analysis. Technical checks cover invalid data, training, missing values and an unseen city.",
  "scope": "Academic project from 2025, improved in December 2026. The original house.csv/data.csv file, its source and currency are missing from the repository. New performance on real data remains unverified. Synthetic fixtures are used only for technical tests. No current-market valuation or production deployment is claimed.",
  "previewCaption": "Real screenshot of the Streamlit import interface. No new model score is displayed without the original dataset.",
  "technologies": [
    "Python",
    "Pandas",
    "NumPy",
    "scikit-learn",
    "Matplotlib",
    "Streamlit"
  ],
  "screenshots": [
    {
      "src": houseMobile,
      "title": "A readable mobile interface",
      "alt": "House Price Prediction import interface on a mobile screen",
      "caption": "Real mobile screenshot presenting the data import and evaluation workflow. No synthetic performance is presented.",
      "portrait": true
    }
  ]
},
  "Atelier Stock — SAP CAP": {
    "slug": "atelier-stock-sap-cap",
    "context": "PERSONAL SAP PROJECT / STOCK MANAGEMENT / 2026",
    "goal": "Make daily stock operations simple for a Moroccan pastry-supplies shop, with a clear French/Arabic interface and traceable quantities.",
    "features": [
      "Model products, batches, suppliers and movements in CDS, exposed through read-only OData V4 projections and validated CAP actions.",
      "Receive batches, propose FEFO stock issues, confirm without duplicate deductions and correct stock after a justified physical count.",
      "Separate Viewer and Manager permissions, record movement authors and catalogue changes, and provide verified SQLite backup/restore tools.",
      "Offer a responsive French/Arabic interface with right-to-left layout, four daily actions and an installable PWA; 14 automated scenarios pass."
    ],
    "flow": [
      "French / Arabic PWA",
      "OData V4 / CAP / Node.js",
      "CDS entities / transactions",
      "SQLite locally / PostgreSQL web"
    ],
    "learning": "Practised CDS associations, service projections, CAP handlers, atomic transactions, authorization, persistent request deduplication and database migrations. The PostgreSQL web adapter and Netlify function were tested locally on a dedicated database.",
    "scope": "Personal project with fictional public demonstration data. Real stock onboarding is pending. Hugging Face, Fiori Elements and SAP BTP deployment are not implemented in this application. Android installation uses a PWA, without an APK or Play Store release.",
    "previewCaption": "Dashboard captured from the application using fictional test data. Product and client data from the shop are excluded from the public repository."
  }
};
