const track = document.getElementById('slider');
const dots = document.querySelectorAll('.dot');
let currentSlide = 0;

function moveSlide(index) {
    track.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach(d => d.classList.remove('active'));
    dots[index].classList.add('active');
    currentSlide = index;
}

dots.forEach((dot, i) => {
    dot.addEventListener('click', () => moveSlide(i));
});


setInterval(() => {
    let next = (currentSlide + 1) % 2;
    moveSlide(next);
}, 5000);

const counters = document.querySelectorAll('.counter');
const speed = 100;

const startCount = () => {
    counters.forEach(counter => {
        const update = () => {
            const target = +counter.getAttribute('data-target');
            const current = +counter.innerText.replace(/,/g, '');
            const inc = target / speed;

            if (current < target) {
                counter.innerText = Math.ceil(current + inc).toLocaleString('en-US');
                setTimeout(update, 20);
            } else {
                counter.innerText = target.toLocaleString('en-US');
            }
        };
        update();
    });
};


const observer = new IntersectionObserver(entries => {
    if(entries[0].isIntersecting) {
        startCount();
        observer.disconnect();
    }
}, { threshold: 0.5 });

observer.observe(document.querySelector('.stats'));
