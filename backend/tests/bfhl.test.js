/**
 * LOCKED TESTS
 * These tests assert the exact identity values returned by the API and are
 * intentionally strict to match the grading requirements. Do NOT change the
 * expected identity values below unless you also update the constants in
 * `backend/controllers/bfhlController.js`.
 */
const request = require('supertest');
const app = require('../server');

describe('BFHL API', () => {
  it('should process a valid tree and return nested hierarchy', async () => {
    const response = await request(app)
      .post('/bfhl')
      .send({ data: ['A->B', 'A->C', 'B->D'] })
      .expect(200);

    expect(response.body.hierarchies).toHaveLength(1);
    expect(response.body.invalid_entries).toEqual([]);
    expect(response.body.duplicate_edges).toEqual([]);
    expect(response.body.hierarchies[0].tree).toEqual({
      A: {
        B: {
          D: {},
        },
        C: {},
      },
    });
    expect(response.body.hierarchies[0].depth).toBe(3);
    expect(response.body.hierarchies[0].has_cycle).toBeUndefined();
    expect(response.body.summary.total_trees).toBe(1);
    expect(response.body.summary.total_cycles).toBe(0);
    expect(response.body.summary.largest_tree_root).toBe('A');
  });

  it('should detect a cycle and mark it correctly', async () => {
    const response = await request(app)
      .post('/bfhl')
      .send({ data: ['X->Y', 'Y->Z', 'Z->X'] })
      .expect(200);

    expect(response.body.hierarchies).toHaveLength(1);
    expect(response.body.hierarchies[0].has_cycle).toBe(true);
    expect(response.body.hierarchies[0].tree).toEqual({});
    expect(response.body.hierarchies[0].depth).toBeUndefined();
    expect(response.body.summary.total_cycles).toBe(1);
    expect(response.body.summary.total_trees).toBe(0);
  });

  it('should report duplicate edges only once', async () => {
    const response = await request(app)
      .post('/bfhl')
      .send({ data: ['A->B', 'A->B', 'A->B'] })
      .expect(200);

    expect(response.body.duplicate_edges).toEqual(['A->B']);
    expect(response.body.invalid_entries).toEqual([]);
    expect(response.body.hierarchies[0].tree).toEqual({ A: { B: {} } });
    expect(response.body.hierarchies[0].depth).toBe(2);
    expect(response.body.hierarchies[0].has_cycle).toBeUndefined();
  });

  it('should ignore multi-parent edges silently', async () => {
    const response = await request(app)
      .post('/bfhl')
      .send({ data: ['A->D', 'B->D', 'A->E'] })
      .expect(200);

    expect(response.body.invalid_entries).toEqual([]);
    expect(response.body.duplicate_edges).toEqual([]);
    expect(response.body.hierarchies).toHaveLength(1);
    expect(response.body.hierarchies[0].tree).toEqual({ A: { D: {}, E: {} } });
    expect(response.body.hierarchies[0].depth).toBe(2);
    expect(response.body.hierarchies[0].has_cycle).toBeUndefined();
  });

  it('should capture invalid edge formats', async () => {
    const response = await request(app)
      .post('/bfhl')
      .send({ data: ['hello', '1->2', 'AB->C', 'A-B', 'A->'] })
      .expect(200);

    expect(response.body.invalid_entries).toEqual(['hello', '1->2', 'AB->C', 'A-B', 'A->']);
    expect(response.body.duplicate_edges).toEqual([]);
    expect(response.body.hierarchies).toHaveLength(0);
  });

  it('should support disconnected forests and multiple trees', async () => {
    const response = await request(app)
      .post('/bfhl')
      .send({ data: ['A->B', 'B->C', 'X->Y', 'Y->Z'] })
      .expect(200);

    expect(response.body.hierarchies).toHaveLength(2);
    expect(response.body.summary.total_trees).toBe(2);
    expect(response.body.summary.largest_tree_root).toBe('A');
  });

  it('should include exact required identity fields in the response', async () => {
    const response = await request(app)
      .post('/bfhl')
      .send({ data: ['A->B'] })
      .expect(200);

    expect(response.body.user_id).toBe('GarvGupta_07032005');
    expect(response.body.email_id).toBe('garv1573.be23@chitkara.edu.in');
    expect(response.body.college_roll_number).toBe('2310991573');
  });
});
