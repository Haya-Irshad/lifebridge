const btn = document.getElementById("btn");
const list = document.getElementById("list");

btn.onclick = () => {

    list.innerHTML = "Loading...";

    navigator.geolocation.getCurrentPosition(async (pos) => {

        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;

        const res = await fetch(
            `http://127.0.0.1:5000/nearby-hospitals?lat=${lat}&lon=${lon}`
        );

        const data = await res.json();

        list.innerHTML = "";

        data.forEach(h => {
            list.innerHTML += `
                <div class="card">
                    <h3>${h.name}</h3>
                    <p>${h.location}</p>
                    <p>${h.distance} km</p>
                </div>
            `;
        });

    });

};