// assets/js/email.js — Formspree version
const FORMSPREE_ENDPOINT = "https://formspree.io/f/mkgkwoqg";

async function postToFormspree(fd) {
    const data = Object.fromEntries(fd.entries());
    const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { "Accept": "application/json", "Content-Type": "application/json" },
        body: JSON.stringify(data)
    });
    if (!res.ok) {
        let msg = "Sending failed.";
        try {
            const j = await res.json();
            if (j && j.errors && j.errors.length) msg = j.errors.map(e => e.message).join(", ");
        } catch (_) { }
        throw new Error(msg);
    }
}

window.sendEmail = async (kind, formData) => {
    // Add a subject so your inbox is readable
    if (kind === "appointment") formData.append("_subject", "New Appointment Request");
    if (kind === "contact") formData.append("_subject", "New Contact Message");
    return postToFormspree(formData);
};
