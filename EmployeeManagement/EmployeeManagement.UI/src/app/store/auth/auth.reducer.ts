import { createReducer, on } from '@ngrx/store';
import { AuthActions } from './auth.actions';
import { AuthState } from './auth-state.state';

export const authFeatureKey = 'auth';

export interface State {

}

export const initialState: AuthState = {
  user : null,
  isAuthenticated : false,
  loading : true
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
  })),
  on(AuthActions.loadUserFailure, (state) => ({
    ...state,
    user : null,
    isAuthenticated : false,
    loading : false
  })),
  on(AuthActions.loginSuccess, (state, action) => ({
    ...state,
    user : action.user,
    isAuthenticated : true,
    loading : false
  })),
  on(AuthActions.logoutSuccess, (state) => ({
    ...state,
    user : null,
    isAuthenticated:false,
    loading:false
  })),
  on(AuthActions.login, (state) => ({
    ...state,
    loading:true
  })),
  on(AuthActions.loginFailure, (state) =>({
    ...state,
    loading:false
  })),
  on(AuthActions.logout, (state) => ({
    ...state,
    user : null,
    isAuthenticated : false,
    loading:true
  })),
  on(AuthActions.logoutFailure, (state) =>({
    ...state,
    loading:false
  }))
);

