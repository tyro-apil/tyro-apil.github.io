(() => {
  const NODE_SIZE = 3;
  const TITLE_LENGTH = 24;

  const container = document.getElementById("notes-graph");
  const { nodes, links } = JSON.parse(container.dataset.graph);

  const nodesById = new Map(nodes.map((node) => [node.id, node]));
  nodes.forEach((node) => { node.neighbours = new Set([node]); });
  links.forEach(({ source, target }) => {
    nodesById.get(source).neighbours.add(nodesById.get(target));
    nodesById.get(target).neighbours.add(nodesById.get(source));
  });

  const tags = [...new Set(nodes.map((node) => node.tag).filter(Boolean))];
  const nodeColor = (node) => {
    if (!node.isNote) return "#999";
    if (!node.tag) return "#42a5f5";
    // Golden-angle steps keep consecutive hues distinct.
    return `hsl(${(tags.indexOf(node.tag) * 137.5 + 20) % 360}, 60%, 50%)`;
  };

  const textColor = () => getComputedStyle(container).color;
  const isLinkHovered = (link) => hovered && (link.source === hovered || link.target === hovered);
  const truncate = (title) => title.length > TITLE_LENGTH ? `${title.slice(0, TITLE_LENGTH - 1)}…` : title;

  const drawTitle = (node, ctx, zoom) => {
    const isVisible = hovered ? hovered.neighbours.has(node) : zoom >= 1.5;
    if (!isVisible) return;
    ctx.font = `${12 / zoom}px system-ui, sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    ctx.fillStyle = textColor();
    const radius = NODE_SIZE * Math.sqrt(node.neighbours.size);
    ctx.fillText(node === hovered ? node.title : truncate(node.title), node.x, node.y + radius + 3 / zoom);
  };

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
    .nodeLabel(() => "")
    .nodeVal((node) => node.neighbours.size)
    .nodeRelSize(NODE_SIZE)
    .nodeColor(nodeColor)
    .nodeCanvasObjectMode(() => "after")
    .nodeCanvasObject(drawTitle)
    .linkColor((link) => isLinkHovered(link) ? textColor() : "#8886")
    .onNodeHover((node) => { hovered = node; redraw(); })
    .onNodeClick((node) => { location.href = node.url; })
    // A plain wheel keeps scrolling the page.
    .enableZoomInteraction((event) => event.ctrlKey || event.type !== "wheel")
    .d3Force("centre-pull", pullToCentre)
    .warmupTicks(150)
    .cooldownTicks(60)
    .onEngineStop(() => {
      if (isFitted) return;
      isFitted = true;
      graph.zoomToFit(0, 40);
      graph.zoom(Math.min(graph.zoom(), 3));
    });

  graph.d3Force("charge").strength(-90);

  const redraw = () => graph.nodeColor(graph.nodeColor());

  addEventListener("resize", () => graph.width(container.clientWidth));
  new MutationObserver(redraw).observe(document.documentElement, { attributeFilter: ["data-theme"] });
})();
