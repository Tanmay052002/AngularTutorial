import { CanDeactivateFn } from '@angular/router';
import { Register } from '../components/auth/register/register';

export const exitGuard: CanDeactivateFn<Register> = (
  component,
  currentRoute,
  currentState,
  nextState,
) => {
  return component.shouldExit();
};
