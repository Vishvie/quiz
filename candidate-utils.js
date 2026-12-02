// Shared Candidate Identity & Display Name Normalization
// Ensures case-insensitive first-name matching without modifying or losing stored attempt records.
(function (global) {
  function extractTokens(rawName) {
    const cleaned = String(rawName || "")
      .replace(/[._,]+/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    if (!cleaned) return [];
    return cleaned.split(" ").filter(Boolean);
  }

  function getCandidateKey(rawName) {
    const tokens = extractTokens(rawName);
    if (!tokens.length) return "anonymous";

    // If name starts with a single-letter initial (e.g. "K SAI" / "K. Sai") followed by a multi-letter name,
    // use that primary first name so "K SAI" and "Sai" match cleanly.
    let primary = tokens[0];
    if (tokens.length > 1 && tokens[0].length === 1 && tokens[1].length > 1) {
      primary = tokens[1];
    }

    const stripped = primary.toLowerCase().replace(/[^a-z0-9]/g, "");
    return stripped || primary.toLowerCase();
  }

  function toTitleCaseWord(word) {
    if (!word) return "";
    return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
  }

  function formatDisplayName(rawName) {
    const trimmed = String(rawName || "").replace(/\s+/g, " ").trim();
    if (!trimmed) return "Anonymous";

    const hasLower = /[a-z]/.test(trimmed);
    const hasUpper = /[A-Z]/.test(trimmed);
    const startsUpper = /^[A-Z]/.test(trimmed);

    // Preserve natural mixed-case names like "McDonald" or "Veenith"
    if (startsUpper && hasLower) return trimmed;

    // Normalize all-lowercase ("vinay") or ALL-CAPS ("K SAI") to clean Title Case
    if (!hasUpper || !hasLower) {
      return trimmed
        .split(" ")
        .map(w => toTitleCaseWord(w))
        .join(" ");
    }

    // Starts lowercase with mixed case later -> capitalize first letter
    return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
  }

  function pickCandidateDisplayName(attempts) {
    if (!Array.isArray(attempts) || !attempts.length) return "Anonymous";

    const rawNames = attempts
      .map(a => String((a && a.candidateName) || "").replace(/\s+/g, " ").trim())
      .filter(Boolean);

    if (!rawNames.length) return "Anonymous";

    // Prefer already well-cased mixed-case names; among ties prefer the primary/shorter clean name
    const scored = rawNames.map(raw => {
      const hasLower = /[a-z]/.test(raw);
      const hasUpper = /[A-Z]/.test(raw);
      const startsUpper = /^[A-Z]/.test(raw);
      let score = 0;
      if (startsUpper && hasLower) score += 3;
      else if (!hasUpper || !hasLower) score += 1;
      const tokens = extractTokens(raw);
      if (tokens.length === 1) score += 1;
      return { formatted: formatDisplayName(raw), score };
    });

    scored.sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return a.formatted.length - b.formatted.length;
    });

    return scored[0].formatted;
  }

  function getCanonicalCandidateDocId(rawName) {
    const key = getCandidateKey(rawName);
    let docId = toTitleCaseWord(key).replace(/\//g, "-");
    if (!docId || docId === "." || docId === "..") docId = "Anonymous";
    if (/^__.*__$/.test(docId)) docId = "cand_" + docId;
    return docId.slice(0, 100);
  }

  global.CandidateUtils = {
    getCandidateKey,
    formatDisplayName,
    pickCandidateDisplayName,
    getCanonicalCandidateDocId
  };
})(typeof window !== "undefined" ? window : globalThis);
