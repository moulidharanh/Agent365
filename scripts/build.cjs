const fs = require('node:fs');
const path = require('node:path');
const postcss = require('postcss');
const tailwind = require('tailwindcss');
const root = path.resolve(__dirname, '..');
(async () => {
  let html = fs.readFileSync(path.join(root, 'source/index.template.html'), 'utf8');
  const match = html.match(/tailwind.config = ([\s\S]*?);\s*<\/script>/);
  if (!match) throw new Error('Missing Tailwind configuration in source template.');
  const config = new Function('return (' + match[1] + ')')();
  config.content = [{ raw: html, extension: 'html' }];
  const result = await postcss([tailwind(config)]).process(
    '@tailwind base;@tailwind components;@tailwind utilities;', { from: undefined }
  );
  html = html.replace(/  <script src="https:\/\/cdn.tailwindcss.com"><\/script>\n/, '');
  html = html.replace(/  <link[^>]+>\n/g, '');
  html = html.replace(/  <script>\s*tailwind.config[\s\S]*?<\/script>/, '<style>' + result.css + '</style>');
  const logos = {
    '__CLAUDE_LOGO__': 'claude.png',
    '__CREWAI_LOGO__': 'crewai.png',
    '__OPENAI_LOGO__': 'openai.png'
  };
  for (const [token, filename] of Object.entries(logos)) {
    html = html.replace(token, 'data:image/png;base64,' +
      fs.readFileSync(path.join(root, 'assets', filename)).toString('base64'));
  }
  fs.writeFileSync(path.join(root, 'index.html'), html);
  fs.mkdirSync(path.join(root, 'public'), { recursive: true });
  fs.writeFileSync(path.join(root, 'public/index.html'), html);
  console.log('Built index.html and public/index.html. All runtime styles and logos are embedded.');
})().catch(error => { console.error(error); process.exitCode = 1; });
