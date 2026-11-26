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