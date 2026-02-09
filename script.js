// STEP 4.1: Route data (static for now)
const routes = [
    {
        from: "Central Market",
        to: "Katsina Polytechnic",
        transport: "Bus",
        pickup: "Central Market Bus Stop",
        dropoff: "Poly Gate",
        fare: "₦200 - ₦300",
        time: "6am - 8pm"
    },
    {
        from: "Kofar Sauri",
        to: "General Hospital",
        transport: "Keke",
        pickup: "Kofar Sauri Junction",
        dropoff: "Hospital Gate",
        fare: "₦150 - ₦200",
        time: "6am - 9pm"
    },
    {
        from: "Katsina Motor Park",
        to: "Central Market",
        transport: "Taxi",
        pickup: "Motor Park",
        dropoff: "Market Entrance",
        fare: "₦300 - ₦400",
        time: "All day"
    }
];

// STEP 4.2: Show popular routes on home page
const popularRoutesList = document.getElementById("popularRoutes");

routes.forEach(route => {
    const li = document.createElement("li");
    li.innerHTML = `
        <strong>${route.from} → ${route.to}</strong><br>
        Transport: ${route.transport}<br>
        Fare: ${route.fare}
    `;
    popularRoutesList.appendChild(li);
});

// STEP 4.3: Handle search
const form = document.getElementById("routeForm");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const fromInput = document.getElementById("from").value.toLowerCase();
    const toInput = document.getElementById("to").value.toLowerCase();

    const results = routes.filter(route =>
        route.from.toLowerCase().includes(fromInput) &&
        route.to.toLowerCase().includes(toInput)
    );

    showResults(results);
});

// STEP 4.4: Show search results
function showResults(results) {
    popularRoutesList.innerHTML = "";

    if (results.length === 0) {
        popularRoutesList.innerHTML = "<li>No routes found.</li>";
        return;
    }

    results.forEach(route => {
        const li = document.createElement("li");
        li.innerHTML = `
            <strong>${route.from} → ${route.to}</strong><br>
            Transport: ${route.transport}<br>
            Pickup: ${route.pickup}<br>
            Drop-off: ${route.dropoff}<br>
            Fare: ${route.fare}<br>
            Time: ${route.time}
        `;
        popularRoutesList.appendChild(li);
    });
}
