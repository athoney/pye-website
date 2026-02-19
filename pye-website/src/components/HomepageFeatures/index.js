import clsx from 'clsx';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

const FeatureList = [
  {
    title: 'Ready-to-Teach/Use Resources',
    Svg: require('@site/static/img/ready-to-teach.svg').default,
    description: (
      <>
        Skip the hours of prep work. Our library is packed with easily accessible, step-by-step projects designed to get your classroom or coding club up and running with physical computing quickly.
      </>
    ),
  },
  {
    title: 'Focus on Computational Thinking',
    Svg: require('@site/static/img/thinking.svg').default,
    description: (
      <>
        We provide the structured activities so you can focus on guiding the students. Our resources go beyond just writing code—they teach young engineers how to break down complex problems, spot patterns, and design logical solutions.
      </>
    ),
  },
  {
    title: 'Powered by Micro:bit',
    Svg: require('@site/static/img/powered-by.svg').default,
    description: (
      <>
        Bring code to life in the real world. Our projects heavily utilize the BBC micro:bit, allowing kids to combine straightforward programming with physical sensors, LEDs, and interactive hardware for hands-on STEM learning.
      </>
    ),
  },
];

function Feature({ Svg, title, description }) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center">
        <Svg className={styles.featureSvg} role="img" />
      </div>
      <div className="text--center padding-horiz--md">
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures() {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
