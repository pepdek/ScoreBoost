// State Management
let currentQuestion = 1;
const totalQuestions = 10;
const responses = {
    decisionsPerDay: 15,
    approvalDecisions: [],
    delegatableDecisions: 5,
    escalationsPerDay: 5,
    managementHours: 15,
    mostEscalated: '',
    decisionFatigue: 5,
    delegatedAuthority: [],
    growthDecisions: '',
    estimatedUnlock: 15
};

let results = {};

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    initializeSliders();
});

// Slider Initialization and Updates
function initializeSliders() {
    const sliders = [
        { id: 'decisions-per-day', valueId: 'decisions-per-day-value' },
        { id: 'delegatable-decisions', valueId: 'delegatable-decisions-value' },
        { id: 'escalations-per-day', valueId: 'escalations-per-day-value' },
        { id: 'management-hours', valueId: 'management-hours-value' },
        { id: 'decision-fatigue', valueId: 'decision-fatigue-value' },
        { id: 'estimated-unlock', valueId: 'estimated-unlock-value' }
    ];

    sliders.forEach(slider => {
        const element = document.getElementById(slider.id);
        if (element) {
            element.addEventListener('input', function() {
                document.getElementById(slider.valueId).textContent = this.value;
            });
        }
    });
}

// Navigation Functions
function startDiagnostic() {
    document.getElementById('intro-screen').classList.remove('active');
    document.getElementById('questions-screen').classList.add('active');
    showQuestion(1);
}

function nextQuestion() {
    // Save current question responses
    saveCurrentResponse();

    if (currentQuestion < totalQuestions) {
        currentQuestion++;
        showQuestion(currentQuestion);
    } else {
        // Show results
        calculateResults();
        displayResults();
        document.getElementById('questions-screen').classList.remove('active');
        document.getElementById('results-screen').classList.add('active');
    }
}

function previousQuestion() {
    if (currentQuestion > 1) {
        currentQuestion--;
        showQuestion(currentQuestion);
    }
}

function showQuestion(questionNum) {
    // Hide all questions
    for (let i = 1; i <= totalQuestions; i++) {
        document.getElementById('q' + i).style.display = 'none';
    }

    // Show current question
    document.getElementById('q' + questionNum).style.display = 'block';

    // Update progress
    const progress = (questionNum / totalQuestions) * 100;
    document.getElementById('progress-fill').style.width = progress + '%';
    document.getElementById('progress-text').textContent = `Question ${questionNum} of ${totalQuestions}`;

    // Update navigation buttons
    document.getElementById('prev-button').style.display = questionNum > 1 ? 'block' : 'none';
    document.getElementById('next-button').textContent = questionNum === totalQuestions ? 'See Results' : 'Next';
}

function saveCurrentResponse() {
    switch (currentQuestion) {
        case 1:
            responses.decisionsPerDay = parseInt(document.getElementById('decisions-per-day').value);
            break;
        case 2:
            responses.approvalDecisions = Array.from(
                document.querySelectorAll('input[name="approval-decisions"]:checked')
            ).map(cb => cb.value);
            break;
        case 3:
            responses.delegatableDecisions = parseInt(document.getElementById('delegatable-decisions').value);
            break;
        case 4:
            responses.escalationsPerDay = parseInt(document.getElementById('escalations-per-day').value);
            break;
        case 5:
            responses.managementHours = parseInt(document.getElementById('management-hours').value);
            break;
        case 6:
            responses.mostEscalated = document.getElementById('most-escalated').value;
            break;
        case 7:
            responses.decisionFatigue = parseInt(document.getElementById('decision-fatigue').value);
            break;
        case 8:
            responses.delegatedAuthority = Array.from(
                document.querySelectorAll('input[name="delegated-authority"]:checked')
            ).map(cb => cb.value);
            break;
        case 9:
            const growthRadio = document.querySelector('input[name="growth-decisions"]:checked');
            responses.growthDecisions = growthRadio ? growthRadio.value : '';
            break;
        case 10:
            responses.estimatedUnlock = parseInt(document.getElementById('estimated-unlock').value);
            break;
    }
}

