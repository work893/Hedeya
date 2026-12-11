window.HedeyaLabel = (() => {
  const F = "font-family:Cairo,sans-serif";
  const rib = [[18, 20, 26, -18], [214, 14, 30, 22], [46, 62, 20, 12], [196, 70, 22, -26], [6, 92, 18, 30], [236, 92, 16, -8], [120, 2, 14, 8]];
  let n = 0;
  function front() {
    const id = 'ol' + (++n);
    return `
    <defs>
      <linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EDB04A"/><stop offset="1" stop-color="#E09A35"/></linearGradient>
      <linearGradient id="${id}o" x1="0" x2="1"><stop offset="0" stop-color="#E4A00E"/><stop offset=".25" stop-color="#FFD948"/><stop offset=".5" stop-color="#F6C21F"/><stop offset=".85" stop-color="#EDB116"/><stop offset="1" stop-color="#D38E08"/></linearGradient>
      <clipPath id="${id}c"><rect x="64" y="108" width="131" height="116"/></clipPath><clipPath id="${id}k"><circle cx="129.5" cy="226" r="27"/></clipPath>
    </defs>
    <g style="${F}">
      <rect width="259" height="275" fill="url(#${id}g)"/>
      ${rib.map(([x, y, w, r]) => `<image href="img/ribbon-white.png" x="${x}" y="${y}" width="${w}" height="${w * .58}" opacity=".28" transform="rotate(${r} ${x + w / 2} ${y + w * .29})"/>`).join('')}
      <image href="img/logo-badge.png" x="88" y="10" width="83" height="64"/>
      <text x="129.5" y="88" text-anchor="middle" font-size="8.6" font-weight="800" fill="#A91526">لست البيت المصرية</text>
      <path d="M42 104 V262 H217 V104" fill="url(#${id}o)"/>
      <rect x="64" y="108" width="131" height="116" fill="#FBF6EC"/>
      <path d="M42 104 V262 H217 V104" fill="none" stroke="#A91526" stroke-width="4"/>
      <rect y="102" width="259" height="4" fill="#A91526"/>
      <text x="129.5" y="138" text-anchor="middle" font-size="19" font-weight="800" fill="#A91526">زيت للقلي</text>
      <text x="129.5" y="160" text-anchor="middle" font-size="19" font-weight="800" fill="#A91526">والطهي</text>
      <text x="129.5" y="172" text-anchor="middle" font-size="6.2" font-weight="700" letter-spacing="1.1" fill="#333" direction="ltr">FRYING &amp; COOKING OIL</text>
      <path d="M84 177 H175 L171 182.5 L175 188 H84 L88 182.5 Z" fill="#A91526"/>
      <text x="129.5" y="185.2" text-anchor="middle" font-size="6" font-weight="700" fill="#FBF6EC">غني بفيتامينات أ و د</text>
      <g clip-path="url(#${id}c)"><circle cx="129.5" cy="226" r="31" fill="#fff"/><image href="img/ph/oil-circle.jpg" x="102.5" y="199" width="54" height="54" clip-path="url(#${id}k)"/></g>
      <image href="img/ribbon-red.png" x="103" y="87" width="53" height="30.7"/>
      <g transform="translate(72,244)"><circle r="13" fill="#A91526"/><circle r="10.6" fill="none" stroke="#EDB04A" stroke-width=".7" stroke-dasharray="1.3 1.3"/>
        <text y="-1" text-anchor="middle" font-size="5.4" font-weight="800" fill="#FBF6EC">جودة</text><text y="5.6" text-anchor="middle" font-size="5.4" font-weight="800" fill="#FBF6EC">عالية</text></g>
      <rect x="108" y="254" width="43" height="17" rx="5" fill="#A91526"/>
      <text x="129.5" y="266" text-anchor="middle" font-size="9" font-weight="800" fill="#FBF6EC">١ لتر</text>
    </g>`;
  }
  const shade = `<defs><linearGradient id="cyl2" x1="0" x2="1">
      <stop offset="0" stop-color="#000" stop-opacity=".36"/><stop offset=".12" stop-color="#000" stop-opacity=".06"/>
      <stop offset=".28" stop-color="#fff" stop-opacity=".26"/><stop offset=".36" stop-color="#fff" stop-opacity="0"/>
      <stop offset=".86" stop-color="#000" stop-opacity=".05"/><stop offset="1" stop-color="#000" stop-opacity=".38"/></linearGradient></defs>
    <rect width="259" height="275" fill="url(#cyl2)"/>`;
  return { front, shade };
})();
