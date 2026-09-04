/* global describe, it */

const assert = require('assert');
const Graph = require('../../../src/data-structures/graph');
const dijkstra = require('../../../src/algorithms/graph/dijkstra');

describe('Dijkstra', () => {
  it('should find the shortest distance from the source', () => {
    const graph = new Graph(true);

    graph.addEdge('A', 'B', 4);
    graph.addEdge('A', 'C', 2);
    graph.addEdge('C', 'B', 1);
    graph.addEdge('B', 'D', 3);
    graph.addEdge('C', 'D', 5);

    const distances = dijkstra(graph, 'A');

    assert.deepStrictEqual(distances, {
      A: 0,
      B: 3,
      C: 2,
      D: 6,
    });
  });

  it('should return Infinity for unreachable vertices', () => {
    const graph = new Graph(true);

    graph.addVertex('A');
    graph.addVertex('B');
    graph.addVertex('C');

    graph.addEdge('A', 'B', 5);

    const distances = dijkstra(graph, 'A');

    assert.strictEqual(distances.A, 0);
    assert.strictEqual(distances.B, 5);
    assert.strictEqual(distances.C, Infinity);
  });

  it('should throw an error when the source does not exist', () => {
    const graph = new Graph(true);

    graph.addVertex('A');

    assert.throws(() => {
      dijkstra(graph, 'B');
    }, /Vertex B does not exist/);
  });

  it('should reject negative edge weights', () => {
    const graph = new Graph(true);

    graph.addEdge('A', 'B', -1);

    assert.throws(() => {
      dijkstra(graph, 'A');
    }, /Dijkstra does not support negative edge weights/);
  });
});
