export const daysMap = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sab'];

export const schedule = {
  seg: {
    label: "Seg",
    fullLabel: "Segunda-Feira",
    type: "gym",
    title: "Treino A: Inferiores",
    focus: "Força e Hipertrofia",
    exercises: [
      { id: 'a1', cat: "Aquecimento", name: "Agachamento Peso do Corpo", sets: 4, reps: "15", rest: 45, obs: "Mobilidade e ativação" },
      { id: 'a2', cat: "Força", name: "Agachamento Livre", sets: 4, reps: "15", rest: 60, obs: "Carga moderada/alta" },
      { id: 'a3', cat: "Hipertrofia", name: "Leg Press 45°", sets: 4, reps: "15", rest: 45, obs: "Amplitude máxima" },
      { id: 'a4', cat: "Isolado", name: "Cadeira Extensora", sets: 4, reps: "15", rest: 45, obs: "Segura 1s no topo" },
      { id: 'a5', cat: "Pirâmide", name: "Levantamento Terra", sets: 4, reps: "15-12-10-8", rest: 120, obs: "Aumente a carga a cada série" },
      { id: 'a6', cat: "Bi-Set", name: "Cadeira Abdutora + Panturrilha", sets: 4, reps: "15 + 15", rest: 45, obs: "Sem descanso entre exercícios" },
      { id: 'a7', cat: "Abdominal", name: "Tabata (Abdominal)", sets: 1, reps: "4 min", rest: 0, obs: "20s fazendo, 10s descansando" },
    ]
  },
  ter: {
    label: "Ter",
    fullLabel: "Terça-Feira",
    type: "hybrid",
    title: "Treino B + Corrida",
    focus: "Peito, Ombro, Bíceps + Cardio",
    run: {
      title: "Corrida Intervalada 1:3",
      level: "Foco: Base Aeróbica",
      blocks: [
        { type: 'warmup', text: "5 min Caminhada/Trote Leve (Z1)" },
        { type: 'main', text: "7x [30s Forte (Z3) + 90s Leve (Z1)]" },
        { type: 'cooldown', text: "5 min Caminhada (Z1)" }
      ]
    },
    exercises: [
      { id: 'b1', cat: "Aquecimento", name: "Mobilidade de Ombros", sets: 1, reps: "1 min", rest: 0, obs: "Giro de braços, manguito" },
      { id: 'b2', cat: "Pirâmide", name: "Supino Reto Halteres", sets: 4, reps: "15-12-10-8", rest: 120, obs: "Aumente a carga" },
      { id: 'b3', cat: "Hipertrofia", name: "Supino Inclinado Halteres", sets: 4, reps: "15", rest: 90, obs: "Foco no peitoral superior" },
      { id: 'b4', cat: "Isolado", name: "Voador / Crossover", sets: 4, reps: "15", rest: 90, obs: "Controle o movimento" },
      { id: 'b5', cat: "Ombros", name: "Elevação Lateral", sets: 4, reps: "15", rest: 90, obs: "Cotovelos levemente flexionados" },
      { id: 'b6', cat: "Bíceps", name: "Rosca Direta Barra W", sets: 4, reps: "15", rest: 90, obs: "" },
    ]
  },
  qua: {
    label: "Qua",
    fullLabel: "Quarta-Feira",
    type: "gym",
    title: "Treino C: Costas e Tríceps",
    focus: "Puxadas e Extensões",
    exercises: [
      { id: 'c1', cat: "Aquecimento", name: "Mobilidade Superiores", sets: 1, reps: "1 min", rest: 0, obs: "" },
      { id: 'c2', cat: "Força", name: "Puxada Alta (Polia)", sets: 4, reps: "15", rest: 120, obs: "" },
      { id: 'c3', cat: "Volume", name: "Remada Baixa", sets: 4, reps: "15", rest: 90, obs: "Coluna reta" },
      { id: 'c4', cat: "Dropset", name: "Pulldown", sets: 4, reps: "Falha", rest: 90, obs: "Reduza a carga na falha e continue" },
      { id: 'c5', cat: "Técnica", name: "Remada Supinada", sets: 4, reps: "15", rest: 45, obs: "" },
      { id: 'c6', cat: "Dropset", name: "Tríceps Barra Reta", sets: 4, reps: "Falha", rest: 45, obs: "Dropset na última série" },
      { id: 'c7', cat: "Finalizador", name: "Peck Deck Invertido", sets: 4, reps: "15", rest: 45, obs: "Para posterior de ombro" },
    ]
  },
  qui: {
    label: "Qui",
    fullLabel: "Quinta-Feira",
    type: "hybrid",
    title: "Treino D + Corrida",
    focus: "Peito, Ombro, Bíceps (Variação)",
    run: {
      title: "Corrida Intervalada 1:2",
      level: "Foco: Intensidade",
      blocks: [
        { type: 'warmup', text: "5 min Caminhada/Trote Leve (Z1)" },
        { type: 'main', text: "7x [45s Forte (Z3) + 90s Leve (Z1)]" },
        { type: 'cooldown', text: "5 min Caminhada (Z1)" }
      ]
    },
    exercises: [
      { id: 'd1', cat: "Aquecimento", name: "Flexão de Braço", sets: 3, reps: "15", rest: 60, obs: "Ou joelhos no chão" },
      { id: 'd2', cat: "Força", name: "Supino Reto Barra", sets: 4, reps: "12", rest: 120, obs: "" },
      { id: 'd3', cat: "Ombros", name: "Desenvolvimento Halteres", sets: 4, reps: "12", rest: 90, obs: "" },
      { id: 'd4', cat: "Bíceps", name: "Rosca Martelo", sets: 4, reps: "15", rest: 90, obs: "" },
    ]
  },
  sex: {
    label: "Sex",
    fullLabel: "Sexta-Feira",
    type: "gym",
    title: "Treino E: Costas e Tríceps",
    focus: "Repetição C (Foco Volume)",
    exercises: [
      { id: 'e1', cat: "Aquecimento", name: "Mobilidade Superiores", sets: 1, reps: "1 min", rest: 0, obs: "" },
      { id: 'e2', cat: "Força", name: "Puxada Alta (Pegada Fechada)", sets: 4, reps: "15", rest: 120, obs: "Triângulo" },
      { id: 'e3', cat: "Volume", name: "Remada Unilateral (Serrote)", sets: 4, reps: "15", rest: 90, obs: "Apoio no banco" },
      { id: 'e4', cat: "Isolado", name: "Tríceps Corda", sets: 4, reps: "15", rest: 60, obs: "Abre a corda no final" },
      { id: 'e5', cat: "Finalizador", name: "Lombar (Banco)", sets: 3, reps: "15", rest: 60, obs: "" },
    ]
  },
  sab: {
    label: "Sáb",
    fullLabel: "Sábado",
    type: "cardio",
    title: "Treino de Corrida",
    focus: "Desafio Semanal",
    run: {
      title: "Corrida Intervalada 1:1",
      level: "Desafio",
      blocks: [
        { type: 'warmup', text: "5 min Caminhada/Trote Leve (Z1)" },
        { type: 'main', text: "7x [1 min Forte (Z3) + 1 min Leve (Z1)]" },
        { type: 'cooldown', text: "5 min Caminhada (Z1)" }
      ]
    },
    exercises: []
  },
  dom: {
    label: "Dom",
    fullLabel: "Domingo",
    type: "rest",
    title: "Descanso Total",
    focus: "Recuperação",
    exercises: []
  }
};