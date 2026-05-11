"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import {
  User, BookOpen, GraduationCap, ChevronRight, ChevronLeft,
  Check, Phone, MapPin, Droplets, Hash, Users, Mail, Lock,
  School, Plus, Trash2,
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
  guardianName: string
  guardianRelation: string
  dateOfBirth: string
  bloodGroup: string
  aadharNumber: string
  mobile: string
  whatsapp: string
  personalEmail: string
  address: string
  addressDistrict: string
  ivestBatch: string
}

interface SubjectRow {
  subjectName: string
  totalMarks: string   // default 100, user-editable
  marks: string        // obtained marks
  grade: string
}

interface EducationForm {
  // Madhyamik
  madhyamikSchool: string
  madhyamikBoard: string
  madhyamikYear: string
  madhyamikGpa: string
  madhyamikFixedSubjects: SubjectRow[]  // 7 fixed (names locked)
  madhyamikExtraSubjects: SubjectRow[]  // up to 1 optional extra
  // Higher Secondary
  hsSchool: string
  hsBoard: string
  hsYear: string
  hsGroup: string
  hsGpa: string
  hsFixedSubjects: SubjectRow[]  // Bengali + English (names locked)
  hsSubjects: SubjectRow[]       // dynamic other subjects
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
const MADHYAMIK_FIXED = ["Bengali", "English", "Mathematics", "Physical Science", "Life Science", "History", "Geography"]
const HS_FIXED = ["Bengali", "English"]

const mkRows = (names: string[]): SubjectRow[] =>
  names.map((n) => ({ subjectName: n, totalMarks: "100", marks: "", grade: "" }))

const EMPTY_SUBJECT: SubjectRow = { subjectName: "", totalMarks: "100", marks: "", grade: "" }
const EMPTY_ACCOUNT: AccountForm = { name: "", email: "", password: "", confirmPassword: "" }
const EMPTY_PERSONAL: PersonalForm = {
  fatherName: "", motherName: "", guardianName: "", guardianRelation: "",
  dateOfBirth: "", bloodGroup: "", aadharNumber: "",
  mobile: "", whatsapp: "", personalEmail: "",
  address: "", addressDistrict: "", ivestBatch: "",
}
const EMPTY_EDUCATION: EducationForm = {
  madhyamikSchool: "", madhyamikBoard: "", madhyamikYear: "", madhyamikGpa: "",
  madhyamikFixedSubjects: mkRows(MADHYAMIK_FIXED),
  madhyamikExtraSubjects: [],
  hsSchool: "", hsBoard: "", hsYear: "", hsGroup: "", hsGpa: "",
  hsFixedSubjects: mkRows(HS_FIXED),
  hsSubjects: [{ ...EMPTY_SUBJECT }],
  graduationStatus: "not_applicable",
  graduationInstitution: "", graduationDepartment: "",
  graduationCurrentSemester: "", graduationPassingYear: "", graduationCgpa: "",
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function num(v: string) { const n = parseFloat(v); return isNaN(n) ? null : n }
function int(v: string) { const n = parseInt(v); return isNaN(n) ? null : n }
function str(v: string) { return v.trim() || null }
function sumNum(rows: SubjectRow[], key: "totalMarks" | "marks") {
  return rows.reduce((acc, r) => acc + (parseInt(r[key]) || 0), 0)
}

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

// ─── Layout helpers ───────────────────────────────────────────────────────────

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
          <span className="absolute left-3 top-2.5 text-muted-foreground">{icon}</span>
          <div className="[&>input]:pl-9 [&>textarea]:pl-9">{children}</div>
        </div>
      ) : children}
    </div>
  )
}

// ─── DOB Picker ───────────────────────────────────────────────────────────────

const DOB_MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
]

