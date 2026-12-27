// ==========================================
// MERGE ALL CATEGORY DATA
// ==========================================
const jobDatabase = {};

// Agar koi category file load nahi hui toh skip karein
if (typeof latestJobsData !== "undefined") Object.assign(jobDatabase, latestJobsData);
if (typeof admitCardData !== "undefined") Object.assign(jobDatabase, admitCardData);
if (typeof resultData !== "undefined") Object.assign(jobDatabase, resultData);
if (typeof answerKeyData !== "undefined") Object.assign(jobDatabase, answerKeyData);
if (typeof admissionData !== "undefined") Object.assign(jobDatabase, admissionData);
if (typeof syllabusData !== "undefined") Object.assign(jobDatabase, syllabusData);
if (typeof documentsData !== "undefined") Object.assign(jobDatabase, documentsData);
if (typeof itiJobsData !== "undefined") Object.assign(jobDatabase, itiJobsData);
if (typeof outsourcingData !== "undefined") Object.assign(jobDatabase, outsourcingData);