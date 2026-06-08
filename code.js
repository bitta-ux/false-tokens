figma.showUI(__html__, { width: 560, height: 860 });

// ============================================================
// Existing utility functions (unchanged)
// ============================================================

function isUsingColorToken(paint, node, paintType = 'fill') {
  try {
    if (paint.type === 'SOLID') {
      if (paint.boundVariables && 
          (paint.boundVariables.color || paint.boundVariables.opacity)) {
        return true;
      }
      if (paint.styleId && paint.styleId !== '') {
        return true;
      }
      if (paintType === 'fill' && node && 'fillStyleId' in node) {
        const hasFillStyle = node.fillStyleId && node.fillStyleId !== '';
        if (hasFillStyle) return true;
      }
      if (paintType === 'stroke' && node && 'strokeStyleId' in node) {
        const hasStrokeStyle = node.strokeStyleId && node.strokeStyleId !== '';
        if (hasStrokeStyle) return true;
      }
      return false;
    }
    return false;
  } catch (e) {
    console.log('Error in isUsingColorToken:', e);
    return false;
  }
}

function isUsingTextToken(node) {
  try {
    return node.textStyleId !== '';
  } catch (e) {
    console.log('Error checking text token:', e);
    return false;
  }
}

function isNodeVisible(node) {
  try {
    if ('visible' in node && node.visible === false) return false;
    if ('opacity' in node && node.opacity === 0) return false;
    let current = node.parent;
    while (current && current.type !== 'PAGE' && current.type !== 'DOCUMENT') {
      if ('visible' in current && current.visible === false) return false;
      if ('opacity' in current && current.opacity === 0) return false;
      current = current.parent;
    }
    return true;
  } catch (e) {
    console.log('Error checking node visibility:', e);
    return true;
  }
}

function rgbToHex(r, g, b) {
  const rHex = Math.round(r * 255).toString(16).padStart(2, '0');
  const gHex = Math.round(g * 255).toString(16).padStart(2, '0');
  const bHex = Math.round(b * 255).toString(16).padStart(2, '0');
  return '#' + rHex + gHex + bHex;
}

function getElementPath(node) {
  const path = [];
  let current = node;
  while (current && current.type !== 'PAGE' && current.type !== 'DOCUMENT') {
    if (current.name) path.unshift(current.name);
    current = current.parent;
  }
  return path.length > 3 ? ['...', ...path.slice(-2)] : path;
}

function getSearchScope() {
  const selection = figma.currentPage.selection;
  if (selection.length === 1) {
    const selectedNode = selection[0];
    const nodeType = selectedNode.type;
    const nodeName = selectedNode.name || 'Unnamed';
    if (['FRAME', 'COMPONENT', 'INSTANCE', 'GROUP', 'SECTION'].includes(nodeType)) {
      return {
        type: nodeType.toLowerCase(),
        nodes: [selectedNode],
        description: `${nodeType}: ${nodeName}`,
        icon: nodeType === 'FRAME' ? '🖼️' : 
              nodeType === 'COMPONENT' ? '🧩' : 
              nodeType === 'INSTANCE' ? '📋' : 
              nodeType === 'GROUP' ? '📁' : '📄'
      };
    } else {
      return {
        type: 'element',
        nodes: [selectedNode],
        description: `${nodeType}: ${nodeName}`,
        icon: '🎯'
      };
    }
  } else if (selection.length > 1) {
    return {
      type: 'multiple',
      nodes: selection,
      description: `${selection.length} selected elements`,
      icon: '🎯'
    };
  } else {
    return {
      type: 'page',
      nodes: [figma.currentPage],
      description: `Current page: ${figma.currentPage.name}`,
      icon: '📄'
    };
  }
}

