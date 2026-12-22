import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import PropTypes from "prop-types";

import DealStatus from "./DealStatus";
import { formatDaysAgo, formatMoney } from "./format";

const DealList = ({ crm, user, onError }) => {
  const [deals, setDeals] = useState(null);

  useEffect(() => {
    crm.listDeals().then(setDeals).catch(onError);
  }, [crm, onError]);

  if (deals === null) return <p className='text-secondary'>Loading...</p>;

  const isManager = user.role === "manager";

  return (
    <section aria-labelledby='deal-list'>
      <h2 id='deal-list' className='text-white font-bold text-[24px]'>
        {isManager ? `All deals at ${user.company}` : "Your deals"} ({deals.length})
      </h2>
      <p className='mt-1 text-secondary text-[15px]'>Longest untouched first.</p>

      <ul className='list-none mt-6 flex flex-col gap-4'>
        {deals.map((deal) => (
          <li key={deal.id}>
            <Link
              to={`?deal=${deal.id}`}
              className='focus-ring block bg-tertiary rounded-2xl p-5 border border-transparent hover:border-accent'
            >
              <span className='flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1'>
                <span className='text-white font-bold text-[18px]'>{deal.name}</span>
                <span className='text-white'>{formatMoney(deal.amount)}</span>
              </span>
              <span className='mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-secondary text-[13px]'>
                <DealStatus deal={deal} />
                <span>Last activity {formatDaysAgo(deal.last_activity_at)}</span>
                {isManager && <span>Owner: {deal.owner}</span>}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
};

DealList.propTypes = {
  crm: PropTypes.object.isRequired,
  user: PropTypes.shape({
    role: PropTypes.string.isRequired,
    company: PropTypes.string.isRequired,
  }).isRequired,
  onError: PropTypes.func.isRequired,
};

export default DealList;
