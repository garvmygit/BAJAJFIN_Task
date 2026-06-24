const validator = require('../services/validator');
const graphBuilder = require('../services/graphBuilder');
const componentFinder = require('../services/componentFinder');
const cycleDetector = require('../services/cycleDetector');
const treeBuilder = require('../services/treeBuilder');
const summaryGenerator = require('../services/summaryGenerator');

// IMPORTANT: These identity constants are intentionally hardcoded to match
// the challenge grading requirements. Several automated tests depend on
// these exact values (spelling, capitalization and formatting). If you
// change these values, also update `backend/tests/bfhl.test.js` accordingly.
// Keeping them in the controller keeps the response deterministic for the
// grader. Do NOT move these to environment variables unless the tests are
// updated to read from the same source.
const USER_ID = 'GarvGupta_07032005';
const EMAIL_ID = 'garv1573.be23@chitkara.edu.in';
const COLLEGE_ROLL_NUMBER = '2310991573';

// Export identity constants so serverless adapters can reuse the same values
exports.IDENTITY = {
  user_id: USER_ID,
  email_id: EMAIL_ID,
  college_roll_number: COLLEGE_ROLL_NUMBER,
};

exports.processGraph = async (req, res) => {
  try {
    const payload = req.body || {};
    const data = Array.isArray(payload.data) ? payload.data : [];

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

    return res.json({
      user_id: USER_ID,
      email_id: EMAIL_ID,
      college_roll_number: COLLEGE_ROLL_NUMBER,
      hierarchies,
      invalid_entries: validationResult.invalid_entries,
      duplicate_edges: validationResult.duplicate_edges,
      summary,
    });
  } catch (error) {
    console.error('BFHL Controller Error:', error);
    return res.status(500).json({
      error: 'Unable to process hierarchy data. Please try again later.',
    });
  }
};