function findElementsWithoutTokens(searchScope, mode, includeHidden = false) {
  const elementsWithoutTokens = [];
  let processedNodes = 0;
  let skippedHiddenNodes = 0;
  const maxNodes = 10000;

  function checkNode(node) {
    try {
      processedNodes++;
      if (node.type === 'DOCUMENT' || node.type === 'PAGE') return;
      if (!node || node.removed === true) return;
      const nodeIsVisible = isNodeVisible(node);
      if (!includeHidden && !nodeIsVisible) {
        skippedHiddenNodes++;
        return;
      }
      const elementPath = getElementPath(node);

      if (mode === 'color') {
        if ('fills' in node && node.fills !== figma.mixed && Array.isArray(node.fills)) {
          const fills = node.fills;
          for (let i = 0; i < fills.length; i++) {
            const fill = fills[i];
            if (fill && fill.type === 'SOLID' && (includeHidden || fill.visible !== false) && fill.color) {
              if (!isUsingColorToken(fill, node, 'fill')) {
                const hex = rgbToHex(fill.color.r, fill.color.g, fill.color.b);
                elementsWithoutTokens.push({
                  id: node.id,
                  name: node.name || 'Unnamed',
                  type: node.type,
                  property: 'fill',
                  color: hex.toUpperCase(),
                  path: elementPath,
                  fillIndex: i,
                  isHidden: !nodeIsVisible || fill.visible === false,
                  timestamp: Date.now()
                });
              }
            }
          }
        }
        if ('strokes' in node && Array.isArray(node.strokes) && node.strokes.length > 0) {
          for (let i = 0; i < node.strokes.length; i++) {
            const stroke = node.strokes[i];
            if (stroke && stroke.type === 'SOLID' && (includeHidden || stroke.visible !== false) && stroke.color) {
              if (!isUsingColorToken(stroke, node, 'stroke')) {
                const hex = rgbToHex(stroke.color.r, stroke.color.g, stroke.color.b);
                elementsWithoutTokens.push({
                  id: node.id,
                  name: node.name || 'Unnamed',
                  type: node.type,
                  property: 'stroke',
                  color: hex.toUpperCase(),
                  path: elementPath,
                  strokeIndex: i,
                  isHidden: !nodeIsVisible || stroke.visible === false,
                  timestamp: Date.now()
                });
              }
            }
          }
        }
      } else if (mode === 'text') {
        if (node.type === 'TEXT') {
          if (!isUsingTextToken(node)) {
            let fontSize = 'Mixed';
            let fontFamily = 'Mixed';
            let fontWeight = 'Mixed';
            try {
              if (typeof node.fontSize === 'number') fontSize = node.fontSize + 'px';
              if (typeof node.fontName === 'object' && node.fontName.family) {
                fontFamily = node.fontName.family;
                fontWeight = node.fontName.style || 'Regular';
              }
            } catch (e) {}
            elementsWithoutTokens.push({
              id: node.id,
              name: node.name || 'Unnamed',
              type: node.type,
              property: 'text-style',
              path: elementPath,
              fontSize: fontSize,
              fontFamily: fontFamily,
              fontWeight: fontWeight,
              isHidden: !nodeIsVisible,
              timestamp: Date.now()
            });
          }
        }
      }
    } catch (error) {
      console.warn('Skipping node due to error:', (node && node.name) || (node && node.type) || 'unknown', error.message);
    }
  }

  function traverseNodes(nodes) {
    const queue = [...nodes];
    while (queue.length > 0 && processedNodes < maxNodes) {
      const node = queue.shift();
      checkNode(node);
      if ('children' in node && Array.isArray(node.children)) {
        if (!includeHidden && !isNodeVisible(node)) {
          const countDescendants = (n) => {
            let count = 1;
            if ('children' in n && Array.isArray(n.children)) {
              for (const child of n.children) count += countDescendants(child);
            }
            return count;
          };
          skippedHiddenNodes += countDescendants(node) - 1;
        } else {
          queue.push(...node.children);
        }
      }
      if (processedNodes % 1000 === 0) {
        console.log(`Processed ${processedNodes} nodes, found ${elementsWithoutTokens.length} issues...`);
      }
    }
    return processedNodes < maxNodes;
  }

  try {
    traverseNodes(searchScope.nodes);
    return {
      results: elementsWithoutTokens,
      processedNodes: processedNodes,
      skippedHiddenNodes: skippedHiddenNodes,
      searchScope: searchScope,
      limited: processedNodes >= maxNodes,
      includeHidden: includeHidden
    };
  } catch (error) {
    return {
      results: [],
      error: 'Scan interrupted: ' + error.message,
      processedNodes: 0,
      skippedHiddenNodes: 0
    };
  }
}

