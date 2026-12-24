// One entry per verified offer: { kit, price, shipping, terms, url }. Use formatted amounts with currency.
const offers = [];
const container = document.querySelector('#offers');
for (const offer of offers) {
  const {kit,price,shipping,terms,url} = offer;
  if (![kit, price, shipping, terms, url].every(value => typeof value === 'string' && value.trim())) continue;
  if (!URL.canParse(url) || new URL(url).protocol !== 'https:') continue;
  if (!container.querySelector('.offer')) container.replaceChildren();
  const card = document.createElement('div');
  card.className = 'offer';
  const label = document.createElement('strong');
  label.textContent = kit + ' · ' + price;
  const link = document.createElement('a');
  link.href = url;
  link.rel = 'sponsored noreferrer';
  link.className = 'primary';
  link.textContent = 'Continue to checkout →';
  card.append(label, shipping + ' · ' + terms, link);
  container.append(card);
}
