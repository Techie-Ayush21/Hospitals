import { useId, useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  RotateCcw,
} from 'lucide-react';
import {
  ANY_DOCTOR_LABEL,
  getDepartmentById,
  getDoctorsForDepartment,
  hospitalData,
} from '../data/hospitalData';
import type { TimeSlot } from '../data/hospitalData';
import { getTodayIsoIST } from '../utils/opdStatus';
import {
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  isValidIndianMobile,
} from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

interface AppointmentFormProps {
  idPrefix: string;
  preselectedDepartmentId?: string;
  preselectedDoctorId?: string;
  selectionNonce?: number;
  highlightNotice?: string | null;
}

interface FormErrors {
  patientName?: string;
  age?: string;
  phone?: string;
  departmentId?: string;
  preferredDate?: string;
  slot?: string;
}

export function AppointmentForm({
  idPrefix,
  preselectedDepartmentId = '',
  preselectedDoctorId = '',
  selectionNonce = 0,
  highlightNotice = null,
}: AppointmentFormProps) {
  const reactId = useId();
  const fieldId = (name: string) => `${idPrefix}-${reactId}-${name}`;
  const todayIso = useMemo(() => getTodayIsoIST(), []);

  const [patientName, setPatientName] = useState('');
  const [age, setAge] = useState('');
  const [phone, setPhone] = useState('');
  const [departmentId, setDepartmentId] = useState(
    preselectedDepartmentId || hospitalData.departments[0].id
  );
  const [doctorId, setDoctorId] = useState(preselectedDoctorId || 'any');
  const [preferredDate, setPreferredDate] = useState(todayIso);
  const [slot, setSlot] = useState<TimeSlot>(hospitalData.bookingSlots[0]);
  const [notes, setNotes] = useState('');

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedState, setSubmittedState] = useState<{
    message: string;
    whatsappUrl: string;
    departmentName: string;
    doctorName: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const [prevNonce, setPrevNonce] = useState(selectionNonce);
  if (selectionNonce !== prevNonce) {
    setPrevNonce(selectionNonce);
    if (preselectedDepartmentId) {
      setDepartmentId(preselectedDepartmentId);
    }
    if (preselectedDoctorId) {
      setDoctorId(preselectedDoctorId);
    } else if (preselectedDepartmentId) {
      const deptDoctors = getDoctorsForDepartment(preselectedDepartmentId);
      setDoctorId(deptDoctors.length === 1 ? deptDoctors[0].id : 'any');
    }
    setSubmittedState(null);
    setCopied(false);
  }

  const availableDoctors = useMemo(
    () => getDoctorsForDepartment(departmentId),
    [departmentId]
  );

  // If department changes manually, keep doctor selection valid
  const handleDepartmentChange = (nextDeptId: string) => {
    setDepartmentId(nextDeptId);
    setErrors((prev) => ({ ...prev, departmentId: undefined }));
    const matching = getDoctorsForDepartment(nextDeptId);
    if (doctorId !== 'any' && !matching.some((d) => d.id === doctorId)) {
      setDoctorId(matching.length === 1 ? matching[0].id : 'any');
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};

    if (!patientName.trim() || patientName.trim().length < 2) {
      next.patientName = 'Please enter the patient’s full name.';
    }

    const numericAge = Number(age.trim());
    if (!age.trim() || !Number.isInteger(numericAge) || numericAge < 1 || numericAge > 115) {
      next.age = 'Enter a valid age between 1 and 115.';
    }

    if (!isValidIndianMobile(phone)) {
      next.phone = 'Enter a valid 10-digit Indian mobile number.';
    }

    if (!departmentId) {
      next.departmentId = 'Please select a department.';
    }

    if (!preferredDate) {
      next.preferredDate = 'Please select a preferred date.';
    } else if (preferredDate < todayIso) {
      next.preferredDate = 'Please choose today or a future date.';
    }

    if (!slot) {
      next.slot = 'Please select a preferred time slot.';
    }

    return next;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      const firstKey = Object.keys(validationErrors)[0];
      const el = document.getElementById(fieldId(firstKey));
      el?.focus();
      return;
    }

    const department = getDepartmentById(departmentId);
    const departmentName = department?.name ?? 'General Consultation';
    const selectedDoc = hospitalData.doctors.find((d) => d.id === doctorId);
    const doctorName = selectedDoc ? selectedDoc.name : ANY_DOCTOR_LABEL;

    const message = buildWhatsAppMessage({
      patientName,
      age,
      phone,
      departmentName,
      doctorName,
      preferredDate,
      slot,
      notes,
    });
    const whatsappUrl = buildWhatsAppUrl(message);

    setSubmittedState({
      message,
      whatsappUrl,
      departmentName,
      doctorName,
    });
    setCopied(false);

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const handleCopyMessage = async () => {
    if (!submittedState) return;
    try {
      await navigator.clipboard.writeText(submittedState.message);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = submittedState.message;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        setTimeout(() => setCopied(false), 3000);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  const handleReset = () => {
    setSubmittedState(null);
    setCopied(false);
    setPatientName('');
    setAge('');
    setPhone('');
    setNotes('');
    setPreferredDate(todayIso);
    setSlot(hospitalData.bookingSlots[0]);
    setErrors({});
  };

  if (submittedState) {
    return (
      <div className="space-y-5" role="status" aria-live="polite">
        <div className="flex items-start gap-3 rounded-lg border border-[#CCFBF1] bg-[#F0FDFA] p-4">
          <CheckCircle2
            className="mt-0.5 h-6 w-6 shrink-0 text-[#0D7A7A]"
            strokeWidth={1.8}
          />
          <div>
            <h3 className="font-heading text-[18px] font-semibold text-[#0F2A44]">
              Appointment Request Ready on WhatsApp
            </h3>
            <p className="mt-1 text-[15px] leading-relaxed text-[#334155]">
              We opened WhatsApp with your details for{' '}
              <strong className="font-semibold text-[#0F2A44]">
                {submittedState.departmentName}
              </strong>{' '}
              ({submittedState.doctorName}). Please tap Send in WhatsApp so our reception team can confirm your slot.
            </p>
          </div>
        </div>

        <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4">
          <p className="text-[12px] font-semibold uppercase tracking-wider text-[#475569]">
            Pre-filled Message Preview
          </p>
          <pre className="mt-2 whitespace-pre-wrap break-words font-sans text-[14px] leading-relaxed text-[#1E293B]">
            {submittedState.message}
          </pre>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <a
            href={submittedState.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#0D7A7A] px-4 py-2.5 text-[15px] font-semibold text-white hover:bg-[#0A6363] transition-colors"
          >
            <WhatsAppIcon className="h-[18px] w-[18px]" />
            <span>Open WhatsApp Again</span>
            <ExternalLink className="h-4 w-4" strokeWidth={1.8} />
          </a>

          <button
            type="button"
            onClick={handleCopyMessage}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-[#CBD5E1] bg-white px-4 py-2.5 text-[15px] font-semibold text-[#0F2A44] hover:bg-[#F8FAFC] transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-[#0D7A7A]" strokeWidth={2.2} />
                <span className="text-[#0D7A7A]">Message Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" strokeWidth={1.8} />
                <span>Copy Message</span>
              </>
            )}
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#E2E8F0] text-[14px] text-[#475569]">
          <span>On desktop without WhatsApp Web? Copy and share or call reception directly.</span>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 font-semibold text-[#0F2A44] hover:text-[#0D7A7A] cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" strokeWidth={1.8} />
            <span>Edit or book another</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {highlightNotice && (
        <div className="flex items-center gap-2 rounded-lg border border-[#CCFBF1] bg-[#F0FDFA] px-3.5 py-2.5 text-[14px] font-medium text-[#0D7A7A]">
          <CheckCircle2 className="h-4 w-4 shrink-0" strokeWidth={2} />
          <span>{highlightNotice}</span>
        </div>
      )}

      {/* Row 1: Name & Age */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
        <div className="sm:col-span-8">
          <label
            htmlFor={fieldId('patientName')}
            className="mb-1.5 block text-[14px] font-semibold text-[#0F2A44]"
          >
            Patient Full Name <span className="text-[#B91C1C]">*</span>
          </label>
          <input
            id={fieldId('patientName')}
            type="text"
            autoComplete="name"
            placeholder="e.g. Rajesh Kumar"
            value={patientName}
            onChange={(e) => {
              setPatientName(e.target.value);
              if (errors.patientName) setErrors((p) => ({ ...p, patientName: undefined }));
            }}
            aria-invalid={Boolean(errors.patientName)}
            aria-describedby={errors.patientName ? fieldId('patientName-error') : undefined}
            className="clinical-input"
            required
          />
          {errors.patientName && (
            <p
              id={fieldId('patientName-error')}
              role="alert"
              className="mt-1.5 inline-flex items-center gap-1 text-[13px] font-medium text-[#B91C1C]"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
              <span>{errors.patientName}</span>
            </p>
          )}
        </div>

        <div className="sm:col-span-4">
          <label
            htmlFor={fieldId('age')}
            className="mb-1.5 block text-[14px] font-semibold text-[#0F2A44]"
          >
            Age (Years) <span className="text-[#B91C1C]">*</span>
          </label>
          <input
            id={fieldId('age')}
            type="number"
            inputMode="numeric"
            min={1}
            max={115}
            placeholder="e.g. 42"
            value={age}
            onChange={(e) => {
              setAge(e.target.value);
              if (errors.age) setErrors((p) => ({ ...p, age: undefined }));
            }}
            aria-invalid={Boolean(errors.age)}
            aria-describedby={errors.age ? fieldId('age-error') : undefined}
            className="clinical-input"
            required
          />
          {errors.age && (
            <p
              id={fieldId('age-error')}
              role="alert"
              className="mt-1.5 inline-flex items-center gap-1 text-[13px] font-medium text-[#B91C1C]"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
              <span>{errors.age}</span>
            </p>
          )}
        </div>
      </div>

      {/* Row 2: Mobile Number */}
      <div>
        <label
          htmlFor={fieldId('phone')}
          className="mb-1.5 block text-[14px] font-semibold text-[#0F2A44]"
        >
          Mobile Number (10 digits) <span className="text-[#B91C1C]">*</span>
        </label>
        <div
          className={`flex min-h-[46px] items-center overflow-hidden rounded-[8px] border bg-white transition-colors ${
            errors.phone
              ? 'border-[#B91C1C] ring-3 ring-[#B91C1C]/10'
              : 'border-[#CBD5E1] hover:border-[#94A3B8] focus-within:border-[#0D7A7A] focus-within:ring-3 focus-within:ring-[#0D7A7A]/15'
          }`}
        >
          <span
            className="flex shrink-0 items-center self-stretch border-r border-[#E2E8F0] bg-[#F8FAFC] px-3.5 text-[15px] font-medium text-[#475569] select-none"
            aria-hidden="true"
          >
            +91
          </span>
          <input
            id={fieldId('phone')}
            type="tel"
            inputMode="tel"
            autoComplete="tel-national"
            placeholder="98765 43210"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
            }}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? fieldId('phone-error') : undefined}
            className="w-full min-w-0 bg-transparent px-3.5 py-2.5 text-[16px] leading-normal text-[#1E293B] placeholder:text-[#64748B] focus:outline-none"
            required
          />
        </div>
        {errors.phone && (
          <p
            id={fieldId('phone-error')}
            role="alert"
            className="mt-1.5 inline-flex items-center gap-1 text-[13px] font-medium text-[#B91C1C]"
          >
            <AlertCircle className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
            <span>{errors.phone}</span>
          </p>
        )}
      </div>

      {/* Row 3: Department & Doctor */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor={fieldId('departmentId')}
            className="mb-1.5 block text-[14px] font-semibold text-[#0F2A44]"
          >
            Department / Speciality <span className="text-[#B91C1C]">*</span>
          </label>
          <select
            id={fieldId('departmentId')}
            value={departmentId}
            onChange={(e) => handleDepartmentChange(e.target.value)}
            aria-invalid={Boolean(errors.departmentId)}
            className="clinical-input"
            required
          >
            {hospitalData.departments.map((dept) => (
              <option key={dept.id} value={dept.id}>
                {dept.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor={fieldId('doctorId')}
            className="mb-1.5 block text-[14px] font-semibold text-[#0F2A44]"
          >
            Preferred Doctor
          </label>
          <select
            id={fieldId('doctorId')}
            value={doctorId}
            onChange={(e) => setDoctorId(e.target.value)}
            className="clinical-input"
          >
            <option value="any">{ANY_DOCTOR_LABEL}</option>
            {availableDoctors.map((doc) => (
              <option key={doc.id} value={doc.id}>
                {doc.name} ({doc.departmentLabel})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Row 4: Preferred Date */}
      <div>
        <label
          htmlFor={fieldId('preferredDate')}
          className="mb-1.5 block text-[14px] font-semibold text-[#0F2A44]"
        >
          Preferred Date <span className="text-[#B91C1C]">*</span>
        </label>
        <input
          id={fieldId('preferredDate')}
          type="date"
          min={todayIso}
          value={preferredDate}
          onChange={(e) => {
            setPreferredDate(e.target.value);
            if (errors.preferredDate) setErrors((p) => ({ ...p, preferredDate: undefined }));
          }}
          aria-invalid={Boolean(errors.preferredDate)}
          aria-describedby={errors.preferredDate ? fieldId('preferredDate-error') : undefined}
          className="clinical-input"
          required
        />
        {errors.preferredDate && (
          <p
            id={fieldId('preferredDate-error')}
            role="alert"
            className="mt-1.5 inline-flex items-center gap-1 text-[13px] font-medium text-[#B91C1C]"
          >
            <AlertCircle className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
            <span>{errors.preferredDate}</span>
          </p>
        )}
      </div>

      {/* Row 5: Preferred Time Slot */}
      <fieldset>
        <legend className="mb-1.5 block text-[14px] font-semibold text-[#0F2A44]">
          Preferred Time Slot <span className="text-[#B91C1C]">*</span>
        </legend>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          {hospitalData.bookingSlots.map((option) => {
            const selected = slot === option;
            const [period, range] = option.split(': ');
            return (
              <label
                key={option}
                className={`flex cursor-pointer flex-col rounded-lg border px-3 py-2.5 text-left transition-colors ${
                  selected
                    ? 'border-[#0D7A7A] bg-[#F0FDFA] text-[#0F2A44] ring-1 ring-[#0D7A7A]'
                    : 'border-[#CBD5E1] bg-white text-[#334155] hover:border-[#94A3B8]'
                }`}
              >
                <input
                  type="radio"
                  name={`${idPrefix}-timeSlot`}
                  value={option}
                  checked={selected}
                  onChange={() => setSlot(option)}
                  className="sr-only"
                />
                <span className="text-[14px] font-semibold">{period}</span>
                <span className="text-[12px] text-[#475569]">{range}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {/* Row 6: Optional Symptoms / Notes */}
      <div>
        <label
          htmlFor={fieldId('notes')}
          className="mb-1.5 block text-[14px] font-semibold text-[#0F2A44]"
        >
          Reason for Visit / Symptoms{' '}
          <span className="font-normal text-[#64748B]">(Optional)</span>
        </label>
        <textarea
          id={fieldId('notes')}
          rows={2}
          maxLength={240}
          placeholder="e.g. Knee pain since 2 weeks, follow-up X-ray review"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="clinical-input resize-none"
        />
      </div>

      {/* Submit */}
      <button
        type="submit"
        className="flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-lg bg-[#0D7A7A] px-5 py-3 text-[16px] font-semibold text-white hover:bg-[#0A6363] active:bg-[#085252] transition-colors cursor-pointer"
      >
        <WhatsAppIcon className="h-5 w-5 shrink-0" />
        <span>Send Appointment Request on WhatsApp</span>
      </button>

      <p className="text-center text-[13px] text-[#475569]">
        No payment is collected online. Fees are paid directly at the hospital reception.
      </p>
    </form>
  );
}
