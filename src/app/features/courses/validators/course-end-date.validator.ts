import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function courseEndDateValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const startDate = control.get('dataInicio');
    const endDate = control.get('dataFim');

    if (!startDate || !endDate || !startDate.value || !endDate.value) {
      return null;
    }

    const start = new Date(startDate.value);
    const end = new Date(endDate.value);
    const sixMonthsFromStart = new Date(start);
    sixMonthsFromStart.setMonth(start.getMonth() + 6);

    if (end <= start) {
      return { endDateBeforeStart: true };
    }

    if (end > sixMonthsFromStart) {
      return { courseTooLong: true };
    }

    return null;
  };
}