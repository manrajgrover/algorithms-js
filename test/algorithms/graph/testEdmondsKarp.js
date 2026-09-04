/* global describe, it */

const assert = require('assert');
const Graph = require('../../../src/data-structures/graph');
const edmondsKarp = require('../../../src/algorithms/graph/edmonds_karp');

describe('Edmonds-Karp', () => {
  it('should find the maximum flow', () => {
    const graph = new Graph(true);

    graph.addEdge('A', 'B', 10);
    graph.addEdge('A', 'C', 10);
    graph.addEdge('B', 'C', 2);
    graph.addEdge('B', 'D', 4);
    graph.addEdge('B', 'E', 8);
    graph.addEdge('C', 'E', 9);
    graph.addEdge('E', 'D', 6);

    const maxFlow = edmondsKarp(graph, 'A', 'D');

    assert.strictEqual(maxFlow, 10);
  });

  it('should return zero when there is no path from source to sink', () => {
    const graph = new Graph(true);

    graph.addVertex('A');
    graph.addVertex('B');

    const maxFlow = edmondsKarp(graph, 'A', 'B');

    assert.strictEqual(maxFlow, 0);
  });

  it('should throw an error when the source does not exist', () => {
    const graph = new Graph(true);

    graph.addVertex('A');

    assert.throws(() => {
      edmondsKarp(graph, 'B', 'A');
    }, /Vertex B does not exist/);
  });

  it('should throw an error when the sink does not exist', () => {
    const graph = new Graph(true);

    graph.addVertex('A');

    assert.throws(() => {
      edmondsKarp(graph, 'A', 'B');
    }, /Vertex B does not exist/);
  });

  it('should reject negative capacities', () => {
    const graph = new Graph(true);

    graph.addEdge('A', 'B', -1);

    assert.throws(() => {
      edmondsKarp(graph, 'A', 'B');
    }, /Edge capacities cannot be negative/);
  });
});
