(() => {
  "use strict";

  const STORAGE_KEY = "naya-savings-v2";
  const currencies = {
    XOF: { digits: 0, fr: "F CFA (Afrique de l’Ouest)", en: "West African CFA franc", mark: "F" },
    XAF: { digits: 0, fr: "F CFA (Afrique centrale)", en: "Central African CFA franc", mark: "F" },
    EUR: { digits: 2, fr: "Euro", en: "Euro", mark: "€" },
    USD: { digits: 2, fr: "Dollar américain", en: "US dollar", mark: "$" },
    GBP: { digits: 2, fr: "Livre sterling", en: "Pound sterling", mark: "£" },
    CAD: { digits: 2, fr: "Dollar canadien", en: "Canadian dollar", mark: "$" },
    NGN: { digits: 2, fr: "Naira nigérian", en: "Nigerian naira", mark: "₦" },
    GHS: { digits: 2, fr: "Cedi ghanéen", en: "Ghanaian cedi", mark: "₵" },
    MAD: { digits: 2, fr: "Dirham marocain", en: "Moroccan dirham", mark: "د.م." }
  };
  const legacyTransportCategory = "Transport (Gbaka/Yango)";
  const categories = {
    income: ["Argent de poche", "Salaire", "Business", "Aide familiale"],
    expense: ["Transport", "Nourriture", "Data Internet/Mobile", "Loyer", "Scolarité/Frais", "Loisirs/Sortie", "Dépannage Famille", "Autre"]
  };
  const categoryIcons = {
    "Argent de poche": "🪙", Salaire: "💼", Business: "✨", "Aide familiale": "🤝",
    Transport: "🚌", [legacyTransportCategory]: "🚌", Nourriture: "🥑", "Data Internet/Mobile": "📱", Loyer: "🏠",
    "Scolarité/Frais": "📚", "Loisirs/Sortie": "🎟️", "Dépannage Famille": "💛", Autre: "🧾"
  };
  const translations = {
    fr: {
      introHeaderNote: "TON ESPACE, EN MOUVEMENT", enterDashboard: "Accéder à mon espace", createFirstGoal: "Créer mon premier objectif", introAssurance: "Tes données restent sur cet appareil", heroCardTopTitle: "TES PROJETS", heroCardTopBody: "À ton rythme. En confiance.", heroCardBottomTitle: "CHAQUE FRANC COMPTE", heroCardBottomBody: "Une vision claire, toujours.", heroVisualCaption: "UN PETIT PAS. UN GRAND PROJET.",
      introLocation: "TON ESPACE FINANCIER", introKicker: "L’ART DE FAIRE GRANDIR TES PROJETS", introTitle: "Chaque grand rêve\ncommence par une pièce.", introCopy: "Un espace à toi pour donner forme à tes envies, suivre tes efforts et préparer la suite.", introInstruction: "Un espace à toi, pour avancer à ton rythme.", introFootnote: "Ton argent. Tes choix. Tes projets.", introWelcome: "BIENVENUE",
      mySpace: "Mon espace", noProfile: "Profil à créer", personType: "Je suis", choosePersonType: "Choisir mon profil", student: "Étudiant(e)", professional: "Jeune professionnel(le)", entrepreneur: "Entrepreneur(e)", otherPerson: "Autre", returnHome: "Accueil", profileType: "Mon profil",
      quickActions: "ACCÈS RAPIDES", addIncome: "Ajouter un revenu", addExpense: "Ajouter une dépense", quickGoal: "Créer un objectif", quickBudget: "Créer une enveloppe", personalize: "Personnaliser mon espace", personalizeHint: "Ajoute ton prénom pour rendre ton tableau de bord plus personnel.",
      searchTransactions: "Rechercher une opération…", anyPeriod: "Toutes les périodes", selectedMonth: "Mois sélectionné", noFilterMatches: "Aucune opération ne correspond à ces filtres.", amountHint: "Saisis le montant dans ta devise.", amountShortcuts: "Montant rapide", customCategory: "＋ Créer une catégorie", customCategoryName: "Nom de la catégorie", categoryCreated: "Catégorie ajoutée", search: "Recherche",
      workspace: "ESPACE PERSONNEL", overview: "Vue d’ensemble", goals: "Mes objectifs", transactions: "Opérations", budgets: "Mes enveloppes", analytics: "Analyses", monthClose: "Fin de mois",
      tipTitle: "Un petit pas, chaque semaine.", tipBody: "La régularité fait les grands projets.", personalSpace: "Espace personnel", youAreHere: "Tu es ici",
      simulationNote: "Simulation uniquement · Aucune transaction réelle", welcome: "Bonjour", overviewTitle: "Ton argent avance avec toi.", overviewSub: "Voici où tu en es aujourd’hui. Chaque petit geste compte.",
      addOperation: "Nouvelle opération", balance: "Solde du mois", income: "Revenus du mois", expenses: "Dépenses du mois", savings: "Épargne totale", fromLastMonth: "Période en cours", goalCount: "objectifs",
      cashFlow: "Flux de trésorerie", thisYear: "Cette année", objectives: "Tes objectifs", seeAll: "Tout voir", recentOperations: "Opérations récentes", seeOperations: "Voir les opérations",
      friendlyAdvice: "LE CONSEIL NAYA", adviceTitle: "L’équilibre avant tout.", adviceBody: "Une bonne habitude vaut mieux qu’un gros effort ponctuel. Essaie de mettre un peu de côté dès que tu reçois de l’argent.", seeMyAnalysis: "Voir mon analyse",
      goalPageTitle: "Tes projets prennent forme.", goalPageSub: "Un objectif à la fois, à ton rythme.", newGoal: "Nouvel objectif", addMoney: "Ajouter", reached: "atteint", deadline: "Échéance", noGoals: "Aucun objectif pour le moment", noGoalsBody: "Crée un objectif pour donner une direction à ton épargne.",
      transactionPageTitle: "Chaque mouvement compte.", transactionPageSub: "Garde une vue claire sur ton argent.", allTypes: "Tous les types", allCategories: "Toutes les catégories", date: "Date", description: "Description", category: "Catégorie", type: "Type", amount: "Montant", actions: "Actions", noTransactions: "Aucune opération enregistrée", noTransactionsBody: "Ajoute tes revenus et dépenses pour commencer le suivi.",
      budgetPageTitle: "Donne une mission à chaque franc.", budgetPageSub: "Tes enveloppes mensuelles t’aident à garder le cap.", newBudget: "Nouvelle enveloppe", spent: "Dépensé", remaining: "restant", budgetEmpty: "Pas encore d’enveloppe", budgetEmptyBody: "Crée une enveloppe pour organiser tes dépenses du mois.",
      analyticsTitle: "Les chiffres racontent ton histoire.", analyticsSub: "Un aperçu clair de tes habitudes financières.", expensesByCategory: "Dépenses par catégorie", incomeVsExpenses: "Revenus et dépenses", noData: "Pas encore assez de données pour afficher cette analyse.",
      ruleTitle: "Ta règle 50 / 30 / 20", ruleSub: "Une boussole, pas une obligation.", needs: "Besoins", wants: "Envies", savingsLabel: "Épargne", balanced: "Tu es dans une bonne dynamique. Continue comme ça !", rebalance: "Tes dépenses dépassent un peu la répartition conseillée. Un petit ajustement peut faire la différence.",
      closingTitle: "Un mois bien en main.", closingSub: "Fais le point et garde une trace de tes progrès.", month: "Mois", totalIncome: "Total revenus", totalExpenses: "Total dépenses", remainingBalance: "Solde restant", savingsRate: "Taux d’épargne", exportPdf: "Exporter en PDF", exportExcel: "Exporter vers Excel", printHint: "Le PDF s’ouvre dans la fenêtre d’impression de ton navigateur.", closeReport: "Résumé du mois",
      incomeWord: "Revenu", expenseWord: "Dépense", edit: "Modifier", delete: "Supprimer", cancel: "Annuler", save: "Enregistrer", create: "Créer", saveChanges: "Enregistrer les modifications", goalName: "Nom de l’objectif", targetAmount: "Montant cible", currentAmount: "Montant actuel", dueDate: "Date limite", amountPlaceholder: "Ex. 250000", descriptionLabel: "Description", chooseIcon: "Choisis une icône",
      transactionType: "Type d’opération", transactionAmount: "Montant", transactionCategory: "Catégorie", transactionDate: "Date", optionalDescription: "Description (facultatif)", newTransaction: "Ajouter une opération", editTransaction: "Modifier l’opération", newGoalTitle: "Créer un objectif", editGoalTitle: "Modifier l’objectif", addToGoal: "Ajouter à ton objectif", contributionAmount: "Montant à ajouter", budgetName: "Nom de l’enveloppe", budgetLimit: "Budget mensuel", newBudgetTitle: "Créer une enveloppe", editBudgetTitle: "Modifier l’enveloppe",
      profileTitle: "Ton espace personnel", nickname: "Ton prénom ou pseudo", avatarColor: "Couleur de profil", language: "Langue", lockedCurrency: "Devise", currencyNotice: "Changer de devise convertit tous les montants enregistrés au taux du jour. Seul le code devise est envoyé à open.er-api.com ; tes données financières ne quittent pas cet appareil.", currencyUnavailable: "Impossible de récupérer un taux de change à jour. Aucun montant n’a été modifié.", currencyConverted: "Montants convertis en", profileSaveFailed: "Impossible d’enregistrer le profil. Réessaie.", saveProfile: "Enregistrer le profil", profileSaved: "Profil mis à jour", operationSaved: "Opération enregistrée", goalSaved: "Objectif enregistré", budgetSaved: "Enveloppe enregistrée", deleted: "Élément supprimé", contributionSaved: "Ajout à l’objectif enregistré",
      reminderTitle: "Petit rappel tout doux", reminderBody: "Cela fait quelques jours que tu n’as rien noté. Prends une minute pour mettre ton suivi à jour.", notificationTitle: "Tout est à jour", noReminder: "Bravo, tu gardes ton suivi à jour !", firstGoalBadge: "Badge débloqué : Premier objectif atteint !", noGoalBadge: "Tu débloqueras ton premier badge en atteignant un objectif.",
      overBudget: "Enveloppe dépassée", emptyMonth: "Aucune opération pour ce mois.", confirmDelete: "Supprimer cet élément ?", noPrediction: "Ajoute un montant hebdomadaire pour estimer ta date d’objectif.", weeklySaving: "Épargne hebdomadaire estimée", predicted: "À ce rythme, tu atteindras ton objectif le", sourceSimulation: "Données simulées stockées sur cet appareil."
    },
    en: {
      introHeaderNote: "YOUR MONEY, IN MOTION", enterDashboard: "Enter my space", createFirstGoal: "Create my first goal", introAssurance: "Your data stays on this device", heroCardTopTitle: "YOUR PLANS", heroCardTopBody: "At your pace. With confidence.", heroCardBottomTitle: "EVERY FRANC MATTERS", heroCardBottomBody: "A clearer view, every day.", heroVisualCaption: "ONE SMALL STEP. ONE BIG PLAN.",
      introLocation: "YOUR PERSONAL FINANCE SPACE", introKicker: "A BETTER WAY TO GROW YOUR PLANS", introTitle: "Every big dream\nstarts with one coin.", introCopy: "A space of your own to shape your plans, track your progress and look ahead.", introInstruction: "A space of your own, to move at your own pace.", introFootnote: "Your money. Your choices. Your plans.", introWelcome: "WELCOME",
      mySpace: "My space", noProfile: "Profile not set up", personType: "I am a", choosePersonType: "Choose your profile", student: "Student", professional: "Young professional", entrepreneur: "Entrepreneur", otherPerson: "Other", returnHome: "Home", profileType: "My profile",
      quickActions: "QUICK ACCESS", addIncome: "Add income", addExpense: "Add expense", quickGoal: "Create a goal", quickBudget: "Create an envelope", personalize: "Personalize my space", personalizeHint: "Add your name to make your dashboard feel like yours.",
      searchTransactions: "Search transactions…", anyPeriod: "Any period", selectedMonth: "Selected month", noFilterMatches: "No transactions match these filters.", amountHint: "Enter the amount in your currency.", amountShortcuts: "Quick amount", customCategory: "＋ Create a category", customCategoryName: "Category name", categoryCreated: "Category added", search: "Search",
      workspace: "PERSONAL SPACE", overview: "Overview", goals: "My goals", transactions: "Transactions", budgets: "My envelopes", analytics: "Insights", monthClose: "Month end",
      tipTitle: "A little progress, every week.", tipBody: "Consistency builds big things.", personalSpace: "Personal space", youAreHere: "You are here",
      simulationNote: "Simulation only · No real transactions", welcome: "Hello", overviewTitle: "Your money moves with you.", overviewSub: "Here’s where you are today. Every little step counts.",
      addOperation: "New transaction", balance: "Monthly balance", income: "Monthly income", expenses: "Monthly expenses", savings: "Total savings", fromLastMonth: "Current period", goalCount: "goals",
      cashFlow: "Cash flow", thisYear: "This year", objectives: "Your goals", seeAll: "See all", recentOperations: "Recent transactions", seeOperations: "See transactions",
      friendlyAdvice: "A NAYA NOTE", adviceTitle: "Balance comes first.", adviceBody: "A good habit beats a big one-time effort. Try setting a little aside whenever you receive money.", seeMyAnalysis: "View my insights",
      goalPageTitle: "Your plans are taking shape.", goalPageSub: "One goal at a time, at your pace.", newGoal: "New goal", addMoney: "Add money", reached: "complete", deadline: "Due", noGoals: "No goals just yet", noGoalsBody: "Create a goal to give your savings a direction.",
      transactionPageTitle: "Every move matters.", transactionPageSub: "Keep a clear view of your money.", allTypes: "All types", allCategories: "All categories", date: "Date", description: "Description", category: "Category", type: "Type", amount: "Amount", actions: "Actions", noTransactions: "No transactions recorded", noTransactionsBody: "Add income and expenses to start tracking.",
      budgetPageTitle: "Give every franc a purpose.", budgetPageSub: "Monthly envelopes help you stay on track.", newBudget: "New envelope", spent: "Spent", remaining: "left", budgetEmpty: "No envelopes yet", budgetEmptyBody: "Create an envelope to organize this month’s spending.",
      analyticsTitle: "Your numbers tell your story.", analyticsSub: "A clear view of your financial habits.", expensesByCategory: "Spending by category", incomeVsExpenses: "Income and expenses", noData: "Not enough data to show this insight yet.",
      ruleTitle: "Your 50 / 30 / 20 guide", ruleSub: "A compass, not a rule.", needs: "Needs", wants: "Wants", savingsLabel: "Savings", balanced: "You’re in a good rhythm. Keep it up!", rebalance: "Your spending is a little off the suggested split. A small adjustment can help.",
      closingTitle: "A month well managed.", closingSub: "Review your month and keep a record of your progress.", month: "Month", totalIncome: "Total income", totalExpenses: "Total expenses", remainingBalance: "Remaining balance", savingsRate: "Savings rate", exportPdf: "Export PDF", exportExcel: "Export to Excel", printHint: "The PDF opens in your browser’s print dialog.", closeReport: "Monthly summary",
      incomeWord: "Income", expenseWord: "Expense", edit: "Edit", delete: "Delete", cancel: "Cancel", save: "Save", create: "Create", saveChanges: "Save changes", goalName: "Goal name", targetAmount: "Target amount", currentAmount: "Current amount", dueDate: "Due date", amountPlaceholder: "e.g. 250000", descriptionLabel: "Description", chooseIcon: "Choose an icon",
      transactionType: "Transaction type", transactionAmount: "Amount", transactionCategory: "Category", transactionDate: "Date", optionalDescription: "Description (optional)", newTransaction: "Add transaction", editTransaction: "Edit transaction", newGoalTitle: "Create a goal", editGoalTitle: "Edit goal", addToGoal: "Add to your goal", contributionAmount: "Amount to add", budgetName: "Envelope name", budgetLimit: "Monthly budget", newBudgetTitle: "Create an envelope", editBudgetTitle: "Edit envelope",
      profileTitle: "Your personal space", nickname: "First name or nickname", avatarColor: "Profile color", language: "Language", lockedCurrency: "Currency", currencyNotice: "Changing currency converts all saved amounts using the latest available rate. Only the currency code is sent to open.er-api.com; your financial data stays on this device.", currencyUnavailable: "Could not retrieve a current exchange rate. No amounts were changed.", currencyConverted: "Amounts converted to", profileSaveFailed: "Could not save your profile. Please try again.", saveProfile: "Save profile", profileSaved: "Profile updated", operationSaved: "Transaction saved", goalSaved: "Goal saved", budgetSaved: "Envelope saved", deleted: "Item deleted", contributionSaved: "Goal contribution saved",
      reminderTitle: "A gentle reminder", reminderBody: "It’s been a few days since your last entry. Take a minute to update your tracker.", notificationTitle: "All caught up", noReminder: "Great job keeping your tracker up to date!", firstGoalBadge: "Badge unlocked: First goal reached!", noGoalBadge: "Reach your first goal to unlock a badge.",
      overBudget: "Envelope exceeded", emptyMonth: "No transactions for this month.", confirmDelete: "Delete this item?", noPrediction: "Add a weekly amount to estimate your goal date.", weeklySaving: "Estimated weekly savings", predicted: "At this pace, you’ll reach your goal on", sourceSimulation: "Simulated data stored on this device."
    }
  };
  const englishCategories = {
    "Argent de poche": "Pocket money", Salaire: "Salary", Business: "Side business", "Aide familiale": "Family support",
    Transport: "Transport", [legacyTransportCategory]: "Transport", Nourriture: "Food", "Data Internet/Mobile": "Internet / mobile data",
    Loyer: "Rent", "Scolarité/Frais": "School / tuition", "Loisirs/Sortie": "Leisure / going out",
    "Dépannage Famille": "Family assistance", Autre: "Other"
  };
  const pageKeys = { home: "overview", goals: "goals", transactions: "transactions", budgets: "budgets", analytics: "analytics", closing: "monthClose" };
  const expenseClass = ["Transport", legacyTransportCategory, "Nourriture", "Data Internet/Mobile", "Loyer", "Scolarité/Frais", "Dépannage Famille"];
  const defaultState = () => ({
      profile: { name: "", color: "#d9e8f8", type: "", currency: "XOF" },
      language: "fr",
      customCategories: { income: [], expense: [] },
      badges: [],
      goals: [],
      transactions: [],
      budgets: []
    });

  let state = loadState();
  let isLaunching = false;
  let currentPage = "home";
  let transactionFilter = "all";
  let transactionCategoryFilter = "all";
  let transactionPeriodFilter = "all";
  let transactionSearch = "";
  let selectedMonth = new Date().toISOString().slice(0, 7);
  let modalReturnFocus = null;
  const content = document.getElementById("content");
  const modalBackdrop = document.getElementById("modal-backdrop");
  const modal = document.getElementById("modal");
  let pageAnimationContext = null;
  let introSequenceTimeline = null;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function initializeHeroScene() {
    const canvas = document.getElementById("hero-canvas");
    const stage = document.querySelector(".coin-stage");
    const fallbackCoin = document.getElementById("coin-enter");
    if (!canvas || !stage || !window.THREE) return { start() {}, stop() {}, dispose() {} };

    const THREE = window.THREE;
    let renderer;
    try {
      const contextAttributes = { alpha: true, antialias: true, powerPreference: "low-power" };
      const context = canvas.getContext("webgl2", contextAttributes) || canvas.getContext("webgl", contextAttributes);
      if (!context) return { start() {}, stop() {}, dispose() {} };
      renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true, antialias: true, powerPreference: "low-power" });
    } catch (error) {
      console.warn("Naya’s 3D welcome is unavailable; the lightweight coin remains available.", error);
      return { start() {}, stop() {}, dispose() {} };
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
    camera.position.set(0, 0, 6.2);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.matchMedia("(max-width: 620px)").matches ? 1.35 : 1.8));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;

    const ambient = new THREE.HemisphereLight(0xb9dcff, 0x101425, 1.25);
    scene.add(ambient);
    const keyLight = new THREE.PointLight(0x7bcfff, 42, 16, 2);
    keyLight.position.set(-2.2, 2.8, 3.2);
    scene.add(keyLight);
    const cyanLight = new THREE.PointLight(0x00e5ff, 24, 12, 2);
    cyanLight.position.set(2.4, -1.5, 2.5);
    scene.add(cyanLight);
    const rimLight = new THREE.PointLight(0x7653ff, 30, 12, 2);
    rimLight.position.set(0.5, 1.8, -2.2);
    scene.add(rimLight);

    const coin = new THREE.Group();
    scene.add(coin);
    const metal = new THREE.MeshPhysicalMaterial({
      color: 0x8db7d8,
      metalness: 0.86,
      roughness: 0.24,
      clearcoat: 0.92,
      clearcoatRoughness: 0.16
    });
    const body = new THREE.Mesh(new THREE.CylinderGeometry(1.02, 1.02, 0.16, 96, 1, false), metal);
    body.rotation.x = Math.PI / 2;
    coin.add(body);

    const faceCanvas = document.createElement("canvas");
    faceCanvas.width = 512;
    faceCanvas.height = 512;
    const faceContext = faceCanvas.getContext("2d");
    if (faceContext) {
      const faceGradient = faceContext.createRadialGradient(185, 140, 18, 256, 256, 290);
      faceGradient.addColorStop(0, "#e4faff");
      faceGradient.addColorStop(0.48, "#9edbf0");
      faceGradient.addColorStop(1, "#3979ad");
      faceContext.fillStyle = faceGradient;
      faceContext.fillRect(0, 0, 512, 512);
      faceContext.strokeStyle = "rgba(25,75,116,.55)";
      faceContext.lineWidth = 6;
      faceContext.beginPath();
      faceContext.arc(256, 256, 225, 0, Math.PI * 2);
      faceContext.stroke();
      faceContext.strokeStyle = "rgba(235,250,255,.82)";
      faceContext.lineWidth = 3;
      faceContext.beginPath();
      faceContext.arc(256, 256, 205, 0, Math.PI * 2);
      faceContext.stroke();
      faceContext.strokeStyle = "#24577e";
      faceContext.lineWidth = 8;
      faceContext.lineCap = "round";
      faceContext.beginPath();
      faceContext.moveTo(256, 315);
      faceContext.bezierCurveTo(243, 244, 263, 188, 306, 147);
      faceContext.moveTo(256, 268);
      faceContext.bezierCurveTo(226, 231, 198, 218, 164, 213);
      faceContext.moveTo(269, 232);
      faceContext.bezierCurveTo(298, 199, 329, 188, 359, 187);
      faceContext.moveTo(252, 294);
      faceContext.bezierCurveTo(218, 269, 195, 262, 173, 260);
      faceContext.moveTo(268, 276);
      faceContext.bezierCurveTo(296, 251, 319, 245, 343, 243);
      faceContext.stroke();
      faceContext.fillStyle = "#214d73";
      faceContext.font = "700 30px Manrope, sans-serif";
      faceContext.textAlign = "center";
      faceContext.letterSpacing = "8px";
      faceContext.fillText("N A Y A", 256, 385);
    }
    const faceTexture = new THREE.CanvasTexture(faceCanvas);
    faceTexture.colorSpace = THREE.SRGBColorSpace;
    const faceMaterial = new THREE.MeshStandardMaterial({ map: faceTexture, metalness: 0.36, roughness: 0.31 });
    const face = new THREE.Mesh(new THREE.CircleGeometry(0.94, 96), faceMaterial);
    face.position.z = 0.083;
    coin.add(face);
    const reverseFace = new THREE.Mesh(new THREE.CircleGeometry(0.94, 96), faceMaterial);
    reverseFace.position.z = -0.083;
    reverseFace.rotation.y = Math.PI;
    coin.add(reverseFace);
    const rimMaterial = new THREE.MeshStandardMaterial({ color: 0xb9e8f4, metalness: 0.92, roughness: 0.19 });
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.88, 0.012, 8, 96), rimMaterial);
    rim.position.z = 0.09;
    coin.add(rim);

    const particleCount = window.matchMedia("(max-width: 620px)").matches ? 170 : 360;
    const particlePositions = new Float32Array(particleCount * 3);
    const particleSpeeds = new Float32Array(particleCount);
    for (let i = 0; i < particleCount; i++) {
      const offset = i * 3;
      particlePositions[offset] = (Math.random() - 0.5) * 7;
      particlePositions[offset + 1] = (Math.random() - 0.5) * 5;
      particlePositions[offset + 2] = (Math.random() - 0.5) * 4 - 1;
      particleSpeeds[i] = 0.08 + Math.random() * 0.18;
    }
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
    const particleMaterial = new THREE.PointsMaterial({ color: 0x9edfff, size: 0.017, transparent: true, opacity: 0.6, sizeAttenuation: true, depthWrite: false });
    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const clock = new THREE.Clock();
    let frameId = 0;
    let running = false;
    let resizeObserver = null;
    const resize = () => {
      const width = Math.max(1, stage.clientWidth);
      const height = Math.max(1, stage.clientHeight);
      camera.aspect = width / height;
      camera.position.z = width < 400 ? 6.7 : 6.2;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
      if (reducedMotion.matches) renderer.render(scene, camera);
    };
    const onPointerMove = (event) => {
      const bounds = stage.getBoundingClientRect();
      pointer.targetX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
      pointer.targetY = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
      if (reducedMotion.matches) renderer.render(scene, camera);
    };
    const onPointerLeave = () => {
      pointer.targetX = 0;
      pointer.targetY = 0;
      if (reducedMotion.matches) renderer.render(scene, camera);
    };
    const onContextLost = (event) => {
      event.preventDefault();
      stop();
      stage.classList.remove("webgl-ready");
      if (fallbackCoin) fallbackCoin.tabIndex = 0;
      console.warn("Naya’s 3D welcome stopped after WebGL lost its context.");
    };
    stage.addEventListener("pointermove", onPointerMove, { passive: true });
    stage.addEventListener("pointerleave", onPointerLeave, { passive: true });
    canvas.addEventListener("webglcontextlost", onContextLost, false);
    if (window.ResizeObserver) {
      resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(stage);
    } else {
      window.addEventListener("resize", resize, { passive: true });
    }
    stage.classList.add("webgl-ready");
    if (fallbackCoin) fallbackCoin.tabIndex = -1;
    resize();

    function renderFrame() {
      if (!running) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      const time = clock.elapsedTime;
      pointer.x += (pointer.targetX - pointer.x) * Math.min(1, delta * 3.2);
      pointer.y += (pointer.targetY - pointer.y) * Math.min(1, delta * 3.2);
      coin.rotation.x = 0.12 + pointer.y * 0.2 + Math.sin(time * 0.32) * 0.025;
      coin.rotation.y = pointer.x * 0.38 + Math.sin(time * 0.27) * 0.045;
      coin.rotation.z = Math.sin(time * 0.19) * 0.025;
      coin.position.y = Math.sin(time * 0.58) * 0.055;
      keyLight.position.x = -2.2 + pointer.x * 0.65;
      keyLight.position.y = 2.8 - pointer.y * 0.45;
      cyanLight.position.x = 2.4 + pointer.x * 0.35;
      particles.rotation.y = pointer.x * 0.035;
      particles.rotation.x = -pointer.y * 0.025;
      for (let i = 0; i < particleCount; i++) {
        const index = i * 3;
        particlePositions[index + 1] += particleSpeeds[i] * delta * (0.18 + pointer.y * 0.04);
        particlePositions[index] += pointer.x * particleSpeeds[i] * delta * 0.1;
        if (particlePositions[index + 1] > 2.8) particlePositions[index + 1] = -2.8;
        if (particlePositions[index] > 3.8) particlePositions[index] = -3.8;
        if (particlePositions[index] < -3.8) particlePositions[index] = 3.8;
      }
      particleGeometry.attributes.position.needsUpdate = true;
      renderer.render(scene, camera);
      frameId = window.requestAnimationFrame(renderFrame);
    }
    function start() {
      if (running) return;
      running = true;
      clock.start();
      if (reducedMotion.matches) renderer.render(scene, camera);
      else frameId = window.requestAnimationFrame(renderFrame);
    }
    function stop() {
      running = false;
      if (frameId) window.cancelAnimationFrame(frameId);
      frameId = 0;
    }
    function dispose() {
      stop();
      resizeObserver?.disconnect();
      if (!resizeObserver) window.removeEventListener("resize", resize);
      stage.removeEventListener("pointermove", onPointerMove);
      stage.removeEventListener("pointerleave", onPointerLeave);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      scene.traverse((object) => {
        if (object.geometry) object.geometry.dispose();
        if (object.material) {
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => material.dispose());
        }
      });
      faceTexture.dispose();
      renderer.dispose();
    }
    return { available: true, start, stop, dispose };
  }

  function animateIntroEntrance() {
    if (!window.gsap || reducedMotion.matches) {
      document.getElementById("intro-screen").classList.remove("is-sequencing");
      document.querySelectorAll(".sequence-hidden").forEach((element) => element.classList.remove("sequence-hidden"));
      return;
    }
    if (window.ScrollTrigger) window.gsap.registerPlugin(window.ScrollTrigger);
    const intro = document.getElementById("intro-screen");
    const steps = [
      { selector: ".intro-header .intro-brand, .intro-header .header-note, .intro-header .intro-language", duration: 0.38, stagger: 0.1, y: -10 },
      { selector: ".intro-location", duration: 0.3 },
      { selector: ".intro-kicker", duration: 0.32 },
      { selector: ".intro-content h1", duration: 0.52, y: 16 },
      { selector: ".intro-copy", duration: 0.36 },
      { selector: ".persona-picker", duration: 0.34 },
      { selector: "#enter-site", duration: 0.36 },
      { selector: "#create-first-goal", duration: 0.32 },
      { selector: ".hero-assurance", duration: 0.3 },
      { selector: ".coin-stage", duration: 0.68, scale: 0.94 },
      { selector: ".coin-stage .hero-float-card", duration: 0.34, stagger: 0.12, y: 10 },
      { selector: ".hero-visual-caption", duration: 0.28 },
      { selector: ".intro-instruction", duration: 0.28 },
      { selector: ".intro-footnote", duration: 0.26 },
      { selector: ".intro-bottom", duration: 0.3, y: 8 }
    ];

    introSequenceTimeline?.kill();
    intro.classList.add("is-sequencing");
    steps.forEach(({ selector }) => {
      intro.querySelectorAll(selector).forEach((element) => element.classList.add("sequence-hidden"));
    });

    const timeline = window.gsap.timeline({
      defaults: { ease: "power3.out" },
      onComplete: () => {
        intro.classList.remove("is-sequencing");
        intro.querySelectorAll(".sequence-hidden").forEach((element) => element.classList.remove("sequence-hidden"));
        window.gsap.set(intro, { clearProps: "opacity,transform" });
        introSequenceTimeline = null;
      }
    });
    introSequenceTimeline = timeline;
    let hasSequenceStep = false;
    steps.forEach(({ selector, duration, stagger = 0, y = 12, scale = 1 }) => {
      const elements = intro.querySelectorAll(selector);
      if (!elements.length) return;
      timeline.fromTo(elements,
        { autoAlpha: 0, y, scale },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration,
          stagger,
          onStart: () => elements.forEach((element) => element.classList.remove("sequence-hidden"))
        },
        hasSequenceStep ? ">+=0.055" : 0
      );
      hasSequenceStep = true;
    });
  }

  function animatePageContent() {
    if (pageAnimationContext) {
      pageAnimationContext.revert();
      pageAnimationContext = null;
    }
    if (!window.gsap || reducedMotion.matches) return;
    const sections = [...content.children];
    if (!sections.length) return;
    if (window.ScrollTrigger) window.gsap.registerPlugin(window.ScrollTrigger);
    pageAnimationContext = window.gsap.context(() => {
      sections.forEach((section) => {
        window.gsap.fromTo(section, { opacity: 0, y: 16 }, {
          opacity: 1,
          y: 0,
          duration: 0.58,
          ease: "power2.out",
          scrollTrigger: window.ScrollTrigger ? { trigger: section, start: "top 92%", once: true } : undefined
        });
      });
    }, content);
  }

  let heroScene = { available: false, start() {}, stop() {}, dispose() {} };
  function startHeroScene() {
    if (window.THREE && !heroScene.available) heroScene = initializeHeroScene();
    heroScene.start();
  }
  function loadHeroScene() {
    if (window.THREE) {
      startHeroScene();
      return;
    }
    import("https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js")
      .then((THREE) => {
        window.THREE = THREE;
        if (!document.getElementById("intro-screen").hidden) startHeroScene();
      })
      .catch((error) => console.warn("Naya’s 3D welcome could not load; the lightweight coin remains available.", error));
  }

  function uid() { return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`; }
  function loadState() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return defaultState();
      const defaults = defaultState();
      const parsed = JSON.parse(saved);
      return {
        ...defaults,
        ...parsed,
        profile: { ...defaults.profile, ...parsed.profile, type: ["student", "professional", "entrepreneur", "other"].includes(parsed.profile?.type) ? parsed.profile.type : "", currency: Object.hasOwn(currencies, parsed.profile?.currency) ? parsed.profile.currency : "XOF" },
        goals: Array.isArray(parsed.goals) ? parsed.goals : [],
        transactions: Array.isArray(parsed.transactions) ? parsed.transactions.map((item) => item?.category === legacyTransportCategory ? { ...item, category: "Transport" } : item) : [],
        budgets: Array.isArray(parsed.budgets) ? parsed.budgets.map((item) => item?.category === legacyTransportCategory ? { ...item, category: "Transport" } : item) : [],
        badges: Array.isArray(parsed.badges) ? parsed.badges : [],
        customCategories: {
          income: Array.isArray(parsed.customCategories?.income) ? parsed.customCategories.income : [],
          expense: Array.isArray(parsed.customCategories?.expense) ? parsed.customCategories.expense : []
        }
      };
    } catch (error) {
      console.error("Could not load saved Naya data.", error);
      return defaultState();
    }
  }
  function persist() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
    catch (error) { console.error("Could not save Naya data.", error); toast("Impossible d’enregistrer les données sur cet appareil.", true); }
  }
  function t(key) { return translations[state.language]?.[key] || translations.fr[key] || key; }
  function categoryLabel(category) { return state.language === "en" ? englishCategories[category] || category : category; }
  function personTypeLabel(type) { return ({ student: t("student"), professional: t("professional"), entrepreneur: t("entrepreneur"), other: t("otherPerson") })[type] || t("personalSpace"); }
  function categoriesFor(type) { return [...categories[type], ...(state.customCategories[type] || [])]; }
  function normalizeSearch(value) { return String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase(); }
  function esc(value) { return String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char])); }
  function currencyCode() { return Object.hasOwn(currencies, state.profile.currency) ? state.profile.currency : "XOF"; }
  function currencyDigits(code = currencyCode()) { return currencies[code].digits; }
  function amountStep() { return currencyDigits() ? "0.01" : "1"; }
  function currencyName(code = currencyCode(), language = state.language) { return currencies[code][language === "en" ? "en" : "fr"]; }
  function formatMoney(value) {
    return new Intl.NumberFormat(state.language === "fr" ? "fr-FR" : "en-US", {
      style: "currency", currency: currencyCode(), minimumFractionDigits: 0, maximumFractionDigits: currencyDigits()
    }).format(Number(value) || 0);
  }
  async function fetchExchangeRate(source, target) {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 10000);
    try {
      const response = await fetch(`https://open.er-api.com/v6/latest/${encodeURIComponent(source)}`, { signal: controller.signal });
      if (!response.ok) throw new Error(t("currencyUnavailable"));
      const result = await response.json();
      const rate = result?.rates?.[target];
      const updatedAt = Number(result?.time_last_update_unix);
      if (result?.result !== "success" || !Number.isFinite(rate) || rate <= 0 ||
          !Number.isFinite(updatedAt) || updatedAt > Date.now() / 1000 + 300 ||
          Date.now() / 1000 - updatedAt > 48 * 60 * 60) {
        throw new Error(t("currencyUnavailable"));
      }
      return rate;
    } catch (error) {
      if (error.name === "AbortError") throw new Error(t("currencyUnavailable"));
      throw error;
    } finally {
      window.clearTimeout(timeout);
    }
  }
  function convertedState(rate, target) {
    const factor = 10 ** currencyDigits(target);
    const convert = (value) => {
      if (typeof value !== "number" || !Number.isFinite(value)) throw new Error(t("currencyUnavailable"));
      const amount = value;
      const converted = Math.round(amount * rate * factor) / factor;
      if (!Number.isFinite(converted)) throw new Error(t("currencyUnavailable"));
      return converted;
    };
    return {
      transactions: state.transactions.map((item) => ({ ...item, amount: convert(item.amount) })),
      goals: state.goals.map((item) => ({ ...item, target: convert(item.target), current: convert(item.current ?? 0), weekly: convert(item.weekly ?? 0) })),
      budgets: state.budgets.map((item) => ({ ...item, limit: convert(item.limit) }))
    };
  }
  function formatDate(value, options = { day: "numeric", month: "short" }) {
    if (!value) return "—";
    return new Intl.DateTimeFormat(state.language === "fr" ? "fr-FR" : "en-US", options).format(new Date(`${value}T12:00:00`));
  }
  function currentMonthTransactions(month = selectedMonth) { return state.transactions.filter((item) => item.date.slice(0, 7) === month); }
  function totals(items) {
    return items.reduce((result, item) => { result[item.type] += Number(item.amount); return result; }, { income: 0, expense: 0 });
  }
  function monthLabel(month) {
    const [year, monthNum] = month.split("-").map(Number);
    return new Intl.DateTimeFormat(state.language === "fr" ? "fr-FR" : "en-US", { month: "long", year: "numeric" }).format(new Date(year, monthNum - 1, 1));
  }
  function toast(message, error = false) {
    const item = document.createElement("div");
    item.className = `toast${error ? " error" : ""}`;
    item.textContent = message;
    document.getElementById("toast-region").append(item);
    window.setTimeout(() => item.remove(), 3500);
  }
  function emptyState(icon, title, body, action = "") {
    return `<div class="empty-state"><span class="empty-emoji">${icon}</span><strong>${esc(title)}</strong><p>${esc(body)}</p>${action}</div>`;
  }
  function progress(value, target) { return Math.min(100, Math.max(0, target ? value / target * 100 : 0)); }
  function monthTransactions(month) { return state.transactions.filter((item) => item.date.slice(0, 7) === month); }
  function monthOptions() {
    const months = new Set([new Date().toISOString().slice(0, 7), ...state.transactions.map((item) => item.date.slice(0, 7))]);
    return [...months].sort().reverse().map((month) => `<option value="${month}" ${month === selectedMonth ? "selected" : ""}>${esc(monthLabel(month))}</option>`).join("");
  }

  function applyLanguage() {
    document.documentElement.lang = state.language;
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const translated = t(node.dataset.i18n);
      if (translated) node.textContent = translated;
    });
    document.getElementById("language-select").value = state.language;
    document.getElementById("intro-language").value = state.language;
    document.getElementById("intro-person-type").value = state.profile.type || "";
    document.querySelectorAll("[data-currency-code]").forEach((node) => { node.textContent = currencyCode(); });
    document.querySelectorAll("[data-currency-symbol]").forEach((node) => { node.textContent = currencies[currencyCode()].mark; });
    document.title = state.language === "fr" ? "Naya — Ton argent, tes projets" : "Naya — Your money, your plans";
  }
  function updateProfile() {
    const profileName = typeof state.profile.name === "string" ? state.profile.name.trim() : "";
    const name = profileName || t("mySpace");
    const initial = profileName.charAt(0).toUpperCase() || "＋";
    document.getElementById("sidebar-name").textContent = name;
    document.querySelector("#open-profile .profile-copy small").textContent = state.profile.type ? personTypeLabel(state.profile.type) : t("personalSpace");
    ["sidebar-avatar", "top-avatar"].forEach((id) => {
      const element = document.getElementById(id);
      element.textContent = initial;
      element.style.background = state.profile.color || "#d9e8f8";
    });
    document.getElementById("goal-count").textContent = state.goals.length;
  }
  function render() {
    if (pageAnimationContext) {
      pageAnimationContext.revert();
      pageAnimationContext = null;
    }
    applyLanguage();
    updateProfile();
    document.querySelectorAll(".nav-link").forEach((item) => item.classList.toggle("active", item.dataset.page === currentPage));
    document.getElementById("breadcrumb-page").textContent = t(pageKeys[currentPage]);
    const renderers = { home: renderHome, goals: renderGoals, transactions: renderTransactions, budgets: renderBudgets, analytics: renderAnalytics, closing: renderClosing };
    content.innerHTML = renderers[currentPage]();
    document.getElementById("notification-dot").classList.toggle("hidden", !hasReminder());
    animatePageContent();
  }
  function pageHeader(eyebrow, title, subtitle, action = "") {
    return `<div class="page-heading"><div><div class="eyebrow">${esc(eyebrow)}</div><h1>${esc(title)}</h1><p class="subheading">${esc(subtitle)}</p></div>${action}</div>`;
  }
  function getGreeting() {
    const hour = new Date().getHours();
    if (state.language === "en") return hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
    return hour < 12 ? "Bonjour" : hour < 18 ? "Bon après-midi" : "Bonsoir";
  }
  function renderHome() {
    const items = currentMonthTransactions();
    const { income, expense } = totals(items);
    const balance = income - expense;
    const goalSaved = state.goals.reduce((sum, item) => sum + Number(item.current), 0);
    const action = `<button class="btn btn-primary" data-action="new-transaction"><span class="plus">+</span>${esc(t("addOperation"))}</button>`;
    const stats = [
      [t("balance"), formatMoney(balance), "↗", "green", `${t("fromLastMonth")}`],
      [t("income"), formatMoney(income), "↓", "blue", `${items.filter((x) => x.type === "income").length} ${t("transactions").toLowerCase()}`],
      [t("expenses"), formatMoney(expense), "↗", "orange", `${items.filter((x) => x.type === "expense").length} ${t("transactions").toLowerCase()}`],
      [t("savings"), formatMoney(goalSaved), "◎", "purple", `${state.goals.length} ${t("goalCount")}`]
    ];
    const statHTML = stats.map(([label, amount, icon, color, foot]) => `<article class="card stat-card"><div class="stat-top"><span>${esc(label)}</span><span class="stat-icon ${color}">${icon}</span></div><div class="stat-value">${esc(amount)}</div><div class="stat-foot"><span class="positive">●</span> ${esc(foot)}</div></article>`).join("");
    const quickActions = `<section class="quick-actions"><div class="quick-actions-label">${esc(t("quickActions"))}</div><div class="quick-action-list"><button class="quick-action income-action" data-action="new-transaction" data-type="income"><span class="quick-action-icon">↙</span><span>${esc(t("addIncome"))}</span><b>＋</b></button><button class="quick-action expense-action" data-action="new-transaction" data-type="expense"><span class="quick-action-icon">↗</span><span>${esc(t("addExpense"))}</span><b>＋</b></button><button class="quick-action goal-action" data-action="new-goal"><span class="quick-action-icon">◎</span><span>${esc(t("quickGoal"))}</span><b>＋</b></button><button class="quick-action budget-action" data-action="new-budget"><span class="quick-action-icon">▤</span><span>${esc(t("quickBudget"))}</span><b>＋</b></button></div></section>`;
    const goalRows = state.goals.slice(0, 3).map((goal) => `<div class="goal-row"><span class="goal-emoji">${esc(goal.icon || "🎯")}</span><div class="goal-info"><strong>${esc(goal.name)}</strong><div class="progress-track"><div class="progress-fill" style="width:${progress(goal.current, goal.target)}%"></div></div><span class="goal-money">${formatMoney(goal.current)} / ${formatMoney(goal.target)}</span></div><span class="goal-percent">${Math.round(progress(goal.current, goal.target))}%</span></div>`).join("");
    const recent = [...items].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 4);
    const recentHTML = recent.length ? recent.map(transactionRow).join("") : emptyState("🧾", t("noTransactions"), t("noTransactionsBody"), `<button class="btn btn-primary btn-small" data-action="new-transaction">${esc(t("addOperation"))}</button>`);
    const hasTransactions = state.transactions.length > 0;
    return `${pageHeader(`${getGreeting()}${state.profile.name ? `, ${state.profile.name}` : ""}`, t("overviewTitle"), t("overviewSub"), action)}
      ${state.profile.name ? "" : `<button class="personalize-banner" data-action="open-profile"><span class="personalize-icon">✳</span><span><strong>${esc(t("personalize"))}</strong><small>${esc(t("personalizeHint"))}</small></span><span class="personalize-arrow">↗</span></button>`}
      ${quickActions}
      <section class="grid stats-grid">${statHTML}</section>
      <section class="grid dashboard-grid">
        <article class="card panel"><div class="panel-heading"><div><h2>${esc(t("cashFlow"))}</h2><p>${esc(t("thisYear"))}</p></div>${hasTransactions ? `<div class="chart-legend"><span class="legend-item"><i class="legend-dot income"></i>${esc(t("income"))}</span><span class="legend-item"><i class="legend-dot expense"></i>${esc(t("expenses"))}</span></div>` : ""}</div>${hasTransactions ? renderFlowChart() : emptyState("◷", t("noData"), t("noTransactionsBody"), `<button class="btn btn-primary btn-small" data-action="new-transaction">${esc(t("addOperation"))}</button>`)}</article>
        <article class="card panel"><div class="panel-heading"><div><h2>${esc(t("objectives"))}</h2><p>${state.goals.length} ${esc(t("goalCount"))}</p></div><button class="text-link" data-page-link="goals">${esc(t("seeAll"))} →</button></div><div class="goal-list">${goalRows || emptyState("🎯", t("noGoals"), t("noGoalsBody"), `<button class="btn btn-secondary btn-small" data-action="new-goal">${esc(t("newGoal"))}</button>`)}</div></article>
      </section>
      <section class="grid dashboard-bottom">
        <article class="card panel"><div class="panel-heading"><div><h2>${esc(t("recentOperations"))}</h2><p>${esc(monthLabel(selectedMonth))}</p></div><button class="text-link" data-page-link="transactions">${esc(t("seeOperations"))} →</button></div><div class="transactions-list">${recentHTML}</div></article>
        <article class="card insight-card"><div class="insight-orbit"></div><div class="eyebrow">${esc(t("friendlyAdvice"))}</div><h2>${esc(t("adviceTitle"))}</h2><p>${esc(t("adviceBody"))}</p><button class="btn" data-page-link="analytics">${esc(t("seeMyAnalysis"))} →</button></article>
      </section>`;
  }
  function renderFlowChart() {
    const months = [];
    const today = new Date();
    for (let offset = 5; offset >= 0; offset--) {
      const date = new Date(today.getFullYear(), today.getMonth() - offset, 1);
      const month = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
      const sums = totals(monthTransactions(month));
      months.push({ month, income: sums.income, expense: sums.expense, label: new Intl.DateTimeFormat(state.language === "fr" ? "fr-FR" : "en-US", { month: "short" }).format(date) });
    }
    const max = Math.max(1, ...months.flatMap((item) => [item.income, item.expense]));
    const y = (value) => 158 - (value / max) * 128;
    const x = (index) => 38 + index * 75;
    const path = (key) => months.map((item, index) => `${index ? "L" : "M"}${x(index)} ${y(item[key]).toFixed(1)}`).join(" ");
    const firstArea = `${months.map((item, index) => `${index ? "L" : "M"}${x(index)} ${y(item.income).toFixed(1)}`).join(" ")} L${x(5)} 160 L${x(0)} 160 Z`;
    const labels = months.map((item, index) => `<text class="chart-label" x="${x(index)}" y="181" text-anchor="middle">${esc(item.label)}</text>`).join("");
    const points = months.map((item, index) => `<circle class="chart-point-income" cx="${x(index)}" cy="${y(item.income)}" r="3.3"><title>${esc(item.label)} · ${esc(formatMoney(item.income))}</title></circle>`).join("");
    return `<div class="chart-wrap"><svg viewBox="0 0 430 190" role="img" aria-label="${esc(t("incomeVsExpenses"))}"><defs><linearGradient id="income-gradient" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#7eae8f" stop-opacity=".25"/><stop offset="1" stop-color="#7eae8f" stop-opacity="0"/></linearGradient></defs><line class="chart-grid-line" x1="30" y1="30" x2="410" y2="30"/><line class="chart-grid-line" x1="30" y1="72" x2="410" y2="72"/><line class="chart-grid-line" x1="30" y1="115" x2="410" y2="115"/><line class="chart-grid-line" x1="30" y1="158" x2="410" y2="158"/><path class="chart-area" d="${firstArea}"/><path class="chart-line-income" d="${path("income")}"/><path class="chart-line-expense" d="${path("expense")}"/>${points}${labels}</svg></div>`;
  }
  function transactionRow(item) {
    const icon = categoryIcons[item.category] || "🧾";
    const isIncome = item.type === "income";
    return `<div class="transaction-row"><span class="transaction-icon">${icon}</span><span class="transaction-copy"><strong>${esc(item.description || categoryLabel(item.category))}</strong><small>${esc(categoryLabel(item.category))}</small></span><span class="transaction-date">${esc(formatDate(item.date))}</span><span class="transaction-amount ${isIncome ? "income" : "expense"}">${isIncome ? "+" : "−"}${esc(formatMoney(item.amount))}</span></div>`;
  }
  function renderGoals() {
    const cards = state.goals.map((goal) => {
      const pct = Math.round(progress(goal.current, goal.target));
      const pred = predictDate(goal);
      return `<article class="card goal-card"><div class="goal-card-top"><span class="goal-emoji">${esc(goal.icon || "🎯")}</span><span class="goal-percent">${pct}%</span></div><h3>${esc(goal.name)}</h3><div class="goal-money">${formatMoney(goal.current)} <span>/ ${formatMoney(goal.target)}</span></div><div class="progress-track"><div class="progress-fill ${pct >= 80 ? "orange" : ""}" style="width:${pct}%"></div></div><div class="goal-card-foot"><span>${esc(t("deadline"))} ${esc(formatDate(goal.due, { day: "numeric", month: "short", year: "numeric" }))}</span><span>${pct}% ${esc(t("reached"))}</span></div>${pred ? `<p class="modal-description" style="margin-top:11px">${esc(t("predicted"))} ${esc(formatDate(pred, { day: "numeric", month: "short", year: "numeric" }))}.</p>` : ""}<div class="goal-card-actions"><button class="btn btn-primary btn-small" data-action="contribute-goal" data-id="${esc(goal.id)}">＋ ${esc(t("addMoney"))}</button><button class="btn btn-secondary btn-small" data-action="edit-goal" data-id="${esc(goal.id)}">${esc(t("edit"))}</button><button class="mini-action" aria-label="${esc(t("delete"))}" data-action="delete-goal" data-id="${esc(goal.id)}">⌫</button></div></article>`;
    }).join("");
    const earned = state.badges.includes("first-goal");
    const badgeText = earned ? t("firstGoalBadge") : t("noGoalBadge");
    return `${pageHeader(t("goals"), t("goalPageTitle"), t("goalPageSub"), `<button class="btn btn-primary" data-action="new-goal"><span class="plus">+</span>${esc(t("newGoal"))}</button>`)}<section class="grid goals-grid">${cards || `<div class="card" style="grid-column:1/-1">${emptyState("🎯", t("noGoals"), t("noGoalsBody"), `<button class="btn btn-primary btn-small" data-action="new-goal">${esc(t("newGoal"))}</button>`)}</div>`}</section><div class="section-spacer"></div><article class="card panel"><div class="panel-heading" style="margin:0"><div><div class="eyebrow">${esc(state.language === "fr" ? "TES PETITES VICTOIRES" : "YOUR LITTLE WINS")}</div><h2 style="margin-top:7px">🏅 ${esc(badgeText)}</h2></div><span class="type-pill ${earned ? "income" : ""}">${earned ? "✓" : "✧"} ${earned ? esc(state.language === "fr" ? "Débloqué" : "Unlocked") : esc(state.language === "fr" ? "À débloquer" : "To unlock")}</span></div></article>`;
  }
  function predictDate(goal) {
    const weekly = Number(goal.weekly) || 0;
    const remaining = Math.max(0, Number(goal.target) - Number(goal.current));
    if (!weekly || !remaining) return null;
    const date = new Date();
    date.setDate(date.getDate() + Math.ceil(remaining / weekly) * 7);
    return date.toISOString().slice(0, 10);
  }
  function renderTransactions() {
    const entries = [...state.transactions].sort((a, b) => b.date.localeCompare(a.date));
    const table = entries.length ? `<div class="table-wrap"><table class="data-table"><thead><tr><th>${esc(t("date"))}</th><th>${esc(t("description"))}</th><th>${esc(t("category"))}</th><th>${esc(t("type"))}</th><th>${esc(t("amount"))}</th><th>${esc(t("actions"))}</th></tr></thead><tbody>${entries.map((item) => {
      const searchable = normalizeSearch(`${item.description || ""} ${categoryLabel(item.category)} ${item.amount} ${item.date} ${t(item.type === "income" ? "incomeWord" : "expenseWord")}`);
      const visible = (transactionFilter === "all" || item.type === transactionFilter)
        && (transactionCategoryFilter === "all" || item.category === transactionCategoryFilter)
        && (transactionPeriodFilter === "all" || item.date.slice(0, 7) === selectedMonth)
        && (!transactionSearch || searchable.includes(normalizeSearch(transactionSearch)));
      return `<tr data-category="${esc(item.category)}" data-type="${esc(item.type)}" data-date="${esc(item.date)}" data-search="${esc(searchable)}" ${visible ? "" : "hidden"}><td>${esc(formatDate(item.date, { day: "numeric", month: "short", year: "numeric" }))}</td><td>${esc(item.description || categoryLabel(item.category))}</td><td>${esc(categoryLabel(item.category))}</td><td><span class="type-pill ${item.type}">${item.type === "income" ? "↙" : "↗"} ${esc(t(item.type === "income" ? "incomeWord" : "expenseWord"))}</span></td><td class="transaction-amount ${item.type}">${item.type === "income" ? "+" : "−"}${esc(formatMoney(item.amount))}</td><td><span class="row-actions"><button class="mini-action" aria-label="${esc(t("edit"))}" data-action="edit-transaction" data-id="${esc(item.id)}">✎</button><button class="mini-action" aria-label="${esc(t("delete"))}" data-action="delete-transaction" data-id="${esc(item.id)}">⌫</button></span></td></tr>`;
    }).join("")}</tbody></table></div><div class="empty-state filter-empty" id="transaction-filter-empty" ${entries.length === 0 ? "" : "hidden"}>${esc(t("noFilterMatches"))}</div>` : emptyState("🧾", t("noTransactions"), t("noTransactionsBody"), `<button class="btn btn-primary btn-small" data-action="new-transaction">${esc(t("addOperation"))}</button>`);
    const cats = [...categoriesFor("income"), ...categoriesFor("expense")];
    return `${pageHeader(t("transactions"), t("transactionPageTitle"), t("transactionPageSub"), `<button class="btn btn-primary" data-action="new-transaction"><span class="plus">+</span>${esc(t("addOperation"))}</button>`)}<article class="card panel"><div class="panel-heading"><div><h2>${esc(t("transactions"))}</h2><p><span id="transaction-result-count">${state.transactions.length}</span> ${esc(t("transactions").toLowerCase())}</p></div></div><div class="transaction-filters"><label class="search-field"><span aria-hidden="true">⌕</span><input id="transaction-search" type="search" placeholder="${esc(t("searchTransactions"))}" value="${esc(transactionSearch)}" aria-label="${esc(t("search"))}"></label><select class="filter-select" id="transaction-filter" aria-label="${esc(t("type"))}"><option value="all">${esc(t("allTypes"))}</option><option value="income" ${transactionFilter === "income" ? "selected" : ""}>${esc(t("incomeWord"))}</option><option value="expense" ${transactionFilter === "expense" ? "selected" : ""}>${esc(t("expenseWord"))}</option></select><select class="filter-select" id="category-filter" aria-label="${esc(t("category"))}"><option value="all">${esc(t("allCategories"))}</option>${cats.map((category) => `<option value="${esc(category)}" ${transactionCategoryFilter === category ? "selected" : ""}>${esc(categoryLabel(category))}</option>`).join("")}</select><select class="filter-select" id="transaction-period-filter" aria-label="${esc(t("month"))}"><option value="all" ${transactionPeriodFilter === "all" ? "selected" : ""}>${esc(t("anyPeriod"))}</option><option value="month" ${transactionPeriodFilter === "month" ? "selected" : ""}>${esc(t("selectedMonth"))} · ${esc(monthLabel(selectedMonth))}</option></select><input class="filter-select month-filter" id="transaction-month" type="month" value="${esc(selectedMonth)}" aria-label="${esc(t("month"))}"></div><div id="transaction-table">${table}</div></article>`;
  }
  function applyTransactionFilters() {
    const rows = [...document.querySelectorAll("#transaction-table tbody tr")];
    let visibleCount = 0;
    rows.forEach((row) => {
      const visible = (transactionFilter === "all" || row.dataset.type === transactionFilter)
        && (transactionCategoryFilter === "all" || row.dataset.category === transactionCategoryFilter)
        && (transactionPeriodFilter === "all" || row.dataset.date.slice(0, 7) === selectedMonth)
        && (!transactionSearch || row.dataset.search.includes(normalizeSearch(transactionSearch)));
      row.hidden = !visible;
      if (visible) visibleCount++;
    });
    const count = document.getElementById("transaction-result-count");
    if (count) count.textContent = visibleCount;
    const empty = document.getElementById("transaction-filter-empty");
    if (empty) empty.hidden = visibleCount > 0;
  }
  function budgetSpent(budget) {
    return currentMonthTransactions().filter((item) => item.type === "expense" && item.category === budget.category).reduce((sum, item) => sum + Number(item.amount), 0);
  }
  function renderBudgets() {
    const rows = state.budgets.map((budget) => {
      const spent = budgetSpent(budget);
      const over = spent > budget.limit;
      const pct = budget.limit ? Math.min(100, spent / budget.limit * 100) : 0;
      return `<div class="budget-row ${over ? "over" : ""}"><span class="goal-emoji">${categoryIcons[budget.category] || "🧾"}</span><span class="budget-label"><strong>${esc(categoryLabel(budget.category))}</strong><small>${esc(over ? t("overBudget") : `${Math.round(pct)}% ${t("spent").toLowerCase()}`)}</small></span><span class="budget-progress"><span class="progress-track"><span class="progress-fill" style="display:block;width:${pct}%"></span></span><small>${formatMoney(spent)} ${esc(t("spent").toLowerCase())}</small></span><span class="budget-amount ${over ? "over" : ""}">${over ? "−" : ""}${formatMoney(Math.abs(budget.limit - spent))}<small style="display:block;color:#a0a7a1;font-size:9px;font-weight:400">${esc(t("remaining"))}</small></span><span class="row-actions"><button class="mini-action" aria-label="${esc(t("edit"))}" data-action="edit-budget" data-id="${esc(budget.id)}">✎</button><button class="mini-action" aria-label="${esc(t("delete"))}" data-action="delete-budget" data-id="${esc(budget.id)}">⌫</button></span></div>`;
    }).join("");
    return `${pageHeader(t("budgets"), t("budgetPageTitle"), t("budgetPageSub"), `<button class="btn btn-primary" data-action="new-budget"><span class="plus">+</span>${esc(t("newBudget"))}</button>`)}<article class="card panel"><div class="panel-heading"><div><h2>${esc(monthLabel(selectedMonth))}</h2><p>${esc(t("budgets"))}</p></div><select class="filter-select" id="budget-month">${monthOptions()}</select></div><div class="budget-list">${rows || emptyState("▤", t("budgetEmpty"), t("budgetEmptyBody"), `<button class="btn btn-primary btn-small" data-action="new-budget">${esc(t("newBudget"))}</button>`)}</div></article>`;
  }
  function renderAnalytics() {
    const { income, expense } = totals(currentMonthTransactions());
    const byCategory = {};
    currentMonthTransactions().filter((item) => item.type === "expense").forEach((item) => { byCategory[item.category] = (byCategory[item.category] || 0) + Number(item.amount); });
    const sorted = Object.entries(byCategory).sort((a, b) => b[1] - a[1]);
    const max = sorted[0]?.[1] || 1;
    const bars = sorted.length ? sorted.map(([category, amount]) => `<div class="category-bar-row"><span class="category-bar-label">${esc(categoryLabel(category))}</span><span class="category-bar-track"><span class="category-bar-fill" style="display:block;width:${amount / max * 100}%"></span></span><span class="category-bar-value">${esc(formatMoney(amount))}</span></div>`).join("") : emptyState("◷", t("noData"), "");
    const needs = currentMonthTransactions().filter((item) => item.type === "expense" && expenseClass.includes(item.category)).reduce((sum, item) => sum + Number(item.amount), 0);
    const wants = Math.max(0, expense - needs);
    const savings = Math.max(0, income - expense);
    const base = income || 1;
    const values = [["needs", t("needs"), needs / base * 100], ["wants", t("wants"), wants / base * 100], ["savings", t("savingsLabel"), savings / base * 100]];
    const rule = income > 0 ? values.map(([key, label, value]) => `<div class="rule-row"><span>${esc(label)}</span><span class="rule-track"><span class="rule-fill ${key}" style="display:block;width:${Math.min(100, value / ({ needs: 50, wants: 30, savings: 20 }[key]) * 100)}%"></span></span><strong>${Math.round(value)}%</strong></div>`).join("") : emptyState("◷", t("noData"), t("noTransactionsBody"));
    const okay = income > 0 && needs <= income * .55 && wants <= income * .35 && savings >= income * .1;
    const months = [];
    const now = new Date();
    for (let offset = 5; offset >= 0; offset--) {
      const d = new Date(now.getFullYear(), now.getMonth() - offset, 1);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
      const sums = totals(monthTransactions(key));
      months.push({ date: d, income: sums.income, expense: sums.expense });
    }
    const monthlyIncomeMax = Math.max(1, ...months.map((item) => item.income));
    const monthlyExpenseMax = Math.max(1, ...months.map((item) => item.expense));
    const monthlyBars = months.map((item) => {
      const monthName = new Intl.DateTimeFormat(state.language === "fr" ? "fr-FR" : "en-US", { month: "short" }).format(item.date);
      return `<div class="category-bar-row"><span class="category-bar-label">${esc(monthName)} · ${esc(t("incomeWord").toLowerCase())}</span><span class="category-bar-track"><span class="category-bar-fill" style="background:#4b8968;width:${item.income / monthlyIncomeMax * 100}%"></span></span><span class="category-bar-value">${esc(formatMoney(item.income))}</span></div><div class="category-bar-row"><span class="category-bar-label">${esc(monthName)} · ${esc(t("expenseWord").toLowerCase())}</span><span class="category-bar-track"><span class="category-bar-fill" style="background:#e6a26b;width:${item.expense / monthlyExpenseMax * 100}%"></span></span><span class="category-bar-value">${esc(formatMoney(item.expense))}</span></div>`;
    }).join("");
    return `${pageHeader(t("analytics"), t("analyticsTitle"), t("analyticsSub"), `<select class="filter-select" id="analytics-month">${monthOptions()}</select>`)}<section class="grid analytics-grid"><article class="card panel"><div class="panel-heading"><div><h2>${esc(t("expensesByCategory"))}</h2><p>${esc(monthLabel(selectedMonth))}</p></div></div><div class="category-bars">${bars}</div></article><article class="card panel"><div class="panel-heading"><div><h2>${esc(t("ruleTitle"))}</h2><p>${esc(t("ruleSub"))}</p></div></div><div class="rule-rows">${rule}</div>${income > 0 ? `<div class="alert-note ${okay ? "good" : ""}">${esc(okay ? t("balanced") : t("rebalance"))}</div>` : ""}</article><article class="card panel" style="grid-column:1/-1"><div class="panel-heading"><div><h2>${esc(t("incomeVsExpenses"))}</h2><p>${esc(t("thisYear"))}</p></div>${state.transactions.length ? `<div class="chart-legend"><span class="legend-item"><i class="legend-dot income"></i>${esc(t("income"))}</span><span class="legend-item"><i class="legend-dot expense"></i>${esc(t("expenses"))}</span></div>` : ""}</div>${state.transactions.length ? `<div class="category-bars">${monthlyBars}</div>` : emptyState("◷", t("noData"), t("noTransactionsBody"))}</article><article class="card panel" style="grid-column:1/-1"><div class="panel-heading"><div><h2>${esc(t("objectives"))}</h2><p>${esc(t("goals"))}</p></div></div><div class="category-bars">${state.goals.map((goal) => `<div class="category-bar-row"><span class="category-bar-label">${esc(goal.name)}</span><span class="category-bar-track"><span class="category-bar-fill" style="width:${progress(goal.current,goal.target)}%"></span></span><span class="category-bar-value">${Math.round(progress(goal.current,goal.target))}%</span></div>`).join("") || `<span class="subheading">${esc(t("noData"))}</span>`}</div></article></section>`;
  }
  function renderClosing() {
    const items = monthTransactions(selectedMonth);
    const { income, expense } = totals(items);
    const balance = income - expense;
    const rate = income > 0 ? Math.round(Math.max(0, balance) / income * 100) : 0;
    const cards = [[t("totalIncome"), formatMoney(income), "green"], [t("totalExpenses"), formatMoney(expense), ""], [t("remainingBalance"), formatMoney(balance), balance < 0 ? "red" : "green"], [t("savingsRate"), `${rate}%`, ""]];
    return `${pageHeader(t("monthClose"), t("closingTitle"), t("closingSub"), "")}<article class="card panel"><div class="panel-heading"><div><h2>${esc(t("closeReport"))} · ${esc(monthLabel(selectedMonth))}</h2><p>${esc(t("sourceSimulation"))}</p></div><label class="eyebrow">${esc(t("month"))} <select class="filter-select" id="closing-month">${monthOptions()}</select></label></div><section class="grid closing-summary">${cards.map(([label,value,color]) => `<article class="card closing-card"><span>${esc(label)}</span><strong class="${color}">${esc(value)}</strong></article>`).join("")}</section><div class="panel-heading"><div><h2>${esc(t("transactions"))}</h2><p>${items.length} ${esc(t("transactions").toLowerCase())}</p></div><div class="row-actions"><button class="btn btn-secondary btn-small" data-action="export-pdf">▧ ${esc(t("exportPdf"))}</button><button class="btn btn-primary btn-small" data-action="export-xlsx">↓ ${esc(t("exportExcel"))}</button></div></div>${items.length ? `<div class="table-wrap"><table class="data-table"><thead><tr><th>${esc(t("date"))}</th><th>${esc(t("description"))}</th><th>${esc(t("category"))}</th><th>${esc(t("type"))}</th><th>${esc(t("amount"))}</th></tr></thead><tbody>${items.sort((a,b)=>a.date.localeCompare(b.date)).map((item) => `<tr><td>${esc(formatDate(item.date,{day:"numeric",month:"short",year:"numeric"}))}</td><td>${esc(item.description || categoryLabel(item.category))}</td><td>${esc(categoryLabel(item.category))}</td><td>${esc(t(item.type === "income" ? "incomeWord":"expenseWord"))}</td><td>${esc(formatMoney(item.amount))}</td></tr>`).join("")}</tbody></table></div>` : emptyState("📅", t("emptyMonth"), "")}<p class="modal-description no-print" style="margin-top:16px">${esc(t("printHint"))}</p></article>`;
  }

  function showModal(title, body, onSubmit, submitLabel = t("save")) {
    modalReturnFocus = document.activeElement;
    modal.innerHTML = `<div class="modal-head"><div><div class="eyebrow">NAYA</div><h2 id="modal-title">${esc(title)}</h2></div><button class="modal-close" type="button" aria-label="${esc(t("cancel"))}" data-action="close-modal">×</button></div>${body}`;
    modalBackdrop.hidden = false;
    document.body.style.overflow = "hidden";
    const form = modal.querySelector("form");
    if (form && onSubmit) form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const submit = form.querySelector('button[type="submit"]');
      if (submit.disabled) return;
      submit.disabled = true;
      try {
        await onSubmit(new FormData(form));
      } catch (error) {
        console.error("Could not save Naya form.", error);
        toast(error instanceof Error ? error.message : t("profileSaveFailed"), true);
      } finally {
        if (submit.isConnected) submit.disabled = false;
      }
    });
    modal.querySelector("input,select,button")?.focus();
  }
  function closeModal() {
    modalBackdrop.hidden = true;
    document.body.style.overflow = "";
    modal.innerHTML = "";
    modalReturnFocus?.focus?.();
  }
  function field(label, name, value = "", type = "text", required = false, extra = "") {
    return `<div class="field"><label for="field-${name}">${esc(label)}</label><input id="field-${name}" name="${esc(name)}" type="${type}" value="${esc(value)}" ${required ? "required" : ""} ${extra}></div>`;
  }
  function amountInputAttributes(minimum = "1") {
    const step = amountStep();
    return `min="${currencyDigits() && minimum !== "0" ? step : minimum}" step="${step}" inputmode="${currencyDigits() ? "decimal" : "numeric"}"`;
  }
  function categorySelect(type, selected = "") {
    const values = categoriesFor(type);
    const localizedOptions = values.map((item) => `<option value="${esc(item)}" ${item === selected ? "selected" : ""}>${esc(categoryLabel(item))}</option>`).join("");
    const customVisible = selected === "__custom__";
    return `<div class="field"><label for="field-category">${esc(t("transactionCategory"))}</label><select id="field-category" name="category" required>${localizedOptions}<option value="__custom__" ${customVisible ? "selected" : ""}>${esc(t("customCategory"))}</option></select><div class="custom-category-field" ${customVisible ? "" : "hidden"}><input name="customCategory" type="text" maxlength="32" placeholder="${esc(t("customCategoryName"))}" ${customVisible ? "required" : ""}></div></div>`;
  }
  function openTransactionForm(existing = null, initialType = "expense") {
    const type = existing?.type || initialType;
    const quickAmounts = currencyDigits() ? [10,25,50,100] : [1000,2500,5000,10000];
    const body = `<form class="modal-form"><div class="form-grid"><div class="field"><label for="field-type">${esc(t("transactionType"))}</label><select id="field-type" name="type"><option value="expense" ${type === "expense" ? "selected" : ""}>${esc(t("expenseWord"))}</option><option value="income" ${type === "income" ? "selected" : ""}>${esc(t("incomeWord"))}</option></select></div>${categorySelect(type, existing?.category || categoriesFor(type)[0])}<div class="field full">${field(`${t("transactionAmount")} (${currencyCode()})`, "amount", existing?.amount || "", "number", true, `${amountInputAttributes()} placeholder="Ex. ${currencyDigits() ? "25.50" : "5 000"}"`)}<small class="field-hint">${esc(t("amountHint"))}</small><div class="amount-shortcuts"><span>${esc(t("amountShortcuts"))}</span>${quickAmounts.map((amount) => `<button type="button" class="amount-chip" data-action="set-amount" data-amount="${amount}">${esc(formatMoney(amount))}</button>`).join("")}</div></div>${field(t("transactionDate"), "date", existing?.date || new Date().toISOString().slice(0,10), "date", true)}<div class="field">${field(t("optionalDescription"), "description", existing?.description || "", "text", false, 'maxlength="80" placeholder="Ex. Courses du marché"')}</div></div><div class="form-actions"><button class="btn btn-secondary" type="button" data-action="close-modal">${esc(t("cancel"))}</button><button class="btn btn-primary" type="submit">${esc(existing ? t("saveChanges") : t("save"))}</button></div></form>`;
    showModal(t(existing ? "editTransaction" : "newTransaction"), body, (data) => {
      const result = Object.fromEntries(data.entries());
      const amount = Number(result.amount);
      if (!Number.isFinite(amount) || amount <= 0) return toast("Entre un montant supérieur à zéro.", true);
      let category = result.category;
      if (category === "__custom__") {
        category = String(result.customCategory || "").trim();
        if (!category || category.length > 32) return toast("Saisis un nom de catégorie (32 caractères maximum).", true);
        const duplicate = categoriesFor(result.type).some((item) => normalizeSearch(item) === normalizeSearch(category));
        if (duplicate) return toast("Cette catégorie existe déjà.", true);
        state.customCategories[result.type].push(category);
      }
      if (!categoriesFor(result.type).includes(category)) return toast("Choisis une catégorie valide.", true);
      const item = { id: existing?.id || uid(), type: result.type, amount, category, date: result.date, description: result.description.trim() };
      if (existing) state.transactions = state.transactions.map((transaction) => transaction.id === existing.id ? item : transaction);
      else state.transactions.push(item);
      persist(); closeModal(); render(); toast(t("operationSaved"));
    });
    const typeSelect = modal.querySelector("#field-type");
    const bindCustomCategory = () => {
      modal.querySelector("#field-category").addEventListener("change", (event) => {
        const customField = modal.querySelector(".custom-category-field");
        const customInput = customField.querySelector("input");
        const selectedCustom = event.target.value === "__custom__";
        customField.hidden = !selectedCustom;
        customInput.required = selectedCustom;
        if (selectedCustom) customInput.focus();
      });
    };
    typeSelect.addEventListener("change", () => {
      const old = modal.querySelector("#field-category").value;
      const wrapper = modal.querySelector("#field-category").parentElement;
      wrapper.outerHTML = categorySelect(typeSelect.value, categoriesFor(typeSelect.value).includes(old) ? old : categoriesFor(typeSelect.value)[0]);
      bindCustomCategory();
    });
    bindCustomCategory();
  }
  const goalIcons = ["🎯","💻","🌊","🌱","🏠","🎓","🚲","✈️","💍","📱"];
  function openGoalForm(existing = null) {
    const body = `<form class="modal-form"><div class="form-grid">${field(t("goalName"),"name",existing?.name || "","text",true)}${field(t("targetAmount"),"target",existing?.target || "","number",true,amountInputAttributes())}${field(t("currentAmount"),"current",existing?.current ?? 0,"number",true,amountInputAttributes("0"))}${field(t("dueDate"),"due",existing?.due || "","date",true)}${field(`${t("weeklySaving")} (${currencyCode()})`,"weekly",existing?.weekly || "","number",false,amountInputAttributes("0"))}<div class="field full"><label>${esc(t("chooseIcon"))}</label><div class="emoji-choice">${goalIcons.map((icon) => `<button type="button" data-icon-choice="${icon}" class="${(existing?.icon || "🎯") === icon ? "selected" : ""}">${icon}</button>`).join("")}<input type="hidden" name="icon" value="${esc(existing?.icon || "🎯")}"></div></div></div><div class="form-actions"><button class="btn btn-secondary" type="button" data-action="close-modal">${esc(t("cancel"))}</button><button class="btn btn-primary" type="submit">${esc(existing ? t("saveChanges") : t("create"))}</button></div></form>`;
    showModal(t(existing ? "editGoalTitle" : "newGoalTitle"), body, (data) => {
      const result = Object.fromEntries(data.entries());
      const target = Number(result.target), current = Number(result.current);
      if (!result.name.trim() || !Number.isFinite(target) || target <= 0 || !Number.isFinite(current) || current < 0) return toast("Vérifie le nom et les montants de ton objectif.", true);
      if (current > target) return toast("Le montant actuel ne peut pas dépasser le montant cible.", true);
      const item = { id: existing?.id || uid(), name: result.name.trim(), target, current, due: result.due, weekly: Number(result.weekly) || 0, icon: result.icon || "🎯" };
      if (existing) state.goals = state.goals.map((goal) => goal.id === existing.id ? item : goal); else state.goals.push(item);
      persist(); closeModal(); render(); toast(t("goalSaved"));
    });
    modal.querySelectorAll("[data-icon-choice]").forEach((button) => button.addEventListener("click", () => {
      modal.querySelector('[name="icon"]').value = button.dataset.iconChoice;
      modal.querySelectorAll("[data-icon-choice]").forEach((choice) => choice.classList.toggle("selected", choice === button));
    }));
  }
  function contributeToGoal(id) {
    const goal = state.goals.find((item) => item.id === id);
    if (!goal) return;
    const body = `<form class="modal-form"><p class="modal-description">${esc(goal.name)} · ${formatMoney(goal.current)} / ${formatMoney(goal.target)}</p>${field(`${t("contributionAmount")} (${currencyCode()})`,"amount","","number",true,amountInputAttributes())}<div class="form-actions"><button class="btn btn-secondary" type="button" data-action="close-modal">${esc(t("cancel"))}</button><button class="btn btn-primary" type="submit">${esc(t("addMoney"))}</button></div></form>`;
    showModal(t("addToGoal"), body, (data) => {
      const amount = Number(data.get("amount"));
      if (!Number.isFinite(amount) || amount <= 0) return toast("Entre un montant supérieur à zéro.", true);
      goal.current = Math.min(Number(goal.target), Number(goal.current) + amount);
      const unlocked = goal.current >= goal.target && !state.badges.includes("first-goal");
      if (unlocked) state.badges.push("first-goal");
      persist(); closeModal(); render();
      if (unlocked) toast(t("firstGoalBadge")); else toast(t("contributionSaved"));
    }, t("addMoney"));
  }
  function openBudgetForm(existing = null) {
    const categoriesAvailable = categoriesFor("expense");
    const selectedCategory = existing?.category || categoriesAvailable[0];
    const body = `<form class="modal-form"><div class="form-grid"><div class="field full"><label for="field-budget-category">${esc(t("budgetName"))}</label><select id="field-budget-category" name="category" required>${categoriesAvailable.map((item) => `<option value="${esc(item)}" ${item === selectedCategory ? "selected" : ""}>${esc(categoryLabel(item))}</option>`).join("")}<option value="__custom__">${esc(t("customCategory"))}</option></select><div class="custom-category-field" hidden><input name="customCategory" type="text" maxlength="32" placeholder="${esc(t("customCategoryName"))}"></div></div>${field(`${t("budgetLimit")} (${currencyCode()})`,"limit",existing?.limit || "","number",true,`${amountInputAttributes()} placeholder="Ex. ${currencyDigits() ? "250.00" : "20 000"}"`)}</div><div class="form-actions"><button class="btn btn-secondary" type="button" data-action="close-modal">${esc(t("cancel"))}</button><button class="btn btn-primary" type="submit">${esc(existing ? t("saveChanges") : t("create"))}</button></div></form>`;
    showModal(t(existing ? "editBudgetTitle" : "newBudgetTitle"), body, (data) => {
      let category = data.get("category");
      const limit = Number(data.get("limit"));
      if (category === "__custom__") {
        category = String(data.get("customCategory") || "").trim();
        if (!category || category.length > 32) return toast("Saisis un nom de catégorie (32 caractères maximum).", true);
        const duplicate = categoriesFor("expense").some((item) => normalizeSearch(item) === normalizeSearch(category));
        if (duplicate) return toast("Cette catégorie existe déjà.", true);
        state.customCategories.expense.push(category);
      }
      if (!categoriesFor("expense").includes(category) || !Number.isFinite(limit) || limit <= 0) return toast("Vérifie la catégorie et le montant.", true);
      if (state.budgets.some((budget) => budget.category === category && budget.id !== existing?.id)) return toast("Une enveloppe existe déjà pour cette catégorie.", true);
      const item = { id: existing?.id || uid(), category, limit };
      if (existing) state.budgets = state.budgets.map((budget) => budget.id === existing.id ? item : budget); else state.budgets.push(item);
      persist(); closeModal(); render(); toast(t("budgetSaved"));
    });
    modal.querySelector("#field-budget-category").addEventListener("change", (event) => {
      const customField = modal.querySelector(".custom-category-field");
      const customInput = customField.querySelector("input");
      const selectedCustom = event.target.value === "__custom__";
      customField.hidden = !selectedCustom;
      customInput.required = selectedCustom;
      if (selectedCustom) customInput.focus();
    });
  }
  function openProfile() {
    const colors = ["#d9e8f8","#c7dcf3","#b9d5ea","#d9e2f2","#d7e6ea","#e2e0f2"];
    const currencyOptions = Object.keys(currencies).map((code) => `<option value="${code}" ${currencyCode() === code ? "selected" : ""}>${code} — ${esc(currencyName(code))}</option>`).join("");
    const body = `<form class="modal-form"><div class="form-grid">${field(t("nickname"),"name",state.profile.name,"text",true)}<div class="field"><label for="field-profile-type">${esc(t("profileType"))}</label><select name="type" id="field-profile-type"><option value="">${esc(t("choosePersonType"))}</option><option value="student" ${state.profile.type === "student" ? "selected" : ""}>${esc(t("student"))}</option><option value="professional" ${state.profile.type === "professional" ? "selected" : ""}>${esc(t("professional"))}</option><option value="entrepreneur" ${state.profile.type === "entrepreneur" ? "selected" : ""}>${esc(t("entrepreneur"))}</option><option value="other" ${state.profile.type === "other" ? "selected" : ""}>${esc(t("otherPerson"))}</option></select></div><div class="field"><label for="field-language">${esc(t("language"))}</label><select name="language" id="field-language"><option value="fr" ${state.language === "fr"?"selected":""}>Français</option><option value="en" ${state.language === "en"?"selected":""}>English</option></select></div><div class="field full"><label for="field-currency">${esc(t("lockedCurrency"))}</label><select name="currency" id="field-currency">${currencyOptions}</select></div><div class="field full"><label>${esc(t("avatarColor"))}</label><div class="emoji-choice">${colors.map((color) => `<button type="button" data-color-choice="${color}" class="${state.profile.color === color ? "selected" : ""}" style="background:${color}"></button>`).join("")}<input type="hidden" name="color" value="${esc(state.profile.color)}"></div></div></div><p class="modal-description">${esc(t("currencyNotice"))}</p><p class="modal-description">${esc(t("sourceSimulation"))}</p><div class="form-actions"><button class="btn btn-secondary" type="button" data-action="close-modal">${esc(t("cancel"))}</button><button class="btn btn-primary" type="submit">${esc(t("saveProfile"))}</button></div></form>`;
    showModal(t("profileTitle"), body, async (data) => {
      const name = String(data.get("name") || "").trim();
      if (!name) return toast("Ajoute un pseudo pour continuer.", true);
      const nextCurrency = Object.hasOwn(currencies, data.get("currency")) ? data.get("currency") : "XOF";
      let converted;
      if (nextCurrency !== currencyCode()) {
        try {
          converted = convertedState(await fetchExchangeRate(currencyCode(), nextCurrency), nextCurrency);
        } catch (error) {
          console.error("Could not convert saved Naya amounts.", error);
          toast(error.message === t("currencyUnavailable") ? error.message : t("currencyUnavailable"), true);
          return;
        }
      }
      if (converted) state = { ...state, ...converted };
      state.profile = { ...state.profile, name, currency: nextCurrency, color: data.get("color") || colors[0], type: ["student", "professional", "entrepreneur", "other"].includes(data.get("type")) ? data.get("type") : "" };
      state.language = data.get("language") === "en" ? "en" : "fr";
      persist(); closeModal(); render();
      toast(converted ? `${t("profileSaved")} · ${t("currencyConverted")} ${nextCurrency}` : t("profileSaved"));
    });
    modal.querySelectorAll("[data-color-choice]").forEach((button) => button.addEventListener("click", () => {
      modal.querySelector('[name="color"]').value = button.dataset.colorChoice;
      modal.querySelectorAll("[data-color-choice]").forEach((choice) => choice.classList.toggle("selected", choice === button));
    }));
  }
  function hasReminder() {
    if (!state.transactions.length) return false;
    const latest = Math.max(...state.transactions.map((item) => new Date(`${item.date}T12:00:00`).getTime()));
    return (Date.now() - latest) / 86400000 >= 3;
  }
  function showNotifications() {
    const message = hasReminder() ? `${t("reminderTitle")}. ${t("reminderBody")}` : t("noReminder");
    toast(message);
  }
  function deleteItem(collection, id) {
    if (!window.confirm(t("confirmDelete"))) return;
    state[collection] = state[collection].filter((item) => item.id !== id);
    persist(); render(); toast(t("deleted"));
  }
  function launchExperience(createGoal = false) {
    const intro = document.getElementById("intro-screen");
    const app = document.getElementById("app-shell");
    if (!app.inert || isLaunching) return;
    isLaunching = true;
    const entryButton = document.getElementById("enter-site");
    const coinButton = document.getElementById("coin-enter");
    entryButton.disabled = true;
    coinButton.disabled = true;
    document.getElementById("create-first-goal").disabled = true;
    const selectedType = document.getElementById("intro-person-type").value;
    if (["student", "professional", "entrepreneur", "other"].includes(selectedType)) state.profile.type = selectedType;
    persist();
    heroScene.stop();
    introSequenceTimeline?.kill();
    introSequenceTimeline = null;
    intro.classList.remove("is-sequencing");
    intro.querySelectorAll(".sequence-hidden").forEach((element) => element.classList.remove("sequence-hidden"));

    if (window.gsap && !reducedMotion.matches) {
      window.gsap.to(".intro-content > :not(.coin-stage)", { y: -14, opacity: 0, duration: 0.32, ease: "power2.in" });
      window.gsap.to(".coin-stage", { scale: 1.06, opacity: 0, duration: 0.68, ease: "power2.in" });
      window.gsap.to(intro, { opacity: 0, duration: 0.38, delay: 0.42, ease: "power1.in" });
    } else {
      intro.classList.add("is-launching");
    }

    window.setTimeout(() => {
      intro.hidden = true;
      document.body.classList.remove("intro-active");
      app.classList.remove("app-locked");
      app.classList.add("app-reveal");
      app.removeAttribute("aria-hidden");
      app.inert = false;
      document.getElementById("language-select").value = state.language;
      render();
      if (createGoal) openGoalForm();
    }, reducedMotion.matches ? 40 : 880);
  }
  function returnToIntro() {
    if (document.getElementById("app-shell").inert) return;
    if (!modalBackdrop.hidden) closeModal();
    const app = document.getElementById("app-shell");
    const intro = document.getElementById("intro-screen");
    app.classList.add("app-exit");
    app.inert = true;
    app.setAttribute("aria-hidden", "true");
    window.setTimeout(() => {
      app.classList.remove("app-exit", "app-reveal");
      app.classList.add("app-locked");
      intro.hidden = false;
      intro.classList.remove("is-launching");
      if (window.gsap) window.gsap.set([intro, ".intro-content > :not(.coin-stage)", ".coin-stage", ".intro-bottom"], { clearProps: "opacity,transform" });
      intro.classList.add("intro-returning");
      document.body.classList.add("intro-active");
      document.getElementById("enter-site").disabled = false;
      document.getElementById("coin-enter").disabled = false;
      document.getElementById("create-first-goal").disabled = false;
      isLaunching = false;
      startHeroScene();
      animateIntroEntrance();
      window.setTimeout(() => intro.classList.remove("intro-returning"), 450);
      document.getElementById("enter-site").focus();
    }, window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 280);
  }
  function excelXml(value) { return `<c t="inlineStr"><is><t>${esc(value)}</t></is></c>`; }
  function xmlEscape(value) { return String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" }[char])); }
  function crc32(bytes) {
    let crc = -1;
    for (const byte of bytes) {
      crc ^= byte;
      for (let bit = 0; bit < 8; bit++) crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0);
    }
    return (crc ^ -1) >>> 0;
  }
  function zipStored(files) {
    const encoder = new TextEncoder(), localParts = [], centralParts = [];
    let offset = 0;
    const u16 = (value) => new Uint8Array([value & 255, value >>> 8 & 255]);
    const u32 = (value) => new Uint8Array([value & 255, value >>> 8 & 255, value >>> 16 & 255, value >>> 24 & 255]);
    const join = (chunks) => { const size = chunks.reduce((sum, chunk) => sum + chunk.length, 0); const out = new Uint8Array(size); let at = 0; chunks.forEach((chunk) => { out.set(chunk, at); at += chunk.length; }); return out; };
    for (const [name, text] of Object.entries(files)) {
      const nameBytes = encoder.encode(name), data = encoder.encode(text), crc = crc32(data);
      const local = join([u32(0x04034b50),u16(20),u16(0),u16(0),u16(0),u16(0),u32(crc),u32(data.length),u32(data.length),u16(nameBytes.length),u16(0),nameBytes,data]);
      const central = join([u32(0x02014b50),u16(20),u16(20),u16(0),u16(0),u16(0),u16(0),u32(crc),u32(data.length),u32(data.length),u16(nameBytes.length),u16(0),u16(0),u16(0),u16(0),u32(0),u32(offset),nameBytes]);
      localParts.push(local); centralParts.push(central); offset += local.length;
    }
    const central = join(centralParts);
    return join([...localParts, central, u32(0x06054b50),u16(0),u16(0),u16(centralParts.length),u16(centralParts.length),u32(central.length),u32(offset),u16(0)]);
  }
  function exportXlsx() {
    const items = monthTransactions(selectedMonth).sort((a,b) => a.date.localeCompare(b.date));
    const headers = [t("date"),t("description"),t("category"),t("type"),t("amount")];
    const rows = [headers, ...items.map((item) => [formatDate(item.date,{day:"numeric",month:"long",year:"numeric"}),item.description || categoryLabel(item.category),categoryLabel(item.category),t(item.type === "income" ? "incomeWord":"expenseWord"),Number(item.amount)])];
    const sheetRows = rows.map((row,index) => `<row r="${index+1}">${row.map((value,column) => {
      const ref = `${String.fromCharCode(65 + column)}${index + 1}`;
      return typeof value === "number" ? `<c r="${ref}"><v>${value}</v></c>` : `<c r="${ref}" t="inlineStr"><is><t>${xmlEscape(value)}</t></is></c>`;
    }).join("")}</row>`).join("");
    const files = {
      "[Content_Types].xml": '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>',
      "_rels/.rels": '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>',
      "xl/workbook.xml": '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="Transactions" sheetId="1" r:id="rId1"/></sheets></workbook>',
      "xl/_rels/workbook.xml.rels": '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/></Relationships>',
      "xl/worksheets/sheet1.xml": `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData>${sheetRows}</sheetData></worksheet>`
    };
    const blob = new Blob([zipStored(files)], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
    download(blob, `naya-transactions-${selectedMonth}.xlsx`);
  }
  function download(blob, filename) {
    const url = URL.createObjectURL(blob), anchor = document.createElement("a");
    anchor.href = url; anchor.download = filename; anchor.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  document.addEventListener("click", (event) => {
    const pageButton = event.target.closest("[data-page], [data-page-link]");
    if (pageButton) {
      currentPage = pageButton.dataset.page || pageButton.dataset.pageLink;
      render();
      document.getElementById("sidebar").classList.remove("open");
      return;
    }
    const actionButton = event.target.closest("[data-action]");
    if (!actionButton) return;
    if (actionButton.matches("a")) event.preventDefault();
    const { action, id } = actionButton.dataset;
    if (action === "return-intro") returnToIntro();
    if (action === "close-modal") closeModal();
    if (action === "new-transaction") openTransactionForm(null, actionButton.dataset.type || "expense");
    if (action === "new-goal") openGoalForm();
    if (action === "new-budget") openBudgetForm();
    if (action === "open-profile") openProfile();
    if (action === "set-amount") {
      const input = modal.querySelector('[name="amount"]');
      if (input) { input.value = actionButton.dataset.amount; input.focus(); }
    }
    if (action === "edit-transaction") openTransactionForm(state.transactions.find((item) => item.id === id));
    if (action === "edit-goal") openGoalForm(state.goals.find((item) => item.id === id));
    if (action === "edit-budget") openBudgetForm(state.budgets.find((item) => item.id === id));
    if (action === "contribute-goal") contributeToGoal(id);
    if (action === "delete-transaction") deleteItem("transactions", id);
    if (action === "delete-goal") deleteItem("goals", id);
    if (action === "delete-budget") deleteItem("budgets", id);
    if (action === "export-pdf") window.print();
    if (action === "export-xlsx") exportXlsx();
  });
  document.addEventListener("change", (event) => {
    if (event.target.id === "language-select" || event.target.id === "intro-language") { state.language = event.target.value; persist(); render(); }
    if (event.target.id === "intro-person-type") {
      state.profile.type = ["student", "professional", "entrepreneur", "other"].includes(event.target.value) ? event.target.value : "";
      persist();
      updateProfile();
    }
    if (event.target.id === "closing-month" || event.target.id === "budget-month" || event.target.id === "analytics-month") {
      selectedMonth = event.target.value; render();
    }
    if (event.target.id === "transaction-filter") { transactionFilter = event.target.value; applyTransactionFilters(); }
    if (event.target.id === "category-filter") { transactionCategoryFilter = event.target.value; applyTransactionFilters(); }
    if (event.target.id === "transaction-period-filter") { transactionPeriodFilter = event.target.value; applyTransactionFilters(); }
    if (event.target.id === "transaction-month") { selectedMonth = event.target.value; render(); }
  });
  document.addEventListener("input", (event) => {
    if (event.target.id === "transaction-search") {
      transactionSearch = event.target.value;
      applyTransactionFilters();
    }
  });
  document.getElementById("open-profile").addEventListener("click", openProfile);
  document.getElementById("top-avatar").addEventListener("click", openProfile);
  document.getElementById("notifications-button").addEventListener("click", showNotifications);
  document.getElementById("mobile-menu").addEventListener("click", () => document.getElementById("sidebar").classList.toggle("open"));
  document.getElementById("enter-site").addEventListener("click", () => launchExperience());
  document.getElementById("create-first-goal").addEventListener("click", () => launchExperience(true));
  document.getElementById("coin-enter").addEventListener("click", () => launchExperience());
  let progressFrame = 0;
  window.addEventListener("scroll", () => {
    if (progressFrame) return;
    progressFrame = window.requestAnimationFrame(() => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      document.getElementById("scroll-progress").style.transform = `scaleX(${maxScroll > 0 ? window.scrollY / maxScroll : 0})`;
      progressFrame = 0;
    });
  }, { passive: true });
  modalBackdrop.addEventListener("click", (event) => { if (event.target === modalBackdrop) closeModal(); });
  document.addEventListener("keydown", (event) => { if (event.key === "Escape" && !modalBackdrop.hidden) closeModal(); });
  loadHeroScene();
  animateIntroEntrance();
  render();
  window.addEventListener("pagehide", () => heroScene.dispose(), { once: true });
})();
