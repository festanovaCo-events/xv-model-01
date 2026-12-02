import { TEMPLATE_STARTER_A } from './template-starter-a.theme';
import { TEMPLATE_STARTER_B } from './template-starter-b.theme';

describe('theme palette values', () => {
  it('uses the primary color for starter-b headings', () => {
    expect(TEMPLATE_STARTER_B.palette.heading).toBe('#3D5A80');
  });

  it('uses the quince rose for starter-a headings', () => {
    expect(TEMPLATE_STARTER_A.palette.heading).toBe('#C56E84');
  });

  it('uses a dedicated color for card headings', () => {
    expect(TEMPLATE_STARTER_A.palette.cardHeading).toBe('#B76A80');
    expect(TEMPLATE_STARTER_B.palette.cardHeading).toBe('#3D5A80');
  });
});
