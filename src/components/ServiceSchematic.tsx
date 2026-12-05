interface ServiceSchematicProps {
  slug: string;
  tone: 'light' | 'dark';
}

/**
 * Technical engineering line illustrations tailored to each service discipline.
 */
export function ServiceSchematic({ slug, tone }: ServiceSchematicProps) {
  const strokeMain = tone === 'light' ? '#141518' : '#F6F3EC';
  const strokeAccent = tone === 'light' ? '#7C5C22' : '#C49B55';
  const bg = tone === 'light' ? '#FAF8F3' : '#15171A';
  const gridStroke = tone === 'light' ? 'rgba(20,21,24,0.06)' : 'rgba(246,243,236,0.06)';

  return (
    <div className={`service-schematic service-schematic--${tone}`} aria-hidden="true">
      <svg viewBox="0 0 480 340" fill="none">
        <rect width="480" height="340" fill={bg} />
        <g stroke={gridStroke} strokeWidth="1">
          <path d="M0 68H480M0 136H480M0 204H480M0 272H480" />
          <path d="M96 0V340M192 0V340M288 0V340M384 0V340" />
        </g>

        {slug === 'design' && (
          <g>
            {/* Architectural & Structural Plan Grid */}
            <g stroke={strokeMain} strokeOpacity="0.65" strokeWidth="1.5">
              <rect x="76" y="54" width="328" height="232" />
              <line x1="76" y1="150" x2="404" y2="150" />
              <line x1="210" y1="54" x2="210" y2="286" />
              <line x1="305" y1="150" x2="305" y2="286" />
              <path d="M210 108 A34 34 0 0 1 244 74" strokeDasharray="3 3" />
            </g>
            <g fill={strokeAccent}>
              <rect x="71" y="49" width="10" height="10" />
              <rect x="205" y="49" width="10" height="10" />
              <rect x="399" y="49" width="10" height="10" />
              <rect x="71" y="145" width="10" height="10" />
              <rect x="205" y="145" width="10" height="10" />
              <rect x="399" y="145" width="10" height="10" />
              <rect x="71" y="281" width="10" height="10" />
              <rect x="205" y="281" width="10" height="10" />
              <rect x="399" y="281" width="10" height="10" />
            </g>
            <line x1="76" y1="36" x2="404" y2="36" stroke={strokeAccent} strokeWidth="1.2" />
          </g>
        )}

        {slug === 'bim' && (
          <g>
            {/* Multilayer BIM Coordination Isometric */}
            <g stroke={strokeMain} strokeOpacity="0.65" strokeWidth="1.5">
              <polygon points="240,46 376,108 240,170 104,108" />
              <polygon points="240,110 376,172 240,234 104,172" />
              <polygon points="240,174 376,236 240,298 104,236" />
              <line x1="104" y1="108" x2="104" y2="236" />
              <line x1="376" y1="108" x2="376" y2="236" />
              <line x1="240" y1="170" x2="240" y2="298" />
            </g>
            <g stroke={strokeAccent} strokeWidth="1.8">
              <line x1="172" y1="139" x2="308" y2="203" strokeDasharray="5 4" />
              <circle cx="240" cy="171" r="9" fill={bg} />
              <circle cx="240" cy="171" r="3.5" fill={strokeAccent} />
            </g>
          </g>
        )}

        {slug === 'permits' && (
          <g>
            {/* Engineering Dossier & Setback Compliance Diagram */}
            <g stroke={strokeMain} strokeOpacity="0.65" strokeWidth="1.5">
              <rect x="92" y="54" width="296" height="232" strokeDasharray="6 4" />
              <rect x="132" y="88" width="216" height="164" />
              <line x1="132" y1="138" x2="348" y2="138" />
              <line x1="240" y1="88" x2="240" y2="252" />
            </g>
            <g stroke={strokeAccent} strokeWidth="1.6">
              <path d="M92 70H132M348 70H388M112 54V88M112 252V286" />
              <circle cx="316" cy="216" r="24" fill={bg} />
              <path d="M306 216L313 223L327 209" strokeWidth="2" />
            </g>
          </g>
        )}

        {slug === 'supervision' && (
          <g>
            {/* Foundation, Column & Slab Elevation Section */}
            <g stroke={strokeMain} strokeOpacity="0.65" strokeWidth="1.5">
              <rect x="108" y="250" width="264" height="36" />
              <rect x="150" y="218" width="180" height="32" />
              <rect x="214" y="64" width="52" height="154" />
              <line x1="76" y1="142" x2="404" y2="142" />
              <line x1="76" y1="218" x2="404" y2="218" strokeDasharray="6 4" />
            </g>
            <g stroke={strokeAccent} strokeWidth="1.6">
              <line x1="224" y1="74" x2="224" y2="268" />
              <line x1="256" y1="74" x2="256" y2="268" />
              <line x1="126" y1="268" x2="354" y2="268" />
              <path d="M224 96H256M224 124H256M224 166H256M224 194H256" />
            </g>
          </g>
        )}

        {slug === 'renovation' && (
          <g>
            {/* Structural Column Jacketing & Strengthening Detail */}
            <g stroke={strokeMain} strokeOpacity="0.65" strokeWidth="1.5">
              <rect x="148" y="78" width="184" height="184" />
              <rect x="184" y="114" width="112" height="112" />
            </g>
            <g stroke={strokeAccent} strokeWidth="1.8">
              <rect x="166" y="96" width="148" height="148" strokeDasharray="5 4" />
              <circle cx="166" cy="96" r="4.5" fill={strokeAccent} />
              <circle cx="314" cy="96" r="4.5" fill={strokeAccent} />
              <circle cx="166" cy="244" r="4.5" fill={strokeAccent} />
              <circle cx="314" cy="244" r="4.5" fill={strokeAccent} />
              <circle cx="240" cy="96" r="4.5" fill={strokeAccent} />
              <circle cx="240" cy="244" r="4.5" fill={strokeAccent} />
              <circle cx="166" cy="170" r="4.5" fill={strokeAccent} />
              <circle cx="314" cy="170" r="4.5" fill={strokeAccent} />
            </g>
          </g>
        )}
      </svg>
    </div>
  );
}
