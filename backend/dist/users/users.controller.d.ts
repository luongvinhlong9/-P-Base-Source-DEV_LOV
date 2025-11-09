import { UsersService } from './users.service';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    findAll(): {
        id: number;
        name: string;
        email: string;
    }[];
    findOne(id: string): {
        id: number;
        name: string;
        email: string;
    };
    create(createUserDto: any): any;
    update(id: string, updateUserDto: any): {
        id: number;
        name: string;
        email: string;
    };
    remove(id: string): {
        id: number;
        name: string;
        email: string;
    };
}
