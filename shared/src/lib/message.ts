// 👇 define all message names in ONE place
export const MSG = {
  GET_LOGS: { cmd: 'get_logs' },
  GET_USERS: { cmd: 'get_users' },
} as const;

// optional: common DTO
export interface AttendanceLog {
  userId: string;
  timestamp: string;
}
