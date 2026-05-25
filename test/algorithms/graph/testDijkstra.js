/* eslint-env mocha */
const Graph = require('../../../src').datastructures.Graph;
const dijkstra = require('../../../src').algorithms.graph.dijkstra;
const assert = require('assert');

describe('Dijkstra', () => {
  it('should find shortest paths from source', () => {
    const graph = new Graph(true);

    graph.addEdge('A', 'B', 4);
    graph.addEdge('A', 'C', 2);
    graph.addEdge('C', 'B', 1);
    graph.addEdge('B', 'D', 5);
    graph.addEdge('C', 'D', 8);
    graph.addEdge('C', 'E', 3);
    graph.addEdge('E', 'D', 1);

    const result = dijkstra(graph, 'A');

    assert.deepStrictEqual(result.distances, {
      A: 0,
      B: 3,
      C: 2,
      D: 6,
      E: 5
    });
    assert.equal(result.previous.D, 'E');
  });

  it('should throw error on negative edges', () => {
    const graph = new Graph(true);

    graph.addEdge('A', 'B', -1);

    assert.throws(() => dijkstra(graph, 'A'), Error);
  });
});
