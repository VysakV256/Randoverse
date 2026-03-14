document.addEventListener('DOMContentLoaded', () => {
    const inputField = document.getElementById('interestInput');
    const addBtn = document.getElementById('addBtn');
    const tagsContainer = document.getElementById('tagsContainer');
    const generateBtn = document.getElementById('generateBtn');
    const resultsSection = document.getElementById('resultsSection');
    const resultCard = document.getElementById('resultCard');
    const resetBtn = document.getElementById('resetBtn');

    let interests = [];

    // The Randomality Lexicon
    const formats = [
        "Design a retro poster",
        "Write a 500-word interactive narrative",
        "Compose a 1-minute ambient track",
        "Code a miniature generative art sketch",
        "Brainstorm a disruptive startup idea",
        "Create a fictional mythology",
        "Map out a virtual reality environment",
        "Record a conceptual podcast intro",
        "Invent a new board game mechanic",
        "Draft a speculative architectural blueprint",
        "Choreograph a conceptual 30-second video"
    ];

    const aesthetics = [
        "quantum", "nomadic", "cybernetic", "ethereal", "subterranean", 
        "luminescent", "forgotten", "hyper-dimensional", "symbiotic", "fractal",
        "brutalist", "bio-luminescent", "solarpunk", "liminal", "anachronistic"
    ];
    
    const constraints = [
        "Spend exactly 45 minutes on this.",
        "Use a medium you have never used before.",
        "Include no right angles or straight lines.",
        "Focus strictly on empty space and silence.",
        "Imagine it's for a civilization 1,000 years in the future.",
        "Build it as a tool for healing.",
        "Use only 3 colors or 3 core elements."
    ];

    function renderTags() {
        tagsContainer.innerHTML = '';
        interests.forEach((interest, index) => {
            const tag = document.createElement('div');
            tag.className = 'tag';
            
            const textNode = document.createTextNode(interest);
            const closeBtn = document.createElement('span');
            closeBtn.className = 'tag-remove';
            closeBtn.innerHTML = '×';
            closeBtn.dataset.index = index;
            
            tag.appendChild(textNode);
            tag.appendChild(closeBtn);
            tagsContainer.appendChild(tag);
        });

        generateBtn.disabled = interests.length === 0;
    }

    function addInterest(e) {
        if (e && e.preventDefault) e.preventDefault();
        
        const val = inputField.value.trim();
        if (val && !interests.map(i => i.toLowerCase()).includes(val.toLowerCase())) {
            interests.push(val);
            inputField.value = '';
            renderTags();
        }
    }

    addBtn.addEventListener('click', addInterest);
    
    inputField.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addInterest();
        }
    });

    tagsContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('tag-remove')) {
            const index = Number(e.target.dataset.index);
            interests.splice(index, 1);
            renderTags();
        }
    });

    function getRandom(arr) {
        return arr[Math.floor(Math.random() * arr.length)];
    }

    function generateExploration() {
        if (interests.length === 0) return;

        // UI State: Loading
        generateBtn.classList.add('loading');
        generateBtn.disabled = true;
        resultsSection.classList.add('hidden');
        inputField.disabled = true;

        // Fake network/processing delay for dramatic effect
        setTimeout(() => {
            const format = getRandom(formats);
            const aesthetic = getRandom(aesthetics);
            const constraint = getRandom(constraints);
            
            // Pick 1 to 2 interests
            const shuffled = [...interests].sort(() => 0.5 - Math.random());
            const numToPick = Math.min(Math.max(1, Math.floor(Math.random() * 3) + 1), interests.length);
            const selected = shuffled.slice(0, numToPick);
            
            // Format interests with HTML for highlighting
            const highlightedInterests = selected.map(i => `<span class="highlight-passion">${i}</span>`);
            const interestsString = highlightedInterests.join(' and ');
            
            // Construct the final vector
            const outputHTML = `
                <p>${format} exploring the <strong>${aesthetic}</strong> aspects of ${interestsString}.</p>
                <div class="directive"><strong>Constraint:</strong> ${constraint}</div>
            `;

            resultCard.innerHTML = outputHTML;
            
            // UI State: Loaded
            generateBtn.classList.remove('loading');
            generateBtn.disabled = false;
            inputField.disabled = false;
            
            resultsSection.classList.remove('hidden');
            
            // Smooth scroll to results
            setTimeout(() => {
                resultsSection.scrollIntoView({ behavior: 'smooth', block: 'end' });
            }, 100);

        }, 1800);
    }

    generateBtn.addEventListener('click', generateExploration);

    resetBtn.addEventListener('click', () => {
        interests = [];
        renderTags();
        resultsSection.classList.add('hidden');
        inputField.focus();
        
        // Scroll back to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    
    // Auto-focus input on load
    inputField.focus();
});
