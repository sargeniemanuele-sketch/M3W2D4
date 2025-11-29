const tripCountEl = document.getElementById('tripCount');
const removeTripsBtn = document.getElementById('removeTrips');
let cardsNone = false;

function updateTripCount() {
    let cards = document.querySelectorAll('.card');
    let count = 0;
    for (let i = 0; i < cards.length; i++) {
        if (cards[i].classList.contains('d-none')) {
            continue;
        }
        count++;
    }
    tripCountEl.textContent = count;
}

removeTripsBtn.addEventListener('click', function () {
    let cards = document.querySelectorAll('.card');
    if (cardsNone === false) {
        for (let i = 0; i < cards.length; i++) {
            cards[i].classList.add('d-none');
        }
        cardsNone = true;
    } else {
        for (let j = 0; j < cards.length; j++) {
            cards[j].classList.remove('d-none');
        }
        cardsNone = false;
    }
    updateTripCount();
});

updateTripCount();