// Results Calculation
function calculateResults() {
    const avgOwnerDecisions = 10;
    const estimatedHourlyRate = 200; // Typical physician rate

    // Decision load analysis
    const decisionPercentAboveAverage = Math.round(
        ((responses.decisionsPerDay - avgOwnerDecisions) / avgOwnerDecisions) * 100
    );

    // Calculate monthly cost
    const weeksPerMonth = 4.33;
    const monthlyCost = Math.round(responses.managementHours * weeksPerMonth * estimatedHourlyRate);

    // Calculate weekly escalations
    const weeklyEscalations = responses.escalationsPerDay * 5;

    // Calculate potential unlock hours
    const potentialUnlock = Math.round(
        (responses.delegatableDecisions / responses.decisionsPerDay) * responses.managementHours
    );

    // Categorize decisions
    const decisionCategories = categorizeDecisions();

    results = {
        decisionsPerDay: responses.decisionsPerDay,
        decisionPercentAboveAverage,
        managementHours: responses.managementHours,
        monthlyCost,
        escalationsPerDay: responses.escalationsPerDay,
        weeklyEscalations,
        potentialUnlock,
        authorityCount: responses.approvalDecisions.length,
        delegatedAuthorityCount: responses.delegatedAuthority.length,
        decisionCategories,
        mostEscalated: responses.mostEscalated,
        decisionFatigue: responses.decisionFatigue
    };
}

function categorizeDecisions() {
    const categories = {
        ownerDependent: [],
        delegatable: [],
        properlyDelegated: []
    };

    // Owner-dependent (always require owner)
    categories.ownerDependent = [
        'Hiring/firing decisions',
        'Financial strategy',
        'Strategic planning (growth, expansion)'
    ];

    // Delegatable (owner currently does but could delegate)
    const delegatableMap = {
        'scheduling': 'Scheduling changes',
        'vendor': 'Vendor selection',
        'spending': 'Budget approvals',
        'complaints': 'Patient complaints handling',
        'marketing': 'Marketing spend decisions',
        'timeoff': 'Staff time-off approvals'
    };

    responses.approvalDecisions.forEach(decision => {
        if (!['hiring', 'financial', 'strategic'].includes(decision)) {
            const label = delegatableMap[decision] || decision;
            if (label && !categories.delegatable.includes(label)) {
                categories.delegatable.push(label);
            }
        }
    });

    // Add most escalated if not already in list
    if (responses.mostEscalated && !categories.delegatable.includes(responses.mostEscalated)) {
        categories.delegatable.push(responses.mostEscalated);
    }

    // Properly delegated
    const properlyDelegatedMap = {
        'hiring': 'Routine hiring decisions',
        'scheduling': 'Daily scheduling changes',
        'budget': 'Minor budget approvals',
        'vendor': 'Small vendor selections',
        'discipline': 'Staff performance management',
        'patient-scheduling': 'Patient scheduling priorities',
        'workflow': 'Daily workflow decisions'
    };

    responses.delegatedAuthority.forEach(authority => {
        const label = properlyDelegatedMap[authority] || authority;
        if (label && !categories.properlyDelegated.includes(label)) {
            categories.properlyDelegated.push(label);
        }
    });

    // Ensure we have at least some items in each category
    if (categories.delegatable.length === 0) {
        categories.delegatable.push('Scheduling approvals', 'Vendor selection');
    }
    if (categories.properlyDelegated.length === 0) {
        categories.properlyDelegated.push('Daily scheduling changes', 'Staff scheduling');
    }

    return categories;
}