function DatePickerField({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  // value is YYYY-MM-DD or ""
  const [yr, setYr] = useState(value ? value.slice(0, 4) : "")
  const [mo, setMo] = useState(value ? value.slice(5, 7) : "")
  const [dy, setDy] = useState(value ? value.slice(8, 10) : "")

  const daysInMonth = yr && mo ? new Date(+yr, +mo, 0).getDate() : 31
  const currentYear = new Date().getFullYear()

  function fire(newYr: string, newMo: string, newDy: string) {
    let safeDay = newDy
    if (newYr && newMo && newDy) {
      const dim = new Date(+newYr, +newMo, 0).getDate()
      if (+newDy > dim) { safeDay = String(dim).padStart(2, "0"); setDy(safeDay) }
    }
    if (newYr && newMo && safeDay) onChange(`${newYr}-${newMo}-${safeDay}`)
    else onChange("")
  }

  const sel = "flex h-9 w-full rounded-md border border-input bg-background px-2.5 py-1 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-ring"

  return (
    <div className="flex gap-2">
      <div className="flex-[1]">
        <select value={dy} onChange={(e) => { setDy(e.target.value); fire(yr, mo, e.target.value) }} className={sel}>
          <option value="">Day</option>
          {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((n) => (
            <option key={n} value={String(n).padStart(2, "0")}>{n}</option>
          ))}
        </select>
      </div>
      <div className="flex-[2]">
        <select value={mo} onChange={(e) => { setMo(e.target.value); fire(yr, e.target.value, dy) }} className={sel}>
          <option value="">Month</option>
          {DOB_MONTHS.map((name, i) => (
            <option key={i} value={String(i + 1).padStart(2, "0")}>{name}</option>
          ))}
        </select>
      </div>
      <div className="flex-[1.5]">
        <select value={yr} onChange={(e) => { setYr(e.target.value); fire(e.target.value, mo, dy) }} className={sel}>
          <option value="">Year</option>
          {Array.from({ length: currentYear - 1950 + 1 }, (_, i) => currentYear - i).map((y) => (
            <option key={y} value={String(y)}>{y}</option>
          ))}
        </select>
      </div>
    </div>
  )
}

// Prevents scroll wheel from changing number input values
const NumInput = (props: React.ComponentProps<typeof Input>) => (
  <Input {...props} onWheel={(e) => e.currentTarget.blur()} />
)

// ─── Subject Marks Table ──────────────────────────────────────────────────────

function SubjectMarksTable({
  fixedRows, dynamicRows,
  onFixedChange, onDynamicChange, onDynamicAdd, onDynamicRemove,
  maxDynamic, addLabel,
  gpa, onGpaChange,
}: {
  fixedRows: SubjectRow[]
  dynamicRows: SubjectRow[]
  onFixedChange: (i: number, k: keyof SubjectRow, v: string) => void
  onDynamicChange: (i: number, k: keyof SubjectRow, v: string) => void
  onDynamicAdd: () => void
  onDynamicRemove: (i: number) => void
  maxDynamic?: number
  addLabel: string
  gpa: string
  onGpaChange: (v: string) => void
}) {
  const allRows = [...fixedRows, ...dynamicRows]
  const totalSum = sumNum(allRows, "totalMarks")
  const obtainedSum = sumNum(allRows, "marks")
  const pct = totalSum > 0 && obtainedSum > 0
    ? ((obtainedSum / totalSum) * 100).toFixed(2) + "%"
    : "—"
  const canAddMore = maxDynamic == null || dynamicRows.length < maxDynamic

  return (
    <div className="rounded-lg border overflow-hidden text-sm">
      {/* Header */}
      <div className="grid grid-cols-[1fr_90px_90px_72px] bg-muted/60 border-b">
        <div className="px-3 py-2 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Subject</div>
        <div className="px-2 py-2 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground text-center">Total</div>
        <div className="px-2 py-2 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground text-center">Obtained</div>
        <div className="px-2 py-2 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground text-center">Grade</div>
      </div>

      {/* Fixed rows */}
      {fixedRows.map((row, i) => (
        <div key={i} className="grid grid-cols-[1fr_90px_90px_72px] border-b items-center">
          <div className="px-3 py-2 font-medium text-foreground">{row.subjectName}</div>
          <div className="px-2 py-1.5">
            <NumInput
              type="number" min={0} max={200}
              value={row.totalMarks}
              onChange={(e) => onFixedChange(i, "totalMarks", e.target.value)}
              className="h-7 text-sm text-center px-1"
            />
          </div>
          <div className="px-2 py-1.5">
            <NumInput
              type="number" min={0} max={200} placeholder="—"
              value={row.marks}
              onChange={(e) => onFixedChange(i, "marks", e.target.value)}
              className="h-7 text-sm text-center px-1"
            />
          </div>
          <div className="px-2 py-1.5">
            <Input
              placeholder="A+"
              value={row.grade}
              onChange={(e) => onFixedChange(i, "grade", e.target.value)}
              className="h-7 text-sm text-center px-1"
            />
          </div>
        </div>
      ))}

      {/* Dynamic rows */}
      {dynamicRows.map((row, i) => (
        <div key={i} className="grid grid-cols-[1fr_90px_90px_72px_32px] border-b items-center">
          <div className="px-2 py-1.5">
            <Input
              placeholder="Subject name"
              value={row.subjectName}
              onChange={(e) => onDynamicChange(i, "subjectName", e.target.value)}
              className="h-7 text-sm"
            />
          </div>
          <div className="px-2 py-1.5">
            <NumInput
              type="number" min={0} max={200}
              value={row.totalMarks}
              onChange={(e) => onDynamicChange(i, "totalMarks", e.target.value)}
              className="h-7 text-sm text-center px-1"
            />
          </div>
          <div className="px-2 py-1.5">
            <NumInput
              type="number" min={0} max={200} placeholder="—"
              value={row.marks}
              onChange={(e) => onDynamicChange(i, "marks", e.target.value)}
              className="h-7 text-sm text-center px-1"
            />
          </div>
          <div className="px-2 py-1.5">
            <Input
              placeholder="A+"
              value={row.grade}
              onChange={(e) => onDynamicChange(i, "grade", e.target.value)}
              className="h-7 text-sm text-center px-1"
            />
          </div>
          <div className="pr-1">
            <Button
              type="button" variant="ghost" size="icon"
              className="h-7 w-7 text-muted-foreground hover:text-destructive"
              onClick={() => onDynamicRemove(i)}
            >
              <Trash2 className="w-3.5 h-3.5" />
            </Button>
          </div>
        </div>
      ))}

      {/* Add row button */}
      {canAddMore && (
        <div className="px-3 py-2 border-b bg-muted/20">
          <Button type="button" variant="ghost" size="sm" className="text-xs h-6 text-muted-foreground" onClick={onDynamicAdd}>
            <Plus className="w-3 h-3 mr-1" />{addLabel}
          </Button>
        </div>
      )}

      {/* Totals footer */}
      <div className="grid grid-cols-[1fr_90px_90px_72px] bg-muted/40 border-t-2">
        <div className="px-3 py-2.5 text-xs font-bold text-foreground flex items-center gap-2">
          Total
          {pct !== "—" && (
            <span className="text-[11px] font-semibold text-primary bg-primary/10 px-1.5 py-0.5 rounded-full">
              {pct}
            </span>
          )}
        </div>
        <div className="px-2 py-2 text-center text-sm font-semibold text-foreground">{totalSum || "—"}</div>
        <div className="px-2 py-2 text-center text-sm font-semibold text-foreground">{obtainedSum || "—"}</div>
        <div className="px-2 py-1.5">
          <NumInput
            type="number" min={0} max={5} step={0.01}
            placeholder="GPA"
            value={gpa}
            onChange={(e) => onGpaChange(e.target.value)}
            className="h-7 text-sm text-center px-1"
          />
        </div>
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
            <Field label="Guardian name" icon={<Users className="w-4 h-4" />}>
              <Input placeholder="Guardian's full name" value={form.guardianName} onChange={(e) => onChange("guardianName", e.target.value)} />
            </Field>
            <Field label="Relation">
              <Input placeholder="e.g. Uncle, Elder brother" value={form.guardianRelation} onChange={(e) => onChange("guardianRelation", e.target.value)} />
            </Field>
          </Row>
          <Row>
            <Field label="Date of birth">
              <DatePickerField
                value={form.dateOfBirth}
                onChange={(v) => onChange("dateOfBirth", v)}
              />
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
            <Field label="Aadhar number">
              <Input
                placeholder="12-digit number"
                inputMode="numeric"
                maxLength={12}
                pattern="\d{12}"
                value={form.aadharNumber}
                onChange={(e) => onChange("aadharNumber", e.target.value.replace(/\D/g, "").slice(0, 12))}
              />
            </Field>
            <Field label="IVEST batch">
              <NumInput type="number" min={1} placeholder="e.g. 12" value={form.ivestBatch} onChange={(e) => onChange("ivestBatch", e.target.value)} />
            </Field>
          </Row>
        </FieldGroup>
      </div>
      <div className="border-t pt-5">
        <SectionHeading>Contact</SectionHeading>
        <FieldGroup>
          <Row>
            <Field label="Mobile" icon={<Phone className="w-4 h-4" />}>
              <Input type="tel" placeholder="+91 xxxxxxxxxx" value={form.mobile} onChange={(e) => onChange("mobile", e.target.value)} />
            </Field>
            <Field label="WhatsApp" icon={<Phone className="w-4 h-4" />}>
              <Input type="tel" placeholder="+91 xxxxxxxxxx" value={form.whatsapp} onChange={(e) => onChange("whatsapp", e.target.value)} />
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
          <Field label="Full address" icon={<MapPin className="w-4 h-4" />}>
            <Textarea
              placeholder="House no., street, village / area, block / municipality…"
              rows={3}
              value={form.address}
              onChange={(e) => onChange("address", e.target.value)}
              className="pl-9 resize-none"
            />
          </Field>
          <Field label="District">
            <Input placeholder="e.g. Murshidabad" value={form.addressDistrict} onChange={(e) => onChange("addressDistrict", e.target.value)} />
          </Field>
        </FieldGroup>
      </div>
    </div>
  )
}

// ─── Step 3: Education ────────────────────────────────────────────────────────

function StepEducation({ form, onChange, onFixedChange, onDynamicChange, onDynamicAdd, onDynamicRemove }: {
  form: EducationForm
  onChange: (k: keyof EducationForm, v: string) => void
  onFixedChange: (list: "madhyamikFixedSubjects" | "hsFixedSubjects", i: number, k: keyof SubjectRow, v: string) => void
  onDynamicChange: (list: "madhyamikExtraSubjects" | "hsSubjects", i: number, k: keyof SubjectRow, v: string) => void
  onDynamicAdd: (list: "madhyamikExtraSubjects" | "hsSubjects") => void
  onDynamicRemove: (list: "madhyamikExtraSubjects" | "hsSubjects", i: number) => void
}) {
  return (
    <div className="space-y-8">
      {/* Madhyamik */}
      <div>
        <SectionHeading>Madhyamik</SectionHeading>
        <div className="space-y-4">
          <Row>
            <Field label="School" icon={<School className="w-4 h-4" />}>
              <Input placeholder="School name" value={form.madhyamikSchool} onChange={(e) => onChange("madhyamikSchool", e.target.value)} />
            </Field>
            <Field label="Board">
              <Input placeholder="e.g. WBBSE" value={form.madhyamikBoard} onChange={(e) => onChange("madhyamikBoard", e.target.value)} />
            </Field>
          </Row>
          <Field label="Passing year">
            <NumInput type="number" min={1990} max={2100} placeholder="e.g. 2020" value={form.madhyamikYear} onChange={(e) => onChange("madhyamikYear", e.target.value)} className="max-w-[200px]" />
          </Field>
          <SubjectMarksTable
            fixedRows={form.madhyamikFixedSubjects}
            dynamicRows={form.madhyamikExtraSubjects}
            onFixedChange={(i, k, v) => onFixedChange("madhyamikFixedSubjects", i, k, v)}
            onDynamicChange={(i, k, v) => onDynamicChange("madhyamikExtraSubjects", i, k, v)}
            onDynamicAdd={() => onDynamicAdd("madhyamikExtraSubjects")}
            onDynamicRemove={(i) => onDynamicRemove("madhyamikExtraSubjects", i)}
            maxDynamic={1}
            addLabel="Add optional subject"
            gpa={form.madhyamikGpa}
            onGpaChange={(v) => onChange("madhyamikGpa", v)}
          />
        </div>
      </div>

      {/* Higher Secondary */}
      <div className="border-t pt-6">
        <SectionHeading>Higher Secondary</SectionHeading>
        <div className="space-y-4">
          <Row>
            <Field label="School" icon={<School className="w-4 h-4" />}>
              <Input placeholder="School name" value={form.hsSchool} onChange={(e) => onChange("hsSchool", e.target.value)} />
            </Field>
            <Field label="Board">
              <Input placeholder="e.g. WBCHSE" value={form.hsBoard} onChange={(e) => onChange("hsBoard", e.target.value)} />
            </Field>
          </Row>
          <Row>
            <Field label="Passing year">
              <NumInput type="number" min={1990} max={2100} placeholder="e.g. 2022" value={form.hsYear} onChange={(e) => onChange("hsYear", e.target.value)} />
            </Field>
            <Field label="Group">
              <Input placeholder="e.g. Science" value={form.hsGroup} onChange={(e) => onChange("hsGroup", e.target.value)} />
            </Field>
          </Row>
          <SubjectMarksTable
            fixedRows={form.hsFixedSubjects}
            dynamicRows={form.hsSubjects}
            onFixedChange={(i, k, v) => onFixedChange("hsFixedSubjects", i, k, v)}
            onDynamicChange={(i, k, v) => onDynamicChange("hsSubjects", i, k, v)}
            onDynamicAdd={() => onDynamicAdd("hsSubjects")}
            onDynamicRemove={(i) => onDynamicRemove("hsSubjects", i)}
            addLabel="Add subject"
            gpa={form.hsGpa}
            onGpaChange={(v) => onChange("hsGpa", v)}
          />
        </div>
      </div>

      {/* Graduation */}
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
                    <NumInput type="number" min={1} placeholder="e.g. 4" value={form.graduationCurrentSemester} onChange={(e) => onChange("graduationCurrentSemester", e.target.value)} />
                  </Field>
                )}
                {form.graduationStatus === "completed" && (
                  <Field label="Passing year">
                    <NumInput type="number" min={1990} max={2100} placeholder="e.g. 2024" value={form.graduationPassingYear} onChange={(e) => onChange("graduationPassingYear", e.target.value)} />
                  </Field>
                )}
                <Field label="CGPA">
                  <NumInput type="number" min={0} max={4} step={0.01} placeholder="e.g. 3.75" value={form.graduationCgpa} onChange={(e) => onChange("graduationCgpa", e.target.value)} />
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

  function handleFixedChange(list: "madhyamikFixedSubjects" | "hsFixedSubjects", i: number, k: keyof SubjectRow, v: string) {
    setEducation((p) => {
      const rows = [...p[list]]
      rows[i] = { ...rows[i], [k]: v }
      return { ...p, [list]: rows }
    })
  }
  function handleDynamicChange(list: "madhyamikExtraSubjects" | "hsSubjects", i: number, k: keyof SubjectRow, v: string) {
    setEducation((p) => {
      const rows = [...p[list]]
      rows[i] = { ...rows[i], [k]: v }
      return { ...p, [list]: rows }
    })
  }
  function handleDynamicAdd(list: "madhyamikExtraSubjects" | "hsSubjects") {
    setEducation((p) => ({ ...p, [list]: [...p[list], { ...EMPTY_SUBJECT }] }))
  }
  function handleDynamicRemove(list: "madhyamikExtraSubjects" | "hsSubjects", i: number) {
    setEducation((p) => ({ ...p, [list]: p[list].filter((_, idx) => idx !== i) }))
  }

  function validateStep(): boolean {
    if (step === 0) {
      if (!account.name.trim() || !account.email.trim() || !account.password || !account.confirmPassword) {
        toast.error("Please fill in all required fields"); return false
      }
      if (account.password.length < 8) { toast.error("Password must be at least 8 characters"); return false }
      if (account.password !== account.confirmPassword) { toast.error("Passwords do not match"); return false }
    }
    return true
  }

  function buildProfilePayload(): UpsertProfilePayload {
    const e = education
    const mf = e.madhyamikFixedSubjects  // [Bengali, English, Math, PhySci, LifeSci, History, Geography]
    const hf = e.hsFixedSubjects          // [Bengali, English]
    return {
      fatherName: str(personal.fatherName),
      motherName: str(personal.motherName),
      guardianName: str(personal.guardianName),
      guardianRelation: str(personal.guardianRelation),
      dateOfBirth: str(personal.dateOfBirth),
      aadharNumber: str(personal.aadharNumber),
      bloodGroup: (str(personal.bloodGroup) as UpsertProfilePayload["bloodGroup"]) ?? null,
      mobile: str(personal.mobile),
      whatsapp: str(personal.whatsapp),
      personalEmail: str(personal.personalEmail),
      address: str(personal.address),
      addressDistrict: str(personal.addressDistrict),
      ivestBatch: int(personal.ivestBatch),
      madhyamikSchool: str(e.madhyamikSchool),
      madhyamikBoard: str(e.madhyamikBoard),
      madhyamikYear: int(e.madhyamikYear),
      madhyamikGpa: num(e.madhyamikGpa),
      madhyamikBengaliMarks: int(mf[0]?.marks),
      madhyamikBengaliGrade: str(mf[0]?.grade),
      madhyamikEnglishMarks: int(mf[1]?.marks),
      madhyamikEnglishGrade: str(mf[1]?.grade),
      madhyamikMathMarks: int(mf[2]?.marks),
      madhyamikMathGrade: str(mf[2]?.grade),
      madhyamikPhysicalScienceMarks: int(mf[3]?.marks),
      madhyamikPhysicalScienceGrade: str(mf[3]?.grade),
      madhyamikLifeScienceMarks: int(mf[4]?.marks),
      madhyamikLifeScienceGrade: str(mf[4]?.grade),
      madhyamikHistoryMarks: int(mf[5]?.marks),
      madhyamikHistoryGrade: str(mf[5]?.grade),
      madhyamikGeographyMarks: int(mf[6]?.marks),
      madhyamikGeographyGrade: str(mf[6]?.grade),
      madhyamikExtraSubjects: e.madhyamikExtraSubjects
        .filter((r) => r.subjectName.trim())
        .map((r) => ({ subjectName: r.subjectName, marks: int(r.marks), grade: str(r.grade) })),
      hsSchool: str(e.hsSchool),
      hsBoard: str(e.hsBoard),
      hsYear: int(e.hsYear),
      hsGroup: str(e.hsGroup),
      hsGpa: num(e.hsGpa),
      hsBengaliMarks: int(hf[0]?.marks),
      hsBengaliGrade: str(hf[0]?.grade),
      hsEnglishMarks: int(hf[1]?.marks),
      hsEnglishGrade: str(hf[1]?.grade),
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
            onFixedChange={handleFixedChange}
            onDynamicChange={handleDynamicChange}
            onDynamicAdd={handleDynamicAdd}
            onDynamicRemove={handleDynamicRemove}
          />
        )}

        <div className="flex items-center justify-between mt-8 pt-5 border-t">
          <Button type="button" variant="outline" onClick={() => (step > 0 ? setStep((s) => s - 1) : router.push("/users"))}>
            <ChevronLeft className="w-4 h-4 mr-1" />{step === 0 ? "Cancel" : "Back"}
          </Button>
          {step < 2 ? (
            <Button type="button" onClick={() => { if (validateStep()) setStep((s) => s + 1) }}>
              Next<ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          ) : (
            <Button onClick={handleSubmit} disabled={submitting}>
              {submitting ? "Adding student…" : <><Check className="w-4 h-4 mr-1" />Add Student</>}
            </Button>
          )}
        </div>
      </div>

      <p className="text-center text-xs text-muted-foreground mt-4">
        Step {step + 1} of {STEPS.length} — {STEPS[step].label}
      </p>
    </div>
  )
}
