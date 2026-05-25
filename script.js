const questions = [
    {
        bloco: "início",
        q: "Quem vai responder este diagnóstico?",
        sub: "Escolha o perfil mais próximo do seu cargo atual.",
        opts: [
            { label: "Gestora ou gestor da secretaria de educação", next: 1 },
            { label: "Coordenadora ou coordenador pedagógico", next: 1 },
            { label: "Técnica ou técnico de TI da secretaria", next: 1 },
            { label: "Outro cargo ou função", next: 1 }
        ],
        feedback: null,
        axis: null
    },
    {
        bloco: "bloco 1 — capacidade institucional",
        q: "Existe alguém com responsabilidade formal sobre tecnologia ou IA na secretaria?",
        sub: "Pode ser um setor de TI, coordenação tecnológica, ou cargo equivalente com nome e função definidos.",
        opts: [
            { label: "Sim, existe cargo ou setor designado formalmente", score: 2, feedback: "ok", msg: "Bom. Na próxima etapa, verifique se essa pessoa ou setor tem formação pedagógica além da técnica — a maioria das decisões de IA em educação exige os dois." },
            { label: "Há alguém que cuida informalmente, mas sem designação formal", score: 1, feedback: "warn", msg: "Situação comum. O risco é que decisões importantes dependam da disponibilidade e permanência de uma pessoa, não de uma estrutura. Vale formalizar antes de qualquer nova adoção." },
            { label: "Não existe ninguém responsável por isso", score: 0, feedback: "crit", msg: "Ponto crítico. Sem responsável formal, quem decide quando surge um problema? Recomenda-se designar alguém antes de qualquer adoção de plataforma nova." }
        ],
        axis: "capacidade_institucional"
    },
    {
        bloco: "bloco 1 — capacidade institucional",
        q: "Quem toma a decisão de adotar uma nova ferramenta de IA na rede?",
        sub: "Pense na última vez que uma plataforma foi contratada ou adotada amplamente.",
        opts: [
            { label: "Existe um processo com participação pedagógica, jurídica e de TI", score: 2, feedback: "ok", msg: "Processo saudável. A tomada de decisão compartilhada reduz riscos e aumenta a adesão." },
            { label: "Geralmente decide uma área só (TI, ou pedagógico, ou gestão)", score: 1, feedback: "warn", msg: "Decisões por uma área só tendem a deixar lacunas — TI aprova contratos sem avaliar o pedagógico, ou pedagógico adota sem ver as cláusulas de dados." },
            { label: "Não sei ou não há processo definido", score: 0, feedback: "crit", msg: "Ausência de processo é um risco direto. Ferramentas podem ser adotadas sem que ninguém tenha verificado proteção de dados ou adequação pedagógica." }
        ],
        axis: "capacidade_institucional"
    },
    {
        bloco: "bloco 2 — ecossistema e contratos",
        q: "A secretaria tem um inventário atualizado das plataformas contratadas?",
        sub: "Inclua ferramentas pedagógicas, administrativas e as que as próprias escolas adotaram por conta.",
        opts: [
            { label: "Sim, temos lista completa com contratos e fornecedores", score: 2, feedback: "ok", msg: "Ótimo ponto de partida. O próximo passo é verificar quais dessas plataformas coletam dados de estudantes e quais têm cláusulas de proteção compatíveis com a LGPD." },
            { label: "Existe uma lista parcial, com lacunas", score: 1, feedback: "warn", msg: "Lacunas no inventário geralmente significam que há plataformas coletando dados de crianças sem que a secretaria saiba. Vale cruzar a lista de TI com a de pedagógico e fazer amostragem nas escolas." },
            { label: "Não existe inventário organizado", score: 0, feedback: "crit", msg: "Sem saber o que está contratado, não é possível avaliar riscos nem tomar decisões de adoção com segurança. Criar o inventário é o primeiro passo antes de qualquer outra coisa." }
        ],
        axis: "ecossistema_contratos"
    },
    {
        bloco: "bloco 2 — ecossistema e contratos",
        q: "As plataformas contratadas têm cláusulas de proteção de dados compatíveis com a LGPD?",
        sub: "Você não precisa ter certeza absoluta — responda com base no que sabe ou conseguiu verificar.",
        opts: [
            { label: "Sim, verificamos isso nos contratos", score: 2, feedback: "ok", msg: "Bem. Verifique também se as cláusulas cobrem dados de menores de forma específica (ECA Digital) e se há previsão de auditoria." },
            { label: "Alguns têm, outros não — não temos controle total", score: 1, feedback: "warn", msg: "Situação de risco parcial. As plataformas sem cláusulas adequadas representam exposição legal da secretaria e dos estudantes." },
            { label: "Não sabemos ou nunca verificamos", score: 0, feedback: "crit", msg: "Isso precisa ser resolvido antes de qualquer nova adoção. Dados de crianças sendo coletados sem base legal adequada é um risco jurídico e um problema ético." }
        ],
        axis: "ecossistema_contratos"
    },
    {
        bloco: "bloco 3 — proteção de direitos",
        q: "Existe uma política formal de uso de tecnologia ou IA aprovada pela secretaria?",
        sub: "Documento com orientações, regras e responsabilidades — não apenas comunicados informais.",
        opts: [
            { label: "Sim, existe documento aprovado e divulgado para as escolas", score: 2, feedback: "ok", msg: "Excelente. Verifique se o documento menciona IA explicitamente — muitas políticas foram feitas antes da IA generativa se popularizar e já estão desatualizadas." },
            { label: "Existem orientações informais, mas nada formalizado", score: 1, feedback: "warn", msg: "Orientações informais não criam responsabilidade nem são garantia de que as escolas seguem o mesmo critério. Vale transformar em documento oficial." },
            { label: "Não existe nenhuma política sobre o tema", score: 0, feedback: "crit", msg: "Bloqueio crítico. Sem política, cada escola (ou cada professor) decide sozinho. Isso cria desigualdade de acesso e ausência de proteção aos estudantes." }
        ],
        axis: "protecao_direitos"
    },
    {
        bloco: "bloco 4 — cultura de uso",
        q: "Com que frequência os professores da rede usam ferramentas digitais no trabalho?",
        sub: "Inclua qualquer uso — preparar aula, comunicar com família, registros administrativos.",
        opts: [
            { label: "A maioria usa com regularidade e autonomia", score: 2, feedback: "ok", msg: "Boa base. O próximo passo é entender qual é o uso — rotinas administrativas ou práticas pedagógicas? O uso de IA para fins pedagógicos ainda costuma ser minoritário mesmo onde há familiaridade tecnológica." },
            { label: "Uso variado — depende muito da escola ou do professor", score: 1, feedback: "warn", msg: "Heterogeneidade de uso é esperada, mas precisa ser mapeada. Uma secretaria que adota uma ferramenta sem saber que metade das escolas não tem conectividade estável vai gerar exclusão." },
            { label: "Uso ainda é baixo ou concentrado em poucas pessoas", score: 0, feedback: "crit", msg: "Adotar IA numa rede com baixo letramento digital tende a aumentar a desigualdade entre escolas e professores. A capacitação precisa vir antes ou junto com qualquer ferramenta." }
        ],
        axis: "cultura_uso"
    },
    {
        bloco: "bloco 4 — cultura de uso",
        q: "Os professores já usaram alguma ferramenta de IA — para preparar aula, corrigir ou se comunicar?",
        sub: "Nas últimas semanas, qualquer uso conta.",
        opts: [
            { label: "Sim, muitos já usam e relatam experiências", score: 2, feedback: "ok", msg: "Isso indica abertura e curiosidade. O desafio agora é qualificar o uso: para quê, com que critério, com que resultado percebido — e garantir que professores se sintam seguros para falar sobre isso." },
            { label: "Alguns usam, mas não é algo que a rede acompanha", score: 1, feedback: "warn", msg: "Uso não mapeado é uso sem suporte. Professores experimentando ferramentas por conta própria, sem orientação, podem cometer erros que a secretaria não consegue corrigir porque não sabe que estão acontecendo." },
            { label: "Não temos informações sobre isso", score: 0, feedback: "warn", msg: "A ausência de informação já é um dado importante. Isso significa que não há mecanismo de escuta ativa dos professores sobre o tema — o que precisará ser criado." }
        ],
        axis: "cultura_uso"
    },
    {
        bloco: "bloco 5 — capacidade de avaliação",
        q: "A secretaria tem como medir se uma ferramenta de IA está funcionando?",
        sub: "Existem indicadores de aprendizagem, relatórios de uso, ou qualquer mecanismo de acompanhamento?",
        opts: [
            { label: "Sim, temos indicadores e acompanhamos resultados", score: 2, feedback: "ok", msg: "Capacidade de avaliação é rara entre secretarias. Certifique-se de que os indicadores capturam efeitos sobre os estudantes — não só métricas de engajamento com a plataforma." },
            { label: "Temos algumas métricas, mas não de forma sistemática", score: 1, feedback: "warn", msg: "Métricas esparsas dificultam decisões de continuidade ou descontinuação. Uma ferramenta ruim pode permanecer por inércia se não há critérios claros para avaliar." },
            { label: "Não temos mecanismo para avaliar isso", score: 0, feedback: "crit", msg: "Sem capacidade de avaliação, não há como saber se uma ferramenta está ajudando ou prejudicando a aprendizagem. Isso também impede qualquer processo de descontinuação quando necessário." }
        ],
        axis: "capacidade_avaliacao"
    }
];

