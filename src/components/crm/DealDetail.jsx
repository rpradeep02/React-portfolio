import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import PropTypes from "prop-types";

import DealForm from "./DealForm";
import DealStatus from "./DealStatus";
import { formatDay, formatDaysAgo, formatMoney } from "./format";

const DealDetail = ({ crm, id, onError }) => {
  // undefined while loading, null when it does not exist or is someone else's.
  const [deal, setDeal] = useState(undefined);

  useEffect(() => {
    crm
      .getDeal(id)
      .then(setDeal)
      .catch((error) => (error.status === 404 ? setDeal(null) : onError(error)));
  }, [crm, id, onError]);

  const backLink = (
    <Link
      to='/crm-demo'
      className='focus-ring inline-flex items-center min-h-[44px] text-secondary hover:text-white'
    >
      &larr; Back to deals
    </Link>
  );

  if (deal === undefined) return <p className='text-secondary'>Loading...</p>;
  if (deal === null) {
    return (
      <>
        {backLink}
        <p className='mt-4 text-white'>
          Deal not found. It does not exist, or this person may not see it.
        </p>
      </>
    );
  }

  return (
    <>
      {backLink}
      <article className='mt-4'>
        <h2 className='text-white font-bold text-[26px] sm:text-[32px] break-words'>{deal.name}</h2>
        <div className='mt-2'><DealStatus deal={deal} /></div>

        <dl className='mt-6 bg-tertiary rounded-2xl p-5 grid gap-4 grid-cols-2 sm:grid-cols-4'>
          {[
            ["Account", deal.account],
            ["Owner", deal.owner],
            ["Amount", formatMoney(deal.amount)],
            ["Last activity", formatDaysAgo(deal.last_activity_at)],
          ].map(([label, value]) => (
            <div key={label}>
              <dt className='text-secondary text-[13px]'>{label}</dt>
              <dd className='mt-1 text-white break-words'>{value}</dd>
            </div>
          ))}
        </dl>

        <DealForm crm={crm} deal={deal} onSaved={setDeal} onError={onError} />

        <h3 className='mt-10 text-white font-bold text-[20px]'>Notes</h3>
        <ul className='list-none mt-4 flex flex-col gap-4'>
          {deal.notes.map((note) => (
            <li key={note.id} className='bg-tertiary rounded-2xl p-5'>
              <p className='text-secondary text-[13px]'>
                {note.author}, {formatDay(note.created_at)}
              </p>
              {/* Notes hold text from outside, so they are always plain text. Never use
                  dangerouslySetInnerHTML or Markdown here. */}
              <p className='mt-2 text-white whitespace-pre-wrap break-words'>{note.body}</p>
            </li>
          ))}
        </ul>
      </article>
    </>
  );
};

DealDetail.propTypes = {
  crm: PropTypes.object.isRequired,
  id: PropTypes.string.isRequired,
  onError: PropTypes.func.isRequired,
};

export default DealDetail;
