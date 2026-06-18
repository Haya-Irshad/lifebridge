const btn = document.getElementById("findHospitalsBtn");
const box = document.getElementById("hospitalList");

btn.onclick = () => {
    box.innerHTML = "Loading hospitals...";

    navigator.geolocation.getCurrentPosition(async (pos) => {

        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;

        try {
            const res = await fetch(
                `http://127.0.0.1:5000/nearby-hospitals?lat=${lat}&lon=${lon}`
            );

            const data = await res.json();

            box.innerHTML = "";

            data.forEach(h => {
                box.innerHTML += `
                    <div class="card">
                        <h3>${h.name}</h3>
                        <p>📍 ${h.location}</p>
                        <p>🚶 ${h.distance} km</p>
                    </div>
                `;
            });

        } catch (err) {
            console.error(err);
            box.innerHTML = "Error loading hospitals";
        }

    }, (err) => {
        box.innerHTML = "Location permission denied";
    });
};