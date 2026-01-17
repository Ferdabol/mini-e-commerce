export declare class LoginResponseDto {
    accessToken: string;
    tokenType: string;
    expiresIn: number;
    user: {
        id: string;
        email: string;
        fullName: string;
    };
}
export declare class LogoutResponseDto {
    message: string;
}
