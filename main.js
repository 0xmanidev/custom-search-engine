function search() {
    const input = document.getElementById("query");

    if (!input) {
        console.error("Input element not found.");
        return;
    }

    const q = input.value.trim();

    if (q === "") {
        alert("Please enter a search term.");
        return;
    }

    window.location.href =
        "https://duckduckgo.com/?q=" + encodeURIComponent(q);
}

document.addEventListener("DOMContentLoaded", () => {
    const input = document.getElementById("query");

    input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            search();
        }
    });
});
function updateClock() {
    const now = new Date();

    const time = now.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
    });

    const date = now.toLocaleDateString([], {
        weekday: "long",
        month: "long",
        day: "numeric"
    });

    document.getElementById("clock").textContent = time;
    document.getElementById("date").textContent = date;
}

updateClock();
setInterval(updateClock, 1000);