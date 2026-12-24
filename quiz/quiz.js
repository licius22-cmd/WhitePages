const questions = [
  ["The basics", "What does erectile dysfunction (ED) mean?",
    ["A change in sexual interest", "Difficulty getting or keeping an erection firm enough for sex", "A drop in testosterone levels"], 1,
    "ED describes a difficulty with erections. Sexual interest and hormone levels are separate issues that a clinician may also ask about."],
  ["The basics", "Why might a clinician ask about blood pressure during an ED visit?",
    ["Blood vessels help supply the flow needed for an erection", "Blood pressure measures sexual interest", "One reading can identify the cause of ED"], 0,
    "High blood pressure can affect blood vessels. A reading gives a clinician one clue alongside medical history and other findings."],
  ["The basics", "Which statement about aging and ED is accurate?",
    ["ED is inevitable after 60", "Younger adults cannot experience ED", "ED becomes more common with age but can be treated"], 2,
    "ED can occur at different ages. Ongoing changes are worth discussing with a clinician at any age."],
  ["Everyday health", "How can diabetes contribute to erection difficulties?",
    ["Only through changes in appetite", "By affecting nerves and blood vessels", "Only when blood sugar is low"], 1,
    "Both nerve signals and blood flow play a role in erections. Diabetes can affect both over time."],
  ["Everyday health", "What role can stress play in ED?",
    ["Stress can contribute alongside physical factors", "Stress rules out physical causes", "Stress affects desire alone"], 0,
    "Anxiety about an erection can make the next experience more stressful. Counseling may help address that cycle alongside medical care."],
  ["Everyday health", "Which activity fits a typical plan to support cardiovascular health?",
    ["One intense workout every month", "Stretching once a week alone", "Brisk walking for 30 minutes on five days a week"], 2,
    "That adds up to 150 minutes of moderate activity. A clinician can help adapt the goal to individual abilities and health conditions."],
  ["Everyday health", "Why is quitting smoking part of some ED care plans?",
    ["It replaces the need for medical evaluation", "Smoking can damage blood vessels and limit blood flow", "It guarantees an immediate change"], 1,
    "Smoking can affect circulation throughout the body. Support from a health professional can make quitting easier."],
  ["Getting care", "Erection difficulties begin after a prescription change. What is the safest first step?",
    ["Ask the prescriber to review the timing and dose", "Skip the medicine on weekends", "Cut the dose in half at home"], 0,
    "Some medicines can contribute to ED. Keep taking prescribed medication as directed until the prescriber advises a change."],
  ["Getting care", "What information is useful at a first appointment for recurring ED?",
    ["Only the most recent episode", "Only a family history of ED", "When changes began, how often they occur and all medicines used"], 2,
    "A short timeline and a list of prescriptions, over-the-counter medicines and supplements can help guide the conversation."],
  ["Getting care", "What guides the choice between ED treatments?",
    ["Age alone", "Possible causes, other medicines and personal preferences", "The treatment with the most online reviews"], 1,
    "Depending on the cause, options can include counseling, lifestyle changes, prescription medicines or devices. A clinician can explain the trade-offs."],
  ["Product safety", "What does the word “natural” establish about a product marketed for ED?",
    ["Very little about safety or effectiveness", "That it is safe alongside heart medicines", "That its effects have been clinically proven"], 0,
    "Some products sold for sexual enhancement have contained hidden drug ingredients. These can interact dangerously with nitrate medicines."],
  ["Product safety", "What is the best next step before trying a supplement alongside prescription medicine?",
    ["Check whether a friend has tried it", "Take the products a few hours apart", "Review the label and medication list with a pharmacist or clinician"], 2,
    "Spacing doses apart may still allow interactions. Ask about risks and evidence for the specific product before taking it."]
];
const stage = document.querySelector('#stage');
let step = 0;
const answers = [];
function render() {
  const total = questions.length;
  const done = step === total;
  const [topic, title, options, key, explanation] = questions[step] || [];
  const choice = answers[step];
  const score = questions.filter((q,i)=>answers[i] === q[3]).length;
  stage.innerHTML = '<div class="line"><small>' + (done ? 'Quiz complete' : topic) + '</small><strong>' + (done ? total : step+1) + ' / ' + total + '</strong></div>' +
    '<div class="meter" aria-hidden="true">' + questions.map((_,i)=>'<i class="'+(i<=step?'lit':'')+'"></i>').join('')+'</div>' +
    (done ? `<h1 tabindex="-1">${score} of ${total} correct</h1>
    <p>This score reflects your knowledge of ED. It says nothing about your health or need for treatment.</p>
    <details><summary>Review your answers</summary>${questions.map(([t,q,o,k,e],i)=>`<p><strong>${i+1}. ${q}</strong><br>Your answer — ${o[answers[i]]}<br>${answers[i]===k?'Correct.':'Correct answer — '+o[k]+'.'} ${e}</p>`).join('')}</details>
    <div class="note"><small>Product information</small><p>Honey Boost is featured in this guide. Your score does not indicate that you should use it.</p>
    <a class="primary" href="honey-boost/index.html">Explore Honey Boost →</a></div><button id="restart">Retake quiz</button>` :
    `<h1 tabindex="-1">${title}</h1>
    <div class="options">${options.map((o,i)=>`<button data-index="${i}" aria-pressed="${choice===i}" ${choice===undefined?'':'aria-disabled="true"'} class="${choice===undefined?'':i===key?'right':choice===i?'miss':''}"><b>${'ABC'[i]}</b>${o}</button>`).join('')}</div>
    <div role="status" id="feedback"></div>
    <div class="actions"><button id="back" ${step?'':'disabled'}>← Back</button><button class="primary" id="next" disabled>${step===total-1?'See results':'Continue'} →</button></div>
    <div class="privacy">Answers stay in this tab. No sign-up required.</div>`);
  if(done) {
    document.querySelector('#restart').onclick=()=>{answers.length=0;step=0;render()};
  } else {
    const next = stage.querySelector('#next');
    const buttons = stage.querySelectorAll('[data-index]');
    function reveal(i) {
      buttons.forEach((b,j)=>{
        b.setAttribute('aria-pressed',i===j);
        b.setAttribute('aria-disabled',true);
        b.className=j===key?'right':j===i?'miss':'';
      });
      stage.querySelector('#feedback').innerHTML='<strong>'+(i===key?'Correct.':'The answer is '+ 'ABC'[key]+'.')+'</strong> '+explanation;
      next.disabled=false;
    }
    buttons.forEach((b,i)=>b.onclick=()=>{
      if(answers[step]!==undefined)return;
      answers[step]=i;
      reveal(i);
      next.focus({preventScroll:true});
      next.scrollIntoView({block:'nearest'});
    });
    if(choice!==undefined)reveal(choice);
    next.onclick=()=>{step++;render()};
    stage.querySelector('#back').onclick=()=>{step--;render()};
  }
  if(step || answers.length) {
    stage.querySelector('h1').focus({preventScroll:true});
    stage.scrollIntoView({block:'start'});
  }
}
render();
