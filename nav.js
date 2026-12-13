class SiteNav extends HTMLElement {
  connectedCallback() {
    const lang = this.getAttribute('lang') === 'en' ? 'en' : 'tr';
    const root = lang === 'en' ? '../' : './';
    const currentFile = window.location.pathname.split('/').pop() || 'index.html';

    const items = lang === 'en'
      ? [
          { label: 'home', href: './index.html', match: 'index.html' },
          { label: 'about', href: './about.html', match: 'about.html' },
          { label: 'essays', href: './essays.html', match: 'essays.html' },
          // { label: 'art', href: `${root}art.html` },
          { label: 'on www', href: './www.html', match: 'www.html' },
          { label: 'blog', href: 'https://viki.ahmetem.in' },
          { label: 'contact', href: './contact.html', match: 'contact.html' },
        ]
      : [
          { label: 'ana sayfa', href: './index.html', match: 'index.html' },
          { label: 'hakkında', href: './about.html', match: 'about.html' },
          { label: 'denemeler', href: './essays.html', match: 'essays.html' },
          // { label: 'sanatsal', href: './art.html', match: 'art.html' },
          { label: 'genel ağda', href: './www.html', match: 'www.html' },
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

    const sharedEnPages = ['index.html', 'about.html', 'essays.html', 'contact.html', 'www.html'];
    const target = sharedEnPages.includes(currentFile) ? currentFile : 'index.html';

    const langSwitch = lang === 'en'
      ? `<a href="../${target}">TR</a> | <b>EN</b>`
      : `<b>TR</b> | <a href="./en/${target}">EN</a>`;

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
