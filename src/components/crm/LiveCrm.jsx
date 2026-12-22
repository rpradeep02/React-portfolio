import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import PropTypes from "prop-types";

import DemoLogin from "./DemoLogin";
import DealList from "./DealList";
import DealDetail from "./DealDetail";

// Login, then the deal list, then one deal. The open deal is in the address (?deal=12), so
// the Back button works. `crm` is the data layer in src/data/crm.
const LiveCrm = ({ crm }) => {
  // undefined while loading, null when nobody is logged in.
  const [user, setUser] = useState(undefined);
  const [error, setError] = useState(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const dealId = searchParams.get("deal");

  const handleError = useCallback((problem) => {
    // The login ran out: back to the login list.
    if (problem.status === 401) setUser(null);
    else setError(problem.message);
  }, []);

  useEffect(() => {
    crm.getCurrentUser().then(setUser).catch(handleError);
  }, [crm, handleError]);

  const switchUser = (nextUser) => {
    setError(null);
    // The last person's open deal must not carry over to the next one.
    setSearchParams({}, { replace: true });
    setUser(nextUser);
  };

  const handleLogOut = () => crm.logOut().then(() => switchUser(null)).catch(handleError);

  let content = <p className='text-secondary'>Loading...</p>;
  if (error) {
    content = <p role='alert' className='text-red-400 font-medium break-words'>{error}</p>;
  } else if (user === null) {
    content = <DemoLogin crm={crm} onLogIn={switchUser} onError={handleError} />;
  } else if (user && dealId) {
    content = <DealDetail key={dealId} crm={crm} id={dealId} onError={handleError} />;
  } else if (user) {
    content = <DealList key={user.id} crm={crm} user={user} onError={handleError} />;
  }

  return (
    <div className='mt-10'>
      {user && (
        <div className='mb-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-2'>
          <p className='text-white'>
            Logged in as <strong>{user.name}</strong>, {user.role} at {user.company}
          </p>
          <button
            type='button'
            onClick={handleLogOut}
            className='focus-ring min-h-[44px] text-secondary hover:text-white underline'
          >
            Switch person
          </button>
        </div>
      )}
      {content}
    </div>
  );
};

LiveCrm.propTypes = {
  crm: PropTypes.object.isRequired,
};

export default LiveCrm;
