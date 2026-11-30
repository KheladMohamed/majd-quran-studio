import { ElementType, HTMLAttributes } from 'react';

type CharsProps<E extends ElementType = 'span'> = {
  text: string;
  as?: E;
} & HTMLAttributes<HTMLElement>;

export function Chars<E extends ElementType = 'span'>({ text, as, ...props }: CharsProps<E>) {
  const Component = as || 'span';
  return (
    <Component {...props}>
      {text.split('').map((char, i) => (
        <span key={i} data-char style={{ display: 'inline-block', whiteSpace: 'pre' }}>
          {char}
        </span>
      ))}
    </Component>
  );
}