async function checkIfIssuePersists(node, resultData) {
  try {
    if (!node || !resultData) return true;
    const mode = resultData.mode;
    const property = resultData.property;
    if (mode === 'color') {
      if (property === 'fill') {
        if ('fills' in node && node.fills !== figma.mixed && Array.isArray(node.fills)) {
          const fillIndex = resultData.fillIndex || 0;
          const fill = node.fills[fillIndex];
          if (fill && fill.type === 'SOLID') return !isUsingColorToken(fill, node, 'fill');
        }
      } else if (property === 'stroke') {
        if ('strokes' in node && Array.isArray(node.strokes)) {
          const strokeIndex = resultData.strokeIndex || 0;
          const stroke = node.strokes[strokeIndex];
          if (stroke && stroke.type === 'SOLID') return !isUsingColorToken(stroke, node, 'stroke');
        }
      }
    } else if (mode === 'text') {
      if (node.type === 'TEXT') return !isUsingTextToken(node);
    }
    return true;
  } catch (e) {
    return true;
  }
}

// ============================================================
// NEW: Token Discovery
// ============================================================

async function getStyleTokens() {
  const tokens = [];

  // Local paint styles
  try {
    const paintStyles = await figma.getLocalPaintStylesAsync();
    for (const style of paintStyles) {
      let previewColor = '';
      if (style.paints && style.paints.length > 0 && style.paints[0].type === 'SOLID') {
        const p = style.paints[0];
        previewColor = rgbToHex(p.color.r, p.color.g, p.color.b).toUpperCase();
      }
      tokens.push({
        id: style.id,
        name: style.name,
        category: 'color',
        tokenType: 'paint-style',
        preview: previewColor,
        description: style.description || ''
      });
    }
  } catch (e) { console.log('Error loading paint styles:', e); }

  // Local text styles
  try {
    const textStyles = await figma.getLocalTextStylesAsync();
    console.log('[False Tokens] getStyleTokens: found', textStyles.length, 'local text styles');
    for (const style of textStyles) {
      let preview = '';
      try {
        preview = `${style.fontSize || ''} ${(style.fontName && style.fontName.family) || ''}`;
      } catch (e) {
        console.log(`Warning: could not read font info for text style "${style.name}"`);
      }
      tokens.push({
        id: style.id,
        name: style.name,
        category: 'text',
        tokenType: 'text-style',
        preview: preview.trim(),
        description: style.description || ''
      });
    }
  } catch (e) {
    console.log('Error loading text styles:', e);
    try { figma.ui.postMessage({ type: 'token-warning', message: 'Failed to load some text styles: ' + e.message }); } catch (e2) {}
  }

  // Local effect styles
  try {
    const effectStyles = await figma.getLocalEffectStylesAsync();
    for (const style of effectStyles) {
      tokens.push({
        id: style.id,
        name: style.name,
        category: 'effects',
        tokenType: 'effect-style',
        preview: style.effects && style.effects.length ? `${style.effects.length} effects` : '',
        description: style.description || ''
      });
    }
  } catch (e) { console.log('Error loading effect styles:', e); }

  return tokens;
}

