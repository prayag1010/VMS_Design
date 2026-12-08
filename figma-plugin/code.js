(async function main() {
  // 1. Load all required Inter font weights before creating any text nodes
  await Promise.all([
    figma.loadFontAsync({ family: 'Inter', style: 'Regular' }),
    figma.loadFontAsync({ family: 'Inter', style: 'Medium' }),
    figma.loadFontAsync({ family: 'Inter', style: 'Semi Bold' }),
    figma.loadFontAsync({ family: 'Inter', style: 'Bold' }),
  ]);

  // 2. AMC Infra v4 Design System Colour Tokens
  const COLORS = {
    midnightNavy: '#172532', // Midnight (Headings / High Contrast)
    electricIndigo: '#C65A32', // Burnt Orange (Primary Brand / CTA / Active)
    brandHover: '#AF4D29',
    brandActive: '#8E3719',
    brandTint: '#FAEDE8',
    auroraTeal: '#536B7A', // Slate Blue (Secondary Accent / Muted Labels)
    auroraTealDark: '#172532',
    auroraTealTint: '#EDF2F5', // Slate Tint
    softViolet: '#C8952E', // Ochre (Warm Gold Accent / Status Tag)
    softVioletTint: '#FAF4E8', // Ochre Tint
    softVioletDark: '#C8952E',
    skyBlue: '#536B7A',
    skyBlueDark: '#172532',
    skyBlueTint: '#EDF2F5',
    indigoTint: '#FAEDE8',
    indigoDark: '#C65A32',
    rose: '#C65A32',
    amber: '#C8952E',
    amberDark: '#C8952E',
    amberTint: '#FAF4E8',
    coralRed: '#8E3719',
    redDark: '#8E3719',
    redTint: '#FAEDE8',
    bg: '#F3F0E8', // Warm Chalk (Page Background)
    white: '#FFFFFF', // Clean White (Card / Sidebar / Topbar)
    surfaceSubtle: '#EBE7DC', // Subtle Card / Section Surface
    muted: '#536B7A', // Slate Blue
    textLight: '#888A85', // Light Text
    doveGrey: '#B8B8B2',
    tableSubtext: '#888A85',
    tableText: '#172532',
    tableBorder: '#E7E7E0',
    border: '#D6D6CE', // Card & Input Borders
  };

  function hexToRgb(hex) {
    const clean = hex.replace('#', '');
    const num = parseInt(clean, 16);
    return {
      r: ((num >> 16) & 255) / 255,
      g: ((num >> 8) & 255) / 255,
      b: (num & 255) / 255,
    };
  }

  function solid(hex, opacity) {
    const fill = { type: 'SOLID', color: hexToRgb(hex) };
    if (typeof opacity === 'number') fill.opacity = opacity;
    return [fill];
  }

  function gradientFill(hex1, hex2) {
    return [
      {
        type: 'GRADIENT_LINEAR',
        gradientTransform: [
          [0.7, 0.7, 0],
          [-0.7, 0.7, 0.5],
        ],
        gradientStops: [
          { position: 0, color: Object.assign({}, hexToRgb(hex1), { a: 1 }) },
          { position: 1, color: Object.assign({}, hexToRgb(hex2), { a: 1 }) },
        ],
      },
    ];
  }

  function createFrame(opts) {
    const f = figma.createFrame();
    if (opts.name) f.name = opts.name;
    f.fills = opts.fills !== undefined ? opts.fills : [];
    if (opts.layoutMode) {
      f.layoutMode = opts.layoutMode;
      f.primaryAxisSizingMode = opts.primaryAxisSizingMode || 'AUTO';
      f.counterAxisSizingMode = opts.counterAxisSizingMode || 'AUTO';
      if (opts.primaryAxisAlignItems) f.primaryAxisAlignItems = opts.primaryAxisAlignItems;
      if (opts.counterAxisAlignItems) f.counterAxisAlignItems = opts.counterAxisAlignItems;
      if (typeof opts.itemSpacing === 'number') f.itemSpacing = opts.itemSpacing;
    }
    if (typeof opts.paddingTop === 'number') f.paddingTop = opts.paddingTop;
    if (typeof opts.paddingBottom === 'number') f.paddingBottom = opts.paddingBottom;
    if (typeof opts.paddingLeft === 'number') f.paddingLeft = opts.paddingLeft;
    if (typeof opts.paddingRight === 'number') f.paddingRight = opts.paddingRight;
    if (typeof opts.padding === 'number') {
      f.paddingTop = opts.padding;
      f.paddingBottom = opts.padding;
      f.paddingLeft = opts.padding;
      f.paddingRight = opts.padding;
    }
    if (typeof opts.cornerRadius === 'number') f.cornerRadius = opts.cornerRadius;
    if (opts.stroke) {
      f.strokes = solid(opts.stroke, opts.strokeOpacity);
      f.strokeWeight = opts.strokeWeight || 1;
    }
    if (opts.effects) f.effects = opts.effects;
    if (typeof opts.width === 'number' && typeof opts.height === 'number') {
      f.resize(opts.width, opts.height);
    } else if (typeof opts.width === 'number') {
      f.resize(opts.width, f.height);
    } else if (typeof opts.height === 'number') {
      f.resize(f.width, opts.height);
    }
    if (typeof opts.clipsContent === 'boolean') f.clipsContent = opts.clipsContent;
    return f;
  }

  function appendWithSizing(parent, child, hSizing, vSizing) {
    parent.appendChild(child);
    if (hSizing) child.layoutSizingHorizontal = hSizing;
    if (vSizing) child.layoutSizingVertical = vSizing;
    return child;
  }

  function createText(content, opts) {
    const t = figma.createText();
    t.fontName = { family: 'Inter', style: (opts && opts.style) || 'Regular' };
    t.characters = String(content);
    t.fontSize = (opts && opts.size) || 12;
    t.fills = solid((opts && opts.color) || COLORS.midnightNavy, opts && opts.opacity);
    if (opts && opts.align) t.textAlignHorizontal = opts.align;
    if (opts && opts.letterSpacing) {
      t.letterSpacing = { value: opts.letterSpacing, unit: 'PIXELS' };
    }
    if (opts && opts.name) t.name = opts.name;
    return t;
  }

  function createRect(opts) {
    const r = figma.createRectangle();
    if (opts.name) r.name = opts.name;
    r.resize(opts.width || 10, opts.height || 10);
    r.fills = opts.fills !== undefined ? opts.fills : solid(COLORS.electricIndigo);
    if (typeof opts.cornerRadius === 'number') r.cornerRadius = opts.cornerRadius;
    if (opts.stroke) {
      r.strokes = solid(opts.stroke, opts.strokeOpacity);
      r.strokeWeight = opts.strokeWeight || 1;
    }
    return r;
  }

  function createAvatar(initials, size) {
    const palette = [
      COLORS.midnightNavy,
      COLORS.electricIndigo,
      COLORS.auroraTeal,
      COLORS.softViolet,
      COLORS.skyBlue,
    ];
    const idx = (initials.charCodeAt(0) + (initials.charCodeAt(1) || 0)) % palette.length;
    const frame = createFrame({
      name: 'Avatar ' + initials,
      layoutMode: 'HORIZONTAL',
      primaryAxisSizingMode: 'FIXED',
      counterAxisSizingMode: 'FIXED',
      primaryAxisAlignItems: 'CENTER',
      counterAxisAlignItems: 'CENTER',
      width: size,
      height: size,
      cornerRadius: size / 2,
      fills: solid(palette[idx]),
    });
    frame.appendChild(
      createText(initials, {
        style: 'Bold',
        size: Math.round(size * 0.36),
        color: COLORS.white,
      })
    );
    return frame;
  }

  function createCard(name, opts) {
    return createFrame(
      Object.assign(
        {
          name: name || 'Card',
          layoutMode: 'VERTICAL',
          primaryAxisSizingMode: 'AUTO',
          counterAxisSizingMode: 'FIXED',
          padding: 20,
          itemSpacing: 12,
          cornerRadius: 12,
          fills: solid(COLORS.white),
          stroke: COLORS.border,
          strokeWeight: 1,
          effects: [
            {
              type: 'DROP_SHADOW',
              color: { r: 23 / 255, g: 37 / 255, b: 50 / 255, a: 0.05 },
              offset: { x: 0, y: 2 },
              radius: 8,
              spread: 0,
              visible: true,
              blendMode: 'NORMAL',
            },
          ],
        },
        opts || {}
      )
    );
  }

  // ─── Interaction & Prototype Helpers ────────────────────────────────────────
  const pendingLinks = [];
  const MODULE_TARGET = {
    'Dashboard': 'Dashboard',
    'Volunteer Management': 'Volunteers - All Volunteers',
    'Event Management': 'Events - Event List',
    'Requirement Planning': 'Requirements - Requirement Plans',
    'Assignment Management': 'Assignments - Dashboard',
    'Shift Roster': 'Roster - All Events Roster',
    'Attendance': 'Attendance - Attendance Flow',
    'Payment & Rewards': 'Payments - Stipend Rules',
    'Communications': 'Communications - Send Messages',
    'Reports & Analytics': 'Reports - Event-wise Vol. Attendance',
    'Administration': 'Admin - Users',
    'Help & Support': 'Help - Help Centre',
  };

  function addLink(node, targetName, opts) {
    if (node && targetName) {
      pendingLinks.push({ node: node, targetName: targetName, opts: opts || {} });
    }
    return node;
  }

  function getTopLevelFrame(node) {
    let cur = node;
    while (cur && cur.parent && cur.parent.type !== 'PAGE') {
      cur = cur.parent;
    }
    return cur;
  }

  async function applyAllLinks(frameByName) {
    for (let i = 0; i < pendingLinks.length; i++) {
      const item = pendingLinks[i];
      const target = frameByName[item.targetName];
      if (!target || item.node === target) continue;
      const sourceTopFrame = getTopLevelFrame(item.node);
      if (!sourceTopFrame || sourceTopFrame.id === target.id) continue;
      const reaction = {
        trigger: { type: 'ON_CLICK' },
        actions: [
          {
            type: 'NODE',
            destinationId: target.id,
            navigation: item.opts.overlay ? 'OVERLAY' : 'NAVIGATE',
            transition: item.opts.overlay
              ? { type: 'DISSOLVE', easing: { type: 'EASE_OUT' }, duration: 0.2 }
              : { type: 'SMART_ANIMATE', easing: { type: 'EASE_IN_AND_OUT' }, duration: 0.22 },
            preserveScrollPosition: true,
          },
        ],
      };
      try {
        if (typeof item.node.setReactionsAsync === 'function') {
          await item.node.setReactionsAsync([reaction]);
        } else {
          item.node.reactions = [reaction];
        }
      } catch (e) {
        // Skip nodes that cannot host prototype reactions
      }
    }
  }

  function createButton(label, variant, targetName) {
    const isPrimary = variant === 'primary';
    const isAccent = variant === 'accent';
    const isNavy = variant === 'navy';
    const btn = createFrame({
      name: 'Btn - ' + label,
      layoutMode: 'HORIZONTAL',
      primaryAxisSizingMode: 'AUTO',
      counterAxisSizingMode: 'AUTO',
      primaryAxisAlignItems: 'CENTER',
      counterAxisAlignItems: 'CENTER',
      paddingTop: 7,
      paddingBottom: 7,
      paddingLeft: 14,
      paddingRight: 14,
      cornerRadius: 8,
      fills: isPrimary
        ? solid(COLORS.electricIndigo)
        : isAccent
          ? solid(COLORS.auroraTeal)
          : isNavy
            ? solid(COLORS.midnightNavy)
            : solid(COLORS.white),
      stroke: isPrimary || isAccent || isNavy ? undefined : COLORS.border,
    });
    btn.appendChild(
      createText(label, {
        style: 'Semi Bold',
        size: 12,
        color: isPrimary || isAccent || isNavy ? COLORS.white : COLORS.midnightNavy,
      })
    );
    if (targetName) addLink(btn, targetName);
    return btn;
  }

  function createStatusBadge(status) {
    const map = {
      Active: { bg: COLORS.auroraTealTint, text: COLORS.auroraTealDark },
      Approved: { bg: COLORS.auroraTealTint, text: COLORS.auroraTealDark },
      Completed: { bg: COLORS.auroraTealTint, text: COLORS.auroraTealDark },
      Present: { bg: COLORS.auroraTealTint, text: COLORS.auroraTealDark },
      Live: { bg: COLORS.auroraTealTint, text: COLORS.auroraTealDark },
      Paid: { bg: COLORS.auroraTealTint, text: COLORS.auroraTealDark },
      Open: { bg: COLORS.auroraTealTint, text: COLORS.auroraTealDark },
      Filled: { bg: COLORS.auroraTealTint, text: COLORS.auroraTealDark },
      Verified: { bg: COLORS.indigoTint, text: COLORS.indigoDark },
      Published: { bg: COLORS.indigoTint, text: COLORS.indigoDark },
      Sent: { bg: COLORS.indigoTint, text: COLORS.indigoDark },
      Processing: { bg: COLORS.indigoTint, text: COLORS.indigoDark },
      Upcoming: { bg: COLORS.skyBlueTint, text: COLORS.skyBlueDark },
      Registered: { bg: COLORS.skyBlueTint, text: COLORS.skyBlueDark },
      Scheduled: { bg: COLORS.skyBlueTint, text: COLORS.skyBlueDark },
      'Under Review': { bg: COLORS.softVioletTint, text: COLORS.softVioletDark },
      Assigned: { bg: COLORS.softVioletTint, text: COLORS.softVioletDark },
      Generated: { bg: COLORS.softVioletTint, text: COLORS.softVioletDark },
      Pending: { bg: COLORS.amberTint, text: COLORS.amberDark },
      Partial: { bg: COLORS.amberTint, text: COLORS.amberDark },
      Late: { bg: COLORS.amberTint, text: COLORS.amberDark },
      Rejected: { bg: COLORS.redTint, text: COLORS.redDark },
      Absent: { bg: COLORS.redTint, text: COLORS.redDark },
      Failed: { bg: COLORS.redTint, text: COLORS.redDark },
      Draft: { bg: COLORS.bg, text: COLORS.muted },
      Closed: { bg: COLORS.bg, text: COLORS.muted },
    };
    const style = map[status] || { bg: COLORS.bg, text: COLORS.muted };
    const badge = createFrame({
      name: 'Badge - ' + status,
      layoutMode: 'HORIZONTAL',
      primaryAxisSizingMode: 'AUTO',
      counterAxisSizingMode: 'AUTO',
      primaryAxisAlignItems: 'CENTER',
      counterAxisAlignItems: 'CENTER',
      paddingTop: 3,
      paddingBottom: 3,
      paddingLeft: 10,
      paddingRight: 10,
      cornerRadius: 999,
      fills: solid(style.bg),
      stroke: '#000000',
      strokeOpacity: 0.05,
    });
    badge.appendChild(createText(status, { style: 'Bold', size: 11, color: style.text }));
    return badge;
  }

  // ─── Reusable Page Building Blocks ──────────────────────────────────────────
  function addPageHeader(content, title, subtitle, actions) {
    const row = createFrame({
      name: 'Page Header',
      layoutMode: 'HORIZONTAL',
      primaryAxisSizingMode: 'FIXED',
      counterAxisSizingMode: 'AUTO',
      primaryAxisAlignItems: 'SPACE_BETWEEN',
      counterAxisAlignItems: 'CENTER',
    });
    appendWithSizing(content, row, 'FILL', 'HUG');

    const left = createFrame({ name: 'Title Group', layoutMode: 'VERTICAL', itemSpacing: 2 });
    left.appendChild(createText(title, { style: 'Bold', size: 18, color: COLORS.midnightNavy }));
    if (subtitle) {
      left.appendChild(createText(subtitle, { style: 'Regular', size: 12, color: COLORS.muted }));
    }
    row.appendChild(left);

    if (actions && actions.length) {
      const right = createFrame({ name: 'Actions', layoutMode: 'HORIZONTAL', itemSpacing: 8 });
      actions.forEach(function (a) {
        right.appendChild(createButton(a.label, a.variant || 'primary', a.target));
      });
      row.appendChild(right);
    }
  }

  function addKpiRow(content, items) {
    const row = createFrame({
      name: 'KPI Row',
      layoutMode: 'HORIZONTAL',
      primaryAxisSizingMode: 'FIXED',
      counterAxisSizingMode: 'AUTO',
      itemSpacing: 16,
    });
    appendWithSizing(content, row, 'FILL', 'HUG');

    items.forEach(function (item) {
      const card = createCard('KPI - ' + item.label, { itemSpacing: 6 });
      appendWithSizing(row, card, 'FILL', 'HUG');
      card.appendChild(
        createText(item.label.toUpperCase(), {
          style: 'Semi Bold',
          size: 11,
          color: COLORS.muted,
          letterSpacing: 0.5,
        })
      );
      card.appendChild(
        createText(item.value, {
          style: 'Bold',
          size: 28,
          color: item.color || COLORS.midnightNavy,
        })
      );
      if (item.sub) {
        card.appendChild(createText(item.sub, { style: 'Regular', size: 11, color: COLORS.muted }));
      }
    });
  }

  function addFilterBar(content, filters, hasExport) {
    const bar = createFrame({
      name: 'Filter Bar',
      layoutMode: 'HORIZONTAL',
      primaryAxisSizingMode: 'FIXED',
      counterAxisSizingMode: 'AUTO',
      counterAxisAlignItems: 'CENTER',
      itemSpacing: 10,
    });
    appendWithSizing(content, bar, 'FILL', 'HUG');

    (filters || []).forEach(function (f) {
      const sel = createFrame({
        name: 'Select - ' + f,
        layoutMode: 'HORIZONTAL',
        primaryAxisSizingMode: 'AUTO',
        counterAxisSizingMode: 'FIXED',
        primaryAxisAlignItems: 'SPACE_BETWEEN',
        counterAxisAlignItems: 'CENTER',
        paddingLeft: 12,
        paddingRight: 10,
        height: 34,
        itemSpacing: 16,
        cornerRadius: 6,
        fills: solid(COLORS.white),
        stroke: COLORS.border,
      });
      sel.appendChild(createText(f, { style: 'Regular', size: 12, color: COLORS.midnightNavy }));
      sel.appendChild(createText('▾', { style: 'Regular', size: 11, color: COLORS.muted }));
      bar.appendChild(sel);
    });

    const search = createFrame({
      name: 'Search Input',
      layoutMode: 'HORIZONTAL',
      primaryAxisSizingMode: 'FIXED',
      counterAxisSizingMode: 'FIXED',
      counterAxisAlignItems: 'CENTER',
      paddingLeft: 12,
      paddingRight: 12,
      height: 34,
      itemSpacing: 8,
      cornerRadius: 6,
      fills: solid(COLORS.white),
      stroke: COLORS.border,
    });
    appendWithSizing(bar, search, 'FILL', 'FIXED');
    search.appendChild(createRect({ width: 12, height: 12, cornerRadius: 6, fills: solid(COLORS.muted, 0.4) }));
    search.appendChild(createText('Search...', { style: 'Regular', size: 12, color: COLORS.muted }));

    bar.appendChild(createButton('Apply', 'primary'));
    bar.appendChild(createButton('Reset', 'ghost'));
    if (hasExport) bar.appendChild(createButton('↓ Export', 'ghost'));
  }

  function addDataTableCard(content, title, cols, rows, opts) {
    const card = createCard(title || 'Data Table Card', { itemSpacing: 14 });
    appendWithSizing(content, card, 'FILL', 'HUG');

    if (title) {
      const head = createFrame({
        name: 'Table Header',
        layoutMode: 'HORIZONTAL',
        primaryAxisSizingMode: 'FIXED',
        counterAxisSizingMode: 'AUTO',
        primaryAxisAlignItems: 'SPACE_BETWEEN',
        counterAxisAlignItems: 'CENTER',
      });
      appendWithSizing(card, head, 'FILL', 'HUG');
      head.appendChild(createText(title, { style: 'Bold', size: 14, color: COLORS.midnightNavy }));
      if (opts && opts.rightAction) {
        const ra = createText(opts.rightAction, { style: 'Semi Bold', size: 12, color: COLORS.electricIndigo });
        head.appendChild(ra);
        if (opts.rightTarget) addLink(ra, opts.rightTarget);
      }
    }

    const table = createFrame({
      name: 'Table',
      layoutMode: 'VERTICAL',
      primaryAxisSizingMode: 'AUTO',
      counterAxisSizingMode: 'FIXED',
      itemSpacing: 0,
    });
    appendWithSizing(card, table, 'FILL', 'HUG');

    const thead = createFrame({
      name: 'Table Head',
      layoutMode: 'HORIZONTAL',
      primaryAxisSizingMode: 'FIXED',
      counterAxisSizingMode: 'AUTO',
      primaryAxisAlignItems: 'SPACE_BETWEEN',
      counterAxisAlignItems: 'CENTER',
      paddingTop: 8,
      paddingBottom: 10,
      paddingLeft: 8,
      paddingRight: 8,
      stroke: COLORS.border,
      strokeWeight: 1,
    });
    appendWithSizing(table, thead, 'FILL', 'HUG');

    cols.forEach(function (c) {
      const th = createFrame({
        name: 'TH - ' + c,
        layoutMode: 'HORIZONTAL',
        primaryAxisSizingMode: 'FIXED',
        counterAxisSizingMode: 'AUTO',
      });
      appendWithSizing(thead, th, 'FILL', 'HUG');
      th.appendChild(
        createText(c.toUpperCase(), {
          style: 'Bold',
          size: 11,
          color: COLORS.muted,
          letterSpacing: 0.4,
        })
      );
    });

    rows.forEach(function (r, rIdx) {
      const tr = createFrame({
        name: 'Row ' + (rIdx + 1),
        layoutMode: 'HORIZONTAL',
        primaryAxisSizingMode: 'FIXED',
        counterAxisSizingMode: 'AUTO',
        primaryAxisAlignItems: 'SPACE_BETWEEN',
        counterAxisAlignItems: 'CENTER',
        paddingTop: 10,
        paddingBottom: 10,
        paddingLeft: 8,
        paddingRight: 8,
        fills: rIdx % 2 === 1 ? solid(COLORS.bg) : [],
      });
      appendWithSizing(table, tr, 'FILL', 'HUG');

      r.forEach(function (cellVal, cIdx) {
        const td = createFrame({
          name: 'TD',
          layoutMode: 'HORIZONTAL',
          primaryAxisSizingMode: 'FIXED',
          counterAxisSizingMode: 'AUTO',
          counterAxisAlignItems: 'CENTER',
          itemSpacing: 8,
        });
        appendWithSizing(tr, td, 'FILL', 'HUG');

        if (cellVal && typeof cellVal === 'object' && cellVal.badge) {
          td.appendChild(createStatusBadge(cellVal.badge));
        } else if (cellVal && typeof cellVal === 'object' && cellVal.btn) {
          td.appendChild(createButton(cellVal.btn, cellVal.variant || 'ghost', cellVal.target));
        } else {
          td.appendChild(
            createText(String(cellVal), {
              style: cIdx === 0 ? 'Semi Bold' : 'Regular',
              size: 12,
              color: cIdx === 0 ? COLORS.midnightNavy : COLORS.tableText,
            })
          );
        }
      });
    });

    if (opts && opts.pagination) {
      const pag = createFrame({
        name: 'Pagination',
        layoutMode: 'HORIZONTAL',
        primaryAxisSizingMode: 'FIXED',
        counterAxisSizingMode: 'AUTO',
        primaryAxisAlignItems: 'SPACE_BETWEEN',
        counterAxisAlignItems: 'CENTER',
        paddingTop: 12,
        stroke: COLORS.border,
      });
      appendWithSizing(card, pag, 'FILL', 'HUG');
      pag.appendChild(createText('Showing 1–' + rows.length + ' of ' + opts.pagination, { style: 'Regular', size: 11, color: COLORS.muted }));
      const pages = createFrame({ name: 'Pages', layoutMode: 'HORIZONTAL', itemSpacing: 6 });
      ['‹', '1', '2', '3', '›'].forEach(function (p) {
        const active = p === '1';
        const pBtn = createFrame({
          name: 'Page ' + p,
          layoutMode: 'HORIZONTAL',
          primaryAxisSizingMode: 'FIXED',
          counterAxisSizingMode: 'FIXED',
          primaryAxisAlignItems: 'CENTER',
          counterAxisAlignItems: 'CENTER',
          width: 26,
          height: 26,
          cornerRadius: 4,
          fills: active ? solid(COLORS.midnightNavy) : solid(COLORS.white),
          stroke: active ? COLORS.midnightNavy : COLORS.border,
        });
        pBtn.appendChild(createText(p, { style: 'Semi Bold', size: 11, color: active ? COLORS.white : COLORS.midnightNavy }));
        pages.appendChild(pBtn);
      });
      pag.appendChild(pages);
    }
  }

  function addStepper(content, steps, currentIdx) {
    const wrap = createFrame({
      name: 'Stepper',
      layoutMode: 'HORIZONTAL',
      primaryAxisSizingMode: 'FIXED',
      counterAxisSizingMode: 'AUTO',
      counterAxisAlignItems: 'CENTER',
      itemSpacing: 12,
    });
    appendWithSizing(content, wrap, 'FILL', 'HUG');

    steps.forEach(function (label, i) {
      const done = i < currentIdx;
      const active = i === currentIdx;
      const stepItem = createFrame({
        name: 'Step - ' + label,
        layoutMode: 'HORIZONTAL',
        counterAxisAlignItems: 'CENTER',
        itemSpacing: 8,
      });
      const circle = createFrame({
        name: 'Circle',
        layoutMode: 'HORIZONTAL',
        primaryAxisSizingMode: 'FIXED',
        counterAxisSizingMode: 'FIXED',
        primaryAxisAlignItems: 'CENTER',
        counterAxisAlignItems: 'CENTER',
        width: 28,
        height: 28,
        cornerRadius: 14,
        fills: solid(done ? COLORS.auroraTeal : active ? COLORS.electricIndigo : COLORS.border),
      });
      circle.appendChild(
        createText(done ? '✓' : String(i + 1), {
          style: 'Bold',
          size: 12,
          color: done || active ? COLORS.white : COLORS.muted,
        })
      );
      stepItem.appendChild(circle);
      stepItem.appendChild(
        createText(label, {
          style: 'Semi Bold',
          size: 12,
          color: active ? COLORS.electricIndigo : COLORS.muted,
        })
      );
      wrap.appendChild(stepItem);

      if (i < steps.length - 1) {
        const line = createRect({
          name: 'Connector',
          width: 40,
          height: 2,
          fills: solid(done ? COLORS.auroraTeal : COLORS.border),
        });
        appendWithSizing(wrap, line, 'FILL', 'FIXED');
      }
    });
  }

  function addFormCard(content, sectionTitle, fields, footerButtons) {
    const card = createCard('Form - ' + sectionTitle, { itemSpacing: 16 });
    appendWithSizing(content, card, 'FILL', 'HUG');
    card.appendChild(createText(sectionTitle, { style: 'Bold', size: 14, color: COLORS.midnightNavy }));

    for (let i = 0; i < fields.length; i += 2) {
      const row = createFrame({
        name: 'Form Row',
        layoutMode: 'HORIZONTAL',
        primaryAxisSizingMode: 'FIXED',
        counterAxisSizingMode: 'AUTO',
        itemSpacing: 16,
      });
      appendWithSizing(card, row, 'FILL', 'HUG');

      [fields[i], fields[i + 1]].forEach(function (fld) {
        if (!fld) return;
        const fieldWrap = createFrame({ name: 'Field - ' + fld.label, layoutMode: 'VERTICAL', itemSpacing: 6 });
        appendWithSizing(row, fieldWrap, 'FILL', 'HUG');
        fieldWrap.appendChild(
          createText(fld.label + (fld.required ? ' *' : ''), {
            style: 'Semi Bold',
            size: 12,
            color: COLORS.midnightNavy,
          })
        );
        const input = createFrame({
          name: 'Input',
          layoutMode: 'HORIZONTAL',
          primaryAxisSizingMode: 'FIXED',
          counterAxisSizingMode: 'FIXED',
          counterAxisAlignItems: 'CENTER',
          paddingLeft: 12,
          paddingRight: 12,
          height: fld.multiline ? 68 : 36,
          cornerRadius: 6,
          fills: solid(COLORS.white),
          stroke: COLORS.border,
        });
        appendWithSizing(fieldWrap, input, 'FILL', 'FIXED');
        input.appendChild(
          createText(fld.placeholder || 'Enter ' + fld.label.toLowerCase(), {
            style: 'Regular',
            size: 12,
            color: COLORS.muted,
          })
        );
      });
    }

    if (footerButtons && footerButtons.length) {
      const footer = createFrame({
        name: 'Form Footer',
        layoutMode: 'HORIZONTAL',
        primaryAxisSizingMode: 'FIXED',
        counterAxisSizingMode: 'AUTO',
        primaryAxisAlignItems: 'MAX',
        itemSpacing: 10,
        paddingTop: 8,
      });
      appendWithSizing(card, footer, 'FILL', 'HUG');
      footerButtons.forEach(function (b) {
        footer.appendChild(createButton(b.label, b.variant, b.target));
      });
    }
  }

  function addUploadZoneCard(content, title, hint) {
    const card = createCard('Upload Zone', { itemSpacing: 14 });
    appendWithSizing(content, card, 'FILL', 'HUG');
    const zone = createFrame({
      name: 'Dropzone',
      layoutMode: 'VERTICAL',
      primaryAxisSizingMode: 'AUTO',
      counterAxisSizingMode: 'FIXED',
      primaryAxisAlignItems: 'CENTER',
      counterAxisAlignItems: 'CENTER',
      paddingTop: 42,
      paddingBottom: 42,
      paddingLeft: 24,
      paddingRight: 24,
      itemSpacing: 8,
      cornerRadius: 10,
      fills: solid(COLORS.bg),
      stroke: COLORS.border,
      strokeWeight: 2,
    });
    appendWithSizing(card, zone, 'FILL', 'HUG');
    zone.appendChild(createText(title, { style: 'Semi Bold', size: 14, color: COLORS.midnightNavy }));
    zone.appendChild(createText(hint, { style: 'Regular', size: 12, color: COLORS.muted }));
    zone.appendChild(createButton('Browse Files', 'navy'));
  }

  function addModalOverlay(rootFrame, modalTitle, fields, primaryLabel, returnTarget) {
    const overlay = createFrame({
      name: 'Modal Backdrop',
      layoutMode: 'HORIZONTAL',
      primaryAxisSizingMode: 'FIXED',
      counterAxisSizingMode: 'FIXED',
      primaryAxisAlignItems: 'CENTER',
      counterAxisAlignItems: 'CENTER',
      width: 1440,
      height: Math.max(900, rootFrame.height),
      fills: solid(COLORS.midnightNavy, 0.45),
    });
    rootFrame.layoutMode = 'NONE';
    overlay.x = 0;
    overlay.y = 0;
    rootFrame.appendChild(overlay);

    const dialog = createFrame({
      name: 'Modal - ' + modalTitle,
      layoutMode: 'VERTICAL',
      primaryAxisSizingMode: 'AUTO',
      counterAxisSizingMode: 'FIXED',
      width: 540,
      cornerRadius: 10,
      fills: solid(COLORS.white),
      stroke: COLORS.border,
      effects: [
        {
          type: 'DROP_SHADOW',
          color: { r: 18 / 255, g: 20 / 255, b: 34 / 255, a: 0.25 },
          offset: { x: 0, y: 16 },
          radius: 40,
          spread: 0,
          visible: true,
          blendMode: 'NORMAL',
        },
      ],
    });
    overlay.appendChild(dialog);

    const dHead = createFrame({
      name: 'Dialog Title',
      layoutMode: 'HORIZONTAL',
      primaryAxisSizingMode: 'FIXED',
      counterAxisSizingMode: 'AUTO',
      primaryAxisAlignItems: 'SPACE_BETWEEN',
      counterAxisAlignItems: 'CENTER',
      paddingTop: 16,
      paddingBottom: 16,
      paddingLeft: 20,
      paddingRight: 20,
      fills: solid(COLORS.midnightNavy),
    });
    appendWithSizing(dialog, dHead, 'FILL', 'HUG');
    dHead.appendChild(createText(modalTitle, { style: 'Bold', size: 15, color: COLORS.white }));
    const closeX = createText('✕', { style: 'Bold', size: 14, color: COLORS.white, opacity: 0.7 });
    dHead.appendChild(closeX);
    if (returnTarget) addLink(closeX, returnTarget);

    const dBody = createFrame({
      name: 'Dialog Content',
      layoutMode: 'VERTICAL',
      padding: 20,
      itemSpacing: 14,
    });
    appendWithSizing(dialog, dBody, 'FILL', 'HUG');

    fields.forEach(function (fld) {
      const fw = createFrame({ name: fld.label, layoutMode: 'VERTICAL', itemSpacing: 6 });
      appendWithSizing(dBody, fw, 'FILL', 'HUG');
      fw.appendChild(createText(fld.label, { style: 'Semi Bold', size: 12, color: COLORS.midnightNavy }));
      const inp = createFrame({
        name: 'Input',
        layoutMode: 'HORIZONTAL',
        primaryAxisSizingMode: 'FIXED',
        counterAxisSizingMode: 'FIXED',
        counterAxisAlignItems: 'CENTER',
        paddingLeft: 12,
        paddingRight: 12,
        height: 36,
        cornerRadius: 6,
        fills: solid(COLORS.white),
        stroke: COLORS.border,
      });
      appendWithSizing(fw, inp, 'FILL', 'FIXED');
      inp.appendChild(createText(fld.value, { style: 'Regular', size: 12, color: COLORS.tableText }));
    });

    const dActions = createFrame({
      name: 'Dialog Actions',
      layoutMode: 'HORIZONTAL',
      primaryAxisSizingMode: 'FIXED',
      counterAxisSizingMode: 'AUTO',
      primaryAxisAlignItems: 'MAX',
      paddingTop: 12,
      paddingBottom: 16,
      paddingLeft: 20,
      paddingRight: 20,
      itemSpacing: 10,
      stroke: COLORS.border,
    });
    appendWithSizing(dialog, dActions, 'FILL', 'HUG');
    dActions.appendChild(createButton('Cancel', 'ghost', returnTarget));
    dActions.appendChild(createButton(primaryLabel, 'primary', returnTarget));
  }

  // ─── App Shell Builder (1440px Frame with Sidebar + Header + Content) ──────
  const NAV_TREE = [
    { label: 'Dashboard', target: 'Dashboard' },
    {
      label: 'Volunteer Management',
      children: [
        { label: 'All Volunteers', target: 'Volunteers - All Volunteers' },
        { label: 'Add Volunteer', target: 'Volunteers - Add Volunteer' },
        { label: 'Bulk Import', target: 'Volunteers - Bulk Import' },
        { label: 'Bulk Import Documents', target: 'Volunteers - Bulk Import Documents' },
        { label: 'Advanced Search', target: 'Volunteers - Advanced Search' },
        { label: 'Verification Queue', target: 'Volunteers - Verification Queue' },
      ],
    },
    {
      label: 'Event Management',
      children: [
        { label: 'Event List', target: 'Events - Event List' },
        { label: 'Add Event', target: 'Events - Add Event' },
        { label: 'Event Calendar', target: 'Events - Event Calendar' },
        { label: 'Advanced Search', target: 'Events - Advanced Search' },
        { label: 'Reports', target: 'Events - Reports' },
      ],
    },
    {
      label: 'Requirement Planning',
      children: [{ label: 'Requirement Plans', target: 'Requirements - Requirement Plans' }],
    },
    {
      label: 'Assignment Management',
      children: [
        { label: 'Assignment Dashboard', target: 'Assignments - Dashboard' },
        { label: 'Assignments', target: 'Assignments - Assignments' },
        { label: 'Offer Tracking', target: 'Assignments - Offer Tracking' },
        { label: 'Reports', target: 'Assignments - Reports' },
      ],
    },
    {
      label: 'Shift Roster',
      children: [
        { label: 'All Events Roster', target: 'Roster - All Events Roster' },
        { label: 'Roster Dashboard', target: 'Roster - Roster Dashboard' },
        { label: 'Roster Batches', target: 'Roster - Roster Batches' },
        { label: 'Roster Grid', target: 'Roster - Roster Grid' },
        { label: 'Reports', target: 'Roster - Reports' },
      ],
    },
    {
      label: 'Attendance',
      children: [
        { label: 'Attendance Flow', target: 'Attendance - Attendance Flow' },
        { label: 'Dashboard', target: 'Attendance - Dashboard' },
        { label: 'Sessions', target: 'Attendance - Sessions' },
        { label: 'Self Check-in', target: 'Attendance - Self Check-in' },
        { label: 'Live Check-in', target: 'Attendance - Live Check-in' },
        { label: 'Live Check-out', target: 'Attendance - Live Check-out' },
        { label: 'Supervisor Marking', target: 'Attendance - Supervisor Marking' },
        { label: 'Attendance List', target: 'Attendance - Attendance List' },
        { label: 'Reports', target: 'Attendance - Reports' },
      ],
    },
    {
      label: 'Payment & Rewards',
      children: [
        { label: 'Stipend Rules', target: 'Payments - Stipend Rules' },
        { label: 'Allowance Types', target: 'Payments - Allowance Types' },
        { label: 'Allowance Rules', target: 'Payments - Allowance Rules' },
        { label: 'Payout Batches', target: 'Payments - Payout Batches' },
        { label: 'Payment History', target: 'Payments - Payment History' },
        { label: 'TDS Certificates', target: 'Payments - TDS Certificates' },
        { label: 'Gateway Settings', target: 'Payments - Gateway Settings' },
      ],
    },
    {
      label: 'Communications',
      children: [
        { label: 'Send Messages', target: 'Communications - Send Messages' },
        { label: 'Sent Messages', target: 'Communications - Sent Messages' },
      ],
    },
    {
      label: 'Reports & Analytics',
      children: [{ label: 'Event-wise Vol. Attendance', target: 'Reports - Event-wise Vol. Attendance' }],
    },
    {
      label: 'Administration',
      children: [
        { label: 'Users', target: 'Admin - Users' },
        { label: 'Master Data', target: 'Admin - Master Data' },
        { label: 'Roles', target: 'Admin - Roles' },
        { label: 'Permissions', target: 'Admin - Permissions' },
        { label: 'Role Permissions', target: 'Admin - Role Permissions' },
      ],
    },
    {
      label: 'Help & Support',
      children: [
        { label: 'Help Centre', target: 'Help - Help Centre' },
        { label: 'User Flows', target: 'Help - User Flows' },
        { label: 'User Manual', target: 'Help - User Manual' },
      ],
    },
  ];

  function buildAppShell(frameName, activeModule, pageTitle, breadcrumb) {
    const root = createFrame({
      name: frameName,
      layoutMode: 'HORIZONTAL',
      primaryAxisSizingMode: 'FIXED',
      counterAxisSizingMode: 'AUTO',
      width: 1440,
      fills: solid(COLORS.bg),
      clipsContent: false,
    });

    // Sidebar (240px, Clean White #FFFFFF)
    const sidebar = createFrame({
      name: 'Sidebar',
      layoutMode: 'VERTICAL',
      primaryAxisSizingMode: 'AUTO',
      counterAxisSizingMode: 'FIXED',
      width: 240,
      fills: solid(COLORS.white),
      stroke: COLORS.tableBorder,
      strokeWeight: 1,
    });
    appendWithSizing(root, sidebar, 'FIXED', 'FILL');

    const brandHeader = createFrame({
      name: 'Sidebar Brand',
      layoutMode: 'HORIZONTAL',
      primaryAxisSizingMode: 'FIXED',
      counterAxisSizingMode: 'FIXED',
      counterAxisAlignItems: 'CENTER',
      paddingLeft: 20,
      paddingRight: 20,
      itemSpacing: 10,
      height: 64,
      stroke: COLORS.tableBorder,
    });
    appendWithSizing(sidebar, brandHeader, 'FILL', 'FIXED');

    const logoMark = createFrame({
      name: 'Logo Mark',
      layoutMode: 'HORIZONTAL',
      primaryAxisSizingMode: 'FIXED',
      counterAxisSizingMode: 'FIXED',
      primaryAxisAlignItems: 'CENTER',
      counterAxisAlignItems: 'CENTER',
      width: 28,
      height: 28,
      cornerRadius: 8,
      fills: solid(COLORS.electricIndigo),
    });
    logoMark.appendChild(createText('K', { style: 'Bold', size: 15, color: COLORS.white }));
    brandHeader.appendChild(logoMark);
    brandHeader.appendChild(createText('KRIDANEX', { style: 'Bold', size: 16, color: COLORS.midnightNavy, letterSpacing: 1.2 }));

    const navContainer = createFrame({
      name: 'Sidebar Nav',
      layoutMode: 'VERTICAL',
      primaryAxisSizingMode: 'AUTO',
      counterAxisSizingMode: 'FIXED',
      paddingTop: 8,
      paddingBottom: 8,
      itemSpacing: 2,
    });
    appendWithSizing(sidebar, navContainer, 'FILL', 'FILL');

    NAV_TREE.forEach(function (modItem) {
      const mod = modItem.label;
      const hasChildren = Boolean(modItem.children && modItem.children.length);
      const isActive = mod === activeModule;
      const row = createFrame({
        name: 'Nav - ' + mod,
        layoutMode: 'HORIZONTAL',
        primaryAxisSizingMode: 'FIXED',
        counterAxisSizingMode: 'AUTO',
        counterAxisAlignItems: 'CENTER',
        paddingTop: 10,
        paddingBottom: 10,
        paddingLeft: 0,
        paddingRight: 12,
        itemSpacing: 12,
        fills: isActive && !hasChildren ? solid(COLORS.brandTint) : [],
      });
      appendWithSizing(navContainer, row, 'FILL', 'HUG');
      addLink(row, MODULE_TARGET[mod]);
      row.appendChild(createRect({ width: 3, height: 18, fills: isActive && !hasChildren ? solid(COLORS.electricIndigo) : [] }));
      row.appendChild(
        createRect({
          width: 16,
          height: 16,
          cornerRadius: 4,
          fills: isActive ? solid(COLORS.electricIndigo) : solid(COLORS.auroraTeal, 0.7),
        })
      );
      const lbl = createText(mod, {
        style: isActive ? 'Bold' : 'Medium',
        size: 12,
        color: isActive ? COLORS.electricIndigo : COLORS.midnightNavy,
      });
      appendWithSizing(row, lbl, 'FILL', 'HUG');
      if (hasChildren) {
        row.appendChild(createText(isActive ? '▾' : '▸', { style: 'Medium', size: 12, color: COLORS.muted }));
      }

      if (hasChildren && isActive) {
        const subWrap = createFrame({
          name: 'Subnav - ' + mod,
          layoutMode: 'VERTICAL',
          primaryAxisSizingMode: 'AUTO',
          counterAxisSizingMode: 'FIXED',
          paddingTop: 2,
          paddingBottom: 4,
          itemSpacing: 1,
          fills: solid(COLORS.surfaceSubtle),
        });
        appendWithSizing(navContainer, subWrap, 'FILL', 'HUG');

        modItem.children.forEach(function (child) {
          const isChildActive =
            frameName === child.target ||
            pageTitle === child.label ||
            (child.label === 'Dashboard' && pageTitle === 'Attendance Dashboard') ||
            (child.label === 'All Volunteers' && frameName.indexOf('Volunteers - Detail') === 0);
          const cRow = createFrame({
            name: 'Sub - ' + child.label,
            layoutMode: 'HORIZONTAL',
            primaryAxisSizingMode: 'FIXED',
            counterAxisSizingMode: 'AUTO',
            counterAxisAlignItems: 'CENTER',
            paddingTop: 8,
            paddingBottom: 8,
            paddingLeft: 0,
            paddingRight: 12,
            itemSpacing: 10,
            fills: isChildActive ? solid(COLORS.brandTint) : [],
          });
          appendWithSizing(subWrap, cRow, 'FILL', 'HUG');
          addLink(cRow, child.target);
          cRow.appendChild(createRect({ width: 3, height: 14, fills: isChildActive ? solid(COLORS.electricIndigo) : [] }));
          const spacer = createRect({ width: 26, height: 1, fills: [] });
          cRow.appendChild(spacer);
          const cLbl = createText(child.label, {
            style: isChildActive ? 'Semi Bold' : 'Regular',
            size: 11,
            color: isChildActive ? COLORS.electricIndigo : COLORS.muted,
          });
          appendWithSizing(cRow, cLbl, 'FILL', 'HUG');
        });
      }
    });

    const sidebarFooter = createFrame({
      name: 'Sidebar Footer',
      layoutMode: 'HORIZONTAL',
      primaryAxisSizingMode: 'FIXED',
      counterAxisSizingMode: 'AUTO',
      counterAxisAlignItems: 'CENTER',
      paddingTop: 16,
      paddingBottom: 16,
      paddingLeft: 16,
      paddingRight: 16,
      itemSpacing: 12,
      stroke: COLORS.tableBorder,
    });
    appendWithSizing(sidebar, sidebarFooter, 'FILL', 'HUG');
    sidebarFooter.appendChild(createAvatar('SA', 36));
    const userMeta = createFrame({ name: 'User Info', layoutMode: 'VERTICAL', itemSpacing: 2 });
    appendWithSizing(sidebarFooter, userMeta, 'FILL', 'HUG');
    userMeta.appendChild(createText('Super Admin', { style: 'Semi Bold', size: 12, color: COLORS.midnightNavy }));
    userMeta.appendChild(createText('Administrator', { style: 'Regular', size: 11, color: COLORS.muted }));

    // Right Column
    const rightCol = createFrame({
      name: 'Main Area',
      layoutMode: 'VERTICAL',
      primaryAxisSizingMode: 'AUTO',
      counterAxisSizingMode: 'FIXED',
    });
    appendWithSizing(root, rightCol, 'FILL', 'HUG');

    // Header (64px, Clean White #FFFFFF)
    const header = createFrame({
      name: 'Top Header',
      layoutMode: 'HORIZONTAL',
      primaryAxisSizingMode: 'FIXED',
      counterAxisSizingMode: 'FIXED',
      primaryAxisAlignItems: 'SPACE_BETWEEN',
      counterAxisAlignItems: 'CENTER',
      paddingLeft: 24,
      paddingRight: 24,
      height: 64,
      fills: solid(COLORS.white),
      stroke: COLORS.tableBorder,
    });
    appendWithSizing(rightCol, header, 'FILL', 'FIXED');

    const headerLeft = createFrame({ name: 'Header Title', layoutMode: 'VERTICAL', itemSpacing: 4 });
    header.appendChild(headerLeft);
    headerLeft.appendChild(createText(pageTitle, { style: 'Bold', size: 14, color: COLORS.midnightNavy }));
    headerLeft.appendChild(createText(breadcrumb, { style: 'Regular', size: 12, color: COLORS.muted }));

    const headerRight = createFrame({
      name: 'Header Actions',
      layoutMode: 'HORIZONTAL',
      counterAxisAlignItems: 'CENTER',
      itemSpacing: 12,
    });
    header.appendChild(headerRight);

    const searchBox = createFrame({
      name: 'Global Search',
      layoutMode: 'HORIZONTAL',
      primaryAxisSizingMode: 'FIXED',
      counterAxisSizingMode: 'FIXED',
      counterAxisAlignItems: 'CENTER',
      paddingLeft: 12,
      paddingRight: 12,
      itemSpacing: 8,
      width: 220,
      height: 32,
      cornerRadius: 8,
      fills: solid(COLORS.bg),
      stroke: COLORS.border,
    });
    searchBox.appendChild(createRect({ width: 12, height: 12, cornerRadius: 6, fills: solid(COLORS.muted, 0.5) }));
    searchBox.appendChild(createText('Search Kridanex...', { style: 'Regular', size: 12, color: COLORS.muted }));
    headerRight.appendChild(searchBox);

    const bellBtn = createFrame({
      name: 'Notifications',
      layoutMode: 'HORIZONTAL',
      primaryAxisSizingMode: 'FIXED',
      counterAxisSizingMode: 'FIXED',
      primaryAxisAlignItems: 'CENTER',
      counterAxisAlignItems: 'CENTER',
      width: 32,
      height: 32,
      cornerRadius: 8,
      fills: solid(COLORS.bg),
    });
    const badgeDot = createFrame({
      layoutMode: 'HORIZONTAL',
      primaryAxisSizingMode: 'FIXED',
      counterAxisSizingMode: 'FIXED',
      primaryAxisAlignItems: 'CENTER',
      counterAxisAlignItems: 'CENTER',
      width: 18,
      height: 18,
      cornerRadius: 9,
      fills: solid(COLORS.rose),
    });
    badgeDot.appendChild(createText('3', { style: 'Bold', size: 10, color: COLORS.white }));
    bellBtn.appendChild(badgeDot);
    headerRight.appendChild(bellBtn);

    headerRight.appendChild(createButton('+ Add', 'primary', 'Volunteers - Add Volunteer'));
    headerRight.appendChild(createAvatar('SA', 34));

    // Content Area
    const content = createFrame({
      name: 'Content',
      layoutMode: 'VERTICAL',
      primaryAxisSizingMode: 'AUTO',
      counterAxisSizingMode: 'FIXED',
      padding: 24,
      itemSpacing: 20,
      fills: solid(COLORS.bg),
    });
    appendWithSizing(rightCol, content, 'FILL', 'HUG');

    return { root: root, content: content };
  }

  // ─── Screen Definitions (All Routes, Tabs, Views & Modals) ──────────────────
  const screens = [];

  // 1. Dashboard
  screens.push(function () {
    const s = buildAppShell('Dashboard', 'Dashboard', 'Dashboard', 'Home / Dashboard');
    const c = s.content;

    // Row 1 KPIs
    const row1 = createFrame({
      name: 'Row 1 - KPIs',
      layoutMode: 'HORIZONTAL',
      primaryAxisSizingMode: 'FIXED',
      counterAxisSizingMode: 'AUTO',
      itemSpacing: 20,
    });
    appendWithSizing(c, row1, 'FILL', 'HUG');

    // KPI 1
    const kpi1 = createCard('Total Active Volunteers');
    appendWithSizing(row1, kpi1, 'FILL', 'FILL');
    kpi1.appendChild(createText('TOTAL ACTIVE VOLUNTEERS', { style: 'Semi Bold', size: 11, color: COLORS.muted, letterSpacing: 0.5 }));
    const k1v = createFrame({ name: 'Val', layoutMode: 'HORIZONTAL', primaryAxisSizingMode: 'FIXED', primaryAxisAlignItems: 'SPACE_BETWEEN', counterAxisAlignItems: 'MAX' });
    appendWithSizing(kpi1, k1v, 'FILL', 'HUG');
    k1v.appendChild(createText('2,840', { style: 'Bold', size: 32, color: COLORS.midnightNavy }));
    const pill = createFrame({ layoutMode: 'HORIZONTAL', paddingTop: 3, paddingBottom: 3, paddingLeft: 8, paddingRight: 8, cornerRadius: 999, fills: solid(COLORS.auroraTealTint) });
    pill.appendChild(createText('↑ 78% capacity', { style: 'Semi Bold', size: 11, color: COLORS.auroraTeal }));
    k1v.appendChild(pill);
    const spark = createFrame({ layoutMode: 'HORIZONTAL', primaryAxisSizingMode: 'FIXED', counterAxisSizingMode: 'FIXED', counterAxisAlignItems: 'MAX', height: 48, itemSpacing: 6 });
    appendWithSizing(kpi1, spark, 'FILL', 'FIXED');
    [420, 580, 510, 650, 720, 680, 810].forEach(function (v, i) {
      appendWithSizing(spark, createRect({ width: 32, height: Math.round((v / 810) * 42), cornerRadius: 3, fills: solid(COLORS.electricIndigo, 0.25 + i * 0.1) }), 'FILL', 'FIXED');
    });
    kpi1.appendChild(createText('↑ +214 last 30 days   •   Max: 3,600', { style: 'Medium', size: 11, color: COLORS.auroraTeal }));

    // KPI 2
    const kpi2 = createCard('Pending Actions');
    appendWithSizing(row1, kpi2, 'FILL', 'FILL');
    kpi2.appendChild(createText('PENDING ACTIONS', { style: 'Semi Bold', size: 11, color: COLORS.muted, letterSpacing: 0.5 }));
    kpi2.appendChild(createText('347', { style: 'Bold', size: 32, color: COLORS.midnightNavy }));
    [{ l: 'Verification Queue', v: '189' }, { l: 'Docs Pending', v: '158' }].forEach(function (it) {
      const r = createFrame({ layoutMode: 'HORIZONTAL', primaryAxisSizingMode: 'FIXED', primaryAxisAlignItems: 'SPACE_BETWEEN', paddingTop: 8, paddingBottom: 8, stroke: COLORS.border });
      appendWithSizing(kpi2, r, 'FILL', 'HUG');
      r.appendChild(createText(it.l, { style: 'Regular', size: 12, color: COLORS.midnightNavy }));
      r.appendChild(createText(it.v, { style: 'Bold', size: 13, color: COLORS.electricIndigo }));
    });
    kpi2.appendChild(createText('Total backlog: 347 items', { style: 'Regular', size: 11, color: COLORS.muted }));

    // KPI 3
    const kpi3 = createCard('Event Status Overview');
    appendWithSizing(row1, kpi3, 'FILL', 'FILL');
    kpi3.appendChild(createText('EVENT STATUS OVERVIEW', { style: 'Semi Bold', size: 11, color: COLORS.muted, letterSpacing: 0.5 }));
    kpi3.appendChild(createText('36 total events', { style: 'Bold', size: 28, color: COLORS.midnightNavy }));
    const tiles = createFrame({ layoutMode: 'HORIZONTAL', primaryAxisSizingMode: 'FIXED', itemSpacing: 12 });
    appendWithSizing(kpi3, tiles, 'FILL', 'HUG');
    const t1 = createFrame({ layoutMode: 'VERTICAL', primaryAxisAlignItems: 'CENTER', counterAxisAlignItems: 'CENTER', padding: 12, cornerRadius: 8, fills: solid(COLORS.auroraTealTint) });
    appendWithSizing(tiles, t1, 'FILL', 'HUG');
    t1.appendChild(createText('12', { style: 'Bold', size: 22, color: COLORS.auroraTeal }));
    t1.appendChild(createText('Ongoing', { style: 'Semi Bold', size: 11, color: COLORS.auroraTealDark }));
    const t2 = createFrame({ layoutMode: 'VERTICAL', primaryAxisAlignItems: 'CENTER', counterAxisAlignItems: 'CENTER', padding: 12, cornerRadius: 8, fills: solid(COLORS.skyBlueTint) });
    appendWithSizing(tiles, t2, 'FILL', 'HUG');
    t2.appendChild(createText('18', { style: 'Bold', size: 22, color: COLORS.skyBlue }));
    t2.appendChild(createText('Upcoming', { style: 'Semi Bold', size: 11, color: COLORS.skyBlueDark }));

    // Row 2 Analytics
    const row2 = createFrame({ layoutMode: 'HORIZONTAL', primaryAxisSizingMode: 'FIXED', itemSpacing: 20 });
    appendWithSizing(c, row2, 'FILL', 'HUG');

    const trendCard = createCard('30-Day Registration Trend');
    appendWithSizing(row2, trendCard, 'FILL', 'FILL');
    trendCard.appendChild(createText('30-Day Registration Trend', { style: 'Bold', size: 14, color: COLORS.midnightNavy }));
    trendCard.appendChild(createText('Jun 1 – Jul 23, 2026', { style: 'Regular', size: 12, color: COLORS.muted }));
    const tBars = createFrame({ layoutMode: 'HORIZONTAL', primaryAxisSizingMode: 'FIXED', counterAxisSizingMode: 'FIXED', counterAxisAlignItems: 'MAX', height: 140, itemSpacing: 6 });
    appendWithSizing(trendCard, tBars, 'FILL', 'FIXED');
    [42, 68, 55, 90, 74, 112, 98, 130, 118, 145, 160, 153].forEach(function (val, idx) {
      appendWithSizing(tBars, createRect({ width: 16, height: Math.round((val / 160) * 130), cornerRadius: 3, fills: solid(COLORS.midnightNavy, 0.25 + idx * 0.06) }), 'FILL', 'FIXED');
    });

    const pipeCard = createCard('Volunteer Status');
    appendWithSizing(row2, pipeCard, 'FILL', 'FILL');
    pipeCard.appendChild(createText('Volunteer Status', { style: 'Bold', size: 14, color: COLORS.midnightNavy }));
    pipeCard.appendChild(createText('Pipeline breakdown', { style: 'Regular', size: 12, color: COLORS.muted }));
    [
      { l: 'Registered', pct: 100, c: COLORS.skyBlue, v: '2,840' },
      { l: 'Under Review', pct: 64, c: COLORS.softViolet, v: '1,820' },
      { l: 'Verified', pct: 51, c: COLORS.auroraTeal, v: '1,440' },
      { l: 'Approved', pct: 42, c: COLORS.electricIndigo, v: '1,190' },
      { l: 'Rejected', pct: 8, c: COLORS.coralRed, v: '220' },
    ].forEach(function (st) {
      const wr = createFrame({ layoutMode: 'VERTICAL', itemSpacing: 4 });
      appendWithSizing(pipeCard, wr, 'FILL', 'HUG');
      const tp = createFrame({ layoutMode: 'HORIZONTAL', primaryAxisSizingMode: 'FIXED', primaryAxisAlignItems: 'SPACE_BETWEEN' });
      appendWithSizing(wr, tp, 'FILL', 'HUG');
      tp.appendChild(createText(st.l, { style: 'Regular', size: 11, color: COLORS.midnightNavy }));
      tp.appendChild(createText(st.v + ' (' + st.pct + '%)', { style: 'Semi Bold', size: 11, color: COLORS.muted }));
      const trk = createFrame({ layoutMode: 'HORIZONTAL', primaryAxisSizingMode: 'FIXED', counterAxisSizingMode: 'FIXED', height: 6, cornerRadius: 999, fills: solid(COLORS.border) });
      appendWithSizing(wr, trk, 'FILL', 'FIXED');
      trk.appendChild(createRect({ width: Math.max(12, Math.round(st.pct * 3)), height: 6, cornerRadius: 999, fills: solid(st.c) }));
    });

    const donutCard = createCard('Event Status');
    appendWithSizing(row2, donutCard, 'FILL', 'FILL');
    donutCard.appendChild(createText('Event Status', { style: 'Bold', size: 14, color: COLORS.midnightNavy }));
    donutCard.appendChild(createText('Events grouped by lifecycle status', { style: 'Regular', size: 12, color: COLORS.muted }));
    const dWrap = createFrame({ layoutMode: 'HORIZONTAL', primaryAxisSizingMode: 'FIXED', primaryAxisAlignItems: 'CENTER', counterAxisAlignItems: 'CENTER', height: 150 });
    appendWithSizing(donutCard, dWrap, 'FILL', 'FIXED');
    const dGraph = createFrame({ width: 140, height: 140 });
    dWrap.appendChild(dGraph);
    const dData = [
      { v: 4, c: COLORS.textLight }, { v: 7, c: COLORS.skyBlue }, { v: 5, c: COLORS.auroraTeal },
      { v: 3, c: COLORS.electricIndigo }, { v: 6, c: COLORS.midnightNavy }, { v: 2, c: COLORS.amber },
      { v: 4, c: COLORS.softViolet }, { v: 1, c: COLORS.coralRed }, { v: 2, c: COLORS.rose }, { v: 2, c: COLORS.muted },
    ];
    let ang = -Math.PI / 2;
    const gap = 0.04;
    const sweepTot = Math.PI * 2 - gap * dData.length;
    dData.forEach(function (d) {
      const sw = (d.v / 36) * sweepTot;
      const el = figma.createEllipse();
      el.resize(140, 140);
      el.fills = solid(d.c);
      el.arcData = { startingAngle: ang, endingAngle: ang + sw, innerRadius: 0.66 };
      dGraph.appendChild(el);
      ang += sw + gap;
    });
    const dLbl = createText('36', { style: 'Bold', size: 24, color: COLORS.midnightNavy });
    dGraph.appendChild(dLbl);
    dLbl.x = Math.round((140 - dLbl.width) / 2);
    dLbl.y = Math.round((140 - dLbl.height) / 2);

    // Row 3 Recent Activity
    addDataTableCard(
      c,
      'Recent Activity',
      ['Volunteer', 'Event', 'Role', 'Reg. Date', 'Status', 'Action'],
      [
        ['Arjun Kumar', 'World Athletics', 'Marshal', '23 Jul 2026', { badge: 'Active' }, { btn: 'View', variant: 'ghost', target: 'Volunteers - Detail (Profile Overview)' }],
        ['Sneha Mehta', 'Swimming Open', 'Registration', '22 Jul 2026', { badge: 'Pending' }, { btn: 'Verify', variant: 'navy', target: 'Volunteers - Verification Queue' }],
        ['Rahul Verma', 'Cycling Tour', 'Logistics', '22 Jul 2026', { badge: 'Active' }, { btn: 'View', variant: 'ghost', target: 'Volunteers - Detail (Profile Overview)' }],
        ['Priya Desai', 'World Athletics', 'Media', '21 Jul 2026', { badge: 'Completed' }, { btn: 'View', variant: 'ghost', target: 'Volunteers - Detail (Profile Overview)' }],
        ['Nikhil Kulkarni', 'Basketball', 'Medical', '21 Jul 2026', { badge: 'Pending' }, { btn: 'Verify', variant: 'navy', target: 'Volunteers - Verification Queue' }],
        ['Ananya Singh', 'World Athletics', 'Marshal', '20 Jul 2026', { badge: 'Active' }, { btn: 'View', variant: 'ghost', target: 'Volunteers - Detail (Profile Overview)' }],
      ],
      { rightAction: 'View all →', rightTarget: 'Volunteers - All Volunteers' }
    );

    return s.root;
  });

  // 2. Volunteers - All Volunteers
  screens.push(function () {
    const s = buildAppShell('Volunteers - All Volunteers', 'Volunteer Management', 'All Volunteers', 'Volunteer Management / All Volunteers');
    addPageHeader(s.content, 'All Volunteers', '2,840 volunteers active in database', [
      { label: '+ Add Volunteer', variant: 'primary', target: 'Volunteers - Add Volunteer' },
      { label: 'Bulk Import', variant: 'ghost', target: 'Volunteers - Bulk Import' },
    ]);
    addFilterBar(s.content, ['All Zones', 'All Statuses', 'All Roles'], true);
    addDataTableCard(
      s.content,
      null,
      ['Volunteer', 'ID', 'Phone', 'Zone', 'Status', 'Actions'],
      [
        ['Arjun Kumar', 'VLN-001', '+91 98765 43210', 'North Zone', { badge: 'Verified' }, { btn: 'View', variant: 'ghost', target: 'Volunteers - Detail (Profile Overview)' }],
        ['Sneha Mehta', 'VLN-002', '+91 98220 11223', 'West Zone', { badge: 'Pending' }, { btn: 'Assign', variant: 'primary', target: 'Volunteers - Assign Requirement Modal' }],
        ['Rahul Verma', 'VLN-003', '+91 97654 33445', 'South Zone', { badge: 'Active' }, { btn: 'View', variant: 'ghost', target: 'Volunteers - Detail (Profile Overview)' }],
        ['Priya Desai', 'VLN-004', '+91 98111 55667', 'East Zone', { badge: 'Approved' }, { btn: 'View', variant: 'ghost', target: 'Volunteers - Detail (Profile Overview)' }],
        ['Nikhil Kulkarni', 'VLN-005', '+91 99001 77889', 'Central Zone', { badge: 'Under Review' }, { btn: 'Assign', variant: 'primary', target: 'Volunteers - Assign Requirement Modal' }],
      ],
      { pagination: '2,840' }
    );
    return s.root;
  });

  // 3-6. Volunteer Detail Tabs (Overview, Documents, Assignments, Audit Log)
  ['Profile Overview', 'Documents', 'Event Shifts', 'Audit Log'].forEach(function (tabName) {
    screens.push(function () {
      const s = buildAppShell('Volunteers - Detail (' + tabName + ')', 'Volunteer Management', 'Volunteer Profile', 'Volunteer Management / All Volunteers / Arjun Kumar');
      addPageHeader(s.content, 'Arjun Kumar (VLN-001)', 'North Zone • Marshal • Joined 12 Jun 2026', [
        { label: 'Assign to Event', variant: 'primary', target: 'Volunteers - Assign Requirement Modal' },
        { label: 'Edit Profile', variant: 'ghost' },
      ]);
      const tabBar = createFrame({ layoutMode: 'HORIZONTAL', primaryAxisSizingMode: 'FIXED', itemSpacing: 20, stroke: COLORS.border });
      appendWithSizing(s.content, tabBar, 'FILL', 'HUG');
      ['Profile Overview', 'Documents', 'Event Shifts', 'Audit Log'].forEach(function (t) {
        const active = t === tabName;
        const tf = createFrame({ layoutMode: 'HORIZONTAL', paddingTop: 8, paddingBottom: 10, stroke: active ? COLORS.electricIndigo : undefined, strokeWeight: 2 });
        tf.appendChild(createText(t, { style: active ? 'Bold' : 'Medium', size: 12, color: active ? COLORS.electricIndigo : COLORS.muted }));
        tabBar.appendChild(tf);
        addLink(tf, 'Volunteers - Detail (' + t + ')');
      });

      if (tabName === 'Profile Overview') {
        addFormCard(s.content, 'Personal & Contact Summary', [
          { label: 'Full Name', placeholder: 'Arjun Kumar' },
          { label: 'Email Address', placeholder: 'arjun.k@mail.com' },
          { label: 'Phone Number', placeholder: '+91 98765 43210' },
          { label: 'Zone & City', placeholder: 'North Zone — New Delhi' },
          { label: 'Primary Role', placeholder: 'Field Marshal' },
          { label: 'Verification Status', placeholder: 'Verified' },
        ]);
      } else if (tabName === 'Documents') {
        addDataTableCard(s.content, 'Submitted Identity Documents', ['Document Type', 'Document No.', 'Uploaded On', 'Status', 'Action'], [
          ['Aadhaar Card', 'XXXX-XXXX-4521', '12 Jun 2026', { badge: 'Verified' }, { btn: 'Preview', variant: 'ghost' }],
          ['PAN Card', 'ABCDE1234F', '12 Jun 2026', { badge: 'Verified' }, { btn: 'Preview', variant: 'ghost' }],
          ['Medical Fitness Cert', 'MED-2026-098', '14 Jun 2026', { badge: 'Pending' }, { btn: 'Verify', variant: 'navy' }],
        ]);
      } else if (tabName === 'Event Shifts') {
        addDataTableCard(s.content, 'Assigned Event Shifts', ['Event', 'Role', 'Shift', 'Venue', 'Status'], [
          ['World Athletics 2026', 'Marshal', 'Morning · 06:00–14:00', 'Main Arena', { badge: 'Active' }],
          ['National Swimming Open', 'Gate Control', 'Evening · 14:00–22:00', 'Aquatic Complex', { badge: 'Scheduled' }],
        ]);
      } else {
        addDataTableCard(s.content, 'Audit Log', ['Timestamp', 'Actor', 'Action', 'Details'], [
          ['23 Jul 2026 09:42', 'Super Admin', 'Verified Document', 'Aadhaar Card marked Verified'],
          ['20 Jul 2026 14:15', 'Roster Lead', 'Assigned Shift', 'Assigned to World Athletics 2026'],
          ['12 Jun 2026 10:05', 'System', 'Volunteer Registered', 'Self-registration completed'],
        ]);
      }
      return s.root;
    });
  });

  // 7. Volunteers - Assign Requirement Modal
  screens.push(function () {
    const s = buildAppShell('Volunteers - Assign Requirement Modal', 'Volunteer Management', 'All Volunteers', 'Volunteer Management / Assign Requirement');
    addPageHeader(s.content, 'All Volunteers', 'Assign volunteer directly to event requirement', []);
    addDataTableCard(s.content, null, ['Volunteer', 'ID', 'Zone', 'Status'], [
      ['Sneha Mehta', 'VLN-002', 'West Zone', { badge: 'Pending' }],
      ['Rahul Verma', 'VLN-003', 'South Zone', { badge: 'Active' }],
    ]);
    addModalOverlay(s.root, 'Assign Event Requirement — Sneha Mehta', [
      { label: 'Event Requirement', value: 'World Athletics 2026 — Field Marshal (12 slots open)' },
      { label: 'Shift', value: 'Morning (6 AM - 2 PM)' },
      { label: 'Station Note', value: 'Gate B Spectator Entry' },
    ], 'Confirm Assignment', 'Volunteers - All Volunteers');
    return s.root;
  });

  // 8. Volunteers - Add Volunteer
  screens.push(function () {
    const s = buildAppShell('Volunteers - Add Volunteer', 'Volunteer Management', 'Add Volunteer', 'Volunteer Management / Add Volunteer');
    addPageHeader(s.content, 'Add Volunteer', 'Register a new volunteer');
    addStepper(s.content, ['Personal Info', 'Contact Details', 'Skills & Roles', 'Documents'], 0);
    addFormCard(s.content, 'Personal Information', [
      { label: 'First Name', placeholder: 'Enter first name', required: true },
      { label: 'Last Name', placeholder: 'Enter last name', required: true },
      { label: 'Date of Birth', placeholder: 'DD / MM / YYYY', required: true },
      { label: 'Gender', placeholder: 'Select Gender' },
      { label: 'ID Type', placeholder: 'Aadhaar / Passport' },
      { label: 'ID Number', placeholder: 'Enter ID number', required: true },
    ], [{ label: 'Cancel', variant: 'ghost' }, { label: 'Next Step →', variant: 'primary' }]);
    return s.root;
  });

  // 9. Volunteers - Bulk Import
  screens.push(function () {
    const s = buildAppShell('Volunteers - Bulk Import', 'Volunteer Management', 'Bulk Import', 'Volunteer Management / Bulk Import');
    addPageHeader(s.content, 'Bulk Import Volunteers', 'Upload a CSV or Excel file to import multiple volunteers', [{ label: 'Download Template', variant: 'ghost' }]);
    addUploadZoneCard(s.content, 'Drag & drop CSV/XLSX volunteer sheet here', 'or click to browse (.csv, .xlsx up to 10MB)');
    addDataTableCard(s.content, 'Import Preview', ['Row #', 'Name', 'Email', 'Status', 'Error / Note'], [
      ['1', 'Karan Johar', 'karan.j@mail.com', { badge: 'Verified' }, 'Ready to import'],
      ['2', 'Meera Nair', 'meera.n@mail.com', { badge: 'Failed' }, 'Missing phone number'],
    ]);
    return s.root;
  });

  // 10. Volunteers - Bulk Import Documents
  screens.push(function () {
    const s = buildAppShell('Volunteers - Bulk Import Documents', 'Volunteer Management', 'Bulk Import Documents', 'Volunteer Management / Bulk Import Documents');
    addPageHeader(s.content, 'Bulk Import Documents', 'Upload identity documents for multiple volunteers');
    addUploadZoneCard(s.content, 'Drop ZIP archive or PDF/JPG files here', 'Filename format: VLN-XXX_aadhaar.pdf');
    return s.root;
  });

  // 11. Volunteers - Advanced Search
  screens.push(function () {
    const s = buildAppShell('Volunteers - Advanced Search', 'Volunteer Management', 'Advanced Search', 'Volunteer Management / Advanced Search');
    addPageHeader(s.content, 'Advanced Search — Volunteers', 'Multi-criteria volunteer lookup');
    addFormCard(s.content, 'Search Criteria', [
      { label: 'Volunteer ID', placeholder: 'VLN-XXX' },
      { label: 'Full Name', placeholder: 'Search by name' },
      { label: 'Email', placeholder: 'email@example.com' },
      { label: 'Zone', placeholder: 'Select Zone' },
      { label: 'Status', placeholder: 'Select Status' },
      { label: 'City', placeholder: 'City' },
    ], [{ label: 'Reset', variant: 'ghost' }, { label: 'Search Volunteers', variant: 'primary' }]);
    addDataTableCard(s.content, 'Search Results', ['ID', 'Volunteer', 'Zone', 'City', 'Reg. Date', 'Status'], [
      ['VLN-001', 'Arjun Kumar', 'North Zone', 'New Delhi', '12 Jun 2026', { badge: 'Verified' }],
      ['VLN-004', 'Priya Desai', 'East Zone', 'Kolkata', '15 Jun 2026', { badge: 'Approved' }],
    ]);
    return s.root;
  });

  // 12. Volunteers - Verification Queue
  screens.push(function () {
    const s = buildAppShell('Volunteers - Verification Queue', 'Volunteer Management', 'Verification Queue', 'Volunteer Management / Verification Queue');
    addPageHeader(s.content, 'Verification Queue', '189 volunteers awaiting document verification', [{ label: 'Approve Selected', variant: 'accent' }]);
    addFilterBar(s.content, ['All Zones', 'Pending Docs'], false);
    addDataTableCard(s.content, null, ['Volunteer', 'ID', 'Zone', 'Submitted', 'Status', 'Action'], [
      ['Sneha Mehta', 'VLN-002', 'West Zone', '22 Jul 2026', { badge: 'Pending' }, { btn: 'Verify', variant: 'navy' }],
      ['Nikhil Kulkarni', 'VLN-005', 'Central Zone', '21 Jul 2026', { badge: 'Under Review' }, { btn: 'Verify', variant: 'navy' }],
      ['Rohan Das', 'VLN-019', 'East Zone', '20 Jul 2026', { badge: 'Pending' }, { btn: 'Verify', variant: 'navy' }],
    ]);
    return s.root;
  });

  // 13-17. Event Management (5 routes)
  screens.push(function () {
    const s = buildAppShell('Events - Event List', 'Event Management', 'Event List', 'Event Management / Event List');
    addPageHeader(s.content, 'Event List', '36 events configured in system', [{ label: '+ Add Event', variant: 'primary' }]);
    addFilterBar(s.content, ['All Categories', 'All Statuses'], true);
    addDataTableCard(s.content, null, ['Event Name', 'Dates', 'Venue', 'Volunteers', 'Status', 'Actions'], [
      ['World Athletics 2026', '15–22 Aug 2026', 'JLN Stadium', '480 / 520', { badge: 'Live' }, { btn: 'Manage', variant: 'ghost' }],
      ['National Swimming Open', '02–06 Sep 2026', 'Aquatic Complex', '140 / 180', { badge: 'Published' }, { btn: 'Manage', variant: 'ghost' }],
      ['Cycling Tour India', '18–24 Sep 2026', 'Mumbai Coastal', '95 / 150', { badge: 'Upcoming' }, { btn: 'Manage', variant: 'ghost' }],
    ], { pagination: '36' });
    return s.root;
  });

  screens.push(function () {
    const s = buildAppShell('Events - Add Event', 'Event Management', 'Add Event', 'Event Management / Add Event');
    addPageHeader(s.content, 'Add Event', 'Create a new sporting or community event');
    addStepper(s.content, ['Basic Details', 'Venue & Dates', 'Capacity & Roles', 'Publish'], 0);
    addFormCard(s.content, 'Event Details', [
      { label: 'Event Name', placeholder: 'e.g. World Athletics 2026', required: true },
      { label: 'Category', placeholder: 'Athletics / Aquatics / Cycling' },
      { label: 'Start Date', placeholder: 'DD / MM / YYYY', required: true },
      { label: 'End Date', placeholder: 'DD / MM / YYYY', required: true },
      { label: 'Venue', placeholder: 'Stadium or Arena Name', required: true },
      { label: 'Target Volunteers', placeholder: '500' },
    ], [{ label: 'Save Draft', variant: 'ghost' }, { label: 'Continue →', variant: 'primary' }]);
    return s.root;
  });

  screens.push(function () {
    const s = buildAppShell('Events - Event Calendar', 'Event Management', 'Event Calendar', 'Event Management / Calendar');
    addPageHeader(s.content, 'Event Calendar', 'July 2026 schedule overview', [{ label: '+ Add Event', variant: 'primary' }]);
    const calCard = createCard('Calendar Grid');
    appendWithSizing(s.content, calCard, 'FILL', 'HUG');
    calCard.appendChild(createText('July 2026', { style: 'Bold', size: 16, color: COLORS.midnightNavy }));
    const weekHdr = createFrame({ layoutMode: 'HORIZONTAL', primaryAxisSizingMode: 'FIXED', itemSpacing: 8 });
    appendWithSizing(calCard, weekHdr, 'FILL', 'HUG');
    ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].forEach(function (d) {
      const c = createFrame({ layoutMode: 'HORIZONTAL', primaryAxisAlignItems: 'CENTER', paddingTop: 6, paddingBottom: 6 });
      appendWithSizing(weekHdr, c, 'FILL', 'HUG');
      c.appendChild(createText(d, { style: 'Bold', size: 11, color: COLORS.muted }));
    });
    for (let w = 0; w < 4; w++) {
      const wRow = createFrame({ layoutMode: 'HORIZONTAL', primaryAxisSizingMode: 'FIXED', itemSpacing: 8 });
      appendWithSizing(calCard, wRow, 'FILL', 'HUG');
      for (let d = 1; d <= 7; d++) {
        const dayNum = w * 7 + d;
        const cell = createFrame({ layoutMode: 'VERTICAL', padding: 8, itemSpacing: 6, height: 84, cornerRadius: 6, fills: solid(COLORS.white), stroke: COLORS.border });
        appendWithSizing(wRow, cell, 'FILL', 'FIXED');
        cell.appendChild(createText(String(dayNum), { style: 'Semi Bold', size: 11, color: COLORS.midnightNavy }));
        if (dayNum === 5 || dayNum === 18) cell.appendChild(createStatusBadge('Live'));
        if (dayNum === 12 || dayNum === 24) cell.appendChild(createStatusBadge('Upcoming'));
      }
    }
    return s.root;
  });

  screens.push(function () {
    const s = buildAppShell('Events - Advanced Search', 'Event Management', 'Advanced Search', 'Event Management / Advanced Search');
    addPageHeader(s.content, 'Advanced Search — Events', 'Filter events by venue, status, and date range');
    addFormCard(s.content, 'Event Filters', [
      { label: 'Event Name', placeholder: 'Search title' },
      { label: 'Status', placeholder: 'Select Status' },
      { label: 'City / Venue', placeholder: 'New Delhi / Mumbai' },
      { label: 'Date Range', placeholder: 'Jul 2026 – Dec 2026' },
    ], [{ label: 'Search Events', variant: 'primary' }]);
    addDataTableCard(s.content, 'Matching Events', ['Event', 'City', 'Dates', 'Status'], [
      ['World Athletics 2026', 'New Delhi', '15–22 Aug 2026', { badge: 'Live' }],
      ['Cycling Tour India', 'Mumbai', '18–24 Sep 2026', { badge: 'Upcoming' }],
    ]);
    return s.root;
  });

  screens.push(function () {
    const s = buildAppShell('Events - Reports', 'Event Management', 'Reports', 'Event Management / Reports');
    addPageHeader(s.content, 'Event Reports', 'Fulfillment and lifecycle metrics', [{ label: 'Export Report', variant: 'ghost' }]);
    addKpiRow(s.content, [
      { label: 'Total Events', value: '36', sub: 'FY 2026–27' },
      { label: 'Avg Fill Rate', value: '88.4%', color: COLORS.auroraTeal, sub: '+4.2% vs last quarter' },
      { label: 'Active Venues', value: '14', color: COLORS.electricIndigo, sub: 'Across 6 zones' },
    ]);
    addDataTableCard(s.content, 'Event Fulfillment Summary', ['Event', 'Required', 'Assigned', 'Fill Rate', 'Status'], [
      ['World Athletics 2026', '520', '480', '92%', { badge: 'Live' }],
      ['National Swimming Open', '180', '140', '78%', { badge: 'Published' }],
    ]);
    return s.root;
  });

  // 18-21. Requirement Planning (1 route + 3 modals)
  screens.push(function () {
    const s = buildAppShell('Requirements - Requirement Plans', 'Requirement Planning', 'Requirement Plans', 'Requirement Planning / Plans');
    addPageHeader(s.content, 'Requirement Plans', 'Define role headcounts and shift requirements per event', [{ label: '+ Create Plan', variant: 'primary' }]);
    addFilterBar(s.content, ['World Athletics 2026', 'All Plans'], false);
    addDataTableCard(s.content, 'Role Requirements', ['Plan Name', 'Role', 'Shift', 'Required', 'Filled', 'Status', 'Action'], [
      ['Arena Operations', 'Field Marshal', 'Morning · 06:00–14:00', '120', '108', { badge: 'Partial' }, { btn: 'Assign', variant: 'primary' }],
      ['Arena Operations', 'Medical Support', 'Full Day · 08:00–18:00', '40', '40', { badge: 'Filled' }, { btn: 'View', variant: 'ghost' }],
      ['Spectator Services', 'Registration Desk', 'Evening · 14:00–22:00', '60', '42', { badge: 'Open' }, { btn: 'Assign', variant: 'primary' }],
    ]);
    return s.root;
  });

  [
    { name: 'Requirements - Create Plan Modal', title: 'Create Requirement Plan', btn: 'Create Plan', f1: 'Main Stadium Security Plan', f2: 'World Athletics 2026' },
    { name: 'Requirements - Edit Plan Modal', title: 'Edit Requirement Plan', btn: 'Save Changes', f1: 'Arena Operations Plan', f2: 'World Athletics 2026' },
    { name: 'Requirements - Assign Volunteer Modal', title: 'Assign Volunteer to Requirement', btn: 'Confirm Assign', f1: 'Arjun Kumar (VLN-001)', f2: 'Field Marshal — Morning Shift' },
  ].forEach(function (m) {
    screens.push(function () {
      const s = buildAppShell(m.name, 'Requirement Planning', 'Requirement Plans', 'Requirement Planning / ' + m.title);
      addPageHeader(s.content, 'Requirement Plans', 'Manage event staffing plans', [{ label: '+ Create Plan', variant: 'primary' }]);
      addDataTableCard(s.content, 'Role Requirements', ['Plan', 'Role', 'Required', 'Status'], [
        ['Arena Operations', 'Field Marshal', '120', { badge: 'Partial' }],
      ]);
      addModalOverlay(s.root, m.title, [
        { label: 'Plan / Target', value: m.f1 },
        { label: 'Event / Assignment', value: m.f2 },
        { label: 'Headcount', value: '120 Volunteers' },
      ], m.btn, 'Requirements - Requirement Plans');
      return s.root;
    });
  });

  // 22-25. Assignment Management (4 routes)
  screens.push(function () {
    const s = buildAppShell('Assignments - Dashboard', 'Assignment Management', 'Assignment Dashboard', 'Assignment Management / Dashboard');
    addPageHeader(s.content, 'Assignment Dashboard', 'Volunteer offer and assignment overview');
    addKpiRow(s.content, [
      { label: 'Total Assignments', value: '587' },
      { label: 'Accepted', value: '380', color: COLORS.auroraTeal, sub: '64.7% acceptance rate' },
      { label: 'Pending Offers', value: '145', color: COLORS.electricIndigo, sub: 'Awaiting response' },
      { label: 'Rejected', value: '62', color: COLORS.coralRed, sub: 'Needs reassignment' },
    ]);
    addDataTableCard(s.content, 'Recent Assignment Activity', ['Volunteer', 'Event', 'Role', 'Offered On', 'Status'], [
      ['Arjun Kumar', 'World Athletics 2026', 'Marshal', '22 Jul 2026', { badge: 'Approved' }],
      ['Sneha Mehta', 'Swimming Open', 'Registration', '21 Jul 2026', { badge: 'Pending' }],
    ]);
    return s.root;
  });

  screens.push(function () {
    const s = buildAppShell('Assignments - Assignments', 'Assignment Management', 'Assignments', 'Assignment Management / Assignments');
    addPageHeader(s.content, 'Assignments', 'Match verified volunteers to open requirements', [{ label: 'Send Bulk Offers', variant: 'primary' }]);
    addFilterBar(s.content, ['World Athletics 2026', 'Field Marshal'], false);
    addDataTableCard(s.content, 'Eligible Volunteers', ['ID', 'Volunteer', 'Skills', 'Zone', 'Status', 'Assign'], [
      ['VLN-001', 'Arjun Kumar', 'Crowd Control, First Aid', 'North Zone', { badge: 'Verified' }, { btn: 'Assign', variant: 'primary' }],
      ['VLN-003', 'Rahul Verma', 'Logistics, Radio Ops', 'South Zone', { badge: 'Verified' }, { btn: 'Assign', variant: 'primary' }],
    ]);
    return s.root;
  });

  screens.push(function () {
    const s = buildAppShell('Assignments - Offer Tracking', 'Assignment Management', 'Offer Tracking', 'Assignment Management / Offer Tracking');
    addPageHeader(s.content, 'Offer Tracking', 'Monitor volunteer responses and deadlines', [{ label: 'Resend Reminders', variant: 'ghost' }]);
    addDataTableCard(s.content, 'Sent Offers', ['Offer ID', 'Volunteer', 'Zone', 'Offered On', 'Status', 'Deadline'], [
      ['OFF-101', 'Arjun Kumar', 'North Zone', '20 Jul 2026', { badge: 'Approved' }, '25 Jul 2026'],
      ['OFF-102', 'Sneha Mehta', 'West Zone', '21 Jul 2026', { badge: 'Pending' }, '26 Jul 2026'],
      ['OFF-103', 'Vikram Rao', 'South Zone', '19 Jul 2026', { badge: 'Rejected' }, '24 Jul 2026'],
    ]);
    return s.root;
  });

  screens.push(function () {
    const s = buildAppShell('Assignments - Reports', 'Assignment Management', 'Reports', 'Assignment Management / Reports');
    addPageHeader(s.content, 'Assignment Reports', 'Offer conversion and response SLA metrics');
    addKpiRow(s.content, [
      { label: 'Total Offers Sent', value: '587' },
      { label: 'Acceptance Rate', value: '64.7%', color: COLORS.auroraTeal },
      { label: 'Avg Response Time', value: '18h', color: COLORS.electricIndigo },
      { label: 'Pending > 48h', value: '23', color: COLORS.coralRed },
    ]);
    return s.root;
  });

  // 26-31. Shift Roster (5 routes + 1 modal)
  screens.push(function () {
    const s = buildAppShell('Roster - All Events Roster', 'Shift Roster', 'All Events Roster', 'Shift Roster / All Events');
    addPageHeader(s.content, 'All Events Roster', 'Published and draft shift rosters across events');
    addDataTableCard(s.content, 'Event Rosters', ['Event', 'Shifts', 'Assigned', 'Coverage', 'Status', 'Action'], [
      ['World Athletics 2026', '24', '480 / 520', '92%', { badge: 'Published' }, { btn: 'Open Grid', variant: 'primary' }],
      ['National Swimming Open', '12', '140 / 180', '78%', { badge: 'Draft' }, { btn: 'Edit', variant: 'ghost' }],
    ]);
    return s.root;
  });

  screens.push(function () {
    const s = buildAppShell('Roster - Roster Dashboard', 'Shift Roster', 'Roster Dashboard', 'Shift Roster / Dashboard');
    addPageHeader(s.content, 'Roster Dashboard', 'Shift coverage and batch generation', [{ label: '+ Create Batch', variant: 'primary' }]);
    addKpiRow(s.content, [
      { label: 'Total Shifts', value: '36' },
      { label: 'Published Batches', value: '8', color: COLORS.auroraTeal },
      { label: 'Coverage Rate', value: '87%', color: COLORS.electricIndigo },
    ]);
    return s.root;
  });

  screens.push(function () {
    const s = buildAppShell('Roster - Create Batch Modal', 'Shift Roster', 'Roster Dashboard', 'Shift Roster / Create Batch');
    addPageHeader(s.content, 'Roster Dashboard', 'Create a new shift roster batch');
    addKpiRow(s.content, [{ label: 'Total Shifts', value: '36' }, { label: 'Published Batches', value: '8', color: COLORS.auroraTeal }]);
    addModalOverlay(s.root, 'Create Roster Batch', [
      { label: 'Batch Name', value: 'Week 1 — Main Arena Morning Shifts' },
      { label: 'Event', value: 'World Athletics 2026' },
      { label: 'Date Range', value: '15 Aug 2026 – 22 Aug 2026' },
    ], 'Create Batch', 'Roster - Roster Batches');
    return s.root;
  });

  screens.push(function () {
    const s = buildAppShell('Roster - Roster Batches', 'Shift Roster', 'Roster Batches', 'Shift Roster / Batches');
    addPageHeader(s.content, 'Roster Batches', 'Manage shift roster batches', [{ label: '+ New Batch', variant: 'primary' }]);
    addDataTableCard(s.content, 'Batches', ['Batch ID', 'Batch Name', 'Shifts', 'Created', 'Status', 'Actions'], [
      ['BAT-01', 'Athletics Opening Week', '16', '18 Jul 2026', { badge: 'Published' }, { btn: 'View', variant: 'ghost' }],
      ['BAT-02', 'Aquatics Finals', '8', '21 Jul 2026', { badge: 'Draft' }, { btn: 'Publish', variant: 'accent' }],
    ]);
    return s.root;
  });

  screens.push(function () {
    const s = buildAppShell('Roster - Roster Grid', 'Shift Roster', 'Roster Grid', 'Shift Roster / Grid');
    addPageHeader(s.content, 'Roster Grid', 'Volunteer shift matrix', [{ label: 'Publish Grid', variant: 'accent' }]);
    addDataTableCard(s.content, 'Shift Matrix — World Athletics 2026', ['Volunteer', '15 Aug (AM)', '15 Aug (PM)', '16 Aug (AM)', '16 Aug (PM)'], [
      ['Arjun Kumar', { badge: 'Assigned' }, '—', { badge: 'Assigned' }, '—'],
      ['Rahul Verma', '—', { badge: 'Assigned' }, '—', { badge: 'Assigned' }],
      ['Priya Desai', { badge: 'Assigned' }, { badge: 'Assigned' }, '—', '—'],
    ]);
    return s.root;
  });

  screens.push(function () {
    const s = buildAppShell('Roster - Reports', 'Shift Roster', 'Reports', 'Shift Roster / Reports');
    addPageHeader(s.content, 'Roster Reports', 'Shift-hour utilization and under-staffed alerts');
    addKpiRow(s.content, [
      { label: 'Avg Coverage', value: '87%', color: COLORS.auroraTeal },
      { label: 'Total Shift-Hours', value: '1,248' },
      { label: 'Under-staffed Shifts', value: '11', color: COLORS.amber },
    ]);
    return s.root;
  });

  // 32-40. Attendance (9 routes)
  screens.push(function () {
    const s = buildAppShell('Attendance - Attendance Flow', 'Attendance', 'Attendance Flow', 'Attendance / Flow');
    addPageHeader(s.content, 'Attendance Flow', 'How a published shift roster becomes a completed attendance record');
    addKpiRow(s.content, [
      { label: '1. Published Roster', value: 'Batch Ready', color: COLORS.electricIndigo },
      { label: '2. Session Open', value: 'QR / Check-in', color: COLORS.skyBlue },
      { label: '3. Supervisor Verify', value: 'Mark & Lock', color: COLORS.auroraTeal },
      { label: '4. Payout Sync', value: 'Stipend Calc', color: COLORS.softViolet },
    ]);
    return s.root;
  });

  screens.push(function () {
    const s = buildAppShell('Attendance - Dashboard', 'Attendance', 'Attendance Dashboard', 'Attendance / Dashboard');
    addPageHeader(s.content, 'Attendance Dashboard', 'Real-time session attendance metrics');
    addKpiRow(s.content, [
      { label: 'Total Sessions', value: '18' },
      { label: 'Present', value: '596', color: COLORS.auroraTeal, sub: 'of 755 scheduled' },
      { label: 'Absent', value: '85', color: COLORS.coralRed },
      { label: 'Late Check-ins', value: '74', color: COLORS.amber },
    ]);
    addDataTableCard(s.content, 'Role-wise Attendance', ['Requirement (Role)', 'Present', 'Late', 'Absent', 'Attendance %'], [
      ['Field Marshal', '210', '18', '12', '95%'],
      ['Registration Desk', '145', '22', '15', '91%'],
    ]);
    return s.root;
  });

  screens.push(function () {
    const s = buildAppShell('Attendance - Sessions', 'Attendance', 'Sessions', 'Attendance / Sessions');
    addPageHeader(s.content, 'Attendance Sessions', 'Active and scheduled check-in sessions', [{ label: '+ Open Session', variant: 'primary' }]);
    addDataTableCard(s.content, 'Sessions', ['Session ID', 'Event', 'Shift', 'Check-ins', 'Status'], [
      ['SES-01', 'World Athletics 2026', 'Morning · 06:00–14:00', '184 / 200', { badge: 'Live' }],
      ['SES-02', 'National Swimming Open', 'Afternoon · 14:00–22:00', '0 / 90', { badge: 'Scheduled' }],
    ]);
    return s.root;
  });

  screens.push(function () {
    const s = buildAppShell('Attendance - Self Check-in', 'Attendance', 'Self Check-in', 'Attendance / Self Check-in');
    addPageHeader(s.content, 'Self Check-in', 'Volunteer QR & badge self-service kiosk');
    addFormCard(s.content, 'Check-in Kiosk', [
      { label: 'Event', placeholder: 'World Athletics 2026' },
      { label: 'Session', placeholder: 'Morning Shift · Main Arena' },
      { label: 'Volunteer ID / QR Code', placeholder: 'Scan or enter VLN-XXX' },
      { label: 'Gate / Checkpoint', placeholder: 'Gate A — North Entrance' },
    ], [{ label: 'Check In Now', variant: 'accent' }]);
    return s.root;
  });

  screens.push(function () {
    const s = buildAppShell('Attendance - Live Check-in', 'Attendance', 'Live Check-in', 'Attendance / Live Check-in');
    addPageHeader(s.content, 'Live Check-in', 'Operator check-in terminal');
    addFilterBar(s.content, ['World Athletics 2026', 'Morning Shift'], false);
    addDataTableCard(s.content, 'Awaiting Check-in', ['Volunteer', 'ID', 'Role', 'Status', 'Action'], [
      ['Arjun Kumar', 'VLN-001', 'Marshal', { badge: 'Scheduled' }, { btn: 'Check In', variant: 'accent' }],
      ['Sneha Mehta', 'VLN-002', 'Registration', { badge: 'Scheduled' }, { btn: 'Check In', variant: 'accent' }],
    ]);
    return s.root;
  });

  screens.push(function () {
    const s = buildAppShell('Attendance - Live Check-out', 'Attendance', 'Live Check-out', 'Attendance / Live Check-out');
    addPageHeader(s.content, 'Live Check-out', 'Operator check-out terminal');
    addFilterBar(s.content, ['World Athletics 2026', 'Morning Shift'], false);
    addDataTableCard(s.content, 'Currently Checked In', ['Volunteer', 'ID', 'Check-in Time', 'Status', 'Action'], [
      ['Arjun Kumar', 'VLN-001', '05:54 AM', { badge: 'Present' }, { btn: 'Check Out', variant: 'navy' }],
      ['Rahul Verma', 'VLN-003', '06:02 AM', { badge: 'Present' }, { btn: 'Check Out', variant: 'navy' }],
    ]);
    return s.root;
  });

  screens.push(function () {
    const s = buildAppShell('Attendance - Supervisor Marking', 'Attendance', 'Supervisor Marking', 'Attendance / Supervisor Marking');
    addPageHeader(s.content, 'Supervisor Marking', 'Mark attendance for your assigned volunteers', [{ label: 'Save Attendance', variant: 'primary' }]);
    addDataTableCard(s.content, 'Assigned Volunteers', ['Volunteer', 'Role', 'Check-in', 'Status', 'Mark'], [
      ['Arjun Kumar', 'Marshal', '05:54 AM', { badge: 'Present' }, { btn: 'Present', variant: 'accent' }],
      ['Vikram Rao', 'Logistics', '06:28 AM', { badge: 'Late' }, { btn: 'Late', variant: 'ghost' }],
      ['Karan Patel', 'Media', '—', { badge: 'Absent' }, { btn: 'Absent', variant: 'ghost' }],
    ]);
    return s.root;
  });

  screens.push(function () {
    const s = buildAppShell('Attendance - Attendance List', 'Attendance', 'Attendance List', 'Attendance / Attendance List');
    addPageHeader(s.content, 'Attendance List', 'Complete attendance log across all sessions');
    addFilterBar(s.content, ['All Events', 'All Statuses'], true);
    addDataTableCard(s.content, null, ['Volunteer', 'Event', 'Session', 'In / Out', 'Status'], [
      ['Arjun Kumar', 'World Athletics', 'Morning', '05:54 – 14:05', { badge: 'Present' }],
      ['Vikram Rao', 'World Athletics', 'Morning', '06:28 – 14:00', { badge: 'Late' }],
    ], { pagination: '755' });
    return s.root;
  });

  screens.push(function () {
    const s = buildAppShell('Attendance - Reports', 'Attendance', 'Reports', 'Attendance / Reports');
    addPageHeader(s.content, 'Attendance Reports', 'Punctuality and hours worked summary', [{ label: 'Export CSV', variant: 'ghost' }]);
    addKpiRow(s.content, [
      { label: 'Overall Attendance', value: '88.7%', color: COLORS.auroraTeal },
      { label: 'Total Hours Logged', value: '4,768 hrs', color: COLORS.electricIndigo },
      { label: 'No-Show Rate', value: '11.3%', color: COLORS.coralRed },
    ]);
    return s.root;
  });

  // 41-47. Payment & Rewards (7 routes)
  [
    { name: 'Payments - Stipend Rules', title: 'Stipend Rules', sub: 'Configure base daily stipends by role', cols: ['Rule ID', 'Role', 'Rate / Shift', 'Status'], rows: [['STR-01', 'Field Marshal', '₹800', { badge: 'Active' }], ['STR-02', 'Medical Support', '₹1,200', { badge: 'Active' }]] },
    { name: 'Payments - Allowance Types', title: 'Allowance Types', sub: 'Meal, travel, and uniform allowances', cols: ['Code', 'Allowance Type', 'Default Cap', 'Status'], rows: [['ALW-TRV', 'Travel Reimbursement', '₹300 / day', { badge: 'Active' }], ['ALW-MEL', 'Meal Voucher', '₹200 / shift', { badge: 'Active' }]] },
    { name: 'Payments - Allowance Rules', title: 'Allowance Rules', sub: 'Eligibility rules for volunteer allowances', cols: ['Rule Name', 'Condition', 'Amount', 'Status'], rows: [['Night Shift Travel', 'Shift ends after 21:00', '₹300', { badge: 'Active' }], ['Full-Day Meal', 'Duration >= 8 hrs', '₹250', { badge: 'Active' }]] },
    { name: 'Payments - Payout Batches', title: 'Payout Batches', sub: 'Review and release volunteer payout batches', cols: ['Batch ID', 'Event', 'Volunteers', 'Total Amount', 'Status'], rows: [['PAY-2026-07', 'World Athletics', '420', '₹4,12,000', { badge: 'Processing' }], ['PAY-2026-06', 'City Marathon', '310', '₹2,85,000', { badge: 'Paid' }]] },
    { name: 'Payments - Payment History', title: 'Payment History', sub: 'Individual volunteer disbursement ledger', cols: ['Txn ID', 'Volunteer', 'Amount', 'Date', 'Status'], rows: [['TXN-9981', 'Arjun Kumar', '₹2,400', '22 Jul 2026', { badge: 'Paid' }], ['TXN-9982', 'Priya Desai', '₹1,600', '22 Jul 2026', { badge: 'Paid' }]] },
    { name: 'Payments - TDS Certificates', title: 'TDS Certificates', sub: 'Tax deduction certificates for volunteers', cols: ['Cert No.', 'Volunteer', 'FY', 'TDS Deducted', 'Status'], rows: [['TDS-26-01', 'Arjun Kumar', '2025–26', '₹480', { badge: 'Generated' }], ['TDS-26-02', 'Rahul Verma', '2025–26', '₹320', { badge: 'Generated' }]] },
  ].forEach(function (p) {
    screens.push(function () {
      const s = buildAppShell(p.name, 'Payment & Rewards', p.title, 'Payment & Rewards / ' + p.title);
      addPageHeader(s.content, p.title, p.sub, [{ label: '+ Add New', variant: 'primary' }]);
      addDataTableCard(s.content, null, p.cols, p.rows);
      return s.root;
    });
  });

  screens.push(function () {
    const s = buildAppShell('Payments - Gateway Settings', 'Payment & Rewards', 'Gateway Settings', 'Payment & Rewards / Gateway Settings');
    addPageHeader(s.content, 'Gateway Settings', 'Configure Razorpay / NEFT payout integration');
    addFormCard(s.content, 'Payment Gateway Configuration', [
      { label: 'Provider', placeholder: 'RazorpayX Payouts' },
      { label: 'Environment', placeholder: 'Production (Live)' },
      { label: 'API Key ID', placeholder: 'rzp_live_xxxxxxxxxxxx' },
      { label: 'Settlement Account', placeholder: 'HDFC **** 4491' },
    ], [{ label: 'Test Connection', variant: 'ghost' }, { label: 'Save Settings', variant: 'primary' }]);
    return s.root;
  });

  // 48-49. Communications (2 routes)
  screens.push(function () {
    const s = buildAppShell('Communications - Send Messages', 'Communications', 'Send Messages', 'Communications / Send Messages');
    addPageHeader(s.content, 'Send Messages', 'Communicate with volunteers via Email, SMS, or WhatsApp');
    addFormCard(s.content, 'Compose Broadcast', [
      { label: 'Channel', placeholder: 'Email / SMS / WhatsApp' },
      { label: 'Target Audience', placeholder: 'All Verified Volunteers (World Athletics)' },
      { label: 'Subject', placeholder: 'Shift reporting instructions for Aug 15' },
      { label: 'Schedule Send', placeholder: 'Send Immediately' },
      { label: 'Message Body', placeholder: 'Dear Volunteer, please report to Gate A 30 mins prior...', multiline: true },
    ], [{ label: 'Save Draft', variant: 'ghost' }, { label: 'Send Message', variant: 'primary' }]);
    return s.root;
  });

  screens.push(function () {
    const s = buildAppShell('Communications - Sent Messages', 'Communications', 'Sent Messages', 'Communications / Sent Messages');
    addPageHeader(s.content, 'Sent Messages', 'Delivery status of past broadcasts');
    addDataTableCard(s.content, 'Broadcast Log', ['Subject', 'Channel', 'Recipients', 'Sent On', 'Status'], [
      ['Shift Reporting Instructions', 'WhatsApp', '480', '22 Jul 2026', { badge: 'Sent' }],
      ['Document Verification Reminder', 'Email', '189', '20 Jul 2026', { badge: 'Sent' }],
    ]);
    return s.root;
  });

  // 50. Reports & Analytics
  screens.push(function () {
    const s = buildAppShell('Reports - Event-wise Vol. Attendance', 'Reports & Analytics', 'Reports & Analytics', 'Reports / Volunteer Attendance');
    addPageHeader(s.content, 'Event-wise Volunteer Attendance', 'Cross-event attendance and reliability analytics', [{ label: 'Export PDF', variant: 'ghost' }]);
    addKpiRow(s.content, [
      { label: 'Avg Attendance', value: '91.2%', color: COLORS.auroraTeal },
      { label: 'Total Shifts', value: '1,420' },
      { label: 'Top Event', value: 'World Athletics', color: COLORS.electricIndigo },
    ]);
    addDataTableCard(s.content, 'Event Breakdown', ['Event', 'Scheduled', 'Present', 'Late', 'Absent', 'Rate'], [
      ['World Athletics 2026', '520', '470', '28', '22', '95.7%'],
      ['National Swimming Open', '180', '152', '12', '16', '91.1%'],
    ]);
    return s.root;
  });

  // 51-55. Administration (5 routes)
  [
    { name: 'Admin - Users', title: 'Users', sub: 'System user accounts', btn: '+ Invite User', cols: ['User', 'Role', 'Last Login', 'Status', 'Actions'], rows: [['Super Admin', 'Super Admin', 'Just now', { badge: 'Active' }, { btn: 'Edit', variant: 'ghost' }], ['Riya Sharma', 'Roster Manager', '2 hrs ago', { badge: 'Active' }, { btn: 'Edit', variant: 'ghost' }]] },
    { name: 'Admin - Master Data', title: 'Master Data', sub: 'Manage lookup tables and reference data', btn: '+ Add Entry', cols: ['Category', 'Code', 'Label', 'Status'], rows: [['Zone', 'ZN-N', 'North Zone', { badge: 'Active' }], ['Skill', 'SK-FA', 'First Aid Certified', { badge: 'Active' }]] },
    { name: 'Admin - Roles', title: 'Roles', sub: 'System role definitions', btn: '+ Add Role', cols: ['ID', 'Role Name', 'Users', 'Permissions', 'Status'], rows: [['ROL-01', 'Super Admin', '2', 'All Modules', { badge: 'Active' }], ['ROL-02', 'Roster Manager', '6', 'Roster, Attendance', { badge: 'Active' }]] },
    { name: 'Admin - Permissions', title: 'Permissions', sub: 'Module-level permission definitions', btn: 'Save Changes', cols: ['Module', 'View', 'Create', 'Edit', 'Delete'], rows: [['Volunteers', { badge: 'Active' }, { badge: 'Active' }, { badge: 'Active' }, { badge: 'Active' }], ['Payments', { badge: 'Active' }, { badge: 'Active' }, { badge: 'Closed' }, { badge: 'Closed' }]] },
    { name: 'Admin - Role Permissions', title: 'Role Permissions', sub: 'Assign permissions per role', btn: 'Save Changes', cols: ['Module', 'Assigned Role', 'Access Level', 'Status'], rows: [['Volunteer Management', 'Super Admin', 'Full Access', { badge: 'Active' }], ['Shift Roster', 'Roster Manager', 'Read & Write', { badge: 'Active' }]] },
  ].forEach(function (a) {
    screens.push(function () {
      const s = buildAppShell(a.name, 'Administration', a.title, 'Administration / ' + a.title);
      addPageHeader(s.content, a.title, a.sub, [{ label: a.btn, variant: 'primary' }]);
      addDataTableCard(s.content, null, a.cols, a.rows);
      return s.root;
    });
  });

  // 56-58. Help & Support (3 routes)
  screens.push(function () {
    const s = buildAppShell('Help - Help Centre', 'Help & Support', 'Help Centre', 'Help & Support / Help Centre');
    addPageHeader(s.content, 'Help Centre', 'FAQs, troubleshooting, and support tickets');
    addKpiRow(s.content, [
      { label: 'Getting Started', value: '12 Guides', color: COLORS.electricIndigo },
      { label: 'Roster & Shifts', value: '8 Guides', color: COLORS.auroraTeal },
      { label: 'Payouts & TDS', value: '6 Guides', color: COLORS.softViolet },
    ]);
    return s.root;
  });

  screens.push(function () {
    const s = buildAppShell('Help - User Flows', 'Help & Support', 'User Flows', 'Help & Support / User Flows');
    addPageHeader(s.content, 'User Flows', 'End-to-end operational workflows');
    addStepper(s.content, ['Register Volunteer', 'Verify Docs', 'Assign to Event', 'Publish Roster', 'Mark Attendance', 'Release Payout'], 5);
    return s.root;
  });

  screens.push(function () {
    const s = buildAppShell('Help - User Manual', 'Help & Support', 'User Manual', 'Help & Support / User Manual');
    addPageHeader(s.content, 'User Manual', 'Comprehensive documentation for Kridanex VMS');
    addDataTableCard(s.content, 'Documentation Chapters', ['Chapter', 'Topic', 'Last Updated', 'Action'], [
      ['01', 'Volunteer Onboarding & Verification', 'Jul 2026', { btn: 'Read', variant: 'ghost' }],
      ['02', 'Event Requirement Planning & Rostering', 'Jul 2026', { btn: 'Read', variant: 'ghost' }],
      ['03', 'Attendance & Stipend Payouts', 'Jul 2026', { btn: 'Read', variant: 'ghost' }],
    ]);
    return s.root;
  });

  // 3. Place all frames side-by-side horizontally with a 100px gap
  const FRAME_WIDTH = 1440;
  const GAP = 100;
  const generatedFrames = [];
  const frameByName = {};
  let currentX = 0;

  for (let i = 0; i < screens.length; i++) {
    const frame = screens[i]();
    if (frame.height < 900) {
      frame.resize(FRAME_WIDTH, 900);
    }
    frame.x = currentX;
    frame.y = 0;
    figma.currentPage.appendChild(frame);
    generatedFrames.push(frame);
    frameByName[frame.name] = frame;
    currentX += FRAME_WIDTH + GAP;
  }

  // 4. Wire up Figma Prototype interactions and starting flow point
  await applyAllLinks(frameByName);
  if (frameByName['Dashboard']) {
    figma.currentPage.flowStartingPoints = [
      { nodeId: frameByName['Dashboard'].id, name: 'Kridanex VMS Prototype' },
    ];
  }

  // 5. Zoom out to show all generated frames and close plugin
  figma.viewport.scrollAndZoomIntoView(generatedFrames);
  figma.closePlugin('Generated ' + generatedFrames.length + ' interactive Kridanex VMS screens.');
})().catch(function (err) {
  figma.notify('Plugin error: ' + (err && err.message ? err.message : String(err)));
  figma.closePlugin();
});
