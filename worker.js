export default {
  async fetch(request) {
    if (request.method !== "POST") {
      return new Response("POST only", { status: 405 });
    }

    const form = await request.formData();
    const file = form.get("file");

    if (!file) {
      return new Response("No file uploaded", { status: 400 });
    }

    const buffer = await file.arrayBuffer();
    const bytes = new Uint8Array(buffer);

    const header = String.fromCharCode(
      bytes[0], bytes[1], bytes[2], bytes[3]
    );

    let newHeader = null;

    // GDR → RE3
    if (header === "GDRM") newHeader = "RE3M";

    // GDR2 → RE3
    else if (header === "GDR2") newHeader = "RE3M";

    // RE → GDR
    else if (header === "REMM") newHeader = "GDRM";

    // RE3 → GDR
    else if (header === "RE3M") newHeader = "GDRM";

    // Unknown format
    if (!newHeader) {
      return new Response("Unknown macro format", { status: 400 });
    }

    // Replace header bytes
    for (let i = 0; i < 4; i++) {
      bytes[i] = newHeader.charCodeAt(i);
    }

    return new Response(bytes, {
      headers: {
        "Content-Type": "application/octet-stream",
        "Content-Disposition": `attachment; filename="converted.gdr"`
      }
    });
  }
};
