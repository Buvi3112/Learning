import { createFeatureSelector, createSelector } from '@ngrx/store';
import { AuthState } from './auth-state.state';
import { authFeatureKey } from './auth.reducer';

export const selectAuthState = createFeatureSelector<AuthState>(authFeatureKey);

export const selectUser = createSelector(selectAuthState, (state) => state.user);

export const selectIsAuthenticated = createSelector(selectAuthState, (state) => state.isAuthenticated);
export const selectLoading = createSelector(selectAuthState, (state) => state.loading);
export const selectUserRoles = createSelector(selectAuthState, (state) => state.user?.roles ?? []);

export const selectIsAdmin = createSelector(selectUserRoles, (roles) => roles.includes("Admin"))