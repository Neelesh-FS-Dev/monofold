import { BUTTON_VARIANTS, type ButtonVariant, type ButtonVariantStyle } from './buttonVariants';

type ButtonProps = {
  href: string;
  label: string;
  variant?: ButtonVariant;
  /** Opens the link in a new tab. */
  external?: boolean;
  /** Marks the button as the current page's link, as the legacy export does. */
  active?: boolean;
};

const classes = (...names: (string | false | undefined)[]) => names.filter(Boolean).join(' ');

export function Button({ href, label, variant = 'base', external = false, active = false }: ButtonProps) {
  const style: ButtonVariantStyle = BUTTON_VARIANTS[variant];

  return (
    <a
      data-wf--button-style-one--variant={variant}
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      {...(active ? { 'aria-current': 'page' as const } : {})}
      className={classes('button-style-1', style.button, 'w-inline-block', active && 'w--current')}
    >
      <div className={classes('btn1-wrap-text', style.text)}>
        <div className="btn-text">
          <div className="btn-text-1">{label}</div>
          <div className="btn-text-2">{label}</div>
        </div>
      </div>
      <div className={classes('btn-wrap-icon', style.icon)}>
        <img loading="lazy" src={style.iconSrc} alt="BTN Icon" />
      </div>
    </a>
  );
}
