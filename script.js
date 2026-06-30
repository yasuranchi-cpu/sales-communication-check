const questions = [
  {
    text: "商談や説明の場で、まず意識することは？",
    options: [
      { text: "相手に正しく理解してもらうこと", axis: "speaker", scores: { A: 3 } },
      { text: "場を止めずに、準備した内容を話し切ること", axis: "speaker", scores: { C: 3 } },
      { text: "相手が本気になり、行動したくなること", axis: "closer", scores: { E: 3 } }
    ]
  },
  {
    text: "準備した流れと相手の反応がズレたときは？",
    options: [
      { text: "なるべく準備した順番で話し切る", axis: "speaker", scores: { C: 3 } },
      { text: "根拠を足して、理解の抜けを埋める", axis: "speaker", scores: { A: 2, D: 1 } },
      { text: "相手の反応を見て、話し方や順番を変える", axis: "closer", scores: { E: 3 } }
    ]
  },
  {
    text: "相手の反応が薄いとき、自然に出やすいのは？",
    options: [
      { text: "さらに詳しく説明して補う", axis: "speaker", scores: { A: 3 } },
      { text: "沈黙が怖くなり、話し続けてしまう", axis: "speaker", scores: { C: 3 } },
      { text: "いったん止まり、何に引っかかっているか確認する", axis: "closer", scores: { E: 3 } }
    ]
  },
  {
    text: "クロージング前に空気が重くなったときは？",
    options: [
      { text: "嫌われたくなくて、少し引いてしまう", axis: "speaker", scores: { B: 3 } },
      { text: "もう一度メリットを説明し直す", axis: "speaker", scores: { A: 2, C: 1 } },
      { text: "不安を受け止めたうえで、必要な一言を伝える", axis: "closer", scores: { E: 3 } }
    ]
  },
  {
    text: "商談中の沈黙について、どう感じますか？",
    options: [
      { text: "怖くなって、つい話して埋めてしまう", axis: "speaker", scores: { C: 3 } },
      { text: "相手が考える時間として、あえて待つ", axis: "closer", scores: { E: 3 } },
      { text: "自分が何か間違えたのではと不安になる", axis: "speaker", scores: { B: 3 } }
    ]
  },
  {
    text: "話しているときの意識はどちらに近いですか？",
    options: [
      { text: "自分がどう見られているかが気になる", axis: "speaker", scores: { B: 3 } },
      { text: "内容を正確に伝えられているかが気になる", axis: "speaker", scores: { D: 3 } },
      { text: "相手が何を感じているかを見る", axis: "closer", scores: { E: 3 } }
    ]
  },
  {
    text: "相手に何かを伝えるときは？",
    options: [
      { text: "頭で整理して、正確に伝えようとする", axis: "speaker", scores: { D: 3 } },
      { text: "相手に届くように、温度や間も含めて届ける", axis: "closer", scores: { E: 3 } },
      { text: "相手の反応を見ながら、言葉選びや速度を工夫する", axis: "closer", scores: { E: 3 } }
    ]
  },
  {
    text: "商談やプレゼンでの自分の印象は？",
    options: [
      { text: "相手が決めたくなるような、説得力があると言われる", axis: "closer", scores: { E: 3 } },
      { text: "印象に残る、熱量がある、引き込まれると言われる", axis: "closer", scores: { E: 3 } },
      { text: "話は多いが、少し一方通行と言われることがある", axis: "speaker", scores: { C: 3 } }
    ]
  },
  {
    text: "相手が迷っているときは？",
    options: [
      { text: "相手の不安や違和感を受け止めて、背中を押す", axis: "closer", scores: { E: 3 } },
      { text: "判断材料を整理して、選びやすくする", axis: "closer", scores: { E: 3 } },
      { text: "もう一度、商品の良さを説明する", axis: "speaker", scores: { A: 2, C: 1 } }
    ]
  },
  {
    text: "商談・会話・プレゼンは、自分にとってどちらに近いですか？",
    options: [
      { text: "相手と一緒に未来を動かす場", axis: "closer", scores: { E: 3 } },
      { text: "相手の心と行動をつくる対話の場", axis: "closer", scores: { E: 3 } },
      { text: "自分の考えをきちんと説明する場", axis: "speaker", scores: { A: 3 } }
    ]
  },
  {
    text: "提案の途中で相手が首をかしげたら？",
    options: [
      { text: "いま何が気になったかを聞き、会話の焦点を合わせる", axis: "closer", scores: { E: 3 } },
      { text: "相手の本音を引き出し、その点をきちんと説明する", axis: "closer", scores: { E: 3 } },
      { text: "説明のテンポを上げて、最後まで全体像を伝える", axis: "speaker", scores: { C: 3 } }
    ]
  },
  {
    text: "大事な一言を言う直前、起こりやすいことは？",
    options: [
      { text: "相手の表情を見て、必要なら短く言い切る", axis: "closer", scores: { E: 3 } },
      { text: "相手の動揺や迷いを見極めてから、言葉を発する", axis: "closer", scores: { E: 3 } },
      { text: "説明を足して、相手の納得を待つ", axis: "speaker", scores: { A: 2, C: 1 } }
    ]
  },
  {
    text: "自分の話が長くなっていると気づいたら？",
    options: [
      { text: "いったん区切り、相手に確認を入れる", axis: "closer", scores: { E: 3 } },
      { text: "相手がついてきているか、表情で判断してペースを調整する", axis: "closer", scores: { E: 3 } },
      { text: "重要な情報が抜けないよう、資料に沿って続ける", axis: "speaker", scores: { D: 3 } }
    ]
  },
  {
    text: "商談で資料を使うとき、近いのは？",
    options: [
      { text: "相手の関心に合わせて、必要なページだけ使いたい", axis: "closer", scores: { E: 3 } },
      { text: "相手の反応を見て、説明順序や深さを変える", axis: "closer", scores: { E: 3 } },
      { text: "資料がないと、話の流れが不安定になる", axis: "speaker", scores: { B: 2, D: 1 } }
    ]
  },
  {
    text: "相手から鋭い質問を受けたときは？",
    options: [
      { text: "質問の背景を確認してから、答えを絞る", axis: "closer", scores: { E: 3 } },
      { text: "相手の本当の狙いを感じ取って、短く、的確に答える", axis: "closer", scores: { E: 3 } },
      { text: "焦って、聞かれたこと以上に説明してしまう", axis: "speaker", scores: { C: 2, B: 1 } }
    ]
  },
  {
    text: "プレゼンの声や表情について近いのは？",
    options: [
      { text: "声の温度、表情、間を使って印象をつくる", axis: "closer", scores: { E: 3 } },
      { text: "相手の反応に合わせて、声のトーンや表情を調整する", axis: "closer", scores: { E: 3 } },
      { text: "見られていると思うと、少し表現が小さくなる", axis: "speaker", scores: { B: 3 } }
    ]
  },
  {
    text: "場を盛り上げることについて、近いのは？",
    options: [
      { text: "例え話やユーモアで、相手を引き込みたい", axis: "closer", scores: { E: 3 } },
      { text: "相手の心を掴むために、共感や驚きを織り交ぜる", axis: "closer", scores: { E: 3 } },
      { text: "盛り上げようとして、自分だけ話しすぎることがある", axis: "speaker", scores: { C: 3 } }
    ]
  },
  {
    text: "商談後に振り返ると、よく感じるのは？",
    options: [
      { text: "もっと正確に説明できたはずだと思う", axis: "speaker", scores: { A: 3 } },
      { text: "相手が動いた理由を振り返り、次にも使える型として整理する", axis: "closer", scores: { E: 3 } },
      { text: "空気に合わせたつもりだが、再現性には少し不安が残る", axis: "speaker", scores: { C: 1, D: 2 } }
    ]
  },
  {
    text: "お客様に決断を促す場面で近いのは？",
    options: [
      { text: "背中を押したいが、強く言うのは少し怖い", axis: "speaker", scores: { B: 3 } },
      { text: "選択肢と理由を示し、次の行動を明確にする", axis: "closer", scores: { E: 3 } },
      { text: "判断材料を増やせば、自然に決めてくれると思う", axis: "speaker", scores: { A: 2, D: 1 } }
    ]
  },
  {
    text: "自分の表現力をさらに伸ばすなら、今いちばん必要なのは？",
    options: [
      { text: "正確さや分かりやすさを高めること", axis: "speaker", scores: { A: 3 } },
      { text: "照れや緊張を手放し、言い切れるようになること", axis: "speaker", scores: { B: 3 } },
      { text: "緩急、間、言い切り、キャッチボールをさらに磨くこと", axis: "closer", scores: { E: 3 } }
    ]
  }
];

