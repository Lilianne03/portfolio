const soonCards = document.querySelectorAll(".coming-soon");

soonCards.forEach(function (card) {
    card.addEventListener("click", function (event) {
        // Stop the link from jumping to the top of the page
        event.preventDefault();

        // Find the hidden message inside this card and show it
        const message = card.querySelector(".soon-message");
        message.classList.add("show");

        // Hide the message again after 3 seconds (3000 milliseconds)
        setTimeout(function () {
            message.classList.remove("show");
        }, 3000);
    });
});