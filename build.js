// node build.js : assembles public/index.html from src/. No dependencies.
const fs = require('fs'), r = n => fs.readFileSync(__dirname + '/src/' + n, 'utf8').replace(/\r\n/g, '\n');
const constants = { ...JSON.parse(r('constants.json')), joint: JSON.parse(r('joint.json')) };
const parts = { I18N: r('strings.js'), ENGINE: r('engine.js') + r('models.js'), WORKER: r('worker.js'), HOPF: r('hopf.js'), CONST: JSON.stringify(constants) };
let page = r('page.html');
for (const [k, v] of Object.entries(parts)) {
  if (page.split(`/*${k}*/`).length !== 2) throw new Error(`placeholder ${k} must occur once`);
  page = page.replace(`/*${k}*/`, () => v);
}
fs.writeFileSync(__dirname + '/public/index.html', page);
console.log(`public/index.html: ${page.length} characters`);
