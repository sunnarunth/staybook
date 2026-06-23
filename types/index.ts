export interface Property {
  id: string
  user_id: string
  name: string
  slug: string
  location: string
  checkin_time: string
  checkout_time: string
  host_name: string
  host_phone: string
  created_at: string
  view_count: number
}

export interface Section {
  id: string
  property_id: string
  title: string
  content: string
  icon: string
  color: string
  sort_order: number
  created_at: string
}

export interface Profile {
  id: string
  email: string
  full_name: string
}
