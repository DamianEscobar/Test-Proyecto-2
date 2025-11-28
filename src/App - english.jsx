import React, { useState } from "react";

import Particles from "./Particles";

export default function RetroalimentacionIAApp() {
  const [name, setName] = useState("");
  const [started, setStarted] = useState(false);

  // --- SECCIÓN A: WILL / GOING TO (Multiple Choice) ---
  const willGoingTo = [
    { id: "wg1", text: "1. I ___ study harder next week.", options: { a: "am going to", b: "will", c: "was" }, correct: "b" },
    { id: "wg2", text: "2. She ___ buy a new phone tomorrow.", options: { a: "is going to", b: "will be", c: "was going" }, correct: "a" },
    { id: "wg3", text: "3. They ___ not come to the meeting.", options: { a: "will to", b: "will not (won't)", c: "are going" }, correct: "b" },
    { id: "wg4", text: "4. It ___ rain soon, look at the clouds!", options: { a: "is going to", b: "will", c: "was" }, correct: "a" },
    { id: "wg5", text: "5. I think she ___ pass the exam.", options: { a: "will", b: "is going to", c: "was going" }, correct: "a" },
    { id: "wg6", text: "6. We ___ visit Grandma this weekend.", options: { a: "are", b: "are going to", c: "were" }, correct: "b" },
    { id: "wg7", text: "7. He ___ help you later.", options: { a: "will", b: "is", c: "was" }, correct: "a" },
    { id: "wg8", text: "8. They ___ travel to London next month.", options: { a: "are going to", b: "were", c: "has" }, correct: "a" },
    { id: "wg9", text: "9. I ___ call you tonight.", options: { a: "will", b: "am", c: "was" }, correct: "a" },
    { id: "wg10", text: "10. We ___ not go to school tomorrow.", options: { a: "will not (won't)", b: "are", c: "did" }, correct: "a" },
    { id: "wg11", text: "11. Are you ___ to study this evening?", options: { a: "go", b: "going", c: "will" }, correct: "b" },
    { id: "wg12", text: "12. She ___ not going to play tennis.", options: { a: "is", b: "are", c: "am" }, correct: "a" },
    { id: "wg13", text: "13. I'm sure it ___ be a great day.", options: { a: "will", b: "is", c: "was" }, correct: "a" },
    { id: "wg14", text: "14. Look at those dark clouds! It ___ rain.", options: { a: "is going to", b: "will be", c: "was going" }, correct: "a" },
    { id: "wg15", text: "15. We ___ have pizza tonight.", options: { a: "are going to", b: "were", c: "had" }, correct: "a" },
    { id: "wg16", text: "16. My parents ___ arrive at 8 p.m.", options: { a: "will", b: "are", c: "was" }, correct: "a" },
    { id: "wg17", text: "17. He thinks he ___ be rich someday.", options: { a: "will", b: "is going to", c: "was" }, correct: "a" },
    { id: "wg18", text: "18. They ___ buy a new car soon.", options: { a: "are going to", b: "will to", c: "was" }, correct: "a" },
    { id: "wg19", text: "19. Don't worry! I ___ help you.", options: { a: "will", b: "am", c: "going" }, correct: "a" },
    { id: "wg20", text: "20. The baby ___ cry soon, he's hungry.", options: { a: "is going to", b: "will", c: "was" }, correct: "a" },
    { id: "wg21", text: "21. I ___ see you later.", options: { a: "will", b: "am", c: "was" }, correct: "a" },
    { id: "wg22", text: "22. They ___ study English tomorrow morning.", options: { a: "are going to", b: "were", c: "has" }, correct: "a" },
    { id: "wg23", text: "23. She ___ call her mother this afternoon.", options: { a: "will", b: "was", c: "are" }, correct: "a" },
    { id: "wg24", text: "24. We ___ not forget this day!", options: { a: "will not (won't)", b: "are", c: "have" }, correct: "a" },
    { id: "wg25", text: "25. The bus ___ leave at 7:00 a.m.", options: { a: "will", b: "was", c: "is" }, correct: "a" },
    { id: "wg26", text: "26. What ___ you going to do tonight?", options: { a: "are", b: "is", c: "do" }, correct: "a" },
    { id: "wg27", text: "27. She ___ not study tonight.", options: { a: "is", b: "are", c: "was" }, correct: "a" },
    { id: "wg28", text: "28. I ___ probably visit you tomorrow.", options: { a: "will", b: "am", c: "was" }, correct: "a" },
    { id: "wg29", text: "29. They ___ travel to Brazil in December.", options: { a: "are going to", b: "will be", c: "was" }, correct: "a" },
    { id: "wg30", text: "30. We ___ go to the cinema.", options: { a: "are going to", b: "were", c: "has" }, correct: "a" },
    { id: "wg31", text: "31. I ___ not be late.", options: { a: "will not (won't)", b: "am not", c: "was not" }, correct: "a" },
    { id: "wg32", text: "32. The students ___ take the test next week.", options: { a: "will", b: "are", c: "did" }, correct: "a" },
    { id: "wg33", text: "33. She ___ meet her friend at the café.", options: { a: "is going to", b: "will be", c: "was" }, correct: "a" },
    { id: "wg34", text: "34. We ___ probably stay at home tonight.", options: { a: "will", b: "are", c: "have" }, correct: "a" },
    { id: "wg35", text: "35. The teacher ___ explain the lesson tomorrow.", options: { a: "will", b: "are", c: "was" }, correct: "a" },
    { id: "wg36", text: "36. I ___ not study today, I'm tired.", options: { a: "am not going to", b: "will not to", c: "was not" }, correct: "a" },
    { id: "wg37", text: "37. You ___ like this movie!", options: { a: "will", b: "are", c: "was" }, correct: "a" },
    { id: "wg38", text: "38. He ___ not eat meat anymore.", options: { a: "will", b: "are", c: "was" }, correct: "a" },
    { id: "wg39", text: "39. My friends ___ arrive at 10 p.m.", options: { a: "will", b: "were", c: "has" }, correct: "a" },
    { id: "wg40", text: "40. We ___ visit the museum on Sunday.", options: { a: "are going to", b: "was", c: "have" }, correct: "a" },
    { id: "wg41", text: "41. I ___ help you with your homework.", options: { a: "will", b: "am", c: "are" }, correct: "a" },
    { id: "wg42", text: "42. She ___ going to call her friend.", options: { a: "is", b: "are", c: "was" }, correct: "a" },
    { id: "wg43", text: "43. They ___ not go to the party.", options: { a: "will", b: "are", c: "is" }, correct: "a" },
    { id: "wg44", text: "44. We ___ going to travel next month.", options: { a: "are", b: "is", c: "was" }, correct: "a" },
    { id: "wg45", text: "45. He ___ buy a new car.", options: { a: "will", b: "is", c: "are" }, correct: "a" },
    { id: "wg46", text: "46. It ___ not rain today.", options: { a: "will", b: "is", c: "are" }, correct: "a" },
    { id: "wg47", text: "47. I ___ going to study tomorrow.", options: { a: "am", b: "is", c: "are" }, correct: "a" },
    { id: "wg48", text: "48. She ___ not going to eat pizza.", options: { a: "is", b: "are", c: "was" }, correct: "a" },
    { id: "wg49", text: "49. They ___ play football later.", options: { a: "will", b: "are", c: "is" }, correct: "a" },
    { id: "wg50", text: "50. We ___ not be late.", options: { a: "will", b: "are", c: "is" }, correct: "a" }
  ];

  // --- SECCIÓN B: WAS / WERE (Multiple Choice) ---
  const wasWere = [
    { id: "ww1", text: "1. I ___ at school yesterday.", options: { a: "were", b: "was", c: "am" }, correct: "b" },
    { id: "ww2", text: "2. They ___ happy last night.", options: { a: "was", b: "were", c: "is" }, correct: "b" },
    { id: "ww3", text: "3. She ___ very tired.", options: { a: "was", b: "were", c: "are" }, correct: "a" },
    { id: "ww4", text: "4. We ___ in the park yesterday.", options: { a: "were", b: "was", c: "are" }, correct: "a" },
    { id: "ww5", text: "5. He ___ not at home.", options: { a: "was", b: "were", c: "is" }, correct: "a" },
    { id: "ww6", text: "6. You ___ late for class.", options: { a: "were", b: "was", c: "are" }, correct: "a" },
    { id: "ww7", text: "7. It ___ very cold last winter.", options: { a: "was", b: "were", c: "is" }, correct: "a" },
    { id: "ww8", text: "8. The students ___ at the museum.", options: { a: "was", b: "were", c: "is" }, correct: "b" },
    { id: "ww9", text: "9. I ___ not hungry.", options: { a: "was", b: "were", c: "am" }, correct: "a" },
    { id: "ww10", text: "10. Where ___ you last night?", options: { a: "was", b: "were", c: "is" }, correct: "b" },
    { id: "ww11", text: "11. There ___ many people at the party.", options: { a: "were", b: "was", c: "is" }, correct: "a" },
    { id: "ww12", text: "12. She ___ a good student.", options: { a: "was", b: "were", c: "is" }, correct: "a" },
    { id: "ww13", text: "13. We ___ not at home.", options: { a: "were", b: "was", c: "are" }, correct: "a" },
    { id: "ww14", text: "14. He ___ at work yesterday.", options: { a: "was", b: "were", c: "are" }, correct: "a" },
    { id: "ww15", text: "15. The weather ___ nice yesterday.", options: { a: "was", b: "were", c: "is" }, correct: "a" },
    { id: "ww16", text: "16. My friends ___ at the cinema.", options: { a: "was", b: "were", c: "is" }, correct: "b" },
    { id: "ww17", text: "17. The test ___ easy.", options: { a: "was", b: "were", c: "is" }, correct: "a" },
    { id: "ww18", text: "18. They ___ not ready for class.", options: { a: "were", b: "was", c: "are" }, correct: "a" },
    { id: "ww19", text: "19. We ___ at the beach last weekend.", options: { a: "were", b: "was", c: "is" }, correct: "a" },
    { id: "ww20", text: "20. It ___ hot yesterday.", options: { a: "was", b: "were", c: "are" }, correct: "a" },
    { id: "ww21", text: "21. You ___ not at the meeting.", options: { a: "were", b: "was", c: "is" }, correct: "a" },
    { id: "ww22", text: "22. He ___ my best friend in school.", options: { a: "was", b: "were", c: "are" }, correct: "a" },
    { id: "ww23", text: "23. The books ___ on the table.", options: { a: "were", b: "was", c: "is" }, correct: "a" },
    { id: "ww24", text: "24. There ___ a dog in the garden.", options: { a: "was", b: "were", c: "are" }, correct: "a" },
    { id: "ww25", text: "25. She ___ not at the party.", options: { a: "was", b: "were", c: "are" }, correct: "a" },
    { id: "ww26", text: "26. We ___ very tired after work.", options: { a: "were", b: "was", c: "are" }, correct: "a" },
    { id: "ww27", text: "27. I ___ late for the bus.", options: { a: "was", b: "were", c: "am" }, correct: "a" },
    { id: "ww28", text: "28. The movie ___ interesting.", options: { a: "was", b: "were", c: "is" }, correct: "a" },
    { id: "ww29", text: "29. My parents ___ at home yesterday evening.", options: { a: "was", b: "were", c: "is" }, correct: "b" },
    { id: "ww30", text: "30. The food ___ delicious.", options: { a: "was", b: "were", c: "is" }, correct: "a" },
    { id: "ww31", text: "31. You ___ very quiet today.", options: { a: "were", b: "was", c: "is" }, correct: "a" },
    { id: "ww32", text: "32. It ___ sunny yesterday morning.", options: { a: "was", b: "were", c: "is" }, correct: "a" },
    { id: "ww33", text: "33. The children ___ at the playground.", options: { a: "were", b: "was", c: "is" }, correct: "a" },
    { id: "ww34", text: "34. Where ___ the teacher?", options: { a: "was", b: "were", c: "is" }, correct: "a" },
    { id: "ww35", text: "35. When ___ you born?", options: { a: "were", b: "was", c: "is" }, correct: "a" },
    { id: "ww36", text: "36. My mother ___ at work last Monday.", options: { a: "was", b: "were", c: "is" }, correct: "a" },
    { id: "ww37", text: "37. We ___ friends when we were children.", options: { a: "were", b: "was", c: "are" }, correct: "a" },
    { id: "ww38", text: "38. The lesson ___ very long.", options: { a: "was", b: "were", c: "is" }, correct: "a" },
    { id: "ww39", text: "39. They ___ not in class yesterday.", options: { a: "were", b: "was", c: "is" }, correct: "a" },
    { id: "ww40", text: "40. The chairs ___ in the room.", options: { a: "were", b: "was", c: "is" }, correct: "a" },
    { id: "ww41", text: "41. I ___ at home yesterday.", options: { a: "was", b: "were", c: "am" }, correct: "a" },
    { id: "ww42", text: "42. They ___ not tired.", options: { a: "were", b: "was", c: "are" }, correct: "a" },
    { id: "ww43", text: "43. She ___ at the hospital yesterday.", options: { a: "was", b: "were", c: "is" }, correct: "a" },
    { id: "ww44", text: "44. We ___ at the party last night.", options: { a: "were", b: "was", c: "are" }, correct: "a" },
    { id: "ww45", text: "45. He ___ happy to see you.", options: { a: "was", b: "were", c: "is" }, correct: "a" },
    { id: "ww46", text: "46. You ___ not at work.", options: { a: "were", b: "was", c: "are" }, correct: "a" },
    { id: "ww47", text: "47. It ___ very cold yesterday.", options: { a: "was", b: "were", c: "is" }, correct: "a" },
    { id: "ww48", text: "48. The children ___ in the park.", options: { a: "were", b: "was", c: "are" }, correct: "a" },
    { id: "ww49", text: "49. The food ___ delicious.", options: { a: "was", b: "were", c: "is" }, correct: "a" },
    { id: "ww50", text: "50. There ___ two cats in the garden.", options: { a: "were", b: "was", c: "are" }, correct: "a" }
  ];

  // Estado para las respuestas
  const [willGoingToRes, setWillGoingToRes] = useState(() => {
    const map = {};
    willGoingTo.forEach((q) => (map[q.id] = ""));
    return map;
  });

  const [wasWereRes, setWasWereRes] = useState(() => {
    const map = {};
    wasWere.forEach((q) => (map[q.id] = ""));
    return map;
  });

  // Handlers para cambios
  function handleWillGoingToChange(id, val) {
    setWillGoingToRes((s) => ({ ...s, [id]: val }));
  }

  function handleWasWereChange(id, val) {
    setWasWereRes((s) => ({ ...s, [id]: val }));
  }

  // Funciones de verificación
  function isWillGoingToCorrect(q) {
    return willGoingToRes[q.id] === q.correct;
  }

  function isWasWereCorrect(q) {
    return wasWereRes[q.id] === q.correct;
  }

  // UI helpers
  function startIfValid() {
    if (name.trim().length === 0) return alert("Por favor ingresa tu Nombre (campo obligatorio)");
    setStarted(true);
  }

  // Estadísticas
  function totalCorrect() {
    const willGoingToCorrect = willGoingTo.filter((q) => isWillGoingToCorrect(q)).length;
    const wasWereCorrect = wasWere.filter((q) => isWasWereCorrect(q)).length;
    return { willGoingToCorrect, wasWereCorrect };
  }

  // --- RENDER ---
  return (
    <div className="min-h-screen flex items-center justify-center font-sans relative">
      {/* Partículas animadas */}
      <Particles />

      {/* BACKGROUND ART */}
      <div className="absolute inset-0 -z-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 via-purple-700 to-pink-900 opacity-80"></div>
        <div style={{ filter: "blur(80px)", opacity: 0.55 }} className="absolute left-[-10%] top-0 w-[60vw] h-[60vh] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#2dd4bf] to-[#6366f1] mix-blend-screen" />
        <div style={{ filter: "blur(120px)", opacity: 0.45 }} className="absolute right-[-15%] bottom-0 w-[70vw] h-[70vh] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#7c3aed] to-[#0ea5e9] mix-blend-screen" />
        <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
          <defs>
            <linearGradient id="g1" x1="0" x2="1">
              <stop offset="0%" stopColor="#baa2ffff" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.06" />
            </linearGradient>
          </defs>
          <rect width="100%" height="100%" fill="url(#g1)" />
        </svg>
        <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" />
      </div>

      <div className="relative w-full max-w-5xl mx-4 p-6 rounded-2xl shadow-2xl bg-white/5 border border-white/10 backdrop-blur-md">
        {!started ? (
          <div className="space-y-6">
            <h1 className="text-3xl font-bold text-white">Bienvenido — English Grammar Test</h1>
            <p className="text-white">Ingresa tu nombre para continuar al test.</p>
            <div className="flex gap-4 items-center">
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Tu nombre"
                className="px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-black placeholder-white/60 w-72"
              />
              <button onClick={startIfValid} className="px-5 py-3 bg-gradient-to-r from-violet-100 to-cyan-500 rounded-lg text-white font-semibold shadow-lg hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 active:scale-95">Continuar</button>
            </div>
            <p className="text-700 text-white">Te deseo buena suerte.</p>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-white">English Grammar Test</h2>
                <p className="text-white/80">Usuario: <span className="font-medium">{name}</span></p>
              </div>
            </div>

            {/* SECCIÓN A: WILL / GOING TO */}
            <section className="bg-white/5 p-4 rounded-lg border border-white/10">
              <h3 className="font-semibold text-white mb-3">🟩 SECCIÓN A – WILL / GOING TO</h3>
              <div className="space-y-3">
                {willGoingTo.map((q) => {
                  const correct = isWillGoingToCorrect(q);
                  return (
                    <div key={q.id} className="p-3 rounded-md bg-white/6">
                      <div className="text-white/90 mb-2">{q.text}</div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                        {Object.entries(q.options).map(([key, opt]) => (
                          <label key={key} className={`p-2 rounded border border-white/10 cursor-pointer flex items-center gap-3 ${willGoingToRes[q.id] === key ? "bg-white/10" : "bg-transparent"}`}>
                            <input type="radio" name={q.id} checked={willGoingToRes[q.id] === key} onChange={() => handleWillGoingToChange(q.id, key)} className="accent-cyan-400" />
                            <div className="text-white/90">{key}) {opt}</div>
                          </label>
                        ))}
                      </div>
                      {willGoingToRes[q.id] && (
                        <div className="mt-2 text-sm">
                          {correct ? 
                            <span className="bg-green-100 text-green-800 font-semibold px-3 py-1.5 rounded-lg border border-green-200 flex items-center gap-1">✅ Correcto</span> : 
                            <span className="bg-red-100 text-red-800 font-semibold px-3 py-1.5 rounded-lg border border-red-200 flex items-center gap-1">❌ Incorrecto</span>
                          }
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* SECCIÓN B: WAS / WERE */}
            <section className="bg-white/5 p-4 rounded-lg border border-white/10">
              <h3 className="font-semibold text-white mb-3">🟦 SECCIÓN B – WAS / WERE</h3>
              <div className="space-y-3">
                {wasWere.map((q) => {
                  const correct = isWasWereCorrect(q);
                  return (
                    <div key={q.id} className="p-3 rounded-md bg-white/6">
                      <div className="text-white/90 mb-2">{q.text}</div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                        {Object.entries(q.options).map(([key, opt]) => (
                          <label key={key} className={`p-2 rounded border border-white/10 cursor-pointer flex items-center gap-3 ${wasWereRes[q.id] === key ? "bg-white/10" : "bg-transparent"}`}>
                            <input type="radio" name={q.id} checked={wasWereRes[q.id] === key} onChange={() => handleWasWereChange(q.id, key)} className="accent-cyan-400" />
                            <div className="text-white/90">{key}) {opt}</div>
                          </label>
                        ))}
                      </div>
                      {wasWereRes[q.id] && (
                        <div className="mt-2 text-sm">
                          {correct ? 
                            <span className="bg-green-100 text-green-800 font-semibold px-3 py-1.5 rounded-lg border border-green-200 flex items-center gap-1">✅ Correcto</span> : 
                            <span className="bg-red-100 text-red-800 font-semibold px-3 py-1.5 rounded-lg border border-red-200 flex items-center gap-1">❌ Incorrecto</span>
                          }
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            <div className="flex gap-3 justify-between items-center">
              <div className="text-white/80">
                <strong>Correctos:</strong> {totalCorrect().willGoingToCorrect} Will/Going to • {totalCorrect().wasWereCorrect} Was/Were
              </div>
              <div className="flex gap-2">
                <button onClick={() => window.location.reload()} className="px-4 py-2 rounded bg-white/6 text-white">Reiniciar</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}