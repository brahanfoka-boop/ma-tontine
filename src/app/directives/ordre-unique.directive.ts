import { Directive, inject, input } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, ValidationErrors, Validator } from '@angular/forms';
import { TontineService } from '../Services/tontine.service';

@Directive({
  selector: '[appOrdreUnique]',
  providers: [{ provide: NG_VALIDATORS, useExisting: OrdreUniqueDirective, multi: true }],
})
export class OrdreUniqueDirective implements Validator {
  private readonly tontine = inject(TontineService);

  // id du membre en cours de modification (son propre ordre n'est pas un doublon)
  readonly idAIgnorer = input<number | undefined>(undefined, { alias: 'appOrdreUnique' });

  validate(controle: AbstractControl<number | null>): ValidationErrors | null {
    const ordre: number | null = controle.value;
    if (ordre === null) return null; // le champ vide est géré par "required"
    return this.tontine.ordreEstDisponible(ordre, this.idAIgnorer()) ? null : { ordrePris: true };
  }
}