// Display Results
function displayResults() {
    // Update bottleneck map zones
    updateZone('owner-dependent-list', results.decisionCategories.ownerDependent);
    updateZone('delegatable-list', results.decisionCategories.delegatable);
    updateZone('delegated-list', results.decisionCategories.properlyDelegated);

    // Update metrics
    document.getElementById('current-decisions').textContent = results.decisionsPerDay;

    const comparisonText = results.decisionPercentAboveAverage > 0
        ? `${results.decisionPercentAboveAverage}% above average (avg: 10/day)`
        : `${Math.abs(results.decisionPercentAboveAverage)}% below average (avg: 10/day)`;
    document.getElementById('decisions-comparison').textContent = comparisonText;

    document.getElementById('time-impact').textContent = `${results.managementHours} hours/week`;
    document.getElementById('time-worth').textContent = `Worth ~$${results.monthlyCost.toLocaleString()}/month in lost leverage`;

    document.getElementById('escalations-metric').textContent = `${results.escalationsPerDay}/day`;
    document.getElementById('unlock-potential').textContent = `Could unlock ${results.potentialUnlock}-${results.potentialUnlock + 5} hours/week if delegated`;

    // Update insight points
    document.getElementById('insight-1').textContent =
        `→ You have clear authority over ${results.authorityCount} decisions (that's good, but not distributed enough)`;
    document.getElementById('insight-2').textContent =
        `→ Your team escalates ${results.escalationsPerDay} decisions/day that THEY should own`;
    document.getElementById('insight-3').textContent =
        `→ You're spending ${results.managementHours} hours/week on decisions that could be delegated`;

    // Update concrete action
    const topDelegatable = results.decisionCategories.delegatable[0] || 'scheduling approvals';
    document.getElementById('concrete-action').textContent =
        `Pick ONE decision type from your "Owner-Created but Delegatable" list. We recommend starting with: ${topDelegatable}`;
}

function updateZone(listId, items) {
    const list = document.getElementById(listId);
    list.innerHTML = '';
    items.forEach(item => {
        const li = document.createElement('li');
        li.textContent = item;
        list.appendChild(li);
    });
}

