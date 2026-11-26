const BACKEND = "http://127.0.0.1:5000";

async function loadResults() {
    const status = document.getElementById("scanStatus");
    const container = document.getElementById("findingsContainer");

    try {
        const response = await fetch(BACKEND + "/results");
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Unable to load results");
        }

        status.textContent = "Scan completed successfully!";

        document.getElementById("totalEndpoints").textContent =
            data.total_endpoints ?? 0;

        document.getElementById("passedChecks").textContent =
            data.passed_checks ?? 0;

        document.getElementById("vulnerabilitiesFound").textContent =
            data.vulnerabilities_found ?? 0;

        document.getElementById("securityScore").textContent =
            (data.security_score ?? 0) + "%";

        const findings = data.findings || [];

        if (findings.length === 0) {
            container.textContent = "No findings available.";
            return;
        }

        container.innerHTML = "";

        findings.forEach((finding) => {
            const card = document.createElement("div");
            card.className = "finding-card";

            const title = document.createElement("h3");
            title.textContent = finding.title || finding.type || "Security Check";

            const result = document.createElement("p");
            result.textContent =
                "Status: " + (finding.status || "Needs Review");

            const description = document.createElement("p");
            description.textContent =
                finding.description || finding.message || "No description available.";

            const recommendation = document.createElement("p");
            recommendation.textContent =
                "Recommendation: " +
                (finding.recommendation || "Review authorization controls.");

            card.append(title, result, description, recommendation);
            container.appendChild(card);
        });

    } catch (error) {
        status.textContent = "Unable to load results.";
        container.textContent = error.message;
    }
}

loadResults();