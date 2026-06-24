function getDepth(tree) {
  if (!tree || typeof tree !== 'object') {
    return 0;
  }

  const keys = Object.keys(tree);
  if (!keys.length) {
    return 1;
  }

  return 1 + Math.max(...keys.map((key) => getDepth(tree[key])));
}

function generateSummary(hierarchies) {
  let total_trees = 0;
  let total_cycles = 0;
  let largest_tree_root = '';
  let largestDepth = 0;

  hierarchies.forEach((hierarchy) => {
    if (hierarchy.has_cycle) {
      total_cycles += 1;
      return;
    }

    total_trees += 1;
    const depth = getDepth(hierarchy.tree[hierarchy.root]);
    if (depth > largestDepth || (depth === largestDepth && hierarchy.root < largest_tree_root)) {
      largestDepth = depth;
      largest_tree_root = hierarchy.root;
    }
  });

  return {
    total_trees,
    total_cycles,
    largest_tree_root: largest_tree_root || null,
  };
}

module.exports = {
  getDepth,
  generateSummary,
};
