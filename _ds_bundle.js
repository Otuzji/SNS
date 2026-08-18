/* @ds-bundle: {"format":4,"namespace":"SuperiorNitrogenServiceDesignSystem_483eb9","components":[{"name":"Logo","sourcePath":"components/brand/Logo.jsx"},{"name":"SectionHeading","sourcePath":"components/brand/SectionHeading.jsx"},{"name":"ServiceCard","sourcePath":"components/brand/ServiceCard.jsx"},{"name":"StatBlock","sourcePath":"components/brand/StatBlock.jsx"},{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"Icon","sourcePath":"components/core/Icon.jsx"},{"name":"IconButton","sourcePath":"components/core/IconButton.jsx"},{"name":"Tag","sourcePath":"components/core/Tag.jsx"},{"name":"Alert","sourcePath":"components/feedback/Alert.jsx"},{"name":"Dialog","sourcePath":"components/feedback/Dialog.jsx"},{"name":"Toast","sourcePath":"components/feedback/Toast.jsx"},{"name":"Tooltip","sourcePath":"components/feedback/Tooltip.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"Field","sourcePath":"components/forms/Field.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Radio","sourcePath":"components/forms/Radio.jsx"},{"name":"RadioGroup","sourcePath":"components/forms/Radio.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"},{"name":"Textarea","sourcePath":"components/forms/Textarea.jsx"},{"name":"Breadcrumbs","sourcePath":"components/navigation/Breadcrumbs.jsx"},{"name":"Tabs","sourcePath":"components/navigation/Tabs.jsx"}],"sourceHashes":{"components/brand/Logo.jsx":"1173d8151110","components/brand/SectionHeading.jsx":"484c5b46fdae","components/brand/ServiceCard.jsx":"2dc6f673d73e","components/brand/StatBlock.jsx":"f812e983b193","components/core/Badge.jsx":"aec82a9b7948","components/core/Button.jsx":"eb43fef9a23d","components/core/Card.jsx":"3e678dfedd7b","components/core/Icon.jsx":"ed14a5eb7283","components/core/IconButton.jsx":"119ad256955d","components/core/Tag.jsx":"f868a5fac4e7","components/feedback/Alert.jsx":"5a91fa355f22","components/feedback/Dialog.jsx":"d5697448ea9c","components/feedback/Toast.jsx":"5a2cacc95b9d","components/feedback/Tooltip.jsx":"74b228c94f85","components/forms/Checkbox.jsx":"ee8d38e03598","components/forms/Field.jsx":"ec1caa946d28","components/forms/Input.jsx":"287c48066041","components/forms/Radio.jsx":"e84f7611f809","components/forms/Select.jsx":"715b0052c217","components/forms/Switch.jsx":"c41cadbdb77d","components/forms/Textarea.jsx":"86f885e1d0d7","components/navigation/Breadcrumbs.jsx":"6c6d75a861f9","components/navigation/Tabs.jsx":"31da28bb2e9d","ui_kits/website/ContactSection.jsx":"c3e1735f54ed","ui_kits/website/LandingSections.jsx":"8bae09a1e880","ui_kits/website/SiteChrome.jsx":"45767128de90","ui_kits/website/copy.js":"75d439dc723c"},"inlinedExternals":[],"unexposedExports":[{"name":"controlStyle","sourcePath":"components/forms/Input.jsx"}]} */

