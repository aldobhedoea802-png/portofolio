const wrapper = document.querySelector('.mini-iframe-wrapper');

// Efek magnetic hover
document.addEventListener('mousemove', (e) => {
    const rect = wrapper.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);
    const dx = x * 0.02;
    const dy = y * 0.02;
    wrapper.style.transform = `translate(${dx}px, ${dy}px) scale(1.02)`;
});

document.addEventListener('mouseleave', () => {
    wrapper.style.transform = `translate(0,0) scale(1)`;
});