const axisNames = {
    capacidade_institucional: "Capacidade institucional",
    ecossistema_contratos: "Ecossistema e contratos",
    protecao_direitos: "Proteção de direitos",
    cultura_uso: "Cultura de uso",
    capacidade_avaliacao: "Capacidade de avaliação"
};

let current = 0;
let answers = {};
let scores = { capacidade_institucional: [], ecossistema_contratos: [], protecao_direitos: [], cultura_uso: [], capacidade_avaliacao: [] };
let selected = null;

function render() {
    const qa = document.getElementById("quiz-area");
    const q = questions[current];
    const total = questions.length;
    const pct = Math.round((current / total) * 100);

    const dotsHtml = questions.map((_, i) => {
        let cls = "step-dot";
        if (i < current) cls += " done";
        else if (i === current) cls += " current";
        return `<div class="${cls}"></div>`;
    }).join("");

    let optsHtml = q.opts.map((o, i) => {
        const sel = selected === i ? " selected" : "";
        return `<button class="opt-btn${sel}" onclick="pick(${i})">${o.label}</button>`;
    }).join("");

    let feedbackHtml = "";
    if (selected !== null && q.feedback !== null) {
        const opt = q.opts[selected];
        const cls = opt.feedback;
        const icon = cls === "ok" ? "ti-circle-check" : cls === "warn" ? "ti-alert-triangle" : "ti-alert-circle";
        feedbackHtml = `<div class="feedback ${cls} show"><i class="ti ${icon}" style="font-size:14px;margin-right:6px;vertical-align:-1px" aria-hidden="true"></i>${opt.msg}</div>`;
    }

    const isLast = current === total - 1;
    const nextDisabled = selected === null ? "disabled" : "";
    const nextLabel = isLast ? "Ver resultado" : "Próxima";
    const nextCls = isLast ? "btn-next btn-primary" : "btn-next";

    qa.innerHTML = `
    <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
    <div class="step-dot-wrap">${dotsHtml}</div>
    <div class="bloco-label">${q.bloco}</div>
    <div class="question">${q.q}</div>
    <div class="question-sub">${q.sub}</div>
    <div class="options">${optsHtml}</div>
    ${feedbackHtml}
    <div class="nav">
      ${current > 0 ? `<button class="btn-next" onclick="back()"><i class="ti ti-arrow-left" style="font-size:14px;margin-right:4px;vertical-align:-1px" aria-hidden="true"></i>Voltar</button>` : ""}
      <button class="${nextCls}" onclick="next()" ${nextDisabled}>${nextLabel} <i class="ti ti-arrow-right" style="font-size:14px;margin-left:4px;vertical-align:-1px" aria-hidden="true"></i></button>
    </div>
  `;
}

