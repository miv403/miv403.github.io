class SiteNav extends HTMLElement {
  connectedCallback() {
    const lang = this.getAttribute('lang') === 'en' ? 'en' : 'tr';
    const root = lang === 'en' ? '../' : './';
    const currentFile = window.location.pathname.split('/').pop() || 'index.html';
    
    const items = lang === 'en'
      ? [
          { label: 'home', href: './index.html', match: 'index.html' },
          // { label: 'art', href: `${root}art.html` },
          { label: 'github', href: 'https://github.com/miv403/' },
          { label: 'mastodon', href: 'https://defcon.social/@miv403/', rel: 'me' },
          { label: 'vikipedi', href: 'https://tr.wikipedia.org/wiki/Kullan%C4%B1c%C4%B1:403miv' },
          { label: 'blog', href: 'https://viki.ahmetem.in' },
          { label: 'contact', href: './contact.html', match: 'contact.html' },
        ]
      : [
          { label: 'ana sayfa', href: './index.html', match: 'index.html' },
          { label: 'hakkında', href: './bio.html', match: 'bio.html' },
          // { label: 'sanatsal', href: './art.html', match: 'art.html' },
          { label: 'github', href: 'https://github.com/miv403/' },
          { label: 'mastodon', href: 'https://defcon.social/@miv403/', rel: 'me' },
          { label: 'vikipedi', href: 'https://tr.wikipedia.org/wiki/Kullan%C4%B1c%C4%B1:403miv' },
          { label: 'günlük', href: 'https://viki.ahmetem.in' },
          { label: 'iletişim', href: './contact.html', match: 'contact.html' },
        ];

    const listItems = items.map((item) => {
      if (item.match && item.match === currentFile) {
        return `<li><b>${item.label}</b></li>`;
      }
      const rel = item.rel ? ` rel="${item.rel}"` : '';
      return `<li><a href="${item.href}"${rel}>${item.label}</a></li>`;
    }).join('\n      ');

    const enTarget = currentFile === 'contact.html' ? 'contact.html' : 'index.html';
    const trTarget = currentFile === 'contact.html' ? 'contact.html' : 'index.html';

    const langSwitch = lang === 'en'
      ? `<a href="../${trTarget}">TR</a> | <b>EN</b>`
      : `<b>TR</b> | <a href="./en/${enTarget}">EN</a>`;

    const title = lang === 'en' ? 'pages' : 'sayfalar';

    this.innerHTML = `
      <div class="box-title">${title}</div>
      <ul class="nav-list">
        ${listItems}
      </ul>
      <div>
        <ul class="lang-switch">
          <li>${langSwitch}</li>
        </ul>
      </div>
    `;
  }
}

customElements.define('site-nav', SiteNav);