async function getVariableTokens() {
  const tokens = [];
  try {
    const collections = await figma.variables.getLocalVariableCollectionsAsync();
    for (const collection of collections) {
      const variables = await Promise.all(
        collection.variableIds.map(id => figma.variables.getVariableByIdAsync(id))
      );
      for (const variable of variables) {
        if (!variable) continue;
        let category = 'other';
        if (variable.resolvedType === 'COLOR') category = 'color';
        else if (variable.resolvedType === 'FLOAT') category = 'sizing';
        else if (variable.resolvedType === 'STRING') category = 'string';
        else if (variable.resolvedType === 'BOOLEAN') category = 'boolean';

        let preview = '';
        if (variable.resolvedType === 'COLOR') {
          const modeId = collection.defaultModeId;
          const val = variable.valuesByMode[modeId];
          if (typeof val === 'object' && val !== null && val.r !== undefined) {
            preview = rgbToHex(val.r, val.g, val.b).toUpperCase();
          }
        }

        tokens.push({
          id: variable.id,
          key: variable.key,
          name: `${collection.name}/${variable.name}`,
          category: category,
          tokenType: 'variable',
          resolvedType: variable.resolvedType,
          collectionId: collection.id,
          variableId: variable.id,
          preview: preview,
          description: variable.description || ''
        });
      }
    }
  } catch (e) {
    console.log('Variables API not available:', e.message);
  }
  return tokens;
}

async function getAllTokens() {
  const styleTokens = await getStyleTokens();
  return styleTokens;
}

// ============================================================
// NEW: Token Usage Detection
// ============================================================

