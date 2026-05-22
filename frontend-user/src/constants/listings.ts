export const LISTING_PROPERTY_TYPES = [
  { label: 'Room', value: 'room' },
  { label: 'House', value: 'house' },
] as const

export const BILLING_TYPES = [
  { label: 'All inclusive', value: 'inclusive' },
  { label: 'Bills excluded', value: 'excluded' },
] as const

export const LISTING_SORT_OPTIONS = [
  { label: 'Newest first', value: 'newest' },
  { label: 'Price: low to high', value: 'price_asc' },
  { label: 'Price: high to low', value: 'price_desc' },
  { label: 'Available soonest', value: 'availability_asc' },
] as const

export const LISTING_STATUS_LABELS: Record<string, string> = {
  draft: 'Draft',
  live: 'Live',
  paused: 'Paused',
  expired: 'Expired',
  pending_review: 'Pending review',
}

export const CONTACT_CHANNELS = [
  { label: 'Phone', value: 'phone', icon: 'pi pi-phone' },
  { label: 'Email', value: 'email', icon: 'pi pi-envelope' },
  { label: 'WhatsApp', value: 'whatsapp', icon: 'pi pi-whatsapp' },
  { label: 'Telegram', value: 'telegram', icon: 'pi pi-send' },
  { label: 'SMS', value: 'sms', icon: 'pi pi-comment' },
  { label: 'Other', value: 'other', icon: 'pi pi-ellipsis-h' },
] as const

export const LISTING_FORM_STEPS = [
  { id: 'basics', label: 'Basics', icon: 'pi pi-home' },
  { id: 'pricing', label: 'Pricing & bills', icon: 'pi pi-wallet' },
  { id: 'details', label: 'Home details', icon: 'pi pi-users' },
  { id: 'location', label: 'Location', icon: 'pi pi-map-marker' },
  { id: 'contact', label: 'Contact', icon: 'pi pi-phone' },
  { id: 'photos', label: 'Photos & description', icon: 'pi pi-images' },
  { id: 'review', label: 'Review', icon: 'pi pi-check' },
] as const
