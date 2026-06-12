const accessStorageKey = "b5-puzzle-access-v1";
const configuredAccessToken = import.meta.env.VITE_SITE_ACCESS_TOKEN?.trim() ?? "";

function getAccessTokenFromUrl(location: Location) {
  const params = new URLSearchParams(location.search);
  const queryToken = params.get("access") ?? params.get("key");

  if (queryToken) {
    return queryToken;
  }

  const hash = location.hash.startsWith("#") ? location.hash.slice(1) : location.hash;
  const hashParams = new URLSearchParams(hash);
  return hashParams.get("access") ?? hashParams.get("key");
}

function clearAccessTokenFromUrl(location: Location, history: History) {
  const url = new URL(location.href);
  url.searchParams.delete("access");
  url.searchParams.delete("key");

  const hash = url.hash.startsWith("#") ? url.hash.slice(1) : url.hash;
  if (hash) {
    const hashParams = new URLSearchParams(hash);
    hashParams.delete("access");
    hashParams.delete("key");
    url.hash = hashParams.toString();
  }

  history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
}

export function hasSiteAccess(storage: Storage = window.localStorage, location: Location = window.location, history: History = window.history) {
  if (!configuredAccessToken) {
    return true;
  }

  if (storage.getItem(accessStorageKey) === configuredAccessToken) {
    return true;
  }

  const urlToken = getAccessTokenFromUrl(location);
  if (urlToken === configuredAccessToken) {
    storage.setItem(accessStorageKey, configuredAccessToken);
    clearAccessTokenFromUrl(location, history);
    return true;
  }

  return false;
}