function findTokenUsage(tokens, sourceToken, scope) {
  const usages = [];
  let processedNodes = 0;
  const maxNodes = 20000;

  function checkNode(node) {
    try {
      if (node.type === 'DOCUMENT' || node.type === 'PAGE') return;
      if (!node || node.removed === true) return;
      processedNodes++;
      const path = getElementPath(node);

      // Check paint styles on fills
      if (sourceToken.tokenType === 'paint-style') {
        if ('fills' in node && node.fills !== figma.mixed && Array.isArray(node.fills)) {
          for (let i = 0; i < node.fills.length; i++) {
            if (node.fills[i].type === 'SOLID' && node.fills[i].styleId === sourceToken.id) {
              usages.push({ nodeId: node.id, name: node.name || 'Unnamed', type: node.type, path: path, property: 'fill', tokenType: 'paint-style', fillIndex: i });
            }
          }
        } else if ('fillStyleId' in node && node.fillStyleId === sourceToken.id) {
          usages.push({ nodeId: node.id, name: node.name || 'Unnamed', type: node.type, path: path, property: 'fill', tokenType: 'paint-style' });
        }
        if ('strokes' in node && Array.isArray(node.strokes)) {
          for (let i = 0; i < node.strokes.length; i++) {
            if (node.strokes[i].type === 'SOLID' && node.strokes[i].styleId === sourceToken.id) {
              usages.push({ nodeId: node.id, name: node.name || 'Unnamed', type: node.type, path: path, property: 'stroke', tokenType: 'paint-style', strokeIndex: i });
            }
          }
        } else if ('strokeStyleId' in node && node.strokeStyleId === sourceToken.id) {
          usages.push({ nodeId: node.id, name: node.name || 'Unnamed', type: node.type, path: path, property: 'stroke', tokenType: 'paint-style' });
        }
      }

      // Check text styles
      if (sourceToken.tokenType === 'text-style') {
        if (node.type === 'TEXT' && 'textStyleId' in node && node.textStyleId === sourceToken.id) {
          usages.push({ nodeId: node.id, name: node.name || 'Unnamed', type: node.type, path: path, property: 'text-style', tokenType: 'text-style' });
        }
      }

      // Check effect styles
      if (sourceToken.tokenType === 'effect-style') {
        if ('effectStyleId' in node && node.effectStyleId === sourceToken.id) {
          usages.push({ nodeId: node.id, name: node.name || 'Unnamed', type: node.type, path: path, property: 'effect-style', tokenType: 'effect-style' });
        }
      }

      // Check variables (color on fills/strokes, float on node properties)
      if (sourceToken.tokenType === 'variable') {
        // Check boundVariables on paints
        if ('fills' in node && node.fills !== figma.mixed && Array.isArray(node.fills)) {
          for (let i = 0; i < node.fills.length; i++) {
            const fill = node.fills[i];
            if (fill.boundVariables) {
              if (fill.boundVariables.color && fill.boundVariables.color.id === sourceToken.id) {
                usages.push({ nodeId: node.id, name: node.name || 'Unnamed', type: node.type, path: path, property: 'fill', tokenType: 'variable', fillIndex: i, variableSubProperty: 'color' });
              }
              if (fill.boundVariables.opacity && fill.boundVariables.opacity.id === sourceToken.id) {
                usages.push({ nodeId: node.id, name: node.name || 'Unnamed', type: node.type, path: path, property: 'fill', tokenType: 'variable', fillIndex: i, variableSubProperty: 'opacity' });
              }
            }
          }
        }
        if ('strokes' in node && Array.isArray(node.strokes)) {
          for (let i = 0; i < node.strokes.length; i++) {
            const stroke = node.strokes[i];
            if (stroke.boundVariables) {
              if (stroke.boundVariables.color && stroke.boundVariables.color.id === sourceToken.id) {
                usages.push({ nodeId: node.id, name: node.name || 'Unnamed', type: node.type, path: path, property: 'stroke', tokenType: 'variable', strokeIndex: i, variableSubProperty: 'color' });
              }
              if (stroke.boundVariables.opacity && stroke.boundVariables.opacity.id === sourceToken.id) {
                usages.push({ nodeId: node.id, name: node.name || 'Unnamed', type: node.type, path: path, property: 'stroke', tokenType: 'variable', strokeIndex: i, variableSubProperty: 'opacity' });
              }
            }
          }
        }
        // Check boundVariables on node properties (float variables)
        if (node.boundVariables) {
          for (const [prop, binding] of Object.entries(node.boundVariables)) {
            if (binding && binding.type === 'VARIABLE_ALIAS' && binding.id === sourceToken.id) {
              usages.push({ nodeId: node.id, name: node.name || 'Unnamed', type: node.type, path: path, property: 'bound:' + prop, tokenType: 'variable' });
            }
          }
        }
      }
    } catch (e) {
      console.warn('Skipping node in usage scan:', e.message);
    }
  }

  function traverse(nodes) {
    const queue = [...nodes];
    while (queue.length > 0 && processedNodes < maxNodes) {
      const node = queue.shift();
      checkNode(node);
      if ('children' in node && Array.isArray(node.children)) {
        queue.push(...node.children);
      }
    }
  }

  traverse(scope.nodes);
  return { usages, limited: processedNodes >= maxNodes, processedNodes };
}

// ============================================================
// NEW: Get used token IDs in scope (for scope-filtered source list)
// ============================================================

