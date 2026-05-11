import { useMutation, useQueryClient } from "@tanstack/react-query"
import { apiFetch } from "@/lib/api"
import type { ApiUser } from "./api"

export interface UpsertProfilePayload {
  // Personal
  fatherName?: string | null
  motherName?: string | null
  guardianName?: string | null
  guardianRelation?: string | null
  dateOfBirth?: string | null
  aadharNumber?: string | null
  bloodGroup?: "A+" | "A-" | "B+" | "B-" | "AB+" | "AB-" | "O+" | "O-" | null

  // Contact
  mobile?: string | null
  whatsapp?: string | null
  personalEmail?: string | null

  // Address
  address?: string | null
  addressDistrict?: string | null

  // IVEST
  ivestBatch?: number | null

  // Madhyamik
  madhyamikSchool?: string | null
  madhyamikBoard?: string | null
  madhyamikYear?: number | null
  madhyamikGpa?: number | null
  madhyamikBengaliMarks?: number | null
  madhyamikBengaliGrade?: string | null
  madhyamikEnglishMarks?: number | null
  madhyamikEnglishGrade?: string | null
  madhyamikMathMarks?: number | null
  madhyamikMathGrade?: string | null
  madhyamikPhysicalScienceMarks?: number | null
  madhyamikPhysicalScienceGrade?: string | null
  madhyamikLifeScienceMarks?: number | null
  madhyamikLifeScienceGrade?: string | null
  madhyamikHistoryMarks?: number | null
  madhyamikHistoryGrade?: string | null
  madhyamikGeographyMarks?: number | null
  madhyamikGeographyGrade?: string | null
  madhyamikExtraSubjects?: { subjectName: string; marks?: number | null; grade?: string | null }[]

  // Higher Secondary
  hsSchool?: string | null
  hsBoard?: string | null
  hsYear?: number | null
  hsGroup?: string | null
  hsGpa?: number | null
  hsBengaliMarks?: number | null
  hsBengaliGrade?: string | null
  hsEnglishMarks?: number | null
  hsEnglishGrade?: string | null
  hsSubjects?: { subjectName: string; marks?: number | null; grade?: string | null }[]

  // Graduation
  graduationStatus?: "ongoing" | "completed" | "dropped" | "not_applicable"
  graduationInstitution?: string | null
  graduationDepartment?: string | null
  graduationCurrentSemester?: number | null
  graduationPassingYear?: number | null
  graduationCgpa?: number | null
}

export function useCreateStudent() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (data: { name: string; email: string; password: string }) =>
      apiFetch<{ user: ApiUser }>("/api/v1/users", {
        method: "POST",
        body: JSON.stringify({ ...data, role: "student" }),
      }).then((res) => res.user),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["users"] }),
  })
}

export function useUpsertStudentProfile() {
  return useMutation({
    mutationFn: ({ userId, data }: { userId: string; data: UpsertProfilePayload }) =>
      apiFetch(`/api/v1/profile/students/${userId}`, {
        method: "PUT",
        body: JSON.stringify(data),
      }),
  })
}
