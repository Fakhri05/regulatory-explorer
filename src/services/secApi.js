import { SEC_API_BASE, SAMPLE_COMPANIES } from "../utils/constants";

/**
 * Fetch SEC filings for a specific company
 * @param {string} cik - Company CIK number
 * @returns {Promise<Array>} Array of formatted documents
 */
export const fetchSECFilings = async (cik = SAMPLE_COMPANIES.APPLE) => {
  try {
    const response = await fetch(`${SEC_API_BASE}/submissions/CIK${cik}.json`, {
      headers: {
        "User-Agent": "Regulatory Explorer Demo contact@example.com",
      },
    });

    if (!response.ok) {
      throw new Error(`SEC API Error: ${response.status}`);
    }

    const data = await response.json();
    return transformSECData(data);
  } catch (error) {
    console.error("Error fetching SEC filings:", error);
    throw error;
  }
};

/**
 * Transform SEC API response to our document format
 * @param {Object} data - Raw SEC API data
 * @returns {Array} Formatted documents
 */
const transformSECData = (data) => {
  const recentFilings = data.filings.recent;
  const maxFilings = 50;

  return recentFilings.accessionNumber
    .slice(0, maxFilings)
    .map((accession, idx) => ({
      id: accession,
      title: `${recentFilings.form[idx]} - ${data.name}`,
      date: recentFilings.filingDate[idx],
      agency: "SEC",
      type: recentFilings.form[idx],
      description: recentFilings.primaryDocument[idx],
      accessionNumber: accession.replace(/-/g, ""),
      cik: data.cik,
      companyName: data.name,
    }));
};

/**
 * Generate SEC document URL
 * @param {Object} document - Document object
 * @returns {string} SEC document URL
 */
export const getSECDocumentUrl = (document) => {
  return `https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=${document.cik}&type=${document.type}&dateb=&owner=exclude&count=40`;
};
