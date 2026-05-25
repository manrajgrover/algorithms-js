/**
 * Dijkstra shortest path algorithm
 * @param  {Graph}  graph Graph instance
 * @param  {Number} start Starting vertex
 * @return {Object}       Distances and previous vertices
 */
const dijkstra = (graph, start) => {
  const vertices = graph.vertices;
  const source = String(start);
  const distances = {};
  const previous = {};
  const unvisited = new Set(vertices);

  if (!unvisited.has(source)) {
    throw new Error(`Vertex ${source} does not exist`);
  }

  vertices.forEach((vertex) => {
    distances[vertex] = Infinity;
    previous[vertex] = null;
  });

  distances[source] = 0;

  while (unvisited.size > 0) {
    let current = null;

    vertices.forEach((vertex) => {
      if (unvisited.has(vertex) && (current === null || distances[vertex] < distances[current])) {
        current = vertex;
      }
    });

    if (current === null || distances[current] === Infinity) {
      break;
    }

    unvisited.delete(current);

    const neighbours = graph.getNeighbours(current);

    neighbours.forEach((neighbour) => {
      if (!unvisited.has(neighbour)) {
        return;
      }

      const weight = graph.getEdgeWeight(current, neighbour);

      if (weight < 0) {
        throw new Error('Dijkstra does not support negative edge weights');
      }

      const distance = distances[current] + weight;

      if (distance < distances[neighbour]) {
        distances[neighbour] = distance;
        previous[neighbour] = current;
      }
    });
  }

  return { distances, previous };
};

module.exports = dijkstra;
