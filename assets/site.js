/* Shared header, footer and helpers for every TownMingle page */
(function(){
  const C = window.TM_CONFIG || {};
  const page = document.body.dataset.page || '';
  const nav = [
    ['/', 'Home', 'home'],
    ['/tracker.html', 'Project tracker', 'tracker'],
    ['/gear.html', 'Safety & security gear', 'gear'],
    ['/jobs.html', 'Jobs', 'jobs'],
    ['/directory.html', 'Contractor directory', 'directory'],
    ['/living.html', 'Living near the sites', 'living'],
    ['/events.html', 'Off the clock', 'events'],
    ['/advertise.html', 'Advertise', 'advertise']
  ];

  const header = `
  <div class="topline">Virginia · Data Center Corridor: projects, gear, jobs &amp; local services</div>
  <header class="wrap masthead">
    <a class="logo" href="/" aria-label="TownMingle home">Town<span>Mingle</span><small>Data Center Corridor · Virginia</small></a>
    <div class="head-cta">
      <a class="btn line sm" href="/tracker.html#alerts">Get alerts</a>
      <a class="btn sm" href="/advertise.html">List your business</a>
    </div>
  </header>
  <nav class="mainnav" aria-label="Main"><div class="wrap">
    ${nav.map(([h,t,k])=>`<a href="${h}"${k===page?' aria-current="page"':''}>${t}</a>`).join('')}
  </div></nav>`;

  const footer = `
  <footer class="site"><div class="wrap">
    <div class="foot-grid">
      <div>
        <a class="logo" href="/" style="color:#fbf1e2">Town<span>Mingle</span></a>
        <p style="margin-top:12px;max-width:320px">An independent guide to Virginia's data center corridor, for the workers, businesses and neighbors around it.</p>
        <form class="inline-form" data-signup="footer"><input type="email" required placeholder="Email for weekly alerts" aria-label="Email"><button class="btn sm">Sign up</button></form>
      </div>
      <div><h4>Explore</h4><ul>
        <li><a href="/tracker.html">Project tracker</a></li><li><a href="/gear.html">Gear guides</a></li>
        <li><a href="/jobs.html">Jobs</a></li><li><a href="/living.html">Living near the sites</a></li></ul></div>
      <div><h4>For business</h4><ul>
        <li><a href="/directory.html">Contractor directory</a></li><li><a href="/advertise.html">Advertise &amp; sponsor</a></li>
        <li><a href="/jobs.html#post">Post a job</a></li><li><a href="/advertise.html#contact">Contact sales</a></li></ul></div>
      <div><h4>About</h4><ul>
        <li><a href="/about.html">About TownMingle</a></li><li><a href="/about.html#disclosure">Affiliate disclosure</a></li>
        <li><a href="/about.html#privacy">Privacy</a></li><li><a href="/about.html#safety">Safety disclaimer</a></li></ul></div>
    </div>
    <div class="foot-legal">© ${new Date().getFullYear()} TownMingle. As an Amazon Associate, TownMingle earns from qualifying purchases. Sponsored placements are always labeled. Gear guides are general shopping information, not safety training or compliance advice. Project details come from public sources and can change. Confirm with the county or developer.</div>
  </div></footer>
  <div class="toast" id="toast" role="status"></div>`;

  document.body.insertAdjacentHTML('afterbegin', header);
  document.body.insertAdjacentHTML('beforeend', footer);

  const TM = window.TM = {
    esc: s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),
    toast(t){const el=document.getElementById('toast');el.textContent=t;el.style.display='block';clearTimeout(TM._t);TM._t=setTimeout(()=>el.style.display='none',3500)},
    amazon(q){const b='https://www.amazon.com/s?k='+encodeURIComponent(q);return C.amazonTag?b+'&tag='+encodeURIComponent(C.amazonTag):b},
    mail(subject, lines){location.href='mailto:'+C.contactEmail+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(lines.join('\n'))},
    price(k){return C.prices && C.prices[k] != null ? '$'+C.prices[k] : ''},
    /* Buy button: goes to Stripe if a payment link is set, otherwise opens an email request */
    buy(product, label){
      const link = C.stripe && C.stripe[product];
      if (link) { location.href = link; return; }
      TM.mail('Order request: '+label, ['I would like: '+label, 'Business name:', 'Website:', 'Phone:', '', 'Please send me a payment link.']);
    },
    statusClass:{build:'s-build',plan:'s-plan',pause:'s-pause',dead:'s-dead',policy:'s-policy'},
    statusName:{build:'Under construction / operating',plan:'Planned / approved',pause:'Paused / under review',dead:'Cancelled',policy:'Policy watch'}
  };

  /* email sign-up forms anywhere on the site */
  document.addEventListener('submit', e => {
    const f = e.target.closest('[data-signup]'); if (!f) return;
    e.preventDefault();
    const email = f.querySelector('input[type=email]').value;
    const extra = [...f.querySelectorAll('[data-field]')].map(x => x.dataset.field + ': ' + x.value);
    TM.mail('Corridor alerts sign-up', ['Please add me to TownMingle alerts.', 'Email: ' + email, ...extra]);
  });
  /* buy buttons: <button data-buy="jobPost" data-label="One job post"> */
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-buy]'); if (!b) return;
    e.preventDefault(); TM.buy(b.dataset.buy, b.dataset.label || b.dataset.buy);
  });
  /* fill prices: <span data-price="jobPost"></span> */
  document.querySelectorAll('[data-price]').forEach(el => el.textContent = TM.price(el.dataset.price));
  document.querySelectorAll('[data-checked]').forEach(el => el.textContent = C.lastChecked || '');
})();
