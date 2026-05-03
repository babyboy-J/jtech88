// smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();

        const targetId = this.getAttribute('href');
        const targetsection = document.querySelector(targetId);

        if(targetsection) {
            targetsection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
console.log('jtech website loaded successfully');