import 'altcha';

// Since version 3 the widget no longer fetches a new challenge when one expires
document.addEventListener('expired', ({ target }) => {
  if (target.matches?.('altcha-widget')) {
    target.verify();
  }
}, true);
