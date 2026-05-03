document.addEventListener('DOMContentLoaded', () => {
    // 1. Theme Toggle
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    const moonIcon = document.getElementById('moon-icon');
    const sunIcon = document.getElementById('sun-icon');

    const toggleTheme = () => {
        const isDark = body.getAttribute('data-theme') === 'dark';
        body.setAttribute('data-theme', isDark ? 'light' : 'dark');
        localStorage.setItem('theme', isDark ? 'light' : 'dark');
        
        moonIcon.classList.toggle('hidden');
        sunIcon.classList.toggle('hidden');
    };

    // Initialize theme
    if (localStorage.getItem('theme') === 'dark' || 
        (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        body.setAttribute('data-theme', 'dark');
        moonIcon.classList.add('hidden');
        sunIcon.classList.remove('hidden');
    }

    themeToggle.addEventListener('click', toggleTheme);

    // 2. Timeline Interaction
    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach(item => {
        const btn = item.querySelector('.expand-btn');
        const detail = item.querySelector('.timeline-detail');
        
        btn.addEventListener('click', () => {
            const isHidden = detail.classList.contains('hidden');
            detail.classList.toggle('hidden');
            btn.innerHTML = isHidden ? 
                `Show Less <i data-lucide="chevron-up"></i>` : 
                `Learn More <i data-lucide="chevron-down"></i>`;
            lucide.createIcons();
        });
    });

    // 3. Checklist Logic
    const checklistForm = document.getElementById('checklist-form');
    const checklistResults = document.getElementById('checklist-results');
    const resultsList = document.getElementById('results-list');
    const resetBtn = document.getElementById('reset-checklist');

    checklistForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = new FormData(checklistForm);
        const data = Object.fromEntries(formData.entries());
        
        const steps = [];

        // Logic for Checklist
        if (data['on-roll'] === 'no') {
            steps.push("Visit voters.eci.gov.in to check your name in the Electoral Roll. This is mandatory.");
            steps.push("If not found, fill Form 6 to register as a new voter immediately.");
        } else {
            steps.push("Verify your details on the electoral roll one last time to ensure no errors.");
        }

        if (data['has-id'] === 'no') {
            steps.push("If you don't have an EPIC (Voter ID), ensure you have one of the 12 alternate documents (Aadhaar, PAN, etc.) ready.");
        }

        if (data['first-time'] === 'yes') {
            steps.push("Watch a demo video on how to use the EVM and VVPAT machine.");
            steps.push("Locate your assigned polling booth using the 'Voter Helpline' app or SMS your EPIC number to 1950.");
        }

        if (data['know-booth'] === 'no') {
            steps.push("Search for your polling station location using your EPIC number on the ECI portal.");
        }

        steps.push("Check the polling date and time for your constituency.");
        steps.push("Carry your ID and voter slip to the booth on polling day.");

        // Render Results
        resultsList.innerHTML = steps.map(step => `<li>${step}</li>`).join('');
        checklistForm.classList.add('hidden');
        checklistResults.classList.remove('hidden');
    });

    resetBtn.addEventListener('click', () => {
        checklistForm.classList.remove('hidden');
        checklistResults.classList.add('hidden');
        checklistForm.reset();
    });

    // 4. Chatbot Assistant Logic
    const chatForm = document.getElementById('chat-form');
    const userInput = document.getElementById('user-input');
    const chatMessages = document.getElementById('chat-messages');
    const suggestionBtns = document.querySelectorAll('.suggestion-btn');

    const knowledgeBase = {
        "document": "To vote in India, carry your Voter ID (EPIC). If you don't have it, you can use any of these 12 alternatives: Aadhaar Card, PAN Card, Unique Disability ID, Service ID Card, Passbook with photo (Bank/Post Office), Health Insurance Smart Card, Driving License, Passport, Pension Document, MGNREGA Job Card, or Official Identity Cards issued to MPs/MLAs.",
        "id": "To vote in India, carry your Voter ID (EPIC). If you don't have it, you can use any of these 12 alternatives: Aadhaar Card, PAN Card, Unique Disability ID, Service ID Card, Passbook with photo (Bank/Post Office), Health Insurance Smart Card, Driving License, Passport, Pension Document, MGNREGA Job Card, or Official Identity Cards issued to MPs/MLAs.",
        "evm": "Electronic Voting Machines (EVM) are standalone, tamper-proof machines. You cast your vote by pressing the blue button next to your chosen candidate's name and symbol. A red light and a long beep confirm your vote.",
        "vvpat": "VVPAT (Voter Verifiable Paper Audit Trail) is a machine connected to the EVM. It displays a slip for 7 seconds showing the candidate you voted for. This slip then falls into a sealed box, providing a physical audit trail.",
        "register": "New voters can register via the Voter Helpline App or voters.eci.gov.in. You'll need Form 6 for new registration. Make sure to do this at least 3 weeks before the election date.",
        "time": "Polling hours are generally from 7:00 AM to 6:00 PM. However, check your local notification as timings can vary in certain sensitive or remote areas.",
        "mcc": "The Model Code of Conduct (MCC) is a set of guidelines issued by the ECI for political parties and candidates to ensure fair elections. it comes into force the moment the election schedule is announced.",
        "first": "For first-time voters: 1. Check your name in the electoral roll. 2. Find your polling booth. 3. Carry a valid ID. 4. At the booth, follow the official sequence: ID check -> Finger Inking -> Voting Booth -> VVPAT check.",
        "nota": "NOTA (None of the Above) is a button on the EVM that allows you to express that you do not support any of the candidates in your constituency.",
        "booth": "You can find your polling booth location by sending an SMS: 'ECI <EPIC_NUMBER>' to 1950, or by using the 'Voter Helpline' mobile app.",
        "age": "Any Indian citizen who has turned 18 on or before the qualifying date (usually Jan 1st, April 1st, July 1st, or Oct 1st) is eligible to register as a voter.",
        "ink": "The indelible ink is applied to your left forefinger. It is a mark of pride and shows you have exercised your democratic right!",
        "result": "Counting of votes happens on a scheduled date after all phases of polling are complete. The results are declared by the Returning Officer once the counting is finalized.",
        "manifesto": "A manifesto is a document published by a political party during an election, outlining the policies and actions they intend to take if elected.",
        "qualification": "A candidate must be a citizen of India, at least 25 years old (for Lok Sabha/Assembly), and registered as a voter."
    };

    const addMessage = (text, sender) => {
        const msgDiv = document.createElement('div');
        msgDiv.className = `message ${sender}`;
        msgDiv.innerHTML = `<p>${text}</p>`;
        chatMessages.appendChild(msgDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    };

    const processQuery = (query) => {
        const q = query.toLowerCase();
        let response = "That's a great question! For specific procedural details, I recommend checking the **official ECI portal** (voters.eci.gov.in). However, I can help you with basics like documents, EVM steps, or registration. Try asking 'What documents do I need?'";

        // Simple keyword matching with priority
        const keywords = Object.keys(knowledgeBase);
        for (const key of keywords) {
            if (q.includes(key)) {
                response = knowledgeBase[key];
                break;
            }
        }
        
        // Add a typing indicator feel
        const typingDiv = document.createElement('div');
        typingDiv.className = 'message assistant typing';
        typingDiv.innerHTML = '<p>...</p>';
        chatMessages.appendChild(typingDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;

        setTimeout(() => {
            typingDiv.remove();
            addMessage(response, 'assistant');
        }, 800);
    };

    chatForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = userInput.value.trim();
        if (!text) return;

        addMessage(text, 'user');
        userInput.value = '';
        processQuery(text);
    });

    suggestionBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const text = btn.textContent;
            addMessage(text, 'user');
            processQuery(text);
        });
    });

    // Mobile Menu Toggle (Simplified)
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    mobileToggle.addEventListener('click', () => {
        navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
        navLinks.style.flexDirection = 'column';
        navLinks.style.position = 'absolute';
        navLinks.style.top = 'var(--header-height)';
        navLinks.style.left = '0';
        navLinks.style.width = '100%';
        navLinks.style.background = 'var(--bg-primary)';
        navLinks.style.padding = '2rem';
        navLinks.style.borderBottom = '1px solid var(--border-color)';
    });
});
