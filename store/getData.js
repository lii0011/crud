const baseUrl = "https://api.escuelajs.co/api/v1";
export async function getData(endpoint) {
  const res = await fetch(baseUrl + endpoint);
  const data = await res.json();
  return data;
}
