import PropTypes from "prop-types";

// A top-to-bottom flow that ends in branches, drawn in HTML and CSS so the text
// stays readable on a phone. Screen readers hear `alt` instead of the boxes.

const Box = ({ name, detail }) => (
  <div className='h-full w-full rounded-xl border border-secondary/40 bg-tertiary px-4 py-3 text-center'>
    <p className='text-white font-bold text-[16px]'>{name}</p>
    <p className='mt-1 text-secondary text-[14px] leading-relaxed'>{detail}</p>
  </div>
);

Box.propTypes = {
  name: PropTypes.string.isRequired,
  detail: PropTypes.string.isRequired,
};

const DownArrow = () => (
  <span className='flex flex-col items-center'>
    <span className='h-4 w-0.5 bg-accent' />
    <span className='border-x-[6px] border-t-[8px] border-x-transparent border-t-accent' />
  </span>
);

// On a phone the branches stack, joined to a line down the left side. On wider
// screens they sit side by side under a line across the top.
const Branch = ({ name, detail, first, last }) => (
  <div className='relative pl-9 sm:pl-0 sm:pt-6'>
    {/* Phone: the line down the left, and the arrow into this box. */}
    <span
      className={`sm:hidden absolute left-3 -top-3 w-0.5 bg-accent ${
        last ? "h-[calc(50%+0.75rem)]" : "h-[calc(100%+0.75rem)]"
      }`}
    />
    <span className='sm:hidden absolute left-3 top-1/2 -mt-px h-0.5 w-4 bg-accent' />
    <span className='sm:hidden absolute left-7 top-1/2 -mt-1.5 border-y-[6px] border-l-[8px] border-y-transparent border-l-accent' />

    {/* Wider: the line across the top, and the arrow into this box. */}
    <span
      className={`hidden sm:block absolute top-0 h-0.5 bg-accent ${
        first ? "left-1/2" : "-left-1.5"
      } ${last ? "right-1/2" : "-right-1.5"}`}
    />
    <span className='hidden sm:flex absolute inset-x-0 top-0 flex-col items-center'>
      <span className='h-4 w-0.5 bg-accent' />
      <span className='border-x-[6px] border-t-[8px] border-x-transparent border-t-accent' />
    </span>

    <Box name={name} detail={detail} />
  </div>
);

Branch.propTypes = {
  name: PropTypes.string.isRequired,
  detail: PropTypes.string.isRequired,
  first: PropTypes.bool.isRequired,
  last: PropTypes.bool.isRequired,
};

const FlowDiagram = ({ steps, branches, alt }) => (
  <div
    role='img'
    aria-label={alt}
    className='flow-diagram rounded-2xl border border-secondary/20 bg-black-100 p-4 sm:p-6'
  >
    {steps.map((step, index) => (
      <div key={step.name} className='mx-auto flex max-w-md flex-col items-center'>
        {index > 0 && (
          <span className='my-1'>
            <DownArrow />
          </span>
        )}
        <Box {...step} />
      </div>
    ))}

    {/* The stem from the last box down to the line across the branches. */}
    <span className='hidden sm:block mx-auto h-4 w-0.5 bg-accent' />

    <div className='mt-3 grid grid-cols-1 gap-3 sm:mt-0 sm:grid-cols-3'>
      {branches.map((branch, index) => (
        <Branch
          key={branch.name}
          {...branch}
          first={index === 0}
          last={index === branches.length - 1}
        />
      ))}
    </div>
  </div>
);

const items = PropTypes.arrayOf(
  PropTypes.shape({
    name: PropTypes.string.isRequired,
    detail: PropTypes.string.isRequired,
  })
);

FlowDiagram.propTypes = {
  steps: items.isRequired,
  branches: items.isRequired,
  alt: PropTypes.string.isRequired,
};

export default FlowDiagram;
