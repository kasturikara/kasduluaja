interface UserProps {
  id: string;
  name: string;
  username: string;
  password: string;
  role: "admin" | "annggota" | "bendahara";
}

interface EventProps {
  id: string;
  title: string;
  description: string;
  target_amount: number;
  deadline: string;
  created_by: string;
  user?: UserProps;
  created_at?: string;
}

interface EventMemberProps {
  id: string;
  event_id: string;
  event?: EventProps;
  user_id: string;
  user?: UserProps;
  joined_at: string;
}

interface KasProps {
  id: string;
  user_id: string;
  user?: UserProps;
  event_id?: string;
  event?: EventProps;
  type: string;
  amount: number;
  week: number;
  month: number;
  year: number;
  status: string;
  note?: string;
  created_by?: string;
  created_at: string;
}

interface AttendanceProps {
  id: string;
  user_id: string;
  user?: UserProps;
  event_id?: string;
  event?: EventProps;
  week: number;
  month: number;
  year: number;
  status: string;
  note?: string;
  created_by?: string;
  created_at: string;
}
