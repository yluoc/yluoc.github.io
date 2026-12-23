import React from 'react';

const ProfileIntroduction: React.FC = () => {
  return (
    <section className="section dark profileIntroduction">
      <div className="section-inner">
        <h2>About Me</h2>
        <p>
          I graduated from the <strong>University at Buffalo</strong> with a B.S. in Computer
          Science &amp; Engineering, and now work as a Computer Systems Engineer at{' '}
          <a href="https://www.lncompute.com/" target="_blank" rel="noopener noreferrer">
            LN Compute
          </a>
          , a digital infrastructure company. My day-to-day is building and running the data
          pipelines, monitoring, and internal tools that keep a large fleet of machines healthy
          &mdash; from ingesting telemetry to alerting on failures and automating routine operations.
        </p>
        <p>
          Outside of work, I&apos;m drawn to <strong>backend and data systems that have to stay
          correct under pressure</strong>: payment and ledger systems where every cent has to add
          up, real-time streaming pipelines that handle high event volumes and late data, and
          experimentation platforms where the statistics have to be right, not just fast. I enjoy
          designing for failure, tuning performance, and backing every claim with measurements
          &mdash; load tests, fault injection, and independent checks.
        </p>
        <p>
          Beyond systems work, I have a soft spot for <strong>mathematics</strong> &mdash;
          if I hadn&apos;t picked CSE, math would have been the other path.
        </p>
        <span className="profileHonor">Numbers don&apos;t lie &mdash; systems do.</span>
      </div>
    </section>
  );
};

export default ProfileIntroduction;
