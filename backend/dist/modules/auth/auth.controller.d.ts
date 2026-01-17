import { LoginUserDto, RegisterUserDto } from '../users/dto/user.dto';
export declare class AuthController {
    /**
     * Login user
     */
    login(loginUserDto: LoginUserDto): {
        accessToken: string;
        tokenType: string;
        expiresIn: number;
        user: {
            id: string;
            email: string;
            fullName: string;
        };
    };
    /**
     * Register and login (combined endpoint)
     */
    register(registerUserDto: RegisterUserDto): {
        accessToken: string;
        tokenType: string;
        expiresIn: number;
        user: {
            id: string;
            email: string;
            fullName: string;
        };
    };
    /**
     * Logout user
     */
    logout(): {
        message: string;
    };
    /**
     * Refresh token
     */
    refreshToken(): {
        accessToken: string;
        tokenType: string;
        expiresIn: number;
        user: {
            id: string;
            email: string;
            fullName: string;
        };
    };
}
