// seed-bac-db.js
// Usage: mongosh bac_db --file seed-bac-db.js
// (Remplacez "bac_db" par le nom de votre base)

print("🧹 Nettoyage des collections...");
db.dropDatabase();

print("✅ Base réinitialisée.");

// --- 1. Tokens de test ---
print("\n🔑 Insertion des tokens de test...");
db.soldtokens.insertMany([
  {
    _id: ObjectId(),
    code: "ABCD1234",
    used: false,
    usedByDeviceId: null,
    contractId: null,
    expiresAt: new Date("2026-12-31T23:59:59Z") // ✅ Valide
  },
  {
    _id: ObjectId(),
    code: "EFGH5678",
    used: false,
    usedByDeviceId: null,
    contractId: null,
    expiresAt: new Date("2026-01-01T00:00:00Z") // ❌ Expiré (pour test erreur)
  }
]);

// --- 2. Unité (nécessaire pour /getAllLessons) ---
print("\n📚 Insertion d'une unité...");
const unitId = ObjectId();
db.units.insertOne({
  _id: unitId,
  branch: "Science",
  subject: "Mathématiques",
  name: "Unité 1 : Algèbre",
  order: 1
});

// --- 3. Leçons ---
print("\n📖 Insertion des leçons...");
const lesson1Id = ObjectId();
const lesson2Id = ObjectId();

db.lessons.insertMany([
  {
    _id: lesson1Id,
    unitId: unitId,
    subjectId: "MATH-01",
    name: "Introduction à l'algèbre",
    order: 1
  },
  {
    _id: lesson2Id,
    unitId: unitId,
    subjectId: "MATH-01",
    name: "Résolution d'équations",
    order: 2
  }
]);

// --- 4. Contenus (doivent inclure le champ `` !) ---
print("\n📺 Insertion des contenus (vidéo, texte, quiz)...");
db.contents.insertMany([
  // Vidéo - conforme à la doc : "data": { "url": "...", "duration": ... }
  {
    _id: ObjectId(),
    lessonId: lesson1Id,
    type: "video",
    order: 1,
    title: "Vidéo introductive",
    data: {  // ✅ `` ajouté (obligatoire)
      url: "https://example.com/algebra-intro.mp4",
      duration: 360
    }
  },
  // Texte - "data": { "body": "..." }
  {
    _id: ObjectId(),
    lessonId: lesson1Id,
    type: "text",
    order: 2,
    title: "Résumé du cours",
    data: {  // ✅
      body: "<h2>Points clés</h2><p>L'algèbre permet de résoudre des équations avec des inconnues.</p>"
    }
  },
  // Quiz - "data": { "questions": [...] }
  {
    _id: ObjectId(),
    lessonId: lesson1Id,
    type: "quiz",
    order: 3,
    title: "Vérification des connaissances",
    data: {  // ✅
      questions: [
        {
          questionText: "Combien vaut 2 + x = 5 ?",
          options: [
            { text: "x = 2", isCorrect: false },
            { text: "x = 3", isCorrect: true },
            { text: "x = 5", isCorrect: false }
          ]
        }
      ]
    }
  },
  // Vidéo supplémentaire (pour /getVideosFeed)
  {
    _id: ObjectId(),
    lessonId: lesson2Id,
    type: "video",
    order: 1,
    title: "Équations linéaires",
    data: {  // ✅
      url: "https://example.com/linear-equations.mp4",
      duration: 420
    }
  }
]);

// --- 5. Annonces ---
print("\n📢 Insertion des annonces...");
db.announcements.insertMany([
  {
    _id: ObjectId(),
    title: "Examen final",
    body: "L'examen aura lieu le vendredi 15 novembre à 8h.",
    branch: "Science"
  },
  {
    _id: ObjectId(),
    title: "Nouveau manuel",
    body: "Le manuel de français est disponible à la bibliothèque.",
    branch: "Lettres"
  }
]);

print("\n🎉 Base de données initialisée avec succès !");
print("\n📌 Tokens disponibles :");
print("   → ABCD1234 (valide)");
print("   → EFGH5678 (expiré – pour tester 'EXPIRED CONTRACT')");
print("\n📌 IDs utiles :");
print(`   → Unit ID      : ${unitId}`);
print(`   → Lesson 1 ID  : ${lesson1Id}`);
print(`   → Lesson 2 ID  : ${lesson2Id}`);