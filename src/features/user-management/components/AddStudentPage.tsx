"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import {
  User, BookOpen, GraduationCap, ChevronRight, ChevronLeft,
  Check, Phone, MapPin, Droplets, Hash, Users, Mail, Lock,
  School, Calendar, Plus, Trash2,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useCreateStudent, useUpsertStudentProfile, type UpsertProfilePayload } from "../student-api"
import { toast } from "sonner"
import { cn } from "@/lib/utils"

// ─── Types ────────────────────────────────────────────────────────────────────

interface AccountForm {
  name: string
  email: string
  password: string
  confirmPassword: string
}

interface PersonalForm {
  fatherName: string
  motherName: string
  dateOfBirth: string
  bloodGroup: string
  nidNumber: string
  mobile: string
  whatsapp: string
  personalEmail: string
  addressVillage: string
  addressUpazila: string
  addressDistrict: string
  ivestBatch: string
}

interface SubjectRow {
  subjectName: string
  marks: string
  grade: string
}

interface EducationForm {
  // Madhyamik
  madhyamikSchool: string
  madhyamikBoard: string
  madhyamikYear: string
  madhyamikGpa: string
  madhyamikBengaliMarks: string; madhyamikBengaliGrade: string
  madhyamikEnglishMarks: string; madhyamikEnglishGrade: string
  madhyamikMathMarks: string; madhyamikMathGrade: string
  madhyamikPhysicalScienceMarks: string; madhyamikPhysicalScienceGrade: string
  madhyamikLifeScienceMarks: string; madhyamikLifeScienceGrade: string
  madhyamikHistoryMarks: string; madhyamikHistoryGrade: string
  madhyamikGeographyMarks: string; madhyamikGeographyGrade: string
  madhyamikExtraSubjects: SubjectRow[]
  // Higher Secondary
  hsSchool: string
  hsBoard: string
  hsYear: string
  hsGroup: string
  hsGpa: string
  hsBengaliMarks: string; hsBengaliGrade: string
  hsEnglishMarks: string; hsEnglishGrade: string
  hsSubjects: SubjectRow[]
  // Graduation
  graduationStatus: string
  graduationInstitution: string
  graduationDepartment: string
  graduationCurrentSemester: string
  graduationPassingYear: string
  graduationCgpa: string
}

// ─── Constants ────────────────────────────────────────────────────────────────

const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"]
const GRAD_STATUSES = [
  { value: "not_applicable", label: "Not applicable" },
  { value: "ongoing", label: "Ongoing" },
  { value: "completed", label: "Completed" },
  { value: "dropped", label: "Dropped" },
]
const EMPTY_SUBJECT: SubjectRow = { subjectName: "", marks: "", grade: "" }

