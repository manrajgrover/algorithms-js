/**
 * Bellman-Ford shortest path algorithm
 * @param  {Graph}  graph Graph instance
 * @param  {Number} start Starting vertex
 * @return {Object}       Distances, previous vertices and negative cycle flag
 */
const bellmanFord = (graph, start) => {
  const vertices = graph.vertices;
  const source = String(start);
  const distances = {};
  const previous = {};
  const edges = [];

  if (vertices.indexOf(source) === -1) {
    throw new Error(`Vertex ${source} does not exist`);
  }

  vertices.forEach((vertex) => {
    distances[vertex] = Infinity;
    previous[vertex] = null;

    graph.getNeighbours(vertex).forEach((neighbour) => {
      edges.push({
        from: vertex,
        to: neighbour,
        weight: graph.getEdgeWeight(vertex, neighbour)
      });
    });
  });

  distances[source] = 0;

  for (let i = 0; i < vertices.length - 1; i += 1) {
    let changed = false;

    edges.forEach((edge) => {
      if (distances[edge.from] === Infinity) {
        return;
      }

      const distance = distances[edge.from] + edge.weight;

      if (distance < distances[edge.to]) {
        distances[edge.to] = distance;
        previous[edge.to] = edge.from;
        changed = true;
      }
    });

    if (!changed) {
      break;
    }
  }

  let hasNegativeCycle = false;

  edges.forEach((edge) => {
    if (distances[edge.from] !== Infinity &&
        distances[edge.from] + edge.weight < distances[edge.to]) {
      hasNegativeCycle = true;
    }
  });

  return { distances, previous, hasNegativeCycle };
};

module.exports = bellmanFord;