function getUsedTokenIdsInScope(nodes) {
  const usedIds = new Set();
  const maxNodes = 20000;
  let processed = 0;

  function scanNode(node) {
    if (node.type === 'DOCUMENT' || node.type === 'PAGE') return;
    if (!node || node.removed === true) return;
    processed++;

    // Paint style IDs from fillStyleId / strokeStyleId
    if ('fillStyleId' in node && node.fillStyleId !== figma.mixed && node.fillStyleId) {
      usedIds.add(node.fillStyleId);
    }
    if ('strokeStyleId' in node && node.strokeStyleId !== figma.mixed && node.strokeStyleId) {
      usedIds.add(node.strokeStyleId);
    }

    // Individual paint styleIds
    if ('fills' in node && node.fills !== figma.mixed && Array.isArray(node.fills)) {
      for (const fill of node.fills) {
        if (fill.styleId) usedIds.add(fill.styleId);
        if (fill.boundVariables) {
          if (fill.boundVariables.color && fill.boundVariables.color.id) usedIds.add(fill.boundVariables.color.id);
          if (fill.boundVariables.opacity && fill.boundVariables.opacity.id) usedIds.add(fill.boundVariables.opacity.id);
        }
      }
    }
    if ('strokes' in node && Array.isArray(node.strokes)) {
      for (const stroke of node.strokes) {
        if (stroke.styleId) usedIds.add(stroke.styleId);
        if (stroke.boundVariables) {
          if (stroke.boundVariables.color && stroke.boundVariables.color.id) usedIds.add(stroke.boundVariables.color.id);
          if (stroke.boundVariables.opacity && stroke.boundVariables.opacity.id) usedIds.add(stroke.boundVariables.opacity.id);
        }
      }
    }

    // Text style ID
    if ('textStyleId' in node && node.textStyleId) {
      usedIds.add(node.textStyleId);
    }

    // Effect style ID
    if ('effectStyleId' in node && node.effectStyleId) {
      usedIds.add(node.effectStyleId);
    }

    // Bound variables on node properties (float/string/bool)
    if (node.boundVariables) {
      for (const [prop, binding] of Object.entries(node.boundVariables)) {
        if (binding && binding.type === 'VARIABLE_ALIAS' && binding.id) {
          usedIds.add(binding.id);
        }
      }
    }
  }

  function traverse(list) {
    const queue = list.slice();
    while (queue.length > 0 && processed < maxNodes) {
      const node = queue.shift();
      scanNode(node);
      if ('children' in node && Array.isArray(node.children)) {
        queue.push.apply(queue, node.children);
      }
    }
  }

  traverse(nodes);
  return usedIds;
}

// ============================================================
// NEW: Write Operations
// ============================================================

async function applyTokenToNode(nodeId, tokenId, tokenType, property, index, variableSubProperty) {
  const node = await figma.getNodeByIdAsync(nodeId);
  if (!node) throw new Error('Node not found');

  if (tokenType === 'paint-style') {
    if (property === 'fill' && 'fills' in node) {
      if (index !== undefined && index >= 0) {
        try { await node.setFillStyleIdAsync(tokenId, index); } catch (e) {
          const fills = node.fills.slice();
          fills[index] = Object.assign({}, fills[index], { fillStyleId: tokenId });
          await node.setFillsAsync(fills);
        }
      } else {
        const fills = node.fills.slice();
        for (let i = 0; i < fills.length; i++) {
          if (fills[i].type === 'SOLID') {
            try { await node.setFillStyleIdAsync(tokenId, i); } catch (e2) {
              fills[i] = Object.assign({}, fills[i], { fillStyleId: tokenId });
            }
          }
        }
        await node.setFillsAsync(fills);
      }
    } else if (property === 'stroke' && 'strokes' in node) {
      if (index !== undefined && index >= 0) {
        try { await node.setStrokeStyleIdAsync(tokenId, index); } catch (e) {
          const strokes = node.strokes.slice();
          strokes[index] = Object.assign({}, strokes[index], { strokeStyleId: tokenId });
          await node.setStrokesAsync(strokes);
        }
      } else {
        const strokes = node.strokes.slice();
        for (let i = 0; i < strokes.length; i++) {
          if (strokes[i].type === 'SOLID') {
            try { await node.setStrokeStyleIdAsync(tokenId, i); } catch (e2) {
              strokes[i] = Object.assign({}, strokes[i], { strokeStyleId: tokenId });
            }
          }
        }
        await node.setStrokesAsync(strokes);
      }
    }
    return true;
  }

  if (tokenType === 'text-style') {
    if (node.type === 'TEXT') {
      await node.setTextStyleIdAsync(tokenId);
      return true;
    }
    return false;
  }

  if (tokenType === 'effect-style') {
    await node.setEffectStyleIdAsync(tokenId);
    return true;
  }

  if (tokenType === 'variable') {
    if (property === 'fill' || property === 'stroke') {
      const paints = (property === 'fill' ? node.fills : node.strokes).slice();
      if (index !== undefined && index >= 0 && index < paints.length) {
        var existingBV = paints[index].boundVariables || {};
        var boundProp = variableSubProperty || 'color';
        paints[index] = Object.assign({}, paints[index], {
          boundVariables: Object.assign({}, existingBV, { [boundProp]: { type: 'VARIABLE_ALIAS', id: tokenId } })
        });
        if (property === 'fill') await node.setFillsAsync(paints);
        else await node.setStrokesAsync(paints);
      }
    } else if (property && property.startsWith('bound:')) {
      var propName = property.replace('bound:', '');
      var targetVar = await figma.variables.getVariableByIdAsync(tokenId);
      if (targetVar) {
        var modeIds = Object.keys(targetVar.valuesByMode);
        if (modeIds.length > 0) {
          var targetValue = targetVar.valuesByMode[modeIds[0]];
          if (typeof targetValue === 'number') {
            node[propName] = targetValue;
          }
        }
        node.setBoundVariable(propName, targetVar);
      } else {
        node.setBoundVariable(propName, tokenId);
      }
    }
    return true;
  }

  return false;
}

