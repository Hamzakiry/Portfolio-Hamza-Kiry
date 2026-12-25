import pulseCorpus from "../images/pulse/corpus.png";
import pulseMobile from "../images/pulse/mobile.png";
import segmentsRetail from "../images/retail/segments.png";
import auditRetail from "../images/retail/qualite.png";
import mobileRetail from "../images/retail/mobile.png";
import mobileCovid from "../images/covid/mobile.png";
import stockHome from "../images/atelier-stock-sap-cap/dashboard.png";
import stockArabic from "../images/atelier-stock-sap-cap/arshop.png";
import shopShot from "../images/sneaks/shop.png";
import detailShot from "../images/sneaks/detail.png";
import faceResult from "../images/face-recognition-kotlin/app-result.png";
import faceExisting from "../images/face-recognition-kotlin/app-settings.png";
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
import orkAnalytics1440 from "../images/orkestra/analytics-1440.png";
import orkAnalytics390 from "../images/orkestra/analytics-390.png";
import orkSlots1440 from "../images/orkestra/slots-1440.png";
import orkSlots390 from "../images/orkestra/slots-390.png";
import orkDay from "../images/orkestra/day.webp";
import orkPreview from "../images/orkestra/preview.webp";
import orkMonth from "../images/orkestra/month.webp";
import orkMobile from "../images/orkestra/mobile.webp";
export const projectDetails = {
  "Orkestra AI": {
  "slug": "orkestra-ai",
  "previewAlt": "Weekly dashboard showing planned hours, completed tasks and assistant contributions",
  "context": "PERSONAL PROJECT · LOCAL PROTOTYPE · SIMULATED REPORTS",
  "goal": "I wanted to answer one question each morning. What do I need to do myself, and what can wait? Orkestra keeps my commitments visible while I review new suggestions.",
  "features": [
    "The planner uses deadlines, duration and priority to find the first free slot today or tomorrow. It flags tasks that cannot fit before their deadline.",
    "A Python gateway translates Model Context Protocol (MCP) calls into OData V4 requests. SAP CAP checks the report and stores it in SQLite.",
    "Weekly and monthly charts compare planned hours and completion rates. Users can see which assistant suggestions they scheduled, declined, merged or left pending."
  ],
  "flow": [
    "Assistant reports",
    "Python MCP",
    "SAP CAP · OData V4",
    "SQLite",
    "Personal agenda"
  ],
  "learning": "I split time slots at midnight in Casablanca so a task spanning two days counts once while its minutes are allocated to each day. All 46 local tests passed, including checks for duplicate imports, user isolation and mobile layouts.",
  "scope": "I tested the MCP server locally with SAP CAP and a temporary SQLite database. The examples use simulated reports. SAP BTP deployment is pending environment access. Live Muse sync has yet to be tested.",
  "technologies": [
    "SAP CAP",
    "Node.js",
    "CDS",
    "OData V4",
    "Python",
    "MCP",
    "SQLite",
    "Playwright"
  ],
  "screenshots": [
    {
      "src": orkAnalytics1440,
      "mobile": orkAnalytics390,
      "title": "Activity dashboard",
      "alt": "Weekly dashboard showing planned hours, completed tasks and assistant contributions",
      "caption": "In this test week, 3 of 7 activities are complete (43%). The 9 h 30 shown is scheduled time, not a record of hours worked."
    },
    {
      "src": orkSlots1440,
      "mobile": orkSlots390,
      "title": "Suggested slots",
      "alt": "Two proposed time slots for unfinished tasks, starting at 10:30 and 11:15",
      "caption": "A 45-minute review fits at 10:30, followed by 90 minutes of preparation at 11:15. Each change needs confirmation."
    },
    {
      "src": orkDay,
      "title": "My day",
      "alt": "Daily agenda with four tasks and two proposed actions",
      "caption": "Four tasks are already on the calendar. The two simulated suggestions stay separate until I review them."
    },
    {
      "src": orkPreview,
      "title": "Before and after",
      "alt": "A 30-minute slot before the SAP CAP tests",
      "caption": "The sprint review fits from 9 to 9:30. The 11 am meeting stays in place."
    },
    {
      "src": orkMonth,
      "title": "Month",
      "alt": "Monthly calendar with priority markers",
      "caption": "Select a day to inspect its tasks and spot urgent work across the month."
    },
    {
      "src": orkMobile,
      "title": "Mobile",
      "alt": "Tasks and suggestions on a narrow screen",
      "caption": "At 390 pixels wide, proposals appear below the task list. Each one shows its source and estimated duration."
    }
  ]
},
  "Pulse — Twitter Sentiment Analysis": {
    "slug": "twitter-sentiment-analysis",
    "context": "BIG DATA · NLP · STREAMING",
    "goal": "Which topics attract negative comments? I built two views to distinguish the original annotations from the predictions made during replay.",
    "features": [
      "I found all 1,000 validation IDs in the training file. After removing overlapping IDs, matching normalized texts and empty examples, I retained 67,529 training rows.",
      "With the same TF-IDF features, logistic regression reached a validation macro F1 of 0.583 versus 0.549 for Complement Naive Bayes.",
      "Spark checkpoints preserve progress. Each replayed row has a stable key so MongoDB can update it without creating a duplicate."
    ],
    "flow": [
      "CSV",
      "Kafka",
      "Spark Structured Streaming",
      "MongoDB",
      "Pulse"
    ],
    "learning": "The model struggled most with off-topic messages (F1 of 0.421). My next experiment would include the target brand alongside the text.",
    "scope": "The local demo replays historical data on one machine. I used the validation set to select the model. An independent test is still needed.",
    "technologies": [
      "PySpark",
      "Kafka",
      "MongoDB",
      "Docker Compose",
      "Python",
      "scikit-learn",
      "NLP"
    ],
    "previewAlt": "Pulse sentiment dashboard",
    "previewCaption": "All 1,000 replayed messages were verified in MongoDB.",
    "screenshots": [
      {
        "src": pulseCorpus,
        "title": "Annotated corpus",
        "alt": "Original sentiment labels",
        "caption": "73,824 non-empty texts from 74,682 rows."
      },
      {
        "src": pulseMobile,
        "portrait": true,
        "title": "Topic filter",
        "alt": "Mobile view filtered by Amazon",
        "caption": "The Amazon filter selects 34 messages in this replay."
      }
    ]
  },
  "Retail Big Data Analytics": {
    "slug": "retail-big-data-analytics",
    "context": "DATA ENGINEERING · PERSONAL PROJECT · 2026",
    "goal": "Which markets drive sales, and how often do customers return? Before answering, I checked whether the two UCI Online Retail II spreadsheets covered the same dates.",
    "features": [
      "I matched all 22,523 overlapping lines from 1–9 December 2010, keeping repeated items within a single sheet.",
      "I separated credit notes and corrections before calculating £20.53 million in gross sales across 43 markets.",
      "I compared K-Means models with two, three and four groups using purchase recency, frequency and spending. Two groups achieved the highest silhouette score at 0.627."
    ],
    "flow": [
      "UCI Online Retail II",
      "PySpark / Docker",
      "Parquet / Spark SQL",
      "MLlib / PostgreSQL",
      "Streamlit / Plotly"
    ],
    "learning": "I checked 75 monthly figures independently in Python. For the same monthly row count, Pandas took 0.146 s and Spark took 3.016 s in median warm runs. On this PC, distributed processing added overhead for a small query.",
    "scope": "Two Docker workers ran on one computer. The web demo uses aggregate results only. The full Streamlit app reads PostgreSQL locally. The archive ends on 9 December 2011, so the final month is incomplete.",
    "technologies": [
      "PySpark",
      "Docker",
      "Spark SQL",
      "Parquet",
      "PostgreSQL",
      "MLlib",
      "Streamlit",
      "Plotly"
    ],
    "previewAlt": "Retail Analytics monthly sales dashboard",
    "previewCaption": "Streamlit dashboard with market and period filters. The product ranking covers all markets and dates.",
    "screenshots": [
      {
        "src": segmentsRetail,
        "title": "Customer segmentation",
        "alt": "RFM profiles from MLlib",
        "caption": "Identified customers account for 84.9% of gross sales."
      },
      {
        "src": auditRetail,
        "title": "Data reconciliation",
        "alt": "Breakdown of source records and exclusions",
        "caption": "From the two source sheets to 1,019,654 sales lines."
      }
    ],
    "previewMobile": mobileRetail
  },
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
    "context": "MOBILE · CONTENT-BASED RECOMMENDATIONS",
    "goal": "How can a small shop suggest relevant pairs without an account or other shoppers’ data?",
    "features": [
      "Python encodes the model, category, colour family and price of each pair. Scikit-learn computes an 8 × 8 cosine similarity matrix.",
      "Dart gives each favourite a weight of 2 and the open product a weight of 4. The last five views contribute less as they age, from 1 to 1/5.",
      "The home screen shows up to four suggestions, excluding favourites and pairs in the cart. SQLite keeps the history on the device."
    ],
    "flow": [
      "Product attributes",
      "Cosine similarity",
      "Local ranking",
      "Personalised selection"
    ],
    "learning": "Precomputing similarities keeps the app independent of a server. Adding new shoes requires regenerating the matrix.",
    "scope": "Eight demo products and simulated checkout. Tests cover ranking exclusions and checkout. Recommendation relevance has not been measured with users.",
    "technologies": [
      "Flutter",
      "Dart",
      "Python",
      "scikit-learn",
      "SQLite"
    ],
    "previewPortrait": true,
    "previewAlt": "Sneaks recommendations on Android",
    "previewCaption": "After saving Air Max, the two Zoom models rank first. Both share its running category.",
    "screenshots": [
      {
        "src": shopShot,
        "portrait": true,
        "title": "Before the first favourite",
        "alt": "Initial Nike catalogue in Sneaks",
        "caption": "The shop opens with the full catalogue. Tap a heart to personalise it."
      },
      {
        "src": detailShot,
        "portrait": true,
        "title": "Similar pairs",
        "alt": "Sneaks product sheet with available sizes",
        "caption": "Opening a product gives it the strongest individual weight in the ranking."
      }
    ]
  },
  "Face Recognition Kotlin": {
  "slug": "face-recognition-kotlin",
  "context": "ACADEMIC PROJECT / 2025 · ANDROID IMPROVEMENTS / DECEMBER 2026",
  "goal": "Build a clearer Android face-comparison workflow with locally encrypted profiles and explicit decision states, using a third-party SDK.",
  "features": [
    "Import a single-face photo after consent, assign a profile alias and encrypt the cropped image and template with AES-GCM and Android Keystore.",
    "Handle camera permission refusal, pause/resume and concurrent processing; display no face, multiple faces, insufficient liveness or unknown profile states.",
    "Require three consecutive observations of the same matching profile and validate finite similarity and liveness thresholds between 0 and 1.",
    "Confirm deletion, migrate existing profiles without destructive upgrades and provide a scrolling result screen with scores and per-frame processing time."
  ],
  "flow": [
    "Consent / Photo import",
    "FaceSDK / Camera processing",
    "Thresholds / Three observations",
    "AES-GCM / Android Keystore / SQLite"
  ],
  "learning": "Practise Android lifecycle handling, background image processing, encrypted local persistence, migration testing and separation of SDK scores from measured biometric performance.",
  "scope": "Academic project from 2025, improved in December 2026. FaceSDK supplies the biometric engine. Compilation, four decision tests, three Android storage tests and three evaluation-tool tests passed. The author supplied real phone screenshots showing an enrolled profile and a camera match. This demonstrates one successful run, not a biometric accuracy benchmark or validation across devices and conditions.",
  "contributions": [
    "Implement explicit decision logic, safe threshold parsing and consecutive-match confirmation.",
    "Add encrypted profile storage, transactional migration and confirmed deletion.",
    "Write focused Kotlin, Android Keystore/SQLite and Python evaluation tests; document device-validation limits."
  ],
  "improvements": [
    "Extend phone testing across permission refusal, lighting, glasses, unknown faces and pause/resume.",
    "Collect private trials with consenting participants and separate threshold tuning from final evaluation; report FAR and FRR using the supplied CSV analysis tool.",
    "Document the phone model and Android version, then measure complete recognition latency across repeated trials."
  ],
  "technologies": [
    "Kotlin",
    "Android",
    "FaceSDK",
    "SQLite",
    "Android Keystore",
    "AES-GCM",
    "JUnit",
    "Python"
  ]
,
  "previewPortrait": true,
  "previewAlt": "Real phone screenshot of the improved application home screen with enrolment and comparison enabled and one saved profile",
  "previewCaption": "Original phone screenshot supplied by the project author in December 2026: one enrolled profile and active enrolment, comparison and settings controls.",
  "screenshots": [
    {
      "src": faceResult,
      "portrait": true,
      "title": "Camera recognition on the author’s phone",
      "alt": "Real phone screenshot showing the enrolled face, the camera face and a matched profile, with similarity, liveness and processing time",
      "caption": "Original phone screenshot supplied by the author: a successful comparison in this trial. Similarity 0.917 and liveness 0.818 are SDK scores; 576 ms is the displayed processing time for this observation, not an overall benchmark."
    },
    {
      "src": faceExisting,
      "portrait": true,
      "title": "Application settings on Android",
      "alt": "Real screenshot of camera lens, liveness level and similarity threshold settings in the improved Android application",
      "caption": "Original phone screenshot supplied by the author. The displayed liveness and similarity thresholds are configuration values, not measured accuracy."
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
  "COVID-19 Global Dashboard": {
    "slug": "covid-19-dashboard",
    "context": "DATA ANALYSIS · HISTORICAL SERIES · 2020–2022",
    "goal": "How can two countries be compared on exactly the same dates? I extended my single-country Streamlit exploration with a browser comparison using the same CSV archive.",
    "features": [
      "Check 816 dates per territory with Pandas. The source contains no duplicate country-date pairs or missing values in the selected fields.",
      "Keep the first observation and each month’s final available total. Summing daily cumulative counts would count the same cases repeatedly.",
      "Switch between confirmed cases and reported deaths. Move the date slider to read both totals, then export all observations for the selected period."
    ],
    "flow": [
      "Daily CSV",
      "Pandas checks",
      "Monthly snapshots",
      "Interactive chart and CSV"
    ],
    "learning": "I traced the exported values back to the source rows. I excluded recoveries because all 198 territories report zero in the last snapshot, which cannot establish that no one recovered.",
    "scope": "The archive runs from 22 January 2020 to 16 April 2022. Raw totals are sensitive to population size, reporting and testing practices. The original app uses Streamlit and Plotly. The portfolio demo runs in JavaScript with SVG.",
    "technologies": [
      "Python",
      "Pandas",
      "Streamlit",
      "Plotly",
      "JavaScript",
      "SVG"
    ],
    "previewAlt": "Confirmed cases in Morocco and Tunisia over time",
    "previewCaption": "Desktop comparison of cumulative counts across the available archive.",
    "screenshots": [
      {
        "src": mobileCovid,
        "portrait": true,
        "title": "Inspect a date on mobile",
        "alt": "Morocco and Algeria in November 2021",
        "caption": "The cursor selects 30 November while the chart keeps the full year in view."
      }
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
    "context": "PERSONAL PROJECT · SELF-DIRECTED SAP LEARNING · 2026",
    "goal": "A pastry supply shop needs to know what to reorder and which batch to use first. I connected both decisions to the same stock records.",
    "features": [
      "Compare quantities with reorder thresholds, keeping kilograms and individual items separate.",
      "Apply first-expired, first-out (FEFO) to eligible batches and let the manager review the proposal.",
      "Record the operator and reason for inventory corrections so discrepancies can be traced."
    ],
    "flow": [
      "French and Arabic PWA",
      "OData V4 / SAP CAP",
      "CDS model and transactions",
      "SQLite / PostgreSQL"
    ],
    "learning": "As an AI and Big Data student, I wanted to understand how reliable business data is produced. I learned SAP Cloud Application Programming Model (CAP) independently by following a stock movement from the mobile screen to the database.",
    "contributions": [
      "Model products, suppliers, batches and movements in CDS and expose read-only views through OData V4.",
      "Use a CAP transaction to update quantities and log the movement together. A persistent request ID prevents a second deduction on retry.",
      "Adapt the mobile layout for right-to-left Arabic and enforce separate viewer and manager permissions."
    ],
    "scope": "22 automated tests passed locally, covering expiry, duplicate requests, permissions and recovery. The web demo uses fictional data on Netlify and PostgreSQL. SAP BTP deployment remains a future step.",
    "previewAlt": "Stock charts by unit and reorder threshold",
    "previewCaption": "Three of five products fall below their thresholds in this demo. The dashboard separates weights from unit counts.",
    "screenshots": [
      {
        "src": stockHome,
        "title": "Daily operations",
        "alt": "French stock dashboard",
        "caption": "Check, receive, issue or count stock from the home screen."
      },
      {
        "src": stockArabic,
        "portrait": true,
        "title": "Arabic on mobile",
        "alt": "Right-to-left mobile dashboard",
        "caption": "The same actions and alerts are available in a right-to-left layout."
      }
    ]
  }
};
