import { UserData } from "../../auth/models/auth.model";

export interface AuthState {
    user : UserData | null,
    isAuthenticated : boolean,
    loading : boolean
}