const results = {
  A: {
    name: "Aタイプ：正しさ優先スピーカー型",
    summary: "説明力や真面目さはある一方で、相手を本気にさせる前に「理解させること」へ意識が寄りやすいタイプです。",
    feature: "正確に伝える力、準備する力、筋道立てて説明する力があります。商品理解や資料説明では信頼されやすく、丁寧な印象を残せます。",
    challenge: "正しいことを伝えているのに、相手の反応が薄い。説明はできているのに、最後の決断につながらない。そんな場面が起きやすくなります。",
    focus: ["相手の反応を見る力", "間を取る力", "本音を引き出す質問力", "説明を相手の未来に結びつける力"],
    personalCta: "説明量を増やす前に、相手の反応を読む練習から始める",
    businessCta: "説明型営業から提案型営業へ変える商談ロールプレイ研修を相談する"
  },
  B: {
    name: "Bタイプ：照れ・緊張ブレーキ型",
    summary: "本来の魅力や熱量があるのに、見られる意識や嫌われたくない気持ちで表現が小さくなりやすいタイプです。",
    feature: "相手への配慮があり、押しつけがましくならない安心感があります。丁寧さや誠実さが伝わるため、関係構築の土台はあります。",
    challenge: "大事な場面ほど声が弱くなる、言い切れない、沈黙に耐えられないなど、クロージング直前でブレーキがかかりやすい傾向があります。",
    focus: ["照れを手放すこと", "リラックスした姿勢と表情", "必要な一言を言い切る力", "沈黙を相手の思考時間として待つ力"],
    personalCta: "嫌われない話し方から、信頼される言い切り方へ切り替える練習を始める",
    businessCta: "若手・中堅営業のクロージング不安を減らす実践研修を相談する"
  },
  C: {
    name: "Cタイプ：一人で踊る説明型",
    summary: "相手を巻き込む前に、自分のペースで話し続けたり、前に進めることを急ぎやすいタイプです。",
    feature: "話すエネルギーがあり、準備した内容をしっかり届けようとする姿勢があります。場を止めずに進める力もあります。",
    challenge: "相手の反応が薄いとさらに説明を足し、沈黙を埋め、結果として相手が考える余白を奪ってしまうことがあります。",
    focus: ["相手の表情を観察する力", "問いかけで巻き込む力", "話すスピードの変化", "沈黙を恐れず待つ力"],
    personalCta: "話し切る力に、相手を巻き込む問いを加える練習を始める",
    businessCta: "商談中の質問力と対話設計を高める営業研修を相談する"
  },
  D: {
    name: "Dタイプ：頭で話す情報提供型",
    summary: "言葉は正しいのに、腹からの言葉になりきらず、相手の腹に落ちにくいタイプです。",
    feature: "情報整理、要点把握、論理的な説明に強みがあります。商品説明や導入背景の共有では、安定した品質を出しやすいタイプです。",
    challenge: "情報としては伝わっても、相手の感情や未来像が動きにくいことがあります。先生っぽさや資料読みの印象が出ると、距離が生まれます。",
    focus: ["声の温度", "表情と視線", "自分の言葉で語る力", "相手の未来を描くストーリー化"],
    personalCta: "正しい説明を、自分の言葉で届く表現へ変える練習を始める",
    businessCta: "プレゼンの情報提供感を減らし、納得と行動を生む研修を相談する"
  },
  E: {
    name: "Eタイプ：相手を動かすクローザー型",
    summary: "単に説明するのではなく、相手の反応を見ながら本気度を高め、行動を促す表現ができているタイプです。",
    feature: "相手の迷いや不安を受け止め、必要な場面で言い切る力があります。声の温度、間、表情、問いかけを使い、商談を未来へ進める感覚があります。",
    challenge: "高い土台があります。次の課題は、どんな相手・どんな場面でも再現できるように、自分の表現を客観視して型にすることです。",
    focus: ["心・技・体の安定", "緩急と間の再現性", "言い切りの精度", "相手を巻き込むキャッチボール", "ロールプレイや動画分析による客観視"],
    personalCta: "今ある表現力を、どんな商談でも再現できる型へ磨き込む",
    businessCta: "成果を出す営業の表現をチームで再現する研修を相談する"
  }
};

