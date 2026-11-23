// Minimal PII scrubbing before a question leaves the school network. The
// assistant never receives names, emails, phone numbers or student IDs.
export function scrubPii(text) {
    return String(text)
        .replace(/[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}/g, '[email]')
        .replace(/(?:\+?\d[\d\s().-]{7,}\d)/g, '[phone]')
        .replace(/\b(?:mssv|student)[-_ ]?\d{4,}\b/gi, '[student-id]')
        .trim();
}

export function isLikelyPii(text) {
    return scrubPii(text) !== String(text).trim();
}
