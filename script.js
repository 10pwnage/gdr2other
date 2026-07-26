document.getElementById("convertBtn").onclick = async () => {
    const file = document.getElementById("fileInput").files[0];
    const format = document.getElementById("formatSelect").value;
    const status = document.getElementById("status");

    if (!file) {
        status.innerText = "Please select a file.";
        return;
    }

    status.innerText = "Uploading file to converter...";

    const formData = new FormData();
    formData.append("file", file);
    formData.append("format", format);

    try {
        const res = await fetch("/api/convert", {
            method: "POST",
            body: formData
        });

        if (!res.ok) {
            status.innerText = "Conversion failed.";
            return;
        }

        const blob = await res.blob();
        const url = URL.createObjectURL(blob);

        const a = document.createElement("a");
        a.href = url;
        a.download = `converted.${format}`;
        a.click();

        status.innerText = "Conversion complete.";
    } catch (err) {
        status.innerText = "Error contacting server.";
    }
};
