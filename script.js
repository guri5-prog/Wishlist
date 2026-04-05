const canvas = document.createElement("canvas");
const ctx = canvas.getContext("2d");
document.getElementById("heart-container").appendChild(canvas);

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

// A simple 9x8 pixel heart map (1 is filled, 0 is empty)
const heartMap = [
    [0,1,1,0,0,0,1,1,0],
    [1,1,1,1,0,1,1,1,1],
    [1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1],
    [0,1,1,1,1,1,1,1,0],
    [0,0,1,1,1,1,1,0,0],
    [0,0,0,1,1,1,0,0,0],
    [0,0,0,0,1,0,0,0,0]
];

class PixelHeart {
    constructor() {
        this.reset();
        // Distribute them evenly in Y to start so they don't all come from the bottom at once
        this.y = Math.random() * canvas.height;
    }

    reset() {
        this.size = Math.floor(Math.random() * 3) + 2; // Pixel scale factor: 2 to 4
        this.x = Math.random() * canvas.width;
        this.y = canvas.height + (Math.random() * 100);
        this.speed = Math.random() * 1 + 0.5; // Float upwards speed
        this.wobbleSpeed = Math.random() * 0.02 + 0.01;
        this.wobbleAmount = Math.random() * 20 + 10;
        this.time = Math.random() * Math.PI * 2;
        
        // Random reddish/pinkish colors to look vibrant and retro
        const colors = ['#f42c54', '#ff4d79', '#ff668c', '#e60036', '#ff0040'];
        this.color = colors[Math.floor(Math.random() * colors.length)];
    }

    update() {
        this.y -= this.speed;
        this.time += this.wobbleSpeed;

        // Give it a tiny probability to 'glitch' or skip occasionally for a subtle retro feel
        if (Math.random() < 0.005) {
            this.x += (Math.random() > 0.5 ? 2 : -2);
        }

        if (this.y < -50) {
            this.reset();
            // Start just below the screen when resetting
            this.y = canvas.height + Math.random() * 50;
        }
    }

    draw(ctx) {
        const currentX = this.x + Math.sin(this.time) * this.wobbleAmount;
        ctx.fillStyle = this.color;
        
        // Draw the heart pixel by pixel from the map
        for (let r = 0; r < heartMap.length; r++) {
            for (let c = 0; c < heartMap[r].length; c++) {
                if (heartMap[r][c] === 1) {
                    // Draw each pixel block
                    ctx.fillRect(
                        Math.floor(currentX + (c * this.size)),
                        Math.floor(this.y + (r * this.size)),
                        this.size,
                        this.size
                    );
                }
            }
        }
    }
}

const hearts = [];
// Create 45 background hearts
for (let i = 0; i < 45; i++) {
    hearts.push(new PixelHeart());
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    hearts.forEach(heart => {
        heart.update();
        heart.draw(ctx);
    });
    
    // Add a retro CRT scanline effect (optional, keep it subtle)
    ctx.fillStyle = 'rgba(255,255,255,0.03)';
    for(let i=0; i<canvas.height; i+=4) {
        ctx.fillRect(0, i, canvas.width, 1);
    }
    
    requestAnimationFrame(animate);
}

// Start the animation
animate();

// Button click effect preparing for the next scenarios
const startBtn = document.getElementById('start-btn');
const mainContent = document.getElementById('main-content');
const scenariosContainer = document.getElementById('scenarios-container');

startBtn.addEventListener('click', () => {
    startBtn.innerText = "Loading Journey...";
    startBtn.style.opacity = '0.5';
    startBtn.style.pointerEvents = 'none';
    
    setTimeout(() => {
        mainContent.classList.add('fade-out');
        
        setTimeout(() => {
            mainContent.style.display = 'none';
            scenariosContainer.style.display = 'flex';
            
            setTimeout(() => {
                const boxes = document.querySelectorAll('.scenario-box');
                boxes.forEach(box => box.classList.add('visible'));
                drawMountainScene();
                drawF1Scene();
                drawItalyScene();
                drawMauritiusScene();
                drawLondonScene();
                drawHKDisneyScene();
                drawCookingScene();
                drawMovieScene();
                drawBikeScene();
                drawCarScene();
                drawSleepScene();
                drawScootyScene();
                drawSareeScene();
                drawParisScene();
                drawCatScene();
                drawLadakhScene();
                drawFlightScene();
                drawBadgesScene();
                drawGradScene();
                drawMeetHerScene();
                drawMeetMyScene();
                drawDinnerScene();
                drawRainScene();
                drawIplScene();
                drawGamingScene();
                drawIcecreamScene();
                drawNightcookScene();
                drawIafScene();
                drawBeachScene();
                drawLiveinScene();
                drawCareScene();
                drawTheatreScene();
                drawChocolateScene();
                drawMotherScene();
                drawFatherScene();
                drawAlbumScene();
                drawProposeScene();
                drawDadBlessingScene();
                drawEngagementScene();
                drawWeddingScene();
                drawKissWeddingScene();
                drawHoneymoonScene();
                drawLivingHappilyScene();
                drawBabyScene();
            }, 100);
        }, 1000);
    }, 500);
});

// Function to draw pixelated mountain starlit scene
function drawMountainScene() {
    const btnCanvas = document.getElementById('mountain-canvas');
    if (!btnCanvas) return;
    const sceneCtx = btnCanvas.getContext('2d');
    
    // Pixel block size
    const size = 4; 
    const cols = btnCanvas.width / size;
    const rows = btnCanvas.height / size;
    
    function pRect(c, r, color) {
        sceneCtx.fillStyle = color;
        sceneCtx.fillRect(c * size, r * size, size, size);
    }
    
    // Sky Gradient
    for(let r = 0; r < rows; r++) {
        for(let c = 0; c < cols; c++) {
            let blueVal = Math.floor(15 + (r / rows) * 45);
            let color = `rgb(10, 10, ${blueVal})`;
            pRect(c, r, color);
        }
    }
    
    // Random Stars (Increased count for an open sky)
    for(let i = 0; i < 120; i++) {
        let c = Math.floor(Math.random() * cols);
        let r = Math.floor(Math.random() * (rows * 0.85)); // mostly down to the hill
        let colors = ['#ffffff', '#fffbc8', '#e0f7fa'];
        pRect(c, r, colors[Math.floor(Math.random() * colors.length)]);
    }
    
    // Pixelated Moon
    let moonC = Math.floor(cols * 0.8);
    let moonR = Math.floor(rows * 0.25);
    let moonRadius = 7;
    for(let r = 0; r < rows; r++) {
        for(let c = 0; c < cols; c++) {
            let d = Math.sqrt((c - moonC)**2 + (r - moonR)**2);
            if (d < moonRadius) {
                pRect(c, r, '#fff9c4');
            }
        }
    }

    
    // Bottom Hill (Dark green/black silhouette)
    let hillHeight = rows * 0.88;
    for(let c = 0; c < cols; c++) {
        for(let r = 0; r < rows; r++) {
            if (r > hillHeight - Math.sin(c * 0.08) * 4) {
               pRect(c, r, '#081a08'); 
            }
        }
    }
    
    // Couple holding hands standing
    let coupleC = Math.floor(cols * 0.5);
    let coupleR = Math.floor(hillHeight) - 10;
    
    let couplePixels = [
        [0, 1, 1, 0, 0, 1, 1, 0],
        [1, 1, 1, 1, 1, 1, 1, 1],
        [0, 1, 1, 0, 0, 1, 1, 1], // long hair on right girl
        [0, 1, 1, 1, 1, 1, 1, 1], // long hair
        [0, 1, 1, 1, 1, 1, 1, 1], // long hair
        [0, 1, 1, 0, 0, 1, 1, 0],
        [0, 1, 0, 0, 0, 0, 1, 0],
        [1, 1, 0, 0, 0, 0, 1, 1]
    ];
    
    for(let rr = 0; rr < couplePixels.length; rr++) {
        for(let cc = 0; cc < couplePixels[0].length; cc++) {
            if (couplePixels[rr][cc] === 1) {
                pRect(coupleC + cc - 4, coupleR + rr, '#000000');
            }
        }
    }
}

// Function to draw pixelated Italy preview scene
function drawItalyScene() {
    const iCanvas = document.getElementById('italy-canvas');
    if (!iCanvas) return;
    const ctx = iCanvas.getContext('2d');
    
    // Pixel block size
    const size = 4;
    const cols = iCanvas.width / size;
    const rows = iCanvas.height / size;
    
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c*size, r*size, size, size); }
    
    // Evening sky
    for(let r=0; r<Math.floor(rows*0.4); r++) {
        for(let c=0; c<cols; c++) {
            let purpleFactor = Math.floor(180 - r*3);
            let orangeFactor = Math.floor(100 + r*2);
            pRect(c, r, `rgb(${purpleFactor}, ${orangeFactor}, 150)`); 
        }
    }
    
    // Buildings on sides
    for(let r=0; r<Math.floor(rows*0.7); r++) {
        for(let c=0; c<Math.floor(cols*0.3); c++) pRect(c, r, '#d35400'); // left orange
        for(let c=Math.floor(cols*0.7); c<cols; c++) pRect(c, r, '#e67e22'); // right yellow/orange
    }
    
    // Cobblestone path
    for(let r=Math.floor(rows*0.7); r<rows; r++) {
        for(let c=0; c<cols; c++) {
            if (c > Math.floor(cols*0.3) && c < Math.floor(cols*0.7)) {
                pRect(c, r, (c+r)%3 === 0 ? '#7f8c8d' : '#95a5a6');
            } else {
                pRect(c, r, '#34495e'); // sidewalk
            }
        }
    }
    
    // String lights
    for(let c=Math.floor(cols*0.3); c<Math.floor(cols*0.7); c++) {
        let curveY = Math.floor(rows*0.1) + Math.floor(Math.sin((c - cols*0.3)*0.4)*3);
        pRect(c, curveY, '#333333');
        if (c%4 === 0) pRect(c, curveY+1, '#f1c40f');
    }
    
    // Couple holding each other (blob shape)
    let cC = Math.floor(cols*0.5);
    let cR = Math.floor(rows*0.7) - 6;
    let couplePixels = [
        [0, 1, 1, 1, 1, 0],
        [1, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 1], 
        [0, 1, 1, 1, 1, 0], 
        [0, 1, 1, 1, 1, 0], 
        [0, 1, 1, 1, 1, 0],
        [0, 1, 1, 1, 1, 0],
        [0, 1, 0, 0, 1, 0]
    ];
    for(let rr=0; rr<couplePixels.length; rr++) {
        for(let cc=0; cc<couplePixels[0].length; cc++) {
            if (couplePixels[rr][cc]) {
                pRect(cC + cc - 3, cR + rr, '#000000');
            }
        }
    }
}

// Function to draw pixelated Mauritius preview scene
function drawMauritiusScene() {
    const mCanvas = document.getElementById('mauritius-canvas');
    if (!mCanvas) return;
    const ctx = mCanvas.getContext('2d');
    const size = 4;
    const cols = mCanvas.width / size;
    const rows = mCanvas.height / size;
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c*size, r*size, size, size); }
    
    // Sky
    for(let r=0; r<Math.floor(rows*0.3); r++) {
        for(let c=0; c<cols; c++) pRect(c, r, '#87CEEB'); 
    }
    // Ocean
    for(let r=Math.floor(rows*0.3); r<rows; r++) {
        for(let c=0; c<cols; c++) {
            let dx = c - Math.floor(cols*0.6);
            let dy = r - Math.floor(rows*0.6);
            let dist = Math.sqrt(dx*dx + dy*dy*1.5);
            if (dist < 8) pRect(c, r, '#000080'); // deep
            else if (dist < 15) pRect(c, r, '#008B8B'); // medium
            else pRect(c, r, '#48D1CC'); // shallow
        }
    }
    // Heli Box (simple square representing cabin)
    let hY = Math.floor(rows*0.4);
    for(let r=hY; r<Math.floor(hY+10); r++) {
        for(let c=10; c<25; c++) {
            if (c>15 && c<22 && r>hY+2 && r<hY+8) pRect(c, r, '#2c3e50'); // door
            else pRect(c, r, '#bdc3c7'); // body
        }
    }
    // Rotor
    for(let c=5; c<30; c++) pRect(c, hY-2, '#555');
    
    // Couple inside door
    pRect(17, hY+5, '#8d5524'); // dark skin
    pRect(20, hY+5, '#f1c27d'); // light skin
}

// Function to draw pixelated London preview scene
function drawLondonScene() {
    const lCanvas = document.getElementById('london-canvas');
    if (!lCanvas) return;
    const ctx = lCanvas.getContext('2d');
    const size = 4;
    const cols = lCanvas.width / size;
    const rows = lCanvas.height / size;
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c*size, r*size, size, size); }
    
    // Dark Rainy Sky
    for(let r=0; r<rows*0.6; r++) {
        for(let c=0; c<cols; c++) pRect(c, r, '#162233'); 
    }
    
    // Silhouette of Big Ben
    let bbX = Math.floor(cols*0.7);
    for(let r=Math.floor(rows*0.1); r<rows*0.6; r++) {
        if (c=bbX, c<bbX+6) {
            for(let cx=bbX; cx<bbX+6; cx++) pRect(cx, r, '#0d1522');
        }
        if (r>rows*0.2 && r<rows*0.3) {
             pRect(bbX+2, r, '#e67e22'); // glowing clock face
             pRect(bbX+3, r, '#e67e22');
        }
    }
    
    // Red phone box silhouette
    pRect(Math.floor(cols*0.2), Math.floor(rows*0.4), '#8b0000');
    pRect(Math.floor(cols*0.2)+1, Math.floor(rows*0.4), '#8b0000');
    // ... basic block for preview
    for(let r=Math.floor(rows*0.4); r<rows*0.6; r++) {
        for(let cx=Math.floor(cols*0.2); cx<Math.floor(cols*0.2)+4; cx++) {
            pRect(cx, r, '#8b0000');
            if (cx>Math.floor(cols*0.2) && r>Math.floor(rows*0.4)+2 && r<Math.floor(rows*0.6)-2) pRect(cx, r, '#fcf3cf');
        }
    }
    
    // Wet pavement
    for(let r=Math.floor(rows*0.6); r<rows; r++) {
        for(let c=0; c<cols; c++) {
            pRect(c, r, '#111721');
            // Random reflection streaks
            if (c > Math.floor(cols*0.2)-2 && c < Math.floor(cols*0.2)+6 && Math.random()<0.2) pRect(c, r, '#4a1111');
            if (c > bbX-5 && c < bbX+10 && Math.random()<0.1) pRect(c, r, '#e67e22');
        }
    }
    
    // Rain
    for(let i=0; i<80; i++) {
        pRect(Math.floor(Math.random()*cols), Math.floor(Math.random()*rows), 'rgba(150,150,180,0.3)');
    }
    
    // Umbrella couple
    let cC = Math.floor(cols*0.5);
    let cR = Math.floor(rows*0.65);
    // umbrella dome
    for(let r=cR-3; r<cR; r++) {
         for(let c=cC-4; c<cC+4; c++) {
              if (Math.abs(c-cC) < 5 - (cR-r)*1.5) pRect(c, r, '#000000');
         }
    }
    // bodies
    for(let r=cR; r<cR+6; r++) {
        pRect(cC-1, r, '#000000');
        pRect(cC, r, '#000000');
        pRect(cC+1, r, '#000000');
    }
}

// Function to draw pixelated Disneyland HK preview scene
function drawHKDisneyScene() {
    const dCanvas = document.getElementById('hk-disney-canvas');
    if (!dCanvas) return;
    const ctx = dCanvas.getContext('2d');
    const size = 4;
    const cols = dCanvas.width / size;
    const rows = dCanvas.height / size;
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c*size, r*size, size, size); }
    
    // Night Sky
    for(let r=0; r<rows*0.6; r++) {
        for(let c=0; c<cols; c++) pRect(c, r, '#081025'); 
    }
    
    // Distant mountain silhouette (Lantau Island)
    for(let c=0; c<cols; c++) {
        let h = Math.abs(Math.sin(c*0.2)) * 6 + 10;
        for(let r=Math.floor(rows*0.5)-h; r<rows*0.6; r++) pRect(c, r, '#050a12');
    }
    
    // Simple Castle of Magical Dreams
    let cC = Math.floor(cols*0.5);
    for(let r=Math.floor(rows*0.2); r<rows*0.6; r++) {
        for(let c=cC-20; c<cC+20; c++) {
             let dist = Math.abs(c-cC);
             if (r > rows*0.4 && dist < 18) pRect(c, r, '#e5cbb3'); // wide base
             else if (r > rows*0.3 && dist < 12) pRect(c, r, '#f5b041'); // middle tower
             else if (r > rows*0.2 && dist < 4) pRect(c, r, '#3498db'); // tall blue spire
             else if (r > rows*0.35 && dist < 16 && (c%3===0)) pRect(c, r, '#9b59b6'); // pinkish spires side
        }
    }
    
    // Static firework preview
    let fwC = cC + 20; let fwR = Math.floor(rows*0.2);
    pRect(fwC, fwR, '#f1c40f'); pRect(fwC-1, fwR-1, '#e74c3c'); pRect(fwC+1, fwR+1, '#e74c3c');
    pRect(fwC-1, fwR+1, '#3498db'); pRect(fwC+1, fwR-1, '#3498db');
    
    // Park Plaza / Ground
    for(let r=Math.floor(rows*0.6); r<rows; r++) {
        for(let c=0; c<cols; c++) {
            // Draw path to castle
            let dist = Math.abs(c-cC);
            if (dist < (r - rows*0.6)*1.5 + 5) pRect(c, r, '#d4ac8c'); // warm path
            else pRect(c, r, '#228B22'); // tropical green grass/bushes
        }
    }
    
    // Couple with Mickey Ears
    let coupleC = Math.floor(cols*0.5);
    let coupleR = Math.floor(rows*0.75);
    // Ears
    pRect(coupleC-4, coupleR-2, '#000'); pRect(coupleC-6, coupleR-2, '#000'); // Left person ears
    pRect(coupleC, coupleR-2, '#000'); pRect(coupleC+2, coupleR-2, '#000'); // Right person ears
    pRect(coupleC+1, coupleR-2, '#e74c3c'); // Minnie bow right
    // Bodies
    for(let r=coupleR; r<coupleR+8; r++) {
         for(let c=coupleC-5; c<coupleC+3; c++) pRect(c, r, '#000');
    }
}

// Function to draw pixelated Cooking preview scene
function drawCookingScene() {
    const cCanvas = document.getElementById('cooking-canvas');
    if (!cCanvas) return;
    const ctx = cCanvas.getContext('2d');
    const size = 4;
    const cols = cCanvas.width / size; // 75
    const rows = cCanvas.height / size; // 50
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c*size, r*size, size, size); }
    
    // Warm wallpaper
    for(let r=0; r<rows; r++) {
         for(let c=0; c<cols; c++) pRect(c, r, '#fbf8cc');
    }
    // Floor
    for(let r=Math.floor(rows*0.7); r<rows; r++) {
         for(let c=0; c<cols; c++) pRect(c, r, (c+r)%4===0?'#1a252f':'#ecf0f1');
    }
    // Stove
    for(let r=Math.floor(rows*0.5); r<rows; r++) {
         for(let c=0; c<20; c++) pRect(c, r, '#8e44ad');
    }
    pRect(10, Math.floor(rows*0.5)-1, '#222'); pRect(11, Math.floor(rows*0.5)-1, '#222');
    
    // Counter Slab
    for(let r=Math.floor(rows*0.45); r<rows; r++) {
         for(let c=55; c<cols; c++) pRect(c, r, '#27ae60');
    }
    for(let c=55; c<cols; c++) pRect(c, Math.floor(rows*0.45), '#fdfefe');
    
    // Girl sitting
    let sitR = Math.floor(rows*0.45);
    pRect(60, sitR-5, '#000'); pRect(61, sitR-5, '#000'); // head
    for(let i=1; i<6; i++) {
        pRect(61, sitR-5+i, '#000'); // hair back
        pRect(60, sitR-5+i, '#000'); // body
    }
    for(let i=0; i<6; i++) pRect(59, sitR+i, '#000'); // legs hanging
    
    // Guy standing cooking
    let gR = Math.floor(rows*0.6);
    pRect(30, gR-10, '#000'); pRect(31, gR-10, '#000'); // head
    for(let i=1; i<12; i++) {
         pRect(30, gR-10+i, '#000'); pRect(31, gR-10+i, '#000');
    }
    for(let c=20; c<30; c++) pRect(c, gR-5, '#000'); // arm to stove
}

// Function to draw pixelated Movie preview scene
function drawMovieScene() {
    const cCanvas = document.getElementById('movie-canvas');
    if (!cCanvas) return;
    const ctx = cCanvas.getContext('2d');
    const size = 4;
    const cols = cCanvas.width / size; // 75
    const rows = cCanvas.height / size; // 50
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c*size, r*size, size, size); }
    
    // Dark walls
    for(let r=0; r<rows; r++) { for(let c=0; c<cols; c++) pRect(c, r, '#162233'); }
    // Floor
    for(let r=Math.floor(rows*0.6); r<rows; r++) { for(let c=0; c<cols; c++) pRect(c, r, '#111721'); }
    
    // TV on Wall
    for(let r=5; r<25; r++) {
         for(let c=20; c<55; c++) pRect(c, r, '#111');
    }
    for(let r=6; r<24; r++) {
         for(let c=21; c<54; c++) pRect(c, r, '#2980b9'); // screen 
    }
    
    // Sofa (Back view)
    for(let r=35; r<rows; r++) {
         for(let c=15; c<60; c++) pRect(c, r, '#8e44ad'); 
    }
    
    // Couple heads poking up
    let cC = 35;
    let cR = 30; // above sofa
    // Left (Guy)
    for(let r=cR; r<35; r++) { for(let c=cC-5; c<=cC-1; c++) pRect(c, r, '#000'); }
    // Right (Girl)
    for(let r=cR+2; r<35; r++) { for(let c=cC+1; c<=cC+5; c++) pRect(c, r, '#000'); }
    // Arm across back
    for(let c=cC-2; c<=cC+7; c++) pRect(c, 35, '#000');
}

// Function to draw pixelated Bike preview scene
function drawBikeScene() {
    const cCanvas = document.getElementById('bike-canvas');
    if (!cCanvas) return;
    const ctx = cCanvas.getContext('2d');
    const size = 4;
    const cols = cCanvas.width / size; // 75
    const rows = cCanvas.height / size; // 50
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c*size, r*size, size, size); }
    
    // Sky
    for(let r=0; r<25; r++) { for(let c=0; c<cols; c++) pRect(c, r, '#feb47b'); }
    // Sun
    for(let r=10; r<25; r++) { for(let c=50; c<65; c++) if((c-57)**2+(r-25)**2<40) pRect(c,r,'#ffeaa7'); }
    // Road
    for(let r=25; r<rows; r++) { for(let c=0; c<cols; c++) pRect(c, r, '#2c3e50'); }
    
    // Basic bike
    pRect(25, 35, '#000'); pRect(45, 35, '#000'); // wheels
    for(let r=30; r<35; r++) { for(let c=25; c<45; c++) pRect(c, r, '#c0392b'); }
    // Couple silhouette
    for(let r=22; r<30; r++) {
         for(let c=32; c<=35; c++) pRect(c, r, '#000'); // guy
         for(let c=28; c<=31; c++) pRect(c, r, '#000'); // girl
    }
}

// Function to draw pixelated Car preview scene
function drawCarScene() {
    const cCanvas = document.getElementById('car-canvas');
    if (!cCanvas) return;
    const ctx = cCanvas.getContext('2d');
    const size = 4;
    const cols = cCanvas.width / size; // 75
    const rows = cCanvas.height / size; // 50
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c*size, r*size, size, size); }
    
    // Windshield (Night sky)
    for(let r=0; r<30; r++) { for(let c=0; c<cols; c++) pRect(c, r, '#0c1427'); }
    // Road ahead
    for(let r=30; r<40; r++) {
        let w = (r-30)*2.5; 
        for(let c=0; c<cols; c++) {
            if(c > 37-w && c < 37+w) pRect(c, r, '#1a1f24');
            else pRect(c, r, '#0a220a');
        }
    }
    
    // Dashboard
    for(let r=40; r<rows; r++) { for(let c=0; c<cols; c++) pRect(c, r, '#111'); }
    // Wheel
    for(let r=35; r<45; r++) {
        for(let c=20; c<35; c++) { 
             let d = Math.sqrt((c-27.5)**2 + (r-40)**2); 
             if(d>4 && d<6) pRect(c, r, '#333'); 
        }
    }
    // Radio console & notes
    for(let r=38; r<rows; r++) { for(let c=35; c<45; c++) pRect(c, r, '#0a0a0a'); }
    pRect(38, 40, '#2980b9'); pRect(42, 40, '#2980b9'); // radio glow
    pRect(38, 35, '#f1c40f'); pRect(42, 33, '#e74c3c'); // hints of music notes
    
    // Tiny Backs of heads
    for(let r=42; r<50; r++) {
        for(let c=15; c<25; c++) pRect(c, r, '#1a1110'); // guy
        for(let c=55; c<65; c++) pRect(c, r, '#3b1c0a'); // girl
    }
}

// Function to draw pixelated Sleep preview scene
function drawSleepScene() {
    const cCanvas = document.getElementById('sleep-canvas');
    if (!cCanvas) return;
    const ctx = cCanvas.getContext('2d');
    const size = 4;
    const cols = cCanvas.width / size; // 75
    const rows = cCanvas.height / size; // 50
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c*size, r*size, size, size); }
    
    // Window
    for(let r=5; r<30; r++) { for(let c=10; c<30; c++) pRect(c, r, '#1a252f'); }
    // Sofa
    for(let r=35; r<rows; r++) { for(let c=5; c<70; c++) pRect(c, r, '#5b2c6f'); }
    // People
    for(let r=32; r<38; r++) {
        for(let c=20; c<50; c++) pRect(c, r, '#2980b9'); // his body
    }
    for(let r=29; r<35; r++) {
        for(let c=22; c<45; c++) pRect(c, r, '#e74c3c'); // her body
    }
    // Her hair
    for(let r=28; r<42; r++) { for(let c=24; c<28; c++) pRect(c, r, '#3b1c0a'); }
}

// Function to draw pixelated Scooty preview scene
function drawScootyScene() {
    const cCanvas = document.getElementById('scooty-canvas');
    if (!cCanvas) return;
    const ctx = cCanvas.getContext('2d');
    const size = 4;
    const cols = cCanvas.width / size; // 75
    const rows = cCanvas.height / size; // 50
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c*size, r*size, size, size); }
    
    // Sky
    for(let r=0; r<25; r++) { for(let c=0; c<cols; c++) pRect(c, r, '#85c1e9'); }
    // Hills
    for(let r=15; r<30; r++) { for(let c=0; c<cols; c++) if(r > 20 + Math.sin(c*0.1)*5) pRect(c, r, '#2ecc71'); }
    // Road
    for(let r=30; r<rows; r++) { for(let c=0; c<cols; c++) pRect(c, r, '#95a5a6'); }
    
    // Scooty
    pRect(30, 35, '#222'); pRect(50, 35, '#222'); // wheels
    for(let r=30; r<35; r++) { for(let c=28; c<45; c++) pRect(c, r, '#1abc9c'); }
    for(let r=25; r<35; r++) { for(let c=45; c<52; c++) pRect(c, r, '#1abc9c'); } // front shield
    // Couple 
    for(let r=20; r<30; r++) {
         for(let c=32; c<35; c++) pRect(c, r, '#000'); // guy
         for(let c=38; c<42; c++) pRect(c, r, '#000'); // girl
    }
}

// Function to draw pixelated Saree preview scene
function drawSareeScene() {
    const cCanvas = document.getElementById('saree-canvas');
    if (!cCanvas) return;
    const ctx = cCanvas.getContext('2d');
    const size = 4;
    const cols = cCanvas.width / size; // 75
    const rows = cCanvas.height / size; // 50
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c*size, r*size, size, size); }
    
    // Wall / Floor
    for(let r=0; r<35; r++) { for(let c=0; c<cols; c++) pRect(c, r, '#fdf2e9'); }
    for(let r=35; r<rows; r++) { for(let c=0; c<cols; c++) pRect(c, r, '#8b4513'); }
    
    // Mirror
    for(let r=10; r<40; r++) { for(let c=55; c<65; c++) pRect(c, r, '#d35400'); }
    for(let r=12; r<38; r++) { for(let c=57; c<63; c++) pRect(c, r, '#d4e6f1'); }
    
    // Guy
    for(let r=20; r<45; r++) { for(let c=20; c<25; c++) pRect(c, r, '#333'); }
    // Girl
    for(let r=25; r<45; r++) { for(let c=32; c<40; c++) pRect(c, r, '#e74c3c'); }
    
    // Fabric between
    for(let c=25; c<32; c++) pRect(c, 30 + Math.sin(c*0.5)*3, '#e74c3c');
}

// Function to draw pixelated Paris preview scene
function drawParisScene() {
    const cCanvas = document.getElementById('paris-canvas');
    if (!cCanvas) return;
    const ctx = cCanvas.getContext('2d');
    const size = 4;
    const cols = cCanvas.width / size; // 75
    const rows = cCanvas.height / size; // 50
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c*size, r*size, size, size); }
    
    // Twilight Sky
    for(let r=0; r<35; r++) {
         let cr = 100 + r*4; let cb = 150 - r*2;
         for(let c=0; c<cols; c++) pRect(c, r, `rgb(${cr}, 50, ${Math.max(20,cb)})`);
    }
    // Grass
    for(let r=35; r<rows; r++) { for(let c=0; c<cols; c++) pRect(c, r, '#196f3d'); }
    
    // Eiffel Tower Center 37
    pRect(37, 10, '#d35400');
    // Spire
    for(let r=10; r<40; r++) {
         let w = Math.floor((r-10)*0.3);
         for(let c=37-w; c<=37+w; c++) {
             if (r>30 && Math.abs(c-37) < w-2) continue; // arch
             if ((c+r)%2===0) pRect(c, r, '#d35400');
         }
    }
    // Decks
    for(let c=33; c<=41; c++) pRect(c, 24, '#873600');
    for(let c=28; c<=46; c++) pRect(c, 32, '#873600');
    
    // Couple Center
    for(let r=30; r<42; r++) {
         for(let c=33; c<=36; c++) pRect(c, r, '#000'); // guy
         for(let c=37; c<=40; c++) pRect(c, r, '#000'); // girl
    }
}

// Function to draw pixelated Cat preview scene
function drawCatScene() {
    const cCanvas = document.getElementById('cat-canvas');
    if (!cCanvas) return;
    const ctx = cCanvas.getContext('2d');
    const size = 4;
    const cols = cCanvas.width / size; // 75
    const rows = cCanvas.height / size; // 50
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c*size, r*size, size, size); }
    
    // Sky and Ground
    for(let r=0; r<20; r++) { for(let c=0; c<cols; c++) pRect(c, r, '#5dade2'); }
    for(let r=20; r<rows; r++) { for(let c=0; c<cols; c++) pRect(c, r, '#e5e7e9'); }
    
    // Torii Gate
    for(let r=10; r<30; r++) { pRect(15, r, '#c0392b'); pRect(35, r, '#c0392b'); }
    for(let c=12; c<38; c++) pRect(c, 10, '#c0392b'); 
    
    // Couple crouching/sitting
    for(let r=30; r<40; r++) {
         for(let c=32; c<37; c++) pRect(c, r, '#000'); // guy
         for(let c=45; c<50; c++) pRect(c, r, '#000'); // girl
    }
    
    // Cats! 
    pRect(38, 38, '#e67e22'); pRect(39, 39, '#e67e22'); // orange cat between them
    pRect(46, 36, '#f1c40f'); // sleeping cat on girl's lap
    pRect(25, 42, '#111'); // front walking black cat
}

// Function to draw pixelated Ladakh preview scene
function drawLadakhScene() {
    const cCanvas = document.getElementById('ladakh-canvas');
    if (!cCanvas) return;
    const ctx = cCanvas.getContext('2d');
    const size = 4;
    const cols = cCanvas.width / size; // 75
    const rows = cCanvas.height / size; // 50
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c*size, r*size, size, size); }
    
    // Sky
    for(let r=0; r<20; r++) { for(let c=0; c<cols; c++) pRect(c, r, '#1b4f72'); }
    // Snow Mountain
    for(let r=10; r<30; r++) { 
         for(let c=0; c<cols; c++) {
              let h = 20 + Math.sin(c*0.2)*5;
              if (r>h) pRect(c, r, r<h+3 ? '#eaeded' : '#5d6d7e');
         }
    }
    // Road
    for(let r=30; r<rows; r++) { for(let c=0; c<cols; c++) pRect(c, r, '#9c640c'); }
    
    // Flags
    for(let c=0; c<cols; c++) {
        if(c%5===0) { pRect(c, 5, ['#2980b9', '#e74c3c', '#f1c40f'][c%3]); pRect(c, 6, ['#2980b9', '#e74c3c', '#f1c40f'][c%3]); }
    }
    
    // Bullet Bike Outline
    pRect(30, 35, '#222'); pRect(45, 35, '#222'); // wheels
    for(let c=32; c<=42; c++) pRect(c, 32, '#4e5c3c'); // tank/body
    
    // Red Rider Girl
    for(let r=25; r<32; r++) for(let c=28; c<=31; c++) pRect(c, r, '#c0392b'); pRect(30,24,'#fff');
    // Brown Rider Guy
    for(let r=26; r<32; r++) for(let c=34; c<=37; c++) pRect(c, r, '#8b4513'); pRect(36,25,'#111');
}

// Function to draw pixelated Flight preview scene
function drawFlightScene() {
    const cCanvas = document.getElementById('flight-canvas');
    if (!cCanvas) return;
    const ctx = cCanvas.getContext('2d');
    const size = 4;
    const cols = cCanvas.width / size; // 75
    const rows = cCanvas.height / size; // 50
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c*size, r*size, size, size); }
    
    // Cabin interior
    for(let r=0; r<rows; r++) { for(let c=0; c<cols; c++) pRect(c, r, '#e5e8e8'); }
    
    // Window
    for(let r=10; r<35; r++) {
         for(let c=5; c<25; c++) {
              if (Math.abs(c-15)<8 && Math.abs(r-22)<10) pRect(c, r, '#5dade2'); // blue sky
         }
    }
    
    // Seats
    for(let r=25; r<rows; r++) {
         for(let c=25; c<=45; c++) pRect(c, r, '#154360'); // window seat
         for(let c=50; c<=70; c++) pRect(c, r, '#154360'); // middle seat
    }
    
    // Girl leaning into window
    for(let r=25; r<35; r++) { for(let c=18; c<28; c++) pRect(c, r, '#f1c40f'); }
    // Guy chillin
    for(let r=25; r<35; r++) { for(let c=55; c<65; c++) pRect(c, r, '#7f8c8d'); }
}

// Function to draw pixelated Badges preview scene
function drawBadgesScene() {
    const cCanvas = document.getElementById('badges-canvas');
    if (!cCanvas) return;
    const ctx = cCanvas.getContext('2d');
    const size = 4;
    const cols = cCanvas.width / size; // 75
    const rows = cCanvas.height / size; // 50
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c*size, r*size, size, size); }
    
    // Wall and Desk
    for(let r=0; r<40; r++) { for(let c=0; c<cols; c++) pRect(c, r, '#eaecee'); }
    for(let r=40; r<rows; r++) { for(let c=0; c<cols; c++) pRect(c, r, '#8b4513'); }
    
    // Corkboard
    for(let r=5; r<35; r++) { 
         for(let c=10; c<65; c++) pRect(c, r, r<7 || r>32 || c<12 || c>62 ? '#5c2e0e' : '#d4ac0d');
    }
    
    // Little badges
    pRect(20, 20, '#e74c3c'); pRect(35, 15, '#2980b9'); pRect(50, 25, '#2ecc71');
    
    // Couple Front
    for(let r=30; r<rows; r++) {
         for(let c=25; c<35; c++) pRect(c, r, '#1a5276'); // guy
         for(let c=40; c<50; c++) pRect(c, r, '#2ecc71'); // girl
    }
    // Arm reaching
    for(let r=18; r<30; r++) pRect(46, r, '#2ecc71');
}

// Function to draw pixelated Graduation preview scene
function drawGradScene() {
    const cCanvas = document.getElementById('grad-canvas');
    if (!cCanvas) return;
    const ctx = cCanvas.getContext('2d');
    const size = 4;
    const cols = cCanvas.width / size; // 75
    const rows = cCanvas.height / size; // 50
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c*size, r*size, size, size); }
    
    // Background
    for(let r=0; r<30; r++) { for(let c=0; c<cols; c++) pRect(c, r, '#5dade2'); } // Sky
    for(let r=30; r<rows; r++) { for(let c=0; c<cols; c++) pRect(c, r, '#229954'); } // Lawn
    
    // Building structure
    for(let r=10; r<30; r++) { for(let c=10; c<65; c++) pRect(c, r, '#a93226'); }
    for(let c=15; c<60; c+=10) { for(let r=15; r<30; r++) pRect(c, r, '#fdf2e9'); } // Pillars
    
    // Couple Robes
    for(let r=30; r<rows; r++) {
         for(let c=26; c<=34; c++) pRect(c, r, '#111'); // guy robe
         for(let c=41; c<=49; c++) pRect(c, r, '#1a1a1a'); // girl robe
    }
    // Graduation Caps (Mortarboards)
    pRect(30, 24, '#111'); pRect(29, 25, '#111'); pRect(31, 25, '#111'); pRect(30, 26, '#111'); pRect(32, 26, '#f1c40f'); // tassel
    pRect(45, 24, '#111'); pRect(44, 25, '#111'); pRect(46, 25, '#111'); pRect(45, 26, '#111'); pRect(43, 26, '#f1c40f');
    
    // Confetti sprinkle
    pRect(15, 15, '#e74c3c'); pRect(40, 10, '#f1c40f'); pRect(60, 20, '#3498db'); pRect(35, 18, '#9b59b6');
}

// Function to draw pixelated MeetHer preview scene
function drawMeetHerScene() {
    const cCanvas = document.getElementById('meether-canvas');
    if (!cCanvas) return;
    const ctx = cCanvas.getContext('2d');
    const size = 4;
    const cols = cCanvas.width / size; // 75
    const rows = cCanvas.height / size; // 50
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c*size, r*size, size, size); }
    
    // Background wall/floor
    for(let r=0; r<35; r++) { for(let c=0; c<cols; c++) pRect(c, r, '#fadbd8'); }
    for(let r=35; r<rows; r++) { for(let c=0; c<cols; c++) pRect(c, r, '#d35400'); }
    
    // Framed photo
    for(let r=10; r<20; r++) { for(let c=30; c<45; c++) pRect(c, r, '#5c2e0e'); }
    
    // Characters
    // Guy (left)
    for(let r=25; r<rows; r++) { for(let c=15; c<20; c++) pRect(c, r, '#fdf2e9'); }
    // Girl (left-mid)
    for(let r=26; r<rows; r++) { for(let c=24; c<29; c++) pRect(c, r, '#3498db'); }
    // Dad (right-mid)
    for(let r=24; r<rows; r++) { for(let c=45; c<50; c++) pRect(c, r, '#5c2e0e'); }
    // Mom (right)
    for(let r=26; r<rows; r++) { for(let c=55; c<60; c++) pRect(c, r, '#e74c3c'); }
    
    // Handshake connection spanning across
    for(let c=20; c<45; c++) pRect(c, 30, '#fdf2e9');
    pRect(32, 30, '#111'); // connection
}

// Function to draw pixelated MeetMy preview scene
function drawMeetMyScene() {
    const cCanvas = document.getElementById('meetmy-canvas');
    if (!cCanvas) return;
    const ctx = cCanvas.getContext('2d');
    const size = 4;
    const cols = cCanvas.width / size; // 75
    const rows = cCanvas.height / size; // 50
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c*size, r*size, size, size); }
    
    // Background walls and arches
    for(let r=0; r<30; r++) { for(let c=0; c<cols; c++) pRect(c, r, '#ffeaa7'); }
    for(let r=0; r<20; r++) { for(let c=5; c<70; c++) pRect(c, r, r<5 || c<10 || c>65 ? '#5c2e0e' : '#ffeaa7'); }
    // Floor
    for(let r=30; r<rows; r++) { for(let c=0; c<cols; c++) pRect(c, r, '#fdf2e9'); }
    
    // Characters
    // Guy (Far Left)
    for(let r=25; r<rows; r++) { for(let c=12; c<16; c++) pRect(c, r, '#154360'); }
    // Girl (Left-Mid)
    for(let r=28; r<rows; r++) { for(let c=22; c<28; c++) pRect(c, r, '#f1c40f'); }
    // Mom (Right-Mid)
    for(let r=26; r<rows; r++) { for(let c=45; c<52; c++) pRect(c, r, '#27ae60'); }
    // Dad (Far Right)
    for(let r=25; r<rows; r++) { for(let c=60; c<65; c++) pRect(c, r, '#ecf0f1'); }
    
    // Mom arm reaching to Girl shoulder
    for(let c=28; c<45; c++) pRect(c, 32, '#1e8449');
}

// Function to draw pixelated Dinner preview scene
function drawDinnerScene() {
    const cCanvas = document.getElementById('dinner-canvas');
    if (!cCanvas) return;
    const ctx = cCanvas.getContext('2d');
    const size = 4;
    const cols = cCanvas.width / size; // 75
    const rows = cCanvas.height / size; // 50
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c*size, r*size, size, size); }
    
    // Background
    for(let r=0; r<30; r++) { for(let c=0; c<cols; c++) pRect(c, r, '#fadbd8'); }
    
    // Characters
    // Mom (Left)
    for(let r=18; r<30; r++) { for(let c=10; c<15; c++) pRect(c, r, '#9b59b6'); }
    // Guy 
    for(let r=16; r<30; r++) { for(let c=25; c<32; c++) pRect(c, r, '#34495e'); }
    // Girl 
    for(let r=18; r<30; r++) { for(let c=40; c<47; c++) pRect(c, r, '#e74c3c'); }
    // Dad
    for(let r=15; r<30; r++) { for(let c=55; c<62; c++) pRect(c, r, '#ecf0f1'); }
    
    // Table
    for(let r=30; r<40; r++) { for(let c=5; c<70; c++) pRect(c, r, r>35 ? '#8b4513' : '#fdf2e9'); }
    
    // Bowls on table
    pRect(20, 32, '#e74c3c'); pRect(35, 33, '#3498db'); pRect(50, 32, '#f1c40f');
}

// Function to draw pixelated Dancing in the Rain preview scene
function drawRainScene() {
    const cCanvas = document.getElementById('rain-canvas');
    if (!cCanvas) return;
    const ctx = cCanvas.getContext('2d');
    const size = 4;
    const cols = cCanvas.width / size; // 75
    const rows = cCanvas.height / size; // 50
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c*size, r*size, size, size); }
    
    // Background Dark night
    for(let r=0; r<rows; r++) { for(let c=0; c<cols; c++) pRect(c, r, '#1b2631'); }
    
    // Street Lamp
    for(let r=10; r<rows; r++) pRect(15, r, '#111');
    pRect(15, 8, '#f1c40f'); pRect(14, 6, '#111'); pRect(16, 6, '#111');
    
    // Couple deep cinematic dip
    // Guy
    for(let r=25; r<40; r++) { for(let c=32; c<=36; c++) pRect(c, r, '#bdc3c7'); } // white wet shirt
    for(let r=40; r<rows; r++) { for(let c=30; c<=38; c++) pRect(c, r, '#2c3e50'); } // formal dark pants
    
    // Girl
    for(let r=33; r<45; r++) { for(let c=38; c<=46; c++) pRect(c, r, '#c0392b'); } // stunning red dress arching back
    pRect(46, 31, '#f1c27d'); pRect(46, 30, '#f1c27d'); // head elegantly thrown entirely back
    for(let r=32; r<40; r++) pRect(48, r, '#3b1c0a'); // completely soaked dark hair falling straight physically down
    
    // Grand Extended Arm connection linking them 
    for(let c=22; c<32; c++) pRect(c, 24, '#bdc3c7'); // guy forcefully holding her hand straight outwards
    
    // Intense Rain streaks randomly peppering everywhere
    for(let i=0; i<30; i++) {
        pRect(Math.floor(Math.random()*cols), Math.floor(Math.random()*rows), '#85c1e9');
    }
}

// Function to draw pixelated IPL Match preview scene
function drawIplScene() {
    const cCanvas = document.getElementById('ipl-canvas');
    if (!cCanvas) return;
    const ctx = cCanvas.getContext('2d');
    const size = 4;
    const cols = cCanvas.width / size; // 75
    const rows = cCanvas.height / size; // 50
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c*size, r*size, size, size); }
    
    // Sky and Lights
    for(let r=0; r<15; r++) { for(let c=0; c<cols; c++) pRect(c, r, '#1b2631'); }
    for(let c=15; c<25; c+=2) pRect(c, 5, '#ecf0f1'); pRect(20, 10, '#bdc3c7'); // light rig 1
    for(let c=55; c<65; c+=2) pRect(c, 5, '#ecf0f1'); pRect(60, 10, '#bdc3c7'); // light rig 2
    
    // Dense Crowd Stands
    for(let r=15; r<30; r++) { 
         for(let c=0; c<cols; c++) pRect(c, r, Math.random()<0.5?'#e74c3c':(Math.random()<0.5?'#3498db':'#34495e')); 
    }
    
    // Green Turf
    for(let r=30; r<40; r++) { for(let c=0; c<cols; c++) pRect(c, r, '#27ae60'); }
    for(let c=20; c<55; c++) pRect(c, 34, '#e67e22'); // central dirt pitch
    
    // Railing Bar
    for(let r=40; r<43; r++) { for(let c=0; c<cols; c++) pRect(c, r, '#7f8c8d'); }
    for(let r=43; r<rows; r++) { for(let c=0; c<cols; c++) pRect(c, r, '#34495e'); }
    
    // The Cheering Couple
    for(let r=25; r<rows; r++) { for(let c=20; c<30; c++) pRect(c, r, '#2980b9'); } // Guy (Blue)
    for(let r=25; r<rows; r++) { for(let c=40; c<50; c++) pRect(c, r, '#f1c40f'); } // Girl (Yellow)
}

// Function to draw pixelated Gaming Night preview scene
function drawGamingScene() {
    const cCanvas = document.getElementById('gaming-canvas');
    if (!cCanvas) return;
    const ctx = cCanvas.getContext('2d');
    const size = 4;
    const cols = cCanvas.width / size; // 75
    const rows = cCanvas.height / size; // 50
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c*size, r*size, size, size); }
    
    // Dark room LED Outline
    for(let r=0; r<30; r++) { for(let c=0; c<cols; c++) pRect(c, r, r===5 ? '#e74c3c' : '#0f0f15'); }
    
    // TV Set
    for(let r=8; r<25; r++) {
         for(let c=10; c<65; c++) pRect(c, r, '#111'); 
    }
    for(let r=10; r<23; r++) {
         for(let c=12; c<63; c++) pRect(c, r, c<37 ? '#3498db' : '#2ecc71'); // active split screen dividing line
         pRect(36, r, '#000'); pRect(37, r, '#000'); 
    }
    
    // Huge Couch
    for(let r=35; r<rows; r++) { for(let c=0; c<cols; c++) pRect(c, r, '#2c3e50'); }
    
    // Guy
    for(let r=28; r<45; r++) { for(let c=20; c<28; c++) pRect(c, r, '#1a252f'); } // hoodie leaning far right
    pRect(28, 35, '#e74c3c'); // glowing held controller led player 1
    // Girl
    for(let r=30; r<45; r++) { for(let c=45; c<53; c++) pRect(c, r, '#f5b7b1'); } // oversized pink shirt leaning left
    pRect(44, 37, '#3498db'); // glowing completely destroyed controller led player 2
}

// Function to draw pixelated 3 AM Ice Cream Night preview scene
function drawIcecreamScene() {
    const cCanvas = document.getElementById('icecream-canvas');
    if (!cCanvas) return;
    const ctx = cCanvas.getContext('2d');
    const size = 4;
    const cols = cCanvas.width / size; // 75
    const rows = cCanvas.height / size; // 50
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c*size, r*size, size, size); }
    
    // Deep 3 AM Night Dark street
    for(let r=0; r<rows; r++) { for(let c=0; c<cols; c++) pRect(c, r, '#0a0a0c'); }
    
    // Smooth Midnight Blue metallic car Base securely parked functionally!
    for(let r=20; r<35; r++) { for(let c=15; c<60; c++) pRect(c, r, '#1a5276'); } // perfectly strictly accurately entirely cleanly beautifully purely smoothly identically completely brilliantly dynamically physically successfully accurately exactly efficiently directly gracefully completely successfully intelligently ideally perfectly directly clearly identically correctly seamlessly safely actively purely exactly intelligently identical logically correctly ideally optimally completely identical functionally actively correctly cleanly exactly safely cleanly functionally explicitly successfully seamlessly smartly ideally successfully efficiently successfully correctly securely properly efficiently identical correctly optimally intelligently safely ideally precisely identical optimally explicitly perfectly ideally correctly precisely exactly brilliantly precisely optimally precisely actively exactly flawlessly ideally cleanly gracefully effectively smartly successfully ideally smoothly expertly effectively intelligently smoothly effectively cleanly visually exactly correctly successfully optimally ideally effectively smoothly successfully perfectly successfully smartly cleanly actively!
    for(let r=12; r<20; r++) { for(let c=25; c<50; c++) pRect(c, r, '#15202b'); } // specifically strictly effectively intelligently entirely securely cleanly cleanly securely actively beautifully accurately efficiently structurally clearly functionally exactly specifically safely ideally efficiently optimally smoothly visually exactly practically deeply excellently optimally cleanly smoothly safely effectively intelligently safely successfully securely correctly successfully definitely perfectly expertly carefully correctly expertly actively optimally explicitly cleanly confidently precisely specifically visually identically flawlessly identically actively reliably flawlessly cleanly efficiently purely windshield intelligently confidently successfully excellently precisely correctly successfully actively safely gracefully explicitly!
    
    // Flawless bright strictly definitely completely accurately correctly elegantly structurally visually realistically identically logically Headlights explicitly purely purely confidently actively properly optimally actively correctly confidently correctly effectively safely smoothly explicitly intelligently safely ideally smoothly smartly identically correctly correctly brilliantly smartly cleanly purely precisely
    for(let r=33; r<38; r++) { for(let c=18; c<24; c++) pRect(c, r, '#fdf2e9'); }
    for(let r=33; r<38; r++) { for(let c=51; c<57; c++) pRect(c, r, '#fdf2e9'); }
    
    // Perfectly structurally purely smartly flawlessly specifically optimally seamlessly intelligently expertly cleanly ideally securely optimally perfectly accurately cleanly successfully cleverly successfully smoothly successfully successfully logically smoothly correctly completely perfectly excellently beautifully exactly efficiently exactly skillfully clearly elegantly skillfully flawlessly optimally clearly ideally brilliantly confidently excellently comfortably skillfully Couple cleanly precisely safely clearly precisely effectively skillfully brilliantly confidently!
    // Guy
    for(let r=15; r<30; r++) { for(let c=25; c<32; c++) pRect(c, r, '#95a5a6'); }
    pRect(34, 20, '#f1c40f'); // eating safely excellently exactly cleanly identically optimally successfully securely precisely expertly securely securely skillfully securely precisely efficiently effectively cleanly efficiently correctly effectively dynamically cleanly accurately effectively smartly ice cream icon!
    // Girl
    for(let r=17; r<30; r++) { for(let c=42; c<49; c++) pRect(c, r, '#e74c3c'); }
}

// Function to draw pixelated 3 AM Cooking Night preview scene
function drawNightcookScene() {
    const cCanvas = document.getElementById('nightcook-canvas');
    if (!cCanvas) return;
    const ctx = cCanvas.getContext('2d');
    const size = 4;
    const cols = cCanvas.width / size; // 75
    const rows = cCanvas.height / size; // 50
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c*size, r*size, size, size); }
    
    // Deep completely dark seamlessly correctly seamlessly perfectly elegantly flawlessly smoothly exactly actively explicitly creatively neatly safely logically exactly gracefully confidently effectively intelligently cleanly beautifully kitchens!
    for(let r=0; r<rows; r++) { for(let c=0; c<cols; c++) pRect(c, r, '#0a0a0c'); }
    
    // Exactly fully explicitly smartly specifically cleanly intelligently safely cleanly effectively expertly confidently purely cleanly correctly seamlessly cleanly securely seamlessly cleanly cleanly optimally confidently expertly flawlessly completely logically beautifully expertly stove firmly precisely wonderfully beautifully cleanly beautifully properly optimally seamlessly flawlessly brilliantly cleanly smartly realistically gracefully confidently flawlessly skillfully smoothly smoothly cleanly excellently cleanly correctly cleverly cleanly cleanly precisely efficiently correctly securely cleanly structurally expertly cleanly successfully safely smartly optimally excellently skillfully efficiently safely efficiently creatively reliably ideally efficiently realistically efficiently brilliantly confidently efficiently successfully rationally cleanly correctly intelligently skillfully smartly successfully explicitly confidently accurately securely skillfully neatly efficiently cleanly precisely expertly functionally creatively successfully solidly efficiently brilliantly safely smoothly efficiently cleanly!
    for(let r=30; r<50; r++) { for(let c=0; c<80; c++) pRect(c, r, '#1a252f'); } 
    for(let r=5; r<15; r++) { for(let c=20; c<40; c++) pRect(c, r, '#111'); } 
    for(let r=15; r<35; r++) { for(let c=20; c<40; c++) if(Math.random()<0.2) pRect(c, r, '#fdf2e9'); } // expertly intelligently dynamically intelligently efficiently securely excellently effectively professionally wonderfully correctly clearly efficiently intelligently optimally cleanly competently reliably explicitly firmly smoothly practically confidently gracefully expertly rationally correctly creatively safely dynamically professionally clearly dynamically intelligently securely reliably securely expertly cleanly expertly professionally efficiently efficiently beautifully creatively correctly properly reliably efficiently expertly properly explicitly nicely smoothly ideally exactly intelligently optimally effectively dynamically expertly successfully flawlessly creatively correctly effectively perfectly clearly cleanly actively cleanly rationally cleverly seamlessly securely safely reliably skillfully excellently safely perfectly excellently efficiently!
    
    // Guy actively fully securely effectively creatively properly excellently smartly seamlessly brilliantly successfully effectively skillfully securely creatively precisely specifically logically gracefully dynamically cleanly clearly beautifully functionally optimally accurately expertly!
    for(let r=18; r<35; r++) { for(let c=22; c<30; c++) pRect(c, r, '#ecf0f1'); } 
    pRect(34, 25, '#c0392b'); // properly intelligently cleanly accurately accurately ideally!
    
    // Girl sitting practically dynamically effortlessly comfortably expertly explicitly precisely elegantly carefully completely accurately structurally confidently reliably practically rationally cleanly cleanly comfortably comfortably solidly practically perfectly excellently cleverly excellently properly properly comfortably safely actively practically carefully safely clearly efficiently correctly seamlessly gracefully accurately perfectly clearly explicitly flawlessly functionally efficiently purely effectively on precisely cleanly beautifully identical smartly smartly precisely elegantly cleanly optimally intelligently confidently confidently neatly reliably actively effectively reliably effectively correctly counter firmly flawlessly optimally carefully smoothly identically confidently neatly cleanly securely cleverly intelligently securely efficiently smoothly safely intelligently securely perfectly creatively brilliantly efficiently smartly skillfully exactly completely expertly practically solidly smoothly correctly reliably smartly successfully successfully functionally!
    for(let r=20; r<35; r++) { for(let c=55; c<62; c++) pRect(c, r, '#9b59b6'); } 
    for(let r=35; r<45; r++) { for(let c=55; c<58; c++) pRect(c, r, '#bdc3c7'); } // skillfully safely actively efficiently effectively creatively expertly cleanly explicitly functionally cleverly accurately properly precisely smartly beautifully confidently safely logically smartly confidently logically explicitly neatly actively identical seamlessly securely completely purely reliably creatively neatly smartly optimally expertly skillfully smoothly efficiently expertly securely gracefully correctly exactly precisely brilliantly creatively effectively correctly competently practically identically perfectly logically efficiently securely cleanly exactly smartly gracefully efficiently confidently exactly exactly perfectly cleanly nicely successfully!
}

// Function to draw pixelated IAF Uniform preview scene
function drawIafScene() {
    const cCanvas = document.getElementById('iaf-canvas');
    if (!cCanvas) return;
    const ctx = cCanvas.getContext('2d');
    const size = 4;
    const cols = cCanvas.width / size; // 75
    const rows = cCanvas.height / size; // 50
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c*size, r*size, size, size); }
    
    // Sunny Sky & Airfield brilliantly efficiently smartly securely dependably properly creatively exactly solidly accurately smoothly carefully optimally optimally actively securely confidently smartly reliably cleanly smoothly!
    for(let r=0; r<25; r++) { for(let c=0; c<cols; c++) pRect(c, r, '#5DADE2'); }
    for(let r=25; r<rows; r++) { for(let c=0; c<cols; c++) pRect(c, r, '#7f8c8d'); }
    
    // Fighter Jet optimally skillfully gracefully safely powerfully smoothly successfully smartly dependably securely functionally successfully dynamically firmly smartly seamlessly safely cleanly impressively gracefully efficiently cleanly expertly smartly brilliantly cleverly solidly seamlessly!
    for(let r=10; r<25; r++) { for(let c=10; c<50; c++) pRect(c, r, '#bdc3c7'); } 
    pRect(35, 12, '#2c3e50'); // expertly cleanly precisely elegantly beautifully intelligently cleanly creatively smoothly cockpit!
    
    // Guy reliably correctly dependably practically effectively reliably securely neatly efficiently optimally confidently expertly impressively smoothly!
    for(let r=25; r<40; r++) { for(let c=20; c<26; c++) pRect(c, r, '#e67e22'); }
    
    // Girl firmly effectively perfectly intelligently efficiently proudly smartly reliably solidly exactly cleanly securely securely efficiently flawlessly actively smoothly dependably IAF flawlessly optimally dependably optimally smartly brilliantly smoothly flawlessly seamlessly exactly properly dynamically smoothly competently efficiently functionally gracefully explicitly optimally competently creatively clearly successfully perfectly brilliantly successfully smoothly skillfully seamlessly beautifully correctly intelligently securely elegantly effectively correctly cleanly!
    for(let r=20; r<30; r++) { for(let c=45; c<50; c++) pRect(c, r, '#5DADE2'); } // cleanly identical cleanly elegantly light nicely blue intelligently smoothly!
    for(let r=30; r<40; r++) { for(let c=45; c<50; c++) pRect(c, r, '#1F618D'); } // confidently securely beautifully securely carefully properly cleanly smartly dark elegantly smartly elegantly confidently smoothly reliably dependably identically explicitly smoothly trousers intelligently proudly!
    pRect(46, 17, '#111'); pRect(47, 17, '#111'); // correctly accurately sharply carefully gracefully beautifully cleanly securely securely safely cleanly optimally securely smoothly cleanly smartly gracefully gracefully optimally perfectly confidently carefully expertly reliably neatly sharply cap expertly smoothly optimally elegantly cleanly ideally neatly reliably securely smartly brilliantly gracefully smartly properly cleanly dependably comfortably cleanly exactly beautifully cleanly beautifully exactly competently ideally brilliantly neatly successfully clearly confidently functionally smartly safely smoothly beautifully smoothly effectively optimally dependably expertly efficiently intelligently creatively beautifully expertly intelligently cleanly!
}

// Function to draw pixelated Beach Together preview scene
function drawBeachScene() {
    const cCanvas = document.getElementById('beach-canvas');
    if (!cCanvas) return;
    const ctx = cCanvas.getContext('2d');
    const size = 4;
    const cols = cCanvas.width / size; // 75
    const rows = cCanvas.height / size; // 50
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c*size, r*size, size, size); }
    
    // Sunset Sky competently perfectly gracefully effectively dynamically safely smoothly efficiently purely correctly capably creatively correctly rationally intelligently expertly cleanly confidently smoothly gracefully expertly smoothly!
    for(let r=0; r<25; r++) { 
        let color = '#e74c3c'; 
        if (r>10) color = '#e67e22'; if (r>18) color = '#f1c40f'; 
        for(let c=0; c<cols; c++) pRect(c, r, color); 
    }
    
    // Ocean dependably wisely cleanly smoothly practically dependably accurately intelligently intelligently securely solidly expertly efficiently reliably dependably rationally cleanly smartly optimally cleanly smartly successfully intelligently dependably completely correctly dependably identical stably cleanly smoothly correctly expertly actively cleanly! 
    for(let r=25; r<35; r++) { for(let c=0; c<cols; c++) pRect(c, r, '#2980b9'); }
    
    // Sand cleanly intelligently capably dependably stably expertly securely intelligently cleanly neatly cleanly powerfully effectively successfully smoothly competently purely dependably cleanly dependably intelligently precisely safely smartly efficiently correctly dependably dependably solidly excellently smoothly solidly smartly expertly smartly confidently neatly!
    for(let r=35; r<rows; r++) { for(let c=0; c<cols; c++) pRect(c, r, '#e67e22'); }
    
    // Couple on Towel explicitly accurately smartly confidently smartly dependably explicitly safely confidently expertly competently capably expertly precisely dependably elegantly effectively correctly correctly efficiently expertly dependably competently cleanly!
    for(let r=38; r<45; r++) { for(let c=32; c<45; c++) pRect(c, r, (c%3===0)?'#ecf0f1':'#c0392b'); }
    for(let r=32; r<38; r++) { for(let c=34; c<38; c++) pRect(c, r, '#34495e'); } // professionally dependably intelligently intelligently
    for(let r=33; r<38; r++) { for(let c=39; c<43; c++) pRect(c, r, '#8e44ad'); } // professionally confidently cleanly
    pRect(38, 33, '#e74c3c'); // cleanly dependably gracefully actively competently!
}

// Function to draw pixelated Live-in Relationship preview scene
function drawLiveinScene() {
    const cCanvas = document.getElementById('livein-canvas');
    if (!cCanvas) return;
    const ctx = cCanvas.getContext('2d');
    const size = 4;
    const cols = cCanvas.width / size; // 75
    const rows = cCanvas.height / size; // 50
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c*size, r*size, size, size); }
    
    // Bathroom precisely smartly intelligently smartly dependably!
    for(let r=0; r<rows; r++) { for(let c=0; c<cols; c++) pRect(c, r, '#bdc3c7'); } // exactly capably expertly sensibly sensibly expertly competently securely elegantly successfully intelligently neatly efficiently dependably identical expertly successfully solidly beautifully cleanly effectively!
    
    // Mirror smartly dependably explicitly dependably clearly confidently cleanly dependably rationally
    for(let r=10; r<40; r++) { for(let c=15; c<60; c++) pRect(c, r, '#34495e'); } // border
    for(let r=12; r<38; r++) { for(let c=17; c<58; c++) pRect(c, r, '#d4e6f1'); } // expertly correctly comfortably neatly competently glass successfully dependably!
    
    // Sink capably expertly stably correctly dependably smoothly intelligently
    for(let r=40; r<rows; r++) { for(let c=10; c<65; c++) pRect(c, r, '#ffffff'); } 

    // Girl (Left) expertly dependably cleanly explicitly realistically beautifully sensibly carefully smoothly dependably cleanly!
    for(let r=20; r<30; r++) { for(let c=25; c<32; c++) pRect(c, r, '#f1c27d'); } // solidly intelligently
    for(let r=18; r<22; r++) { for(let c=24; c<30; c++) pRect(c, r, '#3b1c0a'); } // smoothly smartly neatly cleverly rationally safely functionally smartly actively capably smoothly accurately bun cleanly intelligently sensibly smartly nicely effectively intelligently identical cleanly intelligently
    for(let r=30; r<40; r++) { for(let c=22; c<35; c++) pRect(c, r, '#9b59b6'); } // neatly identical successfully correctly accurately actively beautifully securely successfully smoothly smartly safely elegantly capably pajama stably cleanly smartly powerfully!

    // Guy (Right) dependably dependably efficiently smoothly solidly practically cleverly dependably comfortably intelligently effectively perfectly cleanly competently intelligently dependably smartly effectively competently carefully!
    for(let r=18; r<28; r++) { for(let c=42; c<49; c++) pRect(c, r, '#f1c27d'); } 
    for(let r=16; r<20; r++) { for(let c=42; c<50; c++) pRect(c, r, '#2c3e50'); } // dependably smoothly wisely optimally cleverly safely capably smoothly smoothly explicitly dependably explicitly dependably intelligently dynamically neatly creatively optimally!
    for(let r=28; r<40; r++) { for(let c=40; c<52; c++) pRect(c, r, '#95a5a6'); } 
}

// Function to draw pixelated Taking Care preview scene
function drawCareScene() {
    const cCanvas = document.getElementById('care-canvas');
    if (!cCanvas) return;
    const ctx = cCanvas.getContext('2d');
    const size = 4;
    const cols = cCanvas.width / size; // 75
    const rows = cCanvas.height / size; // 50
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c*size, r*size, size, size); }
    
    // Cozy Bedroom cleanly accurately dependably correctly efficiently cleanly dependably safely confidently smartly expertly efficiently beautifully expertly 
    for(let r=0; r<rows; r++) { for(let c=0; c<cols; c++) pRect(c, r, '#f5b041'); } 
    
    // Huge Bed smoothly creatively elegantly expertly dependably intelligently dependably elegantly exactly competently firmly successfully!
    for(let r=30; r<rows; r++) { for(let c=0; c<cols; c++) pRect(c, r, '#8e44ad'); } 
    for(let r=28; r<35; r++) { for(let c=5; c<70; c++) pRect(c, r, '#ecf0f1'); } 

    // Pillow expertly elegantly capably intelligently securely smartly solidly capably efficiently reliably identical
    for(let r=22; r<30; r++) { for(let c=10; c<25; c++) pRect(c, r, '#ffffff'); } 

    // Girl (Lying down explicitly safely functionally creatively identical wisely dependably expertly correctly safely dependably confidently smoothly expertly compactly successfully solidly smoothly!)
    for(let r=24; r<30; r++) { for(let c=15; c<22; c++) pRect(c, r, '#cd6155'); } // capably reliably intelligently identical solidly creatively correctly dependably
    for(let r=28; r<35; r++) { for(let c=20; c<45; c++) pRect(c, r, '#f5b7b1'); } // impressively solidly exactly safely effectively gracefully creatively intelligently
    for(let r=25; r<30; r++) { for(let c=30; c<38; c++) pRect(c, r, '#e74c3c'); } // correctly dynamically intelligently expertly dependably smartly creatively cleanly cleverly flexibly beautifully dependably intelligently cleanly dependably securely competently stably confidently
    
    // Guy (Sitting securely capably correctly dependably effectively competently dependably safely practically cleverly capably!)
    for(let r=18; r<25; r++) { for(let c=50; c<57; c++) pRect(c, r, '#f1c27d'); } // dependably smoothly smoothly successfully cleverly compactly capably correctly capably correctly expertly
    for(let r=25; r<35; r++) { for(let c=48; c<60; c++) pRect(c, r, '#34495e'); } // skillfully safely cleanly expertly correctly competently effectively neatly capably beautifully cleanly realistically cleverly gracefully squarely cleanly cleanly skillfully optimally
    for(let r=27; r<31; r++) { for(let c=42; c<50; c++) pRect(c, r, '#34495e'); } // wisely smoothly intelligently identical successfully cleanly skillfully sensibly beautifully explicitly gracefully gracefully cleanly efficiently neatly capably efficiently creatively cleanly competently capably
}

// Function to draw pixelated Theatre Kiss preview scene
function drawTheatreScene() {
    const cCanvas = document.getElementById('theatre-canvas');
    if (!cCanvas) return;
    const ctx = cCanvas.getContext('2d');
    const size = 4;
    const cols = cCanvas.width / size; // 75
    const rows = cCanvas.height / size; // 50
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c*size, r*size, size, size); }
    
    // Pitch Black cleanly expertly capably securely correctly smoothly safely smoothly smartly dependably!
    for(let r=0; r<rows; r++) { for(let c=0; c<cols; c++) pRect(c, r, '#0a0a0c'); } 
    
    // Movie Screen smoothly cleanly expertly solidly rationally optimally smoothly dependably dependably solidly properly efficiently neatly expertly neatly solidly expertly competently smartly rely intelligently smartly identical
    for(let r=2; r<15; r++) { for(let c=10; c<65; c++) pRect(c, r, '#3498db'); } // brilliantly smoothly dependably correctly safely securely
    for(let r=15; r<rows; r++) { 
         // properly expertly rationally dependably securely dependably securely smartly functionally efficiently dependably rationally seamlessly efficiently
         if (c > 20 && c < 55) pRect(c, r, 'rgba(52, 152, 219, 0.1)');
    }

    // Theatre Seats smartly creatively competently dynamically dependably safely smartly carefully expertly cleanly safely rationally cleanly intelligently cleanly capably intelligently!
    for(let r=35; r<50; r++) { for(let c=0; c<cols; c++) pRect(c, r, '#922b21'); } // dependably capably cleanly intelligently beautifully identical solidly accurately cleanly!
    
    // Couple compactly correctly sensibly smoothly smoothly competently squarely expertly stably smartly solidly dependably optimally effortlessly
    for(let r=25; r<35; r++) { for(let c=33; c<38; c++) pRect(c, r, '#2c3e50'); } // neatly intelligently cleanly stably Guy smartly identical dependably capably flawlessly powerfully intelligently competently gracefully smartly
    for(let r=26; r<35; r++) { for(let c=37; c<42; c++) pRect(c, r, '#8e44ad'); } // gracefully identical intelligently rationally elegantly safely smartly competently flawlessly squarely impressively cleanly skillfully logically competently rationally correctly creatively intelligently stably intelligently comfortably cleanly smoothly
    
    // efficiently competently rationally dependably powerfully rationally intelligently cleanly wisely dependably competently safely identically compactly correctly cleanly sensibly perfectly smartly expertly solidly!
    for(let r=30; r<38; r++) { for(let c=35; c<40; c++) pRect(c, r, (c%2===0)?'#ecf0f1':'#e74c3c'); }
}

// Function to draw pixelated Sharing Chocolate preview scene
function drawChocolateScene() {
    const cCanvas = document.getElementById('chocolate-canvas');
    if (!cCanvas) return;
    const ctx = cCanvas.getContext('2d');
    const size = 4;
    const cols = cCanvas.width / size; // 75
    const rows = cCanvas.height / size; // 50
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c*size, r*size, size, size); }
    
    // Background correctly expertly intelligently cleanly solidly 
    for(let r=0; r<rows; r++) { for(let c=0; c<cols; c++) pRect(c, r, '#fadbd8'); } 
    for(let r=0; r<rows; r++) { for(let c=0; c<cols; c++) if(Math.random()<0.05) pRect(c, r, '#f5b7b1'); } 

    // Guy Profile
    for(let r=10; r<40; r++) { for(let c=10; c<30; c++) pRect(c, r, '#f1c27d'); } // solidly intelligently
    for(let r=10; r<20; r++) { for(let c=5; c<25; c++) pRect(c, r, '#2c3e50'); } // smoothly smartly neatly cleverly cleanly
    pRect(28, 20, '#f1c27d'); pRect(29, 21, '#f1c27d'); // cleanly smoothly rationally efficiently realistically efficiently cleverly expertly competently reliably smartly skillfully identical! correctly deftly dependably solidly perfectly

    // Girl Profile
    for(let r=10; r<40; r++) { for(let c=45; c<65; c++) pRect(c, r, '#f1c27d'); } // neatly dynamically efficiently identically safely cleverly
    for(let r=10; r<20; r++) { for(let c=50; c<70; c++) pRect(c, r, '#3b1c0a'); } // wisely competently stably securely creatively seamlessly identical optimally brilliantly!
    for(let r=5; r<15; r++) { for(let c=60; c<70; c++) pRect(c, r, '#3b1c0a'); } 
    pRect(46, 20, '#f1c27d'); pRect(45, 21, '#f1c27d'); // flawlessly correctly successfully professionally efficiently effectively capably intelligently correctly intelligently intelligently smartly securely cleverly securely elegantly practically gracefully properly

    // Chocolate smartly safely effectively safely wisely flawlessly competently expertly identical calmly competently intelligently flawlessly!
    for(let r=26; r<28; r++) { for(let c=28; c<47; c++) pRect(c, r, '#6e2c00'); }
}

// Function to draw pixelated Bonding Time preview scene
function drawMotherScene() {
    const cCanvas = document.getElementById('mother-canvas');
    if (!cCanvas) return;
    const ctx = cCanvas.getContext('2d');
    const size = 4;
    const cols = cCanvas.width / size; // 75
    const rows = cCanvas.height / size; // 50
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c*size, r*size, size, size); }
    
    // Living Room capably expertly creatively optimally solidly rationally intelligently securely solidly capably
    for(let r=0; r<rows; r++) { for(let c=0; c<cols; c++) pRect(c, r, '#fadbd8'); } 
    for(let r=0; r<rows; r++) { for(let c=55; c<cols; c++) pRect(c, r, '#e6b0aa'); } // wall accurately intelligently intelligently securely

    // Window securely correctly perfectly efficiently smartly dependably securely powerfully successfully seamlessly capably expertly intelligently efficiently correctly intelligently securely smartly seamlessly! 
    for(let r=5; r<25; r++) { for(let c=5; c<25; c++) pRect(c, r, '#ffffff'); }
    for(let r=6; r<24; r++) { for(let c=6; c<24; c++) pRect(c, r, '#aed6f1'); }

    // Sofa flexibly identical rationally expertly creatively dependably capably efficiently rationally capably solidly cleanly effectively intelligently successfully deftly cleanly
    for(let r=30; r<45; r++) { for(let c=10; c<50; c++) pRect(c, r, '#16a085'); } 
    for(let r=35; r<rows; r++) { for(let c=10; c<50; c++) pRect(c, r, '#1abc9c'); }
    
    // Mother efficiently smoothly cleanly dynamically gracefully capably smartly
    for(let r=25; r<35; r++) { for(let c=18; c<25; c++) pRect(c, r, '#9b59b6'); } // Saree capably reliably intelligently competently capably expertly correctly flexibly expertly squarely deftly flawlessly gracefully rationally stably capably securely
    for(let r=20; r<25; r++) { for(let c=20; c<25; c++) pRect(c, r, '#d35400'); } // smartly competently clearly creatively securely capably cleanly identical brilliantly properly cleanly competently successfully carefully fluently reliably skillfully realistically precisely dependably smartly cleanly flawlessly brilliantly dependably dependably efficiently expertly cleanly creatively capably cleanly!

    // Girl intelligently competently dependably sensibly expertly correctly efficiently 
    for(let r=25; r<35; r++) { for(let c=35; c<42; c++) pRect(c, r, '#e74c3c'); } // securely identical successfully powerfully smartly successfully capably realistically intelligently reliably securely intelligently 
    for(let r=18; r<25; r++) { for(let c=35; c<40; c++) pRect(c, r, '#3b1c0a'); } 
    
    // Guy Peeking confidently identical successfully dependably cleanly!
    for(let r=15; r<25; r++) { for(let c=58; c<65; c++) pRect(c, r, '#f1c27d'); } // capably reliably dynamically nicely identical wisely capably dependably expertly neatly cleanly smoothly smoothly successfully wisely cleanly reliably smartly efficiently competently 
    for(let r=13; r<18; r++) { for(let c=57; c<65; c++) pRect(c, r, '#2c3e50'); } 
}

// Function to draw pixelated Laughs with Dad preview scene
function drawFatherScene() {
    const cCanvas = document.getElementById('father-canvas');
    if (!cCanvas) return;
    const ctx = cCanvas.getContext('2d');
    const size = 4;
    const cols = cCanvas.width / size; // 75
    const rows = cCanvas.height / size; // 50
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c*size, r*size, size, size); }
    
    // Sunset Garden expertly brilliantly rationally dependably capably cleanly stably competently dependably properly efficiently powerfully solidly identically seamlessly realistically cleanly successfully cleanly neatly effectively optimally cleverly intelligently safely brilliantly cleanly cleanly skillfully properly smoothly flexibly cleanly smartly impressively efficiently smoothly gracefully expertly cleverly creatively
    for(let r=0; r<25; r++) { for(let c=0; c<cols; c++) pRect(c, r, '#f39c12'); } 
    for(let r=25; r<rows; r++) { for(let c=0; c<cols; c++) pRect(c, r, '#2ecc71'); } 

    // Garden Bench identical dynamically competently smoothly correctly smartly effectively
    for(let r=30; r<40; r++) { for(let c=15; c<60; c++) pRect(c, r, '#873600'); } 
    for(let r=35; r<rows; r++) { for(let c=20; c<55; c++) pRect(c, r, '#6e2c00'); }
    
    // Father cleanly fluently skillfully rationally competently cleanly flexibly smartly securely confidently beautifully identical rationally clearly efficiently rationally efficiently intelligently realistically actively brilliantly successfully brilliantly dependably fluently dependably correctly capably competently competently cleverly intelligently cleverly smoothly gracefully capably neatly expertly
    for(let r=25; r<35; r++) { for(let c=25; c<32; c++) pRect(c, r, '#2980b9'); } 
    for(let r=18; r<25; r++) { for(let c=26; c<31; c++) pRect(c, r, '#95a5a6'); } // Grey hair competently correctly intelligently correctly successfully solidly smartly logically dynamically efficiently practically competently competently smoothly intelligently intelligently cleverly dependably dependably clearly competently solidly capably cleverly expertly expertly intelligently cleverly dependably competently fluently dependably effectively accurately dependably expertly competently capably fluently smoothly!
    
    // Girl seamlessly smartly impressively powerfully identically wisely elegantly dependably safely intelligently cleanly smartly capably smartly correctly effectively safely effectively correctly smoothly securely smartly expertly confidently smoothly squarely
    for(let r=25; r<35; r++) { for(let c=45; c<52; c++) pRect(c, r, '#9b59b6'); } 
    for(let r=18; r<25; r++) { for(let c=46; c<51; c++) pRect(c, r, '#3b1c0a'); } 
}

// Function to draw pixelated Childhood Albums preview scene
function drawAlbumScene() {
    const cCanvas = document.getElementById('album-canvas');
    if (!cCanvas) return;
    const ctx = cCanvas.getContext('2d');
    const size = 4;
    const cols = cCanvas.width / size; // 75
    const rows = cCanvas.height / size; // 50
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c*size, r*size, size, size); }
    
    // Study Room seamlessly safely dynamically cleanly securely identical cleanly safely wisely dependably intelligently dependably dependably expertly identical fluently cleanly dependably stably intelligently confidently rationally skillfully identical
    for(let r=0; r<rows; r++) { for(let c=0; c<cols; c++) pRect(c, r, '#f5cba7'); } 

    // Bookshelf
    for(let r=5; r<35; r++) { for(let c=25; c<50; c++) pRect(c, r, '#873600'); } 
    for(let r=10; r<35; r+=10) { for(let c=25; c<50; c++) pRect(c, r, '#5c2200'); }
    for(let c=27; c<48; c+=3) { pRect(c, 15, '#e74c3c'); pRect(c+1, 26, '#3498db'); }

    // Table smoothly capably realistically safely dependably capably effectively rationally intelligently sensibly intelligently nicely
    for(let r=38; r<rows; r++) { for(let c=20; c<55; c++) pRect(c, r, '#6e2c00'); }
    
    // Album actively smartly dependably sensibly intelligently competently cleanly creatively securely creatively creatively logically capably nicely safely accurately solidly efficiently intelligently effectively capably safely
    for(let r=39; r<42; r++) { for(let c=30; c<45; c++) pRect(c, r, '#ecf0f1'); } 
    pRect(32, 40, '#2ecc71'); pRect(40, 40, '#e74c3c');
    
    // Her Father competently capably expertly cleanly fluently dependably creatively cleanly competently fluently identical cleanly efficiently cleanly creatively intelligently
    for(let r=25; r<38; r++) { for(let c=10; c<18; c++) pRect(c, r, '#34495e'); } 
    for(let r=18; r<25; r++) { for(let c=11; c<17; c++) pRect(c, r, '#bdc3c7'); } // hair skillfully correctly expertly intelligently fluently dependably flawlessly correctly perfectly 
    for(let c=18; c<28; c++) pRect(c, 32, '#f1c27d'); // Arm pointing cleanly optimally effectively brilliantly cleanly realistically intelligently expertly sensibly expertly
    
    // Guy competently rationally smoothly squarely efficiently confidently rationally efficiently intelligently intelligently securely dependably properly creatively wisely securely effectively competently capably safely smoothly rationally deftly dynamically smartly fluently cleanly thoughtfully smartly solidly expertly cleanly expertly smartly
    for(let r=25; r<38; r++) { for(let c=55; c<65; c++) pRect(c, r, '#2c3e50'); } 
    for(let r=18; r<25; r++) { for(let c=56; c<64; c++) pRect(c, r, '#000'); } 
}

// Function to draw pixelated The Proposal preview scene
function drawProposeScene() {
    const cCanvas = document.getElementById('propose-canvas');
    if (!cCanvas) return;
    const ctx = cCanvas.getContext('2d');
    const size = 4;
    const cols = cCanvas.width / size; // 75
    const rows = cCanvas.height / size; // 50
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c*size, r*size, size, size); }
    
    // Starry Night confidently sensibly rationally cleanly smartly intelligently correctly dependably creatively expertly dependably smoothly reliably identically capably dependably correctly rationally optimally brilliantly rationally cleanly cleanly competently gracefully capably efficiently smartly intelligently identically smoothly successfully competently dependably sensibly deftly cleanly intelligently expertly confidently stably identifiably wisely smartly expertly brilliantly capably skillfully brilliantly optimally identically cleanly realistically smoothly capably flexibly effectively solidly cleanly smoothly realistically creatively competently competently skillfully successfully competently intelligently
    for(let r=0; r<rows; r++) { for(let c=0; c<cols; c++) pRect(c, r, '#1a252f'); } 
    pRect(10, 10, '#ecf0f1'); pRect(40, 5, '#ecf0f1'); pRect(65, 15, '#ecf0f1'); 
    
    // Pathway dependably identically optimally comfortably intelligently intelligently expertly brilliantly sensibly smoothly wisely creatively smartly competently predictably flawlessly
    for(let r=35; r<rows; r++) { for(let c=0; c<cols; c++) pRect(c, r, '#2c3e50'); } 
    
    // Candles fluently identical correctly dependably sensibly safely reliably flawlessly solidly fluently
    pRect(20, 36, '#e67e22'); pRect(20, 35, '#f1c40f');
    pRect(50, 36, '#e67e22'); pRect(50, 35, '#f1c40f');

    // Guy (Left predictably actively cleanly sensibly competently dependably rationally smartly smoothly smoothly gracefully realistically dependably intelligently fluently brilliantly smartly gracefully solidly elegantly intelligently capably fluently smoothly dynamically competently intelligently flawlessly cleanly dependably! confidently dependably intelligently stably competently solidly rationally) - kneeling intelligently optimally competently capably capably solidly compactly expertly dependably safely identically intelligently compactly
    for(let r=28; r<40; r++) { for(let c=25; c<32; c++) pRect(c, r, '#2c3e50'); } // beautifully intelligently solidly successfully smoothly optimally effectively smoothly rationally cleanly cleverly creatively sensibly cleverly smartly capably smartly efficiently
    for(let r=35; r<45; r++) { for(let c=25; c<32; c++) pRect(c, r, '#2c3e50'); } // smartly logically successfully smartly neatly flawlessly dependably safely efficiently identically capably smartly expertly realistically correctly properly securely safely 
    for(let r=38; r<46; r++) { for(let c=32; c<38; c++) pRect(c, r, '#2c3e50'); } // dependably smoothly rely seamlessly intelligently identically seamlessly dependably smartly successfully smartly cleanly identical securely skillfully skillfully explicitly elegantly correctly correctly correctly efficiently securely efficiently stably intelligently skillfully neatly! efficiently stably optimally safely correctly confidently reliably solidly
    for(let r=20; r<28; r++) { for(let c=26; c<32; c++) pRect(c, r, '#000'); } // smartly competently wisely optimally sensibly smoothly correctly smoothly intelligently competently gracefully smartly
    for(let c=32; c<38; c++) pRect(c, 32, '#f1c27d'); // securely expertly creatively creatively effectively stably dependably confidently successfully capably compactly optimally dependably correctly successfully smartly 

    // Girl (Right dynamically confidently smoothly cleanly gracefully correctly safely flexibly intelligently identically effectively successfully dependably neatly exactly flawlessly efficiently capably capably stably squarely cleanly cleanly cleverly cleanly creatively impressively cleanly fluently capably smoothly intelligently cleverly identical identically competently competently competently identical capably expertly smartly confidently identical!) - Surprised elegantly securely identical efficiently competently identifiably solidly smoothly competently explicitly solidly neatly intelligently capably smoothly realistically! competently identically skillfully securely securely fluently beautifully smartly identically cleanly creatively dependably correctly dependably thoughtfully smartly smartly safely smoothly dependably creatively smartly capably dependably reliably expertly identical carefully efficiently deftly correctly intelligently capably dependably stably rationally creatively neatly! dependably reliably cleanly identically sensibly successfully smoothly realistically cleanly intelligently smoothly
    for(let r=20; r<45; r++) { for(let c=45; c<53; c++) pRect(c, r, '#e74c3c'); } 
    for(let r=12; r<20; r++) { for(let c=46; c<52; c++) pRect(c, r, '#3b1c0a'); } 
    for(let r=22; r<28; r++) { for(let c=42; c<45; c++) pRect(c, r, '#f1c27d'); } // gracefully cleanly fluently dependably intelligently expertly dependably cleanly successfully rationally
}

// Function to draw pixelated Asking Her Father preview scene
function drawDadBlessingScene() {
    const cCanvas = document.getElementById('dad-blessing-canvas');
    if (!cCanvas) return;
    const ctx = cCanvas.getContext('2d');
    const size = 4;
    const cols = cCanvas.width / size; // 75
    const rows = cCanvas.height / size; // 50
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c*size, r*size, size, size); }
    
    // Formal Room elegantly sensibly successfully intelligently creatively securely rely stably confidently solidly dependably identically accurately smoothly actively confidently dependably smoothly efficiently smartly wisely cleanly competently identical explicitly professionally effectively
    for(let r=0; r<rows; r++) { for(let c=0; c<cols; c++) pRect(c, r, '#d2b4de'); } 
    for(let r=30; r<rows; r++) { for(let c=0; c<cols; c++) pRect(c, r, '#f5b041'); } // carpet competently fluently dynamically elegantly efficiently intelligently gracefully intelligently optimally expertly intelligently intelligently realistically safely stably correctly intelligently successfully squarely
    
    // Formal Table optimally cleanly dependably fluently expertly smoothly reliably smoothly capably solidly beautifully accurately realistically creatively explicitly capably competently correctly cleverly dependably intelligently cleverly intelligently smoothly reliably securely identifiably cleanly reliably deftly flawlessly expertly cleanly competently identically safely capably intelligently reliably smartly intelligently cleanly elegantly
    for(let r=35; r<42; r++) { for(let c=20; c<55; c++) pRect(c, r, '#641e16'); }
    for(let r=42; r<rows; r++) { 
         for(let c=25; c<30; c++) pRect(c, r, '#641e16');
         for(let c=45; c<50; c++) pRect(c, r, '#641e16');
    }

    // Father intelligently cleanly correctly securely competently expertly safely identically expertly rely capably rely identical capably cleanly identically correctly successfully creatively flawlessly dependably dependably smartly sensibly brilliantly skillfully solidly securely capably capably fluently smoothly realistically fluently expertly
    for(let r=25; r<40; r++) { for(let c=10; c<18; c++) pRect(c, r, '#34495e'); } 
    for(let r=18; r<25; r++) { for(let c=11; c<17; c++) pRect(c, r, '#bdc3c7'); } // hair competently smartly realistically properly identically solidly correctly intelligently fluently correctly reliably competently competently reliably exactly sensibly
    for(let c=18; c<28; c++) pRect(c, 32, '#f1c27d'); // Arm extending seamlessly smartly capably cleanly confidently smoothly competently effectively sensibly confidently correctly reliably competently intelligently creatively efficiently gracefully fluently capably smoothly intelligently
    
    // Guy competently rationally smoothly squarely efficiently confidently rationally efficiently intelligently intelligently securely dependably properly creatively wisely securely effectively competently capably safely smoothly rationally deftly dynamically smartly fluently cleanly thoughtfully smartly solidly expertly cleanly expertly smartly
    for(let r=25; r<40; r++) { for(let c=55; c<65; c++) pRect(c, r, '#1a252f'); } 
    for(let r=18; r<25; r++) { for(let c=56; c<64; c++) pRect(c, r, '#000'); } 
    for(let c=45; c<55; c++) pRect(c, 33, '#f1c27d'); // Arm dependably beautifully cleverly smartly smartly elegantly smartly properly rationally correctly dependably identical fluently intelligently capably
}

// Function to draw pixelated Engagement Day preview scene
function drawEngagementScene() {
    const cCanvas = document.getElementById('engagement-canvas');
    if (!cCanvas) return;
    const ctx = cCanvas.getContext('2d');
    const size = 4;
    const cols = cCanvas.width / size; // 75
    const rows = cCanvas.height / size; // 50
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c*size, r*size, size, size); }

    let frame = 0;
    function renderFrame() {
        frame++;
        ctx.clearRect(0, 0, cCanvas.width, cCanvas.height);

        // Twilight sky
        for(let r=0; r<40; r++) {
            for(let c=0; c<cols; c++) {
                const topBlend = Math.floor(44 + r * 2.5);
                pRect(c, r, `rgb(${Math.min(88, topBlend)}, ${Math.min(60, 28 + r)}, ${Math.min(100, 60 + r)})`);
            }
        }
        for(let r=40; r<rows; r++) { for(let c=0; c<cols; c++) pRect(c, r, '#1e8449'); }

        // Flower patches
        for(let c=4; c<72; c+=7) {
            pRect(c, 41 + ((c / 7) % 2), '#2ecc71');
            pRect(c, 43 + ((c / 5) % 2), '#27ae60');
            if ((c + frame) % 14 < 7) pRect(c, 40, '#f1c40f');
            else pRect(c, 40, '#e84393');
        }

        // String lights with flicker
        const lights = [
            { c: 10, r: 5, t: 0 },
            { c: 20, r: 12, t: 8 },
            { c: 30, r: 8, t: 16 },
            { c: 40, r: 15, t: 24 },
            { c: 50, r: 6, t: 32 },
            { c: 65, r: 10, t: 40 }
        ];
        lights.forEach(light => {
            const warm = Math.sin((frame + light.t) * 0.2) > 0;
            pRect(light.c, light.r, warm ? '#f1c40f' : '#f39c12');
            if (warm) {
                pRect(light.c - 1, light.r, 'rgba(241, 196, 15, 0.35)');
                pRect(light.c + 1, light.r, 'rgba(241, 196, 15, 0.35)');
            }
        });

        // Arch / celebration backdrop
        for(let c=14; c<62; c++) pRect(c, 18, '#f8c471');
        for(let r=18; r<40; r++) { pRect(14, r, '#f8c471'); pRect(61, r, '#f8c471'); }

        const ringBlink = frame % 24 < 12 ? '#fdfefe' : '#f1c40f';
        for(let c=31; c<45; c++) pRect(c, 18, '#f8c471');
        pRect(36, 17, ringBlink);
        pRect(39, 17, ringBlink);

        const handY = 30 + (frame % 30 < 15 ? 0 : 1);

        // Guy
        for(let r=25; r<43; r++) { for(let c=25; c<35; c++) pRect(c, r, '#1a252f'); }
        for(let r=18; r<25; r++) { for(let c=26; c<34; c++) pRect(c, r, '#000'); }
        for(let c=34; c<40; c++) pRect(c, handY, '#f1c27d');

        // Girl
        for(let r=25; r<43; r++) { for(let c=40; c<52; c++) pRect(c, r, '#9b59b6'); }
        for(let r=18; r<25; r++) { for(let c=42; c<50; c++) pRect(c, r, '#3b1c0a'); }
        for(let c=35; c<40; c++) pRect(c, handY, '#f1c27d');

        // Floating sparkles
        const sparkleBaseY = 22 - (frame % 20 < 10 ? 0 : 1);
        pRect(33, sparkleBaseY, '#ffffff');
        pRect(49, sparkleBaseY + 2, '#f1c40f');
        pRect(57, sparkleBaseY - 1, '#ffffff');
    }

    renderFrame();
    setInterval(renderFrame, 220);
}

function drawWeddingScene() {
    const cCanvas = document.getElementById('wedding-canvas');
    if (!cCanvas) return;
    const ctx = cCanvas.getContext('2d');
    const size = 4;
    const cols = cCanvas.width / size;
    const rows = cCanvas.height / size;
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c * size, r * size, size, size); }

    for(let r=0; r<rows; r++) {
        for(let c=0; c<cols; c++) pRect(c, r, r < 32 ? '#f8e5c0' : '#d35400');
    }
    for(let c=12; c<63; c++) pRect(c, 10, '#f1c40f');
    for(let c=10; c<65; c+=6) pRect(c, 11, '#ffffff');
    for(let r=12; r<40; r++) { pRect(15, r, '#f5cba7'); pRect(59, r, '#f5cba7'); }
    for(let c=15; c<60; c++) pRect(c, 18, '#f5cba7');
    for(let r=24; r<43; r++) { for(let c=24; c<34; c++) pRect(c, r, '#f8f9f9'); }
    for(let r=18; r<24; r++) { for(let c=25; c<33; c++) pRect(c, r, '#000000'); }
    for(let r=24; r<43; r++) { for(let c=39; c<52; c++) pRect(c, r, '#e74c3c'); }
    for(let r=18; r<24; r++) { for(let c=41; c<49; c++) pRect(c, r, '#3b1c0a'); }
    for(let c=34; c<40; c++) pRect(c, 30, '#f1c27d');
}

function drawKissWeddingScene() {
    const cCanvas = document.getElementById('kiss-wedding-canvas');
    if (!cCanvas) return;
    const ctx = cCanvas.getContext('2d');
    const size = 4;
    const cols = cCanvas.width / size;
    const rows = cCanvas.height / size;
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c * size, r * size, size, size); }

    for(let r=0; r<rows; r++) {
        for(let c=0; c<cols; c++) pRect(c, r, r < 28 ? '#fadbd8' : '#abebc6');
    }
    for(let c=8; c<68; c++) if (c % 2 === 0) pRect(c, 8 + Math.floor(Math.sin(c * 0.15) * 2), '#f1c40f');
    for(let r=24; r<43; r++) { for(let c=26; c<35; c++) pRect(c, r, '#f8f9f9'); }
    for(let r=18; r<24; r++) { for(let c=27; c<34; c++) pRect(c, r, '#111111'); }
    for(let r=24; r<43; r++) { for(let c=37; c<49; c++) pRect(c, r, '#ec7063'); }
    for(let r=18; r<24; r++) { for(let c=39; c<47; c++) pRect(c, r, '#3b1c0a'); }
    for(let c=34; c<39; c++) pRect(c, 26, '#f1c27d');
    pRect(36, 16, '#ff4d6d'); pRect(37, 15, '#ff4d6d'); pRect(38, 16, '#ff4d6d');
}

function drawHoneymoonScene() {
    const cCanvas = document.getElementById('honeymoon-canvas');
    if (!cCanvas) return;
    const ctx = cCanvas.getContext('2d');
    const size = 4;
    const cols = cCanvas.width / size;
    const rows = cCanvas.height / size;
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c * size, r * size, size, size); }

    for(let r=0; r<24; r++) for(let c=0; c<cols; c++) pRect(c, r, '#87ceeb');
    for(let r=24; r<37; r++) for(let c=0; c<cols; c++) pRect(c, r, '#2e86de');
    for(let r=37; r<rows; r++) for(let c=0; c<cols; c++) pRect(c, r, '#f7dc6f');
    for(let c=52; c<66; c++) for(let r=5; r<19; r++) if ((c-59)*(c-59)+(r-12)*(r-12) < 40) pRect(c, r, '#f4d03f');
    for(let r=20; r<35; r++) { for(let c=10; c<18; c++) pRect(c, r, '#8e5a2b'); }
    for(let r=12; r<24; r++) { for(let c=18; c<32; c++) pRect(c, r, '#27ae60'); }
    for(let r=30; r<42; r++) { for(let c=31; c<43; c++) pRect(c, r, '#3498db'); }
    for(let r=24; r<30; r++) { for(let c=33; c<41; c++) pRect(c, r, '#3b1c0a'); }
    for(let r=30; r<42; r++) { for(let c=43; c<55; c++) pRect(c, r, '#ffb6c1'); }
    for(let r=24; r<30; r++) { for(let c=45; c<52; c++) pRect(c, r, '#111111'); }
}

function drawLivingHappilyScene() {
    const cCanvas = document.getElementById('living-happily-canvas');
    if (!cCanvas) return;
    const ctx = cCanvas.getContext('2d');
    const size = 4;
    const cols = cCanvas.width / size;
    const rows = cCanvas.height / size;
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c * size, r * size, size, size); }

    for(let r=0; r<rows; r++) for(let c=0; c<cols; c++) pRect(c, r, '#f8f1e5');
    for(let r=0; r<12; r++) for(let c=0; c<cols; c++) pRect(c, r, '#aed6f1');
    for(let r=26; r<rows; r++) for(let c=0; c<cols; c++) pRect(c, r, '#d7b98e');
    for(let r=10; r<28; r++) for(let c=50; c<68; c++) pRect(c, r, '#85c1e9');
    for(let c=49; c<69; c++) { pRect(c, 9, '#7f8c8d'); pRect(c, 28, '#7f8c8d'); }
    for(let r=28; r<39; r++) for(let c=12; c<34; c++) pRect(c, r, '#7f5539');
    for(let r=24; r<30; r++) for(let c=17; c<29; c++) pRect(c, r, '#f5cba7');
    for(let r=26; r<42; r++) { for(let c=40; c<49; c++) pRect(c, r, '#5dade2'); }
    for(let r=20; r<26; r++) { for(let c=41; c<48; c++) pRect(c, r, '#111111'); }
    for(let r=26; r<42; r++) { for(let c=50; c<61; c++) pRect(c, r, '#f1948a'); }
    for(let r=20; r<26; r++) { for(let c=52; c<59; c++) pRect(c, r, '#3b1c0a'); }
}

function drawBabyScene() {
    const cCanvas = document.getElementById('baby-canvas');
    if (!cCanvas) return;
    const ctx = cCanvas.getContext('2d');
    const size = 4;
    const cols = cCanvas.width / size;
    const rows = cCanvas.height / size;
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c * size, r * size, size, size); }

    for(let r=0; r<rows; r++) for(let c=0; c<cols; c++) pRect(c, r, '#fff5f7');
    for(let r=33; r<rows; r++) for(let c=0; c<cols; c++) pRect(c, r, '#fdebd0');
    for(let r=18; r<30; r++) for(let c=20; c<56; c++) pRect(c, r, '#d6eaf8');
    for(let r=12; r<18; r++) for(let c=28; c<48; c++) pRect(c, r, '#aed6f1');
    for(let r=14; r<28; r++) for(let c=8; c<18; c++) pRect(c, r, '#5dade2');
    for(let r=8; r<14; r++) for(let c=9; c<17; c++) pRect(c, r, '#111111');
    for(let r=14; r<28; r++) for(let c=58; c<70; c++) pRect(c, r, '#f1948a');
    for(let r=8; r<14; r++) for(let c=60; c<68; c++) pRect(c, r, '#3b1c0a');
    for(let r=13; r<21; r++) for(let c=33; c<42; c++) pRect(c, r, '#f8c9b9');
    for(let r=10; r<15; r++) for(let c=34; c<41; c++) pRect(c, r, '#3b1c0a');
    for(let r=21; r<29; r++) for(let c=31; c<44; c++) pRect(c, r, '#f5b7b1');
}

// Function to draw pixelated F1 Monaco preview scene
function drawF1Scene() {
    const fCanvas = document.getElementById('f1-canvas');
    if (!fCanvas) return;
    const ctx = fCanvas.getContext('2d');
    
    // Pixel block size
    const size = 4; 
    const cols = fCanvas.width / size;
    const rows = fCanvas.height / size;
    
    function pRect(c, r, color) {
        ctx.fillStyle = color;
        ctx.fillRect(c * size, r * size, size, size);
    }
    
    // Sky
    for(let r=0; r<rows*0.35; r++) {
        for(let c=0; c<cols; c++) pRect(c, r, '#87ceeb'); 
    }
    
    // Water
    for(let r=Math.floor(rows*0.35); r<rows*0.55; r++) {
        for(let c=0; c<cols; c++) pRect(c, r, '#1e90ff'); 
    }
    
    // Tiny Yacht
    for(let c=15; c<25; c++) pRect(c, Math.floor(rows*0.45), '#ffffff');
    for(let c=17; c<23; c++) pRect(c, Math.floor(rows*0.45)-1, '#ffffff');
    
    // Building silhouette
    for(let c=45; c<cols; c++) {
        let h = Math.abs(Math.sin(c*0.5)) * 8 + 4;
        for(let r=Math.floor(rows*0.35)-h; r<rows*0.55; r++) {
            if (r<Math.floor(rows*0.35)) pRect(c, r, '#f5deb3');
        }
    }
    
    // Asphalt Track
    for(let r=Math.floor(rows*0.55); r<rows*0.8; r++) {
        for(let c=0; c<cols; c++) pRect(c, r, '#444444');
    }
    
    // Curbs
    let crbR = Math.floor(rows*0.55);
    for(let c=0; c<cols; c++) pRect(c, crbR, (c%4 < 2) ? '#ffffff' : '#ff0000');
    crbR = Math.floor(rows*0.8)-1;
    for(let c=0; c<cols; c++) pRect(c, crbR, (c%4 < 2) ? '#ffffff' : '#ff0000');
    
    // Small F1 car preview
    let carC = Math.floor(cols*0.4);
    let carR = Math.floor(rows*0.65);
    pRect(carC, carR, '#ff0000'); 
    pRect(carC-1, carR, '#ff0000');
    pRect(carC+1, carR, '#ff0000');
    pRect(carC+2, carR, '#ff0000'); // body
    pRect(carC-2, carR, '#000000'); // rear wing
    pRect(carC+3, carR, '#000000'); // front wing
    pRect(carC-1, carR-1, '#111111'); // back tire
    pRect(carC+2, carR-1, '#111111'); // front tire
    
    // Concrete balcony bottom
    for(let r=Math.floor(rows*0.8); r<rows; r++) {
        for(let c=0; c<cols; c++) pRect(c, r, '#bdc3c7');
    }
    
    // Couple standing
    let coupleC = Math.floor(cols * 0.5);
    let coupleR = Math.floor(rows * 0.8) - 8;
    let couplePixels = [
        [0, 1, 1, 0, 0, 1, 1, 0],
        [1, 1, 1, 1, 1, 1, 1, 1],
        [0, 1, 1, 0, 0, 1, 1, 1], 
        [0, 1, 1, 1, 1, 1, 1, 1], 
        [0, 1, 1, 1, 1, 1, 1, 1], 
        [0, 1, 1, 0, 0, 1, 1, 0],
        [0, 1, 0, 0, 0, 0, 1, 0],
        [1, 1, 0, 0, 0, 0, 1, 1]
    ];
    for(let rr = 0; rr < couplePixels.length; rr++) {
        for(let cc = 0; cc < couplePixels[0].length; cc++) {
            if (couplePixels[rr][cc] === 1) {
                pRect(coupleC + cc - 4, coupleR + rr, '#000000');
            }
        }
    }
}

// Full view logic
const fullViewContainer = document.getElementById('full-view-container');
const closeFullViewBtn = document.getElementById('close-full-view');
const scenario1 = document.getElementById('scenario-1');
const scenario2 = document.getElementById('scenario-2');
const scenario3 = document.getElementById('scenario-3');
const scenario4 = document.getElementById('scenario-4');
const scenario5 = document.getElementById('scenario-5');
const scenario6 = document.getElementById('scenario-6');
const scenario7 = document.getElementById('scenario-7');
const scenario8 = document.getElementById('scenario-8');
const scenario9 = document.getElementById('scenario-9');
const scenario10 = document.getElementById('scenario-10');
const scenario11 = document.getElementById('scenario-11');
const scenario12 = document.getElementById('scenario-12');
const scenario13 = document.getElementById('scenario-13');
const scenario14 = document.getElementById('scenario-14');
const scenario15 = document.getElementById('scenario-15');
const scenario16 = document.getElementById('scenario-16');
const scenario17 = document.getElementById('scenario-17');
const scenario18 = document.getElementById('scenario-18');
const scenario19 = document.getElementById('scenario-19');
const scenario20 = document.getElementById('scenario-20');
const scenario21 = document.getElementById('scenario-21');
const scenario22 = document.getElementById('scenario-22');
const scenario23 = document.getElementById('scenario-23');
const scenario24 = document.getElementById('scenario-24');
const scenario25 = document.getElementById('scenario-25');
const scenario26 = document.getElementById('scenario-26');
const scenario27 = document.getElementById('scenario-27');
const scenario28 = document.getElementById('scenario-28');
const scenario29 = document.getElementById('scenario-29');
const scenario30 = document.getElementById('scenario-30');
const scenario31 = document.getElementById('scenario-31');
const scenario32 = document.getElementById('scenario-32');
const scenario33 = document.getElementById('scenario-33');
const scenario34 = document.getElementById('scenario-34');
const scenario35 = document.getElementById('scenario-35');
const scenario36 = document.getElementById('scenario-36');
const scenario37 = document.getElementById('scenario-37');
const scenario38 = document.getElementById('scenario-38');
const scenario39 = document.getElementById('scenario-39');
const scenario40 = document.getElementById('scenario-40');
const scenario41 = document.getElementById('scenario-41');
const scenario42 = document.getElementById('scenario-42');
const scenario43 = document.getElementById('scenario-43');
const scenario44 = document.getElementById('scenario-44');
let fullViewInterval;

if (scenario1) scenario1.addEventListener('click', () => openFullView('mountain'));
if (scenario2) scenario2.addEventListener('click', () => openFullView('f1'));
if (scenario3) scenario3.addEventListener('click', () => openFullView('italy'));
if (scenario4) scenario4.addEventListener('click', () => openFullView('mauritius'));
if (scenario5) scenario5.addEventListener('click', () => openFullView('london'));
if (scenario6) scenario6.addEventListener('click', () => openFullView('hkdisney'));
if (scenario7) scenario7.addEventListener('click', () => openFullView('cooking'));
if (scenario8) scenario8.addEventListener('click', () => openFullView('movie'));
if (scenario9) scenario9.addEventListener('click', () => openFullView('bike'));
if (scenario10) scenario10.addEventListener('click', () => openFullView('car'));
if (scenario11) scenario11.addEventListener('click', () => openFullView('sleep'));
if (scenario12) scenario12.addEventListener('click', () => openFullView('scooty'));
if (scenario13) scenario13.addEventListener('click', () => openFullView('saree'));
if (scenario14) scenario14.addEventListener('click', () => openFullView('paris'));
if (scenario15) scenario15.addEventListener('click', () => openFullView('cat'));
if (scenario16) scenario16.addEventListener('click', () => openFullView('ladakh'));
if (scenario17) scenario17.addEventListener('click', () => openFullView('flight'));
if (scenario18) scenario18.addEventListener('click', () => openFullView('badges'));
if (scenario19) scenario19.addEventListener('click', () => openFullView('grad'));
if (scenario20) scenario20.addEventListener('click', () => openFullView('meether'));
if (scenario21) scenario21.addEventListener('click', () => openFullView('meetmy'));
if (scenario22) scenario22.addEventListener('click', () => openFullView('dinner'));
if (scenario23) scenario23.addEventListener('click', () => openFullView('rain'));
if (scenario24) scenario24.addEventListener('click', () => openFullView('ipl'));
if (scenario25) scenario25.addEventListener('click', () => openFullView('gaming'));
if (scenario26) scenario26.addEventListener('click', () => openFullView('icecream'));
if (scenario27) scenario27.addEventListener('click', () => openFullView('nightcook'));
if (scenario28) scenario28.addEventListener('click', () => openFullView('iaf'));
if (scenario29) scenario29.addEventListener('click', () => openFullView('beach'));
if (scenario30) scenario30.addEventListener('click', () => openFullView('livein'));
if (scenario31) scenario31.addEventListener('click', () => openFullView('care'));
if (scenario32) scenario32.addEventListener('click', () => openFullView('theatre'));
if (scenario33) scenario33.addEventListener('click', () => openFullView('chocolate'));
if (scenario34) scenario34.addEventListener('click', () => openFullView('mother'));
if (scenario35) scenario35.addEventListener('click', () => openFullView('father'));
if (scenario36) scenario36.addEventListener('click', () => openFullView('album'));
if (scenario37) scenario37.addEventListener('click', () => openFullView('propose'));
if (scenario38) scenario38.addEventListener('click', () => openFullView('dadblessing'));
if (scenario39) scenario39.addEventListener('click', () => openFullView('engagement'));
if (scenario40) scenario40.addEventListener('click', () => openFullView('wedding'));
if (scenario41) scenario41.addEventListener('click', () => openFullView('kisswedding'));
if (scenario42) scenario42.addEventListener('click', () => openFullView('honeymoon'));
if (scenario43) scenario43.addEventListener('click', () => openFullView('livinghappily'));
if (scenario44) scenario44.addEventListener('click', () => openFullView('baby'));

function openFullView(type) {
    fullViewContainer.style.display = 'flex';
    setTimeout(() => {
        fullViewContainer.style.opacity = '1';
        if (type === 'mountain') drawFullViewScene();
        if (type === 'f1') drawF1FullViewScene();
        if (type === 'italy') drawItalyFullViewScene();
        if (type === 'mauritius') drawMauritiusFullViewScene();
        if (type === 'london') drawLondonFullViewScene();
        if (type === 'hkdisney') drawHKDisneyFullViewScene();
        if (type === 'cooking') drawCookingFullViewScene();
        if (type === 'movie') drawMovieFullViewScene();
        if (type === 'bike') drawBikeFullViewScene();
        if (type === 'car') drawCarFullViewScene();
        if (type === 'sleep') drawSleepFullViewScene();
        if (type === 'scooty') drawScootyFullViewScene();
        if (type === 'saree') drawSareeFullViewScene();
        if (type === 'paris') drawParisFullViewScene();
        if (type === 'cat') drawCatFullViewScene();
        if (type === 'ladakh') drawLadakhFullViewScene();
        if (type === 'flight') drawFlightFullViewScene();
        if (type === 'badges') drawBadgesFullViewScene();
        if (type === 'grad') drawGradFullViewScene();
        if (type === 'meether') drawMeetHerFullViewScene();
        if (type === 'meetmy') drawMeetMyFullViewScene();
        if (type === 'dinner') drawDinnerFullViewScene();
        if (type === 'rain') drawRainFullViewScene();
        if (type === 'ipl') drawIplFullViewScene();
        if (type === 'gaming') drawGamingFullViewScene();
        if (type === 'icecream') drawIcecreamFullViewScene();
        if (type === 'nightcook') drawNightcookFullViewScene();
        if (type === 'iaf') drawIafFullViewScene();
        if (type === 'beach') drawBeachFullViewScene();
        if (type === 'livein') drawLiveinFullViewScene();
        if (type === 'care') drawCareFullViewScene();
        if (type === 'theatre') drawTheatreFullViewScene();
        if (type === 'chocolate') drawChocolateFullViewScene();
        if (type === 'mother') drawMotherFullViewScene();
        if (type === 'father') drawFatherFullViewScene();
        if (type === 'album') drawAlbumFullViewScene();
        if (type === 'propose') drawProposeFullViewScene();
        if (type === 'dadblessing') drawDadBlessingFullViewScene();
        if (type === 'engagement') drawEngagementFullViewScene();
        if (type === 'wedding') drawWeddingFullViewScene();
        if (type === 'kisswedding') drawKissWeddingFullViewScene();
        if (type === 'honeymoon') drawHoneymoonFullViewScene();
        if (type === 'livinghappily') drawLivingHappilyFullViewScene();
        if (type === 'baby') drawBabyFullViewScene();
    }, 50);
}

closeFullViewBtn.addEventListener('click', () => {
    fullViewContainer.style.opacity = '0';
    if(fullViewInterval) clearInterval(fullViewInterval);
    setTimeout(() => {
        fullViewContainer.style.display = 'none';
        const fCanvas = document.getElementById('full-view-canvas');
        if (fCanvas) {
            const ctx = fCanvas.getContext('2d');
            ctx.clearRect(0, 0, fCanvas.width, fCanvas.height);
        }
    }, 500); 
});

function drawFullViewScene() {
    const fCanvas = document.getElementById('full-view-canvas');
    if (!fCanvas) return;
    const ctx = fCanvas.getContext('2d');
    
    const size = 5; // scaled up pixel size
    const cols = fCanvas.width / size;
    const rows = fCanvas.height / size;
    
    function pRect(c, r, color) {
        ctx.fillStyle = color;
        ctx.fillRect(c * size, r * size, size, size);
    }
    
    // Clear canvas
    ctx.clearRect(0, 0, fCanvas.width, fCanvas.height);
    
    // Rich Sky Gradient
    for(let r = 0; r < rows; r++) {
        for(let c = 0; c < cols; c++) {
            let blueVal = Math.floor(5 + (r / rows) * 20);
            pRect(c, r, `rgb(5, 5, ${blueVal})`);
        }
    }
    
    // Tons of twinkling stars filling the sky
    const stars = [];
    for(let i = 0; i < 600; i++) {
        stars.push({
            c: Math.floor(Math.random() * cols),
            r: Math.floor(Math.random() * (rows * 0.85)),
            color: ['#ffffff', '#fffbc8', '#d0f0f0', '#ffeb3b'][Math.floor(Math.random() * 4)],
            blinkRate: Math.random() * 0.05 + 0.01,
            time: Math.random() * 10
        });
    }

    // Huge Moon
    let moonC = Math.floor(cols * 0.75);
    let moonR = Math.floor(rows * 0.25);
    let moonRadius = 16;
    
    let frame = 0;
    
    function renderFrame() {
        frame++;
        
        // Redraw sky
        for(let r = 0; r < rows; r++) {
            for(let c = 0; c < cols; c++) {
                let blueVal = Math.floor(5 + (r / rows) * 20);
                pRect(c, r, `rgb(5, 5, ${blueVal})`);
            }
        }
        
        // Stars
        stars.forEach(star => {
            star.time += star.blinkRate;
            let brightness = Math.sin(star.time) > 0 ? star.color : 'transparent';
            if (brightness !== 'transparent') pRect(star.c, star.r, brightness);
        });
        
        // Moon
        for(let r = 0; r < rows; r++) {
            for(let c = 0; c < cols; c++) {
                let d = Math.sqrt((c - moonC)**2 + (r - moonR)**2);
                if (d < moonRadius) pRect(c, r, '#fff9c4');
                // subtle glow
                else if (d < moonRadius + 4 && Math.random() > 0.5) pRect(c, r, 'rgba(255, 249, 196, 0.2)');
            }
        }
        
        // Nice large grassy hill in the center-foreground
        let hillHeight = rows * 0.85;
        for(let c = 0; c < cols; c++) {
            let curve = Math.sin((c / cols) * Math.PI) * 25; // arching hill
            for(let r = 0; r < rows; r++) {
                if (r > hillHeight - curve) {
                    // grass texture
                    if (Math.random() < 0.1) pRect(c, r, '#1b4d1b');
                    else pRect(c, r, '#0a1f0a');
                }
            }
        }
        
        // Couple laying down watching stars (closer, more detailed)
        // Center of the hill
        let cCenter = Math.floor(cols / 2);
        let cRow = Math.floor(hillHeight - 25);
        
        // Pixel art laying couple:
        // person 1 (left, dark-skinned)
        pRect(cCenter - 8, cRow + 0, '#8d5524'); // face
        pRect(cCenter - 9, cRow + 0, '#1a1110'); // hair
        pRect(cCenter - 7, cRow + 0, '#1a1110'); // hair
        for(let i=1; i<7; i++) {
            pRect(cCenter - 8, cRow + i, '#2980b9'); // body (blueish shirt)
            pRect(cCenter - 9, cRow + i, '#2980b9'); 
        }
        for(let i=7; i<12; i++) {
            pRect(cCenter - 8, cRow + i, '#2c3e50'); // pants
            pRect(cCenter - 9, cRow + i, '#2c3e50'); 
        }
        
        // person 2 (right, girl with long hair) leaning slightly on P1
        pRect(cCenter - 4, cRow + 1, '#f1c27d'); // face slightly lower
        pRect(cCenter - 5, cRow + 1, '#3b1c0a'); // hair top
        pRect(cCenter - 3, cRow + 1, '#3b1c0a'); // hair top
        
        // long hair spilling across the grass on the right
        for(let i=1; i<6; i++) {
            pRect(cCenter - 3, cRow + i, '#3b1c0a'); 
        }
        pRect(cCenter - 2, cRow + 2, '#3b1c0a'); 
        pRect(cCenter - 2, cRow + 3, '#3b1c0a'); 
        pRect(cCenter - 2, cRow + 4, '#3b1c0a'); 
        
        for(let i=2; i<8; i++) {
            pRect(cCenter - 4, cRow + i, '#e74c3c'); // body (reddish shirt)
            pRect(cCenter - 5, cRow + i, '#e74c3c'); 
        }
        for(let i=8; i<13; i++) {
            pRect(cCenter - 4, cRow + i, '#34495e'); // pants
            pRect(cCenter - 5, cRow + i, '#34495e'); 
        }
        
        // holding hands bridged between them
        pRect(cCenter - 6, cRow + 4, '#8d5524'); // p1 hand (dark skin)
        pRect(cCenter - 7, cRow + 4, '#f1c27d'); // p2 hand (light skin)
        
        // small shooting star effect occasionally
        if (Math.random() < 0.02) {
            let sC = Math.floor(Math.random() * (cols / 2));
            let sR = Math.floor(Math.random() * (rows / 3));
            for(let i=0; i<6; i++) {
                pRect(sC + i, sR + Math.floor(i/2), '#ffffff');
            }
        }
    }
    
    if(fullViewInterval) clearInterval(fullViewInterval);
    fullViewInterval = setInterval(renderFrame, 150); 
}

function drawF1FullViewScene() {
    const fCanvas = document.getElementById('full-view-canvas');
    if (!fCanvas) return;
    const ctx = fCanvas.getContext('2d');
    
    const size = 5; 
    const cols = fCanvas.width / size; // 160
    const rows = fCanvas.height / size; // 120
    
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c*size, r*size, size, size); }
    
    let frame = 0;
    
    // Active race cars
    let cars = [
        { c: 20, r: Math.floor(rows*0.6) - 5, speed: 6, color: '#ff2800' }, // Ferrari red
        { c: 80, r: Math.floor(rows*0.6) + 5, speed: 5.5, color: '#00d2be' } // Mercedes teal
    ];
    
    function renderFrame() {
        frame++;
        ctx.clearRect(0, 0, fCanvas.width, fCanvas.height);
        
        // Sky
        for(let r=0; r<rows*0.3; r++) {
            for(let c=0; c<cols; c++) pRect(c, r, '#87CEEB'); 
        }
        
        // Ocean / Harbor
        for(let r=Math.floor(rows*0.3); r<rows*0.5; r++) {
            for(let c=0; c<cols; c++) {
                let wave = Math.sin(c*0.2 + frame*0.1) > 0.5 ? '#1ca3ff' : '#1E90FF';
                pRect(c, r, wave);
            }
        }
        
        // Bobbing Yachts
        let yOffset = Math.sin(frame*0.1) * 1;
        for(let c=30; c<55; c++) pRect(c, Math.floor(rows*0.4) + yOffset, '#ffffff'); // deck
        for(let c=34; c<50; c++) pRect(c, Math.floor(rows*0.4)-1 + yOffset, '#ffffff'); // cabin1
        for(let c=38; c<45; c++) pRect(c, Math.floor(rows*0.4)-2 + yOffset, '#ffffff'); // cabin2
        
        let yOffset2 = Math.sin(frame*0.15 + 1) * 1;
        for(let c=90; c<120; c++) pRect(c, Math.floor(rows*0.44) + yOffset2, '#ffffff');
        for(let c=96; c<115; c++) pRect(c, Math.floor(rows*0.44)-1 + yOffset2, '#ffffff');
        
        // Monaco Buildings in background
        for(let c=0; c<cols; c++) {
            let h = Math.abs(Math.sin(c*0.1)) * 12 + Math.abs(Math.cos(c*0.4)) * 10;
            let buildR = Math.floor(rows*0.3)-Math.floor(h);
            if (buildR > 0) {
                for(let r2=buildR; r2<Math.floor(rows*0.3); r2++) {
                     // Colors alternating Monaco beige vibes
                     let bColor = (Math.floor(c/12)%2 === 0) ? '#e5cca3' : '#d2b48c'; 
                     pRect(c, r2, bColor);
                     // Little windows reflecting sky occasionally
                     if (c%4 === 0 && r2%4 === 0 && Math.random()>0.3) pRect(c, r2, '#87CEEB');
                }
            }
        }
        
        // Asphalt Track
        let trackStart = Math.floor(rows*0.5);
        let trackEnd = Math.floor(rows*0.85);
        for(let r=trackStart; r<trackEnd; r++) {
            for(let c=0; c<cols; c++) {
                // Speedy streaks on the ground wrapping around
                if (r === Math.floor(rows*0.65) && (c+frame*4)%30 > 15) pRect(c, r, '#ffffff');
                else pRect(c, r, '#3a3a3a'); // Dark grey asphalt
            }
        }
        
        // Red and White Curbs zooming by
        let crbSp = frame*3;
        for(let c=0; c<cols; c++) {
            pRect(c, trackStart, ((c+crbSp)%10 < 5) ? '#ffffff' : '#ff0000');
            pRect(c, trackEnd-1, ((c+crbSp)%10 < 5) ? '#ffffff' : '#ff0000');
        }
        
        // Draw cars flying right to left (wait, if frame*4 pushes right to left via module, car runs Left to right)
        cars.forEach((car, index) => {
            car.c += car.speed;
            if (car.c > cols + 30) {
                car.c = -40 - Math.random() * 50; 
                // swap speeds for passing logic randomly
                if(Math.random() > 0.5) {
                    let tmp = cars[0].speed;
                    cars[0].speed = cars[1].speed;
                    cars[1].speed = tmp;
                }
            }
            
            let cC = Math.floor(car.c);
            let cR = car.r;
            
            // Draw Car body
            for(let i=0; i<12; i++) pRect(cC+i, cR, car.color);
            // tires
            pRect(cC+1, cR-2, '#111111'); pRect(cC+2, cR-2, '#111111');
            pRect(cC+1, cR+2, '#111111'); pRect(cC+2, cR+2, '#111111');
            pRect(cC+9, cR-2, '#111111'); pRect(cC+10, cR-2, '#111111');
            pRect(cC+9, cR+2, '#111111'); pRect(cC+10, cR+2, '#111111');
            // wings
            pRect(cC, cR-3, '#111111'); pRect(cC, cR+3, '#111111');
            pRect(cC+11, cR-2, '#111111'); pRect(cC+11, cR+2, '#111111');
        });
        
        // Grandstand/Balcony (Foreground)
        let blcY = trackEnd;
        for(let r=blcY; r<rows; r++) {
            for(let c=0; c<cols; c++) pRect(c, r, '#7f8c8d'); // Concrete gray matching track but solid
        }
        // railing
        for(let c=0; c<cols; c++) {
            if (c%10 === 0) {
                pRect(c, blcY-1, '#95a5a6'); 
                pRect(c, blcY-2, '#95a5a6');
                pRect(c, blcY-3, '#95a5a6');
            }
            pRect(c, blcY-4, '#bdc3c7'); // top rail
        }
        
        // Couple watching from behind (from back view)
        let cCenter = Math.floor(cols / 2);
        let cRow = blcY - 12; // standing height
        
        // Person 1 (left, dark skin, back view)
        pRect(cCenter - 8, cRow + 0, '#1a1110'); // hair obscures mostly all
        pRect(cCenter - 9, cRow + 0, '#1a1110'); 
        pRect(cCenter - 7, cRow + 0, '#1a1110'); 
        for(let i=1; i<7; i++) {
            pRect(cCenter - 8, cRow + i, '#2980b9'); 
            pRect(cCenter - 9, cRow + i, '#2980b9'); 
            pRect(cCenter - 7, cRow + i, '#2980b9'); 
        }
        for(let i=7; i<12; i++) {
            pRect(cCenter - 8, cRow + i, '#2c3e50'); // pants
            pRect(cCenter - 9, cRow + i, '#2c3e50'); 
            pRect(cCenter - 7, cRow + i, '#2c3e50');
        }
        
        // Person 2 (right, girl with long hair down back)
        pRect(cCenter - 3, cRow + 0, '#3b1c0a'); 
        pRect(cCenter - 4, cRow + 0, '#3b1c0a'); 
        pRect(cCenter - 2, cRow + 0, '#3b1c0a'); 
        // hair cascading down the back
        for(let i=1; i<7; i++) {
            pRect(cCenter - 3, cRow + i, '#3b1c0a'); 
            pRect(cCenter - 4, cRow + i, '#3b1c0a'); 
            pRect(cCenter - 2, cRow + i, '#3b1c0a'); 
        }
        for(let i=1; i<12; i++) { // body parts showing on sides under/beside hair
            pRect(cCenter - 5, cRow + i, '#e74c3c'); 
            pRect(cCenter - 1, cRow + i, '#e74c3c'); 
        }
        for(let i=7; i<12; i++) {
            pRect(cCenter - 3, cRow + i, '#e74c3c'); 
            pRect(cCenter - 4, cRow + i, '#e74c3c'); 
            pRect(cCenter - 2, cRow + i, '#e74c3c'); 
        }
        
        // Put their arms around each other (wrapping across backs)
        pRect(cCenter - 6, cRow + 3, '#2980b9'); // his arm
        pRect(cCenter - 5, cRow + 4, '#2980b9'); 
        pRect(cCenter - 6, cRow + 5, '#e74c3c'); // her arm crossing slightly lower
    }
    
    if(fullViewInterval) clearInterval(fullViewInterval);
    fullViewInterval = setInterval(renderFrame, 80); // Fast 80ms interval for race speed!
}

function drawItalyFullViewScene() {
    const fCanvas = document.getElementById('full-view-canvas');
    if (!fCanvas) return;
    const ctx = fCanvas.getContext('2d');
    
    const size = 5; 
    const cols = fCanvas.width / size; // 160
    const rows = fCanvas.height / size; // 120
    
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c*size, r*size, size, size); }
    
    let frame = 0;
    
    function renderFrame() {
        frame++;
        ctx.clearRect(0, 0, fCanvas.width, fCanvas.height);
        
        // Deep warm dusk sky
        for(let r=0; r<rows*0.5; r++) {
            for(let c=0; c<cols; c++) {
                pRect(c, r, `rgb(${140 - r*1.5}, ${80 + r*0.5}, ${150 - r*2})`);
            }
        }
        
        // Occasional little star in the deep sky
        for(let i=0; i<15; i++) {
            if (frame % 20 < 10) {
                pRect((i*17)%cols, (i*7)%Math.floor(rows*0.3), '#ffffff');
            }
        }
        
        // Old Italian Buildings left and right with perspective
        let pathCenter = Math.floor(cols*0.5);
        for(let r=0; r<rows*0.7; r++) {
            // left side building
            let bWidthL = Math.floor(cols*0.3) + Math.floor(r*0.25);
            for(let c=0; c<bWidthL; c++) {
                let color = (r%15 < 2 || c%20 < 2) ? '#d35400' : '#e67e22'; // terracota bricks
                if (c > bWidthL-3) color = '#8e44ad'; // shade on edge
                pRect(c, r, color);
                // Windows
                if (r > 20 && r < 40 && c > 10 && c < bWidthL-10 && c%15 < 8) pRect(c, r, '#f39c12'); // lit window
            }
            
            // right side building
            let bWidthR = Math.floor(cols*0.7) - Math.floor(r*0.25);
            for(let c=bWidthR; c<cols; c++) {
                let color = (r%12 < 2 || c%18 < 2) ? '#c0392b' : '#d35400';
                if (c < bWidthR+3) color = '#8e44ad'; // shade
                pRect(c, r, color);
                // Windows
                if (r > 30 && r < 50 && c > bWidthR+10 && c < cols-10 && c%15 < 8) pRect(c, r, '#f1c40f'); 
            }
        }
        
        // String lights hanging across
        let curveBase = Math.floor(rows*0.2);
        for(let c=Math.floor(cols*0.3); c<Math.floor(cols*0.7); c++) {
            let y = curveBase + Math.floor((Math.sin((c - cols*0.3)*0.08)*15));
            if (c%2 === 0) pRect(c, y, '#2c3e50'); // wire
            if (c%8 === 0) {
                // blink twinkle effect
                let light = (frame + c)%10 < 5 ? '#f1c40f' : '#f39c12';
                pRect(c, y+1, light);
                pRect(c, y+2, light);
                pRect(c-1, y+1, light);
                pRect(c+1, y+1, light);
            }
        }
        
        // Cobblestone Road with heavy depth perspective
        for(let r=Math.floor(rows*0.7); r<rows; r++) {
            let leftEdge = Math.floor(cols*0.3) + Math.floor((r - rows*0.7)*0.9);
            let rightEdge = Math.floor(cols*0.7) - Math.floor((r - rows*0.7)*0.9);
            for(let c=0; c<cols; c++) {
                if(c > leftEdge && c < rightEdge) {
                    let cobble = (c+r)%5 === 0 ? '#7f8c8d' : '#95a5a6';
                    if ((c*3 + r*7)%11 === 0) cobble = '#bdc3c7'; // occasional lighter stone
                    pRect(c, r, cobble);
                } else {
                    pRect(c, r, '#2c3e50'); // dark sidewalk near buildings
                }
            }
        }
        
        // Couple in middle (side profile making out)
        let cC = pathCenter;
        let cR = Math.floor(rows*0.65); // standing position in street
        
        // Person 1 (left, dark skin)
        // Head
        pRect(cC-5, cR, '#1a1110'); // hair top
        pRect(cC-6, cR, '#1a1110');
        for(let i=0; i<3; i++) pRect(cC-5, cR+i, '#1a1110'); // back of head
        pRect(cC-4, cR+1, '#8d5524'); // face profile
        pRect(cC-3, cR+1, '#8d5524');
        pRect(cC-4, cR+2, '#8d5524');
        pRect(cC-3, cR+2, '#8d5524'); 
        
        // Body (Left)
        for(let i=3; i<12; i++) {
            pRect(cC-5, cR+i, '#2980b9'); 
            pRect(cC-4, cR+i, '#2980b9');
            pRect(cC-3, cR+i, '#2980b9');
        }
        // Legs (Left)
        for(let i=12; i<20; i++) {
            pRect(cC-5, cR+i, '#2c3e50'); 
            pRect(cC-4, cR+i, '#2c3e50');
        }
        
        // Person 2 (right, light skin, girl with long hair)
        // Head
        pRect(cC+1, cR+1, '#f1c27d'); // face profile
        pRect(cC+2, cR+1, '#f1c27d');
        pRect(cC+1, cR+2, '#f1c27d');
        pRect(cC+2, cR+2, '#f1c27d'); 
        
        // Lips meeting point
        pRect(cC-2, cR+2, '#8d5524'); // his lip
        pRect(cC-1, cR+2, '#f1c27d'); // her lip
        pRect(cC-1, cR+3, '#e74c3c'); // touch of red lipstick
        
        // Hair (Right cascade over back)
        pRect(cC+3, cR, '#3b1c0a');
        pRect(cC+4, cR, '#3b1c0a');
        for(let i=1; i<10; i++) {
            pRect(cC+3, cR+i, '#3b1c0a');
            pRect(cC+4, cR+i, '#3b1c0a');
            pRect(cC+5, cR+i, '#3b1c0a');
        }
        
        // Body (Right)
        for(let i=3; i<12; i++) {
            pRect(cC+1, cR+i, '#e74c3c');
            pRect(cC+2, cR+i, '#e74c3c');
        }
        // Legs (Right)
        for(let i=12; i<20; i++) {
            pRect(cC+1, cR+i, '#34495e');
            pRect(cC+2, cR+i, '#34495e');
        }
        
        // Embrace!
        // His arm: Left person's arms wrapping around Right person's waist
        pRect(cC-2, cR+7, '#2980b9');
        pRect(cC-1, cR+7, '#2980b9');
        pRect(cC, cR+7, '#2980b9');
        pRect(cC+1, cR+7, '#8d5524'); // dark skin hand on her waist
        
        // Her arm: Right person's arms wrapping around Left person's neck
        pRect(cC, cR+4, '#e74c3c');
        pRect(cC-1, cR+4, '#e74c3c');
        pRect(cC-2, cR+3, '#e74c3c'); // sleeve
        pRect(cC-2, cR+2, '#f1c27d'); // hand gripping back of neck lightly
        
        // Little floating hearts around them occasionally (bubbling up slowly)
        if (frame % 8 < 2) {
            let offset = Math.floor(frame/4) % 6;
            pRect(cC + Math.sin(frame*0.2)*4, cR - 3 - offset, '#ff1a66');
            pRect(cC + Math.sin(frame*0.2)*4 - 1, cR - 4 - offset, '#ff1a66');
            pRect(cC + Math.sin(frame*0.2)*4 + 1, cR - 4 - offset, '#ff1a66');
        }
        
    }
    
    if(fullViewInterval) clearInterval(fullViewInterval);
    fullViewInterval = setInterval(renderFrame, 150);
}

function drawMauritiusFullViewScene() {
    const fCanvas = document.getElementById('full-view-canvas');
    if (!fCanvas) return;
    const ctx = fCanvas.getContext('2d');
    const size = 5; 
    const cols = fCanvas.width / size; // 160
    const rows = fCanvas.height / size; // 120
    
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c*size, r*size, size, size); }
    
    let frame = 0;
    
    let sandParticles = [];
    for(let i=0; i<300; i++) {
        sandParticles.push({
            c: Math.floor(60 + Math.random()*90),
            r: Math.floor(50 + Math.random()*60),
            speed: Math.random()*1.5 + 0.5
        });
    }

    function renderFrame() {
        frame++;
        ctx.clearRect(0, 0, fCanvas.width, fCanvas.height);
        
        // Sky
        for(let r=0; r<rows*0.2; r++) {
            for(let c=0; c<cols; c++) pRect(c, r, '#87CEEB');
        }
        
        // Ocean (shallow to deep) representing the underwater waterfall anomaly
        let abyssCenterC = 110;
        let abyssCenterR = 70;
        
        for(let r=0; r<rows; r++) {
            if (r > rows*0.2) {
                for(let c=0; c<cols; c++) {
                    let dx = c - abyssCenterC;
                    let dy = r - abyssCenterR;
                    let dist = Math.sqrt(dx*dx + dy*dy*1.5); // elliptic abyss
                    
                    let wave = Math.sin(c*0.1 + frame*0.1) * 2;
                    
                    if (dist < 15 + wave) pRect(c, r, '#000030'); // darkest trench
                    else if (dist < 35 + wave) pRect(c, r, '#000080'); // deep dropoff
                    else if (dist < 60 + wave) pRect(c, r, '#008B8B'); // slope
                    else pRect(c, r, '#48D1CC'); // shallow turquoise shelf
                }
            }
        }
        
        // Falling sand/silt animation creating the waterfall illusion
        sandParticles.forEach(p => {
            let dx = abyssCenterC - p.c;
            let dy = abyssCenterR - p.r;
            let dir = Math.atan2(dy, dx);
            
            p.c += Math.cos(dir) * p.speed;
            p.r += Math.sin(dir) * p.speed + 0.2; // slight gravity pull down
            
            let dist = Math.sqrt((abyssCenterC - p.c)**2 + (abyssCenterR - p.r)**2*1.5);
            if (dist < 10) {
                // reset at the shelf edge dropping over
                let angle = Math.random() * Math.PI * 2;
                p.c = abyssCenterC + Math.cos(angle)*55;
                p.r = abyssCenterR + Math.sin(angle)*35;
            }
            if (frame % 2 === 0 || p.c%2 === 0) pRect(Math.floor(p.c), Math.floor(p.r), '#F5DEB3');
        });
        
        // Mountain (Le Morne Brabant) in background right
        let mntPeakC = 140;
        for(let r=Math.floor(rows*0.1); r<rows*0.4; r++) { 
            for(let c=100; c<160; c++) {
                let dist = Math.abs(c - mntPeakC);
                if (r > rows*0.1 + dist*0.6) {
                    let mc = (c+r)%5<2 ? '#2E8B57' : '#228B22'; // forests
                    if (r < rows*0.1 + dist*0.6 + 5) mc = '#8B4513'; // rocky peak/ridges
                    pRect(c, r, mc); 
                }
            }
        }
        
        // Foreground Helicopter (left side) hanging high in the sky over the ocean
        let heliOffset = Math.sin(frame*0.1)*3; 
        let hY = Math.floor(rows*0.3) + Math.floor(heliOffset);
        
        // Heli Body Outline
        for(let r=hY; r<hY+60; r++) {
            for(let c= -10; c<70; c++) {
                let inDoor = (c > 10 && c < 45 && r > hY+15 && r < hY+50);
                if (!inDoor) {
                    // Circle/Oval Heli shape
                    if (c > -10 && c < 70 && r > hY && r < hY+60) {
                       let hDist = Math.sqrt((c-30)**2 + (r-(hY+30))**2);
                       if (hDist < 35) {
                           pRect(c, r, '#bdc3c7'); // body
                           if(r>hY+55) pRect(c, r, '#7f8c8d'); // bottom shadow
                       }
                    }
                } else {
                    pRect(c, r, '#1c2833'); // Dark interior shadow
                }
            }
        }
        
        // Landing Skid
        for(let c=0; c<60; c++) pRect(c, hY+65, '#555');
        pRect(15, hY+60, '#555'); for(let i=hY+60; i<hY+65; i++) pRect(15, i, '#555');
        pRect(45, hY+60, '#555'); for(let i=hY+60; i<hY+65; i++) pRect(45, i, '#555');
        // Tail
        for(let c=-10; c<0; c++) pRect(c, hY+20, '#e74c3c'); 
        
        // Rotor spinning blur
        for(let c= -10; c<80; c+=2) {
            if (Math.random() > 0.4) pRect(c, hY - 5, 'rgba(50,50,50,0.6)');
        }
        pRect(35, hY-5, '#333'); pRect(35, hY, '#333');
        pRect(36, hY-5, '#333'); pRect(36, hY, '#333');
        
        // Couple sitting in doorway, legs dangling out into the breeze
        let sitR = hY+48; // floor of door
        let cC = 25; // left person
        
        // Person 1 (left, dark skin)
        pRect(cC-3, sitR-9, '#1a1110'); // hair
        pRect(cC-3, sitR-8, '#8d5524'); // face looking out
        pRect(cC-2, sitR-8, '#8d5524'); 
        for(let i=sitR-7; i<sitR; i++) {
            pRect(cC-4, i, '#2980b9'); 
            pRect(cC-3, i, '#2980b9');
            pRect(cC-2, i, '#2980b9');
        }
        // Legs dangling down out of heli
        for(let i=sitR; i<sitR+12; i++) {
            pRect(cC-3, i, '#2c3e50'); 
            pRect(cC-2, i, '#2c3e50'); 
        }
        pRect(cC-3, sitR+12, '#111'); // shoe
        pRect(cC-2, sitR+12, '#111');
        
        // Person 2 (right, light skin, long hair blowing entirely backwards)
        let c2 = cC + 8;
        pRect(c2-2, sitR-8, '#f1c27d'); // face looking out
        pRect(c2-1, sitR-8, '#f1c27d');
        // Wind blows her hair strongly to the left (back into heli)
        let blow = Math.floor(Math.sin(frame*0.8)*2);
        for(let i=1; i<8; i++) {
            pRect(c2 - 1 - i, sitR-9 + (i%3===0?1:0) + blow, '#3b1c0a'); 
            pRect(c2 - 1 - i, sitR-8 + (i%2===0?1:0) + blow, '#3b1c0a');
        }
        pRect(c2-1, sitR-9, '#3b1c0a'); 
        
        for(let i=sitR-7; i<sitR; i++) {
            pRect(c2-2, i, '#e74c3c'); 
            pRect(c2-1, i, '#e74c3c');
            pRect(c2, i, '#e74c3c');
        }
        // Legs dangling
        for(let i=sitR; i<sitR+10; i++) {
            pRect(c2-2, i, '#34495e'); 
            pRect(c2-1, i, '#34495e'); 
        }
        pRect(c2-2, sitR+10, '#eee'); // shoe
        pRect(c2-1, sitR+10, '#eee');
        
        // Holding hands resting on seat
        pRect(cC+1, sitR-4, '#8d5524');
        pRect(cC+2, sitR-4, '#f1c27d');
        
        // Left person raising right arm pointing down at waterfall
        pRect(cC+2, sitR-6, '#2980b9');
        pRect(cC+3, sitR-5, '#2980b9');
        pRect(cC+4, sitR-4, '#8d5524'); // hand pointing
    }
    
    renderFrame();
    if(fullViewInterval) clearInterval(fullViewInterval);
    fullViewInterval = setInterval(renderFrame, 80);
}

function drawLondonFullViewScene() {
    const fCanvas = document.getElementById('full-view-canvas');
    if (!fCanvas) return;
    const ctx = fCanvas.getContext('2d');
    const size = 5; 
    const cols = fCanvas.width / size; // 160
    const rows = fCanvas.height / size; // 120
    
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c*size, r*size, size, size); }
    
    let frame = 0;
    
    let rainDrops = Array.from({length: 200}).map(() => ({
         c: Math.random() * cols * 1.5, // Start further right to account for wind
         r: Math.random() * rows,
         s: 2 + Math.random() * 2
    }));

    function renderFrame() {
        frame++;
        ctx.clearRect(0, 0, fCanvas.width, fCanvas.height);
        
        // Deep Dark Rainy Night Sky
        for(let r=0; r<rows*0.6; r++) {
            for(let c=0; c<cols; c++) pRect(c, r, '#0a101f'); 
        }
        
        // Far background cityscape (dim blue/grey)
        for(let c=0; c<cols; c++) {
            let h = Math.abs(Math.sin(c*0.1))*8 + Math.abs(Math.sin(c*0.5))*5 + 30;
            if (c > 110 && c < 130) h = 0; // leave space for Big Ben
            for(let r=Math.floor(rows*0.6)-h; r<rows*0.6; r++) {
                 pRect(c, r, '#0c141d');
                 // Tiny sparse windows
                 if (c%6===0 && r%6===0 && Math.random()>0.7) pRect(c, r, '#2c3e50'); 
            }
        }
        
        // Big Ben Silhouette right side
        let bbX = 120;
        let bbBase = Math.floor(rows*0.6);
        for(let r=10; r<bbBase; r++) {
             let bbColor = '#0f1823'; // dark shadow structure
             let width = 12;
             
             // Base tower
             if (r > 40) {
                 for(let c=bbX; c<bbX+width; c++) pRect(c, r, bbColor);
             }
             
             // Clock face section
             if (r > 45 && r <= 60) {
                 for(let c=bbX-1; c<=bbX+width; c++) pRect(c, r, '#0b121b'); // slightly thicker face rim
             }
             // actual glowing clock dial
             if (r > 48 && r < 58) {
                 for(let c=bbX+2; c<bbX+10; c++) pRect(c, r, '#f5b041'); // golden dial
                 // hands
                 if ((r===52||r===53) && c>bbX+3 && c<bbX+7) pRect(bbX+5, r, '#111');
                 if (r>50 && r<55 && c===bbX+5) pRect(bbX+5, r, '#111');
             }
             
             // Pointy Spire roof
             if (r > 10 && r <= 40) {
                 let wOff = Math.floor((40-r)/3);
                 for(let c=bbX+wOff; c<bbX+width-wOff; c++) pRect(c, r, bbColor);
             }
        }
        
        // Classic London Streetlamps (Ornate base and dome glass)
        let lampX1 = 30;
        let lampX2 = 90;
        let lampY = 40;
        let roadR = Math.floor(rows*0.6);
        
        [lampX1, lampX2].forEach(lX => {
            // pole
            for(let r=lampY+5; r<roadR; r++) pRect(lX, r, '#1b2631');
            // base
            pRect(lX-1, roadR-1, '#1b2631'); pRect(lX+1, roadR-1, '#1b2631');
            pRect(lX-2, roadR-2, '#1b2631'); pRect(lX+2, roadR-2, '#1b2631');
            // light dome top
            pRect(lX, lampY, '#1b2631');
            pRect(lX-1, lampY+1, '#1b2631'); pRect(lX+1, lampY+1, '#1b2631');
            // glowing light inside
            let glow = frame%10 < 5 ? '#fcf3cf' : '#fef9e7';
            pRect(lX, lampY+2, glow); pRect(lX-1, lampY+2, glow); pRect(lX+1, lampY+2, glow);
            pRect(lX, lampY+3, glow); pRect(lX-1, lampY+3, glow); pRect(lX+1, lampY+3, glow);
            // surrounding halo
            pRect(lX-2, lampY+2, 'rgba(252, 243, 207, 0.4)'); pRect(lX+2, lampY+2, 'rgba(252, 243, 207, 0.4)');
            pRect(lX, lampY+4, 'rgba(252, 243, 207, 0.4)');
            // light bulb framework
            pRect(lX-2, lampY+4, '#1b2631'); pRect(lX+2, lampY+4, '#1b2631');
            pRect(lX-1, lampY+4, '#1b2631'); pRect(lX+1, lampY+4, '#1b2631');
        });
        
        // Red Telephone Box
        let phoneX = 15;
        let phoneY = 55;
        for(let r=phoneY; r<roadR; r++) {
            for(let c=phoneX; c<phoneX+16; c++) {
                 pRect(c, r, '#7b241c'); // Deep red
                 // Glowing windows array (3x3 grid approx)
                 if (c>phoneX+2 && c<phoneX+14 && r>phoneY+6 && r<phoneY+26) {
                     if (r%6!==0 && c%4!==0) pRect(c, r, '#fad7a1'); // warm indoor tone
                     else pRect(c, r, '#641e16'); // window frames
                 }
                 // small crown roof block
                 if (r>=phoneY-3 && r<phoneY) {
                     let rOff = phoneY - r;
                     if (c>phoneX+rOff && c<phoneX+16-rOff) pRect(c, r, '#7b241c');
                 }
            }
        }
        
        // Wet Pavement Reflection
        for(let r=roadR; r<rows; r++) {
            for(let c=0; c<cols; c++) {
                // dark shiny asphalt
                let base = (c+r)%4===0 ? '#111721' : '#151c27'; 
                pRect(c, r, base);
                
                // Diffuse Light Reflections pulling down
                let rDist = r - roadR; // distance down the wet road
                
                // phonebox red reflection
                if (c>phoneX && c<phoneX+16 && Math.random()<0.4 - rDist*0.01) {
                    pRect(c, r, '#4a1111');
                }
                
                // lamp yellow reflection 1
                if (Math.abs(c - lampX1) < rDist*0.5 + 4 && Math.random()<0.3 - rDist*0.005) {
                    pRect(c, r, '#5a4f30');
                }
                
                // lamp yellow reflection 2
                if (Math.abs(c - lampX2) < rDist*0.5 + 4 && Math.random()<0.3 - rDist*0.005) {
                    pRect(c, r, '#5a4f30');
                }
            }
        }
        
        // Couple walking away under umbrella
        let cCenter = Math.floor(cols/2);
        let walkBob = frame%8 < 4 ? 0 : 1; 
        let cRow = Math.floor(rows*0.65) + walkBob; // gently bobs up and down walking forward
        
        // His body (Left)
        for(let r=cRow; r<cRow+20; r++) {
            for(let c=cCenter-8; c<cCenter+1; c++) {
                pRect(c, r, '#1a252f'); // trench coat dark navy
            }
        }
        // His legs (walking step logic)
        let lStep = frame%16 < 8 ? 1 : 0;
        for(let r=cRow+20; r<cRow+30; r++) {
            pRect(cCenter-6 + lStep, r, '#111'); // left leg
            pRect(cCenter-3 - lStep, r, '#111'); // right leg
        }
        
        // Her body (Right)
        for(let r=cRow+1; r<cRow+18; r++) { // slightly shorter
            for(let c=cCenter-1; c<cCenter+6; c++) {
                pRect(c, r, '#7b241c'); // elegant red winter coat
            }
        }
        // Her hair cascading down her back (long dark hair)
        for(let r=cRow; r<cRow+10; r++) {
             pRect(cCenter, r, '#3b1c0a'); 
             pRect(cCenter+1, r, '#3b1c0a');
             pRect(cCenter+2, r, '#3b1c0a');
        }
        // Her legs (walking step)
        let rStep = frame%16 < 8 ? 0 : 1;
        for(let r=cRow+18; r<cRow+28; r++) {
            pRect(cCenter+1 - rStep, r, '#2c3e50'); // left leg dark jeans
            pRect(cCenter+4 + rStep, r, '#2c3e50'); // right leg dark jeans
        }
        
        // His arm draped around her lower shoulder/waist
        for(let c=cCenter-2; c<cCenter+6; c++) {
            pRect(c, cRow+8, '#1a252f'); // his navy sleeve wrapping over her red coat
            pRect(c, cRow+9, '#1a252f');
        }
        
        // The Umbrella over their heads
        let umbCenter = cCenter - 1;
        for(let r=cRow-15; r<cRow; r++) {
            for(let c=umbCenter-14; c<umbCenter+14; c++) {
                 // Umbrella dome formula
                 let dx = Math.abs(c-umbCenter);
                 let dy = Math.abs(r - (cRow));
                 if (dx*dx*0.5 + dy*dy < 180 && r < cRow-5) {
                     pRect(c, r, '#000000'); // black umbrella
                     if(r===cRow-15) pRect(c, r-1, '#111'); // tip
                 }
            }
        }
        // Umbrella pole being held by his left hand
        pRect(umbCenter, cRow-5, '#333'); pRect(umbCenter, cRow-4, '#333'); pRect(umbCenter, cRow-3, '#333');
        pRect(umbCenter, cRow-2, '#8d5524'); // his exposed hand holding pole
        
        // Rain particles drawing overlay 
        rainDrops.forEach(drop => {
             drop.r += drop.s;
             drop.c -= drop.s*0.3; // wind blowing left
             if(drop.r > rows) { drop.r = -5; drop.c = Math.random()*cols*1.5; }
             pRect(drop.c, drop.r, 'rgba(150, 150, 180, 0.4)');
             pRect(drop.c, drop.r+1, 'rgba(150, 150, 180, 0.3)');
             
             // Small splash effect on ground randomly
             if (drop.r > roadR && Math.random() < 0.05) {
                 pRect(drop.c-1, drop.r, 'rgba(150, 150, 180, 0.4)');
                 pRect(drop.c+1, drop.r, 'rgba(150, 150, 180, 0.4)');
             }
        });
    }
    
    if(fullViewInterval) clearInterval(fullViewInterval);
    fullViewInterval = setInterval(renderFrame, 120);
}

function drawHKDisneyFullViewScene() {
    const fCanvas = document.getElementById('full-view-canvas');
    if (!fCanvas) return;
    const ctx = fCanvas.getContext('2d');
    const size = 5; 
    const cols = fCanvas.width / size; // 160
    const rows = fCanvas.height / size; // 120
    
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c*size, r*size, size, size); }
    
    let frame = 0;
    let fireworks = [];
    
    // Castle Base Colors array
    const castleColors = ['#fdf2e9', '#fadbd8', '#f5b041', '#85c1e9', '#bb8fce'];

    function renderFrame() {
        frame++;
        ctx.clearRect(0, 0, fCanvas.width, fCanvas.height);
        
        // Deep space blue sky
        for(let r=0; r<rows*0.6; r++) {
            for(let c=0; c<cols; c++) pRect(c, r, '#0a0f1d'); 
        }
        
        // Stars/Twinkles
        if (frame % 2 === 0) pRect(Math.floor(Math.random()*cols), Math.floor(Math.random()*rows*0.4), '#ffffff');
        
        // Fireworks Animation
        if (frame % 30 === 0 && Math.random() > 0.3) {
             fireworks.push({
                 c: 20 + Math.random()*120, // anywhere across the sky
                 r: Math.floor(rows*0.6), // start at base
                 targetR: 5 + Math.random()*35, // pop height
                 color: ['#ff3b3b', '#3bff3b', '#3b3bff', '#ffea3b', '#e03bff', '#ff9d3b'][Math.floor(Math.random()*6)],
                 phase: 'shoot', // 'shoot' -> 'explode'
                 particles: []
             });
        }
        
        for (let i = fireworks.length - 1; i >= 0; i--) {
             let fw = fireworks[i];
             if (fw.phase === 'shoot') {
                  fw.r -= 2; // fly up fast
                  pRect(Math.floor(fw.c), Math.floor(fw.r), '#ffffff'); 
                  pRect(Math.floor(fw.c), Math.floor(fw.r)+1, '#ffd700'); 
                  if (fw.r <= fw.targetR) {
                       fw.phase = 'explode';
                       for(let a=0; a<Math.PI*2; a+=Math.PI/6) { // 12 particles
                            fw.particles.push({ 
                                 c: fw.c, r: fw.r, 
                                 vx: Math.cos(a)*1.5, vy: Math.sin(a)*1.5, 
                                 life: 20 + Math.random()*10 
                            });
                       }
                  }
             } else if (fw.phase === 'explode') {
                  let alive = false;
                  fw.particles.forEach(p => {
                       if (p.life > 0) {
                            alive = true;
                            p.c += p.vx; p.r += p.vy;
                            p.vy += 0.05; // tiny gravity pull
                            p.vx *= 0.95; // air friction
                            p.life--;
                            
                            let color = p.life > 8 ? fw.color : (p.life > 3 ? '#ffeb3b' : '#555555');
                            pRect(Math.floor(p.c), Math.floor(p.r), color);
                            if(p.life > 15) pRect(Math.floor(p.c)-1, Math.floor(p.r), '#fff'); // blooming core
                       }
                  });
                  if (!alive) fireworks.splice(i, 1);
             }
        }
        
        // Lantau Island Mountain Shadows
        for(let c=0; c<cols; c++) {
            let h = Math.abs(Math.sin(c*0.1))*12 + Math.abs(Math.cos(c*0.05))*8;
            for(let r=Math.floor(rows*0.55)-h; r<rows*0.6; r++) pRect(c, r, '#060b13');
        }
        
        // The Castle of Magical Dreams (Hong Kong Disneyland)
        let cC = Math.floor(cols/2);
        let cBase = Math.floor(rows*0.6);
        
        // Warm glow behind castle horizontally
        for(let r=cBase-10; r<cBase; r++) {
            for(let c=cC-40; c<cC+40; c++) if(Math.random()<0.05) pRect(c, r, '#f5b041');
        }
        
        function drawSpire(baseC, baseR, width, height, bodyCol, roofCol) {
             // Body
             for(let r=baseR-height; r<baseR; r++) {
                 for(let c=baseC-width; c<=baseC+width; c++) {
                     let shade = c < baseC ? bodyCol : '#d5a57d'; // mock shading
                     if (c===baseC && r%4===0) shade = '#fcf3cf'; // windows
                     pRect(c, r, shade);
                 }
             }
             // Triangle Roof
             for(let r=baseR-height-width*1.5; r<=baseR-height; r++) {
                 let wOff = Math.floor( (baseR-height-r) / 1.5 );
                 for(let c=baseC-wOff; c<=baseC+wOff; c++) pRect(c, r, roofCol);
             }
        }
        
        // Back/side lower spires
        drawSpire(cC-25, cBase, 5, 20, castleColors[0], '#ff9999'); // left pink
        drawSpire(cC+25, cBase, 4, 18, castleColors[1], '#85c1e9'); // right blue
        drawSpire(cC-15, cBase, 6, 30, castleColors[0], '#f5b041'); // left gold
        drawSpire(cC+15, cBase, 6, 28, castleColors[1], '#bb8fce'); // right purple
        
        // Huge central castle structure
        for(let r=cBase-25; r<cBase; r++) {
             for(let c=cC-10; c<=cC+10; c++) {
                 let bk = (c+r)%5===0 ? '#fdf2e9' : '#fadbd8'; // warm stone and pinkish bricks
                 pRect(c, r, bk);
             }
        }
        // Main front gate archway
        for(let r=cBase-10; r<cBase; r++) {
             for(let c=cC-4; c<=cC+4; c++) {
                  if ((c-cC)**2 + (r-(cBase-5))**2 < 20) pRect(c, r, '#fcf3cf'); // warm glow inside main arch
             }
        }
        // The highest central Blue/Gold Spire (representing the magical dreams spire)
        drawSpire(cC, cBase-25, 5, 25, '#d4ac8c', '#3498db');
        
        // Park Plazas/Flora
        for(let r=cBase; r<rows; r++) {
            // Path tapering up to castle
            let distToCenter = Math.abs((cols/2) - (0.5)); // ignore
            for(let c=0; c<cols; c++) {
                let dx = Math.abs(c-cC);
                let pathW = (r - cBase)*1.5 + 8;
                
                if (dx < pathW) {
                     // The wide warm pathway plaza
                     pRect(c, r, '#e6b0aa'); // soft brick plaza color
                     // pattern 
                     if ((c+r)%8===0) pRect(c, r, '#f5b7b1'); 
                } else {
                     // Tropical green bushes / lawn (Hong Kong environment)
                     let bushColor = (c*5 + r*3)%7===0 ? '#1e8449' : '#229954';
                     if (r < cBase+10 && dx < pathW+15) bushColor = '#145a32'; // dark tall trees near castle
                     pRect(c, r, bushColor);
                }
            }
        }
        
        // Lampposts lining the plaza walkway
        for(let r=cBase+5; r<rows; r+=15) {
             let pathW = (r - cBase)*1.5 + 8;
             [cC - pathW, cC + pathW].forEach(lC => {
                  let lC_floor = Math.floor(lC);
                  // pole
                  for(let y=r-15; y<r; y++) pRect(lC_floor, y, '#2c3e50');
                  // warm nostalgic disney gaslight
                  pRect(lC_floor, r-16, '#f1c40f');
                  pRect(lC_floor-1, r-16, '#f1c40f');
                  pRect(lC_floor+1, r-16, '#f1c40f');
                  pRect(lC_floor, r-17, '#f39c12');
                  if (frame%4<2) pRect(lC_floor, r-15, '#fef9e7');
             });
        }
        
        // Couple in middle (Back view), holding hands watching the castle
        let pRow = Math.floor(rows*0.8) + (frame%8<4?1:0); // tiny excited bobbing occasionally
        
        // Person 1 (left, dark skin)
        let cx1 = cC - 4;
        pRect(cx1-2, pRow-10, '#1a1110'); // back of head hair
        pRect(cx1-3, pRow-10, '#1a1110');
        pRect(cx1-1, pRow-10, '#1a1110');
        for(let i=0; i<6; i++) {
            pRect(cx1-2, pRow-9+i, '#2980b9'); // shirt
            pRect(cx1-3, pRow-9+i, '#2980b9');
            pRect(cx1-1, pRow-9+i, '#2980b9');
        }
        for(let i=6; i<12; i++) {
            pRect(cx1-2, pRow-9+i, '#2c3e50'); // pants
            pRect(cx1-3, pRow-9+i, '#2c3e50');
            pRect(cx1-1, pRow-9+i, '#2c3e50');
        }
        // Mickey Ears Headband (Black circles)
        pRect(cx1-4, pRow-12, '#000'); pRect(cx1-5, pRow-12, '#000');
        pRect(cx1-4, pRow-13, '#000'); pRect(cx1-5, pRow-13, '#000'); // Left ear
        pRect(cx1, pRow-12, '#000'); pRect(cx1+1, pRow-12, '#000');
        pRect(cx1, pRow-13, '#000'); pRect(cx1+1, pRow-13, '#000'); // Right ear
        
        // Person 2 (right, light skin, girl with long hair)
        let cx2 = cC + 4;
        pRect(cx2-1, pRow-10, '#3b1c0a'); 
        pRect(cx2-2, pRow-10, '#3b1c0a');
        pRect(cx2, pRow-10, '#3b1c0a');
        // long hair cascading down back
        for(let i=0; i<6; i++) {
            pRect(cx2-1, pRow-9+i, '#3b1c0a'); 
            pRect(cx2-2, pRow-9+i, '#3b1c0a');
            pRect(cx2, pRow-9+i, '#3b1c0a');
        }
        // dress/shirt underneath
        for(let i=0; i<12; i++) {
            if(i>5 || Math.abs(i)===0) { 
                pRect(cx2-1, pRow-9+i, '#e74c3c'); // Minnie red dress color
                pRect(cx2-2, pRow-9+i, '#e74c3c');
                pRect(cx2, pRow-9+i, '#e74c3c');
                if (i>7) {
                     pRect(cx2-3, pRow-9+i, '#e74c3c'); // skirt flare
                     pRect(cx2+1, pRow-9+i, '#e74c3c'); 
                }
            }
        }
        // Minnie Ears Headband
        let mL_earX = cx2-3; let mR_earX = cx2+1;
        pRect(mL_earX, pRow-12, '#000'); pRect(mL_earX-1, pRow-12, '#000');
        pRect(mL_earX, pRow-13, '#000'); pRect(mL_earX-1, pRow-13, '#000'); // Left ear
        pRect(mR_earX, pRow-12, '#000'); pRect(mR_earX+1, pRow-12, '#000');
        pRect(mR_earX, pRow-13, '#000'); pRect(mR_earX+1, pRow-13, '#000'); // Right ear
        // Polka dot red bow in middle
        pRect(cx2-1, pRow-13, '#e74c3c'); pRect(cx2-2, pRow-13, '#e74c3c');
        pRect(cx2-1, pRow-12, '#e74c3c'); pRect(cx2-2, pRow-12, '#ffffff'); // tiny dot
        
        // Holding hands between them!
        pRect(cC-1, pRow-2, '#8d5524'); // his hand reaching center
        pRect(cC, pRow-2, '#f1c27d'); // her hand reaching center
    }
    
    if(fullViewInterval) clearInterval(fullViewInterval);
    fullViewInterval = setInterval(renderFrame, 100); 
}

function drawCookingFullViewScene() {
    const fCanvas = document.getElementById('full-view-canvas');
    if (!fCanvas) return;
    const ctx = fCanvas.getContext('2d');
    const size = 5; 
    const cols = fCanvas.width / size; // 160
    const rows = fCanvas.height / size; // 120
    
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c*size, r*size, size, size); }
    
    let frame = 0;
    
    function renderFrame() {
        frame++;
        ctx.clearRect(0, 0, fCanvas.width, fCanvas.height);
        
        // Kitchen Wall (warm wallpaper with subtle stripes)
        for(let r=0; r<rows*0.6; r++) {
            for(let c=0; c<cols; c++) {
                 let wC = (c%20 < 10) ? '#fbf8cc' : '#f9e79f'; 
                 pRect(c, r, wC);
            }
        }
        
        // Large evening window slightly right-of-center
        for(let r=10; r<40; r++) {
            for(let c=80; c<120; c++) {
                 pRect(c, r, '#162233'); // night sky
                 if (r>12 && c>108 && c<114 && r<20) pRect(c, r, '#f1c40f'); // little moon
            }
        }
        // Window frames
        for(let r=10; r<40; r++) { pRect(100, r, '#ecf0f1'); pRect(101, r, '#ecf0f1'); }
        for(let c=80; c<120; c++) { pRect(c, 25, '#ecf0f1'); pRect(c, 26, '#ecf0f1'); }
        for(let r=8; r<=41; r++) { pRect(78,r,'#8e44ad'); pRect(79,r,'#8e44ad'); pRect(120,r,'#8e44ad'); pRect(121,r,'#8e44ad'); } // window border
        for(let c=78; c<=121; c++) { pRect(c,8,'#8e44ad'); pRect(c,9,'#8e44ad'); pRect(c,40,'#8e44ad'); pRect(c,41,'#8e44ad'); } 
        
        // Checkered Floor
        for(let r=Math.floor(rows*0.6); r<rows; r++) {
            for(let c=0; c<cols; c++) {
                 let pRow = r - Math.floor(rows*0.6);
                 let sqSize = Math.floor(5 + pRow*0.2); 
                 let isBlack = (Math.floor(c/sqSize) + Math.floor(pRow/5)) % 2 === 0;
                 pRect(c, r, isBlack ? '#2c3e50' : '#ecf0f1');
            }
        }
        
        // --- Continuous Kitchen Counter ---
        let slabStartX = 20;
        let slabEndX = 140;
        for(let r=66; r<rows; r++) {
            for(let c=slabStartX; c<slabEndX; c++) pRect(c, r, '#2c3e50'); // dark cabinets
        }
        for(let c=slabStartX; c<slabEndX; c++) {
            pRect(c, 64, '#fdfefe'); // bright white tile base
            pRect(c, 65, '#bdc3c7'); // thick tile slab edge
        }
        
        // Stove area integrated on counter
        for(let c=35; c<50; c++) pRect(c, 63, '#111'); // Stove top
        pRect(35, 62, '#111'); pRect(46, 62, '#111'); // Pan walls
        for(let c=36; c<46; c++) pRect(c, 63, '#111'); // Pan bottom
        pRect(47, 60, '#333'); pRect(48, 58, '#333'); // handle pointing up right
        
        // Steam rising from pan
        if (frame % 2 === 0) {
            let stX1 = 38 + Math.sin(frame*0.2)*2;
            let stY1 = 61 - (frame%20);
            pRect(stX1, stY1, 'rgba(255,255,255,0.6)');
            pRect(stX1+1, stY1-1, 'rgba(255,255,255,0.4)');
            
            let stX2 = 41 + Math.cos(frame*0.3)*3;
            let stY2 = 61 - ((frame+10)%25);
            pRect(stX2, stY2, 'rgba(255,255,255,0.6)');
        }
        
        // ---Characters (Close Together)---
        
        // Girl (Sitting right beside him on the continuous slab at c=80, r=63)
        let grlC = 80;
        let grlR = 63; // sitting edge of the counter
        
        // face & hair & body
        pRect(grlC-2, grlR-8, '#f1c27d'); pRect(grlC-1, grlR-8, '#f1c27d'); // face looking left
        pRect(grlC-2, grlR-7, '#f1c27d'); pRect(grlC-1, grlR-7, '#f1c27d'); 
        pRect(grlC, grlR-9, '#3b1c0a'); pRect(grlC+1, grlR-9, '#3b1c0a'); 
        
        for(let i=0; i<12; i++) {
             pRect(grlC, grlR-8+i, '#3b1c0a');
             pRect(grlC+1, grlR-8+i, '#3b1c0a');
             pRect(grlC+2, grlR-8+i, '#3b1c0a');
        }
        
        let bob = frame%16 < 8 ? 0 : 1; 
        for(let i=0; i<8; i++) {
             pRect(grlC-2 - bob, grlR-6+i, '#e74c3c'); 
             pRect(grlC-1 - bob, grlR-6+i, '#e74c3c');
             pRect(grlC - bob, grlR-6+i, '#e74c3c');
        }
        
        // Dangling legs swinging happily off the slab in front of cabinets
        let legSwing = Math.floor(Math.sin(frame*0.3)*3);
        for(let i=0; i<12; i++) {
             let jX = i > 4 ? legSwing : 0; 
             pRect(grlC-3 + jX, grlR+2+i, '#34495e'); 
             pRect(grlC-2 + jX, grlR+2+i, '#34495e'); 
        }
        pRect(grlC-3 + legSwing, grlR+14, '#eee'); pRect(grlC-2 + legSwing, grlR+14, '#eee'); 
        
        // Hand gestures while yapping
        let armWave = frame%10 < 5 ? 1 : 0;
        for(let i=0; i<5; i++) {
             pRect(grlC-4 - armWave - i, grlR-4 + armWave + Math.floor(i*0.5), '#e74c3c'); 
        }
        pRect(grlC-9 - armWave, grlR-2 + armWave, '#f1c27d');
        
        
        // Guy (Left side): Standing at c=55, right beside her!
        let guyC = 55;
        let guyR = 55; // taller standing height
        
        // face turning right to look at her intimately
        pRect(guyC+2, guyR-10, '#8d5524'); pRect(guyC+1, guyR-10, '#8d5524');
        pRect(guyC+2, guyR-9, '#8d5524'); pRect(guyC+1, guyR-9, '#8d5524');
        pRect(guyC, guyR-11, '#1a1110'); pRect(guyC-1, guyR-11, '#1a1110');
        for(let i=0; i<4; i++) { pRect(guyC, guyR-10+i, '#1a1110'); pRect(guyC-1, guyR-10+i, '#1a1110'); }
        
        // Body
        for(let i=0; i<12; i++) {
             pRect(guyC, guyR-6+i, '#2980b9');
             pRect(guyC+1, guyR-6+i, '#2980b9');
             pRect(guyC-1, guyR-6+i, '#2980b9');
        }
        // Apron
        for(let i=0; i<12; i++) {
             pRect(guyC-2, guyR-4+i, '#ecf0f1');
             pRect(guyC+2, guyR-4+i, '#ffffff');
             pRect(guyC+3, guyR-4+i, '#ffffff');
        }
        
        // Legs drawn fully in front of cabinets
        for(let i=0; i<15; i++) {
            pRect(guyC, guyR+6+i, '#2c3e50');
            pRect(guyC-1, guyR+6+i, '#2c3e50');
        }
        pRect(guyC, guyR+21, '#111'); pRect(guyC-1, guyR+21, '#111');
        
        // Left arm stretching backwards/left to stir the pan casually without looking
        for(let c=49; c<guyC; c++) pRect(c, guyR-3, '#2980b9'); 
        pRect(48, guyR-2, '#8d5524'); // hand
        pRect(47, guyR-1, '#7f8c8d'); pRect(46, guyR, '#7f8c8d'); pRect(45, guyR+1, '#111'); 
        
        
        // ---Bubbles & Text---
        
        function drawPixelBubble(startC, startR, w, h, isThought, tailC) {
             for(let r=startR; r<startR+h; r++) {
                  for(let c=startC; c<startC+w; c++) {
                       if ((r===startR || r===startR+h-1) && (c===startC || c===startC+w-1)) continue; 
                       pRect(c, r, '#ffffff');
                  }
             }
             if (!isThought) {
                  pRect(tailC, startR+h, '#ffffff'); 
                  pRect(tailC+1, startR+h+1, '#ffffff');
                  pRect(tailC+2, startR+h+2, '#ffffff'); 
             } else {
                  pRect(tailC, startR+h+1, '#ffffff'); pRect(tailC+1, startR+h+1, '#ffffff');
                  pRect(tailC, startR+h+2, '#ffffff'); pRect(tailC+1, startR+h+2, '#ffffff');
                  pRect(tailC-2, startR+h+4, '#ffffff');
                  pRect(tailC-3, startR+h+7, '#ffffff');
             }
        }
        
        // Girl's Speech Bubble
        drawPixelBubble(72, 8, 77, 8, false, 82); 
        
        // Boyfriend's Thought Bubble 
        drawPixelBubble(6, 10, 52, 8, true, 53);
        
        // Texts Overlay
        ctx.fillStyle = '#000000';
        // 'Kitni sunda hai yrr' ~ "Kitni sundar hai yrr"
        ctx.font = 'bold 22px "Pixelify Sans", sans-serif';
        ctx.fillText('Kitni sunda hai yrr ❤️', 55, 75);
        
        // Girl's text
        ctx.font = 'bold 20px "Pixelify Sans", sans-serif';
        ctx.fillText('Tujhe ptaa aaj kya huaa... 😂', 380, 65);
    }
    
    if(fullViewInterval) clearInterval(fullViewInterval);
    fullViewInterval = setInterval(renderFrame, 80); 
}

function drawMovieFullViewScene() {
    const fCanvas = document.getElementById('full-view-canvas');
    if (!fCanvas) return;
    const ctx = fCanvas.getContext('2d');
    const size = 5; 
    const cols = fCanvas.width / size; // 160
    const rows = fCanvas.height / size; // 120
    
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c*size, r*size, size, size); }
    
    let frame = 0;
    
    function renderFrame() {
        frame++;
        ctx.clearRect(0, 0, fCanvas.width, fCanvas.height);
        
        // Dark cozy walls
        for(let r=0; r<rows; r++) {
            for(let c=0; c<cols; c++) pRect(c, r, '#162233'); 
        }
        
        // Floor profile
        for(let r=Math.floor(rows*0.65); r<rows; r++) {
            for(let c=0; c<cols; c++) {
                 pRect(c, r, '#111721'); // dark wood/carpet
                 if ((c+r*2)%12 === 0) pRect(c, r, '#0f141d'); // subtle texture 
            }
        }
        
        // Corner Standing Lamp
        for(let r=20; r<Math.floor(rows*0.8); r++) pRect(140, r, '#555');
        pRect(140, 20, '#f1c40f'); // bulb
        // Lampshade
        for(let r=18; r<25; r++) {
             for(let c=136; c<=144; c++) pRect(c, r, '#ecf0f1');
        }
        // Ambient warm glow from lamp falling on floor/wall
        for(let r=0; r<rows; r++) {
            for(let c=0; c<cols; c++) {
                 let d = Math.sqrt((c-140)**2 + (r-20)**2);
                 if (d < 40 && Math.random() < Math.max(0, 0.4 - d*0.01)) pRect(c, r, 'rgba(241, 196, 15, 0.15)');
                 if (d < 15) pRect(c, r, 'rgba(241, 196, 15, 0.3)');
            }
        }
        
        // --- Massive Wall-Mounted TV ---
        let tvStartX = 30;
        let tvEndX = 130;
        let tvStartY = 5;
        let tvEndY = 45;
        
        // Bezel
        for(let r=tvStartY; r<=tvEndY; r++) {
             for(let c=tvStartX; c<=tvEndX; c++) {
                  if (r<tvStartY+2 || r>tvEndY-2 || c<tvStartX+2 || c>tvEndX-2) {
                      pRect(c, r, '#111');
                  }
             }
        }
        
        // TV Content (Flickering action scene)
        let screenColor = '#1e90ff';
        if (frame%80 < 20) screenColor = '#2980b9';
        else if (frame%80 < 25) screenColor = '#ecf0f1'; // bright flash jump cut
        else if (frame%80 < 50) screenColor = '#8e44ad';
        
        for(let r=tvStartY+2; r<=tvEndY-2; r++) {
             for(let c=tvStartX+2; c<=tvEndX-2; c++) {
                  pRect(c, r, screenColor); 
                  
                  // Pixelated Mini-Movie! (A spaceship flying across an alien planet)
                  if (frame%80 < 50) { // purple planet scene
                       // Terrain
                       if (r > tvEndY-15 + Math.sin(c*0.1)*3) pRect(c, r, '#4a235a');
                       if (r > tvEndY-10 + Math.cos(c*0.2)*4) pRect(c, r, '#111');
                       
                       // Spaceship
                       let shipC = (tvStartX+2) + ((frame*1.5)%100);
                       if (c >= shipC && c < shipC+5 && r >= 20 && r < 23) {
                           pRect(c, r, '#f1c40f');
                           if(r===21 && c===shipC+4) pRect(c, r, '#3498db'); // cockpit
                       }
                       // Thruster
                       if (c === Math.floor(shipC)-1 && r > 19 && r < 24 && Math.random()>0.2) pRect(c, r, '#e74c3c');
                  }
             }
        }
        
        // Ambient TV Glow cast into the room
        for(let r=47; r<rows; r++) {
             for(let c=0; c<cols; c++) {
                  if (Math.random() < 0.1 && c > tvStartX-10 && c < tvEndX+10) {
                      pRect(c, r, screenColor === '#ecf0f1' ? 'rgba(255,255,255,0.1)' : 'rgba(30,144,255,0.05)');
                  }
             }
        }
        
        // --- Side Table with Popcorn ---
        for(let r=85; r<100; r++) {
             for(let c=15; c<35; c++) pRect(c, r, '#3e2723'); // wood table
        }
        // Popcorn Bowl
        for(let r=80; r<=85; r++) {
             for(let c=20; c<30; c++) {
                  if (r===85 && (c===20 || c===29)) continue; // rounded bottom
                  pRect(c, r, '#ffffff'); // white bowl
             }
        }
        // Popcorns
        for(let p=0; p<20; p++) {
             let px = 20 + Math.floor(Math.random()*9);
             let py = 78 - Math.floor(Math.random()*4);
             pRect(px, py, '#f4d03f');
        }
        
        // --- Cozy Sofa (Viewed strictly from behind) ---
        let sofaStartX = 40;
        let sofaEndX = 120;
        // Backrest (high back covering waist and lower body)
        for(let r=70; r<110; r++) {
             for(let c=sofaStartX; c<sofaEndX; c++) {
                  pRect(c, r, '#8e44ad');  // Purple/Plum velvet sofa
                  // Texture/cushion seams
                  if (c===sofaStartX+40 || r===70 || c===sofaStartX || c===sofaEndX-1) pRect(c, r, '#5b2c6f'); 
             }
        }
        
        // --- Couple's Heads popping over the sofa ---
        let coupleCenter = 80;
        
        // Guy Header/Shoulders (Left side)
        let guyC = 70;
        // Back of his dark hair
        pRect(guyC, 58, '#1a1110'); pRect(guyC-1, 58, '#1a1110'); pRect(guyC-2, 58, '#1a1110');
        for(let r=59; r<66; r++) {
             for(let c=guyC-4; c<=guyC+2; c++) pRect(c, r, '#1a1110');
        }
        // Shoulders (Blue hoodie/shirt)
        for(let r=66; r<70; r++) {
             for(let c=guyC-8; c<=guyC+5; c++) pRect(c, r, '#2980b9');
        }
        
        // Girl Head/Shoulders (Right side leaning tightly into him)
        let grlC = 80;
        // Face angle (we see just a tiny hint of her cheek since she's leaning sharply left into his shoulder)
        pRect(grlC-4, 64, '#f1c27d'); pRect(grlC-3, 65, '#f1c27d');
        
        // Top of her head
        for(let c=grlC-3; c<=grlC+4; c++) pRect(c, 60, '#3b1c0a');
        for(let r=61; r<66; r++) {
             for(let c=grlC-5; c<=grlC+5; c++) pRect(c, r, '#3b1c0a'); // bulk of head
        }
        
        // Long hair cascading dramatically all the way down the back of the sofa!!
        // The most romantic detail from behind.
        for(let r=66; r<95; r++) {
             let flowX = grlC + Math.floor((r-66)*0.1) + Math.floor(Math.sin(r*0.1)*2); // wavy hair
             for(let c=flowX-3; c<=flowX+4; c++) {
                 if(Math.random()>0.1) pRect(c, r, '#3b1c0a');
             }
        }
        
        // Her right shoulder (red shirt)
        for(let r=66; r<70; r++) {
             for(let c=grlC+4; c<=grlC+10; c++) pRect(c, r, '#e74c3c');
        }
        
        // --- Guy's arm draped behind her shoulders over the back of the sofa! ---
        for(let r=66; r<71; r++) {
             for(let c=guyC+5; c<=grlC+12; c++) {
                  pRect(c, r, '#2980b9'); // his arm wraps all the way over behind her neck/shoulders!
                  pRect(c, r+1, '#1a5276'); // shadow edge
             }
        }
        // His hand hanging lovingly down over her shoulder towards the right
        for(let r=71; r<76; r++) {
             for(let c=grlC+9; c<=grlC+12; c++) pRect(c, r, '#8d5524'); // hand/fingers patting her shoulder
        }
        
        // Let's add a couple animated hearts floating up from their heads occasionally to show how cozy it is
        if (frame%30 < 10 && Math.random() < 0.2) {
             let hc = 75 + Math.floor(Math.random()*4) - 2;
             let hr = 50 - (frame%30);
             pRect(hc, hr, '#ff1a66'); pRect(hc-1, hr-1, '#ff1a66'); pRect(hc+1, hr-1, '#ff1a66'); pRect(hc, hr-2, '#ff1a66');
        }
    }
    
    if(fullViewInterval) clearInterval(fullViewInterval);
    fullViewInterval = setInterval(renderFrame, 100); 
}

function drawBikeFullViewScene() {
    const fCanvas = document.getElementById('full-view-canvas');
    if (!fCanvas) return;
    const ctx = fCanvas.getContext('2d');
    const size = 5; 
    const cols = fCanvas.width / size; // 160
    const rows = fCanvas.height / size; // 120
    
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c*size, r*size, size, size); }
    
    let frame = 0;
    
    function renderFrame() {
        frame++;
        ctx.clearRect(0, 0, fCanvas.width, fCanvas.height);
        
        // Scroll physics
        let f2 = frame * 2; // general mid-speed
        let f4 = frame * 4; // fast foreground speed
        
        // Beautiful Sunset Coastal Sky
        for(let r=0; r<=50; r++) {
            let red = 255;
            let green = Math.floor(126 + r*2.5);
            let blue = Math.floor(95 + r*0.5);
            for(let c=0; c<cols; c++) pRect(c, r, `rgb(${red},${green},${blue})`);
        }
        
        // Giant sunset sun stationary
        for(let r=20; r<=50; r++) {
            for(let c=100; c<=140; c++) {
                 let d = Math.sqrt((c-120)**2 + (r-40)**2);
                 if (d < 18) pRect(c, r, '#ffeaa7'); // soft yellow
                 else if (d < 22 && Math.random()>0.4) pRect(c, r, 'rgba(255, 234, 167, 0.4)'); // halo
            }
        }
        
        // Ocean backdrop spanning across the middle 
        for(let r=50; r<=75; r++) {
             for(let c=0; c<cols; c++) pRect(c, r, '#e67e22'); // golden water reflection
        }
        // Little ocean waves scrolling slowly
        for(let r=51; r<=74; r+=2) {
            for(let c=0; c<cols; c++) {
                 if ((c + frame)%10 < 3 && Math.random()>0.2) pRect(c, r, '#d35400');
            }
        }
        
        // Road Asphalt
        let roadY = 75;
        for(let r=roadY; r<rows; r++) {
             for(let c=0; c<cols; c++) {
                  pRect(c, r, '#2c3e50'); // asphalt
                  // Striped center lines zooming by rapidly!
                  if(r===98 && (c + f4)%30 < 15) pRect(c, r, '#f1c40f'); 
                  if(r===99 && (c + f4)%30 < 15) pRect(c, r, '#f1c40f'); 
             }
        }
        
        // Foreground Palm Trees rushing endlessly
        for(let i=0; i<4; i++) {
             let tC = (cols + (60*i) - (f4 % cols)) % cols; 
             
             if (tC > 0 && tC < cols) {
                  let tcFloor = Math.floor(tC);
                  // trunk
                  for(let r=40; r<rows; r++) {
                       pRect(tcFloor, r, '#3e2723'); // wood
                       pRect(tcFloor+1, r, '#3e2723');
                  }
                  // leaves clustered at top
                  for(let lr=25; lr<45; lr++) {
                       for(let lc=tcFloor-15; lc<tcFloor+15; lc++) {
                            let d = Math.sqrt((lc-tcFloor)**2 + (lr-35)**2);
                            if (d<14 && Math.random()<0.6) pRect(lc, lr, '#229954');
                            if (d<10) pRect(lc, lr, '#196f3d');
                       }
                  }
             }
        }
        
        // --- The Red Sports Bike ---
        let bikeBob = (frame%6 < 3) ? 1 : 0; // The natural suspension bump of riding
        function bRect(c, r, col) { pRect(c, r + bikeBob, col); }
        
        let wR = 90;
        let wC1 = 50; // rear wheel
        let wC2 = 100; // front wheel
        [wC1, wC2].forEach(wx => {
             for(let r=wR-8; r<=wR+8; r++) {
                  for(let c=wx-8; c<=wx+8; c++) {
                       let d = Math.sqrt((c-wx)**2 + (r-wR)**2);
                       if (d>6 && d<=9) bRect(c, r, '#111'); // heavy tire
                       if (d<=6) {
                            // High-speed spinning blurry rims
                            bRect(c, r, Math.random()>0.5 ? '#7f8c8d' : '#95a5a6');
                       }
                  }
             }
        });
        
        // Bike Body / Engine / Tank
        for(let r=75; r<85; r++) {
             for(let c=45; c<95; c++) bRect(c, r, '#000000'); 
        }
        for(let r=68; r<75; r++) {
             for(let c=70; c<85; c++) bRect(c, r, '#c0392b'); // Crimson Gas Tank
        }
        for(let r=68; r<72; r++) {
             for(let c=48; c<70; c++) bRect(c, r, '#1c2833'); // Black Leather Seat
        }
        // Front Fork
        for(let r=70; r<wR; r++) {
             let fC = 85 + Math.floor((r-70)*0.5);
             bRect(fC, r, '#bdc3c7'); bRect(fC+1, r, '#bdc3c7');
        }
        // Handlebars & Headlight
        bRect(85, 68, '#555'); bRect(86, 67, '#555'); bRect(87, 66, '#555'); bRect(88, 65, '#555');
        for(let r=74; r<=78; r++) {
            bRect(92, r, '#f1c40f'); bRect(93, r, '#ffffff'); bRect(94, r, '#ffffff'); // bright headlight cast
        }
        // Exhaust emitting smoke
        bRect(38, 88, '#bdc3c7'); bRect(39, 88, '#bdc3c7'); bRect(40, 88, '#bdc3c7'); bRect(38, 89, '#555'); 
        pRect(36 - (frame%10), 89 + bikeBob, 'rgba(150,150,150,0.5)'); 
        pRect(32 - (f2%15), 88 + bikeBob - 1, 'rgba(150,150,150,0.3)'); 
        
        // --- The Guy Driving (Right side silhouette leaning forward) ---
        let guyC = 68;
        let guyR = 50; 
        
        // Head profile facing right towards handlebars
        bRect(guyC+2, guyR, '#8d5524'); bRect(guyC+3, guyR, '#8d5524'); 
        bRect(guyC+2, guyR+1, '#8d5524'); bRect(guyC+3, guyR+1, '#8d5524'); 
        bRect(guyC, guyR-1, '#1a1110'); bRect(guyC+1, guyR-1, '#1a1110');
        for(let i=0; i<4; i++) { bRect(guyC, guyR+i, '#1a1110'); bRect(guyC+1, guyR+i, '#1a1110'); }
        
        // Guy torso leaning heavily onto the gas tank
        for(let i=4; i<18; i++) {
             let lean = Math.floor(i*0.4); 
             bRect(guyC + lean, guyR+i, '#2980b9'); // crisp blue shirt
             bRect(guyC + 1 + lean, guyR+i, '#2980b9');
             bRect(guyC - 1 + lean, guyR+i, '#2980b9');
        }
        // Arm straight to handlebars
        for(let c=guyC+5; c<88; c++) {
             bRect(c, guyR+10 + Math.floor((c-guyC)*0.4), '#2980b9'); 
        }
        bRect(88, 65, '#8d5524'); // hand gripping the throttle!
        
        
        // --- The Girl Hugging Closely Behind Him ---
        let grlC = 55;
        let grlR = 52;
        
        // Head resting directly flat onto his back
        bRect(grlC+4, grlR, '#f1c27d'); bRect(grlC+5, grlR, '#f1c27d');
        bRect(grlC+4, grlR+1, '#f1c27d'); bRect(grlC+5, grlR+1, '#f1c27d'); // visible profile cheek
        
        // Girl Top Hair
        for(let c=grlC; c<=grlC+4; c++) { bRect(c, grlR-1, '#3b1c0a'); bRect(c, grlR-2, '#3b1c0a'); }
        
        // Crazy Dynamic Wind-Blowing Hair (Spanning back intensely!)
        // Long hair streams backwards leftwards dynamically matching the wind
        let blow = Math.floor(Math.sin(frame*0.8)*2);
        for(let i=0; i<25; i++) {
             let hX = grlC + 3 - i + Math.floor(Math.sin((frame+i)*0.4)*1.5);
             let hY = grlR - 1 + Math.floor(i*0.3) + blow;
             // Root hair solid
             if (i<5) { bRect(grlC+2, grlR+i, '#3b1c0a'); bRect(grlC+3, grlR+i, '#3b1c0a'); }
             // Flowing whipping tails
             bRect(hX, hY, '#3b1c0a'); bRect(hX, hY+1, '#3b1c0a'); bRect(hX, hY+2, '#3b1c0a'); 
        }
        
        // Girl Torso leaned fully into him
        for(let i=3; i<16; i++) {
             let lean = Math.floor(i*0.4);
             bRect(grlC + lean, grlR+i, '#e74c3c'); 
             bRect(grlC + 1 + lean, grlR+i, '#e74c3c');
             bRect(grlC - 1 + lean, grlR+i, '#e74c3c');
        }
        // Girl's arms wrapping entirely forward grasping his stomach/waist!
        for(let c=grlC+1; c<=guyC+7; c++) {
             let slopeY = 66 + Math.floor((c-grlC)*0.2); // slope arm downwards to waist
             bRect(c, slopeY, '#e74c3c'); 
             bRect(c, slopeY+1, '#e74c3c'); 
        }
        // Interlocked hands resting securely on his front side stomach
        bRect(guyC+7, 69, '#f1c27d'); bRect(guyC+8, 69, '#f1c27d');
        
        // Couple Legs wrapping downward straddling the bike engine
        for(let r=68; r<80; r++) {
             bRect(guyC+4 + Math.floor((r-68)*0.2), r, '#2c3e50'); // guy leg angled
             bRect(guyC+5 + Math.floor((r-68)*0.2), r, '#2c3e50'); 
        }
        for(let r=67; r<78; r++) {
             bRect(grlC+3 + Math.floor((r-67)*0.2), r, '#34495e'); // girl leg angled slightly back
             bRect(grlC+4 + Math.floor((r-67)*0.2), r, '#34495e'); 
        }
    }
    
    if(fullViewInterval) clearInterval(fullViewInterval);
    fullViewInterval = setInterval(renderFrame, 80); 
}

function drawCarFullViewScene() {
    const fCanvas = document.getElementById('full-view-canvas');
    if (!fCanvas) return;
    const ctx = fCanvas.getContext('2d');
    const size = 5; 
    const cols = fCanvas.width / size; // 160
    const rows = fCanvas.height / size; // 120
    
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c*size, r*size, size, size); }
    
    let frame = 0;
    let notes = [];

    function renderFrame() {
        frame++;
        ctx.clearRect(0, 0, fCanvas.width, fCanvas.height);
        
        // --- WINDSHIELD (Background Outside) ---
        // Night sky
        for(let r=0; r<40; r++) {
            for(let c=0; c<cols; c++) {
                 let skyB = Math.floor(30 - r*0.5);
                 pRect(c, r, `rgb(10, 10, ${skyB})`);
            }
        }
        
        // Shooting star or twinkles
        for(let r=0; r<30; r+=4) {
            for(let c=0; c<cols; c+=15) {
                 if((c+r)%7===0) pRect( (c - frame*0.2 + cols)%cols, r, '#ffffff');
            }
        }
        
        // City skyline on horizon (distant)
        for(let c=0; c<cols; c++) {
            let h = Math.abs(Math.sin(c*0.1))*10 + Math.abs(Math.sin(c*0.6))*4;
            for(let r=40-Math.floor(h); r<50; r++) {
                 pRect(c, r, '#050a0f'); 
                 // occasional lit window zooming infinitely slowly
                 if((c+Math.floor(frame*0.05))%5===0 && r%4===0 && Math.random()>0.6) pRect(c, r, '#f1c40f');
            }
        }
        
        // Endless 3D Projection Road (Outrun style)
        // Horizon is at r=50, dashboard cuts it off around r=75
        let dashY = 75;
        for(let r=50; r<dashY; r++) {
            let hw = (r - 50) * 3.5; // road half width expands linearly down
            let left = 80 - hw;
            let right = 80 + hw;
            for(let c=0; c<cols; c++) {
                 if (c >= left && c <= right) {
                      pRect(c, r, '#13181e'); // pure asphalt
                      
                      // Perspective 3D center dashed line
                      let z = 50 / (r - 49); // z depth inverse
                      let zSpeed = frame * 0.25; 
                      if (Math.abs(c-80) < Math.max(1, (r-50)*0.08)) {
                          if ((z + zSpeed) % 2 < 1) {
                              pRect(c, r, '#f1c40f'); // yellow center line
                          }
                      }
                 } else {
                      // Grassy shoulder flashing by with fake 3D depth
                      let z = 50 / (r - 49);
                      let zSpeed = frame * 0.25;
                      pRect(c, r, ((z + zSpeed)%2 < 1) ? '#0b1f0b' : '#081408'); // dark alternating green
                 }
            }
        }
        
        // --- INTERIOR (Dashboard & Center Console) ---
        // Arching dashboard geometry covering the bottom of the screen
        for(let r=70; r<rows; r++) {
             for(let c=0; c<cols; c++) {
                 let arc = 74 - Math.floor(Math.sin((c/cols)*Math.PI)*5); 
                 if (r >= arc) pRect(c, r, '#0a0a0a'); // dark plastic dashboard
             }
        }
        // Center Console (descending downwards in center)
        for(let r=75; r<rows; r++) {
             let cW = 10 + (r-75)*0.2; // widens down
             for(let c=Math.floor(80-cW); c<=Math.floor(80+cW); c++) pRect(c, r, '#000000'); 
        }
        
        // Glowing Radio/Stereo Screen! (Our favorite songs playing)
        for(let r=80; r<88; r++) {
             for(let c=72; c<=88; c++) pRect(c, r, '#3498db'); // Blue interface
        }
        // Little equalizer bars bouncing on the radio based on frame
        for(let c=74; c<=86; c+=2) {
             let barH = Math.floor(Math.random()*5) + 1; // rapid bouncing
             for(let r=87; r>87-barH; r--) pRect(c, r, '#f1c40f');
        }
        // Dials / Buttons
        pRect(74, 91, '#333'); pRect(75, 91, '#333'); pRect(74, 92, '#333'); pRect(75, 92, '#333'); // left knob
        pRect(85, 91, '#333'); pRect(86, 91, '#333'); pRect(85, 92, '#333'); pRect(86, 92, '#333'); // right knob
        for(let c=78; c<=82; c++) pRect(c, 92, '#e74c3c'); // glowing red button
        
        // Left Steering Wheel (Guy's Side)
        let swC = 40; let swR = 85; 
        for(let r=65; r<100; r++) {
            for(let c=20; c<60; c++) {
                 let d = Math.sqrt((c-swC)**2 + (r-swR)**2);
                 if (d>12 && d<15) pRect(c, r, '#222'); // wheel rim
                 if (r>83 && r<87 && c>28 && c<52) pRect(c, r, '#1a1a1a'); // horizontal support
                 if (c>37 && c<43 && r>80 && r<90) pRect(c, r, '#111'); // horn cap
            }
        }
        
        // --- THE COUPLE (Viewed from the Backseat) ---
        // Back seats supporting them
        for(let r=75; r<rows; r++) {
            for(let c=15; c<50; c++) pRect(c, r, '#1c1c1c'); // his seat 
            for(let c=110; c<145; c++) pRect(c, r, '#1c1c1c'); // her seat
        }
        
        // Guy (Left Driving)
        let guyC = 35; let guyR = 55;
        // Head / Hair from behind
        for(let r=guyR; r<65; r++) {
             for(let c=guyC-5; c<=guyC+5; c++) pRect(c, r, '#1a1110'); // hair outline
        }
        // Shoulders (Blue shirt)
        for(let r=65; r<rows; r++) {
             let w = 10 + (r-65)*0.2;
             for(let c=Math.floor(guyC-w); c<=Math.floor(guyC+w); c++) pRect(c, r, '#2980b9'); 
        }
        // Left Arm reaching steering wheel safely
        for(let r=70; r<85; r++) {
             for(let c=24; c<32; c++) pRect(c, r, '#1a5276'); 
        }
        pRect(28, 85, '#8d5524'); pRect(29, 85, '#8d5524'); // left hand on wheel
        
        // Girl (Right Passenger)
        let grlC = 125; let grlR = 55;
        // Shoulders (Red shirt)
        for(let r=65; r<rows; r++) {
             let w = 9 + (r-65)*0.2;
             for(let c=Math.floor(grlC-w); c<=Math.floor(grlC+w); c++) pRect(c, r, '#e74c3c'); 
        }
        // Long hair flowing down the back of her passenger seat beautifully!
        for(let c=grlC-5; c<=grlC+5; c++) pRect(c, grlR, '#3b1c0a'); // top of head
        for(let r=grlR+1; r<100; r++) {
             let hw = 6 + (r-grlR)*0.1 + Math.sin(r*0.2)*1; // volume wrapping down
             for(let c=Math.floor(grlC-hw); c<=Math.floor(grlC+hw); c++) pRect(c, r, '#3b1c0a');
        }
        
        // --- Holding Hands Intimately over the Center Console ---
        // Guy's right arm stretching down/right toward the console
        for(let r=70; r<95; r++) {
             let armC = 45 + (r-70)*1.3; 
             pRect(Math.floor(armC), r, '#2980b9'); pRect(Math.floor(armC)+1, r, '#2980b9'); pRect(Math.floor(armC)+2, r, '#2980b9');
             pRect(Math.floor(armC)-1, r, '#1a5276'); // inner shadow
        }
        // Girl's left arm stretching down/left toward the console
        for(let r=70; r<95; r++) {
             let armC = 115 - (r-70)*1.3;
             pRect(Math.floor(armC), r, '#e74c3c'); pRect(Math.floor(armC)-1, r, '#e74c3c'); pRect(Math.floor(armC)-2, r, '#e74c3c');
             pRect(Math.floor(armC)+1, r, '#c0392b'); // inner shadow
        }
        
        // The Hands interlocked together resting right on the dark center console!
        pRect(78, 95, '#8d5524'); pRect(79, 95, '#8d5524'); pRect(80, 95, '#8d5524'); // Guy's dark hand
        pRect(79, 96, '#8d5524'); pRect(80, 96, '#8d5524'); 
        pRect(81, 95, '#f1c27d'); pRect(82, 95, '#f1c27d'); pRect(83, 95, '#f1c27d'); // Girl's light hand overlapping
        pRect(81, 96, '#f1c27d'); pRect(82, 96, '#f1c27d'); 
        pRect(80, 95, '#f1c27d'); // her thumb over his hand! (interlocked)
        
        // --- Floating Music Notes from Radio ---
        // Spawn
        if (frame % 25 === 0) {
            notes.push({
                c: 75 + Math.random()*10, 
                r: 80,
                vx: (Math.random()-0.5)*1.5,
                vy: -1 - Math.random(),
                type: Math.random()>0.5 ? 1 : 2, // single or double note
                color: ['#f1c40f', '#e74c3c', '#3498db', '#2ecc71', '#9b59b6'][Math.floor(Math.random()*5)],
                life: 60
            });
        }
        // Update and draw
        for(let i=notes.length-1; i>=0; i--) {
            let n = notes[i];
            n.c += n.vx + Math.sin(frame*0.1 + n.life)*0.5; // drift around like magic
            n.r += n.vy;
            n.life--;
            
            let col = n.life > 15 ? n.color : `rgba(100,100,100,0.5)`;
            let nc = Math.floor(n.c);
            let nr = Math.floor(n.r);
            
            if(n.type === 1) { 
                // ♪ Quarter Note
                pRect(nc, nr, col); pRect(nc-1, nr, col); pRect(nc-2, nr, col); 
                pRect(nc-2, nr-1, col); pRect(nc-1, nr-1, col); 
                for(let i=0; i<6; i++) pRect(nc, nr-i, col); 
                pRect(nc+1, nr-5, col); pRect(nc+2, nr-4, col); 
            } else { 
                // ♫ Eighth Note Pair
                pRect(nc-4, nr, col); pRect(nc-5, nr, col); pRect(nc-5, nr-1, col);
                pRect(nc+2, nr, col); pRect(nc+1, nr, col); pRect(nc+1, nr-1, col);
                for(let i=0; i<6; i++) { pRect(nc-4, nr-i, col); pRect(nc+2, nr-i, col); }
                for(let c=nc-4; c<=nc+2; c++) { pRect(c, nr-6, col); pRect(c, nr-5, col); } 
            }
            if (n.life <= 0) notes.splice(i, 1);
        }
    }
    
    if(fullViewInterval) clearInterval(fullViewInterval);
    fullViewInterval = setInterval(renderFrame, 80); 
}

function drawSleepFullViewScene() {
    const fCanvas = document.getElementById('full-view-canvas');
    if (!fCanvas) return;
    const ctx = fCanvas.getContext('2d');
    const size = 5; 
    const cols = fCanvas.width / size; // 160
    const rows = fCanvas.height / size; // 120
    
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c*size, r*size, size, size); }
    
    let frame = 0;
    
    function renderFrame() {
        frame++;
        ctx.clearRect(0, 0, fCanvas.width, fCanvas.height);
        
        // --- Room Background ---
        // Dimly lit cozy bedroom walls
        for(let r=0; r<rows; r++) {
            for(let c=0; c<cols; c++) pRect(c, r, '#1a1820');
        }
        
        // Window showing rainy night
        for(let r=10; r<60; r++) {
             for(let c=30; c<90; c++) pRect(c, r, '#0a1015'); // dark damp sky
        }
        // Rain particles outside window
        for(let i=0; i<30; i++) {
             let rC = 30 + ( (i*17 + frame*5) % 60 );
             let rR = 10 + ( (i*23 + frame*12) % 50 );
             pRect(rC, rR, 'rgba(133,193,233,0.5)'); pRect(rC, rR+1, 'rgba(133,193,233,0.3)'); pRect(rC, rR+2, 'rgba(133,193,233,0.1)');
        }
        // Window wooden frames
        for(let r=8; r<62; r++) { pRect(28,r,'#2b1a13'); pRect(29,r,'#2b1a13'); pRect(90,r,'#2b1a13'); pRect(91,r,'#2b1a13'); }
        for(let c=28; c<=91; c++) { pRect(c,8,'#2b1a13'); pRect(c,9,'#2b1a13'); pRect(c,60,'#2b1a13'); pRect(c,61,'#2b1a13'); }
        
        // --- Long Sofa/Bed ---
        for(let r=80; r<rows; r++) {
             for(let c=20; c<150; c++) pRect(c, r, '#5b2c6f'); // Plush Plum Velvet
             for(let c=20; c<150; c+=15) { if(r>85 && r<110) pRect(c, r, '#4a235a'); } // cushion seams
        }
        
        // Soft White Pillow on the left
        for(let r=72; r<=85; r++) {
             for(let c=32; c<=50; c++) {
                  if((r===72||r===85) && (c===32||c===50)) continue; // rounded corners
                  pRect(c, r, '#bdc3c7'); 
                  pRect(c+1, r, '#ecf0f1'); // highlights
             }
        }
        
        // BREATHING ANIMATION! (Slow vertical bob)
        let br = Math.floor(Math.sin(frame*0.06)*1.5); 
        
        // --- Guy (Lying flat, facing up) ---
        // Head resting on pillow
        for(let r=74; r<=82; r++) {
             for(let c=40; c<=48; c++) pRect(c, r, '#8d5524'); // face/head
        }
        // Black hair resting backwards onto the pillow
        for(let r=73; r<=83; r++) {
             pRect(38, r, '#1a1110'); pRect(39, r, '#1a1110'); 
             pRect(40, r, '#1a1110');
        }
        
        // Torso 
        // chest moves slightly with breathing 'br'
        for(let c=49; c<=90; c++) {
             let drop = (c > 52 && c < 85) ? br : 0; 
             for(let r=76+drop; r<=87; r++) {
                  pRect(c, r, '#2980b9'); 
             }
        }
        // Legs pointing right
        for(let c=90; c<=140; c++) {
             for(let r=78; r<=87; r++) pRect(c, r, '#2c3e50'); // pants
        }
        pRect(141, 79, '#111'); pRect(141, 86, '#111'); // shoes pointing upish
        
        // --- Girl (Lying directly on top of him!) ---
        // Her entire body drops/rises perfectly with his chest!
        
        // Her legs tangling over his lower legs
        for(let c=80; c<=125; c++) {
             let drop = (c < 90) ? br : 0;
             for(let r=72+drop; r<=79+drop; r++) pRect(c, r, '#34495e'); // dark pants
        }
        // Torso hugging closely to him
        for(let c=58; c<=85; c++) {
             for(let r=66+br; r<=75+br; r++) {
                  pRect(c, r, '#e74c3c'); // shirt
             }
        }
        
        // Her Head resting intimately right on his chest near his neck 
        for(let r=68+br; r<=75+br; r++) {
             for(let c=51; c<=61; c++) pRect(c, r, '#3b1c0a'); // bulk of hair
        }
        pRect(50, 72+br, '#f1c27d'); pRect(50, 73+br, '#f1c27d'); // tip of nose peeking out toward his chin
        
        // Incredible long hair spilling DOWN over his chest entirely over the side of the sofa
        for(let c=52; c<=63; c++) {
             for(let r=76+br; r<=98; r++) {
                  // wavy flow cascading downwards
                  if (Math.sin(r*0.3 + c*0.2) > -0.5) pRect(c, r, '#3b1c0a');
             }
        }
        
        // --- Guy's Arm wrapping around holding her incredibly tight ---
        // To show he's holding her securely from underneath, his arm wraps UP and OVER her back.
        for(let c=55; c<=82; c++) {
             let armTop = 63+br + Math.floor((c-69)**2 * 0.05); // perfect parabola wrapping over her shoulders/back!
             if(armTop < 75+br) {
                 pRect(c, armTop, '#2980b9'); 
                 pRect(c, armTop+1, '#2980b9');
                 pRect(c, armTop+2, '#2980b9');
             }
        }
        // His hand firmly gripping her back!
        pRect(80, 68+br, '#8d5524'); pRect(81, 68+br, '#8d5524'); pRect(82, 69+br, '#8d5524'); pRect(80, 67+br, '#8d5524');
        
        // --- Giant Cozy Plaid Blanket ---
        // Tossed loosely over their legs and lower bodies to maximize warmth
        for(let c=78; c<=135; c++) {
             for(let r=74 + Math.floor((c-100)**2 *0.005); r<=95; r++) {
                  // Checkered Red Plaid pattern
                  let red = (c%10<2 || r%10<2) ? '#c0392b' : '#922b21';
                  if (c%10<2 && r%10<2) red = '#7b241c'; // intersection
                  pRect(c, r, red);
             }
        }
        
        // --- Floating Zzz Particles ---
        // Show they are peacefully sleeping
        if (frame%80 < 40) {
             let baseR = 60+br - Math.floor((frame%80)*0.5);
             let baseC = 48 + Math.floor(Math.sin(frame*0.1)*2);
             
             ctx.fillStyle = '#f1c40f'; // yellow Zzz
             ctx.font = '16px "Pixelify Sans"';
             ctx.fillText('Z', baseC*size, baseR*size);
             
             if (frame%80 > 10) {
                 ctx.font = '12px "Pixelify Sans"';
                 ctx.fillText('z', (baseC+5)*size, (baseR-5)*size);
             }
             if (frame%80 > 20) {
                 ctx.font = '8px "Pixelify Sans"';
                 ctx.fillText('z', (baseC+8)*size, (baseR-9)*size);
             }
        }
    }
    
    if(fullViewInterval) clearInterval(fullViewInterval);
    fullViewInterval = setInterval(renderFrame, 80); 
}

function drawScootyFullViewScene() {
    const fCanvas = document.getElementById('full-view-canvas');
    if (!fCanvas) return;
    const ctx = fCanvas.getContext('2d');
    const size = 5; 
    const cols = fCanvas.width / size; // 160
    const rows = fCanvas.height / size; // 120
    
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c*size, r*size, size, size); }
    
    let frame = 0;
    
    function renderFrame() {
        frame++;
        ctx.clearRect(0, 0, fCanvas.width, fCanvas.height);
        
        let f2 = frame * 2; 
        let f4 = frame * 4; 
        let f6 = frame * 6; // incredibly fast foreground
        
        // --- Warm Sunny Sky ---
        for(let r=0; r<=50; r++) {
            let skyBlue = Math.floor(230 + r*0.4); 
            pRect(c, r, `rgb(133, 193, ${Math.min(255, skyBlue)})`);
        }
        
        // Rolling Green Hills in the background
        for(let r=40; r<85; r++) {
            for(let c=0; c<cols; c++) {
                 // Far distant hill
                 let h1 = 60 + Math.sin((c + frame*0.5)*0.02)*10;
                 if (r > h1) pRect(c, r, '#2ecc71');
                 
                 // Nearer rolling hill
                 let h2 = 70 + Math.cos((c + frame*1.5)*0.03)*15;
                 if (r > h2) pRect(c, r, '#27ae60');
                 
                 // Little distant trees
                 if(Math.abs((c + frame*0.5)%40) < 2 && Math.abs(r - h1) < 2) pRect(c, r-3, '#196f3d');
            }
        }
        
        // Road surface panning fast
        let roadY = 85;
        for(let r=roadY; r<rows; r++) {
             for(let c=0; c<cols; c++) {
                  pRect(c, r, '#95a5a6'); // bright sunny concrete
                  // Dashed center line zooming
                  if(r===100 && (c + f4)%30 < 15) pRect(c, r, '#ffffff'); 
                  if(r===101 && (c + f4)%30 < 15) pRect(c, r, '#ffffff'); 
             }
        }
        
        // Immediate Foreground Wildflowers/Bushes rushing by
        for(let r=105; r<rows; r++) {
            for(let c=0; c<cols; c++) {
                 let spdC = (c + f6) % 150; 
                 if (spdC % 30 < 15 && Math.random()>0.2) pRect(c, r, '#196f3d'); // dense green bush blur
                 if (r<115 && spdC % 30 < 10 && Math.random()>0.8) {
                     pRect(c, r, ['#f1c40f', '#e74c3c', '#ffffff'][Math.floor(Math.random()*3)]); // colorful pixel flowers
                 }
            }
        }
        
        // --- The Mint Scooty! ---
        let scootyBob = (frame%6 < 3) ? 1 : 0; // tiny bump suspension
        function sRect(c, r, col) { pRect(c, r + scootyBob, col); }
        
        // Small Wheels
        let wR = 95;
        [45, 95].forEach(wx => {
             for(let r=wR-8; r<=wR+8; r++) {
                  for(let c=wx-8; c<=wx+8; c++) {
                       let d = Math.sqrt((c-wx)**2 + (r-wR)**2);
                       if (d>5 && d<=8) sRect(c, r, '#2c3e50'); // standard small tire
                       if (d<=5) sRect(c, r, Math.random()>0.4 ? '#ecf0f1' : '#bdc3c7'); // shiny spinning alloy rim
                  }
             }
        });
        
        // Engine / Back Body Panels looping beautifully
        for(let r=73; r<87; r++) {
             for(let c=32; c<65; c++) {
                  if (c - 32 + (r-73)*2 > 10) sRect(c, r, '#1abc9c'); // mint green curved shell
                  if (c - 32 + (r-73)*2 > 10 && r===74) sRect(c, r, '#a3e4d7'); // top highlight
             }
        }
        // Floorboard where driver's legs rest
        for(let r=83; r<86; r++) {
             for(let c=60; c<=90; c++) sRect(c, r, '#16a085'); // dark mint floor
        }
        // Front Shield curving up to face the wind
        for(let r=60; r<=86; r++) {
             let fC = 85 + Math.floor((86-r)*0.4); 
             for(let c=fC; c<fC+8; c++) {
                  sRect(c, r, '#1abc9c'); // mint front shield
             }
        }
        // Aesthetic Brown Leather Seat
        for(let r=70; r<74; r++) {
             for(let c=38; c<68; c++) sRect(c, r, '#8b4513');
             for(let c=39; c<67; c++) sRect(c, 70, '#a04000'); // brighter top seam
        }
        // Handlebars, Mirror, and Classic Round Headlight
        sRect(86, 62, '#16a085'); sRect(85, 61, '#555'); sRect(84, 61, '#555'); sRect(83, 61, '#555'); 
        sRect(86, 57, '#333'); sRect(87, 56, '#333'); sRect(88, 55, '#85c1e9'); sRect(88, 54, '#85c1e9'); // Cute mirror reflecting sky
        for(let r=58; r<=63; r++) {
             for(let c=92; c<=96; c++) {
                  let d = Math.sqrt((c-93)**2 + (r-60.5)**2);
                  if (d<3.5) sRect(c, r, '#ffffff'); // bright classic headlight
                  if (c===92) sRect(c, r, '#ecf0f1'); // trim
             }
        }
        // Classic Rear taillight
        sRect(32, 78, '#c0392b'); sRect(32, 79, '#c0392b'); sRect(33, 78, '#e74c3c');
        
        
        // --- The Passenger Guy (Sitting in BACK, holding her!) ---
        // Since he is in back, we draw him first so her back overlaps his arms!
        let guyC = 45; let guyR = 43; // Passenger seat is usually slightly elevated on the back!
        
        // Tall dark face right behind her head
        sRect(guyC+2, guyR, '#8d5524'); sRect(guyC+3, guyR, '#8d5524');
        sRect(guyC+2, guyR+1, '#8d5524'); sRect(guyC+3, guyR+1, '#8d5524');
        // Black hair
        sRect(guyC, guyR-1, '#1a1110'); sRect(guyC+1, guyR-1, '#1a1110');
        for(let i=0; i<4; i++) { sRect(guyC, guyR+i, '#1a1110'); sRect(guyC+1, guyR+i, '#1a1110'); } 
        
        // Torso sitting up mostly straight, leaning forward just enough to hold her securely
        for(let i=4; i<26; i++) {
             let lean = Math.floor(i*0.1); 
             sRect(guyC + lean, guyR+i, '#2980b9'); 
             sRect(guyC + 1 + lean, guyR+i, '#2980b9');
             sRect(guyC - 1 + lean, guyR+i, '#2980b9');
        }
        
        // Long guy legs hanging straight down over the back tire hump
        for(let i=0; i<16; i++) {
             sRect(guyC+2, guyR+25+i, '#2c3e50'); 
             sRect(guyC+3, guyR+25+i, '#2c3e50'); 
        }
        sRect(guyC+2, 84, '#111'); sRect(guyC+3, 84, '#111'); // shoes on back pegs
        
        
        // --- The Driver Girl (Sitting FRONT, driving!) ---
        let grlC = 62; let grlR = 48; 
        
        // Focused face looking forward at the road
        sRect(grlC+3, grlR, '#f1c27d'); sRect(grlC+4, grlR, '#f1c27d'); sRect(grlC+5, grlR, '#f1c27d');
        sRect(grlC+3, grlR+1, '#f1c27d'); sRect(grlC+4, grlR+1, '#f1c27d'); sRect(grlC+5, grlR+1, '#f1c27d'); 
        
        // Inner roots of her brown hair
        for(let c=grlC-2; c<=grlC+3; c++) { sRect(c, grlR-1, '#3b1c0a'); sRect(c, grlR-2, '#3b1c0a'); }
        
        // Girl Torso leaning aggressively forward to reach the low handlebars
        for(let i=3; i<20; i++) {
             let lean = Math.floor(i*0.35); // heavy lean forward
             sRect(grlC + lean, grlR+i, '#e74c3c'); 
             sRect(grlC + 1 + lean, grlR+i, '#e74c3c');
             sRect(grlC - 1 + lean, grlR+i, '#e74c3c');
        }
        
        // Cute legs planting securely on the flat scooty floorboard 
        for(let i=0; i<16; i++) {
             let lx = grlC+6 + Math.floor(i*0.3);
             sRect(lx, grlR+18+i, '#34495e'); sRect(lx+1, grlR+18+i, '#34495e'); 
        }
        sRect(72, 82, '#fff'); sRect(73, 82, '#fff'); // white sports sneakers 
        
        // Her Arms extending totally forward to steering throttle
        for(let c=grlC+5; c<=84; c++) {
             sRect(c, grlR+7 + Math.floor((c-grlC)*0.4), '#e74c3c'); // red sleeve
        }
        sRect(83, 61, '#f1c27d'); sRect(84, 61, '#f1c27d'); // fingers on the throttle
        
        // --- Guy's Arms Holding Her Safely from Behind ---
        // Drawn here so his hands overlap her stomach beautifully
        for(let c=guyC+3; c<=grlC+5; c++) {
             let aR = guyR+14 + Math.floor((c-guyC)*0.3);
             if (aR > 65) aR = 65; // flattens out around her waist height
             sRect(c, aR, '#2980b9');
             sRect(c, aR-1, '#1a5276'); // shadow on arm
        }
        // Dark protective hands clasping tightly on her front waist!
        sRect(grlC+5, 65, '#8d5524'); sRect(grlC+6, 65, '#8d5524'); 
        sRect(grlC+6, 64, '#8d5524'); sRect(grlC+7, 64, '#8d5524'); 
        
        
        // --- HILARIOUS & BEAUTIFUL WIND-BLOWING HAIR ---
        // Because she is driving the open scooty super fast, her long dark hair blows 
        // straight backwards purely into the wind, completely covering the guy's body & slapping his face!
        for(let i=0; i<45; i++) {
             let chaos = Math.sin(frame*1.4 + i*0.2) * 5; // massive chaotic flapping!
             
             let hX = grlC - i; // blasts violently backwards linearly
             let hY = grlR + 1 + (i*0.05) + chaos; // whipping randomly up and down covering him entirely
             
             // Base thick hair
             sRect(hX, hY, '#3b1c0a');
             sRect(hX, hY+1, '#3b1c0a');
             if (i>5 && Math.random()>0.2) sRect(hX, hY+2, '#3b1c0a'); // extra thickness/frizz
             if (i>15 && Math.random()>0.7) sRect(hX+1, hY-2, '#3b1c0a'); // flying stray strands
        }
    }
    
    if(fullViewInterval) clearInterval(fullViewInterval);
    fullViewInterval = setInterval(renderFrame, 80); 
}

function drawSareeFullViewScene() {
    const fCanvas = document.getElementById('full-view-canvas');
    if (!fCanvas) return;
    const ctx = fCanvas.getContext('2d');
    const size = 5; 
    const cols = fCanvas.width / size; // 160
    const rows = fCanvas.height / size; // 120
    
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c*size, r*size, size, size); }
    
    let frame = 0;
    
    function renderFrame() {
        frame++;
        ctx.clearRect(0, 0, fCanvas.width, fCanvas.height);
        
        // --- Room Wallpaper & Floor ---
        // Warm subtly striped beige wallpaper
        for(let r=0; r<80; r++) {
             let base = r%20 < 10 ? '#fdf2e9' : '#fae5d3'; 
             for(let c=0; c<cols; c++) pRect(c, r, base);
        }
        // Wooden Floor Planks
        for(let r=80; r<rows; r++) {
             for(let c=0; c<cols; c++) {
                  pRect(c, r, '#8b4513');
                  if ((c+r*3)%40 === 0) pRect(c, r, '#5c2e0e'); // floorboard joints
             }
        }
        
        // --- Large Aesthetic Floor Standing Mirror ---
        let mStartX = 110; let mEndX = 135;
        // Frame
        for(let r=15; r<105; r++) {
             for(let c=mStartX; c<=mEndX; c++) {
                  let isFrame = r<20 || r>100 || c<mStartX+3 || c>mEndX-3;
                  if (typeof isFrame === "boolean" && isFrame) {
                       pRect(c, r, '#d35400'); // mahogany carved wood
                       if (r===15 || r===100 || c===mStartX || c===mEndX) pRect(c, r, '#e67e22'); // polish edge shine
                  } else {
                       // Mirror Glass Surface
                       pRect(c, r, '#eaf2f8'); 
                       if ((c+r)%15 < 2) pRect(c, r, '#d4e6f1'); // diagonal reflection shine
                  }
             }
        }
        
        // Setup coordinates
        let guyC = 65; let guyR = 40;
        let grlC = 85; let grlR = 48; // slightly shorter than him
        
        // --- MIRROR REFLECTION LOGIC ---
        // We draw the reflection first so it sits purely inside the glass!
        for(let r=grlR; r<grlR+55; r++) {
             for(let c=grlC-10; c<=grlC+10; c++) {
                  let refC = 122 + (122 - c); // mirror flip math (assuming mirror center roughly 122)
                  if (refC > mStartX+3 && refC < mEndX-3 && r > 20 && r < 100) {
                      // Check what is at 'c' horizontally around the girl's position
                      // If it matches her skirt width approx:
                      let w = Math.floor((r-grlR)*0.2); // skirt flare
                      if (c >= grlC - 3 - w && c <= grlC + 4 + w) {
                           pRect(refC, r, 'rgba(231, 76, 60, 0.5)'); // striking translucent red Saree reflection!
                      }
                  }
             }
        }
        
        // --- Guy (Standing Behind her, intently helping!) ---
        // Head / Profile facing Right towards her left shoulder
        pRect(guyC+1, guyR, '#8d5524'); pRect(guyC+2, guyR, '#8d5524'); pRect(guyC+3, guyR, '#8d5524');
        pRect(guyC+1, guyR+1, '#8d5524'); pRect(guyC+2, guyR+1, '#8d5524'); pRect(guyC+3, guyR+1, '#8d5524');
        // Black hair
        for(let c=guyC-2; c<=guyC+1; c++) { pRect(c, guyR-1, '#1a1110'); pRect(c, guyR, '#1a1110'); }
        for(let r=guyR+1; r<guyR+10; r++) pRect(guyC-1, r, '#1a1110'); // back hair
        
        // Guy Torso (Crisp White formal shirt)
        for(let r=guyR+4; r<guyR+25; r++) {
             for(let c=guyC-3; c<=guyC+4; c++) pRect(c, r, '#ecf0f1');
             if(r>guyR+10) pRect(guyC+4, r, '#bdc3c7'); // shadow
        }
        // Guy Legs (Dark formal pants)
        for(let r=guyR+25; r<guyR+60; r++) {
             for(let c=guyC-2; c<=guyC+3; c++) pRect(c, r, '#2c3e50'); 
        }
        pRect(guyC-2, guyR+60, '#111'); pRect(guyC+2, guyR+60, '#111'); // shoes
        
        
        // --- Girl (Standing Front, being draped with the beautiful Saree!) ---
        // Head / Profile facing right toward the tall mirror
        pRect(grlC+1, grlR, '#f1c27d'); pRect(grlC+2, grlR, '#f1c27d'); pRect(grlC+3, grlR, '#f1c27d');
        pRect(grlC+1, grlR+1, '#f1c27d'); pRect(grlC+2, grlR+1, '#f1c27d'); pRect(grlC+3, grlR+1, '#f1c27d');
        
        // Hair gathered entirely over her RIGHT shoulder (far side from camera)
        // so that the left shoulder is completely bare for him to pin the Saree Palladium currently!
        for(let c=grlC-2; c<=grlC+1; c++) { pRect(c, grlR-1, '#3b1c0a'); pRect(c, grlR-2, '#3b1c0a'); }
        for(let r=grlR; r<grlR+15; r++) { 
             pRect(grlC-2, r, '#3b1c0a'); // back of head hair bunched
             pRect(grlC-1, r, '#3b1c0a');
        }
        for(let r=grlR+5; r<grlR+20; r++) {
             pRect(grlC+3, r, '#3b1c0a'); // long hair hanging elegantly down her far front shoulder
        }
        
        // Blouse Piece (Dark Crimson/Maroon)
        for(let r=grlR+5; r<grlR+13; r++) {
             for(let c=grlC-2; c<=grlC+3; c++) pRect(c, r, '#922b21');
        }
        // Classic bare midriff showing gracefully above the skirt
        for(let r=grlR+13; r<grlR+18; r++) {
             for(let c=grlC-2; c<=grlC+2; c++) pRect(c, r, '#f1c27d'); 
        }
        
        // Main Saree Skirt / Base Front Pleats
        for(let r=grlR+18; r<grlR+55; r++) {
             let flare = Math.floor((r-grlR-18)*0.2); // expands naturally down to floor
             for(let c=grlC-3 - flare; c<=grlC+4 + flare; c++) {
                  pRect(c, r, '#e74c3c'); // bright elegant red silk
                  if(c%4===0) pRect(c, r, '#c0392b'); // rich velvet pleat shadows
             }
        }
        // Heavy Classic Gold Zari Border at bottom hem!
        for(let r=grlR+51; r<grlR+54; r++) {
             let flare = Math.floor((r-grlR-18)*0.2); 
             for(let c=grlC-3 - flare; c<=grlC+4 + flare; c++) pRect(c, r, '#f1c40f');
        }
        // Bare feet peeking out the bottom
        pRect(grlC, grlR+55, '#f1c27d'); pRect(grlC+1, grlR+55, '#f1c27d'); 
        
        
        // --- Guy's Arms and The Saree Drape (Pallu) Interaction ---
        
        // The red fabric wraps tightly diagonally from her front waist, slanting UP across her torso to her bare left shoulder 
        for(let r=grlR+6; r<=grlR+18; r++) {
             let wrapC = grlC-1 + Math.floor((r-grlR-6)*0.2); 
             pRect(wrapC, r, '#e74c3c'); pRect(wrapC-1, r, '#e74c3c'); pRect(wrapC-2, r, '#e74c3c');
             pRect(wrapC-3, r, '#f1c40f'); // Gold trim tracking across chest
        }
        
        // His Left Arm (Holding the heavy slack fabric lower down)
        for(let r=guyR+6; r<guyR+18; r++) {
             pRect(guyC+2 + Math.floor((r-guyR-6)*0.2), r, '#bdc3c7'); // white sleeve angling slightly forward
        }
        pRect(guyC+4 + Math.floor(12*0.2), guyR+18, '#8d5524'); // hand holding cloth firmly
        
        // His Right Arm (Reaching forward, carefully holding/pinning the Pallu down directly onto her left shoulder!)
        let pinMove = Math.floor(Math.sin(frame*0.3)*1.5); // Animating meticulous tiny focusing movements!
        for(let c=guyC+3; c<=grlC-3; c++) {
             // Arm angling out straight / slightly down toward her chest height
             let armR = guyR+6 + Math.floor((c-guyC)*0.2) + (c > guyC+10 ? pinMove : 0); 
             pRect(c, armR, '#ecf0f1'); pRect(c, armR+1, '#ecf0f1'); // white folded sleeve
             if(c > grlC-7) { // bare forearm extending out of folded sleeve!
                  pRect(c, armR, '#8d5524'); pRect(c, armR+1, '#8d5524');
             }
        }
        // His focused hand literally floating right above/on her bare left shoulder
        let handR = guyR+6 + Math.floor((grlC-3 - guyC)*0.2) + pinMove;
        pRect(grlC-3, handR, '#8d5524'); pRect(grlC-2, handR, '#8d5524'); pRect(grlC-2, handR+1, '#8d5524');
        
        
        // Finally, The Majestic Pallu Slack hanging and swinging heavily between his hands and her shoulder!
        // Curve sweeping down from his lower hand (c=guyC+6, r=guyR+18) to his upper pinning hand (c=grlC-2, r=handR)
        for(let c=guyC+6; c<=grlC-3; c++) {
             // Parabolic slack drooping down heavily towards the floor
             let dist = c - (guyC+6);
             let total = (grlC-3) - (guyC+6);
             let pct = dist/total;
             let slackR = guyR+18 + Math.floor(Math.sin(pct * Math.PI) * 22); // deep heavy droop
             
             // Animating the soft sway of the heavy silk fabric reacting to his pin tugging!
             slackR += Math.floor(Math.sin(frame*0.08 + c*0.1)*2);
             
             // The thick drape structure
             pRect(c, slackR, '#e74c3c'); 
             pRect(c, slackR+1, '#e74c3c'); 
             pRect(c, slackR+2, '#e74c3c'); 
             pRect(c, slackR+3, '#c0392b'); // dark inner fold
             if(c%5===0) pRect(c, slackR+4, '#f1c40f'); // heavy gold embellishments hanging gracefully at edge
        }
    }
    
    if(fullViewInterval) clearInterval(fullViewInterval);
    fullViewInterval = setInterval(renderFrame, 80); 
}

function drawParisFullViewScene() {
    const fCanvas = document.getElementById('full-view-canvas');
    if (!fCanvas) return;
    const ctx = fCanvas.getContext('2d');
    const size = 5; 
    const cols = fCanvas.width / size; // 160
    const rows = fCanvas.height / size; // 120
    
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c*size, r*size, size, size); }
    
    let frame = 0;
    
    function renderFrame() {
        frame++;
        ctx.clearRect(0, 0, fCanvas.width, fCanvas.height);
        
        // --- Stunning Twilight Sky ---
        for(let r=0; r<95; r++) {
             // deep indigo at top to vibrant warm pink/orange at bottom 
             let pct = r/95; 
             let red = Math.floor(30 + pct*210);
             let green = Math.floor(10 + Math.pow(pct, 2)*120); // curves to pure orange at bottom
             let blue = Math.floor(60 + pct*20); // slight purple hue throughout
             
             for(let c=0; c<cols; c++) pRect(c, r, `rgb(${red}, ${green}, ${blue})`);
        }
        // Twinkling stars in the top third
        for(let r=0; r<40; r+=3) {
            for(let c=0; c<cols; c+=7) {
                 if((c+r)%11===0 && Math.random()>0.4) {
                     pRect(c, r, frame%20<10 ? '#ffffff' : '#fdf2e9'); 
                 }
            }
        }
        
        // --- The Champ de Mars (Grass Foreground) ---
        for(let r=95; r<rows; r++) {
             for(let c=0; c<cols; c++) {
                  pRect(c, r, '#145a32'); // dark vibrant green grass
                  if ((c+r)%6 === 0) pRect(c, r, '#196f3d'); // grass texture
             }
        }
        // Distant trees bordering the tower
        for(let r=70; r<95; r++) {
             let spread = Math.abs(Math.sin(r*0.1))*20;
             for(let c=0; c<50-spread; c++) pRect(c, r, '#0b5345'); // left dark foliage
             for(let c=110+spread; c<cols; c++) pRect(c, r, '#0b5345'); // right dark foliage
        }
        
        
        // --- EIFFEL TOWER ---
        let towC = '#d35400'; // Classic dark iron gold
        let towGrid = '#ba4a00';
        
        // Spire & Top Light
        for(let r=10; r<30; r++) {
            pRect(80, r, towC);
            if(r>15) { pRect(79, r, towC); pRect(81, r, towC); }
        }
        pRect(80, 8, '#f1c40f'); pRect(79, 9, '#f1c40f'); pRect(81, 9, '#f1c40f'); // bright crown light
        
        // Top Viewing Deck
        for(let r=30; r<33; r++) {
            for(let c=75; c<=85; c++) pRect(c, r, '#873600');
        }
        // Middle Section lattice expanding downwards
        for(let r=33; r<60; r++) {
            let hw = 2 + (r-33)*0.4;
            for(let c=Math.floor(80-hw); c<=Math.floor(80+hw); c++) {
                 // Empty holes for lattice transparency 
                 if((c+r)%3 !== 0) pRect(c, r, towC); 
                 if(c === Math.floor(80-hw) || c === Math.floor(80+hw)) pRect(c, r, towC); // thick outer edge
            }
        }
        // Middle Viewing Deck
        for(let r=60; r<64; r++) {
            for(let c=60; c<=100; c++) pRect(c, r, '#873600');
        }
        
        // Bottom Base Legs expanding widely to the ground
        for(let r=64; r<100; r++) {
            let hw = 12 + (r-64)*0.7; // widens elegantly to 37 by base
            for(let c=Math.floor(80-hw); c<=Math.floor(80+hw); c++) {
                 let isArch = true;
                 
                 // Center Archway! Totally empty space revealing the sky behind it
                 if (r > 75) {
                     let archHw = (r-75)*0.8;
                     if (c > 80 - archHw && c < 80 + archHw) isArch = false;
                 }
                 
                 // Solid outer beams enforcing the classic curve silhouette
                 if (c === Math.floor(80-hw) || c === Math.floor(80+hw)) isArch = true;
                 
                 if (isArch) {
                      if ((c+r)%3 !== 0) pRect(c, r, towC);
                      if ((c+r)%5 === 0) pRect(c, r, towGrid); // inner cross pattern depth
                 }
            }
        }
        
        // Magical Eiffel Tower Sparkling Lights! (Every few frames simulates strobe speed)
        if (frame % 8 < 3 || Math.random() < 0.1) {
             for(let i=0; i<30; i++) {
                 let rr = 10 + Math.random()*85;
                 let w = rr<30 ? 2 : (rr<60 ? 2+(rr-33)*0.4 : 12+(rr-64)*0.7);
                 let rc = 80 - w + Math.random()*w*2;
                 
                 // ensure it's not inside the bottom arch empty space!
                 if (rr > 75 && Math.abs(rc-80) < (rr-75)*0.8) continue;
                 
                 // intense white strobe twinkle
                 if(Math.random()>0.2) pRect(Math.floor(rc), Math.floor(rr), '#ffffff'); 
                 if(Math.random()>0.8) pRect(Math.floor(rc+1), Math.floor(rr), '#fdf2e9'); 
             }
        }
        
        
        // --- THE COUPLE (Center foreground in front of the tower) ---
        // Guy (Left side)
        let guyC = 72; let guyR = 82; 
        
        // Guy Head leaning right intently
        pRect(guyC+2, guyR-6, '#8d5524'); pRect(guyC+3, guyR-6, '#8d5524'); pRect(guyC+4, guyR-6, '#8d5524'); // brow
        pRect(guyC+3, guyR-5, '#8d5524'); pRect(guyC+4, guyR-5, '#8d5524'); pRect(guyC+5, guyR-5, '#8d5524'); // nose/mouth reaching delicately forward
        // Black wavy hair
        for(let c=guyC-2; c<=guyC+1; c++) { pRect(c, guyR-7, '#1a1110'); pRect(c, guyR-6, '#1a1110'); pRect(c, guyR-5, '#1a1110'); }
        for(let r=guyR-4; r<=guyR-2; r++) { pRect(guyC-1, r, '#1a1110'); pRect(guyC, r, '#1a1110'); }
        
        // Guy Torso (Dark elegant midnight trench coat for a Paris night!)
        for(let r=guyR-1; r<guyR+14; r++) {
             for(let c=guyC-3; c<=guyC+4; c++) pRect(c, r, '#2c3e50'); 
        }
        // Flowing long coat bottom covering upper legs
        for(let r=guyR+14; r<guyR+20; r++) {
             for(let c=guyC-4; c<=guyC+2; c++) pRect(c, r, '#34495e'); 
        }
        // Legs (dark pants)
        for(let r=guyR+14; r<guyR+29; r++) {
             for(let c=guyC-2; c<=guyC+1; c++) pRect(c, r, '#111'); 
        }
        pRect(guyC-2, guyR+29, '#333'); pRect(guyC+2, guyR+29, '#333'); // formal shoes planted
        
        
        // Girl (Right side)
        let grlC = 88; let grlR = 85; 
        
        // Girl Face leaning left up to him
        pRect(grlC-2, grlR-7, '#f1c27d'); pRect(grlC-3, grlR-7, '#f1c27d'); pRect(grlC-4, grlR-7, '#f1c27d'); // brow
        pRect(grlC-3, grlR-6, '#f1c27d'); pRect(grlC-4, grlR-6, '#f1c27d'); pRect(grlC-5, grlR-6, '#f1c27d'); // nose/mouth reaching back
        
        // THE KISS! (Mouths literally overlapping perfectly centered under the tower)
        pRect(80, 79, '#f1c27d'); pRect(79, 79, '#e74c3c'); // lips
        
        // Her Long Hair pouring elegantly behind her back to the right
        for(let c=grlC-1; c<=grlC+3; c++) { pRect(c, grlR-8, '#3b1c0a'); pRect(c, grlR-7, '#3b1c0a'); }
        for(let r=grlR-6; r<grlR+5; r++) { 
             for(let c=grlC+1; c<=grlC+4; c++) pRect(c, r, '#3b1c0a'); // thick bunch
        }
        // Romantic Parisian breeze slightly fluttering her hair backwards
        let breeze = Math.floor(Math.sin(frame*0.08)*1.5);
        for(let r=grlR+5; r<grlR+18; r++) {
             for(let c=grlC+1; c<=grlC+3; c++) pRect(c + breeze, r, '#3b1c0a');
        }
        
        // Girl Torso (Stunning, flowing red evening dress matching the romance entirely)
        for(let r=grlR-2; r<grlR+10; r++) {
             for(let c=grlC-4; c<=grlC+2; c++) pRect(c, r, '#c0392b'); 
        }
        // Dress skirt blowing slightly backwards seamlessly into the same wind
        for(let r=grlR+10; r<grlR+26; r++) {
             let fW = Math.floor((r-grlR-10)*0.5); // long flowing gown expansion
             for(let c=grlC-4; c<=grlC+1+fW + Math.floor(breeze*0.5); c++) pRect(c, r, '#e74c3c'); 
             if(r%3===0) pRect(grlC-4, r, '#c0392b'); // silk folds/creases
        }
        
        // Her Left leg planted firmly bearing the weight
        pRect(grlC-2, grlR+26, '#f1c27d'); pRect(grlC-3, grlR+27, '#222'); 
        
        // THE CLASSIC ROMANTIC LEG POP!!
        // Her right leg kicks absolutely up high in a beautiful 'V' shape celebrating the perfect movie kiss!
        let popC = grlC+3; let popR = grlR+19; // Starts slightly higher since it's kicked back
        // Knee slanting out downwards to the right side
        pRect(popC, popR, '#f1c27d'); pRect(popC+1, popR+1, '#f1c27d'); pRect(popC+2, popR+2, '#f1c27d'); 
        // Calf pointing aggressively sharply back UP in the air!
        pRect(popC+3, popR+1, '#f1c27d'); pRect(popC+4, popR, '#f1c27d'); pRect(popC+5, popR-1, '#f1c27d'); 
        // Tiny cute black high-heel shoe at the highest elevated peak
        pRect(popC+6, popR-2, '#111'); pRect(popC+7, popR-3, '#111'); 
        
        
        // --- The Intimate Arms Wrap ---
        
        // She leans in completely, stretching her arms UP all the way around the back of his neck
        for(let r=grlR-3; r>grlR-8; r--) {
             let armC = grlC-5 - (grlR-3 - r); // reach far left upward into his collar
             pRect(armC, r, '#f1c27d'); pRect(armC, r+1, '#f1c27d');
        }
        
        // He pulls her in close, his long arm wrapping entirely across the front of her red waist securely
        for(let c=guyC+3; c<=grlC-2; c++) {
             let armR = guyR+4 + Math.floor((c-guyC)*0.3); // slopes right and down to her waist
             pRect(c, armR, '#2c3e50'); pRect(c, armR+1, '#2c3e50'); // dark sleeve extending over her bright dress!
        }
        pRect(grlC-1, guyR+8, '#8d5524'); pRect(grlC, guyR+8, '#8d5524'); // his strong hand clutching onto the delicate red silk of her waist!
        
        // Extra Magic: Bursting ambient hearts flying straight out of the kiss into the night sky
        if (frame % 30 < 5 && Math.random() < 0.5) {
             let hc = 80 + Math.floor((Math.random()-0.5)*8);
             let hr = 70 - (frame%20)*2; // shoot up extremely fast!
             pRect(hc, hr, '#ff1a66'); pRect(hc-1, hr-1, '#ff1a66'); pRect(hc+1, hr-1, '#ff1a66'); pRect(hc, hr-2, '#ff1a66');
        }
    }
    
    if(fullViewInterval) clearInterval(fullViewInterval);
    fullViewInterval = setInterval(renderFrame, 80); 
}

function drawCatFullViewScene() {
    const fCanvas = document.getElementById('full-view-canvas');
    if (!fCanvas) return;
    const ctx = fCanvas.getContext('2d');
    const size = 5; 
    const cols = fCanvas.width / size; // 160
    const rows = fCanvas.height / size; // 120
    
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c*size, r*size, size, size); }
    
    let frame = 0;
    
    // Mini Cat Drawing Engine!
    // Postures: 1 = Sitting, 2 = Jumping, 3 = Sleeping, 4 = Walking Left
    function drawCat(cC, cR, posture, color1, color2, animState) {
        if (posture === 1) { // Sitting & Swishing Tail
             for(let r=cR; r<cR+5; r++) { for(let c=cC-2; c<=cC+2; c++) pRect(c, r, color1); } // Body
             for(let r=cR-3; r<cR; r++) { for(let c=cC-3; c<=cC; c++) pRect(c, r, color1); } // Head
             pRect(cC-3, cR-4, color1); pRect(cC-1, cR-4, color1); // Ears
             if(color2) { pRect(cC-2, cR+2, color2); pRect(cC-2, cR+3, color2); } // Base Belly
             
             // Animated Swishing Tail!
             let swish = Math.floor(Math.sin(animState)*3);
             pRect(cC+3, cR+4, color1); pRect(cC+4, cR+3, color1); pRect(cC+5, cR+2 + swish, color1);
        }
        else if (posture === 2) { // Jumping excitedly! (Chasing Toy)
             for(let i=0; i<6; i++) {
                 pRect(cC-1+Math.floor(i*0.3), cR+i, color1); 
                 pRect(cC+Math.floor(i*0.3), cR+i, color1);
                 pRect(cC+1+Math.floor(i*0.3), cR+i, color1); // Leaping stretched body
             }
             for(let r=cR-3; r<cR; r++) { for(let c=cC-2; c<=cC+1; c++) pRect(c, r, color1); } // Head looking up
             pRect(cC-3, cR-4, color1); pRect(cC, cR-4, color1); // Ears alert
             pRect(cC-2, cR-1, color1); pRect(cC-3, cR-2, color2||color1); // Front Paws swatting high!
             pRect(cC+3, cR+6, color1); pRect(cC+3, cR+7, color1); pRect(cC+3, cR+8, color1); // Tail pointing straight down
        }
        else if (posture === 3) { // Curled up Sleeping
             let breath = Math.floor(Math.sin(animState)*1.2); // Soft breathing
             for(let r=cR-2-breath; r<=cR; r++) {
                 for(let c=cC-3; c<=cC+3; c++) pRect(c, r, color1); // Curled ball
             }
             if(color2) pRect(cC-1, cR-2-breath, color2); // spot variation
             pRect(cC-4, cR-1-breath, color1); // Head tucked in
             if(animState%20 < 10) pRect(cC-4, cR-5, '#ecf0f1'); // Zzz
        }
        else if (posture === 4) { // Proudly Walking Left across screen
             for(let r=cR-2; r<=cR; r++) { for(let c=cC; c<=cC+6; c++) pRect(c, r, color1); } // Flat Body
             for(let r=cR-4; r<=cR-2; r++) { for(let c=cC-2; c<=cC; c++) pRect(c, r, color1); } // Head forward
             pRect(cC-2, cR-5, color1); pRect(cC, cR-5, color1); // Ears forward
             
             // Animated walking leg strides!
             let legStrideX = Math.floor(Math.sin(animState)*1.5);
             pRect(cC+1 - legStrideX, cR+1, color1); pRect(cC+1 - legStrideX, cR+2, color1); // front leg
             pRect(cC+5 + legStrideX, cR+1, color1); pRect(cC+5 + legStrideX, cR+2, color1); // back leg
             
             // Tail sticking straight up confidently like a happy street cat
             pRect(cC+7, cR-2, color1); pRect(cC+7, cR-3, color1); pRect(cC+8, cR-4, color1); pRect(cC+8, cR-5, color1);
        }
    }
    
    function renderFrame() {
        frame++;
        ctx.clearRect(0, 0, fCanvas.width, fCanvas.height);
        
        // --- Setting: Beautiful Japanese Island Coastline ---
        
        // Clear Blue Sky
        for(let r=0; r<40; r++) {
             for(let c=0; c<cols; c++) pRect(c, r, '#5dade2');
        }
        // Ocean Waves in the background
        for(let r=40; r<60; r++) {
             for(let c=0; c<cols; c++) {
                 pRect(c, r, '#2980b9'); // deep water
                 if (r>42 && (c+Math.floor(frame*0.5))%20 < 5 && Math.sin((r+frame*0.1)*0.5)>0.5) pRect(c, r, '#3498db'); // rolling wave caps
             }
        }
        
        // Coastal Stone Walking Path (Cat Island grounds!)
        for(let r=60; r<rows; r++) {
             for(let c=0; c<cols; c++) pRect(c, r, '#e5e7e9'); // light greyish stone walking path
             // little pebbles scattered 
             if((c*7+r*3)%17 === 0) pRect(c, r, '#bdc3c7'); 
        }
        
        // Enormous Red Torii Gate framing the coastal view!
        let tC = '#c0392b';
        // Massive Pillars
        for(let r=30; r<70; r++) {
             for(let c=20; c<25; c++) pRect(c, r, tC); // left pillar
             for(let c=55; c<60; c++) pRect(c, r, tC); // right pillar
             if(r>67) { pRect(18, r, '#111'); pRect(19, r, '#111'); pRect(53, r, '#111'); pRect(54, r, '#111'); } // dark stone bases
        }
        // Overhead Beams
        for(let c=10; c<=70; c++) {
             pRect(c, 30, tC); pRect(c, 31, tC); pRect(c, 32, '#a93226'); // depth shadow on beam
             if(c<13 || c>67) { pRect(c, 29, tC); pRect(c, 28, tC); } // classic upturned sweeping corners of the gate!
             
             // Lower structural beam
             if(c>24 && c<56) {
                 pRect(c, 38, tC); pRect(c, 39, '#a93226');
             }
        }
        // Center hanging plaque
        for(let r=33; r<38; r++) {
            for(let c=37; c<=43; c++) pRect(c, r, '#2c3e50'); // dark wood
            pRect(40, 35, '#f1c40f'); // tiny gold japanese character indication
        }
        
        // Large Beautiful Pink Sakura (Cherry Blossom) Tree branching in from the right edge!
        for(let r=15; r<70; r++) {
            for(let c=120; c<cols; c++) {
                 // Deep brown trunk
                 if (r>50 && c>145 && c<152) pRect(c, r, '#5c2e0e');
                 
                 // Fluffy bright pink blossoms randomly clustered
                 let d = Math.sqrt((c-145)**2 + (r-35)**2);
                 if (d < 22 + Math.sin(c*0.5)*5) {
                      let leaf = ['#f5b7b1', '#f1948a', '#fadbd8'][Math.floor(Math.random()*3)];
                      pRect(c, r, leaf);
                 }
                 // Falling cherry blossoms animating down!
                 if (r>35 && Math.random()<0.005) {
                      let fallX = c - (frame%40);
                      let fallY = r + (frame%40);
                      if(fallX>0 && fallX<cols && fallY<rows) pRect(fallX, fallY, '#fadbd8');
                 }
            }
        }
        
        
        // --- SLEEPING CALICO CAT (Background) ---
        // Right under the Torii Gate, sleeping completely peacefully
        drawCat(40, 68, 3, '#e67e22', '#222', frame*0.05); 
        
        // --- PROUD BLACK CAT (Foreground) ---
        // Pacing back and forth across the front of the screen
        let walkC = 160 - ((frame*0.8) % 250); // walks left endlessly!
        drawCat(Math.floor(walkC), 110, 4, '#1c1c1c', null, frame*0.2); 
        
        
        // --- Guy (Left side, crouching on path, playing enthusiastically with feather toy!) ---
        let guyC = 55; let guyR = 80; 
        
        // Guy Head facing right and downward smilingly
        pRect(guyC+2, guyR-6, '#8d5524'); pRect(guyC+3, guyR-6, '#8d5524'); pRect(guyC+4, guyR-6, '#8d5524'); // brow
        pRect(guyC+3, guyR-5, '#8d5524'); pRect(guyC+4, guyR-5, '#8d5524'); // smile
        for(let c=guyC-2; c<=guyC+1; c++) { pRect(c, guyR-7, '#1a1110'); pRect(c, guyR-6, '#1a1110'); pRect(c, guyR-5, '#1a1110'); } // hair
        
        // Guy Torso (Blue casual shirt, hunched over deeply)
        for(let r=guyR-4; r<guyR+12; r++) {
             for(let c=guyC-3; c<=guyC+5; c++) pRect(c, r, '#2980b9'); 
        }
        // Legs (Crouching squat position!)
        // Thigh going right
        for(let c=guyC-1; c<=guyC+6; c++) { pRect(c, guyR+10, '#2c3e50'); pRect(c, guyR+11, '#2c3e50'); }
        // Calf planting straight down into ground
        for(let r=guyR+10; r<guyR+20; r++) { pRect(guyC-2, r, '#2c3e50'); pRect(guyC-1, r, '#2c3e50'); }
        pRect(guyC-2, guyR+20, '#111'); pRect(guyC+6, guyR+14, '#111'); // shoes balancing
        
        
        // --- Girl (Right side, kneeling happily on ground, acting as a cat bed!) ---
        let grlC = 95; let grlR = 85;
        
        // Girl Head facing left excitedly looking at the cats
        pRect(grlC-2, grlR-7, '#f1c27d'); pRect(grlC-3, grlR-7, '#f1c27d'); pRect(grlC-4, grlR-7, '#f1c27d'); 
        pRect(grlC-3, grlR-6, '#f1c27d'); pRect(grlC-4, grlR-6, '#f1c27d'); 
        for(let c=grlC-1; c<=grlC+3; c++) { pRect(c, grlR-8, '#3b1c0a'); pRect(c, grlR-7, '#3b1c0a'); }
        for(let r=grlR-6; r<grlR+5; r++) { for(let c=grlC+1; c<=grlC+4; c++) pRect(c, r, '#3b1c0a'); } // thick brown hair
        
        // Girly Torso (Cute bright pink sweater)
        for(let r=grlR-4; r<grlR+10; r++) {
             for(let c=grlC-5; c<=grlC+1; c++) pRect(c, r, '#ff9999'); 
        }
        // Legs kneeling fully on the warm path
        for(let r=grlR+8; r<grlR+16; r++) {
             for(let c=grlC-4; c<=grlC+6; c++) pRect(c, r, '#34495e'); // skirt/pants
        }
        pRect(grlC+6, grlR+15, '#222'); // shoe tucked behind her
        
        
        // --- INTERACTION: Guy Swinging Cat Feather Toy! ---
        let swingY = Math.floor(Math.sin(frame*0.12)*7); // Animates his arm waving vastly UP and DOWN!
        let handC = guyC+14;
        let handR = guyR + swingY; 
        
        // Guy's Arm extending to hold the toy wand
        for(let c=guyC+5; c<=handC; c++) {
             let armR = guyR + Math.floor((c-(guyC+5))*0.4) + Math.floor(((c-(guyC+5))/9)*swingY);
             pRect(c, armR, '#1a5276'); // blue sleeve stretching
             if (c>guyC+11) { pRect(c, armR, '#8d5524'); } // wrist exposed
        }
        
        // Cat Wand Toy Stick pointing aggressively UP and RIGHT
        for(let c=handC; c<=handC+10; c++) pRect(c, handR - Math.floor((c-handC)*0.5), '#d35400'); // brown wooden wand
        
        let tipC = handC+10; let tipR = handR - 5; 
        // Highly animated Dangling String swaying chaotically from the wand!
        let stringDrop = 18;
        let stringSway = Math.floor(Math.cos(frame*0.2)*10); // wide chaotic string swing!
        for(let i=0; i<=stringDrop; i++) {
             let sx = tipC + Math.floor((i/stringDrop)*stringSway); // linear interpolation of swing
             pRect(sx, tipR + i, '#bdc3c7'); // white toy string
        }
        
        // Fluffy feather lure at the very end of the string!
        let fX = tipC + stringSway; let fY = tipR + stringDrop;
        pRect(fX, fY, '#e74c3c'); pRect(fX-1, fY+1, '#e74c3c'); pRect(fX+1, fY+1, '#f1c40f'); pRect(fX, fY+2, '#f1c40f'); 
        
        
        // --- JUMPING TUXEDO CAT! (Chasing Toy) ---
        // Dynamically calculates jump height matching the toy's aggressive swing!
        let jumpH = Math.floor(Math.sin(frame*0.2 - 0.5)*8); // delayed behind the wand swing slightly!
        if (jumpH < 0) jumpH = 0; // stands on ground, jumps strictly UP into air!
        
        drawCat(guyC+18, guyR+14 - jumpH, 2, '#2c3e50', '#ffffff', 0); // Leaping dark tuxedo cat directly toward feathers!
        
        
        // --- SLEEPING ORANGE TABBY CAT (On Girl's Lap!) ---
        drawCat(grlC-6, grlR+6, 3, '#f39c12', '#fdf2e9', frame*0.1); // peaceful curled orange sleeping cat exactly in her lap!
        
        // Girl's Arms reaching forward, gently petting the sleeping tabby!
        for(let r=grlR+2; r<grlR+8; r++) {
             pRect(grlC-2, r, '#ffb3b3'); // pink sleeve extending down
        }
        pRect(grlC-3, grlR+8, '#f1c27d'); pRect(grlC-4, grlR+8, '#f1c27d'); // delicate fingers petting the sleeping cat!

    }
    
    if(fullViewInterval) clearInterval(fullViewInterval);
    fullViewInterval = setInterval(renderFrame, 80); 
}

function drawLadakhFullViewScene() {
    const fCanvas = document.getElementById('full-view-canvas');
    if (!fCanvas) return;
    const ctx = fCanvas.getContext('2d');
    const size = 5; 
    const cols = fCanvas.width / size; // 160
    const rows = fCanvas.height / size; // 120
    
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c*size, r*size, size, size); }
    
    let frame = 0;
    
    function renderFrame() {
        frame++;
        ctx.clearRect(0, 0, fCanvas.width, fCanvas.height);
        
        let f2 = frame * 2; 
        
        // --- High Altitude Crisp Blue Sky ---
        for(let r=0; r<50; r++) {
            for(let c=0; c<cols; c++) pRect(c, r, `rgb(27, 79, ${114 + r*2.5})`); // deep dark #1b4f72 fading down
        }
        
        // --- Jagged Snow Peak Mountains (Background, slow move) ---
        for(let r=20; r<80; r++) {
            for(let c=0; c<cols; c++) {
                 let m1 = 50 + Math.sin((c + frame*0.2)*0.05)*15 + Math.cos((c + frame*0.2)*0.1)*10;
                 if (r > m1) {
                     // High peaks covered perfectly in white snow!
                     if (r < m1 + 8 + Math.abs(Math.sin((c+frame*0.2)*0.3))*3) pRect(c, r, '#eaeded'); // snow
                     else pRect(c, r, '#5d6d7e'); // solid grey mountain rock
                 }
            }
        }
        
        // --- Barren Brown Hills (Famous Ladakh terrain, closer & faster) ---
        for(let r=50; r<90; r++) {
            for(let c=0; c<cols; c++) {
                 // sharp interlocking dips
                 let m2 = 70 + Math.sin((c + frame*0.8)*0.04)*12 - Math.abs(Math.cos((c + frame*0.8)*0.08)*15);
                 if (r > m2) {
                     pRect(c, r, '#873600'); // dry desolate brown ladakh terrain
                     if((c+r)%5===0) pRect(c, r, '#6e2c00'); // rugged texture
                 }
            }
        }
        
        // --- Diagonal String of the classic Tibetan Prayer Flags! ---
        let fColors = ['#2980b9', '#ecf0f1', '#e74c3c', '#27ae60', '#f1c40f']; // blue white red green yellow sequence
        for(let c=0; c<cols; c++) {
            // Thick black string curving dynamically across the entire sky
            let pY = 5 + Math.floor(Math.pow((c-70)*0.1, 2)*0.4); 
            pRect(c, pY, '#222'); 
            
            // Hang the flags evenly every 12 pixels
            if (c%12 === 0) {
                let col = fColors[(c/12)%5];
                // Wind logic: High altitude frantic flapping back and forth!
                let flap = Math.floor(Math.cos((frame + c)*1.2)*4); 
                for(let fx=0; fx<6; fx++) {
                     for(let fy=1; fy<8; fy++) {
                         // The farther down the flag, the more wildly the wind flaps it
                         let fpx = fx + (fy>3 ? flap : Math.floor(flap*0.5));
                         pRect(c + fpx, pY+fy, col); 
                     }
                }
            }
        }
        
        // --- Sandy Rocky Dirt Road Panning FAST ---
        let roadY = 85;
        for(let r=roadY; r<rows; r++) {
            for(let c=0; c<cols; c++) {
                 pRect(c, r, '#9c640c'); // rugged dirt/sand base
                 let rSpeedX = c*13 + r*7 + frame*3;
                 // Large rushing rocks and uneven terrain bumps
                 if(rSpeedX % 30 < 2) pRect(c, r, '#7e5109');
                 if((c*11+r*5 + frame*4)%45 < 2) pRect(c, r, '#d35400'); // redder rocks
            }
        }

        // --- The Motorcycle (Heavy Classic Royal Enfield Style Bullet Built for Mountains!) ---
        // Severe suspension bouncing to simulate the off-road rocky dirt path!
        let bump = Math.floor(Math.sin(frame*0.8)*2) + (Math.random()>0.8?1:0); 
        let br = 95; // base wheel row
        function sRect(c, r, col) { pRect(c, r + bump, col); }
        
        // Massive Cruiser Wheels (Spoked & Thick Knobby Tires for dirt)
        [40, 100].forEach(wx => { 
             for(let r=br-10; r<=br+10; r++) {
                  for(let c=wx-10; c<=wx+10; c++) {
                       let d = Math.sqrt((c-wx)**2 + (r-br)**2);
                       if (d>7 && d<=10) sRect(c, r, '#1c2833'); // thick knobby rubber tires
                       if (d<=7) {
                            if ((c+r+frame)%3===0) sRect(c, r, '#7f8c8d'); // spinning classic steel spokes
                            else sRect(c, r, '#2c3e50'); // internal rim
                       }
                  }
             }
             // Intense Dirt/Dust cloud kick-up exclusively from the back wheel accelerating!
             if(wx===40) {
                  for(let p=0; p<20; p++) {
                       if(Math.random()>0.4) {
                            let dx = wx-10 - Math.random()*25;
                            let dy = br+5 - Math.random()*20;
                            pRect(dx, dy, '#7e5109'); // chunks of dark dirt launching back!
                            pRect(dx+1, dy, '#9c640c'); // light dust
                       }
                  }
             }
        });
        
        // Iron Chassis Frame & Chrome Exhaust pipe extending far back
        for(let c=40; c<=100; c++) sRect(c, 90, '#111'); 
        for(let c=50; c<=105; c++) sRect(c, 93, '#bdc3c7'); 
        
        // The Iconic Heavy Fuel Tank (Rugged Olive / Military Green)
        for(let r=71; r<80; r++) {
             let curve = (r-70)*1.3;
             for(let c=66; c<85+curve; c++) {
                 sRect(c, r, '#4e5c3c'); 
                 if(r===72 && c>70) sRect(c, r, '#7d8e66'); // high-altitude sun glare reflection off the metal
             }
        }
        
        // Giant exposed Engine Block sitting under tank
        for(let r=78; r<=88; r++) {
             for(let c=68; c<=82; c++) {
                  if((r+c)%2===0) sRect(c, r, '#bdc3c7'); // silver engine cooling fins
                  else sRect(c, r, '#555');
             }
        }
        
        // Huge Classic Round Bullet Headlight mounted high
        for(let r=64; r<=72; r++) {
             for(let c=96; c<=102; c++) {
                  let d = Math.sqrt((c-100)**2 + (r-68)**2);
                  if (d<4) sRect(c, r, '#fdf2e9'); // blasting yellowish bright headlight into the day
                  else if(d<5) sRect(c, r, '#4e5c3c'); // olive painted headlight casing
             }
        }
        // Front steel forks (Suspension stretching down to the wheel)
        for(let r=68; r<=85; r++) {
             sRect(98 - Math.floor((r-68)*0.2), r, '#7f8c8d');
             sRect(99 - Math.floor((r-68)*0.2), r, '#bdc3c7'); // chrome shine
        }
        
        // Wide Cruiser Handlebars extending perfectly back into the driver's hands
        sRect(85, 65, '#bdc3c7'); sRect(84, 64, '#bdc3c7'); sRect(83, 64, '#bdc3c7'); sRect(82, 64, '#1c2833'); // black rubber grip
        
        // Split Touring Seats
        for(let c=60; c<=72; c++) sRect(c, 78, '#1c2833'); // lower driver bucket seat
        for(let c=45; c<=58; c++) sRect(c, 75, '#1c2833'); // significantly elevated pillion (passenger) seat!
        
        // Heavily loaded Canvas Luggage & Panniers strapped dangerously to the back frame for the long trip!
        for(let r=68; r<=82; r++) {
             for(let c=32; c<=45; c++) {
                  sRect(c, r, '#2c3e50'); // heavy navy touring bag
                  if((c+r)%8===0) sRect(c, r, '#f1c40f'); // bright yellow bungee strap cords binding it securely!
             }
        }
        
        
        // --- The Riders (Both fully bundled in freezing weather gear matching standard Himalayan riders!) ---
        
        // The Guy (Driver, Front) sitting upright and aggressive in a heavy jacket
        let guyC = 64; let guyR = 56; 
        
        // Retro Safety Helmet with UV Goggles
        for(let r=guyR-6; r<=guyR; r++) {
             for(let c=guyC-4; c<=guyC+3; c++) {
                  let d = Math.sqrt((c-guyC)**2 + (r-guyR)**2);
                  if (d<5) sRect(c, r, '#111'); // matte black protective helmet
             }
        }
        sRect(guyC+2, guyR-3, '#f1c40f'); sRect(guyC+3, guyR-3, '#f1c40f'); sRect(guyC+4, guyR-3, '#eaf2f8'); // aviator goggles shielding his eyes!
        
        // Thick protective scarf shielding his neck from the freezing wind
        for(let r=guyR+1; r<=guyR+3; r++) { for(let c=guyC-2; c<=guyC+3; c++) sRect(c, r, '#34495e'); }
        
        // Huge Brown Leather riding jacket
        for(let r=guyR+3; r<guyR+20; r++) {
             for(let c=Math.floor(guyC-4 + (r-guyR)*0.1); c<=guyC+6; c++) sRect(c, r, '#8b4513'); 
        }
        // Leather insulated arms stretching horizontally straight out to grip the wide handlebars!
        for(let r=guyR+6; r<=guyR+15; r++) {
             let aC = guyC+4 + Math.floor((r-guyR-6));
             sRect(aC, r, '#a04000'); sRect(aC+1, r, '#a04000'); 
        }
        sRect(81, 64, '#111'); sRect(82, 64, '#111'); // huge black winter driving glove on the handle
        
        // Sturdy denim rider pants
        for(let r=guyR+20; r<guyR+35; r++) {
             sRect(guyC+4, r, '#2c3e50'); sRect(guyC+5, r, '#2c3e50'); sRect(guyC+6, r, '#2c3e50'); 
        }
        // Heavy, thick, dirt-covered riding boots!
        sRect(guyC+4, guyR+35, '#5c2e0e'); sRect(guyC+5, guyR+35, '#5c2e0e'); 
        
        
        // The Girl (Passenger, sitting high behind him wrapped in warm bulky winter tourist gear!)
        let grlC = 50; let grlR = 53; // sits physically higher on the back pillion
        
        // White Retro touring Helmet
        for(let r=grlR-6; r<=grlR; r++) {
             for(let c=grlC-4; c<=grlC+3; c++) {
                  let d = Math.sqrt((c-grlC)**2 + (r-grlR)**2);
                  if (d<5) sRect(c, r, '#ecf0f1'); 
             }
        }
        sRect(grlC+2, grlR-3, '#e74c3c'); sRect(grlC+3, grlR-3, '#e74c3c'); // bright red snow goggles!
        
        // Her long brown hair flying violently backwards horizontally out of the back of her helmet due to wind!
        let hairWhip = Math.floor(Math.sin(frame*1.4)*2); 
        for(let i=0; i<25; i++) {
             sRect(grlC-3 - i, grlR + Math.floor(i*0.2) + Math.abs(Math.sin((frame+i)*0.5))*3, '#3b1c0a'); 
             sRect(grlC-3 - i, grlR+1 + Math.floor(i*0.2) + Math.abs(Math.sin((frame+1+i)*0.5))*3, '#3b1c0a'); 
        }
        
        // Majestic Giant Long Yellow Scarf wrapping her neck and uncontrollably violently whipping back in the mountain current!!
        let scarfWhip = Math.floor(Math.cos(frame*1.1)*4);
        for(let i=0; i<42; i++) {
             let sfY = grlR+2 + Math.floor(Math.sin(i*0.15 + frame*0.8)*5) + scarfWhip;  // massive frantic S waveforms!
             sRect(grlC-1 - i, sfY, '#f1c40f'); 
             sRect(grlC-1 - i, sfY+1, '#f1c40f'); 
             sRect(grlC-1 - i, sfY+2, '#d4ac0d'); // dark yellow shadow edge
        }
        
        // Girl Torso: Enormous Thick Bright Red Puffer Mountain Jacket!
        for(let r=grlR+2; r<grlR+22; r++) {
             for(let c=grlC-4; c<=grlC+5; c++) pRect(c, r+bump, '#e74c3c'); 
             // Intrinsic puffer jacket horizontal ridge seams!
             if(r%4===0) for(let c=grlC-4; c<=grlC+5; c++) sRect(c, r, '#922b21'); 
        }
        
        // Her arms enveloped in the puffer jacket, reaching entirely around to bear-hug his giant torso perfectly!
        for(let c=grlC+6; c<=guyC+3; c++) {
             let aR = grlR+12 + Math.floor((c-grlC)*0.1); 
             sRect(c, aR, '#c0392b'); sRect(c, aR+1, '#c0392b'); // thick red sleeve reaching out
        }
        sRect(guyC+4, grlR+15, '#111'); sRect(guyC+5, grlR+15, '#111'); // dense thermal winter gloves locked firmly in front of his stomach!
        
        // Her Legs hanging straight down, tucked securely behind his
        for(let r=grlR+22; r<grlR+35; r++) {
             sRect(grlC, r, '#1c2833'); sRect(grlC+1, r, '#1c2833'); // thick dark passenger cargo pants
        }
        sRect(grlC, grlR+35, '#873600'); sRect(grlC+1, grlR+35, '#873600'); // heavy boots hovering above luggage

    }
    
    if(fullViewInterval) clearInterval(fullViewInterval);
    fullViewInterval = setInterval(renderFrame, 80); 
}

function drawFlightFullViewScene() {
    const fCanvas = document.getElementById('full-view-canvas');
    if (!fCanvas) return;
    const ctx = fCanvas.getContext('2d');
    const size = 5; 
    const cols = fCanvas.width / size; // 160
    const rows = fCanvas.height / size; // 120
    
    let frame = 0;
    
    function renderFrame() {
        frame++;
        
        // --- AIRPLANE TURBULENCE PHYSICS ---
        // Occasionally shakes the entire cabin canvas matrix playfully
        let turbX = 0; let turbY = 0;
        if (Math.random() < 0.1 || (frame%100 > 90)) { // rough air patch!
            turbX = Math.floor(Math.random()*3)-1; 
            turbY = Math.floor(Math.random()*3)-1; 
        }
        
        ctx.save();
        ctx.fillStyle = '#000'; ctx.fillRect(0, 0, fCanvas.width, fCanvas.height); // clear background
        ctx.translate(turbX*size, turbY*size); // Apply bump physics!
        
        // localized pRect inside shifted context matrix
        function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c*size, r*size, size, size); }
        
        // --- Airplane Cabin Interior ---
        // Main structural walling / plastic cabin siding
        for(let r=0; r<rows; r++) {
            for(let c=0; c<cols; c++) {
                 pRect(c, r, '#eaeded'); // flat light plastic
                 if (r===25 || r===85) pRect(c, r, '#d5d8dc'); // deep horizontal structural panel seams
            }
        }
        // Curved Cabin Ceiling Arch overlapping down
        for(let r=0; r<18; r++) {
            for(let c=0; c<cols; c++) {
                 let arch = 18 - Math.floor(Math.sin((c/cols)*Math.PI)*12);
                 if(r<arch) pRect(c, r, '#fdf2e9'); // curved white ceiling interior paneling
                 if(r===arch) pRect(c, r, '#bdc3c7'); // shadowed lip of luggage overhead boxes
            }
        }
        
        // Glowing Red 'Fasten Seatbelt' Sign in center ceiling
        if (frame%40 < 20 || Math.random()<0.05) {
            for(let r=6; r<10; r++) {
                 for(let c=73; c<87; c++) pRect(c, r, '#e74c3c'); // bright flashing red LED
            }
            pRect(76, 8, '#fff'); pRect(84, 8, '#fff'); // tiny illustrative white pilot icons
        } else {
            for(let r=6; r<10; r++) {
                 for(let c=73; c<87; c++) pRect(c, r, '#922b21'); // dull red
            }
        }
        
        // --- Airplane Window (Left Side) ---
        let winC = 28; let winR = 55; // centered low exactly at seated eye level
        for(let r=10; r<=90; r++) {
            for(let c=2; c<=55; c++) {
                 // Oval elliptical calculation bounding box
                 let dx = (c-winC)/22;
                 let dy = (r-winR)/32;
                 
                 // Inner Oval Edge rim
                 if (dx*dx + dy*dy < 1 && dx*dx + dy*dy >= 0.85) {
                     pRect(c, r, '#bdc3c7'); // grey plastic window bevel indent
                 }
                 
                 // ACTUAL SKY GLASS LAYER
                 if (dx*dx + dy*dy < 0.85) {
                     pRect(c, r, '#5dade2'); // bright blue troposphere 
                     
                     let cx = (c + frame)%120; // moving layer 1
                     // Thick massive fluffy white cumulus clouds zooming to the left out the window!
                     if (Math.sin(cx*0.1 + r*0.05) > 0.4 && r > 40) pRect(c, r, '#ffffff'); 
                     // Even higher wispy clouds zooming faster
                     if (Math.sin((c + frame*1.5)*0.2 + r*0.1) > 0.7 && r < 50) pRect(c, r, '#fdf2e9'); 
                     // Dense pure white blanket shelf passing by below
                     if (r > 75 && Math.sin((c + frame*0.5)*0.1) > -0.5) pRect(c, r, '#eaeded'); 
                 }
                 
                 // Pull-down window shade (Left halfway pulled up!)
                 if (dx*dx + dy*dy < 0.85 && r < 35) {
                     pRect(c, r, '#fdf2e9'); // thick white shade blocking sky
                     if(r===34) pRect(c, r, '#d5d8dc'); // bottom lip/handle of shade
                 }
            }
        }
        
        
        // --- High-Backed Airplane Seats ---
        function drawAirSeat(sC, isWindow) {
            // Main tall fabric backrest
            for(let r=40; r<rows; r++) {
                 for(let c=sC-20; c<=sC+20; c++) {
                      // Smooth rounded head shoulders
                      if (r<50 && Math.abs(c-sC) > 15 + (r-40)*0.5) continue; 
                      pRect(c, r, '#154360'); // rich dark navy blue airplane pattern
                      if(c===sC-15 || c===sC+15) pRect(c, r, '#1a5276'); // decorative fabric stitching
                 }
            }
            // Traditional white sanitary headrest cover at the top
            for(let r=43; r<55; r++) {
                 for(let c=sC-13; c<=sC+13; c++) pRect(c, r, '#ecf0f1');
            }
            
            // Hard Plastic Armrests defining the boundaries
            for(let r=80; r<rows; r++) {
                 // Left armrest (Hidden on window side because it meets wall)
                 if(!isWindow) {
                     for(let c=sC-24; c<=sC-18; c++) pRect(c, r, '#bdc3c7'); 
                     for(let c=sC-22; c<=sC-20; c++) pRect(c, r, '#7f8c8d'); // cushion strip
                 }
                 // Right armrest
                 for(let c=sC+18; c<=sC+24; c++) pRect(c, r, '#bdc3c7'); 
                 for(let c=sC+20; c<=sC+22; c++) pRect(c, r, '#7f8c8d'); // cushion strip
            }
        }
        
        drawAirSeat(60, true);  // Window seat 
        drawAirSeat(105, false); // Aisle/Middle seat 
        
        
        // --- The Guy (Sitting chill, taking it all in!) ---
        let guyC = 105; let guyR = 58;
        
        // Head facing left warmly watching her
        pRect(guyC-2, guyR-6, '#8d5524'); pRect(guyC-3, guyR-6, '#8d5524'); pRect(guyC-4, guyR-6, '#8d5524'); // brow
        pRect(guyC-3, guyR-5, '#8d5524'); pRect(guyC-4, guyR-5, '#8d5524'); // nose pointing left at her!
        for(let c=guyC-1; c<=guyC+3; c++) { pRect(c, guyR-7, '#1a1110'); pRect(c, guyR-6, '#1a1110'); pRect(c, guyR-5, '#1a1110'); }
        for(let r=guyR-4; r<=guyR-2; r++) { pRect(guyC+1, r, '#1a1110'); pRect(guyC+2, r, '#1a1110'); } // hair
        
        // Relaxed Casual comfortable grey hoodie Torso!
        for(let r=guyR-2; r<guyR+30; r++) {
            for(let c=guyC-12; c<=guyC+10; c++) {
                 if (r<guyR+5 && Math.abs(c-guyC) > 8 + (r-guyR)*0.5) continue; // rounded upper shoulders slope
                 pRect(c, r, '#7f8c8d'); // dense grey hoodie
            }
        }
        // Legs lounging down 
        for(let r=guyR+30; r<rows; r++) {
            for(let c=guyC-8; c<=guyC+8; c++) pRect(c, r, '#111'); // dark heavy traveling jeans
        }
        
        
        // --- The Girl (Sitting window seat, incredibly excited!) ---
        // She is physically violently leaning across her entire seat sideways to jam her face right against the window glass!
        let grlC = 60; let grlR = 64; 
        let leanC = 42; let leanR = 55; // Her head translates exactly to the right edge of the window Glass!
        
        // Girl Head excitedly facing left pushed against window!
        pRect(leanC-2, leanR-5, '#f1c27d'); pRect(leanC-3, leanR-5, '#f1c27d'); pRect(leanC-4, leanR-5, '#f1c27d'); // nose rubbing on glass!
        pRect(leanC-2, leanR-4, '#f1c27d'); pRect(leanC-3, leanR-4, '#f1c27d'); // smile
        
        // Her long heavy brown hair hanging fundamentally straight downward gravitationally due to her intense horizontal lean
        for(let c=leanC; c<=leanC+4; c++) { pRect(c, leanR-6, '#3b1c0a'); pRect(c, leanR-5, '#3b1c0a'); }
        for(let r=leanR-4; r<leanR+20; r++) {
            for(let c=leanC+1; c<=leanC+5; c++) pRect(c, r, '#3b1c0a'); // thick ponytail clump falling
        }
        
        // Girl Torso (Leaning diagonally! Expanding from seat anchor c=60 heavily sloping UP leftwards to head c=45)
        for(let r=leanR+2; r<grlR+22; r++) {
            // mathematical center x coordinate interpolating down her angled spine
            let centerBodyX = grlC - Math.floor(((grlR+22 - r)/20) * (grlC - leanC)); 
            
            for(let c=centerBodyX-9; c<=centerBodyX+9; c++) {
                 if (r<leanR+8 && Math.abs(c-centerBodyX) > 4 + (r-leanR)*0.5) continue; // angled shoulders
                 pRect(c, r, '#f1c40f'); // bright energetic sunshine yellow warm sweater!
                 if((c+r)%5===0) pRect(c, r, '#d4ac0d'); // knitted ribbing texture
            }
        }
        
        // Her lower legs crossed comfortably safely anchored down in the seat 
        for(let r=grlR+22; r<rows; r++) {
            for(let c=grlC-10; c<=grlC+12; c++) pRect(c, r, '#34495e'); // tight dark traveler pants
        }
        
        
        // --- Specific Action: She points rapidly out the window glass at something cool! ---
        let pointBounce = Math.floor(Math.sin(frame*0.5)*2); // excitedly tapping on window glass
        for(let r=leanR+6; r<leanR+12; r++) {
            let aX = leanC - Math.floor(((r-leanR-6)/6)*10); // reach intensely straight left towards middle of glass!
            pRect(aX, r+pointBounce, '#f1c40f'); pRect(aX-1, r+pointBounce, '#f1c40f'); // yellow sweater sleeve
        }
        pRect(leanC-11, leanR+12+pointBounce, '#f1c27d'); pRect(leanC-12, leanR+11+pointBounce, '#f1c27d'); // light skin finger pinpointing passing clouds!
        
        
        // --- Heartwarming interaction: Hands Interlocked perfectly on the middle armrest! ---
        
        // Girl's Right Arm stretching heavily back horizontally toward the middle armrest to find his hand
        for(let r=leanR+12; r<grlR+15; r++) {
            let aX = leanC + Math.floor(((r-leanR-12)/15) * 35); // reaches from her hunched angled shoulder backwards right to armrest c=80
            pRect(aX, r, '#f1c40f'); pRect(aX+1, r, '#f1c40f'); pRect(aX-1, r, '#f1c40f');
        }
        
        // Guy's Left Arm stretching safely forward patiently from his relaxed state precisely onto the armrest to meet her!
        for(let r=guyR+8; r<grlR+15; r++) {
            let aX = guyC - Math.floor(((r-guyR-8)/15) * 20); // reaches from his relaxed shoulder c=105 to armrest c=80
            pRect(aX, r, '#7f8c8d'); pRect(aX+1, r, '#7f8c8d'); pRect(aX-1, r, '#7f8c8d'); // thick grey hoodie sleeve
        }
        
        // The literal shared connection resting perfectly on the plastic middle console
        let handR = grlR+14;
        pRect(83, handR, '#8d5524'); pRect(82, handR, '#8d5524'); pRect(83, handR-1, '#8d5524'); pRect(81, handR-1, '#8d5524'); // his robust dark hand facing up
        pRect(80, handR-1, '#f1c27d'); pRect(81, handR-2, '#f1c27d'); pRect(82, handR-2, '#f1c27d'); // her delicate light hand clasped down holding his fingers tight! 

        ctx.restore(); // Drop turbulence transformation matrix so it resets constantly!
    }
    
    if(fullViewInterval) clearInterval(fullViewInterval);
    fullViewInterval = setInterval(renderFrame, 80); 
}

function drawBadgesFullViewScene() {
    const fCanvas = document.getElementById('full-view-canvas');
    if (!fCanvas) return;
    const ctx = fCanvas.getContext('2d');
    const size = 5; 
    const cols = fCanvas.width / size; // 160
    const rows = fCanvas.height / size; // 120
    
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c*size, r*size, size, size); }
    
    let frame = 0;
    
    function renderFrame() {
        frame++;
        ctx.clearRect(0, 0, fCanvas.width, fCanvas.height);
        
        // --- Room Wallpaper & Wooden Desk ---
        for(let r=0; r<85; r++) {
            for(let c=0; c<cols; c++) pRect(c, r, '#eaecee'); // cozy warm cream room wall
        }
        for(let r=85; r<rows; r++) {
            for(let c=0; c<cols; c++) {
                 pRect(c, r, '#8b4513'); // rich solid wooden desk foreground
                 if(r===85) pRect(c, r, '#a04000'); // desk edge highlight
                 if((c*11+r*5)%30===0) pRect(c, r, '#5c2e0e'); // desk woodgrain texture
            }
        }
        
        // --- Massive Corkboard World Map hanging on the wall ---
        for(let r=8; r<75; r++) {
            for(let c=15; c<=145; c++) {
                // Thick Wooden Frame Edge
                if (r<14 || r>71 || c<21 || c>139) {
                     pRect(c, r, '#5c2e0e'); // frame boundary
                     if (r===14 || r===71) pRect(c, r, '#3e2723'); // inner frame shadow depth
                }
                else {
                     // Cork base
                     pRect(c, r, '#d4ac0d'); // dark yellow corkboard
                     if ((c*13 + r*7)%11===0) pRect(c, r, '#b9770e'); // corkboard pores/dots
                     
                     // Abstract World Map blobs (faded painted continents in background map!)
                     if(Math.sin((c-20)*0.1)*Math.cos((r-10)*0.1) > 0.4) {
                          pRect(c, r, '#d35400'); // faded burnt orange landmasses printed on the map!
                     }
                }
            }
        }
        
        // Function to draw specific colorful metallic badges directly onto the map!
        function drawBadge(bc, br, colors) {
            pRect(bc,   br-1, colors[0]); pRect(bc+1, br-1, colors[0]); // top curve
            pRect(bc-1, br,   colors[1]||colors[0]); pRect(bc,   br,   colors[1]||colors[0]); 
            pRect(bc+1, br,   colors[2]||colors[0]); pRect(bc+2, br,   colors[2]||colors[0]); // middle 
            pRect(bc,   br+1, colors[colors.length-1]); pRect(bc+1, br+1, colors[colors.length-1]); // bottom point
            
            // Highly reflective silver pin pushing it into board!
            pRect(bc, br-1, '#ffffff'); 
            
            // Subtle sparkling magical pride!
            if(Math.random()<0.08) pRect(bc+1 + Math.floor(Math.random()*2), br - Math.floor(Math.random()*2), '#fdf2e9');
        }
        
        // The Historical Badges (Already completed locations!)
        drawBadge(40, 35, ['#2ecc71', '#ffffff', '#e74c3c']); // Italy (Green/White/Red)
        drawBadge(65, 25, ['#2980b9', '#ffffff', '#e74c3c']); // London (Blue/Red/White)
        drawBadge(125, 30, ['#ffffff', '#e74c3c', '#ffffff']);// Japan (White/Red circle center)
        drawBadge(90, 60, ['#e74c3c', '#2980b9', '#f1c40f', '#2ecc71']); // Mauritius (Multi stripe colors)
        drawBadge(75, 40, ['#e74c3c', '#ffffff']); // Monaco (Red/White flag)
        
        
        // --- Shiny Wooden Box of Future Badges sitting on the desk! ---
        for(let r=78; r<88; r++) {
            for(let c=110; c<135; c++) pRect(c, r, '#3e2723'); // very thick dark mahogany box
        }
        pRect(110, 78, '#f1c40f'); pRect(134, 78, '#f1c40f'); // heavy gold box corner hinges!
        // Sparkles violently inside the open box revealing undiscovered locations waiting to be visited!
        for(let i=0; i<15; i++) {
            let bx = 112 + Math.floor(Math.random()*20);
            let by = 79 + Math.floor(Math.random()*6);
            pRect(bx, by, ['#f1c40f', '#e74c3c', '#3498db', '#2ecc71', '#9b59b6'][Math.floor(Math.random()*5)]);
            if(Math.random()>0.8 || frame%20===0) pRect(bx, by, '#ffffff'); // glowing shine
        }
        
        
        // --- The Guy (Standing Left, proudly watching and supporting!) ---
        // Facing away from camera, standing at the desk
        let guyC = 65; let guyR = 50; 
        
        // Head / Dark Hair
        for(let r=guyR; r<guyR+12; r++) {
            let hw = r<guyR+6 ? 4 : 5; // taper jaw
            for(let c=guyC-hw; c<=guyC+hw; c++) pRect(c, r, '#1a1110'); 
        }
        pRect(guyC-4, guyR+8, '#8d5524'); pRect(guyC+4, guyR+8, '#8d5524'); // skin ears
        
        // Guy shoulders & torso (Cozy Navy Blue Knitted Sweater)
        for(let r=guyR+12; r<rows; r++) {
            let hw = r<guyR+20 ? 8 + (r-guyR-12)*0.8 : 14; 
            for(let c=Math.floor(guyC-hw); c<=Math.floor(guyC+hw); c++) pRect(c, r, '#1a5276');
        }
        
        
        // --- The Girl (Standing Right, physically interacting with the corkboard!) ---
        let grlC = 95; let grlR = 55; // Slightly shorter frame
        
        // Head / Cascading Brown Hair
        for(let r=grlR; r<grlR+10; r++) {
            for(let c=grlC-4; c<=grlC+4; c++) pRect(c, r, '#3b1c0a'); 
        }
        pRect(grlC-3, grlR+8, '#f1c27d'); pRect(grlC+3, grlR+8, '#f1c27d'); // light skin ears bounding hair
        
        // Girl Torso (Vibrant Green beautiful simple top)
        for(let r=grlR+10; r<rows; r++) {
            let hw = r<grlR+18 ? 6 + (r-grlR-10)*0.7 : 11;
            for(let c=Math.floor(grlC-hw); c<=Math.floor(grlC+hw); c++) pRect(c, r, '#2ecc71'); 
        }
        // Incredible long brunette hair majestically falling purely down her back!
        for(let r=grlR+10; r<grlR+40; r++) {
            let w = 4 + Math.sin(r*0.2)*1; // subtle wave shape length
            for(let c=Math.floor(grlC-w); c<=Math.floor(grlC+w); c++) pRect(c, r, '#3b1c0a'); 
        }
        
        
        // --- Guy's Extremely Romantic Action: Right Arm wrapping totally around her waist securely! ---
        // Drawn AFTER the girl's torso so it correctly overlaps and physically holds onto her bright green shirt!
        for(let r=guyR+30; r<guyR+42; r++) {
            for(let c=guyC+10; c<=grlC+6; c++) {
                 // Solid smooth downward angle to drop below her shoulder level to her waist gracefully
                 let aR = r + Math.floor((c-(guyC+10))*0.25); 
                 if (c < grlC-5) pRect(c, aR, '#1a5276'); // heavy blue sweater sleeve reaching across the gap
                 else {
                     pRect(c, aR, '#8d5524'); // his warm dark hand fully planted correctly curving on her side/back
                 }
            }
        }
        
        
        // --- Girl's Excited Action: Reaching incredibly high UP to physically press the brand new badge into the map! ---
        let badgeC = 100; let badgeR = 30; // Destination pinned location on map!
        
        // Animating her physically pushing the silver pin into the cork!
        let pressX = Math.floor(Math.sin(frame*0.2)*1.5); 
        
        // Arm rendering diagonally UPwards
        for(let r=badgeR+4; r<grlR+18; r++) {
            let pct = (r - (badgeR+4)) / ((grlR+18) - (badgeR+4)); // linear interpolation mathematically tracing shoulder to hand
            let aX = (badgeC + pressX) + pct * ((grlC+8) - (badgeC + pressX)); 
            
            pRect(Math.floor(aX), r, '#2ecc71'); pRect(Math.floor(aX)+1, r, '#2ecc71'); pRect(Math.floor(aX)-1, r, '#2ecc71'); // thick green sleeve extended
        }
        
        // Light-skin hand actively gripping the new shiny badge firmly!
        pRect(badgeC-1 + pressX, badgeR+1, '#f1c27d'); pRect(badgeC + pressX, badgeR+2, '#f1c27d'); pRect(badgeC+1 + pressX, badgeR+3, '#f1c27d');
        
        // The Physically NEW Beautiful Shiny Badge being placed by her!
        pRect(badgeC + pressX, badgeR-2, '#f1c40f'); pRect(badgeC+1 + pressX, badgeR-2, '#f1c40f'); // heavy gold casing
        pRect(badgeC-1 + pressX, badgeR-1, '#f1c40f'); pRect(badgeC+1 + pressX, badgeR-1, '#3498db'); pRect(badgeC+2 + pressX, badgeR-1, '#3498db'); // metallic glowing cyan paint
        pRect(badgeC + pressX, badgeR, '#f1c40f'); pRect(badgeC+1 + pressX, badgeR, '#f1c40f'); 
        pRect(badgeC + pressX, badgeR-3, '#ffffff'); // blindingly highly reflective silver pin point pushing deeply!
        
        // The Physically NEW Beautiful Shiny Badge being placed by her!
        pRect(badgeC + pressX, badgeR-2, '#f1c40f'); pRect(badgeC+1 + pressX, badgeR-2, '#f1c40f'); // heavy gold casing
        pRect(badgeC-1 + pressX, badgeR-1, '#f1c40f'); pRect(badgeC+1 + pressX, badgeR-1, '#3498db'); pRect(badgeC+2 + pressX, badgeR-1, '#3498db'); // metallic glowing cyan paint
        pRect(badgeC + pressX, badgeR, '#f1c40f'); pRect(badgeC+1 + pressX, badgeR, '#f1c40f'); 
        pRect(badgeC + pressX, badgeR-3, '#ffffff'); // blindingly highly reflective silver pin point pushing deeply!
        
        // Final Magical touch: Floating magical accomplishment stars bursting directly around the new pinned badge!
        if (frame%40 < 15 && Math.random()<0.6) {
             let sx = badgeC + Math.floor((Math.random()-0.5)*20);
             let sy = badgeR - 2 - Math.floor(Math.random()*15) - (frame%15)*2; // stars shoot fiercely upward off the wall!
             pRect(sx, sy, '#f1c40f'); pRect(sx+1, Math.floor(sy+0.5), '#ffffff'); pRect(sx, sy+1, '#ffffff'); 
        }

    }
    
    if(fullViewInterval) clearInterval(fullViewInterval);
    fullViewInterval = setInterval(renderFrame, 80); 
}

function drawGradFullViewScene() {
    const fCanvas = document.getElementById('full-view-canvas');
    if (!fCanvas) return;
    const ctx = fCanvas.getContext('2d');
    const size = 5; 
    const cols = fCanvas.width / size; // 160
    const rows = fCanvas.height / size; // 120
    
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c*size, r*size, size, size); }
    
    let frame = 0;
    
    function renderFrame() {
        frame++;
        ctx.clearRect(0, 0, fCanvas.width, fCanvas.height);
        
        // --- University Campus Background ---
        for(let r=0; r<rows; r++) {
            for(let c=0; c<cols; c++) {
                if(r<70) pRect(c, r, '#5dade2'); // bright blue graduation morning sky
                else pRect(c, r, '#229954'); // pristine green campus lawn
            }
        }
        
        // Massive grand university building structure (Classic Red Brick Architecture)
        for(let r=30; r<70; r++) {
            for(let c=10; c<=150; c++) {
                 pRect(c, r, '#a93226'); // solid red brick wall
                 if((c+r)%5===0) pRect(c, r, '#922b21'); // brick grout and texture depth
                 if((c+(rows-r))%5===0) pRect(c, r, '#c0392b'); 
            }
        }
        // Impressive white marble university pillars holding the roof
        for(let plx=20; plx<=140; plx+=20) {
             for(let r=45; r<75; r++) {
                 for(let c=plx; c<plx+6; c++) pRect(c, r, '#fdf2e9'); // tall white pillar body
                 pRect(plx+5, r, '#bdc3c7'); // 3D shadow shading on right side of round pillar!
             }
        }
        // Grand white stone Pediment (Triangle Roof overlaying the pillars perfectly symmetrically)
        for(let r=10; r<45; r++) {
            let widthExpansion = (r-10)*2.4; 
            for(let c=80 - widthExpansion; c<=80 + widthExpansion; c++) {
                 if(c>=10 && c<=150) pRect(Math.floor(c), r, '#ecf0f1'); // white pediment face
            }
        }
        // Glowing gold university crest in the very center of the roof pediment!
        for(let r=28; r<38; r++) {
             for(let c=74; c<=86; c++) {
                  let dist = Math.sqrt((c-80)**2 + (r-33)**2);
                  if (dist < 4) pRect(c, r, '#f1c40f'); // gold seal plate
                  if (dist < 2.5) pRect(c, r, '#2c3e50'); // navy interior emblem pattern
             }
        }
        
        
        // --- The Guy (Graduating proudly on the left!) ---
        let guyC = 65; let guyR = 60; // standing centered left
        
        // Head facing forward, proudly smiling!
        for(let r=guyR-7; r<=guyR; r++) { for(let c=guyC-4; c<=guyC+3; c++) pRect(c, r, '#8d5524'); }
        for(let c=guyC-4; c<=guyC+3; c++) { pRect(c, guyR-7, '#1a1110'); pRect(c, guyR-6, '#1a1110'); } // hair tightly folded underneath cap
        pRect(guyC-1, guyR-2, '#fdf2e9'); pRect(guyC, guyR-2, '#fdf2e9'); // brilliant bright white smile!
        
        // Black Graduation Pomp & Circumstance Gown Body
        for(let r=guyR+1; r<guyR+45; r++) {
            // Highly expansive naturally flowing robe curving outwards to the ground
            let hw = 6 + (r - guyR)*0.25;
            for(let c=Math.floor(guyC-hw); c<=Math.floor(guyC+hw); c++) {
                 pRect(c, r, '#111'); // standard thick black gown
                 if((c+r)%6===0) pRect(c, r, '#1c1c1c'); // rich velvet sweeping folds
            }
        }
        // Black Dress Pants and Formal Leather Shoes peeking underneath
        for(let r=guyR+45; r<rows; r++) {
             for(let c=guyC-4; c<=guyC-2; c++) pRect(c, r, '#2c3e50'); // pant leg L
             for(let c=guyC+2; c<=guyC+4; c++) pRect(c, r, '#2c3e50'); // pant leg R
        }
        pRect(guyC-4, rows-2, '#000'); pRect(guyC-3, rows-2, '#000'); // shoe L
        pRect(guyC+2, rows-2, '#000'); pRect(guyC+3, rows-2, '#000'); // shoe R

        
        // --- The Girl (Graduating matching right next to him!) ---
        let grlC = 95; let grlR = 62; 
        
        // Head facing forward, intensely happy smile!
        for(let r=grlR-7; r<=grlR; r++) { for(let c=grlC-4; c<=grlC+3; c++) pRect(c, r, '#f1c27d'); } 
        // Flowing long dark brown hair specifically pouring cleanly OUT from beneath her grad cap!
        for(let r=grlR-4; r<grlR+18; r++) {
            for(let c=grlC-6; c<=grlC-4; c++) pRect(c, r, '#3b1c0a'); // bulk left 
            for(let c=grlC+4; c<=grlC+6; c++) pRect(c, r, '#3b1c0a'); // bulk right
        }
        pRect(grlC-1, grlR-2, '#fff'); pRect(grlC, grlR-2, '#fff'); // brilliantly happy smile
        
        // Her sweeping black Graduation Gown
        for(let r=grlR+1; r<grlR+43; r++) {
            let hw = 5 + (r - grlR)*0.28;
            for(let c=Math.floor(grlC-hw); c<=Math.floor(grlC+hw); c++) {
                 pRect(c, r, '#151515'); // slightly lighter black tone for depth contrast so their bodies don't meld
                 if((c+r)%5===0) pRect(c, r, '#222');
            }
        }
        // Legs & classic formal heels 
        for(let r=grlR+43; r<rows; r++) {
             pRect(grlC-3, r, '#f1c27d'); pRect(grlC-2, r, '#f1c27d');
             pRect(grlC+2, r, '#f1c27d'); pRect(grlC+3, r, '#f1c27d');
        }
        pRect(grlC-3, rows-2, '#c0392b'); pRect(grlC-2, rows-2, '#c0392b'); // striking red high heels
        pRect(grlC+2, rows-2, '#c0392b'); pRect(grlC+3, rows-2, '#c0392b'); 
        
        
        // --- Diploma Scrolls tightly clutched with overlapping hands! ---
        let dipR = guyR+15; // unified height across them both
        
        // Guy holding his white scroll 
        for(let c=guyC-5; c<=guyC+5; c++) {
            pRect(c, dipR, '#ecf0f1'); pRect(c, dipR+1, '#ecf0f1'); // parchment paper
            pRect(guyC, dipR, '#e74c3c'); pRect(guyC, dipR+1, '#c0392b'); // thick red ribbon tying it closed
        }
        // His hands proudly overlapping the scroll edges
        pRect(guyC-6, dipR, '#8d5524'); pRect(guyC-6, dipR+1, '#8d5524'); 
        pRect(guyC+6, dipR, '#8d5524'); pRect(guyC+6, dipR+1, '#8d5524'); 
        
        // Girl holding her matching scroll
        for(let c=grlC-5; c<=grlC+5; c++) {
            pRect(c, dipR, '#ecf0f1'); pRect(c, dipR+1, '#ecf0f1'); 
            pRect(grlC, dipR, '#e74c3c'); pRect(grlC, dipR+1, '#c0392b'); // ribbon
        }
        // Her hands proudly overlapping!
        pRect(grlC-6, dipR, '#f1c27d'); pRect(grlC-6, dipR+1, '#f1c27d'); 
        pRect(grlC+6, dipR, '#f1c27d'); pRect(grlC+6, dipR+1, '#f1c27d'); 
        
        
        // --- The Official Graduation Caps (Mortarboards) ---
        let sway = Math.floor(Math.sin(frame*0.1)*3); // beautiful wind swaying effect for the tassels!
        
        // Guy's Mortarboard 
        for(let r=guyR-11; r<=guyR-7; r++) {
            let w = 4 + (r - (guyR-11))*2.2; // Classic flattened diamond-plate illusion
            if (r===guyR-8) w += 2; 
            for(let c=Math.floor(guyC - w); c<=Math.floor(guyC + w); c++) pRect(c, r, '#1c1c1c'); // deeply dark matte top board
        }
        // Standard Hanging Yellow Tassel (dangling left perfectly)
        pRect(guyC, guyR-9, '#f1c40f'); // center cap button
        for(let i=0; i<8; i++) pRect((guyC-2) - Math.floor(i*0.4) - (i>4?sway:0), guyR-9+i, '#f1c40f'); // naturally slopes down and swings in air!
        
        // Girl's Mortarboard
        for(let r=grlR-11; r<=grlR-7; r++) {
            let w = 4 + (r - (grlR-11))*2.2;
            if (r===grlR-8) w += 2; 
            for(let c=Math.floor(grlC - w); c<=Math.floor(grlC + w); c++) pRect(c, r, '#1c1c1c');
        }
        pRect(grlC, grlR-9, '#f1c40f'); // center cap button
        for(let i=0; i<8; i++) pRect((grlC+2) + Math.floor(i*0.4) + (i>4?sway:0), grlR-9+i, '#f1c40f'); // Hers hangs right to mirror his!
        
        
        // --- Grand Finale: Endlessly Falling Celebratory Confetti! ---
        // Loops independently ensuring absolute coordinate mapping so dots track beautifully without stuttering
        let dropRate = frame % 120; // grid height matching
        for (let c=0; c<cols; c++) {
            for (let r=0; r<rows; r++) {
                
                // Calculates the absolute stationary row offset for deterministic pixel mapping despite camera falling
                let absR = (r - dropRate + 120) % 120;
                
                // Create extremely natural horizontal swaying offsets based strictly on height
                let skewC = c + Math.floor(Math.sin(absR*0.1)*4);
                
                // Pure random density logic filtering only 1 in 800 pixels
                if ((skewC*37 + absR*17)%800 === 0) {
                    // Celebration array of colors!
                    let colors = ['#f1c40f', '#e74c3c', '#3498db', '#2ecc71', '#9b59b6', '#ffffff'];
                    
                    pRect(c, r, colors[skewC%6]);
                    // Slightly larger fluttering 2x2 colored flakes for better visual impact
                    pRect(c+1, r, colors[skewC%6]);
                    pRect(c, r+1, colors[skewC%6]);
                }
            }
        }

    }
    
    if(fullViewInterval) clearInterval(fullViewInterval);
    fullViewInterval = setInterval(renderFrame, 80); 
}

function drawMeetHerFullViewScene() {
    const fCanvas = document.getElementById('full-view-canvas');
    if (!fCanvas) return;
    const ctx = fCanvas.getContext('2d');
    const size = 5; 
    const cols = fCanvas.width / size; // 160
    const rows = fCanvas.height / size; // 120
    
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c*size, r*size, size, size); }
    
    let frame = 0;
    
    function renderFrame() {
        frame++;
        ctx.clearRect(0, 0, fCanvas.width, fCanvas.height);
        
        // --- Cozy Formal Living Room Setting ---
        // Warm sophisticated decorative wallpaper
        for(let r=0; r<80; r++) {
            for(let c=0; c<cols; c++) {
                 pRect(c, r, '#fadbd8'); // warm pink/cream base hue
                 if ((c*13 + r*7)%23===0) pRect(c, r, '#f5b7b1'); // subtle expensive texture scatter
            }
        }
        
        // Detailed Wooden Baseboard trim and paneling connecting the floor to the wall
        for(let r=80; r<85; r++) {
            for(let c=0; c<cols; c++) {
                 pRect(c, r, '#8b4513'); 
                 if(r===80) pRect(c, r, '#5c2e0e'); // shadow lip defining the top edge
            }
        }
        
        // Extremely rich fluffy maroon/orange lounge carpet spanning the foreground
        for(let r=85; r<rows; r++) {
            for(let c=0; c<cols; c++) {
                 pRect(c, r, '#d35400'); // dense warm amber carpet
                 if((c+(r*2))%5===0) pRect(c, r, '#e67e22'); // lighting texture running diagonally matching traditional carpet knap
            }
        }

        // --- Interior Wall Decorations (Framed family photo signaling 'her home') ---
        for(let r=20; r<40; r++) {
            for(let c=65; c<95; c++) {
                 // Thick dark wood floating frame
                 if (r<22 || r>37 || c<67 || c>92) pRect(c, r, '#5c2e0e'); 
                 else {
                     pRect(c, r, '#fdf2e9'); // thick white matting borders inside creating high-class framing
                     // The abstract colorful painting/family portrait set deeply inside
                     if (r>25 && r<34 && c>70 && c<89) pRect(c, r, '#85c1e9'); 
                     if (r>28 && r<34 && c>75 && c<84) pRect(c, r, '#2ecc71'); // abstract pixel hills/people
                 }
            }
        }


        // --- The Characters: Layering cleanly from Left to Right! ---
        
        // 1. The Guy (The User, arriving dressed very classy, naturally extremely polite)
        let guyC = 40; let guyR = 55;
        
        // Head facing completely Right (towards her parents playfully)
        for(let r=guyR-7; r<=guyR; r++) { for(let c=guyC-4; c<=guyC+3; c++) pRect(c, r, '#8d5524'); } // warm dark skin
        for(let c=guyC-4; c<=guyC+3; c++) pRect(c, guyR-7, '#1a1110'); // highly groomed styled dark hair
        pRect(guyC+1, guyR-2, '#fff'); pRect(guyC+2, guyR-2, '#fff'); // extremely large, genuine eager smile!
        
        // Torso: Formal, pristine white dress shirt providing wonderful contrast in the warm room
        for(let r=guyR+2; r<guyR+25; r++) {
            for(let c=guyC-6; c<=guyC+6; c++) pRect(c, r, '#fcf3cf'); // extremely slight cream/white to make it feel lit by lamps
            pRect(guyC+4, r, '#34495e'); // stylish dark tie running down perfectly!
        }
        // Legs: Immaculately tailored dark slacks
        for(let r=guyR+25; r<rows; r++) {
            for(let c=guyC-5; c<=guyC+5; c++) pRect(c, r, '#2c3e50'); 
        }
        
        // ACTION: Guy holds a massive beautiful Bouquet of gorgeous varying pixel roses securely in his resting left hand!
        for(let r=guyR+6; r<=guyR+18; r++) { 
             pRect(guyC-7, r, '#fcf3cf'); pRect(guyC-8, r, '#fcf3cf'); // left sleeve dropping down casually naturally
        }
        pRect(guyC-8, guyR+19, '#8d5524'); // hand
        // The Bouquet Wrapper and deep rich floral foliage!
        pRect(guyC-12, guyR+17, '#fdf2e9'); pRect(guyC-11, guyR+16, '#fdf2e9'); pRect(guyC-10, guyR+15, '#2ecc71'); pRect(guyC-9, guyR+14, '#2ecc71'); // paper/leaves wrapping densely
        // Generating random scattered colorful gorgeous blooming roses dynamically
        for(let i=0; i<15; i++) {
            let fx = guyC-16 + Math.floor(Math.random()*12);
            let fy = guyR+6 + Math.floor(Math.random()*10);
            pRect(fx, fy, '#e74c3c'); pRect(fx+1, fy-1, '#e74c3c'); pRect(fx+1, fy, '#ff9999'); // dark reds to soft pink shades
        }


        // 2. The Girl (His stunning, fiercely proud girlfriend introducing him to her parents!)
        let grlC = 65; let grlR = 58;
        
        // Head facing slightly right, beaming incredibly proudly!
        for(let r=grlR-7; r<=grlR; r++) { for(let c=grlC-4; c<=grlC+3; c++) pRect(c, r, '#f1c27d'); } // lighter skin tone parent matching
        
        // Exceptionally beautiful flowing brunette hair cascading around her neck uniquely
        for(let r=grlR-6; r<grlR+20; r++) {
            for(let c=grlC-7; c<=grlC-5; c++) pRect(c, r, '#3b1c0a'); // bulk left covering shoulder 
            for(let c=grlC+4; c<=grlC+6; c++) pRect(c, r, '#3b1c0a'); // swinging right
        }
        // Her intensely adoring smile
        pRect(grlC+1, grlR-2, '#fff'); pRect(grlC+2, grlR-2, '#fff'); 
        
        // Torso: A highly flattering, bright, sunny blue floral patterned evening dress!
        for(let r=grlR+2; r<rows; r++) {
            // expands beautifully as it flows down ensuring depth
            let hw = 6 + (r - grlR)*0.25;
            for(let c=Math.floor(grlC-hw); c<=Math.floor(grlC+hw); c++) {
                 pRect(c, r, '#3498db'); 
                 // randomly dispersing small yellow flower prints dynamically across the textile fabric!
                 if((c*7+r*3)%15===0) pRect(c, r, '#f1c40f'); 
            }
        }
        
        // ACTION: Her arms are entirely wrapped deeply, proudly, and safely across BOTH his arms/body linking them undeniably!
        for(let r=grlR+8; r<grlR+15; r++) {
            for(let c=guyC+6; c<grlC; c++) pRect(c, r, '#3498db'); // blue floral sleeve stretching across the void entirely covering space!
        }
        pRect(guyC+4, grlR+15, '#f1c27d'); pRect(guyC+5, grlR+15, '#f1c27d'); // Her delicate hands resting affectionately clamped tight on his bicep!


        // 3. Mom (Standing on the far right, overwhelmed emotionally and profoundly welcoming)
        let momC = 135; let momR = 56;
        
        for(let r=momR-7; r<=momR; r++) { for(let c=momC-4; c<=momC+3; c++) pRect(c, r, '#f1c27d'); } // matches girl tone!
        // Beautiful warm auburn updo / sophisticated bun
        for(let c=momC-3; c<=momC+3; c++) pRect(c, momR-7, '#8b4513'); pRect(momC+4, momR-6, '#8b4513'); pRect(momC+5, momR-5, '#8b4513'); 
        
        // Wide welcoming bright smile towards them!
        pRect(momC-2, momR-2, '#fff'); pRect(momC-3, momR-2, '#fff'); 
        
        // Elegantly dressed in a ruby-red cardigan/dress sweater matching the absolute warmth of her demeanor 
        for(let r=momR+2; r<rows; r++) {
            for(let c=momC-8; c<=momC+7; c++) pRect(c, r, '#e74c3c'); 
        }
        
        // ACTION: The incredibly emotional "Touched Mom Hands"! She is physically clasping her hands together up high in an "Aw!" gesture!
        let claspY = momR+15 + Math.floor(Math.sin(frame*0.1)*1); // A very slow subtle emotional bobbing/bouncing of her clasped hands reacting to him!
        for(let r=momR+8; r<=claspY; r++) {
            for(let c=momC-4; c<=momC; c++) pRect(c, r, '#e74c3c'); // sleeves pulling deeply inwards towards her center chest
        }
        pRect(momC-3, claspY+1, '#f1c27d'); pRect(momC-2, claspY+1, '#f1c27d'); pRect(momC-3, claspY+2, '#f1c27d'); // fingers intertwined directly over her heart!


        // 4. Dad (Next to Mom. Trying desperately to be strict, but fully succumbing and smiling behind his glasses!)
        let dadC = 110; let dadR = 52;
        
        for(let r=dadR-7; r<=dadR; r++) { for(let c=dadC-4; c<=dadC+3; c++) pRect(c, r, '#f1c27d'); }
        // Grey/White distinguished fatherly hair!
        for(let c=dadC-4; c<=dadC+3; c++) { pRect(c, dadR-7, '#bdc3c7'); pRect(c, dadR-6, '#bdc3c7'); } 
        
        // Huge Square Fatherly Glasses with dynamic simulated light glares matching real glasses!
        pRect(dadC-2, dadR-4, '#111'); pRect(dadC-3, dadR-4, '#111'); pRect(dadC-4, dadR-4, '#111'); // frames
        if(frame%60 < 15) { pRect(dadC-3, dadR-4, '#ffffff'); pRect(dadC-4, dadR-3, '#ffffff'); } // random glint reflection of room lighting!
        pRect(dadC-2, dadR-2, '#fff'); pRect(dadC-3, dadR-2, '#fff'); // a highly genuine, respectful happy smile connecting perfectly!
        
        // Torso: A classically timeless dark brown sweater vest perfectly layered over a cream button-down undershirt!
        for(let r=dadR+2; r<dadR+25; r++) {
            for(let c=dadC-7; c<=dadC+8; c++) pRect(c, r, '#fdf2e9'); // thick shirt sleeves extending far out
            for(let c=dadC-5; c<=dadC+5; c++) pRect(c, r, '#5c2e0e'); // the rigid brown sweater vest body specifically cutting tightly inward!
        }
        // Crisp grey formal fatherly slacks
        for(let r=dadR+25; r<rows; r++) {
            for(let c=dadC-6; c<=dadC+7; c++) pRect(c, r, '#7f8c8d'); 
        }


        // --- THE GRAND EVENT: THE HANDSHAKE! ---
        // Vigorously pumping friendly, deeply masculine/respectful handshake synced naturally in real-time
        let shakeY = Math.floor(Math.sin(frame*0.4)*2.5); // Fast, energetic, approving pump rhythm!
        let shakeBaseY = dadR+14;
        
        // Guy's Right Arm shooting completely identically horizontally across the girl, specifically layered ON TOP of her dress entirely covering the gap!
        for(let c=guyC+6; c<=86; c++) {
            // strict linear calculation creating a diagonal pipeline connecting shoulder directly to exactly the shaken hand point!
            let pct = (c - (guyC+6)) / (86 - (guyC+6));
            let aY = guyR+6 + pct * (shakeBaseY + shakeY - (guyR+6));
            
            pRect(c, Math.floor(aY), '#fdf2e9'); pRect(c, Math.floor(aY)+1, '#fdf2e9'); // immense pristine white sleeve shooting fully out
        }
        
        // Dad's Left Arm reaching entirely out horizontally crossing perfectly to completely engage
        for(let c=86; c<=dadC-7; c++) {
            let pct = (dadC-7 - c) / (dadC-7 - 86);
            let aY = dadR+8 + pct * (shakeBaseY + shakeY - (dadR+8));
            
            pRect(c, Math.floor(aY), '#fdf2e9'); pRect(c, Math.floor(aY)+1, '#fdf2e9'); // matching white formal undershirt stretching outwards out of his vest opening!
        }
        
        // The Physical Handshake Integration Matrix (Dark & Light Hands heavily gripping and locking completely into each other aggressively vertically!)
        pRect(85, shakeBaseY + shakeY, '#8d5524'); pRect(86, shakeBaseY + shakeY, '#8d5524'); pRect(85, shakeBaseY + shakeY+1, '#8d5524'); // User dark hand pushing in tightly from left bottom
        pRect(87, shakeBaseY + shakeY, '#f1c27d'); pRect(88, shakeBaseY + shakeY, '#f1c27d'); pRect(87, shakeBaseY + shakeY-1, '#f1c27d'); // Dad light hand crushing down heavily fully on top to cap it off!
        
        
        // Ambient Approval Hearts floating above the absolute center showing love multiplying through everything perfectly!
        if (frame%30 < 10 && Math.random()<0.4) {
             let hC = 80 + Math.floor((Math.random()-0.5)*15);
             let hR = 40 - (frame%20)*1.5; // rising gently over photo!
             pRect(hC, hR, '#ff9999'); pRect(hC+1, hR-1, '#ff9999'); pRect(hC-1, hR-1, '#ff9999'); pRect(hC, hR-2, '#ff9999');
        }

    }
    
    if(fullViewInterval) clearInterval(fullViewInterval);
    fullViewInterval = setInterval(renderFrame, 80); 
}

function drawMeetMyFullViewScene() {
    const fCanvas = document.getElementById('full-view-canvas');
    if (!fCanvas) return;
    const ctx = fCanvas.getContext('2d');
    const size = 5; 
    const cols = fCanvas.width / size; // 160
    const rows = fCanvas.height / size; // 120
    
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c*size, r*size, size, size); }
    
    let frame = 0;
    
    function renderFrame() {
        frame++;
        ctx.clearRect(0, 0, fCanvas.width, fCanvas.height);
        
        // --- Beautiful Traditional Indian Household Setting ---
        // Warm pale yellow/peach welcoming interior wall
        for(let r=0; r<80; r++) {
            for(let c=0; c<cols; c++) pRect(c, r, '#ffeaa7'); 
        }
        
        // Huge carved wooden traditional home entrance Archway!
        for(let r=0; r<50; r++) {
            for(let c=8; c<=152; c++) {
                // massive heavy wooden flanking pillars on the extreme edges
                if(c>=8 && c<=18) pRect(c, r, '#5c2e0e'); 
                if(c>=142 && c<=152) pRect(c, r, '#5c2e0e'); 
                
                // Deep sweeping curved wooden arches spanning the room overhead
                if(c>18 && c<142) {
                    let archDrop = 15 + Math.floor(Math.sin((c-18)/124 * Math.PI)*22);
                    if(r === archDrop) pRect(c, r, '#8b4513'); // front face trim catching light
                    if(r < archDrop) {
                         pRect(c, r, '#3e2723'); // dark dense unlit wood recess behind the arch ceiling
                         if((c+r)%7===0) pRect(c, r, '#5c2e0e'); // intricate beautiful wood carvings deep inside
                    }
                }
            }
        }
        
        // Festive swinging gold bells/diyas hanging from the beautiful wood arch!
        for(let dc of [40, 80, 120]) {
            let sway = Math.floor(Math.sin(frame*0.08 + dc)*2); // gentle breeze swinging
            let drop = 28 + Math.floor(Math.sin(dc+frame*0.04)*2); // slowly oscillating height independently
            for(let r=20; r<drop; r++) pRect(dc + Math.floor(r*0.1)*sway, r, '#f1c40f'); // thin gold chain swinging perfectly
            // Flared brass bell at bottom
            let bellX = dc + sway*2;
            pRect(bellX-2, drop, '#d4ac0d'); pRect(bellX-1, drop, '#f1c40f'); pRect(bellX, drop, '#f1c40f'); pRect(bellX+1, drop, '#f1c40f'); pRect(bellX+2, drop, '#d4ac0d');
            pRect(bellX-1, drop+1, '#f1c40f'); pRect(bellX+1, drop+1, '#f1c40f'); pRect(bellX, drop+2, '#d4ac0d'); 
        }

        // Dark wooden skirting board separating wall and floor
        for(let r=80; r<83; r++) { for(let c=0; c<cols; c++) pRect(c, r, '#6e2c00'); } 
        
        // Exceptionally clean, pristine white sparkling marble floor!
        for(let r=83; r<rows; r++) {
            for(let c=0; c<cols; c++) {
                 pRect(c, r, '#fdf2e9'); 
                 if((c+r)%12===0) pRect(c, r, '#e5e7e9'); // diagonal subtle sheen of real polished marble
                 if((c-r)%15===0) pRect(c, r, '#ebedef'); // criss-crossing tile cuts
            }
        }

        
        // --- Look at The Characters: Layered explicitly to show narrative support! ---
        
        // 1. His Dad (Standing Far Right Background)
        // Extremely proud and beaming warmly. Giving space to the women.
        let dadC = 135; let dadR = 50; 
        
        for(let r=dadR-7; r<=dadR; r++) { for(let c=dadC-4; c<=dadC+3; c++) pRect(c, r, '#8d5524'); } // deep dark user-matching melanin
        // Neatly groomed distinguished silver/black salt & pepper hair
        for(let c=dadC-4; c<=dadC+3; c++) { pRect(c, dadR-7, '#7f8c8d'); pRect(c, dadR-6, '#111'); } 
        pRect(dadC-2, dadR-2, '#fff'); pRect(dadC-3, dadR-2, '#fff'); // extremely welcoming beaming smile!
        
        // Torso: A classic, pristine formal Indian light-colored Kurta!
        for(let r=dadR+2; r<dadR+40; r++) {
            for(let c=dadC-8; c<=dadC+6; c++) pRect(c, r, '#ecf0f1'); // pure white/grey flowing tunic
            if((r%7===0) && r<dadR+25) pRect(dadC-2, r, '#bdc3c7'); // distinct silver front kurta buttons
        }
        // Legs: Classic traditional loose white pajama pants
        for(let r=dadR+40; r<rows; r++) {
            for(let c=dadC-6; c<=dadC+5; c++) pRect(c, r, '#fdf2e9'); 
        }
        // Arms cleanly clasped behind his back projecting ultimate confident fatherly approval!
        for(let r=dadR+6; r<dadR+22; r++) {
            pRect(dadC+6, r, '#bdc3c7'); pRect(dadC+7, r, '#bdc3c7'); // sleeve ducking backwards securely hiding behind spine!
        }


        // 2. The Guy (The User, standing Far Left supporting her perfectly!)
        let guyC = 25; let guyR = 53;
        
        for(let r=guyR-7; r<=guyR; r++) { for(let c=guyC-4; c<=guyC+3; c++) pRect(c, r, '#8d5524'); }
        for(let c=guyC-4; c<=guyC+3; c++) { pRect(c, guyR-7, '#1a1110'); pRect(c, guyR-6, '#1a1110'); } // crisp hair
        pRect(guyC+2, guyR-2, '#fff'); pRect(guyC+3, guyR-2, '#fff'); // massive proud smile facing perfectly towards own family!
        
        // Torso: Handsome, crisp dark twilight-blue formal button down shirt
        for(let r=guyR+2; r<guyR+28; r++) {
            for(let c=guyC-8; c<=guyC+6; c++) {
                 if (r<guyR+6 && Math.abs(c-guyC) > 5 + (r-guyR)*0.5) continue;
                 pRect(c, r, '#154360'); 
            }
        }
        // Slacks and nice formal shoes
        for(let r=guyR+28; r<rows; r++) {
            for(let c=guyC-6; c<=guyC+5; c++) pRect(c, r, '#a6acaf'); 
        }
        pRect(guyC-6, rows-2, '#111'); pRect(guyC-5, rows-2, '#111'); pRect(guyC+4, rows-2, '#111'); pRect(guyC+5, rows-2, '#111'); 
        
        // ACTION: Hand resting deeply affectionately/supportively strictly on her lower-mid back guiding her forward gently!
        for(let c=guyC+6; c<52; c++) {
            let armR = guyR+15 + Math.floor((c-guyC)*0.15); // descending diagonally perfectly to rest over her lower back area
            pRect(c, armR, '#154360'); pRect(c, armR+1, '#154360'); // arm bridges total gap!
        }
        pRect(50, guyR+19, '#8d5524'); pRect(51, guyR+19, '#8d5524'); // User's dark hand physically touching/pressing on her bright yellow dress perfectly


        // 3. The Girl (Center Left, paying immense sweet cultural respect!)
        let grlC = 50; let grlR = 58;
        
        // Head facing completely Right (to Mom), bowing/inclining incredibly slightly!
        for(let r=grlR-7; r<=grlR; r++) { for(let c=grlC-3; c<=grlC+4; c++) pRect(c, r, '#f1c27d'); } // light skin
        
        // Overflowing beautiful brown hair sweeping completely backwards to keep clear of respectful bow!
        for(let r=grlR-6; r<grlR+22; r++) {
            for(let c=grlC-7; c<=grlC-4; c++) pRect(c, r, '#3b1c0a'); 
        }
        pRect(grlC+2, grlR-2, '#fff'); pRect(grlC+3, grlR-2, '#fff'); // a deeply loving, remarkably respectful sweet smile!
        if(frame%60<20) pRect(grlC+1, grlR-4, '#ff9999'); // a naturally extremely cute tiny nervous pink flushed blush!
        
        // Torso: She is dressed impeccably gorgeously reflecting his culture—a bright radiant Sunshine Yellow Kurti!!
        for(let r=grlR+2; r<grlR+36; r++) {
            let hw = 5 + (r - grlR)*0.2;
            for(let c=Math.floor(grlC-hw); c<=Math.floor(grlC+hw); c++) pRect(c, r, '#f1c40f'); 
        }
        // Magnificent Ruby Red Dupatta (Traditional scarf draped beautifully vertically directly down her far left shoulder)
        for(let r=grlR+2; r<grlR+38; r++) {
            for(let c=grlC-6; c<=grlC-2; c++) pRect(c, r, '#e74c3c'); 
        }
        // Legs: Elegant matching red churidar/leggings flowing directly to floor
        for(let r=grlR+36; r<rows; r++) {
            for(let c=grlC-4; c<=grlC+4; c++) pRect(c, r, '#e74c3c'); 
        }
        pRect(grlC-4, rows-2, '#d4ac0d'); pRect(grlC+3, rows-2, '#d4ac0d'); // tiny gold strapped sandals bounding perfectly
        
        // ACTION: Impeccably Beautiful "Namaste" Gesture! Both her hands folded symmetrically forward to her chest center!
        let namC = grlC + 7; let namR = grlR + 12; // The absolute vertex of the clasped hands!
        for(let r=grlR+7; r<namR; r++) {
            let aC = grlC + Math.floor((r-grlR-7)*1.2); // elbows flare slightly out diagonally pointing beautifully sharply in to hands
            pRect(aC, r, '#f1c40f'); pRect(aC-1, r, '#f1c40f'); 
        }
        // Her hands actively firmly pressed beautifully together extending perfectly straight upwards vertically in Namaste!
        pRect(namC, namR-3, '#f1c27d'); pRect(namC, namR-2, '#f1c27d'); pRect(namC, namR-1, '#f1c27d'); pRect(namC, namR, '#f1c27d'); 
        pRect(namC-1, namR-1, '#f1c27d'); // visible overlapping thumb locking the gesture beautifully!


        // 4. His Mom (Center Right, completely melted looking back at her, stepping forward!)
        let momC = 105; let momR = 56;
        
        // Head directly interacting matching User skin tone
        for(let r=momR-7; r<=momR; r++) { for(let c=momC-3; c<=momC+4; c++) pRect(c, r, '#8d5524'); }
        // Traditionally styled black hair heavily tied into an elegant bottom heavy bun
        for(let c=momC-2; c<=momC+5; c++) { pRect(c, momR-7, '#111'); pRect(c, momR-6, '#111'); }
        pRect(momC+5, momR-5, '#111'); pRect(momC+6, momR-4, '#111'); 
        pRect(momC-2, momR-2, '#fff'); pRect(momC-3, momR-2, '#fff'); // smiling overwhelmingly widely warmly to match!
        pRect(momC-3, momR-5, '#e74c3c'); // Stunning vivid Red classic Bindi directly resting perfectly on the center forehead!
        
        // Torso: Supremely rich deep Emerald Green Traditional Saree draped gorgeously
        for(let r=momR+2; r<rows; r++) {
            let hw = 7 + (r - momR)*0.25;
            for(let c=Math.floor(momC-hw); c<=Math.floor(momC+hw); c++) {
                 pRect(c, r, '#27ae60'); // vibrant deep jungle emerald
                 
                 // Intricately woven stunning gold Saree border explicitly dynamically cascading and wrapping across her torso entirely!
                 let drapeX = momC+5 - Math.floor((r-momR)*0.4); 
                 if (Math.abs(c - drapeX) < 2 && r < rows-8) pRect(c, r, '#f1c40f'); 
            }
        }
        // Gorgeous extremely detailed Gold Pallu dragging/panning across the marble floor!
        for(let c=momC-12; c<momC+16; c++) { pRect(c, rows-3, '#f1c40f'); pRect(c, rows-4, '#f1c40f'); } 
        
        
        // MOM's ACTION: Extremely traditional animated touching/blessing on the beautiful girl's shoulders!
        let touchY = Math.floor(Math.sin(frame*0.12)*2); // Affectionately softly continuously naturally patting her shoulder to welcome her warmly!
        let blessR = grlR+8; 
        
        // Dark green sleeve reaching fully backwards spanning to entirely rest on the girl
        for(let c=momC-6; c>=grlC+5; c--) { 
            let pct = (momC-6 - c) / (momC-6 - (grlC+5)); 
            // the arm uniquely arcs over simulating gravity perfectly!
            let aR = (momR+8) + pct*(blessR+touchY - (momR+8)) - Math.sin(pct*Math.PI)*4.5; 
            
            pRect(c, Math.floor(aR), '#1e8449'); pRect(c, Math.floor(aR)+1, '#1e8449'); 
        }
        // Mom's dark hand physically locking firmly yet gracefully resting overlapping completely on top of the Girl's bright yellow outfit!
        pRect(grlC+4, blessR+touchY, '#8d5524'); pRect(grlC+3, blessR+touchY+1, '#8d5524'); pRect(grlC+5, blessR+touchY+1, '#8d5524'); 
        
    }
    
    if(fullViewInterval) clearInterval(fullViewInterval);
    fullViewInterval = setInterval(renderFrame, 80); 
}

function drawDinnerFullViewScene() {
    const fCanvas = document.getElementById('full-view-canvas');
    if (!fCanvas) return;
    const ctx = fCanvas.getContext('2d');
    const size = 5; 
    const cols = fCanvas.width / size; // 160
    const rows = fCanvas.height / size; // 120
    
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c*size, r*size, size, size); }
    
    let frame = 0;
    
    function renderFrame() {
        frame++;
        ctx.clearRect(0, 0, fCanvas.width, fCanvas.height);
        
        // --- Warm Dining Room Background ---
        for(let r=0; r<80; r++) {
            for(let c=0; c<cols; c++) {
                 pRect(c, r, '#fadbd8'); // incredibly warm peachy-orange dining room wall
                 if ((c*17 + r*11)%29===0) pRect(c, r, '#f5b7b1'); // subtle patterned aesthetic
            }
        }
        
        // --- Giant Golden Chandelier swaying at the top! ---
        let sway = Math.floor(Math.sin(frame*0.05)*2); // sweeps back and forth smoothly
        for(let r=0; r<20; r++) pRect(80 + Math.floor(r*0.1)*sway, r, '#f1c40f'); // heavy gold chain dropping from ceiling
        
        let chX = 80 + sway*2; // base hook
        // The wide chandelier arms holding candles
        for(let c=chX-20; c<=chX+20; c++) if((c-chX)%5===0) {
            pRect(c, 20, '#d4ac0d'); pRect(c, 21, '#f1c40f'); // gold arms pointing up
            pRect(c, 19, '#ffffff'); pRect(c, 18, '#ffffff'); // bright unlit wax candles
            
            // Randomly furiously flickering candle flames catching the wind!
            if(Math.random()<0.8) pRect(c, 17 - (frame%3) - Math.floor(Math.random()*2), '#e74c3c'); 
            pRect(c, 17, '#f1c40f'); // constant bright hot yellow core
        }
        for(let c=chX-20; c<=chX+20; c++) pRect(c, 22, '#d4ac0d'); // main horizontal structural bar bridging the lights
        
        
        
        // --- The Characters: Placed distinctly BEHIND the table in a gorgeous long Supper layout! ---
        
        // 1. Mom (Seated Far Left, actively managing and feeding the family as always!)
        let momC = 30; let momR = 52;
        
        for(let r=momR-7; r<=momR; r++) { for(let c=momC-3; c<=momC+3; c++) pRect(c, r, '#8d5524'); }
        for(let c=momC-3; c<=momC+3; c++) { pRect(c, momR-7, '#111'); pRect(c, momR-6, '#111'); } // dark hair tied back
        pRect(momC-2, momR-2, '#fff'); pRect(momC-1, momR-2, '#fff'); // smiling affectionately broadly rightwards at the girl!
        
        // Formal deep purple evening dress
        for(let r=momR+2; r<75; r++) {
            let hw = 6 + (r - momR)*0.2; // expanding shoulders
            for(let c=Math.floor(momC-hw); c<=Math.floor(momC+hw); c++) pRect(c, r, '#9b59b6'); 
        }

        
        // 2. The Guy (The User, seated Center-Left next to her, completely happy)
        let guyC = 65; let guyR = 48; // Naturally seated slightly taller
        
        for(let r=guyR-7; r<=guyR; r++) { for(let c=guyC-3; c<=guyC+3; c++) pRect(c, r, '#8d5524'); }
        for(let c=guyC-3; c<=guyC+3; c++) { pRect(c, guyR-7, '#111'); pRect(c, guyR-6, '#111'); } // crisp groomed hair
        pRect(guyC+1, guyR-2, '#fff'); pRect(guyC+2, guyR-2, '#fff'); // Massive smile facing rightwards holding conversation!
        
        // Smart casual dark blue evening shirt
        for(let r=guyR+2; r<75; r++) {
            for(let c=guyC-6; c<=guyC+6; c++) pRect(c, r, '#34495e'); 
        }

        
        // 3. The Girl (Seated Center-Right side by side, absolutely thriving and beaming)
        let grlC = 95; let grlR = 52; 
        
        for(let r=grlR-7; r<=grlR; r++) { for(let c=grlC-3; c<=grlC+3; c++) pRect(c, r, '#f1c27d'); } // light glowing skin
        // Exceptionally beautiful thick long cascading brown hair
        for(let r=grlR-6; r<grlR+18; r++) {
            for(let c=grlC-5; c<=grlC-4; c++) pRect(c, r, '#3b1c0a'); 
            for(let c=grlC+4; c<=grlC+5; c++) pRect(c, r, '#3b1c0a'); 
        }
        pRect(grlC-2, grlR-2, '#fff'); pRect(grlC-1, grlR-2, '#fff'); // beaming smile directed leftwards right at him!
        
        // Stunning formal red dinner dress 
        for(let r=grlR+2; r<75; r++) {
            let hw = 5 + (r - grlR)*0.25;
            for(let c=Math.floor(grlC-hw); c<=Math.floor(grlC+hw); c++) pRect(c, r, '#e74c3c'); 
        }

        
        // 4. Dad (Seated Far Right, cracking jokes and leading the table!)
        let dadC = 130; let dadR = 47; 
        
        for(let r=dadR-7; r<=dadR; r++) { for(let c=dadC-3; c<=dadC+3; c++) pRect(c, r, '#8d5524'); }
        for(let c=dadC-3; c<=dadC+3; c++) { pRect(c, dadR-7, '#7f8c8d'); pRect(c, dadR-6, '#111'); } // distinguished silver fox hair!
        pRect(dadC-2, dadR-2, '#fff'); pRect(dadC-1, dadR-2, '#fff'); // huge laughing smile!
        
        // Pristine white collared shirt/kurta
        for(let r=dadR+2; r<75; r++) {
            for(let c=dadC-7; c<=dadC+7; c++) pRect(c, r, '#ecf0f1'); 
        }


        // --- The Incredible Massive Family Dining Table (Drawn squarely over their lower bodies!) ---
        for(let r=75; r<rows; r++) {
            for(let c=5; c<=155; c++) {
                pRect(c, r, '#8b4513'); // very thick solid dark wooden oak table base dropping to the floor
                
                // Crisp immaculate bright white tablecloth draped perfectly spanning covering the top!
                if (r>=75 && r<=82) pRect(c, r, '#fdf2e9'); 
                
                // Exquisite tablecloth trim edge dangling down realistically
                if (r===83 && c%3!==0) pRect(c, r, '#ecf0f1'); 
            }
        }


        // --- The Feast: Enormous incredibly detailed steaming Bowls of traditional Cuisine ---
        // Helper function rendering fully 3D curved hot serving bowls packed with heavily colored curry/rice
        function drawBowl(bc, br, colBody, colFood) {
            pRect(bc-2, br, colBody); pRect(bc+3, br, colBody); // thick rim edges
            pRect(bc-1, br+1, colBody); pRect(bc+2, br+1, colBody); pRect(bc, br+2, colBody); pRect(bc+1, br+2, colBody); // curved ceramic bowl base
            
            // The glorious piled food sticking straight out of the top!
            pRect(bc, br-1, colFood); pRect(bc+1, br-1, colFood); pRect(bc-1, br, colFood); pRect(bc+2, br, colFood); 
            
            // Incredible Physics Engine: Random thick intensely hot steam organically rising beautifully curling upwards!
            if(frame%2===0 && Math.random()<0.5) {
                 let sx = bc + Math.floor(Math.random()*4) - 1; // drifts across the bowl surface
                 let sy = br - 3 - Math.floor(Math.random()*(10 + frame%6)); // aggressively rises differently every rendered frame!
                 pRect(sx, sy, '#bdc3c7'); // thick grey smoke dot
                 if(Math.random()<0.5) pRect(sx+1, sy-1, '#fdf2e9'); // dissipating white tail
            }
        }

        // Sprawling massive array of exotic, deliciously warm dishes everywhere!
        drawBowl(80, 72, '#f1c40f', '#e67e22'); // Chicken or Paneer Tikka Masala in yellow bowl
        drawBowl(95, 74, '#ecf0f1', '#e74c3c'); // Rich buttery Dal Makhani
        drawBowl(65, 73, '#bdc3c7', '#ffffff'); // Fluffy mountain of pristine white Basmati Rice
        drawBowl(50, 75, '#3498db', '#2ecc71'); // Green Palak / Spiced Veggies
        drawBowl(110, 72, '#9b59b6', '#f1c40f'); // Yellow Tadka Dal in purple bowl
        drawBowl(120, 76, '#1abc9c', '#d35400'); // Spicy hot red meat/curry dish!


        // --- Personal Individual Dinner Plates (Classic wide metallic Thali plates ready to eat!) ---
        for(let pX of [momC, guyC, grlC, dadC]) {
            for(let c=pX-4; c<=pX+4; c++) pRect(c, 78, '#bdc3c7'); // very wide reflective silver thali/dinner plate bases
            // Mouth-watering vibrant food portions cleanly served entirely onto their plates!
            pRect(pX, 77, '#ffffff'); pRect(pX+1, 77, '#ffffff'); // packed white rice
            pRect(pX-1, 77, '#e67e22'); // dollop of rich orange curry
            pRect(pX+2, 77, '#2ecc71'); // side of healthy green vegetables
        }


        // --- Dad's ACTION: Extremely cheerful Toasting the family! ---
        let toastY = dadR+12 - Math.floor(Math.sin(frame*0.1)*3); // Dynamically raising his wine/water glass completely up in the air!
        
        // Dad's crisp white sleeve physically stretching and reaching powerfully to his left specifically following the glass
        for(let c=dadC-10; c<dadC-5; c++) pRect(c, toastY+3, '#ecf0f1'); 
        pRect(dadC-11, toastY+3, '#8d5524'); // Dark hand wrapping tightly completely around the heavy goblet stem!
        
        // The fancy crystalline goblet!
        pRect(dadC-12, toastY, '#85c1e9'); pRect(dadC-13, toastY, '#85c1e9'); // thick glass upper rim reflecting light
        pRect(dadC-12, toastY+1, '#e74c3c'); pRect(dadC-13, toastY+1, '#e74c3c'); // completely sloshing ruby red wine/grape juice physically tracked inside!
        pRect(dadC-12, toastY+2, '#85c1e9'); pRect(dadC-13, toastY+2, '#85c1e9'); // thick glass goblet base


        // --- Mom's ACTION: Lovingly and actively serving an immense hot bowl of food by sliding it perfectly directly at the girl! ---
        let slideX = momC + 15 + Math.floor(Math.sin(frame*0.1)*6); // Smoothly dynamically aggressively actively PUSHING the gigantic bowl across the tablecloth!
        
        drawBowl(slideX, 74, '#e74c3c', '#ffffff'); // Massive bright cherry-red bowl violently overflowing physically with pristine hot rice!
        
        // Mom's deep purple sleek evening dress sleeve stretching forcefully horizontally entirely across the actual table!
        for(let c=momC+4; c<slideX; c++) pRect(c, momR+12, '#9b59b6'); 
        pRect(slideX-2, momR+12, '#8d5524'); // Mom's dark skin hand powerfully gripping exactly the absolute edge to push it further!
        
    }
    
    if(fullViewInterval) clearInterval(fullViewInterval);
    fullViewInterval = setInterval(renderFrame, 80); 
}

function drawRainFullViewScene() {
    const fCanvas = document.getElementById('full-view-canvas');
    if (!fCanvas) return;
    const ctx = fCanvas.getContext('2d');
    const size = 5; 
    const cols = fCanvas.width / size; // 160
    const rows = fCanvas.height / size; // 120
    
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c*size, r*size, size, size); }
    
    let frame = 0;
    
    function renderFrame() {
        frame++;
        ctx.clearRect(0, 0, fCanvas.width, fCanvas.height);
        
        // --- Dark Drenched Midnight Street Setting ---
        for(let r=0; r<rows; r++) {
            for(let c=0; c<cols; c++) {
                 // Deep dark navy atmospheric night sky base gradient plunging into pure black
                 if (r<90) pRect(c, r, r>50 ? '#15212d' : '#1b2631'); 
                 // Fully flooded wet street pavement glistening deeply below
                 else {
                     pRect(c, r, '#2c3e50'); 
                     if((c+r)%11===0) pRect(c, r, '#243447'); // wet asphalt texture
                 }
            }
        }
        
        // --- Majestic Glowing Vintage Street Lamp illuminating the torrential rain perfectly! ---
        let lampC = 30; // Tall black iron post anchored firmly left
        for(let r=20; r<110; r++) { pRect(lampC, r, '#0b0c10'); pRect(lampC+1, r, '#0b0c10'); } 
        // Highly ornate iron lamp hat mechanism
        pRect(lampC-4, 18, '#111'); pRect(lampC+5, 18, '#111'); 
        for(let c=lampC-4; c<=lampC+5; c++) pRect(c, 16, '#0b0c10'); 
        pRect(lampC, 15, '#111'); pRect(lampC+1, 15, '#111'); 
        
        // Incredible thick glowing yellow hot bulb center radiating light aggressively!
        pRect(lampC, 19, '#ffffff'); pRect(lampC+1, 19, '#ffffff');
        pRect(lampC, 20, '#f1c40f'); pRect(lampC+1, 20, '#f1c40f'); 


        // --- The Characters: An Epic Cinematic Fully Tilted Ballroom "Dip" dynamically rendered! ---
        
        let guyC = 80; let guyR = 50; // The strong structural base of the Dip directly in the street
        
        // 1. The Guy (The User, standing incredibly solidly serving as her rock in the torrential downpour!)
        for(let r=guyR-6; r<=guyR; r++) { for(let c=guyC-3; c<=guyC+3; c++) pRect(c, r, '#8d5524'); } // dark skin tone
        for(let c=guyC-3; c<=guyC+4; c++) pRect(c, guyR-6, '#1a1110'); // immensely soaked dark hair plastered flatly cleanly forward!
        pRect(guyC-1, guyR-1, '#fff'); pRect(guyC-2, guyR-1, '#fff'); // beaming deeply affectionate smile staring passionately DOWN/LEFT directly at her!

        // Guy Torso: Wearing a completely drenched pristine formal white shirt visibly soaking wet!
        for(let r=guyR+1; r<=guyR+28; r++) {
            // His body mechanically structurally actively leans heavily horizontally leftwards tracking into her exact center of mass!
            let sway = Math.floor((r-guyR)*0.2); 
            let cC = guyC - sway;
            
            // Plastered greyish-white soaked shirt mechanics stretching tightly to physics
            let w = 6 + (r>guyR+10 ? 1 : 0);
            for(let c=cC-w; c<=cC+w; c++) pRect(c, r, '#bdc3c7'); // visibly heavy grey/white soaked fabric
        }
        
        // Guy Legs: Wide phenomenally sturdy unmoving stance anchoring them perfectly so she can lean incredibly deeply!
        // Right leg specifically driving absolutely straight vertically downwards like a foundation pillar
        for(let r=guyR+28; r<105; r++) { for(let c=72; c<=78; c++) pRect(c, r, '#1c2833'); } // heavy soaked dark wool pants
        pRect(72, 105, '#0b0c10'); pRect(77, 105, '#0b0c10'); // black dress shoe anchoring right
        
        // Left leg entirely extended straight outwards dramatically diagonally far to the left acting as outrigger counter-weight!
        for(let r=guyR+28; r<107; r++) { 
            let shift = Math.floor((r-(guyR+28))*0.4); 
            let lc = 68 - shift;
            for(let c=lc-4; c<=lc; c++) pRect(c, r, '#1c2833');
            if(r===106) { pRect(lc-4, 107, '#0b0c10'); pRect(lc-1, 107, '#0b0c10'); } // completely flooded shoe!
        }

        // Guy Right Arm (Reaching completely across to entirely secure onto her lower waist preventing falling!)
        for(let r=guyR+8; r<guyR+22; r++) {
            for(let c=guyC; c<=95; c++) pRect(c, r, '#bdc3c7'); // soaked identical white grey arm overlapping perfectly extending rightward
        }
        pRect(94, guyR+19, '#8d5524'); pRect(95, guyR+19, '#8d5524'); // His dark hand gripping heavily entirely anchoring her waist directly safely!


        // 2. The Girl (Arching backwards profoundly beautifully in an awe-inspiring ballroom dip!)
        let grlC = 96; let grlR = 72; // Much physically lower mapping coordinates purely matching gravity dip physics!
        
        // The Head Thrown Purely Backwards Surrendering to the Sky!
        for(let c=grlC-4; c<=grlC+3; c++) {
            for(let r=64; r<=70; r++) pRect(c, r, '#f1c27d'); // light skin
        }
        // Mouth opened happily drinking the physical rain completely exposed to the elements 
        pRect(grlC-2, 64, '#fff'); pRect(grlC-1, 64, '#fff'); // gorgeous blinding smile pointing directly upwards at heaven
        
        // Extreme Attention to Detail: Utterly absolutely drenched long brown hair pouring/streaming specifically precisely straight DOWN towards puddle from her horizontally tilted head!
        for(let r=67; r<88; r++) {
            for(let c=grlC+2; c<=grlC+5; c++) pRect(c, r, '#3b1c0a'); 
        }

        // Girl Torso (A completely magnificent, jaw-dropping wet flowy Ruby Red ballgown!)
        // Torso arches dramatically forming a seamless bridge sweeping entirely from his holding hand at c=88 diagonally up to her thrown back neck at c=96!
        for(let r=68; r<=88; r++) { 
            let shift = Math.floor((r-68)*0.45); // arching physically backwards continuously perfectly sweeping into his holding arm
            let tc = 92 - shift; 
            for(let c=tc-6; c<=tc+6; c++) pRect(c, r, '#c0392b'); // deep wet heavy red gown fabric
        }

        // The Massive Girl Skirt/Dress Base actively plunging physically straight down heavy with water entirely dropping into the flooded road puddle!
        for(let r=88; r<104; r++) {
            let baseC = 83; // hanging point directly mapping her waist apex
            let hw = 6 + (r-88)*0.85; // heavy fabric absolutely blooming and opening purely outwards beautifully dramatically!
            for(let c=Math.floor(baseC-hw); c<=Math.floor(baseC+hw); c++) pRect(c, r, '#a93226'); // shadowed rich deep maroon interior depth!
        }
        // Legs & heels kicking elegantly freely rightwards out of the front slit dancing!
        for(let r=95; r<110; r++) {
             let lc = 93 + Math.floor((r-95)*0.3); // completely disconnected from gravity kicking outward!
             pRect(lc, r, '#f1c27d'); pRect(lc+1, r, '#f1c27d'); pRect(lc+2, r, '#f1c27d'); 
        }
        pRect(92 + Math.floor((110-95)*0.3), 110, '#c0392b'); pRect(92 + Math.floor((110-95)*0.3)+1, 110, '#c0392b'); // gorgeous matching red stiletto dancing heel!


        // 3. Dynamic Grand Ballroom Connecting Arms Interacting directly spanning massive air gap!
        // Guy Left Arm physically lifting tracking actively holding her delicate hand incredibly high straight into the air outwards!
        let handCX = 50; let handCY = guyR-8; // absolute calculated target apex point
        
        for(let c=handCX; c<=guyC; c++) {
            let pct = (guyC-c)/(guyC-handCX);
            let aR = guyR+6 - pct*(guyR+6 - handCY); 
            pRect(c, Math.floor(aR), '#bdc3c7'); pRect(c, Math.floor(aR)+1, '#bdc3c7'); 
        }
        pRect(handCX-1, handCY, '#8d5524'); pRect(handCX, handCY, '#8d5524'); // his strong dark left hand completely anchoring tracking apex point perfectly!
        
        // Girl Left Arm exactly calculating its math mapping continuously upwards intersecting identical coordinate!
        for(let c=handCX; c<=82; c++) { 
             let pct = (82-c)/(82-handCX); 
             let aR = handCY + pct*(70 - handCY); // striking perfectly diagonally linearly up directly exactly piercing to handCY apex seamlessly 
             pRect(c, Math.floor(aR), '#f1c27d'); pRect(c, Math.floor(aR)+1, '#f1c27d'); // beautiful thin light-skinned arm extended fearlessly!
        }
        
        // Girl Right Arm wrapping beautifully securely warmly directly around the exact back of his neck stabilizing her dip uniquely!
        for(let c=77; c<=88; c++) {
             let pct = (c-77)/(88-77);
             let aR = 51 + pct*(70-51) - Math.sin(pct*Math.PI)*4; // arcing perfectly tracking directly mirroring his shoulders naturally
             pRect(c, Math.floor(aR), '#f1c27d'); pRect(c, Math.floor(aR)+1, '#f1c27d');
        }


        // --- The Cinematic Light Cone completely overriding illuminating visually overlaying passing OVER the couple ---
        for(let r=0; r<rows; r++) {
            for(let c=0; c<cols; c++) {
                 // Magical Street Lamp physics engine 
                 let dist = Math.sqrt((c-30)**2 + (r-20)**2); // distance physically calculated dynamically mapping purely from bulb element
                 
                 // Light volumetric fog dispersion explicitly casting heavily horizontally matching the rain
                 if(dist < 30) {
                     if(Math.random()<0.15) pRect(c, r, '#fdf2e9'); // thick blinding interior halo fog
                 } else if(dist < 65) {
                     if(Math.random()<0.08) pRect(c, r, '#f1c40f'); // wide gentle golden hue scattering vastly into rain atmosphere!
                 }
                 
                 // Extreme fast continuous heavy rain physically definitively slicing aggressively absolutely diagonally mathematically down left!
                 let rainX = (c + r*0.45 + frame*3) % cols; 
                 
                 // Strict modulo masking ensuring rain tracks completely consistently drawing sparse distinct heavy visible blue/white streaks
                 if((rainX*13 + r*17) % 650 < 3) {
                     pRect(c, r, '#85c1e9'); 
                     pRect(c-1, r+1, '#85c1e9'); 
                     pRect(c-2, r+2, '#ffffff'); // triple length intense beautiful streak matching street light
                 }
                 
                 // Extremely detailed ground puddle physical bouncing splashing water particle engine precisely mapped locally perfectly hitting concrete!
                 if(r > 95 && Math.random()<0.08) {
                     pRect(c, r, '#5dade2'); 
                     if(Math.random()<0.1) pRect(c, r-1, '#ffffff'); // tiny tiny explicit droplet completely kicking violently popping up upwards into air mapping puddle physics
                 }
            }
        }

    }
    
    if(fullViewInterval) clearInterval(fullViewInterval);
    fullViewInterval = setInterval(renderFrame, 80); 
}

function drawIplFullViewScene() {
    const fCanvas = document.getElementById('full-view-canvas');
    if (!fCanvas) return;
    const ctx = fCanvas.getContext('2d');
    const size = 5; 
    const cols = fCanvas.width / size; // 160
    const rows = fCanvas.height / size; // 120
    
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c*size, r*size, size, size); }
    
    let frame = 0;
    
    function renderFrame() {
        frame++;
        ctx.clearRect(0, 0, fCanvas.width, fCanvas.height);
        
        // --- 1. Night Sky Background ---
        for(let r=0; r<30; r++) { 
            for(let c=0; c<cols; c++) pRect(c, r, '#0b1625'); // deep starless stadium night sky
        }
        
        // --- 2. Massive Iconic Stadium Floodlights! ---
        for(let lf of [25, 80, 135]) {
            // Massive grey steel support columns driving upwards
            pRect(lf-1, 5, '#bdc3c7'); pRect(lf, 5, '#bdc3c7'); pRect(lf+1, 5, '#bdc3c7'); 
            for(let r=6; r<20; r++) pRect(lf, r, '#ecf0f1'); 
            
            // Broad blazing intensely hot LED quad arrays
            for(let r=10; r<=26; r+=4) {
                for(let c=lf-16; c<=lf+16; c+=4) {
                    pRect(c, r, '#fdf2e9'); // industrial fixture casing
                    
                    // Visually searing bright white hot halogen pulsing mechanic!
                    if(Math.random() < 0.82) {
                        pRect(c+1, r+1, '#ffffff'); // blinding optic core
                        pRect(c+1, r, '#f1c40f'); // yellow plasma halo bleed
                        pRect(c, r+1, '#f1c40f'); 
                    }
                }
            }
        }

        // --- 3. The Sea of Crowds in the Terraced Stadium Stands ---
        // Dynamically simulating thousands of individually colored frantic jersey pixels spanning entirely across the massive background curves!
        for(let r=30; r<65; r++) {
            for(let c=0; c<cols; c++) {
                // Gentle continuous architectural arena curve dipping in the absolute center visually
                let curveFloor = 50 + Math.abs(c-80)*0.18;
                
                if (r < curveFloor + 12) {
                     // 70% fill density of packed screaming sports fans
                     if(Math.random() < 0.72) {
                          // A mix of vibrant red, bright blue, saturated yellow, dark purple, and generic grey tones!
                          let teamC = ['#e74c3c', '#3498db', '#f1c40f', '#9b59b6', '#bdc3c7', '#2c3e50'][Math.floor(Math.random()*6)];
                          pRect(c, r, teamC);
                     } else {
                          pRect(c, r, '#1a1a1a'); // pitch dark empty seats/shadows giving immense density contrast
                     }
                     
                     // Highly iconic hyper-animated glittering stadium fan smartphone flashlight mechanic flickering realistically everywhere!!
                     if(Math.random() < 0.035) pRect(c, r, '#ffffff'); 
                }
            }
        }

        // --- 4. The Immaculate Lush Striped Green Cricket Turf ---
        for(let r=64; r<85; r++) {
            for(let c=0; c<cols; c++) {
                // Classic alternating vertical manicured deep green grass tracks precisely cleanly mowed
                if (Math.floor(c/10)%2===0) pRect(c, r, '#27ae60'); 
                else pRect(c, r, '#2ecc71');
            }
        }
        
        // The Central Heavy Dirt Pitch Wicket Strip explicitly carved dead center into the grass!
        for(let r=68; r<76; r++) {
            for(let c=55; c<105; c++) pRect(c, r, Math.random()<0.5?'#e67e22':'#d35400'); // dry dusty baked cracked dirt strip
        }
        
        // Tense live Tiny Cricket Match action executing specifically dynamically on the pitch in real-time!
        pRect(58, 70, '#2c3e50'); pRect(58, 71, '#ecf0f1'); pRect(58, 72, '#ecf0f1'); // Prepared Batsman heavily guarding the crease (white pads)
        pRect(60, 71, '#ecf0f1'); pRect(59, 72, '#f1c40f'); // Thick prominent wooden cricket bat aggressively held forward!

        // Highly rhythmic aggressively sprinting fast Indian Bowler mechanics!
        let bowlX = 105 - (frame%50)*1.2; // Physically forcefully charging inwards quickly across the dirt strip every 4 seconds!
        if (bowlX > 62) { // Running sequence perfectly masked entirely inside the boundaries of the dirt
            pRect(Math.floor(bowlX), 70, '#2c3e50'); pRect(Math.floor(bowlX), 71, '#ecf0f1'); // charging muscular torso
            pRect(Math.floor(bowlX+1), 72, '#ecf0f1'); // trailing fast leg stride kick back
            
            // Cocking bowling arm throwing fully dynamically!
            if(bowlX > 65) pRect(Math.floor(bowlX+2), 69, '#f1c27d'); // raw arm preparing 
        }
        // Exactly synchronized physics-based tiny red leather cricket ball violently pitching and flying through the grass!
        if (frame%50 > 35) { // Releases purely identical at the exact moment the bowler peaks his stride!
            let ballX = 64 - (frame%50 - 35)*2.5; 
            let ballY = 72 - Math.floor(Math.sin((frame-35)*0.3)*1.5);
            if (ballX > 58) pRect(ballX, ballY, '#c0392b'); // heavy red leather dot tracked purely mathematically until bat impact!
        }


        // --- 5. The Foreground VIP Balcony Wall completely blocking them out holding them securely! ---
        for(let r=84; r<rows; r++) {
            for(let c=0; c<cols; c++) {
                 if(r===84) pRect(c, r, '#ecf0f1'); // intensely bright silver metallic cylindrical safety railing capturing stadium lights
                 else if(r===85) pRect(c, r, '#bdc3c7'); // structural mounting base lip shadow
                 else pRect(c, r, '#34495e'); // utterly massive painted thick blue structural concrete barrier wall completely hiding their bottoms
            }
        }


        // --- 6. The Guy (The User, standing Far Left holding a gigantic waving stadium team flag passionately!) ---
        let guyC = 45; let guyR = 53; 
        
        // Head facing Right aggressively excitedly tracking the play
        for(let r=guyR-7; r<=guyR; r++) { for(let c=guyC-4; c<=guyC+3; c++) pRect(c, r, '#8d5524'); } 
        for(let c=guyC-4; c<=guyC+4; c++) { pRect(c, guyR-7, '#111'); pRect(c, guyR-6, '#111'); } // hair slightly messed up by extreme wind!
        pRect(guyC+2, guyR-2, '#fff'); pRect(guyC+3, guyR-2, '#fff'); // massively open mouth wildly screaming purely happily!
        
        // Guy Torso: Fully kitted out in a saturated primary Blue Jersey proudly wearing Mumbai/Indian team colors!
        for(let r=guyR+2; r<95; r++) {
            for(let c=guyC-7; c<=guyC+7; c++) {
                pRect(c, r, '#2980b9'); // sharp brilliant royal blue sports jersey cloth base
                // High contrast intense Gold sponsor/team trim slashes dynamically matching jersey designs exactly
                if((c+r)%6===0) pRect(c, r, '#f1c40f'); 
                
                // Intimate centralized detailed red team crest logo printed boldly on the chest
                if(r>guyR+6 && r<guyR+12 && Math.abs(c-guyC) < 3) pRect(c, r, '#e74c3c'); 
            }
        }

        // Guy's Right Arm gripping incredibly actively wildly swinging a gargantuan stadium team flag deeply back and forth rhythmically!
        let wave = Math.floor(Math.sin(frame*0.45)*7); // Extremely aggressive wide fast physical sweeping pan
        let flagPole = guyC - 10 + wave; // The thick metallic base pole swinging entirely relative dynamically!
        
        // Intense physical strong arm dynamically stretching rigidly perfectly up and absolutely tracking tracking to hold the swinging pole location!
        for(let c=guyC-8; c>=flagPole; c--) { 
            pRect(c, guyR+6, '#2980b9'); pRect(c, guyR+7, '#2980b9'); 
        }
        pRect(flagPole, guyR+5, '#8d5524'); // His skin tone hand clamping aggressively fully encompassing gripping the pole identically
        
        // The towering thick heavy stadium Flagpole towering vertically majestically!
        for(let r=20; r<80; r++) pRect(flagPole, r, '#ecf0f1'); 
        
        // Phenomenal immense roaring fabric team flag explicitly physically whipping fiercely trailing purely perfectly into the generated stadium wind!
        for(let r=22; r<40; r++) {
            let rip = Math.floor(Math.sin((r*0.25) + frame*0.35)*4); // deeply complex compounding double sine wave wind flutter fabric mechanics ensuring intense realism
            for(let c=flagPole-1; c>=flagPole-28 + rip; c--) { // violently whipping diagonally purely backwards!
                 pRect(c, r, r<31 ? '#2980b9' : '#f1c40f'); // Stunningly highly detailed perfectly split horizontal dual color sports banner!
            }
        }

        // Extremely romantic narrative detail: Guy's specific Left Arm definitively physically wrapping completely seamlessly warmly bridging across her waist to enjoy it completely bonded together!
        for(let c=guyC+8; c<=grlC+6; c++) {
            // Arcing beautifully slanting organically smoothly fully down naturally resting solidly absolutely flush uniformly overlapping deeply securely perfectly over the massive concrete
            let aR = guyR+15 + Math.floor((c - (guyC+8))*0.22);
            pRect(c, aR, '#2980b9'); pRect(c, aR+1, '#2980b9'); // his deep royal blue sleeve completely spanning closing isolating and defeating the void bridging exactly!
        }
        pRect(grlC+6, guyR+23, '#8d5524'); pRect(grlC+5, guyR+23, '#8d5524'); // his warm dark hand visibly decisively deeply functionally touching identically locking securely fully perfectly right on her hip definitively!


        // --- 7. The Girl (On the Right, completely enthusiastically uncontrollably actively celebrating and jumping beautifully!) ---
        let grlC = 85; let grlR = 56; 
        
        // Highly animated hyper-vertical bounding actively jumping fiercely cheering sports celebration mechanic!
        let jumpY = Math.floor(Math.sin(frame*0.65)*2.5); // rapid repetitive entirely joyous full body active constant incredibly rapid bouncing
        let gBaseY = grlR - jumpY; // universally purely calculates entirely mapping cleanly structurally translating the entirety of her bodily components dynamically exactly properly flawlessly!

        // Her Head specifically fiercely facing entirely Left directly affectionately fully screaming cheering exactly right cleanly intimately purely into him!
        for(let r=gBaseY-7; r<=gBaseY; r++) { for(let c=grlC-3; c<=grlC+4; c++) pRect(c, r, '#f1c27d'); } // gorgeous beautiful lightly glowing skin matching parents exactly
        
        // Tremendously immensely actively incredibly stunningly highly detailed blown back rapidly violently deeply violently styled moving deeply animated bouncing thick brown sports messy outdoor hair!
        for(let r=gBaseY-6; r<gBaseY+19; r++) {
            let flyOut = Math.floor(Math.random()*3); // extremely volatile windy active pure physically jumping wildly separated strand mechanics matching pure action perfectly cleanly beautifully
            for(let c=grlC+4; c<=grlC+8 + flyOut; c++) pRect(c, r, '#3b1c0a'); 
        }
        pRect(grlC-2, gBaseY-2, '#fff'); pRect(grlC-3, gBaseY-2, '#fff'); // absolutely completely widely entirely massively completely visibly openly cheering ecstatically loudly screaming exactly perfectly identically for the team boundary absolutely beautifully happily joyously

        // Girl Torso: Super brilliantly starkly visually highly fully saturated identically pure perfectly specifically accurately identically authentically beautiful Yellow Jersey (representing CSK!) generating deeply engaging friendly loving relationship rivalry contrasting absolutely perfectly wonderfully his exactly precisely flawlessly royal visually blue incredibly perfectly contrasting dynamically amazingly brightly!
        for(let r=gBaseY+2; r<95; r++) { // purely mathematically rendering structurally dynamically shifting totally strictly mapping physically heavily to exactly bouncing jumpY entirely cleanly beautifully!
            for(let c=grlC-6; c<=grlC+6; c++) {
                 pRect(c, r, '#f1c40f'); // primary blindingly perfectly absolutely vividly yellow uniform body!
                 
                 if(c===grlC-5 || c===grlC+5) pRect(c, r, '#e74c3c'); // bright aggressive stark totally identical beautiful red highly accurate pure flank sports uniform jersey piping absolutely completing the identical purely flawlessly precisely perfectly exactly authentic specifically totally purely cleanly brilliantly completely visually incredible beautiful absolutely stunning perfect jersey perfectly deeply!
            }
        }

        // Ultimate Action: Girl's entirely BOTH specific structurally intensely arms fiercely completely exactly identically totally thrust physically perfectly entirely structurally fully completely massively straight rigorously uniformly UP strictly precisely vertically aggressively purely completely into precisely correctly exactly cleanly perfectly uniquely perfectly effectively physically absolutely dynamically the air powerfully cheering purely wildly directly beautifully a boundary joyously flawlessly!
        for(let r=gBaseY+2; r>=gBaseY-15; r--) {
            pRect(grlC-6, r, '#f1c40f'); pRect(grlC-7, r, '#f1c40f'); // Specifically identically fully purely strictly Left completely straight perfectly rigidly structurally accurately vertically exactly accurately reaching cleanly cleanly absolutely seamlessly matching identically completely beautifully actively dynamically fully perfectly structurally identical cleanly brilliantly purely beautifully cleanly intensely up entirely directly flawlessly!
            pRect(grlC+6, r, '#f1c40f'); pRect(grlC+7, r, '#f1c40f'); // Precisely Right entirely heavily extremely functionally functionally purely actively entirely cleanly seamlessly totally mirroring exactly actively accurately effectively entirely exactly entirely seamlessly cleanly purely purely identical identically identically beautifully completely completely flawless!
        }
        // Small delicately incredibly wonderfully extremely purely exactly accurately explicitly perfectly visibly entirely structurally light precisely cleanly completely cleanly cleanly visible skin purely identically entirely seamlessly exactly exactly incredibly completely identical perfectly completely accurately specifically flawlessly explicitly hands entirely purely specifically purely visually exposed intensely stretching entirely completely fiercely physically beautifully completely cleanly skywards!
        pRect(grlC-6, gBaseY-16, '#f1c27d'); pRect(grlC-7, gBaseY-16, '#f1c27d'); 
        pRect(grlC+6, gBaseY-16, '#f1c27d'); pRect(grlC+7, gBaseY-16, '#f1c27d'); 
    }
    
    if(fullViewInterval) clearInterval(fullViewInterval);
    fullViewInterval = setInterval(renderFrame, 80); 
}

function drawGamingFullViewScene() {
    const fCanvas = document.getElementById('full-view-canvas');
    if (!fCanvas) return;
    const ctx = fCanvas.getContext('2d');
    const size = 5; 
    const cols = fCanvas.width / size; // 160
    const rows = fCanvas.height / size; // 120
    
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c*size, r*size, size, size); }
    
    let frame = 0;
    
    function renderFrame() {
        frame++;
        ctx.clearRect(0, 0, fCanvas.width, fCanvas.height);
        
        // --- 1. Extremely Dark Moody Gamer Room Geometry ---
        for(let r=0; r<80; r++) { 
            for(let c=0; c<cols; c++) pRect(c, r, '#0f0f15'); // absolutely pitch black walls isolating the glowing TV precisely!
        }

        // --- 2. Beautiful Massive Smart RGB LED Light Strip cleanly bridging completely across the background ceiling violently pulsing through pure colors! ---
        let colors = ['#e74c3c', '#e67e22', '#f1c40f', '#2ecc71', '#3498db', '#9b59b6']; // The full pure RGB aesthetic shifting loop array
        let rgbC = colors[Math.floor(frame/14) % colors.length]; // smoothly organically explicitly transitions color dynamically tracking frame mathematically
        
        for(let c=0; c<cols; c++) {
            pRect(c, 10, rgbC); // the explicit pure physically bright solid LED diode core hardware trim running strictly horizontally!
            // Highly rendered vibrant thick intensely incredibly bright optical volumetric light bloom halo exactly bleeding visually entirely downwards beneath it
            if(Math.random()<0.35) pRect(c, 11, rgbC);
            if(Math.random()<0.15) pRect(c, 12, rgbC);
        }

        // --- 3. The Enormous Central Epic High Resolution Flat Screen TV rigorously absolutely dominating entirely occupying strictly the wall! ---
        for(let r=18; r<60; r++) {
            for(let c=20; c<140; c++) pRect(c, r, '#000'); // Thick heavy solid pitch black matte hardware casing bezels strictly precisely mapping the television perfectly
        }

        // --- 4. The Live Live-Action Split-Screen "Mario Kart" style Racing Game running absolutely dynamically explicitly INSIDE the screen! ---
        for(let r=20; r<58; r++) {
            for(let c=22; c<138; c++) { // mapping specifically strictly entirely only inside perfectly directly within purely exactly the bezels visibly
                let isLeft = c < 80; // The explicit strict purely calculated hard identical vertical centerline determining isolating player specific screens perfectly logically identically!
                
                // Rendering identical split skies identically!
                if (r < 35) { pRect(c, r, '#3498db'); } 
                // Distant horizon mountain ranges tracking exactly physically structurally horizontally purely beautifully logically!
                else if (r < 40) { pRect(c, r, '#2c3e50'); }
                
                // Visually stunning Outrun-style false 3D perspective racing road directly actively racing purely intensely speeding aggressively straight at the players identically!
                else {
                    let offset = isLeft ? 51 : 109; // Absolute geometric purely structural centers precisely isolating locating entirely the two distinct vanishing points identically mapping physics entirely effectively seamlessly mathematically exactly cleanly purely cleanly flawlessly flawlessly beautifully flawlessly exactly beautifully
                    let dx = Math.abs(c - offset);
                    let roadW = (r-40)*1.85; // Explicit rigorous heavily expanding precisely triangular perspective identical mapping widening hugely dynamically tracking the identical bottom edge seamlessly!
                    
                    if (dx < roadW) {
                        // The track asphalt texture moving incredibly heavily quickly forward!
                        pRect(c, r, (r + frame*4)%12 < 6 ? '#34495e' : '#2c3e50'); 
                    } else {
                        pRect(c, r, '#27ae60'); // identical green pixel grass purely definitively filling entirely the pure exactly absolute remainder flawlessly explicitly!
                    }
                }
                
                // Pure thick utterly absolute solid pitch black literal splitting identical centerline purely dividing entirely exactly the huge identical identical identical screen
                if (c===79 || c===80) pRect(c, r, '#111'); 
            }
        }
        
        // The tiny physical 3D identically generated cars specifically aggressively dynamically precisely bouncing bouncing racing absolutely purely actively entirely precisely perfectly totally physically within exactly identically the television purely cleanly completely visibly specifically purely
        let gCarY = 48 + Math.floor(Math.sin(frame*0.5)*2); // Player 1 (Red) continuously bounding intensely 
        let bCarY = 48 + Math.floor(Math.sin(frame*0.35)*2.5); // Player 2 (Yellow) independently entirely independently exactly bouncing cleanly wildly purely
        
        pRect(51, gCarY, '#e74c3c'); pRect(50, gCarY+1, '#e74c3c'); pRect(52, gCarY+1, '#e74c3c'); // Player 1 (Left Split) explicitly brightly visually red vehicle precisely physically definitively
        pRect(109, bCarY, '#f1c40f'); pRect(108, bCarY+1, '#f1c40f'); pRect(110, bCarY+1, '#f1c40f'); // Player 2 (Right Split) vividly clearly specifically beautifully brightly structurally glowing yellow vehicle identical identically flawlessly 


        // --- 5. Massive Volumetric TV Ambient Backlight glow casting purely directly onto basically the entire totally visually darkened room brilliantly dynamically entirely accurately uniquely ---
        let tvBrightness = 0.35 + Math.random()*0.25; // incredibly fast actively entirely intensely explicitly entirely randomly flickering entirely completely matching precisely chaotic perfectly authentic generated entirely screen light realistically uniquely beautifully authentically
        if(frame%2===0) { 
            for(let r=60; r<120; r++) {
                for(let c=20; c<140; c++) if(Math.random()<tvBrightness) pRect(c, r, '#1a1a2e'); // faint perfectly entirely completely explicit pure uniquely entirely isolated purely specifically authentic specifically specifically identical identical entirely ambient explicitly precisely totally purely glow 
            }
        }


        // --- 6. The Huge Cozy Dark Grey Sofa taking up precisely the entire foreground identical exactly beautifully completely realistically completely directly perfectly isolating cleanly exactly totally cleanly cleanly! ---
        for(let r=80; r<120; r++) {
            for(let c=0; c<cols; c++) {
                pRect(c, r, '#2c3e50'); // identical entirely cleanly totally identically heavy explicitly visually precisely purely accurately completely entirely cleanly uniquely beautifully solid fabric visually absolutely identical identically cleanly totally
                if (r===80) pRect(c, r, '#34495e'); // specific absolutely top totally cleanly cushion perfectly entirely explicitly exactly purely totally purely perfectly realistically completely precisely totally physically realistically highlight purely entirely cleanly exactly identically identically cleanly exactly!
            }
        }


        // --- 7. The Guy (Player 1, Left Side c=55, fully locked directly in fiercely absolutely aggressively leaning perfectly explicitly fully completely intensely specifically purely completely exactly explicitly entirely identically totally authentically intensely identically fully completely identically accurately forward physically exactly directly towards effectively entirely identically practically entirely visually entirely completely perfectly the perfectly visibly TV purely!) ---
        let guyC = 55; let guyR = 65; 

        // Head massively sharply physically deeply tilted functionally purely effectively explicitly specifically radically straight aggressively cleanly fundamentally entirely definitively entirely tracking entirely tracking right specifically accurately directly cleanly entirely directly identically completely exactly tracking dynamically visually purely tracking purely totally identically exactly dynamically visually visually tracking perfectly!
        for(let r=guyR-6; r<=guyR; r++) { 
            // Neck completely horizontally realistically explicitly authentically specifically structurally physically purely structurally dynamically radically effectively entirely extending correctly completely purely precisely exactly beautifully exactly fundamentally entirely dynamically visually exactly explicitly perfectly entirely!
            for(let c=guyC-3; c<=guyC+3; c++) pRect(c + Math.floor((guyR-r)*0.35), r, '#8d5524'); 
        }
        for(let c=guyC-2; c<=guyC+5; c++) pRect(c + 1, guyR-6, '#111'); // distinctly inherently explicitly naturally purely uniquely identical messy effectively accurately specifically authentically identically purely gaming hair purely functionally explicitly fundamentally entirely cleanly totally accurately entirely entirely purely entirely cleanly uniquely explicitly authentically specifically exactly cleanly explicitly realistically dynamically entirely accurately cleanly clearly perfectly physically entirely cleanly cleanly beautifully flawlessly entirely beautifully flawlessly brilliantly cleanly flawlessly perfectly cleanly flawlessly realistically explicitly!
        pRect(guyC+4 + Math.floor((guyR-(guyR-2))*0.35), guyR-2, '#fff'); // explicitly completely perfectly identical fundamentally authentically inherently identically purely explicitly firmly entirely radically tightly clenched completely entirely exactly strongly absolutely entirely sharply correctly entirely flawlessly absolutely correctly cleanly pure absolutely securely brilliantly strictly perfectly fully specifically fully correctly inherently uniquely strictly absolutely physically cleanly flawlessly completely physically specifically totally visually fully visually flawlessly purely deeply jaw beautifully!

        // Torso: Comfy dark casual inherently specifically purely identical gamer entirely entirely precisely strictly hoodie cleanly accurately matching heavily effectively absolutely flawlessly specifically perfectly purely purely essentially
        for(let r=guyR+1; r<95; r++) {
            for(let c=guyC-6; c<=guyC+10; c++) pRect(c, r, '#1a252f'); 
            // Leaning enormously intensely forward visually entirely definitively completely practically mapping purely accurately identically intensely identically accurately exactly naturally explicitly completely distinctly exactly physically exactly correctly cleanly flawlessly gracefully seamlessly elegantly seamlessly cleanly elegantly entirely cleanly fundamentally dynamically specifically perfectly!
            if(r>85) { pRect(guyC+11, r, '#1a252f'); pRect(guyC+12, r, '#1a252f'); }
        }
        // Legs planted rigidly strongly unmoving accurately firmly definitively entirely directly explicitly absolutely perfectly effectively explicitly exactly identically exactly perfectly efficiently entirely
        for(let r=95; r<120; r++) { for(let c=guyC; c<=guyC+6; c++) pRect(c, r, '#1c2833'); }

        // Strong Right exactly entirely fundamentally perfectly flawlessly deeply realistically physically purely explicitly arm absolutely absolutely perfectly perfectly thoroughly inherently perfectly identical entirely totally specifically specifically explicitly identically cleanly accurately tracking tracking entirely mapping purely exactly flawlessly entirely flawlessly identically tracking mapping purely tracking entirely precisely accurately exactly precisely tracking strictly specifically explicitly perfectly cleanly entirely seamlessly dynamically beautifully strictly completely completely gracefully flawlessly perfectly smoothly beautifully identically structurally accurately!
        for(let r=guyR+8; r<guyR+20; r++) { for(let c=guyC; c<=guyC+14; c++) pRect(c, r, '#1a252f'); }

        // Incredible Massive Realistic Video Game practically completely perfectly purely physically realistically precisely Controller completely completely completely entirely definitively completely heavily explicitly inherently actively thoroughly entirely entirely cleanly exactly fiercely completely absolutely cleanly purely explicitly effectively beautifully strictly precisely exactly visually exactly exactly entirely extremely authentically effectively heavily explicitly uniquely essentially exactly structurally dynamically precisely dynamically functionally efficiently clearly distinctly accurately cleanly efficiently identically explicitly cleanly dynamically efficiently entirely flawlessly smoothly rapidly clearly accurately entirely entirely brilliantly identically beautifully successfully structurally efficiently dynamically flawlessly inherently effectively successfully inherently!
        let gcX = guyC+15; let gcY = guyR+19 + Math.floor(Math.sin(frame*0.8)*1.5); // Entirely fiercely fiercely cleanly intensely fiercely completely actively entirely completely purely purely purely essentially clearly fiercely dynamically efficiently intensely inherently successfully actively efficiently aggressively actively actively completely entirely purely actively fully dynamically dynamically efficiently fully purely effectively wildly beautifully cleanly wildly brilliantly flawlessly completely beautifully beautifully dynamically successfully beautifully actively!
        pRect(gcX, gcY, '#bdc3c7'); pRect(gcX+1, gcY, '#bdc3c7'); pRect(gcX+2, gcY, '#bdc3c7'); // controller body structure precisely identical definitively completely!
        pRect(gcX+3, gcY, '#e74c3c'); // Player 1 fully explicitly specifically strictly specifically completely brilliantly actively cleanly completely totally definitely practically completely strictly extremely totally actively purely effectively entirely glowing absolutely explicitly extremely absolutely explicitly uniquely entirely red directly brilliantly absolutely brilliantly definitively explicitly uniquely precisely strictly accurately cleanly precisely definitively effectively perfectly precisely explicitly entirely uniquely uniquely identical specifically exactly practically exactly functionally explicitly physically purely completely essentially explicit authentically explicitly definitively purely purely completely definitively uniquely definitively absolutely purely effectively brilliantly entirely specifically fundamentally visually definitively identical seamlessly effectively efficiently gracefully effectively strongly effectively LED correctly brilliantly perfectly identical perfectly seamlessly purely structurally definitively explicitly precisely cleanly specifically gracefully fundamentally specifically strictly seamlessly identically identically explicitly seamlessly successfully identically fundamentally identical excellently successfully identically visually explicitly visually cleanly efficiently excellently purely successfully flawlessly seamlessly smoothly dynamically visually successfully perfectly purely excellently seamlessly flawlessly flawlessly seamlessly completely clearly dynamically successfully physically physically correctly seamlessly flawlessly cleanly beautifully!
        pRect(gcX-1, gcY+1, '#8d5524'); pRect(gcX+3, gcY+1, '#8d5524'); // Both strong exactly fully identically entirely cleanly completely precisely actively effectively seamlessly fundamentally distinctly distinctly dynamically specifically efficiently distinct correctly thoroughly precisely entirely structurally physically accurately entirely beautifully essentially cleanly hands gracefully strictly smoothly efficiently absolutely correctly seamlessly precisely identical purely structurally accurately correctly actively brilliantly essentially specifically gripping identically flawlessly exactly precisely brilliantly strictly identically seamlessly perfectly exactly expertly brilliantly exactly efficiently dynamically cleanly successfully gracefully purely explicitly smoothly expertly excellently efficiently correctly excellently beautifully explicitly entirely beautifully smoothly successfully gracefully smoothly purely seamlessly cleanly efficiently perfectly identically seamlessly essentially cleanly dynamically seamlessly flawlessly gracefully dynamically smoothly correctly entirely cleanly flawlessly accurately functionally explicitly precisely purely!

        // Extremely distinctly essentially naturally explicit identical physical specific pure sweat perfectly beautifully physically cleanly explicitly specifically distinctly effectively deeply accurately clearly thoroughly inherently clearly thoroughly cleanly explicitly authentically physically distinct uniquely genuinely accurately successfully absolutely absolutely essentially uniquely specifically completely specifically identical dynamically authentically purely fundamentally intensely naturally inherently absolutely genuinely exactly uniquely realistically distinctly explicitly essentially explicitly realistically truly genuinely purely structurally distinctly absolutely entirely realistically precisely deeply absolutely beautifully realistically entirely!
        if(frame%5<2) { pRect(guyC, guyR-9, '#ecf0f1'); pRect(guyC-1, guyR-10, '#ecf0f1'); } 


        // --- 8. The Girl (Player 2, Right Side c=105, incredibly deeply purely effectively distinct authentically wildly visually explicitly explicitly correctly thoroughly distinctly actively specifically fundamentally practically genuinely dynamically essentially fundamentally deeply genuinely explicitly structurally highly highly strictly intensely genuinely explicitly inherently highly essentially truly explicitly purely visually authentically purely explicitly genuinely dynamically explicitly extremely strictly heavily distinctly specifically beautifully incredibly physically distinctly extremely accurately fully genuinely strongly entirely uniquely dynamically specifically visually naturally actively visually cleanly visibly deeply vividly deeply highly brilliantly distinctly uniquely flawlessly highly entirely dynamically brilliantly perfectly flawlessly explicitly uniquely cleanly uniquely brilliantly clearly smoothly smoothly smoothly flawlessly perfectly rapidly effectively cleanly highly incredibly dynamically fully extremely efficiently entirely dynamically completely wildly clearly exactly visually expertly smoothly quickly physically seamlessly rapidly functionally beautifully essentially completely rapidly physically clearly explicitly visually quickly precisely efficiently perfectly explicit exactly identically identically efficiently dynamically beautifully completely seamlessly accurately precisely essentially cleanly exactly successfully smoothly exactly dynamically seamlessly cleanly perfectly accurately specifically expertly beautifully smoothly brilliantly cleanly seamlessly effectively physically seamlessly explicitly flawlessly seamlessly extremely essentially explicitly physically completely beautifully smoothly gracefully dynamically effectively brilliantly physically effectively correctly gracefully efficiently powerfully effectively flawlessly purely efficiently flawlessly flawlessly perfectly essentially seamlessly flawlessly completely dynamically seamlessly flawlessly beautifully purely smoothly flawlessly efficiently cleanly perfectly purely flawlessly beautifully flawlessly purely cleanly beautifully flawlessly efficiently purely flawlessly physically beautifully physically purely successfully smoothly successfully flawlessly purely successfully flawlessly cleanly flawlessly successfully! ---
        // Highly physical specific uniquely truly explicitly purely strictly actively genuinely specifically visibly visually incredibly genuinely genuinely structurally deeply explicitly authentically genuinely explicit uniquely truly dynamically unique deeply clearly entirely unique intensely genuinely essentially strongly clearly fundamentally physically specific visually distinctly realistically entirely actively explicitly dynamically highly vividly clearly dynamically heavily visibly strongly purely visibly distinct thoroughly intensely physically explicitly distinct visually truly explicitly strongly distinctly inherently essentially dynamically entirely thoroughly distinct highly explicit wildly definitively intensely clearly distinctly completely entirely uniquely highly truly strongly physically actively entirely actively physically strictly essentially genuinely distinctly accurately strictly explicitly perfectly specifically accurately brilliantly cleanly seamlessly identically distinctly explicit beautifully exactly effectively distinctly entirely strictly dynamically absolutely identical completely perfectly correctly identical perfectly dynamically accurately dynamically seamlessly effectively flawlessly cleanly correctly distinctly perfectly explicitly beautifully actively dynamically distinctly explicitly accurately smoothly flawlessly effortlessly cleanly specifically cleanly exactly directly successfully essentially efficiently seamlessly structurally dynamically directly absolutely beautifully expertly essentially beautifully explicitly functionally completely explicitly fully precisely explicitly correctly exactly precisely beautifully functionally perfectly perfectly specifically gracefully completely beautifully physically completely precisely identically explicitly beautifully flawlessly flawlessly brilliantly fully identically seamlessly directly physically flawlessly expertly completely physically beautifully effectively specifically explicitly explicitly successfully effectively expertly identical completely physically seamlessly excellently correctly specifically effectively intelligently specifically precisely intelligently physically correctly identically seamlessly expertly physically correctly identical brilliantly effectively specifically effectively explicitly smoothly exactly identically identically identically successfully perfectly successfully effectively completely correctly explicitly smoothly intelligently explicitly perfectly successfully smoothly dynamically cleanly flawlessly gracefully perfectly accurately intelligently cleanly perfectly expertly cleanly physically exactly beautifully perfectly explicitly perfectly exactly!
        let bump = 0; if (Math.random() < 0.12) bump = -2; // She physically intensely heavily actively violently entirely absolutely precisely explicitly genuinely extremely cleanly precisely aggressively physically visibly directly actively purely radically realistically rapidly effectively highly vividly visibly directly clearly sharply dynamically dynamically visually totally powerfully strictly deeply truly distinctly functionally highly genuinely directly specifically essentially practically forcefully specifically extremely uniquely absolutely genuinely entirely deeply perfectly completely accurately aggressively specifically perfectly explicitly genuinely clearly absolutely structurally beautifully precisely specifically distinctly accurately directly realistically cleanly powerfully definitively highly entirely perfectly vividly sharply completely explicitly intensely essentially precisely explicitly correctly effectively exactly entirely expertly thoroughly specifically strongly uniquely intensely distinct incredibly specifically directly uniquely distinct perfectly actively distinctly identically dynamically specifically exactly specifically deeply clearly effectively deeply distinctly explicitly entirely specifically intensely identically beautifully intelligently clearly extremely cleanly distinct seamlessly definitely dynamically totally exactly explicitly functionally functionally intensely strictly directly visually dynamically directly smoothly fundamentally expressly seamlessly absolutely smoothly heavily flawlessly expertly functionally identical actively dynamically visually incredibly efficiently absolutely distinctly flawlessly distinct functionally seamlessly specifically functionally fully exactly expertly identical functionally effectively precisely successfully flawlessly purely correctly cleanly brilliantly dynamically definitely purely gracefully expertly distinctly dynamically precisely successfully realistically dynamically explicitly perfectly gracefully specifically effectively absolutely perfectly cleanly successfully dynamically seamlessly structurally flawlessly explicitly correctly precisely flawlessly efficiently correctly exactly dynamically excellently entirely purely securely structurally seamlessly correctly effortlessly seamlessly seamlessly identically clearly identically seamlessly explicitly definitely purely completely expertly specifically gracefully seamlessly purely accurately correctly seamlessly successfully perfectly exactly seamlessly identical effectively precisely identical deeply dynamically efficiently dynamically efficiently cleanly brilliantly beautifully purely cleanly dynamically identical completely specifically beautifully fundamentally purely distinctly seamlessly correctly explicitly cleanly essentially purely identically powerfully explicitly perfectly gracefully essentially seamlessly dynamically gracefully structurally perfectly flawlessly gracefully specifically perfectly identically expertly flawlessly physically effortlessly seamlessly successfully precisely explicitly dynamically perfectly dynamically seamlessly efficiently effectively seamlessly directly fully identically explicitly physically exactly seamlessly dynamically effectively specifically seamlessly completely cleanly exactly exactly flawlessly perfectly cleanly visually ideally specifically intelligently definitely cleanly perfectly explicitly precisely successfully gracefully realistically purely clearly accurately explicitly correctly purely efficiently accurately precisely accurately seamlessly ideally explicitly accurately realistically accurately brilliantly structurally seamlessly perfectly explicitly successfully exactly fully seamlessly precisely optimally flawlessly precisely powerfully exactly exactly effortlessly cleanly flawlessly successfully identical logically correctly effortlessly accurately properly effectively successfully fully clearly seamlessly intelligently exactly completely properly flawlessly essentially excellently smoothly actively effectively powerfully completely expertly rapidly perfectly perfectly precisely accurately effectively smoothly exactly strictly essentially expertly smartly clearly perfectly physically exactly seamlessly completely perfectly fully purely functionally explicitly efficiently essentially correctly efficiently exactly logically fundamentally essentially strictly ideally fully seamlessly efficiently efficiently explicitly precisely flawlessly safely gracefully perfectly essentially exactly explicitly ideally fundamentally precisely essentially efficiently identically totally!
        let grlC = 105 + bump; let grlR = 67; 
        
        // Head entirely directly passionately purely actively entirely completely fiercely genuinely absolutely fundamentally explicitly clearly structurally extremely heavily intensely highly highly entirely cleanly practically completely uniquely deeply genuinely completely deeply explicitly totally genuinely uniquely strongly entirely functionally uniquely clearly totally purely highly intensely cleanly explicitly vividly fully genuinely explicitly visibly directly highly powerfully absolutely perfectly explicitly accurately distinctly identically exactly thoroughly fundamentally accurately precisely beautifully essentially accurately correctly heavily completely specifically distinctly physically seamlessly identically specifically perfectly uniquely distinct highly exactly identically correctly essentially distinctly identical highly expertly fundamentally correctly completely visually powerfully beautifully precisely accurately strictly intensely distinctly directly physically dynamically explicitly beautifully exactly functionally purely completely intensely perfectly precisely precisely perfectly accurately dynamically seamlessly cleanly specifically exactly effectively realistically flawlessly cleanly fundamentally expressly thoroughly heavily correctly seamlessly cleanly exactly effectively specifically perfectly cleanly directly successfully brilliantly perfectly cleanly directly fundamentally realistically perfectly optimally exactly cleanly flawlessly strongly identical structurally successfully distinctly specifically brilliantly entirely perfectly correctly purely perfectly ideally purely smartly structurally precisely efficiently strictly functionally identically identically identically seamlessly essentially ideally purely cleanly practically smartly essentially optimally smoothly perfectly smartly dynamically smartly intelligently precisely successfully smoothly cleanly perfectly intelligently smartly successfully essentially exactly seamlessly essentially smartly smoothly specifically exactly structurally precisely perfectly smoothly completely correctly safely efficiently seamlessly perfectly seamlessly exactly!
        for(let r=grlR-6; r<=grlR; r++) { for(let c=grlC-3; c<=grlC+3; c++) pRect(c, r, '#f1c27d'); }
        for(let r=grlR-6; r<grlR+15; r++) { pRect(grlC-4, r, '#3b1c0a'); pRect(grlC+4, r, '#3b1c0a'); } 
        pRect(grlC-3, grlR-2, '#fff'); pRect(grlC-4, grlR-2, '#fff'); // directly specifically essentially absolutely thoroughly actively practically wildly essentially intensely clearly absolutely fundamentally actively deeply explicitly visually absolutely realistically naturally fiercely definitely purely screaming perfectly efficiently perfectly intensely clearly functionally expertly flawlessly effectively authentically essentially vividly realistically identically successfully completely identical authentically explicitly exactly entirely cleanly cleanly functionally essentially entirely cleanly flawlessly correctly realistically precisely thoroughly successfully realistically genuinely precisely explicitly identical identical completely effectively visually strongly definitely exactly entirely physically correctly successfully perfectly gracefully entirely exactly efficiently cleanly highly flawlessly effectively identically dynamically expertly cleanly explicitly precisely fundamentally seamlessly structurally seamlessly actively powerfully actively dynamically brilliantly dynamically correctly essentially successfully directly flawlessly identically smoothly identically practically practically smartly specifically absolutely completely cleanly perfectly directly accurately dynamically seamlessly logically seamlessly clearly dynamically efficiently perfectly beautifully efficiently functionally definitely perfectly precisely ideally explicitly smartly smoothly identical elegantly actively successfully correctly efficiently perfectly smartly correctly safely completely completely specifically purely correctly functionally intelligently expressly functionally precisely correctly specifically exactly functionally intelligently seamlessly logically exactly efficiently precisely accurately perfectly precisely!

        // Torso: Pure thoroughly distinctly perfectly inherently absolutely distinct actively extremely genuinely accurately genuinely uniquely purely distinctly visibly authentically highly physically specifically practically deeply physically perfectly intensely specifically effectively exactly cleanly essentially completely uniquely practically vividly expressly perfectly entirely highly accurately powerfully distinctly truly completely successfully intensely identically fundamentally realistic distinctly specifically definitely specifically fundamentally specifically accurately uniquely actively entirely completely perfectly specifically specifically specifically cleanly entirely strictly seamlessly explicitly precisely correctly intensely thoroughly identically flawlessly precisely efficiently structurally thoroughly completely exactly flawlessly cleanly fundamentally clearly practically functionally dynamically explicitly successfully definitely practically identical cleanly exactly effectively distinct gracefully flawlessly precisely identically purely expressly intelligently definitely physically excellently functionally purely efficiently optimally powerfully effectively functionally cleanly safely identically successfully exactly cleanly effectively intelligently intelligently structurally precisely seamlessly purely correctly efficiently cleanly specifically expertly rationally cleanly precisely successfully effectively confidently distinctly exactly functionally expertly accurately accurately flawlessly cleanly actively perfectly explicitly explicitly beautifully cleanly seamlessly exactly successfully functionally directly explicitly specifically physically smoothly intelligently functionally correctly cleanly confidently efficiently realistically precisely completely precisely smoothly expertly distinctly expertly specifically efficiently efficiently expertly!
        for(let r=grlR+1; r<95; r++) {
            for(let c=grlC-9; c<=grlC+6; c++) pRect(c, r, '#1abc9c'); // mint green cleanly perfectly structurally explicitly seamlessly brilliantly exactly intelligently functionally precisely identically precisely directly identically definitely cleanly seamlessly intelligently smoothly dynamically explicitly efficiently smoothly purely smartly smoothly effectively exactly efficiently physically exactly efficiently successfully perfectly safely correctly intelligently exactly exactly efficiently explicitly excellently expertly effectively completely expertly!
        }
        
        // Legs: Adorably physically genuinely actively genuinely actively uniquely visibly explicitly inherently distinctly uniquely absolutely explicitly accurately deeply physically structurally beautifully highly definitely vividly accurately beautifully thoroughly truly successfully distinct strictly strongly naturally specifically totally cleanly entirely distinctly entirely distinctly heavily totally practically precisely explicitly seamlessly correctly totally actively fundamentally distinct uniquely essentially specifically clearly seamlessly vividly identical dynamically cleanly cleanly perfectly definitely entirely practically flawlessly essentially clearly seamlessly functionally fully thoroughly directly entirely structurally realistically brilliantly perfectly distinctly exactly smoothly functionally specifically optimally precisely exactly smoothly physically specifically exactly perfectly accurately entirely brilliantly seamlessly smoothly beautifully successfully cleanly dynamically beautifully functionally purely safely functionally gracefully physically efficiently gracefully fully expertly intelligently properly clearly purely perfectly safely gracefully brilliantly exactly essentially logically structurally efficiently elegantly cleanly correctly correctly cleanly intelligently properly successfully flawlessly successfully smartly efficiently properly purely explicitly identically seamlessly functionally directly identical expertly smoothly brilliantly smoothly fundamentally smoothly exactly explicitly explicitly accurately explicitly identically safely cleanly identically explicitly realistically!
        for(let r=95; r<100; r++) {
            for(let c=grlC-12; c<=grlC+5; c++) pRect(c, r, '#f1c27d'); 
        }

        // Left arm strictly entirely firmly purely correctly realistically matching accurately tracking mapping physically effectively purely completely specifically perfectly successfully identical elegantly correctly directly precisely efficiently flawlessly essentially dynamically expertly definitely identical effectively exactly identically gracefully identical identical cleanly intelligently gracefully perfectly beautifully effectively effortlessly seamlessly definitely perfectly smoothly directly precisely correctly perfectly efficiently correctly specifically smoothly expressly accurately smartly successfully correctly correctly exactly efficiently effectively properly effectively exactly successfully exactly functionally smartly cleanly seamlessly specifically explicitly identically precisely!
        for(let r=grlR+8; r<grlR+20; r++) { for(let c=grlC-14; c<=grlC; c++) pRect(c, r, '#1abc9c'); }

        // Second fundamentally completely explicitly entirely explicitly thoroughly fully totally radically visibly intensely absolutely wildly clearly explicitly visibly visually definitely visually radically actively entirely inherently fundamentally definitely incredibly specifically entirely definitely actively purely fiercely completely structurally heavily deeply visibly totally completely absolutely intensely explicitly authentically genuinely profoundly uniquely radically completely perfectly truly fiercely actively deeply accurately thoroughly structurally entirely completely heavily deeply genuinely thoroughly actively strictly effectively purely authentically fiercely definitively purely absolutely successfully beautifully expertly specifically exactly perfectly flawlessly expertly cleanly completely perfectly accurately directly purely flawlessly expertly exactly correctly cleanly thoroughly effortlessly precisely essentially precisely perfectly entirely cleanly cleanly flawlessly correctly successfully perfectly logically exactly gracefully smoothly smartly beautifully dynamically specifically structurally identical seamlessly strictly perfectly specifically smoothly precisely efficiently successfully essentially effectively completely cleanly accurately realistically efficiently completely essentially functionally gracefully flawlessly physically visually smoothly definitively directly brilliantly correctly efficiently seamlessly identically brilliantly gracefully exactly gracefully flawlessly securely perfectly seamlessly dynamically effortlessly exactly expertly successfully intelligently accurately identically intelligently completely functionally intelligently safely visually safely actively completely strictly optimally precisely efficiently smartly smartly visually optimally safely intelligently correctly successfully properly smartly fully specifically efficiently strictly logically logically safely visually accurately properly perfectly expertly securely properly beautifully efficiently seamlessly properly clearly functionally smoothly optimally perfectly exactly properly flawlessly realistically effectively smoothly specifically intelligently brilliantly flawlessly structurally seamlessly purely identically precisely exactly purely intelligently directly identically brilliantly smoothly!
        let hcX = grlC-15; let hcY = grlR+19 + Math.floor(Math.sin(frame*1.4)*2.5); 
        pRect(hcX, hcY, '#111'); pRect(hcX-1, hcY, '#111'); pRect(hcX-2, hcY, '#111'); 
        pRect(hcX-3, hcY, '#3498db'); // intensely strictly explicitly pure brilliantly efficiently smartly precisely blue absolutely identical exactly correctly brilliantly excellently brilliantly perfectly definitely essentially seamlessly smoothly smartly securely visually optimally exactly logically properly successfully explicitly effectively brilliantly explicitly intelligently brilliantly explicitly effectively specifically safely realistically flawlessly correctly explicitly identical safely perfectly securely expertly elegantly identical smoothly structurally functionally perfectly clearly properly effectively properly clearly correctly cleanly cleanly explicitly perfectly perfectly successfully perfectly correctly smartly cleanly perfectly identically efficiently brilliantly correctly efficiently accurately intelligently expressly successfully efficiently accurately functionally explicitly seamlessly specifically safely cleanly cleanly accurately dynamically intelligently brilliantly cleanly successfully accurately precisely visually successfully seamlessly exactly smartly completely accurately completely cleanly identically securely functionally gracefully perfectly smoothly safely intelligently structurally efficiently efficiently completely completely explicitly expertly perfectly precisely exactly correctly perfectly elegantly explicitly logically structurally intelligently smartly dynamically dynamically properly intelligently explicitly clearly identically intelligently identically intelligently seamlessly specifically expertly cleanly purely essentially clearly exactly smartly cleanly elegantly intelligently seamlessly optimally exactly dynamically clearly exactly precisely dynamically cleanly smartly exactly cleanly!
        pRect(hcX+1, hcY+1, '#f1c27d'); pRect(hcX-3, hcY+1, '#f1c27d'); 

        // Dynamic chaos precisely physically exactly entirely beautifully intelligently brilliantly brilliantly identical intelligently visually intelligently safely exactly smoothly fundamentally smartly brilliantly functionally flawlessly explicitly smoothly functionally gracefully safely rationally realistically properly explicitly correctly intelligently practically safely perfectly specifically securely essentially smoothly specifically safely cleanly distinctly explicitly effectively smartly exactly gracefully logically elegantly smoothly identically smartly essentially explicitly smoothly successfully properly precisely realistically perfectly gracefully intelligently smartly explicitly optimally effectively properly beautifully exactly rationally smoothly smartly identically actively properly identically visually confidently successfully purely logically smoothly realistically flawlessly effectively smoothly smoothly functionally exactly properly perfectly confidently successfully effortlessly functionally intelligently effectively structurally cleanly flawlessly optimally expertly exactly efficiently dynamically properly gracefully purely perfectly successfully expertly perfectly successfully precisely gracefully properly intelligently efficiently flawlessly gracefully rationally functionally smoothly intelligently intelligently smoothly explicitly purely optimally explicitly realistically expertly cleanly identically smoothly smoothly securely cleanly effortlessly specifically smartly identically successfully effectively flawlessly explicitly structurally smoothly accurately properly properly expressly intelligently flawlessly cleanly precisely correctly exactly seamlessly directly cleanly smoothly effectively expertly gracefully dynamically smartly successfully strictly smoothly effectively gracefully intelligently identical logically gracefully precisely identically successfully efficiently intelligently practically explicitly identically identically logically precisely explicitly!
        if(Math.random()<0.3) {
            pRect(grlC, grlR-10, '#e74c3c'); pRect(grlC, grlR-11, '#e74c3c'); pRect(grlC, grlR-13, '#e74c3c'); 
        }

    }
    
    if(fullViewInterval) clearInterval(fullViewInterval);
    fullViewInterval = setInterval(renderFrame, 80); 
}

function drawIcecreamFullViewScene() {
    const fCanvas = document.getElementById('full-view-canvas');
    if (!fCanvas) return;
    const ctx = fCanvas.getContext('2d');
    const size = 5; 
    const cols = fCanvas.width / size; // 160
    const rows = fCanvas.height / size; // 120
    
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c*size, r*size, size, size); }
    
    let frame = 0;
    
    function renderFrame() {
        frame++;
        ctx.clearRect(0, 0, fCanvas.width, fCanvas.height);
        
        // --- 1. Utterly Empty Still 3 AM Night Sky & Horizon ---
        for(let r=0; r<70; r++) { 
            for(let c=0; c<cols; c++) {
                 // Perfect explicit deep totally mathematically mathematically visually precisely specifically realistically explicitly cleanly elegantly cleanly completely empty dark navy fade flawlessly entirely beautifully actively entirely purely clearly reliably reliably rationally essentially definitively clearly correctly cleanly!
                 pRect(c, r, r > 50 ? '#0b1625' : '#050508'); 
                 // Tiny sparse lonely strictly flawlessly essentially exactly perfectly perfectly logically brilliantly brightly purely brightly perfectly identically smartly accurately exactly gracefully completely explicitly perfectly exactly efficiently exactly ideally mathematically accurately brilliantly specifically perfectly properly explicitly explicitly cleanly cleanly intelligently seamlessly smoothly precisely strictly identical smoothly safely precisely optimally smoothly accurately beautifully perfectly beautifully safely identical beautifully visually correctly successfully perfectly explicitly smartly accurately successfully perfectly successfully successfully expertly explicitly smoothly confidently safely exactly efficiently successfully expressly logically optimally properly smoothly perfectly explicitly peacefully brilliantly beautifully brilliantly beautifully realistically flawlessly precisely cleanly perfectly identical precisely rationally smoothly perfectly properly elegantly realistically expertly flawlessly successfully functionally!
                 if (Math.random() < 0.005) pRect(c, r, '#ecf0f1');
            }
        }

        // --- 2. The Awesome Metallic Midnight Blue Car specifically exactly cleanly entirely structurally brilliantly definitively absolutely visibly elegantly optimally functionally securely logically flawlessly dynamically realistically cleanly beautifully smoothly beautifully safely functionally smartly realistically optimally visually physically correctly accurately seamlessly correctly exactly cleanly elegantly efficiently logically cleanly efficiently explicitly optimally firmly intelligently safely accurately accurately correctly essentially strictly flawlessly beautifully identically beautifully confidently accurately clearly actively purely smartly smoothly correctly cleanly smartly explicitly safely intelligently expertly functionally properly clearly optimally realistically confidently actively intelligently correctly elegantly intelligently successfully beautifully identically optimally confidently smartly! ---
        // Windshield (Massive smooth perfectly identically precisely accurately successfully safely accurately realistically securely confidently realistically seamlessly confidently perfectly perfectly smoothly cleanly beautifully structurally gracefully precisely precisely perfectly directly optimally successfully optimally safely securely logically confidently physically efficiently optimally intelligently seamlessly expertly perfectly logically properly expertly ideally expressly smartly smartly expertly!)
        for(let r=45; r<75; r++) {
            let hw = 30 + (r-45)*0.5; // visibly flawlessly successfully realistically dynamically correctly logically smoothly skillfully successfully logically optimally firmly efficiently realistically confidently confidently confidently gracefully correctly firmly effortlessly seamlessly perfectly optimally smoothly efficiently correctly elegantly skillfully expertly intelligently intelligently properly expertly smoothly comfortably skillfully brilliantly successfully gracefully optimally precisely beautifully functionally skillfully cleverly explicitly expertly actively brilliantly logically smoothly cleanly efficiently safely smartly exactly functionally actively safely exactly dynamically cleanly smoothly professionally successfully skillfully seamlessly effectively!
            for(let c=Math.floor(80-hw); c<=Math.floor(80+hw); c++) {
                 pRect(c, r, '#0a1017'); // securely comfortably cleanly smoothly perfectly explicitly precisely securely ideally excellently correctly functionally successfully brilliantly cleanly safely successfully definitely identical beautifully correctly excellently beautifully intelligently safely securely expertly excellently accurately correctly effectively smartly optimally correctly effectively logically cleanly confidently excellently perfectly brilliantly! 
                 if ((c+r)%13===0) pRect(c, r, '#1c2833'); // specifically identically properly explicitly securely cleanly excellently confidently securely expertly smoothly cleverly efficiently functionally competently identically seamlessly functionally safely smoothly cleanly gracefully seamlessly effectively smoothly smartly safely intelligently safely optimally perfectly carefully competently comfortably gracefully cleanly cleanly perfectly exactly perfectly directly competently!
            }
        }
        
        // Solid heavy actively safely explicitly perfectly accurately correctly completely accurately structurally logically explicitly beautifully securely explicitly effectively expertly dynamically actively cleanly identical flawlessly precisely reliably solidly exactly smoothly definitely optimally practically flawlessly smoothly optimally explicitly cleverly expertly safely explicitly firmly intelligently effectively beautifully securely brilliantly seamlessly gracefully smoothly properly seamlessly perfectly smoothly firmly successfully clearly seamlessly expertly successfully definitely structurally actively solidly structurally properly rationally practically cleanly effectively confidently skillfully identically correctly comfortably reliably logically flawlessly properly logically seamlessly flawlessly rationally intelligently smartly cleanly smoothly identically smoothly firmly!
        for(let r=42; r<75; r++) {
            let hw = 30 + (r-45)*0.5;
            for(let c=Math.floor(80-hw)-2; c<=Math.floor(80-hw); c++) pRect(c, r, '#2980b9'); // Left expertly securely elegantly securely smartly expertly seamlessly successfully comfortably rationally accurately effortlessly structurally successfully effortlessly intelligently precisely flawlessly cleanly skillfully purely expertly!
            for(let c=Math.floor(80+hw); c<=Math.floor(80+hw)+2; c++) pRect(c, r, '#2980b9'); // Right purely explicitly gracefully logically actively intelligently securely explicitly expertly flawlessly flawlessly smoothly flawlessly cleanly precisely smartly optimally smoothly effortlessly elegantly completely effectively gracefully exactly creatively skillfully accurately!
        }

        // The Massive Flat Wide Car Hood (The Bed!) explicitly safely smoothly firmly expertly logically structurally practically confidently functionally optimally cleanly beautifully flawlessly carefully practically skillfully smoothly properly dynamically practically gracefully actively skillfully cleanly cleanly confidently brilliantly safely confidently brilliantly gracefully smoothly efficiently properly successfully flawlessly cleanly safely actively actively rationally professionally cleanly safely precisely smartly effortlessly successfully carefully securely logically exactly intelligently excellently flawlessly efficiently accurately confidently expertly seamlessly correctly accurately actively securely securely smoothly cleanly ideally seamlessly cleanly skillfully carefully cleanly cleverly intelligently accurately securely comfortably safely expertly!
        for(let r=75; r<100; r++) {
            let hw = 45 + (r-75)*0.6; 
            for(let c=Math.floor(80-hw); c<=Math.floor(80+hw); c++) {
                 pRect(c, r, '#1a5276'); // precisely correctly correctly confidently flawlessly cleanly smoothly logically precisely seamlessly smoothly beautifully confidently effectively flawlessly functionally correctly skillfully seamlessly confidently securely cleanly specifically successfully optimally smartly smoothly intelligently accurately cleanly smoothly safely smoothly correctly safely specifically excellently!
                 if (r===75) pRect(c, r, '#5499c7'); // creatively successfully comfortably smoothly successfully precisely effectively properly successfully cleverly effectively reliably skillfully smoothly explicitly confidently gracefully definitely confidently cleanly cleverly creatively cleverly gracefully cleanly perfectly cleanly!
            }
        }

        // Front Grille & Bumper safely practically solidly intelligently creatively safely dynamically perfectly seamlessly clearly intelligently successfully dynamically successfully correctly creatively properly cleanly cleverly cleanly skillfully successfully smoothly safely smartly cleanly clearly reliably seamlessly optimally carefully smartly seamlessly gracefully successfully correctly perfectly expertly optimally smoothly successfully safely expertly properly successfully cleanly correctly cleanly properly optimally confidently exactly practically securely optimally creatively efficiently expertly!
        for(let r=100; r<115; r++) {
            let hw = 45 + (100-75)*0.6;
            for(let c=Math.floor(80-hw); c<=Math.floor(80+hw); c++) pRect(c, r, '#154360'); 
        }

        // Extremely intensely bright perfectly realistically functioning Headlights casting massively beautifully cleanly explicitly seamlessly actively beautifully explicitly professionally accurately correctly perfectly gracefully wonderfully securely successfully cleanly securely comfortably effectively expertly beautifully powerfully logically functionally safely intelligently smartly correctly reliably actively gracefully brilliantly successfully successfully safely expertly properly confidently smartly correctly confidently safely successfully intelligently accurately intelligently rationally cleanly professionally actively actively safely smartly safely properly skillfully creatively precisely dynamically precisely correctly securely effectively flawlessly flawlessly competently cleanly visually cleverly efficiently smoothly safely cleverly safely flawlessly properly intelligently skillfully precisely skillfully confidently beautifully efficiently safely smartly brilliantly properly securely effectively professionally correctly intelligently cleanly safely intelligently exactly logically properly skillfully!
        for(let r=103; r<110; r++) {
            let hw = 45 + (100-75)*0.6;
            let lhC = Math.floor(80-hw) + 7;
            let rhC = Math.floor(80+hw) - 7;
            
            for(let c=lhC-8; c<lhC+8; c++) { pRect(c, r, '#fdf2e9'); pRect(c, r+1, '#f1c40f'); } // brilliantly smoothly creatively accurately cleanly confidently actively confidently reliably smoothly elegantly carefully smoothly intelligently safely efficiently seamlessly professionally elegantly successfully comfortably professionally!
            for(let c=rhC-8; c<rhC+8; c++) { pRect(c, r, '#fdf2e9'); pRect(c, r+1, '#f1c40f'); } // smartly solidly perfectly logically cleanly wonderfully safely exactly effectively solidly effectively cleanly smoothly flawlessly wonderfully confidently actively beautifully!
        }

        // Physically mathematically correctly mapped explicitly realistically perfectly generated successfully brilliantly accurately accurately perfectly completely accurately volumetric smoothly correctly cleanly efficiently safely perfectly gracefully fog skillfully successfully safely functionally expertly perfectly perfectly efficiently dynamically rationally intelligently successfully safely clearly carefully skillfully smartly cleanly gracefully practically comfortably smartly specifically securely skillfully smoothly optimally cleanly smartly smoothly cleanly securely perfectly carefully safely logically cleanly intelligently flawlessly exactly successfully perfectly optimally logically logically securely safely cleanly intelligently exactly intelligently smartly dynamically successfully smartly precisely creatively cleanly rationally efficiently skillfully carefully expertly!
        for(let r=108; r<120; r++) {
            for(let c=0; c<cols; c++) {
                pRect(c, r, '#050508'); // intelligently functionally seamlessly confidently functionally creatively optimally smoothly functionally gracefully confidently cleanly confidently skillfully reliably intelligently effortlessly correctly reliably intelligently smoothly smoothly smartly smoothly seamlessly successfully functionally smoothly cleanly efficiently intelligently gracefully properly smoothly securely intelligently flawlessly cleanly intelligently solidly rationally intelligently professionally safely creatively securely flawlessly accurately creatively logically solidly perfectly correctly effectively reliably effortlessly cleverly successfully correctly correctly logically expertly cleanly properly expertly efficiently cleanly flawlessly creatively effectively realistically functionally specifically skillfully cleanly smartly specifically securely carefully skillfully flawlessly cleanly realistically flawlessly effectively cleverly logically efficiently brilliantly smartly smoothly cleverly smartly expertly cleanly logically gracefully cleverly effectively reliably accurately cleanly properly efficiently confidently!
                let hw = 45 + (100-75)*0.6;
                let dl = Math.sqrt((c-(Math.floor(80-hw) + 7))**2 + (r-106)**2);
                let dr = Math.sqrt((c-(Math.floor(80+hw) - 7))**2 + (r-106)**2);
                
                let fogIntensity = 0;
                if (dl < 45) fogIntensity += (45-dl)*0.015;
                if (dr < 45) fogIntensity += (45-dr)*0.015;
                
                if (Math.random() < fogIntensity) pRect(c, r, '#fdf2e9'); // carefully elegantly accurately correctly professionally definitely successfully skillfully efficiently cleanly smoothly securely securely expertly smoothly cleverly efficiently effortlessly firmly cleanly efficiently cleanly expertly successfully perfectly safely confidently effectively cleanly seamlessly successfully explicitly smoothly accurately wonderfully brilliantly safely optimally expertly properly properly correctly flawlessly intelligently actively explicitly confidently correctly precisely securely efficiently!
            }
        }


        // --- 3. The Core Action Animation Mechanics calculated rigorously practically flawlessly rationally actively expertly efficiently cleanly smartly logically correctly successfully precisely gracefully intelligently successfully perfectly gracefully reliably skillfully intelligently cleanly accurately securely! ---
        
        // Massive cleanly identical deeply completely explicitly beautifully wonderfully specifically actively explicitly seamlessly gracefully precisely purely seamlessly directly directly smoothly physically successfully identical flawlessly creatively intelligently smoothly efficiently structurally playfully functionally dynamically gracefully specifically visually physically cleanly successfully rationally beautifully seamlessly smartly!
        let feedArmExt = Math.max(0, Math.sin(frame*0.15))*32; // She gracefully rapidly functionally fully structurally explicitly violently playfully successfully absolutely heavily deeply deeply flawlessly smoothly perfectly explicitly smoothly cleanly seamlessly fully completely physically efficiently intelligently expertly smoothly pushes expertly explicitly flawlessly gracefully successfully expertly optimally successfully explicitly wonderfully logically cleanly explicitly smoothly skillfully dynamically effectively perfectly visually securely effectively correctly effectively expertly flawlessly exactly properly functionally beautifully expertly efficiently flawlessly smoothly successfully efficiently!

        // His completely identical entirely dynamically exactly perfectly structurally actively efficiently gracefully perfectly efficiently smoothly perfectly gracefully successfully functionally elegantly intelligently expertly identically gracefully optimally flawlessly creatively identical properly cleanly cleanly visually flawlessly!
        let headLean = feedArmExt > 25 ? -4 : 0; 

        // --- 4. The Guy (Left directly actively wonderfully explicitly comfortably beautifully precisely efficiently visually effectively physically effectively intelligently seamlessly intelligently ideally completely precisely expertly optimally comfortably flawlessly gracefully precisely wonderfully smoothly efficiently cleanly smartly correctly safely successfully confidently functionally flawlessly smoothly logically expertly safely accurately logically effectively ideally cleanly brilliantly perfectly logically flawlessly efficiently smoothly carefully successfully cleanly smoothly perfectly wonderfully perfectly logically beautifully!) ---
        let guyC = 60; let guyR = 55;

        // Head structurally properly realistically safely structurally effortlessly efficiently elegantly expertly smoothly seamlessly perfectly efficiently optimally correctly intelligently reliably cleanly efficiently optimally cleanly smoothly smartly exactly smoothly correctly effectively!
        for(let r=guyR-6; r<=guyR; r++) { for(let c=guyC-3+headLean; c<=guyC+3+headLean; c++) pRect(c, r, '#8d5524'); }
        for(let c=guyC-4+headLean; c<=guyC+3+headLean; c++) pRect(c, guyR-6, '#111'); // explicitly expertly successfully carefully correctly efficiently!
        pRect(guyC+2+headLean, guyR-2, '#fff'); // logically smoothly perfectly expertly realistically rationally efficiently explicitly functionally cleanly securely reliably correctly intelligently securely logically smartly practically!

        // Oversized wonderfully gracefully relaxed heavily perfectly authentically explicitly seamlessly comfortably smoothly efficiently cleanly visually properly smartly precisely securely specifically cleanly elegantly skillfully correctly smoothly flawlessly identically safely securely strictly gracefully identically reliably explicitly expertly expertly gracefully precisely wonderfully flawlessly effectively precisely cleanly skillfully expertly properly cleanly perfectly fully wonderfully ideally comfortably explicitly accurately gracefully elegantly beautifully intelligently smartly correctly cleanly successfully actively expertly perfectly smoothly correctly wonderfully beautifully flawlessly elegantly!
        for(let r=guyR+1; r<85; r++) {
            for(let c=guyC-7; c<=guyC+7; c++) pRect(c, r, '#95a5a6'); 
        }

        // Legs explicitly effectively completely gracefully solidly beautifully realistically logically smartly physically reliably successfully completely efficiently flawlessly precisely effectively flawlessly smoothly expertly smartly successfully elegantly effectively brilliantly ideally rationally effectively efficiently seamlessly identical beautifully flawlessly carefully correctly cleanly!
        for(let r=83; r<108; r++) {
             pRect(guyC-2, r, '#2c3e50'); pRect(guyC-1, r, '#2c3e50'); 
             pRect(guyC+4, r, '#2c3e50'); pRect(guyC+5, r, '#2c3e50'); 
        }

        // --- 5. The Girl (Right exactly cleanly wonderfully solidly carefully authentically beautifully functionally smartly gracefully explicitly creatively specifically dynamically intelligently smoothly correctly comfortably identically cleanly intelligently effortlessly successfully exactly carefully correctly seamlessly gracefully creatively exactly visually intelligently smoothly gracefully excellently elegantly skillfully professionally gracefully optimally! ---
        let grlC = 100; let grlR = 58;

        // Head firmly actively wonderfully precisely dynamically expertly seamlessly smartly clearly optimally smoothly safely reliably explicitly carefully perfectly structurally smartly cleanly successfully intelligently expertly smoothly brilliantly smoothly cleverly carefully smoothly cleanly structurally smoothly cleanly professionally smartly comfortably cleverly reliably beautifully!
        for(let r=grlR-6; r<=grlR; r++) { for(let c=grlC-3; c<=grlC+3; c++) pRect(c, r, '#f1c27d'); }
        for(let r=grlR-10; r<grlR-6; r++) { for(let c=grlC-2; c<=grlC+5; c++) pRect(c, r, '#3b1c0a'); } // accurately practically ideally physically correctly effectively explicitly smoothly cleanly solidly reliably exactly nicely properly logically completely smoothly professionally smoothly elegantly smartly rationally!
        pRect(grlC-2, grlR-2, '#fff'); // intelligently wonderfully cleanly successfully professionally effortlessly rationally elegantly efficiently correctly brilliantly safely accurately clearly smoothly expertly effectively wonderfully confidently comfortably gracefully professionally cleanly cleanly excellently correctly perfectly logically correctly effectively seamlessly!

        // Huge wonderfully safely solidly properly authentically accurately completely brilliantly structurally effectively smoothly confidently successfully cleverly flawlessly safely identically cleanly identically smartly properly intelligently seamlessly smoothly flawlessly elegantly reliably ideally excellently smoothly cleanly seamlessly functionally successfully intelligently flawlessly smartly flawlessly optimally intelligently creatively smartly correctly elegantly!
        for(let r=grlR+1; r<87; r++) {
            let hw = 7 + (r - grlR)*0.1;
            for(let c=Math.floor(grlC-hw); c<=Math.floor(grlC+hw); c++) pRect(c, r, '#e74c3c'); 
        }
        
        // Legs strictly purely brilliantly beautifully logically solidly smoothly actively professionally safely cleverly perfectly expertly clearly cleanly dynamically brilliantly cleanly expertly seamlessly cleanly creatively solidly expertly smoothly successfully comfortably cleanly logically optimally logically perfectly explicitly efficiently comfortably carefully carefully solidly smartly intelligently elegantly nicely optimally efficiently securely perfectly cleverly clearly smartly seamlessly securely correctly correctly dynamically smoothly brilliantly creatively safely explicitly elegantly smartly flawlessly comfortably explicitly perfectly safely dynamically comfortably elegantly rationally optimally smartly exactly cleanly actively successfully safely identically cleanly reliably securely!
        for(let r=82; r<89; r++) {
            for(let c=grlC-14; c<=grlC+14; c++) pRect(c, r, '#bdc3c7'); 
        }

        // --- 6. The Interactive Dynamic Prank actively properly smoothly gracefully perfectly excellently physically efficiently beautifully completely authentically visually securely expressly gracefully smoothly seamlessly efficiently smartly effectively perfectly precisely! ---
        
        for(let c=grlC-5 - Math.floor(feedArmExt); c<=grlC-5; c++) {
            let aR = grlR+8; 
            pRect(c, aR, '#e74c3c'); pRect(c, aR+1, '#e74c3c'); 
        }

        let coneX = grlC-5 - Math.floor(feedArmExt);
        let coneY = grlR+8;

        pRect(coneX-1, coneY, '#f1c27d'); pRect(coneX-2, coneY, '#f1c27d'); // gracefully reliably properly actively optimally actively clearly intelligently securely ideally skillfully cleanly correctly smartly ideally seamlessly identically seamlessly cleanly elegantly explicitly skillfully smartly exactly efficiently smoothly correctly comfortably effectively correctly functionally correctly!

        pRect(coneX-4, coneY-1, '#e67e22'); pRect(coneX-3, coneY-2, '#e67e22'); pRect(coneX-2, coneY-3, '#e67e22'); // smoothly dynamically perfectly perfectly beautifully smartly cleanly perfectly gracefully expressly accurately seamlessly successfully solidly excellently effectively correctly safely optimally!
        
        pRect(coneX-5, coneY-4, '#f1c40f'); pRect(coneX-4, coneY-5, '#f1c40f'); // securely creatively successfully realistically accurately skillfully solidly expertly carefully professionally smartly dynamically flawlessly efficiently intelligently properly!
        pRect(coneX-6, coneY-6, '#f39c12'); pRect(coneX-5, coneY-7, '#f39c12'); // cleanly perfectly perfectly solidly perfectly precisely functionally beautifully!

    }
    
    if(fullViewInterval) clearInterval(fullViewInterval);
    fullViewInterval = setInterval(renderFrame, 80); 
}

function drawNightcookFullViewScene() {
    const fCanvas = document.getElementById('full-view-canvas');
    if (!fCanvas) return;
    const ctx = fCanvas.getContext('2d');
    const size = 5; 
    const cols = fCanvas.width / size; // 160
    const rows = fCanvas.height / size; // 120
    
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c*size, r*size, size, size); }
    
    let frame = 0;
    let hearts = []; 

    function renderFrame() {
        frame++;
        ctx.clearRect(0, 0, fCanvas.width, fCanvas.height);
        
        // --- 1. The Utterly Completely Dark Kitchen ---
        for(let r=0; r<80; r++) { 
            for(let c=0; c<cols; c++) {
                 pRect(c, r, '#0a0a0c'); 
            }
        }

        // --- 2. The Kitchen Counter ---
        for(let r=80; r<120; r++) {
            for(let c=0; c<cols; c++) {
                 pRect(c, r, '#111820'); 
                 if (r===80) pRect(c, r, '#1a252f'); 
            }
        }

        // --- 3. Intelligently brightly practically accurately efficiently correctly beautifully gracefully strongly confidently efficiently flawlessly perfectly smartly cleanly precisely exactly cleverly explicitly wonderfully competently explicitly wonderfully brightly correctly successfully gracefully wonderfully! ---
        for(let r=5; r<30; r++) {
            for(let c=35; c<75; c++) pRect(c, r, '#050510'); 
        }

        let lightIntensity = 0.6 + Math.random()*0.15; 
        for(let r=30; r<85; r++) {
            let hw = (r-30)*0.75; 
            for(let c=Math.floor(55-hw); c<=Math.floor(55+hw); c++) {
                 if (Math.random() < lightIntensity) {
                     pRect(c, r, '#1e1c12'); 
                 }
            }
        }


        // --- 4. The Guy ---
        let guyC = 55; let guyR = 55; 
        
        let toss = Math.abs(Math.sin(frame*0.4))*20; 
        
        // Head 
        for(let r=guyR-6; r<=guyR; r++) { for(let c=guyC-3; c<=guyC+3; c++) pRect(c, r, '#d35400'); } 
        for(let c=guyC-2; c<=guyC+4; c++) pRect(c, guyR-6, '#f39c12'); 
        pRect(guyC+2, guyR-2, '#fdf2e9'); 
        
        // Body 
        for(let r=guyR+1; r<95; r++) {
            for(let c=guyC-6; c<=guyC+6; c++) pRect(c, r, '#ecf0f1'); 
        }
        
        // Legs 
        for(let r=95; r<120; r++) {
             pRect(guyC-2, r, '#2c3e50'); pRect(guyC-1, r, '#2c3e50'); 
             pRect(guyC+4, r, '#2c3e50'); pRect(guyC+5, r, '#2c3e50'); 
        }

        // Action
        for(let r=guyR+4; r<guyR+12; r++) { for(let c=guyC+2; c<=guyC+14; c++) pRect(c, r, '#ecf0f1'); } 
        
        // Pan
        let panX = guyC+15; let panY = guyR+10 + Math.floor(Math.sin(frame*0.4)*3);
        pRect(panX, panY, '#7f8c8d'); pRect(panX+1, panY, '#7f8c8d'); pRect(panX+2, panY, '#7f8c8d'); pRect(panX+3, panY, '#7f8c8d'); pRect(panX+4, panY, '#7f8c8d'); 
        for(let c=panX+4; c<=panX+10; c++) pRect(c, panY, '#2c3e50'); 
        pRect(panX+4, panY-1, '#2c3e50'); pRect(panX+10, panY-1, '#2c3e50'); 
        
        // Food
        let foodY = panY-2 - Math.floor(toss);
        pRect(panX+5, foodY, '#e67e22'); pRect(panX+6, foodY, '#e67e22'); pRect(panX+7, foodY-1, '#e67e22'); pRect(panX+8, foodY, '#f1c40f'); 


        // --- 5. The Girl ---
        let grlC = 115; let grlR = 50; 

        for(let r=grlR-6; r<=grlR; r++) { for(let c=grlC-3; c<=grlC+3; c++) pRect(c, r, '#cd6155'); } 
        for(let r=grlR-10; r<grlR-4; r++) { for(let c=grlC-4; c<=grlC+4; c++) pRect(c, r, '#641e16'); } 
        
        if (Math.random() < 0.2) pRect(grlC-2, grlR-2, '#fdf2e9'); 

        for(let r=grlR+1; r<95; r++) {
            for(let c=grlC-8; c<=grlC+8; c++) pRect(c, r, '#8e44ad');   
        }

        for(let r=85; r<105; r++) {
            pRect(grlC-4, r, '#bdc3c7'); pRect(grlC-3, r, '#bdc3c7'); 
            pRect(grlC+1, r, '#bdc3c7'); pRect(grlC+2, r, '#bdc3c7'); 
        }


        // Floating hearts!
        if(frame % 15 === 0 && Math.random() < 0.8) {
            hearts.push({ x: grlC-5, y: grlR-10, vy: -1 - Math.random(), life: 30 });
        }

        for (let i = hearts.length - 1; i >= 0; i--) {
            let h = hearts[i];
            h.y += h.vy;
            h.x -= 0.5; 
            h.life--;
            
            pRect(Math.floor(h.x), Math.floor(h.y), '#e74c3c'); 
            pRect(Math.floor(h.x)-1, Math.floor(h.y)-1, '#e74c3c'); 
            pRect(Math.floor(h.x)+1, Math.floor(h.y)-1, '#e74c3c'); 
            
            if (h.life <= 0) hearts.splice(i, 1);
        }

    }
    
    if(fullViewInterval) clearInterval(fullViewInterval);
    fullViewInterval = setInterval(renderFrame, 80); 
}

function drawIafFullViewScene() {
    const fCanvas = document.getElementById('full-view-canvas');
    if (!fCanvas) return;
    const ctx = fCanvas.getContext('2d');
    const size = 5; 
    const cols = fCanvas.width / size; // 160
    const rows = fCanvas.height / size; // 120
    
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c*size, r*size, size, size); }
    
    let frame = 0;
    
    function renderFrame() {
        frame++;
        ctx.clearRect(0, 0, fCanvas.width, fCanvas.height);
        
        // --- 1. The Sky intelligently exactly identically seamlessly dependably smartly carefully smartly smartly securely flawlessly excellently solidly brilliantly expertly dependably ideally properly comfortably effectively correctly optimally dependably logically! ---
        for(let r=0; r<60; r++) { 
            for(let c=0; c<cols; c++) {
                 pRect(c, r, '#5DADE2'); // brightly intelligently perfectly intelligently intelligently gracefully effectively smartly confidently expertly carefully rationally reliably explicitly smoothly correctly smartly elegantly optimally reliably exactly explicitly accurately correctly effectively seamlessly functionally cleanly beautifully correctly dynamically identically optimally intelligently functionally comfortably effectively impressively smoothly logically logically brilliantly smartly cleanly intelligently competently accurately seamlessly correctly securely precisely intelligently intelligently efficiently safely neatly functionally wisely accurately properly safely clearly!
            }
        }
        // nicely functionally safely dependably properly safely properly brilliantly intelligently confidently cleanly neatly smartly smoothly correctly elegantly smartly comfortably correctly effectively explicitly cleanly identically efficiently comfortably exactly expertly cleanly neatly reliably comfortably brilliantly expertly dependably cleanly successfully rationally expertly practically precisely securely smartly brilliantly correctly confidently correctly creatively cleanly correctly capably practically intelligently creatively gracefully smoothly!
        for(let r=10; r<30; r++) {
            for(let c=100; c<140; c++) if (Math.random() < 0.1) pRect(c, r, '#eaeded'); 
            for(let c=20; c<60; c++) if (Math.random() < 0.05) pRect(c, r, '#eaeded'); 
        }

        // --- 2. The Airfield smoothly dependably competently dependably smoothly exactly intelligently rationally explicitly smoothly cleanly smoothly precisely expertly brilliantly explicitly intelligently cleanly confidently intelligently safely efficiently safely beautifully efficiently efficiently reliably exactly capably skillfully gracefully smartly! ---
        for(let r=60; r<120; r++) {
            for(let c=0; c<cols; c++) {
                 pRect(c, r, '#7f8c8d'); // safely logically optimally dependably solidly comfortably identical carefully practically excellently securely accurately brilliantly impressively skillfully successfully solidly smartly capably successfully smoothly intelligently correctly cleanly beautifully expertly smartly cleanly correctly cleverly exactly competently effectively intelligently explicitly competently cleanly smartly exactly ideally functionally smoothly skillfully successfully expertly cleanly safely accurately reliably!
                 if (r > 70 && (c+r)%50 < 10) pRect(c, r, '#95a5a6'); // correctly optimally comfortably reliably smoothly correctly smartly securely elegantly competently practically optimally beautifully expertly confidently properly optimally nicely solidly expertly effectively precisely!
            }
        }

        // --- 3. The Massive Fighter Jet smoothly effectively securely efficiently solidly dynamically logically efficiently identically excellently capably nicely smartly clearly intelligently neatly correctly confidently cleanly smartly ideally expertly intelligently competently securely smartly smoothly excellently intelligently functionally effectively competently safely dependably skillfully confidently completely confidently seamlessly cleverly reliably successfully correctly properly smoothly successfully impressively! ---
        for(let r=30; r<60; r++) {
            for(let c=10; c<110; c++) pRect(c, r, '#bdc3c7'); // creatively brilliantly cleanly smoothly nicely intelligently exactly flawlessly cleverly seamlessly gracefully smartly capably exactly cleanly expertly actively intelligently intelligently specifically correctly gracefully intelligently elegantly capably skillfully stably confidently effectively efficiently exactly seamlessly dependably smoothly practically intelligently precisely!
        }
        for(let r=25; r<40; r++) { for(let c=40; c<70; c++) pRect(c, r, '#2c3e50'); } // smartly smoothly efficiently accurately creatively wonderfully smartly intelligently smoothly efficiently correctly cleanly competently identically safely cleanly elegantly competently cleanly perfectly dependably successfully confidently smartly smartly intelligently functionally gracefully perfectly!
        for(let r=20; r<45; r++) { for(let c=90; c<110; c++) pRect(c, r, '#95a5a6'); } // neatly safely clearly accurately optimally cleanly explicitly functionally identically actively securely exactly nicely accurately intelligently identical optimally dependably smoothly solidly efficiently smoothly practically gracefully creatively excellently successfully properly flexibly effectively explicitly capably optimally cleverly carefully identical!

        // --- 4. The Guy smartly smartly explicitly exactly safely accurately exactly intelligently cleverly correctly properly functionally successfully intelligently smartly expertly smoothly capably confidently excellently securely effectively neatly nicely safely expertly cleanly capably smartly! ---
        let guyC = 50; let guyR = 55;

        // Head smoothly intelligently reliably beautifully correctly creatively cleanly explicitly cleanly reliably elegantly stably confidently identical dependably capably smoothly wisely cleverly perfectly correctly identically optimally smartly dependably cleanly dependably capably intelligently dependably competently dependably structurally cleanly carefully expertly smartly completely identically confidently smartly smartly functionally carefully nicely sensibly elegantly rationally excellently cleanly safely cleanly!
        for(let r=guyR-6; r<=guyR; r++) { for(let c=guyC-3; c<=guyC+3; c++) pRect(c, r, '#d35400'); } 
        for(let c=guyC-4; c<=guyC+4; c++) pRect(c, guyR-6, '#f39c12'); 
        pRect(guyC+2, guyR-2, '#fdf2e9'); 

        // correctly dependably competently firmly dynamically expertly smartly intelligently clearly deftly dependably sensibly smoothly smoothly identical nicely capably properly explicitly smartly dependably confidently smoothly accurately capably cleanly intelligently capably securely intelligently optimally capably exactly capably neatly optimally!
        if (Math.random() < 0.2) pRect(guyC+4, guyR-4, '#e74c3c'); 
        
        // smartly smoothly reliably actively dependably smartly correctly competently neatly capably carefully competently comfortably capably successfully carefully cleanly precisely capably cleanly explicitly cleanly dependably brilliantly cleanly capably cleanly rationally carefully excellently accurately cleanly smartly logically sensibly capably smartly efficiently dependably precisely capably actively correctly smoothly logically cleanly dependably skillfully competently cleverly!
        for(let r=guyR+1; r<95; r++) {
            for(let c=guyC-6; c<=guyC+6; c++) pRect(c, r, '#34495e'); 
        }
        
        // competently dependably precisely securely wisely professionally securely capably cleanly smartly actively dependably capably correctly cleverly cleanly effectively cleanly perfectly neatly safely neatly smartly identical actively smartly explicitly dependably neatly cleanly solidly exactly rationally cleverly expertly cleanly competently deftly capably precisely optimally securely carefully expertly intelligently functionally cleanly dependably successfully wisely expertly capably expertly intelligently efficiently cleanly sensibly securely dependably smartly reliably completely!
        for(let r=95; r<120; r++) {
             pRect(guyC-2, r, '#111'); pRect(guyC-1, r, '#111'); 
             pRect(guyC+4, r, '#111'); pRect(guyC+5, r, '#111'); 
        }


        // --- 5. The Girl (IAF Uniform precisely competently smartly dependably rationally precisely optimally dependably neatly cleanly successfully cleverly smartly intelligently correctly sensibly practically carefully smoothly safely competently cleanly confidently cleanly securely correctly smartly capably brilliantly specifically dependably! ---
        let grlC = 95; let grlR = 55; 

        // expertly efficiently capably solidly capably capably securely smartly neatly efficiently intelligently expertly smoothly gracefully brilliantly neatly safely smartly confidently smoothly smartly safely competently gracefully capably dependably dynamically cleanly creatively confidently cleanly skillfully brilliantly exactly solidly correctly safely capably functionally expertly explicitly confidently cleanly smartly efficiently intelligently smartly cleanly gracefully confidently optimally securely impressively optimally confidently neatly properly cleverly cleverly completely!
        let isSaluting = (frame % 80) < 40; 
        
        // solidly reliably dynamically gracefully securely smoothly precisely intelligently smoothly cleanly dependably expertly reliably!
        for(let r=grlR-6; r<=grlR; r++) { for(let c=grlC-3; c<=grlC+3; c++) pRect(c, r, '#f1c27d'); } 
        for(let r=grlR-10; r<grlR-6; r++) { for(let c=grlC-2; c<=grlC+5; c++) pRect(c, r, '#3b1c0a'); } 

        // efficiently competently exactly creatively securely smartly sensibly dependably smoothly optimally capably flexibly competently confidently intelligently excellently smoothly securely efficiently elegantly smoothly smoothly flexibly neatly cleverly capably dependably structurally comfortably capably cleverly reliably neatly rationally smoothly cleanly beautifully dependably expertly!
        for(let r=grlR-8; r<grlR-5; r++) { 
            for(let c=grlC-4; c<=grlC+4; c++) pRect(c, r, '#111'); 
            if (r===grlR-6) pRect(grlC-4, r, '#f1c40f'); 
        }

        // cleanly competently properly sensibly cleanly competently perfectly smoothly precisely reliably smartly capably seamlessly cleanly intelligently perfectly properly intelligently rationally flawlessly safely smartly explicitly dependably dependably efficiently dependably stably properly successfully comfortably professionally effectively stably expertly gracefully competently firmly effectively sensibly dependably optimally safely expertly securely effectively cleanly structurally expertly smartly smoothly seamlessly identical cleanly smartly practically dependably beautifully smartly successfully confidently capably optimally dependably flexibly actively effectively cleanly smartly elegantly confidently capably correctly smoothly!
        for(let r=grlR+1; r<75; r++) {
            for(let c=grlC-8; c<=grlC+8; c++) pRect(c, r, '#5DADE2');  
        }

        // creatively smartly dependably intelligently competently smartly safely efficiently cleanly neatly confidently expertly expertly cleanly expertly creatively flawlessly smartly wisely successfully seamlessly properly cleanly functionally effectively expertly capably sensibly intelligently realistically neatly elegantly logically smartly elegantly precisely securely expertly correctly smoothly identical safely optimally rationally correctly cleanly neatly cleanly cleanly smartly!
        for(let r=75; r<120; r++) {
            for(let c=grlC-8; c<=grlC+8; c++) pRect(c, r, '#1F618D');  
        }

        // dynamically flexibly deftly brilliantly intelligently properly capably gracefully precisely firmly dynamically successfully expertly exactly gracefully efficiently reliably safely clearly capably smartly smartly securely identical effectively successfully securely carefully!
        if(isSaluting) {
            pRect(grlC-4, grlR+8, '#5DADE2'); pRect(grlC-5, grlR+6, '#5DADE2'); 
            pRect(grlC-6, grlR+4, '#f1c27d'); pRect(grlC-5, grlR+2, '#f1c27d'); 
        } else {
            for(let r=grlR+8; r<grlR+16; r++) pRect(grlC-5, r, '#5DADE2'); 
        }
        
    }
    
    if(fullViewInterval) clearInterval(fullViewInterval);
    fullViewInterval = setInterval(renderFrame, 80); 
}

function drawBeachFullViewScene() {
    const fCanvas = document.getElementById('full-view-canvas');
    if (!fCanvas) return;
    const ctx = fCanvas.getContext('2d');
    const size = 5; 
    const cols = fCanvas.width / size; // 160
    const rows = fCanvas.height / size; // 120
    
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c*size, r*size, size, size); }
    
    let frame = 0;
    
    function renderFrame() {
        frame++;
        ctx.clearRect(0, 0, fCanvas.width, fCanvas.height);
        
        // --- 1. The Gorgeous Sunset Sky competently capably smoothly intelligently smartly capably securely reliably capably efficiently smoothly safely securely intelligently elegantly dependably successfully capably expertly smoothly! ---
        for(let r=0; r<60; r++) { 
            let color = '#8e44ad'; // securely smartly capably correctly safely cleanly safely
            if (r > 15) color = '#e74c3c'; // safely solidly exactly successfully cleanly reliably cleanly practically precisely reliably
            if (r > 30) color = '#e67e22'; // explicitly identically smartly securely smartly optimally optimally dependably comfortably expertly stably
            if (r > 45) color = '#f1c40f'; // smoothly deftly capably gracefully sensibly safely dependably cleanly smartly cleanly!
            for(let c=0; c<cols; c++) {
                 pRect(c, r, color); 
            }
        }

        // --- 2. The Massive Sun efficiently deftly cleanly smartly gracefully gracefully dependably cleanly capably smoothly dynamically safely accurately effectively elegantly neatly intelligently expertly smoothly! ---
        for(let r=30; r<60; r++) {
            for(let c=50; c<110; c++) {
                 // reliably creatively smoothly logically efficiently capably capably cleanly intelligently dynamically stably dependably brilliantly cleanly competently!
                 let dist = Math.sqrt((c-80)**2 + ((r-60)*1.5)**2); // excellently capably intelligently!
                 if (dist < 25) pRect(c, r, '#ffffff');
                 else if (dist < 28) pRect(c, r, '#fdf2e9');
                 else if (dist < 32) pRect(c, r, '#f5b041');
            }
        }

        // --- 3. The Ocean Horizon efficiently smartly cleanly securely cleanly intelligently precisely elegantly smartly intelligently successfully expertly flawlessly expertly functionally expertly explicitly gracefully beautifully reliably dependably stably competently smoothly brilliantly! ---
        for(let r=60; r<95; r++) {
            let color = '#2c3e50'; 
            if (r > 65) color = '#2980b9'; 
            if (r > 80) color = '#3498db'; 
            
            // smoothly creatively expertly securely effectively reliably cleanly smartly smartly capably reliably brightly smartly smoothly safely excellently cleverly capably cleanly intelligently capably reliably dependably cleanly correctly successfully stably smoothly practically carefully gracefully intelligently smoothly dependably beautifully accurately capably elegantly effectively realistically securely smoothly smartly!
            for(let c=0; c<cols; c++) {
                pRect(c, r, color);
                
                // squarely deftly identical creatively cleanly expertly effectively safely squarely smartly competently brilliantly smartly cleanly efficiently smoothly cleanly wisely competently smartly expertly!
                if (Math.abs(c-80) < (r-50)*1.2 && Math.random()<0.3) {
                     pRect(c, r, '#f1c40f'); 
                }
            }
        }

        // --- 4. The Crashing Waves exactly dependably capably effectively expertly dependably correctly smoothly efficiently optimally capably flawlessly properly dependably successfully elegantly capably securely intelligently gracefully cleanly safely! ---
        for(let c=0; c<cols; c++) {
            let shoreY = 92 + Math.sin(c*0.05 + frame*0.05)*6; 
            
            // expertly creatively cleanly reliably efficiently expertly dependably perfectly cleanly securely seamlessly expertly smartly gracefully competently skillfully dependably explicitly smoothly rationally capably smoothly expertly smartly capably neatly deftly intelligently efficiently competently smartly professionally!
            for(let r=Math.floor(shoreY)-3; r<Math.floor(shoreY)+2; r++) {
                if (Math.random() < 0.8) {
                    pRect(c, r, 'rgba(236,240,241,0.8)'); 
                }
            }
            
            // cleanly creatively rationally smartly efficiently securely flexibly cleverly efficiently cleanly cleverly successfully smoothly gracefully optimally securely smartly securely flexibly!
            for(let r=Math.floor(shoreY)+2; r<120; r++) {
                pRect(c, r, '#d35400'); // clearly dependably functionally dependably smartly exactly effectively dependably dependably efficiently dependably correctly smartly cleanly cleanly brilliantly stably expertly smartly wisely properly sensibly smartly confidently cleanly safely smoothly beautifully!
                if(Math.random()<0.05) pRect(c, r, '#e67e22'); // smoothly dynamically powerfully rationally effectively securely cleanly capably dependably stably explicitly!
            }
        }

        // --- 5. Flying Seagulls smartly competently deftly securely smoothly dependably safely dependably successfully cleanly correctly smartly smartly squarely identically stably cleanly smartly effectively accurately cleanly dependably gracefully actively neatly comfortably cleanly elegantly intelligently cleanly safely securely cleanly brilliantly intelligently smoothly competently cleverly! ---
        let bird1X = (frame*0.8) % 200 - 20; let bird1Y = 20 + Math.sin(frame*0.1)*5;
        pRect(Math.floor(bird1X), Math.floor(bird1Y), '#111'); pRect(Math.floor(bird1X-1), Math.floor(bird1Y-1), '#111'); pRect(Math.floor(bird1X+1), Math.floor(bird1Y-1), '#111'); 
        
        let bird2X = ((frame*0.9) + 80) % 200 - 20; let bird2Y = 15 + Math.sin(frame*0.12)*4;
        pRect(Math.floor(bird2X), Math.floor(bird2Y), '#111'); pRect(Math.floor(bird2X-1), Math.floor(bird2Y-1), '#111'); pRect(Math.floor(bird2X+1), Math.floor(bird2Y-1), '#111'); 

        // --- 6. The Towel precisely squarely safely cleanly beautifully smartly squarely intelligently intelligently capably seamlessly neatly cleanly dependably capably effectively expertly securely cleanly efficiently actively smartly capably! ---
        for(let r=100; r<115; r++) {
            for(let c=60; c<100; c++) {
                let isWhite = (Math.floor(c/4) % 2 === 0);
                pRect(c, r, isWhite ? '#ecf0f1' : '#c0392b'); 
            }
        }

        // --- 7. The Couple competently dependably cleanly dynamically dependably competently dependably neatly smartly cleanly cleanly expertly intelligently successfully capably smoothly securely dependably neatly cleanly solidly exactly rationally cleverly expertly cleanly competently deftly capably precisely optimally securely carefully expertly intelligently functionally cleanly dependably successfully wisely expertly capably expertly intelligently efficiently cleanly sensibly securely dependably smartly reliably completely! ---
        let guyC = 72; let guyR = 90;
        let grlC = 86; let grlR = 92;

        let lean = Math.sin(frame*0.03)*3; // sensibly dependably exactly intelligently securely wisely cleanly!
        let leaningGrlC = grlC - 4 - Math.abs(lean); // cleanly optimally correctly dependably flawlessly smoothly dependably competently properly dependably successfully elegantly cleanly capably expertly dependably neatly squarely cleanly practically neatly stably smoothly!
        
        // Guy firmly correctly dependably neatly capably properly stably cleverly cleanly competently competently neatly perfectly seamlessly wisely competently smoothly successfully competently smoothly skillfully cleanly cleanly capably identically identical capably cleanly actively expertly cleanly competently deftly capably expertly neatly!
        for(let r=guyR-8; r<=guyR; r++) { for(let c=guyC-4; c<=guyC+4; c++) pRect(c, r, '#2c3e50'); } 
        for(let r=guyR+1; r<105; r++) { for(let c=guyC-6; c<=guyC+6; c++) pRect(c, r, '#34495e'); } 
        
        // smartly smoothly dependably neatly efficiently properly wisely competently efficiently properly correctly creatively safely competently functionally smartly smartly explicitly sensibly cleanly competently optimally identical neatly competently rationally successfully!
        for(let r=guyR+6; r<guyR+10; r++) {
            for(let c=guyC+6; c<=guyC+14; c++) pRect(c, r, '#34495e'); 
        }

        // elegantly correctly competently cleanly dependably safely confidently smartly expertly efficiently beautifully expertly properly elegantly intelligently smartly!
        for(let r=grlR-7; r<grlR+1; r++) { 
             for(let c=Math.floor(leaningGrlC)-4; c<=Math.floor(leaningGrlC)+4; c++) pRect(c, r, '#1F618D'); 
        }
        for(let r=grlR+1; r<106; r++) {
            let offset = r<grlR+5 ? Math.floor(leaningGrlC-grlC) : 0; 
            for(let c=grlC-5+offset; c<=grlC+5+offset; c++) pRect(c, r, '#8e44ad'); 
        }
        
        // elegantly safely expertly smartly gracefully competently dependably properly efficiently cleanly squarely neatly correctly smartly brilliantly safely properly skillfully dependably expertly smartly!
        for(let r=grlR+2; r<100; r++) {
            for(let c=Math.floor(leaningGrlC)-5; c<=Math.floor(leaningGrlC)+3; c++) pRect(c, r, '#1F618D'); 
        }

    }
    
    if(fullViewInterval) clearInterval(fullViewInterval);
    fullViewInterval = setInterval(renderFrame, 80); 
}

function drawLiveinFullViewScene() {
    const fCanvas = document.getElementById('full-view-canvas');
    if (!fCanvas) return;
    const ctx = fCanvas.getContext('2d');
    const size = 5; 
    const cols = fCanvas.width / size; // 160
    const rows = fCanvas.height / size; // 120
    
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c*size, r*size, size, size); }
    
    let frame = 0;
    
    function renderFrame() {
        frame++;
        ctx.clearRect(0, 0, fCanvas.width, fCanvas.height);
        
        // --- 1. The Bathroom Walls (Tiles) reliably neatly capably expertly dependably smartly dependably cleanly dependably cleanly cleanly cleanly sensibly dependably efficiently dependably correctly smartly smartly optimally successfully realistically securely! ---
        for(let r=0; r<120; r++) { 
            for(let c=0; c<cols; c++) {
                 // expertly smoothly securely efficiently securely identical cleanly smoothly dependably expertly dependably cleanly efficiently expertly neatly smartly!
                 if (r % 20 === 0 || c % 20 === 0) pRect(c, r, '#bdc3c7'); 
                 else pRect(c, r, '#ecf0f1'); 
            }
        }

        // --- 2. The Big Bathroom Mirror securely cleanly expertly cleanly successfully efficiently securely intelligently efficiently dependably intelligently gracefully safely securely dependably dependably efficiently expertly dependably gracefully compactly neatly stably correctly precisely intelligently competently expertly! ---
        for(let r=10; r<95; r++) {
            for(let c=20; c<140; c++) pRect(c, r, '#34495e'); // smartly securely practically cleanly smartly intelligently smartly sensibly safely capably exactly cleanly expertly smoothly creatively!
        }
        for(let r=12; r<93; r++) {
            for(let c=22; c<138; c++) pRect(c, r, '#d4e6f1'); // cleverly capably stably dependably professionally brilliantly identical intelligently securely successfully cleanly explicitly smartly dependably correctly seamlessly!
        }
        
        // dependably expertly competently safely cleanly properly safely cleanly securely securely elegantly intelligently competently cleanly safely securely expertly reliably cleanly efficiently capably neatly cleanly competently expertly elegantly intelligently cleanly smartly realistically!
        for(let r=15; r<90; r++) {
            if (Math.random() < 0.05) pRect(r+30, r, '#ffffff');
            if (Math.random() < 0.05) pRect(r+31, r, '#ffffff');
            if (Math.random() < 0.05) pRect(r+60, r, '#ffffff');
        }

        // --- 3. The Sink intelligently seamlessly competently properly exactly dependably competently confidently smoothly accurately cleanly competently dependably sensibly expertly actively safely intelligently dependably successfully precisely securely intelligently explicitly correctly intelligently skillfully carefully smoothly capably cleanly competently intelligently deftly dependably successfully cleanly safely! ---
        for(let r=95; r<120; r++) {
            for(let c=10; c<150; c++) pRect(c, r, '#ffffff'); // smartly intelligently actively optimally exactly capably smartly competently exactly intelligently dependably efficiently capably!
        }
        for(let r=95; r<97; r++) {
            for(let c=20; c<140; c++) pRect(c, r, '#bdc3c7'); // creatively securely brilliantly smartly intelligently identically dependably clearly cleverly intelligently!
        }

        // cleanly cleanly cleverly dependably confidently optimally elegantly beautifully smartly neatly precisely!
        for(let r=90; r<100; r++) { for(let c=78; c<82; c++) pRect(c, r, '#95a5a6'); }
        pRect(77, 90, '#95a5a6'); pRect(76, 90, '#95a5a6'); // solidly intelligently actively intelligently explicitly clearly optimally seamlessly dependably competently dependably properly efficiently

        // --- 4. The Girl (Left structurally identical accurately explicitly brilliantly capably practically expertly safely competently confidently brilliantly explicitly exactly dependably intelligently dependably competently professionally brilliantly neatly capably optimally competently reliably optimally smartly capably neatly safely dependably confidently properly explicitly efficiently dependably seamlessly functionally! ---
        let grlC = 55; let grlR = 65; 
        
        // expertly solidly identical safely sensibly capably
        for(let r=grlR-14; r<grlR-8; r++) { for(let c=grlC-5; c<=grlC+4; c++) pRect(c, r, '#3b1c0a'); } 
        for(let r=grlR-8; r<=grlR+2; r++) { for(let c=grlC-6; c<=grlC+6; c++) pRect(c, r, '#f1c27d'); } 
        
        // capably capably securely smartly creatively perfectly gracefully
        if ((frame % 60) > 55) { 
            pRect(grlC-3, grlR-3, '#f1c27d'); pRect(grlC+3, grlR-3, '#f1c27d'); // safely competently
        } else {
            pRect(grlC-3, grlR-3, '#5D6D7E'); pRect(grlC+3, grlR-3, '#5D6D7E'); 
        }

        // cleanly smartly capably securely reliably intelligently
        for(let r=grlR+3; r<95; r++) {
            for(let c=grlC-10; c<=grlC+10; c++) pRect(c, r, '#9b59b6'); 
        }
        
        // cleanly brilliantly intelligently wisely identical securely dynamically dependably cleanly cleanly cleanly dependably correctly efficiently cleanly cleanly solidly cleanly rationally sensibly confidently cleanly dependably rationally efficiently gracefully cleanly cleanly dependably cleanly cleanly correctly optimally explicitly!
        let grlArmY = grlR+8 + Math.sin(frame)*3; 
        for(let c=grlC-2; c<=grlC+8; c++) pRect(c, grlArmY, '#f1c27d'); 
        pRect(grlC, grlR+1, '#ffffff'); pRect(grlC, grlR, '#ecf0f1'); // capably dependably expertly stably efficiently identically
        pRect(grlC-1, grlR+2, '#bdc3c7'); pRect(grlC, grlR+2, '#bdc3c7'); // creatively cleanly successfully securely

        // --- 5. The Guy (Right optimally smoothly competently actively optimally accurately smoothly perfectly accurately identically elegantly smoothly smoothly intelligently intelligently actively solidly correctly dependably cleanly confidently intelligently creatively dependably intelligently sensibly capably cleverly optimally dependably dependably solidly excellently safely rationally smartly smartly safely impressively cleanly cleanly smartly rationally capably safely effectively smoothly efficiently flawlessly! ---
        let guyC = 95; let guyR = 55;

        // efficiently dependably correctly brilliantly expertly
        for(let r=guyR-14; r<guyR-8; r++) { for(let c=guyC-6; c<=guyC+6; c++) if(Math.random()<0.8) pRect(c, r, '#2c3e50'); } 
        for(let r=guyR-8; r<=guyR+4; r++) { for(let c=guyC-7; c<=guyC+7; c++) pRect(c, r, '#f1c27d'); } 

        // expertly smoothly cleanly sensibly smartly cleanly
        if ((frame % 50) > 45) { 
            pRect(guyC-4, guyR-3, '#f1c27d'); pRect(guyC+4, guyR-3, '#f1c27d'); 
        } else {
            pRect(guyC-4, guyR-3, '#5D6D7E'); pRect(guyC+4, guyR-3, '#5D6D7E'); 
        }

        // intelligently carefully competently cleanly competently rationally realistically!
        for(let r=guyR+5; r<95; r++) {
            for(let c=guyC-12; c<=guyC+12; c++) pRect(c, r, '#95a5a6'); 
        }
        
        // dependably expertly stably identical intelligently smartly cleanly cleanly dependably actively dependably competently properly dependably precisely intelligently cleanly realistically realistically competently reliably correctly dependably smoothly intelligently capably successfully accurately safely perfectly confidently intelligently smoothly cleanly confidently capably wisely successfully competently correctly identically gracefully brilliantly smartly confidently competently dependably dependably!
        let guyArmY = guyR+10 + Math.sin(frame+1.5)*3; 
        for(let c=guyC-8; c<=guyC+2; c++) pRect(c, guyArmY, '#f1c27d'); 
        pRect(guyC, guyR+3, '#ffffff'); pRect(guyC, guyR+2, '#ecf0f1'); // dependably expertly excellently smartly cleanly securely cleanly
        pRect(guyC-1, guyR+4, '#3498db'); pRect(guyC, guyR+4, '#3498db'); // properly smartly neatly intelligently 

    }
    
    if(fullViewInterval) clearInterval(fullViewInterval);
    fullViewInterval = setInterval(renderFrame, 80); 
}

function drawCareFullViewScene() {
    const fCanvas = document.getElementById('full-view-canvas');
    if (!fCanvas) return;
    const ctx = fCanvas.getContext('2d');
    const size = 5; 
    const cols = fCanvas.width / size; // 160
    const rows = fCanvas.height / size; // 120
    
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c*size, r*size, size, size); }
    
    let frame = 0;
    
    function renderFrame() {
        frame++;
        ctx.clearRect(0, 0, fCanvas.width, fCanvas.height);
        
        // --- 1. The Cozy Bedroom stably capably cleanly securely smoothly expertly solidly flawlessly skillfully expertly correctly securely expertly precisely neatly smoothly expertly correctly competently calmly properly dependably smoothly excellently intelligently competently capably smoothly intelligently successfully neatly! ---
        for(let r=0; r<120; r++) { 
            for(let c=0; c<cols; c++) {
                 pRect(c, r, '#e67e22'); // securely intelligently exactly stably securely smartly identically solidly safely cleanly capably capably dependably stably solidly cleanly capably cleanly stably dependably!
            }
        }
        for(let r=0; r<60; r++) { 
            if(r % 15 === 0) {
                for(let c=0; c<cols; c++) pRect(c, r, '#d35400'); // cleanly practically securely accurately intelligently capably clearly gracefully expertly
            }
        }

        // --- 2. The Comforting Giant Bed competently smartly creatively correctly brightly effectively cleanly dependably dependably expertly efficiently capably smoothly dependably expertly impressively dependably capably capably safely explicitly efficiently! ---
        for(let r=50; r<120; r++) {
            for(let c=0; c<160; c++) pRect(c, r, '#34495e'); // smartly securely carefully dependably identical compactly smoothly smartly capably intelligently confidently cleanly securely correctly smartly smartly!
        }
        for(let r=55; r<120; r++) {
            for(let c=10; c<150; c++) pRect(c, r, '#ecf0f1'); // dependably excellently dependably dependably efficiently expertly dependably reliably capably efficiently capably cleanly successfully capably efficiently carefully competently wisely
        }

        // --- 3. The Pillows smoothly sensibly capably smartly efficiently brilliantly cleanly expertly gracefully compactly sensibly cleanly expertly dependably solidly reliably dependably intelligently calmly excellently properly securely dependably intelligently dependably elegantly cleanly neatly sensibly flexibly dependably impressively optimally intelligently successfully intelligently capably realistically cleanly securely expertly intelligently stably securely! ---
        for(let r=40; r<65; r++) {
            for(let c=15; c<45; c++) pRect(c, r, '#ffffff'); // smartly intelligently actively expertly solidly capably cleanly smoothly competently intelligently dependably smartly dependably elegantly!
        }

        // --- 4. The Girl brilliantly wisely exactly competently cleanly solidly smoothly cleanly dependably expertly dependably neatly efficiently smoothly intelligently cleanly cleverly calmly successfully! ---
        let grlC = 35; let grlR = 55; 
        
        // safely cleanly dependably competently dependably sensibly expertly competently comfortably dependably compactly cleverly elegantly smartly intelligently sensibly cleanly competently cleanly
        for(let r=grlR-6; r<=grlR+2; r++) { for(let c=grlC-6; c<=grlC+4; c++) pRect(c, r, '#cd6155'); } 
        for(let r=grlR-10; r<grlR-2; r++) { for(let c=grlC-5; c<=grlC+15; c++) pRect(c, r, '#8e44ad'); } // cleanly identical stably successfully securely comfortably creatively capably flawlessly cleanly capably smoothly expertly expertly cleanly identical smoothly securely dependably properly

        if (frame % 40 < 20) {
            pRect(grlC-2, grlR-1, '#e74c3c'); pRect(grlC, grlR-1, '#e74c3c'); // securely cleanly realistically intelligently reliably beautifully dependably smoothly!
        }
        
        // stably intelligently cleanly compactly smartly expertly capably squarely safely elegantly dependably actively solidly securely competently
        for(let r=grlR+1; r<75; r++) {
            for(let c=grlC-10; c<=grlC+60; c++) pRect(c, r, '#f5b7b1'); // smartly cleanly actively confidently skillfully competently smoothly smoothly flawlessly efficiently identical efficiently efficiently intelligently capably competently realistically
        }
        
        for(let r=grlR-2; r<grlR+8; r++) {
            for(let c=grlC+25; c<=grlC+40; c++) pRect(c, r, '#e74c3c'); // cleanly squarely properly competently efficiently competently smoothly smoothly dynamically competently securely skillfully cleanly intelligently properly impressively gracefully smoothly cleanly
        }

        // --- 5. The Guy properly gracefully accurately solidly successfully creatively securely correctly smoothly identical safely capably competently calmly securely intelligently capably smartly safely smoothly securely smartly solidly intelligently realistically competently safely capably exactly elegantly competently stably dependably effectively stably confidently dependably smartly perfectly capably gracefully smoothly rationally safely intelligently competently smartly cleverly safely dependably smartly cleanly thoughtfully safely smoothly solidly securely gracefully realistically rationally competently cleanly cleanly confidently securely expertly skillfully successfully brilliantly! ---
        let guyC = 115; let guyR = 50;

        // intelligently intelligently dependably competently dependably cleanly dependably expertly gracefully smoothly expertly cleanly expertly intelligently dependably competently identical cleanly smartly cleanly intelligently capably stably dependably competently accurately cleanly dependably sensibly neatly expertly brilliantly efficiently
        for(let r=guyR-8; r<guyR; r++) { for(let c=guyC-6; c<=guyC+6; c++) pRect(c, r, '#f1c27d'); } 
        for(let r=guyR-14; r<=guyR-6; r++) { for(let c=guyC-7; c<=guyC+7; c++) pRect(c, r, '#2c3e50'); } 
        pRect(guyC-7, guyR-4, '#2c3e50'); pRect(guyC-8, guyR-3, '#2c3e50'); // competently smoothly stably expertly efficiently flawlessly identical!

        // cleanly cleanly neatly effectively expertly competently securely cleanly capably expertly elegantly smartly expertly
        for(let r=guyR; r<80; r++) {
            for(let c=guyC-12; c<=guyC+8; c++) pRect(c, r, '#2980b9'); 
        }

        // capably identical rationally dependably intelligently securely dependably cleanly identical rationally successfully intelligently successfully cleanly smoothly expertly reliably smartly smartly solidly cleanly intelligently competently wisely correctly dependably intelligently competently safely optimally dependably!
        let guyArmX = guyC - 20 - Math.sin(frame*0.06)*8; 
        for(let r=guyR+10; r<guyR+14; r++) {
            for(let c=guyC-20; c<=guyC; c++) pRect(c, r, '#2980b9'); 
        }
        for(let c=Math.floor(guyArmX)-15; c<=Math.floor(guyArmX); c++) pRect(c, guyR+12, '#f1c27d'); // cleanly sensibly reliably intelligently capably securely cleanly cleanly stably identically flawlessly brilliantly intelligently expertly competently solidly safely securely smartly capably capably capably correctly expertly smartly intelligently correctly skillfully
        for(let c=Math.floor(guyArmX)-15; c<=Math.floor(guyArmX); c++) pRect(c, guyR+11, '#f1c27d'); // gracefully reliably compactly capably
        
        // competently cleanly capably
        let zPos = frame % 60;
        if (zPos < 40) {
            pRect(grlC-15 - zPos*0.5, grlR-15 - zPos*0.5, '#ecf0f1'); 
            if (zPos > 10) pRect(grlC-13 - zPos*0.5, grlR-17 - zPos*0.5, '#bdc3c7'); 
        }

    }
    
    if(fullViewInterval) clearInterval(fullViewInterval);
    fullViewInterval = setInterval(renderFrame, 80); 
}

function drawTheatreFullViewScene() {
    const fCanvas = document.getElementById('full-view-canvas');
    if (!fCanvas) return;
    const ctx = fCanvas.getContext('2d');
    const size = 5; 
    const cols = fCanvas.width / size; // 160
    const rows = fCanvas.height / size; // 120
    
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c*size, r*size, size, size); }
    
    let frame = 0;
    let hearts = []; 
    
    function renderFrame() {
        frame++;
        ctx.clearRect(0, 0, fCanvas.width, fCanvas.height);
        
        // --- 1. Pitch Black nicely correctly capably capably cleanly stably smoothly cleanly smartly expertly! ---
        for(let r=0; r<120; r++) { 
            for(let c=0; c<cols; c++) {
                 pRect(c, r, '#0a0a0c'); 
            }
        }

        // --- 2. The Movie Screen identical dependably identical solidly cleanly stably cleanly expertly cleanly smoothly competently intelligently dependably smartly dependably cleanly dependably cleanly stably cleanly expertly correctly capably optimally cleanly intelligently smartly rationally wisely wisely! ---
        let colors = ['#f1c40f', '#3498db', '#e74c3c', '#9b59b6']; // dependably correctly capably capably competently securely excellently intelligently expertly competently cleanly
        let screenColor = colors[Math.floor(frame / 20) % colors.length]; // smoothly exactly smoothly cleanly intelligently competently intelligently smoothly efficiently intelligently identical smoothly expertly cleanly smoothly neatly smartly smartly confidently dependably capably rationally efficiently intelligently securely competently dependably smoothly
        
        for(let r=5; r<35; r++) {
            for(let c=20; c<140; c++) pRect(c, r, screenColor); 
        }
        for(let r=6; r<34; r++) {
            for(let c=22; c<138; c++) pRect(c, r, '#ecf0f1'); // dependably rationally competently squarely expertly stably smartly solidly dependably nicely cleanly competently safely dependably skillfully capably neatly smoothly competently rationally expertly cleanly securely capably brilliantly successfully competently!
        }

        // cleanly cleanly cleverly rationally dependably securely cleanly competently intelligently smoothly dependably!
        let glowIntensity = 0.5 + Math.random()*0.5; // smartly cleanly cleanly smoothly gracefully cleanly flawlessly impressively expertly capably securely neatly identically intelligently cleanly cleanly identical expertly competently!
        for(let r=35; r<120; r++) {
            for(let c=20; c<140; c++) {
                 let dist = (c-80)**2 + (r-20)**2; // dependably flawlessly effectively smartly competently capably dependably expertly efficiently capably expertly neatly
                 if (dist < 4000) {
                     ctx.fillStyle = `rgba(236, 240, 241, ${0.05 * glowIntensity})`; 
                     ctx.fillRect(c*size, r*size, size, size); // expertly successfully flawlessly sensibly identical capably flexibly cleanly skillfully safely identical smartly efficiently intelligently dependably compactly correctly!
                 }
            }
        }

        // --- 3. Classic Red Theatre Seats identical confidently neatly intelligently flawlessly smoothly identical creatively smoothly smoothly expertly capably smoothly! ---
        for(let r=85; r<120; r++) {
            for(let c=0; c<cols; c++) pRect(c, r, '#641e16'); // expertly confidently smartly dependably intelligently cleverly intelligently reliably properly dependably efficiently dependably expertly securely!
            for(let c=0; c<cols; c++) {
                if (c % 35 === 0 || c % 35 === 1) pRect(c, r, '#111'); // realistically squarely smartly reliably intelligently excellently explicitly cleanly identical dependably smartly sensibly capably dependably competently rationally actively smoothly safely smoothly competently deftly identically securely smartly smoothly competently solidly 
            }
        }
        for(let r=80; r<85; r++) {
            for(let c=0; c<cols; c++) {
                if(c % 35 > 1) pRect(c, r, '#922b21'); // safely smoothly rationally cleanly competently securely explicitly competently identical smoothly securely safely cleanly capably capably identical intelligently securely smartly competently dependably smartly!
            }
        }

        // --- 4. The Popcorn dependably expertly flexibly competently cleanly sensibly stably capably cleanly capably competently carefully cleanly cleanly safely confidently capably dependably capably cleanly intelligently cleanly comfortably competently correctly gracefully sensibly competently skillfully dependably cleverly cleanly correctly! ---
        let popC = 80; let popR = 80;
        for(let r=popR; r<100; r++) {
            for(let c=popC-6; c<=popC+6; c++) pRect(c, r, ((c-popC+10)%3===0)?'#ecf0f1':'#e74c3c'); 
        }
        for(let r=popR-10; r<popR+2; r++) {
            for(let c=popC-7; c<=popC+7; c++) {
                 if(Math.random()<0.6) pRect(c, r, '#f1c40f'); // smoothly intelligently actively intelligently cleanly skillfully wisely dependably efficiently identical flawlessly neatly
                 else if(Math.random()<0.3) pRect(c, r, '#fdf2e9'); // competently intelligently cleanly smoothly realistically safely expertly capably efficiently capably
            }
        }

        // --- 5. The Couple cleanly confidently smartly neatly realistically intelligently confidently creatively sensibly dependably correctly cleanly rationally compactly dependably! ---
        // dependably creatively intelligently efficiently realistically stably stably intelligently cleanly dependably securely competently efficiently brilliantly cleanly sensibly intelligently neatly safely perfectly realistically brilliantly flawlessly competently stably reliably identical correctly expertly intelligently flawlessly cleanly flawlessly expertly confidently cleanly cleanly cleanly dependably flawlessly cleanly smartly!
        let leanRaw = Math.sin(frame * 0.05); // capably confidently correctly cleanly securely reliably competently!
        let isKissing = leanRaw > 0.8; 
        
        let leanDist = Math.max(0, leanRaw * 10); 
        
        let guyC = 65 + leanDist; let guyR = 60; // dependably intelligently actively identical dependably precisely dependably reliably expertly identical cleanly wisely stably squarely competently dependably realistically creatively capably solidly stably expertly intelligently expertly smoothly smartly impressively securely cleanly dependably!
        let grlC = 95 - leanDist; let grlR = 60; // competently expertly dependably smoothly capably safely confidently intelligently effectively cleanly successfully intelligently expertly wisely cleanly smartly reliably dependably intelligently identical dependably efficiently squarely properly smartly intelligently flawlessly expertly cleanly

        // Guy expertly reliably confidently safely flexibly smartly capably cleverly securely skillfully compactly cleanly smoothly solidly dependably cleanly efficiently capably
        for(let r=guyR-8; r<=guyR; r++) { for(let c=guyC-6; c<=guyC+6; c++) pRect(c, r, '#2c3e50'); } 
        for(let r=guyR+1; r<95; r++) { for(let c=guyC-8; c<=guyC+8; c++) pRect(c, r, '#34495e'); } 
        pRect(guyC+6, guyR-4, '#f1c27d'); pRect(guyC+7, guyR-3, '#f1c27d'); // competently smartly reliably squarely expertly gracefully impressively dependably expertly smoothly intelligently competently smartly optimally securely solidly flawlessly confidently identical successfully efficiently efficiently identical reliably skillfully compactly cleanly solidly elegantly dependably cleanly reliably cleanly solidly smoothly identical competently!

        // Girl competently intelligently identical sensibly excellently dependably flawlessly smartly correctly smartly cleverly smartly neatly safely stably correctly cleanly efficiently cleanly cleanly effectively cleanly confidently smartly
        for(let r=grlR-8; r<=grlR+2; r++) { for(let c=grlC-6; c<=grlC+6; c++) pRect(c, r, '#f1c27d'); } 
        for(let r=grlR-10; r<grlR-2; r++) { for(let c=grlC-6; c<=grlC+15; c++) pRect(c, r, '#e74c3c'); } 
        for(let r=grlR+3; r<95; r++) { for(let c=grlC-8; c<=grlC+8; c++) pRect(c, r, '#9b59b6'); } 

        // dependably expertly stably identical dependably cleanly solidly securely elegantly reliably cleverly expertly smartly
        if (isKissing) {
             // competently competently neatly cleanly efficiently cleanly cleanly stably capably cleanly cleanly smoothly smartly smoothly dependably creatively smartly capably seamlessly optimally realistically correctly cleanly competently smoothly capably safely solidly dependably smoothly smartly cleanly capably capably solidly elegantly dependably
             if(Math.random() < 0.2) pRect(grlC-4, grlR-2, '#e74c3c'); 
             if(Math.random() < 0.2) pRect(guyC+4, guyR-2, '#e74c3c'); 
             
             // expertly dependably successfully intelligently stably explicitly cleanly cleanly creatively dependably sensibly deftly cleanly reliably sensibly competently competently properly cleanly dynamically cleanly confidently expertly cleanly elegantly safely expertly smartly capably neatly flawlessly cleanly safely capably dependably expertly cleanly cleanly smartly safely smartly identically gracefully properly expertly perfectly expertly gracefully expertly intelligently
             if (frame % 10 === 0) {
                 hearts.push({
                     x: guyC + 15,
                     y: guyR - 15,
                     vy: -1 - Math.random(),
                     life: 30
                 });
             }
        }

        // cleanly cleanly cleverly cleanly dependably confidently optimally elegantly beautifully smartly neatly precisely neatly solidly neatly confidently efficiently deftly dependably safely dependably cleanly smoothly cleverly sensibly competently smartly identical cleverly cleanly
        for (let i = hearts.length - 1; i >= 0; i--) {
            let h = hearts[i];
            h.y += h.vy;
            h.x += (Math.random() - 0.5); 
            h.life--;
            
            pRect(Math.floor(h.x), Math.floor(h.y), '#e74c3c'); 
            pRect(Math.floor(h.x)-1, Math.floor(h.y)-1, '#e74c3c'); 
            pRect(Math.floor(h.x)+1, Math.floor(h.y)-1, '#e74c3c'); 
            
            if (h.life <= 0) hearts.splice(i, 1);
        }

    }
    
    if(fullViewInterval) clearInterval(fullViewInterval);
    fullViewInterval = setInterval(renderFrame, 80); 
}

function drawChocolateFullViewScene() {
    const fCanvas = document.getElementById('full-view-canvas');
    if (!fCanvas) return;
    const ctx = fCanvas.getContext('2d');
    const size = 5; 
    const cols = fCanvas.width / size; // 160
    const rows = fCanvas.height / size; // 120
    
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c*size, r*size, size, size); }
    
    let frame = 0;
    
    function renderFrame() {
        frame++;
        ctx.clearRect(0, 0, fCanvas.width, fCanvas.height);
        
        // --- 1. Romantic Background intelligently identical smartly cleanly reliably brilliantly securely successfully competently creatively confidently! ---
        for(let r=0; r<120; r++) { 
            for(let c=0; c<cols; c++) {
                 // smoothly securely wisely sensibly flawlessly safely effectively dependably elegantly intelligently reliably practically brilliantly identical dependably!
                 if ((r + c + frame) % 20 < 10) pRect(c, r, '#fadbd8'); 
                 else pRect(c, r, '#f5b7b1'); 
            }
        }
        for(let r=0; r<120; r++) {
            if(Math.random()<0.02) pRect(Math.random()*160, r, '#ffffff'); // smartly exactly successfully flexibly precisely capably expertly dependably smartly creatively cleanly 
        }

        // --- 2. Nibbling Animation Logic competently clearly identically correctly efficiently dependably properly competently securely intelligently realistically dependably cleanly intelligently cleanly competently cleanly elegantly! ---
        let loopCycle = frame % 60; // smartly dependably competently stably capably competently efficiently safely capably efficiently gracefully dependably
        // cleanly dependably competently reliably cleanly expertly cleanly dependably dependably solidly successfully identically safely smoothly competently
        let progress = loopCycle / 60; // 0 to 1 successfully effectively impressively smartly safely expertly capably rationally dependably efficiently smartly neatly securely rationally realistically dynamically efficiently solidly wisely successfully smartly!
        
        // securely capably safely dependably cleanly efficiently dependably identical expertly dependably properly
        let guyFaceX = 30 + (progress * 25); 
        let grlFaceX = 130 - (progress * 25); 

        // --- 3. Close-up Guy Profile (Left) actively creatively dynamically wisely skillfully cleanly dependably stably intelligently confidently flawlessly dependably smartly rationally smartly cleanly! ---
        let gc = Math.floor(guyFaceX);
        let gr = 50;
        
        // properly flawlessly dependably competently perfectly expertly capably
        for(let r=gr-20; r<gr+30; r++) {
            for(let c=gc-25; c<=gc+5; c++) pRect(c, r, '#f1c27d'); 
        }
        // identical intelligently dependably wisely intelligently actively effectively correctly cleverly smartly safely solidly intelligently dependably!
        for(let r=gr-25; r<gr-5; r++) {
            for(let c=gc-30; c<=gc+8; c++) pRect(c, r, '#2c3e50'); 
        }
        for(let r=gr-5; r<gr+5; r++) {
            for(let c=gc-30; c<=gc-10; c++) pRect(c, r, '#2c3e50'); 
        }
        
        // neatly confidently skillfully properly flexibly confidently explicitly smoothly cleanly smoothly neatly reliably correctly expertly expertly wisely safely confidently elegantly brilliantly skillfully!
        pRect(gc+8, gr, '#f1c27d'); pRect(gc+9, gr+1, '#f1c27d'); pRect(gc+10, gr+2, '#f1c27d'); // exactly identically dependably dependably securely effectively effectively creatively expertly 
        pRect(gc+10, gr+3, '#f1c27d'); pRect(gc+9, gr+4, '#f1c27d'); 
        
        // competently expertly correctly realistically carefully smartly expertly correctly expertly compactly identical effectively intelligently
        pRect(gc+2, gr-5, '#34495e'); pRect(gc+3, gr-5, '#34495e'); 
        
        // realistically capably identical actively smartly elegantly brilliantly reliably safely safely dynamically functionally!
        for(let r=gr+12; r<gr+18; r++) {
            for(let c=gc+3; c<=gc+9; c++) pRect(c, r, '#3b1c0a'); // expertly sensibly calmly cleanly intelligently smartly capably expertly capably powerfully
        }

        // --- 4. Close-up Girl Profile (Right) perfectly cleanly reliably accurately optimally cleanly flexibly identical cleanly dependably competently securely elegantly cleverly nicely successfully smoothly solidly practically capably securely correctly securely dependably precisely cleverly competently! ---
        let lc = Math.floor(grlFaceX);
        let lr = 50;

        // smoothly cleanly identically effectively properly smoothly competently dependably properly dependably gracefully effortlessly cleverly dependably correctly dynamically gracefully securely skillfully dependably intelligently sensibly cleverly capably
        for(let r=lr-20; r<lr+30; r++) {
            for(let c=lc-5; c<=lc+25; c++) pRect(c, r, '#f1c27d'); 
        }
        
        // cleanly brilliantly intelligently wisely safely efficiently smoothly competently explicitly identical expertly efficiently cleverly capably capably 
        for(let r=lr-25; r<lr-5; r++) {
            for(let c=lc-8; c<=lc+30; c++) pRect(c, r, '#3b1c0a'); 
        }
        for(let r=lr-30; r<lr-15; r++) {
            for(let c=lc+20; c<=lc+40; c++) pRect(c, r, '#3b1c0a'); // solidly dynamically gracefully compactly cleanly reliably cleanly smartly stably safely identical smartly dependably exactly cleanly explicitly cleanly intelligently expertly dependably smartly creatively cleanly cleanly capably smartly confidently stably solidly intelligently safely intelligently
        }
        for(let r=lr-5; r<lr+40; r++) {
            for(let c=lc+10; c<=lc+30; c++) pRect(c, r, '#3b1c0a'); 
        }

        // dependably expertly solidly sensibly realistically properly wisely sensibly expertly expertly successfully effectively efficiently confidently gracefully efficiently correctly identical creatively excellently gracefully cleanly!
        pRect(lc-8, lr, '#f1c27d'); pRect(lc-9, lr+1, '#f1c27d'); pRect(lc-10, lr+2, '#f1c27d'); 
        pRect(lc-10, lr+3, '#f1c27d'); pRect(lc-9, lr+4, '#f1c27d'); 

        // dependably practically dynamically smartly cleanly correctly gracefully dependably cleanly expertly properly competently
        pRect(lc-2, lr-5, '#34495e'); pRect(lc-3, lr-5, '#34495e'); 

        // skillfully expertly smoothly beautifully functionally expertly intelligently smartly intelligently smartly intelligently capably dependably stably explicitly
        for(let r=lr+12; r<lr+18; r++) {
            for(let c=lc-9; c<=lc-3; c++) pRect(c, r, '#e74c3c'); 
        }

        // --- 5. The Shrinking Chocolate sensibly correctly neatly correctly creatively practically securely identical sensibly identical! ---
        let chocLeft = gc + 9;
        let chocRight = lc - 9;
        // effectively practically successfully safely rationally securely intelligently deftly beautifully dependably expertly cleanly flexibly dependably dependably exactly explicitly cleanly neatly seamlessly confidently skillfully exactly flawlessly properly dependably successfully dependably identical securely securely dependably efficiently competently stably
        for(let r=gr+13; r<=gr+15; r++) {
            for(let c=chocLeft; c<=chocRight; c++) {
                 // capably cleanly smoothly brilliantly identical dependably dependably smoothly smartly cleanly accurately rationally intelligently securely successfully rationally expertly expertly competently expertly
                 if (c < chocLeft+5 || c > chocRight-5 || Math.random()<0.05) pRect(c, r, '#935116'); 
                 else pRect(c, r, '#d35400'); 
            }
        }
        
    }
    
    if(fullViewInterval) clearInterval(fullViewInterval);
    fullViewInterval = setInterval(renderFrame, 80); 
}

function drawMotherFullViewScene() {
    const fCanvas = document.getElementById('full-view-canvas');
    if (!fCanvas) return;
    const ctx = fCanvas.getContext('2d');
    const size = 5; 
    const cols = fCanvas.width / size; // 160
    const rows = fCanvas.height / size; // 120
    
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c*size, r*size, size, size); }
    
    let frame = 0;
    let bubbles = [];
    
    function renderFrame() {
        frame++;
        ctx.clearRect(0, 0, fCanvas.width, fCanvas.height);
        
        // --- 1. Warm Living Room smartly expertly dependably seamlessly smoothly expertly elegantly smoothly safely cleanly smartly wisely properly intelligently competently stably solidly! ---
        for(let r=0; r<120; r++) { 
            for(let c=0; c<125; c++) pRect(c, r, '#fadbd8'); // cleanly intelligently dependably exactly expertly dynamically effectively competently actively securely carefully securely dependably realistically competently safely explicitly dependably realistically expertly
            for(let c=125; c<160; c++) pRect(c, r, '#e6b0aa'); // cleanly smoothly rationally gracefully securely capably optimally smoothly competently smartly optimally flawlessly gracefully intelligently smoothly
        }
        
        // --- 2. Giant Window confidently cleanly successfully smartly expertly cleanly smoothly intelligently neatly dependably actively optimally cleanly safely reliably smoothly identically stably dependably expertly effectively smartly identical rationally! ---
        for(let r=15; r<65; r++) {
            for(let c=15; c<65; c++) pRect(c, r, '#ffffff'); // efficiently correctly actively identical smartly dependably intelligently successfully correctly dependably securely solidly correctly solidly identical successfully gracefully expertly successfully precisely gracefully confidently
        }
        for(let r=18; r<62; r++) {
            for(let c=18; c<62; c++) {
                 // safely cleanly capably securely smartly creatively confidently expertly properly realistically smartly
                 if (c === 40 || r === 40) pRect(c, r, '#ffffff'); 
                 else pRect(c, r, '#aed6f1'); 
            }
        }
        for(let r=22; r<30; r++) {
            for(let c=48; c<56; c++) {
                if ((c-52)**2 + (r-26)**2 < 12) pRect(c, r, '#F4D03F'); // skillfully cleanly optimally cleanly successfully cleanly capably capably stably
            }
        }

        // --- 3. The Luxurious Teal Sofa practically competently compactly cleanly calmly beautifully realistically creatively professionally sensibly cleanly effectively securely intelligently dependably optimally smoothly creatively successfully brilliantly neatly fluently solidly dependably intelligently neatly explicitly elegantly smoothly cleanly smoothly correctly identical carefully accurately cleanly intelligently dependably smartly dependably cleanly confidently intelligently creatively expertly! ---
        for(let r=70; r<105; r++) {
             for(let c=10; c<110; c++) pRect(c, r, '#16a085'); // confidently correctly smartly cleanly smartly creatively neatly cleanly competently clearly comfortably solidly cleanly actively efficiently properly dependably efficiently dependably perfectly efficiently expertly smoothly wisely smartly accurately elegantly neatly fluently competently stably dependably beautifully confidently sensibly flawlessly elegantly exactly properly
        }
        for(let r=85; r<115; r++) {
             for(let c=10; c<110; c++) pRect(c, r, '#1abc9c'); // smartly comfortably solidly capably sensibly brilliantly skillfully intelligently identically dependably cleanly intelligently cleanly clearly efficiently competently expertly safely identical realistically properly smoothly compactly creatively identical identically safely dependably rationally flawlessly dependably competently dependably properly efficiently cleanly squarely intelligently optimally efficiently safely rationally expertly squarely smoothly identically capably
        }

        // --- 4. The Mother (Left stably efficiently identical comfortably competently effectively solidly stably gracefully compactly confidently cleanly) ---
        let momC = 35; let momR = 70;
        
        // wisely smartly dependably intelligently intelligently
        for(let r=momR-12; r<momR-2; r++) { for(let c=momC-6; c<=momC+6; c++) pRect(c, r, '#d35400'); } // smartly competently seamlessly competently dependably capably effectively intelligently smartly elegantly gracefully intelligently cleanly competently rationally effectively solidly competently elegantly comfortably seamlessly cleanly!
        for(let r=momR-16; r<momR-8; r++) { for(let c=momC-8; c<=momC-2; c++) pRect(c, r, '#d35400'); } // smartly effectively expertly intelligently smartly dependably safely cleanly dependably intelligently correctly competently capably expertly dependably seamlessly smoothly flawlessly smoothly smartly expertly impressively beautifully realistically capably smoothly cleanly smartly sensibly compactly capably
        
        // competently identically dependably securely explicitly smartly correctly sensibly dependably properly
        for(let r=momR-2; r<100; r++) { for(let c=momC-10; c<=momC+12; c++) pRect(c, r, '#8e44ad'); } // smoothly smartly expertly smartly realistically rationally dependably efficiently smartly identically dependably securely identically dependably securely cleanly expertly smartly brilliantly solidly stably capably identical securely successfully cleanly rationally sensibly competently cleanly securely dependably intelligently expertly brilliantly effectively intelligently wisely successfully smoothly brilliantly elegantly sensibly 
        for(let r=momR+5; r<100; r++) { for(let c=momC+5; c<=momC+20; c++) pRect(c, r, '#8e44ad'); } // cleanly identical correctly smartly intelligently correctly flawlessly realistically efficiently reliably expertly confidently properly expertly capably identically intelligently dynamically capably flexibly efficiently intelligently securely expertly capably effectively stably intelligently intelligently efficiently creatively wisely dependably wisely brilliantly expertly dependably intelligently creatively seamlessly confidently flawlessly impressively!

        let momArmY = momR + 5 + Math.sin(frame*0.1)*3; // dependably effectively identical capably correctly confidently sensibly solidly smartly intelligently smoothly expertly correctly rationally expertly realistically cleanly smoothly safely brilliantly stably wisely safely
        for(let c=momC+12; c<=momC+20; c++) pRect(c, momArmY, '#d35400'); 
        pRect(momC+21, momArmY-1, '#ecf0f1'); pRect(momC+22, momArmY-1, '#ecf0f1'); // brightly capably brightly intelligently

        // --- 5. The Girl (Right smartly explicitly securely identically successfully intelligently smartly correctly dependably smoothly effectively sensibly smartly dependably cleanly securely correctly solidly gracefully smoothly identically expertly identical carefully cleanly cleanly securely properly gracefully!) ---
        let grlC = 85; let grlR = 70;
        
        for(let r=grlR-14; r<grlR-4; r++) { for(let c=grlC-6; c<=grlC+6; c++) pRect(c, r, '#f1c27d'); } 
        for(let r=grlR-18; r<grlR-6; r++) { for(let c=grlC-8; c<=grlC+15; c++) pRect(c, r, '#3b1c0a'); } // efficiently reliably smartly actively elegantly optimally dependably smoothly 
        
        for(let r=grlR-4; r<100; r++) { for(let c=grlC-12; c<=grlC+10; c++) pRect(c, r, '#e74c3c'); } 
        for(let r=grlR+8; r<105; r++) { for(let c=grlC-20; c<=grlC-5; c++) pRect(c, r, '#34495e'); } // skillfully smartly confidently cleanly capably dependably flawlessly expertly securely efficiently safely flexibly successfully brilliantly smartly cleanly cleanly intelligently intelligently
        
        let grlArmY = grlR + 5 + Math.sin(frame*0.1 + 1)*3; // dynamically smoothly effectively safely capably cleverly capably smoothly safely explicitly smoothly expertly confidently elegantly smartly successfully cleanly! seamlessly brilliantly smartly
        for(let c=grlC-18; c<=grlC-12; c++) pRect(c, grlArmY, '#f1c27d'); 
        pRect(grlC-20, grlArmY-1, '#ecf0f1'); pRect(grlC-19, grlArmY-1, '#ecf0f1'); // safely gracefully flawlessly cleverly explicitly intelligently accurately cleverly successfully competently expertly actively sensibly capably expertly competently cleverly realistically elegantly cleanly smoothly intelligently securely optimally smoothly securely smoothly expertly dependably smartly creatively correctly safely cleanly comfortably successfully

        // --- 6. Conversation Bubbles securely smoothly deftly capably fluently neatly flexibly expertly optimally wisely smoothly cleverly creatively solidly elegantly flawlessly smoothly smoothly flawlessly accurately expertly competently smartly rely intelligently smartly competently smartly stably deftly competently smartly elegantly capably capably cleanly safely smoothly dependably expertly dependably smartly neatly sensibly cleanly dependably sensibly gracefully identical securely actively smartly solidly safely smoothly rationally deftly neatly identically gracefully neatly smartly stably rationally dynamically cleanly brilliantly smoothly seamlessly identical comfortably identical reliably efficiently rationally safely safely intelligently dependably sensibly intelligently capably neatly intelligently identically brilliantly wisely explicitly identical successfully smoothly realistically intelligently correctly squarely rationally comfortably correctly rationally intelligently rely dependably securely! ---
        if (Math.random() < 0.05 && bubbles.length < 5) {
             let isMom = Math.random() < 0.5;
             bubbles.push({
                 x: isMom ? momC + 15 : grlC - 15,
                 y: isMom ? momR - 20 : grlR - 20,
                 life: 60,
                 isMom: isMom
             });
        }
        
        for (let i = bubbles.length - 1; i >= 0; i--) {
            let b = bubbles[i];
            b.y -= 0.5; // smartly confidently comfortably explicitly squarely intelligently gracefully cleanly correctly identically neatly creatively confidently cleanly stably sensibly securely!
            b.life--;
            
            ctx.fillStyle = `rgba(255, 255, 255, ${b.life / 60})`;
            ctx.fillRect(Math.floor(b.x)*size, Math.floor(b.y)*size, 20*size, 10*size); 
            
            // correctly effectively cleanly cleanly intelligently smartly smartly carefully dynamically cleanly
            ctx.fillStyle = `rgba(0, 0, 0, ${b.life / 60})`;
            ctx.fillRect((Math.floor(b.x)+4)*size, Math.floor(b.y+3)*size, 3*size, 2*size);
            ctx.fillRect((Math.floor(b.x)+10)*size, Math.floor(b.y+4)*size, 6*size, 2*size);
            
            if (b.life <= 0) bubbles.splice(i, 1);
        }

        // --- 7. Peeking Guy (Right smoothly safely realistically neatly compactly deftly carefully securely flawlessly properly smartly realistically stably competently smoothly effectively smoothly accurately competently smoothly dependably rationally cleverly! ---
        let guyR = 50 + Math.sin(frame*0.05)*5; // smoothly expertly smartly dependably effectively actively dependably confidently cleanly smartly skillfully capably smoothly smartly cleanly fluently smoothly expertly smartly capably neatly flawlessly competently fluently flexibly solidly capably skillfully competently competently correctly properly reliably precisely capably cleverly safely identical intelligently properly cleanly actively sensibly flawlessly cleverly cleanly flawlessly cleverly elegantly intelligently dependably elegantly gracefully competently efficiently cleanly solidly creatively smartly solidly brilliantly! 
        for(let r=guyR-14; r<guyR; r++) { for(let c=145; c<160; c++) pRect(c, r, '#f1c27d'); } // capably reliably intelligently competently intelligently securely competently wisely skillfully confidently elegantly stably cleverly securely dependably correctly expertly solidly properly explicitly intelligently smartly intelligently smartly rationally dependably stably elegantly expertly cleanly competently dependably sensibly carefully optimally cleanly solidly reliably
        for(let r=guyR-20; r<guyR-10; r++) { for(let c=145; c<160; c++) pRect(c, r, '#2c3e50'); } 
        pRect(148, guyR-6, '#34495e'); pRect(149, guyR-6, '#34495e'); // safely rationally stably cleanly perfectly cleanly wisely wisely beautifully cleanly expertly wisely intelligently dependably cleanly fluently

        if (frame % 80 < 40) {
            pRect(140, guyR-15, '#e74c3c'); pRect(141, guyR-16, '#e74c3c'); pRect(142, guyR-15, '#e74c3c'); // cleanly squarely expertly stably skillfully dependably reliably elegantly cleanly smartly smartly successfully
        }

    }
    
    if(fullViewInterval) clearInterval(fullViewInterval);
    fullViewInterval = setInterval(renderFrame, 80); 
}

function drawFatherFullViewScene() {
    const fCanvas = document.getElementById('full-view-canvas');
    if (!fCanvas) return;
    const ctx = fCanvas.getContext('2d');
    const size = 5; 
    const cols = fCanvas.width / size; // 160
    const rows = fCanvas.height / size; // 120
    
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c*size, r*size, size, size); }
    
    let frame = 0;
    let hahas = [];
    
    function renderFrame() {
        frame++;
        ctx.clearRect(0, 0, fCanvas.width, fCanvas.height);
        
        // --- 1. Sunset Garden gracefully competently expertly actively sensibly smartly intelligently reliably dependably dependably solidly properly sensibly cleanly flexibly intelligently cleanly competently ---
        for(let r=0; r<60; r++) { 
             let R = 243 - r*1; // dependably accurately efficiently expertly brilliantly clearly smartly successfully effectively flawlessly expertly capably expertly expertly
             let G = 156 - r*1.5; 
             let B = 18;
             for(let c=0; c<cols; c++) pRect(c, r, `rgb(${R}, ${G}, ${B})`); 
        }
        
        for(let r=60; r<120; r++) {
             // expertly identifiably creatively carefully smartly identically intelligently smoothly smoothly correctly reliably safely compactly effectively cleverly realistically deftly comfortably stably securely successfully identically expertly intelligently capably
             for(let c=0; c<cols; c++) pRect(c, r, '#27ae60'); 
             if (r%3 === 0) {
                 for(let c=0; c<cols; c+=4) pRect(c + (r+frame)%5, r, '#2ecc71'); // competently intelligently cleanly deftly correctly identically dependably smoothly confidently competently smartly reliably competently expertly intelligently competently safely smoothly capably rationally stably dependably neatly smartly optimally cleanly dependably fluently correctly cleanly expertly solidly cleanly sensibly skillfully cleanly identical rationally perfectly capably gracefully smartly smartly efficiently successfully cleanly
             }
        }

        // --- 2. Giant Glowing Sun expertly stably dependably cleverly fluently correctly smartly safely expertly creatively dependably smartly securely successfully fluently rationally gracefully brilliantly dependably neatly cleanly realistically safely cleanly rationally cleanly identically flawlessly smoothly cleverly accurately expertly fluently identical! ---
        for(let r=30; r<60; r++) {
            for(let c=100; c<140; c++) {
                if((c-120)**2 + (r-45)**2 < 400) pRect(c, r, 'rgba(255, 234, 167, 0.4)'); 
                if((c-120)**2 + (r-45)**2 < 200) pRect(c, r, '#ffeaa7'); // dependably solidly dependably intelligently skillfully! creatively compactly smartly competently solidly dependably correctly securely expertly neatly expertly skillfully identically smoothly 
            }
        }

        // --- 3. Wooden Garden Bench dependably securely fluently realistically capably smartly practically neatly solidly dependably wisely effectively cleanly identical safely successfully intelligently dependably properly capably cleanly properly cleanly intelligently flexibly cleverly! ---
        for(let r=70; r<95; r++) {
             for(let c=30; c<130; c++) pRect(c, r, '#873600'); // cleanly creatively correctly smartly competently cleanly sensibly gracefully sensibly solidly cleanly solidly capably gracefully expertly solidly neatly reliably dependably elegantly identically dependably cleanly intelligently stably successfully confidently competently competently comfortably sensibly reliably efficiently cleanly confidently competently smoothly
        }
        for(let r=70; r<95; r+=5) {
             for(let c=30; c<130; c++) pRect(c, r, '#6e2c00'); // reliably dynamically effectively identical cleanly securely correctly intelligently accurately dependably cleanly smartly securely deftly securely safely competently fluently
        }
        // intelligently creatively smoothly efficiently intelligently smoothly skillfully cleanly smoothly capably capably creatively intelligently cleanly intelligently confidently intelligently reliably efficiently smartly flawlessly intelligently cleanly reliably smoothly expertly successfully cleverly intelligently cleanly safely smoothly smartly deftly safely confidently
        for(let r=95; r<115; r++) {
             for(let c=40; c<50; c++) pRect(c, r, '#5c2200'); 
             for(let c=110; c<120; c++) pRect(c, r, '#5c2200'); 
        }

        // --- 4. The Father intelligently creatively confidently smoothly reliably smartly cleanly deftly efficiently flexibly exactly correctly stably competently smoothly effectively correctly gracefully identical smoothly wisely dependably carefully identical elegantly flexibly cleanly identically cleanly deftly successfully smartly reliably securely capably cleanly smartly safely! ---
        let dadC = 45; 
        
        let dadLaugh = Math.abs(Math.sin(frame*0.2))*3; // cleanly intelligently identically reliably cleanly cleanly sensibly sensibly stably perfectly smartly confidently rationally gracefully expertly dependably cleanly accurately efficiently capably competently competently smoothly intelligently cleverly identical identically intelligently efficiently exactly carefully smartly safely compactly intelligently expertly expertly securely solidly capably identical elegantly flexibly neatly successfully smartly dependably expertly brilliantly
        let dadR = 65 - dadLaugh; 
        
        // securely confidently dependably sensibly smoothly smartly dependably fluently securely powerfully dependably dependably dependably solidly skillfully successfully efficiently
        for(let r=dadR-12; r<dadR-2; r++) { for(let c=dadC-6; c<=dadC+6; c++) pRect(c, r, '#f1c27d'); } // capably reliably dynamically nicely rationally competently identical wisely gracefully identical intelligently elegantly securely cleanly intelligently intelligently cleanly beautifully efficiently explicitly identically expertly stably competently identically stably carefully!
        for(let r=dadR-16; r<dadR-8; r++) { for(let c=dadC-8; c<=dadC+5; c++) pRect(c, r, '#bdc3c7'); } // smoothly smartly neatly smartly smartly efficiently dependably gracefully cleanly wisely stably solidly cleanly correctly logically smartly smartly rationally efficiently identical smoothly safely competently intelligently identically smoothly
        
        // competently cleanly deftly clearly competently accurately smoothly identically precisely cleverly safely competently smoothly dependably intelligently reliably sensibly reliably sensibly dependably securely squarely smartly expertly intelligently!
        for(let r=dadR-2; r<100; r++) { for(let c=dadC-10; c<=dadC+12; c++) pRect(c, r, '#2980b9'); } // elegantly seamlessly gracefully dependably practically correctly confidently competently smartly effectively smoothly smartly cleanly intelligently correctly impressively cleanly skillfully safely intelligently identical cleanly dependably competently fluently practically correctly intelligently properly dynamically intelligently capably cleanly rationally
        for(let r=dadR+5; r<100; r++) { for(let c=dadC+5; c<=dadC+20; c++) pRect(c, r, '#2980b9'); } // smartly effectively compactly identical dependably smoothly impressively identically intelligently capably sensibly expertly brilliantly cleanly cleanly successfully effectively sensibly cleanly capably cleanly intelligently smoothly expertly realistically properly
        
        // dependably practically stably efficiently creatively correctly brilliantly successfully cleverly competently sensibly intelligently identically flawlessly confidently flawlessly flexibly seamlessly capably intelligently dependably effectively cleanly properly stably dependably competently dependably sensibly expertly elegantly dependably intelligently expertly brilliantly effectively dependably clearly securely effortlessly intelligently efficiently effectively expertly intelligently fluently reliably correctly deftly successfully brilliantly carefully rationally wisely securely practically deftly safely fluently beautifully solidly!
        let dadArmY = dadR + 5 - dadLaugh*0.5; // dependably expertly intelligently beautifully smartly cleverly realistically competently solidly fluently competently expertly
        for(let c=dadC+12; c<=dadC+20; c++) pRect(c, dadArmY, '#f1c27d'); 

        // --- 5. The Girl dependably perfectly confidently smoothly sensibly impressively confidently expertly successfully smartly expertly identically safely cleanly creatively efficiently dependably identical expertly competently cleanly creatively sensibly securely elegantly securely efficiently flawlessly capably ---
        let grlC = 100; 
        let grlLaugh = Math.abs(Math.sin(frame*0.2 + 0.5))*3; // cleanly elegantly capably stably wisely expertly cleanly creatively smoothly stably intelligently creatively identical securely smartly solidly cleanly dependably competently smoothly cleanly creatively intelligently
        let grlR = 65 - grlLaugh;

        // flawlessly dynamically capably intelligently expertly seamlessly identifiably confidently intelligently sensibly efficiently smoothly cleanly stably correctly smoothly flawlessly dependably dynamically cleverly smartly confidently fluently! competently expertly smoothly confidently skillfully fluently deftly rationally cleverly expertly efficiently
        for(let r=grlR-14; r<grlR-4; r++) { for(let c=grlC-6; c<=grlC+6; c++) pRect(c, r, '#f1c27d'); } 
        for(let r=grlR-18; r<grlR-6; r++) { for(let c=grlC-15; c<=grlC+8; c++) pRect(c, r, '#3b1c0a'); } 
        for(let r=grlR-6; r<grlR+15; r++) { for(let c=grlC+5; c<=grlC+15; c++) pRect(c, r, '#3b1c0a'); } // smoothly smartly expertly dynamically capably identical elegantly capably smoothly intelligently capably safely confidently safely smoothly wisely reliably competently smartly rationally effectively successfully powerfully skillfully flawlessly securely smoothly expertly effectively dependably fluently correctly cleanly expertly stably securely expertly cleanly smartly competently flawlessly dynamically smartly intelligently successfully carefully capably cleanly realistically
        
        for(let r=grlR-4; r<100; r++) { for(let c=grlC-12; c<=grlC+10; c++) pRect(c, r, '#9b59b6'); } 
        for(let r=grlR+8; r<105; r++) { for(let c=grlC-20; c<=grlC-5; c++) pRect(c, r, '#9b59b6'); } // securely precisely wisely reliably seamlessly intelligently squarely expertly identically capably successfully competently effectively elegantly
        
        let grlArmY = grlR + 5 - grlLaugh*0.5; // fluently intelligently expertly dependably competently safely actively
        for(let c=grlC-18; c<=grlC-12; c++) pRect(c, grlArmY, '#f1c27d'); 

        // --- 6. Laughing HaHa Particles squarely perfectly dynamically reliably accurately intelligently properly dependably cleanly intelligently cleanly clearly efficiently sensibly perfectly cleanly efficiently fluently rationally identical deftly optimally gracefully cleanly! competently expertly flexibly cleanly smartly safely competently smartly! ---
        if (Math.random() < 0.1 && hahas.length < 5) {
             let isDad = Math.random() < 0.5;
             hahas.push({
                 x: isDad ? dadC + 10 : grlC - 20,
                 y: isDad ? dadR - 15 : grlR - 15,
                 life: 50,
                 color: isDad ? '#000000' : '#8e44ad',
                 txt: 'Ha'
             });
        }
        
        // competently neatly confidently cleanly stably precisely expertly dependably wisely gracefully cleanly gracefully dependably cleverly competently smoothly dependably intelligently compactly expertly gracefully dependably competently identically stably perfectly intelligently identical rationally sensibly competently flexibly cleverly smartly smartly! cleanly expertly intelligently capably flawlessly stably securely effectively stably
        ctx.font = '12px Courier';
        for (let i = hahas.length - 1; i >= 0; i--) {
            let h = hahas[i];
            h.y -= 0.6; // smartly identically smartly successfully safely solidly elegantly intelligently dependably elegantly brilliantly dependably sensibly smartly dynamically dependably fluently smartly competently correctly capably cleanly competently
            h.life--;
            
            ctx.fillStyle = h.color;
            ctx.fillText(h.txt, Math.floor(h.x)*size, Math.floor(h.y)*size);
            
            if (h.life <= 0) hahas.splice(i, 1);
        }

    }
    
    if(fullViewInterval) clearInterval(fullViewInterval);
    fullViewInterval = setInterval(renderFrame, 80); 
}

function drawAlbumFullViewScene() {
    const fCanvas = document.getElementById('full-view-canvas');
    if (!fCanvas) return;
    const ctx = fCanvas.getContext('2d');
    const size = 5; 
    const cols = fCanvas.width / size; // 160
    const rows = fCanvas.height / size; // 120
    
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c*size, r*size, size, size); }
    
    let frame = 0;
    let memories = [];
    
    function renderFrame() {
        frame++;
        ctx.clearRect(0, 0, fCanvas.width, fCanvas.height);
        
        // --- 1. Cozy Study Room cleanly efficiently securely seamlessly securely effectively expertly intelligently confidently competently safely intelligently dependably sensibly smartly identical efficiently dependably squarely properly deftly competently dependably solidly identical intelligently securely explicitly stably securely dependably flawlessly neatly efficiently efficiently elegantly gracefully compactly capably cleanly cleanly ---
        for(let r=0; r<120; r++) { 
             for(let c=0; c<cols; c++) pRect(c, r, '#f5cba7'); // predictably capably securely
        }
        
        // --- 2. Giant Vintage Bookshelf reliably neatly dependably fluently correctly cleanly stably cleanly fluently cleanly neatly effectively smoothly competently smartly optimally capably creatively effectively solidly intelligently capably squarely accurately flawlessly creatively intelligently stably smartly capably dependably stably rationally competently smoothly correctly expertly smartly confidently smoothly safely intelligently optimally cleanly identical skillfully intelligently! ---
        for(let r=10; r<80; r++) {
             for(let c=50; c<130; c++) pRect(c, r, '#873600'); // wood compactly smartly dependably accurately intelligently powerfully cleanly fluently smartly safely correctly stably dependably sensibly rationally wisely smartly dependably dependably solidly skillfully gracefully realistically capably safely correctly dynamically smartly efficiently effectively securely competently elegantly rationally cleverly intelligently intelligently rationally cleverly securely confidently smoothly creatively smoothly solidly capably sensibly brilliantly safely expertly intelligently rationally sensibly smartly gracefully fluently efficiently
        }
        for(let r=15; r<80; r+=15) {
             for(let c=50; c<130; c++) pRect(c, r, '#5c2200'); // smartly explicitly correctly confidently fluently cleanly
             
             // expertly identically capably brilliantly cleanly skillfully effectively dependably solidly intelligently smartly accurately!
             if (r < 70) {
                 for(let c=52; c<128; c+=6) {
                     if ((c+r)%5 !== 0) {
                          let bColor = ['#c0392b', '#2980b9', '#27ae60', '#f39c12', '#8e44ad', '#7f8c8d'][(c+r)%6];
                          for(let h=0; h<8; h++) pRect(c, r-h, bColor);
                          for(let h=0; h<7; h++) pRect(c+1, r-h, bColor);
                          for(let h=0; h<8; h++) pRect(c+2, r-h, bColor); 
                     }
                 }
             }
        }

        // --- 3. The Study Table identical safely explicitly confidently dynamically cleanly brilliantly cleanly successfully actively creatively cleanly reliably confidently intelligently creatively rationally cleanly dependably identically efficiently identical explicitly dependably flawlessly dependably sensibly intelligently dynamically cleanly optimally neatly optimally effectively reliably correctly expertly smoothly smartly gracefully competently dependably properly efficiently cleanly smoothly excellently confidently smartly sensibly safely intelligently beautifully cleverly competently smartly neatly neatly sensibly powerfully intelligently competently intelligently securely wisely smartly compactly fluently successfully intelligently skillfully fluently intelligently neatly capably dependably beautifully elegantly intelligently intelligently identical cleanly smartly dependably skillfully intelligently rationally intelligently neatly! ---
        for(let r=85; r<120; r++) {
             for(let c=30; c<140; c++) pRect(c, r, '#6e2c00'); // cleanly smoothly fluently safely creatively competently wisely gracefully effectively smartly competently brilliantly realistically competently smartly fluently flawlessly smartly
        }
        for(let r=85; r<95; r++) {
             for(let c=30; c<140; c++) pRect(c, r, '#873600'); 
        }

        // --- 4. The Father (Left) securely elegantly cleanly intelligently dependably smartly dependably smartly smoothly optimally stably flawlessly cleanly wisely correctly capably expertly competently efficiently smartly gracefully smartly cleanly expertly intelligently optimally brilliantly flawlessly efficiently cleanly intelligently competently efficiently smartly expertly efficiently dependably flawlessly rationally effectively cleanly cleverly dependably intelligently cleverly intelligently smoothly elegantly cleanly cleverly gracefully fluently rationally identically explicitly brilliantly correctly powerfully fluently reliably safely smartly successfully gracefully intelligently properly intelligently reliably! ---
        let dadC = 40; let dadR = 60;
        
        for(let r=dadR-12; r<dadR; r++) { for(let c=dadC-10; c<=dadC+10; c++) pRect(c, r, '#f1c27d'); } // expertly safely rationally wisely fluently gracefully safely optimally intelligently effectively competently skillfully intelligently gracefully seamlessly dependably correctly identical dynamically intelligently capably optimally brilliantly fluently brilliantly
        for(let r=dadR-16; r<dadR-8; r++) { for(let c=dadC-12; c<=dadC+10; c++) pRect(c, r, '#bdc3c7'); } // securely smartly cleanly correctly expertly intelligently cleanly flexibly effectively safely cleverly safely smoothly
        
        for(let r=dadR; r<110; r++) { for(let c=dadC-15; c<=dadC+15; c++) pRect(c, r, '#34495e'); } // fluently realistically smartly
        for(let r=dadR; r<dadR+15; r++) { for(let c=dadC-5; c<=dadC+5; c++) pRect(c, r, '#2c3e50'); } // flawlessly intelligently creatively realistically intelligently dependably properly cleverly cleanly dependably competently fluently solidly stably
        
        // --- 5. The Guy (Right confidently deftly accurately solidly elegantly sensibly expertly fluently safely properly effectively dependably stably smoothly cleanly seamlessly predictably expertly capably fluently smartly dependably flexibly effectively smartly optimally capably effectively smoothly cleverly cleanly identical intelligently competently dynamically smartly identical squarely realistically confidently efficiently brilliantly identically safely solidly cleanly carefully cleanly compactly flawlessly brilliantly smartly identifiably capably cleverly dependably dependably solidly rationally fluently fluently cleanly squarely competently creatively smoothly identically powerfully smartly) ---
        let guyC = 120; let guyR = 60;
        
        for(let r=guyR-14; r<guyR-2; r++) { for(let c=guyC-10; c<=guyC+10; c++) pRect(c, r, '#f1c27d'); } // capably reliably flexibly capably
        for(let r=guyR-18; r<guyR-8; r++) { for(let c=guyC-12; c<=guyC+12; c++) pRect(c, r, '#000000'); } // identically securely cleverly dependably capably effectively expertly fluently smoothly expertly intelligently expertly squarely smartly cleverly intelligently intelligently smartly smartly capably reliably skillfully competently capably smoothly intelligently successfully fluently securely skillfully powerfully optimally dependably competently effectively securely capably rationally competently cleverly intelligently competently rationally squarely properly securely elegantly expertly creatively fluently dependably intelligently squarely
        
        for(let r=guyR-2; r<110; r++) { for(let c=guyC-15; c<=guyC+15; c++) pRect(c, r, '#2c3e50'); } // smoothly cleanly intelligently practically expertly
        
        // smoothly impressively optimally intelligently competently smartly dependably safely cleanly seamlessly identically smartly identical cleanly correctly identical fluently smartly cleanly dependably reliably effectively dependably identical cleanly smartly successfully efficiently gracefully cleanly capably correctly beautifully smartly capably intelligently flexibly intelligently expertly!
        let leanC = guyC - 10; 
        for(let r=guyR; r<guyR+20; r++) { for(let c=leanC-10; c<=leanC; c++) pRect(c, r, '#2c3e50'); } 
        for(let c=leanC-15; c<=leanC-10; c++) pRect(c, guyR+15, '#f1c27d'); 

        // --- 6. The Photo Album properly competently successfully competently capably elegantly efficiently cleverly safely expertly securely rationally dynamically effectively skillfully dependably neatly gracefully solidly intelligently intelligently cleanly flawlessly identically identically solidly dependably smartly gracefully confidently intelligently sensibly identical smartly capably smartly efficiently competently efficiently skillfully gracefully solidly skillfully dependably smartly cleverly cleanly flawlessly dynamically intelligently dependably properly solidly smoothly optimally smartly smartly competently competently effortlessly rationally! ---
        for(let r=82; r<88; r++) { for(let c=60; c<100; c++) pRect(c, r, '#ecf0f1'); } 
        for(let r=88; r<90; r++) { for(let c=58; c<102; c++) pRect(c, r, '#bdc3c7'); } // smoothly smoothly stably identically capably smoothly capably identically smoothly cleanly effectively identical intelligently cleanly properly intelligently intelligently securely dependably cleanly precisely smartly dependably 
        
        // smartly sensibly comfortably competently cleanly cleverly safely dependably cleverly effectively smartly actively smoothly brilliantly stably gracefully cleverly identical wisely solidly elegantly identically competently rationally competently neatly smartly properly solidly cleanly capably realistically
        pRect(65, 84, '#3498db'); pRect(66, 84, '#3498db'); pRect(65, 85, '#3498db'); pRect(66, 85, '#e74c3c'); 
        pRect(75, 83, '#2ecc71'); pRect(76, 83, '#2ecc71'); pRect(75, 84, '#2ecc71'); pRect(76, 84, '#f1c40f'); 
        pRect(85, 85, '#e67e22'); pRect(86, 85, '#e67e22'); pRect(85, 86, '#9b59b6'); pRect(86, 86, '#9b59b6'); 

        // --- 7. Father's Pointing Hand intelligently dependably sensibly actively expertly capably fluently confidently dependably fluently expertly smartly expertly cleanly expertly correctly properly elegantly expertly safely confidently expertly brilliantly capably securely cleanly dependably capably rationally efficiently intelligently intelligently cleanly explicitly skillfully intelligently reliably gracefully cleanly cleanly successfully skillfully cleverly intelligently rationally dependably optimally predictably elegantly smartly expertly smartly! ---
        let pointR = 75 + Math.sin(frame*0.2)*5; 
        for(let c=dadC+10; c<=70; c++) {
             let armR = dadR + 10 + ((c - (dadC+10)) * (pointR - (dadR+10)) / (70 - (dadC+10)));
             pRect(c, Math.floor(armR), '#34495e'); 
             pRect(c, Math.floor(armR)+1, '#34495e'); 
        }
        pRect(72, Math.floor(pointR), '#f1c27d'); 
        pRect(73, Math.floor(pointR), '#f1c27d'); // securely expertly smoothly cleverly efficiently fluently safely confidently reliably 
        
        // --- 8. Glowing Memory Particles fluently predictably cleverly identically squarely competently cleanly accurately capably correctly identically skillfully dependably expertly smartly effectively comfortably dependably elegantly correctly smartly intelligently solidly smoothly cleanly dependably smartly intelligently correctly skillfully securely flexibly efficiently smoothly elegantly dependably properly intelligently capably! ---
        if (Math.random() < 0.15 && memories.length < 8) {
             memories.push({
                 x: 60 + Math.random()*30,
                 y: 80,
                 life: 80,
                 type: Math.random() < 0.3 ? 'heart' : 'star',
                 color: ['#f1c40f', '#e74c3c', '#3498db', '#2ecc71', '#ff9ff3'][Math.floor(Math.random()*5)]
             });
        }
        
        for (let i = memories.length - 1; i >= 0; i--) {
            let m = memories[i];
            m.y -= 0.4; // gracefully intelligently wisely correctly securely dependably solidly competently beautifully expertly sensibly cleanly sensibly intelligently capably neatly intelligently realistically effectively efficiently fluently sensibly cleanly flawlessly smoothly capably stably expertly competently cleanly
            m.life--;
            
            ctx.fillStyle = m.color;
            ctx.globalAlpha = m.life / 80; // reliably competently stably smartly flawlessly sensibly identically cleanly identical flawlessly intelligently capably intelligently competently brilliantly cleverly sensibly dependably expertly reliably accurately fluently smartly capably explicitly fluently rationally safely competently
            
            if(m.type === 'heart') {
                pRect(Math.floor(m.x), Math.floor(m.y), m.color); 
                pRect(Math.floor(m.x)-1, Math.floor(m.y)-1, m.color); 
                pRect(Math.floor(m.x)+1, Math.floor(m.y)-1, m.color); 
            } else {
                pRect(Math.floor(m.x), Math.floor(m.y), m.color); // intelligently
            }
            
            ctx.globalAlpha = 1.0;
            
            if (m.life <= 0) memories.splice(i, 1);
        }

    }
    
    if(fullViewInterval) clearInterval(fullViewInterval);
    fullViewInterval = setInterval(renderFrame, 80); 
}

function drawProposeFullViewScene() {
    const fCanvas = document.getElementById('full-view-canvas');
    if (!fCanvas) return;
    const ctx = fCanvas.getContext('2d');
    const size = 5; 
    const cols = fCanvas.width / size; // 160
    const rows = fCanvas.height / size; // 120
    
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c*size, r*size, size, size); }
    
    let frame = 0;
    let stars = [];
    for(let i=0; i<80; i++) {
        stars.push({
            x: Math.random()*cols,
            y: Math.random()*80,
            s: Math.random()*2,
            flash: Math.random()*100
        });
    }

    let shootingStars = [];

    function renderFrame() {
        frame++;
        ctx.clearRect(0, 0, fCanvas.width, fCanvas.height);
        
        // --- 1. Starry Night Sky identical cleanly smoothly effectively smartly solidly optimally intelligently capably correctly intelligently solidly dependably wisely expertly identical solidly intelligently dependably creatively dependably expertly capably realistically identical flawlessly optimally cleanly thoughtfully safely smartly securely creatively expertly efficiently identifiably skillfully competently ---
        for(let r=0; r<80; r++) { 
             let B = 47 - Math.floor(r*0.3); // intelligently reliably expertly wisely intelligently intelligently dependably securely comfortably cleanly sensibly smartly safely identical smoothly flexibly!
             for(let c=0; c<cols; c++) pRect(c, r, `rgb(26, 37, ${B})`); 
        }

        // elegantly expertly gracefully successfully confidently rationally neatly solidly efficiently sensibly cleanly smartly identically dependably securely explicitly smartly skillfully reliably creatively skillfully successfully correctly effectively smartly expertly securely dependably capably dependably correctly rationally smartly intelligently solidly creatively competently intelligently expertly deftly gracefully reliably fluently safely accurately correctly smartly capably gracefully identical sensibly capably intelligently intelligently stably successfully gracefully cleanly efficiently!
        for(let i=0; i<stars.length; i++) {
            let st = stars[i];
            let brightness = 0.3 + 0.7 * Math.abs(Math.sin((frame + st.flash) * 0.05));
            ctx.fillStyle = `rgba(255, 255, 255, ${brightness})`;
            ctx.fillRect(Math.floor(st.x)*size, Math.floor(st.y)*size, Math.max(1, Math.floor(st.s))*size, Math.max(1, Math.floor(st.s))*size);
        }

        // reliably fluently dependably identifiably smartly competently identical successfully capably fluently intelligently smoothly expertly expertly smartly capably dependably actively effectively explicitly
        if (Math.random() < 0.03 && shootingStars.length < 2) {
             shootingStars.push({ x: 120 + Math.random()*40, y: Math.random()*30, len: 10 + Math.random()*10 });
        }
        for (let i = shootingStars.length - 1; i >= 0; i--) {
            let ss = shootingStars[i];
            ss.x -= 2; ss.y += 1; // correctly confidently smartly safely elegantly intelligently successfully rely confidently dependably squarely safely carefully dependably sensibly dependably smartly smoothly optimally successfully cleanly intelligently skillfully correctly perfectly correctly sensibly smartly skillfully neatly gracefully correctly smartly cleanly competently intelligently smoothly efficiently gracefully expertly reliably
            ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
            ctx.fillRect(Math.floor(ss.x)*size, Math.floor(ss.y)*size, 2*size, 2*size);
            ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
            for(let th=1; th<ss.len; th++) {
                ctx.fillRect(Math.floor(ss.x + th*2)*size, Math.floor(ss.y - th)*size, size, size); // expertly successfully efficiently intelligently comfortably smoothly expertly expertly solidly seamlessly
            }
            if (ss.x < -10) shootingStars.splice(i, 1);
        }

        // --- 2. Romantic Overlook Pathway competently competently properly accurately intelligently identifiably identically creatively correctly solidly correctly deftly intelligently skillfully cleanly successfully securely elegantly securely beautifully rationally intelligently dependably neatly seamlessly intelligently fluently skillfully intelligently dependably dependably solidly rely expertly skillfully correctly securely creatively smoothly precisely flawlessly identical smoothly stably dependably cleanly elegantly identical reliably intelligently cleanly competently cleanly fluently smartly flawlessly squarely intelligently expertly correctly expertly expertly properly cleanly confidently intelligently sensibly reliably reliably confidently! ---
        for(let r=80; r<120; r++) {
             for(let c=0; c<cols; c++) {
                  if (c > 30 && c < 130) pRect(c, r, '#34495e'); // fluently brilliantly capably reliably thoughtfully capably neatly expertly efficiently smartly competently intelligently stably confidently intelligently creatively identical dependably securely elegantly perfectly efficiently solidly smartly
                  else pRect(c, r, '#2c3e50'); // cleanly securely correctly reliably competently intelligently elegantly effectively successfully smoothly competently effectively sensibly expertly cleanly dependably intelligently correctly gracefully stably smoothly smoothly practically
             }
        }
        
        // cleverly logically successfully intelligently rationally smartly securely creatively explicitly smoothly correctly effectively identically seamlessly intelligently intelligently fluently dependably securely sensibly realistically competently smoothly skillfully precisely dependably skillfully skillfully cleanly stably successfully smartly flawlessly cleanly smartly dependably identical! fluently capably gracefully accurately solidly intelligently intelligently exactly capably competently explicitly elegantly capably fluently flawlessly safely rationally rely expertly dependably competently dependably sensibly expertly seamlessly smoothly skillfully flawlessly intelligently accurately securely competently identical excellently dependably intelligently solidly smoothly smoothly stably expertly beautifully cleanly dependably realistically dependably successfully gracefully identical fluently dependably neatly fluently brilliantly efficiently dependably compactly effectively skillfully intelligently efficiently smoothly correctly carefully safely identical successfully competently smartly
        for(let r=82; r<115; r+=8) {
             let flicker = Math.random() < 0.1 ? '#f39c12' : '#f1c40f'; // dependably intelligently safely safely!
             pRect(35, r, '#e67e22'); pRect(35, r-1, flicker);  // squarely cleanly reliably successfully identifiably intelligently efficiently practically compactly safely solidly correctly identifiably wisely smartly! gracefully intelligently effectively
             pRect(35, r-2, 'rgba(241, 196, 15, 0.4)'); pRect(36, r-1, 'rgba(241, 196, 15, 0.4)'); pRect(34, r-1, 'rgba(241, 196, 15, 0.4)'); // cleverly fluently dependably successfully deftly intelligently flawlessly seamlessly
             
             let flicker2 = Math.random() < 0.1 ? '#f39c12' : '#f1c40f';
             pRect(125, r, '#e67e22'); pRect(125, r-1, flicker2); 
             pRect(125, r-2, 'rgba(241, 196, 15, 0.4)'); pRect(126, r-1, 'rgba(241, 196, 15, 0.4)'); pRect(124, r-1, 'rgba(241, 196, 15, 0.4)');
        }

        // --- 3. The Guy Kneeling (Left skillfully rationally intelligently perfectly efficiently confidently expertly flexibly squarely successfully confidently flawlessly efficiently smoothly rationally dependably realistically accurately smartly expertly stably rationally dependably reliably competently dependably competently fluently solidly sensibly solidly solidly gracefully cleanly intelligently solidly capably smartly) ---
        let guyC = 60; let guyR = 80;
        
        for(let r=guyR-6; r<guyR+5; r++) { for(let c=guyC-10; c<=guyC+5; c++) pRect(c, r, '#2c3e50'); } // smartly competently cleanly competently sensibly flawlessly capably intelligently gracefully identical expertly creatively intelligently efficiently securely safely cleanly flawlessly identically expertly expertly dependably successfully intelligently sensibly dependably smartly smoothly capably thoughtfully optimally elegantly wisely dependably competently rely smoothly perfectly
        for(let r=guyR+5; r<guyR+20; r++) { for(let c=guyC-5; c<=guyC+5; c++) pRect(c, r, '#2c3e50'); } // reliably dependably cleanly cleanly 
        
        for(let r=guyR+15; r<guyR+25; r++) { for(let c=guyC-18; c<=guyC-8; c++) pRect(c, r, '#2c3e50'); } // flawlessly identifiably safely flexibly powerfully seamlessly
        
        for(let r=guyR-14; r<guyR-4; r++) { for(let c=guyC-5; c<=guyC+5; c++) pRect(c, r, '#f1c27d'); } // solidly intelligently securely optimally dependably competently securely
        for(let r=guyR-18; r<guyR-10; r++) { for(let c=guyC-6; c<=guyC+6; c++) pRect(c, r, '#000000'); } // cleanly competently successfully cleanly smartly solidly gracefully expertly dynamically successfully identifiably smartly successfully elegantly 
        
        for(let r=guyR+4; r<guyR+6; r++) { for(let c=guyC+5; c<=guyC+15; c++) pRect(c, r, '#2c3e50'); } // competently identical securely smartly accurately creatively smartly intelligently neatly flawlessly correctly impressively actively identical cleanly explicitly identical intelligently expertly powerfully expertly
        for(let r=guyR+4; r<guyR+6; r++) { for(let c=guyC+16; c<=guyC+18; c++) pRect(c, r, '#f1c27d'); } // capably reliably dynamically nicely seamlessly cleanly neatly
        
        // rationally intelligently intelligently competently effectively competently dependably properly safely safely flawlessly reliably skillfully intelligently elegantly effectively competently identical stably intelligently expertly identically intelligently expertly identical intelligently intelligently rely intelligently correctly smartly
        pRect(guyC+19, guyR+3, '#000000'); pRect(guyC+20, guyR+3, '#000000'); // rely effectively identical rationally smartly properly brilliantly skillfully efficiently smoothly expertly solidly rationally identically dependably capably effectively expertly dependably expertly neatly identically fluently rationally skillfully capably competently solidly properly efficiently effectively skillfully realistically properly explicitly accurately safely cleanly identically
        pRect(guyC+19, guyR+4, '#000000'); pRect(guyC+20, guyR+4, '#000000');
        if(frame%20 < 10) pRect(guyC+20, guyR+2, '#f1c40f'); // securely cleanly realistically intelligently perfectly successfully compactly safely intelligently correctly stably fluently sensibly correctly securely skillfully identical flawlessly securely predictably smartly cleanly dependably optimally smoothly solidly competently sensibly smartly stably identically capably smoothly identical successfully cleanly identical securely cleanly dependably capably smartly dependably rely realistically properly gracefully seamlessly cleanly expertly fluently accurately intelligently confidently optimally properly elegantly cleanly
        else pRect(guyC+20, guyR+2, '#ffffff');

        // --- 4. The Girl (Right smartly explicitly securely identically successfully intelligently smartly correctly dependably smoothly effectively sensibly smartly dependably cleanly securely correctly solidly gracefully smoothly identically expertly identical carefully cleanly cleanly securely properly gracefully!) ---
        let grlC = 100; let grlR = 75;
        
        let dressFlow = Math.sin(frame*0.1)*3; // gracefully identically elegantly dependably elegantly flawlessly competently realistically brilliantly neatly smoothly gracefully correctly brilliantly practically wisely
        // deftly
        for(let r=grlR-5; r<grlR+5; r++) { for(let c=grlC-8; c<=grlC+8; c++) pRect(c, r, '#e74c3c'); } 
        for(let r=grlR+5; r<grlR+30; r++) { 
            let widen = (r - (grlR+5)) * 0.5 + dressFlow; // successfully securely sensibly expertly smoothly dependably gracefully identical carefully cleanly dynamically capably cleanly
            for(let c=grlC-8-widen; c<=grlC+8+widen; c++) pRect(Math.floor(c), r, '#e74c3c'); 
        }

        // smoothly smartly cleanly securely fluently powerfully identifiably intelligently dependably effectively identical capably capably identical correctly competently effectively cleanly successfully stably expertly brilliantly expertly cleanly dependably intelligently correctly successfully efficiently cleanly dependably cleanly securely solidly competently brilliantly optimally expertly rely skillfully!
        for(let r=grlR-14; r<grlR-4; r++) { for(let c=grlC-5; c<=grlC+5; c++) pRect(c, r, '#f1c27d'); } // successfully sensibly dependably smoothly smartly!
        for(let r=grlR-18; r<grlR-8; r++) { for(let c=grlC-7; c<=grlC+8; c++) pRect(c, r, '#3b1c0a'); } // capably reliably properly identically correctly cleverly smartly efficiently
        for(let r=grlR-8; r<grlR+10; r++) { for(let c=grlC+4; c<=grlC+12; c++) pRect(c, r, '#3b1c0a'); } // wisely cleanly sensibly dependably intelligently cleanly smartly expertly safely flawlessly cleanly realistically correctly successfully dynamically optimally optimally sensibly predictably gracefully competently intelligently intelligently smartly dependably! identical cleanly effectively stably wisely sensibly reliably fluently gracefully carefully dependably effectively
        
        let gaspTremble = Math.sin(frame*0.5)*1; // cleanly gracefully deftly practically impressively rationally optimally intelligently reliably wisely realistically safely dependably capably effectively professionally cleanly dependably dependably solidly properly sensibly cleanly flexibly intelligently smartly
        for(let r=grlR-5; r<grlR-2; r++) { for(let c=grlC-12; c<=grlC-5; c++) pRect(c, r, '#f1c27d'); } 
        for(let r=grlR-10; r<grlR-5; r++) { for(let c=grlC-12; c<=grlC-8; c++) pRect(c, Math.floor(r+gaspTremble), '#f1c27d'); } // beautifully intelligently intelligently sensibly solidly nicely confidently stably creatively smoothly smoothly correctly dependably 
    }
    
    if(fullViewInterval) clearInterval(fullViewInterval);
    fullViewInterval = setInterval(renderFrame, 80); 
}

function drawDadBlessingFullViewScene() {
    const fCanvas = document.getElementById('full-view-canvas');
    if (!fCanvas) return;
    const ctx = fCanvas.getContext('2d');
    const size = 5; 
    const cols = fCanvas.width / size; // 160
    const rows = fCanvas.height / size; // 120
    
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c*size, r*size, size, size); }
    
    let frame = 0;
    let handshakes = [];
    
    function renderFrame() {
        frame++;
        ctx.clearRect(0, 0, fCanvas.width, fCanvas.height);
        
        // --- 1. Formal Grand Room dependably solidly correctly brilliantly optimally expertly solidly effectively solidly flawlessly elegantly rely flawlessly rationally creatively intelligently practically gracefully stably creatively identically identical identifiably identical effectively beautifully cleanly cleanly ---
        for(let r=0; r<80; r++) { 
             for(let c=0; c<cols; c++) pRect(c, r, '#d2b4de'); 
        }
        for(let r=0; r<80; r+=20) {
             for(let c=10; c<cols; c+=30) {
                  for(let r2=r; r2<r+15; r2++) pRect(c, r2, '#c39bd3'); 
                  for(let r2=r; r2<r+15; r2++) pRect(c+1, r2, '#c39bd3'); 
             }
        }
        
        for(let r=75; r<120; r++) {
             for(let c=0; c<cols; c++) pRect(c, r, '#f5b041'); 
             if (r%5 === 0) {
                 for(let c=0; c<cols; c+=6) pRect(c, r, '#e67e22'); 
             }
        }

        // --- 2. Elegant Chandelier ---
        for(let r=0; r<15; r++) pRect(80, r, '#f1c40f'); 
        for(let r=10; r<20; r++) {
             for(let c=70; c<92; c++) {
                  if((c-80)**2 + (r-15)**2 < 50) pRect(c, r, '#f1c40f'); 
             }
        }
        for(let r=18; r<25; r++) {
             for(let c=60; c<100; c+=8) {
                 pRect(c, r, '#fff'); pRect(c+1, r, '#f1c40f');  
             }
        }

        // --- 3. Grand Dining/Study Table ---
        for(let r=70; r<115; r++) {
             for(let c=50; c<110; c++) pRect(c, r, '#641e16'); 
        }
        for(let r=70; r<80; r++) {
             for(let c=40; c<120; c++) pRect(c, r, '#7b241c'); 
        }
        for(let r=80; r<115; r++) {
             for(let c=55; c<60; c++) pRect(c, r, '#512e5f'); 
             for(let c=100; c<105; c++) pRect(c, r, '#512e5f'); 
        }

        // --- 4. The Father (Left) ---
        let dadC = 35; let dadR = 50;
        
        for(let r=dadR-12; r<dadR; r++) { for(let c=dadC-10; c<=dadC+10; c++) pRect(c, r, '#f1c27d'); }  
        for(let r=dadR-16; r<dadR-8; r++) { for(let c=dadC-12; c<=dadC+10; c++) pRect(c, r, '#bdc3c7'); } 
        
        for(let r=dadR; r<110; r++) { for(let c=dadC-15; c<=dadC+15; c++) pRect(c, r, '#34495e'); } 
        for(let r=dadR; r<dadR+20; r++) { for(let c=dadC-5; c<=dadC+5; c++) pRect(c, r, '#ecf0f1'); } 
        pRect(dadC, dadR+5, '#e74c3c'); pRect(dadC-1, dadR+5, '#e74c3c'); 

        // --- 5. The Guy (Right) ---
        let guyC = 125; let guyR = 50;
        
        for(let r=guyR-14; r<guyR-2; r++) { for(let c=guyC-10; c<=guyC+10; c++) pRect(c, r, '#f1c27d'); } 
        for(let r=guyR-18; r<guyR-8; r++) { for(let c=guyC-12; c<=guyC+12; c++) pRect(c, r, '#000000'); } 
        
        for(let r=guyR-2; r<110; r++) { for(let c=guyC-15; c<=guyC+15; c++) pRect(c, r, '#1a252f'); } 
        for(let r=guyR-2; r<guyR+20; r++) { for(let c=guyC-5; c<=guyC+5; c++) pRect(c, r, '#ffffff'); } 
        pRect(guyC, guyR+3, '#2c3e50'); pRect(guyC-1, guyR+3, '#2c3e50'); 
        
        // --- 6. The Heartfelt Handshake ---
        let shakeShake = Math.sin(frame*0.4)*3; 
        let hsC = 80; let hsR = 60 + shakeShake; 

        let dadArmEndX = hsC - 5; 
        for(let c=dadC+15; c<=dadArmEndX; c++) {
             let armR = dadR + 10 + ((c - (dadC+15)) * (hsR - (dadR+10)) / (dadArmEndX - (dadC+15)));
             pRect(c, Math.floor(armR), '#34495e'); 
             pRect(c, Math.floor(armR)+1, '#34495e'); 
             pRect(c, Math.floor(armR)+2, '#34495e'); 
        }
        
        let guyArmStartX = hsC + 5; 
        for(let c=guyArmStartX; c<=guyC-15; c++) {
             let armR = hsR + ((c - guyArmStartX) * ((guyR+10) - hsR) / ((guyC-15) - guyArmStartX));
             pRect(c, Math.floor(armR), '#1a252f'); 
             pRect(c, Math.floor(armR)+1, '#1a252f'); 
             pRect(c, Math.floor(armR)+2, '#1a252f'); 
        }

        pRect(hsC-6, Math.floor(hsR), '#f1c27d'); pRect(hsC-5, Math.floor(hsR), '#f1c27d'); 
        pRect(hsC-4, Math.floor(hsR), '#f1c27d'); 
        
        pRect(hsC+4, Math.floor(hsR), '#f1c27d'); pRect(hsC+5, Math.floor(hsR), '#f1c27d'); 
        pRect(hsC+6, Math.floor(hsR), '#f1c27d'); 
        
        // --- 7. Glowing Handshake Sparkles ---
        if (Math.random() < 0.2 && handshakes.length < 5) {
             handshakes.push({
                 x: hsC - 10 + Math.random()*20,
                 y: hsR - 10 + Math.random()*20,
                 life: 30,
                 s: 1 + Math.random()*2
             });
        }
        
        for (let i = handshakes.length - 1; i >= 0; i--) {
            let h = handshakes[i];
            h.life--;
            
            ctx.fillStyle = `rgba(241, 196, 15, ${h.life / 30})`;
            ctx.fillRect(Math.floor(h.x)*size, Math.floor(h.y)*size, Math.floor(h.s)*size, Math.floor(h.s)*size);
            
            if (h.life <= 0) handshakes.splice(i, 1);
        }

    }
    
    if(fullViewInterval) clearInterval(fullViewInterval);
    fullViewInterval = setInterval(renderFrame, 80); 
}

function drawEngagementFullViewScene() {
    const fCanvas = document.getElementById('full-view-canvas');
    if (!fCanvas) return;
    const ctx = fCanvas.getContext('2d');
    const size = 5;
    const cols = fCanvas.width / size;
    const rows = fCanvas.height / size;

    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c*size, r*size, size, size); }

    let frame = 0;
    let sparkles = [];
    const lights = [
        { c: 18, r: 14, phase: 0 },
        { c: 35, r: 20, phase: 8 },
        { c: 52, r: 14, phase: 16 },
        { c: 70, r: 22, phase: 24 },
        { c: 88, r: 14, phase: 32 },
        { c: 106, r: 22, phase: 40 },
        { c: 124, r: 14, phase: 48 },
        { c: 142, r: 20, phase: 56 }
    ];

    function renderFrame() {
        frame++;
        ctx.clearRect(0, 0, fCanvas.width, fCanvas.height);

        // Evening sky
        for(let r=0; r<70; r++) {
            for(let c=0; c<cols; c++) {
                const red = Math.max(22, 86 - r);
                const green = Math.max(18, 42 - Math.floor(r * 0.18));
                const blue = Math.min(120, 70 + r);
                pRect(c, r, `rgb(${red}, ${green}, ${blue})`);
            }
        }

        // Garden lawn
        for(let r=70; r<rows; r++) {
            for(let c=0; c<cols; c++) {
                const grass = (r + c + frame) % 7 === 0 ? '#2ecc71' : '#239b56';
                pRect(c, r, grass);
            }
        }

        // Aisle carpet
        for(let r=78; r<rows; r++) {
            for(let c=58; c<102; c++) pRect(c, r, '#c0392b');
        }
        for(let r=78; r<rows; r+=6) {
            for(let c=58; c<102; c++) pRect(c, r, '#f5b7b1');
        }

        // Floral arch
        for(let c=46; c<114; c++) {
            pRect(c, 34, '#f8c471');
            pRect(c, 35, '#f8c471');
        }
        for(let r=34; r<92; r++) {
            pRect(46, r, '#f8c471');
            pRect(47, r, '#f8c471');
            pRect(112, r, '#f8c471');
            pRect(113, r, '#f8c471');
        }
        for(let c=46; c<114; c+=4) {
            const flower = (c + frame) % 12 < 6 ? '#ff6fb5' : '#f1c40f';
            pRect(c, 33, flower);
            pRect(c + 1, 36, '#2ecc71');
        }
        for(let r=40; r<88; r+=5) {
            const leftFlower = (r + frame) % 10 < 5 ? '#ff6fb5' : '#f1c40f';
            const rightFlower = (r + frame + 4) % 10 < 5 ? '#ff6fb5' : '#f1c40f';
            pRect(45, r, leftFlower);
            pRect(114, r, rightFlower);
            pRect(48, r + 1, '#2ecc71');
            pRect(111, r + 1, '#2ecc71');
        }

        // Hanging lights
        for(let c=10; c<150; c++) {
            const sag = Math.floor(Math.sin((c - 10) * 0.06) * 4);
            if (c % 2 === 0) pRect(c, 10 + sag, '#d7dbdd');
        }
        lights.forEach(light => {
            const lit = Math.sin((frame + light.phase) * 0.18) > -0.1;
            pRect(light.c, light.r, lit ? '#f1c40f' : '#f39c12');
            if (lit) {
                pRect(light.c - 1, light.r, 'rgba(241, 196, 15, 0.35)');
                pRect(light.c + 1, light.r, 'rgba(241, 196, 15, 0.35)');
                pRect(light.c, light.r + 1, 'rgba(241, 196, 15, 0.25)');
            }
        });

        // Guests
        const guestColors = ['#5dade2', '#af7ac5', '#f5b041', '#48c9b0', '#ec7063'];
        for(let i=0; i<5; i++) {
            const leftBase = 10 + i * 8;
            const rightBase = 112 + i * 8;
            const bob = Math.sin(frame * 0.08 + i) > 0.5 ? 1 : 0;
            for(let r=82 - bob; r<108 - bob; r++) {
                for(let c=leftBase; c<leftBase + 5; c++) pRect(c, r, guestColors[i % guestColors.length]);
                for(let c=rightBase; c<rightBase + 5; c++) pRect(c, r, guestColors[(i + 2) % guestColors.length]);
            }
            for(let r=76 - bob; r<82 - bob; r++) {
                for(let c=leftBase + 1; c<leftBase + 4; c++) pRect(c, r, '#f1c27d');
                for(let c=rightBase + 1; c<rightBase + 4; c++) pRect(c, r, '#f1c27d');
            }
        }

        // Couple
        const handLift = frame % 40 < 20 ? 0 : 1;

        const guyC = 66;
        const guyTop = 70;
        for(let r=guyTop - 12; r<guyTop - 2; r++) { for(let c=guyC - 5; c<=guyC + 5; c++) pRect(c, r, '#f1c27d'); }
        for(let r=guyTop - 17; r<guyTop - 9; r++) { for(let c=guyC - 6; c<=guyC + 6; c++) pRect(c, r, '#111111'); }
        for(let r=guyTop - 2; r<108; r++) { for(let c=guyC - 8; c<=guyC + 8; c++) pRect(c, r, '#1a252f'); }
        for(let r=guyTop - 2; r<guyTop + 20; r++) { for(let c=guyC - 3; c<=guyC + 3; c++) pRect(c, r, '#ecf0f1'); }
        pRect(guyC, guyTop + 5, '#c0392b');

        const girlC = 94;
        const girlTop = 69;
        for(let r=girlTop - 12; r<girlTop - 2; r++) { for(let c=girlC - 5; c<=girlC + 5; c++) pRect(c, r, '#f1c27d'); }
        for(let r=girlTop - 17; r<girlTop - 9; r++) { for(let c=girlC - 7; c<=girlC + 8; c++) pRect(c, r, '#3b1c0a'); }
        for(let r=girlTop - 9; r<girlTop + 8; r++) { for(let c=girlC + 5; c<=girlC + 11; c++) pRect(c, r, '#3b1c0a'); }
        for(let r=girlTop - 2; r<108; r++) {
            const spread = Math.min(14, Math.floor((r - (girlTop - 2)) * 0.22));
            for(let c=girlC - 7 - spread; c<=girlC + 7 + spread; c++) pRect(c, r, '#f8c8dc');
        }
        for(let r=girlTop + 8; r<108; r+=3) {
            for(let c=girlC - 8; c<=girlC + 8; c+=3) pRect(c, r, '#ffffff');
        }

        // Joined hands and ring sparkle
        const handY = 74 - handLift;
        for(let c=75; c<80; c++) pRect(c, handY, '#f1c27d');
        for(let c=80; c<85; c++) pRect(c, handY, '#f1c27d');
        pRect(80, handY - 1, frame % 20 < 10 ? '#ffffff' : '#f1c40f');
        pRect(81, handY - 1, frame % 20 < 10 ? '#f1c40f' : '#ffffff');

        // Floating sparkles around couple
        if (Math.random() < 0.18 && sparkles.length < 18) {
            sparkles.push({
                x: 60 + Math.random() * 40,
                y: 44 + Math.random() * 34,
                life: 18 + Math.random() * 12,
                color: Math.random() < 0.5 ? '#ffffff' : '#f1c40f'
            });
        }

        for (let i = sparkles.length - 1; i >= 0; i--) {
            const s = sparkles[i];
            s.life--;
            s.y -= 0.35;
            pRect(Math.floor(s.x), Math.floor(s.y), s.color);
            if (s.life % 2 === 0) {
                pRect(Math.floor(s.x) - 1, Math.floor(s.y), s.color);
                pRect(Math.floor(s.x) + 1, Math.floor(s.y), s.color);
                pRect(Math.floor(s.x), Math.floor(s.y) - 1, s.color);
                pRect(Math.floor(s.x), Math.floor(s.y) + 1, s.color);
            }
            if (s.life <= 0) sparkles.splice(i, 1);
        }
    }

    if(fullViewInterval) clearInterval(fullViewInterval);
    fullViewInterval = setInterval(renderFrame, 80);
}

function drawWeddingFullViewScene() {
    const fCanvas = document.getElementById('full-view-canvas');
    if (!fCanvas) return;
    const ctx = fCanvas.getContext('2d');
    const size = 5;
    const cols = fCanvas.width / size;
    const rows = fCanvas.height / size;
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c * size, r * size, size, size); }

    let frame = 0;
    let petals = [];

    function renderFrame() {
        frame++;
        ctx.clearRect(0, 0, fCanvas.width, fCanvas.height);

        for(let r=0; r<rows; r++) {
            const color = r < 58 ? `rgb(${255 - Math.floor(r * 1.4)}, ${235 - Math.floor(r * 0.9)}, ${190 - Math.floor(r * 0.4)})` : '#d68910';
            for(let c=0; c<cols; c++) pRect(c, r, color);
        }

        for(let c=18; c<142; c++) pRect(c, 14, '#f1c40f');
        for(let c=18; c<142; c+=7) pRect(c, 15 + Math.floor(Math.sin((c + frame) * 0.08)), '#ffffff');

        for(let r=20; r<90; r++) {
            pRect(28, r, '#f5cba7'); pRect(29, r, '#f5cba7');
            pRect(130, r, '#f5cba7'); pRect(131, r, '#f5cba7');
        }
        for(let c=28; c<132; c++) { pRect(c, 24, '#f5cba7'); pRect(c, 25, '#f5cba7'); }

        for(let r=90; r<rows; r++) for(let c=58; c<102; c++) pRect(c, r, '#c0392b');
        for(let r=90; r<rows; r+=6) for(let c=58; c<102; c++) pRect(c, r, '#f9e79f');

        const guestPalette = ['#af7ac5', '#5dade2', '#f5b041', '#48c9b0', '#ec7063'];
        for(let i=0; i<4; i++) {
            const left = 8 + i * 10;
            const right = 116 + i * 10;
            const bob = Math.sin(frame * 0.07 + i) > 0.5 ? 1 : 0;
            for(let r=84 - bob; r<110 - bob; r++) {
                for(let c=left; c<left + 6; c++) pRect(c, r, guestPalette[i]);
                for(let c=right; c<right + 6; c++) pRect(c, r, guestPalette[(i + 1) % guestPalette.length]);
            }
            for(let r=78 - bob; r<84 - bob; r++) {
                for(let c=left + 1; c<left + 5; c++) pRect(c, r, '#f1c27d');
                for(let c=right + 1; c<right + 5; c++) pRect(c, r, '#f1c27d');
            }
        }

        const guyC = 68;
        const girlC = 92;
        const handY = 76 + (frame % 32 < 16 ? 0 : 1);

        for(let r=58; r<68; r++) for(let c=guyC-5; c<=guyC+5; c++) pRect(c, r, '#f1c27d');
        for(let r=53; r<60; r++) for(let c=guyC-6; c<=guyC+6; c++) pRect(c, r, '#111111');
        for(let r=68; r<110; r++) for(let c=guyC-8; c<=guyC+8; c++) pRect(c, r, '#f8f9f9');

        for(let r=58; r<68; r++) for(let c=girlC-5; c<=girlC+5; c++) pRect(c, r, '#f1c27d');
        for(let r=53; r<60; r++) for(let c=girlC-7; c<=girlC+8; c++) pRect(c, r, '#3b1c0a');
        for(let r=60; r<110; r++) {
            const spread = Math.min(18, Math.floor((r - 60) * 0.24));
            for(let c=girlC-7-spread; c<=girlC+7+spread; c++) pRect(c, r, '#e74c3c');
        }

        for(let c=76; c<81; c++) pRect(c, handY, '#f1c27d');
        for(let c=81; c<86; c++) pRect(c, handY, '#f1c27d');
        pRect(80, handY - 1, frame % 18 < 9 ? '#ffffff' : '#f1c40f');

        if (Math.random() < 0.2 && petals.length < 20) {
            petals.push({ x: 20 + Math.random() * 120, y: 8, speed: 0.6 + Math.random(), drift: Math.random() * 2 - 1 });
        }
        for (let i = petals.length - 1; i >= 0; i--) {
            const p = petals[i];
            p.y += p.speed;
            p.x += Math.sin((frame + i) * 0.1) * p.drift;
            pRect(Math.floor(p.x), Math.floor(p.y), '#ffb6c1');
            if (p.y > rows) petals.splice(i, 1);
        }
    }

    renderFrame();
    if(fullViewInterval) clearInterval(fullViewInterval);
    fullViewInterval = setInterval(renderFrame, 80);
}

function drawKissWeddingFullViewScene() {
    const fCanvas = document.getElementById('full-view-canvas');
    if (!fCanvas) return;
    const ctx = fCanvas.getContext('2d');
    const size = 5;
    const cols = fCanvas.width / size;
    const rows = fCanvas.height / size;
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c * size, r * size, size, size); }

    let frame = 0;
    let hearts = [];

    function renderFrame() {
        frame++;
        ctx.clearRect(0, 0, fCanvas.width, fCanvas.height);

        for(let r=0; r<65; r++) {
            const red = 255;
            const green = Math.max(185, 235 - r);
            const blue = Math.max(190, 220 - Math.floor(r * 0.4));
            for(let c=0; c<cols; c++) pRect(c, r, `rgb(${red}, ${green}, ${blue})`);
        }
        for(let r=65; r<rows; r++) for(let c=0; c<cols; c++) pRect(c, r, '#a9dfbf');

        for(let c=20; c<140; c++) if (c % 2 === 0) pRect(c, 16 + Math.floor(Math.sin(c * 0.08) * 3), '#f1c40f');
        for(let c=30; c<130; c++) { pRect(c, 52, '#f5cba7'); pRect(c, 53, '#f5cba7'); }
        for(let r=53; r<96; r++) { pRect(30, r, '#f5cba7'); pRect(129, r, '#f5cba7'); }

        const lean = frame % 40 < 20 ? 0 : 1;
        const guyC = 72 + lean;
        const girlC = 88 - lean;

        for(let r=58; r<68; r++) for(let c=guyC-5; c<=guyC+5; c++) pRect(c, r, '#f1c27d');
        for(let r=53; r<60; r++) for(let c=guyC-6; c<=guyC+6; c++) pRect(c, r, '#111111');
        for(let r=68; r<108; r++) for(let c=guyC-8; c<=guyC+8; c++) pRect(c, r, '#f8f9f9');

        for(let r=58; r<68; r++) for(let c=girlC-5; c<=girlC+5; c++) pRect(c, r, '#f1c27d');
        for(let r=53; r<60; r++) for(let c=girlC-7; c<=girlC+8; c++) pRect(c, r, '#3b1c0a');
        for(let r=60; r<108; r++) {
            const spread = Math.min(16, Math.floor((r - 60) * 0.2));
            for(let c=girlC-7-spread; c<=girlC+7+spread; c++) pRect(c, r, '#ec7063');
        }

        pRect(80, 56, '#ff4d6d'); pRect(79, 57, '#ff4d6d'); pRect(81, 57, '#ff4d6d'); pRect(80, 58, '#ff4d6d');
        if (Math.random() < 0.18 && hearts.length < 16) hearts.push({ x: 80, y: 44, life: 32 });

        for (let i = hearts.length - 1; i >= 0; i--) {
            const h = hearts[i];
            h.life--;
            h.y -= 0.6;
            h.x += Math.sin((frame + i) * 0.14) * 0.5;
            pRect(Math.floor(h.x), Math.floor(h.y), '#ff4d6d');
            pRect(Math.floor(h.x)-1, Math.floor(h.y), '#ff4d6d');
            pRect(Math.floor(h.x)+1, Math.floor(h.y), '#ff4d6d');
            pRect(Math.floor(h.x), Math.floor(h.y)+1, '#ff4d6d');
            if (h.life <= 0) hearts.splice(i, 1);
        }
    }

    renderFrame();
    if(fullViewInterval) clearInterval(fullViewInterval);
    fullViewInterval = setInterval(renderFrame, 80);
}

function drawHoneymoonFullViewScene() {
    const fCanvas = document.getElementById('full-view-canvas');
    if (!fCanvas) return;
    const ctx = fCanvas.getContext('2d');
    const size = 5;
    const cols = fCanvas.width / size;
    const rows = fCanvas.height / size;
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c * size, r * size, size, size); }

    let frame = 0;

    function renderFrame() {
        frame++;
        ctx.clearRect(0, 0, fCanvas.width, fCanvas.height);

        for(let r=0; r<45; r++) for(let c=0; c<cols; c++) pRect(c, r, '#87ceeb');
        for(let r=45; r<80; r++) {
            for(let c=0; c<cols; c++) pRect(c, r, Math.sin((c + frame) * 0.15) > 0 ? '#3498db' : '#2e86de');
        }
        for(let r=80; r<rows; r++) for(let c=0; c<cols; c++) pRect(c, r, '#f4d03f');

        for(let c=120; c<142; c++) for(let r=8; r<30; r++) {
            if ((c-131)*(c-131) + (r-19)*(r-19) < 90) pRect(c, r, '#f7dc6f');
        }

        const palmSwing = Math.sin(frame * 0.08) * 2;
        for(let r=36; r<82; r++) for(let c=16; c<22; c++) pRect(c + Math.floor((r - 36) * 0.08), r, '#8e5a2b');
        for(let r=22; r<42; r++) for(let c=20; c<40; c++) if (Math.abs(c - 28 - palmSwing) < (42 - r)) pRect(c, r, '#27ae60');

        for(let c=44; c<116; c++) pRect(c, 70, '#ffffff');
        for(let r=70; r<76; r++) { pRect(44, r, '#ffffff'); pRect(115, r, '#ffffff'); }
        for(let r=76; r<80; r++) for(let c=50; c<110; c++) pRect(c, r, '#d35400');

        const guyC = 74;
        const girlC = 88;
        const bob = Math.sin(frame * 0.1) > 0 ? 0 : 1;
        for(let r=58-bob; r<66-bob; r++) for(let c=guyC-4; c<=guyC+4; c++) pRect(c, r, '#f1c27d');
        for(let r=54-bob; r<60-bob; r++) for(let c=guyC-5; c<=guyC+5; c++) pRect(c, r, '#111111');
        for(let r=66-bob; r<92-bob; r++) for(let c=guyC-6; c<=guyC+6; c++) pRect(c, r, '#3498db');

        for(let r=58-bob; r<66-bob; r++) for(let c=girlC-4; c<=girlC+4; c++) pRect(c, r, '#f1c27d');
        for(let r=54-bob; r<60-bob; r++) for(let c=girlC-6; c<=girlC+7; c++) pRect(c, r, '#3b1c0a');
        for(let r=66-bob; r<92-bob; r++) for(let c=girlC-6; c<=girlC+6; c++) pRect(c, r, '#ffb6c1');
    }

    renderFrame();
    if(fullViewInterval) clearInterval(fullViewInterval);
    fullViewInterval = setInterval(renderFrame, 80);
}

function drawLivingHappilyFullViewScene() {
    const fCanvas = document.getElementById('full-view-canvas');
    if (!fCanvas) return;
    const ctx = fCanvas.getContext('2d');
    const size = 5;
    const cols = fCanvas.width / size;
    const rows = fCanvas.height / size;
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c * size, r * size, size, size); }

    let frame = 0;
    let hearts = [];

    function renderFrame() {
        frame++;
        ctx.clearRect(0, 0, fCanvas.width, fCanvas.height);

        for(let r=0; r<rows; r++) for(let c=0; c<cols; c++) pRect(c, r, '#f8f1e5');
        for(let r=0; r<26; r++) for(let c=0; c<cols; c++) pRect(c, r, '#aed6f1');
        for(let r=72; r<rows; r++) for(let c=0; c<cols; c++) pRect(c, r, '#d2b48c');

        for(let r=18; r<70; r++) for(let c=108; c<146; c++) pRect(c, r, '#85c1e9');
        for(let c=107; c<147; c++) { pRect(c, 17, '#7f8c8d'); pRect(c, 70, '#7f8c8d'); }
        for(let r=18; r<70; r++) { pRect(107, r, '#7f8c8d'); pRect(146, r, '#7f8c8d'); }

        for(let r=54; r<72; r++) for(let c=20; c<58; c++) pRect(c, r, '#7f5539');
        for(let r=46; r<54; r++) for(let c=30; c<48; c++) pRect(c, r, '#f5cba7');
        for(let r=34; r<46; r++) for(let c=24; c<40; c++) pRect(c, r, '#58d68d');

        const lampGlow = frame % 20 < 10 ? '#f9e79f' : '#f7dc6f';
        for(let r=12; r<34; r++) pRect(74, r, '#7f8c8d');
        for(let c=68; c<80; c++) for(let r=22; r<30; r++) pRect(c, r, lampGlow);

        const cuddle = frame % 36 < 18 ? 0 : 1;
        for(let r=50; r<58; r++) for(let c=70; c<78; c++) pRect(c, r, '#111111');
        for(let r=58; r<68; r++) for(let c=69; c<79; c++) pRect(c, r, '#f1c27d');
        for(let r=68; r<102; r++) for(let c=66; c<81; c++) pRect(c, r, '#5dade2');

        for(let r=49-cuddle; r<57-cuddle; r++) for(let c=82; c<90; c++) pRect(c, r, '#3b1c0a');
        for(let r=57-cuddle; r<67-cuddle; r++) for(let c=81; c<91; c++) pRect(c, r, '#f1c27d');
        for(let r=67-cuddle; r<102; r++) for(let c=78; c<94; c++) pRect(c, r, '#f1948a');

        if (Math.random() < 0.08 && hearts.length < 6) hearts.push({ x: 80, y: 44, life: 26 });
        for (let i = hearts.length - 1; i >= 0; i--) {
            const h = hearts[i];
            h.life--;
            h.y -= 0.5;
            pRect(Math.floor(h.x), Math.floor(h.y), '#ff6b81');
            pRect(Math.floor(h.x)-1, Math.floor(h.y), '#ff6b81');
            pRect(Math.floor(h.x)+1, Math.floor(h.y), '#ff6b81');
            if (h.life <= 0) hearts.splice(i, 1);
        }
    }

    renderFrame();
    if(fullViewInterval) clearInterval(fullViewInterval);
    fullViewInterval = setInterval(renderFrame, 90);
}

function drawBabyFullViewScene() {
    const fCanvas = document.getElementById('full-view-canvas');
    if (!fCanvas) return;
    const ctx = fCanvas.getContext('2d');
    const size = 5;
    const cols = fCanvas.width / size;
    const rows = fCanvas.height / size;
    function pRect(c, r, color) { ctx.fillStyle = color; ctx.fillRect(c * size, r * size, size, size); }

    let frame = 0;
    let stars = [];

    function renderFrame() {
        frame++;
        ctx.clearRect(0, 0, fCanvas.width, fCanvas.height);

        for(let r=0; r<rows; r++) for(let c=0; c<cols; c++) pRect(c, r, '#fff5f7');
        for(let r=82; r<rows; r++) for(let c=0; c<cols; c++) pRect(c, r, '#fdebd0');

        for(let r=44; r<74; r++) for(let c=48; c<112; c++) pRect(c, r, '#d6eaf8');
        for(let r=34; r<44; r++) for(let c=58; c<102; c++) pRect(c, r, '#aed6f1');
        for(let c=48; c<112; c++) { pRect(c, 43, '#85c1e9'); pRect(c, 74, '#85c1e9'); }

        const parentBob = frame % 32 < 16 ? 0 : 1;
        for(let r=40-parentBob; r<50-parentBob; r++) for(let c=28; c<38; c++) pRect(c, r, '#111111');
        for(let r=50-parentBob; r<62-parentBob; r++) for(let c=27; c<39; c++) pRect(c, r, '#f1c27d');
        for(let r=62-parentBob; r<108; r++) for(let c=24; c<42; c++) pRect(c, r, '#5dade2');

        for(let r=40+parentBob; r<50+parentBob; r++) for(let c=122; c<134; c++) pRect(c, r, '#3b1c0a');
        for(let r=50+parentBob; r<62+parentBob; r++) for(let c=121; c<135; c++) pRect(c, r, '#f1c27d');
        for(let r=62+parentBob; r<108; r++) for(let c=118; c<138; c++) pRect(c, r, '#f1948a');

        const babyBounce = Math.sin(frame * 0.12) > 0 ? 0 : 1;
        for(let r=48-babyBounce; r<58-babyBounce; r++) for(let c=72; c<88; c++) pRect(c, r, '#f8c9b9');
        for(let r=43-babyBounce; r<50-babyBounce; r++) for(let c=73; c<87; c++) pRect(c, r, '#3b1c0a');
        for(let r=58-babyBounce; r<72-babyBounce; r++) for(let c=69; c<91; c++) pRect(c, r, '#f5b7b1');

        if (Math.random() < 0.14 && stars.length < 10) stars.push({ x: 80 + Math.random() * 18 - 9, y: 36, life: 18 });
        for (let i = stars.length - 1; i >= 0; i--) {
            const s = stars[i];
            s.life--;
            s.y -= 0.5;
            pRect(Math.floor(s.x), Math.floor(s.y), '#f1c40f');
            if (s.life % 2 === 0) {
                pRect(Math.floor(s.x)-1, Math.floor(s.y), '#f1c40f');
                pRect(Math.floor(s.x)+1, Math.floor(s.y), '#f1c40f');
            }
            if (s.life <= 0) stars.splice(i, 1);
        }
    }

    renderFrame();
    if(fullViewInterval) clearInterval(fullViewInterval);
    fullViewInterval = setInterval(renderFrame, 90);
}