const intro = document.getElementById("intro");
const quiz = document.getElementById("quiz");
const result = document.getElementById("result");
const startButton = document.getElementById("startButton");
const backButton = document.getElementById("backButton");
const restartButton = document.getElementById("restartButton");
const questionCounter = document.getElementById("questionCounter");
const questionText = document.getElementById("questionText");
const progressBar = document.getElementById("progressBar");
const choiceButtons = [
  document.getElementById("choiceA"),
  document.getElementById("choiceB"),
  document.getElementById("choiceC")
];

let currentIndex = 0;
let answers = [];
let displayedOptions = [];

function shuffleOptions(options) {
  return options
    .map((option) => ({ option, sort: Math.random() }))
    .sort((left, right) => left.sort - right.sort)
    .map(({ option }) => option);
}

function showScreen(screen) {
  intro.classList.toggle("hidden", screen !== "intro");
  quiz.classList.toggle("hidden", screen !== "quiz");
  result.classList.toggle("hidden", screen !== "result");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderQuestion() {
  const question = questions[currentIndex];
  const progress = (currentIndex / questions.length) * 100;
  const options = displayedOptions[currentIndex];

  questionCounter.textContent = `Question ${currentIndex + 1} / ${questions.length}`;
  questionText.textContent = question.text;
  progressBar.style.width = `${progress}%`;
  backButton.disabled = currentIndex === 0;

  choiceButtons.forEach((button, index) => {
    const option = options[index];
    button.textContent = option.text;
    button.dataset.label = String.fromCharCode(65 + index);
    button.disabled = false;
  });
}

function addScores(total, scoreSet) {
  Object.entries(scoreSet).forEach(([type, point]) => {
    total[type] += point;
  });
}

function calculateScores() {
  const typeScores = { A: 0, B: 0, C: 0, D: 0, E: 0 };
  let speaker = 0;
  let closer = 0;

  answers.forEach((answer) => {
    addScores(typeScores, answer.scores);
    if (answer.axis === "closer") {
      closer += 1;
    } else {
      speaker += 1;
    }
  });

  return { typeScores, speaker, closer };
}

function calculateResultType(typeScores, speaker, closer) {
  // Eタイプ：closer >= 12 && E点 >= 36 で判定（条件を緩和）
  if (closer >= 12 && typeScores.E >= 36) return "E";
  
  // Bタイプ：B点 >= 18 で判定（条件を厳格化）
  if (typeScores.B >= 18) return "B";

  // 優先度をE優先に変更して、スコア最大値で判定
  const priority = ["E", "D", "C", "B", "A"];
  return priority.reduce((best, type) => {
    if (typeScores[type] > typeScores[best]) return type;
    return best;
  }, "E");
}

function renderResult() {
  const scores = calculateScores();
  const type = calculateResultType(scores.typeScores, scores.speaker, scores.closer);
  const data = results[type];
  const focusList = document.getElementById("resultFocus");

  document.getElementById("resultType").textContent = data.name;
  document.getElementById("resultSummary").textContent = data.summary;
  document.getElementById("speakerCount").textContent = `${scores.speaker}/${questions.length}`;
  document.getElementById("closerCount").textContent = `${scores.closer}/${questions.length}`;
  document.getElementById("resultFeature").textContent = data.feature;
  document.getElementById("resultChallenge").textContent = data.challenge;
  document.getElementById("personalCtaText").textContent = data.personalCta;
  document.getElementById("businessCtaText").textContent = data.businessCta;
  document.getElementById("personalCta").href = "personal.html";
  document.getElementById("businessCta").href = "company.html";

  focusList.innerHTML = "";
  data.focus.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    focusList.appendChild(li);
  });

  progressBar.style.width = "100%";
  showScreen("result");
}

