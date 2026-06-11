const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

const terminal = document.getElementById('terminal');
const surpriseContainer = document.getElementById('surprise-container');

const lignesTerminal = [
    "INITIATING SYSTEM BOOT...",
    "LOADING PROTOCOL: ANNIVERSAIRE_V16.6",
    "TARGET DETECTED: NATHAN ZOBELE", 
    "ANALYZING MEMORIES... 100% COMPLETE",
    "WARNING: EXTREME LEVEL OF CUTENESS DETECTED",
    "COMPILING LOVE... OVERFLOW ERROR",
    "EXECUTING SURPRISE SEQUENCE IN 3... 2... 1..."
];

async function taperTexte() {
    let htmlContent = "";
    
    for (let i = 0; i < lignesTerminal.length; i++) {
        let ligne = lignesTerminal[i];
        
        for (let j = 0; j < ligne.length; j++) {
            htmlContent += ligne[j];
            terminal.innerHTML = htmlContent + '<span class="cursor"></span>';
            await sleep(70); 
        }
        
        htmlContent += "<br>";
        terminal.innerHTML = htmlContent + '<span class="cursor"></span>';
        
        if (i === lignesTerminal.length - 1) {
            await sleep(2000); 
        } else {
            await sleep(800 + Math.random() * 800); 
        }
    }

    lancerSurprise();
}

function lancerSurprise() {
    terminal.classList.add('hidden');
    surpriseContainer.classList.remove('hidden');
    genererBouquets();
    lancerFeuDartifice();
    afficherPhotosFixes();
}

function afficherPhotosFixes() {
    const container = document.getElementById('photos-container');
    const images = ['photo1.jpeg', 'photo2.jpeg', 'photo3.jpeg'];

    images.forEach((src, index) => {
        setTimeout(() => {
            const img = document.createElement('img');
            img.src = src;
            img.className = `photo photo-${index + 1}`; 
            container.appendChild(img);
        }, index * 1000); 
    });
}

function genererBouquets() {
    const container = document.getElementById('flowers-container');
    const defs = container.innerHTML; 
    
    const typesFleurs = ['#f-rouge', '#f-rose', '#f-blanche'];
    let elementsHTML = "";

    function creerElements(isLeft) {
        const isMobile = window.innerWidth < 768;
        
        // On divise drastiquement le nombre sur mobile pour un layout plus propre
        // 20 par côté = 40 éléments au total (au lieu d'une centaine)
        const nbElements = isMobile ? 20 : 150; 
        
        for (let i = 0; i < nbElements; i++) {
            let normX = Math.pow(Math.random(), 1.3); 
            let maxY = Math.pow(1 - normX, 1.5);
            let normY = Math.pow(Math.random(), 1.3) * maxY;
            if (Math.random() > 0.5) {
                let temp = normX;
                normX = normY;
                normY = temp;
            }
            
            let endX, endY;

            if (isMobile) {
                // --- NOUVELLE LOGIQUE EN "U" POUR MOBILE ---
                
                // offsetX va de 0 (bord extérieur) à 50 (plein centre)
                let offsetX = normX * 50; 
                
                // Plus la fleur est proche du centre, plus sa hauteur max est écrasée vers 0
                // Math.pow donne un bel effet courbé naturel
                let maxOffsetY = 45 * Math.pow(1 - (offsetX / 50), 2); 
                let offsetY = normY * maxOffsetY + (Math.random() * 3); // +3 pour éviter l'alignement parfait
                
                endX = isLeft ? offsetX : (100 - offsetX);
                endY = 100 - offsetY;
                
            } else {
                // --- LOGIQUE PC ORIGINALE INTACTE ---
                let offsetX = normX * 45;
                let offsetY = normY * 85;
                endX = isLeft ? (-5 + offsetX) : (105 - offsetX);
                endY = 105 - offsetY; 
            }
            
            let rot = Math.random() * 360;
            let delay = Math.random() * 2;
            let isFlower = Math.random() > 0.35; 

            // La suite reste identique
            if (isFlower) {
                let scaleBase = isMobile ? 0.3 : 0.4;
                let scale = scaleBase + Math.random() * 1.0; 
                let type = typesFleurs[Math.floor(Math.random() * typesFleurs.length)];
                
                elementsHTML += `<svg class="fleur-unitaire" 
                                      style="left: ${endX}vw; top: ${endY}vh; 
                                             --scale: ${scale}; --rot: ${rot}deg; 
                                             animation-delay: ${delay}s;" 
                                      viewBox="-40 -40 80 80">
                                    <use href="${type}"/>
                                 </svg>`;
            } else {
                let scaleBase = isMobile ? 0.4 : 0.5;
                let scale = scaleBase + Math.random() * 1.0;
                
                elementsHTML += `<svg class="feuille-unitaire" 
                                      style="left: ${endX}vw; top: ${endY}vh; 
                                             --scale: ${scale}; --rot: ${rot}deg; 
                                             animation-delay: ${delay}s;" 
                                      viewBox="-25 -50 50 60">
                                    <use href="#feuille-new"/>
                                 </svg>`;
            }
        }
    }

    creerElements(true);  
    creerElements(false); 

    container.innerHTML = defs + elementsHTML;
}

function lancerFeuDartifice() {
    const canvas = document.getElementById('fireworks');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    
    function createExplosion(x, y) {
        const colors = ['#ff0055', '#00ff00', '#00e5ff', '#ffea00', '#b000ff'];
        const color = colors[Math.floor(Math.random() * colors.length)];
        for (let i = 0; i < 60; i++) {
            particles.push({
                x: x, y: y,
                vx: (Math.random() - 0.5) * 12,
                vy: (Math.random() - 0.5) * 12,
                life: 1, color: color
            });
        }
    }

    setInterval(() => {
        createExplosion(Math.random() * canvas.width, Math.random() * canvas.height * 0.7);
    }, 600);

    function animate() {
        ctx.fillStyle = 'rgba(13, 13, 13, 0.2)'; 
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
            ctx.fill();
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.15; 
            p.life -= 0.015; 
            
            if (p.life <= 0) {
                particles.splice(i, 1);
                i--;
            }
        }
        requestAnimationFrame(animate);
    }
    animate();
}

window.onload = taperTexte;