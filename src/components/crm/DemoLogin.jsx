import { useEffect, useState } from "react";
import PropTypes from "prop-types";

// Pick a made-up person. There is no password, because this only runs on my machine.
const DemoLogin = ({ crm, onLogIn, onError }) => {
  const [people, setPeople] = useState(null);
  const [loggingIn, setLoggingIn] = useState(false);

  useEffect(() => {
    crm.listDemoUsers().then(setPeople).catch(onError);
  }, [crm, onError]);

  const handleLogIn = (person) => {
    setLoggingIn(true);
    crm
      .logIn(person.id)
      .then(onLogIn)
      .catch((error) => {
        setLoggingIn(false);
        onError(error);
      });
  };

  return (
    <section aria-labelledby='demo-login'>
      <h2 id='demo-login' className='text-white font-bold text-[24px]'>Log in as</h2>
      {people === null ? (
        <p className='mt-4 text-secondary'>Loading...</p>
      ) : (
        <ul className='list-none mt-6 grid gap-4 sm:grid-cols-2'>
          {people.map((person) => (
            <li key={person.id}>
              <button
                type='button'
                disabled={loggingIn}
                onClick={() => handleLogIn(person)}
                className='focus-ring w-full text-left bg-tertiary rounded-2xl p-5 border border-transparent hover:border-accent'
              >
                <span className='block text-white font-bold text-[18px]'>{person.name}</span>
                <span className='block mt-1 text-secondary text-[15px]'>
                  {person.role} at {person.company}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};

DemoLogin.propTypes = {
  crm: PropTypes.object.isRequired,
  onLogIn: PropTypes.func.isRequired,
  onError: PropTypes.func.isRequired,
};

export default DemoLogin;
