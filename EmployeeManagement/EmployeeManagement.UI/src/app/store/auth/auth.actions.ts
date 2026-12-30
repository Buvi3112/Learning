import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { AuthResponse, LoginRequest, UserData } from '../../auth/models/auth.model';

export const AuthActions = createActionGroup({
  source: 'Auth',
  events: {
    'loadUser' : emptyProps(),
    'loadUserSuccess' : props<{ user : UserData}>(),
    'loadUserFailure' : emptyProps(),
    'loginSuccess' : props<{ user : UserData}>(),
    'logoutSuccess' : emptyProps(),
    'login' : props<{loginRequest : LoginRequest}>(),
    'loginFailure' : props<{message : string}>(),
    'logout' : emptyProps(),
    'logoutFailure' : props<{message : string}>()
  }
});
