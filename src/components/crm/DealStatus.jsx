import PropTypes from "prop-types";

import { isStale } from "./format";

const COLORS = { open: "text-white", won: "text-green-400", lost: "text-red-400" };

const DealStatus = ({ deal }) => (
  <span className='inline-flex flex-wrap items-center gap-2 text-[13px] font-medium'>
    <span className={`capitalize ${COLORS[deal.status]}`}>{deal.status}</span>
    {isStale(deal) && (
      <span className='rounded-md border border-secondary px-2 py-0.5 text-secondary'>Stale</span>
    )}
  </span>
);

DealStatus.propTypes = {
  deal: PropTypes.shape({
    status: PropTypes.string.isRequired,
    last_activity_at: PropTypes.string.isRequired,
  }).isRequired,
};

export default DealStatus;
