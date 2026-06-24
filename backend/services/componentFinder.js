function findComponents(nodes, adjList) {
  const visited = new Set();
  const components = [];

  for (const node of nodes) {
    if (visited.has(node)) {
      continue;
    }

    const component = [];
    const stack = [node];
    visited.add(node);

    while (stack.length) {
      const current = stack.pop();
      component.push(current);

      const neighbors = new Set();
      if (adjList.has(current)) {
        adjList.get(current).forEach((child) => neighbors.add(child));
      }
      adjList.forEach((children, parent) => {
        if (children.has(current)) {
          neighbors.add(parent);
        }
      });

      for (const neighbor of neighbors) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          stack.push(neighbor);
        }
      }
    }

    components.push(component.sort());
  }

  return components;
}

module.exports = {
  findComponents,
};
