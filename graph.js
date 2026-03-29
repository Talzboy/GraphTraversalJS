class Graph {
  constructor(isDirected = false) {
    this.adjList = new Map();
    this.isDirected = isDirected;
  }

  // Add a vertex if not already present
  addVertex(vertex) {
    if (!this.adjList.has(vertex)) {
      this.adjList.set(vertex, []);
    }
  }

  // Add an edge between two vertices
  addEdge(v, w) {
    this.addVertex(v);
    this.addVertex(w);
    this.adjList.get(v).push(w);

    if (!this.isDirected) {
      this.adjList.get(w).push(v);
    }
  }

  // Remove an edge
  removeEdge(v, w) {
    if (this.adjList.has(v)) {
      this.adjList.set(v, this.adjList.get(v).filter(node => node !== w));
    }
    if (!this.isDirected && this.adjList.has(w)) {
      this.adjList.set(w, this.adjList.get(w).filter(node => node !== v));
    }
  }

  // Check if an edge exists
  hasEdge(v, w) {
    return this.adjList.has(v) && this.adjList.get(v).includes(w);
  }

  // Print the graph
  printGraph() {
    for (let [vertex, edges] of this.adjList.entries()) {
      console.log(`${vertex} -> ${edges.join(", ")}`);
    }
  }

  // Depth-First Search
  dfs(start) {
    const visited = new Set();
    const result = [];

    const dfsHelper = (vertex) => {
      visited.add(vertex);
      result.push(vertex);

      for (let neighbor of this.adjList.get(vertex)) {
        if (!visited.has(neighbor)) {
          dfsHelper(neighbor);
        }
      }
    };

    dfsHelper(start);
    console.log("DFS Traversal:", result.join(" -> "));
    return result;
  }

  // Breadth-First Search
  bfs(start) {
    const visited = new Set();
    const queue = [start];
    const result = [];

    visited.add(start);

    while (queue.length > 0) {
      const vertex = queue.shift();
      result.push(vertex);

      for (let neighbor of this.adjList.get(vertex)) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          queue.push(neighbor);
        }
      }
    }

    console.log("BFS Traversal:", result.join(" -> "));
    return result;
  }
}

// ------------------- Testing -------------------
const graph = new Graph(false); // undirected graph

graph.addEdge("A", "B");
graph.addEdge("A", "C");
graph.addEdge("B", "C");

console.log("Graph structure:");
graph.printGraph();

console.log("\nDFS starting from A:");
graph.dfs("A");

console.log("\nBFS starting from A:");
graph.bfs("A");

// Edge operations
console.log("\nHas edge A-B?", graph.hasEdge("A", "B"));
graph.removeEdge("A", "B");
console.log("After removing edge A-B:");
graph.printGraph();