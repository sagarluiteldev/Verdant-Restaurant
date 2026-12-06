import React from 'react';
import { Reveal } from './Reveal';

/** Vertical ornament line above hero titles: small circle -> line -> large circle -> small circle */
export const VerticalLineTop: React.FC<{ delay?: number; animate?: boolean }> = ({
  delay = 0.4,
  animate = true,
}) => {
  const inner = (
    <>
      <div className="circle" />
      <div className="line-vertical" />
      <div className="circle-large" />
      <div className="circle" />
    </>
  );

  if (!animate) return <div className="line">{inner}</div>;

  return (
    <Reveal delay={delay} className="line">
      {inner}
    </Reveal>
  );
};

/** Vertical ornament line below hero titles & footer: small circle -> large circle -> line -> small circle */
export const VerticalLineBottom: React.FC<{ delay?: number; animate?: boolean }> = ({
  delay = 0.6,
  animate = true,
}) => {
  const inner = (
    <>
      <div className="circle" />
      <div className="circle-large top-margin" />
      <div className="line-vertical" />
      <div className="circle" />
    </>
  );

  if (!animate) return <div className="line">{inner}</div>;

  return (
    <Reveal delay={delay} className="line">
      {inner}
    </Reveal>
  );
};

/** Full-width horizontal divider with centered large circle */
export const HorizontalDivider: React.FC<{
  variant?: 'default' | 'margin' | 'short';
  animate?: boolean;
}> = ({ variant = 'default', animate = true }) => {
  const cls =
    variant === 'margin'
      ? 'line-space margin'
      : variant === 'short'
        ? 'line-space short'
        : 'line-space';

  const inner = (
    <>
      <div className="circle" />
      <div className="line-horizontal" />
      <div className="circle" />
      <div className="circle-large center" />
      <div className="circle" />
      <div className="line-horizontal" />
      <div className="circle" />
    </>
  );

  if (!animate) return <div className={cls}>{inner}</div>;

  return (
    <Reveal delay={0.1} className={cls}>
      {inner}
    </Reveal>
  );
};

/** Subtitle pill with flanking or leading decorative horizontal lines */
export const SubtitleBar: React.FC<{
  text: string;
  centered?: boolean;
  light?: boolean;
  delay?: number;
}> = ({ text, centered = false, light = false, delay = 0.1 }) => {
  const lineCls = light ? 'line-horizontal light' : 'line-horizontal';
  const circleCls = light ? 'circle light' : 'circle';
  const textCls = light ? 'text-subtitle light' : 'text-subtitle';

  return (
    <Reveal delay={delay} className="subtitle">
      <div className="line-subtitle">
        <div className={lineCls} />
        <div className={circleCls} />
      </div>
      <div className={textCls}>{text}</div>
      {centered && (
        <div className="line-subtitle">
          <div className={circleCls} />
          <div className={lineCls} />
        </div>
      )}
    </Reveal>
  );
};
