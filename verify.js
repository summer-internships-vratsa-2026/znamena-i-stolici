const { JSDOM } = require('jsdom');
const fs = require('fs');
const path = require('path');

const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
const dom = new JSDOM(html, { runScripts: 'dangerously', resources: 'usable', url: 'http://localhost/' });
const { window } = dom;

window.addEventListener('error', (event) => {
  console.error('window error:', event.error || event.message);
});
window.addEventListener('load', () => {
  console.log('loaded');
  console.log('has app?', typeof window.QuizApp);
});

setTimeout(() => {
  const errors = [];
  const script = fs.readFileSync(path.join(__dirname, 'script.js'), 'utf8');
  try {
    window.eval(script);
  } catch (error) {
    console.error('script eval error:', error && error.stack ? error.stack : error);
    process.exitCode = 1;
  }
  setTimeout(() => {
    console.log('done');
  }, 100);
}, 100);
