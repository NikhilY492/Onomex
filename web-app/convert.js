import fs from 'fs';

const html = fs.readFileSync('../index.html', 'utf8');

function extractSection(startRegex, endRegex) {
  const matchStart = html.match(startRegex);
  if (!matchStart) return '';
  const matchEnd = html.substring(matchStart.index).match(endRegex);
  if (!matchEnd) return '';
  return html.substring(matchStart.index, matchStart.index + matchEnd.index + matchEnd[0].length);
}

function toJsx(htmlStr) {
  return htmlStr
    .replace(/class=/g, 'className=')
    .replace(/stroke-width=/g, 'strokeWidth=')
    .replace(/stroke-dasharray=/g, 'strokeDasharray=')
    .replace(/<!--[\s\S]*?-->/g, '') // remove comments
    .replace(/<br>/g, '<br/>')
    .replace(/calcMode=/g, 'calcMode=')
    .replace(/repeatCount=/g, 'repeatCount=')
    .replace(/attributeName=/g, 'attributeName=')
    .replace(/style="([^"]+)"/g, (match, p1) => {
      // Very basic style object conversion
      const styles = p1.split(';').filter(Boolean).map(s => {
        const [k, v] = s.split(':').map(x => x.trim());
        const camelK = k.replace(/-([a-z])/g, g => g[1].toUpperCase());
        return `${camelK}: '${v}'`;
      }).join(', ');
      return `style={{${styles}}}`;
    });
}

const heroHtml = extractSection(/<section class="hero".*?>/, /<\/section>/);
const featuresHtml = html.substring(html.indexOf('<section class="section-wrapper" id="features">'), html.indexOf('<section class="section-wrapper" id="how-it-works">'));
const footerHtml = extractSection(/<footer class="footer">/, /<\/footer>/);

const heroJsx = `import React from 'react';\n\nexport default function Hero() {\n  return (\n    ${toJsx(heroHtml)}\n  );\n}\n`;

const featuresParts = featuresHtml.split('<div class="neon-divider"></div>').map(p => p.trim()).filter(Boolean);
const featuresJsx = `import React from 'react';\n\nexport default function Features() {\n  return (\n    <>\n      ${toJsx(featuresParts.join('\\n<div className="neon-divider"></div>\\n'))}\n    </>\n  );\n}\n`;

const footerJsx = `import React from 'react';\n\nexport default function Footer() {\n  return (\n    ${toJsx(footerHtml)}\n  );\n}\n`;

fs.writeFileSync('src/components/Hero.jsx', heroJsx);
fs.writeFileSync('src/components/Features.jsx', featuresJsx);
fs.writeFileSync('src/components/Footer.jsx', footerJsx);

console.log('JSX components generated!');
