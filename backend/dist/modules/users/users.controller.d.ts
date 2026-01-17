import { RegisterUserDto, UpdateUserDto } from './dto/user.dto';
export declare class UsersController {
    /**
     * Register new user
     */
    register(registerUserDto: RegisterUserDto): {
        message: string;
        data: RegisterUserDto;
    };
    /**
     * Get user profile
     */
    getProfile(id: string): {
        message: string;
        id: string;
    };
    /**
     * Update user profile
     */
    updateProfile(id: string, updateUserDto: UpdateUserDto): {
        message: string;
        id: string;
        data: UpdateUserDto;
    };
}
