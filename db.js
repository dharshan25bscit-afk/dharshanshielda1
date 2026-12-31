const DB_NAME = "shielda_db";
const DB_VERSION = 2;
const STORE_NAME = "users";
const QUESTIONS_STORE = "quiz_questions";
const SCORES_STORE = "quiz_scores";

function openDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = (e) => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        const store = db.createObjectStore(STORE_NAME, { keyPath: "username" });
        store.createIndex("email", "email", { unique: false });
      }
      if (!db.objectStoreNames.contains(QUESTIONS_STORE)) {
        db.createObjectStore(QUESTIONS_STORE, { keyPath: "id", autoIncrement: true });
      }
      if (!db.objectStoreNames.contains(SCORES_STORE)) {
        db.createObjectStore(SCORES_STORE, { keyPath: "id", autoIncrement: true });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function dbSaveUser(user) {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readwrite");
    tx.objectStore(STORE_NAME).put({
      ...user,
      createdAt: new Date().toISOString()
    });
    tx.oncomplete = () => resolve(true);
    tx.onerror = () => reject(tx.error);
  });
}

async function dbGetAllUsers() {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readonly");
    const req = tx.objectStore(STORE_NAME).getAll();
    req.onsuccess = () => resolve(req.result || []);
    req.onerror = () => reject(req.error);
  });
}

async function dbSeedQuestions(questions) {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(QUESTIONS_STORE, "readwrite");
    const store = tx.objectStore(QUESTIONS_STORE);
    const countReq = store.count();
    countReq.onsuccess = () => {
      if (countReq.result === 0) {
        questions.forEach((q) => store.add(q));
      }
    };
    tx.oncomplete = () => resolve(true);
    tx.onerror = () => reject(tx.error);
  });
}

async function dbSaveQuizScore(entry) {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(SCORES_STORE, "readwrite");
    tx.objectStore(SCORES_STORE).add({
      ...entry,
      submittedAt: new Date().toISOString()
    });
    tx.oncomplete = () => resolve(true);
    tx.onerror = () => reject(tx.error);
  });
}

async function dbGetQuizScores() {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(SCORES_STORE, "readonly");
    const req = tx.objectStore(SCORES_STORE).getAll();
    req.onsuccess = () => resolve(req.result || []);
    req.onerror = () => reject(req.error);
  });
}
