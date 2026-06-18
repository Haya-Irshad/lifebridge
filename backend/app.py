from flask import Flask, jsonify, request
from flask_cors import CORS
import requests
import math

app = Flask(__name__)
CORS(app)

@app.route("/nearby-hospitals")
def hospitals():

    lat = float(request.args.get("lat"))
    lon = float(request.args.get("lon"))

    query = f"""
    [out:json][timeout:25];
    (
      node["amenity"="hospital"](around:10000,{lat},{lon});
      way["amenity"="hospital"](around:10000,{lat},{lon});
      relation["amenity"="hospital"](around:10000,{lat},{lon});
    );
    out center;
    """

    try:
        res = requests.post(
            "https://overpass-api.de/api/interpreter",
            data=query,
            timeout=20
        )

        data = res.json()

        results = []

        for el in data.get("elements", []):

            tags = el.get("tags", {})
            name = tags.get("name", "Unnamed Hospital")

            # FIXED COORDINATES (important)
            lat_h = el.get("lat") or el.get("center", {}).get("lat")
            lon_h = el.get("lon") or el.get("center", {}).get("lon")

            if not lat_h or not lon_h:
                continue

            results.append({
                "name": name,
                "location": tags.get("addr:city") or tags.get("addr:state") or "Nearby Area",
                "distance": round(((lat-lat_h)**2 + (lon-lon_h)**2) ** 0.5 * 111, 2)
            })

        results = sorted(results, key=lambda x: x["distance"])

        return jsonify(results[:10])

    except Exception as e:
        print("Overpass error:", e)
        return jsonify([])


import os

if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    app.run(host="0.0.0.0", port=port)