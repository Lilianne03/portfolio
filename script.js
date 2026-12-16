const soonGrids = document.querySelectorAll(".coming-soon");

soonGrids.forEach(function (grid) {
    grid.addEventListener("click", function (event) {
        // Stop the link from jumping to the top of the page
        event.preventDefault();

        // Find the hidden message inside this card and show it
        const message = grid.querySelector(".soon-message");
        message.classList.add("show");

        // Hide the message again after 3 seconds (3000 milliseconds)
        setTimeout(function () {
            message.classList.remove("show");
        }, 3000);
    });
});