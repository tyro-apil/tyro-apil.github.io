(() => {
  const COLORS = ["#c98914", "#4189ad", "#3f9142", "#c55f1a", "#6a72d9", "#5e998a", "#968674"];

  const container = document.getElementById("notes-graph");
  const { nodes, links } = JSON.parse(container.dataset.graph);

  const nodesById = new Map(nodes.map((node) => [node.id, node]));
  nodes.forEach((node) => { node.linkCount = 0; node.hub = node; });
  links.forEach(({ source }) => { nodesById.get(source).linkCount++; });
  const radius = (node) => 4 + 3 * Math.sqrt(node.linkCount);

  // Each page follows its biggest neighbour; pages that end up at the same hub form a cluster.
  links.forEach(({ source, target }) => {
    const [a, b] = [nodesById.get(source), nodesById.get(target)];
    if (b.linkCount > a.hub.linkCount) a.hub = b;
    if (a.linkCount > b.hub.linkCount) b.hub = a;
  });
  const findHub = (node) => node.hub === node ? node : findHub(node.hub);
  const hubs = [...new Set(nodes.map(findHub))];
  nodes.forEach((node) => { node.color = COLORS[hubs.indexOf(findHub(node)) % COLORS.length]; });

  const drawOutline = (node, ctx, zoom) => {
    ctx.beginPath();
    ctx.arc(node.x, node.y, radius(node), 0, 2 * Math.PI);
    ctx.strokeStyle = "#000";
    ctx.lineWidth = 0.75 / zoom;
    ctx.stroke();
  };

  const textColor = () => getComputedStyle(container).color;
  const isLinkHovered = (link) => hovered && (link.source === hovered || link.target === hovered);

  // Without this, unlinked notes drift out of view.
  const pullToCentre = (alpha) => nodes.forEach((node) => {
    node.vx -= node.x * 0.06 * alpha;
    node.vy -= node.y * 0.06 * alpha;
  });

  let hovered = null;
  let isFitted = false;

  const graph = new ForceGraph(container)
    .graphData({ nodes, links })
    .width(container.clientWidth)
    .height(container.clientHeight)
    .nodeLabel("title")
    .nodeVal((node) => radius(node) ** 2)
    .nodeRelSize(1)
    .nodeColor("color")
    .nodeCanvasObjectMode(() => "after")
    .nodeCanvasObject(drawOutline)
    .linkColor((link) => isLinkHovered(link) ? textColor() : "#888a")
    .onNodeHover((node) => { hovered = node; redraw(); })
    .onNodeClick((node) => { location.href = node.url; })
    // A plain wheel keeps scrolling the page.
    .enableZoomInteraction((event) => event.ctrlKey || event.type !== "wheel")
    .d3Force("centre-pull", pullToCentre)
    // Settle the layout before the first frame, so nothing moves or resizes on screen.
    .warmupTicks(210)
    .cooldownTicks(0)
    .onEngineStop(() => {
      if (isFitted) return;
      isFitted = true;
      graph.zoomToFit(0, 40);
      graph.zoom(Math.min(graph.zoom(), 3));
      // Lets linked dots follow when one is dragged.
      graph.cooldownTicks(60);
    });

  graph.d3Force("charge").strength(-60);

  const redraw = () => graph.nodeColor(graph.nodeColor());

  addEventListener("resize", () => graph.width(container.clientWidth).height(container.clientHeight));
  new MutationObserver(redraw).observe(document.documentElement, { attributeFilter: ["data-theme"] });
})();