(() => {

const __ds_ns = (window.SuperiorNitrogenServiceDesignSystem_483eb9 = window.SuperiorNitrogenServiceDesignSystem_483eb9 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/brand/Logo.jsx
try { (() => {
const files = {
  navy: 'logo-navy.png',
  white: 'logo-white.png',
  black: 'logo-black.png',
  grey: 'logo-grey.png'
};
const markFiles = {
  navy: 'mark-navy.png',
  white: 'mark-white.png',
  black: 'mark-black.png',
  grey: 'mark-grey.png'
};
function logoBase() {
  if (typeof document === 'undefined') return 'assets/logos/';
  return document.documentElement.getAttribute('data-sns-logo-base') || 'assets/logos/';
}

/** The SNS lockup. `variant="mark"` is the SNS monogram without the wordmark. */
function Logo({
  variant = 'lockup',
  color = 'navy',
  height = 44,
  style,
  ...rest
}) {
  const file = (variant === 'mark' ? markFiles : files)[color] || files.navy;
  return React.createElement('img', {
    src: logoBase() + file,
    alt: 'Superior Nitrogen Service',
    style: {
      height,
      width: 'auto',
      display: 'block',
      ...style
    },
    ...rest
  });
}
Object.assign(__ds_scope, { Logo });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Logo.jsx", error: String((e && e.message) || e) }); }

// components/brand/SectionHeading.jsx
try { (() => {
/** Eyebrow + heading + optional lede. The eyebrow is the brand's signature device. */
function SectionHeading({
  eyebrow,
  title,
  lede,
  align = 'left',
  onDark = false,
  size = 'h2',
  style,
  ...rest
}) {
  const fs = {
    h1: 'var(--fs-h1)',
    h2: 'var(--fs-h2)',
    display: 'var(--fs-display-2)'
  }[size] || 'var(--fs-h2)';
  return React.createElement('div', {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-3)',
      textAlign: align,
      alignItems: align === 'center' ? 'center' : 'flex-start',
      maxWidth: align === 'center' ? '720px' : undefined,
      margin: align === 'center' ? '0 auto' : undefined,
      ...style
    },
    ...rest
  }, eyebrow ? React.createElement('span', {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 'var(--fs-eyebrow)',
      letterSpacing: 'var(--ls-eyebrow)',
      textTransform: 'uppercase',
      fontWeight: 'var(--fw-bold)',
      color: onDark ? 'var(--orange-500)' : 'var(--orange-600)'
    }
  }, eyebrow) : null, React.createElement('h2', {
    style: {
      fontSize: fs,
      lineHeight: 'var(--lh-h2)',
      letterSpacing: 'var(--ls-h2)',
      fontWeight: 'var(--fw-bold)',
      color: onDark ? 'var(--white)' : 'var(--text-strong)',
      margin: 0
    }
  }, title), lede ? React.createElement('p', {
    style: {
      fontSize: 'var(--fs-body-lg)',
      lineHeight: 'var(--lh-body-lg)',
      color: onDark ? 'var(--text-inverse-muted)' : 'var(--text-body)',
      maxWidth: 'var(--text-measure)'
    }
  }, lede) : null);
}
Object.assign(__ds_scope, { SectionHeading });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/SectionHeading.jsx", error: String((e && e.message) || e) }); }

// components/brand/StatBlock.jsx
try { (() => {
/** A single figure with label — crew counts, years in service, pressure ratings. */
function StatBlock({
  value,
  unit,
  label,
  onDark = false,
  style,
  ...rest
}) {
  return React.createElement('div', {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-2)',
      borderLeft: 'var(--rule-accent) solid var(--orange-600)',
      paddingLeft: 'var(--space-4)',
      ...style
    },
    ...rest
  }, React.createElement('div', {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 'var(--space-1)',
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--fw-black)',
      fontSize: 'var(--fs-display-2)',
      lineHeight: 1,
      letterSpacing: 'var(--ls-display-2)',
      color: onDark ? 'var(--white)' : 'var(--navy-900)'
    }
  }, value, unit ? React.createElement('span', {
    style: {
      fontSize: 'var(--fs-h3)',
      fontWeight: 'var(--fw-bold)',
      color: onDark ? 'var(--orange-500)' : 'var(--orange-600)'
    }
  }, unit) : null), React.createElement('div', {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 'var(--fs-eyebrow)',
      letterSpacing: 'var(--ls-eyebrow)',
      textTransform: 'uppercase',
      fontWeight: 'var(--fw-semibold)',
      color: onDark ? 'var(--text-inverse-muted)' : 'var(--text-muted)'
    }
  }, label));
}
Object.assign(__ds_scope, { StatBlock });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/StatBlock.jsx", error: String((e && e.message) || e) }); }

// components/core/Badge.jsx
try { (() => {
const tones = {
  neutral: {
    background: 'var(--steel-100)',
    color: 'var(--steel-700)'
  },
  brand: {
    background: 'var(--navy-100)',
    color: 'var(--navy-800)'
  },
  accent: {
    background: 'var(--orange-100)',
    color: 'var(--orange-700)'
  },
  ok: {
    background: 'var(--status-ok-bg)',
    color: 'var(--status-ok-fg)'
  },
  warn: {
    background: 'var(--status-warn-bg)',
    color: 'var(--status-warn-fg)'
  },
  danger: {
    background: 'var(--status-danger-bg)',
    color: 'var(--status-danger-fg)'
  },
  info: {
    background: 'var(--status-info-bg)',
    color: 'var(--status-info-fg)'
  },
  onDark: {
    background: 'rgba(255,255,255,.14)',
    color: 'var(--white)'
  }
};

/** Pill status chip. Use for crew availability, certification state, job status. */
function Badge({
  tone = 'neutral',
  dot = false,
  children,
  style,
  ...rest
}) {
  return React.createElement('span', {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 'var(--space-2)',
      height: 24,
      padding: '0 var(--space-3)',
      borderRadius: 'var(--radius-pill)',
      fontFamily: 'var(--font-display)',
      fontSize: '11px',
      fontWeight: 'var(--fw-bold)',
      letterSpacing: '.08em',
      textTransform: 'uppercase',
      ...(tones[tone] || tones.neutral),
      ...style
    },
    ...rest
  }, dot ? React.createElement('span', {
    style: {
      width: 6,
      height: 6,
      borderRadius: 'var(--radius-pill)',
      background: 'currentColor'
    }
  }) : null, children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
const base = {
  fontFamily: 'var(--font-display)',
  fontWeight: 'var(--fw-bold)',
  letterSpacing: '.06em',
  textTransform: 'uppercase',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 'var(--space-2)',
  border: 'var(--border-width-thick) solid transparent',
  borderRadius: 'var(--radius-md)',
  cursor: 'pointer',
  transition: 'var(--transition-control),transform var(--dur-instant) var(--ease-standard)',
  textDecoration: 'none',
  whiteSpace: 'nowrap'
};
const sizes = {
  sm: {
    height: 'var(--control-h-sm)',
    padding: '0 var(--space-4)',
    fontSize: '12px'
  },
  md: {
    height: 'var(--control-h-md)',
    padding: '0 var(--space-6)',
    fontSize: '13px'
  },
  lg: {
    height: 'var(--control-h-lg)',
    padding: '0 var(--space-8)',
    fontSize: '15px'
  }
};
const variants = {
  primary: {
    background: 'var(--orange-600)',
    color: 'var(--text-on-accent)',
    borderColor: 'var(--orange-600)'
  },
  secondary: {
    background: 'var(--navy-900)',
    color: 'var(--white)',
    borderColor: 'var(--navy-900)'
  },
  outline: {
    background: 'transparent',
    color: 'var(--navy-900)',
    borderColor: 'var(--steel-300)'
  },
  ghost: {
    background: 'transparent',
    color: 'var(--navy-900)',
    borderColor: 'transparent'
  },
  inverse: {
    background: 'var(--white)',
    color: 'var(--navy-900)',
    borderColor: 'var(--white)'
  },
  outlineInverse: {
    background: 'transparent',
    color: 'var(--white)',
    borderColor: 'rgba(255,255,255,.45)'
  }
};
const hovers = {
  primary: {
    background: 'var(--orange-700)',
    borderColor: 'var(--orange-700)'
  },
  secondary: {
    background: 'var(--navy-800)',
    borderColor: 'var(--navy-800)'
  },
  outline: {
    borderColor: 'var(--navy-900)',
    background: 'var(--steel-050)'
  },
  ghost: {
    background: 'var(--steel-100)'
  },
  inverse: {
    background: 'var(--steel-150)',
    borderColor: 'var(--steel-150)'
  },
  outlineInverse: {
    background: 'rgba(255,255,255,.12)',
    borderColor: 'var(--white)'
  }
};
function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  disabled = false,
  href,
  iconLeft,
  iconRight,
  children,
  style,
  onClick,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const [press, setPress] = React.useState(false);
  const Tag = href ? 'a' : 'button';
  const s = {
    ...base,
    ...(sizes[size] || sizes.md),
    ...(variants[variant] || variants.primary),
    ...(hover && !disabled ? hovers[variant] || hovers.primary : null),
    width: fullWidth ? '100%' : undefined,
    opacity: disabled ? .42 : 1,
    pointerEvents: disabled ? 'none' : undefined,
    transform: press ? 'var(--press-scale)' : 'none',
    ...style
  };
  return React.createElement(Tag, {
    href,
    onClick,
    disabled: href ? undefined : disabled,
    style: s,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => {
      setHover(false);
      setPress(false);
    },
    onMouseDown: () => setPress(true),
    onMouseUp: () => setPress(false),
    ...rest
  }, iconLeft, children, iconRight);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
const tones = {
  light: {
    background: 'var(--surface-card)',
    border: 'var(--border-width) solid var(--border-subtle)',
    color: 'var(--text-body)'
  },
  subtle: {
    background: 'var(--surface-subtle)',
    border: 'var(--border-width) solid var(--border-subtle)',
    color: 'var(--text-body)'
  },
  dark: {
    background: 'var(--surface-dark)',
    border: 'var(--border-width) solid rgba(255,255,255,.10)',
    color: 'var(--text-inverse-muted)'
  },
  charcoal: {
    background: 'var(--surface-charcoal)',
    border: 'var(--border-width) solid rgba(255,255,255,.10)',
    color: 'var(--text-inverse-muted)'
  }
};

/** Flat industrial card. `accentBar` draws the 3px orange rule across the top edge. */
function Card({
  tone = 'light',
  accentBar = false,
  padding = 'var(--space-6)',
  elevated = false,
  interactive = false,
  children,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  return React.createElement('div', {
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      borderRadius: 'var(--radius-lg)',
      padding,
      boxShadow: elevated ? 'var(--shadow-md)' : 'var(--shadow-none)',
      borderTop: accentBar ? 'var(--rule-accent) solid var(--orange-600)' : undefined,
      transition: 'box-shadow var(--dur-base) var(--ease-standard),transform var(--dur-base) var(--ease-standard)',
      ...(tones[tone] || tones.light),
      ...(interactive && hover ? {
        boxShadow: 'var(--shadow-lg)',
        transform: 'var(--hover-lift)'
      } : null),
      ...style
    },
    ...rest
  }, children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/Icon.jsx
try { (() => {
/** Resolves the icon directory: <html data-sns-icon-base="…"> or the default. */
function iconBase() {
  if (typeof document === 'undefined') return 'assets/icons/';
  return document.documentElement.getAttribute('data-sns-icon-base') || 'assets/icons/';
}
function Icon({
  name,
  size = 20,
  strokeWidth,
  color = 'currentColor',
  style,
  ...rest
}) {
  const url = `${iconBase()}${name}.svg`;
  const mask = {
    WebkitMaskImage: `url("${url}")`,
    maskImage: `url("${url}")`,
    WebkitMaskRepeat: 'no-repeat',
    maskRepeat: 'no-repeat',
    WebkitMaskPosition: 'center',
    maskPosition: 'center',
    WebkitMaskSize: 'contain',
    maskSize: 'contain'
  };
  return React.createElement('span', {
    'aria-hidden': 'true',
    'data-icon': name,
    style: {
      display: 'inline-block',
      flex: '0 0 auto',
      width: size,
      height: size,
      background: color,
      ...mask,
      ...style
    },
    ...rest
  });
}
Object.assign(__ds_scope, { Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Icon.jsx", error: String((e && e.message) || e) }); }

// components/brand/ServiceCard.jsx
try { (() => {
/** One capability with its icon, used in service grids across the site. */
function ServiceCard({
  icon = 'truck',
  title,
  children,
  onDark = false,
  href,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  return React.createElement(href ? 'a' : 'div', {
    href,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-4)',
      padding: 'var(--space-6)',
      background: onDark ? 'rgba(255,255,255,.05)' : 'var(--white)',
      border: `var(--border-width) solid ${onDark ? 'var(--border-dark)' : 'var(--border-subtle)'}`,
      borderTop: `var(--rule-accent) solid ${hover ? 'var(--orange-600)' : onDark ? 'rgba(255,255,255,.22)' : 'var(--steel-200)'}`,
      borderRadius: 'var(--radius-lg)',
      textDecoration: 'none',
      transition: 'var(--transition-control),transform var(--dur-base) var(--ease-standard)',
      transform: hover && href ? 'var(--hover-lift)' : 'none',
      ...style
    },
    ...rest
  }, React.createElement('span', {
    style: {
      width: 44,
      height: 44,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 'var(--radius-md)',
      background: onDark ? 'rgba(255,255,255,.08)' : 'var(--navy-050)'
    }
  }, React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 22,
    color: onDark ? 'var(--orange-500)' : 'var(--navy-900)'
  })), React.createElement('h4', {
    style: {
      fontSize: 'var(--fs-h4)',
      fontWeight: 'var(--fw-bold)',
      color: onDark ? 'var(--white)' : 'var(--text-strong)'
    }
  }, title), React.createElement('p', {
    style: {
      fontSize: 'var(--fs-body-sm)',
      lineHeight: 1.6,
      color: onDark ? 'var(--text-inverse-muted)' : 'var(--text-body)'
    }
  }, children));
}
Object.assign(__ds_scope, { ServiceCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/ServiceCard.jsx", error: String((e && e.message) || e) }); }

// components/core/IconButton.jsx
try { (() => {
const sizes = {
  sm: 34,
  md: 44,
  lg: 54
};
const variants = {
  solid: {
    background: 'var(--navy-900)',
    color: 'var(--white)',
    border: 'var(--border-width-thick) solid var(--navy-900)'
  },
  outline: {
    background: 'var(--white)',
    color: 'var(--navy-900)',
    border: 'var(--border-width-thick) solid var(--steel-200)'
  },
  ghost: {
    background: 'transparent',
    color: 'var(--navy-900)',
    border: 'var(--border-width-thick) solid transparent'
  },
  accent: {
    background: 'var(--orange-600)',
    color: 'var(--white)',
    border: 'var(--border-width-thick) solid var(--orange-600)'
  }
};
function IconButton({
  icon,
  label,
  variant = 'outline',
  size = 'md',
  disabled = false,
  onClick,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const px = sizes[size] || sizes.md;
  return React.createElement('button', {
    'aria-label': label,
    title: label,
    disabled,
    onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      width: px,
      height: px,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 'var(--radius-md)',
      cursor: 'pointer',
      transition: 'var(--transition-control)',
      opacity: disabled ? .42 : 1,
      ...(variants[variant] || variants.outline),
      ...(hover && !disabled ? {
        filter: 'brightness(.94)'
      } : null),
      ...style
    },
    ...rest
  }, React.createElement(__ds_scope.Icon, {
    name: icon,
    size: Math.round(px * .45)
  }));
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/core/Tag.jsx
try { (() => {
/** Square-cornered label for services, regions, equipment classes. */
function Tag({
  children,
  onRemove,
  tone = 'outline',
  style,
  ...rest
}) {
  const tones = {
    outline: {
      background: 'transparent',
      border: 'var(--border-width) solid var(--steel-200)',
      color: 'var(--text-body)'
    },
    solid: {
      background: 'var(--navy-900)',
      border: 'var(--border-width) solid var(--navy-900)',
      color: 'var(--white)'
    },
    onDark: {
      background: 'transparent',
      border: 'var(--border-width) solid rgba(255,255,255,.28)',
      color: 'var(--white)'
    }
  };
  return React.createElement('span', {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 'var(--space-2)',
      height: 28,
      padding: '0 var(--space-3)',
      borderRadius: 'var(--radius-sm)',
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--fs-caption)',
      fontWeight: 'var(--fw-semibold)',
      ...(tones[tone] || tones.outline),
      ...style
    },
    ...rest
  }, children, onRemove ? React.createElement('button', {
    onClick: onRemove,
    'aria-label': 'Remove',
    style: {
      all: 'unset',
      cursor: 'pointer',
      lineHeight: 1,
      fontSize: 14,
      opacity: .6
    }
  }, '\u00D7') : null);
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Tag.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Alert.jsx
try { (() => {
const tones = {
  info: {
    bg: 'var(--status-info-bg)',
    fg: 'var(--status-info-fg)',
    icon: 'info'
  },
  ok: {
    bg: 'var(--status-ok-bg)',
    fg: 'var(--status-ok-fg)',
    icon: 'circle-check-big'
  },
  warn: {
    bg: 'var(--status-warn-bg)',
    fg: 'var(--status-warn-fg)',
    icon: 'triangle-alert'
  },
  danger: {
    bg: 'var(--status-danger-bg)',
    fg: 'var(--status-danger-fg)',
    icon: 'triangle-alert'
  }
};

/** Inline banner for safety notices, form errors, dispatch advisories. */
function Alert({
  tone = 'info',
  title,
  children,
  onDismiss,
  style,
  ...rest
}) {
  const t = tones[tone] || tones.info;
  return React.createElement('div', {
    role: 'status',
    style: {
      display: 'flex',
      gap: 'var(--space-3)',
      padding: 'var(--space-4)',
      background: t.bg,
      borderLeft: `var(--rule-accent) solid ${t.fg}`,
      borderRadius: 'var(--radius-md)',
      ...style
    },
    ...rest
  }, React.createElement(__ds_scope.Icon, {
    name: t.icon,
    size: 20,
    color: t.fg,
    style: {
      marginTop: 1
    }
  }), React.createElement('div', {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-1)',
      flex: 1
    }
  }, title ? React.createElement('strong', {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 'var(--fs-body-sm)',
      fontWeight: 'var(--fw-bold)',
      color: t.fg
    }
  }, title) : null, children ? React.createElement('span', {
    style: {
      fontSize: 'var(--fs-body-sm)',
      color: 'var(--text-body)'
    }
  }, children) : null), onDismiss ? React.createElement('button', {
    onClick: onDismiss,
    'aria-label': 'Dismiss',
    style: {
      all: 'unset',
      cursor: 'pointer',
      color: t.fg,
      opacity: .7
    }
  }, React.createElement(__ds_scope.Icon, {
    name: 'x',
    size: 16,
    color: t.fg
  })) : null);
}
Object.assign(__ds_scope, { Alert });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Alert.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Dialog.jsx
try { (() => {
/** Modal panel. Square-ish corners, navy header rule, orange primary action. */
function Dialog({
  open = true,
  title,
  eyebrow,
  onClose,
  footer,
  width = 560,
  children,
  style,
  ...rest
}) {
  if (!open) return null;
  return React.createElement('div', {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'var(--overlay-backdrop)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 'var(--space-6)',
      zIndex: 60
    }
  }, React.createElement('div', {
    role: 'dialog',
    'aria-modal': 'true',
    style: {
      width,
      maxWidth: '100%',
      background: 'var(--white)',
      borderRadius: 'var(--radius-lg)',
      borderTop: 'var(--rule-accent) solid var(--orange-600)',
      boxShadow: 'var(--shadow-lg)',
      ...style
    },
    ...rest
  }, React.createElement('div', {
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: 'var(--space-4)',
      padding: 'var(--space-6)',
      borderBottom: 'var(--border-width) solid var(--border-subtle)'
    }
  }, React.createElement('div', {
    style: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-1)'
    }
  }, eyebrow ? React.createElement('span', {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 'var(--fs-eyebrow)',
      letterSpacing: 'var(--ls-eyebrow)',
      textTransform: 'uppercase',
      fontWeight: 'var(--fw-bold)',
      color: 'var(--orange-600)'
    }
  }, eyebrow) : null, React.createElement('h3', {
    style: {
      fontSize: 'var(--fs-h3)',
      fontWeight: 'var(--fw-bold)',
      color: 'var(--text-strong)'
    }
  }, title)), onClose ? React.createElement(__ds_scope.IconButton, {
    icon: 'x',
    label: 'Close',
    variant: 'ghost',
    size: 'sm',
    onClick: onClose
  }) : null), React.createElement('div', {
    style: {
      padding: 'var(--space-6)',
      fontSize: 'var(--fs-body)',
      color: 'var(--text-body)'
    }
  }, children), footer ? React.createElement('div', {
    style: {
      display: 'flex',
      justifyContent: 'flex-end',
      gap: 'var(--space-3)',
      padding: 'var(--space-5) var(--space-6)',
      borderTop: 'var(--border-width) solid var(--border-subtle)',
      background: 'var(--surface-subtle)',
      borderRadius: '0 0 var(--radius-lg) var(--radius-lg)'
    }
  }, footer) : null));
}
Object.assign(__ds_scope, { Dialog });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Dialog.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Toast.jsx
try { (() => {
/** Transient confirmation, bottom-right. Dark navy body, orange or green icon. */
function Toast({
  tone = 'ok',
  title,
  message,
  onDismiss,
  style,
  ...rest
}) {
  const fg = {
    ok: 'var(--green-100)',
    info: 'var(--blue-300)',
    warn: 'var(--orange-300)',
    danger: 'var(--red-100)'
  }[tone] || 'var(--green-100)';
  const icon = {
    ok: 'circle-check-big',
    info: 'info',
    warn: 'triangle-alert',
    danger: 'triangle-alert'
  }[tone] || 'circle-check-big';
  return React.createElement('div', {
    role: 'alert',
    style: {
      display: 'flex',
      gap: 'var(--space-3)',
      alignItems: 'flex-start',
      minWidth: 320,
      maxWidth: 420,
      padding: 'var(--space-4)',
      background: 'var(--navy-900)',
      borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-lg)',
      ...style
    },
    ...rest
  }, React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 20,
    color: fg,
    style: {
      marginTop: 1
    }
  }), React.createElement('div', {
    style: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-1)'
    }
  }, React.createElement('strong', {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 'var(--fs-body-sm)',
      color: 'var(--white)'
    }
  }, title), message ? React.createElement('span', {
    style: {
      fontSize: 'var(--fs-caption)',
      color: 'var(--text-inverse-muted)'
    }
  }, message) : null), onDismiss ? React.createElement('button', {
    onClick: onDismiss,
    'aria-label': 'Dismiss',
    style: {
      all: 'unset',
      cursor: 'pointer'
    }
  }, React.createElement(__ds_scope.Icon, {
    name: 'x',
    size: 16,
    color: 'rgba(255,255,255,.6)'
  })) : null);
}
Object.assign(__ds_scope, { Toast });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Toast.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Tooltip.jsx
try { (() => {
function Tooltip({
  label,
  placement = 'top',
  children,
  style,
  ...rest
}) {
  const [show, setShow] = React.useState(false);
  const pos = placement === 'bottom' ? {
    top: 'calc(100% + 8px)'
  } : placement === 'right' ? {
    left: 'calc(100% + 8px)',
    top: '50%',
    transform: 'translateY(-50%)'
  } : {
    bottom: 'calc(100% + 8px)'
  };
  return React.createElement('span', {
    onMouseEnter: () => setShow(true),
    onMouseLeave: () => setShow(false),
    style: {
      position: 'relative',
      display: 'inline-flex',
      ...style
    },
    ...rest
  }, children, show ? React.createElement('span', {
    role: 'tooltip',
    style: {
      position: 'absolute',
      left: placement === 'right' ? undefined : '50%',
      transform: placement === 'right' ? pos.transform : 'translateX(-50%)',
      ...pos,
      whiteSpace: 'nowrap',
      padding: '6px var(--space-3)',
      background: 'var(--steel-900)',
      color: 'var(--white)',
      fontSize: 'var(--fs-caption)',
      fontFamily: 'var(--font-body)',
      borderRadius: 'var(--radius-md)',
      boxShadow: 'var(--shadow-md)',
      zIndex: 40
    }
  }, label) : null);
}
Object.assign(__ds_scope, { Tooltip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Tooltip.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function Checkbox({
  label,
  checked,
  defaultChecked,
  onChange,
  disabled = false,
  style,
  ...rest
}) {
  const [on, setOn] = React.useState(defaultChecked || false);
  const isOn = checked !== undefined ? checked : on;
  const toggle = () => {
    if (disabled) return;
    const v = !isOn;
    if (checked === undefined) setOn(v);
    onChange && onChange(v);
  };
  return React.createElement('label', {
    onClick: toggle,
    style: {
      display: 'inline-flex',
      alignItems: 'flex-start',
      gap: 'var(--space-3)',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? .5 : 1,
      ...style
    },
    ...rest
  }, React.createElement('span', {
    role: 'checkbox',
    'aria-checked': isOn,
    style: {
      flex: '0 0 auto',
      width: 20,
      height: 20,
      marginTop: 1,
      borderRadius: 'var(--radius-sm)',
      border: `var(--border-width-thick) solid ${isOn ? 'var(--navy-900)' : 'var(--steel-300)'}`,
      background: isOn ? 'var(--navy-900)' : 'var(--white)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'var(--transition-control)'
    }
  }, isOn ? React.createElement('span', {
    style: {
      width: 10,
      height: 5,
      borderLeft: '2px solid var(--white)',
      borderBottom: '2px solid var(--white)',
      transform: 'rotate(-45deg) translate(1px,-1px)'
    }
  }) : null), label ? React.createElement('span', {
    style: {
      fontSize: 'var(--fs-body-sm)',
      color: 'var(--text-body)',
      lineHeight: 1.4
    }
  }, label) : null);
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/Field.jsx
try { (() => {
const labelStyle = {
  fontFamily: 'var(--font-display)',
  fontSize: 'var(--fs-label)',
  fontWeight: 'var(--fw-semibold)',
  letterSpacing: 'var(--ls-label)',
  color: 'var(--text-strong)'
};

/** Label + control + hint/error wrapper used by every form control in this system. */
function Field({
  label,
  hint,
  error,
  required = false,
  htmlFor,
  children,
  style,
  ...rest
}) {
  return React.createElement('div', {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-2)',
      minWidth: 0,
      ...style
    },
    ...rest
  }, label ? React.createElement('label', {
    htmlFor,
    style: labelStyle
  }, label, required ? React.createElement('span', {
    style: {
      color: 'var(--orange-600)'
    }
  }, ' *') : null) : null, children, error ? React.createElement('span', {
    style: {
      fontSize: 'var(--fs-caption)',
      color: 'var(--status-danger-fg)',
      fontWeight: 'var(--fw-semibold)'
    }
  }, error) : hint ? React.createElement('span', {
    style: {
      fontSize: 'var(--fs-caption)',
      color: 'var(--text-muted)'
    }
  }, hint) : null);
}
Object.assign(__ds_scope, { Field });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Field.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
const controlStyle = (invalid, focus) => ({
  width: '100%',
  minWidth: 0,
  maxWidth: '100%',
  height: 'var(--control-h-md)',
  padding: '0 var(--space-4)',
  fontFamily: 'var(--font-body)',
  fontSize: 'var(--fs-body)',
  color: 'var(--text-strong)',
  background: 'var(--white)',
  border: `var(--border-width) solid ${invalid ? 'var(--status-danger-fg)' : focus ? 'var(--border-focus)' : 'var(--border-default)'}`,
  borderRadius: 'var(--radius-md)',
  outline: 'none',
  boxShadow: focus ? 'var(--ring-focus)' : 'none',
  transition: 'var(--transition-control)'
});
function Input({
  type = 'text',
  invalid = false,
  disabled = false,
  style,
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  return React.createElement('input', {
    type,
    disabled,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      ...controlStyle(invalid, focus),
      background: disabled ? 'var(--steel-100)' : 'var(--white)',
      color: disabled ? 'var(--text-muted)' : 'var(--text-strong)',
      ...style
    },
    ...rest
  });
}
Object.assign(__ds_scope, { controlStyle, Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Radio.jsx
try { (() => {
function Radio({
  label,
  name,
  value,
  checked,
  onChange,
  disabled = false,
  style,
  ...rest
}) {
  return React.createElement('label', {
    onClick: () => !disabled && onChange && onChange(value),
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 'var(--space-3)',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? .5 : 1,
      ...style
    },
    ...rest
  }, React.createElement('span', {
    role: 'radio',
    'aria-checked': !!checked,
    'data-name': name,
    style: {
      flex: '0 0 auto',
      width: 20,
      height: 20,
      borderRadius: 'var(--radius-pill)',
      border: `var(--border-width-thick) solid ${checked ? 'var(--navy-900)' : 'var(--steel-300)'}`,
      background: 'var(--white)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'var(--transition-control)'
    }
  }, checked ? React.createElement('span', {
    style: {
      width: 9,
      height: 9,
      borderRadius: 'var(--radius-pill)',
      background: 'var(--navy-900)'
    }
  }) : null), label ? React.createElement('span', {
    style: {
      fontSize: 'var(--fs-body-sm)',
      color: 'var(--text-body)'
    }
  }, label) : null);
}
function RadioGroup({
  options = [],
  value,
  onChange,
  name = 'radio',
  direction = 'column',
  style,
  ...rest
}) {
  return React.createElement('div', {
    style: {
      display: 'flex',
      flexDirection: direction,
      gap: direction === 'row' ? 'var(--space-6)' : 'var(--space-3)',
      ...style
    },
    ...rest
  }, options.map(o => {
    const v = typeof o === 'string' ? o : o.value,
      l = typeof o === 'string' ? o : o.label;
    return React.createElement(Radio, {
      key: v,
      name,
      value: v,
      label: l,
      checked: value === v,
      onChange
    });
  }));
}
Object.assign(__ds_scope, { Radio, RadioGroup });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Radio.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function Select({
  options = [],
  placeholder,
  invalid = false,
  disabled = false,
  style,
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  return React.createElement('select', {
    disabled,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      ...__ds_scope.controlStyle(invalid, focus),
      appearance: 'none',
      background: disabled ? 'var(--steel-100)' : 'var(--white)',
      paddingRight: 'var(--space-10)',
      cursor: 'pointer',
      backgroundImage: 'linear-gradient(45deg,transparent 50%,var(--steel-500) 50%),linear-gradient(135deg,var(--steel-500) 50%,transparent 50%)',
      backgroundPosition: 'calc(100% - 22px) 20px,calc(100% - 16px) 20px',
      backgroundSize: '6px 6px,6px 6px',
      backgroundRepeat: 'no-repeat',
      ...style
    },
    ...rest
  }, placeholder ? React.createElement('option', {
    value: ''
  }, placeholder) : null, options.map(o => {
    const v = typeof o === 'string' ? o : o.value,
      l = typeof o === 'string' ? o : o.label;
    return React.createElement('option', {
      key: v,
      value: v
    }, l);
  }));
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
function Switch({
  checked,
  defaultChecked,
  onChange,
  label,
  disabled = false,
  style,
  ...rest
}) {
  const [on, setOn] = React.useState(defaultChecked || false);
  const isOn = checked !== undefined ? checked : on;
  const toggle = () => {
    if (disabled) return;
    const v = !isOn;
    if (checked === undefined) setOn(v);
    onChange && onChange(v);
  };
  return React.createElement('label', {
    onClick: toggle,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 'var(--space-3)',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? .5 : 1,
      ...style
    },
    ...rest
  }, React.createElement('span', {
    role: 'switch',
    'aria-checked': isOn,
    style: {
      width: 44,
      height: 24,
      borderRadius: 'var(--radius-pill)',
      background: isOn ? 'var(--navy-900)' : 'var(--steel-300)',
      padding: 2,
      display: 'flex',
      transition: 'background-color var(--dur-fast) var(--ease-standard)'
    }
  }, React.createElement('span', {
    style: {
      width: 20,
      height: 20,
      borderRadius: 'var(--radius-pill)',
      background: 'var(--white)',
      boxShadow: 'var(--shadow-xs)',
      transform: isOn ? 'translateX(20px)' : 'translateX(0)',
      transition: 'transform var(--dur-fast) var(--ease-standard)'
    }
  })), label ? React.createElement('span', {
    style: {
      fontSize: 'var(--fs-body-sm)',
      color: 'var(--text-body)'
    }
  }, label) : null);
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// components/forms/Textarea.jsx
try { (() => {
function Textarea({
  rows = 4,
  invalid = false,
  disabled = false,
  style,
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  return React.createElement('textarea', {
    rows,
    disabled,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      ...__ds_scope.controlStyle(invalid, focus),
      height: 'auto',
      padding: 'var(--space-3) var(--space-4)',
      lineHeight: 'var(--lh-body)',
      resize: 'vertical',
      ...style
    },
    ...rest
  });
}
Object.assign(__ds_scope, { Textarea });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Textarea.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Breadcrumbs.jsx
try { (() => {
function Breadcrumbs({
  items = [],
  onDark = false,
  style,
  ...rest
}) {
  const muted = onDark ? 'rgba(255,255,255,.62)' : 'var(--text-muted)';
  return React.createElement('nav', {
    'aria-label': 'Breadcrumb',
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-2)',
      fontSize: 'var(--fs-caption)',
      ...style
    },
    ...rest
  }, items.map((it, i) => {
    const last = i === items.length - 1;
    const label = it.label || it;
    return React.createElement(React.Fragment, {
      key: label
    }, React.createElement('span', {
      style: {
        color: last ? onDark ? 'var(--white)' : 'var(--text-strong)' : muted,
        fontWeight: last ? 'var(--fw-semibold)' : 'var(--fw-regular)'
      }
    }, label), last ? null : React.createElement(__ds_scope.Icon, {
      name: 'chevron-right',
      size: 14,
      color: muted
    }));
  }));
}
Object.assign(__ds_scope, { Breadcrumbs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Breadcrumbs.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Tabs.jsx
try { (() => {
/** Underline tabs. Active tab carries the orange rule. */
function Tabs({
  tabs = [],
  value,
  onChange,
  onDark = false,
  style,
  ...rest
}) {
  const [internal, setInternal] = React.useState(tabs[0] && (tabs[0].value || tabs[0]));
  const active = value !== undefined ? value : internal;
  const pick = v => {
    if (value === undefined) setInternal(v);
    onChange && onChange(v);
  };
  return React.createElement('div', {
    role: 'tablist',
    style: {
      display: 'flex',
      gap: 'var(--space-6)',
      borderBottom: `var(--border-width) solid ${onDark ? 'var(--border-dark)' : 'var(--border-subtle)'}`,
      ...style
    },
    ...rest
  }, tabs.map(t => {
    const v = t.value || t,
      l = t.label || t;
    const on = active === v;
    return React.createElement('button', {
      key: v,
      role: 'tab',
      'aria-selected': on,
      onClick: () => pick(v),
      style: {
        all: 'unset',
        cursor: 'pointer',
        padding: 'var(--space-3) 0',
        marginBottom: -1,
        fontFamily: 'var(--font-display)',
        fontSize: 'var(--fs-label)',
        fontWeight: 'var(--fw-bold)',
        letterSpacing: '.06em',
        textTransform: 'uppercase',
        color: on ? onDark ? 'var(--white)' : 'var(--navy-900)' : onDark ? 'rgba(255,255,255,.6)' : 'var(--text-muted)',
        borderBottom: `var(--rule-accent) solid ${on ? 'var(--orange-600)' : 'transparent'}`,
        transition: 'var(--transition-control)'
      }
    }, l);
  }));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Tabs.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/ContactSection.jsx
try { (() => {
const {
  SectionHeading,
  Field,
  Input,
  Textarea,
  Select,
  Checkbox,
  RadioGroup,
  Button,
  Card,
  Icon,
  Dialog,
  Toast
} = window.SuperiorNitrogenServiceDesignSystem_483eb9;
function ContactSection({
  t
}) {
  const C = window.SNS_CONTACT;
  const [scope, setScope] = React.useState(t.f.onshore);
  const [confirm, setConfirm] = React.useState(false);
  const [sent, setSent] = React.useState(false);
  React.useEffect(() => {
    setScope(t.f.onshore);
  }, [t]);
  return /*#__PURE__*/React.createElement("section", {
    id: "contact",
    style: {
      background: 'var(--surface-charcoal)',
      padding: 'var(--section-y-tight) 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container)',
      margin: '0 auto',
      padding: '0 var(--gutter)'
    }
  }, /*#__PURE__*/React.createElement(SectionHeading, {
    onDark: true,
    eyebrow: t.contactEyebrow,
    title: t.contactTitle,
    lede: t.contactLede
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1.4fr 1fr',
      gap: 48,
      marginTop: 40
    }
  }, /*#__PURE__*/React.createElement(Card, {
    padding: "var(--space-8)"
  }, /*#__PURE__*/React.createElement("form", {
    onSubmit: e => {
      e.preventDefault();
      setConfirm(true);
    },
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 20
    }
  }, /*#__PURE__*/React.createElement(Field, {
    label: t.f.company,
    required: true,
    htmlFor: "co"
  }, /*#__PURE__*/React.createElement(Input, {
    id: "co"
  })), /*#__PURE__*/React.createElement(Field, {
    label: t.f.contact,
    required: true
  }, /*#__PURE__*/React.createElement(Input, null)), /*#__PURE__*/React.createElement(Field, {
    label: t.f.phone,
    required: true
  }, /*#__PURE__*/React.createElement(Input, {
    type: "tel",
    placeholder: C.tel
  })), /*#__PURE__*/React.createElement(Field, {
    label: t.f.email,
    required: true
  }, /*#__PURE__*/React.createElement(Input, {
    type: "email",
    placeholder: C.mail
  })), /*#__PURE__*/React.createElement(Field, {
    label: t.f.service,
    style: {
      gridColumn: 'span 2'
    }
  }, /*#__PURE__*/React.createElement(Select, {
    placeholder: t.f.servicePh,
    options: t.services.map(s => s[1])
  })), /*#__PURE__*/React.createElement(Field, {
    label: t.f.location,
    hint: t.f.locationHint
  }, /*#__PURE__*/React.createElement(Input, null)), /*#__PURE__*/React.createElement(Field, {
    label: t.f.start
  }, /*#__PURE__*/React.createElement(Input, {
    type: "date"
  })), /*#__PURE__*/React.createElement(Field, {
    label: t.f.scope,
    style: {
      gridColumn: 'span 2'
    }
  }, /*#__PURE__*/React.createElement(RadioGroup, {
    options: [t.f.onshore, t.f.offshore],
    value: scope,
    onChange: setScope,
    direction: "row"
  })), /*#__PURE__*/React.createElement(Field, {
    label: t.f.scopeWork,
    style: {
      gridColumn: 'span 2'
    }
  }, /*#__PURE__*/React.createElement(Textarea, {
    rows: 5,
    placeholder: t.f.scopePh
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      gridColumn: 'span 2',
      display: 'flex',
      flexDirection: 'column',
      gap: 18
    }
  }, /*#__PURE__*/React.createElement(Checkbox, {
    label: t.f.sour
  }), /*#__PURE__*/React.createElement(Button, {
    type: "submit",
    size: "lg",
    iconRight: /*#__PURE__*/React.createElement(Icon, {
      name: "arrow-right",
      size: 18
    })
  }, t.f.send)))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(Card, {
    tone: "charcoal",
    accentBar: true
  }, /*#__PURE__*/React.createElement("span", {
    className: "sns-eyebrow"
  }, t.dispatch), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 16,
      display: 'flex',
      flexDirection: 'column',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 4
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 11,
      letterSpacing: '.16em',
      fontWeight: 700,
      color: 'rgba(255,255,255,.5)'
    }
  }, t.tel), /*#__PURE__*/React.createElement("a", {
    href: C.telHref,
    style: {
      border: 'none',
      fontFamily: 'var(--font-mono)',
      fontSize: 22,
      color: 'var(--white)'
    }
  }, C.tel)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 4
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 11,
      letterSpacing: '.16em',
      fontWeight: 700,
      color: 'rgba(255,255,255,.5)'
    }
  }, t.mail), /*#__PURE__*/React.createElement("a", {
    href: 'mailto:' + C.mail,
    style: {
      border: 'none',
      fontSize: 15,
      color: 'var(--white)'
    }
  }, C.mail)), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      gap: 10,
      alignItems: 'center',
      fontSize: 14,
      color: 'var(--text-inverse-muted)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "map-pin",
    size: 16,
    color: "var(--orange-500)"
  }), t.region))), /*#__PURE__*/React.createElement(Card, {
    tone: "charcoal"
  }, /*#__PURE__*/React.createElement("span", {
    className: "sns-eyebrow"
  }, t.next), /*#__PURE__*/React.createElement("ol", {
    style: {
      margin: '14px 0 0',
      paddingLeft: 18,
      fontSize: 14,
      lineHeight: 1.8,
      color: 'var(--text-inverse-muted)'
    }
  }, t.nextSteps.map(s => /*#__PURE__*/React.createElement("li", {
    key: s
  }, s))))))), confirm && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'fixed',
      inset: 0,
      zIndex: 60
    }
  }, /*#__PURE__*/React.createElement(Dialog, {
    eyebrow: t.dispatch,
    title: t.dialogTitle,
    width: 460,
    onClose: () => setConfirm(false),
    footer: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Button, {
      variant: "outline",
      size: "sm",
      onClick: () => setConfirm(false)
    }, t.cancel), /*#__PURE__*/React.createElement(Button, {
      size: "sm",
      onClick: () => {
        setConfirm(false);
        setSent(true);
      }
    }, t.f.send))
  }, scope, " \u2014 ", t.dialogBody)), sent && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'fixed',
      right: 24,
      bottom: 24,
      zIndex: 70
    }
  }, /*#__PURE__*/React.createElement(Toast, {
    tone: "ok",
    title: t.toastTitle,
    message: t.toastMsg,
    onDismiss: () => setSent(false)
  })));
}
Object.assign(window, {
  ContactSection
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/ContactSection.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/LandingSections.jsx
try { (() => {
const {
  Button,
  Icon,
  SectionHeading,
  StatBlock,
  ServiceCard,
  Card,
  Tag
} = window.SuperiorNitrogenServiceDesignSystem_483eb9;
function Hero({
  t
}) {
  return /*#__PURE__*/React.createElement("section", {
    id: "top",
    style: {
      position: 'relative',
      minHeight: 600,
      display: 'flex',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/photos/field-01.jpg",
    alt: "",
    style: {
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'var(--scrim-side)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      maxWidth: 'var(--container)',
      margin: '0 auto',
      padding: '104px var(--gutter)',
      width: '100%'
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "sns-eyebrow",
    style: {
      color: 'var(--orange-500)'
    }
  }, t.heroEyebrow), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: 'var(--fs-display-1)',
      lineHeight: 'var(--lh-display-1)',
      letterSpacing: 'var(--ls-display-1)',
      fontWeight: 800,
      color: 'var(--white)',
      maxWidth: 860,
      margin: '16px 0 20px'
    }
  }, t.heroTitle), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 'var(--fs-body-lg)',
      lineHeight: 'var(--lh-body-lg)',
      color: 'rgba(255,255,255,.86)',
      maxWidth: 620
    }
  }, t.heroLede), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 16,
      marginTop: 32
    }
  }, /*#__PURE__*/React.createElement(Button, {
    size: "lg",
    onClick: () => scrollToId('contact'),
    iconRight: /*#__PURE__*/React.createElement(Icon, {
      name: "arrow-right",
      size: 18
    })
  }, t.cta), /*#__PURE__*/React.createElement(Button, {
    size: "lg",
    variant: "outlineInverse",
    onClick: () => scrollToId('services')
  }, t.heroSecondary))));
}
function StatBand({
  t
}) {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--navy-900)',
      padding: '40px 0 32px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container)',
      margin: '0 auto',
      padding: '0 var(--gutter)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4,1fr)',
      gap: 32
    }
  }, t.stats.map(([v, u, l]) => /*#__PURE__*/React.createElement(StatBlock, {
    key: l,
    value: v,
    unit: u,
    label: l,
    onDark: true
  }))), /*#__PURE__*/React.createElement("p", {
    style: {
      marginTop: 24,
      fontSize: 12,
      color: 'rgba(255,255,255,.45)'
    }
  }, t.statsNote)));
}
function Services({
  t
}) {
  return /*#__PURE__*/React.createElement("section", {
    id: "services",
    style: {
      padding: 'var(--section-y) 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container)',
      margin: '0 auto',
      padding: '0 var(--gutter)'
    }
  }, /*#__PURE__*/React.createElement(SectionHeading, {
    eyebrow: t.servicesEyebrow,
    title: t.servicesTitle,
    lede: t.servicesLede
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3,1fr)',
      gap: 20,
      marginTop: 40
    }
  }, t.services.map(([icon, title, body]) => /*#__PURE__*/React.createElement(ServiceCard, {
    key: title,
    icon: icon,
    title: title,
    href: "#"
  }, body)))));
}
function About({
  t
}) {
  return /*#__PURE__*/React.createElement("section", {
    id: "about",
    style: {
      background: 'var(--surface-subtle)',
      padding: 'var(--section-y-tight) 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container)',
      margin: '0 auto',
      padding: '0 var(--gutter)',
      display: 'grid',
      gridTemplateColumns: '1.15fr 1fr',
      gap: 64,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(SectionHeading, {
    eyebrow: t.aboutEyebrow,
    title: t.aboutTitle
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16,
      marginTop: 24,
      maxWidth: 'var(--text-measure)'
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 'var(--fs-body-lg)',
      lineHeight: 'var(--lh-body-lg)',
      color: 'var(--text-strong)'
    }
  }, t.aboutP1), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 16,
      lineHeight: 1.7
    }
  }, t.aboutP2), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 16,
      lineHeight: 1.7
    }
  }, t.aboutP3))), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 400,
      borderRadius: 'var(--radius-lg)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/photos/field-03.jpg",
    alt: "",
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    }
  }))));
}
function Coverage({
  t
}) {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      position: 'relative',
      padding: 'var(--section-y-tight) 0'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/photos/field-04.jpg",
    alt: "",
    style: {
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'var(--scrim-side)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      maxWidth: 'var(--container)',
      margin: '0 auto',
      padding: '32px var(--gutter)'
    }
  }, /*#__PURE__*/React.createElement(SectionHeading, {
    onDark: true,
    eyebrow: t.coverageEyebrow,
    title: t.coverageTitle,
    style: {
      maxWidth: 720
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 8,
      marginTop: 28
    }
  }, t.tags.map(x => /*#__PURE__*/React.createElement(Tag, {
    key: x,
    tone: "onDark"
  }, x)))));
}
function News({
  t
}) {
  return /*#__PURE__*/React.createElement("section", {
    id: "news",
    style: {
      padding: 'var(--section-y-tight) 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container)',
      margin: '0 auto',
      padding: '0 var(--gutter)',
      display: 'grid',
      gridTemplateColumns: '1fr 1.4fr',
      gap: 40,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(SectionHeading, {
    eyebrow: t.newsEyebrow,
    title: t.newsTitle,
    lede: t.newsBody
  }), /*#__PURE__*/React.createElement(Card, {
    tone: "subtle",
    style: {
      display: 'flex',
      gap: 20,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 180,
      height: 130,
      borderRadius: 'var(--radius-md)',
      overflow: 'hidden',
      flex: '0 0 auto'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/photos/field-02.jpg",
    alt: "",
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "sns-eyebrow",
    style: {
      color: 'var(--text-muted)'
    }
  }, t.newsEyebrow), /*#__PURE__*/React.createElement("strong", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 20,
      color: 'var(--text-strong)'
    }
  }, t.newsTitle), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      fontSize: 13,
      color: 'var(--text-muted)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "clock",
    size: 15,
    color: "var(--text-muted)"
  }), t.statsNote)))));
}
Object.assign(window, {
  Hero,
  StatBand,
  Services,
  About,
  Coverage,
  News
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/LandingSections.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/SiteChrome.jsx
try { (() => {
const {
  Logo,
  Button,
  Icon,
  IconButton
} = window.SuperiorNitrogenServiceDesignSystem_483eb9;
function scrollToId(id) {
  const el = document.getElementById(id);
  if (el) window.scrollTo({
    top: el.getBoundingClientRect().top + window.scrollY - 84,
    behavior: 'smooth'
  });
}
function LangToggle({
  lang,
  setLang,
  onDark = true
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex',
      border: `1px solid ${onDark ? 'rgba(255,255,255,.28)' : 'var(--border-default)'}`,
      borderRadius: 'var(--radius-md)',
      overflow: 'hidden'
    }
  }, ['en', 'fr'].map(l => /*#__PURE__*/React.createElement("button", {
    key: l,
    onClick: () => setLang(l),
    style: {
      all: 'unset',
      cursor: 'pointer',
      padding: '5px 11px',
      fontFamily: 'var(--font-display)',
      fontSize: 11,
      fontWeight: 700,
      letterSpacing: '.12em',
      textTransform: 'uppercase',
      background: lang === l ? onDark ? 'var(--white)' : 'var(--navy-900)' : 'transparent',
      color: lang === l ? onDark ? 'var(--navy-900)' : 'var(--white)' : onDark ? 'rgba(255,255,255,.7)' : 'var(--text-muted)',
      transition: 'var(--transition-control)'
    }
  }, l)));
}
function SiteHeader({
  t,
  lang,
  setLang,
  active
}) {
  const C = window.SNS_CONTACT;
  return /*#__PURE__*/React.createElement("header", {
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 30,
      background: 'var(--navy-900)',
      borderBottom: '1px solid rgba(255,255,255,.10)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--navy-950)',
      color: 'var(--text-inverse-muted)',
      fontSize: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container)',
      margin: '0 auto',
      padding: '8px var(--gutter)',
      display: 'flex',
      gap: 24,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: C.telHref,
    style: {
      border: 'none',
      color: 'inherit',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "phone",
    size: 13,
    color: "var(--orange-500)"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)'
    }
  }, C.tel)), /*#__PURE__*/React.createElement("a", {
    href: 'mailto:' + C.mail,
    style: {
      border: 'none',
      color: 'inherit',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "mail",
    size: 13,
    color: "var(--orange-500)"
  }), C.mail), /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: 'auto',
      fontFamily: 'var(--font-display)',
      fontSize: 11,
      fontWeight: 700,
      letterSpacing: '.14em',
      textTransform: 'uppercase',
      color: 'var(--orange-500)'
    }
  }, t.utilTag))), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container)',
      margin: '0 auto',
      padding: '0 var(--gutter)',
      height: 84,
      display: 'flex',
      alignItems: 'center',
      gap: 36
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#top",
    onClick: e => {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    },
    style: {
      border: 'none',
      display: 'flex'
    }
  }, /*#__PURE__*/React.createElement(Logo, {
    color: "white",
    height: 40
  })), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      gap: 30,
      marginLeft: 'auto'
    }
  }, t.nav.map(([id, label]) => /*#__PURE__*/React.createElement("a", {
    key: id,
    href: '#' + id,
    onClick: e => {
      e.preventDefault();
      scrollToId(id);
    },
    style: {
      border: 'none',
      fontFamily: 'var(--font-display)',
      fontSize: 13,
      fontWeight: 700,
      letterSpacing: '.06em',
      textTransform: 'uppercase',
      color: active === id ? 'var(--white)' : 'rgba(255,255,255,.66)',
      borderBottom: `3px solid ${active === id ? 'var(--orange-600)' : 'transparent'}`,
      paddingBottom: 4
    }
  }, label))), /*#__PURE__*/React.createElement(LangToggle, {
    lang: lang,
    setLang: setLang
  }), /*#__PURE__*/React.createElement(Button, {
    size: "md",
    onClick: () => scrollToId('contact'),
    iconRight: /*#__PURE__*/React.createElement(Icon, {
      name: "arrow-right",
      size: 16
    })
  }, t.cta)));
}
function SiteFooter({
  t
}) {
  const C = window.SNS_CONTACT;
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      background: 'var(--navy-950)',
      padding: '56px 0 28px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container)',
      margin: '0 auto',
      padding: '0 var(--gutter)',
      display: 'grid',
      gridTemplateColumns: '2fr 1fr 1fr 1.4fr',
      gap: 48
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(Logo, {
    color: "white",
    height: 36
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 14,
      lineHeight: 1.7,
      color: 'var(--text-inverse-muted)',
      maxWidth: 330
    }
  }, t.footerBlurb)), t.footerCols.map(([title, items]) => /*#__PURE__*/React.createElement("div", {
    key: title,
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 12,
      letterSpacing: '.16em',
      textTransform: 'uppercase',
      fontWeight: 700,
      color: 'var(--orange-500)'
    }
  }, title), items.map(i => /*#__PURE__*/React.createElement("a", {
    key: i,
    href: "#",
    onClick: e => e.preventDefault(),
    style: {
      border: 'none',
      fontSize: 14,
      color: 'var(--text-inverse-muted)'
    }
  }, i)))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 12,
      letterSpacing: '.16em',
      textTransform: 'uppercase',
      fontWeight: 700,
      color: 'var(--orange-500)'
    }
  }, t.dispatch), /*#__PURE__*/React.createElement("a", {
    href: C.telHref,
    style: {
      border: 'none',
      fontFamily: 'var(--font-mono)',
      fontSize: 18,
      color: 'var(--white)'
    }
  }, C.tel), /*#__PURE__*/React.createElement("a", {
    href: 'mailto:' + C.mail,
    style: {
      border: 'none',
      fontSize: 14,
      color: 'var(--text-inverse-muted)'
    }
  }, C.mail), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      color: 'var(--text-inverse-muted)'
    }
  }, t.region), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      marginTop: 6
    }
  }, /*#__PURE__*/React.createElement(IconButton, {
    icon: "phone",
    label: t.tel,
    variant: "accent",
    size: "sm"
  }), /*#__PURE__*/React.createElement(IconButton, {
    icon: "mail",
    label: t.mail,
    variant: "solid",
    size: "sm"
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container)',
      margin: '32px auto 0',
      padding: '20px var(--gutter) 0',
      borderTop: '1px solid rgba(255,255,255,.12)',
      display: 'flex',
      gap: 24,
      fontSize: 12,
      color: 'rgba(255,255,255,.5)'
    }
  }, /*#__PURE__*/React.createElement("span", null, t.rights), /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: 'auto'
    }
  }, "superiorn2.com")));
}
Object.assign(window, {
  SiteHeader,
  SiteFooter,
  LangToggle,
  scrollToId
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/SiteChrome.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/copy.js
try { (() => {
// Copy for both locales. English is quoted verbatim from superiorn2.com where it exists.
window.SNS_COPY = {
  en: {
    lang: 'EN',
    switchTo: 'FR',
    utilTag: 'For all your operational support',
    nav: [['services', 'Services'], ['about', 'About'], ['news', 'News'], ['contact', 'Contact']],
    cta: 'Request a crew',
    heroEyebrow: 'Nitrogen services · Alberta, Canada · Since 2013',
    heroTitle: 'Top quality personnel for the oil and gas industry',
    heroLede: 'As our industry has changed the way business is done, we have developed into being a turn key solution for clients that do not want the burden of maintaining full time personnel.',
    heroSecondary: 'Our services',
    stats: [['2013', '', 'Founded'], ['13', 'yrs', 'In operation'], ['7', '', 'Service lines'], ['24', 'hr', 'Dispatch']],
    statsNote: 'Figures for review — confirm before publishing.',
    servicesEyebrow: 'Services',
    servicesTitle: 'Some of our services include',
    servicesLede: 'Our highly experienced team can manage any project at any level.',
    services: [['briefcase', 'Project Management', 'Scope, schedule and reporting managed end to end.'], ['hard-hat', 'Well Site Supervision', 'Supervisors who run the program on site, from rig-in to hand-off.'], ['flame', 'Supervision — Fracturing Operations', 'Experienced supervision through the frac program.'], ['wrench', 'Supervision — Plant and Pipeline', 'Downstream and pipeline scopes supervised by ticketed personnel.'], ['users', 'Logistic Support and Management', 'Crew, equipment and material movement coordinated for you.'], ['gauge', 'Nitrogen High Pressure Pump Operators', 'Operators for high pressure nitrogen pumping work.'], ['truck', 'Nitrogen Bulk Transport', 'Class 1 drivers moving bulk nitrogen to site.']],
    aboutEyebrow: 'About us',
    aboutTitle: 'A privately owned nitrogen services company in Alberta, founded in 2013',
    aboutP1: 'Superior Nitrogen Service is a growing leader in providing top quality personnel for the oil and gas industry.',
    aboutP2: 'We provide quality and excellent services to all of our clients.',
    aboutP3: 'Everything from driving and operating equipment to full on well site supervision. Upstream, down stream, on shore or off shore, we have it covered.',
    coverageEyebrow: 'Coverage',
    coverageTitle: 'Upstream, down stream, on shore or off shore, we have it covered',
    tags: ['Upstream', 'Downstream', 'Onshore', 'Offshore', 'Plant and pipeline', 'Fracturing operations'],
    newsEyebrow: 'News & publications',
    newsTitle: 'Coming soon',
    newsBody: 'This section is placeholder on the live site. Send articles, certifications or project notes and they will go here.',
    contactEyebrow: 'Connect with us',
    contactTitle: 'Tell us the scope',
    contactLede: 'Call dispatch or send the details and we will confirm the crew.',
    f: {
      company: 'Company',
      contact: 'Contact name',
      phone: 'Phone',
      email: 'Email',
      service: 'Service line',
      servicePh: 'Select a service',
      location: 'Site location',
      locationHint: 'Nearest town or LSD',
      start: 'Start date',
      scope: 'Scope',
      scopeWork: 'Scope of work',
      scopePh: 'Dates, personnel needed, special tickets',
      sour: 'Sour service (H2S) site',
      send: 'Send request',
      onshore: 'Onshore',
      offshore: 'Offshore',
      required: 'Required'
    },
    dispatch: 'Dispatch',
    tel: 'TEL',
    mail: 'MAIL',
    region: 'Alberta, Canada',
    next: 'What happens next',
    nextSteps: ['Dispatch calls to confirm scope and dates.', 'We name the crew and units assigned.', 'Tickets and documentation go out before mobilization.'],
    dialogTitle: 'Confirm crew request',
    dialogBody: 'Dispatch will call the number provided to confirm crew and dates.',
    cancel: 'Cancel',
    toastTitle: 'Request sent',
    toastMsg: 'Dispatch will call you shortly.',
    footerBlurb: 'Superior Nitrogen Service is a growing leader in providing top quality personnel for the oil and gas industry.',
    footerCols: [['Company', ['About us', 'Services', 'News & publications']], ['Services', ['Project management', 'Well site supervision', 'Nitrogen bulk transport']]],
    rights: '© 2026 Superior Nitrogen Service'
  },
  fr: {
    lang: 'FR',
    switchTo: 'EN',
    utilTag: 'Pour tout votre soutien opérationnel',
    nav: [['services', 'Services'], ['about', 'À propos'], ['news', 'Actualités'], ['contact', 'Contact']],
    cta: 'Demander une équipe',
    heroEyebrow: 'Services d’azote · Alberta, Canada · Depuis 2013',
    heroTitle: 'Du personnel de première qualité pour l’industrie pétrolière et gazière',
    heroLede: 'Notre industrie ayant changé sa façon de faire des affaires, nous sommes devenus une solution clé en main pour les clients qui ne veulent pas assumer la charge d’un personnel permanent.',
    heroSecondary: 'Nos services',
    stats: [['2013', '', 'Fondée en'], ['13', 'ans', 'D’activité'], ['7', '', 'Secteurs de service'], ['24', 'h', 'Répartition']],
    statsNote: 'Chiffres à valider avant publication.',
    servicesEyebrow: 'Services',
    servicesTitle: 'Nos services comprennent notamment',
    servicesLede: 'Notre équipe expérimentée peut gérer tout projet, à tout niveau.',
    services: [['briefcase', 'Gestion de projet', 'Portée, échéancier et rapports gérés de bout en bout.'], ['hard-hat', 'Supervision de site de puits', 'Des superviseurs qui mènent le programme sur place, du montage à la remise.'], ['flame', 'Supervision — opérations de fracturation', 'Supervision expérimentée pendant tout le programme de fracturation.'], ['wrench', 'Supervision — usine et pipeline', 'Portées en aval et pipeline supervisées par du personnel accrédité.'], ['users', 'Soutien et gestion logistique', 'Déplacement des équipes, de l’équipement et du matériel coordonné pour vous.'], ['gauge', 'Opérateurs de pompe d’azote haute pression', 'Opérateurs pour le pompage d’azote à haute pression.'], ['truck', 'Transport d’azote en vrac', 'Chauffeurs classe 1 pour l’azote en vrac jusqu’au site.']],
    aboutEyebrow: 'À propos',
    aboutTitle: 'Une entreprise privée de services d’azote en Alberta, fondée en 2013',
    aboutP1: 'Superior Nitrogen Service est un chef de file en croissance dans la fourniture de personnel de première qualité pour l’industrie pétrolière et gazière.',
    aboutP2: 'Nous offrons des services de qualité et d’excellence à tous nos clients.',
    aboutP3: 'De la conduite et l’opération d’équipement jusqu’à la supervision complète de site de puits. En amont, en aval, à terre ou en mer, nous couvrons tout.',
    coverageEyebrow: 'Couverture',
    coverageTitle: 'En amont, en aval, à terre ou en mer, nous couvrons tout',
    tags: ['En amont', 'En aval', 'À terre', 'En mer', 'Usine et pipeline', 'Opérations de fracturation'],
    newsEyebrow: 'Actualités et publications',
    newsTitle: 'Bientôt disponible',
    newsBody: 'Cette section est un espace réservé sur le site actuel. Envoyez articles, certifications ou notes de projet et ils paraîtront ici.',
    contactEyebrow: 'Contactez-nous',
    contactTitle: 'Décrivez-nous la portée',
    contactLede: 'Appelez la répartition ou envoyez les détails et nous confirmerons l’équipe.',
    f: {
      company: 'Entreprise',
      contact: 'Personne-ressource',
      phone: 'Téléphone',
      email: 'Courriel',
      service: 'Secteur de service',
      servicePh: 'Choisir un service',
      location: 'Emplacement du site',
      locationHint: 'Ville la plus proche ou LSD',
      start: 'Date de début',
      scope: 'Portée',
      scopeWork: 'Description des travaux',
      scopePh: 'Dates, personnel requis, accréditations particulières',
      sour: 'Site en service acide (H2S)',
      send: 'Envoyer la demande',
      onshore: 'À terre',
      offshore: 'En mer',
      required: 'Obligatoire'
    },
    dispatch: 'Répartition',
    tel: 'TÉL',
    mail: 'COURRIEL',
    region: 'Alberta, Canada',
    next: 'Les prochaines étapes',
    nextSteps: ['La répartition appelle pour confirmer la portée et les dates.', 'Nous nommons l’équipe et les unités affectées.', 'Accréditations et documents sont transmis avant la mobilisation.'],
    dialogTitle: 'Confirmer la demande d’équipe',
    dialogBody: 'La répartition appellera le numéro fourni pour confirmer l’équipe et les dates.',
    cancel: 'Annuler',
    toastTitle: 'Demande envoyée',
    toastMsg: 'La répartition vous appellera sous peu.',
    footerBlurb: 'Superior Nitrogen Service est un chef de file en croissance dans la fourniture de personnel de première qualité pour l’industrie pétrolière et gazière.',
    footerCols: [['Entreprise', ['À propos', 'Services', 'Actualités et publications']], ['Services', ['Gestion de projet', 'Supervision de site de puits', 'Transport d’azote en vrac']]],
    rights: '© 2026 Superior Nitrogen Service'
  }
};
// Placeholder only — the real values are decoded and assigned by copy.js, which loads after this bundle.
window.SNS_CONTACT = { tel: '', telHref: '', mail: '' };
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/copy.js", error: String((e && e.message) || e) }); }

__ds_ns.Logo = __ds_scope.Logo;

__ds_ns.SectionHeading = __ds_scope.SectionHeading;

__ds_ns.ServiceCard = __ds_scope.ServiceCard;

__ds_ns.StatBlock = __ds_scope.StatBlock;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.Alert = __ds_scope.Alert;

__ds_ns.Dialog = __ds_scope.Dialog;

__ds_ns.Toast = __ds_scope.Toast;

__ds_ns.Tooltip = __ds_scope.Tooltip;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Field = __ds_scope.Field;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Radio = __ds_scope.Radio;

__ds_ns.RadioGroup = __ds_scope.RadioGroup;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.Textarea = __ds_scope.Textarea;

__ds_ns.Breadcrumbs = __ds_scope.Breadcrumbs;

__ds_ns.Tabs = __ds_scope.Tabs;

})();
