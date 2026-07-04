const fs = require('fs');
let code = fs.readFileSync('src/js/main.js', 'utf-8');

const oldFaqCode = `    faqContainers.forEach(container => {
        const titleEl = container.querySelector('.framer-text');
        if (!titleEl) return;
        
        const questionText = titleEl.textContent.trim();
        const answerText = faqAnswers[questionText];
        
        if (!answerText) return;

        if (container.querySelector('.amp-faq-answer')) return;

        const answerDiv = document.createElement('div');
        answerDiv.className = 'amp-faq-answer';
        answerDiv.innerHTML = \`<p style="margin: 0; padding: 0 0 20px 0; color: #a3a3a3; font-size: 16px; line-height: 1.6;">\${answerText}</p>\`;
        
        answerDiv.style.maxHeight = '0px';
        answerDiv.style.overflow = 'hidden';
        answerDiv.style.transition = 'max-height 0.4s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.4s ease';
        answerDiv.style.opacity = '0';
        
        const headerPart = container.querySelector('.framer-bvehib');
        if (headerPart) {
            headerPart.after(answerDiv);
            headerPart.style.cursor = 'pointer';`;

const newFaqCode = `    faqContainers.forEach(container => {
        const titleEl = container.querySelector('.framer-text');
        if (!titleEl) return;
        
        const questionText = titleEl.textContent.trim();
        const answerText = faqAnswers[questionText];
        
        if (!answerText) return;

        if (container.querySelector('.amp-faq-answer')) return;

        const answerDiv = document.createElement('div');
        answerDiv.className = 'amp-faq-answer';
        // Give padding on left/right to match title if needed, or rely on container.
        // We'll give it 100% width.
        answerDiv.innerHTML = \`<p style="margin: 0; padding: 0 20px 20px 0; color: #a3a3a3; font-size: 16px; line-height: 1.6;">\${answerText}</p>\`;
        
        answerDiv.style.maxHeight = '0px';
        answerDiv.style.overflow = 'hidden';
        answerDiv.style.transition = 'max-height 0.4s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.4s ease';
        answerDiv.style.opacity = '0';
        answerDiv.style.width = '100%';
        answerDiv.style.flexBasis = '100%';
        
        const headerPart = container.querySelector('.framer-bvehib');
        if (headerPart) {
            // Fix flex layout
            container.style.flexWrap = 'wrap';
            container.style.height = 'auto';
            headerPart.style.width = '100%';
            headerPart.style.flexBasis = '100%';
            
            headerPart.after(answerDiv);
            headerPart.style.cursor = 'pointer';`;

code = code.replace(oldFaqCode, newFaqCode);
fs.writeFileSync('src/js/main.js', code);
console.log('Fixed FAQ flexWrap');
