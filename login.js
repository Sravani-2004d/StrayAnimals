document.addEventListener('DOMContentLoaded', function() {

    const background = document.querySelector('.background-animation');
    
    // Initialize particle effect
    
    const particles = [];
    
    const numParticles = 100;
    
    function createParticle() {
    
        const particle =document.createElement('div');
    
        particle.classList.add('particle');
        particle.style.left = Math.random() * 100 + 'vw';
    
        particle.style.top = Math.random() * 100 + 'vh';
        particle.style.width = Math.random() * 5 + 2 + 'px';
        particle.style.height = particle.style.width;
        particle.style.backgroundColor = 'rgba(255, 255, 255, 0.6)';
        particle.style.borderRadius = '50%';
        
        particle.style.position = 'absolute';
        
        particle.style.zIndex = '1';
    
        background.appendChild(particle); 
        particles.push(particle);
    
    }
    
    function animateParticles() {
    
        particles.forEach(particle => {
    
            let deltax=(Math.random() - 0.5)* 2;
            let deltay=(Math.random() - 0.5)*2;
    
            particle.style.transform = `translate(${deltax}px, ${deltay}px)`;
    
    }); 
    requestAnimationFrame (animateParticles);
}
    
    for (let i=0; i < numParticles; i++) {
    
        createParticle();
    }
    animateParticles();

        // Example: Floating Label Animation
        
        const floatingInputs = document.querySelectorAll('.floating-input');
        
        floatingInputs.forEach(input => {
        
            input.addEventListener('focus', () => {
        
                input.classList.add('focused');
            });
        
            input.addEventListener('blur', () => {
        
                if (input.value === '') {
        
                    input.classList.remove('focused');
        
                }
        
        });
        
        });
        
        });