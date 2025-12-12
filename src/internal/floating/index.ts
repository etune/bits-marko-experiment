import { computePosition, autoUpdate, flip, shift, offset, arrow } from '@floating-ui/dom';

export interface FloatingOptions {
  placement?: string;
  offset?: number;
  arrowPadding?: number;
  arrowElement?: HTMLElement | null;
  strategy?: 'absolute' | 'fixed';
}

export function setupFloating(
  referenceEl: HTMLElement,
  floatingEl: HTMLElement,
  options: FloatingOptions = {}
) {
  const cleanup = autoUpdate(referenceEl, floatingEl, () => {
    const middleware = [
        offset(options.offset ?? 5),
        flip(),
        shift({ padding: 5 })
    ];

    if (options.arrowElement) {
        middleware.push(arrow({ element: options.arrowElement, padding: options.arrowPadding ?? 0 }));
    }

    computePosition(referenceEl, floatingEl, {
      placement: (options.placement as any) || 'bottom',
      middleware,
      strategy: options.strategy || 'absolute',
    }).then(({ x, y, placement, middlewareData, strategy }) => {
      Object.assign(floatingEl.style, {
        position: strategy,
        left: `${x}px`,
        top: `${y}px`,
      });
      
      // Access attributes via setAttribute for data-state
      floatingEl.setAttribute('data-side', placement.split('-')[0]);

      if (options.arrowElement && middlewareData.arrow) {
        const { x: arrowX, y: arrowY } = middlewareData.arrow;
        
        const staticSide = {
          top: 'bottom',
          right: 'left',
          bottom: 'top',
          left: 'right',
        }[placement.split('-')[0]];

        Object.assign(options.arrowElement.style, {
          left: arrowX != null ? `${arrowX}px` : '',
          top: arrowY != null ? `${arrowY}px` : '',
          right: '',
          bottom: '',
          [staticSide as string]: '-4px', // approximation
        });
      }
    });
  });

  return cleanup;
}
