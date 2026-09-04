/**
 * Edmonds-Karp maximum flow algorithm
 *
 * @param {Graph} graph Directed graph with non-negative edge capacities
 * @param {Number|String} source Source vertex
 * @param {Number|String} sink Sink vertex
 * @return {Number} Maximum flow from source to sink
 */
function edmondsKarp(graph, source, sink) {
  source = String(source);
  sink = String(sink);

  if (source === sink) {
    throw new Error('Source and sink must be different');
  }

  const vertices = graph.vertices;

  if (vertices.indexOf(source) === -1) {
    throw new Error(`Vertex ${source} does not exist`);
  }

  if (vertices.indexOf(sink) === -1) {
    throw new Error(`Vertex ${sink} does not exist`);
  }

  const capacity = {};

  vertices.forEach((vertex) => {
    capacity[vertex] = {};

    graph.getNeighbours(vertex).forEach((neighbour) => {
      const weight = graph.getEdgeWeight(vertex, neighbour);

      if (weight < 0) {
        throw new Error('Edge capacities cannot be negative');
      }

      capacity[vertex][neighbour] = weight;
    });
  });

  const residual = {};

  vertices.forEach((vertex) => {
    residual[vertex] = {};

    vertices.forEach((neighbour) => {
      residual[vertex][neighbour] = capacity[vertex][neighbour] || 0;
    });
  });

  let maxFlow = 0;

  while (true) {
    const parent = {};
    const queue = [source];
    parent[source] = null;

    while (
      queue.length > 0 &&
      !Object.prototype.hasOwnProperty.call(parent, sink)
    ) {
      const current = queue.shift();

      vertices.forEach((neighbour) => {
        if (
          !Object.prototype.hasOwnProperty.call(parent, neighbour) &&
          residual[current][neighbour] > 0
        ) {
          parent[neighbour] = current;
          queue.push(neighbour);
        }
      });
    }

    if (!Object.prototype.hasOwnProperty.call(parent, sink)) {
      break;
    }

    let pathFlow = Infinity;
    let current = sink;

    while (current !== source) {
      const previous = parent[current];
      pathFlow = Math.min(pathFlow, residual[previous][current]);
      current = previous;
    }

    current = sink;

    while (current !== source) {
      const previous = parent[current];

      residual[previous][current] -= pathFlow;
      residual[current][previous] += pathFlow;

      current = previous;
    }

    maxFlow += pathFlow;
  }

  return maxFlow;
}

module.exports = edmondsKarp;
