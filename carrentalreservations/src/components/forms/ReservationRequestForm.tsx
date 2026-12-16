import { useState, type ChangeEvent, type FormEvent } from 'react';

const initialForm = {
  tripType: 'Round trip',
  pickupLocation: '',
  pickupDate: '',
  pickupTime: '',
  dropoffLocation: '',
  dropoffDate: '',
  dropoffTime: '',
  driverAge: '',
  vehiclePreference: '',
  customerName: '',
  email: '',
  phone: '',
  additionalRequirements: '',
};

type FormValues = typeof initialForm;
type FormErrors = Partial<Record<keyof FormValues, string>>;

export default function ReservationRequestForm() {
  const [formValues, setFormValues] = useState<FormValues>(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setFormValues((previous) => ({ ...previous, [name]: value }));
    setErrors((previous) => ({ ...previous, [name]: '' }));
  };

  const validate = () => {
    const nextErrors: FormErrors = {};

    Object.entries(initialForm).forEach(([key, defaultValue]) => {
      const value = formValues[key as keyof FormValues];
      if (typeof defaultValue === 'string' && !value && key !== 'additionalRequirements') {
        nextErrors[key as keyof FormValues] = 'This field is required.';
      }
    });

    if (formValues.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formValues.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setSubmitted(false);
      return;
    }

    const subject = encodeURIComponent(`Reservation Assistance Request from ${formValues.customerName}`);
    const body = encodeURIComponent(
      [
        `Trip type: ${formValues.tripType}`,
        `Pick-up location: ${formValues.pickupLocation}`,
        `Pick-up date: ${formValues.pickupDate}`,
        `Pick-up time: ${formValues.pickupTime}`,
        `Drop-off location: ${formValues.dropoffLocation}`,
        `Drop-off date: ${formValues.dropoffDate}`,
        `Drop-off time: ${formValues.dropoffTime}`,
        `Driver age: ${formValues.driverAge}`,
        `Vehicle preference: ${formValues.vehiclePreference}`,
        `Customer name: ${formValues.customerName}`,
        `Email: ${formValues.email}`,
        `Phone: ${formValues.phone}`,
        `Additional requirements: ${formValues.additionalRequirements || 'None'}`,
      ].join('\n'),
    );

    setSubmitted(true);
    window.location.href = `mailto:support@carsrentalsreservations.com?subject=${subject}&body=${body}`;
  };

  return (
    <form className="reservation-form" onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="tripType">Trip type</label>
          <select id="tripType" name="tripType" value={formValues.tripType} onChange={handleChange}>
            <option value="One-way">One-way</option>
            <option value="Round trip">Round trip</option>
          </select>
          {errors.tripType ? <span className="field-error">{errors.tripType}</span> : null}
        </div>

        <div className="field">
          <label htmlFor="pickupLocation">Pick-up location</label>
          <input id="pickupLocation" name="pickupLocation" type="text" value={formValues.pickupLocation} onChange={handleChange} placeholder="Airport or city" />
          {errors.pickupLocation ? <span className="field-error">{errors.pickupLocation}</span> : null}
        </div>

        <div className="field">
          <label htmlFor="pickupDate">Pick-up date</label>
          <input id="pickupDate" name="pickupDate" type="date" value={formValues.pickupDate} onChange={handleChange} />
          {errors.pickupDate ? <span className="field-error">{errors.pickupDate}</span> : null}
        </div>

        <div className="field">
          <label htmlFor="pickupTime">Pick-up time</label>
          <input id="pickupTime" name="pickupTime" type="time" value={formValues.pickupTime} onChange={handleChange} />
          {errors.pickupTime ? <span className="field-error">{errors.pickupTime}</span> : null}
        </div>

        <div className="field">
          <label htmlFor="dropoffLocation">Drop-off location</label>
          <input id="dropoffLocation" name="dropoffLocation" type="text" value={formValues.dropoffLocation} onChange={handleChange} placeholder="Airport or city" />
          {errors.dropoffLocation ? <span className="field-error">{errors.dropoffLocation}</span> : null}
        </div>

        <div className="field">
          <label htmlFor="dropoffDate">Drop-off date</label>
          <input id="dropoffDate" name="dropoffDate" type="date" value={formValues.dropoffDate} onChange={handleChange} />
          {errors.dropoffDate ? <span className="field-error">{errors.dropoffDate}</span> : null}
        </div>

        <div className="field">
          <label htmlFor="dropoffTime">Drop-off time</label>
          <input id="dropoffTime" name="dropoffTime" type="time" value={formValues.dropoffTime} onChange={handleChange} />
          {errors.dropoffTime ? <span className="field-error">{errors.dropoffTime}</span> : null}
        </div>

        <div className="field">
          <label htmlFor="driverAge">Driver age</label>
          <input id="driverAge" name="driverAge" type="text" value={formValues.driverAge} onChange={handleChange} placeholder="e.g. 30" />
          {errors.driverAge ? <span className="field-error">{errors.driverAge}</span> : null}
        </div>

        <div className="field full-width">
          <label htmlFor="vehiclePreference">Vehicle preference</label>
          <input id="vehiclePreference" name="vehiclePreference" type="text" value={formValues.vehiclePreference} onChange={handleChange} placeholder="Compact, SUV, luxury, etc." />
          {errors.vehiclePreference ? <span className="field-error">{errors.vehiclePreference}</span> : null}
        </div>

        <div className="field">
          <label htmlFor="customerName">Customer name</label>
          <input id="customerName" name="customerName" type="text" value={formValues.customerName} onChange={handleChange} />
          {errors.customerName ? <span className="field-error">{errors.customerName}</span> : null}
        </div>

        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" value={formValues.email} onChange={handleChange} />
          {errors.email ? <span className="field-error">{errors.email}</span> : null}
        </div>

        <div className="field">
          <label htmlFor="phone">Phone</label>
          <input id="phone" name="phone" type="tel" value={formValues.phone} onChange={handleChange} />
          {errors.phone ? <span className="field-error">{errors.phone}</span> : null}
        </div>

        <div className="field full-width">
          <label htmlFor="additionalRequirements">Additional requirements</label>
          <textarea id="additionalRequirements" name="additionalRequirements" rows={4} value={formValues.additionalRequirements} onChange={handleChange} placeholder="Tell us more about your travel needs, luggage, child seat, or any other details." />
        </div>
      </div>

      {submitted ? (
        <div className="form-success" aria-live="polite">
          Thank you. Your reservation request has been prepared in your email application. Send the email to complete your request to our support team.
        </div>
      ) : null}

      <button type="submit" className="primary-button">Request Assistance</button>
    </form>
  );
}
