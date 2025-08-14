type UserRole = "admin" | "bendahara" | "sekretaris" | "anggota";

interface UserProps {
  id?: string;
  name: string;
  username: string;
  password: string;
  role: UserRole;
}

interface MemberProps {
  id?: string;
  name: string;
  contact_info?: string;
}

type ContributionStatus = "belum bayar" | "sudah bayar" | "terlambat";

interface MemberContributionProps {
  id?: string;
  member_id: string;
  member: MemberProps;
  amount: number;
  due_date: string;
  paid_date?: string;
  status: ContributionStatus;
}

type TransactionType = "in" | "out";

interface TransactionProps {
  id?: string;
  user_id: string;
  user: UserProps;
  type: TransactionType;
  amoundt: number;
  description?: string;
  date: string;
}

type ReportType = "weekly" | "monthly" | "custom";

interface ReportProps {
  id?: string;
  report_type: ReportType;
  start_date: string;
  end_date: string;
  generated_by: string;
  user: UserProps;
  generated_at: string;
}

interface MeetingProps {
  id?: string;
  meeting_date: string;
  week_number: number;
  year: number;
  notes?: string;
}

type AttendanceStatus = "hadir" | "tidak hadir" | "izin";

interface AttendanceProps {
  id?: string;
  meeting_id: string;
  meeting: MeetingProps;
  member_id: string;
  member: MemberProps;
  status: AttendanceStatus;
  recorded_by: string;
  user: UserProps;
  recorded_at?: string;
}
