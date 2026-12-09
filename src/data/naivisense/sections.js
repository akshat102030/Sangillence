/**
 * Authoritative NaiviSense section order, anchor IDs, and metadata.
 * Shared across NaiviSensePage section rendering and future internal navigation (Prompt 09).
 */
export const NAIVISENSE_BRAND = {
  parentCompany: 'Sangillence',
  productName: 'NaiviSense',
  presentationLine: 'Sangillence presents NaiviSense',
};

export const naiviSenseSections = [
  {
    id: 'overview',
    label: 'Overview',
    surface: 'default',
  },
  {
    id: 'product-overview',
    label: 'Product Overview',
    surface: 'alt',
  },
  {
    id: 'workflow-intelligence',
    label: 'Workflow Intelligence',
    surface: 'default',
  },
  {
    id: 'capabilities',
    label: 'Capabilities',
    surface: 'alt',
  },
  {
    id: 'product-tour',
    label: 'Product Tour',
    surface: 'default',
  },
  {
    id: 'book-demo',
    label: 'Book a Demo',
    surface: 'alt',
  },
];

export const naiviSenseMeta = {
  title: 'NaiviSense by Sangillence',
  description:
    'NaiviSense is a flagship technology product presented by Sangillence, structured across product overview, workflow intelligence, core capabilities, interactive product tour, and demo scheduling.',
  canonicalUrl: 'https://sangillence.com/naivisense',
};
