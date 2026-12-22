import { results } from "../constants/results";

// The same results as plain text, where the pinned 3D scene is not shown.
const Results = () => (
  <ul className='safe-x max-w-7xl mx-auto list-none grid gap-8 md:grid-cols-3 py-12'>
    {results.map(({ big, text }) => (
      <li key={big}>
        <p className='text-white font-black text-[34px] leading-tight'>{big}</p>
        <p className='mt-2 text-secondary text-[16px]'>{text}</p>
      </li>
    ))}
  </ul>
);

export default Results;
