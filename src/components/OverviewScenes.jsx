import PropTypes from "prop-types";

// Small looping drawings, one per kind of work. The movement is CSS (index.css,
// "Overview scenes"), so it stops for people who turn motion off.
const Scene = ({ children }) => (
  <svg viewBox='0 0 480 210' className='scene block w-full h-auto' aria-hidden='true' fill='none'>
    {children}
  </svg>
);
Scene.propTypes = { children: PropTypes.node.isRequired };

const Box = ({ x, y, w, label, strong }) => (
  <g>
    <rect x={x} y={y} width={w} height='42' rx='12' fill={strong ? "#7438e8" : "#1f1842"} stroke={strong ? "#b99bff" : "#5b5085"} />
    <text x={x + w / 2} y={y + 27} textAnchor='middle' fontSize='16' fontWeight='700' fill='#fff'>{label}</text>
  </g>
);
Box.propTypes = {
  x: PropTypes.number.isRequired,
  y: PropTypes.number.isRequired,
  w: PropTypes.number.isRequired,
  label: PropTypes.string.isRequired,
  strong: PropTypes.bool,
};

const CRMS = [
  { label: "Salesforce", y: 14, path: "M132 35 C 200 35 200 105 262 105" },
  { label: "HubSpot", y: 84, path: "M132 105 H 262" },
  { label: "Dynamics", y: 154, path: "M132 175 C 200 175 200 105 262 105" },
];

// Records travel between the three CRMs and SalesLoft, both ways.
export const CrmScene = () => (
  <Scene>
    {CRMS.map(({ label, path }, i) => (
      <g key={label} stroke='#5b5085' strokeWidth='2'>
        <path d={path} />
        <path d={path} pathLength='100' className='pulse' stroke='#cbb6ff' strokeWidth='5' strokeLinecap='round' style={{ animationDelay: `${i * -0.9}s` }} />
      </g>
    ))}
    <path d='M298 105 H 350' stroke='#5b5085' strokeWidth='2' />
    <path d='M298 105 H 350' pathLength='100' className='pulse' stroke='#cbb6ff' strokeWidth='5' strokeLinecap='round' />
    <circle cx='280' cy='105' r='25' fill='#0f0a24' stroke='#915eff' strokeWidth='2' />
    <g className='spin' stroke='#fff' strokeWidth='3' strokeLinecap='round' strokeLinejoin='round'>
      <path d='M269 101a12 12 0 0 1 21-4M291 109a12 12 0 0 1-21 4' />
      <path d='M291 90v8h-8M269 120v-8h8' />
    </g>
    {CRMS.map(({ label, y }) => <Box key={label} x={12} y={y} w={120} label={label} />)}
    <Box x={350} y={84} w={118} label='SalesLoft' strong />
  </Scene>
);

const LANES = [48, 105, 162];

// Events queue up in three lanes and are handled one after another.
export const EventScene = () => (
  <Scene>
    {LANES.map((y, lane) => (
      <g key={y}>
        <rect x='12' y={y - 20} width='340' height='40' rx='12' fill='#1f1842' stroke='#5b5085' />
        <svg x='14' y={y - 20} width='336' height='40' viewBox='0 0 336 40'>
          {[0, 1, 2, 3].map((n) => (
            <rect key={n} x='-44' y='9' width='36' height='22' rx='6' className='event' fill={(n + lane) % 3 === 0 ? "#cbb6ff" : "#7438e8"} style={{ animationDelay: `${n * -1.4 - lane * 0.5}s` }} />
          ))}
        </svg>
        <circle cx='402' cy={y} r='17' fill='#0f0a24' stroke='#915eff' strokeWidth='2' />
        <circle cx='402' cy={y} r='17' className='ping' stroke='#cbb6ff' strokeWidth='2' style={{ animationDelay: `${lane * -0.5}s` }} />
        <path d={`M394 ${y}l6 6 10-12`} stroke='#fff' strokeWidth='3' strokeLinecap='round' strokeLinejoin='round' />
      </g>
    ))}
  </Scene>
);

const ROWS = [
  { y: 78, a: 78, b: 118 },
  { y: 112, a: 56, b: 90 },
  { y: 146, a: 92, b: 132 },
];

// A request goes in and rows come back from the database.
export const DataScene = () => (
  <Scene>
    <path d='M150 105 H 214' stroke='#5b5085' strokeWidth='2' />
    <path d='M150 105 H 214' pathLength='100' className='pulse' stroke='#cbb6ff' strokeWidth='5' strokeLinecap='round' />
    <Box x={12} y={84} w={138} label='Rails API' strong />
    <rect x='214' y='22' width='254' height='166' rx='16' fill='#1f1842' stroke='#5b5085' />
    <path d='M214 58H468' stroke='#5b5085' />
    <text x='234' y='46' fontSize='16' fontWeight='700' fill='#fff'>Name</text>
    <text x='338' y='46' fontSize='16' fontWeight='700' fill='#fff'>Account</text>
    {ROWS.map(({ y, a, b }, i) => (
      <g key={y} className='row' style={{ animationDelay: `${i * 0.35}s` }}>
        <rect x='234' y={y} width={a} height='14' rx='7' fill='#cbb6ff' />
        <rect x='338' y={y} width={b - 22} height='14' rx='7' fill='#7a63c4' />
      </g>
    ))}
  </Scene>
);

// The ring is a login token running out; it is renewed before it is empty.
export const AuthScene = () => (
  <Scene>
    <path d='M132 105 H 184M296 105 H 348' stroke='#5b5085' strokeWidth='2' />
    <path d='M132 105 H 184' pathLength='100' className='pulse' stroke='#cbb6ff' strokeWidth='5' strokeLinecap='round' />
    <path d='M296 105 H 348' pathLength='100' className='pulse' stroke='#cbb6ff' strokeWidth='5' strokeLinecap='round' style={{ animationDelay: "-1.2s" }} />
    <Box x={12} y={84} w={120} label='Sign in' />
    <Box x={348} y={84} w={120} label='Your app' strong />
    <circle cx='240' cy='105' r='56' fill='#0f0a24' stroke='#2d2357' strokeWidth='8' />
    <circle cx='240' cy='105' r='56' pathLength='100' className='token' stroke='#915eff' strokeWidth='8' strokeLinecap='round' transform='rotate(-90 240 105)' />
    <path d='M226 100v-9a14 14 0 0 1 28 0v9' stroke='#fff' strokeWidth='5' strokeLinecap='round' />
    <rect x='217' y='99' width='46' height='34' rx='8' fill='#fff' />
    <circle cx='240' cy='116' r='5' fill='#7438e8' />
  </Scene>
);
