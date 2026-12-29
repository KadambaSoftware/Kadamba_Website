import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { TextField, MenuItem, Alert, CircularProgress } from '@mui/material';
import { CheckCircle2, Upload, FileText, X, Lock } from 'lucide-react';
import { PrimaryButton } from '../buttons/Buttons';
import { OPEN_ROLES } from '../../data/careers';
import { submitCareerApplication } from '../../services/careersService';
import {
  emailPattern,
  phonePattern,
  urlPattern,
  MAX_RESUME_SIZE_MB,
  validatePdfResume,
} from '../../utils/validators';

export default function CareerApplicationForm({ defaultPosition = '' }) {
  const [status, setStatus] = useState({ type: null, message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [resumeFile, setResumeFile] = useState(null);
  const [resumeError, setResumeError] = useState('');
  const fileInputRef = useRef(null);
  const submitLockRef = useRef(false);

  const {
    control,
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      position: defaultPosition || OPEN_ROLES[0].title,
      experience: '2–5 years',
      skills: '',
      linkedinUrl: '',
      portfolioUrl: '',
      message: '',
      _honey: '',
    },
  });

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const validationResult = validatePdfResume(file);
    if (validationResult !== true) {
      setResumeError(validationResult);
      setResumeFile(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }
    setResumeError('');
    setResumeFile(file);
  };

  const clearResume = () => {
    setResumeFile(null);
    setResumeError('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const onSubmit = async (values) => {
    if (submitLockRef.current || submitting) return;

    const fileCheck = validatePdfResume(resumeFile);
    if (fileCheck !== true) {
      setResumeError(fileCheck);
      return;
    }

    submitLockRef.current = true;
    setSubmitting(true);
    setStatus({ type: null, message: '' });

    try {
      const res = await submitCareerApplication(values, resumeFile);
      setStatus({ type: 'success', message: res.message });
      reset();
      clearResume();
    } catch (err) {
      setStatus({
        type: 'error',
        message: err.message || 'Unable to submit your application right now.',
      });
    } finally {
      setSubmitting(false);
      submitLockRef.current = false;
    }
  };

  if (status.type === 'success') {
    return (
      <div className="rounded-xl border border-[#A6D957] bg-[#F4F8F1] p-6 text-center sm:p-8">
        <CheckCircle2 className="mx-auto h-12 w-12 text-[#57952D]" />
        <h3 className="mt-4 font-display text-xl font-bold text-[#263238] sm:text-2xl">
          Application Submitted
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#64748B]">{status.message}</p>
        <button
          type="button"
          onClick={() => setStatus({ type: null, message: '' })}
          className="mt-6 min-h-[40px] rounded-lg px-4 py-2 text-sm font-semibold text-[#57952D] hover:bg-white"
        >
          Submit another application
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 sm:space-y-5" noValidate>
      {/* Hidden Honeypot Spam Protection */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
        {...register('_honey')}
      />

      {status.type === 'error' && (
        <Alert severity="error" onClose={() => setStatus({ type: null, message: '' })}>
          {status.message}
        </Alert>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Controller
          name="fullName"
          control={control}
          rules={{
            required: 'Full name is required',
            minLength: { value: 2, message: 'Enter at least 2 characters' },
          }}
          render={({ field }) => (
            <TextField
              {...field}
              label="Full Name *"
              fullWidth
              disabled={submitting}
              error={!!errors.fullName}
              helperText={errors.fullName?.message}
            />
          )}
        />
        <Controller
          name="email"
          control={control}
          rules={{
            required: 'Email address is required',
            pattern: { value: emailPattern, message: 'Enter a valid email address' },
          }}
          render={({ field }) => (
            <TextField
              {...field}
              label="Email Address *"
              type="email"
              fullWidth
              disabled={submitting}
              error={!!errors.email}
              helperText={errors.email?.message}
            />
          )}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Controller
          name="phone"
          control={control}
          rules={{
            required: 'Phone number is required',
            pattern: { value: phonePattern, message: 'Enter a valid phone number' },
          }}
          render={({ field }) => (
            <TextField
              {...field}
              label="Phone Number *"
              type="tel"
              placeholder="+91 98765 43210"
              fullWidth
              disabled={submitting}
              error={!!errors.phone}
              helperText={errors.phone?.message}
            />
          )}
        />
        <Controller
          name="experience"
          control={control}
          rules={{ required: 'Years of experience is required' }}
          render={({ field }) => (
            <TextField
              {...field}
              select
              label="Total Experience *"
              fullWidth
              disabled={submitting}
              error={!!errors.experience}
              helperText={errors.experience?.message}
            >
              <MenuItem value="0–1 years (Fresher / Junior)">0–1 years (Fresher / Junior)</MenuItem>
              <MenuItem value="1–2 years">1–2 years</MenuItem>
              <MenuItem value="2–5 years">2–5 years</MenuItem>
              <MenuItem value="5–8 years">5–8 years</MenuItem>
              <MenuItem value="8+ years">8+ years</MenuItem>
            </TextField>
          )}
        />
      </div>

      <Controller
        name="position"
        control={control}
        rules={{ required: 'Please select a position' }}
        render={({ field }) => (
          <TextField
            {...field}
            select
            label="Position Applied For *"
            fullWidth
            disabled={submitting}
            error={!!errors.position}
            helperText={errors.position?.message}
          >
            {OPEN_ROLES.map((r) => (
              <MenuItem key={r.id} value={r.title}>
                {r.title}
              </MenuItem>
            ))}
            <MenuItem value="General Application">General Application</MenuItem>
          </TextField>
        )}
      />

      <Controller
        name="skills"
        control={control}
        rules={{ required: 'Please list your key skills' }}
        render={({ field }) => (
          <TextField
            {...field}
            label="Key Skills *"
            placeholder="e.g. React.js, Tailwind CSS, Node.js, Python"
            fullWidth
            disabled={submitting}
            error={!!errors.skills}
            helperText={errors.skills?.message}
          />
        )}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Controller
          name="linkedinUrl"
          control={control}
          rules={{
            required: 'LinkedIn profile URL is required',
            pattern: { value: urlPattern, message: 'Enter a valid https:// URL' },
          }}
          render={({ field }) => (
            <TextField
              {...field}
              label="LinkedIn Profile URL *"
              placeholder="https://linkedin.com/in/..."
              fullWidth
              disabled={submitting}
              error={!!errors.linkedinUrl}
              helperText={errors.linkedinUrl?.message}
            />
          )}
        />
        <Controller
          name="portfolioUrl"
          control={control}
          rules={{
            validate: (val) =>
              !val || urlPattern.test(val) || 'Enter a valid https:// URL',
          }}
          render={({ field }) => (
            <TextField
              {...field}
              label="Portfolio / GitHub URL (Optional)"
              placeholder="https://github.com/..."
              fullWidth
              disabled={submitting}
              error={!!errors.portfolioUrl}
              helperText={errors.portfolioUrl?.message}
            />
          )}
        />
      </div>

      {/* PDF Resume Upload */}
      <div>
        <p className="mb-1.5 text-xs font-semibold text-[#263238]">
          Resume Upload (PDF only, max {MAX_RESUME_SIZE_MB} MB) *
        </p>
        {resumeFile ? (
          <div className="flex items-center justify-between gap-3 rounded-xl border border-[#57952D] bg-[#F4F8F1] px-4 py-3">
            <div className="flex min-w-0 items-center gap-2.5">
              <FileText className="h-5 w-5 shrink-0 text-[#57952D]" />
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-[#263238]">
                  {resumeFile.name}
                </p>
                <p className="text-xs text-[#57952D]">
                  {(resumeFile.size / (1024 * 1024)).toFixed(2)} MB · Ready to attach
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={clearResume}
              disabled={submitting}
              aria-label="Remove resume"
              className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg text-[#64748B] hover:bg-white hover:text-[#263238]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <label
            className={`flex min-h-[56px] cursor-pointer items-center justify-between rounded-xl border border-dashed px-4 py-3 text-sm transition-colors ${
              resumeError
                ? 'border-rose-400 bg-rose-50/40'
                : 'border-[#CBD5E1] bg-[#F8FAFC] hover:border-[#57952D]'
            }`}
          >
            <span className="flex items-center gap-2.5 text-[#64748B]">
              <Upload className="h-4 w-4 shrink-0 text-[#57952D]" />
              <span>Select PDF resume (max {MAX_RESUME_SIZE_MB} MB)</span>
            </span>
            <span className="shrink-0 rounded-md border border-[#E5E7EB] bg-white px-3 py-1 text-xs font-semibold text-[#57952D]">
              Choose PDF
            </span>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/pdf,.pdf"
              onChange={handleFileChange}
              disabled={submitting}
              className="hidden"
            />
          </label>
        )}
        {resumeError && <p className="mt-1.5 text-xs text-rose-600">{resumeError}</p>}
      </div>

      <Controller
        name="message"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            label="Additional Message (Optional)"
            multiline
            rows={3}
            fullWidth
            disabled={submitting}
          />
        )}
      />

      {/* Privacy Notice */}
      <div className="flex items-start gap-2 text-xs leading-relaxed text-[#64748B]">
        <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#57952D]" />
        <p>
          Your application and resume are routed directly to HR for recruitment evaluation and
          are not stored in a public database. See our{' '}
          <Link to="/privacy-policy" className="font-semibold text-[#57952D] hover:underline">
            Privacy Policy
          </Link>
          .
        </p>
      </div>

      <PrimaryButton type="submit" disabled={submitting} icon={!submitting} className="w-full">
        {submitting ? (
          <span className="inline-flex items-center gap-2">
            <CircularProgress size={16} color="inherit" />
            Submitting Application...
          </span>
        ) : (
          'Submit Application'
        )}
      </PrimaryButton>
    </form>
  );
}
