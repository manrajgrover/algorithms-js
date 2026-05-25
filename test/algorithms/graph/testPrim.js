/* eslint-env mocha */
const Graph = require('../../../src').datastructures.Graph;
const prim = require('../../../src').algorithms.graph.prim;
const assert = require('assert');

describe('Prim', () => {
  it('should find minimum spanning tree', () => {
    const graph = new Graph();

    graph.addEdge('A', 'B', 1);
    graph.addEdge('A', 'C', 5);
    graph.addEdge('B', 'C', 2);
    graph.addEdge('B', 'D', 4);
    graph.addEdge('C', 'D', 1);

    const result = prim(graph, 'A');

    assert.equal(result.totalWeight, 4);
    assert.equal(result.edges.length, 3);
  });

  it('should throw error for disconnected graph', () => {
    const graph = new Graph();

    graph.addEdge('A', 'B', 1);
    graph.addVertex('C');

    assert.throws(() => prim(graph, 'A'), Error);
  });
});
