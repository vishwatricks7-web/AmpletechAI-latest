const fs = require('fs');
const cheerio = require('cheerio');

const html = fs.readFileSync('index.html', 'utf8');
const $ = cheerio.load(html);

const teamNodes = $('[data-framer-name="Team"]');
console.log(`Found ${teamNodes.length} Team nodes.`);

teamNodes.each((i, el) => {
  console.log(`Node ${i} classes: ${$(el).attr('class')}`);
  // Let's find the closest large container
  console.log(`Node ${i} parents:`);
  $(el).parents().slice(0, 3).each((j, parent) => {
    console.log(`  Parent ${j}: ${$(parent).get(0).tagName} class: ${$(parent).attr('class')} data-framer-name: ${$(parent).attr('data-framer-name')}`);
  });
});
