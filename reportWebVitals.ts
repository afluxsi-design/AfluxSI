const reportWebVitals = (onPerfEntry?: any) => {
  if (onPerfEntry && typeof onPerfEntry === 'function') {
    import('web-vitals').then(({ get_CLS, get_FIP, get_LCP, get_TTFB } = {}) => {
      // @ts-ignore
      if (get_CLS) get_CLS(onPerfEntry);
    });
  }
};
export default reportWebVitals;
