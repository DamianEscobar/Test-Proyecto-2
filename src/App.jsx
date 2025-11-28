import React, { useState } from "react";

export default function RetroalimentacionIAApp() {
  const [name, setName] = useState("");
  const [started, setStarted] = useState(false);

  // --- VERDADERO / FALSO ---
  const vf = [
    { 
      id: "v1", 
      text: "1. Una ventaja de los Sistemas de Gestión de Bases de Datos (SGBD) es que permiten el control de la redundancia y la estandarización de los datos.", 
      correct: "V" 
    },
    { 
      id: "v2", 
      text: "2. En un diseño de base de datos, el nivel físico describe qué datos y qué relaciones se almacenan, ocultando los detalles de almacenamiento.", 
      correct: "F", 
      justification: "El nivel físico NO describe qué datos y relaciones se almacenan, eso corresponde al nivel lógico. El nivel físico describe cómo se almacenan los datos (estructuras, índices, formato)." 
    },
    { 
      id: "v3", 
      text: "3. El 'Gestor de almacenamiento' y el 'Procesamiento de consultas' son componentes de la arquitectura de un SGBD.", 
      correct: "V" 
    },
    { 
      id: "v4", 
      text: "4. Los sistemas de archivos se prefieren sobre los SGBD cuando se requieren accesos concurrentes complejos y múltiples usuarios.", 
      correct: "F", 
      justification: "Los sistemas de archivos NO se prefieren cuando hay accesos concurrentes complejos, para eso se usan los SGBD, que sí gestionan múltiples usuarios y concurrencia." 
    },
    { 
      id: "v5", 
      text: "5. El tipo de dato 'Geometry' o espacial es exclusivo de los ficheros de texto y no se usa en SGBD modernos.", 
      correct: "F", 
      justification: "Los tipos de datos espaciales sí se usan en SGBD modernos (PostgreSQL/PostGIS, MySQL Spatial, Oracle Spatial). No son exclusivos de archivos de texto." 
    }
  ];

  const [vfRes, setVfRes] = useState(() => {
    const map = {};
    vf.forEach((q) => (map[q.id] = ""));
    return map;
  });

  function handleVfChange(id, val) {
    setVfRes((s) => ({ ...s, [id]: val }));
  }

  function isVfCorrect(q) {
    return vfRes[q.id] === q.correct;
  }

  // --- MULTIPLE CHOICE ---
  const mc = [
    { 
      id: "m1", 
      text: "1. ¿En qué año y lugar se acuñó por primera vez el término 'base de datos'?", 
      options: { 
        a: "1981 en Nueva York", 
        b: "1963 en un simposio en California", 
        c: "1992 en Microsoft", 
        d: "1970 en IBM" 
      }, 
      correct: "b" 
    },
    { 
      id: "m2", 
      text: "2. ¿Cuál de los siguientes es un problema típico de los sistemas de archivos tradicionales?", 
      options: { 
        a: "Normalización excesiva", 
        b: "Atomicidad garantizada", 
        c: "Redundancia de datos y dificultad de integración", 
        d: "Independencia lógica de los datos" 
      }, 
      correct: "c" 
    },
    { 
      id: "m3", 
      text: "3. Las tres partes en las que se divide el lenguaje SQL son:", 
      options: { 
        a: "DDL, DML, DCL", 
        b: "PHP, Java, C++", 
        c: "Físico, Lógico, Conceptual", 
        d: "Tablas, Consultas, Formularios" 
      }, 
      correct: "a" 
    },
    { 
      id: "m4", 
      text: "4. En el modelo relacional, ¿qué representan las filas y las columnas?", 
      options: { 
        a: "Las filas son campos y las columnas son registros.", 
        b: "Las filas son registros y las columnas son campos.", 
        c: "Ambas representan archivos planos.", 
        d: "Las filas son índices y las columnas son claves primarias." 
      }, 
      correct: "b" 
    },
    { 
      id: "m5", 
      text: "5. ¿Qué propiedad de los SGBD asegura que una operación (como una transferencia bancaria) ocurra totalmente o no ocurra en absoluto?", 
      options: { 
        a: "Redundancia", 
        b: "Concurrencia", 
        c: "Atomicidad", 
        d: "Seguridad" 
      }, 
      correct: "c" 
    }
  ];

  const [mcRes, setMcRes] = useState(() => {
    const map = {};
    mc.forEach((q) => (map[q.id] = ""));
    return map;
  });

  function handleMcChange(id, val) {
    setMcRes((s) => ({ ...s, [id]: val }));
  }

  function isMcCorrect(q) {
    return mcRes[q.id] === q.correct;
  }

  // --- (textareas) ---
  const aplicando = [
    { id: "t1", label: "1. Defina con sus propias palabras qué es una Base de Datos (BD) y diferénciela de un Sistema de Archivos." },
    { id: "t2", label: "2. Explique brevemente qué es una ''Transacción'' en el contexto de una BD y mencione qué sucede cuando termina (Commit o Rollback)." },
    { id: "t3", label: "3. Enumere al menos tres ventajas y una desventaja de utilizar un SGBD. " },
    { id: "c1", label: "4. Describa las fases del diseño de una base de datos mencionadas en el material desarrollado en clase. " },
  ];

  const [apRes, setApRes] = useState(() => {
    const map = {};
    aplicando.forEach((q) => (map[q.id] = ""));
    return map;
  });

  function handleApChange(id, val) {
    setApRes((s) => ({ ...s, [id]: val }));
  }

  // UI helpers
  function startIfValid() {
    if (name.trim().length === 0) return alert("Por favor ingresa tu Nombre (campo obligatorio)");
    setStarted(true);
  }

  // simple stats
  function totalCorrect() {
    const vfCorrect = vf.filter((q) => isVfCorrect(q)).length;
    const mcCorrect = mc.filter((q) => isMcCorrect(q)).length;
    return { vfCorrect, mcCorrect };
  }

  // --- RENDER ---
  return (
    <div className="min-h-screen flex items-center justify-center font-sans relative">
      {/* FONDO CON IMAGEN DE ESPACIO PROFUNDO Y BUEN CONTRASTE */}
      <div className="absolute inset-0 -z-10">
        {/* Imagen de espacio profundo */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url("https://images.unsplash.com/photo-1465101162946-4377e57745c3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80")',
          filter: 'blur(8px) brightness(0.3)'
          }}
        />
        
        {/* Overlay oscuro para mejor contraste */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-purple-900/40 to-blue-900/60" />
        
        {/* Efecto de estrellas sutiles */}
        <div 
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `
              radial-gradient(circle at 20% 30%, rgba(255,255,255,0.8) 1px, transparent 1px),
              radial-gradient(circle at 80% 70%, rgba(255,255,255,0.6) 1px, transparent 1px),
              radial-gradient(circle at 40% 90%, rgba(255,255,255,0.7) 1px, transparent 1px)
            `,
            backgroundSize: '500px 500px, 800px 800px, 300px 300px'
          }}
        />
      </div>

      {/* CONTENIDO PRINCIPAL CON BUEN CONTRASTE */}
      <div className="relative w-full max-w-5xl mx-4 p-6 rounded-2xl shadow-2xl bg-gray-900/90 border border-gray-600/30 backdrop-blur-md">
        {!started ? (
          <div className="space-y-6">
            <h1 className="text-3xl font-bold text-white">Bienvenido — Retroalimentación de Proyecto II</h1>
            <p className="text-white text-2xl font-bold">Ingresa tu nombre para continuar al test.</p>
            <div className="flex gap-4 items-center">
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Tu nombre"
                className="px-4 py-3 rounded-lg bg-white/10 border border-gray-500/50 text-black placeholder-gray-400 w-72 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button 
                onClick={startIfValid} 
                className="px-5 py-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg text-white font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300 active:scale-95"
              >
                Continuar
              </button>
            </div>
            <p className="text-white font-bold italic">Te deseo buena suerte.</p>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-white">Retroalimentación de Proyecto II</h2>
                <p className="text-gray-300">Usuario: <span className="font-medium text-white">{name}</span></p>
              </div>
            </div>

            {/* VERDADERO/FALSO */}
            <section className="bg-gray-800/80 p-4 rounded-lg border border-gray-600/30">
              <h3 className="font-semibold text-white mb-3 text-lg">II) Verdadero / Falso</h3>
              <div className="space-y-4">
                {vf.map((q) => {
                  const answered = vfRes[q.id];
                  const correct = isVfCorrect(q);
                  const isFalseStatement = q.correct === "F";
                  return (
                    <div key={q.id} className="p-4 rounded-lg bg-gray-700/50 border border-gray-600/30">
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <div className="text-gray-100 flex-1 text-lg leading-relaxed">{q.text}</div>
                        <div className="flex gap-2 flex-shrink-0">
                          <button 
                            className={`px-4 py-2 rounded-lg transition-all duration-200 font-medium ${
                              answered === "V" 
                                ? "bg-green-600 text-white border-green-500" 
                                : "bg-gray-600/50 text-gray-300 border-gray-500 hover:bg-gray-500/50"
                            } border`} 
                            onClick={() => handleVfChange(q.id, "V")}
                          >
                            Verdadero
                          </button>
                          <button 
                            className={`px-4 py-2 rounded-lg transition-all duration-200 font-medium ${
                              answered === "F" 
                                ? "bg-red-600 text-white border-red-500" 
                                : "bg-gray-600/50 text-gray-300 border-gray-500 hover:bg-gray-500/50"
                            } border`} 
                            onClick={() => handleVfChange(q.id, "F")}
                          >
                            Falso
                          </button>
                        </div>
                      </div>

                      {answered && (
                        <div className="mt-3">
                          {correct ? (
                            <div className="bg-green-600/20 text-green-300 font-semibold px-4 py-3 rounded-lg border border-green-500/30 flex items-center gap-3">
                              <span className="text-xl">✅</span>
                              <span>Correcto - Tu respuesta es acertada</span>
                            </div>
                          ) : (
                            <div className="bg-red-600/20 text-red-300 font-semibold px-4 py-3 rounded-lg border border-red-500/30 flex items-center gap-3">
                              <span className="text-xl">❌</span>
                              <span>Incorrecto - La respuesta correcta es {q.correct}</span>
                            </div>
                          )}
                        </div>
                      )}

                      {isFalseStatement && correct && q.justification && (
                        <div className="mt-4 bg-blue-600/10 border border-blue-500/30 rounded-lg p-4">
                          <h4 className="text-blue-300 font-semibold mb-2 flex items-center gap-2">
                            <span>📖</span>
                            Justificación
                          </h4>
                          <p className="text-blue-100/90 leading-relaxed">
                            {q.justification}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* MULTIPLE CHOICE */}
            <section className="bg-gray-800/80 p-4 rounded-lg border border-gray-600/30">
              <h3 className="font-semibold text-white mb-3 text-lg">III) Marca la respuesta correcta</h3>
              <div className="space-y-4">
                {mc.map((q) => {
                  const correct = isMcCorrect(q);
                  return (
                    <div key={q.id} className="p-4 rounded-lg bg-gray-700/50 border border-gray-600/30">
                      <div className="text-gray-100 mb-4 text-lg font-medium leading-relaxed">{q.text}</div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {Object.entries(q.options).map(([key, opt]) => (
                          <label 
                            key={key} 
                            className={`p-4 rounded-lg border cursor-pointer flex items-start gap-3 transition-all duration-200 ${
                              mcRes[q.id] === key 
                                ? "bg-blue-600/20 border-blue-400 text-blue-100" 
                                : "bg-gray-600/30 border-gray-500/50 text-gray-300 hover:bg-gray-600/50"
                            }`}
                          >
                            <input 
                              type="radio" 
                              name={q.id} 
                              checked={mcRes[q.id] === key} 
                              onChange={() => handleMcChange(q.id, key)} 
                              className="mt-1 accent-blue-500 transform scale-125" 
                            />
                            <div className="flex-1">
                              <span className="font-bold text-lg">{key})</span>
                              <span className="ml-2">{opt}</span>
                            </div>
                          </label>
                        ))}
                      </div>
                      {mcRes[q.id] && (
                        <div className="mt-4">
                          {correct ? (
                            <div className="bg-green-600/20 text-green-300 font-semibold px-4 py-3 rounded-lg border border-green-500/30 flex items-center gap-3">
                              <span className="text-xl">✅</span>
                              <span>¡Correcto! Has seleccionado la respuesta adecuada</span>
                            </div>
                          ) : (
                            <div className="bg-red-600/20 text-red-300 font-semibold px-4 py-3 rounded-lg border border-red-500/30 flex items-center gap-3">
                              <span className="text-xl">❌</span>
                              <span>Incorrecto. La respuesta correcta es {q.correct.toUpperCase()}</span>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* PREGUNTAS ABIERTAS */}
            <section className="bg-gray-800/80 p-4 rounded-lg border border-gray-600/30">
              <h3 className="font-semibold text-white mb-3 text-lg">Responda brevemente a las siguientes preguntas</h3>
              <div className="space-y-4">
                {aplicando.map((q) => (
                  <div key={q.id} className="p-4 rounded-lg bg-gray-700/50 border border-gray-600/30">
                    <div className="text-gray-100 mb-3 text-lg font-medium">{q.label}</div>
                    <textarea 
                      value={apRes[q.id]} 
                      onChange={(e) => handleApChange(q.id, e.target.value)} 
                      rows={5} 
                      className="w-full p-4 rounded-lg bg-gray-200 border border-gray-500/50 text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none" 
                      placeholder="Escribe tu respuesta aquí..." 
                    />
                  </div>
                ))}
                <p className="text-gray-400 italic text-center mt-2">En esta sección no hay evaluación automática.</p>
              </div>
            </section>

            {/* PIE DE PÁGINA */}
            <div className="flex gap-3 justify-between items-center pt-6 border-t border-gray-600/30">
              <div className="text-gray-300">
                <strong className="text-white text-lg">Puntuación:</strong> 
                <span className="ml-2 text-white font-bold text-lg">{totalCorrect().vfCorrect + totalCorrect().mcCorrect}</span>
                <span className="text-gray-400 ml-2">({totalCorrect().vfCorrect} V/F + {totalCorrect().mcCorrect} Múltiple)</span>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => window.location.reload()} 
                  className="px-6 py-3 rounded-lg bg-gray-600 hover:bg-gray-500 border border-gray-500 text-white font-medium transition-all duration-200"
                >
                  Reiniciar Test
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}