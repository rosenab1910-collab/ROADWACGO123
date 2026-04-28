import { create } from "zustand";
import type { Complaint, ComplaintStatus } from "@/types";

interface ComplaintStore {
  complaints: Complaint[];
  selectedComplaint: Complaint | null;
  statusFilter: ComplaintStatus | "All";
  setComplaints: (complaints: Complaint[]) => void;
  setSelectedComplaint: (complaint: Complaint | null) => void;
  setStatusFilter: (statusFilter: ComplaintStatus | "All") => void;
  addComplaint: (complaint: Complaint) => void;
  updateComplaintStatus: (complaintId: string, status: ComplaintStatus) => void;
}

export const useComplaintStore = create<ComplaintStore>((set) => ({
  complaints: [],
  selectedComplaint: null,
  statusFilter: "All",
  setComplaints: (complaints) => set({ complaints }),
  setSelectedComplaint: (selectedComplaint) => set({ selectedComplaint }),
  setStatusFilter: (statusFilter) => set({ statusFilter }),
  addComplaint: (complaint) =>
    set((state) => ({
      complaints: [complaint, ...state.complaints],
    })),
  updateComplaintStatus: (complaintId, status) =>
    set((state) => ({
      complaints: state.complaints.map((complaint) =>
        complaint.id === complaintId ? { ...complaint, status } : complaint
      ),
      selectedComplaint:
        state.selectedComplaint?.id === complaintId
          ? { ...state.selectedComplaint, status }
          : state.selectedComplaint,
    })),
}));
