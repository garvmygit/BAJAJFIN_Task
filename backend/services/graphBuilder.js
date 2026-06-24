function buildGraph(validEdges) {
  const nodes = new Set();
  const adjList = new Map();
  const parentMap = new Map();

  validEdges.forEach(({ parent, child }) => {
    nodes.add(parent);
    nodes.add(child);

    if (!adjList.has(parent)) {
      adjList.set(parent, new Set());
    }
    if (!adjList.has(child)) {
      adjList.set(child, new Set());
    }

    adjList.get(parent).add(child);
    parentMap.set(child, parent);
    if (!parentMap.has(parent)) {
      parentMap.set(parent, parentMap.get(parent) || null);
    }
  });

  return {
    nodes: Array.from(nodes).sort(),
    adjList,
    parentMap,
  };
}

module.exports = {
  buildGraph,
};
