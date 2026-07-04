const fs = require('fs');
let code = fs.readFileSync('src/js/main.js', 'utf-8');

const oldFaqCode = `    faqContainers.forEach(container => {
        const titleEl = container.querySelector('.framer-text');
        if (!titleEl) return;
        
        const questionText = titleEl.innerText.trim();
        const answerText = faqAnswers[questionText];`;

const newFaqCode = `    faqContainers.forEach(container => {
        const titleEl = container.querySelector('.framer-text');
        if (!titleEl) return;
        
        const questionText = titleEl.textContent.trim();
        const answerText = faqAnswers[questionText];`;

code = code.replace(oldFaqCode, newFaqCode);
fs.writeFileSync('src/js/main.js', code);
console.log('Fixed FAQ textContent');
