const Heap = require('../../data-structures/heap');

/**
 * Validates edge weight
 * @param  {Number} weight Edge weight
 * @return {None}
 */
const validateWeight = (weight) => {
  if (typeof weight !== 'number' || Number.isNaN(weight)) {
    throw new Error('Graph edges must have numeric weights');
  }
};

/**
 * Prim minimum spanning tree algorithm
 * @param  {Graph}  graph Graph instance
 * @param  {Number} start Starting vertex
 * @return {Object}       MST edges and total weight
 */
const prim = (graph, start = undefined) => {
  const vertices = graph.vertices;
  const visited = new Set();
  const edges = [];
  const heap = new Heap([], (edgeA, edgeB) => edgeA.weight < edgeB.weight);
  let totalWeight = 0;

  if (vertices.length === 0) {
    return { edges, totalWeight };
  }

  start = start === undefined ? vertices[0] : String(start);

  if (vertices.indexOf(start) === -1) {
    throw new Error(`Vertex ${start} does not exist`);
  }

  const addEdges = (vertex) => {
    graph.getNeighbours(vertex).forEach((neighbour) => {
      if (visited.has(neighbour)) {
        return;
      }

      const weight = graph.getEdgeWeight(vertex, neighbour);

      validateWeight(weight);
      heap.push({ from: vertex, to: neighbour, weight });
    });
  };

  visited.add(start);
  addEdges(start);

  while (!heap.isEmpty() && visited.size < vertices.length) {
    const edge = heap.top();

    heap.pop();

    if (visited.has(edge.to)) {
      continue;
    }

    visited.add(edge.to);
    edges.push(edge);
    totalWeight += edge.weight;
    addEdges(edge.to);
  }

  if (visited.size !== vertices.length) {
    throw new Error('Graph is disconnected');
  }

  return { edges, totalWeight };
};

module.exports = prim;
