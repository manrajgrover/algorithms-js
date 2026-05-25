/* eslint-env mocha */
const Graph = require('../../../src').datastructures.Graph;
const kruskal = require('../../../src').algorithms.graph.kruskal;
const assert = require('assert');

describe('Kruskal', () => {
  it('should find minimum spanning tree', () => {
    const graph = new Graph();

    graph.addEdge('A', 'B', 1);
    graph.addEdge('A', 'C', 5);
    graph.addEdge('B', 'C', 2);
    graph.addEdge('B', 'D', 4);
    graph.addEdge('C', 'D', 1);

    const result = kruskal(graph);

    assert.equal(result.totalWeight, 4);
    assert.equal(result.edges.length, 3);
    assert.deepStrictEqual(result.edges.map(edge => edge.weight), [1, 1, 2]);
  });
});
