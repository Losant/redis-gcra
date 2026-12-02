import tk from 'timekeeper';

export const mochaHooks = {
  afterEach: () => {
    tk.reset();
  }
};
