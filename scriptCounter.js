let n = 0;

const incrementBtn = document.getElementById('increment');
const decrementBtn = document.getElementById('decrement');
const countDisplay = document.getElementById('count');

incrementBtn.addEventListener('click', function() {
    n++;
    countDisplay.textContent = n;
});

decrementBtn.addEventListener('click', function() {
    n--;
    countDisplay.textContent = n;
});