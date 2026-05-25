const UnionFind = require('../../data-structures/union_find');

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
 * Kruskal minimum spanning tree algorithm
 * @param  {Graph} graph Graph instance
 * @return {Object}      MST edges and total weight
 */
const kruskal = (graph) => {
  const vertices = graph.vertices;
  const unionFind = new UnionFind(vertices);
  const edgeKeys = {};
  const edges = [];
  const result = [];
  let totalWeight = 0;

  vertices.forEach((vertex) => {
    graph.getNeighbours(vertex).forEach((neighbour) => {
      const edgeKey = vertex < neighbour ? `${vertex}|${neighbour}` : `${neighbour}|${vertex}`;

      if (edgeKeys[edgeKey]) {
        return;
      }

      const weight = graph.getEdgeWeight(vertex, neighbour);

      validateWeight(weight);
      edgeKeys[edgeKey] = true;
      edges.push({ from: vertex, to: neighbour, weight });
    });
  });

  edges.sort((edgeA, edgeB) => edgeA.weight - edgeB.weight);

  edges.forEach((edge) => {
    if (!unionFind.connected(edge.from, edge.to)) {
      unionFind.union(edge.from, edge.to);
      result.push(edge);
      totalWeight += edge.weight;
    }
  });

  return { edges: result, totalWeight };
};

module.exports = kruskal;
