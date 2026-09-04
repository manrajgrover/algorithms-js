/**
 * Dijkstra's shortest path algorithm
 *
 * @param {Graph} graph Graph to search
 * @param {Number|String} source Starting vertex
 * @return {Object} Shortest distances from source to every vertex
 */
function dijkstra(graph, source) {
  source = String(source);

  const distances = {};
  const visited = {};

  graph.vertices.forEach((vertex) => {
    distances[vertex] = Infinity;
  });

  if (!Object.prototype.hasOwnProperty.call(distances, source)) {
    throw new Error(`Vertex ${source} does not exist`);
  }

  distances[source] = 0;

  for (let i = 0; i < graph.vertices.length; i += 1) {
    let current = null;
    let shortestDistance = Infinity;

    graph.vertices.forEach((vertex) => {
      if (!visited[vertex] && distances[vertex] < shortestDistance) {
        shortestDistance = distances[vertex];
        current = vertex;
      }
    });

    if (current === null) {
      break;
    }

    visited[current] = true;

    const neighbours = graph.getNeighbours(current);

    for (let j = 0; j < neighbours.length; j += 1) {
      const neighbour = neighbours[j];
      const weight = graph.getEdgeWeight(current, neighbour);

      if (weight < 0) {
        throw new Error('Dijkstra does not support negative edge weights');
      }

      const newDistance = distances[current] + weight;

      if (newDistance < distances[neighbour]) {
        distances[neighbour] = newDistance;
      }
    }
  }

  return distances;
}

module.exports = dijkstra;
