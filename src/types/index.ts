export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  iconName: string;
  badge: string;
  features: string[];
}

export interface AppointmentFormData {
  fullName: string;
  phone: string;
  email: string;
  treatment: string;
  preferredDate: string;
  preferredTime: string;
  notes?: string;
}

export interface TrustIndicator {
  number: string;
  label: string;
  description: string;
}
