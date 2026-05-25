/* eslint-env mocha */
const Graph = require('../../../src').datastructures.Graph;
const bellmanFord = require('../../../src').algorithms.graph.bellmanFord;
const assert = require('assert');

describe('Bellman-Ford', () => {
  it('should find shortest paths with negative edges', () => {
    const graph = new Graph(true);

    graph.addEdge('S', 'A', 4);
    graph.addEdge('S', 'E', 5);
    graph.addEdge('A', 'C', 6);
    graph.addEdge('B', 'A', 3);
    graph.addEdge('C', 'B', -2);
    graph.addEdge('D', 'C', 3);
    graph.addEdge('D', 'A', 10);
    graph.addEdge('E', 'D', -1);

    const result = bellmanFord(graph, 'S');

    assert.deepStrictEqual(result.distances, {
      S: 0,
      A: 4,
      E: 5,
      C: 7,
      B: 5,
      D: 4
    });
    assert.equal(result.hasNegativeCycle, false);
  });

  it('should detect negative cycles', () => {
    const graph = new Graph(true);

    graph.addEdge('A', 'B', 1);
    graph.addEdge('B', 'C', -1);
    graph.addEdge('C', 'A', -1);

    const result = bellmanFord(graph, 'A');

    assert.equal(result.hasNegativeCycle, true);
  });
});