function prepareQuiz() {
  currentIndex = 0;
  answers = [];
  displayedOptions = questions.map((question) => shuffleOptions(question.options));
  renderQuestion();
  showScreen("quiz");
}

function chooseAnswer(optionIndex) {
  answers[currentIndex] = displayedOptions[currentIndex][optionIndex];

  if (currentIndex === questions.length - 1) {
    renderResult();
    return;
  }

  currentIndex += 1;
  renderQuestion();
}

startButton.addEventListener("click", prepareQuiz);

choiceButtons.forEach((button, index) => {
  button.addEventListener("click", () => chooseAnswer(index));
});

backButton.addEventListener("click", () => {
  if (currentIndex === 0) return;
  currentIndex -= 1;
  renderQuestion();
});

restartButton.addEventListener("click", prepareQuiz);

/**
 * テスト用：1000回のランダム回答をシミュレーション
 * A〜Eの出現回数をコンソールに表示
 */
function runDiagnosisSimulation(iterations = 1000) {
  const resultCounts = { A: 0, B: 0, C: 0, D: 0, E: 0 };
  
  for (let i = 0; i < iterations; i++) {
    // ランダムな回答を生成
    const simulatedAnswers = questions.map((question) => {
      const randomIndex = Math.floor(Math.random() * question.options.length);
      return question.options[randomIndex];
    });
    
    // スコア計算
    const typeScores = { A: 0, B: 0, C: 0, D: 0, E: 0 };
    let speaker = 0;
    let closer = 0;
    
    simulatedAnswers.forEach((answer) => {
      addScores(typeScores, answer.scores);
      if (answer.axis === "closer") {
        closer += 1;
      } else {
        speaker += 1;
      }
    });
    
    // 診断タイプを判定
    const type = calculateResultType(typeScores, speaker, closer);
    resultCounts[type]++;
  }
  
  // コンソール出力
  console.log("====================================================");
  console.log("🔬 人を動かす表現力診断 - シミュレーション結果");
  console.log("====================================================");
  console.log(`📊 総シミュレーション回数: ${iterations} 回`);
  console.log("----------------------------------------------------");
  
  const results = [];
  Object.keys(resultCounts)
    .sort()
    .forEach((type) => {
      const count = resultCounts[type];
      const percentage = ((count / iterations) * 100).toFixed(1);
      const bar = "█".repeat(Math.round(percentage / 2));
      console.log(`${type}タイプ: ${String(count).padStart(4)} 回 (${String(percentage).padStart(5)}%) ${bar}`);
      results.push({ type, count, percentage: parseFloat(percentage) });
    });
  
  console.log("----------------------------------------------------");
  const targetPercentage = 20;
  const isBalanced = results.every(
    (r) => Math.abs(r.percentage - targetPercentage) <= 5
  );
  console.log(`✅ 均等分布判定: ${isBalanced ? "良好 (各タイプ ±5% 以内)" : "やや偏差あり"}`);
  console.log("====================================================\n");
  
  return resultCounts;
}

