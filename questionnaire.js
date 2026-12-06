const QUESTIONNAIRE = [
  {
    "id": "aName",
    "panel": "training",
    "requiredQuestion": true,
    "label": {
      "en": "Full name",
      "es": "Nombre completo"
    },
    "type": "text",
    "min": "",
    "max": "",
    "placeholder": {
      "en": "",
      "es": ""
    }
  },
  {
    "id": "aAge",
    "panel": "training",
    "requiredQuestion": true,
    "label": {
      "en": "Age",
      "es": "Edad"
    },
    "type": "number",
    "min": "10",
    "max": "60",
    "placeholder": {
      "en": "e.g., 19",
      "es": ""
    }
  },
  {
    "id": "aCountry",
    "panel": "training",
    "requiredQuestion": false,
    "label": {
      "en": "Country (optional)",
      "es": "Pais (opcional)"
    },
    "type": "text",
    "min": "",
    "max": "",
    "placeholder": {
      "en": "",
      "es": ""
    }
  },
  {
    "id": "aCity",
    "panel": "training",
    "requiredQuestion": false,
    "label": {
      "en": "City/State (optional)",
      "es": "Ciudad/Estado (opcional)"
    },
    "type": "text",
    "min": "",
    "max": "",
    "placeholder": {
      "en": "",
      "es": ""
    }
  },
  {
    "id": "aWeight",
    "panel": "training",
    "requiredQuestion": true,
    "label": {
      "en": "Current weight",
      "es": "Peso actual"
    },
    "type": "text",
    "min": "",
    "max": "",
    "placeholder": {
      "en": "e.g., 157 lb",
      "es": "ej., 157 lb"
    }
  },
  {
    "id": "aSchool",
    "panel": "training",
    "requiredQuestion": false,
    "label": {
      "en": "School name (optional)",
      "es": "Nombre de escuela (opcional)"
    },
    "type": "text",
    "min": "",
    "max": "",
    "placeholder": {
      "en": "",
      "es": ""
    }
  },
  {
    "id": "aClub",
    "panel": "training",
    "requiredQuestion": false,
    "label": {
      "en": "Club name (optional)",
      "es": "Nombre de club (opcional)"
    },
    "type": "text",
    "min": "",
    "max": "",
    "placeholder": {
      "en": "",
      "es": ""
    }
  },
  {
    "id": "aSchoolGrade",
    "panel": "training",
    "requiredQuestion": true,
    "label": {
      "en": "School grade / level",
      "es": "Grado escolar / nivel"
    },
    "type": "text",
    "min": "",
    "max": "",
    "placeholder": {
      "en": "e.g., 11th grade",
      "es": ""
    }
  },
  {
    "id": "aTrainingRoutines",
    "panel": "training",
    "requiredQuestion": true,
    "label": {
      "en": "Training routines",
      "es": "Rutinas de entrenamiento"
    },
    "type": "textarea",
    "min": "",
    "max": "",
    "placeholder": {
      "en": "e.g., AM lift, PM mat, recovery",
      "es": "ej., Pesas AM, lucha PM, recuperacion"
    }
  },
  {
    "id": "aTrainingVolume",
    "panel": "training",
    "requiredQuestion": true,
    "label": {
      "en": "Weekly volume",
      "es": "Volumen semanal"
    },
    "type": "text",
    "min": "",
    "max": "",
    "placeholder": {
      "en": "e.g., 6 sessions, 10 hours",
      "es": "ej., 6 sesiones, 10 horas"
    }
  },
  {
    "id": "aTrainingFocus",
    "panel": "training",
    "requiredQuestion": true,
    "label": {
      "en": "Technique worked most",
      "es": "Tecnica mas trabajada"
    },
    "type": "text",
    "min": "",
    "max": "",
    "placeholder": {
      "en": "e.g., Single leg finish chain",
      "es": "ej., Cadena de finalizacion de pierna simple"
    }
  },
  {
    "id": "aPreferredMoves",
    "panel": "training",
    "requiredQuestion": true,
    "label": {
      "en": "Preferred move(s)",
      "es": "Movimientos preferidos"
    },
    "type": "text",
    "min": "",
    "max": "",
    "placeholder": {
      "en": "e.g., Single leg finish",
      "es": "ej., Finalizacion de pierna simple"
    }
  },
  {
    "id": "aStance",
    "panel": "training",
    "requiredQuestion": true,
    "label": {
      "en": "Stance",
      "es": "Postura"
    },
    "type": "select",
    "min": "",
    "max": "",
    "placeholder": {
      "en": "",
      "es": ""
    },
    "options": [
      {
        "value": "",
        "en": "Select stance",
        "es": "Selecciona postura"
      },
      {
        "value": "left",
        "en": "Left",
        "es": "Izquierda"
      },
      {
        "value": "right",
        "en": "Right",
        "es": "Derecha"
      },
      {
        "value": "switch",
        "en": "Switch",
        "es": "Cambio"
      }
    ]
  },
  {
    "id": "aQuestionnaireNotes",
    "panel": "training",
    "requiredQuestion": true,
    "label": {
      "en": "Questionnaire notes / goals",
      "es": "Notas / metas del cuestionario"
    },
    "type": "textarea",
    "min": "",
    "max": "",
    "placeholder": {
      "en": "Tell your coach your goals and details",
      "es": "Comparte metas y detalles para tu coach"
    }
  },
  {
    "id": "aLeadLeg",
    "panel": "training",
    "requiredQuestion": true,
    "label": {
      "en": "Lead leg",
      "es": "Pierna de ataque"
    },
    "type": "select",
    "min": "",
    "max": "",
    "placeholder": {
      "en": "",
      "es": ""
    },
    "options": [
      {
        "value": "left",
        "en": "Left",
        "es": "Left"
      },
      {
        "value": "right",
        "en": "Right",
        "es": "Right"
      }
    ]
  },
  {
    "id": "aLeftAttack",
    "panel": "training",
    "requiredQuestion": true,
    "label": {
      "en": "Left-side attack",
      "es": "Ataque por izquierda"
    },
    "type": "text",
    "min": "",
    "max": "",
    "placeholder": {
      "en": "Primary left-side entry",
      "es": ""
    }
  },
  {
    "id": "aRightAttack",
    "panel": "training",
    "requiredQuestion": true,
    "label": {
      "en": "Right-side attack",
      "es": "Ataque por derecha"
    },
    "type": "text",
    "min": "",
    "max": "",
    "placeholder": {
      "en": "Primary right-side entry",
      "es": ""
    }
  },
  {
    "id": "aPreferredTies",
    "panel": "training",
    "requiredQuestion": true,
    "label": {
      "en": "Preferred ties",
      "es": "Agarres preferidos"
    },
    "type": "text",
    "min": "",
    "max": "",
    "placeholder": {
      "en": "e.g., underhooks, wrist control",
      "es": ""
    }
  },
  {
    "id": "aMiscNotes",
    "panel": "training",
    "requiredQuestion": false,
    "label": {
      "en": "Miscellaneous / anything else we should know",
      "es": "Otras notas"
    },
    "type": "textarea",
    "min": "",
    "max": "",
    "placeholder": {
      "en": "Notes for the coach",
      "es": ""
    }
  },
  {
    "id": "aChallengeOne",
    "panel": "training",
    "requiredQuestion": true,
    "label": {
      "en": "Challenge #1",
      "es": "Reto #1"
    },
    "type": "text",
    "min": "",
    "max": "",
    "placeholder": {
      "en": "First challenge",
      "es": "Primer reto"
    }
  },
  {
    "id": "aChallengeTwo",
    "panel": "training",
    "requiredQuestion": true,
    "label": {
      "en": "Challenge #2",
      "es": "Reto #2"
    },
    "type": "text",
    "min": "",
    "max": "",
    "placeholder": {
      "en": "Second challenge",
      "es": "Segundo reto"
    }
  },
  {
    "id": "aChallengeThree",
    "panel": "training",
    "requiredQuestion": true,
    "label": {
      "en": "Challenge #3",
      "es": "Reto #3"
    },
    "type": "text",
    "min": "",
    "max": "",
    "placeholder": {
      "en": "Third challenge",
      "es": "Tercer reto"
    }
  },
  {
    "id": "aStyle",
    "panel": "competition",
    "requiredQuestion": true,
    "label": {
      "en": "Primary wrestling style",
      "es": "Estilo principal de lucha"
    },
    "type": "select",
    "min": "",
    "max": "",
    "placeholder": {
      "en": "",
      "es": ""
    },
    "options": [
      {
        "value": "freestyle",
        "en": "Freestyle",
        "es": "Estilo libre"
      },
      {
        "value": "greco-roman",
        "en": "Greco-Roman",
        "es": "Greco-Romana"
      },
      {
        "value": "folkstyle",
        "en": "Folkstyle",
        "es": "Folkstyle"
      }
    ]
  },
  {
    "id": "aWeightClass",
    "panel": "competition",
    "requiredQuestion": true,
    "label": {
      "en": "Weight class",
      "es": "Categoria de peso"
    },
    "type": "text",
    "min": "",
    "max": "",
    "placeholder": {
      "en": "e.g., 157",
      "es": "ej., 157"
    }
  },
  {
    "id": "aYears",
    "panel": "competition",
    "requiredQuestion": true,
    "label": {
      "en": "Years of experience",
      "es": "Anos de experiencia"
    },
    "type": "number",
    "min": "0",
    "max": "30",
    "placeholder": {
      "en": "",
      "es": ""
    }
  },
  {
    "id": "aLevel",
    "panel": "competition",
    "requiredQuestion": true,
    "label": {
      "en": "Experience level",
      "es": "Nivel de experiencia"
    },
    "type": "select",
    "min": "",
    "max": "",
    "placeholder": {
      "en": "",
      "es": ""
    },
    "options": [
      {
        "value": "beginner",
        "en": "Beginner",
        "es": "Principiante"
      },
      {
        "value": "intermediate",
        "en": "Intermediate",
        "es": "Intermedio"
      },
      {
        "value": "advanced",
        "en": "Advanced",
        "es": "Avanzado"
      }
    ]
  },
  {
    "id": "aPosition",
    "panel": "competition",
    "requiredQuestion": true,
    "label": {
      "en": "Preferred position",
      "es": "Posicion preferida"
    },
    "type": "select",
    "min": "",
    "max": "",
    "placeholder": {
      "en": "",
      "es": ""
    },
    "options": [
      {
        "value": "neutral",
        "en": "Neutral",
        "es": "Neutral"
      },
      {
        "value": "top",
        "en": "Top",
        "es": "Arriba"
      },
      {
        "value": "bottom",
        "en": "Bottom",
        "es": "Abajo"
      }
    ]
  },
  {
    "id": "aArchetype",
    "panel": "competition",
    "requiredQuestion": true,
    "label": {
      "en": "Archetype",
      "es": "Arquetipo"
    },
    "type": "select",
    "min": "",
    "max": "",
    "placeholder": {
      "en": "",
      "es": ""
    },
    "options": [
      {
        "value": "",
        "en": "Select archetype",
        "es": "Selecciona arquetipo"
      },
      {
        "value": "technician",
        "en": "Technician",
        "es": "Técnico"
      },
      {
        "value": "scrambler",
        "en": "Scrambler",
        "es": "Scrambler"
      },
      {
        "value": "pummler",
        "en": "Pummeler",
        "es": "Pummeler"
      },
      {
        "value": "counter-wrestler",
        "en": "Counter-wrestler",
        "es": "Contraatacante"
      },
      {
        "value": "chain-wrestler",
        "en": "Chain-wrestler",
        "es": "Cadena"
      }
    ]
  },
  {
    "id": "aBodyType",
    "panel": "competition",
    "requiredQuestion": true,
    "label": {
      "en": "Body type",
      "es": "Tipo de cuerpo"
    },
    "type": "select",
    "min": "",
    "max": "",
    "placeholder": {
      "en": "",
      "es": ""
    },
    "options": [
      {
        "value": "",
        "en": "Select body type",
        "es": "Selecciona tipo de cuerpo"
      },
      {
        "value": "compact",
        "en": "Compact/Powerful",
        "es": "Compacto/potente"
      },
      {
        "value": "long",
        "en": "Long/Lanky",
        "es": "Largo/atlético"
      },
      {
        "value": "balanced",
        "en": "Balanced/Athletic",
        "es": "Equilibrado/atlético"
      }
    ]
  },
  {
    "id": "aStrategy",
    "panel": "competition",
    "requiredQuestion": true,
    "label": {
      "en": "Match strategy preference",
      "es": "Estrategia preferida"
    },
    "type": "select",
    "min": "",
    "max": "",
    "placeholder": {
      "en": "",
      "es": ""
    },
    "options": [
      {
        "value": "balanced",
        "en": "Balanced",
        "es": "Balanceado"
      },
      {
        "value": "offensive",
        "en": "Offensive",
        "es": "Ofensivo"
      },
      {
        "value": "defensive",
        "en": "Defensive",
        "es": "Defensivo"
      },
      {
        "value": "counter",
        "en": "Counter-based",
        "es": "Contraataque"
      }
    ]
  },
  {
    "id": "aStrategyA",
    "panel": "competition",
    "requiredQuestion": true,
    "label": {
      "en": "Strategy A",
      "es": "Estrategia A"
    },
    "type": "textarea",
    "min": "",
    "max": "",
    "placeholder": {
      "en": "Primary scoring plan",
      "es": "Plan principal para puntuar"
    }
  },
  {
    "id": "aStrategyB",
    "panel": "competition",
    "requiredQuestion": true,
    "label": {
      "en": "Strategy B",
      "es": "Estrategia B"
    },
    "type": "textarea",
    "min": "",
    "max": "",
    "placeholder": {
      "en": "Adjustment if plan A stalls",
      "es": "Ajuste si el plan A se estanca"
    }
  },
  {
    "id": "aStrategyC",
    "panel": "competition",
    "requiredQuestion": true,
    "label": {
      "en": "Strategy C",
      "es": "Estrategia C"
    },
    "type": "textarea",
    "min": "",
    "max": "",
    "placeholder": {
      "en": "Emergency plan / late match",
      "es": "Plan de emergencia / final del combate"
    }
  },
  {
    "id": "aSafeMoves",
    "panel": "competition",
    "requiredQuestion": true,
    "label": {
      "en": "Safe moves",
      "es": "Movimientos seguros"
    },
    "type": "textarea",
    "min": "",
    "max": "",
    "placeholder": {
      "en": "Moves you can trust under pressure",
      "es": "Movimientos confiables bajo presion"
    }
  },
  {
    "id": "aRiskyMoves",
    "panel": "competition",
    "requiredQuestion": true,
    "label": {
      "en": "Risky moves",
      "es": "Movimientos arriesgados"
    },
    "type": "textarea",
    "min": "",
    "max": "",
    "placeholder": {
      "en": "High reward but high risk",
      "es": "Alta recompensa pero alto riesgo"
    }
  },
  {
    "id": "aResultsHistory",
    "panel": "competition",
    "requiredQuestion": true,
    "label": {
      "en": "Recent results / key notes",
      "es": "Resultados recientes / notas clave"
    },
    "type": "textarea",
    "min": "",
    "max": "",
    "placeholder": {
      "en": "e.g., 3-1 at State. Lost to lefty single leg.",
      "es": "ej., 3-1 en estatal. Perdio con pierna simple zurda."
    }
  },
  {
    "id": "aInternational",
    "panel": "competition",
    "requiredQuestion": false,
    "label": {
      "en": "International competition?",
      "es": "Competencia internacional?"
    },
    "type": "select",
    "min": "",
    "max": "",
    "placeholder": {
      "en": "",
      "es": ""
    },
    "options": [
      {
        "value": "no",
        "en": "No",
        "es": "No"
      },
      {
        "value": "yes",
        "en": "Yes",
        "es": "Si"
      }
    ]
  },
  {
    "id": "aInternationalEvents",
    "panel": "competition",
    "requiredQuestion": false,
    "label": {
      "en": "Countries / events (optional)",
      "es": "Paises / eventos (opcional)"
    },
    "type": "text",
    "min": "",
    "max": "",
    "placeholder": {
      "en": "",
      "es": "ej., Pan-Am, Canada Open"
    }
  },
  {
    "id": "aInternationalYears",
    "panel": "competition",
    "requiredQuestion": false,
    "label": {
      "en": "Years (optional)",
      "es": "Anos (opcional)"
    },
    "type": "text",
    "min": "",
    "max": "",
    "placeholder": {
      "en": "",
      "es": "ej., 2 anos"
    }
  },
  {
    "id": "aCoachCues",
    "panel": "competition",
    "requiredQuestion": false,
    "label": {
      "en": "Coach cue preference",
      "es": "Preferencia de indicaciones"
    },
    "type": "select",
    "min": "",
    "max": "",
    "placeholder": {
      "en": "",
      "es": ""
    },
    "options": [
      {
        "value": "short",
        "en": "Short cues only",
        "es": "Solo indicaciones cortas"
      },
      {
        "value": "calm",
        "en": "Stay calm tone",
        "es": "Tono calmado"
      },
      {
        "value": "energy",
        "en": "High energy cues",
        "es": "Indicaciones con energia"
      },
      {
        "value": "specific",
        "en": "Specific instruction only",
        "es": "Solo instrucciones especificas"
      }
    ]
  },
  {
    "id": "aCueNotes",
    "panel": "competition",
    "requiredQuestion": false,
    "label": {
      "en": "What helps you most? (optional)",
      "es": "Que te ayuda mas? (opcional)"
    },
    "type": "text",
    "min": "",
    "max": "",
    "placeholder": {
      "en": "",
      "es": "ej., Recordatorios simples"
    }
  },
  {
    "id": "aInjuryNotes",
    "panel": "competition",
    "requiredQuestion": false,
    "label": {
      "en": "Injuries or limitations (optional)",
      "es": "Lesiones o limitaciones (opcional)"
    },
    "type": "text",
    "min": "",
    "max": "",
    "placeholder": {
      "en": "",
      "es": "ej., Cuidar hombro izquierdo"
    }
  },
  {
    "id": "aFavoritePosition",
    "panel": "coaching",
    "requiredQuestion": true,
    "label": {
      "en": "Favorite competition position",
      "es": "Posicion favorita en competencia"
    },
    "type": "select",
    "min": "",
    "max": "",
    "placeholder": {
      "en": "",
      "es": ""
    },
    "options": [
      {
        "value": "neutral",
        "en": "Neutral",
        "es": "Neutral"
      },
      {
        "value": "top",
        "en": "Top",
        "es": "Arriba"
      },
      {
        "value": "bottom",
        "en": "Bottom",
        "es": "Abajo"
      }
    ]
  },
  {
    "id": "aPsychTendency",
    "panel": "coaching",
    "requiredQuestion": true,
    "label": {
      "en": "Psychological tendency",
      "es": "Tendencia psicologica"
    },
    "type": "select",
    "min": "",
    "max": "",
    "placeholder": {
      "en": "",
      "es": ""
    },
    "options": [
      {
        "value": "aggressive",
        "en": "Aggressive",
        "es": "Agresivo"
      },
      {
        "value": "conservative",
        "en": "Conservative",
        "es": "Conservador"
      },
      {
        "value": "counterattack",
        "en": "Counterattack",
        "es": "Contraataque"
      }
    ]
  },
  {
    "id": "aPressureError",
    "panel": "coaching",
    "requiredQuestion": true,
    "label": {
      "en": "Common error under pressure",
      "es": "Error comun bajo presion"
    },
    "type": "text",
    "min": "",
    "max": "",
    "placeholder": {
      "en": "e.g., Reaching on ties",
      "es": "ej., Alcanzar en los amarres"
    }
  },
  {
    "id": "aCoachSignal",
    "panel": "coaching",
    "requiredQuestion": true,
    "label": {
      "en": "Coach key signal",
      "es": "Senal clave del coach"
    },
    "type": "textarea",
    "min": "",
    "max": "",
    "placeholder": {
      "en": "",
      "es": "Si pasa X -> haz Y"
    }
  },
  {
    "id": "aCueWord1",
    "panel": "coaching",
    "requiredQuestion": true,
    "label": {
      "en": "Cue word #1",
      "es": "Palabra clave #1"
    },
    "type": "text",
    "min": "",
    "max": "",
    "placeholder": {
      "en": "e.g., Breathe",
      "es": ""
    }
  },
  {
    "id": "aCueWord2",
    "panel": "coaching",
    "requiredQuestion": true,
    "label": {
      "en": "Cue word #2",
      "es": "Palabra clave #2"
    },
    "type": "text",
    "min": "",
    "max": "",
    "placeholder": {
      "en": "e.g., Stay tight",
      "es": ""
    }
  },
  {
    "id": "aCueWord3",
    "panel": "coaching",
    "requiredQuestion": true,
    "label": {
      "en": "Cue word #3",
      "es": "Palabra clave #3"
    },
    "type": "text",
    "min": "",
    "max": "",
    "placeholder": {
      "en": "e.g., Attack quick",
      "es": ""
    }
  },
  {
    "id": "aSetup1",
    "panel": "coaching",
    "requiredQuestion": true,
    "label": {
      "en": "Top setup #1",
      "es": "Setup #1"
    },
    "type": "text",
    "min": "",
    "max": "",
    "placeholder": {
      "en": "Primary setup",
      "es": ""
    }
  },
  {
    "id": "aSetup2",
    "panel": "coaching",
    "requiredQuestion": true,
    "label": {
      "en": "Top setup #2",
      "es": "Setup #2"
    },
    "type": "text",
    "min": "",
    "max": "",
    "placeholder": {
      "en": "Secondary setup",
      "es": ""
    }
  },
  {
    "id": "aSetup3",
    "panel": "coaching",
    "requiredQuestion": true,
    "label": {
      "en": "Top setup #3",
      "es": "Setup #3"
    },
    "type": "text",
    "min": "",
    "max": "",
    "placeholder": {
      "en": "Counter setup",
      "es": ""
    }
  },
  {
    "id": "aCornerCue1",
    "panel": "coaching",
    "requiredQuestion": true,
    "label": {
      "en": "Coach cue #1",
      "es": "Cue del coach #1"
    },
    "type": "text",
    "min": "",
    "max": "",
    "placeholder": {
      "en": "Short cue",
      "es": ""
    }
  },
  {
    "id": "aCornerCue2",
    "panel": "coaching",
    "requiredQuestion": true,
    "label": {
      "en": "Coach cue #2",
      "es": "Cue del coach #2"
    },
    "type": "text",
    "min": "",
    "max": "",
    "placeholder": {
      "en": "Pressure cue",
      "es": ""
    }
  },
  {
    "id": "aCornerCue3",
    "panel": "coaching",
    "requiredQuestion": true,
    "label": {
      "en": "Coach cue #3",
      "es": "Cue del coach #3"
    },
    "type": "text",
    "min": "",
    "max": "",
    "placeholder": {
      "en": "End-match cue",
      "es": ""
    }
  },
  {
    "id": "aMentalReminder1",
    "panel": "coaching",
    "requiredQuestion": true,
    "label": {
      "en": "Mental reminder #1",
      "es": "Recordatorio mental #1"
    },
    "type": "text",
    "min": "",
    "max": "",
    "placeholder": {
      "en": "Mindset reminder",
      "es": ""
    }
  },
  {
    "id": "aMentalReminder2",
    "panel": "coaching",
    "requiredQuestion": true,
    "label": {
      "en": "Mental reminder #2",
      "es": "Recordatorio mental #2"
    },
    "type": "text",
    "min": "",
    "max": "",
    "placeholder": {
      "en": "Confidence cue",
      "es": ""
    }
  },
  {
    "id": "aMentalReminder3",
    "panel": "coaching",
    "requiredQuestion": true,
    "label": {
      "en": "Mental reminder #3",
      "es": "Recordatorio mental #3"
    },
    "type": "text",
    "min": "",
    "max": "",
    "placeholder": {
      "en": "Reset cue",
      "es": ""
    }
  },
  {
    "id": "aSafetyWarning1",
    "panel": "coaching",
    "requiredQuestion": true,
    "label": {
      "en": "Safety warning #1",
      "es": "Advertencia de seguridad #1"
    },
    "type": "text",
    "min": "",
    "max": "",
    "placeholder": {
      "en": "Do not force position",
      "es": ""
    }
  },
  {
    "id": "aSafetyWarning2",
    "panel": "coaching",
    "requiredQuestion": false,
    "label": {
      "en": "Safety warning #2",
      "es": "Advertencia de seguridad #2"
    },
    "type": "text",
    "min": "",
    "max": "",
    "placeholder": {
      "en": "Protect body area",
      "es": ""
    }
  },
  {
    "id": "aPhysicalLimitation1",
    "panel": "coaching",
    "requiredQuestion": true,
    "label": {
      "en": "Physical limitation #1",
      "es": "Limitacion fisica #1"
    },
    "type": "text",
    "min": "",
    "max": "",
    "placeholder": {
      "en": "Known limitation",
      "es": ""
    }
  },
  {
    "id": "aPhysicalLimitation2",
    "panel": "coaching",
    "requiredQuestion": false,
    "label": {
      "en": "Physical limitation #2",
      "es": "Limitación física #2"
    },
    "type": "text",
    "min": "",
    "max": "",
    "placeholder": {
      "en": "Secondary limitation",
      "es": ""
    }
  },
  {
    "id": "aCompetitionCue",
    "panel": "coaching",
    "requiredQuestion": true,
    "label": {
      "en": "Competition call",
      "es": "Llamado de competencia"
    },
    "type": "textarea",
    "min": "",
    "max": "",
    "placeholder": {
      "en": "What coach should repeat in the corner",
      "es": ""
    }
  },
  {
    "id": "aOffense1",
    "panel": "coaching",
    "requiredQuestion": true,
    "label": {
      "en": "Offense 1",
      "es": "Ofensiva 1"
    },
    "type": "text",
    "min": "",
    "max": "",
    "placeholder": {
      "en": "Primary attack",
      "es": ""
    }
  },
  {
    "id": "aOffense2",
    "panel": "coaching",
    "requiredQuestion": true,
    "label": {
      "en": "Offense 2",
      "es": "Ofensiva 2"
    },
    "type": "text",
    "min": "",
    "max": "",
    "placeholder": {
      "en": "Secondary attack",
      "es": ""
    }
  },
  {
    "id": "aOffense3",
    "panel": "coaching",
    "requiredQuestion": true,
    "label": {
      "en": "Offense 3",
      "es": "Ofensiva 3"
    },
    "type": "text",
    "min": "",
    "max": "",
    "placeholder": {
      "en": "Counter score",
      "es": ""
    }
  },
  {
    "id": "aDefense1",
    "panel": "coaching",
    "requiredQuestion": true,
    "label": {
      "en": "Defense 1",
      "es": "Defensa 1"
    },
    "type": "text",
    "min": "",
    "max": "",
    "placeholder": {
      "en": "Primary defense",
      "es": ""
    }
  },
  {
    "id": "aDefense2",
    "panel": "coaching",
    "requiredQuestion": true,
    "label": {
      "en": "Defense 2",
      "es": "Defensa 2"
    },
    "type": "text",
    "min": "",
    "max": "",
    "placeholder": {
      "en": "Secondary defense",
      "es": ""
    }
  },
  {
    "id": "aDefense3",
    "panel": "coaching",
    "requiredQuestion": true,
    "label": {
      "en": "Defense 3",
      "es": "Defensa 3"
    },
    "type": "text",
    "min": "",
    "max": "",
    "placeholder": {
      "en": "Emergency defense",
      "es": ""
    }
  }
];
