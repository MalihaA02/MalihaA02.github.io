
// Expandable Game Poster Collections 🍞🍞🍞🍞🍞🍞🍞🍞🍞🍞🍞

document.addEventListener("DOMContentLoaded", function () {

    const posterStages = document.querySelectorAll(
        ".expandable-poster-stage"
    );

    posterStages.forEach(function (stage) {

        const posterWindow = stage.querySelector(".poster-window");
        const posterGrid = stage.querySelector(".poster-grid");
        const toggleButton = stage.querySelector(".poster-toggle");

        if (!posterWindow || !posterGrid || !toggleButton) {
            return;
        }

        let previewHeight = 0;

        // Calculate the height needed to show one full row
        // and part of the following row.
        function calculatePreviewHeight() {

            const posterCards = Array.from(posterGrid.children);

            if (posterCards.length === 0) {
                return;
            }

            const firstRowTop = posterCards[0].offsetTop;

            const firstRowCards = posterCards.filter(function (card) {
                return card.offsetTop === firstRowTop;
            });

            const secondRowCards = posterCards.filter(function (card) {
                return card.offsetTop > firstRowTop;
            });

            const firstRowBottom = Math.max(
                ...firstRowCards.map(function (card) {
                    return card.offsetTop + card.offsetHeight;
                })
            );

            if (secondRowCards.length > 0) {

                const secondRowTop = Math.min(
                    ...secondRowCards.map(function (card) {
                        return card.offsetTop;
                    })
                );

                const secondRowHeight = Math.max(
                    ...secondRowCards
                        .filter(function (card) {
                            return card.offsetTop === secondRowTop;
                        })
                        .map(function (card) {
                            return card.offsetHeight;
                        })
                );

                previewHeight =
                    firstRowBottom + (secondRowHeight * 0.45);

            } else {
                previewHeight = firstRowBottom;
            }

            if (stage.classList.contains("is-expanded")) {
                posterWindow.style.maxHeight =
                    posterGrid.scrollHeight + "px";
            } else {
                posterWindow.style.maxHeight =
                    previewHeight + "px";
            }
        }

        // Show more or show less when the button is clicked.
        toggleButton.addEventListener("click", function () {

            const isExpanded = stage.classList.contains("is-expanded");

            if (!isExpanded) {

                stage.classList.add("is-expanded");

                posterWindow.style.maxHeight =
                    posterGrid.scrollHeight + "px";

                toggleButton.textContent = "Show less";
                toggleButton.setAttribute("aria-expanded", "true");

            } else {

                posterWindow.style.maxHeight =
                    posterGrid.scrollHeight + "px";

                // Allow the browser to register the current height.
                posterWindow.offsetHeight;

                stage.classList.remove("is-expanded");

                posterWindow.style.maxHeight =
                    previewHeight + "px";

                toggleButton.textContent = "Show me more!";
                toggleButton.setAttribute("aria-expanded", "false");
            }
        });

        // Set the initial preview height.
        calculatePreviewHeight();

        // Recalculate when the browser window changes size.
        window.addEventListener("resize", calculatePreviewHeight);

    });

});



/* Interactive About Me Baguette 🍞🍞🍞🍞🍞🍞🍞🍞🍞🍞🍞 */

document.addEventListener("DOMContentLoaded", function () {

    const baguette = document.querySelector(".about-baguette-overlay");

    if (baguette) {
        baguette.addEventListener("click", function () {

            const isRevealed = baguette.classList.toggle("is-revealed");

            baguette.setAttribute("aria-pressed", isRevealed);

            baguette.setAttribute(
                "aria-label",
                isRevealed
                    ? "Hide the About Me text"
                    : "Reveal the About Me text"
            );

        });
    }

});




// Montréal Interactive Globe 🍞🍞🍞🍞🍞🍞🍞🍞🍞🍞🍞
document.addEventListener("DOMContentLoaded", function () {

    const globeContainer = document.getElementById("montreal-globe");

    // Check that the globe container and library exist
    if (!globeContainer || typeof Globe === "undefined") {
        return;
    }

    // Create the globe
    const globe = new Globe(globeContainer)

        // Simple Earth texture
        .globeImageUrl("https://cdn.jsdelivr.net/npm/three-globe/example/img/earth-blue-marble.jpg")

        // Remove unnecessary background effects
        .backgroundColor("rgba(0, 0, 0, 0)")
        .showAtmosphere(false)

        // Add Montréal marker
        .pointsData([
            {
                lat: 45.5019,
                lng: -73.5674,
                name: "Montréal, Canada"
            }
        ])

        .pointColor(() => "#CD3161")
        .pointRadius(0.6)
        .pointAltitude(0.02)
        .pointLabel("name")

        // Focus the globe on Montréal
        .pointOfView({
            lat: 45.5019,
            lng: -73.5674,
            altitude: 2.2
        });

    // Keep the globe correctly sized
    function resizeGlobe() {
        globe
            .width(globeContainer.clientWidth)
            .height(globeContainer.clientHeight);
    }

    resizeGlobe();
    window.addEventListener("resize", resizeGlobe);

});
