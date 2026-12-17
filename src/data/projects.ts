import type { Project, ProjectFilter } from "@/types";

/**
 * Portfolio projects.
 *
 * Content rules (from the project brief):
 * - Only features verifiable in source code or confirmed by the author.
 * - No invented metrics, deployments or production claims.
 * - "explored" = studied academically; "future" = planned, not implemented.
 *
 * To add a project: append an object below. Its page is generated from
 * `slug` automatically (see app/[lang]/projects/[slug]/page.tsx).
 */
export const projects: Project[] = [
  /* ---------------------------------------------------------------- */
  {
    slug: "rag-agentic-ai",
    number: "01",
    title: "RAG & Agentic AI Systems",
    category: { en: "Generative AI / NLP", fr: "IA générative / NLP" },
    filters: ["genai", "ai"],
    status: "public-repo",
    githubUrl: "https://github.com/wassimsioud/gestion-catalogue",
    summary: {
      en: "Retrieval-Augmented Generation and Agentic RAG: an LLM agent that answers customer questions by calling a document-retrieval tool and a product-data tool, each exposed by its own MCP server.",
      fr: "RAG et RAG agentique : un agent LLM qui répond aux questions des clients en appelant un outil de recherche documentaire et un outil de données produits, chacun exposé par son propre serveur MCP.",
    },
    flow: ["Ingest", "Chunk", "Embed", "Retrieve", "Agent + MCP"],
    technologies: [
      "Spring AI",
      "MCP",
      "Ollama",
      "nomic-embed-text",
      "Google Gemini",
      "Vector Search",
      "Java",
      "Python",
      "LangChain",
      "LangGraph",
    ],
    overview: {
      en: "An exploration of Retrieval-Augmented Generation and Agentic RAG, built to retrieve contextual information and interact with external capabilities. The implemented system — inside the gestion-catalogue repository — is a customer-service assistant for a shop: an LLM agent decides when to search policy documents (returns, delivery, warranty, terms of sale) and when to query live product data, with both capabilities served over the Model Context Protocol.",
      fr: "Une exploration du RAG et du RAG agentique, conçue pour récupérer des informations contextuelles et interagir avec des capacités externes. Le système implémenté — dans le dépôt gestion-catalogue — est un assistant de service client pour une boutique : un agent LLM décide quand chercher dans les documents de politique (retours, livraison, garantie, CGV) et quand interroger les données produits, les deux capacités étant servies via le Model Context Protocol.",
    },
    problem: {
      en: "A plain LLM cannot answer questions about a specific shop: it does not know its return policy, its delivery terms or its current stock, and it will invent an answer if asked. The information lives in two very different places — unstructured documents (PDF and text) and a relational database — and some questions need both.",
      fr: "Un LLM seul ne peut pas répondre aux questions propres à une boutique : il ne connaît ni sa politique de retour, ni ses conditions de livraison, ni son stock, et il invente une réponse si on l'interroge. L'information se trouve à deux endroits très différents — des documents non structurés (PDF et texte) et une base relationnelle — et certaines questions nécessitent les deux.",
    },
    objectives: {
      en: [
        "Ground answers in the shop's own documents instead of the model's training data.",
        "Let the model reach live product data through tools rather than through the prompt.",
        "Decouple each capability behind a standard protocol (MCP) so it can be reused by other clients.",
        "Refuse to answer when no tool returns the information.",
      ],
      fr: [
        "Ancrer les réponses dans les documents de la boutique plutôt que dans les données d'entraînement du modèle.",
        "Permettre au modèle d'accéder aux données produits via des outils plutôt que via le prompt.",
        "Découpler chaque capacité derrière un protocole standard (MCP) réutilisable par d'autres clients.",
        "Refuser de répondre lorsqu'aucun outil ne fournit l'information.",
      ],
    },
    architecture: {
      intro: {
        en: "Three Spring Boot services. The knowledge server indexes documents at start-up and exposes a semantic-search tool; the product server exposes database tools; the main application hosts the agent, which connects to both as an MCP client.",
        fr: "Trois services Spring Boot. Le serveur de connaissances indexe les documents au démarrage et expose un outil de recherche sémantique ; le serveur produits expose des outils sur la base de données ; l'application principale héberge l'agent, client MCP des deux serveurs.",
      },
      stages: [
        {
          label: { en: "Ingestion", fr: "Ingestion" },
          nodes: [
            { name: "TextReader / PagePdfDocumentReader", detail: { en: "Loads 3 text files and 1 PDF", fr: "Charge 3 fichiers texte et 1 PDF" } },
            { name: "TokenTextSplitter", detail: { en: "Chunks of 100 tokens", fr: "Segments de 100 tokens" } },
          ],
        },
        {
          label: { en: "Indexing", fr: "Indexation" },
          nodes: [
            { name: "Ollama · nomic-embed-text", detail: { en: "Embedding generation", fr: "Génération des embeddings" } },
            { name: "SimpleVectorStore", detail: { en: "In-memory vector index", fr: "Index vectoriel en mémoire" } },
          ],
        },
        {
          label: { en: "MCP tools", fr: "Outils MCP" },
          nodes: [
            { name: "searchKnowledgeBase", detail: { en: "Top-5, similarity ≥ 0.5 · port 9091", fr: "Top 5, similarité ≥ 0,5 · port 9091" } },
            { name: "getProducts · getStatistique · addProduct", detail: { en: "MySQL via JPA · port 9090", fr: "MySQL via JPA · port 9090" } },
          ],
        },
        {
          label: { en: "Agent", fr: "Agent" },
          nodes: [
            { name: "Spring AI ChatClient", detail: { en: "Gemini, chat memory, tool calling", fr: "Gemini, mémoire de conversation, appel d'outils" } },
            { name: "GET /agent", detail: { en: "Web chat interface", fr: "Interface de discussion web" } },
          ],
        },
      ],
    },
    implementation: {
      en: [
        "Document processing: at start-up an ingestion service reads the shop's warranty, delivery and returns policies (text) and its terms of sale (PDF, page by page).",
        "Chunking: documents are split with a token-based splitter into 100-token chunks before indexing.",
        "Embedding generation: chunks are embedded locally with the nomic-embed-text model served by Ollama.",
        "Semantic retrieval: an MCP tool, searchKnowledgeBase, runs a similarity search (top-5, threshold 0.5) and returns the matching passages as context.",
        "Agentic workflow: the agent's system prompt describes two tool families — product tools (price, stock, category) and the document tool — and instructs it to call several tools when a question needs several facts, to answer greetings without tools, and to reply \"I don't know\" rather than invent.",
        "MCP integration: the main application uses Spring AI's MCP client over streamable HTTP to connect to both servers and exposes their tools to the LLM.",
        "Conversation memory: a message-memory advisor keeps context between turns.",
        "Error handling: provider rate-limit errors (HTTP 429) are turned into a readable message instead of a server error.",
      ],
      fr: [
        "Traitement des documents : au démarrage, un service d'ingestion lit les politiques de garantie, de livraison et de retour (texte) et les CGV (PDF, page par page).",
        "Découpage : les documents sont segmentés en blocs de 100 tokens avant indexation.",
        "Génération d'embeddings : les segments sont vectorisés localement avec le modèle nomic-embed-text servi par Ollama.",
        "Recherche sémantique : un outil MCP, searchKnowledgeBase, effectue une recherche par similarité (top 5, seuil 0,5) et renvoie les passages pertinents comme contexte.",
        "Workflow agentique : le prompt système décrit deux familles d'outils — produits (prix, stock, catégorie) et documents — et demande à l'agent d'appeler plusieurs outils si nécessaire, de répondre aux salutations sans outil et de dire « Je ne sais pas » plutôt que d'inventer.",
        "Intégration MCP : l'application principale utilise le client MCP de Spring AI en HTTP streamable pour se connecter aux deux serveurs et exposer leurs outils au LLM.",
        "Mémoire de conversation : un advisor de mémoire conserve le contexte entre les échanges.",
        "Gestion des erreurs : les erreurs de limite de débit du fournisseur (HTTP 429) sont converties en message lisible plutôt qu'en erreur serveur.",
      ],
    },
    explored: {
      en: [
        "LangChain and LangGraph in Python for RAG pipelines and graph-based agent workflows.",
        "Agentic RAG patterns where the agent decides whether and how to retrieve.",
        "Persistent vector databases as a replacement for the in-memory store.",
      ],
      fr: [
        "LangChain et LangGraph en Python pour les pipelines RAG et les workflows d'agents en graphe.",
        "Les patterns de RAG agentique où l'agent décide s'il doit chercher et comment.",
        "Les bases vectorielles persistantes en remplacement du stockage en mémoire.",
      ],
    },
    challenges: {
      en: [
        "Choosing chunk size and similarity threshold: small chunks keep passages precise, but a threshold set too high returns no context at all.",
        "Tool selection: the tool descriptions must state clearly what each one does not contain (the document tool has no prices or stock), or the model calls the wrong one.",
        "Running three services plus a local embedding model and keeping their ports and connections consistent.",
        "Handling the rate limits of a hosted LLM API gracefully.",
      ],
      fr: [
        "Choisir la taille des segments et le seuil de similarité : des segments courts restent précis, mais un seuil trop élevé ne renvoie aucun contexte.",
        "Sélection des outils : les descriptions doivent préciser ce que chaque outil ne contient pas (l'outil documentaire n'a ni prix ni stock), sinon le modèle se trompe d'outil.",
        "Faire tourner trois services et un modèle d'embedding local en gardant ports et connexions cohérents.",
        "Gérer proprement les limites de débit d'une API LLM hébergée.",
      ],
    },
    results: {
      en: [
        "A working agent that combines document retrieval and database tools in one conversation.",
        "Two reusable MCP servers that any MCP-compatible client can connect to.",
        "Local embeddings with Ollama, so documents are indexed without sending them to a third-party embedding API.",
        "No production deployment or formal evaluation benchmark yet — this is a learning and demonstration system.",
      ],
      fr: [
        "Un agent fonctionnel qui combine recherche documentaire et outils de base de données dans une même conversation.",
        "Deux serveurs MCP réutilisables par n'importe quel client compatible MCP.",
        "Des embeddings locaux avec Ollama : les documents sont indexés sans passer par une API d'embedding tierce.",
        "Pas encore de déploiement en production ni d'évaluation formelle — il s'agit d'un système d'apprentissage et de démonstration.",
      ],
    },
    evidence: {
      en: "Implemented features are verified in the source of the gestion-catalogue repository (Java / Spring AI). LangChain and LangGraph work is listed under \"explored\" because it is not part of that repository.",
      fr: "Les fonctionnalités implémentées sont vérifiables dans le code du dépôt gestion-catalogue (Java / Spring AI). Le travail avec LangChain et LangGraph figure dans « exploré » car il ne fait pas partie de ce dépôt.",
    },
    relatedSlugs: ["gestion-catalogue"],
  },

  /* ---------------------------------------------------------------- */
  {
    slug: "data-warehouse-etl",
    number: "02",
    title: "Sales Data Warehouse & ETL Pipeline",
    category: { en: "Data Engineering", fr: "Data Engineering" },
    filters: ["data"],
    status: "public-repo",
    githubUrl: "https://github.com/wassimsioud/sales-data-warehouse",
    summary: {
      en: "A structured pipeline that turns raw CRM and ERP data into an analytics-ready star schema, following a Bronze / Silver / Gold architecture, with KPI dashboards on top.",
      fr: "Un pipeline structuré qui transforme des données brutes CRM et ERP en schéma en étoile prêt pour l'analyse, selon une architecture Bronze / Silver / Gold, avec des tableaux de bord KPI.",
    },
    flow: ["Bronze", "Silver", "Gold", "KPIs"],
    technologies: ["Python", "PostgreSQL", "SQL", "pygrametl", "Pandas", "Matplotlib"],
    overview: {
      en: "An implementation of a structured data-processing pipeline designed to transform raw business data into organized, analytics-ready datasets. Six source tables from two systems (CRM and ERP) are cleaned, integrated and modelled as a star schema in PostgreSQL, then used to generate sales KPI dashboards.",
      fr: "Implémentation d'un pipeline de traitement de données structuré, conçu pour transformer des données métier brutes en jeux de données organisés et prêts pour l'analyse. Six tables sources issues de deux systèmes (CRM et ERP) sont nettoyées, intégrées et modélisées en schéma en étoile dans PostgreSQL, puis utilisées pour générer des tableaux de bord KPI.",
    },
    problem: {
      en: "Business data spread across a CRM and an ERP is inconsistent: duplicate customers, codes instead of labels, dates stored as integers, and sales amounts that do not match quantity × price. Analysing it directly gives wrong numbers.",
      fr: "Les données réparties entre un CRM et un ERP sont incohérentes : clients en double, codes au lieu de libellés, dates stockées comme entiers et montants de ventes qui ne correspondent pas à quantité × prix. Les analyser directement donne des chiffres faux.",
    },
    objectives: {
      en: [
        "Keep raw data untouched and auditable in a Bronze layer.",
        "Clean and standardise every source in a Silver layer.",
        "Expose a business-ready star schema in a Gold layer.",
        "Produce KPI dashboards from the Gold layer only.",
      ],
      fr: [
        "Conserver les données brutes intactes et traçables dans une couche Bronze.",
        "Nettoyer et standardiser chaque source dans une couche Silver.",
        "Exposer un schéma en étoile prêt pour le métier dans une couche Gold.",
        "Produire des tableaux de bord KPI uniquement à partir de la couche Gold.",
      ],
    },
    architecture: {
      intro: {
        en: "A medallion architecture: each layer is a separate PostgreSQL schema, and each step reads only from the layer before it.",
        fr: "Une architecture en médaillon : chaque couche est un schéma PostgreSQL distinct, et chaque étape ne lit que la couche précédente.",
      },
      stages: [
        {
          label: { en: "Bronze — raw", fr: "Bronze — brut" },
          nodes: [
            { name: "CRM", detail: { en: "Customers, products, sales details", fr: "Clients, produits, détails des ventes" } },
            { name: "ERP", detail: { en: "Demographics, locations, categories", fr: "Démographie, localisation, catégories" } },
          ],
        },
        {
          label: { en: "Silver — cleaned", fr: "Silver — nettoyé" },
          nodes: [
            { name: "6 silver tables", detail: { en: "Deduplicated, standardised, typed", fr: "Dédoublonnées, standardisées, typées" } },
          ],
        },
        {
          label: { en: "Gold — star schema", fr: "Gold — schéma en étoile" },
          nodes: [
            { name: "dim_customers · dim_products", detail: { en: "Surrogate keys via pygrametl", fr: "Clés de substitution via pygrametl" } },
            { name: "fact_sales", detail: { en: "Quantity, amount, price", fr: "Quantité, montant, prix" } },
          ],
        },
        {
          label: { en: "Analytics", fr: "Analyse" },
          nodes: [
            { name: "KPI dashboards", detail: { en: "Pandas + Matplotlib", fr: "Pandas + Matplotlib" } },
          ],
        },
      ],
    },
    implementation: {
      en: [
        "Bronze layer — raw data ingestion: CRM and ERP tables are kept as delivered, so every later result can be traced back to its source.",
        "Silver layer — cleaning and transformation: customers are deduplicated, names trimmed, gender and marital-status codes mapped to readable values, and YYYYMMDD integers parsed into dates.",
        "Business rules: a sales amount that is missing, negative or different from quantity × price is recomputed; a missing price is derived from amount ÷ quantity.",
        "Gold layer — business-ready data: pygrametl Dimension and FactTable objects load the dimensions with surrogate keys, then the fact table resolves those keys through lookups.",
        "Orchestration: a single etl_pipeline.py runs Silver then Gold, recreating and truncating tables so runs are repeatable.",
        "Analytics: a dashboard script queries the Gold layer and exports KPI charts — sales by category, country, product line, gender and marital status, sales over time, top products and top customers.",
      ],
      fr: [
        "Couche Bronze — ingestion brute : les tables CRM et ERP sont conservées telles quelles, pour que chaque résultat reste traçable jusqu'à sa source.",
        "Couche Silver — nettoyage et transformation : dédoublonnage des clients, nettoyage des noms, codes de genre et de situation familiale convertis en libellés, entiers AAAAMMJJ convertis en dates.",
        "Règles métier : un montant de vente absent, négatif ou différent de quantité × prix est recalculé ; un prix manquant est déduit de montant ÷ quantité.",
        "Couche Gold — données métier : les objets Dimension et FactTable de pygrametl chargent les dimensions avec des clés de substitution, puis la table de faits résout ces clés par lookup.",
        "Orchestration : un unique etl_pipeline.py exécute Silver puis Gold, en recréant et vidant les tables pour des exécutions reproductibles.",
        "Analyse : un script interroge la couche Gold et exporte des graphiques KPI — ventes par catégorie, pays, gamme, genre et situation familiale, évolution dans le temps, meilleurs produits et meilleurs clients.",
      ],
    },
    challenges: {
      en: [
        "Data quality: deciding, rule by rule, when to correct a value and when to reject it — for example recomputing inconsistent sales amounts.",
        "Integrating two systems that identify the same customer and product with different keys.",
        "Keeping stages separate so a cleaning bug can be fixed in Silver without touching raw data.",
      ],
      fr: [
        "Qualité des données : décider, règle par règle, quand corriger une valeur et quand la rejeter — par exemple recalculer des montants incohérents.",
        "Intégrer deux systèmes qui identifient le même client et le même produit avec des clés différentes.",
        "Garder les étapes séparées pour corriger un bug de nettoyage dans Silver sans toucher aux données brutes.",
      ],
    },
    results: {
      en: [
        "A repeatable pipeline from six raw source tables to one fact table and two dimensions.",
        "Eight KPI charts plus a summary dashboard generated from the Gold layer.",
        "A clear separation of processing stages that makes data-quality rules explicit and testable.",
      ],
      fr: [
        "Un pipeline reproductible, de six tables sources brutes à une table de faits et deux dimensions.",
        "Huit graphiques KPI et un tableau de bord de synthèse générés depuis la couche Gold.",
        "Une séparation claire des étapes qui rend les règles de qualité explicites et testables.",
      ],
    },
  },

  /* ---------------------------------------------------------------- */
  {
    slug: "ocr-image-to-text",
    number: "03",
    title: "OCR Image-to-Text Application",
    category: { en: "Artificial Intelligence / Computer Vision", fr: "Intelligence Artificielle / Vision par ordinateur" },
    filters: ["ai", "web"],
    status: "private-repo",
    summary: {
      en: "An OCR application designed to extract textual information from images through an AI-powered backend.",
      fr: "Une application OCR conçue pour extraire le texte d'images grâce à un backend fondé sur l'IA.",
    },
    flow: ["Upload", "Django API", "Pytesseract", "Text"],
    technologies: ["Python", "Django", "Pytesseract", "Angular"],
    overview: {
      en: "A web application in which a user uploads an image and receives the text it contains. A Django backend runs optical character recognition with Pytesseract, and an Angular frontend handles the upload and displays the extracted text.",
      fr: "Une application web où l'utilisateur téléverse une image et récupère le texte qu'elle contient. Un backend Django effectue la reconnaissance optique de caractères avec Pytesseract, et un frontend Angular gère le téléversement et affiche le texte extrait.",
    },
    problem: {
      en: "Text locked inside images — scans, photos of documents — cannot be searched, copied or processed. Retyping it by hand is slow and error-prone.",
      fr: "Le texte contenu dans des images — scans, photos de documents — ne peut être ni recherché, ni copié, ni traité. Le ressaisir à la main est lent et source d'erreurs.",
    },
    objectives: {
      en: [
        "Accept image uploads from a web interface.",
        "Extract text on the server with an OCR engine.",
        "Return and display the text so it can be reused.",
      ],
      fr: [
        "Accepter le téléversement d'images depuis une interface web.",
        "Extraire le texte côté serveur avec un moteur OCR.",
        "Renvoyer et afficher le texte pour qu'il soit réutilisable.",
      ],
    },
    architecture: {
      intro: {
        en: "A classic client–server split: the Angular client never runs OCR itself; it sends the image to a Django API that owns the processing.",
        fr: "Une séparation client–serveur classique : le client Angular n'exécute pas l'OCR ; il envoie l'image à une API Django qui gère le traitement.",
      },
      stages: [
        {
          label: { en: "Client", fr: "Client" },
          nodes: [{ name: "Angular", detail: { en: "Upload form, result view", fr: "Formulaire d'envoi, affichage du résultat" } }],
        },
        {
          label: { en: "API", fr: "API" },
          nodes: [{ name: "Django", detail: { en: "Receives and validates the image", fr: "Reçoit et valide l'image" } }],
        },
        {
          label: { en: "OCR", fr: "OCR" },
          nodes: [{ name: "Pytesseract", detail: { en: "Tesseract OCR engine", fr: "Moteur OCR Tesseract" } }],
        },
        {
          label: { en: "Output", fr: "Sortie" },
          nodes: [{ name: "Extracted text", detail: { en: "Returned to the interface", fr: "Renvoyé à l'interface" } }],
        },
      ],
    },
    implementation: {
      en: [
        "Image upload from the Angular interface to the Django backend.",
        "Text extraction with Pytesseract, the Python wrapper for the Tesseract OCR engine.",
        "Presentation of the extracted text in the web interface.",
        "Arabic OCR was explored as an additional capability; it is not presented as production-level accuracy.",
      ],
      fr: [
        "Téléversement d'images depuis l'interface Angular vers le backend Django.",
        "Extraction du texte avec Pytesseract, l'interface Python du moteur OCR Tesseract.",
        "Affichage du texte extrait dans l'interface web.",
        "L'OCR de l'arabe a été exploré comme capacité supplémentaire ; il n'est pas présenté comme ayant une précision de niveau production.",
      ],
    },
    challenges: {
      en: [
        "OCR quality depends heavily on image quality: resolution, contrast and skew all affect results.",
        "Right-to-left Arabic script with connected letters is much harder for OCR than Latin text.",
      ],
      fr: [
        "La qualité de l'OCR dépend fortement de l'image : résolution, contraste et inclinaison influent sur le résultat.",
        "L'écriture arabe, de droite à gauche et aux lettres liées, est bien plus difficile pour l'OCR que l'alphabet latin.",
      ],
    },
    results: {
      en: [
        "A working upload-to-text flow across an Angular frontend and a Django backend.",
        "Hands-on experience with the limits of OCR on multilingual content.",
      ],
      fr: [
        "Un parcours fonctionnel de l'envoi de l'image jusqu'au texte, entre un frontend Angular et un backend Django.",
        "Une expérience concrète des limites de l'OCR sur du contenu multilingue.",
      ],
    },
  },

  /* ---------------------------------------------------------------- */
  {
    slug: "gestion-catalogue",
    number: "04",
    title: "Gestion Catalogue",
    category: { en: "Software Engineering / Web Application", fr: "Génie logiciel / Application web" },
    filters: ["web", "genai"],
    status: "public-repo",
    githubUrl: "https://github.com/wassimsioud/gestion-catalogue",
    summary: {
      en: "A product catalogue application in Spring Boot: layered REST API over MySQL, plus an AI assistant that manages and queries the catalogue through MCP servers.",
      fr: "Une application de gestion de catalogue en Spring Boot : API REST en couches sur MySQL, et un assistant IA qui consulte et gère le catalogue via des serveurs MCP.",
    },
    flow: ["REST API", "Service", "JPA", "MySQL", "MCP"],
    technologies: ["Java 17", "Spring Boot", "Spring Data JPA", "MySQL", "Spring AI", "MCP", "OpenAPI", "Lombok", "Maven"],
    overview: {
      en: "A catalogue management application demonstrating software development and application architecture skills. It is split into three Maven modules: the main application (REST API, web chat page, MCP client), an MCP server for products and categories, and an MCP knowledge server for retrieval over shop documents.",
      fr: "Une application de gestion de catalogue qui illustre des compétences en développement logiciel et en architecture applicative. Elle est découpée en trois modules Maven : l'application principale (API REST, page de discussion web, client MCP), un serveur MCP pour les produits et catégories, et un serveur MCP de connaissances pour la recherche dans les documents de la boutique.",
    },
    problem: {
      en: "A catalogue has to be manageable both by developers through an API and by non-technical users who would rather ask questions in plain language — without duplicating business logic between the two.",
      fr: "Un catalogue doit être gérable à la fois par des développeurs via une API et par des utilisateurs non techniques qui préfèrent poser des questions en langage naturel — sans dupliquer la logique métier entre les deux.",
    },
    objectives: {
      en: [
        "Build a clean layered architecture: controllers, service interfaces, repositories, entities.",
        "Expose full CRUD for products and categories through a documented REST API.",
        "Reuse the same data through MCP tools so an LLM agent can operate on the catalogue.",
      ],
      fr: [
        "Construire une architecture en couches propre : contrôleurs, interfaces de services, repositories, entités.",
        "Exposer un CRUD complet des produits et catégories via une API REST documentée.",
        "Réutiliser les mêmes données via des outils MCP pour qu'un agent LLM puisse agir sur le catalogue.",
      ],
    },
    architecture: {
      intro: {
        en: "The REST API and the AI assistant share the same MySQL database and entity model; the assistant reaches the data only through MCP tools.",
        fr: "L'API REST et l'assistant IA partagent la même base MySQL et le même modèle d'entités ; l'assistant n'accède aux données qu'au travers d'outils MCP.",
      },
      stages: [
        {
          label: { en: "Interfaces", fr: "Interfaces" },
          nodes: [
            { name: "REST controllers", detail: { en: "/api/produits, /categories", fr: "/api/produits, /categories" } },
            { name: "Chat page + /agent", detail: { en: "Natural-language access", fr: "Accès en langage naturel" } },
          ],
        },
        {
          label: { en: "Business layer", fr: "Couche métier" },
          nodes: [
            { name: "IServiceProduit / IServiceCategorie", detail: { en: "Service interfaces + implementations", fr: "Interfaces de services + implémentations" } },
            { name: "MCP tools", detail: { en: "Products, statistics, add product", fr: "Produits, statistiques, ajout de produit" } },
          ],
        },
        {
          label: { en: "Persistence", fr: "Persistance" },
          nodes: [
            { name: "Spring Data JPA", detail: { en: "Produit ⟶ Categorie (many-to-one)", fr: "Produit ⟶ Categorie (plusieurs-à-un)" } },
            { name: "MySQL", detail: { en: "Schema managed by Hibernate", fr: "Schéma géré par Hibernate" } },
          ],
        },
      ],
    },
    implementation: {
      en: [
        "Product endpoints: list, get by id, keyword filter, create, update and delete (GET/POST/PUT/DELETE under /api/produits).",
        "Category endpoints: list, get by id, create and delete.",
        "JPA entities with a many-to-one relation from product to category; Lombok removes boilerplate.",
        "OpenAPI / Swagger UI documentation through springdoc.",
        "Secrets (database password, LLM API key) read from environment variables, not committed.",
        "MCP product server exposing getProduct, getProducts, getStatistique (count, average price, cheapest and most expensive product) and addProduct with input validation.",
        "A lightweight HTML chat page calling the /agent endpoint.",
      ],
      fr: [
        "Endpoints produits : liste, recherche par id, filtre par mot-clé, création, modification et suppression (GET/POST/PUT/DELETE sous /api/produits).",
        "Endpoints catégories : liste, recherche par id, création et suppression.",
        "Entités JPA avec une relation plusieurs-à-un du produit vers la catégorie ; Lombok supprime le code répétitif.",
        "Documentation OpenAPI / Swagger UI via springdoc.",
        "Secrets (mot de passe de la base, clé d'API LLM) lus depuis des variables d'environnement, jamais versionnés.",
        "Serveur MCP produits exposant getProduct, getProducts, getStatistique (nombre, prix moyen, produit le moins et le plus cher) et addProduct avec validation des entrées.",
        "Une page HTML de discussion légère qui appelle l'endpoint /agent.",
      ],
    },
    challenges: {
      en: [
        "Avoiding serialization loops in the bidirectional product–category relation.",
        "Keeping MCP tool inputs safe: the addProduct tool validates price, quantity and category before writing.",
        "Coordinating three Spring Boot applications that must start in the right order.",
      ],
      fr: [
        "Éviter les boucles de sérialisation dans la relation bidirectionnelle produit–catégorie.",
        "Sécuriser les entrées des outils MCP : addProduct valide le prix, la quantité et la catégorie avant d'écrire.",
        "Coordonner trois applications Spring Boot qui doivent démarrer dans le bon ordre.",
      ],
    },
    results: {
      en: [
        "A documented REST API with full CRUD for products.",
        "The same catalogue usable from code and from a conversational assistant.",
        "Source code public on GitHub, with setup instructions for running locally.",
      ],
      fr: [
        "Une API REST documentée avec un CRUD complet sur les produits.",
        "Le même catalogue utilisable depuis le code et depuis un assistant conversationnel.",
        "Code source public sur GitHub, avec instructions pour l'exécuter en local.",
      ],
    },
    relatedSlugs: ["rag-agentic-ai"],
  },

  /* ---------------------------------------------------------------- */
  {
    slug: "oxyclubs",
    number: "05",
    title: "OxyClubs",
    category: { en: "Full-Stack Web Development", fr: "Développement web full-stack" },
    filters: ["web"],
    status: "private-repo",
    summary: {
      en: "A sports club and team management platform designed to connect club administrators, managers, players, and fans.",
      fr: "Une plateforme de gestion de clubs et d'équipes sportives qui relie administrateurs, managers, joueurs et supporters.",
    },
    flow: ["React", "JWT", "Symfony API", "Roles"],
    technologies: ["Symfony", "React", "JWT", "PHP", "JavaScript"],
    overview: {
      en: "A full-stack platform for managing sports clubs: clubs, players, games, statistics and news. A Symfony backend holds the business logic and access rules; a React frontend delivers the user experience for each type of user.",
      fr: "Une plateforme full-stack de gestion de clubs sportifs : clubs, joueurs, matchs, statistiques et actualités. Un backend Symfony porte la logique métier et les règles d'accès ; un frontend React offre l'expérience utilisateur adaptée à chaque profil.",
    },
    problem: {
      en: "Club information is often scattered between spreadsheets, messaging groups and social media. Administrators, club managers and fans each need different views and different permissions on the same data.",
      fr: "Les informations d'un club sont souvent dispersées entre tableurs, groupes de messagerie et réseaux sociaux. Administrateurs, responsables de club et supporters ont besoin de vues et de droits différents sur les mêmes données.",
    },
    objectives: {
      en: [
        "Centralise club, player, game and statistics data.",
        "Publish news and information to fans.",
        "Enforce who can do what through role-based access control.",
        "Separate backend business logic from the frontend experience.",
      ],
      fr: [
        "Centraliser les données des clubs, joueurs, matchs et statistiques.",
        "Publier des actualités et informations pour les supporters.",
        "Contrôler qui peut faire quoi grâce à des rôles.",
        "Séparer la logique métier du backend de l'expérience frontend.",
      ],
    },
    architecture: {
      intro: {
        en: "The React client is a pure consumer of the API. Every request carries a JWT; the Symfony backend authenticates it and checks the user's role before touching data.",
        fr: "Le client React ne fait que consommer l'API. Chaque requête porte un JWT ; le backend Symfony l'authentifie et vérifie le rôle de l'utilisateur avant d'accéder aux données.",
      },
      stages: [
        {
          label: { en: "Frontend", fr: "Frontend" },
          nodes: [{ name: "React", detail: { en: "Views per user role", fr: "Vues selon le rôle" } }],
        },
        {
          label: { en: "Security", fr: "Sécurité" },
          nodes: [
            { name: "JWT authentication", detail: { en: "Stateless sessions", fr: "Sessions sans état" } },
            { name: "Role-based authorization", detail: { en: "ROLE_ADMIN · ROLE_ADMIN_CLUB · ROLE_WM_APP", fr: "ROLE_ADMIN · ROLE_ADMIN_CLUB · ROLE_WM_APP" } },
          ],
        },
        {
          label: { en: "Backend", fr: "Backend" },
          nodes: [{ name: "Symfony", detail: { en: "Clubs, players, games, stats, news", fr: "Clubs, joueurs, matchs, stats, actualités" } }],
        },
      ],
    },
    implementation: {
      en: [
        "Club management, player management and game management.",
        "Statistics management.",
        "News and information publishing.",
        "JWT authentication between the React frontend and the Symfony backend.",
        "Role-based authorization with three roles: ROLE_ADMIN, ROLE_ADMIN_CLUB and ROLE_WM_APP.",
      ],
      fr: [
        "Gestion des clubs, des joueurs et des matchs.",
        "Gestion des statistiques.",
        "Publication d'actualités et d'informations.",
        "Authentification JWT entre le frontend React et le backend Symfony.",
        "Autorisation par rôles avec trois rôles : ROLE_ADMIN, ROLE_ADMIN_CLUB et ROLE_WM_APP.",
      ],
    },
    challenges: {
      en: [
        "Designing roles so that a club administrator can manage only their own club.",
        "Keeping authorization in the backend so the frontend cannot bypass it.",
      ],
      fr: [
        "Concevoir les rôles pour qu'un administrateur de club ne gère que son propre club.",
        "Garder l'autorisation côté backend pour que le frontend ne puisse pas la contourner.",
      ],
    },
    results: {
      en: [
        "A full-stack platform covering the club, player, game, statistics and news domains.",
        "A clear separation between the Symfony API and the React user interface.",
      ],
      fr: [
        "Une plateforme full-stack couvrant clubs, joueurs, matchs, statistiques et actualités.",
        "Une séparation nette entre l'API Symfony et l'interface React.",
      ],
    },
  },

  /* ---------------------------------------------------------------- */
  {
    slug: "intelligent-delivery-management",
    number: "06",
    title: "Intelligent Delivery Management System",
    category: { en: "Intelligent Applications / Software Engineering", fr: "Applications intelligentes / Génie logiciel" },
    filters: ["web"],
    status: "in-progress",
    summary: {
      en: "A delivery management solution concept designed to improve coordination between delivery companies, drivers, and customers. Currently at the concept and prototype stage.",
      fr: "Un concept de solution de gestion des livraisons pour améliorer la coordination entre entreprises de livraison, livreurs et clients. Actuellement au stade de concept et de prototype.",
    },
    flow: ["Company", "Assignment", "Driver", "Tracking"],
    technologies: ["Python", "Django REST Framework", "PostgreSQL"],
    overview: {
      en: "A concept for a delivery management platform connecting three parties: the delivery company that assigns orders, the driver who carries them out, and the customer who follows the delivery. The backend is being designed with Django REST Framework and PostgreSQL. This page describes the intended scope; it does not describe a finished product.",
      fr: "Un concept de plateforme de gestion des livraisons reliant trois acteurs : l'entreprise qui affecte les commandes, le livreur qui les effectue et le client qui suit la livraison. Le backend est conçu avec Django REST Framework et PostgreSQL. Cette page décrit le périmètre visé ; elle ne décrit pas un produit fini.",
    },
    problem: {
      en: "In small delivery operations, assignment and status updates often go through phone calls and messages. Customers do not know where their order is, and companies have little visibility on their drivers.",
      fr: "Dans les petites structures de livraison, l'affectation et le suivi passent souvent par des appels et des messages. Les clients ne savent pas où en est leur commande et les entreprises ont peu de visibilité sur leurs livreurs.",
    },
    objectives: {
      en: [
        "Delivery assignment from the company to a driver.",
        "A driver interface to view and update deliveries.",
        "Delivery status tracking.",
        "Customer tracking through a unique link or code, without an account.",
        "Location-based delivery information.",
      ],
      fr: [
        "Affectation des livraisons par l'entreprise à un livreur.",
        "Une interface livreur pour consulter et mettre à jour les livraisons.",
        "Suivi du statut des livraisons.",
        "Suivi client via un lien ou un code unique, sans compte.",
        "Informations de livraison basées sur la localisation.",
      ],
    },
    architecture: {
      intro: {
        en: "Planned architecture: one REST API serving three clients, each with its own permissions.",
        fr: "Architecture prévue : une API REST qui sert trois clients, chacun avec ses propres droits.",
      },
      stages: [
        {
          label: { en: "Clients", fr: "Clients" },
          nodes: [
            { name: "Company dashboard", detail: { en: "Assign and monitor", fr: "Affecter et superviser" } },
            { name: "Driver app", detail: { en: "Update status", fr: "Mettre à jour le statut" } },
            { name: "Tracking link", detail: { en: "Customer view by code", fr: "Vue client par code" } },
          ],
        },
        {
          label: { en: "API", fr: "API" },
          nodes: [{ name: "Django REST Framework", detail: { en: "Deliveries, drivers, statuses", fr: "Livraisons, livreurs, statuts" } }],
        },
        {
          label: { en: "Data", fr: "Données" },
          nodes: [{ name: "PostgreSQL", detail: { en: "Deliveries and locations", fr: "Livraisons et positions" } }],
        },
      ],
    },
    implementation: {
      en: [
        "Status: concept and prototype. The features listed under objectives are the target scope, not completed functionality.",
        "Backend stack chosen and explored: Python, Django REST Framework, PostgreSQL.",
      ],
      fr: [
        "Statut : concept et prototype. Les fonctionnalités listées dans les objectifs constituent le périmètre visé, pas des fonctionnalités terminées.",
        "Stack backend choisie et explorée : Python, Django REST Framework, PostgreSQL.",
      ],
    },
    future: {
      en: [
        "AI-based ETA prediction from delivery history — a future extension, not implemented.",
      ],
      fr: [
        "Prédiction de l'heure d'arrivée (ETA) par IA à partir de l'historique — une évolution future, non implémentée.",
      ],
    },
    challenges: {
      en: [
        "Designing three permission levels (company, driver, anonymous customer) on one API.",
        "Making a tracking link easy to share yet impossible to guess.",
      ],
      fr: [
        "Concevoir trois niveaux d'accès (entreprise, livreur, client anonyme) sur une même API.",
        "Rendre un lien de suivi facile à partager mais impossible à deviner.",
      ],
    },
    results: {
      en: ["Scope, roles and data model defined; implementation in progress."],
      fr: ["Périmètre, rôles et modèle de données définis ; implémentation en cours."],
    },
  },
];

export const projectFilters: ("all" | ProjectFilter)[] = ["all", "ai", "genai", "data", "web"];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
