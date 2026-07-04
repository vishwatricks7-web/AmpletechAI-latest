const fs = require('fs');
let code = fs.readFileSync('src/js/main.js', 'utf-8');

const oldFaqCode = `    const faqContainers = document.querySelectorAll('div[name^="FAQ Title"]');
    if (!faqContainers.length) return;

    faqContainers.forEach(container => {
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
            headerPart.style.cursor = 'pointer';
            
            const vrIcon = container.querySelector('[data-framer-name="VR"]');
            if (vrIcon) {
                vrIcon.style.transition = 'transform 0.4s ease, opacity 0.4s ease';
                // Initially it might be rotated if framer active state was saved
                if (vrIcon.style.transform.includes('rotate(90deg)')) {
                   vrIcon.style.transform = 'rotate(0deg)';
                }
            }
            
            let isOpen = false;
            
            headerPart.addEventListener('click', (e) => {
                e.preventDefault();
                isOpen = !isOpen;
                
                if (isOpen) {
                    answerDiv.style.maxHeight = '500px';
                    answerDiv.style.opacity = '1';
                    if (vrIcon) {
                        vrIcon.style.transform = 'rotate(90deg)';
                        vrIcon.style.opacity = '0';
                    }
                } else {
                    answerDiv.style.maxHeight = '0px';
                    answerDiv.style.opacity = '0';
                    if (vrIcon) {
                        vrIcon.style.transform = 'rotate(0deg)';
                        vrIcon.style.opacity = '1';
                    }
                }
            });
        }
    });`;

const newFaqCode = `    const headers = document.querySelectorAll('.framer-bvehib');
    if (!headers.length) return;

    headers.forEach(headerPart => {
        const titleEl = headerPart.querySelector('.framer-text');
        if (!titleEl) return;
        
        const questionText = titleEl.textContent.trim();
        const answerText = faqAnswers[questionText];
        
        if (!answerText) return;

        const container = headerPart.parentElement;
        if (!container) return;

        if (container.querySelector('.amp-faq-answer')) return;

        const answerDiv = document.createElement('div');
        answerDiv.className = 'amp-faq-answer';
        answerDiv.innerHTML = \`<p style="margin: 0; padding: 0 20px 20px 0; color: #a3a3a3; font-size: 16px; line-height: 1.6;">\${answerText}</p>\`;
        
        answerDiv.style.maxHeight = '0px';
        answerDiv.style.overflow = 'hidden';
        answerDiv.style.transition = 'max-height 0.4s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.4s ease';
        answerDiv.style.opacity = '0';
        answerDiv.style.width = '100%';
        answerDiv.style.flexBasis = '100%';
        
        // Fix flex layout
        container.style.flexWrap = 'wrap';
        container.style.height = 'auto';
        headerPart.style.width = '100%';
        headerPart.style.flexBasis = '100%';
        
        headerPart.after(answerDiv);
        headerPart.style.cursor = 'pointer';
        
        const vrIcon = headerPart.querySelector('[data-framer-name="VR"]') || container.querySelector('[data-framer-name="VR"]');
        if (vrIcon) {
            vrIcon.style.transition = 'transform 0.4s ease, opacity 0.4s ease';
            if (vrIcon.style.transform.includes('rotate(90deg)')) {
               vrIcon.style.transform = 'rotate(0deg)';
            }
        }
        
        let isOpen = false;
        
        headerPart.addEventListener('click', (e) => {
            e.preventDefault();
            isOpen = !isOpen;
            
            if (isOpen) {
                answerDiv.style.maxHeight = '500px';
                answerDiv.style.opacity = '1';
                if (vrIcon) {
                    vrIcon.style.transform = 'rotate(90deg)';
                    vrIcon.style.opacity = '0';
                }
            } else {
                answerDiv.style.maxHeight = '0px';
                answerDiv.style.opacity = '0';
                if (vrIcon) {
                    vrIcon.style.transform = 'rotate(0deg)';
                    vrIcon.style.opacity = '1';
                }
            }
        });
    });`;

code = code.replace(oldFaqCode, newFaqCode);
fs.writeFileSync('src/js/main.js', code);
console.log('Refactored FAQ initialization to target header directly.');
