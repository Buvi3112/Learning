import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { UserData } from '../../auth/models/auth.model';

export const AuthActions = createActionGroup({
  source: 'Auth',
  events: {
    '[Auth] Auths': emptyProps(),
    '[Auth] Auths Success': props<{ data: unknown }>(),
    '[Auth] Auths Failure': props<{ error: unknown }>(),
    'loadUser' : emptyProps(),
    'loadUserSuccess' : props<{ user : UserData}>(),
  }
});
