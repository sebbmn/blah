/**
 * @typedef {'home' | 'login' | 'group'} RouteName
 *
 * @typedef {{ id?: string }} RouteParams
 *
 * @typedef {{ path: string, name: RouteName, params: RouteParams }} RouteState
 *
 * @typedef {{ replace?: boolean }} NavigateOptions
 */

/**
 * @param {string} raw
 * @returns {string}
 */
function normalizePath(raw) {
  if (!raw || typeof raw !== 'string') {
    return '/';
  }
  const withoutHash = raw.startsWith('#') ? raw.slice(1) : raw;
  const withLeadingSlash = withoutHash.startsWith('/') ? withoutHash : `/${withoutHash}`;
  return withLeadingSlash.length > 1 ? withLeadingSlash.replace(/\/+$/, '') || '/' : withLeadingSlash;
}

/**
 * @param {string} value
 * @returns {string}
 */
function safeDecode(value) {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

/**
 * @param {string} path
 * @returns {RouteState}
 */
function parseRoute(path) {
  if (path === '/login') {
    return { path, name: 'login', params: {} };
  }

  const groupMatch = /^\/group\/([^/]+)$/.exec(path);
  if (groupMatch && groupMatch[1]) {
    return {
      path,
      name: 'group',
      params: { id: safeDecode(groupMatch[1]) },
    };
  }

  return { path, name: 'home', params: {} };
}

/** @returns {RouteState} */
function readCurrentRoute() {
  if (typeof window === 'undefined') {
    return parseRoute('/');
  }
  return parseRoute(normalizePath(window.location.hash));
}

/** @type {RouteState} */
let current = $state(readCurrentRoute());

/** @param {string} path */
function applyRoute(path) {
  const next = parseRoute(path);
  if (
    next.path !== current.path ||
    next.name !== current.name ||
    next.params.id !== current.params.id
  ) {
    current = next;
  }
}

if (typeof window !== 'undefined') {
  window.addEventListener('hashchange', () => {
    applyRoute(normalizePath(window.location.hash));
  });
}

export const router = {
  /** @returns {string} */
  get path() {
    return current.path;
  },
  /** @returns {RouteName} */
  get name() {
    return current.name;
  },
  /** @returns {RouteParams} */
  get params() {
    return current.params;
  },
};

/**
 * @param {string} to
 * @param {NavigateOptions} [options]
 */
export function navigate(to, options = {}) {
  const { replace = false } = options;
  const nextPath = normalizePath(to);

  if (typeof window !== 'undefined') {
    const nextHash = `#${nextPath}`;
    if (replace) {
      window.history.replaceState(null, '', nextHash);
    } else if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
  }

  applyRoute(nextPath);
}