/**
 * テスト用：各タイプ寄りの回答パターンでテスト
 * 期待タイプと実際の診断タイプが一致するか確認
 */
function testTypeSpecificAnswers() {
  console.log("\n====================================================");
  console.log("🧪 タイプ別回答パターンテスト");
  console.log("====================================================");
  
  const types = ["A", "B", "C", "D", "E"];
  const testResults = [];
  
  types.forEach((targetType) => {
    // そのタイプ寄りの回答を生成
    const biasedAnswers = questions.map((question) => {
      // 各選択肢でそのタイプのスコアを確認
      const optionsWithScore = question.options.map((option, index) => ({
        index,
        option,
        score: option.scores[targetType] || 0
      }));
      
      // そのタイプで最高スコアの選択肢を選ぶ
      const bestOption = optionsWithScore.reduce((best, current) => {
        return current.score > best.score ? current : best;
      });
      
      return bestOption.option;
    });
    
    // スコア計算
    const typeScores = { A: 0, B: 0, C: 0, D: 0, E: 0 };
    let speaker = 0;
    let closer = 0;
    
    biasedAnswers.forEach((answer) => {
      addScores(typeScores, answer.scores);
      if (answer.axis === "closer") {
        closer += 1;
      } else {
        speaker += 1;
      }
    });
    
    // 診断タイプを判定
    const resultType = calculateResultType(typeScores, speaker, closer);
    const isMatch = targetType === resultType;
    
    // 結果を記録
    testResults.push({
      targetType,
      resultType,
      isMatch,
      scores: typeScores,
      speaker,
      closer
    });
    
    // コンソール出力
    const statusEmoji = isMatch ? "✅" : "❌";
    console.log(`\n${statusEmoji} ${targetType}型回答パターン → 診断結果: ${resultType}型`);
    console.log(`   期待: ${targetType}型 / 実際: ${resultType}型`);
    console.log(`   スコア: A=${typeScores.A}, B=${typeScores.B}, C=${typeScores.C}, D=${typeScores.D}, E=${typeScores.E}`);
    console.log(`   軸: Speaker=${speaker}, Closer=${closer}`);
  });
  
  console.log("\n----------------------------------------------------");
  console.log("📊 テスト結果サマリー");
  console.log("----------------------------------------------------");
  
  const successCount = testResults.filter((r) => r.isMatch).length;
  const totalCount = testResults.length;
  const successRate = ((successCount / totalCount) * 100).toFixed(1);
  
  testResults.forEach((result) => {
    const status = result.isMatch ? "✅ 成功" : "❌ 失敗";
    console.log(`${status}: ${result.targetType}型 → ${result.resultType}型`);
  });
  
  console.log("----------------------------------------------------");
  console.log(`成功率: ${successCount}/${totalCount} (${successRate}%)`);
  console.log("====================================================\n");
  
  return testResults;
}

// ページロード完了後に自動実行
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => {
    console.log("📋 診断システム初期化完了 - テスト開始\n");
    runDiagnosisSimulation(1000);
    testTypeSpecificAnswers();
  });
} else {
  console.log("📋 診断システム初期化完了 - テスト開始\n");
  runDiagnosisSimulation(1000);
  testTypeSpecificAnswers();
}
