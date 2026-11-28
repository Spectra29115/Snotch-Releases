export const siteConfig = {
  name: "Snotch",
  platform: "Windows 11",
  description:
    "Snotch brings everyday controls, productivity tools, system insights, and privacy features together in one compact Windows 11 desktop experience.",
  repositoryUrl: "https://github.com/Spectra29115/Snotch-Releases",
  releasesUrl: "https://github.com/Spectra29115/Snotch-Releases/releases/latest",
  paywall: {
    priceUsd: 10,
    billingModel: "one_time",
  },
  license: {
    name: "GPL-3.0",
    url: "https://www.gnu.org/licenses/gpl-3.0.html",
  },
  attribution: [
    {
      name: "L4-Windows-NotchBar",
      url: "https://github.com/Linux5Real/L4-Windows-NotchBar",
      note: "Snotch is based on this GPL-3.0 project.",
    },
    {
      name: "NotchDrop",
      url: "https://github.com/Lakr233/NotchDrop",
      note: "The notch proportions were originally derived from this MIT project.",
    },
  ],
} as const;