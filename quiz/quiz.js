const questions = [
  ['What would you like to make more time for?', 'A quiet moment', 'A little movement', 'Planning my day'],
  ['When do you usually have a few minutes to yourself?', 'In the morning', 'Around midday', 'In the evening'],
  ['How much time could you set aside?', '2 minutes', '5 minutes', '10 minutes'],
  ['Where would you prefer to start?', 'At home', 'Outdoors', 'At my desk'],
  ['How much structure works for you?', 'A fixed time each day', 'A flexible time window', 'Whenever a chance comes up'],
  ['What would help you remember?', 'A phone reminder', 'A handwritten note', 'A cue from an existing habit'],
  ['Which everyday moment would make a good cue?', 'After brushing my teeth', 'After a meal', 'After putting down my phone'],
  ['What usually gets in the way?', 'A busy schedule', 'Distractions', 'Trying to do too much'],
  ['Who would you like to involve?', 'Just me', 'A friend', 'Someone in my household'],
  ['How would you like to track it?', 'Mark a calendar', 'Write a short note', 'Skip tracking'],
  ['What feels like a realistic first week?', 'One day', 'Three days', 'Every day'],
  ['When would you like to begin?', 'Today', 'Tomorrow', 'Next week']
];
const answers = [];
const stage = document.querySelector('#stage');
let step = 0;
function plan(){
  const pick = (...values) => values[answers[pick.index++]];
  pick.index = 0;
  const activity = pick('take a quiet break','move at a comfortable pace','write down your priorities');
  const time = pick('in the morning','around midday','in the evening');
  const duration = pick('two','five','ten');
  const place = pick('at home','outdoors','at your desk');
  const timing = pick('Choose a regular time.', 'Leave room to shift the time.', 'Use the first opening you get.');
  const reminder = pick('Set a phone reminder','Leave a note where you’ll see it','Start right');
  const cue = pick('after brushing your teeth','after a meal','after putting down your phone');
  const tip = pick('On busy days, try one minute.', 'Mute notifications while you do it.', 'Stick to this one activity for now.');
  const company = pick('Keep this time for yourself.', 'Invite a friend to join you.', 'Invite someone at home to join you.');
  const track = pick('Mark each day on a calendar.', 'Jot down how it went.', 'No need to keep a log.');
  const frequency = pick('once','on three days','every day');
  const start = pick('today','tomorrow','next week');
  return `<h1 tabindex="-1">Your first week</h1>
    <p>Starting ${start}, ${activity} ${place} for ${duration} minutes ${time}. Try it ${frequency} in your first week.</p>
    <p>${timing} ${reminder} ${cue}. ${tip}</p>
    <p>${company} ${track}</p>
    <button id="reset">Start over</button>
    <div class="offer"><strong>Optional affiliate offer</strong><p>We may earn a commission on purchases. This offer is the same for everyone.</p>
    <a href="honey-boost/index.html">View HoneyBoost gummies →</a></div>`;
}
function render(){
  const done = step === questions.length;
  const [question,...choices] = questions[step] || [];
  const number = Math.min(step+1,questions.length);
  stage.innerHTML = `<div class="top"><button id="back" ${step?'':'hidden'}>← Back</button><span>${number} / ${questions.length}</span></div>
    <progress value="${number}" max="${questions.length}" aria-label="Quiz progress"></progress>` +
    (done ? plan() : `<h1 tabindex="-1">${question}</h1><div class="options">${choices.map((choice,i)=>`<button aria-pressed="${answers[step]===i}"><span>${choice}</span><span aria-hidden="true">›</span></button>`).join('')}</div>`);
  stage.querySelector('#back').onclick=()=>{if(step){step--;render()}};
  if(done) stage.querySelector('#reset').onclick=()=>{answers.length=0;step=0;render()};
  stage.querySelectorAll('.options button').forEach((button,i)=>{
    button.onclick=()=>{answers[step++]=i;render()};
  });
  stage.querySelector('h1').focus({preventScroll:true});
  window.scrollTo(0,0);
}
render();
