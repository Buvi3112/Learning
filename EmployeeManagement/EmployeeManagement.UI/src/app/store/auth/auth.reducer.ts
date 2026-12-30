import { createReducer, on } from '@ngrx/store';
import { AuthActions } from './auth.actions';
import { AuthState } from './auth-state.state';

export const authFeatureKey = 'auth';

export interface State {

}

export const initialState: AuthState = {
  user : null,
  isAuthenticated : false,
  loading : false
};

export const reducer = createReducer(
  initialState,
  on(AuthActions.loadUser, (state) => ({
    ...state,
    loading:true
  })),
  on(AuthActions.loadUserSuccess, (state, action) => ({
    ...state,
    user : action.user,
    isAuthenticated : true,
    loading:false
  }))
);

