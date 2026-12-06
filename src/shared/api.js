const BASE_URL =
  "https://raw.githubusercontent.com/devashish931/react-performance-lab/performance-history";

export async function getLatestAbsoluteComparison(signal) {
  const versionResponse = await fetch(`${BASE_URL}/version.txt`, { signal });

  if (!versionResponse.ok) {
    throw new Error("Failed to fetch latest version");
  }

  const version = (await versionResponse.text()).trim();

  if (!/^\d+$/.test(version) || Number(version) < 2) {
    throw new Error("No absolute comparison available yet");
  }

  const response = await fetch(`${BASE_URL}/benchmarks/v${version}/absolute-comparison.json`, {
    signal,
  });

  if (!response.ok) {
    throw new Error("Failed to fetch absolute comparison");
  }

  return response.json();
}
