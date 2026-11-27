import { setLiteMode, useLiteMode } from "../hooks/useMediaQuery";

// Switches between the full 3D graphics and lite mode. The choice is remembered.
const LiteSwitch = () => {
  const lite = useLiteMode();

  return (
    <button
      type='button'
      role='switch'
      aria-checked={lite}
      title='Lite mode uses fewer 3D graphics'
      onClick={() => setLiteMode(!lite)}
      className='lite-switch inline-flex items-center gap-2 min-h-[44px] text-[16px] font-medium text-secondary hover:text-white cursor-pointer whitespace-nowrap'
    >
      <span>Lite mode</span>
      <span
        aria-hidden='true'
        className={`relative w-9 h-5 rounded-full border ${
          lite ? "bg-[#915EFF] border-[#915EFF]" : "bg-tertiary border-secondary"
        }`}
      >
        <span
          className={`absolute top-[1px] left-[1px] w-4 h-4 rounded-full bg-white transition-transform ${
            lite ? "translate-x-4" : ""
          }`}
        />
      </span>
    </button>
  );
};

export default LiteSwitch;
