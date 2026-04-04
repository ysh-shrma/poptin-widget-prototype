export const ICONS = ['🔒', '⚙️', '🏷️', '💬', '⭐', '📦']

export const GOAL_DEFAULTS = {
  email: {
    ctaText: 'Join our list',
    headline: 'Get early access',
    description: 'Sign up to be the first to know.',
    trigger: 'exit',
    delay: 5,
    emailFirst: true,
    layout: 'slide',
    popupType: 'announcement',
  },
  discount: {
    ctaText: 'Get 10% off now!',
    headline: 'Get 10% off today',
    description: 'Use code at checkout. Limited time.',
    trigger: 'delay',
    delay: 5,
    emailFirst: false,
    layout: 'slide',
    popupType: 'announcement',
  },
  announcement: {
    ctaText: 'See the collection',
    headline: 'Check out our latest collection',
    description: 'New fall collection is now on sale',
    trigger: 'delay',
    delay: 5,
    emailFirst: false,
    layout: 'slide',
    popupType: 'announcement',
  },
  cart: {
    ctaText: 'Complete my order',
    headline: "Wait! Don't leave yet…",
    description: 'Your cart is still waiting for you.',
    trigger: 'exit',
    delay: 5,
    emailFirst: false,
    layout: 'lightbox',
    popupType: 'announcement',
  },
  traffic: {
    ctaText: 'Browse now',
    headline: 'See our latest products',
    description: 'Explore our newest arrivals.',
    trigger: 'scroll',
    delay: 5,
    emailFirst: false,
    layout: 'bar',
    popupType: 'announcement',
  },
}

export const GOALS = [
  { id: 'email',        icon: '✉️',  title: 'Grow my email list',          desc: 'Capture leads before revealing your content or offer.' },
  { id: 'discount',     icon: '🏷️',  title: 'Show a discount or offer',    desc: 'Promote a coupon, percentage off, or free shipping.' },
  { id: 'announcement', icon: '📢',  title: 'Make an announcement',         desc: 'Share news, a sale, or a launch with a banner.' },
  { id: 'cart',         icon: '🛒',  title: 'Reduce cart abandonment',      desc: 'Catch visitors before they leave your store.' },
  { id: 'traffic',      icon: '🚀',  title: 'Drive traffic to a page',     desc: 'Push clicks to a product, sale, or landing page.' },
]

export const STEP_META = [
  { label: 'Widget Tab',    sub: 'How visitors open it' },
  { label: 'Popup Type',    sub: 'What it shows' },
  { label: 'Popup Design',  sub: 'Content & layout' },
  { label: 'When & Who',    sub: 'Triggers & targeting' },
]

export const NEXT_LABELS = [
  'Next: Popup Type →',
  'Next: Popup Design →',
  'Next: When & Who →',
  'Save & Go Live',
]

export const TIME_REMAINING = ['~4 min remaining', '~3 min remaining', '~2 min remaining', '~1 min remaining']

export const initialState = {
  screen: 'goal',
  step: 1,
  goal: null,
  widgetName: 'My Widget #1',
  ctaText: 'Get 10% off now!',
  icon: 0,
  position: 'right',
  popupType: 'announcement',
  wooEnabled: false,
  emailFirst: false,
  layout: 'slide',
  headline: 'Check out our latest collection',
  description: 'New fall collection is now on sale',
  trigger: 'delay',
  delay: 5,
  desktopEnabled: true,
  mobileEnabled: true,
  pages: 'all',
  previewDevice: 'desktop',
}
