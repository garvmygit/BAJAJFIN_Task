const EDGE_PATTERN = /^([A-Z])->([A-Z])$/;

function validateEdges(edgeStrings) {
  const invalid_entries = [];
  const duplicate_edges = [];
  const seenEdges = new Set();
  const childParentMap = new Map();
  const validEdges = [];

  for (const rawEntry of edgeStrings) {
    const entry = String(rawEntry || '').trim();

    if (!entry || !EDGE_PATTERN.test(entry)) {
      invalid_entries.push(rawEntry);
      continue;
    }

    const [, parent, child] = entry.match(EDGE_PATTERN);

    if (parent === child) {
      invalid_entries.push(rawEntry);
      continue;
    }

    if (seenEdges.has(entry)) {
      if (!duplicate_edges.includes(entry)) {
        duplicate_edges.push(entry);
      }
      continue;
    }

    seenEdges.add(entry);

    if (childParentMap.has(child)) {
      // Multi-parent rule: keep first parent silently.
      continue;
    }

    childParentMap.set(child, parent);
    validEdges.push({ parent, child, edge: entry });
  }

  return {
    validEdges,
    invalid_entries,
    duplicate_edges,
  };
}

module.exports = {
  validateEdges,
};
