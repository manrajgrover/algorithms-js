/**
 * Topological sort for a directed acyclic graph
 * @param  {Graph} graph Graph instance
 * @return {Array}       Vertices in topological order
 */
const topologicalSort = (graph) => {
  const vertices = graph.vertices;
  const state = {};
  const result = [];

  const visit = (vertex) => {
    if (state[vertex] === 'visiting') {
      throw new Error('Graph contains a cycle');
    }

    if (state[vertex] === 'visited') {
      return;
    }

    state[vertex] = 'visiting';

    graph.getNeighbours(vertex).forEach(neighbour => visit(neighbour));

    state[vertex] = 'visited';
    result.unshift(vertex);
  };

  vertices.forEach((vertex) => {
    if (state[vertex] !== 'visited') {
      visit(vertex);
    }
  });

  return result;
};

module.exports = topologicalSort;