const EMPTY_ACCOUNT: AccountForm = { name: "", email: "", password: "", confirmPassword: "" }
const EMPTY_PERSONAL: PersonalForm = {
  fatherName: "", motherName: "", dateOfBirth: "", bloodGroup: "", nidNumber: "",
  mobile: "", whatsapp: "", personalEmail: "",
  addressVillage: "", addressUpazila: "", addressDistrict: "", ivestBatch: "",
}
const EMPTY_EDUCATION: EducationForm = {
  madhyamikSchool: "", madhyamikBoard: "", madhyamikYear: "", madhyamikGpa: "",
  madhyamikBengaliMarks: "", madhyamikBengaliGrade: "",
  madhyamikEnglishMarks: "", madhyamikEnglishGrade: "",
  madhyamikMathMarks: "", madhyamikMathGrade: "",
  madhyamikPhysicalScienceMarks: "", madhyamikPhysicalScienceGrade: "",
  madhyamikLifeScienceMarks: "", madhyamikLifeScienceGrade: "",
  madhyamikHistoryMarks: "", madhyamikHistoryGrade: "",
  madhyamikGeographyMarks: "", madhyamikGeographyGrade: "",
  madhyamikExtraSubjects: [],
  hsSchool: "", hsBoard: "", hsYear: "", hsGroup: "", hsGpa: "",
  hsBengaliMarks: "", hsBengaliGrade: "",
  hsEnglishMarks: "", hsEnglishGrade: "",
  hsSubjects: [{ ...EMPTY_SUBJECT }],
  graduationStatus: "not_applicable",
  graduationInstitution: "", graduationDepartment: "",
  graduationCurrentSemester: "", graduationPassingYear: "", graduationCgpa: "",
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function num(v: string) { const n = parseFloat(v); return isNaN(n) ? null : n }
function int(v: string) { const n = parseInt(v); return isNaN(n) ? null : n }
function str(v: string) { return v.trim() || null }

// ─── Step indicator ───────────────────────────────────────────────────────────

const STEPS = [
  { label: "Account", icon: User },
  { label: "Personal", icon: Users },
  { label: "Education", icon: GraduationCap },
]

function StepIndicator({ current }: { current: number }) {
  return (
    <div className="flex items-center gap-0 mb-8">
      {STEPS.map((step, i) => {
        const Icon = step.icon
        const done = i < current
        const active = i === current
        return (
          <div key={i} className="flex items-center">
            <div className="flex flex-col items-center">
              <div className={cn(
                "w-9 h-9 rounded-full flex items-center justify-center border-2 transition-colors",
                done && "bg-primary border-primary text-white",
                active && "bg-primary/10 border-primary text-primary",
                !done && !active && "bg-muted border-border text-muted-foreground"
              )}>
                {done ? <Check className="w-4 h-4" /> : <Icon className="w-4 h-4" />}
              </div>
              <span className={cn(
                "text-[11px] font-medium mt-1",
                active ? "text-primary" : done ? "text-foreground" : "text-muted-foreground"
              )}>{step.label}</span>
            </div>
            {i < STEPS.length - 1 && (
              <div className={cn("h-0.5 w-16 mx-1 mb-4 transition-colors", i < current ? "bg-primary" : "bg-border")} />
            )}
          </div>
        )
      })}
    </div>
  )
}

// ─── Reusable sub-components ──────────────────────────────────────────────────

function SectionHeading({ children }: { children: React.ReactNode }) {
  return <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">{children}</p>
}

function FieldGroup({ children }: { children: React.ReactNode }) {
  return <div className="space-y-4">{children}</div>
}

function Row({ children, cols = 2 }: { children: React.ReactNode; cols?: 2 | 3 }) {
  return <div className={cn("grid gap-4", cols === 2 ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1 sm:grid-cols-3")}>{children}</div>
}

function Field({ label, icon, children }: { label: string; icon?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <Label className="text-sm">{label}</Label>
      {icon ? (
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">{icon}</span>
          <div className="[&>input]:pl-9 [&>textarea]:pl-9">{children}</div>
        </div>
      ) : children}
    </div>
  )
}

function SubjectMarksRow({
  label, marksKey, gradeKey, values, onChange,
}: {
  label: string
  marksKey: string
  gradeKey: string
  values: Record<string, string>
  onChange: (k: string, v: string) => void
}) {
  return (
    <div className="grid grid-cols-[1fr_80px_80px] gap-2 items-end">
      <div className="text-sm font-medium text-muted-foreground self-center">{label}</div>
      <div className="space-y-1">
        <Label className="text-[10px] text-muted-foreground">Marks</Label>
        <Input
          type="number" min={0} max={100} placeholder="—"
          value={values[marksKey]} onChange={(e) => onChange(marksKey, e.target.value)}
          className="text-sm h-8"
        />
      </div>
      <div className="space-y-1">
        <Label className="text-[10px] text-muted-foreground">Grade</Label>
        <Input
          placeholder="A+"
          value={values[gradeKey]} onChange={(e) => onChange(gradeKey, e.target.value)}
          className="text-sm h-8"
        />
      </div>
    </div>
  )
}

// ─── Step 1: Account ──────────────────────────────────────────────────────────

function StepAccount({ form, onChange }: { form: AccountForm; onChange: (k: keyof AccountForm, v: string) => void }) {
  return (
    <FieldGroup>
      <SectionHeading>Login credentials</SectionHeading>
      <Field label="Full name *">
        <Input placeholder="e.g. Sumaiya Akter" value={form.name} onChange={(e) => onChange("name", e.target.value)} required />
      </Field>
      <Field label="Email *" icon={<Mail className="w-4 h-4" />}>
        <Input type="email" placeholder="student@example.com" value={form.email} onChange={(e) => onChange("email", e.target.value)} required />
      </Field>
      <Row>
        <Field label="Password *" icon={<Lock className="w-4 h-4" />}>
          <Input type="password" placeholder="Min. 8 characters" value={form.password} onChange={(e) => onChange("password", e.target.value)} minLength={8} required />
        </Field>
        <Field label="Confirm password *" icon={<Lock className="w-4 h-4" />}>
          <Input type="password" placeholder="Repeat password" value={form.confirmPassword} onChange={(e) => onChange("confirmPassword", e.target.value)} required />
        </Field>
      </Row>
    </FieldGroup>
  )
}

// ─── Step 2: Personal ─────────────────────────────────────────────────────────

function StepPersonal({ form, onChange }: { form: PersonalForm; onChange: (k: keyof PersonalForm, v: string) => void }) {
  return (
    <div className="space-y-6">
      <div>
        <SectionHeading>Basic info</SectionHeading>
        <FieldGroup>
          <Row>
            <Field label="Father's name">
              <Input placeholder="Father's full name" value={form.fatherName} onChange={(e) => onChange("fatherName", e.target.value)} />
            </Field>
            <Field label="Mother's name">
              <Input placeholder="Mother's full name" value={form.motherName} onChange={(e) => onChange("motherName", e.target.value)} />
            </Field>
          </Row>
          <Row>
            <Field label="Date of birth" icon={<Calendar className="w-4 h-4" />}>
              <Input type="date" value={form.dateOfBirth} onChange={(e) => onChange("dateOfBirth", e.target.value)} />
            </Field>
            <Field label="Blood group" icon={<Droplets className="w-4 h-4" />}>
              <select
                value={form.bloodGroup}
                onChange={(e) => onChange("bloodGroup", e.target.value)}
                className="flex h-9 w-full rounded-md border border-input bg-background px-3 pl-9 py-1 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-ring"
              >
                <option value="">Select…</option>
                {BLOOD_GROUPS.map((bg) => <option key={bg} value={bg}>{bg}</option>)}
              </select>
            </Field>
          </Row>
          <Row>
            <Field label="NID number" icon={<Hash className="w-4 h-4" />}>
              <Input placeholder="National ID number" value={form.nidNumber} onChange={(e) => onChange("nidNumber", e.target.value)} />
            </Field>
            <Field label="IVEST batch">
              <Input type="number" min={1} placeholder="e.g. 12" value={form.ivestBatch} onChange={(e) => onChange("ivestBatch", e.target.value)} />
            </Field>
          </Row>
        </FieldGroup>
      </div>

      <div className="border-t pt-5">
        <SectionHeading>Contact</SectionHeading>
        <FieldGroup>
          <Row>
            <Field label="Mobile" icon={<Phone className="w-4 h-4" />}>
              <Input type="tel" placeholder="+880 1xxx xxxxxx" value={form.mobile} onChange={(e) => onChange("mobile", e.target.value)} />
            </Field>
            <Field label="WhatsApp" icon={<Phone className="w-4 h-4" />}>
              <Input type="tel" placeholder="+880 1xxx xxxxxx" value={form.whatsapp} onChange={(e) => onChange("whatsapp", e.target.value)} />
            </Field>
          </Row>
          <Field label="Personal email" icon={<Mail className="w-4 h-4" />}>
            <Input type="email" placeholder="personal@gmail.com" value={form.personalEmail} onChange={(e) => onChange("personalEmail", e.target.value)} />
          </Field>
        </FieldGroup>
      </div>

      <div className="border-t pt-5">
        <SectionHeading>Address</SectionHeading>
        <FieldGroup>
          <Row cols={3}>
            <Field label="Village / Area" icon={<MapPin className="w-4 h-4" />}>
              <Input placeholder="Village" value={form.addressVillage} onChange={(e) => onChange("addressVillage", e.target.value)} />
            </Field>
            <Field label="Upazila">
              <Input placeholder="Upazila" value={form.addressUpazila} onChange={(e) => onChange("addressUpazila", e.target.value)} />
            </Field>
            <Field label="District">
              <Input placeholder="District" value={form.addressDistrict} onChange={(e) => onChange("addressDistrict", e.target.value)} />
            </Field>
          </Row>
        </FieldGroup>
      </div>
    </div>
  )
}

// ─── Step 3: Education ────────────────────────────────────────────────────────

function DynamicSubjectList({
  rows, onChange, onAdd, onRemove,
  addLabel,
}: {
  rows: SubjectRow[]
  onChange: (i: number, k: keyof SubjectRow, v: string) => void
  onAdd: () => void
  onRemove: (i: number) => void
  addLabel: string
}) {
  return (
    <div className="space-y-2">
      {rows.map((row, i) => (
        <div key={i} className="grid grid-cols-[1fr_80px_80px_32px] gap-2 items-end">
          <div className="space-y-1">
            {i === 0 && <Label className="text-[10px] text-muted-foreground">Subject</Label>}
            <Input placeholder="Subject name" value={row.subjectName} onChange={(e) => onChange(i, "subjectName", e.target.value)} className="h-8 text-sm" />
          </div>
          <div className="space-y-1">
            {i === 0 && <Label className="text-[10px] text-muted-foreground">Marks</Label>}
            <Input type="number" min={0} max={100} placeholder="—" value={row.marks} onChange={(e) => onChange(i, "marks", e.target.value)} className="h-8 text-sm" />
          </div>
          <div className="space-y-1">
            {i === 0 && <Label className="text-[10px] text-muted-foreground">Grade</Label>}
            <Input placeholder="A+" value={row.grade} onChange={(e) => onChange(i, "grade", e.target.value)} className="h-8 text-sm" />
          </div>
          <Button type="button" variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive" onClick={() => onRemove(i)}>
            <Trash2 className="w-3.5 h-3.5" />
          </Button>
        </div>
      ))}
      <Button type="button" variant="outline" size="sm" className="text-xs h-7 mt-1" onClick={onAdd}>
        <Plus className="w-3 h-3 mr-1" />{addLabel}
      </Button>
    </div>
  )
}

function StepEducation({ form, onChange, onSubjectChange, onSubjectAdd, onSubjectRemove }: {
  form: EducationForm
  onChange: (k: keyof EducationForm, v: string) => void
  onSubjectChange: (list: "madhyamikExtraSubjects" | "hsSubjects", i: number, k: keyof SubjectRow, v: string) => void
  onSubjectAdd: (list: "madhyamikExtraSubjects" | "hsSubjects") => void
  onSubjectRemove: (list: "madhyamikExtraSubjects" | "hsSubjects", i: number) => void
}) {
  const f = form as unknown as Record<string, string>
  const handleChange = (k: string, v: string) => onChange(k as keyof EducationForm, v)

  return (
    <div className="space-y-8">
      {/* Madhyamik */}
      <div>
        <SectionHeading>Madhyamik (SSC)</SectionHeading>
        <div className="space-y-4">
          <Row>
            <Field label="School" icon={<School className="w-4 h-4" />}>
              <Input placeholder="School name" value={form.madhyamikSchool} onChange={(e) => onChange("madhyamikSchool", e.target.value)} />
            </Field>
            <Field label="Board">
              <Input placeholder="e.g. Dhaka" value={form.madhyamikBoard} onChange={(e) => onChange("madhyamikBoard", e.target.value)} />
            </Field>
          </Row>
          <Row>
            <Field label="Passing year">
              <Input type="number" min={1990} max={2100} placeholder="e.g. 2020" value={form.madhyamikYear} onChange={(e) => onChange("madhyamikYear", e.target.value)} />
            </Field>
            <Field label="GPA">
              <Input type="number" min={0} max={5} step={0.01} placeholder="e.g. 5.00" value={form.madhyamikGpa} onChange={(e) => onChange("madhyamikGpa", e.target.value)} />
            </Field>
          </Row>
          <div>
            <Label className="text-xs font-semibold text-muted-foreground mb-2 block">Subject marks</Label>
            <div className="space-y-1.5 rounded-lg border p-3 bg-muted/20">
              {[
                ["Bengali", "madhyamikBengaliMarks", "madhyamikBengaliGrade"],
                ["English", "madhyamikEnglishMarks", "madhyamikEnglishGrade"],
                ["Mathematics", "madhyamikMathMarks", "madhyamikMathGrade"],
                ["Physical Science", "madhyamikPhysicalScienceMarks", "madhyamikPhysicalScienceGrade"],
                ["Life Science", "madhyamikLifeScienceMarks", "madhyamikLifeScienceGrade"],
                ["History", "madhyamikHistoryMarks", "madhyamikHistoryGrade"],
                ["Geography", "madhyamikGeographyMarks", "madhyamikGeographyGrade"],
              ].map(([label, mk, gk]) => (
                <SubjectMarksRow key={mk} label={label} marksKey={mk} gradeKey={gk} values={f} onChange={handleChange} />
              ))}
            </div>
          </div>
          <div>
            <Label className="text-xs font-semibold text-muted-foreground mb-2 block">Optional extra subject</Label>
            <DynamicSubjectList
              rows={form.madhyamikExtraSubjects}
              onChange={(i, k, v) => onSubjectChange("madhyamikExtraSubjects", i, k, v)}
              onAdd={() => { if (form.madhyamikExtraSubjects.length < 1) onSubjectAdd("madhyamikExtraSubjects") }}
              onRemove={(i) => onSubjectRemove("madhyamikExtraSubjects", i)}
              addLabel="Add extra subject"
            />
          </div>
        </div>
      </div>

      <div className="border-t pt-6">
        <SectionHeading>Higher Secondary (HSC)</SectionHeading>
        <div className="space-y-4">
          <Row>
            <Field label="College" icon={<School className="w-4 h-4" />}>
              <Input placeholder="College name" value={form.hsSchool} onChange={(e) => onChange("hsSchool", e.target.value)} />
            </Field>
            <Field label="Board">
              <Input placeholder="e.g. Dhaka" value={form.hsBoard} onChange={(e) => onChange("hsBoard", e.target.value)} />
            </Field>
          </Row>
          <Row cols={3}>
            <Field label="Passing year">
              <Input type="number" min={1990} max={2100} placeholder="e.g. 2022" value={form.hsYear} onChange={(e) => onChange("hsYear", e.target.value)} />
            </Field>
            <Field label="Group">
              <Input placeholder="e.g. Science" value={form.hsGroup} onChange={(e) => onChange("hsGroup", e.target.value)} />
            </Field>
            <Field label="GPA">
              <Input type="number" min={0} max={5} step={0.01} placeholder="e.g. 4.50" value={form.hsGpa} onChange={(e) => onChange("hsGpa", e.target.value)} />
            </Field>
          </Row>
          <div>
            <Label className="text-xs font-semibold text-muted-foreground mb-2 block">Fixed subjects</Label>
            <div className="space-y-1.5 rounded-lg border p-3 bg-muted/20">
              {[
                ["Bengali", "hsBengaliMarks", "hsBengaliGrade"],
                ["English", "hsEnglishMarks", "hsEnglishGrade"],
              ].map(([label, mk, gk]) => (
                <SubjectMarksRow key={mk} label={label} marksKey={mk} gradeKey={gk} values={f} onChange={handleChange} />
              ))}
            </div>
          </div>
          <div>
            <Label className="text-xs font-semibold text-muted-foreground mb-2 block">Other subjects</Label>
            <DynamicSubjectList
              rows={form.hsSubjects}
              onChange={(i, k, v) => onSubjectChange("hsSubjects", i, k, v)}
              onAdd={() => onSubjectAdd("hsSubjects")}
              onRemove={(i) => onSubjectRemove("hsSubjects", i)}
              addLabel="Add subject"
            />
          </div>
        </div>
      </div>

      <div className="border-t pt-6">
        <SectionHeading>Graduation</SectionHeading>
        <div className="space-y-4">
          <Field label="Status">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {GRAD_STATUSES.map((s) => (
                <button
                  key={s.value}
                  type="button"
                  onClick={() => onChange("graduationStatus", s.value)}
                  className={cn(
                    "px-3 py-1.5 rounded-lg border text-sm transition-colors",
                    form.graduationStatus === s.value
                      ? "bg-primary text-primary-foreground border-primary"
                      : "border-border hover:bg-muted"
                  )}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </Field>
          {form.graduationStatus !== "not_applicable" && (
            <>
              <Row>
                <Field label="Institution" icon={<BookOpen className="w-4 h-4" />}>
                  <Input placeholder="University / College" value={form.graduationInstitution} onChange={(e) => onChange("graduationInstitution", e.target.value)} />
                </Field>
                <Field label="Department">
                  <Input placeholder="e.g. Computer Science" value={form.graduationDepartment} onChange={(e) => onChange("graduationDepartment", e.target.value)} />
                </Field>
              </Row>
              <Row>
                {form.graduationStatus === "ongoing" && (
                  <Field label="Current semester">
                    <Input type="number" min={1} placeholder="e.g. 4" value={form.graduationCurrentSemester} onChange={(e) => onChange("graduationCurrentSemester", e.target.value)} />
                  </Field>
                )}
                {form.graduationStatus === "completed" && (
                  <Field label="Passing year">
                    <Input type="number" min={1990} max={2100} placeholder="e.g. 2024" value={form.graduationPassingYear} onChange={(e) => onChange("graduationPassingYear", e.target.value)} />
                  </Field>
                )}
                <Field label="CGPA">
                  <Input type="number" min={0} max={4} step={0.01} placeholder="e.g. 3.75" value={form.graduationCgpa} onChange={(e) => onChange("graduationCgpa", e.target.value)} />
                </Field>
              </Row>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

// ─── Main page ────────────────────────────────────────────────────────────────

export function AddStudentPage() {
  const router = useRouter()
  const createStudent = useCreateStudent()
  const upsertProfile = useUpsertStudentProfile()

  const [step, setStep] = useState(0)
  const [account, setAccount] = useState<AccountForm>(EMPTY_ACCOUNT)
  const [personal, setPersonal] = useState<PersonalForm>(EMPTY_PERSONAL)
  const [education, setEducation] = useState<EducationForm>(EMPTY_EDUCATION)
  const [submitting, setSubmitting] = useState(false)

  function setAcc(k: keyof AccountForm, v: string) { setAccount((p) => ({ ...p, [k]: v })) }
  function setPer(k: keyof PersonalForm, v: string) { setPersonal((p) => ({ ...p, [k]: v })) }
  function setEdu(k: keyof EducationForm, v: string) { setEducation((p) => ({ ...p, [k]: v })) }

  function handleSubjectChange(list: "madhyamikExtraSubjects" | "hsSubjects", i: number, k: keyof SubjectRow, v: string) {
    setEducation((p) => {
      const rows = [...p[list]]
      rows[i] = { ...rows[i], [k]: v }
      return { ...p, [list]: rows }
    })
  }
  function handleSubjectAdd(list: "madhyamikExtraSubjects" | "hsSubjects") {
    setEducation((p) => ({ ...p, [list]: [...p[list], { ...EMPTY_SUBJECT }] }))
  }
  function handleSubjectRemove(list: "madhyamikExtraSubjects" | "hsSubjects", i: number) {
    setEducation((p) => ({ ...p, [list]: p[list].filter((_, idx) => idx !== i) }))
  }

  function validateStep(): boolean {
    if (step === 0) {
      if (!account.name.trim() || !account.email.trim() || !account.password || !account.confirmPassword) {
        toast.error("Please fill in all required fields"); return false
      }
      if (account.password.length < 8) {
        toast.error("Password must be at least 8 characters"); return false
      }
      if (account.password !== account.confirmPassword) {
        toast.error("Passwords do not match"); return false
      }
    }
    return true
  }

  function nextStep() {
    if (!validateStep()) return
    setStep((s) => s + 1)
  }

  function buildProfilePayload(): UpsertProfilePayload {
    const e = education
    return {
      fatherName: str(personal.fatherName),
      motherName: str(personal.motherName),
      dateOfBirth: str(personal.dateOfBirth),
      nidNumber: str(personal.nidNumber),
      bloodGroup: (str(personal.bloodGroup) as UpsertProfilePayload["bloodGroup"]) ?? null,
      mobile: str(personal.mobile),
      whatsapp: str(personal.whatsapp),
      personalEmail: str(personal.personalEmail),
      addressVillage: str(personal.addressVillage),
      addressUpazila: str(personal.addressUpazila),
      addressDistrict: str(personal.addressDistrict),
      ivestBatch: int(personal.ivestBatch),
      madhyamikSchool: str(e.madhyamikSchool),
      madhyamikBoard: str(e.madhyamikBoard),
      madhyamikYear: int(e.madhyamikYear),
      madhyamikGpa: num(e.madhyamikGpa),
      madhyamikBengaliMarks: int(e.madhyamikBengaliMarks),
      madhyamikBengaliGrade: str(e.madhyamikBengaliGrade),
      madhyamikEnglishMarks: int(e.madhyamikEnglishMarks),
      madhyamikEnglishGrade: str(e.madhyamikEnglishGrade),
      madhyamikMathMarks: int(e.madhyamikMathMarks),
      madhyamikMathGrade: str(e.madhyamikMathGrade),
      madhyamikPhysicalScienceMarks: int(e.madhyamikPhysicalScienceMarks),
      madhyamikPhysicalScienceGrade: str(e.madhyamikPhysicalScienceGrade),
      madhyamikLifeScienceMarks: int(e.madhyamikLifeScienceMarks),
      madhyamikLifeScienceGrade: str(e.madhyamikLifeScienceGrade),
      madhyamikHistoryMarks: int(e.madhyamikHistoryMarks),
      madhyamikHistoryGrade: str(e.madhyamikHistoryGrade),
      madhyamikGeographyMarks: int(e.madhyamikGeographyMarks),
      madhyamikGeographyGrade: str(e.madhyamikGeographyGrade),
      madhyamikExtraSubjects: e.madhyamikExtraSubjects
        .filter((r) => r.subjectName.trim())
        .map((r) => ({ subjectName: r.subjectName, marks: int(r.marks), grade: str(r.grade) })),
      hsSchool: str(e.hsSchool),
      hsBoard: str(e.hsBoard),
      hsYear: int(e.hsYear),
      hsGroup: str(e.hsGroup),
      hsGpa: num(e.hsGpa),
      hsBengaliMarks: int(e.hsBengaliMarks),
      hsBengaliGrade: str(e.hsBengaliGrade),
      hsEnglishMarks: int(e.hsEnglishMarks),
      hsEnglishGrade: str(e.hsEnglishGrade),
      hsSubjects: e.hsSubjects
        .filter((r) => r.subjectName.trim())
        .map((r) => ({ subjectName: r.subjectName, marks: int(r.marks), grade: str(r.grade) })),
      graduationStatus: e.graduationStatus as UpsertProfilePayload["graduationStatus"],
      graduationInstitution: str(e.graduationInstitution),
      graduationDepartment: str(e.graduationDepartment),
      graduationCurrentSemester: e.graduationStatus === "ongoing" ? int(e.graduationCurrentSemester) : null,
      graduationPassingYear: e.graduationStatus === "completed" ? int(e.graduationPassingYear) : null,
      graduationCgpa: num(e.graduationCgpa),
    }
  }

  async function handleSubmit() {
    setSubmitting(true)
    try {
      const user = await createStudent.mutateAsync({
        name: account.name.trim(),
        email: account.email.trim(),
        password: account.password,
      })
      await upsertProfile.mutateAsync({ userId: user.id, data: buildProfilePayload() })
      toast.success(`${user.name} added successfully`)
      router.push("/users")
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to add student"
      toast.error(msg)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      {/* Page header */}
      <div className="mb-6">
        <button
          onClick={() => (step > 0 ? setStep((s) => s - 1) : router.push("/users"))}
          className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors mb-4"
        >
          <ChevronLeft className="w-4 h-4" />
          {step > 0 ? "Back" : "User Management"}
        </button>
        <h1 className="text-2xl font-bold">Add Student</h1>
        <p className="text-sm text-muted-foreground mt-1">Fill in the details across all steps. Only account credentials are required.</p>
      </div>

      <StepIndicator current={step} />

      <div className="rounded-2xl border bg-card p-6 shadow-sm">
        {step === 0 && <StepAccount form={account} onChange={setAcc} />}
        {step === 1 && <StepPersonal form={personal} onChange={setPer} />}
        {step === 2 && (
          <StepEducation
            form={education}
            onChange={setEdu}
            onSubjectChange={handleSubjectChange}
            onSubjectAdd={handleSubjectAdd}
            onSubjectRemove={handleSubjectRemove}
          />
        )}

        {/* Navigation */}
        <div className="flex items-center justify-between mt-8 pt-5 border-t">
          <Button
            type="button"
            variant="outline"
            onClick={() => (step > 0 ? setStep((s) => s - 1) : router.push("/users"))}
          >
            <ChevronLeft className="w-4 h-4 mr-1" />{step === 0 ? "Cancel" : "Back"}
          </Button>

          {step < 2 ? (
            <Button type="button" onClick={nextStep}>
              Next<ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          ) : (
            <Button onClick={handleSubmit} disabled={submitting}>
              {submitting ? "Adding student…" : <><Check className="w-4 h-4 mr-1" />Add Student</>}
            </Button>
          )}
        </div>
      </div>

      {/* Step hint */}
      <p className="text-center text-xs text-muted-foreground mt-4">
        Step {step + 1} of {STEPS.length} — {STEPS[step].label}
      </p>
    </div>
  )
}
