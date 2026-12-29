export interface TicketFormData {
  organisationName: string;
  submittedBy: 'self' | 'on_behalf';
  contactNumber: string;
  date: string; // dd-MM-yyyy
  priority: string;
  module: string;
  category: string;
  platform: string;
  status: string; // default 'Open'
  subject: string;
  description: string;
}

export interface DropdownOptions {
  priority: string[];
  module: string[];
  category: string[];
  platform: string[];
}

export interface TicketRecord {
  Id: string;
  Name: string;
}
