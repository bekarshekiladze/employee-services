export type DateOfBirth = {
  year: number;
  month: number;
  day: number;
};

export type Visa = {
  issuing_country: string;
  type: string;
  start_date: number;
  end_date: number;
};

export type Manager = {
  id: string;
  first_name: string;
  last_name: string;
};

export type Role = "Admin" | "HR" | "Employee";

export type Employee = {
  _id: string;
  isRemoteWork: boolean;
  user_avatar: string;
  first_name: string;
  last_name: string;
  first_native_name: string;
  last_native_name: string;
  middle_native_name: string;
  password: string;
  department: string;
  role: Role;
  building: string;
  room: string;
  date_birth: DateOfBirth;
  desk_number: number;
  manager: Manager | null;
  phone: string;
  email: string;
  skype: string;
  cnumber: string;
  citizenship: string;
  visa: Visa[];
};
