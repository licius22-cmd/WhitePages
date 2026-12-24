const questions = [
  ['Which age group are you in?', '20–29','30–39','40–49','50–59','60–69','70+'],
  ['What would you most like to focus on?', 'Feeling more confident','Making time for connection','Unwinding after a busy day','Building a consistent routine'],
  ['What tends to get in the way?', 'A packed schedule','Overthinking','Too many distractions','Not knowing where to start'],
  ['How often do you find it hard to switch off?', 'Most days','A few days a week','Occasionally','Rarely'],
  ['When did you last set time aside for yourself?', 'Today','Earlier this week','More than a week ago','I’m not sure'],
  ['What would you like to make time for?', 'A quiet walk','A conversation without phones','A few minutes of stretching','Writing down my thoughts','Listening to music'],
  ['Who would you like to spend that time with?', 'Just myself','My partner','A friend or family member','It depends on the day'],
  ['How much room is there for connection in your week?', 'Less than I’d like','Some, but it varies','I’m happy with the balance'],
  ['What have you tried before?', 'Setting reminders','Changing my evening routine','Planning time with someone','Nothing yet'],
  ['Which part of the day works best for you?', 'Morning','Midday','Evening'],
  ['How much time can you comfortably set aside?', '5 minutes','10 minutes','15 minutes','30 minutes'],
  ['How often would you like to start?', 'Once this week','Three times this week','Every day this week']
];
let step=0;
const answers=[];
const stage=document.querySelector('#stage');
const multi=5;
function plan(){
  const value=i=>questions[i][answers[i]+1];
  const ideas=answers[multi].map(i=>questions[multi][i+1]);
  const tip=['Put a short break on your calendar before the week fills up.', 'Pick one activity in advance so you can start without deciding in the moment.', 'Silence notifications for the time you set aside.', 'Begin with the first item on your list.'][answers[2]];
  const company=['Choose a place where you can have some time to yourself.', 'Ask your partner which activity sounds good to share.', 'Invite someone close to you to join you.', 'Keep it flexible and decide on the day.'][answers[6]];
  return `<h1 tabindex="-1">Your weekly plan</h1>
    <div class="panel"><p><strong>${value(1)}</strong></p>
    <p>${value(9)} · ${value(10)} · ${value(11)}</p>
    <ul>${ideas.map(item=>'<li>'+item+'</li>').join('')}</ul>
    <p>${tip} ${company}</p></div>
    <div class="panel offer"><p><strong>HoneyBoost gummies</strong></p>
    <p>Optional affiliate offer. We may earn a commission on purchases. Everyone sees the same offer.</p>
    <a class="next" href="honey-boost/index.html">View HoneyBoost packages →</a></div>
    <button id="reset">Start over</button>`;
}
function render(){
  const done=step===questions.length;
  const [title,...choices]=questions[step]||[];
  const multiple=step===multi;
  const selected=multiple?(answers[step]??=[]):[];
  stage.innerHTML=`<progress value="${Math.min(step+1,questions.length)}" max="${questions.length}" aria-label="Quiz progress"></progress>
    <button id="back" aria-label="Go back" ${step?'':'hidden'}>←</button>`+
    (done?plan():`<h1 tabindex="-1">${title}</h1>
      ${multiple?'<p class="hint">Select one or more.</p>':''}
      <div class="options ${step===0?'age':multiple?'multi':''}">
      ${choices.map((choice,i)=>`<button aria-pressed="${multiple?selected.includes(i):answers[step]===i}">${choice}${step===0?'<span>years old</span>':''}</button>`).join('')}</div>
      ${multiple?'<button class="next" id="next" '+(selected.length?'':'disabled')+'>Continue →</button>':''}`);
  stage.querySelector('#back').onclick=()=>{if(step){step--;render()}};
  if(done)stage.querySelector('#reset').onclick=()=>{answers.length=0;step=0;render()};
  const next=stage.querySelector('#next');
  if(next)next.onclick=()=>{step++;render()};
  stage.querySelectorAll('.options button').forEach((button,i)=>{
    button.onclick=()=>{
      if(multiple){
        if(selected.includes(i))selected.splice(selected.indexOf(i),1);
        else selected.push(i);
        button.setAttribute('aria-pressed',selected.includes(i));
        next.disabled=!selected.length;
      }else{answers[step++]=i;render()}
    };
  });
  stage.querySelector('h1').focus({preventScroll:true});
  window.scrollTo(0,0);
}
render();