// PDF Generation
function downloadPDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = 20;
    const contentWidth = pageWidth - 2 * margin;
    let yPosition = 20;

    // Helper function to add text with word wrap
    function addText(text, fontSize, isBold = false, color = [0, 0, 0]) {
        doc.setFontSize(fontSize);
        doc.setFont('helvetica', isBold ? 'bold' : 'normal');
        doc.setTextColor(color[0], color[1], color[2]);

        const lines = doc.splitTextToSize(text, contentWidth);
        lines.forEach(line => {
            if (yPosition > 270) {
                doc.addPage();
                yPosition = 20;
            }
            doc.text(line, margin, yPosition);
            yPosition += fontSize * 0.5;
        });
        yPosition += 3;
    }

    function addSpace(space = 5) {
        yPosition += space;
    }

    // Title
    addText('Your Owner Bottleneck Map™', 20, true, [0, 61, 102]);
    addSpace(10);

    // Three-Zone Map
    addText('OWNER BOTTLENECK MAP', 16, true, [0, 61, 102]);
    addSpace(5);

    // Owner-Dependent Zone
    doc.setFillColor(255, 245, 245);
    doc.rect(margin, yPosition, contentWidth, 8, 'F');
    yPosition += 6;
    addText('🔴 OWNER-DEPENDENT', 12, true, [255, 0, 0]);
    addText('(Should only require owner)', 10, false, [100, 100, 100]);

    results.decisionCategories.ownerDependent.forEach(item => {
        addText(`• ${item}`, 10);
    });
    addSpace(5);

    // Delegatable Zone
    doc.setFillColor(255, 251, 240);
    doc.rect(margin, yPosition, contentWidth, 8, 'F');
    yPosition += 6;
    addText('🟡 OWNER-CREATED BUT DELEGATABLE', 12, true, [255, 140, 0]);
    addText('(Owner made the decision, but others could run it)', 10, false, [100, 100, 100]);

    results.decisionCategories.delegatable.forEach(item => {
        addText(`• ${item}`, 10);
    });
    addSpace(5);

    // Properly Delegated Zone
    doc.setFillColor(240, 255, 244);
    doc.rect(margin, yPosition, contentWidth, 8, 'F');
    yPosition += 6;
    addText('🟢 PROPERLY DELEGATED', 12, true, [72, 187, 120]);
    addText('(Shouldn\'t require owner involvement at all)', 10, false, [100, 100, 100]);

    results.decisionCategories.properlyDelegated.forEach(item => {
        addText(`• ${item}`, 10);
    });
    addSpace(10);

    // Key Metrics
    addText('YOUR DECISION LOAD', 16, true, [0, 61, 102]);
    addSpace(5);

    addText(`Current: You're making ~${results.decisionsPerDay} decisions/day`, 11);
    addText(`Average owner: 10 decisions/day`, 11);

    const percentText = results.decisionPercentAboveAverage > 0
        ? `You're at: ${results.decisionPercentAboveAverage}% above average`
        : `You're at: ${Math.abs(results.decisionPercentAboveAverage)}% below average`;
    addText(percentText, 11, true);
    addSpace(3);

    addText(`Time impact: You're spending ~${results.managementHours} hours/week on decisions`, 11);
    addText(`That's worth: ~$${results.monthlyCost.toLocaleString()} per month in lost leverage`, 11, true);
    addSpace(3);

    addText(`Your team escalates ~${results.escalationsPerDay} decisions/day to you`, 11);
    addText(`That's ~${results.weeklyEscalations} decisions/week that could be delegated`, 11);
    addText(`If delegated, you'd unlock: ~${results.potentialUnlock}-${results.potentialUnlock + 5} hours/week`, 11, true);
    addSpace(10);

    // What's Actually Broken
    addText('WHAT\'S ACTUALLY BROKEN', 16, true, [0, 61, 102]);
    addSpace(5);

    addText('Your practice is designed to depend on you.', 12, true);
    addSpace(3);

    addText('Most of your decision fatigue isn\'t because you\'re a perfectionist. It\'s because the system routes everything through you.', 11);
    addSpace(5);

    addText('Specifically:', 11, true);
    addText(`→ You have clear authority over ${results.authorityCount} decisions (that's good, but not distributed enough)`, 11);
    addText(`→ Your team escalates ${results.escalationsPerDay} decisions/day that THEY should own`, 11);
    addText(`→ You're spending ${results.managementHours} hours/week on decisions that could be delegated`, 11);
    addSpace(5);

    addText('This is fixable. Not with hiring. Not with better systems. With clarity on decision rights and delegation.', 11, true);
    addSpace(10);

    // One Concrete Action
    if (yPosition > 200) {
        doc.addPage();
        yPosition = 20;
    }

    addText('ONE CHANGE THAT WOULD HELP IMMEDIATELY', 16, true, [0, 61, 102]);
    addSpace(5);

    const topDelegatable = results.decisionCategories.delegatable[0] || 'scheduling approvals';
    addText(`Pick ONE decision type from your "Owner-Created but Delegatable" list. We recommend: ${topDelegatable}`, 11);
    addSpace(5);

    addText('In the next 30 days:', 11, true);
    addText('1. Write down: "My admin/ops manager can make this decision if..."', 11);
    addText('2. Fill in the conditions (spending limit, frequency, escalation criteria)', 11);
    addText('3. Tell them they own it now', 11);
    addText('4. Track: How much of your time does this unlock?', 11);
    addSpace(5);

    addText('That\'s it. You\'ll feel the difference in a week.', 11, true);
    addSpace(15);

    // Footer
    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);
    doc.text('Ready to fix this? Schedule a strategy call → pepdekker.com/schedule', margin, yPosition);

    // Save PDF
    doc.save('Owner-Bottleneck-Map-Results.pdf');
}
