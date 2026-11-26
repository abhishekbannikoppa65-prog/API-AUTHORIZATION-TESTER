from flask import Flask, request, jsonify
from flask_cors import CORS
import json
import yaml

app = Flask(__name__)
CORS(app)

# Limit uploaded specification size to 1 MB
app.config["MAX_CONTENT_LENGTH"] = 1 * 1024 * 1024

METHODS = ["get", "post", "put", "patch", "delete",
           "options", "head"]

@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "message": "API Tester backend is running!"
    })


@app.route("/scan", methods=["POST"])
def scan():

    uploaded_file = request.files.get("apiFile")

    if not uploaded_file:
        return jsonify({"error": "No file uploaded"}), 400

    filename = uploaded_file.filename or ""

    if not filename.lower().endswith((".json", ".yaml", ".yml")):
        return jsonify({"error": "Upload a JSON or YAML file"}), 400

    try:
        content = uploaded_file.read().decode("utf-8")

        if filename.lower().endswith(".json"):
            specification = json.loads(content)
        else:
            specification = yaml.safe_load(content)

    except Exception:
        return jsonify({"error": "Invalid specification file"}), 400

    if not isinstance(specification, dict):
        return jsonify({"error": "Invalid OpenAPI structure"}), 400

    paths = specification.get("paths", {})

    if not isinstance(paths, dict):
        return jsonify({"error": "Invalid paths section"}), 400

    endpoint_list = []
    review_candidates = []

    for path, details in paths.items():

        if not isinstance(details, dict):
            continue

        for method, info in details.items():

            if method.lower() not in METHODS:
                continue

            endpoint_list.append({
                "path": path,
                "method": method.upper()
            })

            # Identify endpoints for human review only
            if any(word in path.lower() for word in
                   ["admin", "delete", "user", "account"]):
                review_candidates.append({
                    "path": path,
                    "method": method.upper(),
                    "reason": "Review access permissions"
                })

    security_schemes = (
        specification.get("components", {})
        .get("securitySchemes", {})
    )

    has_security_definitions = bool(security_schemes)
    has_global_security = bool(specification.get("security"))
    has_endpoint_security = any(
        isinstance(details, dict) and
        any(details.get(method, {}).get("security")
            for method in METHODS
            if isinstance(details.get(method), dict))
        for details in paths.values()
    )

    authentication_defined = (
        has_security_definitions and
        (has_global_security or has_endpoint_security)
    )

    result = {
        "fileName": filename,
        "endpointCount": len(endpoint_list),
        "endpoints": endpoint_list,

        "checks": {
            "BOLA": {
                "status": "Manual verification required",
                "message": (
                    "The specification cannot confirm object-level "
                    "authorization. Review object access rules."
                )
            },

            "BFLA": {
                "status": "Review recommended",
                "message": (
                    "Review permissions for sensitive functions "
                    "and restricted operations."
                )
            },

            "Authentication": {
                "status": (
                    "Security configuration defined"
                    if authentication_defined
                    else "Configuration review needed"
                ),
                "message": (
                    "Authentication configuration was found."
                    if authentication_defined
                    else "Authentication configuration was not "
                         "clearly found in the specification."
                )
            }
        },

        "reviewCandidates": review_candidates,

        "note": (
            "Specification analysis only. This program did not "
            "perform live security attacks or verify authorization."
        )
    }

    return jsonify(result)


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=False)