//=========================================================================================
// Dijkstra’s Algorithm Implementation
//=========================================================================================
function dijkstra(graph, start) {
    const distances = {};      // Stores shortest distances from start
    const visited = new Set(); // Keeps track of visited nodes
    const nodes = Object.keys(graph);

    // Step 1: Initialize distances
    nodes.forEach(node => {
        distances[node] = Infinity; // initially all distances are infinity
    });
    distances[start] = 0; // distance to start node is 0

    while (visited.size < nodes.length) {
        // Step 2: Pick the unvisited node with the smallest distance
        let currentNode = null;
        let smallestDistance = Infinity;

        for (let node of nodes) {
            if (!visited.has(node) && distances[node] < smallestDistance) {
                smallestDistance = distances[node];
                currentNode = node;
            }
        }

        if (currentNode === null) break; // Remaining nodes are inaccessible

        // Step 3: Update distances to neighbors
        const neighbors = graph[currentNode];
        for (let neighbor in neighbors) {
            if (!visited.has(neighbor)) {
                const newDist = distances[currentNode] + neighbors[neighbor];
                if (newDist < distances[neighbor]) {
                    distances[neighbor] = newDist;
                }
            }
        }

        // Step 4: Mark current node as visited
        visited.add(currentNode);
    }

    return distances;
}

// ================================================================================
// TESTING THE CODE
// ================================================================================

const graph = {
    'A': { 'B': 4, 'C': 2 },
    'B': { 'A': 4, 'C': 5, 'D': 10 },
    'C': { 'A': 2, 'B': 5, 'D': 3 },
    'D': { 'B': 10, 'C': 3 }
};

const shortestDistances = dijkstra(graph, 'A');
console.log(shortestDistances);

// Expected Output:
{
  A: 0,
  B: 4,
  C: 2,
  D: 5
}