function pick(i) {
    selected = i;
    const q = questions[current];
    if (q.axis) {
        answers[current] = { axis: q.axis, score: q.opts[i].score };
    }
    render();
}

function next() {
    if (selected === null) return;
    if (current < questions.length - 1) {
        current++;
        selected = answers[current] !== undefined ? null : null;
        render();
    } else {
        showResult();
    }
}

function back() {
    if (current > 0) {
        current--;
        selected = null;
        render();
    }
}

function showResult() {
    const axisScores = {};
    const axisCounts = {};
    for (const k in answers) {
        const { axis, score } = answers[k];
        if (!axisScores[axis]) { axisScores[axis] = 0; axisCounts[axis] = 0; }
        axisScores[axis] += score;
        axisCounts[axis]++;
    }

    const axisResults = {};
    for (const a in axisScores) {
        const max = axisCounts[a] * 2;
        const pct = max > 0 ? Math.round((axisScores[a] / max) * 100) : 0;
        let stage, tagCls, barColor;
        if (pct >= 75) { stage = "estruturado"; tagCls = "tag-ok"; barColor = "var(--color-border-success)"; }
        else if (pct >= 40) { stage = "incipiente"; tagCls = "tag-warn"; barColor = "var(--color-border-warning)"; }
        else { stage = "ausente"; tagCls = "tag-crit"; barColor = "var(--color-border-danger)"; }
        axisResults[a] = { pct, stage, tagCls, barColor };
    }

    const critAxes = Object.entries(axisResults).filter(([, v]) => v.stage === "ausente").map(([k]) => axisNames[k]);
    const warnAxes = Object.entries(axisResults).filter(([, v]) => v.stage === "incipiente").map(([k]) => axisNames[k]);

    let priorityHtml = "";
    if (critAxes.length > 0) {
        priorityHtml = `<div class="priority-box"><strong>Prioridade imediata:</strong> ${critAxes.join(" e ")} ${critAxes.length === 1 ? "está" : "estão"} ausente${critAxes.length > 1 ? "s" : ""} e ${critAxes.length === 1 ? "precisa" : "precisam"} ser resolvido${critAxes.length > 1 ? "s" : ""} antes de qualquer nova adoção de ferramenta.</div>`;
    } else if (warnAxes.length > 0) {
        priorityHtml = `<div class="priority-box" style="background:var(--color-background-warning);color:var(--color-text-warning);border-left-color:var(--color-border-warning)"><strong>Próximo passo:</strong> Fortalecer ${warnAxes.join(" e ")} para avançar de incipiente para estruturado.</div>`;
    }

    const axisOrder = ["capacidade_institucional", "ecossistema_contratos", "protecao_direitos", "cultura_uso", "capacidade_avaliacao"];
    const axesHtml = axisOrder.map(a => {
        const r = axisResults[a];
        if (!r) return "";
        return `<div class="axis-row">
      <div class="axis-name" style="font-size:13px;color:var(--color-text-primary)">${axisNames[a]}</div>
      <div class="axis-bar-wrap"><div class="axis-bar" style="width:${r.pct}%;background:${r.barColor}"></div></div>
      <span class="axis-tag ${r.tagCls}">${r.stage}</span>
    </div>`;
    }).join("");

    document.getElementById("quiz-area").style.display = "none";
    const ra = document.getElementById("result-area");
    ra.style.display = "block";
    ra.innerHTML = `
    <div class="bloco-label" style="margin-bottom:8px">resultado do diagnóstico</div>
    <div class="result-title">Perfil de maturidade da sua rede</div>
    <div class="result-sub">Com base nas respostas, este é o estágio atual em cada eixo.</div>
    <div class="result-card">${axesHtml}</div>
    ${priorityHtml}
    <div style="display:flex;gap:8px;flex-wrap:wrap">
      <button class="btn-next" onclick="restart()"><i class="ti ti-refresh" style="font-size:14px;margin-right:4px;vertical-align:-1px" aria-hidden="true"></i>Refazer</button>
      <button class="btn-next btn-primary" onclick="sendPrompt('Tenho o perfil de maturidade do diagnóstico de IA. Me ajude a interpretar os resultados e pensar nos próximos passos para a secretaria.')">Interpretar resultados ↗</button>
    </div>
  `;
}

function restart() {
    current = 0; selected = null; answers = {};
    document.getElementById("result-area").style.display = "none";
    document.getElementById("quiz-area").style.display = "block";
    render();
}

render();
