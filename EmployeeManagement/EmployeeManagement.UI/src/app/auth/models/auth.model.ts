export interface LoginRequest {
    userName:string,
    password:string
}

export interface AuthResponse{
    message:string
}

export interface UserData{
    userId:string,
    userName:string,
    roles:string[]
}
