// ============================================
// MATCHES DATA
// ============================================
// Array of match objects
// 'status' field is CRITICAL for filtering:
//   - 'live': currently playing
//   - 'finished': completed matches
//   - 'upcoming': future matches

const matchesData = [
  {
    id: -1.01, // Unique ID for React keys
    homeTeamId: "sportingMagumbanaFc", //new
    awayTeamId: "palmeirasMadangelaFc", //new
    homeScore: 2, // Only for live/finished
    awayScore: 2,
    date: "2025-12-14", // ISO Format
    time: "15:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Magumbana",
    // info: "85+ espectadores", // Optional extra info
    // ✅ NEW: Store as Array of Strings
    // Note: You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: ["Raul", "Gaucho"],
    awayScorers: ["Tony", "João"],
  },
  {
    id: -1.02, // Unique ID for React keys
    homeTeamId: "rioSambeFc", //new
    awayTeamId: "novoSclonioMaxixe", //new
    homeScore: 2, // Only for live/finished
    awayScore: 0,
    date: "2025-12-14", // ISO Format
    time: "15:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Rio Sambe (Coche Magumbo)",
    // info: "85+ espectadores", // Optional extra info
    // ✅ NEW: Store as Array of Strings
    // Note: You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: ["Mimi", "José"],
    awayScorers: [],
  },
  {
    id: -1.03, // Unique ID for React keys
    homeTeamId: "rioSambeFc", //new
    awayTeamId: "academicaMucucune", //new
    homeScore: 3, // Only for live/finished
    awayScore: 1,
    date: "2025-12-20", // ISO Format
    time: "15:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo do Internacional de Miluge",
    // info: "85+ espectadores", // Optional extra info
    // ✅ NEW: Store as Array of Strings
    // Note: You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: ["G2 (2)", "Leuss"],
    awayScorers: [],
  },
  {
    id: -1.04, // Unique ID for React keys
    homeTeamId: "slowDownFc", //new
    awayTeamId: "revolutionFc", //new
    homeScore: 0, // Only for live/finished
    awayScore: 0,
    date: "2025-12-21", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Golo",
    // info: "85+ espectadores", // Optional extra info
    // ✅ NEW: Store as Array of Strings
    // Note: You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -1.05, // Unique ID for React keys
    homeTeamId: "sportingNhachotaFc", //new
    awayTeamId: "palmeirasMadangelaFc", //new
    homeScore: 1, // Only for live/finished
    awayScore: 1,
    date: "2025-12-21", // ISO Format
    time: "14:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Nhachota",
    // info: "85+ espectadores", // Optional extra info
    // ✅ NEW: Store as Array of Strings
    // Note: You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -1.06, // Unique ID for React keys
    homeTeamId: "rioSambeFc", //new
    awayTeamId: "madangelaFcMorrumbene", //new
    homeScore: 1, // Only for live/finished
    awayScore: 0,
    date: "2025-12-21", // ISO Format
    time: "16:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo Desportivo de Guigobane",
    // info: "85+ espectadores", // Optional extra info
    // ✅ NEW: Store as Array of Strings
    // Note: You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: ["G2"],
    awayScorers: [],
  },
  {
    id: -1.07, // Unique ID for React keys
    homeTeamId: "rioSambeFc", //new
    awayTeamId: "sportingKhundula", //new
    homeScore: 1, // Only for live/finished
    awayScore: 1,
    date: "2025-12-28", // ISO Format
    time: "16:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Rio Sambe (Coche Magumbo)",
    // info: "85+ espectadores", // Optional extra info
    // ✅ NEW: Store as Array of Strings
    // Note: You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -1.08, // Unique ID for React keys
    homeTeamId: "rioSambeFc", //new
    awayTeamId: "benficaIlhaInhambane", //new
    homeScore: 1, // Only for live/finished
    awayScore: 2,
    date: "2026-02-07", // ISO Format
    time: "16:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo do Internacional de Miluge",
    // info: "85+ espectadores", // Optional extra info
    // ✅ NEW: Store as Array of Strings
    // Note: You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -1.09, // Unique ID for React keys
    homeTeamId: "santoAntonioMongue", //new
    awayTeamId: "rioSambeFc", //new
    homeScore: 2, // Only for live/finished
    awayScore: 1,
    date: "2026-02-08", // ISO Format
    time: "14:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo do Internacional de Miluge",
    // info: "85+ espectadores", // Optional extra info
    // ✅ NEW: Store as Array of Strings
    // Note: You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -1.1, // Unique ID for React keys
    homeTeamId: "UDChimedje", //new
    awayTeamId: "kakanavasFC", //new
    homeScore: 1, // Only for live/finished
    awayScore: 2,
    date: "2026-02-14", // ISO Format
    time: "06:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo Central de Pande",
    // info: "85+ espectadores", // Optional extra info
    competitionId: "wafawafa",
    // ✅ NEW: Store as Array of Strings
    // Note: You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -1.11, // Unique ID for React keys
    homeTeamId: "rebentaFogo", //new
    awayTeamId: "bingaFC", //new
    homeScore: 2, // Only for live/finished
    awayScore: 0,
    date: "2026-02-14", // ISO Format
    time: "08:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo Central de Pande",
    // info: "85+ espectadores", // Optional extra info
    competitionId: "wafawafa",
    // ✅ NEW: Store as Array of Strings
    // Note: You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -1.12, // Unique ID for React keys
    homeTeamId: "realChibuca", //new
    awayTeamId: "onzeIrmaos", //new
    homeScore: 0, // Only for live/finished
    awayScore: 1,
    date: "2026-02-14", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo Central de Pande",
    // info: "85+ espectadores", // Optional extra info
    competitionId: "wafawafa",
    // ✅ NEW: Store as Array of Strings
    // Note: You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -1.13, // Unique ID for React keys
    homeTeamId: "teamBebado", //new
    awayTeamId: "associacaoDesportivaPande", //new
    homeScore: 1, // Only for live/finished
    awayScore: 0,
    date: "2026-02-14", // ISO Format
    time: "16:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo Central de Pande",
    // info: "85+ espectadores", // Optional extra info
    competitionId: "wafawafa",
    // ✅ NEW: Store as Array of Strings
    // Note: You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -1.14, // Unique ID for React keys
    homeTeamId: "internacionalMiluge", //new
    awayTeamId: "eduardoMondlaneLingaLinga", //new
    homeScore: 0, // Only for live/finished
    awayScore: 1,
    date: "2026-03-07", // ISO Format
    time: "14:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Ferroviário de Coche Magumbo (Coche Magumbo)",
    // info: "85+ espectadores", // Optional extra info
    // competitionId: "",
    // ✅ NEW: Store as Array of Strings
    // Note: You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: ["Meck"],
  },
  {
    id: -1.15, // Unique ID for React keys
    homeTeamId: "ferroviarioCocheMagumbo", //new
    awayTeamId: "guihambuaneNhaka", //new
    homeScore: 2, // Only for live/finished
    awayScore: 0,
    date: "2026-03-07", // ISO Format
    time: "15:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Ferroviário de Coche Magumbo (Coche Magumbo)",
    // info: "85+ espectadores", // Optional extra info
    // competitionId: "",
    // ✅ NEW: Store as Array of Strings
    // Note: You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: ["Mateus", "Mimi"],
    awayScorers: [],
  },
  // { // This game's final results are pedding
  //   id: -1.16, // Unique ID for React key  // homeTeamId: "costaSolMagumbo", //new
  //   awayTeamId: "rioSambeFc", //new
  //   homeScore: 2, // Only for live/finished
  //   awayScore: 0,
  //   date: "2026-03-15", // ISO Format
  //   time: "16:00",
  //   status: "upcoming", // 'live' | 'finished' | 'upcoming' | canceled | postponed
  //
  //   venue: "Campo do Costa do Sol de Magumbo (Beito)",
  //   // info: "85+ espectadores", // Optional extra info
  //   // competitionId: "",
  //   // ✅ NEW: Store as Array of Strings
  //   // Note: You can still keep "(2)" for multiple goals if you want strict string display
  //   homeScorers: [],
  //   awayScorers: [],
  // },

  // ================================================================
  // ================ Jogos do "Campeonato do Núcleo de Pande" ================
  // ================================================================

  // { TEMPLATE
  //   id: 0,
  // UDChimedje, kakanavasFC, rebentaFogo, bingaFC, realChibuca, onzeIrmaos, teamBebado, associacaoDesportivaPande, SFCSave, kingOfJungle, UDMaluvane, machacameFC
  // homeTeamId: "",
  //   awayTeamId: "",
  //   homeScore: 0, // Only for live/finished
  //   awayScore: 0,
  //   date: "2026-05-02", // ISO Format
  //   time: "14:30",
  //   status: "upcoming", // 'live' | 'finished' | 'upcoming' | canceled | postponed
  //   venue: "",
  //   // info: "85+ espectadores", // Optional extra info
  //   competitionId: "pande",
  //   // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
  //   homeScorers: [],
  //   awayScorers: [],
  // },
  // ---------------------------- CNP 2026 Round 1 ---------------------------------
  {
    id: 1,
    homeTeamId: "kakanavasFC",
    awayTeamId: "SFCSave",
    homeScore: 2, // Only for live/finished
    awayScore: 1,
    date: "2026-05-02", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mazino",
    info: "CNP 2026 - Jornada 1", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: ["Estêvão Alberto", "Edmilson Tomás"],
    awayScorers: ["Alfiado Manave"],
  },
  {
    id: 2,
    homeTeamId: "UDChimedje",
    awayTeamId: "kingOfJungle",
    homeScore: 2, // Only for live/finished
    awayScore: 2,
    date: "2026-05-03", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Estádio da Luz",
    info: "CNP 2026 - Jornada 1", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: ["Delso Artur", "Kelton Paulito"],
    awayScorers: ["António Isac", "AUTO-GOLO"],
  },
  // 842785594 Lourenco
  {
    id: 3,
    homeTeamId: "onzeIrmaos",
    awayTeamId: "realChibuca",
    homeScore: 0, // Only for live/finished
    awayScore: 0,
    date: "2026-05-03", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Colonga",
    info: "CNP 2026 - Jornada 1", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: 4,
    homeTeamId: "rebentaFogo",
    awayTeamId: "teamBebado",
    homeScore: 1, // Only for live/finished
    awayScore: 2,
    date: "2026-05-03", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mazino",
    info: "CNP 2026 - Jornada 1", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: ["Quelito Amós"],
    awayScorers: ["Tomás Antônio", "Alexandre André"],
  },

  {
    id: 5,
    homeTeamId: "associacaoDesportivaPande",
    awayTeamId: "UDMaluvane",
    homeScore: 2, // Only for live/finished
    awayScore: 1,
    date: "2026-05-03", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo da Revolução",
    info: "CNP 2026 - Jornada 1", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: ["Osvaldo Amosse", "Hélio Jaime"],
    awayScorers: ["Salvador Felipe"],
  },
  {
    id: 6,
    homeTeamId: "bingaFC",
    awayTeamId: "machacameFC",
    homeScore: 1, // Only for live/finished
    awayScore: 3,
    date: "2026-05-03", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo Central de Pande",
    info: "CNP 2026 - Jornada 1", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: ["Gesselino da Gilda"],
    awayScorers: ["Inácio Luís (2x)", "Zito Salame"],
  },

  // ---------------------------- CNP 2026 Round 2 ---------------------------------

  {
    id: 7,
    homeTeamId: "UDChimedje",
    awayTeamId: "onzeIrmaos",
    homeScore: 0, // Only for live/finished
    awayScore: 2,
    date: "2026-05-09", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Estádio da Luz",
    info: "CNP 2026 - Jornada 2", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: ["Ilordêncio Massambo", "Joaquim Fabião (P)"],
  },
  {
    id: 8,
    homeTeamId: "teamBebado",
    awayTeamId: "bingaFC",
    homeScore: 6, // Only for live/finished
    awayScore: 0,
    date: "2026-05-09", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mazino",
    info: "CNP 2026 - Jornada 2", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [
      "Picardo Justino",
      "Tomás Antônio (3x)",
      "Alexandre André",
      "-",
    ],
    awayScorers: [],
  },
  {
    id: 9,
    homeTeamId: "machacameFC",
    awayTeamId: "associacaoDesportivaPande",
    homeScore: 2, // Only for live/finished
    awayScore: 2,
    date: "2026-05-10", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Machacame",
    info: "CNP 2026 - Jornada 2", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: ["Inácio Luís (2x)"],
    awayScorers: [],
  },
  {
    id: 10,
    homeTeamId: "kingOfJungle",
    awayTeamId: "UDMaluvane",
    homeScore: 1, // Only for live/finished
    awayScore: 0,
    date: "2026-05-10", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Luido",
    info: "CNP 2026 - Jornada 2", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: 11,
    homeTeamId: "realChibuca",
    awayTeamId: "kakanavasFC",
    homeScore: 2, // Only for live/finished
    awayScore: 2,
    date: "2026-05-10", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mazino",
    info: "CNP 2026 - Jornada 2", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: ["Lindo Vasco (P)", "Armando Constantino"],
    awayScorers: [],
  },
  {
    id: 12,
    homeTeamId: "SFCSave",
    awayTeamId: "rebentaFogo",
    homeScore: 1, // Only for live/finished
    awayScore: 2,
    date: "2026-05-10", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Save",
    info: "CNP 2026 - Jornada 2", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },

  // ---------------------------- CNP 2026 Round 3 ---------------------------------

  {
    id: 13,
    homeTeamId: "UDMaluvane",
    awayTeamId: "machacameFC",
    homeScore: 0, // Only for live/finished
    awayScore: 2,
    date: "2026-05-16", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Muzazayila Stadium",
    info: "CNP 2026 - Jornada 3", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: 14,
    homeTeamId: "bingaFC",
    awayTeamId: "SFCSave",
    homeScore: 2, // Only for live/finished
    awayScore: 2,
    date: "2026-05-16", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mazino",
    info: "CNP 2026 - Jornada 3", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: ["Paulo", "Gesselino da Gilda"],
    awayScorers: [],
  },
  {
    id: 15,
    homeTeamId: "rebentaFogo",
    awayTeamId: "realChibuca",
    homeScore: 1, // Only for live/finished
    awayScore: 1,
    date: "2026-05-16", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo Central de Pande",
    info: "CNP 2026 - Jornada 3", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: 16,
    homeTeamId: "onzeIrmaos",
    awayTeamId: "kingOfJungle",
    homeScore: 4, // Only for live/finished
    awayScore: 0,
    date: "2026-05-17", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Colonga",
    info: "CNP 2026 - Jornada 3", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [
      "Ilordêncio Massambo",
      "Dário",
      "Joaquim Fabião",
      "Joaquim Fabião",
    ],
    awayScorers: [],
  },
  {
    id: 17,
    homeTeamId: "associacaoDesportivaPande",
    awayTeamId: "teamBebado",
    homeScore: 0, // Only for live/finished
    awayScore: 0,
    date: "2026-05-17", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo da Revolução",
    info: "CNP 2026 - Jornada 3", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: 18,
    homeTeamId: "kakanavasFC",
    awayTeamId: "UDChimedje",
    homeScore: 2, // Only for live/finished
    awayScore: 2,
    date: "2026-05-17", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mazino",
    info: "CNP 2026 - Jornada 3", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  // ---------------------------- CNP 2026 Round 4 ---------------------------------
  {
    id: 19,
    homeTeamId: "onzeIrmaos",
    awayTeamId: "kakanavasFC",
    homeScore: 0, // Only for live/finished
    awayScore: 0,
    date: "2026-05-23", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Colonga",
    info: "CNP 2026 - Jornada 4", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: 20,
    homeTeamId: "SFCSave",
    awayTeamId: "associacaoDesportivaPande",
    homeScore: 0, // Only for live/finished
    awayScore: 1,
    date: "2026-05-23", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Save",
    info: "CNP 2026 - Jornada 4", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: 21,
    homeTeamId: "teamBebado",
    awayTeamId: "UDMaluvane",
    homeScore: 2, // Only for live/finished
    awayScore: 2,
    date: "2026-05-23", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mazino",
    info: "CNP 2026 - Jornada 4", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: 22,
    homeTeamId: "kingOfJungle",
    awayTeamId: "machacameFC",
    homeScore: 1, // Only for live/finished
    awayScore: 2,
    date: "2026-05-24", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Luido",
    info: "CNP 2026 - Jornada 4", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: 23,
    homeTeamId: "UDChimedje",
    awayTeamId: "rebentaFogo",
    homeScore: 1, // Only for live/finished
    awayScore: 1,
    date: "2026-05-24", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Estádio da Luz",
    info: "CNP 2026 - Jornada 4", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: 24,
    homeTeamId: "realChibuca",
    awayTeamId: "bingaFC",
    homeScore: 3, // Only for live/finished
    awayScore: 1,
    date: "2026-05-24", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mazino",
    info: "CNP 2026 - Jornada 4", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: ["Miller", "Bento", "Milton"],
    awayScorers: ["Gesselino da Gilda"],
  },
  // ---------------------------- CNP 2026 Round 5 ---------------------------------
  {
    id: 25,
    homeTeamId: "machacameFC",
    awayTeamId: "teamBebado",
    homeScore: 0, // Only for live/finished
    awayScore: 1,
    date: "2026-05-30", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Machacame",
    info: "CNP 2026 - Jornada 5", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: 26,
    homeTeamId: "bingaFC",
    awayTeamId: "UDChimedje",
    homeScore: 2, // Only for live/finished
    awayScore: 2,
    date: "2026-05-30", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mazino",
    info: "CNP 2026 - Jornada 5", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: 27,
    homeTeamId: "kakanavasFC",
    awayTeamId: "kingOfJungle",
    homeScore: 3, // Only for live/finished
    awayScore: 0,
    date: "2026-05-30", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo Central de Pande",
    info: "CNP 2026 - Jornada 5", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: ["Enigma (2x)", "Mabeza"],
    awayScorers: [],
  },
  {
    id: 28,
    homeTeamId: "UDMaluvane",
    awayTeamId: "SFCSave",
    homeScore: 1, // Only for live/finished
    awayScore: 4,
    date: "2026-05-31", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Muzazayila Stadium",
    info: "CNP 2026 - Jornada 5", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: 29,
    homeTeamId: "rebentaFogo",
    awayTeamId: "onzeIrmaos",
    homeScore: 0, // Only for live/finished
    awayScore: 3,
    date: "2026-05-31", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mazino",
    info: "CNP 2026 - Jornada 5", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: ["Joaquim Fabião (2x)", "Milagre Almeida"],
  },
  {
    id: 30,
    homeTeamId: "associacaoDesportivaPande",
    awayTeamId: "realChibuca",
    homeScore: 2, // Only for live/finished
    awayScore: 2,
    date: "2026-05-31", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo da Revolução",
    info: "CNP 2026 - Jornada 5", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: ["Osvaldo", "Hermílio"],
    awayScorers: ["Bento", "Lisdon"],
  },
  // ---------------------------- CNP 2026 Round 6 ---------------------------------
  {
    id: 31,
    homeTeamId: "realChibuca",
    awayTeamId: "UDMaluvane",
    homeScore: 4, // Only for live/finished
    awayScore: 2,
    date: "2026-06-06", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mazino",
    info: "CNP 2026 - Jornada 6", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: ["Miller (2x)", "Armando (2x)"],
    awayScorers: ["Simôs (2x)"],
  },
  {
    id: 32,
    homeTeamId: "onzeIrmaos",
    awayTeamId: "bingaFC",
    homeScore: 4, // Only for live/finished
    awayScore: 1,
    date: "2026-06-06", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Colonga",
    info: "CNP 2026 - Jornada 6", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: ["Joaquím", "Dário (2x)", "AUOT-GOLO"],
    awayScorers: ["Maique"],
  },
  {
    id: 33,
    homeTeamId: "SFCSave",
    awayTeamId: "machacameFC",
    homeScore: 0, // Only for live/finished
    awayScore: 1,
    date: "2026-06-06", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Save",
    info: "CNP 2026 - Jornada 6", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: 34,
    homeTeamId: "UDChimedje",
    awayTeamId: "associacaoDesportivaPande",
    homeScore: 1, // Only for live/finished
    awayScore: 2,
    date: "2026-06-07", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Estádio da Luz",
    info: "CNP 2026 - Jornada 6", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: 35,
    homeTeamId: "kingOfJungle",
    awayTeamId: "teamBebado",
    homeScore: 1, // Only for live/finished
    awayScore: 5,
    date: "2026-06-07", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Luído",
    info: "CNP 2026 - Jornada 6", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: ["-"],
    awayScorers: ["Costâncio (P)", "Alexandre", "Isco", "Dodô (2x)"],
  },
  {
    id: 36,
    homeTeamId: "kakanavasFC",
    awayTeamId: "rebentaFogo",
    homeScore: 2, // Only for live/finished
    awayScore: 1,
    date: "2026-06-07", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mazino",
    info: "CNP 2026 - Jornada 6", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: ["Gaúcho", "Mabeza"],
    awayScorers: ["Pastamo"],
  },
  // ---------------------------- CNP 2026 Round 7 ---------------------------------
  {
    id: 37,
    homeTeamId: "UDMaluvane",
    awayTeamId: "UDChimedje",
    homeScore: 2, // Only for live/finished
    awayScore: 3,
    date: "2026-06-13", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Muzazayila Stadium",
    info: "CNP 2026 - Jornada 7", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: 38,
    homeTeamId: "teamBebado",
    awayTeamId: "SFCSave",
    homeScore: 4, // Only for live/finished
    awayScore: 0,
    date: "2026-06-13", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mazino",
    info: "CNP 2026 - Jornada 7", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: ["Amade (3x)", "Alexandre"],
    awayScorers: [],
  },
  {
    id: 39,
    homeTeamId: "rebentaFogo",
    awayTeamId: "kingOfJungle",
    homeScore: 2, // Only for live/finished
    awayScore: 1,
    date: "2026-06-13", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo Central de Pande",
    info: "CNP 2026 - Jornada 7", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: ["Pastamo", "Quelito (P)"],
    awayScorers: ["Antônio"],
  },
  {
    id: 40,
    homeTeamId: "machacameFC",
    awayTeamId: "realChibuca",
    homeScore: 1, // Only for live/finished
    awayScore: 2,
    date: "2026-06-14", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Save",
    info: "CNP 2026 - Jornada 7", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: 41,
    homeTeamId: "bingaFC",
    awayTeamId: "kakanavasFC",
    homeScore: 1, // Only for live/finished
    awayScore: 3,
    date: "2026-06-14", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mazino",
    info: "CNP 2026 - Jornada 7", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: 42,
    homeTeamId: "associacaoDesportivaPande",
    awayTeamId: "onzeIrmaos",
    homeScore: 6, // Only for live/finished
    awayScore: 2,
    date: "2026-06-14", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo da Revolução",
    info: "CNP 2026 - Jornada 7", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: ["Tomás (2x)", "Nelson", "Hermílio (2x)", "Naldo"],
    awayScorers: ["Ilordêncio", "Nelson"],
  },
  // ---------------------------- CNP 2026 Round 8 ---------------------------------
  {
    id: 43,
    homeTeamId: "kakanavasFC",
    awayTeamId: "associacaoDesportivaPande",
    homeScore: 2, // Only for live/finished
    awayScore: 0,
    date: "2026-06-20", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mazino",
    info: "CNP 2026 - Jornada 8", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: ["Obsajem", "Titos"],
    awayScorers: [],
  },
  {
    id: 44,
    homeTeamId: "UDChimedje",
    awayTeamId: "machacameFC",
    homeScore: 0, // Only for live/finished
    awayScore: 2,
    date: "2026-06-20", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Muzazayila Stadium",
    info: "CNP 2026 - Jornada 8", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: 45,
    homeTeamId: "kingOfJungle",
    awayTeamId: "SFCSave",
    homeScore: 3, // Only for live/finished
    awayScore: 0,
    date: "2026-06-20", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Luído",
    info: "CNP 2026 - Jornada 8 || F. de Comparência", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: 46,
    homeTeamId: "rebentaFogo",
    awayTeamId: "bingaFC",
    homeScore: 3, // Only for live/finished
    awayScore: 2,
    date: "2026-06-20", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo Central de Pande",
    info: "CNP 2026 - Jornada 8", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: ["Samuel", "Pastamo", "AUTO-GOLO"],
    awayScorers: ["Ângelo", "Gesselino (P)"],
  },
  {
    id: 47,
    homeTeamId: "realChibuca",
    awayTeamId: "teamBebado",
    homeScore: 2, // Only for live/finished
    awayScore: 3,
    date: "2026-06-21", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mazino",
    info: "CNP 2026 - Jornada 8", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: ["Lindo (45', 49')"],
    awayScorers: ["Amade 19'", "AUTO-GOLO 74'", "Bavo 77'"],
  },
  {
    id: 48,
    homeTeamId: "onzeIrmaos",
    awayTeamId: "UDMaluvane",
    homeScore: 3, // Only for live/finished
    awayScore: 1,
    date: "2026-06-21", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Colonga",
    info: "CNP 2026 - Jornada 8", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: ["Jose 7'", "Milagre (15', 71')"],
    awayScorers: ["Simone 5'"],
  },
  // ---------------------------- CNP 2026 Round 9 ---------------------------------
  {
    id: 49,
    homeTeamId: "bingaFC",
    awayTeamId: "kingOfJungle",
    homeScore: 1, // Only for live/finished
    awayScore: 2,
    date: "2026-06-27", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mazino",
    info: "CNP 2026 - Jornada 9", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: ["Gesselino 24'"],
    awayScorers: ["Berson (P) 19'", "Raul 46'"],
  },
  {
    id: 50,
    homeTeamId: "machacameFC",
    awayTeamId: "onzeIrmaos",
    homeScore: 0, // Only for live/finished
    awayScore: 1,
    date: "2026-06-27", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Machacame",
    info: "CNP 2026 - Jornada 9", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: ["Imércio"],
  },
  {
    id: 51,
    homeTeamId: "SFCSave",
    awayTeamId: "realChibuca",
    homeScore: 1, // Only for live/finished
    awayScore: 1,
    date: "2026-06-27", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Save",
    info: "CNP 2026 - Jornada 9", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: ["-"],
    awayScorers: ["Armando"],
  },
  {
    id: 52,
    homeTeamId: "teamBebado",
    awayTeamId: "UDChimedje",
    homeScore: 2, // Only for live/finished
    awayScore: 1,
    date: "2026-06-28", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mazino",
    info: "CNP 2026 - Jornada 9", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: 53,
    homeTeamId: "associacaoDesportivaPande",
    awayTeamId: "rebentaFogo",
    homeScore: 3, // Only for live/finished
    awayScore: 0,
    date: "2026-06-28", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo da Revolução",
    info: "CNP 2026 - Jornada 9", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: ["Tomás (57', 86')", "Hélio 70'"],
    awayScorers: [],
  },
  {
    id: 54,
    homeTeamId: "UDMaluvane",
    awayTeamId: "kakanavasFC",
    homeScore: 1, // Only for live/finished
    awayScore: 0,
    date: "2026-07-18", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Muzazayila Stadium",
    info: "CNP 2026 - Jornada 9", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: ["Bento 25'"],
    awayScorers: [],
  },
  // ---------------------------- CNP 2026 Round 10 ---------------------------------
  {
    id: 55,
    homeTeamId: "rebentaFogo",
    awayTeamId: "UDMaluvane",
    homeScore: 7, // Only for live/finished
    awayScore: 1,
    date: "2026-07-04", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mazino",
    info: "CNP 2026 - Jornada 10", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: 56,
    homeTeamId: "bingaFC",
    awayTeamId: "associacaoDesportivaPande",
    homeScore: 0, // Only for live/finished
    awayScore: 6,
    date: "2026-07-04", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo Central de Pande",
    info: "CNP 2026 - Jornada 10", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [
      "Bilton (16', 36')",
      "Tomás (P) 27'",
      "Hélio (68', 81')",
      "Heríilio 90'",
    ],
  },
  {
    id: 57,
    homeTeamId: "UDChimedje",
    awayTeamId: "SFCSave",
    homeScore: 2, // Only for live/finished
    awayScore: 1,
    date: "2026-07-04", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Muzazayila Stadium",
    info: "CNP 2026 - Jornada 10", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: 58,
    homeTeamId: "kakanavasFC",
    awayTeamId: "machacameFC",
    homeScore: 2, // Only for live/finished
    awayScore: 1,
    date: "2026-07-05", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mazino",
    info: "CNP 2026 - Jornada 10", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: ["Pedro 72'", "Titos 78'"],
    awayScorers: ["Isaac 6'"],
  },
  {
    id: 59,
    homeTeamId: "onzeIrmaos",
    awayTeamId: "teamBebado",
    homeScore: 1, // Only for live/finished
    awayScore: 1,
    date: "2026-07-05", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Colonga",
    info: "CNP 2026 - Jornada 10", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: ["AUTO-GOLO 60'"],
    awayScorers: ["Tomás 23'"],
  },
  {
    id: 60,
    homeTeamId: "kingOfJungle",
    awayTeamId: "realChibuca",
    homeScore: 5, // Only for live/finished
    awayScore: 0,
    date: "2026-07-05", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Luído",
    info: "CNP 2026 - Jornada 10", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: ["Raúl (4x)", "Antônio"],
    awayScorers: [],
  },
  // ---------------------------- CNP 2026 Round 11 ---------------------------------
  {
    id: 61,
    homeTeamId: "realChibuca",
    awayTeamId: "UDChimedje",
    homeScore: 3, // Only for live/finished
    awayScore: 1,
    date: "2026-07-11", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo Central de Pande",
    info: "CNP 2026 - Jornada 11", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: ["Miller (2x)", "Armando"],
    awayScorers: ["Kelton"],
  },
  {
    id: 62,
    homeTeamId: "machacameFC",
    awayTeamId: "rebentaFogo",
    homeScore: 0, // Only for live/finished
    awayScore: 3,
    date: "2026-07-11", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Save",
    info: "CNP 2026 - Jornada 11", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: ["Selton (2x)", "Milton"],
  },
  {
    id: 63,
    homeTeamId: "teamBebado",
    awayTeamId: "kakanavasFC",
    homeScore: 3, // Only for live/finished
    awayScore: 2,
    date: "2026-07-11", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mazino",
    info: "CNP 2026 - Jornada 11", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: ["Amade 43'", "Tomás (23', 60')"],
    awayScorers: ["Onelson (1', 90')"],
  },
  {
    id: 64,
    homeTeamId: "associacaoDesportivaPande",
    awayTeamId: "kingOfJungle",
    homeScore: 2, // Only for live/finished
    awayScore: 1,
    date: "2026-07-12", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo da Revolução",
    info: "CNP 2026 - Jornada 11", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: ["Hélio 38'", "Hermílio 83'"],
    awayScorers: ["Raúl 51'"],
  },
  {
    id: 65,
    homeTeamId: "SFCSave",
    awayTeamId: "onzeIrmaos",
    homeScore: 0, // Only for live/finished
    awayScore: 2,
    date: "2026-07-12", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Save",
    info: "CNP 2026 - Jornada 11", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: ["Adelto 55'", "Dário 90'+7'"],
  },
  {
    id: 66,
    homeTeamId: "UDMaluvane",
    awayTeamId: "bingaFC",
    homeScore: 3, // Only for live/finished
    awayScore: 0,
    date: "2026-07-12", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Muzazayila Stadium",
    info: "CNP 2026 - Jornada 11", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: ["José", "Simone", "Salvador"],
    awayScorers: [],
  },
  // ---------------------------- CNP 2026 Round 12 ---------------------------------
  {
    id: 67,
    homeTeamId: "realChibuca",
    awayTeamId: "onzeIrmaos",
    homeScore: 3, // Only for live/finished
    awayScore: 0,
    date: "2026-08-08", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mazino",
    info: "CNP 2026 - Jornada 12", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: ["Lindo Vasco (39', 17')", "Milton Bento 81'"],
    awayScorers: [],
  },
  {
    id: 68,
    homeTeamId: "machacameFC",
    awayTeamId: "bingaFC",
    homeScore: 6, // Only for live/finished
    awayScore: 0,
    date: "2026-08-08", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Machacame",
    info: "CNP 2026 - Jornada 12", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [
      "Gimo Remédio (2x)",
      "José Simão (2x)",
      "Calton Felipe",
      "Pedro Alexandre",
    ],
    awayScorers: [],
  },
  {
    id: 69,
    homeTeamId: "UDMaluvane",
    awayTeamId: "associacaoDesportivaPande",
    homeScore: 0, // Only for live/finished
    awayScore: 0,
    date: "2026-08-08", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Muzazayila Stadium",
    info: "CNP 2026 - Jornada 12", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: 70,
    homeTeamId: "kingOfJungle",
    awayTeamId: "UDChimedje",
    homeScore: 0, // Only for live/finished
    awayScore: 3,
    date: "2026-08-09", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Luído",
    info: "CNP 2026 - Jornada 12", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: ["Santos Xadreque", "Alves Januário", "Celso Raiva"],
  },
  {
    id: 71,
    homeTeamId: "teamBebado",
    awayTeamId: "rebentaFogo",
    homeScore: 1, // Only for live/finished
    awayScore: 1,
    date: "2026-08-09", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mazino",
    info: "CNP 2026 - Jornada 12", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: ["Tomás Antonio 68'"],
    awayScorers: ["Dionísio Cossa (P) 45'+3'"],
  },
  {
    id: 72,
    homeTeamId: "SFCSave",
    awayTeamId: "kakanavasFC",
    homeScore: 0, // Only for live/finished
    awayScore: 0,
    date: "2026-08-09", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Save",
    info: "CNP 2026 - Jornada 12", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },

  // ---------------------------- CNP 2026 Round 13 ---------------------------------
  {
    id: 73,
    homeTeamId: "bingaFC",
    awayTeamId: "teamBebado",
    homeScore: 1, // Only for live/finished
    awayScore: 6,
    date: "2026-08-15", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mazino",
    info: "CNP 2026 - Jornada 13", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: ["Ângelo Arlindo 51'"],
    awayScorers: [
      "Alexandre André (65', 81')",
      "Tomás Antônio (70', 74', 89')",
      "Amade Jeremias (83')",
    ],
  },
  {
    id: 74,
    homeTeamId: "onzeIrmaos",
    awayTeamId: "UDChimedje",
    homeScore: 6, // Only for live/finished
    awayScore: 1,
    date: "2026-08-15", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Colonga",
    info: "CNP 2026 - Jornada 13", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [
      "Joaquím Fabião (12', (P) 90'+2')",
      "Hilordêncio (21',35',42')",
      "Dário Mapungue 73'",
    ],
    awayScorers: ["Leo Justino 57'"],
  },
  {
    id: 75,
    homeTeamId: "UDMaluvane",
    awayTeamId: "kingOfJungle",
    homeScore: 0, // Only for live/finished
    awayScore: 1,
    date: "2026-08-15", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Muzazayila Stadium",
    info: "CNP 2026 - Jornada 13", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: ["Anselmo Pedro"],
  },
  {
    id: 76,
    homeTeamId: "rebentaFogo",
    awayTeamId: "SFCSave",
    homeScore: 3, // Only for live/finished
    awayScore: 2,
    date: "2026-08-16", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo Central de Pande",
    info: "CNP 2026 - Jornada 13", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: ["Selton da Delfina (2x)", "Pastamo David"],
    awayScorers: ["Muanima Francisco (2x)"],
  },
  {
    id: 77,
    homeTeamId: "associacaoDesportivaPande",
    awayTeamId: "machacameFC",
    homeScore: 0, // Only for live/finished
    awayScore: 1,
    date: "2026-08-16", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo da Revolução",
    info: "CNP 2026 - Jornada 13", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: ["José Simão"],
  },
  {
    id: 78,
    homeTeamId: "kakanavasFC",
    awayTeamId: "realChibuca",
    homeScore: 1, // Only for live/finished
    awayScore: 2,
    date: "2026-08-16", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mazino",
    info: "CNP 2026 - Jornada 13", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: ["Jeremias 78'"],
    awayScorers: ["Obadias (9',20')"],
  },

  // ---------------------------- CNP 2026 Round 14 ---------------------------------
   {
    id: 79,
    homeTeamId: "teamBebado",
    awayTeamId: "associacaoDesportivaPande",
    homeScore: 1, // Only for live/finished
    awayScore: 0,
    date: "2026-08-22", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo Central de Pande",
    info: "CNP 2026 - Jornada 14", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
   /* homeScorers: ["Jeremias 78'"],
    awayScorers: ["Obadias (9',20')"], */
  },
   {
    id: 80,
    homeTeamId: "UDChimedje",
    awayTeamId: "kakanavasFC",
    homeScore: 1, // Only for live/finished
    awayScore: 3,
    date: "2026-08-22", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Estádio da Luz",
    info: "CNP 2026 - Jornada 14", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
   /* homeScorers: ["Jeremias 78'"],
    awayScorers: ["Obadias (9',20')"], */
  },
   {
    id: 81,
    homeTeamId: "realChibuca",
    awayTeamId: "rebentaFogo",
    homeScore: 1, // Only for live/finished
    awayScore: 0,
    date: "2026-08-22", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mazino",
    info: "CNP 2026 - Jornada 14", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
   /* homeScorers: ["Jeremias 78'"],
    awayScorers: ["Obadias (9',20')"], */
  },
  {
    id: 82,
    homeTeamId: "SFCSave",
    awayTeamId: "bingaFC",
    homeScore: 4, // Only for live/finished
    awayScore: 3,
    date: "2026-08-23", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Save",
    info: "CNP 2026 - Jornada 14", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
   /* homeScorers: ["Jeremias 78'"],
    awayScorers: ["Obadias (9',20')"], */
  },
    {
    id: 83,
    homeTeamId: "kingOfJungle",
    awayTeamId: "onzeIrmaos",
    homeScore: 1, // Only for live/finished
    awayScore: 0,
    date: "2026-08-23", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Luido",
    info: "CNP 2026 - Jornada 14", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
   /* homeScorers: ["Jeremias 78'"],
    awayScorers: ["Obadias (9',20')"], */
  },
    {
    id: 83,
    homeTeamId: "machacameFC",
    awayTeamId: "UDMaluvane",
    homeScore: 1, // Only for live/finished
    awayScore: 1,
    date: "2026-08-23", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Machacame",
    info: "CNP 2026 - Jornada 14", // Optional extra info
    competitionId: "pande",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
   /* homeScorers: ["Jeremias 78'"],
    awayScorers: ["Obadias (9',20')"], */
  },
   // ---------------------------- CNP 2026 Round 15 ---------------------------------
   
    // ---------------------------- CNP 2026 Round 16 ---------------------------------
     // ---------------------------- CNP 2026 Round 17 ---------------------------------
      // ---------------------------- CNP 2026 Round 18 ---------------------------------
       // ---------------------------- CNP 2026 Round 19 ---------------------------------
        // ---------------------------- CNP 2026 Round 20 ---------------------------------
         // ---------------------------- CNP 2026 Round 21 ---------------------------------
         // ---------------------------- CNP 2026 Round 22 ---------------------------------

  // UDChimedje, kakanavasFC, rebentaFogo, bingaFC, realChibuca, onzeIrmaos, teamBebado, associacaoDesportivaPande, SFCSave, kingOfJungle, UDMaluvane, machacameFC

  // da Revolução Luído Mazino Colonga Save Machacame Muzazayila Stadium Central de Pande Estádio da Luz

  // ================================================================
  // ================ Jogos do "Campeonato de Nova Mambone" ================
  // ================================================================

  // ---------------------------- CFNM 2026 Round 1 ---------------------------------
  // {
  //   id: -1,
  //   homeTeamId: "kakanavasFC",
  //   awayTeamId: "SFCSave",
  //   homeScore: 2, // Only for live/finished
  //   awayScore: 1,
  //   date: "2026-05-02", // ISO Format
  //   time: "14:30",
  //   status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
  //   venue: "Campo de Mazino",
  //   info: "CFNM 2026 - Jornada 1", // Optional extra info
  //   competitionId: "pande",
  //   // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
  //   homeScorers: ["Estêvão Alberto", "Edmilson Tomás"],
  //   awayScorers: ["Alfiado Manave"],
  // },
  // {
  //   id: -2,
  //   homeTeamId: "UDChimedje",
  //   awayTeamId: "kingOfJungle",
  //   homeScore: 2, // Only for live/finished
  //   awayScore: 2,
  //   date: "2026-05-03", // ISO Format
  //   time: "14:30",
  //   status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
  //   venue: "Estádio da Luz",
  //   info: "CFNM 2026 - Jornada 1", // Optional extra info
  //   competitionId: "pande",
  //   // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
  //   homeScorers: ["Delso Artur", "Kelton Paulito"],
  //   awayScorers: ["António Isac", "AUTO-GOLO"],
  // },
  // // 842785594 Lourenco
  // {
  //   id: -3,
  //   homeTeamId: "onzeIrmaos",
  //   awayTeamId: "realChibuca",
  //   homeScore: 0, // Only for live/finished
  //   awayScore: 0,
  //   date: "2026-05-03", // ISO Format
  //   time: "14:30",
  //   status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
  //   venue: "Campo de Colonga",
  //   info: "CFNM 2026 - Jornada 1", // Optional extra info
  //   competitionId: "pande",
  //   // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
  //   homeScorers: [],
  //   awayScorers: [],
  // },
  // {
  //   id: -4,
  //   homeTeamId: "rebentaFogo",
  //   awayTeamId: "teamBebado",
  //   homeScore: 1, // Only for live/finished
  //   awayScore: 2,
  //   date: "2026-05-03", // ISO Format
  //   time: "14:30",
  //   status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
  //   venue: "Campo de Mazino",
  //   info: "CFNM 2026 - Jornada 1", // Optional extra info
  //   competitionId: "pande",
  //   // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
  //   homeScorers: ["Quelito Amós"],
  //   awayScorers: ["Tomás Antônio", "Alexandre André"],
  // },

  // {
  //   id: -5,
  //   homeTeamId: "associacaoDesportivaPande",
  //   awayTeamId: "UDMaluvane",
  //   homeScore: 2, // Only for live/finished
  //   awayScore: 1,
  //   date: "2026-05-03", // ISO Format
  //   time: "14:30",
  //   status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
  //   venue: "Campo da Revolução",
  //   info: "CFNM 2026 - Jornada 1", // Optional extra info
  //   competitionId: "pande",
  //   // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
  //   homeScorers: ["Osvaldo Amosse", "Hélio Jaime"],
  //   awayScorers: ["Salvador Felipe"],
  // },
  // {
  //   id: -6,
  //   homeTeamId: "bingaFC",
  //   awayTeamId: "machacameFC",
  //   homeScore: 1, // Only for live/finished
  //   awayScore: 3,
  //   date: "2026-05-03", // ISO Format
  //   time: "14:30",
  //   status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
  //   venue: "Campo Central de Pande",
  //   info: "CFNM 2026 - Jornada 1", // Optional extra info
  //   competitionId: "pande",
  //   // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
  //   homeScorers: ["Gesselino da Gilda"],
  //   awayScorers: ["Inácio Luís (2x)", "Zito Salame"],
  // },

  // // ---------------------------- CFNM 2026 Round 2 ---------------------------------

  // {
  //   id: -7,
  //   homeTeamId: "UDChimedje",
  //   awayTeamId: "onzeIrmaos",
  //   homeScore: 0, // Only for live/finished
  //   awayScore: 2,
  //   date: "2026-05-09", // ISO Format
  //   time: "14:30",
  //   status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
  //   venue: "Estádio da Luz",
  //   info: "CFNM 2026 - Jornada 2", // Optional extra info
  //   competitionId: "pande",
  //   // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
  //   homeScorers: [],
  //   awayScorers: ["Ilordêncio Massambo", "Joaquim Fabião (P)"],
  // },
  // {
  //   id: -8,
  //   homeTeamId: "teamBebado",
  //   awayTeamId: "bingaFC",
  //   homeScore: 6, // Only for live/finished
  //   awayScore: 0,
  //   date: "2026-05-09", // ISO Format
  //   time: "14:30",
  //   status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
  //   venue: "Campo de Mazino",
  //   info: "CFNM 2026 - Jornada 2", // Optional extra info
  //   competitionId: "pande",
  //   // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
  //   homeScorers: [
  //     "Picardo Justino",
  //     "Tomás Antônio (3x)",
  //     "Alexandre André",
  //     "-",
  //   ],
  //   awayScorers: [],
  // },
  // {
  //   id: -9,
  //   homeTeamId: "machacameFC",
  //   awayTeamId: "associacaoDesportivaPande",
  //   homeScore: 2, // Only for live/finished
  //   awayScore: 2,
  //   date: "2026-05-10", // ISO Format
  //   time: "14:30",
  //   status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
  //   venue: "Campo de Machacame",
  //   info: "CFNM 2026 - Jornada 2", // Optional extra info
  //   competitionId: "pande",
  //   // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
  //   homeScorers: ["Inácio Luís (2x)"],
  //   awayScorers: [],
  // },
  // {
  //   id: -10,
  //   homeTeamId: "kingOfJungle",
  //   awayTeamId: "UDMaluvane",
  //   homeScore: 1, // Only for live/finished
  //   awayScore: 0,
  //   date: "2026-05-10", // ISO Format
  //   time: "14:30",
  //   status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
  //   venue: "Campo de Luido",
  //   info: "CFNM 2026 - Jornada 2", // Optional extra info
  //   competitionId: "pande",
  //   // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
  //   homeScorers: [],
  //   awayScorers: [],
  // },
  // {
  //   id: -11,
  //   homeTeamId: "realChibuca",
  //   awayTeamId: "kakanavasFC",
  //   homeScore: 2, // Only for live/finished
  //   awayScore: 2,
  //   date: "2026-05-10", // ISO Format
  //   time: "14:30",
  //   status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
  //   venue: "Campo de Mazino",
  //   info: "CFNM 2026 - Jornada 2", // Optional extra info
  //   competitionId: "pande",
  //   // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
  //   homeScorers: ["Lindo Vasco (P)", "Armando Constantino"],
  //   awayScorers: [],
  // },
  // {
  //   id: -12,
  //   homeTeamId: "SFCSave",
  //   awayTeamId: "rebentaFogo",
  //   homeScore: 1, // Only for live/finished
  //   awayScore: 2,
  //   date: "2026-05-10", // ISO Format
  //   time: "14:30",
  //   status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
  //   venue: "Campo de Save",
  //   info: "CFNM 2026 - Jornada 2", // Optional extra info
  //   competitionId: "pande",
  //   // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
  //   homeScorers: [],
  //   awayScorers: [],
  // },

  // ---------------------------- CFNM 2026 Round 3 ---------------------------------

  {
    id: -14,
    homeTeamId: "sulSave",
    awayTeamId: "sportingMaluvane",
    homeScore: 2, // Only for live/finished
    awayScore: 2,
    date: "2026-05-16", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Jenga",
    info: "CFNM 2026 - Jornada 3", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -15,
    homeTeamId: "FCMataula",
    awayTeamId: "primeiroMaio",
    homeScore: 1, // Only for live/finished
    awayScore: 1,
    date: "2026-05-16", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mataula",
    info: "CFNM 2026 - Jornada 3", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },

  {
    id: -16,
    homeTeamId: "FCBatata",
    awayTeamId: "FCMahave",
    homeScore: 1, // Only for live/finished
    awayScore: 1,
    date: "2026-05-16", // ISO Format
    time: "14:30",
    status: "canceled", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Batata",
    info: "CFNM 2026 - Jornada 3", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -17,
    homeTeamId: "desportivoA",
    awayTeamId: "CDMaxaquene",
    homeScore: 3, // Only for live/finished
    awayScore: 2,
    date: "2026-05-16", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Matasse",
    info: "CFNM 2026 - Jornada 3", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -18,
    homeTeamId: "escolaBola",
    awayTeamId: "costaSol",
    homeScore: 2, // Only for live/finished
    awayScore: 1,
    date: "2026-05-17", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mataula",
    info: "CFNM 2026 - Jornada 3", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -19,
    homeTeamId: "benficaJenga",
    awayTeamId: "juventusMacomba",
    homeScore: 2, // Only for live/finished
    awayScore: 3,
    date: "2026-05-17", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Jenga",
    info: "CFNM 2026 - Jornada 3", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -20,
    homeTeamId: "sagradoCJesus",
    awayTeamId: "PFCMussassa",
    homeScore: 5, // Only for live/finished
    awayScore: 0,
    date: "2026-05-17", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Doane",
    info: "CFNM 2026 - Jornada 3", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
  },
  {
    id: -21,
    homeTeamId: "ligaDesportiva",
    awayTeamId: "desportivoB",
    homeScore: 3, // Only for live/finished
    awayScore: 0,
    date: "2026-05-17", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo das Palmeiras",
    info: "CFNM 2026 - Jornada 3", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  // ---------------------------- CFNM 2026 Round 4 ---------------------------------
  {
    id: -22,
    homeTeamId: "primeiroMaio",
    awayTeamId: "sulSave",
    homeScore: 1, // Only for live/finished
    awayScore: 1,
    date: "2026-05-23", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mussanga",
    info: "CFNM 2026 - Jornada 4", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -23,
    homeTeamId: "CDMaxaquene",
    awayTeamId: "FCMataula",
    homeScore: 3, // Only for live/finished
    awayScore: 2,
    date: "2026-05-23", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: " Campo das Palmeiras",
    info: "CFNM 2026 - Jornada 4", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -24,
    homeTeamId: "FCMahave",
    awayTeamId: "desportivoA",
    homeScore: 0, // Only for live/finished
    awayScore: 7,
    date: "2026-05-23", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mataula",
    info: "CFNM 2026 - Jornada 4", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -25,
    homeTeamId: "costaSol",
    awayTeamId: "FCBatata",
    homeScore: 1, // Only for live/finished
    awayScore: 7,
    date: "2026-05-23", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Chimunda",
    info: "CFNM 2026 - Jornada 4", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -26,
    homeTeamId: "sportingMaluvane",
    awayTeamId: "sagradoCJesus",
    homeScore: 1, // Only for live/finished
    awayScore: 3,
    date: "2026-05-24", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Muzazayila Stadium",
    info: "CFNM 2026 - Jornada 4", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -27,
    homeTeamId: "desportivoB",
    awayTeamId: "PFCMussassa",
    homeScore: 0, // Only for live/finished
    awayScore: 1,
    date: "2026-05-24", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Matasse",
    info: "CFNM 2026 - Jornada 4", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -28,
    homeTeamId: "juventusMacomba",
    awayTeamId: "escolaBola",
    homeScore: 3, // Only for live/finished
    awayScore: 1,
    date: "2026-05-24", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Macomba",
    info: "CFNM 2026 - Jornada 4", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -29,
    homeTeamId: "ligaDesportiva",
    awayTeamId: "benficaJenga",
    homeScore: 5, // Only for live/finished
    awayScore: 2,
    date: "2026-05-24", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo das Palmeiras",
    info: "CFNM 2026 - Jornada 4", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  // ---------------------------- CFNM 2026 Round 5 ---------------------------------
  {
    id: -30,
    homeTeamId: "FCBatata",
    awayTeamId: "juventusMacomba",
    homeScore: 0, // Only for live/finished
    awayScore: 2,
    date: "2026-05-30", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Batata",
    info: "CFNM 2026 - Jornada 5", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -31,
    homeTeamId: "benficaJenga",
    awayTeamId: "desportivoB",
    homeScore: 2, // Only for live/finished
    awayScore: 1,
    date: "2026-05-30", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Macomba",
    info: "CFNM 2026 - Jornada 5", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -32,
    homeTeamId: "sulSave",
    awayTeamId: "CDMaxaquene",
    homeScore: 2, // Only for live/finished
    awayScore: 0,
    date: "2026-05-30", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Jenga",
    info: "CFNM 2026 - Jornada 5", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -33,
    homeTeamId: "PFCMussassa",
    awayTeamId: "sportingMaluvane",
    homeScore: 2, // Only for live/finished
    awayScore: 1,
    date: "2026-05-30", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo das Palmeiras",
    info: "CFNM 2026 - Jornada 5", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -34,
    homeTeamId: "escolaBola",
    awayTeamId: "ligaDesportiva",
    homeScore: 0, // Only for live/finished
    awayScore: 3,
    date: "2026-05-30", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mataula",
    info: "CFNM 2026 - Jornada 5", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -35,
    homeTeamId: "FCMataula",
    awayTeamId: "FCMahave",
    homeScore: 0, // Only for live/finished
    awayScore: 0,
    date: "2026-05-31", // ISO Format
    time: "14:30",
    status: "canceled", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mataula",
    info: "CFNM 2026 - Jornada 5", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -36,
    homeTeamId: "sagradoCJesus",
    awayTeamId: "primeiroMaio",
    homeScore: 0, // Only for live/finished
    awayScore: 1,
    date: "2026-05-31", // ISO Format
    time: "14:30",
    status: "canceled", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Doane",
    info: "CFNM 2026 - Jornada 5", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -37,
    homeTeamId: "desportivoA",
    awayTeamId: "costaSol",
    homeScore: 6, // Only for live/finished
    awayScore: 0,
    date: "2026-05-31", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Matasse",
    info: "CFNM 2026 - Jornada 5", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  // ---------------------------- CFNM 2026 Round 6 ---------------------------------
  {
    id: -38,
    homeTeamId: "CDMaxaquene",
    awayTeamId: "sagradoCJesus",
    homeScore: 1, // Only for live/finished
    awayScore: 1,
    date: "2026-06-13", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo das Palmeiras",
    info: "CFNM 2026 - Jornada 6", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -39,
    homeTeamId: "juventusMacomba",
    awayTeamId: "desportivoA",
    homeScore: 3, // Only for live/finished
    awayScore: 4,
    date: "2026-06-13", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Macomba",
    info: "CFNM 2026 - Jornada 6", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -40,
    homeTeamId: "FCMahave",
    awayTeamId: "sulSave",
    homeScore: 1, // Only for live/finished
    awayScore: 2,
    date: "2026-06-13", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mahave",
    info: "CFNM 2026 - Jornada 6", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -41,
    homeTeamId: "costaSol",
    awayTeamId: "FCMataula",
    homeScore: 1, // Only for live/finished
    awayScore: 2,
    date: "2026-06-13", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Chimunda",
    info: "CFNM 2026 - Jornada 6", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -42,
    homeTeamId: "primeiroMaio",
    awayTeamId: "PFCMussassa",
    homeScore: 3, // Only for live/finished
    awayScore: 0,
    date: "2026-06-25", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mussanga",
    info: "CFNM 2026 - Jornada 6", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -43,
    homeTeamId: "sportingMaluvane",
    awayTeamId: "desportivoB",
    homeScore: 4, // Only for live/finished
    awayScore: 4,
    date: "2026-06-14", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Muzazayila Stadium",
    info: "CFNM 2026 - Jornada 6", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -44,
    homeTeamId: "ligaDesportiva",
    awayTeamId: "FCBatata",
    homeScore: 2, // Only for live/finished
    awayScore: 0,
    date: "2026-06-14", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo das Palmeiras",
    info: "CFNM 2026 - Jornada 6", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -45,
    homeTeamId: "benficaJenga",
    awayTeamId: "escolaBola",
    homeScore: 4, // Only for live/finished
    awayScore: 0,
    date: "2026-06-14", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Jenga",
    info: "CFNM 2026 - Jornada 6", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  // ---------------------------- CFNM 2026 Round 7 ---------------------------------
  {
    id: -46,
    homeTeamId: "FCBatata",
    awayTeamId: "benficaJenga",
    homeScore: 0, // Only for live/finished
    awayScore: 0,
    date: "2026-06-20", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Batata",
    info: "CFNM 2026 - Jornada 7", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -47,
    homeTeamId: "desportivoA",
    awayTeamId: "ligaDesportiva",
    homeScore: 2, // Only for live/finished
    awayScore: 1,
    date: "2026-06-25", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Matasse",
    info: "CFNM 2026 - Jornada 7", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -48,
    homeTeamId: "FCMataula",
    awayTeamId: "juventusMacomba",
    homeScore: 1, // Only for live/finished
    awayScore: 3,
    date: "2026-06-20", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mataula",
    info: "CFNM 2026 - Jornada 7", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -49,
    homeTeamId: "PFCMussassa",
    awayTeamId: "CDMaxaquene",
    homeScore: 2, // Only for live/finished
    awayScore: 1,
    date: "2026-06-20", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Macomba",
    info: "CFNM 2026 - Jornada 7", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -50,
    homeTeamId: "sulSave",
    awayTeamId: "costaSol",
    homeScore: 6, // Only for live/finished
    awayScore: 1,
    date: "2026-06-21", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Jenga",
    info: "CFNM 2026 - Jornada 7", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -51,
    homeTeamId: "sagradoCJesus",
    awayTeamId: "FCMahave",
    homeScore: 8, // Only for live/finished
    awayScore: 0,
    date: "2026-06-21", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Doane",
    info: "CFNM 2026 - Jornada 7", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -52,
    homeTeamId: "escolaBola",
    awayTeamId: "desportivoB",
    homeScore: 0, // Only for live/finished
    awayScore: 4,
    date: "2026-06-21", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mataula",
    info: "CFNM 2026 - Jornada 7", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -53,
    homeTeamId: "sportingMaluvane",
    awayTeamId: "primeiroMaio",
    homeScore: 2, // Only for live/finished
    awayScore: 0,
    date: "2026-06-21", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Muzazayila Stadium",
    info: "CFNM 2026 - Jornada 7", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  // ---------------------------- CFNM 2026 Round 8 ---------------------------------
  {
    id: -54,
    homeTeamId: "CDMaxaquene",
    awayTeamId: "sportingMaluvane",
    homeScore: 2, // Only for live/finished
    awayScore: 0,
    date: "2026-06-27", // ISO Format
    time: "14:30",
    status: "postponed", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo das Palmeiras",
    info: "CFNM 2026 - Jornada 8", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -55,
    homeTeamId: "costaSol",
    awayTeamId: "sagradoCJesus",
    homeScore: 1, // Only for live/finished
    awayScore: 5,
    date: "2026-06-27", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Chimunda",
    info: "CFNM 2026 - Jornada 8", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -56,
    homeTeamId: "escolaBola",
    awayTeamId: "FCBatata",
    homeScore: 0, // Only for live/finished
    awayScore: 3,
    date: "2026-06-27", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mataula",
    info: "CFNM 2026 - Jornada 8", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -57,
    homeTeamId: "juventusMacomba",
    awayTeamId: "sulSave",
    homeScore: 1, // Only for live/finished
    awayScore: 1,
    date: "2026-06-27", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Macomba",
    info: "CFNM 2026 - Jornada 8", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -58,
    homeTeamId: "primeiroMaio",
    awayTeamId: "desportivoB",
    homeScore: 4, // Only for live/finished
    awayScore: 2,
    date: "2026-06-28", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mussanga",
    info: "CFNM 2026 - Jornada 8", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -59,
    homeTeamId: "ligaDesportiva",
    awayTeamId: "FCMataula",
    homeScore: 1, // Only for live/finished
    awayScore: 0,
    date: "2026-06-28", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Macomba",
    info: "CFNM 2026 - Jornada 8", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -60,
    homeTeamId: "benficaJenga",
    awayTeamId: "desportivoA",
    homeScore: 0, // Only for live/finished
    awayScore: 6,
    date: "2026-06-28", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Jenga",
    info: "CFNM 2026 - Jornada 8", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -61,
    homeTeamId: "FCMahave",
    awayTeamId: "PFCMussassa",
    homeScore: 1, // Only for live/finished
    awayScore: 3,
    date: "2026-06-28", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mahave",
    info: "CFNM 2026 - Jornada 8", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  // ---------------------------- CFNM 2026 Round 9 ---------------------------------
  {
    id: -62,
    homeTeamId: "desportivoA",
    awayTeamId: "escolaBola",
    homeScore: 4, // Only for live/finished
    awayScore: 0,
    date: "2026-07-04", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Matasse",
    info: "CFNM 2026 - Jornada 9", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -63,
    homeTeamId: "FCMataula",
    awayTeamId: "benficaJenga",
    homeScore: 0, // Only for live/finished
    awayScore: 0,
    date: "2026-07-04", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mataula",
    info: "CFNM 2026 - Jornada 9", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -64,
    homeTeamId: "sulSave",
    awayTeamId: "ligaDesportiva",
    homeScore: 1, // Only for live/finished
    awayScore: 1,
    date: "2026-07-04", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Jenga",
    info: "CFNM 2026 - Jornada 9", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -65,
    homeTeamId: "PFCMussassa",
    awayTeamId: "costaSol",
    homeScore: 2, // Only for live/finished
    awayScore: 0,
    date: "2026-07-04", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo das Palmeiras",
    info: "CFNM 2026 - Jornada 9", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -66,
    homeTeamId: "sagradoCJesus",
    awayTeamId: "juventusMacomba",
    homeScore: 1, // Only for live/finished
    awayScore: 0,
    date: "2026-07-05", // ISO Format
    time: "14:30",
    status: "canceled", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Doane",
    info: "CFNM 2026 - Jornada 9", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -67,
    homeTeamId: "desportivoB",
    awayTeamId: "FCBatata",
    homeScore: 1, // Only for live/finished
    awayScore: 2,
    date: "2026-07-05", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Matasse",
    info: "CFNM 2026 - Jornada 9", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -68,
    homeTeamId: "sportingMaluvane",
    awayTeamId: "FCMahave",
    homeScore: 3, // Only for live/finished
    awayScore: 1,
    date: "2026-07-05", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Muzazayila Stadium",
    info: "CFNM 2026 - Jornada 9", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -69,
    homeTeamId: "primeiroMaio",
    awayTeamId: "CDMaxaquene",
    homeScore: 1, // Only for live/finished
    awayScore: 0,
    date: "2026-07-05", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mussanga",
    info: "CFNM 2026 - Jornada 9", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  // ---------------------------- CFNM 2026 Round 10 ---------------------------------
  {
    id: -70,
    homeTeamId: "FCMahave",
    awayTeamId: "primeiroMaio",
    homeScore: 0, // Only for live/finished
    awayScore: 1,
    date: "2026-07-11", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mahave",
    info: "CFNM 2026 - Jornada 10", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -71,
    homeTeamId: "costaSol",
    awayTeamId: "sportingMaluvane",
    homeScore: 0, // Only for live/finished
    awayScore: 1,
    date: "2026-07-11", // ISO Format
    time: "14:30",
    status: "canceled", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Chimunda",
    info: "CFNM 2026 - Jornada 10", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -72,
    homeTeamId: "juventusMacomba",
    awayTeamId: "PFCMussassa",
    homeScore: 2, // Only for live/finished
    awayScore: 3,
    date: "2026-07-11", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Macomba",
    info: "CFNM 2026 - Jornada 10", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -73,
    homeTeamId: "ligaDesportiva",
    awayTeamId: "sagradoCJesus",
    homeScore: 1, // Only for live/finished
    awayScore: 1,
    date: "2026-07-11", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo das Palmeiras",
    info: "CFNM 2026 - Jornada 10", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -74,
    homeTeamId: "benficaJenga",
    awayTeamId: "sulSave",
    homeScore: 1, // Only for live/finished
    awayScore: 6,
    date: "2026-07-12", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Jenga",
    info: "CFNM 2026 - Jornada 10", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -75,
    homeTeamId: "escolaBola",
    awayTeamId: "FCMataula",
    homeScore: 1, // Only for live/finished
    awayScore: 2,
    date: "2026-07-12", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mataula",
    info: "CFNM 2026 - Jornada 10", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -76,
    homeTeamId: "FCBatata",
    awayTeamId: "desportivoA",
    homeScore: 0, // Only for live/finished
    awayScore: 4,
    date: "2026-07-12", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Batata",
    info: "CFNM 2026 - Jornada 10", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -77,
    homeTeamId: "desportivoB",
    awayTeamId: "CDMaxaquene",
    homeScore: 2, // Only for live/finished
    awayScore: 1,
    date: "2026-07-12", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Matasse",
    info: "CFNM 2026 - Jornada 10", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  // ---------------------------- CFNM 2026 Round 11 ---------------------------------
  {
    id: -78,
    homeTeamId: "FCMataula",
    awayTeamId: "FCBatata",
    homeScore: 2, // Only for live/finished
    awayScore: 1,
    date: "2026-07-18", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mataula",
    info: "CFNM 2026 - Jornada 11", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -79,
    homeTeamId: "sulSave",
    awayTeamId: "escolaBola",
    homeScore: 0, // Only for live/finished
    awayScore: 0,
    date: "2026-07-18", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Jenga",
    info: "CFNM 2026 - Jornada 11", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -80,
    homeTeamId: "CDMaxaquene",
    awayTeamId: "FCMahave",
    homeScore: 2, // Only for live/finished
    awayScore: 0,
    date: "2026-07-18", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo das Palmeiras",
    info: "CFNM 2026 - Jornada 11", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -81,
    homeTeamId: "PFCMussassa",
    awayTeamId: "ligaDesportiva",
    homeScore: 2, // Only for live/finished
    awayScore: 2,
    date: "2026-07-19", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo das Palmeiras",
    info: "CFNM 2026 - Jornada 11", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -82,
    homeTeamId: "sportingMaluvane",
    awayTeamId: "juventusMacomba",
    homeScore: 0, // Only for live/finished
    awayScore: 0,
    date: "2026-07-19", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Muzazayila Stadium",
    info: "CFNM 2026 - Jornada 11", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -83,
    homeTeamId: "primeiroMaio",
    awayTeamId: "costaSol",
    homeScore: 4, // Only for live/finished
    awayScore: 2,
    date: "2026-07-19", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mussanga",
    info: "CFNM 2026 - Jornada 11", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -84,
    homeTeamId: "sagradoCJesus",
    awayTeamId: "benficaJenga",
    homeScore: 0, // Only for live/finished
    awayScore: 0,
    date: "2026-07-19", // ISO Format
    time: "14:30",
    status: "postponed", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Doane",
    info: "CFNM 2026 - Jornada 11", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -85,
    homeTeamId: "desportivoA",
    awayTeamId: "desportivoB",
    homeScore: 3, // Only for live/finished
    awayScore: 0,
    date: "2026-07-19", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Matasse",
    info: "CFNM 2026 - Jornada 11", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  // ---------------------------- CFNM 2026 Round 12 ---------------------------------
  {
    id: -86,
    homeTeamId: "FCMahave",
    awayTeamId: "desportivoB",
    homeScore: 0, // Only for live/finished
    awayScore: 2,
    date: "2026-07-25", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mahave",
    info: "CFNM 2026 - Jornada 12", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -87,
    homeTeamId: "primeiroMaio",
    awayTeamId: "juventusMacomba",
    homeScore: 3, // Only for live/finished
    awayScore: 1,
    date: "2026-07-25", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mussanga",
    info: "CFNM 2026 - Jornada 12", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -88,
    homeTeamId: "ligaDesportiva",
    awayTeamId: "sportingMaluvane",
    homeScore: 0, // Only for live/finished
    awayScore: 0,
    date: "2026-07-25", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo das Palmeiras",
    info: "CFNM 2026 - Jornada 12", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -89,
    homeTeamId: "benficaJenga",
    awayTeamId: "PFCMussassa",
    homeScore: 2, // Only for live/finished
    awayScore: 2,
    date: "2026-07-25", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Jenga",
    info: "CFNM 2026 - Jornada 12", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -90,
    homeTeamId: "escolaBola",
    awayTeamId: "sagradoCJesus",
    homeScore: 1, // Only for live/finished
    awayScore: 6,
    date: "2026-07-26", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mataula",
    info: "CFNM 2026 - Jornada 12", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -91,
    homeTeamId: "FCBatata",
    awayTeamId: "sulSave",
    homeScore: 0, // Only for live/finished
    awayScore: 0,
    date: "2026-07-26", // ISO Format
    time: "14:30",
    status: "postponed", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Batata",
    info: "CFNM 2026 - Jornada 12", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -92,
    homeTeamId: "desportivoA",
    awayTeamId: "FCMataula",
    homeScore: 2, // Only for live/finished
    awayScore: 0,
    date: "2026-07-26", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Matasse",
    info: "CFNM 2026 - Jornada 12", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -93,
    homeTeamId: "costaSol",
    awayTeamId: "CDMaxaquene",
    homeScore: 1, // Only for live/finished
    awayScore: 3,
    date: "2026-07-26", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Doane",
    info: "CFNM 2026 - Jornada 12", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  //  ---------------------------- CFNM 2026 Round 13 ---------------------------------
  {
    id: -94,
    homeTeamId: "sulSave",
    awayTeamId: "desportivoA",
    homeScore: 1, // Only for live/finished
    awayScore: 3,
    date: "2026-08-01", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Jenga",
    info: "CFNM 2026 - Jornada 13", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -95,
    homeTeamId: "PFCMussassa",
    awayTeamId: "escolaBola",
    homeScore: 0, // Only for live/finished
    awayScore: 1,
    date: "2026-08-01", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Batata",
    info: "CFNM 2026 - Jornada 13", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -96,
    homeTeamId: "CDMaxaquene",
    awayTeamId: "juventusMacomba",
    homeScore: 0, // Only for live/finished
    awayScore: 1,
    date: "2026-08-01", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo das Palmeiras",
    info: "CFNM 2026 - Jornada 13", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -97,
    homeTeamId: "primeiroMaio",
    awayTeamId: "ligaDesportiva",
    homeScore: 1, // Only for live/finished
    awayScore: 1,
    date: "2026-08-01", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mussanga",
    info: "CFNM 2026 - Jornada 13", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -98,
    homeTeamId: "sagradoCJesus",
    awayTeamId: "FCBatata",
    homeScore: 1, // Only for live/finished
    awayScore: 1,
    date: "2026-08-02", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Doane",
    info: "CFNM 2026 - Jornada 13", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -99,
    homeTeamId: "sportingMaluvane",
    awayTeamId: "benficaJenga",
    homeScore: 7, // Only for live/finished
    awayScore: 1,
    date: "2026-08-02", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Muzazayila Stadium",
    info: "CFNM 2026 - Jornada 13", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -100,
    homeTeamId: "desportivoB",
    awayTeamId: "FCMataula",
    homeScore: 1, // Only for live/finished
    awayScore: 1,
    date: "2026-08-02", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Matasse",
    info: "CFNM 2026 - Jornada 13", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -101,
    homeTeamId: "FCMahave",
    awayTeamId: "costaSol",
    homeScore: 1, // Only for live/finished
    awayScore: 2,
    date: "2026-08-02", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mahave",
    info: "CFNM 2026 - Jornada 13", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  //  ---------------------------- CFNM 2026 Round 14 ---------------------------------
  {
    id: -102,
    homeTeamId: "costaSol",
    awayTeamId: "desportivoB",
    homeScore: 0, // Only for live/finished
    awayScore: 4,
    date: "2026-08-08", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Chimunda",
    info: "CFNM 2026 - Jornada 14", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -103,
    homeTeamId: "ligaDesportiva",
    awayTeamId: "CDMaxaquene",
    homeScore: 0, // Only for live/finished
    awayScore: 1,
    date: "2026-08-08", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo das Palmeiras",
    info: "CFNM 2026 - Jornada 14", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -104,
    homeTeamId: "benficaJenga",
    awayTeamId: "primeiroMaio",
    homeScore: 0, // Only for live/finished
    awayScore: 5,
    date: "2026-08-08", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Jenga",
    info: "CFNM 2026 - Jornada 14", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -105,
    homeTeamId: "escolaBola",
    awayTeamId: "sportingMaluvane",
    homeScore: 1, // Only for live/finished
    awayScore: 5,
    date: "2026-08-08", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mataula",
    info: "CFNM 2026 - Jornada 14", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -106,
    homeTeamId: "FCBatata",
    awayTeamId: "PFCMussassa",
    homeScore: 1, // Only for live/finished
    awayScore: 1,
    date: "2026-08-09", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Batata",
    info: "CFNM 2026 - Jornada 14", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -107,
    homeTeamId: "desportivoA",
    awayTeamId: "sagradoCJesus",
    homeScore: 0, // Only for live/finished
    awayScore: 0,
    date: "2026-08-09", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Matasse",
    info: "CFNM 2026 - Jornada 14", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -108,
    homeTeamId: "FCMataula",
    awayTeamId: "sulSave",
    homeScore: 0, // Only for live/finished
    awayScore: 0,
    date: "2026-08-09", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mataula",
    info: "CFNM 2026 - Jornada 14", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -109,
    homeTeamId: "juventusMacomba",
    awayTeamId: "FCMahave",
    homeScore: 2, // Only for live/finished
    awayScore: 1,
    date: "2026-08-09", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Jenga",
    info: "CFNM 2026 - Jornada 14", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },

  // ---------------------------- CFNM 2026 Round 15 ---------------------------------
  {
    id: -110,
    homeTeamId: "PFCMussassa",
    awayTeamId: "sulSave",
    homeScore: 1, // Only for live/finished
    awayScore: 1,
    date: "2026-08-15", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Batata",
    info: "CFNM 2026 - Jornada 15", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -111,
    homeTeamId: "primeiroMaio",
    awayTeamId: "desportivoA",
    homeScore: 0, // Only for live/finished
    awayScore: 1,
    date: "2026-08-15", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mussanga",
    info: "CFNM 2026 - Jornada 15", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -112,
    homeTeamId: "CDMaxaquene",
    awayTeamId: "FCBatata",
    homeScore: 0, // Only for live/finished
    awayScore: 2,
    date: "2026-08-15", // ISO Format
    time: "14:30",
    status: "canceled", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo das Palmeiras",
    info: "CFNM 2026 - Jornada 15", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -113,
    homeTeamId: "FCMahave",
    awayTeamId: "escolaBola",
    homeScore: 0, // Only for live/finished
    awayScore: 1,
    date: "2026-08-15", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mahave",
    info: "CFNM 2026 - Jornada 15", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -114,
    homeTeamId: "sportingMaluvane",
    awayTeamId: "FCMataula",
    homeScore: 2, // Only for live/finished
    awayScore: 0,
    date: "2026-08-16", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Muzazayila Stadium",
    info: "CFNM 2026 - Jornada 15", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -115,
    homeTeamId: "costaSol",
    awayTeamId: "benficaJenga",
    homeScore: 1, // Only for live/finished
    awayScore: 4,
    date: "2026-08-16", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Chimunda",
    info: "CFNM 2026 - Jornada 15", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -116,
    homeTeamId: "juventusMacomba",
    awayTeamId: "ligaDesportiva",
    homeScore: 1, // Only for live/finished
    awayScore: 1,
    date: "2026-08-16", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Batata",
    info: "CFNM 2026 - Jornada 15", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -117,
    homeTeamId: "sagradoCJesus",
    awayTeamId: "desportivoB",
    homeScore: 5, // Only for live/finished
    awayScore: 0,
    date: "2026-08-16", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Doane",
    info: "CFNM 2026 - Jornada 15", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },

  // ---------------------------- CFNM 2026 Round 16 ---------------------------------
   {
    id: -118,
    homeTeamId: "CDMaxaquene",
    awayTeamId: "escolaBola",
    homeScore: 3, // Only for live/finished
    awayScore: 1,
    date: "2026-09-05", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo das Palmeiras",
    info: "CFNM 2026 - Jornada 16", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
   {
    id: -119,
    homeTeamId: "primeiroMaio",
    awayTeamId: "FCBatata",
    homeScore: 0, // Only for live/finished
    awayScore: 3,
    date: "2026-09-05", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mussanga",
    info: "CFNM 2026 - Jornada 16", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
     {
    id: -120,
    homeTeamId: "desportivoB",
    awayTeamId: "juventusMacomba",
    homeScore: 2, // Only for live/finished
    awayScore: 4,
    date: "2026-09-05", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Matasse",
    info: "CFNM 2026 - Jornada 16", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },{
    id: -121,
    homeTeamId: "costaSol",
    awayTeamId: "ligaDesportiva",
    homeScore: 1, // Only for live/finished
    awayScore: 4,
    date: "2026-09-05", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Chimunda",
    info: "CFNM 2026 - Jornada 16", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -122,
    homeTeamId: "sagradoCJesus",
    awayTeamId: "sulSave",
    homeScore: 2, // Only for live/finished
    awayScore: 1,
    date: "2026-09-06", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Doane",
    info: "CFNM 2026 - Jornada 16", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
   {
    id: -123,
    homeTeamId: "sportingMaluvane",
    awayTeamId: "desportivoA",
    homeScore: 1, // Only for live/finished
    awayScore: 4,
    date: "2026-09-06", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Muzazayila Stadiu ",
    info: "CFNM 2026 - Jornada 16", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
   {
    id: -124,
    homeTeamId: "FCMahave",
    awayTeamId: "benficaJenga",
    homeScore: 2, // Only for live/finished
    awayScore: 1,
    date: "2026-09-06", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mahave",
    info: "CFNM 2026 - Jornada 16", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
   {
    id: -125,
    homeTeamId: "PFCMussassa",
    awayTeamId: "FCMataula",
    homeScore: 2, // Only for live/finished
    awayScore: 0,
    date: "2026-09-06", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo das Palmeiras",
    info: "CFNM 2026 - Jornada 16", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },

    // ---------------------------- CFNM 2026 Round 17 ---------------------------------
     {
    id: -126,
    homeTeamId: "desportivoA",
    awayTeamId: "PFCMussassa",
    homeScore: 3, // Only for live/finished
    awayScore: 1,
    date: "2026-09-12", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Matasse",
    info: "CFNM 2026 - Jornada 17", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
   {
    id: -127,
    homeTeamId: "FCMataula",
    awayTeamId: "sagradoCJesus",
    homeScore: 0, // Only for live/finished
    awayScore: 3,
    date: "2026-09-12", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mataula",
    info: "CFNM 2026 - Jornada 17", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
   {
    id: -128,
    homeTeamId: "juventusMacomba",
    awayTeamId: "costaSol",
    homeScore: 5, // Only for live/finished
    awayScore: 0,
    date: "2026-09-12", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Macomba",
    info: "CFNM 2026 - Jornada 17", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -129,
    homeTeamId: "sulSave",
    awayTeamId: "desportivoB",
    homeScore: 3, // Only for live/finished
    awayScore: 1,
    date: "2026-09-12", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Jenga",
    info: "CFNM 2026 - Jornada 17", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -130,
    homeTeamId: "ligaDesportiva",
    awayTeamId: "FCMahave",
    homeScore: 4, // Only for live/finished
    awayScore: 0,
    date: "2026-09-13", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo das Palmeiras",
    info: "CFNM 2026 - Jornada 17", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -131,
    homeTeamId: "benficaJenga",
    awayTeamId: "CDMaxaquene",
    homeScore: 1, // Only for live/finished
    awayScore: 4,
    date: "2026-09-13", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Jenga",
    info: "CFNM 2026 - Jornada 17", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -132,
    homeTeamId: "escolaBola",
    awayTeamId: "primeiroMaio",
    homeScore: 1, // Only for live/finished
    awayScore: 3,
    date: "2026-09-13", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mataula",
    info: "CFNM 2026 - Jornada 17", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
    {
    id: -133,
    homeTeamId: "FCBatata",
    awayTeamId: "sportingMaluvane",
    homeScore: 2, // Only for live/finished
    awayScore: 0,
    date: "2026-09-13", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Batata",
    info: "CFNM 2026 - Jornada 17", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
   // ---------------------------- CFNM 2026 Round 18 ---------------------------------
    {
    id: -134,
    homeTeamId: "costaSol",
    awayTeamId: "escolaBola",
    homeScore: 1, // Only for live/finished
    awayScore: 3,
    date: "2026-09-19", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Chimunda",
    info: "CFNM 2026 - Jornada 18", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
    {
    id: -135,
    homeTeamId: "juventusMacomba",
    awayTeamId: "benficaJenga",
    homeScore: 2, // Only for live/finished
    awayScore: 1,
    date: "2026-09-19", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Macomba",
    info: "CFNM 2026 - Jornada 18", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
   {
    id: -136,
    homeTeamId: "desportivoB",
    awayTeamId: "ligaDesportiva",
    homeScore: 1, // Only for live/finished
    awayScore: 2,
    date: "2026-09-19", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Matasse",
    info: "CFNM 2026 - Jornada 18", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -137,
    homeTeamId: "PFCMussassa",
    awayTeamId: "sagradoCJesus",
    homeScore: 2, // Only for live/finished
    awayScore: 2,
    date: "2026-09-19", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo das Palmeiras",
    info: "CFNM 2026 - Jornada 18", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
    {
    id: -138,
    homeTeamId: "sportingMaluvane",
    awayTeamId: "sulSave",
    homeScore: 1, // Only for live/finished
    awayScore: 0,
    date: "2026-09-20", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Muzazayila Stadium",
    info: "CFNM 2026 - Jornada 18", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
   {
    id: -139,
    homeTeamId: "primeiroMaio",
    awayTeamId: "FCMataula",
    homeScore: 1, // Only for live/finished
    awayScore: 1,
    date: "2026-09-20", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mussanga",
    info: "CFNM 2026 - Jornada 18", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
    {
    id: -140,
    homeTeamId: "CDMaxaquene",
    awayTeamId: "desportivoA",
    homeScore: 1, // Only for live/finished
    awayScore: 0,
    date: "2026-09-20", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo das Palmeiras",
    info: "CFNM 2026 - Jornada 18", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
   {
    id: -141,
    homeTeamId: "FCMahave",
    awayTeamId: "FCBatata",
    homeScore: 1, // Only for live/finished
    awayScore: 1,
    date: "2026-09-20", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mahave",
    info: "CFNM 2026 - Jornada 18", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },

  // ---------------------------- CFNM 2026 Round 19 ---------------------------------
         {
    id: -142,
    homeTeamId: "PFCMussassa",
    awayTeamId: "desportivoB",
    homeScore: 2, // Only for live/finished
    awayScore: 1,
    date: "2026-09-26", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo das Palmeiras",
    info: "CFNM 2026 - Jornada 19", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
   {
    id: -143,
    homeTeamId: "escolaBola",
    awayTeamId: "juventusMacomba",
    homeScore: 0, // Only for live/finished
    awayScore: 2,
    date: "2026-09-26", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mataula",
    info: "CFNM 2026 - Jornada 19", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
   {
    id: -144,
    homeTeamId: "benficaJenga",
    awayTeamId: "ligaDesportiva",
    homeScore: 2, // Only for live/finished
    awayScore: 7,
    date: "2026-09-26", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Jenga",
    info: "CFNM 2026 - Jornada 19", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
   {
    id: -145,
    homeTeamId: "FCBatata",
    awayTeamId: "costaSol",
    homeScore: 6, // Only for live/finished
    awayScore: 0,
    date: "2026-09-26", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Batata",
    info: "CFNM 2026 - Jornada 19", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
   {
    id: -146,
    homeTeamId: "sagradoCJesus",
    awayTeamId: "sportingMaluvane",
    homeScore: 1, // Only for live/finished
    awayScore: 1,
    date: "2026-09-27", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Doane",
    info: "CFNM 2026 - Jornada 19", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
    {
    id: -147,
    homeTeamId: "sulSave",
    awayTeamId: "primeiroMaio",
    homeScore: 0, // Only for live/finished
    awayScore: 1,
    date: "2026-09-27", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Jenga",
    info: "CFNM 2026 - Jornada 19", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
   {
    id: -148,
    homeTeamId: "FCMataula",
    awayTeamId: "CDMaxaquene",
    homeScore: 2, // Only for live/finished
    awayScore: 4,
    date: "2026-09-27", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mataula",
    info: "CFNM 2026 - Jornada 19", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
   {
    id: -149,
    homeTeamId: "desportivoA",
    awayTeamId: "FCMahave",
    homeScore: 4, // Only for live/finished
    awayScore: 1,
    date: "2026-09-27", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Matasse",
    info: "CFNM 2026 - Jornada 19", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },


  // ---------------------------- CFNM 2026 Round 20 ---------------------------------

   {
    id: -150,
    homeTeamId: "FCMahave",
    awayTeamId: "FCMataula",
    homeScore: 0, // Only for live/finished
    awayScore: 0,
    date: "2026-10-03", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mahave",
    info: "CFNM 2026 - Jornada 20", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
   {
    id: -151,
    homeTeamId: "CDMaxaquene",
    awayTeamId: "sulSave",
    homeScore: 2, // Only for live/finished
    awayScore: 2,
    date: "2026-10-03", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo das Palmeiras",
    info: "CFNM 2026 - Jornada 20", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
   {
    id: -152,
    homeTeamId: "primeiroMaio",
    awayTeamId: "sagradoCJesus",
    homeScore: 2, // Only for live/finished
    awayScore: 0,
    date: "2026-10-03", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mussanga",
    info: "CFNM 2026 - Jornada 20", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
   {
    id: -153,
    homeTeamId: "costaSol",
    awayTeamId: "desportivoA",
    homeScore: 0, // Only for live/finished
    awayScore: 11,
    date: "2026-10-03", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Mazive Stadium",
    info: "CFNM 2026 - Jornada 20", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -154,
    homeTeamId: "ligaDesportiva",
    awayTeamId: "escolaBola",
    homeScore: 4, // Only for live/finished
    awayScore: 0,
    date: "2026-10-04", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo das Palmeiras",
    info: "CFNM 2026 - Jornada 20", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
   {
    id: -155,
    homeTeamId: "juventusMacomba",
    awayTeamId: "FCBatata",
    homeScore: 0, // Only for live/finished
    awayScore: 2,
    date: "2026-10-04", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Macomba",
    info: "CFNM 2026 - Jornada 20", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
   {
    id: -156,
    homeTeamId: "desportivoB",
    awayTeamId: "benficaJenga",
    homeScore: 2, // Only for live/finished
    awayScore: 1,
    date: "2026-10-04", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Matasse",
    info: "CFNM 2026 - Jornada 20", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -157,
    homeTeamId: "sportingMaluvane",
    awayTeamId: "PFCMussassa",
    homeScore: 2, // Only for live/finished
    awayScore: 0,
    date: "2026-10-04", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Muzazayila Stadium",
    info: "CFNM 2026 - Jornada 20", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  // ---------------------------- CFNP 2026 Round 21 ---------------------------------
 {
    id: -158,
    homeTeamId: "PFCMussassa",
    awayTeamId: "primeiroMaio",
    homeScore: 1, // Only for live/finished
    awayScore: 3,
    date: "2026-10-10", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo das Palmeiras",
    info: "CFNM 2026 - Jornada 21", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
   {
    id: -159,
    homeTeamId: "desportivoB",
    awayTeamId: "sportingMaluvane",
    homeScore: 1, // Only for live/finished
    awayScore: 3,
    date: "2026-10-10", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Matasse",
    info: "CFNM 2026 - Jornada 21", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
   {
    id: -160,
    homeTeamId: "FCBatata",
    awayTeamId: "ligaDesportiva",
    homeScore: 0, // Only for live/finished
    awayScore: 3,
    date: "2026-10-10", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Batata",
    info: "CFNM 2026 - Jornada 21", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
   {
    id: -161,
    homeTeamId: "escolaBola",
    awayTeamId: "benficaJenga",
    homeScore: 1, // Only for live/finished
    awayScore: 2,
    date: "2026-10-10", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mataula",
    info: "CFNM 2026 - Jornada 21", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -162,
    homeTeamId: "sagradoCJesus",
    awayTeamId: "CDMaxaquene",
    homeScore: 2, // Only for live/finished
    awayScore: 1,
    date: "2026-10-11", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Macomba",
    info: "CFNM 2026 - Jornada 21", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
    {
    id: -163,
    homeTeamId: "desportivoA",
    awayTeamId: "juventusMacomba",
    homeScore: 1, // Only for live/finished
    awayScore: 1,
    date: "2026-10-11", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Matasse",
    info: "CFNM 2026 - Jornada 21", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
   {
    id: -164,
    homeTeamId: "sulSave",
    awayTeamId: "FCMahave",
    homeScore: 3, // Only for live/finished
    awayScore: 2,
    date: "2026-10-11", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Jenga",
    info: "CFNM 2026 - Jornada 21", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
     {
    id: -165,
    homeTeamId: "FCMataula",
    awayTeamId: "costaSol",
    homeScore: 2, // Only for live/finished
    awayScore: 1,
    date: "2026-10-11", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mataula",
    info: "CFNM 2026 - Jornada 21", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },

 // ---------------------------- CFNP 2026 Round 22 ---------------------------------

   {
    id: -166,
    homeTeamId: "costaSol",
    awayTeamId: "sulSave",
    homeScore: 0, // Only for live/finished
    awayScore: 1,
    date: "2026-10-17", // ISO Format
    time: "15:00",
    status: "canceled", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Mazive Stadium",
    info: "CFNM 2026 - Jornada 22", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -167,
    homeTeamId: "FCMahave",
    awayTeamId: "sagradoCJesus",
    homeScore: 0, // Only for live/finished
    awayScore: 8,
    date: "2026-10-17", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mahave",
    info: "CFNM 2026 - Jornada 22", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -168,
    homeTeamId: "desportivoB",
    awayTeamId: "escolaBola",
    homeScore: 3, // Only for live/finished
    awayScore: 2,
    date: "2026-10-17", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Matasse",
    info: "CFNM 2026 - Jornada 22", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
 {
    id: -169,
    homeTeamId: "primeiroMaio",
    awayTeamId: "sportingMaluvane",
    homeScore: 1, // Only for live/finished
    awayScore: 1,
    date: "2026-10-17", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mussanga",
    info: "CFNM 2026 - Jornada 22", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
   {
    id: -170,
    homeTeamId: "benficaJenga",
    awayTeamId: "FCBatata",
    homeScore: 0, // Only for live/finished
    awayScore: 0,
    date: "2026-10-18", // ISO Format
    time: "15:00",
    status: "canceled", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Jenga",
    info: "CFNM 2026 - Jornada 22", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
   {
    id: -171,
    homeTeamId: "ligaDesportiva",
    awayTeamId: "desportivoA",
    homeScore: 2, // Only for live/finished
    awayScore: 2,
    date: "2026-10-18", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo  das Palmeiras",
    info: "CFNM 2026 - Jornada 22", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
     {
    id: -172,
    homeTeamId: "juventusMacomba",
    awayTeamId: "FCMataula",
    homeScore: 1, // Only for live/finished
    awayScore: 0,
    date: "2026-10-18", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo  de Macomba",
    info: "CFNM 2026 - Jornada 22", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
    {
    id: -173,
    homeTeamId: "CDMaxaquene",
    awayTeamId: "PFCMussassa",
    homeScore: 2, // Only for live/finished
    awayScore: 2,
    date: "2026-10-18", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo  de Batata",
    info: "CFNM 2026 - Jornada 22", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
// ---------------------------- CFNP 2026 Round 23 ---------------------------------

 {
    id: -174,
    homeTeamId: "FCMataula",
    awayTeamId: "ligaDesportiva",
    homeScore: 1, // Only for live/finished
    awayScore: 1,
    date: "2026-10-24", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo  de Mataula",
    info: "CFNM 2026 - Jornada 23", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
   {
    id: -175,
    homeTeamId: "desportivoA",
    awayTeamId: "benficaJenga",
    homeScore: 4, // Only for live/finished
    awayScore: 1,
    date: "2026-10-24", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo das Palmeiras",
    info: "CFNM 2026 - Jornada 23", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
   {
    id: -176,
    homeTeamId: "FCBatata",
    awayTeamId: "escolaBola",
    homeScore: 1, // Only for live/finished
    awayScore: 0,
    date: "2026-10-24", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Batata",
    info: "CFNM 2026 - Jornada 23", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
   {
    id: -177,
    homeTeamId: "sportingMaluvane",
    awayTeamId: "CDMaxaquene",
    homeScore: 0, // Only for live/finished
    awayScore: 0,
    date: "2026-10-24", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Muzazayila Stadium",
    info: "CFNM 2026 - Jornada 23", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
    {
    id: -178,
    homeTeamId: "PFCMussassa",
    awayTeamId: "FCMahave",
    homeScore: 4, // Only for live/finished
    awayScore: 0,
    date: "2026-10-25", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo das Palmeiras",
    info: "CFNM 2026 - Jornada 23", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
   {
    id: -179,
    homeTeamId: "desportivoB",
    awayTeamId: "primeiroMaio",
    homeScore: 1, // Only for live/finished
    awayScore: 3,
    date: "2026-10-25", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Matasse",
    info: "CFNM 2026 - Jornada 23", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
   {
    id: -180,
    homeTeamId: "sagradoCJesus",
    awayTeamId: "costaSol",
    homeScore: 8, // Only for live/finished
    awayScore: 0,
    date: "2026-10-25", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mataula",
    info: "CFNM 2026 - Jornada 23", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
   {
    id: -181,
    homeTeamId: "sulSave",
    awayTeamId: "juventusMacomba",
    homeScore: 1, // Only for live/finished
    awayScore: 1,
    date: "2026-10-25", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Jenga",
    info: "CFNM 2026 - Jornada 23", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
// ---------------------------- CFNP 2026 Round 24 ---------------------------------

  {
    id: -182,
    homeTeamId: "juventusMacomba",
    awayTeamId: "sagradoCJesus",
    homeScore: 2, // Only for live/finished
    awayScore: 1,
    date: "2026-10-31", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Macomba",
    info: "CFNM 2026 - Jornada 24", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -183,
    homeTeamId: "FCBatata",
    awayTeamId: "desportivoB",
    homeScore: 1, // Only for live/finished
    awayScore: 0,
    date: "2026-10-31", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Macomba",
    info: "CFNM 2026 - Jornada 24", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -184,
    homeTeamId: "FCMahave",
    awayTeamId: "sportingMaluvane",
    homeScore: 1, // Only for live/finished
    awayScore: 3,
    date: "2026-10-31", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mahave",
    info: "CFNM 2026 - Jornada 24", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
   {
    id: -185,
    homeTeamId: "CDMaxaquene",
    awayTeamId: "primeiroMaio",
    homeScore: 1, // Only for live/finished
    awayScore: 3,
    date: "2026-10-31", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo das Palmeiras",
    info: "CFNM 2026 - Jornada 24", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
   {
    id: -186,
    homeTeamId: "escolaBola",
    awayTeamId: "desportivoA",
    homeScore: 1, // Only for live/finished
    awayScore: 3,
    date: "2026-11-01", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mataula",
    info: "CFNM 2026 - Jornada 24", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
   {
    id: -187,
    homeTeamId: "benficaJenga",
    awayTeamId: "FCMataula",
    homeScore: 0, // Only for live/finished
    awayScore: 1,
    date: "2026-11-01", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Jenga",
    info: "CFNM 2026 - Jornada 24", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
   {
    id: -188,
    homeTeamId: "ligaDesportiva",
    awayTeamId: "sulSave",
    homeScore: 3, // Only for live/finished
    awayScore: 1,
    date: "2026-11-01", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo das Palmeiras",
    info: "CFNM 2026 - Jornada 24", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
   {
    id: -188,
    homeTeamId: "costaSol",
    awayTeamId: "PFCMussassa",
    homeScore: 0, // Only for live/finished
    awayScore: 4,
    date: "2026-11-01", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Doane",
    info: "CFNM 2026 - Jornada 24", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
// ---------------------------- CFNP 2026 Round 25 ---------------------------------

 {
    id: -189,
    homeTeamId: "sulSave",
    awayTeamId: "benficaJenga",
    homeScore: 2, // Only for live/finished
    awayScore: 1,
    date: "2026-11-14", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Jenga",
    info: "CFNM 2026 - Jornada 25", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
   {
    id: -190,
    homeTeamId: "FCMataula",
    awayTeamId: "escolaBola",
    homeScore: 0, // Only for live/finished
    awayScore: 1,
    date: "2026-11-14", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mataula",
    info: "CFNM 2026 - Jornada 25", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
   {
    id: -191,
    homeTeamId: "CDMaxaquene",
    awayTeamId: "desportivoB",
    homeScore: 1, // Only for live/finished
    awayScore: 1,
    date: "2026-11-14", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo das Palmeiras",
    info: "CFNM 2026 - Jornada 25", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
   {
    id: -192,
    homeTeamId: "sportingMaluvane",
    awayTeamId: "costaSol",
    homeScore: 7, // Only for live/finished
    awayScore: 1,
    date: "2026-11-14", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Antigo Muzazayila Stadium",
    info: "CFNM 2026 - Jornada 25", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
    {
    id: -193,
    homeTeamId: "primeiroMaio",
    awayTeamId: "FCMahave",
    homeScore: 3, // Only for live/finished
    awayScore: 0,
    date: "2026-11-14", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mussanga",
    info: "CFNM 2026 - Jornada 25", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -193,
    homeTeamId: "desportivoA",
    awayTeamId: "FCBatata",
    homeScore: 4, // Only for live/finished
    awayScore: 0,
    date: "2026-11-15", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Macomba",
    info: "CFNM 2026 - Jornada 25", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
   {
    id: -194,
    homeTeamId: "PFCMussassa",
    awayTeamId: "juventusMacomba",
    homeScore: 0, // Only for live/finished
    awayScore: 0,
    date: "2026-11-15", // ISO Format
    time: "15:00",
    status: "postponed", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo das Palmeiras",
    info: "CFNM 2026 - Jornada 25", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
   {
    id: -195,
    homeTeamId: "sagradoCJesus",
    awayTeamId: "ligaDesportiva",
    homeScore: 2, // Only for live/finished
    awayScore: 3,
    date: "2026-11-15", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mataula",
    info: "CFNM 2026 - Jornada 25", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },

   // ---------------------------- CFNP 2026 Round 26 ---------------------------------
   {
    id: -196,
    homeTeamId: "juventusMacomba",
    awayTeamId: "sportingMaluvane",
    homeScore: 0, // Only for live/finished
    awayScore: 0,
    date: "2026-11-21", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Macomba",
    info: "CFNM 2026 - Jornada 26", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  }, {
    id: -197,
    homeTeamId: "costaSol",
    awayTeamId: "primeiroMaio",
    homeScore: 0, // Only for live/finished
    awayScore: 4,
    date: "2026-11-21", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mataula",
    info: "CFNM 2026 - Jornada 26", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },{
    id: -198,
    homeTeamId: "benficaJenga",
    awayTeamId: "sagradoCJesus",
    homeScore: 0, // Only for live/finished
    awayScore: 3,
    date: "2026-11-21", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Jenga",
    info: "CFNM 2026 - Jornada 26", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  ,{
    id: -199,
    homeTeamId: "desportivoB",
    awayTeamId: "desportivoA",
    homeScore: 1, // Only for live/finished
    awayScore: 3,
    date: "2026-11-21", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Matasse",
    info: "CFNM 2026 - Jornada 26", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },{
    id: -200,
    homeTeamId: "FCBatata",
    awayTeamId: "FCMataula",
    homeScore: 1, // Only for live/finished
    awayScore: 1,
    date: "2026-11-22", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Batata",
    info: "CFNM 2026 - Jornada 26", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -201,
    homeTeamId: "escolaBola",
    awayTeamId: "sulSave",
    homeScore: 3, // Only for live/finished
    awayScore: 4,
    date: "2026-11-22", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mataula",
    info: "CFNM 2026 - Jornada 26", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -202,
    homeTeamId: "FCMahave",
    awayTeamId: "CDMaxaquene",
    homeScore: 0, // Only for live/finished
    awayScore: 4,
    date: "2026-11-22", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mahave",
    info: "CFNM 2026 - Jornada 26", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: -203,
    homeTeamId: "ligaDesportiva",
    awayTeamId: "PFCMussassa",
    homeScore: 3, // Only for live/finished
    awayScore: 1,
    date: "2026-11-22", // ISO Format
    time: "15:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo das Palmeiras",
    info: "CFNM 2026 - Jornada 26", // Optional extra info
    competitionId: "novaMambone",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
   // ---------------------------- CFNP 2026 Round 27 ---------------------------------
   // ---------------------------- CFNP 2026 Round 28 ---------------------------------
 // ---------------------------- CFNP 2026 Round X ---------------------------------

  // ligaDesportiva sportingMaluvane benficaJenga CDMaxaquene juventusMacomba sulSave PFCMussassa FCBatata desportivoA sagradoCJesus primeiroMaio FCMataula costaSol escolaBola FCMahave desportivoB

  // Matasse das Palmeiras Macomba Mahave Chimunda Mussanga Muzazayila Stadium Jenga Batata Mataula Doane Mazive Stadium

  // ================================================================
  // ================ Jogos do "Campeonato FEMININO do Núcleo de Pande" ================
  // ================================================================

  // ---------------------------- CFNP 2026 Round 1 ---------------------------------
  {
    id: 1.1,
    homeTeamId: "associacaoDesportivaPandeF",
    awayTeamId: "kakanavasFCF",
    homeScore: 1, // Only for live/finished
    awayScore: 3,
    date: "2026-07-11", // ISO Format
    time: "07:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mazino",
    info: "CFNP 2026 - Jornada 1", // Optional extra info
    competitionId: "pandeWomen",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: 1.2,
    homeTeamId: "onzeIrmaosF",
    awayTeamId: "rebentaFogoL",
    homeScore: 1, // Only for live/finished
    awayScore: 1,
    date: "2026-07-12", // ISO Format
    time: "07:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Colonga",
    info: "CFNP 2026 - Jornada 1", // Optional extra info
    competitionId: "pandeWomen",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: 1.3,
    homeTeamId: "ondasSaberF",
    awayTeamId: "UDChimedjeF",
    homeScore: 3, // Only for live/finished
    awayScore: 0,
    date: "2026-08-29", // was postponed, og date: "2026-07-12",
    time: "07:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Maluvane",
    info: "CFNP 2026 - Jornada 1", // Optional extra info
    competitionId: "pandeWomen",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: 1.4,
    homeTeamId: "FCSaveF",
    awayTeamId: "ESPandeF",
    homeScore: 3, // Only for live/finished
    awayScore: 0,
    date: "2026-08-29", // was postponed, og date: "2026-07-12",
    time: "07:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Save",
    info: "CFNP 2026 - Jornada 1 || F. de Comparência", // Optional extra info
    competitionId: "pandeWomen",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: 1.5,
    homeTeamId: "realChibucaF",
    awayTeamId: "teamBebadoF",
    homeScore: 1, // Only for live/finished
    awayScore: 0,
    date: "2026-07-12", // ISO Format
    time: "07:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mazino",
    info: "CFNP 2026 - Jornada 1", // Optional extra info
    competitionId: "pandeWomen",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  // ---------------------------- CFNP 2026 Round 2 ---------------------------------
  {
    id: 1.6,
    homeTeamId: "ondasSaberF",
    awayTeamId: "ESPandeF",
    homeScore: 8, // Only for live/finished
    awayScore: 0,
    date: "2026-09-19", // was postponed, og date: "2026-07-18",
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo Central de Pande",
    info: "CFNP 2026 - Jornada 2 || Toaca de Campo (Condições)", // Optional extra info
    competitionId: "pandeWomen",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: 1.7,
    homeTeamId: "UDChimedjeF",
    awayTeamId: "associacaoDesportivaPandeF",
    homeScore: 1, // Only for live/finished
    awayScore: 1,
    date: "2026-07-19", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Estádio da Luz",
    info: "CFNP 2026 - Jornada 2", // Optional extra info
    competitionId: "pandeWomen",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: 1.8,
    homeTeamId: "rebentaFogoL",
    awayTeamId: "realChibucaF",
    homeScore: 0, // Only for live/finished
    awayScore: 3,
    date: "2026-07-18", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mazino",
    info: "CFNP 2026 - Jornada 2", // Optional extra info
    competitionId: "pandeWomen",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: 1.9,
    homeTeamId: "kakanavasFCF",
    awayTeamId: "onzeIrmaosF",
    homeScore: 2, // Only for live/finished
    awayScore: 0,
    date: "2026-07-19", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mazino",
    info: "CFNP 2026 - Jornada 2", // Optional extra info
    competitionId: "pandeWomen",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: ["Linda Sérgio (2x)"],
    awayScorers: [],
  },
  {
    id: 2.0,
    homeTeamId: "teamBebadoF",
    awayTeamId: "FCSaveF",
    homeScore: 3, // Only for live/finished
    awayScore: 0,
    date: "2026-07-19", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo Central de Pande",
    info: "CFNP 2026 - Jornada 2  || F. de Comparência", // Optional extra info
    competitionId: "pandeWomen",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  // ---------------------------- CFNP 2026 Round 3 ---------------------------------
  {
    id: 2.1,
    homeTeamId: "associacaoDesportivaPandeF",
    awayTeamId: "ESPandeF",
    homeScore: 7, // Only for live/finished
    awayScore: 0,
    date: "2026-07-25", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo da Revolução",
    info: "CFNP 2026 - Jornada 3", // Optional extra info
    competitionId: "pandeWomen",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: 2.2,
    homeTeamId: "realChibucaF",
    awayTeamId: "kakanavasFCF",
    homeScore: 0, // Only for live/finished
    awayScore: 3,
    date: "2026-09-29", // was postponed, og date: "2026-07-25",
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mazino",
    info: "CFNP 2026 - Jornada 3", // Optional extra info
    competitionId: "pandeWomen",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: 2.3,
    homeTeamId: "ondasSaberF",
    awayTeamId: "FCSaveF",
    homeScore: 5, // Only for live/finished
    awayScore: 1,
    date: "2026-07-25", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Muzazayila Stadium",
    info: "CFNP 2026 - Jornada 3", // Optional extra info
    competitionId: "pandeWomen",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: 2.4,
    homeTeamId: "onzeIrmaosF",
    awayTeamId: "UDChimedjeF",
    homeScore: 2, // Only for live/finished
    awayScore: 0,
    date: "2026-07-26", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Colonga",
    info: "CFNP 2026 - Jornada 3", // Optional extra info
    competitionId: "pandeWomen",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: 2.5,
    homeTeamId: "rebentaFogoL",
    awayTeamId: "teamBebadoF",
    homeScore: 0, // Only for live/finished
    awayScore: 1,
    date: "2026-07-26", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mazino",
    info: "CFNP 2026 - Jornada 3", // Optional extra info
    competitionId: "pandeWomen",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  // ---------------------------- CFNP 2026 Round 4 ---------------------------------
  {
    id: 2.6,
    homeTeamId: "UDChimedjeF",
    awayTeamId: "realChibucaF",
    homeScore: 1, // Only for live/finished
    awayScore: 3,
    date: "2026-08-01", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Estádio da Luz",
    info: "CFNP 2026 - Jornada 4", // Optional extra info
    competitionId: "pandeWomen",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: 2.7,
    homeTeamId: "teamBebadoF",
    awayTeamId: "ondasSaberF",
    homeScore: 1, // Only for live/finished
    awayScore: 1,
    date: "2026-08-01", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mazino",
    info: "CFNP 2026 - Jornada 4", // Optional extra info
    competitionId: "pandeWomen",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: 2.8,
    homeTeamId: "ESPandeF",
    awayTeamId: "onzeIrmaosF",
    homeScore: 0, // Only for live/finished
    awayScore: 2,
    date: "2026-08-02", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo Central de Pande",
    info: "CFNP 2026 - Jornada 4", // Optional extra info
    competitionId: "pandeWomen",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: ["Lídia João (46', 84')"],
  },
  {
    id: 2.9,
    homeTeamId: "FCSaveF",
    awayTeamId: "associacaoDesportivaPandeF",
    homeScore: 1, // Only for live/finished
    awayScore: 2,
    date: "2026-08-02", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Save",
    info: "CFNP 2026 - Jornada 4", // Optional extra info
    competitionId: "pandeWomen",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: 3.0,
    homeTeamId: "kakanavasFCF",
    awayTeamId: "rebentaFogoL",
    homeScore: 3, // Only for live/finished
    awayScore: 0,
    date: "2026-08-02", // ISO Format
    time: "14:30",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mazino",
    info: "CFNP 2026 - Jornada 4", // Optional extra info
    competitionId: "pandeWomen",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  // ---------------------------- CFNP 2026 Round 5 ---------------------------------
  {
    id: 3.1,
    homeTeamId: "ESPandeF",
    awayTeamId: "rebentaFogoL",
    homeScore: "?", // Only for live/finished
    awayScore: "?",
    date: "2026-08-08", // ISO Format
    time: "07:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo Central de Pande",
    info: "CFNP 2026 - Jornada 5", // Optional extra info
    competitionId: "pandeWomen",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: 3.2,
    homeTeamId: "FCSaveF",
    awayTeamId: "realChibucaF",
    homeScore: 4, // Only for live/finished
    awayScore: 0,
    date: "2026-08-08", // ISO Format
    time: "07:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Save",
    info: "CFNP 2026 - Jornada 5", // Optional extra info
    competitionId: "pandeWomen",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: 3.3,
    homeTeamId: "UDChimedjeF",
    awayTeamId: "kakanavasFCF",
    homeScore: "?", // Only for live/finished
    awayScore: "?",
    date: "2026-08-08", // ISO Format
    time: "07:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Chimedje",
    info: "CFNP 2026 - Jornada 5", // Optional extra info
    competitionId: "pandeWomen",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: 3.4,
    homeTeamId: "ondasSaberF",
    awayTeamId: "onzeIrmaosF",
    homeScore: "?", // Only for live/finished
    awayScore: "?",
    date: "2026-08-09", // ISO Format
    time: "07:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Maluvane",
    info: "CFNP 2026 - Jornada 5", // Optional extra info
    competitionId: "pandeWomen",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: 3.5,
    homeTeamId: "teamBebadoF",
    awayTeamId: "associacaoDesportivaPandeF",
    homeScore: "?", // Only for live/finished
    awayScore: "?",
    date: "2026-08-09", // ISO Format
    time: "07:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Maluvane",
    info: "CFNP 2026 - Jornada 5", // Optional extra info
    competitionId: "pandeWomen",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  // ---------------------------- CFNP 2026 Round 6 ---------------------------------
  {
    id: 3.6,
    homeTeamId: "realChibucaF",
    awayTeamId: "ESPandeF",
    homeScore: 3, // Only for live/finished
    awayScore: 0,
    date: "2026-08-15", // ISO Format
    time: "07:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo Central de Pande",
    info: "CFNP 2026 - Jornada 6", // Optional extra info
    competitionId: "pandeWomen",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [
      "Emelina Constantino 2'",
      "Flôtma Paulo 22'",
      "Zulfa Alberto 29'",
    ],
    awayScorers: [],
  },
  {
    id: 3.7,
    homeTeamId: "onzeIrmaosF",
    awayTeamId: "FCSaveF",
    homeScore: 1, // Only for live/finished
    awayScore: 0,
    date: "2026-08-15", // ISO Format
    time: "07:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Colonga",
    info: "CFNP 2026 - Jornada 6", // Optional extra info
    competitionId: "pandeWomen",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: ["Lídia João 46'"],
    awayScorers: [],
  },
  {
    id: 3.8,
    homeTeamId: "associacaoDesportivaPandeF",
    awayTeamId: "ondasSaberF",
    homeScore: 0, // Only for live/finished
    awayScore: 1,
    date: "2026-08-16", // ISO Format
    time: "07:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo da Revolução",
    info: "CFNP 2026 - Jornada 6", // Optional extra info
    competitionId: "pandeWomen",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: 3.9,
    homeTeamId: "rebentaFogoL",
    awayTeamId: "UDChimedjeF",
    homeScore: 1, // Only for live/finished
    awayScore: 1,
    date: "2026-08-16", // ISO Format
    time: "07:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo Central de Pande",
    info: "CFNP 2026 - Jornada 6", // Optional extra info
    competitionId: "pandeWomen",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: ["Verônica Alberto"],
    awayScorers: ["Génia Bernardo"],
  },
  {
    id: 4.0,
    homeTeamId: "kakanavasFCF",
    awayTeamId: "teamBebadoF",
    homeScore: 2, // Only for live/finished
    awayScore: 2,
    date: "2026-08-16", // ISO Format
    time: "07:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mazino",
    info: "CFNP 2026 - Jornada 6", // Optional extra info
    competitionId: "pandeWomen",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },

  // ---------------------------- CFNP 2026 Round 7 ---------------------------------
  {
    id: 4.1,
    homeTeamId: "teamBebadoF",
    awayTeamId: "onzeIrmaosF",
    homeScore: 1, // Only for live/finished
    awayScore: 0,
    date: "2026-08-22", // ISO Format
    time: "07:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mazino",
    info: "CFNP 2026 - Jornada 7", // Optional extra info
    competitionId: "pandeWomen",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: ["Neima Muila"],
    awayScorers: [],
  },
  {
    id: 4.2,
    homeTeamId: "associacaoDesportivaPandeF",
    awayTeamId: "realChibucaF",
    homeScore: 2, // Only for live/finished
    awayScore: 0,
    date: "2026-08-23", // ISO Format
    time: "07:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo da Revolução",
    info: "CFNP 2026 - Jornada 7", // Optional extra info
    competitionId: "pandeWomen",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: 4.3,
    homeTeamId: "ondasSaberF",
    awayTeamId: "rebentaFogoL",
    homeScore: 4, // Only for live/finished
    awayScore: 0,
    date: "2026-08-23", // ISO Format
    time: "07:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Maluvane",
    info: "CFNP 2026 - Jornada 7", // Optional extra info
    competitionId: "pandeWomen",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: 4.4,
    homeTeamId: "UDChimedjeF",
    awayTeamId: "ESPandeF",
    homeScore: 3, // Only for live/finished
    awayScore: 0,
    date: "2026-08-23", // ISO Format
    time: "07:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Estádio da Luz",
    info: "CFNP 2026 - Jornada 7", // Optional extra info
    competitionId: "pandeWomen",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: 4.5,
    homeTeamId: "FCSaveF",
    awayTeamId: "kakanavasFCF",
    homeScore: 0, // Only for live/finished
    awayScore: 0,
    date: "2026-08-23", // ISO Format
    time: "07:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Save",
    info: "CFNP 2026 - Jornada 7", // Optional extra info
    competitionId: "pandeWomen",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },

  // ---------------------------- CFNP 2026 Round 8 ---------------------------------
  {
    id: 4.6,
    homeTeamId: "kakanavasFCF",
    awayTeamId: "ESPandeF",
    homeScore: 6, // Only for live/finished
    awayScore: 0,
    date: "2026-09-05", // ISO Format
    time: "07:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo Central de Pande",
    info: "CFNP 2026 - Jornada 8", // Optional extra info
    competitionId: "pandeWomen",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: ["Équia Bento 4'","Mariana P. (34', 46', 50', 69')","Angelina Tomás 41'"],
    awayScorers: [],
  },
  {
    id: 4.7,
    homeTeamId: "rebentaFogoL",
    awayTeamId: "FCSaveF",
    homeScore: 2, // Only for live/finished
    awayScore: 0,
    date: "2026-09-05", // ISO Format
    time: "07:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mazino",
    info: "CFNP 2026 - Jornada 8", // Optional extra info
    competitionId: "pandeWomen",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: ["Verônica", "Eusêbia"],
    awayScorers: [],
  },
  {
    id: 4.8,
    homeTeamId: "realChibucaF",
    awayTeamId: "ondasSaberF",
    homeScore: 1, // Only for live/finished
    awayScore: 5,
    date: "2026-09-06", // ISO Format
    time: "07:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mazino",
    info: "CFNP 2026 - Jornada 8", // Optional extra info
    competitionId: "pandeWomen",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: ["Zulfa Alberto 63'"],
    awayScorers: ["Eva 4'","Anastância (20', 60')","Romáica 24'", "Laurina 78'"],
  },
  {
    id: 4.9,
    homeTeamId: "onzeIrmaosF",
    awayTeamId: "associacaoDesportivaPandeF",
    homeScore: 1, // Only for live/finished
    awayScore: 0,
    date: "2026-09-06", // ISO Format
    time: "07:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Colonga",
    info: "CFNP 2026 - Jornada 8", // Optional extra info
    competitionId: "pandeWomen",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: ["Marlene"],
    awayScorers: [],
  },
  {
    id: 5.0,
    homeTeamId: "UDChimedjeF",
    awayTeamId: "teamBebadoF",
    homeScore: 0, // Only for live/finished
    awayScore: 1,
    date: "2026-09-06", // ISO Format
    time: "07:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Estádio da Luz",
    info: "CFNP 2026 - Jornada 8", // Optional extra info
    competitionId: "pandeWomen",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: ["Maria (P)"],
  },

  // ---------------------------- CFNP 2026 Round 9 ---------------------------------
  {
    id: 5.1,
    homeTeamId: "ondasSaberF",
    awayTeamId: "kakanavasFCF",
    homeScore: 3, // Only for live/finished
    awayScore: 0,
    date: "2026-09-12", // ISO Format
    time: "07:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Maluvane",
    info: "CFNP 2026 - Jornada 9", // Optional extra info
    competitionId: "pandeWomen",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: 5.2,
    homeTeamId: "realChibucaF",
    awayTeamId: "onzeIrmaosF",
    homeScore: 7, // Only for live/finished
    awayScore: 0,
    date: "2026-09-12", // ISO Format
    time: "07:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Mazino",
    info: "CFNP 2026 - Jornada 9", // Optional extra info
    competitionId: "pandeWomen",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: ["Zulfa A. (07', 37', 49', 51', 70')","Flôtma Paulo 32'","Emelina Constatino 56'"],
    awayScorers: [],
  },
  {
    id: 5.3,
    homeTeamId: "associacaoDesportivaPandeF",
    awayTeamId: "rebentaFogoL",
    homeScore: 0, // Only for live/finished
    awayScore: 0,
    date: "2026-09-12", // ISO Format
    time: "07:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo da Revolução",
    info: "CFNP 2026 - Jornada 9", // Optional extra info
    competitionId: "pandeWomen",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: 5.4,
    homeTeamId: "ESPandeF",
    awayTeamId: "teamBebadoF",
    homeScore: 0, // Only for live/finished
    awayScore: 0,
    date: "2026-09-13", // ISO Format
    time: "07:00",
    status: "postponed", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo Central de Pande",
    info: "CFNP 2026 - Jornada 9", // Optional extra info
    competitionId: "pandeWomen",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },
  {
    id: 5.5,
    homeTeamId: "FCSaveF",
    awayTeamId: "UDChimedjeF",
    homeScore: 3, // Only for live/finished
    awayScore: 0,
    date: "2026-09-19", // was postponed, og date: "2026-09-13",
    time: "07:00",
    status: "finished", // 'live' | 'finished' | 'upcoming' | canceled | postponed
    venue: "Campo de Save",
    info: "CFNP 2026 - Jornada 9 || F. de Comparência", // Optional extra info
    competitionId: "pandeWomen",
    // Note:  Store as Array of Strings; You can still keep "(2)" for multiple goals if you want strict string display
    homeScorers: [],
    awayScorers: [],
  },

  // UDChimedjeF kakanavasFCF rebentaFogoL realChibucaF onzeIrmaosF teamBebadoF associacaoDesportivaPandeF FCSaveF ondasSaberF ESPandeF

  // da Revolução Mazino Colonga Save Muzazayila Stadium Central de Pande Estádio da Luz
];

export default matchesData;
// ---------------------------- CFNM 2026 Round x ---------------------------------

// ---------------------------- CFNP 2026 Round y ---------------------------------
{
  /**


   {
    id: "togleForSample",
    // homeTeam: teams.eagles,
    // awayTeam: teams.tigers, homeTeamId: "cats", //new
    awayTeamId: "tigers", //new
    // No scores for upcoming matches
    date: "2026-04-26", // ISO Format
    time: "16:15",
    status: "upcoming",
    venue: "Campo Principal",
  },

  */
}
