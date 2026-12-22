import { useEffect, useState } from "react";

import PageShell from "../components/PageShell";
import LiveCrm from "../components/crm/LiveCrm";
import { styles } from "../styles";
import { loadCrmData } from "../data/crm";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

const CrmDemo = () => {
  useDocumentTitle("CRM demo");
  const [data, setData] = useState(null);

  useEffect(() => {
    loadCrmData().then(setData);
  }, []);

  return (
    <PageShell>
      <p className={styles.sectionSubText}>Safe AI agent demo</p>
      <h1 className={styles.sectionHeadText}>CRM.</h1>
      <p className='mt-4 text-secondary text-[17px] leading-[30px]'>
        Two made-up companies, Acme and Globex, share this small CRM. Each person sees only
        the deals they are allowed to see.
      </p>

      {data && !data.isLive && (
        <p className='mt-10 bg-tertiary rounded-2xl p-6 text-white'>
          No recordings yet. This page will play recordings of real runs. It is not
          connected to a live system.
        </p>
      )}
      {data?.isLive && <LiveCrm crm={data} />}
    </PageShell>
  );
};

export default CrmDemo;
