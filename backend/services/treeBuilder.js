function findRoot(componentNodes, parentMap, hasCycle) {
  if (hasCycle) {
    return componentNodes.slice().sort()[0];
  }

  const candidateRoots = componentNodes.filter((node) => {
    const parent = parentMap.get(node);
    return parent === null || parent === undefined;
  });

  if (candidateRoots.length) {
    return candidateRoots.sort()[0];
  }

  return componentNodes.slice().sort()[0];
}

function buildTree(root, adjList) {
  const tree = {};

  function buildNode(node) {
    const children = Array.from(adjList.get(node) || []).sort();
    const result = {};

    for (const child of children) {
      result[child] = buildNode(child);
    }

    return result;
  }

  tree[root] = buildNode(root);
  return tree;
}

module.exports = {
  findRoot,
  buildTree,
};
