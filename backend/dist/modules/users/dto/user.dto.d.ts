export declare class RegisterUserDto {
    email: string;
    password: string;
    fullName: string;
}
export declare class LoginUserDto {
    email: string;
    password: string;
}
export declare class UpdateUserDto {
    fullName?: string;
    phone?: string;
    address?: string;
}
export declare class UserResponseDto {
    id: string;
    email: string;
    fullName: string;
    phone?: string;
    address?: string;
    createdAt: string;
    updatedAt?: string;
}
