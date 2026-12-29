import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { TextField, MenuItem, Alert, CircularProgress } from '@mui/material';
import { CheckCircle2, Lock } from 'lucide-react';
import { PrimaryButton } from '../buttons/Buttons';
import { SERVICES } from '../../data/services';
import { submitContactEnquiry } from '../../services/contactService';
import { emailPattern, phonePattern } from '../../utils/validators';

export default function ContactForm({ defaultService = '' }) {
  const [status, setStatus] = useState({ type: null, message: '' });
  const [submitting, setSubmitting] = useState(false);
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
      company: '',
      service: defaultService || 'Web Application Development',
      budget: '',
      message: '',
      botcheck: '',
    },
  });

  const onSubmit = async (values) => {
    if (submitLockRef.current || submitting) return;
    submitLockRef.current = true;
    setSubmitting(true);
    setStatus({ type: null, message: '' });

    try {
      const res = await submitContactEnquiry(values);
      setStatus({ type: 'success', message: res.message });
      reset();
    } catch (err) {
      setStatus({
        type: 'error',
        message: err.message || 'Something went wrong while sending your enquiry.',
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
        <h3 className="mt-4 font-display text-2xl font-bold text-[#263238]">
          Enquiry Received
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#64748B]">{status.message}</p>
        <button
          type="button"
          onClick={() => setStatus({ type: null, message: '' })}
          className="mt-6 min-h-[40px] rounded-lg px-4 py-2 text-sm font-semibold text-[#57952D] hover:bg-white"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      {/* Hidden Honeypot Spam Protection */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
        {...register('botcheck')}
      />

      {status.type === 'error' && (
        <Alert severity="error" onClose={() => setStatus({ type: null, message: '' })}>
          {status.message}
        </Alert>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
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

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Controller
          name="phone"
          control={control}
          rules={{
            required: 'Phone number is required',
            pattern: {
              value: phonePattern,
              message: 'Enter a valid phone number (7–20 digits)',
            },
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
          name="company"
          control={control}
          rules={{ required: 'Company name is required' }}
          render={({ field }) => (
            <TextField
              {...field}
              label="Company Name *"
              fullWidth
              disabled={submitting}
              error={!!errors.company}
              helperText={errors.company?.message}
            />
          )}
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Controller
          name="service"
          control={control}
          rules={{ required: 'Please select a service' }}
          render={({ field }) => (
            <TextField
              {...field}
              select
              label="Service Interested In *"
              fullWidth
              disabled={submitting}
              error={!!errors.service}
              helperText={errors.service?.message}
            >
              {SERVICES.map((s) => (
                <MenuItem key={s.id} value={s.title}>
                  {s.title}
                </MenuItem>
              ))}
            </TextField>
          )}
        />

        <Controller
          name="budget"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              select
              label="Project Budget (Optional)"
              fullWidth
              disabled={submitting}
            >
              <MenuItem value="">Prefer not to say</MenuItem>
              <MenuItem value="Under USD $15k">Under USD $15k</MenuItem>
              <MenuItem value="USD $15k – $50k">USD $15k – $50k</MenuItem>
              <MenuItem value="USD $50k – $100k">USD $50k – $100k</MenuItem>
              <MenuItem value="USD $100k+">USD $100k+</MenuItem>
            </TextField>
          )}
        />
      </div>

      <Controller
        name="message"
        control={control}
        rules={{
          required: 'Please describe your project or enquiry',
          minLength: { value: 15, message: 'Please provide at least 15 characters' },
        }}
        render={({ field }) => (
          <TextField
            {...field}
            label="Project Description / Message *"
            multiline
            rows={4}
            fullWidth
            disabled={submitting}
            error={!!errors.message}
            helperText={errors.message?.message}
          />
        )}
      />

      {/* Privacy Notice */}
      <div className="flex items-start gap-2 text-xs leading-relaxed text-[#64748B]">
        <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#57952D]" />
        <p>
          Your information is used solely to respond to your enquiry and is never stored in a
          public database. View our{' '}
          <Link to="/privacy-policy" className="font-semibold text-[#57952D] hover:underline">
            Privacy Policy
          </Link>
          .
        </p>
      </div>

      <PrimaryButton type="submit" disabled={submitting} icon={!submitting} className="w-full sm:w-auto">
        {submitting ? (
          <span className="inline-flex items-center gap-2">
            <CircularProgress size={16} color="inherit" />
            Sending Enquiry...
          </span>
        ) : (
          'Send Enquiry'
        )}
      </PrimaryButton>
    </form>
  );
}
