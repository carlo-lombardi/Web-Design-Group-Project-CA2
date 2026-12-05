// VitaWave - Naside: FAQ accordion on the Help page (#13).
const questions = document.querySelectorAll(".faq-question");

questions.forEach(function (button) {
    button.addEventListener("click", function () {
        const answer = document.getElementById(
            button.getAttribute("aria-controls")
        );

        const isOpen = !answer.hidden;

        questions.forEach(function (item) {
            document.getElementById(
                item.getAttribute("aria-controls")
            ).hidden = true;
            item.setAttribute("aria-expanded", "false");
        });

        if (!isOpen) {
            answer.hidden = false;
            button.setAttribute("aria-expanded", "true");
        }
    });
});
