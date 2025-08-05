let path = `M 10 100 Q 400 100 780 100`;
let finalPath = `M 10 100 Q 400 100 780 100`;


const svgContainer = document.querySelector('.svg-container');

svgContainer.addEventListener('mousemove', (event) => {
    let y_adjusted = event.y - svgContainer.getBoundingClientRect().top;
    let x_adjusted = event.x - svgContainer.getBoundingClientRect().left;
    path = `M 10 100 Q ${x_adjusted} ${y_adjusted} 780 100`;

    gsap.to('.svg-container path', {
        attr: { 
            d: path 
        },
        duration: 0.2,
        ease: 'power3.out'
    });
});

svgContainer.addEventListener('mouseleave', () => {
    gsap.to('.svg-container path', {
        attr: { 
            d: finalPath 
        },
        duration: 1.5,
        ease: 'elastic.out(1, 0.2)'
    });
});