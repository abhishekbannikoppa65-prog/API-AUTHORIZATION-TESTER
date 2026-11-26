const BACKEND = "http://127.0.0.1:5000";

async function uploadAPI() {

    const file = document.getElementById("apiFile").files[0];

    if (!file) {
        alert("Please select an API specification file.");
        return;
    }

    const formData = new FormData();

    formData.append("file", file);

    try {

        const response = await fetch(
            BACKEND + "/upload-spec",
            {
                method: "POST",
                body: formData
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Upload failed");
        }

        document.getElementById("uploadStatus").textContent =
            "Uploaded successfully. Endpoints found: " +
            data.total_endpoints;

    } catch (error) {

        document.getElementById("uploadStatus").textContent =
            error.message;

    }
}


async function runTest() {

    const button = document.getElementById("startTest");

    button.disabled = true;
    button.textContent = "Testing...";

    try {

        const response = await fetch(
            BACKEND + "/run-tests",
            {
                method: "POST"
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Test failed");
        }

        document.getElementById("testStatus").textContent =
            "Testing completed successfully.";

        window.location.href = "results.html";

    } catch (error) {

        document.getElementById("testStatus").textContent =
            error.message;

    } finally {

        button.disabled = false;
        button.textContent = "Start Security Test";

    }
}
function runTestDemo() {
async function runTestDemo() {
    alert("Button is working!");
}
    const file = document.getElementById("apiFile").files[0];

    if (!file) {
        alert("Please select an OpenAPI file first.");
        return;
    }

    const button = document.getElementById("runTestButton");

    button.disabled = true;
    button.textContent = "Demo Running...";

    const stages = [
        "Parsing OpenAPI Specification",
        "Checking Authentication",
        "Checking BOLA",
        "Checking BFLA",
        "Preparing Demo Report"
    ];

    let current = 0;

    function updateStage() {

        if (current >= stages.length) {

            document.getElementById("progressBar").style.width = "100%";
            document.getElementById("progressPercent").textContent = "100%";

            document.getElementById("completionMessage").innerHTML =
                "<h3>✔ Demo Completed!</h3>" +
                "<p>This was a simulated frontend demonstration. " +
                "No live API was tested.</p>";

            button.disabled = false;
            button.textContent = "▶ Run Demo Again";

            return;
        }

        const percent = Math.round(
            ((current + 1) / stages.length) * 100
        );

        document.getElementById("progressBar").style.width =
            percent + "%";

        document.getElementById("progressPercent").textContent =
            percent + "%";

        document.getElementById("step" + (current + 1) + "Icon")
            .textContent = "✔";

        document.getElementById("step" + (current + 1) + "Status")
            .textContent = "Demo Completed";

        current++;

        setTimeout(updateStage, 700);
    }

    updateStage();
}

function resetDemo() {

    document.getElementById("progressBar").style.width = "0%";
    document.getElementById("progressPercent").textContent = "0%";

    for (let i = 1; i <= 5; i++) {
        document.getElementById("step" + i + "Icon").textContent = "○";
        document.getElementById("step" + i + "Status").textContent = "Pending";
    }

    document.getElementById("completionMessage").innerHTML =
        "<h3>✔ Demo Ready</h3>" +
        "<p>Click Start Demo to display the sample progress.</p>";

    const button = document.getElementById("runTestButton");
    button.disabled = false;
    button.textContent = "▶ Start Demo";
}