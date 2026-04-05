const fs = require('fs');
let code = fs.readFileSync('c:/Programming/New/Gazing/script.js', 'utf8');

// Try finding where scenarios click listeners are registered.
const match = code.match(/if \(scenario39\) scenario39\.addEventListener\('click', \(\) => openFullView\('engagement'\)\);/);
if (match) {
    const insertionIndex = match.index + match[0].length;
    let injectListeners = `
    const scenario40 = document.getElementById('scenario-40');
    const scenario41 = document.getElementById('scenario-41');
    const scenario42 = document.getElementById('scenario-42');
    const scenario43 = document.getElementById('scenario-43');
    const scenario44 = document.getElementById('scenario-44');

    if (scenario40) scenario40.addEventListener('click', () => openFullView('wedding'));
    if (scenario41) scenario41.addEventListener('click', () => openFullView('kisswedding'));
    if (scenario42) scenario42.addEventListener('click', () => openFullView('honeymoon'));
    if (scenario43) scenario43.addEventListener('click', () => openFullView('livinghappily'));
    if (scenario44) scenario44.addEventListener('click', () => openFullView('baby'));
`;
    // Only insert if not already there
    if (!code.includes("openFullView('wedding')")) {
        code = code.slice(0, insertionIndex) + injectListeners + code.slice(insertionIndex);
    }
}

// Same for the openFullView function switch case or if-else
/*
    if (sceneName === 'mountain') drawMountainFullViewScene();
*/
const openViewMatch = code.match(/else if \(sceneName === 'engagement'\) drawEngagementFullViewScene\(\);/);
if (openViewMatch) {
    const insertionIndex2 = openViewMatch.index + openViewMatch[0].length;
    let injectOpenViews = `
    else if (sceneName === 'wedding') drawWeddingFullViewScene();
    else if (sceneName === 'kisswedding') drawKissWeddingFullViewScene();
    else if (sceneName === 'honeymoon') drawHoneymoonFullViewScene();
    else if (sceneName === 'livinghappily') drawLivingHappilyFullViewScene();
    else if (sceneName === 'baby') drawBabyFullViewScene();
`;
    if (!code.includes("drawWeddingFullViewScene()")) {
        code = code.slice(0, insertionIndex2) + injectOpenViews + code.slice(insertionIndex2);
    }
}

fs.writeFileSync('c:/Programming/New/Gazing/script.js', code);
console.log("Updated listeners in script.js");
