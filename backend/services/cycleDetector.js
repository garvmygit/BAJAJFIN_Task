function detectCycle(componentNodes, adjList) {
  const visiting = new Set();
  const visited = new Set();
  // Use a Set for O(1) membership checks instead of array.includes
  const nodeSet = new Set(componentNodes);

  function dfs(node) {
    if (visiting.has(node)) {
      return true;
    }
    if (visited.has(node)) {
      return false;
    }

    visiting.add(node);
    const children = adjList.get(node) || new Set();
    for (const child of children) {
      if (nodeSet.has(child) && dfs(child)) {
        return true;
      }
    }

    visiting.delete(node);
    visited.add(node);
    return false;
  }

  for (const node of componentNodes) {
    if (!visited.has(node) && dfs(node)) {
      return true;
    }
  }

  return false;
}

module.exports = {
  detectCycle,
};
