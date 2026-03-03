import { AbstractControl, ValidationErrors } from '@angular/forms';

export function enumValidator(enumObject: any) {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) return null;

    const valid = Object.values(enumObject).includes(control.value);
    return valid ? null : { invalidEnum: true };
  };
}