// ============================================================
// Figure Scope (shared between Audit and Swap)
// ============================================================

figma.on('selectionchange', () => {
  const scope = getSearchScope();
  figma.ui.postMessage({ type: 'scope-updated', scope: scope });
});

figma.on('currentpagechange', () => {
  const scope = getSearchScope();
  figma.ui.postMessage({ type: 'scope-updated', scope: scope });
});

// ============================================================
// Message Handler
// ============================================================

figma.ui.onmessage = async (msg) => {
  // --- Existing: get-initial-data ---
  if (msg.type === 'get-initial-data') {
    const scope = getSearchScope();
    figma.ui.postMessage({ type: 'initial-data', scope: scope });
  }

  // --- Existing: scan-tokens ---
  if (msg.type === 'scan-tokens') {
    setTimeout(() => {
      try {
        const scope = getSearchScope();
        const scanResult = findElementsWithoutTokens(scope, msg.mode, msg.includeHidden);
        figma.ui.postMessage({
          type: 'scan-results',
          results: scanResult.results || [],
          mode: msg.mode,
          processedNodes: scanResult.processedNodes,
          skippedHiddenNodes: scanResult.skippedHiddenNodes,
          searchScope: scanResult.searchScope || scope,
          error: scanResult.error,
          limited: scanResult.limited,
          includeHidden: scanResult.includeHidden
        });
      } catch (error) {
        figma.ui.postMessage({ type: 'error', message: 'Scan failed: ' + error.message });
      }
    }, 100);
  }

  // --- Existing: navigate-to-node ---
  if (msg.type === 'navigate-to-node') {
    try {
      let node = await figma.getNodeByIdAsync(msg.nodeId);
      if (!node) throw new Error('Element not found');
      if (msg.resultData) {
        const isStillBroken = await checkIfIssuePersists(node, msg.resultData);
        if (!isStillBroken) {
          figma.ui.postMessage({
            type: 'issue-fixed',
            nodeName: node.name || 'Unnamed',
            resultData: msg.resultData
          });
          return;
        }
      }
      let targetPage = node;
      while (targetPage && targetPage.type !== 'PAGE') targetPage = targetPage.parent;
      if (!targetPage) throw new Error('Page not found for element');
      if (targetPage.id !== figma.currentPage.id) {
        figma.currentPage = targetPage;
        node = await figma.getNodeByIdAsync(msg.nodeId);
      }
      figma.currentPage.selection = [node];
      figma.viewport.scrollAndZoomIntoView([node]);
      figma.ui.postMessage({ type: 'navigation-success', nodeName: node.name || 'Unnamed', pageName: targetPage.name });
    } catch (err) {
      figma.ui.postMessage({ type: 'error', message: err.message });
    }
  }

  // --- Existing: close-plugin ---
  if (msg.type === 'close-plugin') {
    figma.closePlugin();
  }

  // --- NEW: get-tokens (styles then variables) ---
  if (msg.type === 'get-tokens') {
    try {
      const styleTokens = await getStyleTokens();
      figma.ui.postMessage({ type: 'tokens-list', tokens: styleTokens });
      getVariableTokens().then(varTokens => {
        if (varTokens.length > 0) {
          figma.ui.postMessage({ type: 'variables-list', tokens: varTokens });
        }
      }).catch(e => {
        console.log('Async variable loading failed:', e.message);
      });
    } catch (e) {
      figma.ui.postMessage({ type: 'error', message: 'Failed to load tokens: ' + e.message });
    }
  }

  // --- Separate request for variables only ---
  if (msg.type === 'get-variables') {
    try {
      const varTokens = await getVariableTokens();
      figma.ui.postMessage({ type: 'variables-list', tokens: varTokens });
    } catch (e) {
      console.log('Variable loading failed:', e.message);
    }
  }

  // --- NEW: get-scope-tokens (only tokens used in current scope) ---
  if (msg.type === 'get-scope-tokens') {
    setTimeout(() => {
      try {
        const scope = getSearchScope();
        const usedIds = getUsedTokenIdsInScope(scope.nodes);
        figma.ui.postMessage({
          type: 'scope-tokens-list',
          usedTokenIds: Array.from(usedIds),
          scope: scope
        });
      } catch (e) {
        figma.ui.postMessage({ type: 'error', message: 'Scope token scan failed: ' + e.message });
      }
    }, 100);
  }

  // --- NEW: find-token-usage ---
  if (msg.type === 'find-token-usage') {
    setTimeout(() => {
      try {
        const scope = getSearchScope();
        const result = findTokenUsage(null, msg.token, scope);
        figma.ui.postMessage({
          type: 'token-usage-results',
          usages: result.usages,
          limited: result.limited,
          processedNodes: result.processedNodes,
          scope: scope
        });
      } catch (e) {
        figma.ui.postMessage({ type: 'error', message: 'Usage scan failed: ' + e.message });
      }
    }, 100);
  }

  // --- NEW: fix-hardcoded ---
  if (msg.type === 'fix-hardcoded') {
    try {
      await applyTokenToNode(msg.nodeId, msg.tokenId, msg.tokenType, msg.property, msg.index);
      figma.ui.postMessage({
        type: 'fix-complete',
        nodeName: msg.nodeName || 'Element',
        tokenName: msg.tokenName || ''
      });
    } catch (e) {
      figma.ui.postMessage({ type: 'error', message: 'Fix failed: ' + e.message });
    }
  }

  // --- NEW: replace-token ---
  if (msg.type === 'replace-token') {
    try {
      const usageList = msg.usages;
      const targetToken = msg.targetToken;
      let successCount = 0;
      let failCount = 0;

      for (const usage of usageList) {
        try {
          const applied = await applyTokenToNode(
            usage.nodeId,
            targetToken.id,
            targetToken.tokenType,
            usage.property,
            usage.fillIndex !== undefined ? usage.fillIndex : usage.strokeIndex,
            usage.variableSubProperty
          );
          if (applied) successCount++;
          else failCount++;
        } catch (e) {
          failCount++;
        }
      }

      figma.ui.postMessage({
        type: 'replace-complete',
        successCount: successCount,
        failCount: failCount,
        sourceName: msg.sourceName || '',
        targetName: targetToken.name || ''
      });
    } catch (e) {
      figma.ui.postMessage({ type: 'error', message: 'Replace failed: ' + e.message });
    }
  }
};
