const validator = require('../backend/services/validator');
const graphBuilder = require('../backend/services/graphBuilder');
const componentFinder = require('../backend/services/componentFinder');
const cycleDetector = require('../backend/services/cycleDetector');
const treeBuilder = require('../backend/services/treeBuilder');
const summaryGenerator = require('../backend/services/summaryGenerator');
const controller = require('../backend/controllers/bfhlController');

// Vercel serverless handler
module.exports = async (req, res) => {
  // Basic CORS handling for cross-origin requests from frontend deployments
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  try {
    let body = req.body;
    // On some platforms body may be a string; ensure parsed
    if (!body || typeof body === 'string') {
      try {
        body = body ? JSON.parse(body) : {};
      } catch (e) {
        // try to read raw body (older runtimes)
        body = {};
      }
    }

    const data = Array.isArray(body.data) ? body.data : [];

    const validationResult = validator.validateEdges(data);
    const graph = graphBuilder.buildGraph(validationResult.validEdges);
    const components = componentFinder.findComponents(graph.nodes, graph.adjList);

    const hierarchies = components.map((componentNodes) => {
      const has_cycle = cycleDetector.detectCycle(componentNodes, graph.adjList);
      const root = treeBuilder.findRoot(componentNodes, graph.parentMap, has_cycle);
      const tree = has_cycle ? {} : treeBuilder.buildTree(root, graph.adjList);
      const hierarchy = {
        root,
        tree,
      };

      if (has_cycle) {
        hierarchy.has_cycle = true;
      } else {
        hierarchy.depth = summaryGenerator.getDepth(tree[root]);
      }

      return hierarchy;
    });

    const summary = summaryGenerator.generateSummary(hierarchies);

    return res.status(200).json({
      user_id: controller.IDENTITY.user_id,
      email_id: controller.IDENTITY.email_id,
      college_roll_number: controller.IDENTITY.college_roll_number,
      hierarchies,
      invalid_entries: validationResult.invalid_entries,
      duplicate_edges: validationResult.duplicate_edges,
      summary,
    });
  } catch (error) {
    console.error('API bfhl error', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
};
