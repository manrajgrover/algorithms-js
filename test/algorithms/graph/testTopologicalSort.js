/* eslint-env mocha */
const Graph = require('../../../src').datastructures.Graph;
const topologicalSort = require('../../../src').algorithms.graph.topologicalSort;
const assert = require('assert');

describe('Topological Sort', () => {
  it('should sort directed acyclic graph', () => {
    const graph = new Graph(true);

    graph.addEdge(5, 2, 1);
    graph.addEdge(5, 0, 1);
    graph.addEdge(4, 0, 1);
    graph.addEdge(4, 1, 1);
    graph.addEdge(2, 3, 1);
    graph.addEdge(3, 1, 1);

    const result = topologicalSort(graph);
    const index = result.reduce((acc, vertex, i) => {
      acc[vertex] = i;
      return acc;
    }, {});

    assert(index['5'] < index['2']);
    assert(index['5'] < index['0']);
    assert(index['4'] < index['0']);
    assert(index['4'] < index['1']);
    assert(index['2'] < index['3']);
    assert(index['3'] < index['1']);
  });

  it('should throw error for cyclic graph', () => {
    const graph = new Graph(true);

    graph.addEdge(1, 2, 1);
    graph.addEdge(2, 1, 1);

    assert.throws(() => topologicalSort(graph), Error);
  });
});
